import json
from pathlib import Path
from part1052.l1 import LESSON as L1
from part1052.l2 import LESSON as L2
from part1052.l3 import LESSON as L3
from part1052.l4 import LESSON as L4
from part1052.exam import EXAM

PART = {
  "part": 1052,
  "level": 1052,
  "title": "Глава о менструации (ч. 2): пользы №140, хадисы №141–142 (Умм Хабиба) и недержание",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 660–669 (хадисы №140–142)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1052.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
