# -*- coding: utf-8 -*-
"""Сборка content/part22.json из модулей tools/part22/ с нормализацией под движок и проверкой по ТЗ."""
import copy, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))

from part22 import l1, l2, l3, exam

RAW_LESSONS = [l1.LESSON, l2.LESSON, l3.LESSON, exam.LESSON]

def check_text(s, ctx):
    if 'ﷺ' in s:
        raise ValueError(f'Найдено сокращение ﷺ в {ctx}: {s[:80]}')

LESSONS = []
for raw in RAW_LESSONS:
    L = copy.deepcopy(raw)
    if 'sub' in L and 'goal' not in L:
        L['goal'] = L.pop('sub')
    L.setdefault('theory', [])

    for b_idx, b in enumerate(L.get('sharh', [])):
        if b.get('matn_ru'):
            check_text(b['matn_ru'], f'L{L["n"]}.sharh[{b_idx}].matn_ru')
        for p_idx, item in enumerate(b.get('body', [])):
            txt = item if isinstance(item, str) else item.get('text', '')
            check_text(txt, f'L{L["n"]}.sharh[{b_idx}].body[{p_idx}]')

    norm_q = []
    for q in L.get('questions', []):
        prompt = q.get('prompt') or q.get('q')
        options = q.get('options') or q.get('opts')
        answer = q['answer'] if 'answer' in q else q['ans']
        explain = q.get('explain') or q.get('exp') or ''
        check_text(prompt, f'L{L["n"]}.{q["id"]}.prompt')
        for o in options:
            check_text(o, f'L{L["n"]}.{q["id"]}.option')
        check_text(explain, f'L{L["n"]}.{q["id"]}.explain')
        nq = {'id': q['id'], 'prompt': prompt, 'options': options, 'answer': answer, 'explain': explain}
        if q.get('ar'):
            nq['ar'] = q['ar']
        if q.get('kind'):
            nq['kind'] = q['kind']
        norm_q.append(nq)
    L['questions'] = norm_q
    L.setdefault('test_n', 30 if L.get('final') else len(norm_q))

    norm_d = []
    for d in L.get('drills', []):
        nd = {'t': d['t'], 'title': d.get('title') or d.get('q', '')}
        if d['t'] == 'pairs':
            items = d.get('items') or d.get('pairs') or []
            if len(items) < 4:
                continue
            nd['items'] = items
        elif d['t'] == 'sort':
            nd['groups'] = d['groups']
            nd['items'] = d['items']
        else:
            nd = d
        norm_d.append(nd)
    L['drills'] = norm_d
    LESSONS.append(L)

OUT = {
    'level': 22,
    'title': 'Часть 22. Вера в Последний день (часть 1): Воскрешение, свитки, Весы, заступничество, Водоём и Мост',
    'pass_pct': 85,
    'test_n': 30,
    'lessons': LESSONS,
}

out_path = os.path.join(ROOT, 'content', 'part22.json')
os.makedirs(os.path.dirname(out_path), exist_ok=True)
with open(out_path, 'w', encoding='utf-8') as f:
    json.dump(OUT, f, ensure_ascii=False, indent=2)

print('Generated:', out_path, 'lessons:', len(LESSONS))
