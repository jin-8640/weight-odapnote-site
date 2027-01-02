/* ==========================================================================
   웨이트 오답노트 — 헬스장 실전 도구 4종 (Real Clay v2.6)
   - 01 세트 간 휴식 타이머: 60/90/120/180초 프리셋 · ±15초 · 시작/일시정지/리셋
        · 마지막 3초 카운트다운 틱 · 완료 시 3단 알람(880→1175→1397Hz × 2사이클,
          triangle+sine 배음 + DynamicsCompressor 리미터 + 최종 gain 0.90) · 진동 · 소리 테스트
        · 알람 볼륨(보통/크게/최대) · 음소거 토글 · 종료 시 카드 펄스 강조
   - 02 바벨 원판 계산기: 20/15/10kg 바벨 · 20~1.25kg 원판을 0.25kg 단위 정수 연산으로 계산
        · 1.25kg 단위로 딱 맞지 않는 잔여 무게를 그대로 표시
   - 03 주간 부위별 볼륨(유효 세트) 트래커: +1/−1/초기화 · localStorage 자동 저장
   - 04 한국인 다빈도 식품 20종 단백질·칼로리 스냅샷: 카테고리·검색 필터 ·
        클릭하면 '오늘 단백질 장바구니'에 담겨 목표 단백질 대비 달성률 실시간 합산
   순수 JS · 외부 라이브러리 0 · 서버 전송 0
   ========================================================================== */
(function () {
  "use strict";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtNum(v, decimals) {
    var n = Number(v);
    if (!isFinite(n)) return "0";
    if (typeof decimals === "number") {
      return n.toLocaleString("ko-KR", { minimumFractionDigits: 0, maximumFractionDigits: decimals });
    }
    return n.toLocaleString("ko-KR");
  }

  /* ───────────────────────── 01 세트 간 휴식 타이머 ───────────────────────── */
  var ALARM_TONES = [880, 1175, 1397]; /* 3단 알람: 880Hz → 1175Hz → 1397Hz */
  var ALARM_CYCLES = 2;                /* 2사이클 반복 */
  var MASTER_GAIN = 0.90;              /* 최대 볼륨 최종 출력 gain 0.90 */
  var VOLUME_PRESETS = { normal: 0.55, loud: 0.75, max: 1.0 };
  var TIMER_VOL_KEY = "wodap-timer-volume";

  function setupTimer() {
    var root = $("#tool-timer");
    if (!root) return;
    var display = $("#timer-display");
    var statusEl = $("#timer-status");
    var bar = $("#timer-progress");
    var fill = $("#timer-fill");
    var toggle = $("#timer-toggle");
    var resetBtn = $("#timer-reset");
    var minusBtn = $("#timer-minus");
    var plusBtn = $("#timer-plus");
    var soundBtn = $("#timer-sound");
    var soundLabel = $("#timer-sound-label");
    var volumeEl = $("#timer-volume");
    var testBtn = $("#timer-test");
    if (!display || !toggle) return;

    var STEP = 15, MIN_SEC = 15, MAX_SEC = 600;
    var duration = 90, remaining = 90;
    var running = false, finished = false, deadline = 0, tickId = null, lastSec = 0;
    var soundOn = true, audioCtx = null, volumeKey = "max";

    try {
      var savedVol = localStorage.getItem(TIMER_VOL_KEY);
      if (savedVol && VOLUME_PRESETS[savedVol] != null) volumeKey = savedVol;
    } catch (e) { /* 저장소 불가 환경 무시 */ }
    if (volumeEl) volumeEl.value = volumeKey;

    function fmt(sec) {
      var s = Math.max(0, Math.ceil(sec));
      return pad2(Math.floor(s / 60)) + ":" + pad2(s % 60);
    }

    function paint() {
      display.textContent = fmt(remaining);
      var pct = duration > 0 ? Math.max(0, Math.min(100, (remaining / duration) * 100)) : 0;
      if (fill) fill.style.width = pct.toFixed(2) + "%";
      if (bar) {
        bar.setAttribute("aria-valuenow", String(Math.ceil(Math.max(0, remaining))));
        bar.setAttribute("aria-valuemax", String(duration));
        bar.setAttribute("aria-valuetext", fmt(remaining) + " 남음");
      }
    }

    function setStatus(text) { if (statusEl) statusEl.textContent = text; }

    function syncClasses() {
      root.classList.toggle("is-running", running);
      root.classList.toggle("is-done", finished);
    }

    function stopTick() { if (tickId) { clearInterval(tickId); tickId = null; } }

    /* 오디오는 사용자 클릭 같은 제스처 안에서만 만든다. 실패해도 조용히 넘어간다. */
    function ensureAudio() {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === "suspended" && audioCtx.resume) {
          try {
            var p = audioCtx.resume();
            if (p && typeof p.catch === "function") p.catch(function () { /* 무시 */ });
          } catch (e) { /* 무시 */ }
        }
        return audioCtx;
      } catch (e) { return null; }
    }

    /* 출력 체인: 톤 → DynamicsCompressor(리미터) → 마스터 gain(0.90×볼륨) → 스피커 */
    function makeOutput(ctx, t0) {
      var level = MASTER_GAIN * (VOLUME_PRESETS[volumeKey] != null ? VOLUME_PRESETS[volumeKey] : 1);
      var master = ctx.createGain();
      try { master.gain.setValueAtTime(level, t0); }
      catch (e) { try { master.gain.value = level; } catch (e2) { /* 무시 */ } }
      master.connect(ctx.destination);
      if (typeof ctx.createDynamicsCompressor === "function") {
        try {
          var comp = ctx.createDynamicsCompressor();
          if (comp.threshold) comp.threshold.setValueAtTime(-14, t0);
          if (comp.knee) comp.knee.setValueAtTime(12, t0);
          if (comp.ratio) comp.ratio.setValueAtTime(8, t0);
          if (comp.attack) comp.attack.setValueAtTime(0.003, t0);
          if (comp.release) comp.release.setValueAtTime(0.25, t0);
          comp.connect(master);
          return comp;
        } catch (e3) { /* 컴프레서 불가 환경은 마스터 직결 */ }
      }
      return master;
    }

    function scheduleTone(ctx, dest, type, freq, peak, start, dur) {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0005, peak), start + 0.015);
      g.gain.setValueAtTime(Math.max(0.0005, peak), start + Math.max(0.05, dur - 0.05));
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(g);
      g.connect(dest);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    }

    /* 완료 알람: 880→1175→1397Hz 3단 × 2사이클, 각 음은 triangle+octave sine+sawtooth 배음 */
    function playAlarm(force) {
      if (!soundOn && !force) return;
      var ctx = ensureAudio();
      if (!ctx) return;
      try {
        var t0 = (ctx.currentTime || 0) + 0.02;
        var out = makeOutput(ctx, t0);
        var cursor = t0, TONE = 0.19, GAP = 0.06, CYCLE_GAP = 0.16;
        for (var c = 0; c < ALARM_CYCLES; c++) {
          for (var i = 0; i < ALARM_TONES.length; i++) {
            var f = ALARM_TONES[i];
            scheduleTone(ctx, out, "triangle", f, 0.62, cursor, TONE);
            scheduleTone(ctx, out, "sine", f * 2, 0.24, cursor, TONE);
            scheduleTone(ctx, out, "sawtooth", f, 0.16, cursor, TONE);
            cursor += TONE + GAP;
          }
          cursor += CYCLE_GAP;
        }
      } catch (e) { /* 소리 재생 불가 환경은 무시 */ }
    }

    /* 마지막 3초 카운트다운 틱 (음소거 연동) */
    function playTick(sec) {
      if (!soundOn) return;
      var ctx = ensureAudio();
      if (!ctx) return;
      try {
        var t0 = (ctx.currentTime || 0) + 0.01;
        var out = makeOutput(ctx, t0);
        var f = sec === 1 ? 1175 : 880;
        scheduleTone(ctx, out, "triangle", f, 0.38, t0, 0.07);
        scheduleTone(ctx, out, "sine", f, 0.20, t0, 0.07);
      } catch (e) { /* 무시 */ }
    }

    function vibrate(pattern) {
      try {
        if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          navigator.vibrate(pattern);
          return true;
        }
      } catch (e) { /* 진동 미지원 기기는 무시 */ }
      return false;
    }

    function tick() {
      remaining = Math.max(0, (deadline - Date.now()) / 1000);
      if (remaining <= 0) {
        remaining = 0;
        running = false;
        finished = true;
        lastSec = 0;
        stopTick();
        toggle.textContent = "다시 시작";
        toggle.setAttribute("aria-pressed", "false");
        paint();
        setStatus("휴식 완료! 다음 세트 시작");
        syncClasses();
        playAlarm();
        vibrate([220, 100, 220, 100, 320]);
        return;
      }
      var sec = Math.ceil(remaining);
      if (sec !== lastSec) {
        lastSec = sec;
        if (sec >= 1 && sec <= 3) playTick(sec);
      }
      paint();
    }

    function start() {
      if (running) return;
      finished = false;
      if (remaining <= 0) remaining = duration;
      running = true;
      deadline = Date.now() + remaining * 1000;
      lastSec = Math.ceil(remaining);
      toggle.textContent = "일시정지";
      toggle.setAttribute("aria-pressed", "true");
      setStatus("휴식 중…");
      syncClasses();
      ensureAudio(); /* 사용자 제스처 안에서 오디오 잠금 해제 시도 */
      stopTick();
      tickId = setInterval(tick, 100);
    }

    function pause() {
      running = false;
      stopTick();
      remaining = Math.max(0, (deadline - Date.now()) / 1000);
      toggle.textContent = "계속";
      toggle.setAttribute("aria-pressed", "false");
      setStatus("일시정지");
      paint();
      syncClasses();
    }

    function syncPresets() {
      $$(".preset", root).forEach(function (b) {
        var v = Number(b.getAttribute("data-preset"));
        b.setAttribute("aria-pressed", v === duration ? "true" : "false");
      });
    }

    function setDuration(next) {
      var v = Math.round(next / STEP) * STEP;
      duration = Math.max(MIN_SEC, Math.min(MAX_SEC, v));
      running = false;
      finished = false;
      lastSec = 0;
      stopTick();
      remaining = duration;
      toggle.textContent = "시작";
      toggle.setAttribute("aria-pressed", "false");
      setStatus("준비됨");
      syncPresets();
      syncClasses();
      paint();
    }

    $$(".preset", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var v = Number(b.getAttribute("data-preset"));
        if (isFinite(v)) setDuration(v);
      });
    });
    toggle.addEventListener("click", function () { if (running) pause(); else start(); });
    if (resetBtn) resetBtn.addEventListener("click", function () { setDuration(duration); });
    if (minusBtn) minusBtn.addEventListener("click", function () { setDuration(duration - STEP); });
    if (plusBtn) plusBtn.addEventListener("click", function () { setDuration(duration + STEP); });
    if (soundBtn) {
      soundBtn.setAttribute("aria-pressed", "true");
      soundBtn.addEventListener("click", function () {
        soundOn = !soundOn;
        soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
        if (soundLabel) soundLabel.textContent = soundOn ? "알람 켜짐" : "알람 꺼짐";
        if (soundOn) ensureAudio();
      });
    }
    if (volumeEl) {
      volumeEl.addEventListener("change", function () {
        var v = volumeEl.value;
        if (VOLUME_PRESETS[v] == null) return;
        volumeKey = v;
        try { localStorage.setItem(TIMER_VOL_KEY, v); } catch (e) { /* 무시 */ }
        ensureAudio();
      });
    }
    if (testBtn) {
      testBtn.addEventListener("click", function () {
        ensureAudio();        /* iOS·Android AudioContext 잠금 해제 + 볼륨 사전 확인 */
        playAlarm(true);      /* 수동 테스트는 음소거 상태여도 재생 */
        vibrate([220, 100, 220, 100, 320]);
      });
    }

    paint();
    syncPresets();
  }

  /* ───────────────────────── 02 바벨 원판 계산기 ───────────────────────── */
  function setupPlates() {
    var targetEl = $("#plate-target");
    var barEl = $("#plate-bar");
    var errEl = $("#plate-error");
    var summaryEl = $("#plate-summary");
    var totalEl = $("#plate-total");
    var stackEl = $("#plate-stack");
    var noteEl = $("#plate-note");
    if (!targetEl || !barEl || !summaryEl || !stackEl) return;

    /* 0.25kg = 1 단위. 1.25kg 원판까지 정확히 떨어지는지 정수 연산으로 확인한다. */
    var PLATES = [
      { kg: 20, units: 80, cls: "plate-pink", label: "20" },
      { kg: 15, units: 60, cls: "plate-sky", label: "15" },
      { kg: 10, units: 40, cls: "plate-butter", label: "10" },
      { kg: 5, units: 20, cls: "plate-mint", label: "5" },
      { kg: 2.5, units: 10, cls: "plate-cream", label: "2.5" },
      { kg: 1.25, units: 5, cls: "plate-white", label: "1.25" }
    ];

    function nf(v) { return String(Math.round(v * 100) / 100); }
    function fmtKg(v) { return nf(v) + "kg"; }

    function calc() {
      var target = parseFloat(targetEl.value);
      var bar = parseFloat(barEl.value);
      var err = "";
      if (!isFinite(target)) err = "목표 중량을 숫자로 입력해 주세요.";
      else if (target <= 0) err = "목표 중량은 0보다 커야 합니다.";
      else if (target > 500) err = "목표 중량은 500kg 이하로 입력해 주세요.";
      else if (!isFinite(bar) || bar <= 0) err = "바벨 무게를 골라 주세요.";
      else if (target < bar) err = "목표 중량이 바벨(" + fmtKg(bar) + ")보다 가볍습니다. 바벨 무게 이상으로 입력해 주세요.";
      if (errEl) { errEl.textContent = err; errEl.hidden = !err; }
      if (err) {
        summaryEl.textContent = "—";
        if (totalEl) totalEl.textContent = "입력값을 확인해 주세요.";
        stackEl.innerHTML = "";
        if (noteEl) { noteEl.hidden = true; noteEl.textContent = ""; noteEl.className = "plate-note"; }
        return;
      }

      var targetUnits = Math.round(target * 4);
      var barUnits = Math.round(bar * 4);
      var perSideUnits = (targetUnits - barUnits) / 2; /* 0.25kg 단위 */
      var remain = perSideUnits;
      var groups = [];
      PLATES.forEach(function (p) {
        var c = Math.floor((remain + 1e-9) / p.units);
        if (c > 0) { groups.push({ p: p, c: c }); remain -= c * p.units; }
      });
      var loadedPerSide = (perSideUnits - remain) / 4;
      var achieved = bar + loadedPerSide * 2;
      var short = target - achieved;
      if (Math.abs(short) < 0.0001) short = 0;

      if (!groups.length) {
        summaryEl.textContent = "원판 없이 빈 바벨";
        stackEl.innerHTML = '<li class="plate-empty">원판 0개 — 바벨(' + fmtKg(bar) + ')만 사용합니다.</li>';
      } else {
        summaryEl.textContent = groups.map(function (g) { return g.p.label + "kg × " + g.c; }).join("  +  ");
        stackEl.innerHTML = groups.map(function (g) {
          return '<li class="plate-item ' + g.p.cls + '">' +
            '<span class="plate-disc" aria-hidden="true">' + g.p.label + '</span>' +
            '<span class="plate-count" aria-hidden="true">×' + g.c + '</span>' +
            '<span class="sr-only">' + g.p.label + 'kg 원판 ' + g.c + '개</span>' +
          '</li>';
        }).join("");
      }

      if (totalEl) {
        if (short > 0) {
          totalEl.textContent = "적재 가능 " + fmtKg(achieved) + " · 목표 " + fmtKg(target) + "보다 " + fmtKg(short) + " 부족";
        } else {
          totalEl.textContent = "양쪽 원판 " + fmtKg(loadedPerSide * 2) + " + 바벨 " + fmtKg(bar) + " = " + fmtKg(target);
        }
      }

      if (noteEl) {
        if (short > 0) {
          noteEl.hidden = false;
          noteEl.className = "plate-note is-warn";
          noteEl.textContent = "정확 일치 불가 — 한쪽에 " + fmtKg(remain / 4) + ", 양쪽 " + fmtKg(short) + "이 남습니다. 이 구성으로 적재되는 무게는 " + fmtKg(achieved) + "입니다.";
        } else {
          noteEl.hidden = true;
          noteEl.className = "plate-note";
          noteEl.textContent = "";
        }
      }
    }

    targetEl.addEventListener("input", calc);
    barEl.addEventListener("change", calc);
    calc();
  }

  /* ───────────────────────── 03 주간 부위별 볼륨 트래커 ───────────────────────── */
  var VOL_KEY = "wodap-volume-v1";
  var VOL_MAX = 30;   /* 막대 눈금 최대(세트) */
  var VOL_CAP = 60;   /* 저장 가능한 최대 세트 */
  var MUSCLES = [
    { id: "chest", name: "가슴", lo: 10, hi: 20 },
    { id: "back", name: "등", lo: 10, hi: 20 },
    { id: "legs", name: "하체(대퇴·둔근)", lo: 10, hi: 20 },
    { id: "shoulders", name: "어깨", lo: 8, hi: 16 },
    { id: "arms", name: "팔(이두·삼두)", lo: 6, hi: 14 },
    { id: "core", name: "복근", lo: 6, hi: 12 }
  ];

  function loadVolume() {
    var out = {};
    var raw = {};
    try { raw = JSON.parse(localStorage.getItem(VOL_KEY) || "{}") || {}; } catch (e) { raw = {}; }
    MUSCLES.forEach(function (m) {
      var v = Number(raw[m.id]);
      out[m.id] = isFinite(v) && v > 0 ? Math.min(VOL_CAP, Math.floor(v)) : 0;
    });
    return out;
  }

  function saveVolume(state) {
    try { localStorage.setItem(VOL_KEY, JSON.stringify(state)); } catch (e) { /* 저장 불가 환경은 무시 */ }
  }

  function setupVolume() {
    var grid = $("#vol-grid");
    if (!grid) return;
    var state = loadVolume();

    function byId(id) {
      for (var i = 0; i < MUSCLES.length; i++) if (MUSCLES[i].id === id) return MUSCLES[i];
      return null;
    }

    grid.innerHTML = MUSCLES.map(function (m) {
      var zoneL = (m.lo / VOL_MAX * 100).toFixed(1);
      var zoneW = ((m.hi - m.lo) / VOL_MAX * 100).toFixed(1);
      return '<li class="vol-row" data-muscle="' + m.id + '">' +
        '<div class="vol-top"><span class="vol-name">' + m.name + '</span><span class="vol-guide">가이드 ' + m.lo + '~' + m.hi + '세트</span></div>' +
        '<div class="vol-mid">' +
          '<div class="vol-ctl">' +
            '<button type="button" class="vol-btn vol-dec" data-act="dec" aria-label="' + m.name + ' 유효 세트 1 감소">−</button>' +
            '<output class="vol-count" data-count aria-live="polite" aria-label="' + m.name + ' 주간 유효 세트">0</output>' +
            '<button type="button" class="vol-btn vol-inc" data-act="inc" aria-label="' + m.name + ' 유효 세트 1 증가">+</button>' +
            '<button type="button" class="vol-reset" data-act="reset" aria-label="' + m.name + ' 유효 세트 초기화">초기화</button>' +
          '</div>' +
          '<div class="clay-progress vol-progress" role="progressbar" aria-label="' + m.name + ' 주간 볼륨" aria-valuemin="0" aria-valuemax="' + VOL_MAX + '" aria-valuenow="0">' +
            '<span class="vol-zone" style="left:' + zoneL + '%;width:' + zoneW + '%"></span>' +
            '<span class="vol-fill" data-fill></span>' +
          '</div>' +
        '</div>' +
        '<p class="vol-status" data-status></p>' +
      '</li>';
    }).join("");

    function paintRow(row, m, n) {
      var count = $("[data-count]", row);
      var fill = $("[data-fill]", row);
      var statusEl = $("[data-status]", row);
      var bar = $(".vol-progress", row);
      var dec = $(".vol-dec", row);
      var inc = $(".vol-inc", row);
      var stateName = n <= 0 ? "none" : (n < m.lo ? "under" : (n <= m.hi ? "in" : "over"));
      row.setAttribute("data-state", stateName);
      if (count) count.textContent = String(n);
      if (fill) fill.style.width = Math.min(100, n / VOL_MAX * 100).toFixed(1) + "%";
      if (bar) {
        bar.setAttribute("aria-valuenow", String(n));
        bar.setAttribute("aria-valuetext", n + "세트 · 가이드 " + m.lo + "~" + m.hi + "세트");
      }
      if (statusEl) {
        statusEl.textContent = n <= 0 ? "아직 기록 없음 — 세트를 마치면 +1"
          : (n < m.lo ? "가이드까지 " + (m.lo - n) + "세트 남음"
            : (n <= m.hi ? "가이드 범위 안" : "가이드 상한보다 " + (n - m.hi) + "세트 많음"));
      }
      if (dec) dec.disabled = n <= 0;
      if (inc) inc.disabled = n >= VOL_CAP;
    }

    function paintAll() {
      $$(".vol-row", grid).forEach(function (row) {
        var m = byId(row.getAttribute("data-muscle"));
        if (m) paintRow(row, m, state[m.id] || 0);
      });
    }

    grid.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("button[data-act]") : null;
      if (!btn || !grid.contains(btn)) return;
      var row = btn.closest(".vol-row");
      if (!row) return;
      var m = byId(row.getAttribute("data-muscle"));
      if (!m) return;
      var cur = state[m.id] || 0;
      var act = btn.getAttribute("data-act");
      if (act === "inc") cur = Math.min(VOL_CAP, cur + 1);
      else if (act === "dec") cur = Math.max(0, cur - 1);
      else if (act === "reset") cur = 0;
      state[m.id] = cur;
      saveVolume(state);
      paintRow(row, m, cur);
    });

    var resetAll = $("#vol-reset-all");
    if (resetAll) {
      var armed = false, armTimer = null;
      var disarm = function () {
        armed = false;
        clearTimeout(armTimer);
        resetAll.textContent = "전체 초기화";
        resetAll.classList.remove("is-armed");
      };
      resetAll.addEventListener("click", function () {
        if (!armed) {
          armed = true;
          resetAll.textContent = "한 번 더 누르면 전체 초기화";
          resetAll.classList.add("is-armed");
          armTimer = setTimeout(disarm, 3500);
          return;
        }
        disarm();
        MUSCLES.forEach(function (m) { state[m.id] = 0; });
        saveVolume(state);
        paintAll();
      });
    }

    paintAll();
  }

  /* ───────────────────────── 04 한국인 다빈도 식품 20종 · 단백질 장바구니 ───────────────────────── */
  var FOOD_CATS = [
    { id: "all", label: "전체" },
    { id: "meat", label: "육류·해산물" },
    { id: "dairy", label: "유제품·달걀" },
    { id: "plant", label: "식물성" },
    { id: "carb", label: "탄수화물" }
  ];
  /* 기준량당 일반 참고값 — 식약처 식품영양성분DB(K-FIND)·농촌진흥청 국가표준식품성분 DB */
  var FOODS = [
    { id: "chicken", name: "닭가슴살 (구운 것)", cat: "meat", serving: "100 g · 구운 것(껍질 없음)", kcal: 164, pro: 35.5, note: "생것 100g은 단백질 약 23 g" },
    { id: "beef-rump", name: "소고기 우둔살 (생것)", cat: "meat", serving: "100 g", kcal: 162, pro: 23.0, note: "한우 1등급 기준" },
    { id: "beef-chuck", name: "소고기 부채살 (생것)", cat: "meat", serving: "100 g", kcal: 253, pro: 20.7, note: "한우 1등급 앞다리 부채살" },
    { id: "pork-tenderloin", name: "돼지고기 안심 (생것)", cat: "meat", serving: "100 g", kcal: 123, pro: 22.2, note: "지방이 적은 부위" },
    { id: "pork-shoulder", name: "돼지고기 앞다리살 (생것)", cat: "meat", serving: "100 g", kcal: 161, pro: 20.6, note: "" },
    { id: "salmon", name: "연어 (생것)", cat: "meat", serving: "100 g", kcal: 106, pro: 20.6, note: "구운 연어(홍연어) 100g은 163 kcal·28.5 g" },
    { id: "mackerel", name: "고등어 (생것)", cat: "meat", serving: "100 g", kcal: 183, pro: 20.2, note: "구운 고등어 100g은 264 kcal·25.2 g" },
    { id: "tuna-can", name: "참치캔 (기름 뺀 살코기)", cat: "meat", serving: "100 g", kcal: 101, pro: 20.7, note: "제품별 70~120 kcal·단백질 17~21 g" },
    { id: "egg", name: "계란 (삶은 것)", cat: "dairy", serving: "1개 · 약 50 g", kcal: 73, pro: 6.7, note: "100g 기준 145 kcal·13.5 g" },
    { id: "greek-yogurt", name: "그릭요거트 (플레인)", cat: "dairy", serving: "100 g", kcal: 107, pro: 8.9, note: "제품별 100g당 단백질 8~22 g — 라벨 확인" },
    { id: "milk", name: "우유 (일반)", cat: "dairy", serving: "1컵 · 200 mL", kcal: 134, pro: 6.2, note: "100 mL 기준 67 kcal·3.1 g" },
    { id: "protein-shake", name: "프로틴 쉐이크 (유청 1스쿱)", cat: "dairy", serving: "1스쿱 · 30 g", kcal: 120, pro: 24.0, note: "제품별 1스쿱 30g당 단백질 20~25 g" },
    { id: "tofu", name: "두부 (일반)", cat: "plant", serving: "100 g", kcal: 97, pro: 9.6, note: "" },
    { id: "soybean", name: "대두 (노란콩, 삶은 것)", cat: "plant", serving: "100 g", kcal: 201, pro: 17.8, note: "" },
    { id: "chickpea", name: "병아리콩 (삶은 것)", cat: "plant", serving: "100 g", kcal: 183, pro: 9.2, note: "" },
    { id: "white-rice", name: "흰쌀밥", cat: "carb", serving: "1공기 · 210 g", kcal: 303, pro: 5.5, note: "" },
    { id: "brown-rice", name: "현미밥", cat: "carb", serving: "1공기 · 210 g", kcal: 321, pro: 6.5, note: "조리·수분에 따라 300~360 kcal" },
    { id: "sweet-potato", name: "고구마 (찐 것)", cat: "carb", serving: "100 g", kcal: 139, pro: 1.7, note: "" },
    { id: "oatmeal", name: "오트밀 (마른 것)", cat: "carb", serving: "1회 · 40 g", kcal: 139, pro: 5.3, note: "100g 기준 348 kcal·13.2 g" },
    { id: "banana", name: "바나나 (생것)", cat: "carb", serving: "1개 · 약 100 g", kcal: 77, pro: 1.1, note: "" }
  ];
  var CART_KEY = "wodap-protein-cart-v1";
  var GOAL_KEY = "wodap-protein-goal-v1";
  var CART_MAX_QTY = 20;

  function setupFoods() {
    var grid = $("#food-grid");
    var catBox = $("#food-cats");
    var search = $("#food-search");
    var clearBtn = $("#food-search-clear");
    var countEl = $("#food-count");
    var emptyEl = $("#food-empty");
    var cartList = $("#cart-list");
    var cartEmpty = $("#cart-empty");
    var cartClear = $("#cart-clear");
    var proEl = $("#cart-protein");
    var kcalEl = $("#cart-kcal");
    var goalView = $("#cart-goal-view");
    var goalInput = $("#protein-goal");
    var pctEl = $("#cart-percent");
    var progress = $("#cart-progress");
    var fill = $("#cart-fill");
    var cartAside = $("#protein-cart");
    if (!grid || !catBox) return;

    var state = { cat: "all", query: "", cart: {}, goal: 128 };

    function foodById(id) {
      for (var i = 0; i < FOODS.length; i++) if (FOODS[i].id === id) return FOODS[i];
      return null;
    }
    function catLabel(id) {
      for (var i = 0; i < FOOD_CATS.length; i++) if (FOOD_CATS[i].id === id) return FOOD_CATS[i].label;
      return id;
    }

    try {
      var rawCart = JSON.parse(localStorage.getItem(CART_KEY) || "{}") || {};
      Object.keys(rawCart).forEach(function (id) {
        var q = Math.floor(Number(rawCart[id]));
        if (foodById(id) && isFinite(q) && q > 0) state.cart[id] = Math.min(CART_MAX_QTY, q);
      });
    } catch (e) { state.cart = {}; }
    try {
      var g = Math.round(Number(localStorage.getItem(GOAL_KEY)));
      if (isFinite(g) && g >= 20 && g <= 400) state.goal = g;
    } catch (e) { /* 무시 */ }
    if (goalInput) goalInput.value = String(state.goal);

    function saveCart() {
      try { localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); } catch (e) { /* 무시 */ }
    }
    function saveGoal() {
      try { localStorage.setItem(GOAL_KEY, String(state.goal)); } catch (e) { /* 무시 */ }
    }

    function filtered() {
      var q = state.query.trim().toLowerCase();
      return FOODS.filter(function (f) {
        if (state.cat !== "all" && f.cat !== state.cat) return false;
        if (!q) return true;
        var hay = [f.name, f.serving, f.note, catLabel(f.cat)].join(" ").toLowerCase();
        return hay.indexOf(q) !== -1;
      });
    }

    function renderCats() {
      catBox.innerHTML = FOOD_CATS.map(function (c) {
        var n = c.id === "all" ? FOODS.length : FOODS.filter(function (f) { return f.cat === c.id; }).length;
        return '<button type="button" class="chip" data-food-cat="' + esc(c.id) + '" aria-pressed="' +
          (c.id === state.cat ? "true" : "false") + '">' + esc(c.label) +
          ' <span class="chip-count">' + n + "</span></button>";
      }).join("");
    }

    function cardLabel(f, qty) {
      return f.name + ", " + f.serving + ", " + f.kcal + " 킬로칼로리, 단백질 " + fmtNum(f.pro, 1) + " 그램. " +
        (qty ? "장바구니 " + qty + "개. 누르면 1개 더 담기" : "누르면 장바구니에 담기");
    }

    function foodCardHTML(f) {
      var qty = state.cart[f.id] || 0;
      return '<li><button type="button" class="food-card' + (qty ? " is-in-cart" : "") + '" data-food="' + esc(f.id) +
        '" aria-label="' + esc(cardLabel(f, qty)) + '">' +
        '<span class="food-cat">' + esc(catLabel(f.cat)) + "</span>" +
        '<span class="food-name">' + esc(f.name) + "</span>" +
        '<span class="food-serving">' + esc(f.serving) + "</span>" +
        '<span class="food-nums"><span class="food-pro">단백질 <b>' + fmtNum(f.pro, 1) + " g</b></span>" +
        "<span><b>" + fmtNum(f.kcal, 0) + "</b> kcal</span></span>" +
        (f.note ? '<span class="food-note">' + esc(f.note) + "</span>" : "") +
        '<span class="food-add">' + (qty ? "장바구니 ×" + qty + " · 누르면 +1" : "+ 장바구니 담기") + "</span>" +
      "</button></li>";
    }

    function renderGrid() {
      var list = filtered();
      grid.innerHTML = list.map(foodCardHTML).join("");
      if (emptyEl) emptyEl.hidden = list.length !== 0;
      if (countEl) {
        var bits = [];
        if (state.query.trim()) bits.push("“" + esc(state.query.trim()) + "” 검색");
        if (state.cat !== "all") bits.push(esc(catLabel(state.cat)));
        var inCart = Object.keys(state.cart).length;
        countEl.innerHTML = "<strong>" + list.length + "종</strong> 식품 표시" +
          (bits.length ? " · " + bits.join(" · ") : "") +
          " · 전체 " + FOODS.length + "종 · 장바구니 " + inCart + "종";
      }
    }

    function refreshCard(btn) {
      var f = foodById(btn.getAttribute("data-food"));
      if (!f) return;
      var qty = state.cart[f.id] || 0;
      btn.classList.toggle("is-in-cart", qty > 0);
      btn.setAttribute("aria-label", cardLabel(f, qty));
      var addEl = $(".food-add", btn);
      if (addEl) addEl.textContent = qty ? "장바구니 ×" + qty + " · 누르면 +1" : "+ 장바구니 담기";
    }

    function renderCart() {
      var ids = Object.keys(state.cart).filter(function (id) { return state.cart[id] > 0 && foodById(id); });
      var totalPro = 0, totalKcal = 0;
      cartList.innerHTML = ids.map(function (id) {
        var f = foodById(id), q = state.cart[id];
        totalPro += f.pro * q;
        totalKcal += f.kcal * q;
        return '<li class="cart-item" data-food="' + esc(id) + '">' +
          '<span class="cart-item-name">' + esc(f.name) +
            '<span class="cart-item-meta">' + fmtNum(q * f.pro, 1) + " g 단백질 · " + fmtNum(q * f.kcal, 0) + " kcal</span></span>" +
          '<span class="cart-item-ctl">' +
            '<button type="button" class="cart-btn" data-cart-act="dec" data-food="' + esc(id) + '" aria-label="' + esc(f.name) + ' 1개 빼기">−</button>' +
            '<span class="cart-qty" aria-label="' + esc(f.name) + ' 수량">' + q + "</span>" +
            '<button type="button" class="cart-btn" data-cart-act="inc" data-food="' + esc(id) + '" aria-label="' + esc(f.name) + ' 1개 더 담기">+</button>' +
          "</span>" +
          '<button type="button" class="cart-remove" data-cart-act="remove" data-food="' + esc(id) + '">장바구니에서 빼기</button>' +
        "</li>";
      }).join("");
      if (cartEmpty) cartEmpty.hidden = ids.length !== 0;
      if (cartClear) cartClear.hidden = ids.length === 0;
      if (proEl) proEl.textContent = fmtNum(totalPro, 1);
      if (kcalEl) kcalEl.textContent = fmtNum(totalKcal, 0);
      if (goalView) goalView.textContent = fmtNum(state.goal, 0);

      var pct = state.goal > 0 ? (totalPro / state.goal) * 100 : 0;
      var width = Math.max(0, Math.min(100, pct));
      if (fill) fill.style.width = width.toFixed(1) + "%";
      if (progress) {
        progress.setAttribute("aria-valuenow", String(Math.round(width)));
        progress.setAttribute("aria-valuetext", "단백질 " + fmtNum(totalPro, 1) + " g / 목표 " + fmtNum(state.goal, 0) + " g (" + Math.round(pct) + "%)");
      }
      if (cartAside) cartAside.classList.toggle("is-complete", pct >= 100);
      if (pctEl) {
        if (pct >= 100) pctEl.textContent = "달성률 " + Math.round(pct) + "% · 목표보다 " + fmtNum(totalPro - state.goal, 1) + " g 더 담았습니다";
        else pctEl.textContent = "달성률 " + Math.round(pct) + "% · " + fmtNum(state.goal - totalPro, 1) + " g 더 필요";
      }
    }

    function renderAll() {
      renderCats();
      renderGrid();
      renderCart();
    }

    function setQty(id, next) {
      var f = foodById(id);
      if (!f) return;
      var q = Math.max(0, Math.min(CART_MAX_QTY, next));
      if (q <= 0) delete state.cart[id]; else state.cart[id] = q;
      saveCart();
    }

    /* 식품 카드 클릭 → 장바구니 +1 */
    grid.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-food]") : null;
      if (!btn || !grid.contains(btn)) return;
      var f = foodById(btn.getAttribute("data-food"));
      if (!f) return;
      setQty(f.id, (state.cart[f.id] || 0) + 1);
      refreshCard(btn);
      renderCart();
      if (countEl) renderGridCountOnly();
    });

    function renderGridCountOnly() {
      var list = filtered();
      var bits = [];
      if (state.query.trim()) bits.push("“" + esc(state.query.trim()) + "” 검색");
      if (state.cat !== "all") bits.push(esc(catLabel(state.cat)));
      var inCart = Object.keys(state.cart).length;
      if (countEl) countEl.innerHTML = "<strong>" + list.length + "종</strong> 식품 표시" +
        (bits.length ? " · " + bits.join(" · ") : "") +
        " · 전체 " + FOODS.length + "종 · 장바구니 " + inCart + "종";
    }

    /* 장바구니 수량 조작 */
    cartList.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-cart-act]") : null;
      if (!btn || !cartList.contains(btn)) return;
      var id = btn.getAttribute("data-food");
      var act = btn.getAttribute("data-cart-act");
      var cur = state.cart[id] || 0;
      var f = foodById(id);
      if (!f) return;
      if (act === "inc") setQty(id, cur + 1);
      else if (act === "dec") setQty(id, cur - 1);
      else if (act === "remove") setQty(id, 0);
      var card = grid.querySelector('.food-card[data-food="' + id + '"]');
      if (card) refreshCard(card);
      renderCart();
      renderGridCountOnly();
    });

    if (cartClear) {
      var armed = false, armTimer = null;
      var disarm = function () {
        armed = false;
        clearTimeout(armTimer);
        cartClear.textContent = "장바구니 비우기";
        cartClear.classList.remove("is-armed");
      };
      cartClear.addEventListener("click", function () {
        if (!armed) {
          armed = true;
          cartClear.textContent = "한 번 더 누르면 비우기";
          cartClear.classList.add("is-armed");
          armTimer = setTimeout(disarm, 3500);
          return;
        }
        disarm();
        state.cart = {};
        saveCart();
        renderGrid();
        renderCart();
      });
    }

    if (goalInput) {
      goalInput.addEventListener("input", function () {
        var v = Math.round(Number(goalInput.value));
        if (!isFinite(v) || v < 20 || v > 400) {
          if (pctEl) pctEl.textContent = "목표 단백질은 20~400 g 사이 숫자로 입력해 주세요.";
          return;
        }
        state.goal = v;
        saveGoal();
        renderCart();
      });
    }

    catBox.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-food-cat]") : null;
      if (!btn) return;
      state.cat = btn.getAttribute("data-food-cat");
      $$("[data-food-cat]", catBox).forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      renderGrid();
    });

    function syncClear() { if (clearBtn && search) clearBtn.hidden = !search.value; }
    if (search) {
      search.addEventListener("input", function () {
        state.query = search.value || "";
        syncClear();
        renderGrid();
      });
      search.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && search.value) {
          e.preventDefault();
          search.value = "";
          state.query = "";
          syncClear();
          renderGrid();
        }
      });
    }
    if (clearBtn && search) {
      clearBtn.addEventListener("click", function () {
        search.value = "";
        state.query = "";
        syncClear();
        renderGrid();
        search.focus();
      });
    }

    syncClear();
    renderAll();
  }

  /* ───────────────────────── 시작 ───────────────────────── */
  function boot() {
    setupTimer();
    setupPlates();
    setupVolume();
    setupFoods();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
