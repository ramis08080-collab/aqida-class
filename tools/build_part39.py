# -*- coding: utf-8 -*-
"""Собирает content/part39.json (Шарх аль-Кава‘ид аль-Мусля — Часть 13, с. 231–242)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part39 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part39.json")

data = {
    "level": 39,
    "title": "Часть 13. Правило 2 о доказательствах: оставление текстов на их внешнем смысле (захир)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
