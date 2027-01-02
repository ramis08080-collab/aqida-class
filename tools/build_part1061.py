import json
from pathlib import Path
from part1061.l1 import LESSON as L1
from part1061.l2 import LESSON as L2
from part1061.l3 import LESSON as L3
from part1061.l4 import LESSON as L4
from part1061.exam import EXAM

PART = {
  "part": 1061,
  "level": 1061,
  "title": "Глава о временах молитвы (ч. 5): хадисы №161–163, запретные времена и 7 исключений",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 760–769 (хадисы №161–163)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1061.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
