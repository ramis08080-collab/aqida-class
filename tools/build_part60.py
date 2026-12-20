# -*- coding: utf-8 -*-
"""Собирает content/part60.json (Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид — Часть 6, с. 115–136)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part60 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part60.json")

data = {
    "level": 60,
    "title": "Часть 6. Толкование таухида и свидетельства «ля иляха илля Ллах»; ношение кольца и нити",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
