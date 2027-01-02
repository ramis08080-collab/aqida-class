# -*- coding: utf-8 -*-
"""Собирает content/part551.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 3 — Часть 15, с. 458–493)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part551 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part551.json",
)

data = {
    "part": 551,
    "level": 551,
    "title": "Часть 15. Глава о пятничной молитве (ч. 2): оседлость, опоздание, две хутбы и их условия, сунны и запрет множественности мечетей",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
