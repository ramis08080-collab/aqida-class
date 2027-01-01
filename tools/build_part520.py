# -*- coding: utf-8 -*-
"""Собирает content/part520.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 2 — Часть 3, с. 73–106)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part520 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part520.json",
)

data = {
    "part": 520,
    "level": 520,
    "title": "Часть 3. Баб шурут ас-салят (ч. 3): сокрытие ‘аурата (ч. 1)",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
