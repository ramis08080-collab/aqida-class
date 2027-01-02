# -*- coding: utf-8 -*-
"""Собирает content/part1007.json (Фатх Зу-ль-Джаляль ва-ль-Икрам, Том 1 — Часть 7, с. 160–173)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1007 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part1007.json",
)

data = {
    "part": 1007,
    "level": 1007,
    "title": "Часть 7. Глава о сосудах (финал): хадисы №20–23 — посуда людей Писания, бурдюк и скрепа",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
