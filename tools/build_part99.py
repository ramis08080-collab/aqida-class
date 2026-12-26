# -*- coding: utf-8 -*-
"""Собирает content/part99.json (Шарх аль-‘Акида аль-Васитийя — Часть 5, с. 115–140)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part99 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part99.json")

data = {
    "level": 99,
    "title": "Часть 5. Сура «аль-Ихляс», Аят аль-Курси и имена Аллаха: Первый, Последний, Живой, Знающий",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
