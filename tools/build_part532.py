# -*- coding: utf-8 -*-
"""Собирает content/part532.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 2 — Часть 15, с. 508–538)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part532 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part532.json",
)

data = {
    "part": 532,
    "level": 532,
    "title": "Часть 15. Глава об описании молитвы (ч. 8): чтение концовок сур, тасбих и тасфик, плевание, сутра, прохождение перед молящимся и ду‘а при аятах угрозы и милости",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
