import json
from pathlib import Path
from part1064.l1 import LESSON as L1
from part1064.l2 import LESSON as L2
from part1064.l3 import LESSON as L3
from part1064.l4 import LESSON as L4
from part1064.exam import EXAM

PART = {
  "part": 1064,
  "level": 1064,
  "title": "Глава о временах молитвы (финал): хадисы №172–177 (слабые хадисы, рассвет и возмещение ратиб)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 789–797 (хадисы №172–177)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1064.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
