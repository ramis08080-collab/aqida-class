# -*- coding: utf-8 -*-
"""Собирает content/part645.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 8 — Часть 7, с. 293–325)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part645 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part645.json",
)

data = {
    "part": 645,
    "level": 645,
    "title": "Часть 7. Баб ас-садак (ч. 2): право собственности на махр, развод до близости, аль-муфаввада и аль-мут‘а",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
