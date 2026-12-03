# -*- coding: utf-8 -*-
from pathlib import Path

p = Path("hiv_duck.py")
drop = [
    "kết hôn và có con",
    "cần cách ly",
    "Câu nào đúng về lây truyền HIV qua đường tình dục",
]
lines = p.read_text(encoding="utf-8").splitlines(keepends=True)
out = [ln for ln in lines if not any(d in ln for d in drop)]
print("dropped", len(lines) - len(out))
p.write_text("".join(out), encoding="utf-8", newline="\n")

import importlib
import hiv_duck

importlib.reload(hiv_duck)
for d, items in hiv_duck.DUCK.items():
    types = {}
    for it in items:
        types[it[0]] = types.get(it[0], 0) + 1
    print(d, len(items), types)
print("total", sum(len(v) for v in hiv_duck.DUCK.values()))
