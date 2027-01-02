import json
from pathlib import Path
from part1056.l1 import LESSON as L1
from part1056.l2 import LESSON as L2
from part1056.l3 import LESSON as L3
from part1056.l4 import LESSON as L4
from part1056.exam import EXAM

PART = {
  "part": 1056,
  "level": 1056,
  "title": "Книга молитвы (введение): девять достоинств молитвы и положение оставившего молитву",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 702–712 (введение в Китаб ас-Салят)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1056.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
