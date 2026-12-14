#!/usr/bin/env python3
"""daily-lessons.js(DL_APP_UNITS) 검사.

앱(app.js)의 validateUnitInput()이 실제로 통과시킬 수 있는지 같은 규칙으로 확인하고,
콘텐츠 검증 스크립트(validate_content.py)의 오타 휴리스틱도 함께 적용한다.

사용법: python3 tools/check_app_units.py
"""
import os
import re
import sys

import esprima

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TYPES = {'assemble', 'choice', 'blank', 'listen', 'shadow', 'type'}

errors = []
warnings = []


def err(m):
    errors.append(m)


def warn(m):
    warnings.append(m)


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
    for attr in ('body', 'declarations', 'init', 'expression', 'properties', 'value',
                 'elements', 'left', 'right', 'argument', 'callee', 'arguments', 'object'):
        if hasattr(node, attr):
            walk(getattr(node, attr), visit)


def load_units(path):
    src = open(path, encoding='utf-8').read()
    try:
        tree = esprima.parseScript(src)
    except Exception as exc:  # noqa: BLE001
        sys.exit('JS 문법 오류: %s -> %s' % (path, exc))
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
    return to_py(found[0]), src


def nonempty(v):
    return isinstance(v, str) and bool(v.strip())


def check_heuristics(val, where):
    if '  ' in val:
        err('이중 공백: %r (%s)' % (val[:60], where))
    if val != val.strip():
        err('앞뒤 공백: %r (%s)' % (val[:60], where))
    if re.search(r'[가-힣][A-Za-z][가-힣]', val):
        err('한글-라틴 혼용 의심: %r (%s)' % (val[:60], where))
    if re.search(r'\s[,.;:?!]', val):
        err('문장부호 앞 공백: %r (%s)' % (val[:60], where))
    if re.search(r'[?!]{2,}', val):
        err('문장부호 반복: %r (%s)' % (val[:60], where))
    if re.search(r'[\u3131-\u318E]{2,}', val):
        err('조합되지 않은 한글 자모: %r (%s)' % (val[:60], where))
    if val.count('(') != val.count(')'):
        warn('괄호 불균형: %r (%s)' % (val[:60], where))
    if val.count("'") % 2 == 1:
        warn("따옴표 불균형 의심: %r (%s)" % (val[:60], where))


def main():
    units, src = load_units(os.path.join(ROOT, 'daily-lessons.js'))
    if not isinstance(units, list):
        sys.exit('DL_APP_UNITS가 배열이 아닙니다')

    ids = {}
    total_q = 0
    summary = []
    for u in units:
        uid = u.get('id')
        if not uid:
            err('빈 유닛 id')
            continue
        if uid in ids:
            err('유닛 id 중복: %s' % uid)
        ids[uid] = True
        # validateUnitInput: id는 'ai-' 접두 + 영문/숫자/_-
        if not re.fullmatch(r'ai-[A-Za-z0-9_-]+', str(uid)):
            err('%s.validateUnitInput: id 정규화 후 ai- 접두가 아님 (%r)' % (uid, uid))
        for k in ('title', 'subtitle', 'emoji', 'color'):
            if not nonempty(u.get(k)):
                warn('%s: %s 값이 비어 있음' % (uid, k))
        lessons = u.get('lessons')
        if not isinstance(lessons, list) or not lessons:
            err('%s: lessons 배열이 비어 있음' % uid)
            continue
        uq = 0
        for li, les in enumerate(lessons):
            where = '레슨 %d(%s)' % (li + 1, les.get('id'))
            for k in ('id', 'title', 'emoji', 'intro'):
                if not nonempty(les.get(k)):
                    err('%s: %s 비어 있음' % (where, k))
            phrases = les.get('phrases') or []
            if not isinstance(phrases, list) or len(phrases) < 1:
                err('%s: phrases 없음' % where)
            for pi, p in enumerate(phrases):
                if not nonempty(p.get('en')) or not nonempty(p.get('ko')):
                    err('%s.phrases[%d]: en/ko 필요' % (where, pi))
            qs = les.get('questions') or []
            if not qs:
                err('%s: questions 비어 있음 (validateUnitInput 규칙)' % where)
            for qi, q in enumerate(qs):
                qw = '%s.questions[%d]' % (where, qi)
                t = q.get('type')
                if t not in TYPES:
                    err('%s: type 오류 %r' % (qw, t))
                    continue
                if t in ('assemble', 'shadow'):
                    if not nonempty(q.get('en')):
                        err('%s: en 필요' % qw)
                    if not nonempty(q.get('ko')):
                        err('%s: ko 필요' % qw)
                    if t == 'assemble' and not nonempty(q.get('tip')):
                        warn('%s: tip 없음' % qw)
                    uq += 1
                    continue
                if t == 'type':
                    # 직접 쓰기: answer(정답) 필수, sentence는 선택이지만 있으면 ___ 포함
                    if not nonempty(q.get('answer')):
                        err('%s: answer(정답) 필요' % qw)
                    if not nonempty(q.get('prompt')) and not nonempty(q.get('ko')):
                        err('%s: prompt 또는 ko 필요' % qw)
                    sent = q.get('sentence')
                    if sent is not None and '___' not in str(sent):
                        err('%s: sentence에 ___ 필요' % qw)
                    if not nonempty(q.get('tip')) and not nonempty(q.get('explain')):
                        warn('%s: tip 없음' % qw)
                    acc = q.get('accept')
                    if acc is not None and not isinstance(acc, list):
                        err('%s: accept는 배열이어야 함' % qw)
                    elif isinstance(acc, list):
                        for ai, a in enumerate(acc):
                            if not nonempty(a):
                                err('%s.accept[%d]: 빈 값' % (qw, ai))
                            elif str(a).strip().lower() == str(q.get('answer', '')).strip().lower():
                                warn('%s.accept[%d]: answer와 같은 값 %r' % (qw, ai, a))
                    uq += 1
                    continue
                opts = [o for o in (q.get('options') or []) if nonempty(o)]
                ans = q.get('answer')
                if t == 'choice' and not nonempty(q.get('prompt')):
                    err('%s: prompt 필요' % qw)
                if t == 'listen' and not nonempty(q.get('en')):
                    err('%s: en 필요' % qw)
                if t == 'blank' and not (nonempty(q.get('sentence')) and '___' in str(q.get('sentence'))):
                    err('%s: sentence에 ___ 필요' % qw)
                if len(opts) < 2:
                    err('%s: options 2개 이상 필요' % qw)
                if not isinstance(ans, int) or ans < 0 or ans >= len(opts):
                    err('%s: answer 범위 오류 %r' % (qw, ans))
                if len({str(o).lower().strip() for o in opts}) != len(opts):
                    err('%s: 보기 중복' % qw)
                if t == 'listen' and isinstance(ans, int) and 0 <= ans < len(opts) \
                        and opts[ans] != q.get('en'):
                    err('%s: listen 정답 보기 != en' % qw)
                if t == 'blank' and isinstance(ans, int) and 0 <= ans < len(opts):
                    filled = str(q['sentence']).replace('___', str(opts[ans]), 1)
                    if '  ' in filled:
                        err('%s: 빈칸 채우면 이중 공백' % qw)
                    if not nonempty(q.get('ko')):
                        err('%s: ko 필요' % qw)
                if t == 'choice' and not nonempty(q.get('explain')):
                    warn('%s: explain 없음' % qw)
                if t in ('blank', 'listen') and not nonempty(q.get('explain')):
                    warn('%s: explain 없음' % qw)
                uq += 1
            for pi, p in enumerate(phrases):
                pass
        # 오타 휴리스틱 (콘텐츠 전체 문자열)

        def collect(obj, prefix):
            if isinstance(obj, dict):
                for k, v in obj.items():
                    collect(v, prefix + '.' + str(k))
            elif isinstance(obj, list):
                for i, v in enumerate(obj):
                    collect(v, prefix + '[%d]' % i)
            elif isinstance(obj, str):
                check_heuristics(obj, prefix)

        collect(u, uid)
        total_q += uq
        summary.append((uid, u.get('title'), len(lessons), uq))

    print('DL_APP_UNITS 검사')
    for uid, title, nl, nq in summary:
        print('  %-22s %-34s 레슨 %d · 문항 %d' % (uid, title, nl, nq))
    print('유닛 %d개 · 총 문항 %d' % (len(units), total_q))
    print('오류 %d건 / 경고 %d건' % (len(errors), len(warnings)))
    for e in errors:
        print('  ERROR', e)
    for w in warnings:
        print('  WARN ', w)
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
