#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1034.l1 import LESSON as L1
from part1034.l2 import LESSON as L2
from part1034.l3 import LESSON as L3
from part1034.l4 import LESSON as L4
from part1034.exam import EXAM

PART = {
    "part": 1034,
    "level": 1034,
    "title": "Часть 34. Этикет справления нужды (ч. 3): запретные места, беседа при нужде и этикет правой руки (хадисы №91–95)",
    "pass_pct": 80,
    "source": "«Фатх Зу-ль-Джаляль ва-ль-Икрам» (т. 1, стр. 477–486, хадисы №91–95)",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part1034.json")
with open(out, "w", encoding="utf-8") as f:
    json.dump(PART, f, ensure_ascii=False, indent=2)

total_q = sum(len(l["questions"]) for l in PART["lessons"])
print(f"Written {out}: {len(PART['lessons'])} lessons, {total_q} questions")
