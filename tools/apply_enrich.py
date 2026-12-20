# -*- coding: utf-8 -*-
"""Добавляет термины и практику (drills) из tools/enrich/partNN.json в content/partNN.json.
Запускать после build_partNN.py. Формат: {"1": {"terms": [{"ar","ru"}], "drills": [...]}, ... "4": ...}"""
import json, glob, os, re, sys
n = 0
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), 'enrich', 'part*.json'))):
    p = re.search(r'part(\d+)\.json', f).group(1)
    e = json.load(open(f, encoding='utf-8'))
    cf = os.path.join(os.path.dirname(__file__), '..', 'content', f'part{p}.json')
    d = json.load(open(cf, encoding='utf-8'))
    for l in d['lessons']:
        x = e.get(str(l['n']))
        if x:
            l['terms'] = x.get('terms', []); l['drills'] = x.get('drills', []); n += 1
    json.dump(d, open(cf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('enriched lessons:', n)
