import json
from pathlib import Path
from part1053.l1 import LESSON as L1
from part1053.l2 import LESSON as L2
from part1053.l3 import LESSON as L3
from part1053.l4 import LESSON as L4
from part1053.exam import EXAM

PART = {
  "part": 1053,
  "level": 1053,
  "title": "Глава о менструации (ч. 3): желтоватые выделения, близость при хайде и искупление (№143–146)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 670–680 (хадисы №143–146)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1053.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
