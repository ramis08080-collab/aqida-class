# -*- coding: utf-8 -*-
"""Собирает content/part544.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 3 — Часть 8, с. 235–266)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part544 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part544.json",
)

data = {
    "part": 544,
    "level": 544,
    "title": "Часть 8. Баб салят аль-джама‘а · Имамат (ч. 2): сидячий имам, мухдис, уммий, посторонние женщины и различие намерений",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
