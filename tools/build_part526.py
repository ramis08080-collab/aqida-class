# -*- coding: utf-8 -*-
"""Собирает content/part526.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 2 — Часть 9, с. 281–318)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part526 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part526.json",
)

data = {
    "part": 526,
    "level": 526,
    "title": "Часть 9. Баб сыфат ас-салят (ч. 2): ду‘а истифтах, исти‘аза, басмаля и чтение аль-Фатихи",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
