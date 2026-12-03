# -*- coding: utf-8 -*-
"""Nối ngân hàng câu hỏi vào index (6).html và 3 game."""
from pathlib import Path

BASE = Path(__file__).resolve().parent
STALLS = [
    ("game-duck.html", "duck"),
    ("game-shoot.html", "shoot"),
    ("game-horse.html", "horse"),
]


def patch(name, pairs):
    path = BASE / name
    text = path.read_text(encoding="utf-8")
    for old, new in pairs:
        if old not in text:
            raise SystemExit("Không tìm thấy đoạn cần sửa trong %s:\n%s" % (name, old[:200]))
        if text.count(old) != 1:
            raise SystemExit("Đoạn cần sửa xuất hiện %d lần trong %s:\n%s" % (text.count(old), name, old[:200]))
        text = text.replace(old, new, 1)
    path.write_text(text, encoding="utf-8", newline="\n")
    print("Đã cập nhật", name)


def patch_index():
    path = BASE / "index (6).html"
    text = path.read_text(encoding="utf-8")

    old = "}\n</script>\n</head>"
    new = "}\n</script>\n<script src=\"cau-hoi-300.js\"></script>\n</head>"
    if old not in text:
        raise SystemExit("Không tìm thấy vị trí chèn script trong index")
    text = text.replace(old, new, 1)

    old = """      } else {
        fairSelectedDifficulty = fairDifficulties[fairSelectedIndex];
        window.__fairPlayerState = {
          studentName: fairSelectedStudent,
          difficulty: fairSelectedDifficulty.id,
          difficultyLabel: fairSelectedDifficulty.label,
          askBeforeAction: true
        };
        try {
          localStorage.setItem('fair_player_state', JSON.stringify(window.__fairPlayerState));
        } catch (e) {}
        fairWheelStatus.innerHTML = `🏆 <b>${fairSelectedStudent}</b> • Độ khó: <b>${fairSelectedDifficulty.label}</b><br>Đã tạo câu hỏi theo mức ${fairSelectedDifficulty.desc}!`;
        fairSpinBtn.textContent = '✓ ĐÃ CHỌN ĐỘ KHÓ';
        fairEnterBtn.classList.add('visible');
        fairEnterBtn.disabled = false;
        fairEnterBtn.focus({ preventScroll: true });
      }"""
    new = """      } else {
        fairSelectedDifficulty = fairDifficulties[fairSelectedIndex];
        window.__fairPlayerState = {
          studentName: fairSelectedStudent,
          difficulty: fairSelectedDifficulty.id,
          difficultyLabel: fairSelectedDifficulty.label,
          askBeforeAction: true
        };
        let fairRound = null;
        if (window.CauHoi300 && typeof window.CauHoi300.startRound === 'function') {
          try {
            fairRound = window.CauHoi300.startRound(fairSelectedStudent, fairSelectedDifficulty.id, { source: 'wheel' });
            window.__fairPlayerState = window.CauHoi300.savePlayerState(fairRound, { askBeforeAction: true });
          } catch (err) {
            console.warn('Không tạo được lượt câu hỏi:', err);
            fairRound = null;
          }
        }
        try {
          localStorage.setItem('fair_player_state', JSON.stringify(window.__fairPlayerState));
        } catch (e) {}
        const fairQuestionNote = fairRound
          ? '<br>🎟️ ' + window.CauHoi300.formatSummary(fairRound)
          : '<br>⚠️ Chưa nạp được ngân hàng 300 câu, game sẽ dùng câu hỏi mặc định.';
        fairWheelStatus.innerHTML = `🏆 <b>${fairSelectedStudent}</b> • Độ khó: <b>${fairSelectedDifficulty.label}</b>` + fairQuestionNote;
        fairSpinBtn.textContent = '✓ ĐÃ CHỌN ĐỘ KHÓ';
        fairEnterBtn.classList.add('visible');
        fairEnterBtn.disabled = false;
        fairEnterBtn.focus({ preventScroll: true });
      }"""
    if old not in text:
        raise SystemExit("Không tìm thấy nhánh xử lý vòng quay độ khó")
    text = text.replace(old, new, 1)

    old = """const GAME_STALLS = [
  { name: 'Đua Vịt', file: 'game-duck.html', x: -9.5, z: -10 },
  { name: 'Bắn Bóng', file: 'game-shoot.html', x: 0, z: -12 },
  { name: 'Đua Ngựa', file: 'game-horse.html', x: 9.5, z: -10 }
];"""
    new = """const GAME_STALLS = [
  { name: 'Đua Vịt', file: 'game-duck.html', stall: 'duck', x: -9.5, z: -10 },
  { name: 'Bắn Bóng', file: 'game-shoot.html', stall: 'shoot', x: 0, z: -12 },
  { name: 'Đua Ngựa', file: 'game-horse.html', stall: 'horse', x: 9.5, z: -10 }
];"""
    if old not in text:
        raise SystemExit("Không tìm thấy GAME_STALLS")
    text = text.replace(old, new, 1)

    start = text.index("const FAIR_QUESTION_BANK = {")
    end = text.index("function openGame(g) {", start)
    text = text[:start] + text[end:]

    old = """  const questions = FAIR_QUESTION_BANK[state.difficulty] || FAIR_QUESTION_BANK.medium;
  const params = new URLSearchParams({
    student: state.studentName,
    difficulty: state.difficulty,
    difficultyLabel: state.difficultyLabel,
    askBeforeAction: '1'
  });"""
    new = """  let questions = [];
  try {
    if (window.CauHoi300) {
      const round = window.CauHoi300.getOrCreateRound(state.studentName, state.difficulty);
      if (round) {
        window.__fairPlayerState = window.CauHoi300.savePlayerState(round, { askBeforeAction: true });
        state.studentName = window.__fairPlayerState.studentName;
        state.difficulty = window.__fairPlayerState.difficulty;
        state.difficultyLabel = window.__fairPlayerState.difficultyLabel;
      }
      questions = window.CauHoi300.getAssignedQuestions(g.stall, {
        studentName: state.studentName,
        difficulty: state.difficulty
      }) || [];
    }
  } catch (err) {
    console.warn('Không lấy được câu hỏi cho quầy:', err);
    questions = [];
  }
  const params = new URLSearchParams({
    student: state.studentName,
    difficulty: state.difficulty,
    difficultyLabel: state.difficultyLabel,
    askBeforeAction: '1'
  });
  if (questions.length) params.set('questions', JSON.stringify(questions));"""
    if old not in text:
        raise SystemExit("Không tìm thấy đoạn lấy câu hỏi trong openGame")
    text = text.replace(old, new, 1)

    path.write_text(text, encoding="utf-8", newline="\n")
    print("Đã cập nhật index (6).html")


LOADER_TEMPLATE = """/* ===== NẠP 10 CÂU ĐƯỢC GIAO TỪ VÒNG QUAY CHỌN TÊN + ĐỘ KHÓ ===== */
(function loadFairAssignedQuestions() {
  const STALL_KEY = '%(stall)s';
  let assigned = [];
  try {
    const params = new URLSearchParams(location.search);
    const packed = params.get('questions');
    if (packed) assigned = JSON.parse(packed) || [];
    if (!assigned.length && window.CauHoi300) {
      assigned = window.CauHoi300.getAssignedQuestions(STALL_KEY, {
        studentName: params.get('student') || '',
        difficulty: params.get('difficulty') || ''
      }) || [];
    }
  } catch (err) {
    console.warn('Không nạp được bộ câu hỏi của lượt chơi:', err);
    assigned = [];
  }
  if (!Array.isArray(assigned) || !assigned.length) return;
  const converted = assigned.map((item, index) => ({
    q: String(item.question || '').trim(),
    options: Array.isArray(item.options) ? item.options.map(String) : [],
    correct: typeof item.answer === 'number' ? item.answer : 0,
    explain: item.explanation || '',
    type: item.type === 'short' ? 'short' : 'mcq',
    sampleAnswer: item.sampleAnswer ? String(item.sampleAnswer) : '',
    id: item.id || (STALL_KEY + '-' + (index + 1)),
    difficulty: item.difficulty || ''
  })).filter(item => item.q);
  if (!converted.length) return;
  QUESTIONS.length = 0;
  converted.forEach(item => QUESTIONS.push(item));
  window.__FAIR_ASSIGNED_QUESTIONS = converted;
})();

// Trang hội chợ gửi thêm bộ câu hỏi: nếu chưa nạp được thì tải lại kèm dữ liệu.
window.addEventListener('message', event => {
  const data = event.data;
  if (!data || data.type !== 'FAIR_CONFIG' || !Array.isArray(data.questions) || !data.questions.length) return;
  if (window.__FAIR_ASSIGNED_QUESTIONS) return;
  try {
    const url = new URL(location.href);
    url.searchParams.set('questions', JSON.stringify(data.questions));
    location.replace(url.href);
  } catch (err) {}
});

/* ===== CÂU TỰ LUẬN NGẮN: nhập câu trả lời, xem đáp án mẫu và tự chấm ===== */
function openFairShortQuestion(qIdx) {
  curQ = qIdx;
  const Q = QUESTIONS[qIdx], box = $("opts");
  scnStep = -1; $("scn").hidden = true; $("scn").innerHTML = "";
  box.hidden = false; box.innerHTML = "";
  $("next").textContent = "Tiếp tục";
  const answeredCount = results.filter(r => r !== null).length + 1;
  $("qNum").textContent = `Lượt ${answeredCount}/${N} • Câu ${qIdx + 1} (tự luận ngắn)`;
  $("qText").textContent = `Câu ${qIdx + 1}: ${Q.q}`;

  const input = document.createElement("textarea");
  input.rows = 3;
  input.placeholder = "Nhập câu trả lời của em...";
  input.style.cssText = "width:100%;box-sizing:border-box;padding:10px 12px;border:3px solid #1d1450;border-radius:12px;font:inherit;font-size:1rem;resize:vertical;background:#fff;color:#1d1450";
  box.append(input);

  const revealBtn = document.createElement("button");
  revealBtn.type = "button"; revealBtn.className = "opt";
  revealBtn.innerHTML = '<span class="ltr">?</span><span>Xem đáp án mẫu</span>';
  box.append(revealBtn);

  const sample = document.createElement("div");
  sample.hidden = true;
  sample.style.cssText = "padding:10px 12px;border-radius:12px;background:#e8fff3;border:2px dashed #1d1450;font-weight:700";
  sample.textContent = "Đáp án mẫu: " + (Q.sampleAnswer || "(chưa có)");
  box.append(sample);

  const grade = document.createElement("div");
  grade.hidden = true;
  grade.style.cssText = "display:flex;gap:10px;flex-wrap:wrap";
  const yes = document.createElement("button");
  yes.type = "button"; yes.className = "opt"; yes.style.flex = "1";
  yes.innerHTML = '<span class="ltr">✓</span><span>Mình làm đúng</span>';
  const no = document.createElement("button");
  no.type = "button"; no.className = "opt"; no.style.flex = "1";
  no.innerHTML = '<span class="ltr">✗</span><span>Mình làm chưa đúng</span>';
  grade.append(yes, no);
  box.append(grade);

  revealBtn.onclick = () => {
    sample.hidden = false;
    grade.hidden = false;
    revealBtn.disabled = true;
    input.disabled = true;
    yes.onclick = () => fairGradeShort(true, Q, input, revealBtn, yes, no);
    no.onclick = () => fairGradeShort(false, Q, input, revealBtn, yes, no);
    yes.focus();
  };

  $("result").hidden = true;
  modal.hidden = false;
  $("card").focus();
  input.focus();
}

function fairGradeShort(ok, Q, input, revealBtn, yes, no) {
  results[curQ] = ok;
  if (ok) score += POINTS;
  [input, revealBtn, yes, no].forEach(el => { if (el) el.disabled = true; });
  updateScore();
  const m = pickResponseMeme(ok), mb = $("meme");
  $("verdict").textContent = ok ? MSG_RIGHT : MSG_WRONG;
  $("verdict").className = "verdict " + (ok ? "good" : "bad");
  $("answerLine").textContent = "Đáp án mẫu: " + (Q.sampleAnswer || "") + ". " + (Q.explain || "");
  mb.innerHTML = "";
  playSound(m, ok);
  const showEmoji = () => { mb.innerHTML = '<div class="emo"></div>'; mb.firstChild.textContent = m.emoji; };
  const imgSrc = resolve(m.img);
  if (imgSrc) {
    const isVideo = /^data:video|\\.(mp4|webm)(\\?|$)/i.test(imgSrc);
    const el = isVideo ? document.createElement("video") : new Image();
    if (isVideo) {
      el.muted = !m.videoAudio;
      el.defaultMuted = !m.videoAudio;
      el.loop = !!m.loopVideo;
      el.autoplay = true;
      el.playsInline = true;
      el.preload = "auto";
      if (m.videoAudio) el.volume = 1;
      curVideo = el;
    }
    el.onerror = showEmoji; el.src = imgSrc; mb.append(el);
    if (isVideo) {
      const pr = el.play();
      if (pr && pr.catch) pr.catch(() => { if (m.videoAudio) el.controls = true; });
    }
  } else showEmoji();
  $("cap").textContent = m.text;
  $("result").hidden = false;
  $("next").focus();
}

"""


def patch_game(name, stall):
    path = BASE / name
    text = path.read_text(encoding="utf-8")

    old = '<script src="quiz-assets.js"></script>\n<script type="module">'
    new = '<script src="quiz-assets.js"></script>\n<script src="cau-hoi-300.js"></script>\n<script type="module">'
    if old not in text:
        raise SystemExit("Không tìm thấy vị trí chèn script trong " + name)
    text = text.replace(old, new, 1)

    marker = "\n];\n\n/* ==========================================================================\n   ★★★ SỬA ẢNH / GIF MEME VÀ ÂM THANH TẠI ĐÂY ★★★"
    if marker not in text:
        raise SystemExit("Không tìm thấy cuối mảng QUESTIONS trong " + name)
    loader = LOADER_TEMPLATE.replace("%(stall)s", stall)
    text = text.replace(marker, "\n];\n\n" + loader + "\n/* ==========================================================================\n   ★★★ SỬA ẢNH / GIF MEME VÀ ÂM THANH TẠI ĐÂY ★★★", 1)

    old = "  if (Q.steps) { openScenario(qIdx); return; }"
    new = "  if (Q.steps) { openScenario(qIdx); return; }\n  if (Q.type === 'short') { openFairShortQuestion(qIdx); return; }"
    if old not in text:
        raise SystemExit("Không tìm thấy dòng kiểm tra Q.steps trong " + name)
    text = text.replace(old, new, 1)

    path.write_text(text, encoding="utf-8", newline="\n")
    print("Đã cập nhật", name)


def main():
    if '<script src="cau-hoi-300.js"></script>' not in (BASE / "index (6).html").read_text(encoding="utf-8"):
        patch_index()
    else:
        print("index (6).html đã được nối trước đó, bỏ qua.")
    for name, stall in STALLS:
        if '<script src="cau-hoi-300.js"></script>' in (BASE / name).read_text(encoding="utf-8"):
            print(name, "đã được nối trước đó, bỏ qua.")
            continue
        patch_game(name, stall)


if __name__ == "__main__":
    main()
