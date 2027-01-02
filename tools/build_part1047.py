#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1047.l1 import LESSON as L1
from part1047.l2 import LESSON as L2
from part1047.l3 import LESSON as L3
from part1047.l4 import LESSON as L4
from part1047.exam import EXAM

PART = {
    "part": 1047,
    "level": 1047,
    "title": "Часть 47. Тайаммум (ч. 3): хадис ‘Аммара ибн Ясира и разбор хадиса Ибн ‘Умара (№129–130)",
    "pass_pct": 80,
    "source": "«Фатх Зу-ль-Джаляль ва-ль-Икрам» (т. 1, стр. 608–618, хадисы №129–130)",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part1047.json")
with open(out, "w", encoding="utf-8") as f:
    json.dump(PART, f, ensure_ascii=False, indent=2)

total_q = sum(len(l["questions"]) for l in PART["lessons"])
print(f"Written {out}: {len(PART['lessons'])} lessons, {total_q} questions")
