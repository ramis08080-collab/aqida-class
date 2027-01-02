# -*- coding: utf-8 -*-
"""Собирает content/part572.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 4 — Часть 16, с. 496–530)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part572 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part572.json",
)

data = {
    "part": 572,
    "level": 572,
    "title": "Часть 16. Китаб ас-саум (ч. 2): немощные старики, беременные и кормящие, намерение в посте",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
