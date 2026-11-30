#!/usr/bin/env python3
"""Daily Lingo 콘텐츠 자동 검증.

검사 항목
 1. 문항 수 (정규 216 + 패턴 90 + 연음 30 + 시나리오 45턴+ + 워밍업 30 + 빌드업 52 + 72문장 73 + 키위레슨 179 + 버튼업레슨 192 + 팝송레슨 120)
 2. 모든 ID 유일성 (유닛·레슨·패턴·연음·시나리오·워밍업·빌드업·뉘앙스·72문장 주제·키위·버튼업·팝송 레슨)
 3. 빈 필드·형식 오류·정답 범위
 4. 중복 문장(정규화 후 완전 일치)
 5. 개인 식별 정보 문자열(해시 차단 목록 + 전화번호·이메일·핸들 형식 검사)
 6. 흔한 오타 패턴(한글-라틴 혼용, 이중 공백, 문장부호 앞 공백 등)

사용법:  python3 tools/validate_content.py
필요 패키지: esprima (pip install esprima)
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
EXPECT = {
    'curriculum': 216,
    'lessons': 36,
    'units': 12,
    'patterns': 15,
    'pattern_items': 90,
    'linking': 30,
    'scenarios': 12,
    'scenario_turns': 47,
    'warmups': 6,
    'warmup_items': 30,
    'buildup_sets': 13,
    'buildup_steps': 52,
    'nuance': 12,
    'selftalk_steps': 5,
    'k72_themes': 7,
    'k72_items': 73,
    'k72_dialogs': 73,
    'kiwi_lessons': 32,
    'kiwi_bup_lessons': 13,
    'kiwi_nua_lessons': 12,
    'kiwi_k72_lessons': 7,
    'kiwi_questions': 179,
    'buttonup_units': 6,
    'buttonup_lessons': 32,
    'buttonup_questions': 192,
    'pop_units': 5,
    'pop_lessons': 20,
    'pop_questions': 120,
    'total': 1029,
}

# 개인 식별 정보 차단 목록.
# 소스에 평문 이름·애칭·핸들·번호가 남지 않도록, 단어의 SHA-256 앞 16자리만 보관한다.
# 검사는 본문을 단어(한글·영문·숫자 덩어리)로 쪼갠 뒤 같은 방식으로 해시해 비교하므로,
# 하이픈 등 기호로 나뉜 조각도 낱개 단어로 잡힌다.
# 새 단어를 추가할 때:  python3 -c "import hashlib,sys;print(hashlib.sha256((sys.argv[1]+sys.argv[2]).encode()).hexdigest()[:16])" 'SALT' '단어'
PII_SALT = 'daily-lingo/pii-guard/v1'
PII_HASHES = {
    '49b62508a36b526c', '7592131cbb2c3cc3', '71188fc1a5a6b1a4', 'fe8c5eb6709ebd66',
    '3d8abaedaf9a90bd', '67a4e0b952789450', '6924d6f979a2d454', 'ef5258f5706ac2de',
    '64ca9cf9d27d489d', '5adfc8c3307d9c12', '3e06ebc8764afb1a', '710fac5eadfa2b9b',
}
PII_TOKEN_RE = re.compile(r'[0-9A-Za-z\uac00-\ud7a3]+')

def pii_hash(token):
    import hashlib
    return hashlib.sha256((PII_SALT + token.lower()).encode('utf-8')).hexdigest()[:16]

TYPES = {'assemble', 'choice', 'blank', 'listen', 'shadow'}

errors = []
warnings = []


def err(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


def key(node):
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
        return {key(p.key): to_py(p.value) for p in node.properties if p.type == 'Property'}
    raise ValueError('unsupported AST node: %s' % t)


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


def load(path, names):
    src = open(path, encoding='utf-8').read()
    try:
        tree = esprima.parseScript(src)
    except Exception as exc:  # noqa: BLE001
        sys.exit('JS 문법 오류: %s → %s' % (path, exc))
    out = {}
    for name in names:
        found = []

        def visit(node, name=name, found=found):
            if node.type == 'VariableDeclarator' and node.id.type == 'Identifier' \
                    and node.id.name == name and node.init is not None:
                found.append(node.init)

        walk(tree, visit)
        if not found:
            sys.exit('%s에서 %s를 찾지 못했습니다' % (path, name))
        out[name] = to_py(found[0])
    return out


def norm(s):
    return re.sub(r'[^a-z0-9 ]+', '', str(s).lower()).strip()


def text_fields(obj, prefix=''):
    """dict/list에서 문자열 필드를 (경로, 값)으로 순회."""
    if isinstance(obj, dict):
        for k, v in obj.items():
            yield from text_fields(v, prefix + '.' + str(k))
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            yield from text_fields(v, prefix + '[%d]' % i)
    elif isinstance(obj, str):
        yield prefix, obj


def main():
    cur = load(os.path.join(ROOT, 'curriculum.js'), ['CURRICULUM', 'STEPS', 'WARMUP_SETS'])
    drl = load(os.path.join(ROOT, 'drills.js'), ['PATTERNS', 'LINKING', 'REDUCTION_POOL', 'SCENARIOS'])
    kw = load(os.path.join(ROOT, 'kiwi.js'), ['BUILDUP', 'NUANCE', 'SELFTALK', 'KIWI72_THEMES'])
    units, steps, warmups = cur['CURRICULUM'], cur['STEPS'], cur['WARMUP_SETS']
    patterns, linking, pool, scenarios = drl['PATTERNS'], drl['LINKING'], drl['REDUCTION_POOL'], drl['SCENARIOS']
    buildup, nuance, selftalk, k72 = kw['BUILDUP'], kw['NUANCE'], kw['SELFTALK'], kw['KIWI72_THEMES']
    k72_items = [it for t in k72 for it in t['items']]
    n_build = sum(len(s['steps']) for s in buildup)

    # 1. counts
    n_q = sum(len(l['questions']) for u in units for l in u['lessons'])
    n_l = sum(len(u['lessons']) for u in units)
    n_pi = sum(len(p['items']) for p in patterns)
    n_turn = sum(1 for s in scenarios for t in s['turns'] if t['who'] == 'me')
    n_wi = sum(len(w['items']) for w in warmups)
    kw_store = load(os.path.join(ROOT, 'kiwi-lessons.js'), ['KIWI_LESSONS'])
    kiwi_lessons = kw_store['KIWI_LESSONS']
    bu_store = load(os.path.join(ROOT, 'buttonup-lessons.js'), ['BUTTONUP_UNITS', 'BUTTONUP_LESSONS'])
    bu_units, bu_lessons = bu_store['BUTTONUP_UNITS'], bu_store['BUTTONUP_LESSONS']
    pop_store = load(os.path.join(ROOT, 'pop-lessons.js'), ['POP_UNITS', 'POP_LESSONS'])
    pop_units, pop_lessons = pop_store['POP_UNITS'], pop_store['POP_LESSONS']
    n_pq = sum(len(l['questions']) for l in pop_lessons)
    n_bq = sum(len(l['questions']) for l in bu_lessons)
    n_kq = sum(len(l['questions']) for l in kiwi_lessons)
    n_kb = sum(1 for l in kiwi_lessons if l['track'] == 'bup')
    n_kn = sum(1 for l in kiwi_lessons if l['track'] == 'nua')
    n_kk = sum(1 for l in kiwi_lessons if l['track'] == 'k72')
    total = n_q + n_pi + len(linking) + n_turn + n_wi + n_build + len(k72_items) + n_kq + n_bq + n_pq
    counts = {
        'units': len(units), 'lessons': n_l, 'curriculum': n_q,
        'patterns': len(patterns), 'pattern_items': n_pi,
        'linking': len(linking), 'scenarios': len(scenarios),
        'scenario_turns': n_turn, 'warmups': len(warmups), 'warmup_items': n_wi,
        'buildup_sets': len(buildup), 'buildup_steps': n_build,
        'nuance': len(nuance), 'selftalk_steps': len(selftalk.get('steps') or []),
        'k72_themes': len(k72), 'k72_items': len(k72_items), 'k72_dialogs': len(k72_items),
        'kiwi_lessons': len(kiwi_lessons), 'kiwi_bup_lessons': n_kb,
        'kiwi_nua_lessons': n_kn, 'kiwi_k72_lessons': n_kk, 'kiwi_questions': n_kq,
        'buttonup_units': len(bu_units), 'buttonup_lessons': len(bu_lessons),
        'buttonup_questions': n_bq,
        'pop_units': len(pop_units), 'pop_lessons': len(pop_lessons),
        'pop_questions': n_pq,
        'total': total,
    }
    at_least = {'total', 'scenario_turns'}
    for k, want in EXPECT.items():
        got = counts[k]
        ok = got >= want if k in at_least else got == want
        if not ok:
            err('문항 수 불일치: %s=%s (기대 %s)' % (k, got, want))

    # 2. ids
    ids = {}
    def add_id(val, where):
        if not val:
            err('빈 ID: %s' % where)
            return
        if val in ids:
            err('ID 중복: %s (%s / %s)' % (val, ids[val], where))
        ids[val] = where

    for u in units:
        add_id(u.get('id'), 'unit')
        for l in u['lessons']:
            add_id(l.get('id'), 'lesson ' + str(u.get('id')))
    for p in patterns:
        add_id(p.get('id'), 'pattern')
    for l in linking:
        add_id(l.get('id'), 'linking')
    for s in scenarios:
        add_id(s.get('id'), 'scenario')
    for w in warmups:
        add_id(w.get('id'), 'warmup')
    for b in buildup:
        add_id(b.get('id'), 'buildup')
    for c in nuance:
        add_id(c.get('id'), 'nuance')
    for t in k72:
        add_id(t.get('id'), 'k72 theme')
    for l in kiwi_lessons:
        add_id(l.get('id'), 'kiwi lesson')
    for u in bu_units:
        add_id(u.get('id'), 'buttonup unit')
    for l in bu_lessons:
        add_id(l.get('id'), 'buttonup lesson')
    for u in pop_units:
        add_id(u.get('id'), 'pop unit')
    for l in pop_lessons:
        add_id(l.get('id'), 'pop lesson')

    # 3. structure / empty fields
    def non_empty(val, where, minlen=1):
        if not isinstance(val, str) or len(val.strip()) < minlen:
            err('빈 필드/짧은 값: %s = %r' % (where, val))

    step_nums = {s['num'] for s in steps}
    for s in steps:
        for k in ('id', 'title', 'cefr', 'emoji', 'desc'):
            non_empty(s.get(k), 'STEPS.%s.%s' % (s['id'], k))
        if not s.get('units'):
            err('단계에 유닛이 없음: %s' % s['id'])
    for u in units:
        wid = 'unit %s' % u.get('id')
        for k in ('title', 'short', 'subtitle', 'emoji', 'color'):
            non_empty(u.get(k), wid + '.' + k)
        if u.get('step') not in step_nums:
            err('%s: step 값이 잘못됨 (%r)' % (wid, u.get('step')))
        if len(u['lessons']) != 3:
            err('%s: 레슨 수 %d (3이어야 함)' % (wid, len(u['lessons'])))
        for s in steps:
            if u.get('id') in s['units'] and s['num'] != u.get('step'):
                err('%s: STEPS 배치(step %s)와 unit.step(%s) 불일치' % (wid, s['num'], u.get('step')))
        for l in u['lessons']:
            lid = 'lesson %s' % l.get('id')
            for k in ('title', 'emoji', 'intro'):
                non_empty(l.get(k), lid + '.' + k)
            phrases = l.get('phrases') or []
            if len(phrases) < 2:
                err('%s: 핵심 표현이 %d개 (2개 필요)' % (lid, len(phrases)))
            for i, p in enumerate(phrases):
                non_empty(p.get('en'), '%s.phrases[%d].en' % (lid, i))
                non_empty(p.get('ko'), '%s.phrases[%d].ko' % (lid, i))
            qs = l.get('questions') or []
            if len(qs) != 6:
                err('%s: 문항 수 %d (6이어야 함)' % (lid, len(qs)))
            for i, q in enumerate(qs):
                qid = '%s.questions[%d]' % (lid, i)
                t = q.get('type')
                if t not in TYPES:
                    err('%s: 알 수 없는 type %r' % (qid, t))
                    continue
                if t == 'assemble':
                    for k in ('ko', 'en', 'tip', 'pron'):
                        non_empty(q.get(k), qid + '.' + k)
                elif t in ('choice', 'blank', 'listen'):
                    opts = q.get('options') or []
                    if len(opts) != 4:
                        err('%s: 보기 %d개 (4개 필요)' % (qid, len(opts)))
                    if len({o.lower().strip() for o in opts}) != len(opts):
                        err('%s: 보기가 중복됨' % qid)
                    a = q.get('answer')
                    if not isinstance(a, int) or not 0 <= a < len(opts):
                        err('%s: answer 범위 오류 %r' % (qid, a))
                    if t == 'choice':
                        non_empty(q.get('prompt'), qid + '.prompt')
                        non_empty(q.get('explain'), qid + '.explain')
                    elif t == 'blank':
                        non_empty(q.get('sentence'), qid + '.sentence')
                        non_empty(q.get('ko'), qid + '.ko')
                        if '___' not in str(q.get('sentence', '')):
                            err('%s: 빈칸(___ ) 없음' % qid)
                    else:
                        non_empty(q.get('en'), qid + '.en')
                        non_empty(q.get('ko'), qid + '.ko')
                elif t == 'shadow':
                    for k in ('en', 'ko', 'pron'):
                        non_empty(q.get(k), qid + '.' + k)

    for p in patterns:
        pid = 'pattern %s' % p.get('id')
        for k in ('frame', 'ko', 'use', 'tip'):
            non_empty(p.get(k), pid + '.' + k)
        if '___' not in str(p.get('frame', '')):
            err('%s: 뼈대에 ___ 없음' % pid)
        if p.get('step') not in step_nums:
            err('%s: step 값이 잘못됨 %r' % (pid, p.get('step')))
        if len(p['items']) != 6:
            err('%s: 문장 %d개 (6개 필요)' % (pid, len(p['items'])))
        for i, it in enumerate(p['items']):
            for k in ('slot', 'ko', 'note'):
                non_empty(it.get(k), '%s.items[%d].%s' % (pid, i, k))

    for l in linking:
        lid = 'linking %s' % l.get('id')
        for k in ('written', 'said', 'sentence', 'spoken', 'ko', 'tip'):
            non_empty(l.get(k), lid + '.' + k)
        if l.get('written', '').lower() not in l.get('sentence', '').lower():
            err('%s: written이 sentence 안에 없음' % lid)
        if str(l.get('said')).lower() not in [str(x).lower() for x in pool]:
            err('%s: said(%s)가 REDUCTION_POOL에 없음' % (lid, l.get('said')))
    if len(pool) != len(set(pool)):
        err('REDUCTION_POOL에 중복 항목이 있음')

    for s in scenarios:
        sid = 'scenario %s' % s.get('id')
        for k in ('title', 'emoji', 'place', 'intro'):
            non_empty(s.get(k), sid + '.' + k)
        if not (s.get('partner') or {}).get('name'):
            err('%s: partner.name 없음' % sid)
        my = [t for t in s['turns'] if t['who'] == 'me']
        if len(my) < 3:
            err('%s: 내 대사 %d턴 (3턴 이상 필요)' % (sid, len(my)))
        if s['turns'][0]['who'] != 'them':
            err('%s: 첫 턴이 상대 대사가 아님' % sid)
        for i, t in enumerate(s['turns']):
            if t['who'] == 'them':
                for k in ('en', 'ko'):
                    non_empty(t.get(k), '%s.turns[%d].%s' % (sid, i, k))
            elif t['who'] == 'me':
                non_empty(t.get('cue'), '%s.turns[%d].cue' % (sid, i))
                opts = t.get('options') or []
                if len(opts) != 3:
                    err('%s.turns[%d]: 보기 %d개 (3개 필요)' % (sid, i, len(opts)))
                oks = [o for o in opts if o.get('ok') is True]
                if len(oks) != 1:
                    err('%s.turns[%d]: 정답이 %d개 (1개 필요)' % (sid, i, len(oks)))
                for j, o in enumerate(opts):
                    non_empty(o.get('en'), '%s.turns[%d].options[%d].en' % (sid, i, j))
                    if o.get('ok') is not True and not o.get('why'):
                        err('%s.turns[%d].options[%d]: 오답 이유 없음' % (sid, i, j))
            else:
                err('%s.turns[%d]: who 값 오류 %r' % (sid, i, t.get('who')))

    for w in warmups:
        wid = 'warmup %s' % w.get('id')
        for k in ('title', 'emoji', 'intro'):
            non_empty(w.get(k), wid + '.' + k)
        if len(w['items']) != 5:
            err('%s: 문장 %d개 (5개 필요)' % (wid, len(w['items'])))
        for i, it in enumerate(w['items']):
            for k in ('ko', 'en', 'pron'):
                non_empty(it.get(k), '%s.items[%d].%s' % (wid, i, k))

    # --- 영어 키위새 학습법 데이터 ---
    for b in buildup:
        bid = 'buildup %s' % b.get('id')
        for k in ('emoji', 'title', 'scene'):
            non_empty(b.get(k), bid + '.' + k)
        st = b.get('steps') or []
        if len(st) != 4:
            err('%s: 단계 %d개 (4단계 필요)' % (bid, len(st)))
        seen_en = set()
        for i, s in enumerate(st):
            where = '%s.steps[%d]' % (bid, i)
            for k in ('en', 'ko', 'image', 'note'):
                non_empty(s.get(k), where + '.' + k)
            add = s.get('add')
            if not isinstance(add, str):
                err('%s: add 필드가 문자열이 아님' % where)
            elif i == 0 and add.strip():
                err('%s: 첫 단계는 뼈대여서 add가 비어야 함' % where)
            elif add.strip() and add not in str(s.get('en', '')):
                err('%s: add(%r)가 en 안에 그대로 없음' % (where, add))
            if i > 0 and not str(add or '').strip():
                err('%s: 2단계부터는 새 덩어리(add)가 필요함' % where)
            key_en = norm(s.get('en', ''))
            if key_en in seen_en:
                err('%s: 같은 세트 안 문장 중복' % where)
            seen_en.add(key_en)

    for c in nuance:
        cid = 'nuance %s' % c.get('id')
        for k in ('emoji', 'title', 'tip'):
            non_empty(c.get(k), cid + '.' + k)
        for side in ('a', 'b'):
            d = c.get(side) or {}
            for k in ('en', 'ko', 'image', 'note', 'key'):
                non_empty(d.get(k), '%s.%s.%s' % (cid, side, k))
            if d.get('key') and str(d['key']) not in str(d.get('en', '')):
                err('%s.%s: key(%r)가 문장 안에 없음' % (cid, side, d.get('key')))
        if (c.get('a') or {}).get('en') and (c.get('a') or {}).get('en') == (c.get('b') or {}).get('en'):
            err('%s: A와 B 문장이 같음' % cid)

    rules = selftalk.get('rules') or []
    if len(rules) < 3:
        err('SELFTALK: 규칙이 %d개 (3개 이상 필요)' % len(rules))
    for i, r in enumerate(rules):
        non_empty(r, 'SELFTALK.rules[%d]' % i)
    for i, s in enumerate(selftalk.get('steps') or []):
        where = 'SELFTALK.steps[%d]' % i
        for k in ('id', 'emoji', 'when', 'frame', 'ex', 'ko', 'tip'):
            non_empty(s.get(k), where + '.' + k)

    seen_k72 = set()
    expect_n = 1
    for t in k72:
        tid = 'k72 %s' % t.get('id')
        for k in ('emoji', 'title', 'desc'):
            non_empty(t.get(k), tid + '.' + k)
        items = t.get('items') or []
        if not items:
            err('%s: 문장이 없음' % tid)
        for i, it in enumerate(items):
            where = '%s.items[%d]' % (tid, i)
            for k in ('en', 'ko', 'tip'):
                non_empty(it.get(k), where + '.' + k)
            if it.get('n') != expect_n:
                err('%s: 번호 %r (연속 1..N이어야 함, 기대 %d)' % (where, it.get('n'), expect_n))
            expect_n += 1
            if not re.match(r'^\d{1,2}:\d{2}$', str(it.get('time', ''))):
                err('%s: time 형식 오류 %r' % (where, it.get('time')))
            them = it.get('them') or {}
            for k in ('en', 'ko'):
                non_empty(them.get(k), where + '.them.' + k)
            if it.get('key') and str(it['key']) not in str(it.get('en', '')):
                err('%s: key(%r)가 문장 안에 없음' % (where, it.get('key')))
            key_en = norm(it.get('en', ''))
            if key_en in seen_k72:
                err('%s: 72문장 안에서 문장 중복' % where)
            seen_k72.add(key_en)

    # --- 키위새 듀오링고 레슨 (kiwi-lessons.js) ---
    TRACKS = {'bup', 'nua', 'k72'}
    for l in kiwi_lessons:
        lid = 'kiwi lesson %s' % l.get('id')
        if l.get('track') not in TRACKS:
            err('%s: track 값 오류 %r' % (lid, l.get('track')))
        for k in ('ref', 'emoji', 'title', 'sub', 'desc'):
            non_empty(l.get(k), lid + '.' + k)
        if not (l.get('phrases') or []):
            err('%s: phrases 없음' % lid)
        for i, p in enumerate(l.get('phrases') or []):
            non_empty(p.get('en'), '%s.phrases[%d].en' % (lid, i))
            non_empty(p.get('ko'), '%s.phrases[%d].ko' % (lid, i))
        qs = l.get('questions') or []
        if len(qs) < 4:
            err('%s: 문항 %d개 (4개 이상 필요)' % (lid, len(qs)))
        for i, q in enumerate(qs):
            where = '%s.questions[%d]' % (lid, i)
            t = q.get('type')
            if t not in TYPES:
                err('%s: 알 수 없는 type %r' % (where, t))
                continue
            if t == 'assemble':
                for k in ('ko', 'en'):
                    non_empty(q.get(k), where + '.' + k)
            elif t == 'shadow':
                for k in ('en', 'ko'):
                    non_empty(q.get(k), where + '.' + k)
            elif t in ('choice', 'blank', 'listen'):
                opts = q.get('options') or []
                if len(opts) != 4:
                    err('%s: 보기 %d개 (4개 필요)' % (where, len(opts)))
                if len({str(o).lower().strip() for o in opts}) != len(opts):
                    err('%s: 보기가 중복됨' % where)
                a = q.get('answer')
                if not isinstance(a, int) or not 0 <= a < len(opts):
                    err('%s: answer 범위 오류 %r' % (where, a))
                if t == 'choice':
                    non_empty(q.get('prompt'), where + '.prompt')
                    non_empty(q.get('explain'), where + '.explain')
                elif t == 'blank':
                    non_empty(q.get('sentence'), where + '.sentence')
                    non_empty(q.get('ko'), where + '.ko')
                    if '___' not in str(q.get('sentence', '')):
                        err('%s: 빈칸(___ ) 없음' % where)
                    elif isinstance(a, int) and 0 <= a < len(opts):
                        filled = str(q['sentence']).replace('___', str(opts[a]), 1)
                        if '  ' in filled:
                            err('%s: 빈칸에 정답을 넣으면 이중 공백' % where)
                else:
                    non_empty(q.get('en'), where + '.en')
                    non_empty(q.get('ko'), where + '.ko')
                    if isinstance(a, int) and 0 <= a < len(opts) and opts[a] != q.get('en'):
                        err('%s: listen 정답 보기와 en이 다름' % where)

    # --- Button-Up English 패턴 레슨 (buttonup-lessons.js) ---
    bu_unit_ids = {u.get('id') for u in bu_units}
    for u in bu_units:
        uid = 'buttonup unit %s' % u.get('id')
        for k in ('emoji', 'title', 'desc'):
            non_empty(u.get(k), uid + '.' + k)
    used_units = set()
    for l in bu_lessons:
        lid = 'buttonup lesson %s' % l.get('id')
        if l.get('track') != 'bue':
            err('%s: track 값이 bue가 아님 (%r)' % (lid, l.get('track')))
        if l.get('unit') not in bu_unit_ids:
            err('%s: 알 수 없는 unit %r' % (lid, l.get('unit')))
        used_units.add(l.get('unit'))
        for k in ('ref', 'emoji', 'title', 'pattern', 'meaning', 'sub', 'desc', 'tip'):
            non_empty(l.get(k), lid + '.' + k)
        if not (l.get('phrases') or []):
            err('%s: phrases 없음' % lid)
        for i, p in enumerate(l.get('phrases') or []):
            non_empty(p.get('en'), '%s.phrases[%d].en' % (lid, i))
            non_empty(p.get('ko'), '%s.phrases[%d].ko' % (lid, i))
        qs = l.get('questions') or []
        if len(qs) < 4:
            err('%s: 문항 %d개 (4개 이상 필요)' % (lid, len(qs)))
        for i, q in enumerate(qs):
            where = '%s.questions[%d]' % (lid, i)
            t = q.get('type')
            if t not in TYPES:
                err('%s: 알 수 없는 type %r' % (where, t))
                continue
            if t == 'assemble':
                for k in ('ko', 'en'):
                    non_empty(q.get(k), where + '.' + k)
            elif t == 'shadow':
                for k in ('en', 'ko'):
                    non_empty(q.get(k), where + '.' + k)
            elif t in ('choice', 'blank', 'listen'):
                opts = q.get('options') or []
                if len(opts) != 4:
                    err('%s: 보기 %d개 (4개 필요)' % (where, len(opts)))
                if len({str(o).lower().strip() for o in opts}) != len(opts):
                    err('%s: 보기가 중복됨' % where)
                a = q.get('answer')
                if not isinstance(a, int) or not 0 <= a < len(opts):
                    err('%s: answer 범위 오류 %r' % (where, a))
                if t == 'choice':
                    non_empty(q.get('prompt'), where + '.prompt')
                    non_empty(q.get('explain'), where + '.explain')
                elif t == 'blank':
                    non_empty(q.get('sentence'), where + '.sentence')
                    non_empty(q.get('ko'), where + '.ko')
                    if '___' not in str(q.get('sentence', '')):
                        err('%s: 빈칸(___ ) 없음' % where)
                    elif isinstance(a, int) and 0 <= a < len(opts):
                        filled = str(q['sentence']).replace('___', str(opts[a]), 1)
                        if '  ' in filled:
                            err('%s: 빈칸에 정답을 넣으면 이중 공백' % where)
                else:
                    non_empty(q.get('en'), where + '.en')
                    non_empty(q.get('ko'), where + '.ko')
                    if isinstance(a, int) and 0 <= a < len(opts) and opts[a] != q.get('en'):
                        err('%s: listen 정답 보기와 en이 다름' % where)
    for u in bu_units:
        if u.get('id') not in used_units:
            err('buttonup unit %s: 레슨이 하나도 없음' % u.get('id'))

    # --- 🎵 팝송으로 배우는 영어 레슨 (pop-lessons.js) ---
    pop_unit_ids = {u.get('id') for u in pop_units}
    for u in pop_units:
        uid = 'pop unit %s' % u.get('id')
        for k in ('emoji', 'title', 'desc'):
            non_empty(u.get(k), uid + '.' + k)
    pop_used_units = set()
    for l in pop_lessons:
        lid = 'pop lesson %s' % l.get('id')
        if l.get('track') != 'pop':
            err('%s: track 값이 pop이 아님 (%r)' % (lid, l.get('track')))
        if l.get('unit') not in pop_unit_ids:
            err('%s: 알 수 없는 unit %r' % (lid, l.get('unit')))
        pop_used_units.add(l.get('unit'))
        for k in ('ref', 'emoji', 'title', 'artist', 'focus', 'meaning', 'sub', 'desc', 'tip', 'pron', 'video'):
            non_empty(l.get(k), lid + '.' + k)
        year = l.get('year')
        if not isinstance(year, int) or not 1950 <= year <= 2030:
            err('%s: year 값이 이상함 (%r)' % (lid, year))
        video = str(l.get('video') or '')
        if not video.startswith('https://www.youtube.com/results?search_query='):
            err('%s: 유튜브 검색 링크 형식이 아님 (%r)' % (lid, video))
        if ' ' in video:
            err('%s: 유튜브 링크에 공백이 있음' % lid)
        phrases = l.get('phrases') or []
        if len(phrases) != 3:
            err('%s: 핵심 가사 %d줄 (3줄이어야 함)' % (lid, len(phrases)))
        for i, p in enumerate(phrases):
            non_empty(p.get('en'), '%s.phrases[%d].en' % (lid, i))
            non_empty(p.get('ko'), '%s.phrases[%d].ko' % (lid, i))
        qs = l.get('questions') or []
        if len(qs) != 6:
            err('%s: 문항 %d개 (6개여야 함)' % (lid, len(qs)))
        got_types = [q.get('type') for q in qs]
        for need in ('listen', 'assemble', 'blank', 'shadow', 'choice'):
            if need not in got_types:
                err('%s: %s 유형 문항이 없음' % (lid, need))
        for i, q in enumerate(qs):
            where = '%s.questions[%d]' % (lid, i)
            t = q.get('type')
            if t not in TYPES:
                err('%s: 알 수 없는 type %r' % (where, t))
                continue
            if t == 'assemble':
                for k in ('ko', 'en'):
                    non_empty(q.get(k), where + '.' + k)
            elif t == 'shadow':
                for k in ('en', 'ko'):
                    non_empty(q.get(k), where + '.' + k)
            elif t in ('choice', 'blank', 'listen'):
                opts = q.get('options') or []
                if len(opts) != 4:
                    err('%s: 보기 %d개 (4개 필요)' % (where, len(opts)))
                if len({str(o).lower().strip() for o in opts}) != len(opts):
                    err('%s: 보기가 중복됨' % where)
                a = q.get('answer')
                if not isinstance(a, int) or not 0 <= a < len(opts):
                    err('%s: answer 범위 오류 %r' % (where, a))
                if t == 'choice':
                    non_empty(q.get('prompt'), where + '.prompt')
                    non_empty(q.get('explain'), where + '.explain')
                elif t == 'blank':
                    non_empty(q.get('sentence'), where + '.sentence')
                    non_empty(q.get('ko'), where + '.ko')
                    if '___' not in str(q.get('sentence', '')):
                        err('%s: 빈칸(___ ) 없음' % where)
                    elif isinstance(a, int) and 0 <= a < len(opts):
                        filled = str(q['sentence']).replace('___', str(opts[a]), 1)
                        if '  ' in filled:
                            err('%s: 빈칸에 정답을 넣으면 이중 공백' % where)
                else:
                    non_empty(q.get('en'), where + '.en')
                    non_empty(q.get('ko'), where + '.ko')
                    if isinstance(a, int) and 0 <= a < len(opts) and opts[a] != q.get('en'):
                        err('%s: listen 정답 보기와 en이 다름' % where)
    for u in pop_units:
        if u.get('id') not in pop_used_units:
            err('pop unit %s: 레슨이 하나도 없음' % u.get('id'))

    # 4. duplicate sentences
    #  - 같은 모음(정규 커리큘럼·패턴·연음·워밍업·시나리오) 안에서의 완전 중복만 경고
    #  - 모음 사이의 재사용(레슨 표현 → 워밍업/시나리오/패턴)은 반복 학습 설계상 의도된 것이라 정보로만 집계
    def add(store, text, where):
        n = norm(text)
        if len(n) < 6:
            return
        if n in store:
            warn('같은 모음 안 중복 문장: "%s" (%s ↔ %s)' % (text, store[n], where))
        else:
            store[n] = where

    cur_q, cur_ph, pat, lnk, warm, scn = {}, {}, {}, {}, {}, {}
    bup = {}
    k72s = {}
    kq = {}

    def add_kiwi(q, where, lid=''):
        t = q.get('type')
        opts = q.get('options') or []
        a = q.get('answer')
        if q.get('sentence') and isinstance(a, int) and 0 <= a < len(opts):
            text = str(q['sentence']).replace('___', str(opts[a]), 1)
        else:
            text = str(q.get('en') or '')
        n = norm(text)
        if len(n) < 6:
            return
        k = '%s|%s|%s' % (lid, t, n)
        if k in kq:
            warn('레슨 안에서 같은 유형 문장 중복: "%s" (%s ↔ %s)' % (text, kq[k], where))
        else:
            kq[k] = where
    for u in units:
        for l in u['lessons']:
            for i, q in enumerate(l['questions']):
                where = '%s/%s[%d]' % (u['id'], l['id'], i)
                if q.get('en') and q.get('type') != 'shadow':
                    add(cur_q, q['en'], where)
                if q.get('sentence'):
                    add(cur_q, q['sentence'].replace('___', ''), where)
            for p in l.get('phrases') or []:
                add(cur_ph, p['en'], l['id'] + '/phrase')
    for p in patterns:
        for it in p['items']:
            add(pat, str(p['frame']).replace('___', it['slot']), p['id'])
    for l in linking:
        add(lnk, l['sentence'], l['id'])
    for w in warmups:
        for it in w['items']:
            add(warm, it['en'], w['id'])
    for sc in scenarios:
        for t in sc['turns']:
            if t['who'] == 'me':
                for o in t['options']:
                    if o.get('ok'):
                        add(scn, o['en'], sc['id'])
    for b in buildup:
        for s in b['steps']:
            add(bup, s['en'], b['id'])
    for it in k72_items:
        add(k72s, it['en'], 'k72')
    for l in kiwi_lessons:
        for i, q in enumerate(l['questions']):
            add_kiwi(q, '%s[%d]' % (l['id'], i), l['id'])
    for l in bu_lessons:
        for i, q in enumerate(l['questions']):
            add_kiwi(q, '%s[%d]' % (l['id'], i), l['id'])
    for l in pop_lessons:
        for i, q in enumerate(l['questions']):
            add_kiwi(q, '%s[%d]' % (l['id'], i), l['id'])

    recycle = sum(1 for k in warm if k in cur_ph or k in cur_q)
    recycle += sum(1 for k in pat if k in cur_ph or k in cur_q)
    recycle += sum(1 for k in scn if k in cur_ph or k in cur_q)
    recycle += sum(1 for k in bup if k in cur_ph or k in cur_q)
    recycle += sum(1 for k in k72s if k in cur_ph or k in cur_q)

    # 5. PII
    corpus = []

    def collect(obj, where):
        for path, val in text_fields(obj, where):
            corpus.append((path, val))

    collect(units, 'CURRICULUM')
    collect(steps, 'STEPS')
    collect(patterns, 'PATTERNS')
    collect(linking, 'LINKING')
    collect(scenarios, 'SCENARIOS')
    collect(warmups, 'WARMUPS')
    collect(buildup, 'BUILDUP')
    collect(nuance, 'NUANCE')
    collect(selftalk, 'SELFTALK')
    collect(k72, 'KIWI72')
    collect(kiwi_lessons, 'KIWI_LESSONS')
    collect(bu_units, 'BUTTONUP_UNITS')
    collect(bu_lessons, 'BUTTONUP_LESSONS')
    collect(pop_units, 'POP_UNITS')
    collect(pop_lessons, 'POP_LESSONS')
    for path, val in corpus:
        for token in PII_TOKEN_RE.findall(val):
            if pii_hash(token) in PII_HASHES:
                err('개인 식별 정보 의심: %r (%s)' % (val[:60], path))
                break
        if re.search(r'[\w.+-]+@[\w-]+\.[\w.]+', val):
            err('이메일 의심: %r (%s)' % (val[:60], path))
        if re.search(r'\b01\d[-\s]?\d{3,4}[-\s]?\d{4}\b', val):
            err('전화번호 의심: %r (%s)' % (val[:60], path))
        if re.search(r'@[A-Za-z0-9_]{2,}', val):
            err('핸들 의심: %r (%s)' % (val[:60], path))
        if re.search(r'(?i)github\.com/|github\.io/', val):
            err('계정 링크 의심: %r (%s)' % (val[:60], path))

    # 6. typo heuristics
    for path, val in corpus:
        if '  ' in val:
            err('이중 공백: %r (%s)' % (val[:60], path))
        if val != val.strip():
            err('앞뒤 공백: %r (%s)' % (val[:60], path))
        if re.search(r'[가-힣][A-Za-z][가-힣]', val):
            err('한글-라틴 혼용 의심: %r (%s)' % (val[:60], path))
        if re.search(r'\s[,.;:?!]', val):
            err('문장부호 앞 공백: %r (%s)' % (val[:60], path))
        if re.search(r'[?!]{2,}', val):
            err('문장부호 반복: %r (%s)' % (val[:60], path))
        if re.search(r'[\u3131-\u318E]{2,}', val):
            err('조합되지 않은 한글 자모: %r (%s)' % (val[:60], path))
        if val.count('(') != val.count(')'):
            warn('괄호 불균형: %r (%s)' % (val[:60], path))
        if val.count('"') == 1 and "\\\"" not in val:
            warn('따옴표 불균형 의심: %r (%s)' % (val[:60], path))
        if re.search(r'[A-Za-z]\.\.', val):
            warn('마침표 반복 의심: %r (%s)' % (val[:60], path))
        if re.search(r'\b(\w+)\s+\1\b', val):
            warn('같은 단어 반복: %r (%s)' % (val[:60], path))

    # report
    print('Daily Lingo 콘텐츠 검증')
    print(json.dumps(counts, ensure_ascii=False, indent=2))
    print('정규 %d + 패턴 %d + 연음 %d + 시나리오 %d턴 + 워밍업 %d + 빌드업 %d + 72문장 %d + 키위레슨 %d + 버튼업레슨 %d + 팝송레슨 %d = %d문항'
          % (n_q, n_pi, len(linking), n_turn, n_wi, n_build, len(k72_items), n_kq, n_bq, n_pq, total))
    print('\n모음 간 재사용(의도된 반복): %d문장' % recycle)
    print('오류 %d건 / 경고 %d건' % (len(errors), len(warnings)))
    for e in errors:
        print('  ERROR', e)
    for w in warnings:
        print('  WARN ', w)
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
