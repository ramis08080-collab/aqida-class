# -*- coding: utf-8 -*-
"""Собирает content/part587.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 5 — Часть 10, с. 296–339)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part587 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part587.json",
)

data = {
    "part": 587,
    "level": 587,
    "title": "Часть 10. Баб сыфат аль-хадж (ч. 2): стояние на ‘Арафате, Муздалифа, бросание камешков, жертвоприношение, бритьё и таваф аль-ифада",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
