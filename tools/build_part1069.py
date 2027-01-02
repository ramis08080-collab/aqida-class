import json
from pathlib import Path
from part1069.l1 import LESSON as L1
from part1069.l2 import LESSON as L2
from part1069.l3 import LESSON as L3
from part1069.l4 import LESSON as L4
from part1069.exam import EXAM

PART = {
  "part": 1069,
  "level": 1069,
  "title": "Глава об азане (ч. 5): хадисы №186–188 (проспанная молитва, Муздалифа и мувалят)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 838–849 (хадисы №186–188)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1069.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
