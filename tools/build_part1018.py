# -*- coding: utf-8 -*-
"""Собирает content/part1018.json (Фатх Зу-ль-Джаляль ва-ль-Икрам, Том 1 — Часть 18, с. 309–320)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1018 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part1018.json",
)

data = {
    "part": 1018,
    "level": 1018,
    "title": "Часть 18. Глава об омовении (ч. 8): хадисы №47–51 — тартиб, локти/правило «иля» и тасмия в вуду",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
