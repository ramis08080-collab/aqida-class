# -*- coding: utf-8 -*-
"""Собирает content/part55.json (Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид — Часть 1, с. 16–32)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part55 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part55.json")

data = {
    "level": 55,
    "title": "Часть 1. Открытие «Китаб ат-Таухид»: три вида таухида и аяты 51:56, 16:36, 17:23, 4:36",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
