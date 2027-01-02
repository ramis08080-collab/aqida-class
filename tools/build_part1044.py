#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1044.l1 import LESSON as L1
from part1044.l2 import LESSON as L2
from part1044.l3 import LESSON as L3
from part1044.l4 import LESSON as L4
from part1044.exam import EXAM

PART = {
    "part": 1044,
    "level": 1044,
    "title": "Часть 44. Гусль и положение джунуба (ч. 6): мечеть, совместный гусль, использованная вода и гипс (хадисы №122–125)",
    "pass_pct": 80,
    "source": "«Фатх Зу-ль-Джаляль ва-ль-Икрам» (т. 1, стр. 578–586, хадисы №122–125)",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part1044.json")
with open(out, "w", encoding="utf-8") as f:
    json.dump(PART, f, ensure_ascii=False, indent=2)

total_q = sum(len(l["questions"]) for l in PART["lessons"])
print(f"Written {out}: {len(PART['lessons'])} lessons, {total_q} questions")
