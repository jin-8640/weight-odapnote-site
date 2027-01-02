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
  function kgText(v) { return fmtNum(v, v % 1 === 0 ? 0 : 1); }
  function round25(v) { return Math.round(v / 2.5) * 2.5; }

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

  /* ───────────────────────── 근거 배지 (실제 수록 논문 필드만 사용) ───────────────────────── */
  function evidenceInfo(a) {
    var papers = a.papers || [];
    var pubmed = 0, pmc = 0, doi = 0, linked = 0, links = [];
    papers.forEach(function (p) {
      var url = String(p.url || "").trim();
      if (!url) return;
      linked += 1;
      var m, label = "원문", id = String(p.id || "");
      if ((m = /pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/.exec(url))) {
        pubmed += 1; label = "PubMed"; id = "PMID " + m[1];
      } else if ((m = /pmc\.ncbi\.nlm\.nih\.gov\/articles\/(PMC\d+)/.exec(url))) {
        pmc += 1; label = "PMC"; id = m[1];
      } else if ((m = /doi\.org\/(.+)$/.exec(url))) {
        doi += 1; label = "DOI"; id = m[1];
      }
      links.push({ href: url, label: label, id: id, cite: p.cite || "" });
    });
    var textParts = [a.title, a.dek, a.verdictNote].concat(a.conclusions || [], a.limits || []);
    papers.forEach(function (p) { textParts.push([p.journal, p.cite, p.id].join(" ")); });
    var text = textParts.join(" ");
    var hasMetaPaper = papers.some(function (p) {
      return /메타분석|SRMA|체계적 문헌고찰/.test(String(p.journal || "") + " " + String(p.cite || ""));
    });
    return {
      total: Number(a.paperCount) || papers.length,
      listed: papers.length,
      linked: linked,
      pubmed: pubmed,
      pmc: pmc,
      doi: doi,
      links: links,
      hasMeta: hasMetaPaper || /메타분석|메타 분석|SRMA|체계적 문헌고찰/.test(text),
      hasRCT: /무작위|RCT|randomi[sz]ed/i.test(text)
    };
  }

  function evidenceChipsHTML(ev) {
    var out = ['<span class="ev-chip">근거 논문 ' + ev.total + "편</span>"];
    if (ev.hasMeta) out.push('<span class="ev-chip ev-chip--meta">메타분석·체계적 고찰</span>');
    if (ev.hasRCT) out.push('<span class="ev-chip ev-chip--rct">무작위 시험</span>');
    if (ev.linked) out.push('<span class="ev-chip ev-chip--link">무료 원문 ' + ev.linked + "편</span>");
    return out.join("");
  }

  function evidenceBoxHTML(ev) {
    var links = ev.links.map(function (l) {
      return '<a class="ev-link" href="' + esc(l.href) + '" target="_blank" rel="noopener noreferrer">' +
        esc(l.label) + (l.id ? " · " + esc(l.id) : "") + ' <span aria-hidden="true">↗</span></a>';
    }).join("");
    return '<section class="ev-box" aria-label="근거 정보">' +
      '<p class="ev-box-title">근거 정보 — 아티클에 수록된 논문 필드 기준</p>' +
      '<div class="ev-row">' + evidenceChipsHTML(ev) + "</div>" +
      (links ? '<div class="ev-links" aria-label="무료 원문 링크">' + links + "</div>" : "") +
      '<p class="ev-box-note">' + (ev.linked
        ? "확인된 PubMed·PMC·DOI 무료 원문 " + ev.linked + "편을 바로 연결합니다."
        : "이 아티클에 수록된 원문 링크는 아직 없습니다.") +
      " 근거 유형 표시는 아티클 본문과 논문 정보에 적힌 연구 설명에서만 찾아 붙였습니다.</p>" +
    "</section>";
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
        '<div class="ev-row">' + evidenceChipsHTML(evidenceInfo(a)) + "</div>" +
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

      evidenceBoxHTML(evidenceInfo(a)) +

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
    /* 1RM + 50~95% 퍼센트 표 + 워밍업 램프업 */
    var rmW = $("#rm-weight"), rmR = $("#rm-reps"), rmErr = $("#rm-error"),
        rmOut = $("#rm-result"), rmBody = $("#rm-table-body"), rmPctBody = $("#rm-pct-body");
    var wuTop = $("#wu-top"), wuList = $("#wu-list"), wuErr = $("#wu-error"), wuFromRm = $("#wu-from-rm");
    var estOneRM = null;
    if (rmW && rmR && rmOut && rmBody) {
      var calcRM = function () {
        var w = parseFloat(rmW.value), r = parseFloat(rmR.value);
        var err = "";
        if (!isFinite(w) || w < 1 || w > 500) err = "중량은 1~500kg 사이 숫자로 입력해 주세요.";
        else if (!isFinite(r) || r < 1 || r > 15 || Math.round(r) !== r) err = "반복 수는 1~15 사이 정수로 입력해 주세요.";
        setError(rmErr, err);
        if (err) {
          estOneRM = null;
          rmOut.textContent = "—";
          rmBody.innerHTML = "";
          if (rmPctBody) rmPctBody.innerHTML = "";
          return;
        }
        var oneRM = r === 1 ? w : w * (1 + r / 30);
        estOneRM = oneRM;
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
        if (rmPctBody) {
          var pcts = [50, 55, 60, 65, 70, 75, 80, 85, 90, 95];
          var cells = pcts.map(function (p) { return { pct: p, w: round25(oneRM * p / 100) }; });
          var html = "";
          for (var i = 0; i < 5; i++) {
            var left = cells[i], right = cells[i + 5];
            html += "<tr><td>" + left.pct + "%</td><td>" + kgText(left.w) + " kg</td>" +
              "<td>" + right.pct + "%</td><td>" + kgText(right.w) + " kg</td></tr>";
          }
          rmPctBody.innerHTML = html;
        }
      };
      rmW.addEventListener("input", calcRM);
      rmR.addEventListener("input", calcRM);
      calcRM();
    }

    if (wuTop && wuList) {
      var renderWarmup = function () {
        var top = parseFloat(wuTop.value);
        var err = "";
        if (!isFinite(top) || top < 20 || top > 500) err = "탑세트 중량은 빈 바 20kg 이상, 500kg 이하로 입력해 주세요.";
        setError(wuErr, err);
        if (err) { wuList.innerHTML = ""; return; }
        var steps = [
          { tag: "빈 바", kg: 20, reps: 10, cls: "wu-step-bar", bar: true },
          { tag: "40%", kg: round25(top * 0.40), reps: 5, cls: "" },
          { tag: "60%", kg: round25(top * 0.60), reps: 3, cls: "" },
          { tag: "75%", kg: round25(top * 0.75), reps: 2, cls: "" },
          { tag: "85%", kg: round25(top * 0.85), reps: 1, cls: "" }
        ];
        steps.forEach(function (st, i) { if (i > 0) st.kg = Math.min(top, Math.max(20, st.kg)); });
        wuList.innerHTML = steps.map(function (st) {
          return '<li class="' + st.cls + '"><span><span class="wu-step-tag">' + st.tag + "</span>" + st.reps + "회</span><b>" +
            kgText(st.kg) + " kg</b></li>";
        }).join("") +
          '<li class="wu-step-top"><span><span class="wu-step-tag">탑세트</span>목표 반복</span><b>' + kgText(top) + " kg</b></li>";
      };
      wuTop.addEventListener("input", renderWarmup);
      if (wuFromRm) {
        wuFromRm.addEventListener("click", function () {
          if (estOneRM == null || !isFinite(estOneRM)) return;
          wuTop.value = String(round25(estOneRM));
          renderWarmup();
        });
      }
      renderWarmup();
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

  /* ───────────────────────── RPE·RIR → 추정 1RM (RTS RPE 표) ───────────────────────── */
  var RPE_KEYS = ["10", "9.5", "9", "8.5", "8", "7.5", "7", "6.5", "6"];
  var RPE_CHART = {
    "10": [100.0, 95.5, 92.2, 89.2, 86.3, 83.7, 81.1, 78.6, 76.2, 73.9, 70.7, 68.0],
    "9.5": [97.8, 93.9, 90.7, 87.8, 85.0, 82.4, 79.9, 77.4, 75.1, 72.3, 69.4, 66.7],
    "9": [95.5, 92.2, 89.2, 86.3, 83.7, 81.1, 78.6, 76.2, 73.9, 70.7, 68.0, 65.3],
    "8.5": [93.9, 90.7, 87.8, 85.0, 82.4, 79.9, 77.4, 75.1, 72.3, 69.4, 66.7, 64.0],
    "8": [92.2, 89.2, 86.3, 83.7, 81.1, 78.6, 76.2, 73.9, 70.7, 68.0, 65.3, 62.6],
    "7.5": [90.7, 87.8, 85.0, 82.4, 79.9, 77.4, 75.1, 72.3, 69.4, 66.7, 64.0, 61.3],
    "7": [89.2, 86.3, 83.7, 81.1, 78.6, 76.2, 73.9, 70.7, 68.0, 65.3, 62.6, 59.9],
    "6.5": [87.8, 85.0, 82.4, 79.9, 77.4, 75.1, 72.3, 69.4, 66.7, 64.0, 61.3, 58.6],
    "6": [86.3, 83.7, 81.1, 78.6, 76.2, 73.9, 70.7, 68.0, 65.3, 62.6, 59.9, 57.4]
  };
  function rpeKey(rpe) {
    var s = String(Math.round(rpe * 2) / 2);
    return s;
  }
  function rpePct(rpe, reps) {
    var row = RPE_CHART[rpeKey(rpe)];
    var r = Math.round(reps);
    if (!row || r < 1 || r > 12 || Math.abs(reps - r) > 0.0001) return null;
    return row[r - 1];
  }

  function setupRPE() {
    var wEl = $("#rpe-weight"), rEl = $("#rpe-reps"), rpeEl = $("#rpe-rpe"), rirEl = $("#rpe-rir");
    var errEl = $("#rpe-error"), outEl = $("#rpe-result"), basisEl = $("#rpe-basis");
    var loadBody = $("#rpe-load-body"), chartTable = $("#rpe-chart-table");
    if (!wEl || !rEl || !rpeEl || !rirEl || !outEl || !loadBody) return;

    function rpeToRir(rpe) { return String(Math.max(0, Math.min(4, Math.round((10 - rpe) * 2) / 2))); }
    function rirToRpe(rir) { return Math.max(6, Math.min(10, Math.round((10 - rir) * 2) / 2)).toFixed(1); }

    function renderChart(curReps, curRpe, oneRM) {
      if (!chartTable) return;
      var head = '<thead><tr><th scope="col">RPE＼반복</th>';
      for (var c = 1; c <= 12; c++) head += '<th scope="col">' + c + "</th>";
      head += "</tr></thead>";
      var body = "";
      RPE_KEYS.forEach(function (key) {
        body += '<tr><th scope="row">' + Number(key).toFixed(1) + "</th>";
        RPE_CHART[key].forEach(function (pct, i) {
          var reps = i + 1;
          var isCur = curRpe != null && oneRM != null && Math.abs(Number(key) - curRpe) < 0.001 && reps === curReps;
          body += "<td" + (isCur ? ' class="is-cell"' : "") + ">" + pct.toFixed(1) + "</td>";
        });
        body += "</tr>";
      });
      chartTable.innerHTML = head + "<tbody>" + body + "</tbody>";
    }

    function syncFromRpe() { rirEl.value = rpeToRir(parseFloat(rpeEl.value)); }
    function syncFromRir() { rpeEl.value = rirToRpe(parseFloat(rirEl.value)); }

    function calc() {
      var w = parseFloat(wEl.value), reps = parseFloat(rEl.value), rpe = parseFloat(rpeEl.value);
      var err = "";
      if (!isFinite(w) || w < 1 || w > 500) err = "중량은 1~500kg 사이 숫자로 입력해 주세요.";
      else if (!isFinite(reps) || reps < 1 || reps > 12 || Math.round(reps) !== reps) err = "반복 수는 1~12 사이 정수로 입력해 주세요.";
      else if (!isFinite(rpe)) err = "RPE를 골라 주세요.";
      setError(errEl, err);
      if (err) {
        outEl.textContent = "—";
        if (basisEl) basisEl.textContent = "추정 1RM";
        loadBody.innerHTML = "";
        renderChart(null, null, null);
        return;
      }
      var pct = rpePct(rpe, reps);
      var oneRM = w / (pct / 100);
      outEl.textContent = fmtNum(oneRM, 1);
      if (basisEl) basisEl.textContent = "추정 1RM · " + reps + "회 @ RPE " + rpe.toFixed(1) + " = " + pct.toFixed(1) + "% 기준";
      var targetReps = [12, 10, 8, 6, 5, 3, 1];
      var colRpes = [10, 9, 8, 7, 6];
      loadBody.innerHTML = targetReps.map(function (tr) {
        var cells = colRpes.map(function (cr) {
          var p = rpePct(cr, tr);
          var isCur = (tr === reps && Math.abs(cr - rpe) < 0.001);
          var kg = p == null ? null : round25(oneRM * p / 100);
          return "<td" + (isCur ? ' class="is-cell"' : "") + ">" + (kg == null ? "—" : kgText(kg) + " kg") + "</td>";
        }).join("");
        return '<tr><th scope="row">' + tr + "회</th>" + cells + "</tr>";
      }).join("");
      renderChart(reps, rpe, oneRM);
    }

    rpeEl.addEventListener("change", function () { syncFromRpe(); calc(); });
    rirEl.addEventListener("change", function () { syncFromRir(); calc(); });
    wEl.addEventListener("input", calc);
    rEl.addEventListener("input", calc);
    syncFromRpe();
    calc();
  }

  /* ───────────────────────── TDEE · 탄단지(매크로) 계산기 ───────────────────────── */
  function setupTDEE() {
    var sexEl = $("#tdee-sex"), ageEl = $("#tdee-age"), hEl = $("#tdee-height"), wEl = $("#tdee-weight"), actEl = $("#tdee-activity");
    var errEl = $("#tdee-error"), bmrList = $("#tdee-bmr-list"), scenBox = $("#tdee-scenarios");
    if (!sexEl || !ageEl || !hEl || !wEl || !actEl || !scenBox || !bmrList) return;

    function render() {
      var age = parseFloat(ageEl.value), h = parseFloat(hEl.value), w = parseFloat(wEl.value), act = parseFloat(actEl.value);
      var err = "";
      if (!isFinite(age) || age < 14 || age > 90 || Math.round(age) !== age) err = "나이는 14~90세 사이 정수로 입력해 주세요.";
      else if (!isFinite(h) || h < 120 || h > 230) err = "키는 120~230cm 사이 숫자로 입력해 주세요.";
      else if (!isFinite(w) || w < 30 || w > 250) err = "체중은 30~250kg 사이 숫자로 입력해 주세요.";
      else if (!isFinite(act)) err = "활동 계수를 골라 주세요.";
      setError(errEl, err);
      if (err) { bmrList.innerHTML = ""; scenBox.innerHTML = ""; return; }

      var bmr = 10 * w + 6.25 * h - 5 * age + (sexEl.value === "female" ? -161 : 5);
      var tdee = bmr * act;
      bmrList.innerHTML =
        "<li><span>기초대사량 BMR · Mifflin-St Jeor</span><b>" + fmtNum(bmr, 0) + " kcal</b></li>" +
        "<li><span>활동 계수</span><b>× " + act + "</b></li>" +
        "<li><span>유지 TDEE · BMR × 활동 계수</span><b>" + fmtNum(tdee, 0) + " kcal</b></li>";

      var scenarios = [
        { id: "cut", name: "감량", delta: -400, tag: "−400 kcal" },
        { id: "maintain", name: "유지", delta: 0, tag: "±0 kcal" },
        { id: "bulk", name: "증량", delta: 250, tag: "+250 kcal" }
      ];
      scenBox.innerHTML = scenarios.map(function (sc) {
        var kcal = Math.max(0, tdee + sc.delta);
        var proBase = w * 1.8, proLo = w * 1.6, proHi = w * 2.2;
        var pKcal = proBase * 4;
        var fKcal = kcal * 0.25, fatG = fKcal / 9;
        var fatLo = kcal * 0.20 / 9, fatHi = kcal * 0.30 / 9;
        var cKcal = Math.max(0, kcal - pKcal - fKcal), carbG = cKcal / 4;
        var pPct = kcal > 0 ? pKcal / kcal * 100 : 0;
        var fPct = kcal > 0 ? fKcal / kcal * 100 : 0;
        var cPct = kcal > 0 ? cKcal / kcal * 100 : 0;
        return '<div class="tdee-card" data-scenario="' + sc.id + '">' +
          '<div class="tdee-card-head"><span class="tdee-name">' + sc.name + " <small>" + sc.tag + "</small></span>" +
          '<span class="tdee-kcal">' + fmtNum(kcal, 0) + "<small>kcal</small></span></div>" +
          '<div class="macro-bar" aria-hidden="true">' +
            '<span class="macro-seg macro-p" style="width:' + pPct.toFixed(1) + '%"></span>' +
            '<span class="macro-seg macro-f" style="width:' + fPct.toFixed(1) + '%"></span>' +
            '<span class="macro-seg macro-c" style="width:' + cPct.toFixed(1) + '%"></span>' +
          "</div>" +
          '<ul class="macro-list">' +
            "<li>단백질 <b>" + fmtNum(proBase, 0) + " g</b> (" + Math.round(pPct) + "%)</li>" +
            "<li>지방 <b>" + fmtNum(fatG, 0) + " g</b> (" + Math.round(fPct) + "%)</li>" +
            "<li>탄수화물 <b>" + fmtNum(carbG, 0) + " g</b> (" + Math.round(cPct) + "%)</li>" +
          "</ul>" +
          '<p class="macro-range">범위: 단백질 ' + fmtNum(proLo, 0) + "~" + fmtNum(proHi, 0) + " g (1.6~2.2 g/kg) · 지방 " +
            fmtNum(fatLo, 0) + "~" + fmtNum(fatHi, 0) + " g (20~30%)</p>" +
        "</div>";
      }).join("");
    }

    [ageEl, hEl, wEl].forEach(function (el) { el.addEventListener("input", render); });
    sexEl.addEventListener("change", render);
    actEl.addEventListener("change", render);
    render();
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
      setupRPE();
      setupTDEE();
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
