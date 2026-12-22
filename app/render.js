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
  function speak(text) {
    if (!window.speechSynthesis) return;
    const clean = text.replace(/\s*(\/|→|·)\s*/g, ", ").replace(/\.\.\.|…/g, "").replace(/[*"]/g, "");
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "pt-BR";
    if (voice) u.voice = voice;
    u.rate = 0.9;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  const play = (text) => `<button class="play" type="button" data-speak="${esc(text)}" aria-label="Listen" title="Listen">▶</button>`;

  // ---------- section renderers (one per content type) ----------
  const exLine = (ex) =>
    ex ? `<div class="ex"><div class="ex-pt">${inline(ex[0])} ${play(ex[0])}</div><div class="ex-en">${inline(ex[1])}</div></div>` : "";
  const note = (n) => (n ? `<p class="note">${inline(n)}</p>` : "");

  const R = {
    concept: (s) => `
      <div class="concept">
        ${(s.text || []).map((p) => `<p>${inline(p)}</p>`).join("")}
        ${s.points ? `<ul class="points">${s.points.map((p) => `<li>${inline(p)}</li>`).join("")}</ul>` : ""}
        ${s.examples ? `<ul class="examples">${s.examples.map((e) => `
          <li><span class="e-pt">${esc(e.pt)}</span>${play(e.pt)}<span class="say">${say(e.say)}</span><span class="e-en">${inline(e.en)}</span></li>`).join("")}</ul>` : ""}
      </div>`,

    cards: (s) => `
      <div class="cards">${s.items.map((it) => `
        <article class="card" tabindex="0">
          ${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : ""}
          <div class="pt">${inline(it.pt)} ${play(it.pt)}</div>
          <div class="say">${say(it.say)}</div>
          <div class="en">${inline(it.en)}</div>
          ${exLine(it.ex)}
          ${note(it.note)}
        </article>`).join("")}
      </div>`,

    sounds: (s) => `
      <div class="sounds">${s.items.map((it) => `
        <article class="sound">
          <header><span class="spell">${esc(it.spell)}</span><span class="arrow">→</span><span class="say">${say(it.say)}</span></header>
          <p class="rule">${inline(it.rule)}</p>
          <ul class="words">${(it.words || []).map((w) => `
            <li><span class="w-pt">${esc(w.pt)}</span>${play(w.pt)}<span class="say">${say(w.say)}</span><span class="w-en">${inline(w.en)}</span></li>`).join("")}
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
        <article class="card conj" tabindex="0">
          ${v.tag ? `<span class="tag">${esc(v.tag)}</span>` : ""}
          <div class="pt">${inline(v.inf)} ${play(v.inf)}</div>
          <div class="say">${say(v.say)}</div>
          <div class="en">${inline(v.en)}</div>
          <table class="forms">${v.forms.map((f, i) => `
            <tr><th>${esc((s.persons || PERSONS)[i])}</th><td class="f-pt">${esc(f[0])}${play(f[0])}</td><td class="f-say say">${say(f[1])}</td></tr>`).join("")}
          </table>
          ${note(v.note)}
        </article>`).join("")}
      </div>`,

    // verb list: each verb shows only its irregular forms, labeled in plain English; no forms = regular
    verbs: (s) => `
      <div class="cards">${s.items.map((it) => `
        <article class="card verb" tabindex="0">
          ${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : it.forms ? "" : `<span class="tag">regular</span>`}
          <div class="pt">${inline(it.pt)} ${play(it.pt)}</div>
          <div class="say">${say(it.say)}</div>
          <div class="en">${inline(it.en)}</div>
          ${it.forms ? `<ul class="vforms">${it.forms.map((f) => `
            <li><span class="vf-en">${inline(f[0])}</span><span class="f-pt">${esc(f[1])}${play(f[1])}</span><span class="f-say say">${say(f[2])}</span></li>`).join("")}
          </ul>` : ""}
          ${exLine(it.ex)}
          ${note(it.note)}
        </article>`).join("")}
      </div>`,

    // short exchange: lines of [speaker, pt, en]; the speaker "You" is highlighted
    dialogue: (s) => `
      <article class="card dialogue" tabindex="0">${s.lines.map((l) => `
        <div class="d-line${l[0] === "You" ? " d-you" : ""}">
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
          <ul class="words">${(it.words || []).map((w) => `
            <li><span class="w-pt">${esc(w.pt)}</span>${play(w.pt)}<span class="say">${say(w.say)}</span><span class="w-en">${inline(w.en)}</span></li>`).join("")}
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

  function renderCategory(cat, entry) {
    $("#content").innerHTML = `
      <header class="cat-head">
        <p class="eyebrow">${esc(entry.group)}</p>
        <h1>${inline(cat.title)}</h1>
        ${cat.intro ? `<p class="lead">${inline(cat.intro)}</p>` : ""}
      </header>
      ${cat.sections.map(section).join("")}`;
    setActive(entry.id, cat);
    document.title = `${cat.title} · Português`;
    window.scrollTo(0, 0);
  }

  function message(text) {
    $("#content").innerHTML = `<p class="empty">${inline(text)}</p>`;
  }

  function route() {
    const all = entries();
    const id = decodeURIComponent(location.hash.slice(1)) || (all.find((e) => e.file) || {}).id;
    const entry = all.find((e) => e.id === id);
    setActive(id, null);
    if (!entry) return message("Pick a topic from the menu.");
    if (!entry.file) return message(`**${entry.title}** isn't built yet.`);
    if (PT.categories[id]) return renderCategory(PT.categories[id], entry);

    const tag = document.createElement("script");
    tag.src = "data/" + entry.file;
    tag.onload = () => {
      const cat = PT.categories[id] || PT.last;
      cat ? renderCategory(cat, entry) : message(`Couldn't read *data/${entry.file}*.`);
    };
    tag.onerror = () => message(`Missing file: *data/${entry.file}*.`);
    document.head.appendChild(tag);
  }

  // ---------- self-test mode ----------
  function setMode(mode) {
    document.body.classList.remove("test-pt", "test-en");
    if (mode) document.body.classList.add(mode);
    $$(".seg button").forEach((b) => b.classList.toggle("on", b.dataset.mode === mode));
    $$(".card.revealed").forEach((c) => c.classList.remove("revealed"));
    try { localStorage.setItem("pt-mode", mode); } catch (e) { /* file:// may block storage */ }
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    const playBtn = t.closest(".play");
    if (playBtn) return speak(playBtn.dataset.speak);
    const modeBtn = t.closest("[data-mode]");
    if (modeBtn) return setMode(modeBtn.dataset.mode);
    const jump = t.closest("[data-jump]");
    if (jump) return document.getElementById(jump.dataset.jump).scrollIntoView({ behavior: "smooth", block: "start" });
    const card = t.closest(".card");
    if (card && (document.body.classList.contains("test-pt") || document.body.classList.contains("test-en"))) {
      card.classList.toggle("revealed");
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    let mode = "";
    try { mode = localStorage.getItem("pt-mode") || ""; } catch (e) { /* ignore */ }
    setMode(mode);
    buildNav();
    if (window.speechSynthesis) {
      pickVoice();
      speechSynthesis.onvoiceschanged = pickVoice;
    } else {
      document.body.classList.add("no-voice");
    }
    route();
  });
  window.addEventListener("hashchange", route);
})();
