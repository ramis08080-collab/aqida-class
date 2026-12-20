# -*- coding: utf-8 -*-
"""Собирает content/part62.json (Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид — Часть 8, с. 164–187)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part62 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part62.json")

data = {
    "level": 62,
    "title": "Часть 8. Жертвоприношение не Аллаху и запрет закалывать в месте жертвоприношений не Аллаху",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
