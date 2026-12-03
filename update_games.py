# -*- coding: utf-8 -*-
"""Cập nhật luồng chơi: hỏi trước - hành động sau, HUD tiến độ 30 câu, tổng kết."""

from pathlib import Path

BASE = Path(__file__).resolve().parent

HUD = """
<!-- ===== HUD TIẾN ĐỘ 30 CÂU ===== -->
<style>
#fairHud{position:fixed;top:12px;left:12px;z-index:100000;pointer-events:none;max-width:calc(100vw - 120px);padding:8px 14px;border-radius:12px;border:2px solid #ffd166;background:rgba(45,8,18,.92);color:#fff3c4;font:700 13px/1.35 Arial,sans-serif;box-shadow:0 4px 18px #0008;text-shadow:0 1px 2px #000}
#fairHud b{color:#ffe08a}
#fairHud .diff{display:inline-block;margin:0 4px;padding:1px 8px;border-radius:999px;background:#b5172c;color:#fff}
#fairHud.is-done{border-color:#2ee6a6;background:rgba(8,60,40,.94)}
@media(max-width:600px){#fairHud{top:8px;left:8px;font-size:11px;padding:6px 10px}}
</style>
<div id="fairHud" role="status" aria-live="polite">Đang tải tiến độ...</div>
<script>
(function () {
  'use strict';
  const el = document.getElementById('fairHud');
  if (!el) return;
  function refresh() {
    let p = null;
    try { p = window.CauHoi300 && window.CauHoi300.getProgress ? window.CauHoi300.getProgress() : null; } catch (e) {}
    if (!p || !p.roundId) { el.textContent = 'Chưa có lượt chơi'; return; }
    const name = p.studentName || 'Học sinh';
    const diff = p.difficultyLabel || (p.difficulty || '').toUpperCase();
    const target = p.target || 30;
    el.innerHTML = '<b></b> <span class="diff"></span> • Tiến độ <b></b>/' + target + ' câu';
    el.querySelector('b').textContent = name;
    el.querySelector('.diff').textContent = diff;
    const nums = el.querySelectorAll('b');
    nums[nums.length - 1].textContent = p.total;
    el.classList.toggle('is-done', !!p.complete);
    el.title = 'Đúng ' + p.correct + '/' + p.total + ' câu đã trả lời';
  }
  window.FairProgress = {
    refresh: refresh,
    record: function (question, ok) {
      if (!question || !question.id || !window.CauHoi300) return;
      try { window.CauHoi300.markAnswered(question.id, !!ok); } catch (e) {}
      refresh();
    }
  };
  refresh();
  window.addEventListener('storage', refresh);
  setInterval(refresh, 1500);
})();
</script>
</body>"""

SHOW_FINAL = """function showFinal() {
  const c = results.filter(Boolean).length;
  const progress = (window.CauHoi300 && window.CauHoi300.getProgress) ? window.CauHoi300.getProgress() : null;
  const totalDone = progress ? progress.total : c;
  const complete = progress ? progress.complete : totalDone >= 30;
  $("fTitle").textContent = complete ? "🎉 Hoàn thành 30/30 câu!" : `✅ Hoàn thành quầy này (${totalDone}/30 câu)`;
  $("fScore").textContent = score;
  $("fOk").textContent = c + "/" + N;
  $("fNote").textContent = complete
    ? "Em đã trả lời đủ 30 câu của lượt chơi. Hãy quay lại trang chủ để chọn học sinh tiếp theo."
    : `Em đã trả lời ${totalDone}/30 câu. Hãy sang hai quầy còn lại để hoàn thành đủ 30 câu.`;
  $("final").hidden = false;
  $("again").textContent = complete ? "↩ Quay lại chọn học sinh" : "↩ Về trang chủ";
  $("again").focus();
  if (window.FairProgress) window.FairProgress.refresh();
}
$("again").onclick = () => {
  if (window.parent !== window) {
    try { parent.postMessage({ fairClose: 1 }, '*'); } catch (err) {}
  } else {
    location.href = 'index (6).html';
  }
};"""

NEXT_RECORD = """  if (window.FairProgress && QUESTIONS[curQ] && QUESTIONS[curQ].id) {
    window.FairProgress.record(QUESTIONS[curQ], results[curQ]);
  }
"""


def replace(text, old, new, label):
    if old not in text:
        raise SystemExit("KHÔNG TÌM THẤY: " + label)
    if text.count(old) != 1:
        raise SystemExit("XUẤT HIỆN %d LẦN: %s" % (text.count(old), label))
    return text.replace(old, new, 1)


def update_index():
    path = BASE / "index (6).html"
    text = path.read_text(encoding="utf-8")
    old = """  { id: 'hard', label: 'KHÓ', sub: 'Thử thách', color: '#c92535', desc: 'Khó (Câu hỏi phân tích & nâng cao)' },
  { id: 'easy', label: 'DỄ', sub: 'Cơ bản', color: '#247d91', desc: 'Dễ (Câu hỏi nhận biết cơ bản)' },
  { id: 'medium', label: 'TRUNG BÌNH', sub: 'Vận dụng', color: '#c66b21', desc: 'Trung bình (Câu hỏi thông hiểu & vận dụng)' },
  { id: 'hard', label: 'KHÓ', sub: 'Thử thách', color: '#8e3c91', desc: 'Khó (Câu hỏi phân tích & nâng cao)' }
];"""
    new = """  { id: 'hard', label: 'KHÓ', sub: 'Thử thách', color: '#c92535', desc: 'Khó (Câu hỏi phân tích & nâng cao)' }
];"""
    text = replace(text, old, new, "index fairDifficulties 3 mức")
    path.write_text(text, encoding="utf-8", newline="\n")
    print("Đã sửa index:", path)


def update_race_game(filename, title_line, intro_text):
    path = BASE / filename
    text = path.read_text(encoding="utf-8")

    text = replace(
        text,
        """  const t = tiles[curB]; bRes[curB] = results[curQ];
  t.classList.remove("hit");
  t.classList.add(results[curQ] ? "ok" : "bad", "gone");
  t.querySelector(".lb").textContent = results[curQ] ? "✓" : "✗";
  if (results.every(r => r !== null)) showFinal(); else locked = false;
};""",
        NEXT_RECORD + """  const t = tiles[curB]; bRes[curB] = results[curQ];
  t.classList.remove("hit");
  t.classList.add(results[curQ] ? "ok" : "bad", "gone");
  t.querySelector(".lb").textContent = results[curQ] ? "✓" : "✗";
  if (window.__fairAfterAnswer) { locked = true; window.__fairAfterAnswer(); }
  else if (results.every(r => r !== null)) showFinal(); else locked = false;
};""",
        filename + " next handler",
    )

    old_final = """function showFinal() {
  const c = results.filter(Boolean).length, r = RANKS.find(x => c / N >= x.min);
  $("fTitle").textContent = r.title; $("fScore").textContent = score;
  $("fOk").textContent = c + "/" + N; $("fNote").textContent = r.note;
  $("final").hidden = false; $("again").focus();
}
$("again").onclick = () => {
  lastRightMeme = null;
  score = 0; results = Array(N).fill(null); bRes = Array(N).fill(null); u = 0; dir = 1; cur = 0;
  tiles.forEach((t, i) => { t.className = "tile"; t.querySelector(".lb").textContent = ""; });
  tiles[0].classList.add("aim");
  $("final").hidden = true; document.activeElement.blur();
  updateScore(); locked = false;
};"""
    text = replace(text, old_final, SHOW_FINAL, filename + " showFinal")

    old_start = """  async function startRound() {
    if (!results.some(r => r === null)) return;
    locked = true; curB = results.findIndex(r => r === null);
    const q = await chooseQuestion(); openQ(q);
  }"""
    new_start = """  async function startRound() {
    if (!results.some(r => r === null)) return;
    locked = true; curB = results.findIndex(r => r === null);
    openQ(curB);
  }
  async function fairRaceReward() {
    const candidates = QUESTIONS.map((_, i) => ({ qIndex: i, originalIndex: i, displayNum: i + 1, label: 'Câu ' + (i + 1) }));
    if (typeof THREE === 'undefined' || !Race3DEngine || typeof Race3DEngine.runRace !== 'function') return;
    try { await Race3DEngine.runRace(candidates); } catch (err) { console.warn('Không chạy được đua 3D:', err); }
  }
  window.__fairAfterAnswer = async function () {
    await fairRaceReward();
    if (results.every(r => r !== null)) showFinal();
    else { locked = false; startRound(); }
  };"""
    text = replace(text, old_start, new_start, filename + " startRound")

    old_intro = title_line
    new_intro = title_line.replace(
        "Vịt nào về nhất sẽ chọn câu hỏi cho bạn. Trả lời đúng để ghi điểm, mỗi câu trả lời đều có meme!<br>Có ${N} câu hỏi.</p><button id=\"fairGo\">▶ Bắt đầu đua</button>",
        "Trả lời câu hỏi trước, sau đó các chú vịt sẽ đua. Mỗi câu trả lời đều có meme!<br>Có ${N} câu hỏi.</p><button id=\"fairGo\">▶ Bắt đầu trả lời</button>",
    ).replace(
        "Ngựa nào về nhất sẽ chọn câu hỏi cho bạn. Trả lời đúng để ghi điểm, mỗi câu trả lời đều có meme!<br>Có ${N} câu hỏi.</p><button id=\"fairGo\">▶ Bắt đầu đua</button>",
        "Trả lời câu hỏi trước, sau đó các chiến mã sẽ đua. Mỗi câu trả lời đều có meme!<br>Có ${N} câu hỏi.</p><button id=\"fairGo\">▶ Bắt đầu trả lời</button>",
    )
    if new_intro == title_line:
        raise SystemExit("KHÔNG ĐỔI ĐƯỢC INTRO: " + filename)
    text = replace(text, old_intro, new_intro, filename + " intro")

    old_listeners = """  $("next").addEventListener("click", () => { setTimeout(() => { if ($("final").hidden) startRound(); }, 350); });
  $("again").addEventListener("click", () => { setTimeout(startRound, 350); });
"""
    text = replace(text, old_listeners, "", filename + " listeners")

    text = text.replace("</body>", HUD, 1)
    path.write_text(text, encoding="utf-8", newline="\n")
    print("Đã sửa:", path)


def update_shoot():
    path = BASE / "game-shoot.html"
    text = path.read_text(encoding="utf-8")

    old_fire = """window.fire = async function () {
if (typeof locked !== "undefined" && locked) return;
const i = typeof cur === "number" ? cur : 0;
if (Array.isArray(bRes) && bRes[i] !== null) {
if (typeof toast === "function") toast("Quả bóng này đã nổ rồi, chờ quả khác nhé!");
return;
}
if (typeof curB !== "undefined") curB = i;
locked = true;
await window.playScene3D(i);
if (typeof openQ === "function" && typeof chooseQuestion === "function") {
openQ(await chooseQuestion());
}
};"""
    new_fire = """window.fire = async function () {
if (typeof locked !== "undefined" && locked) return;
const i = typeof cur === "number" ? cur : 0;
if (Array.isArray(bRes) && bRes[i] !== null) {
if (typeof toast === "function") toast("Quả bóng này đã nổ rồi, chờ quả khác nhé!");
return;
}
if (typeof curB !== "undefined") curB = i;
locked = true;
await window.playScene3D(i);
locked = false;
};"""
    text = replace(text, old_fire, new_fire, "shoot fire")

    text = replace(
        text,
        """  const t = tiles[curB]; bRes[curB] = results[curQ];
  t.classList.remove("hit");
  t.classList.add(results[curQ] ? "ok" : "bad", "gone");
  t.querySelector(".lb").textContent = results[curQ] ? "✓" : "✗";
  if (results.every(r => r !== null)) showFinal(); else locked = false;
};""",
        """  if (window.FairProgress && QUESTIONS[curQ] && QUESTIONS[curQ].id) {
    window.FairProgress.record(QUESTIONS[curQ], results[curQ]);
  }
  if (window.__fairShootAnswered) { window.__fairShootAnswered(); return; }
  const t = tiles[curB]; bRes[curB] = results[curQ];
  t.classList.remove("hit");
  t.classList.add(results[curQ] ? "ok" : "bad", "gone");
  t.querySelector(".lb").textContent = results[curQ] ? "✓" : "✗";
  if (results.every(r => r !== null)) showFinal(); else locked = false;
};
window.__fairShootAnswered = async function () {
  const target = typeof window.__fairPendingTarget === "number" ? window.__fairPendingTarget : curB;
  window.__fairPendingTarget = null;
  const ok = results[curQ];
  if (target >= 0) {
    cur = target;
    try { await window.fire(); } catch (err) { console.warn('Lỗi hiệu ứng bắn:', err); }
    const t = tiles[target];
    bRes[target] = ok;
    if (t) {
      t.classList.remove("hit");
      t.classList.add(ok ? "ok" : "bad", "gone");
      const label = t.querySelector(".lb");
      if (label) label.textContent = ok ? "✓" : "✗";
    }
  }
  if (results.every(r => r !== null)) showFinal();
  else locked = false;
};""",
        "shoot next handler + action",
    )

    old_final = """function showFinal() {
  const c = results.filter(Boolean).length, r = RANKS.find(x => c / N >= x.min);
  $("fTitle").textContent = r.title; $("fScore").textContent = score;
  $("fOk").textContent = c + "/" + N; $("fNote").textContent = r.note;
  $("final").hidden = false; $("again").focus();
}
$("again").onclick = () => {
  lastRightMeme = null;
  score = 0; results = Array(N).fill(null); bRes = Array(N).fill(null); u = 0; dir = 1; cur = 0;
  tiles.forEach((t, i) => { t.className = "tile"; t.querySelector(".lb").textContent = ""; });
  tiles[0].classList.add("aim");
  $("final").hidden = true; document.activeElement.blur();
  updateScore(); locked = false;
};"""
    text = replace(text, old_final, SHOW_FINAL, "shoot showFinal")

    old_go = """function chooseQuestion() { return Promise.resolve(curB); }
function go() { return fire(); }"""
    new_go = """function chooseQuestion() {
  const next = results.findIndex(r => r === null);
  return Promise.resolve(next >= 0 ? next : curB);
}
function go() {
  if (locked) return;
  const target = typeof cur === "number" ? cur : 0;
  if (Array.isArray(bRes) && bRes[target] !== null) {
    if (typeof toast === "function") toast("Quả bóng này đã nổ rồi, chờ quả khác nhé!");
    return;
  }
  const next = results.findIndex(r => r === null);
  if (next < 0) { showFinal(); return; }
  window.__fairPendingTarget = target;
  curB = target;
  locked = true;
  openQ(next);
}"""
    text = replace(text, old_go, new_go, "shoot go")

    text = replace(
        text,
        "Nhấn <kbd>ENTER</kbd> hoặc nút Bắn! khi súng ngắm đúng quả bóng, bắn nổ rồi trả lời câu hỏi để nhận meme!",
        "Trả lời câu hỏi trước, sau đó bấm <kbd>ENTER</kbd> hoặc nút Bắn! để bắn nổ quả bóng đang ngắm và nhận meme!",
        "shoot hint",
    )

    text = text.replace("</body>", HUD, 1)
    path.write_text(text, encoding="utf-8", newline="\n")
    print("Đã sửa:", path)


update_index()
update_race_game(
    "game-duck.html",
    '<h2>🦆 ĐUA VỊT – XẠ THỦ NÓI KHÔNG VỚI MA TÚY</h2><p>Vịt nào về nhất sẽ chọn câu hỏi cho bạn. Trả lời đúng để ghi điểm, mỗi câu trả lời đều có meme!<br>Có ${N} câu hỏi.</p><button id="fairGo">▶ Bắt đầu đua</button>',
    "",
)
update_race_game(
    "game-horse.html",
    '<h2>🐎 ĐUA NGỰA – XẠ THỦ NÓI KHÔNG VỚI MA TÚY</h2><p>Ngựa nào về nhất sẽ chọn câu hỏi cho bạn. Trả lời đúng để ghi điểm, mỗi câu trả lời đều có meme!<br>Có ${N} câu hỏi.</p><button id="fairGo">▶ Bắt đầu đua</button>',
    "",
)
update_shoot()
