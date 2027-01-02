#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1041.l1 import LESSON as L1
from part1041.l2 import LESSON as L2
from part1041.l3 import LESSON as L3
from part1041.l4 import LESSON as L4
from part1041.exam import EXAM

PART = {
    "part": 1041,
    "level": 1041,
    "title": "Часть 41. Гусль и положение джунуба (ч. 3): пятничный гусль, хадис Самуры и чтение Корана (хадисы №114–116)",
    "pass_pct": 80,
    "source": "«Фатх Зу-ль-Джаляль ва-ль-Икрам» (т. 1, стр. 550–559, хадисы №114–116)",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part1041.json")
with open(out, "w", encoding="utf-8") as f:
    json.dump(PART, f, ensure_ascii=False, indent=2)

total_q = sum(len(l["questions"]) for l in PART["lessons"])
print(f"Written {out}: {len(PART['lessons'])} lessons, {total_q} questions")
