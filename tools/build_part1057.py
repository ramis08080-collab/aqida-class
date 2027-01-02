import json
from pathlib import Path
from part1057.l1 import LESSON as L1
from part1057.l2 import LESSON as L2
from part1057.l3 import LESSON as L3
from part1057.l4 import LESSON as L4
from part1057.exam import EXAM

PART = {
  "part": 1057,
  "level": 1057,
  "title": "Глава о временах молитвы (ч. 1): введение, хадис №151, полярный день и время даруры",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 713–728 (введение в баб аль-мавакит и хадис №151)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1057.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
