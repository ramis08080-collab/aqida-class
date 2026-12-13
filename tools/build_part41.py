# -*- coding: utf-8 -*-
"""Собирает content/part41.json (Шарх аль-Кава‘ид аль-Мусля — Часть 15, с. 259–283)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part41 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part41.json")

data = {
    "level": 41,
    "title": "Часть 15. Правило 4 о доказательствах (ч. 1): контекст, отрицание маджаза и опровержение тамсиля",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
