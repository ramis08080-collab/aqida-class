# -*- coding: utf-8 -*-
"""Собирает content/part585.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 5 — Часть 8, с. 226–260)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part585 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part585.json",
)

data = {
    "part": 585,
    "level": 585,
    "title": "Часть 8. Баб духуль Макка (ч. 1): вход в Мекку, таваф, идтиба‘, рамаль, Чёрный камень, Йеменский угол и условия тавафа",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
