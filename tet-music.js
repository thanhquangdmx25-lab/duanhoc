/* ==========================================================================
   TET-MUSIC.JS — Hệ thống nhạc nền Tết dùng chung cho Hội Chợ Tết 3D
   Áp dụng cho: index (6).html + game-duck.html + game-horse.html + game-shoot.html

   1) Nguồn nhạc THẬT: phát lần lượt các file trong thư mục music/ bằng thẻ
      <audio> chuẩn của HTML5 (không còn tự sinh nhạc nền bằng Web Audio API).
      Tự động chuyển sang bài kế tiếp khi hết và lặp lại toàn bộ danh sách.
   2) Chống lỗi: nếu một file không tải/phát được, in tên file + lỗi ra Console và
      tự động nhảy sang bài tiếp theo. Nếu TẤT CẢ file đều lỗi thì dừng nhạc nền.
   3) Tự động phát đúng thời điểm (không bị chặn autoplay): ở cú click/phím đầu
      tiên của người dùng (TetMusic.autoStart) hoặc khi bấm nút "Vào Hội Chợ 3D"
      (TetMusic.start).
   4) Web Audio API CHỈ còn dùng cho TIẾNG HIỆU ỨNG (bấm nút, pháo hoa, tiếng
      súng) — hệ thống này vẫn cung cấp ctx/fxBus/noise cho các hiệu ứng đó,
      nhưng KHÔNG tự sinh nhạc nền nữa.
   5) Nút điều khiển 🔊 Nhạc: Bật/Tắt + thanh trượt âm lượng, đồng bộ qua localStorage.

   CÁCH DÙNG:
     <script>window.TET_MUSIC_POS='top:12px;right:12px';</script>
     <script src="tet-music.js"></script>
     TetMusic.start(0.4);                    // phát nhạc nền (âm lượng mặc định 0.4 = 40%)
     TetMusic.stop();                        // tạm dừng (không đổi trạng thái bật/tắt đã lưu)
     TetMusic.duck();                        // giảm nhỏ (mặc định còn ~15%) khi hiện bảng câu hỏi
     TetMusic.unduck();                      // trả lại âm lượng bình thường khi bắt đầu đua/bắn
     TetMusic.autoStart({ volume: 0.35 });   // tự phát ở tương tác đầu tiên
     TetMusic.observeDuck('#modal');         // tự duck khi #modal hiện, unduck khi #modal ẩn
   ========================================================================== */
(function () {
  'use strict';
  if (window.TetMusic) return;

  // >>> DANH SÁCH NHẠC NỀN <<<
  // Cách dùng: thả file nhạc (.mp3 / .wav / .ogg / .flac) vào thư mục music/,
  // rồi ghi TÊN FILE vào music/playlist.json (ví dụ: ["Ngaytetqueem.mp3"]).
  // Module sẽ tự đọc playlist.json khi chạy (chỉ cần thêm file, không sửa code).
  // Mảng dưới đây là danh sách dự phòng, dùng khi không đọc được playlist.json
  // (ví dụ mở HTML trực tiếp bằng file:// sẽ bị chặn fetch).
  const REAL_MUSIC_LIST = [
    // 'music/nhac-tet.mp3',
  ];

  // Đọc music/playlist.json rồi cập nhật REAL_MUSIC_LIST (giữ nguyên nếu lỗi).
  function loadPlaylistFromJson() {
    if (!window.fetch) return;
    fetch('music/playlist.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (arr) {
        if (!Array.isArray(arr) || !arr.length) return;
        var list = [];
        for (var i = 0; i < arr.length; i++) {
          var p = String(arr[i] == null ? '' : arr[i]).trim();
          if (!p) continue;
          var hasPrefix = /^(https?:)?\/\//.test(p) || p.charAt(0) === '/' || /^music\//.test(p);
          list.push(hasPrefix ? p : 'music/' + p);
        }
        if (!list.length) return;
        REAL_MUSIC_LIST.length = 0;
        for (var j = 0; j < list.length; j++) REAL_MUSIC_LIST.push(list[j]);
        console.info('[TetMusic] Đã nạp ' + list.length + ' bài từ music/playlist.json.');
        if (playing && on) playIndex(fileIdx); // làm mới danh sách đang phát
      })
      .catch(function () { /* giữ REAL_MUSIC_LIST dự phòng */ });
  }

  var LS_KEY = 'fair_tet_music_v1';

  function clamp01(v) { v = Number(v); if (!isFinite(v)) return 0; return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function isTypingTarget(t) {
    if (!t) return false;
    var tag = (t.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || t.isContentEditable === true;
  }

  // ===== Trạng thái =====
  var prefOn = true;                 // người dùng muốn bật nhạc?
  var prefVol = null;                // âm lượng người dùng đã đặt (null = chưa đặt)
  var on = true;                     // trạng thái mong muốn (đồng bộ nút bấm)
  var playing = false;               // nhạc đang thực sự phát?
  var ducked = false;
  var duckLevel = (typeof window.TET_MUSIC_DUCK === 'number') ? clamp01(window.TET_MUSIC_DUCK) : 0.15;
  var style = (window.TET_MUSIC_STYLE === 'race') ? 'race' : 'tet';   // giữ để tương thích lời gọi cũ

  var audioEl = null;                // thẻ <audio> HTML5 dùng phát nhạc nền
  var fileIdx = 0;                   // bài đang phát
  var failStreak = 0;                // số bài lỗi liên tiếp

  // Web Audio API CHỈ dùng cho hiệu ứng (SFX), KHÔNG dùng cho nhạc nền.
  var ctx = null, fxBus = null, noiseBuf = null;

  var ui = null, uiBtn = null, uiVol = null, uiPrev = null, uiNext = null, uiTitle = null, duckObservers = [];

  function loadPref() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p.on === 'boolean') { prefOn = p.on; on = p.on; }
        if (p && typeof p.vol === 'number') prefVol = clamp01(p.vol);
      }
    } catch (e) {}
  }
  function savePref() {
    try { localStorage.setItem(LS_KEY, JSON.stringify({ on: prefOn, vol: prefVol == null ? null : prefVol })); } catch (e) {}
  }
  function effVol() {
    var base = (prefVol == null ? 0.4 : prefVol);
    return ducked ? Math.min(base, duckLevel) : base;
  }

  // ===== Web Audio cho TIẾNG HIỆU ỨNG (bấm nút / pháo hoa / tiếng súng) =====
  // Vẫn tạo AudioContext + fxBus + noise buffer để các hiệu ứng dùng chung,
  // nhưng KHÔNG lập trình giai điệu nhạc nền nữa.
  function ensureCtx() {
    if (ctx) { if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} } return ctx; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      fxBus = ctx.createGain();
      fxBus.gain.value = 0.8;
      fxBus.connect(ctx.destination);
      var len = Math.floor(ctx.sampleRate);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ctx = null; return null; }
    return ctx;
  }

  // ===== Nhạc nền: phát file thật bằng thẻ <audio> HTML5 =====
  function ensureAudioEl() {
    if (audioEl) return audioEl;
    audioEl = new Audio();
    audioEl.preload = 'auto';
    audioEl.addEventListener('ended', function () { advance(1); });
    audioEl.addEventListener('playing', function () {
      failStreak = 0;
      playing = true;
      updateUI();
    });
    audioEl.addEventListener('error', onAudioError);
    return audioEl;
  }

  function currentSrc() {
    return REAL_MUSIC_LIST.length ? REAL_MUSIC_LIST[fileIdx % REAL_MUSIC_LIST.length] : '';
  }

  // Tên bài đang phát (bỏ tiền tố thư mục + phần mở rộng) để hiển thị trên thanh nhạc.
  function trackTitle() {
    var src = currentSrc();
    if (!src) return 'Chưa có nhạc';
    var name = src.split('/').pop().split('?')[0];
    try { name = decodeURIComponent(name); } catch (e) {}
    return name.replace(/\.[^.]+$/, '') || name;
  }

  // File lỗi: in tên lỗi ra Console rồi tự động chuyển bài tiếp theo.
  function onAudioError() {
    var src = currentSrc() || '(không xác định)';
    console.error('[TetMusic] Lỗi tải file nhạc: "' + src + '" — tự động chuyển sang bài tiếp theo.');
    failStreak += 1;
    if (failStreak >= REAL_MUSIC_LIST.length) {
      console.error('[TetMusic] Tất cả file trong thư mục music/ đều không tải được — dừng nhạc nền.');
      stopFile();
      return;
    }
    advance(1);
  }

  function advance(step) {
    var len = REAL_MUSIC_LIST.length;
    if (!len) return;
    fileIdx = ((fileIdx + step) % len + len) % len;
    playIndex(fileIdx);
  }

  function playIndex(i) {
    var len = REAL_MUSIC_LIST.length;
    if (!len) { playing = false; updateUI(); return; }
    var a = ensureAudioEl();
    fileIdx = ((i % len) + len) % len;
    try { a.src = REAL_MUSIC_LIST[fileIdx]; } catch (e) {}
    a.volume = Math.min(1, effVol());
    playing = true;
    updateUI();
    var p = a.play();
    if (p && p.catch) p.catch(function (err) {
      console.warn('[TetMusic] Không phát được "' + REAL_MUSIC_LIST[fileIdx] + '": ' + (err && err.message ? err.message : err));
    });
  }

  function startFile() {
    if (!REAL_MUSIC_LIST.length) {
      playing = false;
      console.warn('[TetMusic] REAL_MUSIC_LIST đang trống — chưa khai báo file nhạc nào trong thư mục music/.');
      updateUI();
      return;
    }
    playIndex(fileIdx);
  }

  function stopFile() {
    playing = false;
    if (audioEl) { try { audioEl.pause(); } catch (e) {} }
    updateUI();
  }

  // ===== Điều khiển =====
  function start(defaultVol) {
    if (typeof defaultVol === 'number' && prefVol == null) prefVol = clamp01(defaultVol);
    prefOn = true; on = true; ducked = false;
    startFile();
    savePref(); updateUI();
  }
  function stop() {
    stopFile();
  }
  function toggle() {
    if (on) { prefOn = false; on = false; stop(); }
    else { prefOn = true; on = true; start(); }
    savePref(); updateUI();
  }

  // Chuyển bài trước / bài kế tiếp trên thanh nhạc.
  function changeTrack(step) {
    var len = REAL_MUSIC_LIST.length;
    if (!len) return;
    fileIdx = ((fileIdx + step) % len + len) % len;
    if (on) playIndex(fileIdx);
    else { playing = false; updateUI(); }
  }
  function nextTrack() { changeTrack(1); }
  function prevTrack() { changeTrack(-1); }
  function setVolume(v) {
    prefVol = clamp01(v);
    if (audioEl) audioEl.volume = Math.min(1, effVol());
    savePref(); updateUI();
  }
  function duck(level) {
    if (typeof level === 'number') duckLevel = clamp01(level);
    if (!playing) return;
    ducked = true;
    if (audioEl) audioEl.volume = Math.min(1, effVol());
  }
  function unduck() {
    if (!ducked) return;
    ducked = false;
    if (audioEl) audioEl.volume = Math.min(1, effVol());
  }

  function autoStart(opts) {
    opts = opts || {};
    if (typeof opts.style === 'string') style = (opts.style === 'race') ? 'race' : 'tet';
    if (typeof opts.volume === 'number') opts.volume = clamp01(opts.volume);
    updateUI();
    if (!prefOn) return;                       // người dùng đã tắt nhạc trước đó
    var fire = function (e) {
      if (e && e.type === 'keydown' && e.code === 'KeyM') return;
      window.removeEventListener('pointerdown', fire, true);
      window.removeEventListener('keydown', fire, true);
      start(opts.volume);
    };
    window.addEventListener('pointerdown', fire, true);
    window.addEventListener('keydown', fire, true);
  }

  function observeDuck(sel) {
    if (!sel || !window.MutationObserver) return;
    var el = (typeof sel === 'string') ? document.querySelector(sel) : sel;
    if (!el) return;
    var check = function () {
      var hidden = el.hasAttribute('hidden') || el.style.display === 'none';
      if (hidden) unduck(); else if (playing) duck();
    };
    var mo = new MutationObserver(check);
    mo.observe(el, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
    duckObservers.push(mo);
    check();
  }

  // ===== Thanh điều khiển nhạc: ⏮ Trước | Tên bài | Bài kế ⏭ | Bật/Tắt + âm lượng =====
  function buildUI() {
    if (ui || !document.body) return;
    var pos = window.TET_MUSIC_POS || 'top:12px;right:12px';
    var btnStyle = 'cursor:pointer;border:0;border-radius:999px;padding:3px 8px;background:rgba(255,209,102,.16);color:#ffe08a;font:700 12px Arial,sans-serif;white-space:nowrap';
    ui = document.createElement('div');
    ui.id = 'tetMusicBar';
    ui.style.cssText = 'position:fixed;z-index:100002;display:flex;align-items:center;gap:6px;padding:5px 9px;border-radius:999px;' +
      'border:1px solid rgba(255,209,102,.6);background:rgba(45,8,18,.88);color:#ffe08a;' +
      'font:700 12px Arial,sans-serif;backdrop-filter:blur(8px);box-shadow:0 4px 14px rgba(0,0,0,.42);' + pos;
    uiPrev = document.createElement('button');
    uiPrev.type = 'button';
    uiPrev.title = 'Bài trước';
    uiPrev.textContent = '⏮';
    uiPrev.style.cssText = btnStyle;
    uiNext = document.createElement('button');
    uiNext.type = 'button';
    uiNext.title = 'Bài kế tiếp';
    uiNext.textContent = '⏭';
    uiNext.style.cssText = btnStyle;
    uiTitle = document.createElement('span');
    uiTitle.id = 'tetMusicTitle';
    uiTitle.style.cssText = 'max-width:132px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#ffd166';
    uiBtn = document.createElement('button');
    uiBtn.type = 'button';
    uiBtn.style.cssText = btnStyle;
    uiVol = document.createElement('input');
    uiVol.type = 'range'; uiVol.min = '0'; uiVol.max = '1'; uiVol.step = '0.05';
    uiVol.title = 'Chỉnh âm lượng nhạc nền';
    uiVol.style.cssText = 'width:64px;cursor:pointer';
    ui.appendChild(uiPrev); ui.appendChild(uiTitle); ui.appendChild(uiNext);
    ui.appendChild(uiBtn); ui.appendChild(uiVol);
    document.body.appendChild(ui);
    ['pointerdown', 'mousedown', 'click', 'touchstart', 'keydown'].forEach(function (ev) {
      ui.addEventListener(ev, function (e) { e.stopPropagation(); });
    });
    uiPrev.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); prevTrack(); uiPrev.blur(); });
    uiNext.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); nextTrack(); uiNext.blur(); });
    uiBtn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(); uiBtn.blur(); });
    uiVol.addEventListener('input', function () { setVolume(uiVol.value); });
    uiVol.addEventListener('change', function () { uiVol.blur(); });
    updateUI();
  }
  function updateUI() {
    if (!ui) return;
    var onNow = on;
    if (uiBtn) uiBtn.textContent = onNow ? '🔊 Nhạc: Bật' : '🔇 Nhạc: Tắt';
    if (uiTitle) {
      uiTitle.textContent = trackTitle();
      uiTitle.title = currentSrc() || '';
    }
    if (uiVol && document.activeElement !== uiVol) uiVol.value = String(prefVol == null ? 0.4 : prefVol);
  }

  // Phím tắt M bật/tắt (bỏ qua khi đang gõ chữ)
  window.addEventListener('keydown', function (e) {
    if (e.code !== 'KeyM') return;
    if (isTypingTarget(e.target)) return;
    toggle();
  });

  // ===== Khởi tạo =====
  loadPref();
  loadPlaylistFromJson();
  if (document.body) buildUI();
  else document.addEventListener('DOMContentLoaded', buildUI);

  // ===== API công khai =====
  window.TetMusic = {
    realMusicList: REAL_MUSIC_LIST,
    start: start,
    stop: stop,
    toggle: toggle,
    next: nextTrack,
    prev: prevTrack,
    setVolume: setVolume,
    duck: duck,
    unduck: unduck,
    autoStart: autoStart,
    observeDuck: observeDuck,
    get on() { return on; },
    get playing() { return playing; },
    get ducked() { return ducked; },
    get style() { return style; },
    set style(v) { style = (v === 'race') ? 'race' : 'tet'; },
    // Các getter dưới đây phục vụ TIẾNG HIỆU ỨNG (tự khởi tạo AudioContext khi cần).
    get ctx() { ensureCtx(); return ctx; },
    get fxBus() { ensureCtx(); return fxBus; },
    get noise() { ensureCtx(); return noiseBuf; },
    get playlist() { return REAL_MUSIC_LIST.slice(); }
  };
})();
