import json
from pathlib import Path
from part1066.l1 import LESSON as L1
from part1066.l2 import LESSON as L2
from part1066.l3 import LESSON as L3
from part1066.l4 import LESSON as L4
from part1066.exam import EXAM

PART = {
  "part": 1066,
  "level": 1066,
  "title": "Глава об азане (ч. 2): хадисы №178–181 (ляхн, «молитва лучше сна», тарджи‘ и чётность)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 810–819 (хадисы №178–181)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1066.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
