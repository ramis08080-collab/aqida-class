import json
from pathlib import Path
from part1068.l1 import LESSON as L1
from part1068.l2 import LESSON as L2
from part1068.l3 import LESSON as L3
from part1068.l4 import LESSON as L4
from part1068.exam import EXAM

PART = {
  "part": 1068,
  "level": 1068,
  "title": "Глава об азане (ч. 4): хадисы №183–185 (обучение муаззинов, ‘Ид и правило о бид‘а)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 829–838 (хадисы №183–185)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1068.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
