#!/usr/bin/env python3
"""app.js(v3.3.8) 의 DECK(망각곡선 카드) 생성 로직을 그대로 옮겨 전수 점검한다.

app.js 의 카드 규칙(축약형·뜻 기준 중복 합치기, 뜻 없는 카드 제외)을 바꾸면
이 파일의 같은 부분도 함께 고쳐야 한다.

- 부대찌개/budae/jjigae 카드
- 한국어 뜻이 없거나 영어인 카드(영어-영어 카드)
- 축약형·문장부호·뜻이 겹치는 카드
- 문제 보기 조각·단어 하나짜리 카드

사용법: python3 tools/deck_audit.py [--json|--pairs]
"""
import json
import os
import re
import sys

import esprima

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HANGUL = re.compile('[가-힣]')

WALK_ATTRS = ('body', 'declarations', 'init', 'expression', 'properties', 'value',
              'elements', 'left', 'right', 'argument', 'callee', 'arguments', 'object')


def keyof(node):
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
        return {keyof(p.key): to_py(p.value) for p in node.properties if p.type == 'Property'}
    raise ValueError('unsupported AST node: %s' % t)


def walk(node, visit):
    if isinstance(node, list):
        for x in node:
            walk(x, visit)
        return
    if not hasattr(node, 'type'):
        return
    visit(node)
    for attr in WALK_ATTRS:
        if hasattr(node, attr):
            walk(getattr(node, attr), visit)


def load_units():
    src = open(os.path.join(ROOT, 'daily-lessons.js'), encoding='utf-8').read()
    tree = esprima.parseScript(src)
    found = []

    def visit(node):
        if node.type == 'AssignmentExpression' and node.left.type == 'MemberExpression':
            prop = node.left.property
            name = getattr(prop, 'name', None) or getattr(prop, 'value', None)
            if name == 'DL_APP_UNITS':
                found.append(node.right)

    walk(tree, visit)
    if not found:
        sys.exit('DL_APP_UNITS를 찾지 못했습니다')
    return to_py(found[0])


# ---- app.js 와 같은 규칙 ------------------------------------------------
def normalize(s):
    s = str(s if s is not None else '').lower()
    s = re.sub(r'[.,!?;:\'"’”“]', '', s)
    return re.sub(r'\s+', ' ', s).strip()


SAME_FORM = [
    (r'\bim\b', 'i am'), (r'\bive\b', 'i have'), (r'\byoure\b', 'you are'),
    (r'\btheyre\b', 'they are'), (r'\bhes\b', 'he is'), (r'\bshes\b', 'she is'),
    (r'\bits\b', 'it is'), (r'\bthats\b', 'that is'), (r'\bwhats\b', 'what is'),
    (r'\bwheres\b', 'where is'), (r'\bwhos\b', 'who is'),
    (r'\bdont\b', 'do not'), (r'\bdoesnt\b', 'does not'), (r'\bdidnt\b', 'did not'),
    (r'\bcant\b', 'cannot'), (r'\bwont\b', 'will not'), (r'\bhavent\b', 'have not'),
    (r'\bhasnt\b', 'has not'), (r'\bisnt\b', 'is not'), (r'\barent\b', 'are not'),
    (r'\bwasnt\b', 'was not'), (r'\bwerent\b', 'were not'),
    (r'\bwouldnt\b', 'would not'), (r'\bshouldnt\b', 'should not'), (r'\bcouldnt\b', 'could not'),
    (r'\blets\b', 'let us'),
]


def card_key(en):
    k = normalize(en)
    for pat, rep in SAME_FORM:
        k = re.sub(pat, rep, k)
    return k


def card_ko_key(ko):
    k = normalize(ko)
    k = re.sub(r'\([^)]*\)', ' ', k)
    k = re.sub(r'다시\s*한\s*번', '다시', k)
    k = re.sub(r'\s+', ' ', k).strip()
    k = re.sub(r'^(a|b|나|나는|내가|저|저는|네|예|아니요|아니)\s+', '', k)
    return k


def card_score(c):
    n = len(str(c['en']).split())
    if re.match(r'^(no|yes|a|b)\b', str(c['en']).strip(), re.I):
        n -= 1
    return n


def cardable_sentence(en):
    s = str(en or '').strip()
    if not s:
        return False
    words = len(s.split())
    if words < 2:
        return False
    if words < 3 and not re.match(r'^["\'A-Z0-9]', s):
        return False
    return True


def is_english(s):
    s = str(s or '')
    return bool(re.search(r'[a-zA-Z]', s)) and not HANGUL.search(s)


def q_sentence(q):
    t = q.get('type')
    if t == 'type':
        ans = str(q.get('answer') or '')
        if q.get('sentence'):
            return str(q['sentence']).replace('___', ans)
        return ans
    if t == 'blank':
        opts = q.get('options') or []
        i = q.get('answer')
        o = opts[i] if isinstance(i, int) and 0 <= i < len(opts) else ''
        return str(q.get('sentence') or '').replace('___', str(o), 1)
    if t == 'choice':
        opts = q.get('options') or []
        i = q.get('answer')
        return (opts[i] if isinstance(i, int) and 0 <= i < len(opts) else '') or ''
    return q.get('en') or ''


def order_units(us):
    idx = list(enumerate(us))
    idx.sort(key=lambda p: (p[1].get('date') or '', p[0]), reverse=True)
    return [u for _, u in idx]


def build_deck(units):
    raw = []
    dropped = []

    def put(en, ko, pron, tip, u, l, origin, strict):
        en = str(en if en is not None else '').strip()
        ko = str(ko if ko is not None else '').strip()
        reason = None
        if not en or not is_english(en):
            reason = '영어 아님'
        elif not ko or not HANGUL.search(ko):
            reason = '한국어 뜻 없음'
        elif strict and not cardable_sentence(en):
            reason = '문장 아님'
        elif strict and re.match(r'^(a|b)\s*[:,]', en, re.I):
            reason = '대화 연습 문장'
        if reason:
            dropped.append({'en': en, 'ko': ko, 'origin': origin, 'why': reason,
                            'unit': u.get('id'), 'lesson': l.get('id')})
            return
        raw.append({'key': normalize(en), 'dk': card_key(en), 'koKey': card_ko_key(ko), 'en': en, 'ko': ko, 'own': not strict,
                    'pron': str(pron or ''), 'tip': str(tip or ''),
                    'unit': u.get('id'), 'lesson': l.get('id'), 'origin': origin})

    for u in order_units(units):
        for l in (u.get('lessons') or []):
            for p in (l.get('phrases') or []):
                if not p or p.get('noCard'):
                    continue
                put(p.get('en'), p.get('ko'), p.get('pron'), '', u, l, 'phrase', False)
            for i, q in enumerate(l.get('questions') or []):
                if not q or q.get('noCard'):
                    continue
                if q.get('type') == 'type' and ' ' not in str(q.get('answer') or '').strip():
                    dropped.append({'en': q_sentence(q), 'ko': q.get('ko'), 'unit': u.get('id'),
                                    'lesson': l.get('id'), 'origin': 'q[%d]:type' % i, 'why': '단어 받아쓰기'})
                    continue
                put(q_sentence(q), q.get('ko'), q.get('pron') or '', q.get('explain') or q.get('tip') or '',
                    u, l, 'q[%d]:%s' % (i, q.get('type')), True)

    def fill(cur, c):
        if not cur['pron'] and c['pron']:
            cur['pron'] = c['pron']
        if not cur['tip'] and c['tip']:
            cur['tip'] = c['tip']

    def adopt(cur, c):
        pron, tip = cur['pron'], cur['tip']
        cur['en'] = c['en']
        cur['key'] = c['key']
        cur['dk'] = c['dk']
        cur['own'] = cur['own'] or c['own']
        cur['ko'] = c['ko'] or cur['ko']
        cur['pron'] = pron or c['pron']
        cur['tip'] = tip or c['tip']
        cur['unit'] = c['unit']
        cur['lesson'] = c['lesson']
        cur['origin'] = c['origin']

    by_en, lst, merges = {}, [], []
    for c in raw:
        cur = by_en.get(c['dk'])
        if not cur:
            by_en[c['dk']] = c
            lst.append(c)
            continue
        fill(cur, c)
        merges.append((cur, c, '표기'))
        if not cur['own'] and c['own']:
            adopt(cur, c)

    by_ko, out = {}, []
    for c in lst:
        if not c['koKey']:
            out.append(c)
            continue
        cur = by_ko.get(c['koKey'])
        if not cur:
            by_ko[c['koKey']] = c
            out.append(c)
            continue
        fill(cur, c)
        merges.append((cur, c, '뜻'))
        if (card_score(c) > card_score(cur)) if cur['own'] == c['own'] else c['own']:
            adopt(cur, c)
    return out, merges, dropped


def pairs_report(deck):
    import difflib
    def toks(s):
        return set(re.findall(r"[a-z']+", s.lower()))
    out = []
    for i in range(len(deck)):
        for j in range(i + 1, len(deck)):
            a, b = deck[i], deck[j]
            ta, tb = toks(a['en']), toks(b['en'])
            jac = len(ta & tb) / max(1, len(ta | tb))
            sim = difflib.SequenceMatcher(None, a['koKey'], b['koKey']).ratio()
            if sim >= 0.8 and jac >= 0.3:
                out.append((jac, sim, a, b))
    out.sort(key=lambda p: (-p[1], -p[0]))
    return out


def main():
    units = load_units()
    deck, merges, dropped = build_deck(units)

    if '--json' in sys.argv:
        print(json.dumps(deck, ensure_ascii=False, indent=1))
        return 0

    bad = [c for c in deck if re.search(r'부대찌개|budae|jjigae', c['en'] + ' ' + c['ko'], re.I)]
    no_ko = [c for c in deck if not c['ko'].strip()]
    en_ko = [c for c in deck if c['ko'].strip() and not HANGUL.search(c['ko'])]
    one = [c for c in deck if len(c['en'].split()) < 2]

    print('DECK %d장 (합쳐진 중복 %d건, 카드에서 뺀 항목 %d개)' % (len(deck), len(merges), len(dropped)))
    print('[1] 부대찌개 카드 %d장' % len(bad))
    for c in bad:
        print('    %r / %r' % (c['en'], c['ko']))
    print('[2] 한국어 뜻 없는 카드 %d장' % len(no_ko))
    for c in no_ko:
        print('    %r' % c['en'])
    print('[3] 뜻이 한국어가 아닌 카드 %d장' % len(en_ko))
    for c in en_ko:
        print('    %r / %r' % (c['en'], c['ko']))
    print('[4] 단어 하나짜리 카드 %d장' % len(one))
    for c in one:
        print('    %r / %r' % (c['en'], c['ko']))

    keys = [c['key'] for c in deck]
    print('[5] 영어 키 중복 %d건' % (len(keys) - len(set(keys))))
    kok = [c['koKey'] for c in deck if c['koKey']]
    print('[6] 한국어 뜻 키 중복 %d건' % (len(kok) - len(set(kok))))

    if '--pairs' in sys.argv:
        print('\n[7] 비슷한 카드 (뜻 유사도 0.8↑, 영어 겹침 0.3↑) %d쌍' % len(pairs_report(deck)))
        for jac, sim, a, b in pairs_report(deck):
            print('    j=%.2f s=%.2f | %-45r %-28r || %-45r %r' % (jac, sim, a['en'], a['ko'], b['en'], b['ko']))

    if '--dropped' in sys.argv:
        print('\n[8] 카드에서 뺀 항목')
        for d in dropped:
            print('    %-14s %-14s %-16s %-45r ko=%r' % (d['unit'], d['lesson'], d['origin'], d['en'], d['ko']))

    if '--merges' in sys.argv:
        print('\n[9] 합쳐진 카드')
        for cur, c, why in merges:
            print('    (%s) %-45r %-28r <= %-45r %r' % (why, cur['en'], cur['ko'], c['en'], c['ko']))
    return 0


if __name__ == '__main__':
    sys.exit(main())
