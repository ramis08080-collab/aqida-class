# -*- coding: utf-8 -*-
"""Собирает content/part615.json (аш-Шарх аль-Мумти‘ ‘аля Зад аль-Мустакни‘, Том 6 — Часть 20, с. 658–683)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part615 import l1, l2, l3, l4, exam

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "content",
    "part615.json",
)

data = {
    "part": 615,
    "level": 615,
    "title": "Часть 20. Баб аль-хаджр (ч. 2): признаки совершеннолетия (булюг), благоразумие (рушд), обязанности опекуна и обязательства раба",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(
    f"Written {OUT}: {len(data['lessons'])} lessons, "
    f"{sum(len(l['questions']) for l in data['lessons'])} questions"
)
