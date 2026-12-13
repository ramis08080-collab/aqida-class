# -*- coding: utf-8 -*-
"""Собирает content/part45.json (Шарх аль-Кава‘ид аль-Мусля — Часть 19, с. 357–374)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part45 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part45.json")

data = {
    "level": 45,
    "title": "Часть 19. Примеры 5 и 6 (ч. 1): сопутствие Аллаха (аль-ма‘ийя) и опровержение хулюля",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
