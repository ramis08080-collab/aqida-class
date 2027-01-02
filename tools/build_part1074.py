import json
from pathlib import Path
from part1074.l1 import L1
from part1074.l2 import L2
from part1074.l3 import L3
from part1074.l4 import L4
from part1074.exam import EXAM

PART = {
    "part": 1074,
    "level": 1074,
    "title": "Права муаззина и имама, сравнение их труда и ду‘а перед икаматом (хадисы 201–203)",
    "pass_pct": 80,
    "source": "Фатх Зу-ль-Джаляль ва-ль-Икрам · Том 1 · с. 890–898",
    "lessons": [L1, L2, L3, L4, EXAM],
}

out = Path(__file__).resolve().parent.parent / "content" / "part1074.json"
out.write_text(json.dumps(PART, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Wrote", out)
