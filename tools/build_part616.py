# -*- coding: utf-8 -*-
"""Собирает content/part616.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 6 — Часть 21, с. 684–721)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part616 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part616.json",
)

data = {
    "part": 616,
    "level": 616,
    "title": "Часть 21. Баб аль-вакаля (ч. 1): доверенность — определение, формы, сферы поручения, права Аллаха и людей, передоверие и аннулирование",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
