import json
from pathlib import Path
from part1058.l1 import LESSON as L1
from part1058.l2 import LESSON as L2
from part1058.l3 import LESSON as L3
from part1058.l4 import LESSON as L4
from part1058.exam import EXAM

PART = {
  "part": 1058,
  "level": 1058,
  "title": "Глава о временах молитвы (ч. 2): хадисы №152–154 (спешка с ‘асром, ‘иша, сон и фаджр)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 728–739 (хадисы №152–154)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1058.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
