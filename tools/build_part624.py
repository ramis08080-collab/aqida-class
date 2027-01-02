# -*- coding: utf-8 -*-
"""Собирает content/part624.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 7 — Часть 7, с. 245–287)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part624 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part624.json",
)

data = {
    "part": 624,
    "level": 624,
    "title": "Часть 7. Баб аль-гасб (ч. 2): распоряжения узурпатора, споры, неизвестный владелец, порча имущества, ущерб от животных, самооборона и уничтожение запретного",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
