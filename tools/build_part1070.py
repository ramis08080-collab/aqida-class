import json
from pathlib import Path
from part1070.l1 import L1
from part1070.l2 import L2
from part1070.l3 import L3
from part1070.l4 import L4
from part1070.exam import EXAM

PART = {
    "part": 1070,
    "level": 1070,
    "title": "Азан Биляля ночью, идрадж и азан слепого (хадисы 189–191)",
    "pass_pct": 80,
    "source": "Фатх Зу-ль-Джаляль ва-ль-Икрам · Том 1 · с. 850–858",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1070.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
