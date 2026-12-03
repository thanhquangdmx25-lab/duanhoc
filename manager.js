/* ==========================================================================
   QUẢN LÝ LƯỢT CHƠI
   - Mỗi học sinh + độ khó có một lượt gồm đúng 30 câu.
   - Chia đều 10 câu cho mỗi quầy: duck / shoot / horse.
   - Lưu vào localStorage để 3 game đọc lại đúng bộ câu của lượt.
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'fair_question_rounds_v1';
  var PLAYER_KEY = 'fair_player_state';
  var PROGRESS_KEY = 'fair_round_progress_v1';
  var PER_STALL = 10;
  var ROUND_SIZE = 30;
  var STALLS = {
    duck: { key: 'duck', name: 'Quầy Bắt Vịt', game: 'game-duck.html' },
    shoot: { key: 'shoot', name: 'Quầy Bắn Bóng', game: 'game-shoot.html' },
    horse: { key: 'horse', name: 'Quầy Đua Ngựa', game: 'game-horse.html' }
  };
  var LABELS = { easy: 'DỄ', medium: 'TRUNG BÌNH', hard: 'KHÓ' };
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
    var questions = {
      duck: drawStall('duck', diff, PER_STALL),
      shoot: drawStall('shoot', diff, PER_STALL),
      horse: drawStall('horse', diff, PER_STALL)
    };
    var round = {
      id: 'round_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8),
      studentName: name,
      difficulty: diff,
      difficultyLabel: LABELS[diff],
      createdAt: new Date().toISOString(),
      questionCount: ROUND_SIZE,
      perStall: PER_STALL,
      counts: {
        duck: questions.duck.length,
        shoot: questions.shoot.length,
        horse: questions.horse.length
      },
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
    if (round && round.questions && round.questionCount === ROUND_SIZE) return round;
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
    ['duck', 'shoot', 'horse'].forEach(function (stall) {
      (round.questions[stall] || []).forEach(function (question) {
        out.push(question);
      });
    });
    return out;
  }

  function getProgress(round) {
    var current = round && round.questions ? round : getRound();
    var result = {
      roundId: null,
      studentName: '',
      difficulty: '',
      difficultyLabel: '',
      total: 0,
      correct: 0,
      target: ROUND_SIZE,
      complete: false,
      byStall: {
        duck: { total: 0, answered: 0, correct: 0 },
        shoot: { total: 0, answered: 0, correct: 0 },
        horse: { total: 0, answered: 0, correct: 0 }
      }
    };
    if (!current) return result;

    result.roundId = current.id || null;
    result.studentName = current.studentName || '';
    result.difficulty = current.difficulty || '';
    result.difficultyLabel = current.difficultyLabel || LABELS[current.difficulty] || '';

    var store = readProgressStore();
    var entry = store.rounds[current.id] || {};
    var answered = entry.answered && typeof entry.answered === 'object' ? entry.answered : {};

    ['duck', 'shoot', 'horse'].forEach(function (stall) {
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

    result.complete = result.total >= (current.questionCount || ROUND_SIZE);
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
    entry.answered[questionId] = {
      correct: !!correct,
      at: new Date().toISOString()
    };
    entry.updatedAt = new Date().toISOString();
    store.rounds[current.id] = entry;
    writeProgressStore(store);
    return getProgress(current);
  }

  function resetProgress(round) {
    var current = round && round.questions ? round : getRound();
    if (!current || !current.id) return getProgress(current);
    var store = readProgressStore();
    delete store.rounds[current.id];
    writeProgressStore(store);
    return getProgress(current);
  }

  function formatSummary(round) {
    if (!round || !round.counts) return '';
    return 'Đã rút ' + round.questionCount + ' câu: ' +
      round.counts.duck + ' Bắt Vịt • ' +
      round.counts.shoot + ' Bắn Bóng • ' +
      round.counts.horse + ' Đua Ngựa.';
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
        total += (round.questions.duck || []).length +
          (round.questions.shoot || []).length +
          (round.questions.horse || []).length;
      }
    });
    return {
      rounds: rounds.length,
      questions: total,
      bank: {
        duck: (bank.duck || []).length,
        shoot: (bank.shoot || []).length,
        horse: (bank.horse || []).length
      }
    };
  }

  global.CauHoi300 = {
    version: '1.0.0',
    storageKey: STORAGE_KEY,
    playerKey: PLAYER_KEY,
    stalls: STALLS,
    labels: LABELS,
    perStall: PER_STALL,
    roundSize: ROUND_SIZE,
    bank: bank,
    createRound: createRound,
    startRound: startRound,
    getRound: getRound,
    getOrCreateRound: getOrCreateRound,
    getAssignedQuestions: getAssignedQuestions,
    getStallQuestions: getStallQuestions,
    getProgress: getProgress,
    markAnswered: markAnswered,
    resetProgress: resetProgress,
    formatSummary: formatSummary,
    savePlayerState: savePlayerState,
    clearRound: clearRound,
    clearAll: clearAll,
    stats: stats
  };
})(window);
