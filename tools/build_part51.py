# -*- coding: utf-8 -*-
"""Собирает content/part51.json (Шарх аль-Кава‘ид аль-Мусля — Часть 25, с. 468–481)."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part51 import l1, l2, l3, l4, exam

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part51.json")

data = {
    "level": 51,
    "title": "Часть 25. Заключение: мазхаб аль-Аш‘ари, мерило истины, заслуги учёных и два взгляда на ошибившегося",
    "pass_pct": 80,
    "lessons": [l1.LESSON, l2.LESSON, l3.LESSON, l4.LESSON, exam.EXAM],
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Written {OUT}: {len(data['lessons'])} lessons, {sum(len(l['questions']) for l in data['lessons'])} questions")
