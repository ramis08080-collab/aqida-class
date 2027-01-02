# -*- coding: utf-8 -*-
"""Собирает content/part1020.json (Фатх Зу-ль-Джаляль ва-ль-Икрам, Том 1 — Часть 20, с. 331–344)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1020 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part1020.json",
)

data = {
    "part": 1020,
    "level": 1020,
    "title": "Часть 20. Завершение главы об омовении: дуа, мудд/са‘ (№56), зикр после вуду, 8 врат Рая и 5 условий таубы (№57)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
