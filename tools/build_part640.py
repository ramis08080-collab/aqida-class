# -*- coding: utf-8 -*-
"""Собирает content/part640.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 8 — Часть 2, с. 49–109)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part640 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part640.json",
)

data = {
    "part": 640,
    "level": 640,
    "title": "Часть 2. Китаб ан-Никах (ч. 2): условия никаха — определение супругов, согласие (рида), опекун (вали) и свидетели",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
