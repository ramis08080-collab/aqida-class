# -*- coding: utf-8 -*-
"""Собирает content/part98.json (Шарх аль-‘Акида аль-Васитийя — Часть 4, с. 88–115)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part98 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part98.json")

data = {
    "level": 98,
    "title": "Часть 4. Искажение (ильхад) в именах и знамениях, неприменимость кияса и прямой путь",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
