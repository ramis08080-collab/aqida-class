# -*- coding: utf-8 -*-
"""Собирает content/part637.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 7 — Часть 20, с. 746–773)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part637 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part637.json",
)

data = {
    "part": 637,
    "level": 637,
    "title": "Часть 20. Китаб аль-Фараид (ч. 4): препятствия к наследованию, наследование разведённой, признание сонаследника, убийца, частично свободный и аль-валя’",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
