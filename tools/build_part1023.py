# -*- coding: utf-8 -*-
"""Собирает content/part1023.json (Фатх Зу-ль-Джаляль ва-ль-Икрам, Том 1 — Часть 23, с. 364–374)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1023 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part1023.json",
)

data = {
    "part": 1023,
    "level": 1023,
    "title": "Часть 23. Глава о протирании хуффов (ч. 3): хадисы №63–65 — чалма, носки, обмотки, очищение землёй и рухса",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
