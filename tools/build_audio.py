#!/usr/bin/env python3
"""daily-lessons.js의 영어 문장 → 자연 음성(Aoede) MP3 + audio-map.js 생성기.

앱(app.js)의 TTS.speakable()과 같은 규칙으로 문장을 정규화한 뒤,
그 문장 하나에 MP3 하나(audio/<10자리 해시>.mp3)를 만들고
`window.AUDIO_MAP = { "<speakable 문장>": "audio/<해시>.mp3" }` 를 만든다.
이미 있는 MP3는 건너뛰므로 몇 번을 다시 돌려도 된다.

사용법:
  python3 tools/build_audio.py                 # 목록 + audio-map.js만 갱신
  python3 tools/build_audio.py --generate      # 없는 MP3를 speech로 생성
  python3 tools/build_audio.py --generate --limit 40   # 앞에서 40개만
  python3 tools/build_audio.py --generate --jobs 4     # 병렬 생성
"""
import argparse
import concurrent.futures
import hashlib
import json
import os
import re
import subprocess
import sys

import esprima

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(ROOT, 'audio')
MAP_PATH = os.path.join(ROOT, 'audio-map.js')
LIST_PATH = os.path.join(ROOT, 'audio-sentences.tsv')
VOICE = 'Aoede'


# ---------------------------------------------------------------- lessons
def keyof(node):
    return node.name if node.type == 'Identifier' else node.value


def to_py(node):
    t = node.type
    if t == 'Literal':
        return node.value
    if t == 'ArrayExpression':
        return [None if e is None else to_py(e) for e in node.elements]
    if t == 'ObjectExpression':
        return {keyof(p.key): to_py(p.value) for p in node.properties}
    if t == 'UnaryExpression' and node.operator == '-':
        return -to_py(node.argument)
    raise ValueError('unsupported node: %s' % t)


def load_units():
    path = os.path.join(ROOT, 'daily-lessons.js')
    with open(path, encoding='utf-8') as f:
        src = f.read()
    tree = esprima.parseScript(src)
    found = {'units': None}

    def walk(n):
        if isinstance(n, esprima.nodes.Node):
            if n.type == 'AssignmentExpression':
                left = n.left
                if (left.type == 'MemberExpression' and getattr(left.property, 'name', '') == 'DL_APP_UNITS'):
                    found['units'] = to_py(n.right)
            for k, v in vars(n).items():
                if k not in ('loc', 'range', 'tokens', 'comments'):
                    walk(v)
        elif isinstance(n, list):
            for x in n:
                walk(x)

    walk(tree)
    if found['units'] is None:
        sys.exit('DL_APP_UNITS를 찾지 못했습니다')
    return found['units']


# ------------------------------------------------- app.js TTS.speakable 복제
def speakable(text):
    s = '' if text is None else str(text)
    s = re.sub(r'<[^>]*>', ' ', s)
    s = re.sub(r'[\u2018\u2019\u02BC]', "'", s)
    s = re.sub(r'[\u201C\u201D]', '"', s)
    s = re.sub(r'\.\.\.|[\u2026]', ', ', s)
    s = re.sub(r'[\u2013\u2014]|\s-\s', ', ', s)
    s = re.sub(r'(\w)-(\w)', r'\1 \2', s, flags=re.ASCII)
    s = re.sub(r'[;:]', ', ', s)
    s = re.sub(r'_{2,}', ' ', s)
    s = re.sub(r'[\u2192\u2190\u2191\u2193\u21d2\u2022\u00b7\u203b\u2606\u2605\u2713\u2714]', ' ', s)
    s = re.sub(r'\s+/\s+', ' or ', s)
    s = s.replace('&', ' and ')
    s = s.replace('%', ' percent')
    s = re.sub(r'([?!])\1+', r'\1', s)
    s = re.sub(r'\?!', '?', s)
    s = re.sub(r'\s+([,?!.])', r'\1', s)
    s = re.sub(r'([,?!.])(?=[^\s,.?!])', r'\1 ', s)
    s = re.sub(r',\s*,', ',', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s


def is_english(s):
    return isinstance(s, str) and bool(re.search(r'[A-Za-z]', s)) and not re.search(r'[\uac00-\ud7a3]', s)


def q_sentence(q):
    """app.js의 qSentence()와 같은 규칙."""
    t = q.get('type')
    if t == 'type':
        ans = str(q.get('answer') or '')
        if q.get('sentence'):
            return str(q['sentence']).replace('___', ans)
        return ans
    if t == 'blank':
        opts = q.get('options') or []
        i = q.get('answer')
        opt = opts[i] if isinstance(i, int) and 0 <= i < len(opts) else None
        return str(q.get('sentence') or '').replace('___', '' if opt is None else str(opt))
    if t == 'choice':
        opts = q.get('options') or []
        i = q.get('answer')
        return str(opts[i]) if isinstance(i, int) and 0 <= i < len(opts) else ''
    return q.get('en') or ''


# 앱의 ⚙️ 설정 화면 '음성 미리 듣기' 두 문장 (daily-lessons.js 밖)
EXTRA_SENTENCES = [
    'It was a clear day. You are my best partner.',
    'Will you fix all my sentences?',
]


def collect(units):
    """(speakable 문장 → [원문 설명]) 사전. 최근 유닛부터 채운다."""
    out = {}

    def add(raw, where):
        if not is_english(raw):
            return
        say = speakable(raw)
        if not say:
            return
        out.setdefault(say, []).append(where)

    ordered = sorted(units, key=lambda u: str(u.get('date') or ''), reverse=True)
    for u in ordered:
        uid = u.get('id')
        for l in u.get('lessons') or []:
            lid = l.get('id')
            for i, p in enumerate(l.get('phrases') or []):
                add(p.get('en'), '%s/%s/phrase#%d' % (uid, lid, i))
            for i, q in enumerate(l.get('questions') or []):
                where = '%s/%s/q#%d(%s)' % (uid, lid, i, q.get('type'))
                for key in ('tts', 'target', 'en'):
                    add(q.get(key), where)
                if q.get('type') == 'type':
                    add(q.get('answer'), where)
                for a in q.get('accept') or []:
                    add(a, where)
                add(q_sentence(q), where)
    for s in EXTRA_SENTENCES:
        add(s, 'app/settings-preview')
    return out


def hashes(sentences):
    used = {}
    for say in sentences:
        h = hashlib.sha1(say.encode('utf-8')).hexdigest()[:10]
        if h in used and used[h] != say:
            raise SystemExit('해시 충돌: %s / %s' % (say, used[h]))
        used[h] = say
    return {say: hashlib.sha1(say.encode('utf-8')).hexdigest()[:10] for say in sentences}


def write_artifacts(sentences):
    os.makedirs(AUDIO_DIR, exist_ok=True)
    hmap = hashes(sentences)
    order = list(sentences.keys())
    lines = ['/* Daily Lingo 자연 음성(Aoede) 매핑 — tools/build_audio.py가 만든다. 직접 고치지 마세요.',
             ' * key: app.js TTS.speakable()로 정규화한 문장 · value: audio/<10자리 해시>.mp3',
             ' */',
             '(function (g) {',
             '  g.AUDIO_MAP = {']
    for say in order:
        lines.append('    %s: %s,' % (json.dumps(say, ensure_ascii=False), json.dumps('audio/%s.mp3' % hmap[say])))
    lines += ['  };', '  g.AUDIO_VOICE = %s;' % json.dumps(VOICE), '})(window);', '']
    with open(MAP_PATH, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    with open(LIST_PATH, 'w', encoding='utf-8') as f:
        for say in order:
            f.write('%s\t%s\n' % (hmap[say], say))
    return hmap


def target_path(h):
    return os.path.join(AUDIO_DIR, h + '.mp3')


def generate(items, jobs):
    done = skipped = failed = 0

    def one(item):
        h, say = item
        if os.path.exists(target_path(h)) and os.path.getsize(target_path(h)) > 512:
            return ('skip', say, '')
        cmd = ['speech', say, '--voice', VOICE, '--out', 'daily-english-loop-work/audio/%s.mp3' % h]
        try:
            r = subprocess.run(cmd, capture_output=True, text=True, timeout=170)
        except subprocess.TimeoutExpired:
            return ('fail', say, 'timeout')
        if r.returncode != 0 or not os.path.exists(target_path(h)):
            return ('fail', say, (r.stderr or r.stdout or '').strip()[:200])
        return ('ok', say, '')

    pending = list(items)
    if jobs <= 1:
        results = (one(x) for x in pending)
        pool = None
    else:
        pool = concurrent.futures.ThreadPoolExecutor(max_workers=jobs)
        results = pool.map(one, pending)
    try:
        for i, (state, say, info) in enumerate(results, 1):
            if state == 'ok':
                done += 1
            elif state == 'skip':
                skipped += 1
            else:
                failed += 1
                print('FAIL %s · %s' % (say, info), flush=True)
            if i % 20 == 0:
                print('... %d/%d (새로 %d · 건너뜀 %d · 실패 %d)' % (i, len(pending), done, skipped, failed), flush=True)
    finally:
        if pool:
            pool.shutdown()
    print('완료: 새로 %d · 건너뜀 %d · 실패 %d / 전체 %d' % (done, skipped, failed, len(pending)), flush=True)
    return failed


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--generate', action='store_true', help='없는 MP3를 speech로 만든다')
    ap.add_argument('--limit', type=int, default=0, help='앞에서 N개만 생성')
    ap.add_argument('--jobs', type=int, default=4, help='동시에 돌릴 speech 수')
    args = ap.parse_args()

    units = load_units()
    sentences = collect(units)
    hmap = write_artifacts(sentences)
    total_lessons = sum(len(u.get('lessons') or []) for u in units)
    print('유닛 %d · 레슨 %d · 고유 문장 %d' % (len(units), total_lessons, len(sentences)))
    print('audio-map.js 갱신 · audio-sentences.tsv 갱신', flush=True)

    if not args.generate:
        return 0

    items = [(hmap[s], s) for s in sentences]
    if args.limit:
        items = items[:args.limit]
    return 1 if generate(items, max(1, args.jobs)) else 0


if __name__ == '__main__':
    sys.exit(main())
