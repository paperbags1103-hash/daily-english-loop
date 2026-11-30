#!/usr/bin/env python3
"""kiwi.js의 키위새 학습 데이터를 듀오링고형 레슨 문항으로 변환한다.

  입력  kiwi.js   BUILDUP(13세트×4단계) · NUANCE(12장) · KIWI72_THEMES(7주제 73문장)
  출력  kiwi-lessons.js   KIWI_LESSONS(32레슨) — 정적 데이터만 담는다

문항 유형은 앱의 기존 퀴즈 엔진과 같다.
  assemble 단어 조립 · choice 4지선다 · blank 빈칸 · listen 듣기 · shadow 따라 말하기

  · ① 문장 빌드업 세트 = 레슨 1개 (6문항: 듣기 → 2단계 조립 → 3단계 빈칸
    → 4단계 조립 → 4단계 따라 말하기 → 상황 선택)
  · ② 뉘앙스 카드 = 레슨 1개 (4문항: 그림 선택 → A 빈칸 → B 조립 → A 따라 말하기)
  · ③ 72문장 주제 = 레슨 1개 (6~8문항: 주제 안에서 고르게 뽑아 5유형을 섞음)

사용법
  python3 tools/gen_kiwi_lessons.py           # kiwi-lessons.js 다시 쓰기
  python3 tools/gen_kiwi_lessons.py --check   # kiwi.js와 어긋나면 종료 코드 1
필요 패키지: esprima
"""
import json
import os
import re
import sys

try:
    import esprima
except ImportError:
    sys.exit('esprima가 필요합니다: pip install esprima')

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'kiwi.js')
OUT = os.path.join(ROOT, 'kiwi-lessons.js')


# ---------- kiwi.js 읽기 ----------
def key_of(node):
    if node.type == 'Identifier':
        return node.name
    if node.type == 'Literal':
        return node.value
    raise ValueError(node.type)


def to_py(node):
    t = node.type
    if t == 'Literal':
        return node.value
    if t == 'ArrayExpression':
        return [to_py(e) for e in node.elements if e is not None]
    if t == 'ObjectExpression':
        return {key_of(p.key): to_py(p.value) for p in node.properties if p.type == 'Property'}
    raise ValueError('지원하지 않는 노드: %s' % t)


def walk(node, visit):
    if isinstance(node, list):
        for x in node:
            walk(x, visit)
        return
    if not hasattr(node, 'type'):
        return
    visit(node)
    for attr in ('body', 'declarations', 'init', 'expression', 'properties', 'value',
                 'elements', 'left', 'right', 'argument', 'callee', 'arguments', 'object'):
        if hasattr(node, attr):
            walk(getattr(node, attr), visit)


def load_kiwi():
    src = open(SRC, encoding='utf-8').read()
    try:
        tree = esprima.parseScript(src)
    except Exception as exc:  # noqa: BLE001
        sys.exit('kiwi.js 문법 오류: %s' % exc)
    found = {}

    def visit(node):
        if node.type == 'VariableDeclarator' and node.id.type == 'Identifier' \
                and node.id.name in ('BUILDUP', 'NUANCE', 'KIWI72_THEMES') and node.init is not None:
            found[node.id.name] = to_py(node.init)

    walk(tree, visit)
    for name in ('BUILDUP', 'NUANCE', 'KIWI72_THEMES'):
        if name not in found:
            sys.exit('kiwi.js에서 %s를 찾지 못했습니다' % name)
    return found['BUILDUP'], found['NUANCE'], found['KIWI72_THEMES']


# ---------- 문항 만들기 도구 ----------
def norm(s):
    return re.sub(r'[^a-z0-9 ]+', '', str(s).lower()).strip()


def distractors(correct, pool, k=3, avoid=()):
    """정답과 겹치지 않고, 이미 문장 안에 있는 덩어리도 아닌 오답 후보 k개.
    길이가 비슷한 것부터 골라 보기 높낭이가 고르게 만든다."""
    out = []
    for x in pool:
        if not x or norm(x) == norm(correct):
            continue
        if any(norm(x) == norm(o) for o in out):
            continue
        if any(x in a for a in avoid):
            continue
        out.append(x)
    out.sort(key=lambda x: abs(len(x) - len(correct)))
    return out[:k]


def with_answer(correct, pool, pos, where='', avoid=()):
    """정답 + 오답 3개를 만들고, 정답 위치를 돌려 준다."""
    opts = [correct] + distractors(correct, pool, 3, avoid)
    if len(opts) < 4:
        raise SystemExit('보기 4개를 만들지 못했습니다: %s (%r)' % (where, correct))
    pos = pos % 4
    opts.pop(0)
    opts.insert(pos, correct)
    return opts, pos


def rotate_plain(options, correct, pos, where=''):
    """이미 4개인 보기 목록에서 정답 위치만 돌린다."""
    idx = [i for i, o in enumerate(options) if norm(o) == norm(correct)]
    if len(idx) != 1:
        raise SystemExit('보기 안에서 정답을 하나로 찾지 못했습니다: %s (%r)' % (where, correct))
    opts = options[:]
    correct_text = opts.pop(idx[0])
    pos = pos % len(opts)
    opts.insert(pos, correct_text)
    return opts, pos


def blank_sentence(en, key, where=''):
    if not key or key not in en:
        return None
    return en.replace(key, '___', 1)


def uniq_phrases(pairs, limit=5):
    out, seen = [], set()
    for en, ko in pairs:
        n = norm(en)
        if not n or n in seen:
            continue
        seen.add(n)
        out.append({'en': en, 'ko': ko})
        if len(out) >= limit:
            break
    return out


# ---------- ① 문장 빌드업 ----------
def buildup_lessons(buildup):
    all_adds = []
    for s in buildup:
        for st in s['steps']:
            if st.get('add'):
                all_adds.append(st['add'])
    all_finals = [s['steps'][-1]['en'] for s in buildup]
    lessons = []
    for si, s in enumerate(buildup):
        steps = s['steps']
        add2 = steps[2].get('add', '')
        add3 = steps[3].get('add', '')
        adds_pool = [x.get('add', '') for x in steps if x.get('add')] + all_adds
        qs = []

        # 1) 뼈대 듣기 — 같은 세트의 네 단계 중에서 고르기
        opts, ans = rotate_plain([x['en'] for x in steps], steps[0]['en'], si)
        qs.append({'type': 'listen', 'en': steps[0]['en'], 'ko': steps[0]['ko'],
                   'options': opts, 'answer': ans})

        # 2) 2단계 조립
        qs.append({'type': 'assemble', 'ko': steps[1]['ko'], 'en': steps[1]['en'],
                   'tip': steps[1]['note'], 'pron': ''})

        # 3) 3단계 빈칸 — 이번에 붙은 덩어리
        sent = blank_sentence(steps[2]['en'], add2, s['id'])
        if not sent:
            raise SystemExit('빌드업 3단계 빈칸을 만들 수 없습니다: %s' % s['id'])
        opts, ans = with_answer(add2, adds_pool, si + 2, s['id'], [sent.replace('___', ' ')])
        qs.append({'type': 'blank', 'sentence': sent, 'ko': steps[2]['ko'],
                   'options': opts, 'answer': ans})

        # 4) 완성 문장 조립
        qs.append({'type': 'assemble', 'ko': steps[3]['ko'], 'en': steps[3]['en'],
                   'tip': steps[3]['note'], 'pron': ''})

        # 5) 완성 문장 따라 말하기
        qs.append({'type': 'shadow', 'en': steps[3]['en'], 'ko': steps[3]['ko'], 'pron': ''})

        # 6) 상황 선택 — 이 장면에서 할 말
        pool = [x for x in all_finals if norm(x) != norm(steps[3]['en'])]
        opts, ans = with_answer(steps[3]['en'], pool, si + 5, s['id'])
        qs.append({'type': 'choice',
                   'prompt': '📸 ' + s['scene'] + ' · 이 장면에서 뭐라고 말할까요?',
                   'options': opts, 'answer': ans,
                   'explain': steps[3]['note']})

        lessons.append({
            'id': 'kwb-' + s['id'],
            'track': 'bup',
            'ref': s['id'],
            'emoji': s['emoji'],
            'title': s['title'],
            'sub': '4단계 빌드업 · %d문항' % len(qs),
            'desc': s['scene'],
            'phrases': uniq_phrases([(x['en'], x['ko']) for x in steps], 4),
            'questions': qs,
        })
    return lessons


# ---------- ② 뉘앙스 카드 ----------
def nuance_lessons(nuance):
    side_pool = []
    key_pool = []
    for c in nuance:
        for side in ('a', 'b'):
            side_pool.append(c[side]['en'])
            if c[side].get('key'):
                key_pool.append(c[side]['key'])
    lessons = []
    for ci, c in enumerate(nuance):
        a, b = c['a'], c['b']
        qs = []

        # 1) 그림 → 표현 (B 쪽 그림으로 B 문장 고르기, A 문장은 함정)
        others = [x for x in side_pool if norm(x) not in (norm(a['en']), norm(b['en']))]
        opts, ans = with_answer(b['en'], [a['en']] + others, ci, c['id'])
        qs.append({'type': 'choice',
                   'prompt': '📸 ' + b['image'] + ' · 이 장면에 맞는 표현은?',
                   'options': opts, 'answer': ans, 'explain': b['note']})

        # 2) A 문장 빈칸
        sent = blank_sentence(a['en'], a.get('key', ''), c['id'])
        if sent:
            opts, ans = with_answer(a['key'], key_pool, ci + 1, c['id'], [sent.replace('___', ' ')])
            qs.append({'type': 'blank', 'sentence': sent, 'ko': a['ko'],
                       'options': opts, 'answer': ans})
        else:
            qs.append({'type': 'assemble', 'ko': a['ko'], 'en': a['en'],
                       'tip': a['note'], 'pron': ''})

        # 3) B 문장 조립
        qs.append({'type': 'assemble', 'ko': b['ko'], 'en': b['en'], 'tip': b['note'], 'pron': ''})

        # 4) A 문장 따라 말하기
        qs.append({'type': 'shadow', 'en': a['en'], 'ko': a['ko'], 'pron': ''})

        lessons.append({
            'id': 'kwn-' + c['id'],
            'track': 'nua',
            'ref': c['id'],
            'emoji': c['emoji'],
            'title': c['title'],
            'sub': '카드 1장 · %d문항' % len(qs),
            'desc': a['en'] + ' ↔ ' + b['en'],
            'phrases': uniq_phrases([(a['en'], a['ko']), (b['en'], b['ko'])], 2),
            'questions': qs,
        })
    return lessons


# ---------- ③ 72문장 주제 ----------
K72_TYPES = ['listen', 'assemble', 'blank', 'choice', 'shadow', 'assemble', 'blank', 'choice']


def spread(n, k):
    if n <= k:
        return list(range(n))
    return sorted({int(round(i * (n - 1) / (k - 1))) for i in range(k)})


def k72_lessons(themes):
    all_keys = []
    all_ens = []
    for t in themes:
        for it in t['items']:
            if it.get('key'):
                all_keys.append(it['key'])
            all_ens.append(it['en'])
    lessons = []
    for ti, t in enumerate(themes):
        items = t['items']
        pick = spread(len(items), 8)
        theme_ens = [x['en'] for x in items]
        theme_keys = [x['key'] for x in items if x.get('key')]
        qs = []
        for qi, idx in enumerate(pick):
            it = items[idx]
            typ = K72_TYPES[qi % len(K72_TYPES)]
            # 빈칸·선택은 준비물이 없으면 조립으로 대체
            if typ == 'blank' and blank_sentence(it['en'], it.get('key', ''), t['id']) is None:
                typ = 'choice' if len(theme_ens) >= 4 else 'assemble'
            if typ == 'choice' and len(theme_ens) < 4:
                typ = 'assemble'
            if typ == 'listen':
                near = [x for x in theme_ens if norm(x) != norm(it['en'])] + \
                       [x for x in all_ens if norm(x) != norm(it['en'])]
                opts, ans = with_answer(it['en'], near, ti + qi, t['id'])
                qs.append({'type': 'listen', 'en': it['en'], 'ko': it['ko'],
                           'options': opts, 'answer': ans})
            elif typ == 'blank':
                sent = blank_sentence(it['en'], it['key'], t['id'])
                opts, ans = with_answer(it['key'], theme_keys + all_keys, ti + qi, t['id'],
                                        [sent.replace('___', ' ')])
                qs.append({'type': 'blank', 'sentence': sent, 'ko': it['ko'],
                           'options': opts, 'answer': ans})
            elif typ == 'choice':
                pool = [x for x in theme_ens if norm(x) != norm(it['en'])] + \
                       [x for x in all_ens if norm(x) != norm(it['en'])]
                opts, ans = with_answer(it['en'], pool, ti + qi, t['id'])
                qs.append({'type': 'choice',
                           'prompt': '🙂 상대: “' + it['them']['en'] + '” · 뭐라고 받아칠까요?',
                           'options': opts, 'answer': ans, 'explain': it['tip']})
            elif typ == 'shadow':
                qs.append({'type': 'shadow', 'en': it['en'], 'ko': it['ko'], 'pron': ''})
            else:
                qs.append({'type': 'assemble', 'ko': it['ko'], 'en': it['en'],
                           'tip': it['tip'], 'pron': ''})

        lessons.append({
            'id': 'kwk-' + t['id'],
            'track': 'k72',
            'ref': t['id'],
            'emoji': t['emoji'],
            'title': t['title'],
            'sub': '%d문장 중 %d문항' % (len(items), len(qs)),
            'desc': t['desc'],
            'phrases': uniq_phrases([(items[i]['en'], items[i]['ko']) for i in pick], 5),
            'questions': qs,
        })
    return lessons


# ---------- 쓰기 ----------
def js_str(s):
    return json.dumps(str(s), ensure_ascii=False)


def compact(v):
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if isinstance(v, str):
        return js_str(v)
    if isinstance(v, (int, float)):
        return str(v)
    if isinstance(v, list):
        return '[' + ', '.join(compact(x) for x in v) + ']'
    if isinstance(v, dict):
        return '{ ' + ', '.join('%s: %s' % (k, compact(x)) for k, x in v.items()) + ' }'
    raise TypeError(type(v))


def render(lessons):
    out = []
    out.append('/* Daily Lingo — kiwi-lessons.js (v2.3.1)')
    out.append(' * 영어 키위새 학습 데이터(kiwi.js)를 듀오링고형 레슨 문항으로 옮긴 정적 파일.')
    out.append(' *')
    out.append(' *   tools/gen_kiwi_lessons.py 가 자동 생성합니다. 직접 고치지 말고 kiwi.js를 고친 뒤')
    out.append(' *   다시 생성하세요. (python3 tools/gen_kiwi_lessons.py)')
    out.append(' *')
    out.append(' * ① 문장 빌드업 13레슨 · ② 뉘앙스 이미지 12레슨 · ③ 매일 쓰는 72문장 7레슨 = 32레슨')
    out.append(' * 문항 유형: assemble · choice · blank · listen · shadow (앱 본편과 동일한 엔진)')
    out.append(' * 개인 식별 정보 없음 · 정적 데이터만 담당')
    out.append(' */')
    out.append('(function (global) {')
    out.append('  "use strict";')
    out.append('')
    out.append('  const KIWI_LESSONS = [')
    for l in lessons:
        out.append('    {')
        for k in ('id', 'track', 'ref', 'emoji', 'title', 'sub', 'desc'):
            out.append('      %s: %s,' % (k, js_str(l[k])))
        out.append('      phrases: [')
        for p in l['phrases']:
            out.append('        ' + compact(p) + ',')
        out.append('      ],')
        out.append('      questions: [')
        for q in l['questions']:
            out.append('        ' + compact(q) + ',')
        out.append('      ],')
        out.append('    },')
    out.append('  ];')
    out.append('')
    out.append('  global.DL_KIWI_LESSONS = KIWI_LESSONS;')
    out.append('})(window);')
    out.append('')
    return '\n'.join(out)


def main():
    check = '--check' in sys.argv
    buildup, nuance, k72 = load_kiwi()
    lessons = buildup_lessons(buildup) + nuance_lessons(nuance) + k72_lessons(k72)
    ids = [l['id'] for l in lessons]
    if len(ids) != len(set(ids)):
        sys.exit('레슨 ID가 중복됩니다')
    body = render(lessons)
    n_q = sum(len(l['questions']) for l in lessons)
    if check:
        old = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
        if old != body:
            print('kiwi-lessons.js가 kiwi.js와 어긋납니다. 다시 생성하세요.')
            return 1
        print('kiwi-lessons.js 최신 상태 · %d레슨 %d문항' % (len(lessons), n_q))
        return 0
    open(OUT, 'w', encoding='utf-8').write(body)
    print('kiwi-lessons.js 생성: %d레슨 %d문항' % (len(lessons), n_q))
    for kind in ('bup', 'nua', 'k72'):
        got = [l for l in lessons if l['track'] == kind]
        print('  %s: %d레슨 %d문항' % (kind, len(got), sum(len(l['questions']) for l in got)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
