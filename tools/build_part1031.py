# -*- coding: utf-8 -*-
"""Собирает content/part1031.json (Фатх Зу-ль-Джаляль ва-ль-Икрам, Том 1 — Часть 31, с. 445–454)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1031 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part1031.json",
)

data = {
    "part": 1031,
    "level": 1031,
    "title": "Часть 31. Завершение главы о нарушителях омовения (№78–85): джанаба и Коран, хиджама/катетер, сон и отпор шайтану",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
