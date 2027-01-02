import json
from pathlib import Path
from part1054.l1 import LESSON as L1
from part1054.l2 import LESSON as L2
from part1054.l3 import LESSON as L3
from part1054.l4 import LESSON as L4
from part1054.exam import EXAM

PART = {
  "part": 1054,
  "level": 1054,
  "title": "Глава о менструации (ч. 4): хадисы №147–148, таваф при необходимости и вопросы имана",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 680–694 (хадисы №147–148)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1054.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
