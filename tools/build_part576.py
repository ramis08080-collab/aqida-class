# -*- coding: utf-8 -*-
"""Собирает content/part576.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 4 — Часть 20, с. 635–668)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part576 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part576.json",
)

data = {
    "part": 576,
    "level": 576,
    "title": "Часть 20. Китаб ас-саум (ч. 6): добровольный пост (окончание), запретные дни поста и Ночь предопределения (Ляйлят аль-Кадр)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
