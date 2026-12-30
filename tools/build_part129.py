# -*- coding: utf-8 -*-
"""Собирает content/part129.json (Шарх Фатх Рабб аль-Барийя би-тальхис аль-Хамавийя — Часть 10, с. 265–301)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part129 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part129.json",
)

data = {
    "level": 129,
    "title": "Часть 10. Главы 14–17: Лик Аллаха, две Руки, Пальцы, два Глаза и их грамматические формы",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
