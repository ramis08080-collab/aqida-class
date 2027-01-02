import json
from pathlib import Path
from part1063.l1 import LESSON as L1
from part1063.l2 import LESSON as L2
from part1063.l3 import LESSON as L3
from part1063.l4 import LESSON as L4
from part1063.exam import EXAM

PART = {
  "part": 1063,
  "level": 1063,
  "title": "Глава о временах молитвы (ч. 7): хадисы №167–171 (Заповедная мечеть, заря, два рассвета и лучшее время)",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 779–789 (хадисы №167–171)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1063.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
