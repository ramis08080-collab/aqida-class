# -*- coding: utf-8 -*-
"""Собирает content/part56.json (Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид — Часть 2, с. 32–49)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part56 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part56.json")

data = {
    "level": 56,
    "title": "Часть 2. Десять заповедей (6:151–153), хадис Му‘аза и вопросы вступительной главы (масаиль 1–24)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
