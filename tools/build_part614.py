# -*- coding: utf-8 -*-
"""Собирает content/part614.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 6 — Часть 19, с. 631–657)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part614 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part614.json",
)

data = {
    "part": 614,
    "level": 614,
    "title": "Часть 19. Баб аль-хаджр (ч. 1): ограничение дееспособности банкрота, раздел имущества, отсроченные долги и хаджр ради собственной пользы",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
