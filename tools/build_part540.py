# -*- coding: utf-8 -*-
"""Собирает content/part540.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 3 — Часть 4, с. 105–137)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part540 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part540.json",
)

data = {
    "part": 540,
    "level": 540,
    "title": "Часть 4. Глава о добровольной молитве (ч. 4): запретные времена (аукат ан-нахй), молитвы с причиной и отличия нафля от фарда",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
