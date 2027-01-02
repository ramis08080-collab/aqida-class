# -*- coding: utf-8 -*-
"""Собирает content/part574.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 4 — Часть 18, с. 566–600)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part574 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part574.json",
)

data = {
    "part": 574,
    "level": 574,
    "title": "Часть 18. Китаб ас-саум (ч. 4): половая близость днём в Рамадан, искупление (каффара) и возмещение пропущенных дней поста",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
