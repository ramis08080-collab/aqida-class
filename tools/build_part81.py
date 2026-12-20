# -*- coding: utf-8 -*-
"""Собирает content/part81.json (Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид — Часть 27, с. 588–610)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part81 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part81.json")

data = {
    "level": 81,
    "title": "Часть 27. Запрет равнять с Аллахом, клятва не Аллахом и слова «как пожелал Аллах и пожелал ты»",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
