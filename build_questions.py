# -*- coding: utf-8 -*-
"""Tạo cau-hoi-300.js: ngân hàng 300 câu hỏi Giáo dục phòng, chống HIV/AIDS
và tác hại của ma túy học đường cho 3 gian hàng hội chợ."""

from pathlib import Path

from hiv_duck import DUCK
from hiv_horse import HORSE
from hiv_shoot import SHOOT

BASE = Path(__file__).resolve().parent
STALLS = ["duck", "shoot", "horse"]
DIFFS = ["easy", "medium", "hard"]
EXPECTED = {"easy": 34, "medium": 33, "hard": 33}
DIFF_NAMES = {"easy": "DỄ", "medium": "TRUNG BÌNH", "hard": "KHÓ"}
STALL_NAMES = {
    "duck": "Quầy Đua Vịt",
    "shoot": "Quầy Bắn Bóng",
    "horse": "Quầy Đua Ngựa",
}
SOURCE = {"duck": DUCK, "shoot": SHOOT, "horse": HORSE}
TYPE_NAMES = {"mcq": "trắc nghiệm", "short": "tự luận ngắn"}


def convert(stall, diff, entries):
    out = []
    for entry in entries:
        if entry[0] == "mcq":
            _, question, options, answer, explanation = entry
            out.append({
                "stall": stall,
                "difficulty": diff,
                "type": "mcq",
                "question": question.strip(),
                "options": list(options),
                "answer": answer,
                "explanation": explanation.strip(),
            })
        elif entry[0] == "short":
            _, question, sample_answer, explanation = entry
            out.append({
                "stall": stall,
                "difficulty": diff,
                "type": "short",
                "question": question.strip(),
                "sampleAnswer": sample_answer.strip(),
                "explanation": explanation.strip(),
            })
        else:
            raise ValueError("Kiểu câu hỏi không hợp lệ: %r" % (entry[0],))
    return out


def validate(stall, questions):
    if len(questions) != 100:
        raise ValueError("%s có %d câu, cần đúng 100" % (stall, len(questions)))
    seen = set()
    for q in questions:
        text = q["question"]
        if text in seen:
            raise ValueError("Câu hỏi trùng trong %s: %s" % (stall, text))
        seen.add(text)
        if q["type"] == "mcq":
            if len(q["options"]) != 3:
                raise ValueError("Câu MCQ không có đúng 3 đáp án: %s" % text)
            if len(set(q["options"])) != 3:
                raise ValueError("Đáp án MCQ bị trùng: %s" % text)
            if not (0 <= q["answer"] < 3):
                raise ValueError("Chỉ số đáp án sai: %s" % text)
        elif q["type"] == "short":
            if not q.get("sampleAnswer"):
                raise ValueError("Câu tự luận thiếu đáp án mẫu: %s" % text)
        else:
            raise ValueError("Loại câu hỏi lạ: %s" % q["type"])


def build_bank():
    bank = {}
    for stall in STALLS:
        all_questions = []
        for diff in DIFFS:
            entries = SOURCE[stall][diff]
            if len(entries) != EXPECTED[diff]:
                raise ValueError(
                    "%s/%s có %d câu, cần %d"
                    % (stall, diff, len(entries), EXPECTED[diff])
                )
            diff_questions = convert(stall, diff, entries)
            for index, q in enumerate(diff_questions, 1):
                q["id"] = "%s-%s-%02d" % (stall, diff[0], index)
            all_questions.extend(diff_questions)
        validate(stall, all_questions)
        bank[stall] = all_questions

    seen = {}
    for stall in STALLS:
        for q in bank[stall]:
            text = q["question"]
            if text in seen:
                raise ValueError(
                    "Câu hỏi trùng giữa %s và %s: %s" % (seen[text], stall, text)
                )
            seen[text] = stall
    return bank


def question_to_js(q):
    import json
    return json.dumps(q, ensure_ascii=False, separators=(", ", ": "))


def write_js(bank):
    import json
    lines = []
    lines.append("/* ==========================================================================")
    lines.append("   CAU-HOI-300.JS")
    lines.append("   Ngân hàng 300 câu hỏi Giáo dục phòng, chống HIV/AIDS")
    lines.append("   và tác hại của ma túy học đường dành cho học sinh THCS.")
    lines.append("   - duck  : Quầy Đua Vịt   (100 câu: HIV/AIDS, phòng tránh, chống kỳ thị)")
    lines.append("   - shoot : Quầy Bắn Bóng  (100 câu: nhận diện ma túy và tác hại)")
    lines.append("   - horse : Quầy Đua Ngựa  (100 câu: kỹ năng từ chối và pháp luật)")
    lines.append("   Mỗi câu có difficulty: easy / medium / hard (Dễ / Trung bình / Khó).")
    lines.append("   type: mcq (trắc nghiệm 3 đáp án) hoặc short (tự luận ngắn, có đáp án mẫu).")
    lines.append("   ========================================================================== */")
    lines.append("window.CAU_HOI_300 = (function () {")
    lines.append("  'use strict';")
    for stall in STALLS:
        lines.append("")
        lines.append("  // ===== %s: %s =====" % (STALL_NAMES[stall], stall))
        lines.append("  var %s = [" % stall)
        for diff in DIFFS:
            group = [q for q in bank[stall] if q["difficulty"] == diff]
            lines.append("    // ----- %s: %d câu -----" % (DIFF_NAMES[diff], len(group)))
            for q in group:
                lines.append("    " + question_to_js(q) + ",")
        lines.append("  ];")
    lines.append("")
    lines.append("  return { duck: duck, shoot: shoot, horse: horse };")
    lines.append("})();")
    lines.append("")
    manager = (BASE / "manager.js").read_text(encoding="utf-8")
    lines.append(manager)
    out = BASE / "cau-hoi-300.js"
    out.write_text("\n".join(lines), encoding="utf-8", newline="\n")

    # Kiểm tra lại file JS vừa ghi bằng cách đọc phần mảng JSON.
    text = out.read_text(encoding="utf-8")
    for stall in STALLS:
        start = text.index("var %s = [" % stall) + len("var %s = [" % stall)
        end = text.index("\n  ];", start)
        body = "\n".join(
            line for line in text[start:end].splitlines()
            if not line.strip().startswith("//")
        ).strip().rstrip(",")
        parsed = json.loads("[" + body + "]")
        if len(parsed) != 100:
            raise ValueError("File JS %s có %d câu" % (stall, len(parsed)))
    return out


def main():
    bank = build_bank()
    counts = {stall: len(bank[stall]) for stall in STALLS}
    by_diff = {
        stall: {
            diff: sum(1 for q in bank[stall] if q["difficulty"] == diff)
            for diff in DIFFS
        }
        for stall in STALLS
    }
    by_type = {}
    for stall in STALLS:
        for q in bank[stall]:
            by_type[q["type"]] = by_type.get(q["type"], 0) + 1
    print("Đã tạo ngân hàng:", counts)
    print("Theo độ khó:", by_diff)
    print("Theo loại câu:", by_type)
    out = write_js(bank)
    print("Đã ghi:", out)
    print("Kích thước:", out.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
