# -*- coding: utf-8 -*-
"""Собирает content/part49.json (Шарх аль-Кава‘ид аль-Мусля — Часть 23, с. 432–451)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part49 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part49.json")

data = {
    "level": 49,
    "title": "Часть 23. Примеры 13–15: «Наши Руки», присяга (48:10) и хадис «О сын Адама, Я болел…»",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
