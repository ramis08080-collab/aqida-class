# -*- coding: utf-8 -*-
"""Собирает content/part651.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 8 — Часть 13, с. 536–568)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part651 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part651.json",
)

data = {
    "part": 651,
    "level": 651,
    "title": "Часть 13. Китаб ат-Таляк (ч. 2): суннитский и нововведенческий (бид‘и) развод и троекратный развод одним словом",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
