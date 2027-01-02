# -*- coding: utf-8 -*-
"""Собирает content/part569.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 4 — Часть 13, с. 396–438)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part569 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part569.json",
)

data = {
    "part": 569,
    "level": 569,
    "title": "Часть 13. Баб ахль аз-закят (ч. 2): получатели закята, препятствия к получению и добровольная милостыня",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
