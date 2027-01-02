import json
from pathlib import Path
from part1065.l1 import LESSON as L1
from part1065.l2 import LESSON as L2
from part1065.l3 import LESSON as L3
from part1065.l4 import LESSON as L4
from part1065.exam import EXAM

PART = {
  "part": 1065,
  "level": 1065,
  "title": "Глава об азане (ч. 1): введение, хадис №178 (‘Абдуллах ибн Зейд), смыслы азана и сны",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 798–809 (хадис №178)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1065.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
