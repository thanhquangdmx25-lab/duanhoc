/* ==========================================================================
   QUẢN LÝ LƯỢT CHƠI
   - Mỗi học sinh + độ khó có một lượt chơi gồm ĐÚNG 1 gian hàng (10 câu).
   - Ngân hàng vẫn rút sẵn 10 câu cho mỗi quầy: duck / shoot / horse / tohe / dua / wheel,
     nhưng học sinh chỉ được hoàn thành DUY NHẤT 1 quầy trong một lượt.
   - Thang điểm: mỗi câu đúng +10 điểm (tối đa 100 điểm cho 10 câu).
   - Sau khi xong 10/10 câu sẽ mở Bao Lì Xì Tết theo Điểm số + Độ khó.
   - Lưu vào localStorage để các game đọc lại đúng bộ câu của lượt.
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'fair_question_rounds_v1';
  var PLAYER_KEY = 'fair_player_state';
  var PROGRESS_KEY = 'fair_round_progress_v1';
  var REWARD_KEY = 'fair_reward_history_v1';
  var COMBO_KEY = 'fair_combo_v1';
  var COMBO_THRESHOLD = 4;
  var COMBO_BONUS = 5;
  var PER_STALL = 10;
  /* 6 quầy: 3 quầy chính (duck/shoot/horse) + 3 quầy tượng trưng (tohe/dua/wheel).
     Cả 6 quầy đều dùng chung cơ chế hỏi đáp: 10 câu/lượt, mỗi câu đúng +10 điểm. */
  var STALL_KEYS = ['duck', 'shoot', 'horse', 'tohe', 'dua', 'wheel'];
  var ROUND_SIZE = STALL_KEYS.length * PER_STALL;
  var STALLS = {
    duck: { key: 'duck', name: 'Quầy Bắt Vịt', game: 'game-duck.html' },
    shoot: { key: 'shoot', name: 'Quầy Bắn Bóng', game: 'game-shoot.html' },
    horse: { key: 'horse', name: 'Quầy Đua Ngựa', game: 'game-horse.html' },
    tohe: { key: 'tohe', name: 'Quầy Nặn Tò He', game: '' },
    dua: { key: 'dua', name: 'Quầy Bốc Đũa May Mắn', game: '' },
    wheel: { key: 'wheel', name: 'Quầy Vòng Quay May Mắn', game: '' }
  };
  var LABELS = { easy: 'DỄ', medium: 'TRUNG BÌNH', hard: 'KHÓ' };
  /* Bảng tiền Bao Lì Xì Tết theo Điểm số (0-100) và Độ khó đã quay trúng. */
  var ENVELOPE = {
    easy: { high: 200000, mid: 100000, low: 50000, base: 20000 },
    medium: { high: 300000, mid: 200000, low: 100000, base: 50000 },
    hard: { high: 500000, mid: 300000, low: 200000, base: 100000 }
  };

  function envelopeTier(score) {
    var s = Number(score);
    if (!isFinite(s)) s = 0;
    s = Math.max(0, Math.min(100, s));
    if (s >= 90) return 'high';
    if (s >= 70) return 'mid';
    if (s >= 50) return 'low';
    return 'base';
  }

  function calcEnvelope(score, difficulty) {
    var row = ENVELOPE[normalizeDifficulty(difficulty)];
    return row[envelopeTier(score)];
  }

  function formatMoney(value) {
    var n = Number(value) || 0;
    return n.toLocaleString('vi-VN') + ' VNĐ';
  }

  function stallName(key) {
    return STALLS[key] ? STALLS[key].name : '';
  }

  var bank = global.CAU_HOI_300 || {};

  function normalizeName(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  function normalizeDifficulty(value) {
    var key = String(value == null ? '' : value).toLowerCase().trim();
    return LABELS[key] ? key : 'medium';
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  /* 3 quầy tượng trưng (Nặn Tò He / Bốc Đũa / Vòng Quay) dùng chung ngân hàng câu hỏi
     với 3 quầy chính, nhưng tách ID riêng để tiến độ mỗi quầy không trùng nhau. */
  var NEW_STALL_SOURCE = { tohe: 'duck', dua: 'shoot', wheel: 'horse' };
  Object.keys(NEW_STALL_SOURCE).forEach(function (stall) {
    var src = bank[NEW_STALL_SOURCE[stall]];
    if (!Array.isArray(src)) { bank[stall] = []; return; }
    bank[stall] = src.map(function (item) {
      var copy = clone(item);
      copy.id = stall + '-' + item.id;
      copy.stall = stall;
      return copy;
    });
  });

  var bankById = (function () {
    var map = Object.create(null);
    STALL_KEYS.forEach(function (stall) {
      var list = bank[stall];
      if (!Array.isArray(list)) return;
      list.forEach(function (item) {
        if (item && item.id) map[item.id] = item;
      });
    });
    return map;
  })();

  function hydrateQuestion(question) {
    if (!question || typeof question !== 'object') return question;
    var ref = question.id ? bankById[question.id] : null;
    if (ref) {
      if (ref.type === 'short' || question.type === 'short') {
        if (!question.answer && ref.answer) question.answer = ref.answer;
        if (!question.sampleAnswer && (ref.sampleAnswer || ref.answer)) {
          question.sampleAnswer = ref.sampleAnswer || ref.answer;
        }
        if ((!Array.isArray(question.keywords) || !question.keywords.length) && Array.isArray(ref.keywords)) {
          question.keywords = ref.keywords.slice();
        }
      }
    }
    if (question.type === 'short') {
      if (!question.sampleAnswer && typeof question.answer === 'string') question.sampleAnswer = question.answer;
      if (typeof question.answer !== 'string' && question.sampleAnswer) question.answer = question.sampleAnswer;
    }
    return question;
  }

  function hydrateRound(round) {
    if (!round || !round.questions) return round;
    STALL_KEYS.forEach(function (stall) {
      var list = round.questions[stall];
      if (!Array.isArray(list)) return;
      for (var i = 0; i < list.length; i += 1) {
        hydrateQuestion(list[i]);
      }
    });
    return round;
  }

  function normalizeEssayText(text) {
    var s = String(text == null ? '' : text);
    if (typeof s.normalize === 'function') s = s.normalize('NFC');
    s = s.toLowerCase();
    s = s.replace(/\bvi[\s-]*r[uú]t\b|\bvirus\b/g, 'vi rút');
    s = s.replace(/[^\p{L}\p{N}\s]/gu, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }

  function stripVietnameseAccents(text) {
    var s = String(text == null ? '' : text);
    if (typeof s.normalize === 'function') {
      s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    return s.replace(/đ/g, 'd').replace(/Đ/g, 'd');
  }

  function matchesEssayKeyword(paddedAnswer, paddedNoAccentAnswer, keyword) {
    var normKw = normalizeEssayText(keyword);
    if (!normKw) return false;
    if (paddedAnswer.indexOf(' ' + normKw + ' ') !== -1) return true;
    if (normKw.indexOf(' ') !== -1 || normKw.length >= 5) {
      var noAccentKw = stripVietnameseAccents(normKw);
      if (paddedNoAccentAnswer.indexOf(' ' + noAccentKw + ' ') !== -1) return true;
    }
    return false;
  }

  function gradeEssay(question, studentAnswer) {
    var q = hydrateQuestion(question ? clone(question) : {});
    var sampleAnswer = '';
    if (q && typeof q.answer === 'string' && q.answer) sampleAnswer = q.answer;
    else if (q && q.sampleAnswer) sampleAnswer = String(q.sampleAnswer);

    var keywords = q && Array.isArray(q.keywords)
      ? q.keywords.map(function (k) { return String(k || '').trim(); }).filter(Boolean)
      : [];

    var normalizedAnswer = normalizeEssayText(studentAnswer);
    if (!normalizedAnswer) {
      return {
        passed: false,
        empty: true,
        matchedCount: 0,
        totalKeywords: keywords.length,
        ratio: 0,
        percent: 0,
        matchedKeywords: [],
        sampleAnswer: sampleAnswer
      };
    }

    var paddedAnswer = ' ' + normalizedAnswer + ' ';
    var paddedNoAccentAnswer = ' ' + stripVietnameseAccents(normalizedAnswer) + ' ';
    var matchedKeywords = [];
    for (var i = 0; i < keywords.length; i += 1) {
      if (matchesEssayKeyword(paddedAnswer, paddedNoAccentAnswer, keywords[i])) {
        matchedKeywords.push(keywords[i]);
      }
    }

    var totalKeywords = keywords.length;
    var matchedCount = matchedKeywords.length;
    var ratio = totalKeywords > 0 ? matchedCount / totalKeywords : 0;
    var percent = Math.round(ratio * 100);
    var passed = totalKeywords > 0 ? (matchedCount * 2 >= totalKeywords) : false;

    return {
      passed: passed,
      empty: false,
      matchedCount: matchedCount,
      totalKeywords: totalKeywords,
      ratio: ratio,
      percent: percent,
      matchedKeywords: matchedKeywords,
      sampleAnswer: sampleAnswer
    };
  }

  /* ==========================================================================
     CHẤM ĐIỂM CÁC DẠNG CÂU HỎI TƯƠNG TÁC MỚI
     - tf    : Đúng/Sai nhiều ý (phải chọn đúng TOÀN BỘ các ý mới tính đạt).
     - match : Nối cột / ghép cặp (ghép đúng toàn bộ các cặp).
     - fill  : Điền từ khóa vào chỗ trống (điền đúng toàn bộ các ô trống).
     ========================================================================== */

  function sameNormalizedText(a, b) {
    var na = normalizeEssayText(a);
    var nb = normalizeEssayText(b);
    return !!na && na === nb;
  }

  function countCorrect(details) {
    var n = 0;
    for (var i = 0; i < details.length; i += 1) {
      if (details[i].correct) n += 1;
    }
    return n;
  }

  function gradeTrueFalse(question, responses) {
    var statements = (question && Array.isArray(question.statements)) ? question.statements : [];
    var answers = Array.isArray(responses) ? responses : [];
    var details = statements.map(function (statement, index) {
      return { correct: typeof answers[index] === 'boolean' && answers[index] === !!statement.answer };
    });
    return {
      passed: statements.length > 0 && countCorrect(details) === statements.length,
      total: statements.length,
      correctCount: countCorrect(details),
      details: details,
      sampleAnswer: statements.map(function (s, i) {
        return (i + 1) + '. ' + (s.answer ? 'Đúng' : 'Sai');
      }).join(' '),
      explanation: (question && question.explanation) || ''
    };
  }

  function gradeMatch(question, responses) {
    var pairs = (question && Array.isArray(question.pairs)) ? question.pairs : [];
    var answers = Array.isArray(responses) ? responses : [];
    var details = pairs.map(function (pair, index) {
      return { correct: sameNormalizedText(answers[index], pair.right) };
    });
    return {
      passed: pairs.length > 0 && countCorrect(details) === pairs.length,
      total: pairs.length,
      correctCount: countCorrect(details),
      details: details,
      sampleAnswer: pairs.map(function (pair) { return pair.left + ' → ' + pair.right; }).join('; '),
      explanation: (question && question.explanation) || ''
    };
  }

  function gradeFill(question, responses) {
    var blanks = (question && Array.isArray(question.blanks)) ? question.blanks : [];
    var answers = Array.isArray(responses) ? responses : [];
    var details = blanks.map(function (blank, index) {
      return { correct: sameNormalizedText(answers[index], blank), answer: blank, chosen: answers[index] };
    });
    return {
      passed: blanks.length > 0 && countCorrect(details) === blanks.length,
      total: blanks.length,
      correctCount: countCorrect(details),
      details: details,
      sampleAnswer: blanks.join(', '),
      explanation: (question && question.explanation) || ''
    };
  }

  function gradeMcq(question, chosenIndex) {
    var ok = Number(chosenIndex) === Number(question && question.answer);
    return {
      passed: ok,
      total: 1,
      correctCount: ok ? 1 : 0,
      details: [{ correct: ok }],
      explanation: (question && question.explanation) || ''
    };
  }

  function gradeQuestion(question, response) {
    if (!question) return { passed: false, total: 0, correctCount: 0, details: [] };
    switch (question.type) {
      case 'short': return gradeEssay(question, response);
      case 'tf': return gradeTrueFalse(question, response);
      case 'match': return gradeMatch(question, response);
      case 'fill': return gradeFill(question, response);
      case 'mcq':
      default: return gradeMcq(question, response);
    }
  }

  function isInteractiveType(type) {
    return type === 'tf' || type === 'match' || type === 'fill';
  }

  function shuffledCopy(items) {
    var arr = (items || []).slice();
    for (var i = arr.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  var CONTROL_STYLE = 'box-sizing:border-box;padding:8px 10px;border:3px solid #1d1450;border-radius:12px;font:inherit;font-size:1rem;background:#fff;color:#1d1450';

  /* Dựng giao diện trả lời cho câu tương tác (tf / match / fill) vào `container`.
     options.onSubmit(result) được gọi khi học sinh bấm "Nộp bài",
     result chính là kết quả của gradeQuestion (có passed, correctCount, total, sampleAnswer...). */
  function renderInteractiveAnswer(container, question, options) {
    if (!container || !question || !isInteractiveType(question.type)) return null;
    var opts = options || {};
    var type = question.type;
    container.innerHTML = '';

    var controls = [];
    var submit = document.createElement('button');
    submit.type = 'button';
    submit.className = 'opt';
    submit.innerHTML = '<span class="ltr">✓</span><span>Nộp bài</span>';
    submit.disabled = true;

    function refreshSubmit() {
      var ready = controls.length > 0;
      for (var i = 0; i < controls.length; i += 1) {
        var value = controls[i]();
        var ok = (type === 'tf') ? (typeof value === 'boolean') : !!value;
        if (!ok) { ready = false; break; }
      }
      submit.disabled = !ready;
    }

    if (type === 'tf') {
      (question.statements || []).forEach(function (statement, index) {
        var row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:10px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;padding:8px 10px;border:2px solid #1d1450;border-radius:12px;background:#f7f4ff;margin-bottom:8px';
        var text = document.createElement('div');
        text.style.cssText = 'flex:1 1 220px;font-weight:700';
        text.textContent = (index + 1) + '. ' + statement.text;
        var group = document.createElement('div');
        group.style.cssText = 'display:flex;gap:8px';
        var state = { value: null };
        var btnTrue = document.createElement('button');
        var btnFalse = document.createElement('button');
        [btnTrue, btnFalse].forEach(function (b) {
          b.type = 'button';
          b.className = 'opt';
          b.style.cssText = 'padding:6px 14px;font-size:.95rem';
        });
        btnTrue.textContent = 'Đúng';
        btnFalse.textContent = 'Sai';
        function paint() {
          btnTrue.style.background = state.value === true ? '#9dffc4' : '#fff';
          btnFalse.style.background = state.value === false ? '#ffc9c9' : '#fff';
          refreshSubmit();
        }
        btnTrue.onclick = function () { state.value = true; paint(); };
        btnFalse.onclick = function () { state.value = false; paint(); };
        group.append(btnTrue, btnFalse);
        row.append(text, group);
        container.append(row);
        controls.push(function () { return state.value; });
      });
    } else if (type === 'match') {
      var rights = shuffledCopy((question.pairs || []).map(function (pair) { return pair.right; }));
      (question.pairs || []).forEach(function (pair) {
        var row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:6px 0';
        var left = document.createElement('div');
        left.style.cssText = 'flex:1 1 200px;font-weight:700';
        left.textContent = pair.left;
        var select = document.createElement('select');
        select.style.cssText = CONTROL_STYLE + ';flex:1 1 220px;max-width:100%';
        var placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = '-- Chọn ý để ghép --';
        select.append(placeholder);
        rights.forEach(function (right) {
          var option = document.createElement('option');
          option.value = right;
          option.textContent = right;
          select.append(option);
        });
        select.onchange = refreshSubmit;
        row.append(left, select);
        container.append(row);
        controls.push(function () { return select.value; });
      });
    } else {
      var bank = shuffledCopy(question.bank || []);
      var segments = String(question.sentence || '').split('___');
      var sentence = document.createElement('div');
      sentence.style.cssText = 'font-weight:700;line-height:2.1;margin-bottom:10px';
      segments.forEach(function (segment, index) {
        sentence.append(document.createTextNode(segment));
        if (index < segments.length - 1) {
          var select = document.createElement('select');
          select.style.cssText = CONTROL_STYLE + ';display:inline-block;width:auto;min-width:130px;padding:4px 8px;margin:0 4px';
          var ph = document.createElement('option');
          ph.value = '';
          ph.textContent = '-- chọn --';
          select.append(ph);
          bank.forEach(function (word) {
            var option = document.createElement('option');
            option.value = word;
            option.textContent = word;
            select.append(option);
          });
          select.onchange = refreshSubmit;
          sentence.append(select);
          controls.push(function () { return select.value; });
        }
      });
      container.append(sentence);
    }

    container.append(submit);

    submit.onclick = function () {
      submit.disabled = true;
      var responses = controls.map(function (getValue) { return getValue(); });
      var result = gradeQuestion(question, responses);
      result.type = type;
      if (typeof opts.onSubmit === 'function') opts.onSubmit(result);
    };

    return { submit: submit, controls: controls };
  }

  function readStore() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (!parsed || typeof parsed !== 'object') parsed = {};
      if (!parsed.rounds || typeof parsed.rounds !== 'object') parsed.rounds = {};
      if (!parsed.version) parsed.version = 1;
      return parsed;
    } catch (error) {
      return { version: 1, rounds: {} };
    }
  }

  function writeStore(store) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (error) {
      return false;
    }
  }

  function readPlayer() {
    var player = {};
    try {
      var raw = global.localStorage.getItem(PLAYER_KEY);
      if (raw) player = JSON.parse(raw) || {};
    } catch (error) {
      player = {};
    }
    try {
      var params = new URLSearchParams(global.location.search || '');
      if (!player.studentName && params.get('student')) player.studentName = params.get('student');
      if (!player.difficulty && params.get('difficulty')) player.difficulty = params.get('difficulty');
      if (!player.stall && params.get('stall')) player.stall = params.get('stall');
    } catch (error) {}
    return player;
  }

  function roundKey(name, difficulty) {
    return normalizeName(name).toLowerCase() + '::' + normalizeDifficulty(difficulty);
  }

  function shuffle(items) {
    var arr = items.slice();
    for (var i = arr.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function questionsFor(stall, difficulty) {
    var list = bank[stall];
    if (!Array.isArray(list)) return [];
    var diff = normalizeDifficulty(difficulty);
    return list.filter(function (item) {
      return item && item.difficulty === diff;
    });
  }

  function drawStall(stall, difficulty, count) {
    var diff = normalizeDifficulty(difficulty);
    var pool = questionsFor(stall, diff);
    if (pool.length < count) {
      // Nếu ngân hàng thiếu câu đúng mức, bổ sung từ các mức còn lại để không vỡ lượt chơi.
      var extra = (bank[stall] || []).filter(function (item) {
        return item && item.difficulty !== diff && pool.indexOf(item) === -1;
      });
      pool = pool.concat(extra);
    }
    return shuffle(pool).slice(0, count).map(clone);
  }

  function createRound(studentName, difficulty, options) {
    var name = normalizeName(studentName) || 'Khách Tham Quan';
    var diff = normalizeDifficulty(difficulty);
    var questions = {};
    var counts = {};
    STALL_KEYS.forEach(function (stall) {
      var list = drawStall(stall, diff, PER_STALL);
      questions[stall] = list;
      counts[stall] = list.length;
    });
    var round = {
      id: 'round_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8),
      studentName: name,
      difficulty: diff,
      difficultyLabel: LABELS[diff],
      createdAt: new Date().toISOString(),
      questionCount: ROUND_SIZE,
      perStall: PER_STALL,
      counts: counts,
      questions: questions,
      source: (options && options.source) || 'wheel'
    };
    var store = readStore();
    store.rounds[roundKey(name, diff)] = round;
    store.lastRoundId = round.id;
    writeStore(store);
    return round;
  }

  function getRound(studentName, difficulty) {
    var player = readPlayer();
    var name = normalizeName(studentName || player.studentName);
    var diff = normalizeDifficulty(difficulty || player.difficulty);
    if (!name) return null;
    var store = readStore();
    var round = store.rounds[roundKey(name, diff)];
    if (round && round.questions && round.questionCount === ROUND_SIZE) return hydrateRound(round);
    return null;
  }

  function getOrCreateRound(studentName, difficulty, options) {
    var player = readPlayer();
    var name = normalizeName(studentName || player.studentName) || 'Khách Tham Quan';
    var diff = normalizeDifficulty(difficulty || player.difficulty);
    var existing = getRound(name, diff);
    if (existing && !(options && options.fresh)) return existing;
    return createRound(name, diff, options);
  }

  function startRound(studentName, difficulty, options) {
    return createRound(studentName, difficulty, options);
  }

  function getAssignedQuestions(stall, options) {
    var key = String(stall || '').toLowerCase();
    if (!STALLS[key]) return [];
    var player = readPlayer();
    var opts = options || {};
    var name = opts.studentName || player.studentName;
    var diff = opts.difficulty || player.difficulty;
    var round = getOrCreateRound(name, diff, opts);
    if (round) savePlayerState(round);
    return (round.questions && round.questions[key]) || [];
  }

  function getStallQuestions(stall, options) {
    return getAssignedQuestions(stall, options);
  }

  function readProgressStore() {
    try {
      var raw = global.localStorage.getItem(PROGRESS_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (!parsed || typeof parsed !== 'object') parsed = {};
      if (!parsed.rounds || typeof parsed.rounds !== 'object') parsed.rounds = {};
      return parsed;
    } catch (error) {
      return { rounds: {} };
    }
  }

  function writeProgressStore(store) {
    try {
      global.localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
      return true;
    } catch (error) {
      return false;
    }
  }

  function roundQuestions(round) {
    var out = [];
    if (!round || !round.questions) return out;
    STALL_KEYS.forEach(function (stall) {
      (round.questions[stall] || []).forEach(function (question) {
        out.push(question);
      });
    });
    return out;
  }

  /* Xác định quầy mà một câu hỏi thuộc về. */
  function stallOfQuestion(round, questionId) {
    if (!round || !round.questions || !questionId) return null;
    var stalls = STALL_KEYS;
    for (var i = 0; i < stalls.length; i += 1) {
      var list = round.questions[stalls[i]] || [];
      for (var j = 0; j < list.length; j += 1) {
        if (list[j] && list[j].id === questionId) return stalls[i];
      }
    }
    return null;
  }

  /* Tiến độ của MỘT LƯỢT = 1 quầy duy nhất (10 câu, thang 100 điểm). */
  function getProgress(round) {
    var current = round && round.questions ? round : getRound();
    var result = {
      roundId: null,
      studentName: '',
      difficulty: '',
      difficultyLabel: '',
      total: 0,
      correct: 0,
      score: 0,
      target: PER_STALL,
      perStall: PER_STALL,
      money: 0,
      stall: null,
      stallName: '',
      completed: false,
      complete: false,
      completedStall: null,
      completedStallName: '',
      byStall: (function () {
        var map = {};
        STALL_KEYS.forEach(function (stall) { map[stall] = { total: 0, answered: 0, correct: 0 }; });
        return map;
      })()
    };
    if (!current) return result;

    result.roundId = current.id || null;
    result.studentName = current.studentName || '';
    result.difficulty = current.difficulty || '';
    result.difficultyLabel = current.difficultyLabel || LABELS[current.difficulty] || '';

    var store = readProgressStore();
    var entry = store.rounds[current.id] || {};
    var answered = entry.answered && typeof entry.answered === 'object' ? entry.answered : {};

    STALL_KEYS.forEach(function (stall) {
      var list = current.questions && current.questions[stall] ? current.questions[stall] : [];
      result.byStall[stall].total = list.length;
      list.forEach(function (question) {
        if (!question || !question.id) return;
        var record = answered[question.id];
        if (!record) return;
        result.byStall[stall].answered += 1;
        if (record.correct) {
          result.byStall[stall].correct += 1;
          result.correct += 1;
        }
        result.total += 1;
      });
    });

    // Mỗi lượt chỉ chơi DUY NHẤT 1 quầy: xác định quầy đang chơi từ bản ghi tiến độ.
    var activeStall = entry.stall && STALLS[entry.stall] ? entry.stall : null;
    if (!activeStall) {
      STALL_KEYS.forEach(function (stall) {
        if (!activeStall && result.byStall[stall].answered > 0) activeStall = stall;
      });
    }
    if (activeStall) {
      result.stall = activeStall;
      result.stallName = stallName(activeStall);
    }

    // Thang điểm chuẩn: mỗi câu đúng +10 điểm, cộng thêm +5 điểm thưởng cho mỗi câu
    // trong chuỗi combo từ 4 câu liên tiếp trở lên (xem recordComboAnswer).
    var comboEntry = readComboStore()[current.id] || {};
    var comboBonus = Number(comboEntry.bonus) || 0;
    result.combo = {
      count: Number(comboEntry.count) || 0,
      best: Number(comboEntry.best) || 0,
      bonus: comboBonus,
      threshold: COMBO_THRESHOLD,
      bonusPoints: COMBO_BONUS
    };
    result.score = result.correct * 10 + comboBonus;
    result.complete = result.total >= PER_STALL;
    if (result.complete && activeStall) {
      result.completed = true;
      result.completedStall = activeStall;
      result.completedStallName = stallName(activeStall);
      result.money = calcEnvelope(result.score, current.difficulty);
    }
    return result;
  }

  function markAnswered(questionId, correct, round) {
    var current = round && round.questions ? round : getRound();
    if (!current || !questionId) return getProgress(current);
    var exists = roundQuestions(current).some(function (question) {
      return question && question.id === questionId;
    });
    if (!exists) return getProgress(current);

    var store = readProgressStore();
    var entry = store.rounds[current.id];
    if (!entry) entry = { answered: {}, startedAt: new Date().toISOString() };
    if (!entry.answered || typeof entry.answered !== 'object') entry.answered = {};
    // Ghi nhận quầy đang chơi (lượt chỉ có 1 quầy).
    var stall = stallOfQuestion(current, questionId);
    if (stall && !entry.stall) entry.stall = stall;
    entry.answered[questionId] = {
      correct: !!correct,
      at: new Date().toISOString()
    };
    entry.updatedAt = new Date().toISOString();
    store.rounds[current.id] = entry;
    writeProgressStore(store);
    return getProgress(current);
  }

  /* ===== CHUỖI TRẢ LỜI ĐÚNG LIÊN TIẾP (COMBO ≥ 4 CÂU) =====
     - Mỗi lượt chơi (roundId) giữ riêng một bộ đếm combo trong localStorage.
     - Trả lời ĐÚNG ngay lần thử ĐẦU TIÊN: count += 1; trả lời SAI: count = 0.
     - Khi count >= 4: cộng thêm +5 điểm thưởng cho mỗi câu (bonus tăng dần). */
  function readComboStore() {
    try {
      var raw = global.localStorage.getItem(COMBO_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (!parsed || typeof parsed !== 'object') parsed = {};
      return parsed;
    } catch (error) {
      return {};
    }
  }

  function writeComboStore(store) {
    try {
      global.localStorage.setItem(COMBO_KEY, JSON.stringify(store));
      return true;
    } catch (error) {
      return false;
    }
  }

  function getCombo(round) {
    var current = round && round.questions ? round : getRound();
    var result = { roundId: null, count: 0, best: 0, bonus: 0, threshold: COMBO_THRESHOLD, bonusPoints: COMBO_BONUS };
    if (!current || !current.id) return result;
    var entry = readComboStore()[current.id] || {};
    result.roundId = current.id;
    result.count = Number(entry.count) || 0;
    result.best = Number(entry.best) || 0;
    result.bonus = Number(entry.bonus) || 0;
    return result;
  }

  function resetCombo(round) {
    var current = round && round.questions ? round : getRound();
    if (!current || !current.id) return getCombo(current);
    var store = readComboStore();
    var entry = store[current.id] || { best: 0, bonus: 0 };
    entry.count = 0;
    store[current.id] = entry;
    writeComboStore(store);
    return getCombo(current);
  }

  /* Ghi nhận một lần trả lời vào chuỗi combo.
     correct : câu trả lời có đúng hay không.
     firstTry: có phải lần thử ĐẦU TIÊN của câu này (không dùng Retry) hay không. */
  function recordComboAnswer(correct, firstTry, round) {
    var current = round && round.questions ? round : getRound();
    var result = { roundId: null, count: 0, best: 0, bonus: 0, bonusAwarded: 0, active: false, threshold: COMBO_THRESHOLD, bonusPoints: COMBO_BONUS };
    if (!current || !current.id) return result;
    var store = readComboStore();
    var entry = store[current.id] || {};
    entry.count = Number(entry.count) || 0;
    entry.best = Number(entry.best) || 0;
    entry.bonus = Number(entry.bonus) || 0;
    if (!correct) {
      entry.count = 0;
    } else if (firstTry !== false) {
      entry.count += 1;
      if (entry.count >= COMBO_THRESHOLD) {
        entry.bonus += COMBO_BONUS;
        result.bonusAwarded = COMBO_BONUS;
      }
      if (entry.count > entry.best) entry.best = entry.count;
    }
    store[current.id] = entry;
    writeComboStore(store);
    result.roundId = current.id;
    result.count = entry.count;
    result.best = entry.best;
    result.bonus = entry.bonus;
    result.active = entry.count >= COMBO_THRESHOLD;
    return result;
  }

  /* Quầy mà học sinh đã hoàn thành trong lượt hiện tại (null nếu chưa xong). */
  function getCompletedStall(round) {
    return getProgress(round).completedStall || null;
  }

  function readRewardStore() {
    try {
      var raw = global.localStorage.getItem(REWARD_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function writeRewardStore(list) {
    try {
      global.localStorage.setItem(REWARD_KEY, JSON.stringify(list));
      return true;
    } catch (error) {
      return false;
    }
  }

  /* Lưu một lần nhận lì xì vào lịch sử. */
  function addReward(record) {
    var list = readRewardStore();
    var entry = Object.assign({ at: new Date().toISOString() }, record || {});
    list.push(entry);
    writeRewardStore(list);
    return entry;
  }

  function getRewards() {
    return readRewardStore();
  }

  function resetProgress(round) {
    var current = round && round.questions ? round : getRound();
    if (!current || !current.id) return getProgress(current);
    var store = readProgressStore();
    delete store.rounds[current.id];
    writeProgressStore(store);
    var comboStore = readComboStore();
    delete comboStore[current.id];
    writeComboStore(comboStore);
    return getProgress(current);
  }

  function formatSummary(round) {
    if (!round || !round.counts) return '';
    var parts = STALL_KEYS.map(function (stall) {
      return (round.counts[stall] || 0) + ' ' + (STALLS[stall] ? STALLS[stall].name.replace(/^Quầy\s+/, '') : stall);
    });
    return 'Đã rút ' + round.questionCount + ' câu: ' + parts.join(' • ') + '.';
  }

  function savePlayerState(round, extra) {
    var player = readPlayer();
    var merged = Object.assign({}, player, extra || {}, {
      studentName: round.studentName,
      difficulty: round.difficulty,
      difficultyLabel: round.difficultyLabel,
      roundId: round.id,
      questionCount: round.questionCount,
      questionCounts: round.counts,
      questionBank: 'cau-hoi-300.js'
    });
    try {
      global.localStorage.setItem(PLAYER_KEY, JSON.stringify(merged));
    } catch (error) {}
    return merged;
  }

  function clearRound(studentName, difficulty) {
    var store = readStore();
    delete store.rounds[roundKey(studentName, difficulty)];
    writeStore(store);
  }

  function clearAll() {
    try {
      global.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {}
  }

  function stats() {
    var store = readStore();
    var rounds = Object.keys(store.rounds || {});
    var total = 0;
    rounds.forEach(function (key) {
      var round = store.rounds[key];
      if (round && round.questions) {
        STALL_KEYS.forEach(function (stall) {
          total += (round.questions[stall] || []).length;
        });
      }
    });
    var bankCounts = {};
    STALL_KEYS.forEach(function (stall) { bankCounts[stall] = (bank[stall] || []).length; });
    return {
      rounds: rounds.length,
      questions: total,
      bank: bankCounts
    };
  }

  /* ===== HIỆU ỨNG COMBO: HUY HIỆU / PHÁO HOA / TIẾNG NỔ / BẢNG CHÚC MỪNG =====
     Tiện ích UI dùng chung cho trang hội chợ và 3 mini-game. */
  function comboEnsureStyle() {
    var doc = global.document;
    if (!doc || doc.getElementById('comboFxStyle')) return;
    var st = doc.createElement('style');
    st.id = 'comboFxStyle';
    st.textContent =
      '@keyframes comboBannerPop{0%{transform:translateX(-50%) scale(.6);opacity:0}60%{transform:translateX(-50%) scale(1.08)}100%{transform:translateX(-50%) scale(1);opacity:1}}' +
      '@keyframes comboBadgePulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}' +
      '#comboBadge{animation:comboBadgePulse 1.1s ease-in-out infinite}';
    (doc.head || doc.body || doc.documentElement).appendChild(st);
  }

  function comboBadgeNode() {
    var doc = global.document;
    if (!doc) return null;
    var el = doc.getElementById('comboBadge');
    if (!el) {
      el = doc.createElement('div');
      el.id = 'comboBadge';
      el.style.cssText = 'position:fixed;top:64px;right:12px;z-index:100001;display:none;padding:8px 14px;border-radius:12px;border:2px solid #ffd166;background:linear-gradient(135deg,#b5172c,#7a0d1c);color:#ffe08a;font:800 15px/1.2 Arial,sans-serif;box-shadow:0 6px 20px #0009;text-align:center;pointer-events:none';
      (doc.body || doc.documentElement).appendChild(el);
    }
    return el;
  }

  function paintComboBadge() {
    var el = comboBadgeNode();
    if (!el) return;
    var state = getCombo();
    var count = state.count || 0;
    if (count >= 1) {
      el.style.display = 'block';
      el.textContent = '🔥 Chuỗi Combo: ' + count + ' câu liên tiếp!';
      el.style.borderColor = count >= COMBO_THRESHOLD ? '#ffe08a' : '#ffd166';
    } else {
      el.style.display = 'none';
    }
  }

  function comboBannerNode() {
    var doc = global.document;
    if (!doc) return null;
    comboEnsureStyle();
    var el = doc.getElementById('comboBanner');
    if (!el) {
      el = doc.createElement('div');
      el.id = 'comboBanner';
      el.style.cssText = 'position:fixed;top:15%;left:50%;transform:translateX(-50%);z-index:100003;display:none;max-width:min(760px,92vw);padding:16px 26px;border-radius:16px;border:3px solid #ffd166;background:linear-gradient(135deg,rgba(230,57,70,.97),rgba(122,13,28,.97));color:#fff3c4;font:800 20px/1.35 Arial,sans-serif;text-align:center;pointer-events:none;box-shadow:0 14px 44px #000b,0 0 40px rgba(255,180,50,.5)';
      (doc.body || doc.documentElement).appendChild(el);
    }
    return el;
  }

  function comboBanner(text) {
    var el = comboBannerNode();
    if (!el) return;
    el.textContent = text;
    el.style.display = 'block';
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = 'comboBannerPop .5s ease';
    clearTimeout(el.__comboTimer);
    el.__comboTimer = setTimeout(function () { el.style.display = 'none'; }, 4200);
  }

  function comboFireworksCanvas() {
    var doc = global.document;
    if (!doc) return null;
    var cv = doc.getElementById('comboFireworks');
    if (!cv) {
      cv = doc.createElement('canvas');
      cv.id = 'comboFireworks';
      cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:100002;display:none';
      (doc.body || doc.documentElement).appendChild(cv);
    }
    return cv;
  }

  function comboFireworks() {
    var cv = comboFireworksCanvas();
    if (!cv || !global.requestAnimationFrame) return;
    var ctx = cv.getContext('2d');
    var DPR = Math.min(global.devicePixelRatio || 1, 2);
    var W = global.innerWidth, H = global.innerHeight;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    cv.style.display = 'block';
    var colors = ['#ffd166', '#ff4fa3', '#2ee6a6', '#38bdf8', '#ffe08a', '#ff8a3d', '#b06bff'];
    var rockets = [];
    var sparks = [];
    for (var i = 0; i < 6; i += 1) {
      rockets.push({
        x: W * (0.15 + Math.random() * 0.7),
        y: H,
        ty: H * (0.14 + Math.random() * 0.34),
        delay: i * 210,
        c: colors[i % colors.length],
        exploded: false
      });
    }
    function explode(x, y, c) {
      var n = 46 + Math.floor(Math.random() * 32);
      for (var k = 0; k < n; k += 1) {
        var a = Math.random() * Math.PI * 2;
        var sp = 1.4 + Math.random() * 4.8;
        sparks.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: Math.random() < 0.3 ? '#ffffff' : c, s: 1.6 + Math.random() * 2.4 });
      }
    }
    var start = (global.performance && global.performance.now) ? global.performance.now() : Date.now();
    function frame(now) {
      var t = now - start;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < rockets.length; i += 1) {
        var r = rockets[i];
        if (t < r.delay || r.exploded) continue;
        var p = Math.min(1, (t - r.delay) / 700);
        var y = r.y - (r.y - r.ty) * p;
        ctx.globalAlpha = 1;
        ctx.fillStyle = r.c;
        ctx.beginPath(); ctx.arc(r.x, y, 3, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.5;
        ctx.fillRect(r.x - 1.5, y, 3, 16);
        if (p >= 1) { r.exploded = true; explode(r.x, r.ty, r.c); }
      }
      for (var j = sparks.length - 1; j >= 0; j -= 1) {
        var s = sparks[j];
        s.x += s.vx; s.y += s.vy; s.vy += 0.05; s.vx *= 0.99; s.vy *= 0.99;
        s.life -= 0.012;
        if (s.life <= 0) { sparks.splice(j, 1); continue; }
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.c;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.s * s.life, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (t < 4600) { global.requestAnimationFrame(frame); }
      else { ctx.clearRect(0, 0, W, H); cv.style.display = 'none'; }
    }
    global.requestAnimationFrame(frame);
  }

  /* Tiếng pháo hoa nổ vui nhộn bằng Web Audio API. */
  function comboBoom() {
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      var c = new AC();
      var now = c.currentTime;
      for (var k = 0; k < 4; k += 1) {
        var at = now + k * 0.28;
        var len = Math.floor(c.sampleRate * 0.5);
        var buf = c.createBuffer(1, len, c.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < len; i += 1) {
          var decay = Math.pow(1 - i / len, 2.5);
          d[i] = (Math.random() * 2 - 1) * decay;
        }
        var src = c.createBufferSource(); src.buffer = buf;
        var g = c.createGain();
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(0.5, at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.5);
        var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
        src.connect(f); f.connect(g); g.connect(c.destination);
        src.start(at); src.stop(at + 0.52);
      }
      [523.25, 659.25, 783.99, 1046.5].forEach(function (freq, idx) {
        var at = now + 0.1 + idx * 0.12;
        var o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = freq;
        var g2 = c.createGain();
        g2.gain.setValueAtTime(0.0001, at);
        g2.gain.exponentialRampToValueAtTime(0.22, at + 0.02);
        g2.gain.exponentialRampToValueAtTime(0.0001, at + 0.45);
        o.connect(g2); g2.connect(c.destination);
        o.start(at); o.stop(at + 0.48);
      });
      setTimeout(function () { try { c.close(); } catch (e) {} }, 2600);
    } catch (error) {}
  }

  function comboCelebrate(count) {
    comboFireworks();
    comboBoom();
    comboBanner('🎆 BÙNG NỔ XUÂN! CHUỖI COMBO ' + (count || 0) + ' CÂU LIÊN TIẾP (+' + COMBO_BONUS + ' ĐIỂM THƯỞNG)!');
  }

  var comboFx = {
    paintBadge: paintComboBadge,
    banner: comboBanner,
    fireworks: comboFireworks,
    boom: comboBoom,
    celebrate: comboCelebrate
  };

  global.CauHoi300 = {
    version: '1.1.0',
    storageKey: STORAGE_KEY,
    playerKey: PLAYER_KEY,
    rewardKey: REWARD_KEY,
    comboKey: COMBO_KEY,
    comboThreshold: COMBO_THRESHOLD,
    comboBonus: COMBO_BONUS,
    stalls: STALLS,
    stallKeys: STALL_KEYS,
    labels: LABELS,
    perStall: PER_STALL,
    roundSize: ROUND_SIZE,
    envelope: ENVELOPE,
    bank: bank,
    createRound: createRound,
    startRound: startRound,
    getRound: getRound,
    getOrCreateRound: getOrCreateRound,
    getAssignedQuestions: getAssignedQuestions,
    getStallQuestions: getStallQuestions,
    getProgress: getProgress,
    getCompletedStall: getCompletedStall,
    markAnswered: markAnswered,
    resetProgress: resetProgress,
    getCombo: getCombo,
    resetCombo: resetCombo,
    recordComboAnswer: recordComboAnswer,
    comboFx: comboFx,
    calcEnvelope: calcEnvelope,
    envelopeTier: envelopeTier,
    formatMoney: formatMoney,
    stallName: stallName,
    addReward: addReward,
    getRewards: getRewards,
    normalizeEssayText: normalizeEssayText,
    gradeEssay: gradeEssay,
    evaluateEssayAnswer: gradeEssay,
    gradeTrueFalse: gradeTrueFalse,
    gradeMatch: gradeMatch,
    gradeFill: gradeFill,
    gradeQuestion: gradeQuestion,
    isInteractiveType: isInteractiveType,
    renderInteractiveAnswer: renderInteractiveAnswer,
    formatSummary: formatSummary,
    savePlayerState: savePlayerState,
    clearRound: clearRound,
    clearAll: clearAll,
    stats: stats
  };
})(window);
