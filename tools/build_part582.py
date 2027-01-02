# -*- coding: utf-8 -*-
"""Собирает content/part582.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 5 — Часть 5, с. 146–181)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part582 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part582.json",
)

data = {
    "part": 582,
    "level": 582,
    "title": "Часть 5. Баб махзурат аль-ихрам (ч. 2) и начало Баб аль-фидья: охота, брак, близость в ихраме и начало главы об искуплениях",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
