import json
from pathlib import Path
from part1055.l1 import LESSON as L1
from part1055.l2 import LESSON as L2
from part1055.l3 import LESSON as L3
from part1055.l4 import LESSON as L4
from part1055.exam import EXAM

PART = {
  "part": 1055,
  "level": 1055,
  "title": "Глава о менструации (финал) и завершение «Книги очищения»: хадисы №149–150 о нифасе",
  "pass_pct": 80,
  "source": "Шейх Мухаммад ибн Салих аль-‘Усаймин — Фатх Зу-ль-Джаляль ва-ль-Икрам би-шарх Булуг аль-Марам, т. 1, стр. 694–701 (хадисы №149–150)",
  "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1055.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
