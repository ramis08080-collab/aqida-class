# -*- coding: utf-8 -*-
"""Собирает content/part631.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 7 — Часть 14, с. 550–580)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part631 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part631.json",
)

data = {
    "part": 631,
    "level": 631,
    "title": "Часть 14. Баб аль-хиба ва-ль-‘атыйя (ч. 2): дары при смертельной болезни (марад аль-маут), чума, три категории болезней и одиннадцать отличий ‘атыйи от васыйи",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
