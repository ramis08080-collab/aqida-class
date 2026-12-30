# -*- coding: utf-8 -*-
"""Собирает content/part130.json (Шарх Фатх Рабб аль-Барийя би-тальхис аль-Хамавийя — Часть 11, с. 302–336)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part130 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part130.json",
)

data = {
    "level": 130,
    "title": "Часть 11. Главы 18 и 19: Речь Аллаха (аль-калям), Коран, «аль-ляфз ва-ль-мальфуз» и возникновение учения «та‘тыль»",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
