# -*- coding: utf-8 -*-
"""Собирает content/part1030.json (Фатх Зу-ль-Джаляль ва-ль-Икрам, Том 1 — Часть 30, с. 433–444)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1030 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part1030.json",
)

data = {
    "part": 1030,
    "level": 1030,
    "title": "Часть 30. Нарушители омовения (ч. 7): хадисы №76–78 — омывание покойного, Мусхаф без вуду и зикр во все времена",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
