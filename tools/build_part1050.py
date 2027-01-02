import json
from pathlib import Path
from part1050.l1 import LESSON as L1
from part1050.l2 import LESSON as L2
from part1050.l3 import LESSON as L3
from part1050.l4 import LESSON as L4
from part1050.exam import EXAM

PART = {
  "part": 1050,
  "level": 1050,
  "title": "Протирание повязки (аль-джабира) и хадис №137 (завершение главы о тайаммуме)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 640–647 (хадисы №136–137)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1050.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
