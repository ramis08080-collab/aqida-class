import json
from pathlib import Path
from part1075.l1 import L1
from part1075.l2 import L2
from part1075.l3 import L3
from part1075.l4 import L4
from part1075.exam import EXAM

PART = {
    "part": 1075,
    "level": 1075,
    "title": "Мольба после азана, Макам Махмуд и виды заступничества (хадис 204)",
    "pass_pct": 80,
    "source": "Фатх Зу-ль-Джаляль ва-ль-Икрам · Том 1 · с. 898–909",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1075.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
