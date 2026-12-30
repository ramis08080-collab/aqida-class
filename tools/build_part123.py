# -*- coding: utf-8 -*-
"""Собирает content/part123.json (Шарх Фатх Рабб аль-Барийя би-тальхис аль-Хамавийя — Часть 4, с. 101–126)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part123 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part123.json",
)

data = {
    "level": 123,
    "title": "Часть 4. Глава 3, ч. 2: Искажение (тахриф), отрицание (та‘тыль), придание образа (такйиф), уподобление (тамсиль) и отклонение (ильхад)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
