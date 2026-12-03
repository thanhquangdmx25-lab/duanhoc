# -*- coding: utf-8 -*-
"""Kiểm tra ngân hàng câu hỏi sau khi sinh."""
import json
import re
from pathlib import Path

text = Path("cau-hoi-300.js").read_text(encoding="utf-8")
stalls = {}
for stall in ("duck", "shoot", "horse"):
    start = text.index("var %s = [" % stall) + len("var %s = [" % stall)
    end = text.index("\n  ];", start)
    body = "\n".join(
        line for line in text[start:end].splitlines()
        if not line.strip().startswith("//")
    ).strip().rstrip(",")
    stalls[stall] = json.loads("[" + body + "]")

all_questions = []
errors = []
for stall, items in stalls.items():
    if len(items) != 100:
        errors.append("%s có %d câu" % (stall, len(items)))
    counts = {}
    for index, q in enumerate(items, 1):
        counts[q["difficulty"]] = counts.get(q["difficulty"], 0) + 1
        all_questions.append(q)
        for field in ("id", "stall", "difficulty", "type", "question", "explanation"):
            if not q.get(field):
                errors.append("%s #%d thiếu %s" % (stall, index, field))
        if q.get("stall") != stall:
            errors.append("%s #%d sai stall %r" % (stall, index, q.get("stall")))
        if q.get("difficulty") not in ("easy", "medium", "hard"):
            errors.append("%s #%d sai độ khó" % (stall, index))
        if q.get("type") == "mcq":
            options = q.get("options")
            if not isinstance(options, list) or len(options) != 3:
                errors.append("%s #%d không có đúng 3 đáp án" % (stall, index))
            elif len({str(x) for x in options}) != 3:
                errors.append("%s #%d có đáp án trùng" % (stall, index))
            elif not isinstance(q.get("answer"), int) or not 0 <= q["answer"] < 3:
                errors.append("%s #%d có answer sai" % (stall, index))
        elif q.get("type") == "short":
            if not str(q.get("sampleAnswer", "")).strip():
                errors.append("%s #%d thiếu đáp án mẫu" % (stall, index))
        else:
            errors.append("%s #%d sai type" % (stall, index))
    print(stall, len(items), counts)

ids = [q["id"] for q in all_questions]
texts = [q["question"] for q in all_questions]
if len(set(ids)) != len(ids):
    errors.append("ID bị trùng")
if len(set(texts)) != len(texts):
    errors.append("Câu hỏi bị trùng: %d/%d" % (len(set(texts)), len(texts)))
if len(all_questions) != 300:
    errors.append("Tổng số câu là %d" % len(all_questions))

types = {}
for q in all_questions:
    types[q["type"]] = types.get(q["type"], 0) + 1
print("Tổng:", len(all_questions), "| ID duy nhất:", len(set(ids)), "| câu duy nhất:", len(set(texts)), "| loại:", types)
if errors:
    print("LỖI:")
    for error in errors:
        print(" -", error)
    raise SystemExit(1)
print("OK")
