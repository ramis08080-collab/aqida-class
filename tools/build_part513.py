# -*- coding: utf-8 -*-
"""Собирает content/part513.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 1 — Часть 13, с. 473–500)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part513 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part513.json",
)

data = {
    "level": 513,
    "part": 513,
    "title": "Часть 13. Глава о менструации (Баб аль-хайд · ч. 1, с. 473–500)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
