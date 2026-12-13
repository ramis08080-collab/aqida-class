"""Собирает указатель уроков content/index.json из файлов content/part*.json и проверяет формат вопросов."""
import glob, json, os, re

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
idx = {}

for path in sorted(glob.glob(os.path.join(R, 'content', 'part*.json'))):
    m = re.search(r'part(\d+)\.json$', path)
    if not m:
        continue
    code = int(m.group(1))
    with open(path, encoding='utf-8') as f:
        d = json.load(f)
    ids = set()
    for i, l in enumerate(d['lessons']):
        assert l['n'] == i + 1, (code, l['n'])
        for q in l['questions']:
            assert q['id'] not in ids, f"Duplicate id: {q['id']}"
            assert len(q['options']) == 4, f"Need 4 options: {q['id']}"
            assert len(set(q['options'])) == 4, f"Duplicate options: {q['id']}"
            assert 0 <= q['answer'] < 4, f"Invalid answer: {q['id']}"
            ids.add(q['id'])
        assert len(l['questions']) >= l['test_n'], (code, l['n'])
    idx[str(code)] = {
        'pass_pct': d['pass_pct'],
        'lessons': [
            {
                'n': l['n'],
                'title': l['title'],
                'goal': l.get('goal') or '',
                'review': bool(l.get('review')),
                'final': bool(l.get('final')),
                'unit': l.get('unit') or '',
                'q_n': len(l['questions'])
            }
            for l in d['lessons']
        ]
    }

out = os.path.join(R, 'content', 'index.json')
with open(out, 'w', encoding='utf-8') as f:
    json.dump(idx, f, ensure_ascii=False, separators=(',', ':'))

for k, v in idx.items():
    print(f"Part {k}: {len(v['lessons'])} lessons")
