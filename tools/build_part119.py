# -*- coding: utf-8 -*-
"""Собирает content/part119.json (Шарх аль-‘Акида аль-Васитийя — Часть 25, финал, с. 594–612)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part119 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part119.json",
)

data = {
    "level": 119,
    "title": "Часть 25. Финал книги: благочестие к родителям, 73 течения, Победоносная община и заключение",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
