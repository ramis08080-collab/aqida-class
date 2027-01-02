# -*- coding: utf-8 -*-
"""Собирает content/part635.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 7 — Часть 18, с. 686–715)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part635 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part635.json",
)

data = {
    "part": 635,
    "level": 635,
    "title": "Часть 18. Китаб аль-фараид (ч. 2): Баб аль-‘асабат, основания задач (усуль аль-масаиль), аль-‘ауль, ар-радд, ат-тасхих и аль-мунасахат",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
