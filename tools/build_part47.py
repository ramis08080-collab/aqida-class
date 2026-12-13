# -*- coding: utf-8 -*-
"""Собирает content/part47.json (Шарх аль-Кава‘ид аль-Мусля — Часть 21, с. 391–406)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part47 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part47.json")

data = {
    "level": 47,
    "title": "Часть 21. Примеры 5 и 6 (ч. 3): доводы возвышенности Аллаха и разъяснение автора о сопутствии",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
