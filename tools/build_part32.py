# -*- coding: utf-8 -*-
"""Собирает content/part32.json (Шарх аль-Кава‘ид аль-Мусля — Часть 6, с. 104–122)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part32 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part32.json")

data = {
    "level": 32,
    "title": "Часть 6. 99 имён из Корана и Сунны и Правило 7 (ильхад в именах Аллаха)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
