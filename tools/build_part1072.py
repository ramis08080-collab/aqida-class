import json
from pathlib import Path
from part1072.l1 import L1
from part1072.l2 import L2
from part1072.l3 import L3
from part1072.l4 import L4
from part1072.exam import EXAM

PART = {
    "part": 1072,
    "level": 1072,
    "title": "Ответ на тасвиб и назначение имама и муаззина без платы (хадис 195)",
    "pass_pct": 80,
    "source": "Фатх Зу-ль-Джаляль ва-ль-Икрам · Том 1 · с. 870–878",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1072.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
