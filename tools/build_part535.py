# -*- coding: utf-8 -*-
"""Собирает content/part535.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 2 — Часть 18, с. 587–619)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part535 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part535.json",
)

data = {
    "part": 535,
    "level": 535,
    "title": "Часть 18. Глава о земном поклоне при забывчивости (ч. 1): причины сахв, добавление действий и слов, таслим до завершения, разговор, смех, дутьё и плач",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
