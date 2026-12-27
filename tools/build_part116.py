# -*- coding: utf-8 -*-
"""Собирает content/part116.json (Шарх аль-‘Акида аль-Васитийя — Часть 22, с. 526–549)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part116 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part116.json")

data = {
    "level": 116,
    "title": "Часть 22. Праведные халифы, семья Пророка, матери правоверных и воздержание от хулы на сподвижников",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
