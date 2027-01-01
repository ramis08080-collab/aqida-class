# -*- coding: utf-8 -*-
"""Собирает content/part510.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 1 — Часть 10, с. 338–378)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part510 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part510.json",
)

data = {
    "level": 510,
    "part": 510,
    "title": "Часть 10. Глава о полном омовении (Баб аль-гусль): причины, запреты, виды и сунны",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
