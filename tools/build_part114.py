# -*- coding: utf-8 -*-
"""Собирает content/part114.json (Шарх аль-‘Акида аль-Васитийя — Часть 20, с. 475–501)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part114 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part114.json")

data = {
    "level": 114,
    "title": "Часть 20. Две ступени веры в Предопределение: Знание, Запись, Воля и Сотворение деяний",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
