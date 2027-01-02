import json
from pathlib import Path
from part1073.l1 import L1
from part1073.l2 import L2
from part1073.l3 import L3
from part1073.l4 import L4
from part1073.exam import EXAM

PART = {
    "part": 1073,
    "level": 1073,
    "title": "Условия азана, размеренность, чистота и право на икамат (хадисы 196–200)",
    "pass_pct": 80,
    "source": "Фатх Зу-ль-Джаляль ва-ль-Икрам · Том 1 · с. 878–889",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1073.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
