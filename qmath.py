# -*- coding: utf-8 -*-
"""Sinh câu hỏi toán theo chủ đề 3 gian hàng (đủ số lượng, đáp án kiểm tra được)."""
import random
import zlib

CTX = {
    "duck": {
        "animal": "con vịt", "food": "nắm thức ăn", "purchase": "nắm thức ăn",
        "place": "ao", "group": "đàn vịt", "herd": "đàn vịt", "mover": "bác nông dân",
        "unit_len": "m", "unit_speed": "km/h", "track": "ao",
    },
    "shoot": {
        "animal": "quả bóng", "food": "điểm", "purchase": "món quà",
        "place": "sân bắn", "group": "lượt bắn", "herd": "kho bóng", "mover": "vận động viên",
        "unit_len": "m", "unit_speed": "m/s", "track": "sân",
    },
    "horse": {
        "animal": "con ngựa", "food": "củ cà rốt", "purchase": "củ cà rốt",
        "place": "chuồng ngựa", "group": "đàn ngựa", "herd": "đàn ngựa", "mover": "con ngựa",
        "unit_len": "km", "unit_speed": "km/h", "track": "đường đua",
    },
}


def _fmt(x):
    if isinstance(x, str):
        return x
    if isinstance(x, float):
        if abs(x - round(x)) < 1e-9:
            return str(int(round(x)))
        return ("%.2f" % x).rstrip("0").rstrip(".")
    return str(x)


def _rng(text):
    return random.Random(zlib.crc32(text.encode("utf-8")))


def _mcq(diff, text, correct, distractors, explanation):
    correct_s = _fmt(correct)
    opts = [correct_s]
    for d in distractors:
        s = _fmt(d)
        if s not in opts:
            opts.append(s)
    k = 1
    while len(opts) < 3:
        s = _fmt((correct if isinstance(correct, (int, float)) else 0) + k * 7)
        if s not in opts:
            opts.append(s)
        k += 1
        if k > 30:
            break
    opts = opts[:3]
    r = _rng(text)
    r.shuffle(opts)
    return {
        "difficulty": diff, "type": "mcq", "question": text.strip(),
        "options": opts, "answer": opts.index(correct_s),
        "explanation": explanation.strip(),
    }


def _short(diff, text, answer, explanation):
    return {
        "difficulty": diff, "type": "short", "question": text.strip(),
        "sampleAnswer": _fmt(answer), "explanation": explanation.strip(),
    }


def _near(n, a=2, b=5):
    """Hai giá trị gần đúng, khác n và không âm."""
    vals = []
    for d in (a, -b, b, -a, a + 3, b + 2):
        v = n + d
        if v >= 0 and v != n and v not in vals:
            vals.append(v)
        if len(vals) == 2:
            break
    while len(vals) < 2:
        v = n + len(vals) + 1
        if v != n and v not in vals:
            vals.append(v)
    return vals


# ---------------------------------------------------------------------------
# DỄ: 20 câu (12 trắc nghiệm + 8 tự luận ngắn)
# ---------------------------------------------------------------------------
def easy_math(stall, seed):
    r = random.Random(seed)
    c = CTX[stall]
    out = []

    a, b = r.randint(14, 49), r.randint(6, 28)
    out.append(_mcq("easy", f"Trong {c['place']} có {a} {c['animal']}, thêm {b} {c['animal']} nữa. Hỏi có tất cả bao nhiêu {c['animal']}?",
                    a + b, [a + b + 2, a + b - 3], f"{a} + {b} = {a + b}."))

    a, b = r.randint(35, 90), r.randint(8, 30)
    out.append(_mcq("easy", f"Trong {c['place']} có {a} {c['animal']}, sau đó bớt đi {b} {c['animal']}. Hỏi còn lại bao nhiêu {c['animal']}?",
                    a - b, [a - b + 3, a - b - 2], f"{a} - {b} = {a - b}."))

    a, b, d = r.randint(10, 25), r.randint(8, 20), r.randint(5, 18)
    out.append(_short("easy", f"Buổi sáng có {a} {c['animal']}, buổi chiều có {b} {c['animal']}, buổi tối có {d} {c['animal']}. Hỏi cả ba buổi có bao nhiêu {c['animal']}?",
                      a + b + d, f"{a} + {b} + {d} = {a + b + d}."))

    a, b = r.randint(3, 9), r.randint(4, 9)
    out.append(_mcq("easy", f"Mỗi {c['group']} có {a} {c['animal']}, có {b} {c['group']}. Hỏi có tất cả bao nhiêu {c['animal']}?",
                    a * b, [a * b + a, a * b - b], f"{a} × {b} = {a * b}."))

    b, q = r.randint(3, 8), r.randint(4, 12)
    a = b * q
    out.append(_mcq("easy", f"Có {a} {c['purchase']} chia đều cho {b} bạn. Hỏi mỗi bạn được bao nhiêu {c['purchase']}?",
                    q, [q + 1, q - 1], f"{a} : {b} = {q}."))

    a, b = r.randint(2, 5), r.randint(4, 9)
    if stall == "shoot":
        out.append(_short("easy", f"Mỗi lượt bắn ghi được {a} điểm. Hỏi {b} lượt bắn ghi được bao nhiêu điểm?",
                          a * b, f"{a} × {b} = {a * b}."))
    else:
        out.append(_short("easy", f"Mỗi {c['animal']} ăn {a} {c['food']} mỗi ngày. Hỏi {b} {c['animal']} ăn bao nhiêu {c['food']} trong một ngày?",
                          a * b, f"{a} × {b} = {a * b}."))

    b, q = r.randint(4, 8), r.randint(3, 9)
    a = b * q
    out.append(_short("easy", f"{a} {c['purchase']} chia đều vào {b} phần. Hỏi mỗi phần có bao nhiêu {c['purchase']}?",
                      q, f"{a} : {b} = {q}."))

    p, q = r.choice([(1, 2), (1, 3), (2, 3), (3, 4)])
    p2, q2 = r.choice([(1, 4), (2, 5), (3, 5), (1, 5)])
    while p == p2 and q == q2:
        p2, q2 = r.choice([(1, 4), (2, 5), (3, 5), (1, 5)])
    f1, f2 = f"{p}/{q}", f"{p2}/{q2}"
    correct = f1 if p * q2 > p2 * q else f2
    out.append(_mcq("easy", f"Phân số nào lớn hơn: {f1} hay {f2}?",
                    correct, [f2 if correct == f1 else f1, "Hai phân số bằng nhau"],
                    f"So sánh chéo: {p}×{q2} và {p2}×{q}, từ đó chọn {correct}."))

    d = r.choice([2, 3, 4, 5])
    n = d * r.randint(4, 12)
    out.append(_short("easy", f"1/{d} của {n} là bao nhiêu?",
                      n // d, f"{n} : {d} = {n // d}."))

    a, b = r.randint(5, 15), r.randint(3, 9)
    out.append(_mcq("easy", f"Hình chữ nhật có chiều dài {a} m, chiều rộng {b} m. Chu vi hình chữ nhật là bao nhiêu mét?",
                    (a + b) * 2, [a + b, a * b], f"Chu vi = ({a} + {b}) × 2 = {(a + b) * 2} m."))

    a, b = r.randint(6, 18), r.randint(3, 10)
    out.append(_short("easy", f"Một hình chữ nhật có chiều dài {a} m, chiều rộng {b} m. Diện tích hình chữ nhật là bao nhiêu mét vuông?",
                      a * b, f"Diện tích = {a} × {b} = {a * b} m²."))

    a = r.randint(4, 12)
    out.append(_mcq("easy", f"Hình vuông có cạnh {a} m. Chu vi hình vuông là bao nhiêu mét?",
                    4 * a, [a * a, 2 * a], f"Chu vi = {a} × 4 = {4 * a} m."))

    nums = [r.randint(10, 30), r.randint(10, 30), r.randint(10, 30)]
    total = sum(nums)
    while total % 3 != 0:
        nums[2] += 1
        total = sum(nums)
    avg = total // 3
    out.append(_mcq("easy", f"Trung bình cộng của ba số {nums[0]}, {nums[1]}, {nums[2]} là bao nhiêu?",
                    avg, [avg + 2, avg - 1], f"({nums[0]} + {nums[1]} + {nums[2]}) : 3 = {avg}."))

    p = r.choice([10, 20, 25, 50])
    base = 100 // p * r.randint(2, 9)
    out.append(_mcq("easy", f"{p}% của {base} là bao nhiêu?",
                    base * p // 100, [base * p // 100 + 5, base * p // 100 - 2],
                    f"{base} × {p} : 100 = {base * p // 100}."))

    mins = r.choice([60, 90, 120, 180])
    out.append(_short("easy", f"{mins} phút bằng bao nhiêu giờ?",
                      _fmt(mins / 60), f"{mins} : 60 = {_fmt(mins / 60)} giờ."))

    m = r.randint(2, 9)
    out.append(_short("easy", f"{m} m bằng bao nhiêu xăng-ti-mét?",
                      m * 100, f"{m} × 100 = {m * 100} cm."))

    n = r.randint(23, 97)
    rounded = int((n + 5) // 10 * 10)
    out.append(_short("easy", f"Làm tròn số {n} đến hàng chục ta được số nào?",
                      rounded, f"Số {n} gần {rounded} hơn."))

    nums = r.sample(range(10, 99), 3)
    out.append(_mcq("easy", f"Số nào lớn nhất trong ba số {nums[0]}, {nums[1]}, {nums[2]}?",
                    max(nums), [x for x in nums if x != max(nums)], f"So sánh ba số, số lớn nhất là {max(nums)}."))

    start, step = r.randint(1, 9), r.randint(2, 6)
    seq = [start, start + step, start + 2 * step]
    out.append(_mcq("easy", f"Tìm số tiếp theo của dãy: {seq[0]}, {seq[1]}, {seq[2]}, ...",
                    start + 3 * step, [start + 4 * step, start + 2 * step], f"Dãy tăng đều {step} đơn vị, số tiếp theo là {start + 3 * step}."))

    a, price = r.randint(2, 5), r.choice([2000, 3000, 4000, 5000])
    pay = price * a + r.choice([1000, 2000, 3000])
    out.append(_mcq("easy", f"Mua {a} {c['purchase']}, mỗi {c['purchase']} giá {price} đồng. Đưa {pay} đồng thì được trả lại bao nhiêu đồng?",
                    pay - price * a, [pay - price * a + 1000, pay - price * a - 1000],
                    f"Tiền mua: {price} × {a} = {price * a} đồng; trả lại {pay} - {price * a} = {pay - price * a} đồng."))

    return out


# ---------------------------------------------------------------------------
# TRUNG BÌNH: 18 câu (10 trắc nghiệm + 8 tự luận ngắn)
# ---------------------------------------------------------------------------
def medium_math(stall, seed):
    r = random.Random(seed)
    c = CTX[stall]
    out = []

    a = r.randint(80, 150)
    b, d = r.randint(20, 40), r.randint(10, 30)
    out.append(_mcq("medium", f"Một cửa hàng có {a} {c['purchase']}. Buổi sáng bán {b} {c['purchase']}, buổi chiều bán {d} {c['purchase']}. Hỏi còn lại bao nhiêu {c['purchase']}?",
                    a - b - d, [a - b + d, a - b - d + 5], f"{a} - {b} - {d} = {a - b - d}."))

    total = (r.randint(4, 12) + r.randint(3, 10)) * 10
    x, y = r.randint(2, 5), r.randint(3, 6)
    total = (x + y) * r.randint(6, 15)
    share = total * x // (x + y)
    out.append(_mcq("medium", f"Chia {total} {c['purchase']} cho hai nhóm theo tỉ lệ {x} : {y}. Hỏi nhóm thứ nhất được bao nhiêu {c['purchase']}?",
                    share, [total * y // (x + y), share + 5], f"Tổng số phần: {x} + {y} = {x + y}; nhóm nhất được {total} × {x} : {x + y} = {share}."))

    price = r.choice([120000, 150000, 200000, 250000, 300000])
    pct = r.choice([10, 15, 20, 25])
    sale = int(price * (100 - pct) / 100)
    out.append(_mcq("medium", f"Một món đồ giá {price} đồng được giảm {pct}%. Hỏi giá sau khi giảm là bao nhiêu đồng?",
                    sale, [price - pct, sale + 10000], f"Giảm {pct}% còn {100 - pct}%: {price} × {100 - pct} : 100 = {sale} đồng."))

    price = r.choice([80000, 120000, 160000, 200000])
    pct = r.choice([10, 20, 25])
    new_price = int(price * (100 + pct) / 100)
    out.append(_short("medium", f"Một món đồ giá {price} đồng. Nếu tăng giá {pct}% thì giá mới là bao nhiêu đồng?",
                      new_price, f"Giá mới = {price} × {100 + pct} : 100 = {new_price} đồng."))

    p, q = r.randint(1, 4), r.choice([5, 6, 7, 8])
    p2 = r.randint(1, q - 1)
    while p + p2 >= q:
        p2 = r.randint(1, q - 1)
    out.append(_mcq("medium", f"Tính {p}/{q} + {p2}/{q}.",
                    f"{p + p2}/{q}", [f"{p + p2}/{q + q}", f"{p * p2}/{q}"],
                    f"Cùng mẫu số nên cộng tử: {p} + {p2} = {p + p2}, kết quả {p + p2}/{q}."))

    a = r.randint(12, 45) / 10
    b = r.randint(2, 9)
    out.append(_short("medium", f"Tính {_fmt(a)} × {b}.",
                      _fmt(round(a * b, 2)), f"{_fmt(a)} × {b} = {_fmt(round(a * b, 2))}."))

    a, b = sorted((r.randint(6, 18), r.randint(3, 12)), reverse=True)
    out.append(_mcq("medium", f"Hình chữ nhật có chiều dài {a} m và chiều rộng {b} m. Diện tích của hình chữ nhật là bao nhiêu mét vuông?",
                    a * b, [2 * (a + b), a + b], f"Diện tích = {a} × {b} = {a * b} m²."))

    base, height = r.choice([(6, 8), (10, 7), (12, 9), (15, 8), (14, 6)])
    out.append(_short("medium", f"Một hình tam giác có đáy {base} cm và chiều cao {height} cm. Diện tích tam giác là bao nhiêu xăng-ti-mét vuông?",
                      base * height / 2, f"Diện tích = {base} × {height} : 2 = {_fmt(base * height / 2)} cm²."))

    radius = r.choice([2, 3, 4, 5, 6])
    circ = round(2 * 3.14 * radius, 2)
    out.append(_mcq("medium", f"Hình tròn có bán kính {radius} cm. Chu vi hình tròn là bao nhiêu xăng-ti-mét (lấy π = 3,14)?",
                    circ, [round(circ * 2, 2), round(circ / 2, 2)],
                    f"Chu vi = 2 × 3,14 × {radius} = {_fmt(circ)} cm."))

    d, t = r.choice([(120, 2), (150, 3), (180, 4), (90, 1.5), (240, 4)])
    out.append(_mcq("medium", f"Một {c['mover']} di chuyển quãng đường {d} km trong {_fmt(t)} giờ. Vận tốc trung bình là bao nhiêu km/h?",
                    d / t, [d * t, d / t + 5], f"Vận tốc = {d} : {_fmt(t)} = {_fmt(d / t)} km/h."))

    d, v = r.choice([(120, 40), (180, 60), (150, 50), (240, 80), (90, 30)])
    out.append(_short("medium", f"Quãng đường dài {d} km, vận tốc {v} km/h. Thời gian đi hết quãng đường là bao nhiêu giờ?",
                      d / v, f"Thời gian = {d} : {v} = {_fmt(d / v)} giờ."))

    v, t = r.choice([(12, 3), (15, 4), (20, 2.5), (18, 5), (25, 4)])
    out.append(_mcq("medium", f"Một {c['mover']} di chuyển với vận tốc {v} km/h trong {_fmt(t)} giờ. Quãng đường đi được là bao nhiêu km?",
                    v * t, [v + t, v * t + 5], f"Quãng đường = {v} × {_fmt(t)} = {_fmt(v * t)} km."))

    d1, v1, d2, v2 = r.choice([(60, 30, 60, 60), (40, 20, 60, 30), (30, 15, 45, 45), (50, 25, 50, 50)])
    total_t = d1 / v1 + d2 / v2
    avg = (d1 + d2) / total_t
    out.append(_short("medium", f"Một {c['mover']} đi {d1} km với vận tốc {v1} km/h rồi đi tiếp {d2} km với vận tốc {v2} km/h. Vận tốc trung bình cả quãng đường là bao nhiêu km/h?",
                      round(avg, 2), f"Tổng quãng đường {d1 + d2} km; tổng thời gian {_fmt(total_t)} giờ; vận tốc trung bình {_fmt(round(avg, 2))} km/h."))

    a, b, h = r.randint(2, 6), r.randint(2, 5), r.randint(2, 5)
    out.append(_short("medium", f"Một bể nước hình hộp chữ nhật có chiều dài {a} m, chiều rộng {b} m, chiều cao {h} m. Thể tích bể là bao nhiêu mét khối?",
                      a * b * h, f"Thể tích = {a} × {b} × {h} = {a * b * h} m³."))

    cm = r.choice([2, 3, 4, 5, 6])
    scale = r.choice([100, 200, 500, 1000])
    out.append(_mcq("medium", f"Trên bản đồ tỉ lệ 1 : {scale}, đoạn dài {cm} cm. Độ dài thật là bao nhiêu mét?",
                    cm * scale / 100, [cm * scale, cm * scale / 10],
                    f"Độ dài thật = {cm} × {scale} = {cm * scale} cm = {_fmt(cm * scale / 100)} m."))

    km = r.randint(2, 9)
    out.append(_short("medium", f"{km} km bằng bao nhiêu mét?",
                      km * 1000, f"{km} × 1000 = {km * 1000} m."))

    p, q = r.choice([(3, 4), (2, 3), (5, 6), (4, 5)])
    p2, q2 = r.choice([(7, 10), (3, 5), (5, 8), (2, 3)])
    while (p, q) == (p2, q2):
        p2, q2 = r.choice([(7, 10), (3, 5), (5, 8), (2, 3)])
    f1, f2 = f"{p}/{q}", f"{p2}/{q2}"
    correct = f1 if p * q2 > p2 * q else f2
    out.append(_mcq("medium", f"Phân số nào lớn hơn: {f1} hay {f2}?",
                    correct, [f2 if correct == f1 else f1, "Hai phân số bằng nhau"],
                    f"So sánh chéo {p}×{q2} với {p2}×{q}, chọn {correct}."))

    original = r.choice([80000, 120000, 160000, 200000, 240000])
    pct = r.choice([10, 20, 25])
    sale = original * (100 - pct) // 100
    out.append(_short("medium", f"Sau khi giảm {pct}%, một món đồ còn giá {sale} đồng. Hỏi giá ban đầu là bao nhiêu đồng?",
                      original, f"Giá ban đầu = {sale} × 100 : {100 - pct} = {original} đồng."))

    return out


# ---------------------------------------------------------------------------
# KHÓ: 18 câu (10 trắc nghiệm + 8 tự luận ngắn)
# ---------------------------------------------------------------------------
def hard_math(stall, seed):
    r = random.Random(seed)
    c = CTX[stall]
    out = []

    a = r.choice([2, 3, 4, 5, 6])
    x = r.randint(2, 9)
    b = r.randint(1, 12)
    cval = a * x + b
    out.append(_mcq("hard", f"Giải phương trình {a}x + {b} = {cval}.",
                    x, [x + 1, x - 1], f"{a}x = {cval} - {b} = {cval - b}; x = {cval - b} : {a} = {x}."))

    a = r.choice([2, 3, 4, 5])
    b = r.randint(2, 8)
    x = r.randint(2, 9)
    cval = a * (x + b)
    out.append(_short("hard", f"Giải phương trình {a}(x + {b}) = {cval}.",
                      x, f"x + {b} = {cval} : {a} = {cval // a}; x = {cval // a} - {b} = {x}."))

    tri = r.choice([(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25)])
    out.append(_mcq("hard", f"Tam giác vuông có hai cạnh góc vuông là {tri[0]} cm và {tri[1]} cm. Cạnh huyền dài bao nhiêu xăng-ti-mét?",
                    tri[2], [tri[0] + tri[1], tri[2] + 1], f"Áp dụng Pythagore: √({tri[0]}² + {tri[1]}²) = {tri[2]} cm."))

    radius = r.choice([2, 3, 4, 5, 6])
    area = round(3.14 * radius * radius, 2)
    out.append(_mcq("hard", f"Hình tròn có bán kính {radius} cm. Diện tích hình tròn là bao nhiêu xăng-ti-mét vuông (lấy π = 3,14)?",
                    area, [round(area * 2, 2), round(area / 2, 2)],
                    f"Diện tích = 3,14 × {radius}² = {_fmt(area)} cm²."))

    a, b, h = r.choice([(4, 6, 5), (5, 9, 4), (6, 10, 7), (8, 12, 5)])
    big, small = max(a, b), min(a, b)
    out.append(_short("hard", f"Hình thang có đáy lớn {big} cm, đáy nhỏ {small} cm, chiều cao {h} cm. Diện tích hình thang là bao nhiêu xăng-ti-mét vuông?",
                      (big + small) * h / 2, f"Diện tích = ({big} + {small}) × {h} : 2 = {_fmt((big + small) * h / 2)} cm²."))

    radius, height = r.choice([(2, 5), (3, 4), (4, 3), (5, 2)])
    vol = round(3.14 * radius * radius * height, 2)
    out.append(_mcq("hard", f"Một hình trụ có bán kính đáy {radius} cm và chiều cao {height} cm. Thể tích là bao nhiêu xăng-ti-mét khối (lấy π = 3,14)?",
                    vol, [round(3.14 * radius * height, 2), round(3.14 * radius * radius, 2)],
                    f"Thể tích = 3,14 × {radius}² × {height} = {_fmt(vol)} cm³."))

    red, blue = r.randint(2, 5), r.randint(3, 7)
    total = red + blue
    out.append(_mcq("hard", f"Trong hộp có {red} quả bóng đỏ và {blue} quả bóng xanh. Lấy ngẫu nhiên một quả. Xác suất lấy được bóng đỏ là bao nhiêu?",
                    f"{red}/{total}", [f"{blue}/{total}", f"{red}/{blue}"],
                    f"Xác suất = số bóng đỏ : tổng số bóng = {red}/{total}."))

    nums = sorted(r.sample(range(1, 30), 5))
    out.append(_short("hard", f"Tìm số trung vị của dãy số: {', '.join(map(str, nums))}.",
                      nums[2], f"Sắp xếp tăng dần, số ở giữa là {nums[2]}."))

    a, b, ans = r.choice([(6, 3, 2), (12, 4, 3), (10, 15, 6), (8, 8, 4), (20, 5, 4)])
    out.append(_mcq("hard", f"Đội A làm xong công việc trong {a} ngày, đội B làm xong trong {b} ngày. Nếu làm chung thì sau bao nhiêu ngày hoàn thành?",
                    ans, [ans + 1, a + b], f"Mỗi ngày hai đội làm 1/{a} + 1/{b} công việc; thời gian = 1 : (1/{a} + 1/{b}) = {_fmt(ans)} ngày."))

    d = r.choice([120, 150, 180, 240])
    v = r.choice([40, 50, 60, 80])
    late = r.choice([0.5, 1, 1.5])
    actual_v = v - r.choice([10, 20])
    out.append(_short("hard", f"Quãng đường dài {d} km. Nếu đi với vận tốc {v} km/h sẽ đến đúng giờ. Nhưng thực tế chỉ đi được {actual_v} km/h. Hỏi đến muộn hơn dự định bao nhiêu giờ?",
                      round(d / actual_v - d / v, 2), f"Thời gian dự định {_fmt(d / v)} giờ; thực tế {_fmt(round(d / actual_v, 2))} giờ; muộn {_fmt(round(d / actual_v - d / v, 2))} giờ."))

    cost = r.choice([40000, 50000, 60000, 80000])
    pct = r.choice([10, 20, 25, 50])
    sell = int(cost * (100 + pct) / 100)
    out.append(_mcq("hard", f"Mua một món đồ giá {cost} đồng, bán lại với giá {sell} đồng. Hỏi lãi bao nhiêu phần trăm so với giá mua?",
                    f"{pct}%", [f"{pct + 10}%", f"{max(5, pct - 10)}%"],
                    f"Tiền lãi {sell - cost} đồng; tỉ lệ lãi = ({sell - cost}) : {cost} × 100% = {pct}%."))

    a, b = r.choice([(2, 3), (3, 4), (3, 5), (4, 5)])
    total = (a + b) * r.randint(5, 15)
    smaller = total * a // (a + b)
    out.append(_short("hard", f"Hai số có tỉ lệ {a} : {b} và tổng bằng {total}. Tìm số nhỏ hơn.",
                      min(smaller, total - smaller), f"Tổng số phần {a + b}; số nhỏ = {total} × {min(a, b)} : {a + b} = {min(smaller, total - smaller)}."))

    a1 = r.randint(30, 70)
    a2 = r.randint(30, 70)
    out.append(_mcq("hard", f"Một tam giác có hai góc lần lượt là {a1}° và {a2}°. Góc còn lại bằng bao nhiêu độ?",
                    180 - a1 - a2, [180 - a1, a1 + a2], f"Tổng ba góc bằng 180°, góc còn lại = 180° - {a1}° - {a2}° = {180 - a1 - a2}°."))

    start, ratio = r.choice([(2, 2), (3, 2), (1, 3), (5, 2)])
    seq = [start, start * ratio, start * ratio * ratio]
    out.append(_mcq("hard", f"Tìm số tiếp theo của dãy: {seq[0]}, {seq[1]}, {seq[2]}, ...",
                    seq[2] * ratio, [seq[2] + ratio, seq[2] * ratio + 1], f"Mỗi số gấp {ratio} lần số trước, tiếp theo là {seq[2] * ratio}."))

    perimeter = r.choice([20, 24, 32, 40])
    side = perimeter / 4
    out.append(_short("hard", f"Một hình chữ nhật có chu vi {perimeter} m. Hỏi diện tích lớn nhất có thể đạt được là bao nhiêu mét vuông?",
                      side * side, f"Diện tích lớn nhất khi hình chữ nhật trở thành hình vuông cạnh {_fmt(side)} m; diện tích {_fmt(side * side)} m²."))

    pop = r.choice([1000, 2000, 5000, 10000])
    rate = r.choice([10, 20, 25])
    after = round(pop * ((100 + rate) / 100) ** 2, 2)
    if stall == "shoot":
        out.append(_short("hard", f"Một kho bóng có {pop} quả bóng. Mỗi năm kho nhập thêm {rate}% số bóng của năm trước. Hỏi sau 2 năm kho có bao nhiêu quả bóng?",
                          after, f"Sau năm 1: {_fmt(pop * (100 + rate) / 100)}; sau năm 2: {_fmt(after)}."))
    else:
        out.append(_short("hard", f"Một {c['herd']} có {pop} {c['animal']}. Mỗi năm số lượng tăng {rate}%. Hỏi sau 2 năm có bao nhiêu {c['animal']}?",
                          after, f"Sau năm 1: {_fmt(pop * (100 + rate) / 100)}; sau năm 2: {_fmt(after)}."))

    nums = r.sample(range(5, 60), 6)
    out.append(_mcq("hard", f"Cho dãy số: {', '.join(map(str, nums))}. Khoảng biến thiên của dãy là bao nhiêu?",
                    max(nums) - min(nums), [max(nums), min(nums)], f"Khoảng biến thiên = giá trị lớn nhất - giá trị nhỏ nhất = {max(nums)} - {min(nums)} = {max(nums) - min(nums)}."))

    frac_num, frac_den = r.choice([(2, 5), (3, 4), (2, 3), (3, 5)])
    value = r.choice([12, 15, 18, 20, 24, 30])
    whole = value * frac_den / frac_num
    out.append(_short("hard", f"Biết {frac_num}/{frac_den} của một số bằng {value}. Tìm số đó.",
                      whole, f"Số đó = {value} : {frac_num}/{frac_den} = {value} × {frac_den} : {frac_num} = {_fmt(whole)}."))

    return out
