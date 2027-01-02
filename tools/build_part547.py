# -*- coding: utf-8 -*-
"""Собирает content/part547.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 3 — Часть 11, с. 332–362)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part547 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part547.json",
)

data = {
    "part": 547,
    "level": 547,
    "title": "Часть 11. Баб салят ахль аль-а‘зар (ч. 1): молитва больного и начало молитвы путника (сокращение — каср)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
