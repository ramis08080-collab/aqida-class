# -*- coding: utf-8 -*-
"""Собирает content/part603.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 6 — Часть 8, с. 238–269)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part603 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part603.json",
)

data = {
    "part": 603,
    "level": 603,
    "title": "Часть 8. Баб аль-хияр (ч. 3): завершение хияра при сообщении цены, разногласие сторон, отказ от передачи и изменение описанного товара",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
