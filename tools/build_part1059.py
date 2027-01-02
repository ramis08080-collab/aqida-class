import json
from pathlib import Path
from part1059.l1 import LESSON as L1
from part1059.l2 import LESSON as L2
from part1059.l3 import LESSON as L3
from part1059.l4 import LESSON as L4
from part1059.exam import EXAM

PART = {
  "part": 1059,
  "level": 1059,
  "title": "Глава о временах молитвы (ч. 3): хадисы №155–158 (галяс, рассветы, магриб и ‘иша)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 739–748 (хадисы №155–158)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1059.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
