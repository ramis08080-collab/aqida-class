# -*- coding: utf-8 -*-
"""Собирает content/part40.json (Шарх аль-Кава‘ид аль-Мусля — Часть 14, с. 243–258)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part40 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part40.json")

data = {
    "level": 40,
    "title": "Часть 14. Правило 3 о доказательствах: известность смысла, неизвестность образа и опровержение тафвида",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
