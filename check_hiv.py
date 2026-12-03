# -*- coding: utf-8 -*-
import hiv_duck
import hiv_horse
import hiv_shoot

BANK = {"duck": hiv_duck.DUCK, "shoot": hiv_shoot.SHOOT, "horse": hiv_horse.HORSE}
EXPECT = {"easy": 34, "medium": 33, "hard": 33}

all_text = []
errors = []
for stall, diffs in BANK.items():
    total = 0
    for diff, items in diffs.items():
        types = {}
        for i, entry in enumerate(items, 1):
            types[entry[0]] = types.get(entry[0], 0) + 1
            if entry[0] == "mcq":
                if len(entry[2]) != 3 or len(set(entry[2])) != 3:
                    errors.append("%s/%s #%d sai options" % (stall, diff, i))
                if not (0 <= entry[3] < 3):
                    errors.append("%s/%s #%d sai answer" % (stall, diff, i))
            elif entry[0] == "short":
                if not entry[2].strip():
                    errors.append("%s/%s #%d thieu dap an mau" % (stall, diff, i))
            else:
                errors.append("%s/%s #%d sai type" % (stall, diff, i))
            all_text.append(entry[1].strip())
        total += len(items)
        print(stall, diff, len(items), types, "OK" if len(items) == EXPECT[diff] else "SAI SO LUONG")
    print(stall, "TONG", total)

print("Tong cau:", len(all_text))
print("Cau duy nhat:", len(set(all_text)))
dups = [t for t in set(all_text) if all_text.count(t) > 1]
if dups:
    print("TRUNG:", dups[:10])
    errors.append("co cau trung")
if len(all_text) != 300:
    errors.append("tong khong phai 300")
if errors:
    print("LOI:")
    for e in errors:
        print(" -", e)
    raise SystemExit(1)
print("OK")
