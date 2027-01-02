import json
from pathlib import Path
from part1071.l1 import L1
from part1071.l2 import L2
from part1071.l3 import L3
from part1071.l4 import L4
from part1071.exam import EXAM

PART = {
    "part": 1071,
    "level": 1071,
    "title": "Ответ муаззину: правила, частные случаи и две хай‘аляты (хадисы 192–194)",
    "pass_pct": 80,
    "source": "Фатх Зу-ль-Джаляль ва-ль-Икрам · Том 1 · с. 858–869",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1071.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
