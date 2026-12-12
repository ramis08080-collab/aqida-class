# -*- coding: utf-8 -*-
"""Сборка content/part13.json из модулей tools/part13/ с нормализацией под движок и проверкой по ТЗ."""
import copy, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))

from part13 import l1, l2, l3, l4, exam

RAW_LESSONS = [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.LESSON]

SHARH_TITLES = {
    1: [
        'Взаимная любовь Аллаха и Его приближённых; аят испытания (3:31) — стр. 228–229',
        'Три группы в вопросе любви; опровержение отрицающих и аш‘аритов — стр. 230–231',
        'Следование Посланнику и опасность нововведений (бид‘а) — стр. 231–232',
    ],
    2: [
        'Любовь с обеих сторон (5:54) — стр. 233',
        'Аллах любит терпеливых (3:146); превосходство аль-хулля — стр. 233–234',
        'Аллах любит справедливых (49:9); право души, донорство, «аль-муксит» и «аль-касит» — стр. 234–237',
    ],
    3: [
        'Благодеяние (ихсан) к Творцу и творениям (2:195) — стр. 237–239',
        'Довольство (ар-рида) и неприязнь (аль-караха) Аллаха (39:7, 9:46) — стр. 239–240',
        'Довольство верующими (98:8) и разбор аш‘аритской формулы — стр. 241–242',
    ],
    4: [
        'Гнев Аллаха (48:6) и дурное мнение об Аллахе — стр. 243–244',
        'Опровержение му‘аттыля (16:106, 43:55) и почему Аллаха не описывают печалью — стр. 244–245',
        'Атрибуты воздаяния (аль-мукабаля): хитрость, перехитрение, насмешка и козни — стр. 245–246',
    ],
}

def check_text(s, ctx):
    if 'ﷺ' in s:
        raise ValueError(f'Найдено сокращение ﷺ в {ctx}: {s[:80]}')

LESSONS = []
for raw in RAW_LESSONS:
    L = copy.deepcopy(raw)
    if 'sub' in L and 'goal' not in L:
        L['goal'] = L.pop('sub')
    L.pop('matn', None)
    L.setdefault('theory', [])

    titles = SHARH_TITLES.get(L['n'], [])
    norm_s = []
    for b_idx, b in enumerate(L.get('sharh', [])):
        nb = {
            'title': b.get('title') or (titles[b_idx] if b_idx < len(titles) else f'Раздел {b_idx + 1}'),
            'matn_kind': b.get('matn_kind', 'matn'),
            'matn': b.get('matn') if isinstance(b.get('matn'), list) else ([b['matn_ar']] if b.get('matn_ar') else []),
            'matn_ru': b.get('matn_ru', ''),
            'body': b.get('body', []),
        }
        if nb['matn_ru']:
            check_text(nb['matn_ru'], f'L{L["n"]}.sharh[{b_idx}].matn_ru')
        for p_idx, item in enumerate(nb['body']):
            txt = item if isinstance(item, str) else item.get('text', '')
            check_text(txt, f'L{L["n"]}.sharh[{b_idx}].body[{p_idx}]')
        norm_s.append(nb)
    L['sharh'] = norm_s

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
    'level': 13,
    'title': 'Часть 13. Любовь, довольство, неприязнь и гнев Всевышнего Аллаха',
    'pass_pct': 85,
    'test_n': 30,
    'lessons': LESSONS,
}

out_path = os.path.join(ROOT, 'content', 'part13.json')
os.makedirs(os.path.dirname(out_path), exist_ok=True)
with open(out_path, 'w', encoding='utf-8') as f:
    json.dump(OUT, f, ensure_ascii=False, indent=2)

print('Generated:', out_path, 'lessons:', len(LESSONS))
