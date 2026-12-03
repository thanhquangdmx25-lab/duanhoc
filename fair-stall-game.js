(function () {
  'use strict';

  const config = window.FAIR_STALL_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const CQ = window.CauHoi300;
  const $ = id => document.getElementById(id);
  const state = {
    studentName: params.get('student') || 'Khách Tham Quan',
    difficulty: params.get('difficulty') || 'medium',
    difficultyLabel: params.get('difficultyLabel') || 'TRUNG BÌNH'
  };
  let questions = [];
  let attempts = [];
  let results = [];
  let current = 0;
  let answered = false;
  let rewardSaved = false;

  function receiveQuestions(value) {
    if (!Array.isArray(value) || !value.length) return false;
    questions = value.filter(question => question && question.question);
    attempts = new Array(questions.length).fill(0);
    results = new Array(questions.length).fill(null);
    current = 0;
    return questions.length > 0;
  }

  try {
    const packed = params.get('questions');
    if (packed) receiveQuestions(JSON.parse(packed));
  } catch (error) {
    console.warn('Không đọc được bộ câu hỏi từ địa chỉ trang:', error);
  }

  if (!questions.length && CQ && typeof CQ.getAssignedQuestions === 'function') {
    try {
      receiveQuestions(CQ.getAssignedQuestions(config.stall, {
        studentName: state.studentName,
        difficulty: state.difficulty
      }));
    } catch (error) {
      console.warn('Không nạp được bộ câu hỏi của quầy:', error);
    }
  }

  function messageParent(payload) {
    if (window.parent !== window) {
      try { window.parent.postMessage(payload, '*'); } catch (error) {}
    }
  }

  function setEssayTyping(active) {
    messageParent({ fairEssayTyping: !!active });
  }

  function updateHeader() {
    $('playerName').textContent = state.studentName;
    $('difficultyLabel').textContent = state.difficultyLabel;
    const progress = CQ && typeof CQ.getProgress === 'function' ? CQ.getProgress() : null;
    const combo = CQ && typeof CQ.getCombo === 'function' ? CQ.getCombo() : null;
    const correct = results.filter(value => value === true).length;
    $('scoreValue').textContent = String(progress ? (Number(progress.score) || 0) : correct * 10);
    $('comboValue').textContent = combo && combo.count >= 4 ? '🔥 Combo ' + combo.count : '✨ Combo ' + ((combo && combo.count) || 0);
    $('comboValue').classList.toggle('active', !!(combo && combo.count >= 4));
  }

  function updateProgress() {
    const count = results.filter(value => value !== null).length;
    const total = questions.length;
    $('progressCount').textContent = count + '/' + total + ' câu đã xử lý';
    $('progressFill').style.width = Math.round(count / Math.max(1, total) * 100) + '%';
    $('questionNumber').textContent = 'CÂU ' + (current + 1) + ' / ' + total;
    updateHeader();
  }

  function questionTypeName(question) {
    return ({
      mcq: 'TRẮC NGHIỆM',
      short: 'TỰ LUẬN TÌNH HUỐNG',
      tf: 'ĐÚNG / SAI',
      match: 'GHÉP CẶP',
      fill: 'ĐIỀN TỪ'
    })[question.type] || 'THỬ THÁCH KIẾN THỨC';
  }

  function correctAnswerText(question, result) {
    if (result && result.sampleAnswer) return 'Gợi ý đáp án: ' + result.sampleAnswer;
    if (question.type === 'mcq' && Array.isArray(question.options) && typeof question.answer === 'number') {
      return 'Đáp án đúng: ' + 'ABCD'[question.answer] + '. ' + (question.options[question.answer] || '');
    }
    if (typeof question.answer === 'string' && question.answer) return 'Đáp án: ' + question.answer;
    return '';
  }

  function lockAnswers() {
    $('answerArea').querySelectorAll('button, input, textarea, select').forEach(control => {
      control.disabled = true;
    });
  }

  function showAnswer(result, question) {
    if (answered) return;
    answered = true;
    const passed = !!(result && result.passed);
    const firstTry = attempts[current] === 0;
    attempts[current] += 1;
    results[current] = passed;

    if (CQ && question.id) {
      try { CQ.markAnswered(question.id, passed); } catch (error) {}
    }
    let comboResult = null;
    if (CQ && typeof CQ.recordComboAnswer === 'function') {
      try { comboResult = CQ.recordComboAnswer(passed, firstTry); } catch (error) {}
    }
    if (comboResult && comboResult.bonusAwarded && CQ.comboFx) {
      try { CQ.comboFx.celebrate(comboResult.count); } catch (error) {}
    }
    if (CQ && CQ.comboFx && typeof CQ.comboFx.paintBadge === 'function') {
      try { CQ.comboFx.paintBadge(); } catch (error) {}
    }

    lockAnswers();
    const title = $('resultTitle');
    title.textContent = passed
      ? (comboResult && comboResult.bonusAwarded
        ? '🎉 Chính xác! Combo ' + comboResult.count + ' câu, +' + (10 + comboResult.bonusAwarded) + ' điểm!'
        : '✅ Chính xác! Em nhận được 10 điểm.')
      : '🌱 Chưa đúng, em thử lại hoặc sang câu tiếp theo nhé.';
    title.className = 'result-title ' + (passed ? 'good' : 'bad');
    $('resultMessage').textContent = passed
      ? 'Một câu trả lời đúng giúp em tiến gần hơn tới phần quà Tết.'
      : 'Câu này không cộng điểm. Em có thể thử lại một lần hoặc bỏ qua.';
    const answer = correctAnswerText(question, result);
    $('answerText').textContent = [answer, question.explanation || ''].filter(Boolean).join(' • ');
    $('resultPanel').hidden = false;
    $('retryButton').hidden = passed || attempts[current] >= 2;
    $('nextButton').textContent = current >= questions.length - 1
      ? (passed ? '🏮 Xem kết quả & mở lì xì' : 'Bỏ qua & xem kết quả')
      : (passed ? 'Câu tiếp theo' : 'Câu tiếp theo (bỏ qua)');
    $('nextButton').focus({ preventScroll: true });
    document.querySelector('.showcase').classList.toggle('is-success', passed);
    document.querySelector('.showcase').classList.toggle('is-miss', !passed);
    updateProgress();
  }

  function buildMcq(question) {
    const options = Array.isArray(question.options) ? question.options : [];
    const letters = 'ABCD';
    options.forEach((label, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'opt answer-option';
      const letter = document.createElement('span');
      letter.className = 'ltr';
      letter.textContent = letters[index] || String(index + 1);
      const text = document.createElement('span');
      text.textContent = label;
      button.append(letter, text);
      button.addEventListener('click', () => {
        [...$('answerArea').querySelectorAll('.answer-option')].forEach((option, optionIndex) => {
          option.disabled = true;
          if (optionIndex === question.answer) option.classList.add('right');
          else if (optionIndex === index) option.classList.add('wrong');
        });
        const result = CQ && typeof CQ.gradeQuestion === 'function'
          ? CQ.gradeQuestion(question, index)
          : { passed: index === question.answer };
        showAnswer(result, question);
      });
      $('answerArea').append(button);
    });
  }

  function buildShortAnswer(question) {
    const input = document.createElement('textarea');
    input.rows = 4;
    input.placeholder = 'Viết câu trả lời của em...';
    input.setAttribute('aria-label', 'Câu trả lời');
    input.addEventListener('focus', () => setEssayTyping(true));
    input.addEventListener('blur', () => setEssayTyping(false));
    $('answerArea').append(input);
    const submit = document.createElement('button');
    submit.type = 'button';
    submit.className = 'opt answer-submit';
    submit.textContent = '✓  Nộp câu trả lời';
    submit.addEventListener('click', () => {
      submit.disabled = true;
      input.disabled = true;
      setEssayTyping(false);
      const result = CQ && typeof CQ.gradeEssay === 'function'
        ? CQ.gradeEssay(question, input.value)
        : { passed: false };
      showAnswer(result, question);
    });
    $('answerArea').append(submit);
  }

  function renderQuestion() {
    if (!questions.length) return;
    answered = false;
    const question = questions[current];
    $('questionType').textContent = questionTypeName(question);
    $('questionText').textContent = question.question;
    $('answerArea').innerHTML = '';
    $('resultPanel').hidden = true;
    $('retryButton').hidden = true;
    $('nextButton').hidden = false;
    $('nextButton').textContent = current >= questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo';
    document.querySelector('.showcase').classList.remove('is-success', 'is-miss');

    if (CQ && typeof CQ.isInteractiveType === 'function' && CQ.isInteractiveType(question.type)) {
      CQ.renderInteractiveAnswer($('answerArea'), question, {
        onSubmit: result => showAnswer(result, question)
      });
    } else if (question.type === 'short' || !Array.isArray(question.options) || !question.options.length) {
      buildShortAnswer(question);
    } else {
      buildMcq(question);
    }
    updateProgress();
  }

  function showEnvelope() {
    const correct = results.filter(value => value === true).length;
    const total = Math.max(1, questions.length);
    const scorePercent = Math.round(correct / total * 100);
    const money = CQ && typeof CQ.calcEnvelope === 'function'
      ? CQ.calcEnvelope(scorePercent, state.difficulty)
      : 0;
    const combo = CQ && typeof CQ.getCombo === 'function' ? CQ.getCombo() : null;
    $('lixiSummary').textContent = state.studentName + ' • ' + state.difficultyLabel +
      ' • ' + correct + '/' + total + ' câu đúng • ' + scorePercent + '/100 điểm';
    $('lixiMoney').textContent = CQ && typeof CQ.formatMoney === 'function'
      ? CQ.formatMoney(money)
      : money.toLocaleString('vi-VN') + ' VNĐ';
    $('lixiMaster').hidden = !(correct === total && total >= 10 && combo && combo.count >= total);
    $('lixiOpen').hidden = false;
    $('lixiResult').hidden = true;
    $('lixiEnd').hidden = true;
    $('lixiOverlay').hidden = false;
    document.querySelector('.lixi-card').classList.remove('opened');

    messageParent({
      fairStallComplete: config.stall,
      stallName: config.name,
      score: scorePercent,
      money: money
    });
  }

  $('lixiOpen').addEventListener('click', () => {
    $('lixiOpen').hidden = true;
    $('lixiResult').hidden = false;
    $('lixiEnd').hidden = false;
    document.querySelector('.lixi-card').classList.add('opened');
    if (!rewardSaved && CQ && typeof CQ.addReward === 'function') {
      rewardSaved = true;
      const correct = results.filter(value => value === true).length;
      const total = Math.max(1, questions.length);
      const scorePercent = Math.round(correct / total * 100);
      const money = CQ.calcEnvelope(scorePercent, state.difficulty);
      try {
        CQ.addReward({
          studentName: state.studentName,
          difficulty: state.difficulty,
          difficultyLabel: state.difficultyLabel,
          stall: config.stall,
          stallName: config.name,
          correct: correct,
          total: total,
          score: scorePercent,
          money: money
        });
      } catch (error) {}
    }
  });

  $('lixiEnd').addEventListener('click', () => {
    messageParent({ fairEssayTyping: false, fairEndRound: 1 });
    if (window.parent === window) window.location.href = 'index (6).html';
  });

  $('retryButton').addEventListener('click', () => {
    results[current] = null;
    renderQuestion();
  });

  $('nextButton').addEventListener('click', () => {
    setEssayTyping(false);
    if (current >= questions.length - 1) {
      showEnvelope();
      return;
    }
    current += 1;
    renderQuestion();
  });

  $('fairExit').addEventListener('click', () => {
    setEssayTyping(false);
    messageParent({ fairClose: 1 });
    if (window.parent === window) window.location.href = 'index (6).html';
  });

  window.addEventListener('message', event => {
    const data = event.data;
    if (!data || data.type !== 'FAIR_CONFIG') return;
    if (data.studentName) state.studentName = data.studentName;
    if (data.difficulty) state.difficulty = data.difficulty;
    if (data.difficultyLabel) state.difficultyLabel = data.difficultyLabel;
    if (!questions.length && receiveQuestions(data.questions)) renderQuestion();
    else updateHeader();
  });

  if (!questions.length) {
    $('questionText').hidden = true;
    $('questionType').hidden = true;
    $('answerArea').innerHTML = '<div class="quiz-error">Chưa nạp được câu hỏi cho quầy này. Hãy thoát ra hội chợ và thử mở lại gian hàng.</div>';
    $('progressCount').textContent = 'Chưa có câu hỏi';
  } else {
    renderQuestion();
  }

  if (window.TetMusic) {
    window.TetMusic.autoStart({ volume: 0.28, style: 'race' });
  }
})();
