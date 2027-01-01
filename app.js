/* ==========================================================================
   웨이트 오답노트 — 사이트 스크립트 (순수 JS, 프레임워크·외부 의존 0)
   - 아티클 목록: 카테고리 필터 · 형식 필터 · 실시간 검색(하이라이트) · 정렬
   - 상세 모달: 해시 라우팅(#article/<id>) · Esc/배경 클릭 닫기 · 포커스 복귀
   - 오늘의 오답노트 퀴즈 (즉시 채점)
   - 실전 계산기 4종 (1RM · 단백질 · 주간 볼륨 · 카페인 프리워크아웃)
   - 체크리스트: localStorage에만 저장 (서버 전송 없음)
   ========================================================================== */
(function () {
  "use strict";

  var CHECK_KEY = "wodap-checklist-v1";
  var DATA = null;

  var state = {
    category: "all",
    format: "all",
    query: "",
    sort: "latest",
    quizIndex: 0,
    openArticle: null,
    lastFocus: null
  };

  var FORMAT_CHIPS = [
    { id: "all", label: "전체" },
    { id: "longform", label: "롱폼" },
    { id: "shorts-quiz", label: "쇼츠·퀴즈" },
    { id: "story", label: "상황극·법정·다큐" },
    { id: "scheduled", label: "공개 예정" }
  ];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ───────────────────────── 데이터 로드 ───────────────────────── */
  function loadData() {
    if (window.WODAP_DATA && window.WODAP_DATA.articles) {
      return Promise.resolve(window.WODAP_DATA);
    }
    return fetch("data/articles.json", { cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    });
  }

  function catLabel(id) {
    var c = DATA.categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.label : id;
  }
  function verdictInfo(key) {
    return DATA.verdicts[key] || { label: key, desc: "" };
  }

  /* ───────────────────────── 공통 포맷 ───────────────────────── */
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }
  function dayNumber() {
    var d = new Date();
    var start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
  }
  function fmtNum(x, decimals) {
    var v = Number(x);
    if (!isFinite(v)) return "—";
    if (typeof decimals === "number") {
      return v.toLocaleString("ko-KR", { minimumFractionDigits: 0, maximumFractionDigits: decimals });
    }
    return v.toLocaleString("ko-KR");
  }

  /* ───────────────────────── 헤더/푸터 메타 ───────────────────────── */
  function setupMeta() {
    var el = $("#footer-updated");
    if (el && DATA.meta && DATA.meta.updated) el.textContent = "기준일 " + DATA.meta.updated;
    document.title = DATA.meta.siteName + " — 헬스장 상식을 논문으로 채점하는 운동 정보 사이트";
    setupHeroStats();
  }

  function uniquePapers() {
    var seen = {};
    DATA.articles.forEach(function (a) {
      (a.papers || []).forEach(function (p) {
        var key = (p.url || "").trim();
        if (!key) key = String(p.id || "").split("·")[0].trim() || String(p.cite || "").trim().toLowerCase();
        seen[key] = 1;
      });
    });
    return Object.keys(seen).length;
  }

  function liveLinkCount() {
    var n = 0;
    DATA.articles.forEach(function (a) {
      (a.links || []).forEach(function (l) { if (l.url) n += 1; });
    });
    return n;
  }

  function setupHeroStats() {
    var box = $("#hero-stats");
    if (!box) return;
    var calcCount = $$("#calculators .calc-card").length;
    var stats = {
      articles: DATA.articles.length,
      papers: uniquePapers(),
      links: liveLinkCount(),
      quizzes: (DATA.quizzes || []).length,
      calculators: calcCount
    };
    Object.keys(stats).forEach(function (k) {
      var el = box.querySelector('[data-stat="' + k + '"]');
      if (el) el.textContent = fmtNum(stats[k], 0);
    });
    var pub = DATA.articles.filter(function (a) { return a.status !== "scheduled"; }).length;
    var sch = DATA.articles.length - pub;
    box.setAttribute("title", "아티클 " + DATA.articles.length + "편(공개 " + pub + " · 공개 예정 " + sch + ") · 고유 참고 논문 " + stats.papers + "편");
  }

  /* ───────────────────────── 오늘의 오답노트 퀴즈 ───────────────────────── */
  function setupQuiz() {
    if (!DATA.quizzes || !DATA.quizzes.length) return;
    state.quizIndex = dayNumber() % DATA.quizzes.length;
    var nextBtn = $("#quiz-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        state.quizIndex = (state.quizIndex + 1) % DATA.quizzes.length;
        renderQuiz();
      });
    }
    renderQuiz();
  }

  function renderQuiz() {
    var q = DATA.quizzes[state.quizIndex];
    if (!q) return;
    var dateEl = $("#quiz-date");
    var claimEl = $("#quiz-claim");
    var optsEl = $("#quiz-options");
    var resultEl = $("#quiz-result");
    if (dateEl) dateEl.textContent = todayStr() + " 기준";
    if (claimEl) claimEl.textContent = q.claim;
    if (resultEl) resultEl.hidden = true;
    if (!optsEl) return;

    var letters = ["A", "B", "C", "D", "E"];
    optsEl.innerHTML = q.options.map(function (o, i) {
      return '<button type="button" class="quiz-opt" data-idx="' + i + '" data-letter="' + letters[i] + '">' +
        "<span>" + esc(o.text) + "</span></button>";
    }).join("");

    $$(".quiz-opt", optsEl).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var picked = Number(btn.getAttribute("data-idx"));
        var correctIdx = -1;
        q.options.forEach(function (o, i) { if (o.correct) correctIdx = i; });
        var isRight = picked === correctIdx;
        $$(".quiz-opt", optsEl).forEach(function (b) {
          var i = Number(b.getAttribute("data-idx"));
          b.disabled = true;
          b.classList.remove("is-dim");
          if (i === correctIdx) b.classList.add("is-correct");
          else if (i === picked) b.classList.add("is-wrong");
          else b.classList.add("is-dim");
        });
        var vEl = $("#quiz-verdict");
        var eEl = $("#quiz-explain");
        var linkEl = $("#quiz-article-link");
        if (vEl) {
          vEl.textContent = isRight ? "정답입니다." : "아쉽지만 오답 — 정답은 " + letters[correctIdx] + "번입니다.";
          vEl.className = "quiz-verdict " + (isRight ? "is-correct" : "is-wrong");
        }
        if (eEl) eEl.textContent = q.explain;
        if (linkEl) linkEl.setAttribute("href", "#article/" + q.articleId);
        if (resultEl) {
          resultEl.hidden = false;
          resultEl.setAttribute("aria-live", "polite");
        }
        if (linkEl && !linkEl.dataset.bound) {
          linkEl.dataset.bound = "1";
        }
      });
    });
  }

  /* ───────────────────────── 필터 · 검색 · 정렬 · 카드 ───────────────────────── */
  function formatLabel(id) {
    var f = FORMAT_CHIPS.filter(function (x) { return x.id === id; })[0];
    return f ? f.label : id;
  }

  function formatsOf(a) {
    if (a.formats && a.formats.length) return a.formats;
    if (a.format) return [a.format];
    return ["longform"];
  }

  function matchFormat(a, fmt) {
    if (fmt === "all") return true;
    if (fmt === "scheduled") return a.status === "scheduled";
    if (a.status === "scheduled") return false;
    var fm = formatsOf(a);
    if (fmt === "longform") return fm.indexOf("longform") !== -1;
    if (fmt === "shorts-quiz") return fm.indexOf("shorts") !== -1 || fm.indexOf("quiz") !== -1;
    if (fmt === "story") return fm.indexOf("skit") !== -1 || fm.indexOf("court") !== -1 || fm.indexOf("docu") !== -1;
    return true;
  }

  function setupFilters() {
    var box = $("#category-chips");
    var fbox = $("#format-chips");
    var search = $("#search-input");
    var clearBtn = $("#search-clear");

    if (box) {
      var total = DATA.articles.length;
      var html = DATA.categories.map(function (c) {
        var count = c.id === "all" ? total : DATA.articles.filter(function (a) { return a.category === c.id; }).length;
        return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === state.category ? "true" : "false") + '">' +
          esc(c.label) + ' <span class="chip-count">' + count + "</span></button>";
      }).join("");
      box.innerHTML = html;
      $$(".chip", box).forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.category = btn.getAttribute("data-cat");
          $$(".chip", box).forEach(function (b) {
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          renderArticles();
        });
      });
    }

    if (fbox) {
      fbox.innerHTML = FORMAT_CHIPS.map(function (f) {
        var count = DATA.articles.filter(function (a) { return matchFormat(a, f.id); }).length;
        return '<button type="button" class="chip chip-format" data-format="' + esc(f.id) + '" aria-pressed="' + (f.id === state.format ? "true" : "false") + '">' +
          esc(f.label) + ' <span class="chip-count">' + count + "</span></button>";
      }).join("");
      $$(".chip", fbox).forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.format = btn.getAttribute("data-format");
          $$(".chip", fbox).forEach(function (b) {
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          renderArticles();
        });
      });
    }

    function syncClear() {
      if (clearBtn && search) clearBtn.hidden = !search.value;
    }
    if (search) {
      search.addEventListener("input", function () {
        state.query = search.value || "";
        syncClear();
        renderArticles();
      });
      search.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && search.value) {
          e.preventDefault();
          search.value = "";
          state.query = "";
          syncClear();
          renderArticles();
        }
      });
    }
    if (clearBtn && search) {
      clearBtn.addEventListener("click", function () {
        search.value = "";
        state.query = "";
        syncClear();
        renderArticles();
        search.focus();
      });
    }
    var sort = $("#sort-select");
    if (sort) {
      sort.addEventListener("change", function () {
        state.sort = sort.value;
        renderArticles();
      });
    }
    var reset = $("#empty-reset");
    if (reset) {
      reset.addEventListener("click", function () {
        state.category = "all";
        state.format = "all";
        state.query = "";
        state.sort = "latest";
        if (search) search.value = "";
        if (sort) sort.value = "latest";
        if (box) {
          $$(".chip", box).forEach(function (b) {
            b.setAttribute("aria-pressed", b.getAttribute("data-cat") === "all" ? "true" : "false");
          });
        }
        if (fbox) {
          $$(".chip", fbox).forEach(function (b) {
            b.setAttribute("aria-pressed", b.getAttribute("data-format") === "all" ? "true" : "false");
          });
        }
        syncClear();
        renderArticles();
        if (search) search.focus();
      });
    }
    syncClear();
  }

  function haystack(a) {
    return [
      a.title, a.dek, a.verdictNote, a.series, catLabel(a.category),
      (a.tags || []).join(" "), (a.conclusions || []).join(" "), (a.limits || []).join(" "),
      (a.checklist || []).join(" "),
      (a.papers || []).map(function (p) { return [p.cite, p.journal, p.id].join(" "); }).join(" ")
    ].join(" ").toLowerCase();
  }

  function queryTerms() {
    return state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  }

  function filteredArticles() {
    var terms = queryTerms();
    var list = DATA.articles.map(function (a, i) { return { a: a, i: i }; }).filter(function (x) {
      var a = x.a;
      if (state.category !== "all" && a.category !== state.category) return false;
      if (!matchFormat(a, state.format)) return false;
      if (!terms.length) return true;
      var h = haystack(a);
      return terms.every(function (t) { return h.indexOf(t) !== -1; });
    });
    list.sort(function (x, y) {
      var a = x.a, b = y.a;
      if (state.sort === "title") return a.title.localeCompare(b.title, "ko");
      if (state.sort === "papers") {
        if (b.paperCount !== a.paperCount) return b.paperCount - a.paperCount;
      }
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return x.i - y.i;
    });
    return list.map(function (x) { return x.a; });
  }

  function highlightText(text, terms) {
    var s = String(text == null ? "" : text);
    if (!terms || !terms.length) return esc(s);
    var lower = s.toLowerCase();
    var ranges = [];
    terms.forEach(function (t) {
      var from = 0, idx;
      while ((idx = lower.indexOf(t, from)) !== -1) {
        ranges.push([idx, idx + t.length]);
        from = idx + t.length;
      }
    });
    if (!ranges.length) return esc(s);
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [];
    ranges.forEach(function (r) {
      var last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
      else merged.push([r[0], r[1]]);
    });
    var out = "", pos = 0;
    merged.forEach(function (r) {
      out += esc(s.slice(pos, r[0])) + "<mark>" + esc(s.slice(r[0], r[1])) + "</mark>";
      pos = r[1];
    });
    out += esc(s.slice(pos));
    return out;
  }

  function cardHTML(a, terms) {
    var v = verdictInfo(a.verdict);
    var scheduled = a.status === "scheduled";
    return '<a class="card" href="#article/' + esc(a.id) + '" data-id="' + esc(a.id) + '">' +
      '<div class="card-cover">' +
        '<img src="' + esc(a.cover) + '" alt="" width="720" height="900" decoding="async">' +
        '<div class="card-badges">' +
          '<span class="badge badge-' + esc(a.verdict) + '">' + esc(v.label) + "</span>" +
          (scheduled ? '<span class="badge badge-scheduled">공개 예정</span>' : "") +
        "</div>" +
      "</div>" +
      '<div class="card-body">' +
        '<p class="card-cat">' + esc(catLabel(a.category)) + " <span>· " + esc(a.series) + "</span></p>" +
        '<h3 class="card-title">' + highlightText(a.title, terms) + "</h3>" +
        '<p class="card-dek">' + highlightText(a.dek, terms) + "</p>" +
        '<p class="card-meta"><span>' + esc(a.date) + "</span><span>논문 " + esc(a.paperCount) + "편</span></p>" +
      "</div>" +
    "</a>";
  }

  function renderArticles() {
    var grid = $("#card-grid");
    var countEl = $("#result-count");
    var empty = $("#empty-state");
    if (!grid) return;
    var terms = queryTerms();
    var list = filteredArticles();
    grid.innerHTML = list.map(function (a) { return cardHTML(a, terms); }).join("");
    if (countEl) {
      var q = state.query.trim();
      var bits = [];
      if (q) bits.push('“' + esc(q) + '” 검색');
      if (state.category !== "all") bits.push(esc(catLabel(state.category)));
      if (state.format !== "all") bits.push("형식 " + esc(formatLabel(state.format)));
      var pub = DATA.articles.filter(function (a) { return a.status !== "scheduled"; }).length;
      var sch = DATA.articles.length - pub;
      countEl.innerHTML = "<strong>" + list.length + "개</strong> 아티클 표시" +
        (bits.length ? " · " + bits.join(" · ") : "") +
        " · 전체 " + DATA.articles.length + "개 (공개 " + pub + " · 공개 예정 " + sch + ")";
    }
    if (empty) empty.hidden = list.length !== 0;
  }

  /* ───────────────────────── 아티클 상세 모달 ───────────────────────── */
  function barsHTML(a) {
    return (a.bars || []).map(function (g) {
      var max = Math.max.apply(null, g.items.map(function (it) { return Math.abs(Number(it.value)); }).concat([0.000001]));
      var rows = g.items.map(function (it) {
        var p = Math.max(2, Math.round(Math.abs(Number(it.value)) / max * 100));
        var tone = it.tone || "ink";
        return '<div class="bar-row tone-' + esc(tone) + '">' +
          '<div class="bar-head"><span class="bar-label">' + esc(it.label) + '</span><span class="bar-value">' + esc(it.display) + "</span></div>" +
          '<div class="bar-track" aria-hidden="true"><div class="bar-fill" style="--p:' + p + '"></div></div>' +
          "</div>";
      }).join("");
      return '<div class="bar-group">' +
        '<h4 class="bar-title">' + esc(g.title) + "</h4>" + rows +
        '<p class="bar-note">' + esc(g.note) + "</p>" +
      "</div>";
    }).join("");
  }

  function modalHTML(a) {
    var v = verdictInfo(a.verdict);
    var scheduled = a.status === "scheduled";
    var checks = (a.checklist || []).map(function (c, i) {
      return '<label class="m-check" for="chk-' + esc(a.id) + "-" + i + '">' +
        '<input type="checkbox" id="chk-' + esc(a.id) + "-" + i + '" data-check="' + esc(a.id) + ":" + i + '">' +
        "<span>" + esc(c) + "</span></label>";
    }).join("");
    var papers = (a.papers || []).map(function (p) {
      return "<li><cite>" + esc(p.cite) + '</cite> <span class="p-journal">' + esc(p.journal) + "</span>" +
        '<span class="p-id">' + esc(p.id) + "</span>" +
        (p.url ? ' <a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">논문 보기</a>' : "") +
        "</li>";
    }).join("");
    var links = (a.links || []).map(function (l) {
      if (l.url) {
        return '<a class="m-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
          esc(l.platform) + ' <span class="m-link-tag" aria-hidden="true">↗</span></a>';
      }
      return '<span class="m-link is-scheduled">' + esc(l.platform) +
        ' <span class="m-link-tag">' + esc(l.status || "공개 예정") + "</span></span>";
    }).join("");

    return '' +
      '<section class="m-head">' +
        "<div>" +
          '<div class="m-kicker">' +
            '<span class="badge badge-' + esc(a.verdict) + '">' + esc(v.label) + "</span>" +
            '<span class="m-cat">' + esc(catLabel(a.category)) + "</span>" +
            '<span class="m-series">' + esc(a.series) + "</span>" +
            (scheduled ? '<span class="badge badge-scheduled">공개 예정</span>' : "") +
          "</div>" +
          '<h2 class="m-title" id="modal-title">' + esc(a.title) + "</h2>" +
          '<p class="m-dek">' + esc(a.dek) + "</p>" +
          '<p class="m-verdict-note"><strong>' + esc(v.label) + "</strong> · " + esc(a.verdictNote) + "</p>" +
          '<p class="m-meta"><span>기준일 ' + esc(a.date) + "</span><span>참고 논문 " + esc(a.paperCount) + "편</span>" +
            (scheduled && a.scheduledFor ? "<span>공개 예정 " + esc(a.scheduledFor) + "</span>" : "") + "</p>" +
        "</div>" +
        '<figure class="m-cover"><img src="' + esc(a.cover) + '" alt="" width="720" height="900"></figure>' +
      "</section>" +

      '<section class="m-section">' +
        '<h3 class="m-h3"><span class="m-h3-mark" aria-hidden="true">1</span>핵심 결론 3줄</h3>' +
        '<ol class="m-conclusions">' + (a.conclusions || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ol>" +
      "</section>" +

      '<section class="m-section">' +
        '<h3 class="m-h3"><span class="m-h3-mark is-ink" aria-hidden="true">2</span>근거 수치 비교</h3>' +
        '<div class="m-bars">' + barsHTML(a) + "</div>" +
      "</section>" +

      '<section class="m-section">' +
        '<h3 class="m-h3"><span class="m-h3-mark is-yellow" aria-hidden="true">!</span>한계·예외 조건</h3>' +
        '<ul class="m-limits">' + (a.limits || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
      "</section>" +

      '<section class="m-section">' +
        '<h3 class="m-h3"><span class="m-h3-mark is-green" aria-hidden="true">✓</span>오늘 운동 적용 체크리스트</h3>' +
        '<div class="m-checks">' + checks + "</div>" +
      "</section>" +

      '<section class="m-section">' +
        '<h3 class="m-h3"><span class="m-h3-mark is-ink" aria-hidden="true">5</span>참고 논문</h3>' +
        '<ul class="m-papers">' + papers + "</ul>" +
      "</section>" +

      '<section class="m-section">' +
        '<h3 class="m-h3"><span class="m-h3-mark" aria-hidden="true">▶</span>영상으로 보기</h3>' +
        '<div class="m-links">' + links + "</div>" +
      "</section>" +

      '<p class="m-disclaimer">' + esc(DATA.meta.disclaimer) + "</p>" +
      '<div class="m-footer"><button class="btn btn-ghost" type="button" data-close>아티클 닫기</button></div>';
  }

  function loadChecks() {
    try { return JSON.parse(localStorage.getItem(CHECK_KEY) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function saveChecks(obj) {
    try { localStorage.setItem(CHECK_KEY, JSON.stringify(obj)); } catch (e) { /* 저장 불가 환경은 무시 */ }
  }

  function openArticle(id) {
    var a = DATA.articles.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    var modal = $("#article-modal");
    var content = $("#modal-content");
    if (!modal || !content) return;

    if (!state.openArticle) state.lastFocus = document.activeElement;
    state.openArticle = id;

    content.innerHTML = modalHTML(a);

    var store = loadChecks();
    $$('input[data-check]', content).forEach(function (cb) {
      var key = cb.getAttribute("data-check");
      cb.checked = !!store[key];
      cb.addEventListener("change", function () {
        var cur = loadChecks();
        if (cb.checked) cur[key] = 1; else delete cur[key];
        saveChecks(cur);
      });
    });

    modal.hidden = false;
    document.body.classList.add("modal-open");
    var panel = $(".modal-panel", modal);
    var closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
    if (panel) panel.scrollTop = 0;
  }

  function closeModal() {
    var modal = $("#article-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    state.openArticle = null;
    if (state.lastFocus && document.contains(state.lastFocus)) {
      try { state.lastFocus.focus(); } catch (e) { /* noop */ }
    }
  }

  function requestClose() {
    if (/^#article\//.test(location.hash)) {
      try { history.replaceState(null, "", location.pathname + location.search); }
      catch (e) { location.hash = ""; }
    }
    closeModal();
  }

  function syncFromHash() {
    var m = /^#article\/([A-Za-z0-9_-]+)$/.exec(location.hash || "");
    if (m && DATA.articles.some(function (a) { return a.id === m[1]; })) {
      if (state.openArticle !== m[1]) openArticle(m[1]);
    } else if (state.openArticle) {
      closeModal();
    }
  }

  function setupModal() {
    var modal = $("#article-modal");
    if (!modal) return;
    modal.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-close]")) {
        e.preventDefault();
        requestClose();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      if (e.key === "Tab") {
        var panel = $(".modal-panel", modal);
        var focusables = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', panel)
          .filter(function (el) { return el.offsetParent !== null; });
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener("hashchange", syncFromHash);
  }

  /* ───────────────────────── 실전 계산기 4종 ───────────────────────── */
  function setError(el, msg) {
    if (!el) return;
    if (msg) { el.textContent = msg; el.hidden = false; }
    else { el.textContent = ""; el.hidden = true; }
  }

  function setupCalculators() {
    /* 1RM */
    var rmW = $("#rm-weight"), rmR = $("#rm-reps"), rmErr = $("#rm-error"),
        rmOut = $("#rm-result"), rmBody = $("#rm-table-body");
    if (rmW && rmR && rmOut && rmBody) {
      var calcRM = function () {
        var w = parseFloat(rmW.value), r = parseFloat(rmR.value);
        var err = "";
        if (!isFinite(w) || w < 1 || w > 500) err = "중량은 1~500kg 사이 숫자로 입력해 주세요.";
        else if (!isFinite(r) || r < 1 || r > 15 || Math.round(r) !== r) err = "반복 수는 1~15 사이 정수로 입력해 주세요.";
        setError(rmErr, err);
        if (err) {
          rmOut.textContent = "—";
          rmBody.innerHTML = "";
          return;
        }
        var oneRM = r === 1 ? w : w * (1 + r / 30);
        rmOut.textContent = fmtNum(oneRM, 1);
        var rows = [
          { pct: 100, reps: "1회" }, { pct: 95, reps: "2회" }, { pct: 90, reps: "4회" },
          { pct: 85, reps: "6회" }, { pct: 80, reps: "8회" }, { pct: 75, reps: "10회" }, { pct: 70, reps: "12회" }
        ].map(function (row) {
          var raw = oneRM * row.pct / 100;
          var step = raw < 100 ? 0.5 : 1;
          var rounded = Math.round(raw / step) * step;
          return { pct: row.pct, reps: row.reps, weight: rounded, raw: raw };
        });
        var mainIdx = 0, best = Infinity;
        rows.forEach(function (row, i) {
          var d = Math.abs(row.raw - w);
          if (d < best) { best = d; mainIdx = i; }
        });
        rmBody.innerHTML = rows.map(function (row, i) {
          return '<tr' + (i === mainIdx ? ' class="is-main"' : "") + "><td>" + row.pct + "%</td><td>" + row.reps +
            "</td><td>" + fmtNum(row.weight, row.weight % 1 === 0 ? 0 : 1) + " kg</td></tr>";
        }).join("");
      };
      rmW.addEventListener("input", calcRM);
      rmR.addEventListener("input", calcRM);
      calcRM();
    }

    /* 단백질 */
    var proW = $("#pro-weight"), proErr = $("#pro-error"), proOut = $("#pro-result"), proList = $("#pro-breakdown");
    if (proW && proOut && proList) {
      var calcPro = function () {
        var w = parseFloat(proW.value);
        var err = "";
        if (!isFinite(w) || w < 30 || w > 250) err = "체중은 30~250kg 사이 숫자로 입력해 주세요.";
        setError(proErr, err);
        if (err) {
          proOut.textContent = "—";
          proList.innerHTML = "";
          return;
        }
        var low = w * 1.6, high = w * 2.2, perMeal = w * 0.4;
        proOut.textContent = fmtNum(low, 0) + "~" + fmtNum(high, 0);
        proList.innerHTML =
          "<li><span>최소 목표 · 1.6 g/kg</span><b>" + fmtNum(low, 0) + " g</b></li>" +
          "<li><span>상위 목표 · 2.2 g/kg</span><b>" + fmtNum(high, 0) + " g</b></li>" +
          "<li><span>한 끼 · 0.4 g/kg</span><b>" + fmtNum(perMeal, 0) + " g</b></li>" +
          "<li><span>4끼 합계 (0.4 g/kg × 4)</span><b>" + fmtNum(perMeal * 4, 0) + " g</b></li>";
      };
      proW.addEventListener("input", calcPro);
      calcPro();
    }

    /* 주간 볼륨 */
    var vW = $("#vol-weight"), vR = $("#vol-reps"), vS = $("#vol-sets"), vF = $("#vol-freq"),
        vErr = $("#vol-error"), vOut = $("#vol-result"), vList = $("#vol-breakdown");
    if (vW && vR && vS && vF && vOut && vList) {
      var calcVol = function () {
        var w = parseFloat(vW.value), r = parseFloat(vR.value), s = parseFloat(vS.value), f = parseFloat(vF.value);
        var err = "";
        if (!isFinite(w) || w <= 0 || w > 1000) err = "무게는 0보다 크고 1000kg 이하인 숫자로 입력해 주세요.";
        else if (!isFinite(r) || r < 1 || r > 100 || Math.round(r) !== r) err = "반복 수는 1~100 사이 정수로 입력해 주세요.";
        else if (!isFinite(s) || s < 1 || s > 30 || Math.round(s) !== s) err = "세트 수는 1~30 사이 정수로 입력해 주세요.";
        else if (!isFinite(f) || f < 1 || f > 14 || Math.round(f) !== f) err = "주간 빈도는 1~14 사이 정수로 입력해 주세요.";
        setError(vErr, err);
        if (err) {
          vOut.textContent = "—";
          vList.innerHTML = "";
          return;
        }
        var session = w * r * s;
        var weekly = session * f;
        vOut.textContent = fmtNum(weekly, weekly % 1 === 0 ? 0 : 1);
        vList.innerHTML =
          "<li><span>세션 볼륨</span><b>" + fmtNum(session, session % 1 === 0 ? 0 : 1) + " kg</b></li>" +
          "<li><span>주간 총 반복</span><b>" + fmtNum(r * s * f, 0) + " 회</b></li>" +
          "<li><span>주간 총 세트</span><b>" + fmtNum(s * f, 0) + " 세트</b></li>";
      };
      [vW, vR, vS, vF].forEach(function (el) { el.addEventListener("input", calcVol); });
      calcVol();
    }

    /* 카페인 프리워크아웃 */
    var cafW = $("#caf-weight"), cafErr = $("#caf-error"), cafOut = $("#caf-result"), cafList = $("#caf-breakdown");
    if (cafW && cafOut && cafList) {
      var calcCaf = function () {
        var w = parseFloat(cafW.value);
        var err = "";
        if (!isFinite(w) || w < 30 || w > 250) err = "체중은 30~250kg 사이 숫자로 입력해 주세요.";
        setError(cafErr, err);
        if (err) {
          cafOut.textContent = "—";
          cafList.innerHTML = "";
          return;
        }
        var minDose = w * 2, stdLo = w * 3, stdHi = w * 6, highDose = w * 9;
        var cups = function (mg) { return fmtNum(mg / 95, 1); };
        cafOut.textContent = fmtNum(stdLo, 0) + "~" + fmtNum(stdHi, 0);
        cafList.innerHTML =
          "<li><span>최소 유효량 · 2 mg/kg</span><b>" + fmtNum(minDose, 0) + " mg · " + cups(minDose) + "잔</b></li>" +
          "<li><span>표준 범위 · 3~6 mg/kg</span><b>" + fmtNum(stdLo, 0) + "~" + fmtNum(stdHi, 0) + " mg · " + cups(stdLo) + "~" + cups(stdHi) + "잔</b></li>" +
          "<li><span>상한 주의 · 9 mg/kg</span><b>" + fmtNum(highDose, 0) + " mg · " + cups(highDose) + "잔</b></li>" +
          "<li><span>권장 타이밍</span><b>운동 60분 전</b></li>";
      };
      cafW.addEventListener("input", calcCaf);
      calcCaf();
    }
  }

  /* ───────────────────────── 시작 ───────────────────────── */
  function boot() {
    loadData().then(function (data) {
      DATA = data;
      setupMeta();
      setupQuiz();
      setupFilters();
      renderArticles();
      setupModal();
      setupCalculators();
      syncFromHash();
    }).catch(function (err) {
      var grid = $("#card-grid");
      if (grid) {
        grid.innerHTML = '<div class="empty-state"><p><strong>아티클 데이터를 불러오지 못했습니다.</strong></p>' +
          '<p>로컬에서 열었다면 <code>python3 -m http.server</code>로 사이트 폴더를 띄운 뒤 접속해 주세요. (' + esc(err && err.message ? err.message : err) + ")</p></div>";
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
