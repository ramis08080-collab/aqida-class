#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1033.l1 import LESSON as L1
from part1033.l2 import LESSON as L2
from part1033.l3 import LESSON as L3
from part1033.l4 import LESSON as L4
from part1033.exam import EXAM

PART = {
    "part": 1033,
    "level": 1033,
    "title": "Часть 33. Этикет справления нужды (ч. 2): истинджа водой, удаление от людей и запрет вредить на дороге (хадисы №88–90)",
    "pass_pct": 80,
    "source": "«Фатх Зу-ль-Джаляль ва-ль-Икрам» (т. 1, стр. 466–476, хадисы №88–90)",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "part1033.json")
with open(out, "w", encoding="utf-8") as f:
    json.dump(PART, f, ensure_ascii=False, indent=2)

total_q = sum(len(l["questions"]) for l in PART["lessons"])
print(f"Written {out}: {len(PART['lessons'])} lessons, {total_q} questions")
