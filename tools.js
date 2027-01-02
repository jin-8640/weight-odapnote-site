/* ==========================================================================
   웨이트 오답노트 — 헬스장 실전 도구 3종 (Real Clay v2.5)
   - 01 세트 간 휴식 타이머: 60/90/120/180초 프리셋 · ±15초 · 시작/일시정지/리셋
        · 완료 시 짧은 Web Audio 비프음(음소거 토글)
   - 02 바벨 원판 계산기: 20/15/10kg 바벨 · 20~1.25kg 원판을 0.25kg 단위 정수 연산으로 계산
        · 1.25kg 단위로 딱 맞지 않는 잔여 무게를 그대로 표시
   - 03 주간 부위별 볼륨(유효 세트) 트래커: +1/−1/초기화 · localStorage 자동 저장
   순수 JS · 외부 라이브러리 0 · 서버 전송 0
   ========================================================================== */
(function () {
  "use strict";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ───────────────────────── 01 세트 간 휴식 타이머 ───────────────────────── */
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
    if (!display || !toggle) return;

    var STEP = 15, MIN_SEC = 15, MAX_SEC = 600;
    var duration = 90, remaining = 90;
    var running = false, finished = false, deadline = 0, tickId = null;
    var soundOn = true, audioCtx = null;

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
      if (!soundOn) return null;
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

    function beep() {
      if (!soundOn) return;
      var ctx = ensureAudio();
      if (!ctx) return;
      try {
        var t0 = (ctx.currentTime || 0) + 0.02;
        [0, 0.2].forEach(function (offset, i) {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(i === 0 ? 880 : 1175, t0 + offset);
          gain.gain.setValueAtTime(0.0001, t0 + offset);
          gain.gain.exponentialRampToValueAtTime(0.28, t0 + offset + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + offset + 0.17);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t0 + offset);
          osc.stop(t0 + offset + 0.19);
        });
      } catch (e) { /* 소리 재생 불가 환경은 무시 */ }
    }

    function tick() {
      remaining = Math.max(0, (deadline - Date.now()) / 1000);
      if (remaining <= 0) {
        remaining = 0;
        running = false;
        finished = true;
        stopTick();
        toggle.textContent = "다시 시작";
        toggle.setAttribute("aria-pressed", "false");
        paint();
        setStatus("휴식 완료! 다음 세트 시작");
        syncClasses();
        beep();
        return;
      }
      paint();
    }

    function start() {
      if (running) return;
      finished = false;
      if (remaining <= 0) remaining = duration;
      running = true;
      deadline = Date.now() + remaining * 1000;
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
        if (soundLabel) soundLabel.textContent = soundOn ? "비프음 켜짐" : "비프음 꺼짐";
        if (soundOn) ensureAudio();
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

  /* ───────────────────────── 시작 ───────────────────────── */
  function boot() {
    setupTimer();
    setupPlates();
    setupVolume();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
