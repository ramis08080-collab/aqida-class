import json
from pathlib import Path
from part1067.l1 import LESSON as L1
from part1067.l2 import LESSON as L2
from part1067.l3 import LESSON as L3
from part1067.l4 import LESSON as L4
from part1067.exam import EXAM

PART = {
  "part": 1067,
  "level": 1067,
  "title": "Глава об азане (ч. 3): пользы №181 (икама, постепенность) и хадис №182 (Абу Джухайфа)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 820–829 (хадисы №181–182)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1067.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
