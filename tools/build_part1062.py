import json
from pathlib import Path
from part1062.l1 import LESSON as L1
from part1062.l2 import LESSON as L2
from part1062.l3 import LESSON as L3
from part1062.l4 import LESSON as L4
from part1062.exam import EXAM

PART = {
  "part": 1062,
  "level": 1062,
  "title": "Глава о временах молитвы (ч. 6): хадисы №163–166 (три коротких времени, погребение и пятничный зенит)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 770–779 (хадисы №163–166)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1062.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
