# -*- coding: utf-8 -*-
"""Собирает content/part626.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 7 — Часть 9, с. 343–374)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part626 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part626.json",
)

data = {
    "part": 626,
    "level": 626,
    "title": "Часть 9. Баб аль-вади‘а: хранение имущества, банковские вклады как заём, хирз аль-мисль, обязанности хранителя и разногласия",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
