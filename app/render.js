/* Renders data/*.js category files. Data never contains HTML; all presentation lives here and in style.css. */
(function () {
  "use strict";

  const PT = (window.PT = {
    manifest: [],
    categories: {},
    last: null,
    register(cat) { PT.categories[cat.id] = cat; PT.last = cat; },
  });

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  // ---------- saved state (localStorage; file:// may block it, so every access is guarded) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };
  const settings = Object.assign({ shuffle: false, skipKnown: false, slow: false, autoSpeak: false }, store.get("pt-settings", {}));
  // card key → "known" | "learning"
  const progress = store.get("pt-progress", {});
  const saveProgress = () => store.set("pt-progress", progress);

  // A card's identity: its topic + its Portuguese. Conjugation cards repeat a verb across tenses, so they add the section title.
  function itemKey(topic, s, it) {
    return s.type === "conjugation" ? `${topic}|${s.title || ""}|${it.inf}` : `${topic}|${it.pt}`;
  }
  const ctx = { topic: "" }; // the topic being rendered, for card keys

  // ---------- text helpers ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  // *word* = Portuguese/emphasis, **word** = bold
  function inline(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, '<em class="pt-inline">$1</em>');
  }
  // "Say it" line: a syllable in CAPITALS is the stressed one
  function say(s) {
    if (!s) return "";
    return esc(s)
      .split(/([\s\-\/]+)/)
      .map((tok) => {
        const letters = tok.replace(/[^\p{L}]/gu, "");
        const isCaps = letters && letters === letters.toUpperCase() && letters !== letters.toLowerCase();
        return isCaps ? `<b class="stress">${tok.toLowerCase()}</b>` : tok;
      })
      .join("");
  }

  // ---------- audio (browser text-to-speech, pt-BR) ----------
  let voice = null;
  function pickVoice() {
    const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    const br = vs.filter((v) => /^pt[-_]BR/i.test(v.lang));
    voice = br.find((v) => /natural|online/i.test(v.name)) || br[0] || null;
    document.body.classList.toggle("no-voice", !voice);
  }
  function utter(text) {
    const clean = text.replace(/\s*(\/|→|·)\s*/g, ", ").replace(/\.\.\.|…/g, "").replace(/[*"]/g, "");
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "pt-BR";
    if (voice) u.voice = voice;
    u.rate = settings.slow ? 0.65 : 0.9;
    return u;
  }
  function speak(text) {
    if (!window.speechSynthesis || !text) return;
    speechSynthesis.cancel();
    speechSynthesis.speak(utter(text));
  }
  // Plays every line of a dialogue in order, highlighting the line being spoken.
  function playDialogue(dlg) {
    if (!window.speechSynthesis || !dlg) return;
    speechSynthesis.cancel();
    const lines = $$(".d-line", dlg);
    const clear = () => lines.forEach((l) => l.classList.remove("speaking"));
    lines.forEach((line) => {
      const u = utter(line.dataset.speak);
      u.onstart = () => { clear(); line.classList.add("speaking"); };
      u.onend = u.onerror = () => line.classList.remove("speaking");
      speechSynthesis.speak(u);
    });
  }
  const play = (text) => `<button class="play" type="button" data-speak="${esc(text)}" aria-label="Listen" title="Listen">▶</button>`;
  const speakTarget = (el) => (el.matches("[data-speak]") ? el : $("[data-speak]", el));

  // ---------- section renderers (one per content type) ----------
  const exLine = (ex) =>
    ex ? `<div class="ex"><div class="ex-pt">${inline(ex[0])} ${play(ex[0])}</div><div class="ex-en">${inline(ex[1])}</div></div>` : "";
  const note = (n) => (n ? `<p class="note">${inline(n)}</p>` : "");

  // Opening tag of a gradable card. Its key ties it to saved progress.
  function cardOpen(s, it, cls) {
    const k = itemKey(ctx.topic, s, it);
    const st = progress[k];
    return `<article class="card q${cls ? " " + cls : ""}${st ? " st-" + st : ""}" tabindex="0" data-key="${esc(k)}">`;
  }
  const gradeBar = `
          <div class="grade">
            <button type="button" data-grade="known">Got it <kbd>G</kbd></button>
            <button type="button" data-grade="learning">Still learning <kbd>L</kbd></button>
          </div>`;
  // a revealable row: concept examples, sound words, pattern words
  const rowItem = (cls, w) => `
            <li class="q" tabindex="0"><span class="${cls}-pt">${esc(w.pt)}</span>${play(w.pt)}<span class="say">${say(w.say)}</span><span class="${cls}-en">${inline(w.en)}</span></li>`;

  const R = {
    concept: (s) => `
      <div class="concept">
        ${(s.text || []).map((p) => `<p>${inline(p)}</p>`).join("")}
        ${s.points ? `<ul class="points">${s.points.map((p) => `<li>${inline(p)}</li>`).join("")}</ul>` : ""}
        ${s.examples ? `<ul class="examples">${s.examples.map((e) => rowItem("e", e)).join("")}</ul>` : ""}
      </div>`,

    cards: (s) => `
      <div class="cards">${s.items.map((it) => `
        ${cardOpen(s, it, "")}
          ${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : ""}
          <div class="pt">${inline(it.pt)} ${play(it.pt)}</div>
          <div class="say">${say(it.say)}</div>
          <div class="en">${inline(it.en)}</div>
          ${exLine(it.ex)}
          ${note(it.note)}
          ${gradeBar}
        </article>`).join("")}
      </div>`,

    sounds: (s) => `
      <div class="sounds">${s.items.map((it) => `
        <article class="sound">
          <header><span class="spell">${esc(it.spell)}</span><span class="arrow">→</span><span class="say">${say(it.say)}</span></header>
          <p class="rule">${inline(it.rule)}</p>
          <ul class="words">${(it.words || []).map((w) => rowItem("w", w)).join("")}
          </ul>
          ${note(it.note)}
        </article>`).join("")}
      </div>`,

    table: (s) => `
      <div class="table-wrap"><table>
        <thead><tr>${s.columns.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead>
        <tbody>${s.rows.map((r) => `<tr>${r.map((c, i) => `<td>${(s.sayCols || []).includes(i) ? `<span class="say">${say(c)}</span>` : inline(c)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>`,

    // verb cards: infinitive + the 4 spoken person forms of one tense
    conjugation: (s) => `
      <div class="conjs">${s.verbs.map((v) => `
        ${cardOpen(s, v, "conj")}
          ${v.tag ? `<span class="tag">${esc(v.tag)}</span>` : ""}
          <div class="pt">${inline(v.inf)} ${play(v.inf)}</div>
          <div class="say">${say(v.say)}</div>
          <div class="en">${inline(v.en)}</div>
          <table class="forms">${v.forms.map((f, i) => `
            <tr><th>${esc((s.persons || PERSONS)[i])}</th><td class="f-pt">${esc(f[0])}${play(f[0])}</td><td class="f-say say">${say(f[1])}</td></tr>`).join("")}
          </table>
          ${note(v.note)}
          ${gradeBar}
        </article>`).join("")}
      </div>`,

    // verb list: each verb shows only its irregular forms, labeled in plain English; no forms = regular
    verbs: (s) => `
      <div class="cards">${s.items.map((it) => `
        ${cardOpen(s, it, "verb")}
          ${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : it.forms ? "" : `<span class="tag">regular</span>`}
          <div class="pt">${inline(it.pt)} ${play(it.pt)}</div>
          <div class="say">${say(it.say)}</div>
          <div class="en">${inline(it.en)}</div>
          ${it.forms ? `<ul class="vforms">${it.forms.map((f) => `
            <li><span class="vf-en">${inline(f[0])}</span><span class="f-pt">${esc(f[1])}${play(f[1])}</span><span class="f-say say">${say(f[2])}</span></li>`).join("")}
          </ul>` : ""}
          ${exLine(it.ex)}
          ${note(it.note)}
          ${gradeBar}
        </article>`).join("")}
      </div>`,

    // short exchange: lines of [speaker, pt, en]; the speaker "You" is highlighted.
    // Each line reveals on its own; in Hide Portuguese only your lines are hidden, so you can play your part.
    dialogue: (s) => `
      <article class="card dialogue">
        <div class="d-head"><button class="play-all" type="button" data-play-all>▶ Play all</button></div>${s.lines.map((l) => `
        <div class="d-line q${l[0] === "You" ? " d-you" : ""}" tabindex="0" data-speak="${esc(l[1])}">
          <span class="d-who">${esc(l[0])}</span>
          <div><div class="d-pt">${inline(l[1])}${play(l[1])}</div><div class="d-en">${inline(l[2])}</div></div>
        </div>`).join("")}
      </article>`,

    // word-building patterns: from → to, with example words
    patterns: (s) => `
      <div class="sounds">${s.items.map((it) => `
        <article class="sound pattern">
          <header><span class="spell">${esc(it.from)}</span><span class="arrow">→</span><span class="spell to">${esc(it.to)}</span></header>
          ${it.rule ? `<p class="rule">${inline(it.rule)}</p>` : ""}
          <ul class="words">${(it.words || []).map((w) => rowItem("w", w)).join("")}
          </ul>
          ${note(it.note)}
        </article>`).join("")}
      </div>`,

    tip: (s) => `<aside class="tip">${inline(s.text)}</aside>`,
  };
  const PERSONS = ["eu", "você · ele · ela · a gente", "nós", "vocês · eles · elas"];

  function section(s, i) {
    const body = R[s.type] ? R[s.type](s) : `<p class="error">Unknown section type “${esc(s.type)}”.</p>`;
    return `
      <section class="sec sec-${esc(s.type)}" id="sec-${i}">
        ${s.title ? `<h2>${inline(s.title)}</h2>` : ""}
        ${s.intro ? `<p class="intro">${inline(s.intro)}</p>` : ""}
        ${body}
      </section>`;
  }

  // ---------- pages ----------
  function entries() {
    return PT.manifest.flatMap((g) => g.items.map((it) => ({ ...it, group: g.group })));
  }

  // Menu: collapsible groups → topics → (for the open topic) its sections. Built once; route() updates it.
  function buildNav() {
    $("#nav").innerHTML = `<ul class="menu">${PT.manifest.map((g) => `
      <li class="menu-group">
        <details>
          <summary>${esc(g.group)}</summary>
          <ul class="menu-topics">${g.items.map((it) => it.file
            ? `<li data-id="${esc(it.id)}"><a href="#${esc(it.id)}">${esc(it.title)}</a></li>`
            : `<li data-id="${esc(it.id)}" class="planned"><span title="Not built yet">${esc(it.title)}</span></li>`).join("")}
          </ul>
        </details>
      </li>`).join("")}
    </ul>`;
  }

  function setActive(id, cat) {
    $$("#nav .subnav").forEach((el) => el.remove());
    $$("#nav li.active").forEach((el) => el.classList.remove("active"));
    $(".review-link").classList.toggle("active", id === "review");
    const li = $(`#nav li[data-id="${CSS.escape(id || "")}"]`);
    if (!li) return;
    li.classList.add("active");
    li.closest("details").open = true;
    const titled = cat ? cat.sections.map((s, i) => [s, i]).filter(([s]) => s.title) : [];
    if (titled.length) {
      li.insertAdjacentHTML("beforeend", `<ul class="subnav">${titled.map(([s, i]) =>
        `<li><button type="button" data-jump="sec-${i}">${inline(s.title)}</button></li>`).join("")}</ul>`);
    }
  }

  // Shared finishing steps after #content is replaced.
  function afterRender(keepScroll) {
    if (settings.shuffle) {
      $$("#content .cards, #content .conjs").forEach((box) => {
        const kids = Array.from(box.children);
        for (let i = kids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [kids[i], kids[j]] = [kids[j], kids[i]];
        }
        kids.forEach((k) => box.appendChild(k));
      });
    }
    updateProgress();
    updateReviewCount();
    if (!keepScroll) window.scrollTo(0, 0);
  }

  function renderCategory(cat, entry, keepScroll) {
    ctx.topic = entry.id;
    $("#content").innerHTML = `
      <header class="cat-head">
        <p class="eyebrow">${esc(entry.group)}</p>
        <h1>${inline(cat.title)}</h1>
        ${cat.intro ? `<p class="lead">${inline(cat.intro)}</p>` : ""}
        <p class="progress" id="progress"></p>
      </header>
      ${cat.sections.map(section).join("")}`;
    setActive(entry.id, cat);
    document.title = `${cat.title} · Português`;
    afterRender(keepScroll);
  }

  // Review: every card marked "Still learning", from every topic, grouped by topic.
  async function renderReview(token, keepScroll) {
    setActive("review", null);
    const byTopic = {};
    Object.keys(progress).filter((k) => progress[k] === "learning").forEach((k) => {
      const t = k.split("|")[0];
      (byTopic[t] = byTopic[t] || new Set()).add(k);
    });
    const all = entries();
    const topics = all.filter((e) => e.file && byTopic[e.id]);
    const cats = await Promise.all(topics.map((e) => loadTopic(e).catch(() => null)));
    if (token !== routeSeq) return;

    // Forget saved keys whose topic or card no longer exists, so the count stays honest.
    let pruned = false;
    Object.keys(byTopic).forEach((t) => {
      if (!all.some((e) => e.id === t && e.file)) { byTopic[t].forEach((k) => delete progress[k]); pruned = true; }
    });

    let html = "";
    topics.forEach((e, i) => {
      const cat = cats[i];
      if (!cat) return;
      ctx.topic = e.id;
      const found = new Set();
      const parts = cat.sections.map((s) => {
        const field = s.type === "conjugation" ? "verbs" : s.type === "cards" || s.type === "verbs" ? "items" : null;
        if (!field) return "";
        const hit = s[field].filter((it) => byTopic[e.id].has(itemKey(e.id, s, it)));
        if (!hit.length) return "";
        hit.forEach((it) => found.add(itemKey(e.id, s, it)));
        return `${s.title ? `<p class="review-from">${inline(s.title)}</p>` : ""}${R[s.type]({ ...s, [field]: hit })}`;
      }).join("");
      byTopic[e.id].forEach((k) => { if (!found.has(k)) { delete progress[k]; pruned = true; } });
      if (parts) html += `<section class="sec"><h2><a class="review-topic" href="#${esc(e.id)}">${inline(cat.title)}</a></h2>${parts}</section>`;
    });
    if (pruned) saveProgress();

    $("#content").innerHTML = `
      <header class="cat-head">
        <p class="eyebrow">Practice</p>
        <h1>Review</h1>
        <p class="lead">Every card you've marked <em class="pt-inline">Still learning</em>, from all topics. Mark a card <em class="pt-inline">Got it</em> to take it off this list.</p>
        <p class="progress" id="progress"></p>
      </header>
      ${html || `<p class="empty">Nothing to review yet. Choose <strong>Hide Portuguese</strong> or <strong>Hide English</strong>, reveal a card, and press <strong>Still learning</strong> to add it here.</p>`}`;
    document.title = "Review · Português";
    afterRender(keepScroll);
  }

  function message(text) {
    $("#content").innerHTML = `<p class="empty">${inline(text)}</p>`;
  }

  // Loads a topic's data file once; later calls reuse it.
  const loading = {};
  function loadTopic(entry) {
    if (PT.categories[entry.id]) return Promise.resolve(PT.categories[entry.id]);
    if (!loading[entry.id]) {
      loading[entry.id] = new Promise((resolve, reject) => {
        const tag = document.createElement("script");
        tag.src = "data/" + entry.file;
        tag.onload = () => resolve(PT.categories[entry.id] || null);
        tag.onerror = () => { delete loading[entry.id]; reject(new Error("missing")); };
        document.head.appendChild(tag);
      });
    }
    return loading[entry.id];
  }

  let routeSeq = 0; // a newer route wins if two loads overlap
  function route(keepScroll) {
    const token = ++routeSeq;
    keepScroll = keepScroll === true;
    const all = entries();
    const id = decodeURIComponent(location.hash.slice(1)) || (all.find((e) => e.file) || {}).id;
    if (id === "review") return renderReview(token, keepScroll);
    const entry = all.find((e) => e.id === id);
    setActive(id, null);
    if (!entry) return message("Pick a topic from the menu.");
    if (!entry.file) return message(`**${entry.title}** isn't built yet.`);
    loadTopic(entry).then(
      (cat) => {
        if (token !== routeSeq) return;
        cat ? renderCategory(cat, entry, keepScroll) : message(`Couldn't read *data/${entry.file}*.`);
      },
      () => { if (token === routeSeq) message(`Missing file: *data/${entry.file}*.`); }
    );
  }

  // ---------- progress ----------
  function updateProgress() {
    const el = $("#progress");
    if (!el) return;
    const keys = [...new Set($$("#content .card[data-key]").map((c) => c.dataset.key))];
    if (!keys.length) { el.innerHTML = ""; return; }
    const known = keys.filter((k) => progress[k] === "known").length;
    const learning = keys.filter((k) => progress[k] === "learning").length;
    const pct = (n) => (n / keys.length) * 100 + "%";
    el.innerHTML = `
      <span class="bar" aria-hidden="true"><span class="b-known" style="width:${pct(known)}"></span><span class="b-learning" style="width:${pct(learning)}"></span></span>
      <span><b>${known}</b> of ${keys.length} known${learning ? ` · <b>${learning}</b> still learning` : ""}</span>
      ${known + learning ? `<button type="button" class="link" data-reset>Reset</button>` : ""}`;
  }

  function updateReviewCount() {
    const n = Object.keys(progress).filter((k) => progress[k] === "learning").length;
    $("#review-count").textContent = n ? String(n) : "";
  }

  function grade(card, st) {
    if (!card || !card.dataset.key) return;
    const next = nextQ(card, 1); // before the card can disappear (Skip known)
    const k = card.dataset.key;
    progress[k] = st;
    saveProgress();
    $$(`.card[data-key="${CSS.escape(k)}"]`).forEach((c) => {
      c.classList.remove("st-known", "st-learning", "revealed");
      c.classList.add("st-" + st);
    });
    updateProgress();
    updateReviewCount();
    if (next) focusQ(next);
  }

  function resetPage() {
    const keys = [...new Set($$("#content .card[data-key]").map((c) => c.dataset.key))];
    if (!keys.length || !window.confirm("Clear Got it / Still learning marks for every card on this page?")) return;
    keys.forEach((k) => delete progress[k]);
    saveProgress();
    $$("#content .card[data-key]").forEach((c) => c.classList.remove("st-known", "st-learning"));
    updateProgress();
    updateReviewCount();
  }

  // ---------- self-test mode ----------
  const testing = () => document.body.classList.contains("test-pt") || document.body.classList.contains("test-en");

  function setMode(mode) {
    document.body.classList.remove("test-pt", "test-en");
    if (mode) document.body.classList.add(mode);
    $$(".seg button").forEach((b) => b.classList.toggle("on", b.dataset.mode === mode));
    $$(".revealed").forEach((c) => c.classList.remove("revealed"));
    $("#hint").textContent = mode
      ? "Click or press Space to reveal · G got it · L still learning · arrow keys move · P plays"
      : "Hide a language to test yourself.";
    try { localStorage.setItem("pt-mode", mode); } catch (e) { /* ignore */ }
  }

  function applySettings() {
    $$("[data-opt]").forEach((b) => {
      const on = !!settings[b.dataset.opt];
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    document.body.classList.toggle("skip-known", settings.skipKnown);
  }

  function toggleOpt(name) {
    settings[name] = !settings[name];
    store.set("pt-settings", settings);
    applySettings();
    if (name === "shuffle") route(true); // re-render: shuffled, or back in order
  }

  function toggleReveal(el) {
    const shown = el.classList.toggle("revealed");
    if (shown && settings.autoSpeak && document.body.classList.contains("test-pt")) {
      const t = speakTarget(el);
      if (t) speak(t.dataset.speak);
    }
  }

  // The test units you can move between: visible, and (in Hide Portuguese) not other speakers' dialogue lines.
  function qs() {
    const tp = document.body.classList.contains("test-pt");
    return $$("#content .q").filter((el) => el.offsetParent !== null && !(tp && el.classList.contains("d-line") && !el.classList.contains("d-you")));
  }
  function nextQ(el, dir) {
    const list = qs();
    const i = list.indexOf(el);
    return i < 0 ? null : list[i + dir] || null;
  }
  function focusQ(el) {
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    const playAll = t.closest("[data-play-all]");
    if (playAll) return playDialogue(playAll.closest(".dialogue"));
    const playBtn = t.closest(".play");
    if (playBtn) return speak(playBtn.dataset.speak);
    const modeBtn = t.closest("[data-mode]");
    if (modeBtn) return setMode(modeBtn.dataset.mode);
    const opt = t.closest("[data-opt]");
    if (opt) return toggleOpt(opt.dataset.opt);
    const gradeBtn = t.closest("[data-grade]");
    if (gradeBtn) return grade(gradeBtn.closest(".card"), gradeBtn.dataset.grade);
    if (t.closest("[data-reset]")) return resetPage();
    const jump = t.closest("[data-jump]");
    if (jump) return document.getElementById(jump.dataset.jump).scrollIntoView({ behavior: "smooth", block: "start" });
    const q = t.closest(".q");
    if (q && testing()) toggleReveal(q);
  });

  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const active = document.activeElement;
    const q = active && active.classList && active.classList.contains("q") ? active : null;
    if (!q) {
      // Nothing focused yet: → starts at the first card on screen.
      if (e.key === "ArrowRight" && testing() && (!active || active === document.body)) {
        const first = qs().find((el) => el.getBoundingClientRect().bottom > 80);
        if (first) { e.preventDefault(); focusQ(first); }
      }
      return;
    }
    const key = e.key;
    if (key === "Enter" || key === " ") {
      if (testing()) { e.preventDefault(); toggleReveal(q); }
    } else if (key === "ArrowRight" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowUp") {
      const n = nextQ(q, key === "ArrowRight" || key === "ArrowDown" ? 1 : -1);
      if (n) { e.preventDefault(); focusQ(n); }
    } else if (key === "p" || key === "P") {
      const t = speakTarget(q);
      if (t) speak(t.dataset.speak);
    } else if (testing() && q.dataset.key && /^[gGlL]$/.test(key)) {
      e.preventDefault();
      grade(q, key.toLowerCase() === "g" ? "known" : "learning");
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    let mode = "";
    try { mode = localStorage.getItem("pt-mode") || ""; } catch (e) { /* ignore */ }
    setMode(["test-pt", "test-en"].includes(mode) ? mode : "");
    applySettings();
    buildNav();
    if (window.speechSynthesis) {
      pickVoice();
      speechSynthesis.onvoiceschanged = pickVoice;
    } else {
      document.body.classList.add("no-voice");
    }
    // Voices load late in some browsers; only explain a missing voice once they've had time to arrive.
    setTimeout(() => document.body.classList.add("voice-checked"), 1500);
    route();
  });
  window.addEventListener("hashchange", () => route());
})();
