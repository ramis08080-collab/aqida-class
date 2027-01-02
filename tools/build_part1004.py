# -*- coding: utf-8 -*-
"""Собирает content/part1004.json (Фатх Зу-ль-Джаляль ва-ль-Икрам, Том 1 — Часть 4, с. 95–114)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1004 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part1004.json",
)

data = {
    "part": 1004,
    "level": 1004,
    "title": "Часть 4. Глава о водах: хадис №10 (лакание собаки) и хадис №11 (чистота кошки)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
