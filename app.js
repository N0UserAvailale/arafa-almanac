/* =====================================================================
   THE ARAFA ALMANAC — SITE LOGIC
   You normally don't need to edit this file. Content lives in
   data.js, photos.js and horizn-timeline.js.
   ===================================================================== */
{
const D = window.ALMANAC || {};
const PHOTOS = window.PHOTOS || {};
const SLOTS = window.PHOTO_SLOTS || {};
const GALLERY = window.GALLERY || [];
const EVENTS = window.HORIZN_EVENTS || [];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
const isPending = t => !t || /^PENDING/i.test(String(t));
const TODO = '<span class="todo">to be added</span>';
const pendingText = (t, fallback = "Details coming soon.") => isPending(t) ? `<span class="pending">${esc(fallback)}</span>${TODO}` : esc(t);

/* ---------- dates (local, never UTC) ---------- */
const parseDate = s => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const today = (() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); })();
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MON = MONTHS.map(m => m.slice(0, 3));
const fmtDay = d => `${d.getDate()} ${MON[d.getMonth()]}`;
const fmtFull = d => `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;
function fmtRange(ev) {
  const a = parseDate(ev.start), b = parseDate(ev.end);
  const pre = ev.approx ? "≈ " : "";
  if (!b || +a === +b) return pre + fmtDay(a);
  if (a.getFullYear() !== b.getFullYear()) return `${pre}${fmtFull(a)} – ${fmtFull(b)}`;
  return `${pre}${fmtDay(a)} – ${fmtDay(b)}`;
}

/* ---------- simple text bindings ---------- */
$$("[data-bind]").forEach(el => { const v = get(D, el.dataset.bind); if (v != null) el.textContent = v; });
$$("[data-bind-pending]").forEach(el => { const v = get(D, el.dataset.bindPending); if (isPending(v)) el.innerHTML = `More about my personality is on its way.${TODO}`; else { el.textContent = v; el.classList.remove("pending-text"); } });

/* =====================================================================
   PHOTOS — every image goes through here
   ===================================================================== */
const lightboxList = [];
function photoHTML(id, extra = {}) {
  const p = PHOTOS[id] || {};
  const real = p.enabled !== false && p.src;
  const aspect = extra.aspect || p.aspect || "4/3";
  const cap = extra.caption !== undefined ? extra.caption : p.caption;
  const inner = real
    ? `<img src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy" style="object-position:${esc(p.position || "center center")}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'placeholder',innerHTML:'<div class=pl-in><b>Photo missing</b><span>check the file name in photos.js</span></div>'}))">`
    : `<div class="placeholder" role="img" aria-label="${esc((p.alt || "Photo") + " (coming soon)")}"><div class="pl-in"><b>Photo coming soon</b><span>${esc(p.caption || "space reserved")}</span></div></div>`;
  return `<div class="frame"><div class="crop" style="aspect-ratio:${esc(aspect)}">${inner}</div>${cap && (real || extra.showCapOnPlaceholder) ? `<figcaption>${esc(cap)}</figcaption>` : ""}</div>`;
}
function renderFigure(fig, id, extra = {}) {
  const p = PHOTOS[id];
  if (!p) { fig.remove(); return; }
  const real = p.enabled !== false && p.src;
  fig.className = `${fig.className} f-${p.frame || "polaroid"}`.trim();
  if (p.rotate && !extra.noRotate) fig.style.transform = `rotate(${Number(p.rotate) || 0}deg)`;
  if (p.size && !fig.style.width && extra.useSize) fig.style.maxWidth = { s: "240px", m: "360px", l: "520px" }[p.size] || "";
  fig.innerHTML = photoHTML(id, extra);
  if (real) {
    fig.classList.add("clickable");
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", `Enlarge photo: ${p.alt || p.caption || ""}`);
    if (!lightboxList.includes(id)) lightboxList.push(id);
    const open = () => openLightbox(id);
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  }
}
$$("[data-slot]").forEach(fig => renderFigure(fig, SLOTS[fig.dataset.slot]));

/* ---------- lightbox ---------- */
const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let lbIndex = 0, lbReturn = null;
function showLb(i) {
  lbIndex = (i + lightboxList.length) % lightboxList.length;
  const p = PHOTOS[lightboxList[lbIndex]];
  lbImg.src = p.src; lbImg.alt = p.alt || "";
  lbCap.innerHTML = `${esc(p.caption || "")}${p.description ? `<small>${esc(p.description)}</small>` : ""}`;
}
function openLightbox(id) { lbReturn = document.activeElement; showLb(lightboxList.indexOf(id)); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus(); }
function closeLightbox() { lb.hidden = true; document.body.style.overflow = ""; if (lbReturn) lbReturn.focus(); }
$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => showLb(lbIndex - 1));
$("#lbNext").addEventListener("click", () => showLb(lbIndex + 1));
lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showLb(lbIndex - 1);
  if (e.key === "ArrowRight") showLb(lbIndex + 1);
});

/* =====================================================================
   THE TIGER (decorative doodle mascot, googly eyes follow the cursor)
   ===================================================================== */
function tigerSVG(mood) {
  const sweat = mood === "sweating"
    ? `<path d="M83 22c4 7 6 11 6 14a6 6 0 0 1-12 0c0-3 2-7 6-14z" fill="#8fd3ff" stroke="#231f1c" stroke-width="2"/><path d="M14 40c3 5 4 8 4 10a4 4 0 0 1-8 0c0-2 1-5 4-10z" fill="#8fd3ff" stroke="#231f1c" stroke-width="2"/>`
    : "";
  const mouth = mood === "sweating"
    ? `<path d="M41 74q9-6 18 0" fill="none" stroke="#231f1c" stroke-width="3" stroke-linecap="round"/>`
    : `<path d="M40 70q10 9 20 0" fill="none" stroke="#231f1c" stroke-width="3" stroke-linecap="round"/>`;
  const paw = mood === "wave" ? `<g class="paw"><ellipse cx="90" cy="78" rx="9" ry="11" fill="#f26b1d" stroke="#231f1c" stroke-width="2.5"/><path d="M86 72v6M90 71v7M94 72v6" stroke="#231f1c" stroke-width="2"/></g>` : "";
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M18 30 L14 8 L36 20Z M82 30 L86 8 L64 20Z" fill="#f26b1d" stroke="#231f1c" stroke-width="3" stroke-linejoin="round"/>
    <path d="M20 26 L18 14 L30 21Z M80 26 L82 14 L70 21Z" fill="#fffaf0"/>
    <ellipse cx="50" cy="54" rx="38" ry="35" fill="#f26b1d" stroke="#231f1c" stroke-width="3"/>
    <path d="M50 20v10M42 22l2 8M58 22l-2 8M13 48h9M14 58h8M87 48h-9M86 58h-8" stroke="#231f1c" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="50" cy="70" rx="20" ry="15" fill="#fffaf0" stroke="#231f1c" stroke-width="2"/>
    <path d="M45 61h10l-5 5z" fill="#231f1c"/>
    ${mouth}
    <g class="eye"><circle cx="36" cy="46" r="10" fill="#fff" stroke="#231f1c" stroke-width="2.5"/><circle class="pupil" cx="36" cy="46" r="4.5" fill="#231f1c"/></g>
    <g class="eye"><circle cx="64" cy="46" r="10" fill="#fff" stroke="#231f1c" stroke-width="2.5"/><circle class="pupil" cx="64" cy="46" r="4.5" fill="#231f1c"/></g>
    ${sweat}${paw}
  </svg>`;
}
$$("[data-tiger]").forEach(el => { el.innerHTML = tigerSVG(el.dataset.tiger); });
let eyeRaf = 0;
document.addEventListener("pointermove", e => {
  if (eyeRaf) return;
  eyeRaf = requestAnimationFrame(() => {
    eyeRaf = 0;
    $$(".eye").forEach(g => {
      const c = g.querySelector("circle"), p = g.querySelector(".pupil");
      const r = c.getBoundingClientRect(); if (!r.width) return;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const a = Math.atan2(e.clientY - cy, e.clientX - cx);
      const base = { x: +c.getAttribute("cx"), y: +c.getAttribute("cy") };
      p.setAttribute("cx", (base.x + Math.cos(a) * 4.5).toFixed(1));
      p.setAttribute("cy", (base.y + Math.sin(a) * 4.5).toFixed(1));
    });
  });
});

/* =====================================================================
   A. ABOUT
   ===================================================================== */
const P = D.profile || {};
$("#interestChips").innerHTML = (P.interests || []).map(i => `<li>${esc(i)}</li>`).join("");
$("#funFacts").innerHTML = (P.funFacts || []).map(f => `<dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd>`).join("");

/* =====================================================================
   B. ACADEMICS
   ===================================================================== */
const A = D.academics || {};
const sems = A.semesters || [];
const avg = sems.length ? sems.reduce((s, x) => s + x.score, 0) / sems.length : 0;
$("#avgNum").textContent = avg ? avg.toFixed(2) : "—";

const semSvg = $("#semChart");
let chartMode = "line", activeSem = sems.length - 1;
function drawSem() {
  const W = semSvg.clientWidth, H = semSvg.clientHeight;
  if (!W || !H || !sems.length) return;
  const narrow = W < 480;
  const pad = { l: narrow ? 40 : 52, r: 18, t: 26, b: 40 };
  const lo = Math.min(93, Math.floor(Math.min(...sems.map(s => s.score)) * 2) / 2);
  const hi = Math.max(94.5, Math.ceil(Math.max(...sems.map(s => s.score)) * 2) / 2);
  const x = i => pad.l + (W - pad.l - pad.r) * (sems.length === 1 ? .5 : (i + .5) / sems.length);
  const y = v => pad.t + (H - pad.t - pad.b) * (1 - (v - lo) / (hi - lo));
  let g = "";
  for (let v = lo; v <= hi + 1e-9; v += .5) {
    g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${y(v)}" y2="${y(v)}" stroke="#231f1c" stroke-opacity=".14" ${v === lo ? 'stroke-opacity=".6"' : 'stroke-dasharray="3 4"'}/>`;
    g += `<text x="${pad.l - 8}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="#5a4d42">${v.toFixed(1)}</text>`;
  }
  const avgY = y(avg);
  g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${avgY}" y2="${avgY}" stroke="#8f2a1c" stroke-width="1.5" stroke-dasharray="6 4"/>`;
  g += `<text x="${pad.l + 6}" y="${avgY - 6}" text-anchor="start" font-size="12" font-weight="700" fill="#8f2a1c">avg ${avg.toFixed(2)}</text>`;
  const bw = Math.min(70, (W - pad.l - pad.r) / sems.length * .55);
  if (chartMode === "bar") {
    sems.forEach((s, i) => {
      g += `<rect class="sem-pt" data-i="${i}" x="${x(i) - bw / 2}" y="${y(s.score)}" width="${bw}" height="${y(lo) - y(s.score)}" fill="${i === activeSem ? "#ef4f45" : "#f26b1d"}" stroke="#231f1c" stroke-width="2"/>`;
    });
  } else {
    const pts = sems.map((s, i) => `${x(i)},${y(s.score)}`).join(" ");
    g += `<polyline points="${pts}" fill="none" stroke="#231f1c" stroke-width="3" stroke-linejoin="round"/>`;
    sems.forEach((s, i) => {
      g += `<circle class="sem-pt" data-i="${i}" cx="${x(i)}" cy="${y(s.score)}" r="${i === activeSem ? 10 : 8}" fill="${i === activeSem ? "#ef4f45" : "#f26b1d"}" stroke="#231f1c" stroke-width="2.5"/>`;
    });
  }
  sems.forEach((s, i) => {
    g += `<text x="${x(i)}" y="${y(s.score) - 16}" text-anchor="middle" font-size="${narrow ? 12 : 14}" font-weight="700" fill="#231f1c">${s.score.toFixed(2)}</text>`;
    g += `<text x="${x(i)}" y="${H - 14}" text-anchor="middle" font-size="12.5" font-weight="600" fill="#231f1c">${esc(s.label)}</text>`;
    g += `<rect class="sem-pt" data-i="${i}" x="${x(i) - 30}" y="${pad.t}" width="60" height="${H - pad.t - pad.b}" fill="transparent" tabindex="0" role="button" aria-label="${esc(s.long)}: ${s.score}"/>`;
  });
  semSvg.innerHTML = g;
}
function setSem(i) {
  activeSem = i; const s = sems[i]; if (!s) return;
  const prev = sems[i - 1];
  const diff = prev ? s.score - prev.score : null;
  $("#semReadout").textContent = `${s.long}: ${s.score.toFixed(2)}` + (diff == null ? " (first semester on record)" : ` (${diff >= 0 ? "+" : ""}${diff.toFixed(2)} vs previous semester)`);
  drawSem();
}
semSvg.addEventListener("click", e => { const t = e.target.closest(".sem-pt"); if (t) setSem(+t.dataset.i); });
semSvg.addEventListener("pointerover", e => { const t = e.target.closest(".sem-pt"); if (t && +t.dataset.i !== activeSem) setSem(+t.dataset.i); });
semSvg.addEventListener("keydown", e => { const t = e.target.closest(".sem-pt"); if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setSem(+t.dataset.i); } });
$$("[data-chart]").forEach(b => b.addEventListener("click", () => {
  chartMode = b.dataset.chart;
  $$("[data-chart]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
  drawSem();
}));
const semRO = new ResizeObserver(drawSem); semRO.observe(semSvg);
setSem(activeSem);

// Test cards
(A.tests || []).forEach(t => {
  const el = /sat/i.test(t.name) ? $("#testSat") : $("#testIelts");
  if (!el) return;
  el.classList.add(/ielts/i.test(t.name) ? "ielts-c" : "sat-c");
  const parts = (t.parts || []).map(p => `<span>${esc(p.name)} ${esc(p.score)}</span>`).join("");
  const tiger = t.mood === "sweating"
    ? `<div class="tiger-box"><div>${tigerSVG("sweating")}</div><p class="note">${esc(t.joke || "")}</p></div>`
    : `<div class="tiger-box"><div>${tigerSVG("proud")}</div><p class="note">nailed it.</p></div>`;
  el.innerHTML = `${t.mood === "proud" ? '<span class="ribbon">Best result on this page?</span>' : ""}
    <div><h3>${esc(t.name)}</h3><p class="test-score">${esc(t.score)}</p><p class="lbl">${esc(t.scoreLabel || "")}</p>
    ${parts ? `<div class="parts">${parts}</div>` : ""}
    ${t.date ? `<p class="t-date">Taken ${esc(t.date)}</p>` : ""}
    ${t.note ? `<p class="t-note">${esc(t.note)}</p>` : ""}</div>${tiger}`;
});

$("#ovStats").innerHTML = (A.overview || []).map(o => `<div><b>${esc(o.value)}</b><span>${esc(o.label)}</span></div>`).join("");
$("#proudChips").innerHTML = (A.proudSubjects || []).map(s => `<li>${esc(s)}</li>`).join("");
const SS = A.subjectScores || {};
const semKeys = Object.keys(SS);
let subjView = "avg", subjSort = false;
function subjectRows() {
  if (subjView !== "avg") return Object.entries(SS[subjView] || {}).map(([name, v]) => ({ name, v, n: 1 }));
  const acc = {};
  semKeys.forEach(k => Object.entries(SS[k]).forEach(([name, v]) => { (acc[name] = acc[name] || []).push(v); }));
  return Object.entries(acc).map(([name, arr]) => ({ name, v: arr.reduce((a, b) => a + b, 0) / arr.length, n: arr.length }));
}
function renderSubjects() {
  const box = $("#subjectBars");
  if (!semKeys.length) { box.innerHTML = `<div class="empty-sub"><p><b>Subject-by-subject scores go here.</b></p><p class="tiny">Add official CKM subject scores to <code>data.js</code> (academics → subjectScores).</p></div>`; return; }
  let rows = subjectRows();
  if (subjSort) rows = rows.slice().sort((a, b) => b.v - a.v);
  const lo = 85, hi = 100, top = Math.max(...rows.map(r => r.v));
  const proud = (A.proudSubjects || []).map(x => x.toLowerCase());
  box.innerHTML = `<div class="subj-ctrl"><div class="seg seg-wrap" role="group" aria-label="Semester">${["avg", ...semKeys].map(k => `<button type="button" data-sv="${esc(k)}" class="${k === subjView ? "on" : ""}" aria-pressed="${k === subjView}">${k === "avg" ? "Average" : esc(k)}</button>`).join("")}</div>
    <label class="sort-lbl"><input type="checkbox" id="subjSortBox" ${subjSort ? "checked" : ""}> Sort by score</label></div>
    ${rows.map(r => `<div class="bar-row ${r.v === top ? "top" : ""}"><span title="${esc(r.name)}">${esc(r.name)}${r.n < semKeys.length && subjView === "avg" ? `<sup>${r.n}</sup>` : ""}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(2, (r.v - lo) / (hi - lo) * 100)}%"></div></div><span class="v">${subjView === "avg" ? r.v.toFixed(1) : r.v}</span></div>`).join("")}
    <p class="tiny">Official CKM scores. Bars start at 85 so the differences show. ${subjView === "avg" ? "Average of the semesters each subject was taken; a small number marks subjects taken in fewer than four semesters." : ""}</p>`;
}
$("#subjectBars").addEventListener("click", e => { const b = e.target.closest("[data-sv]"); if (b) { subjView = b.dataset.sv; renderSubjects(); } });
$("#subjectBars").addEventListener("change", e => { if (e.target.id === "subjSortBox") { subjSort = e.target.checked; renderSubjects(); } });
renderSubjects();
$("#acadHighlights").innerHTML = (A.highlights || []).map(h => `<li>${esc(h)}</li>`).join("");

/* =====================================================================
   C. ACHIEVEMENTS
   ===================================================================== */
const ACH = (D.achievements || []).map((a, i) => ({ ...a, _i: i }));
let achNewest = true;
const fmtAchDate = d => { const x = parseDate(d); return !x ? "" : d.length > 7 ? fmtFull(x) : d.length > 4 ? `${MONTHS[x.getMonth()]} ${x.getFullYear()}` : d; };
// Chronological: dated items sorted, undated items at the end in listed order
const sortAch = () => ACH.sort((a, b) => (!a.date) - (!b.date) || (achNewest ? (b.date || "").localeCompare(a.date || "") : (a.date || "").localeCompare(b.date || "")) || a._i - b._i);
const achCats = ["All", ...new Set(ACH.map(a => a.category))];
let achFilter = "All";
function renderFilters(box, cats, current, counts, onPick) {
  box.innerHTML = cats.map(c => `<button type="button" data-c="${esc(c)}" aria-pressed="${c === current}" ${counts && counts[c] === 0 ? "disabled" : ""}>${esc(c)}${counts ? `<span class="count">${counts[c]}</span>` : ""}</button>`).join("");
  box.onclick = e => { const b = e.target.closest("button"); if (b && !b.disabled) onPick(b.dataset.c); };
}
function renderAch() {
  const counts = Object.fromEntries(achCats.map(c => [c, c === "All" ? ACH.length : ACH.filter(a => a.category === c).length]));
  sortAch();
  renderFilters($("#achFilters"), achCats, achFilter, counts, c => { achFilter = c; renderAch(); });
  $("#achFilters").insertAdjacentHTML("beforeend", `<button type="button" class="sort-btn" id="achSort" aria-label="Change order">${achNewest ? "Newest first ↓" : "Oldest first ↑"}</button>`);
  $("#achSort").onclick = e => { e.stopPropagation(); achNewest = !achNewest; renderAch(); };
  const list = ACH.filter(a => achFilter === "All" || a.category === achFilter);
  $("#achWall").innerHTML = list.map((a, k) => `
    <article class="ach" id="ach-${a._i}">
      <button class="ach-head" type="button" aria-expanded="false" aria-controls="achb-${a._i}">
        <span class="cat">${esc(a.category)}${a.date ? ` · <time datetime="${esc(a.date)}">${esc(fmtAchDate(a.date))}</time>` : ""}</span>
        <h3>${esc(a.title)}</h3>
        ${a.award ? `<span class="medal ${esc(a.medal || "")}">${a.medal ? "<i></i>" : ""}${esc(a.award)}</span>` : ""}
        <span class="plus" aria-hidden="true">+</span>
      </button>
      <div class="ach-body" id="achb-${a._i}">
        <dl>
          ${a.date ? `<dt>Date</dt><dd>${esc(fmtAchDate(a.date))}</dd>` : ""}
          ${a.org ? `<dt>Organiser</dt><dd>${esc(a.org)}</dd>` : ""}
          ${a.award ? `<dt>Distinction</dt><dd>${esc(a.award)}</dd>` : ""}
        </dl>
        ${a.details ? `<p>${esc(a.details)}</p>` : ""}
        ${a.photo && PHOTOS[a.photo] ? `<figure class="ph" data-photo="${esc(a.photo)}"></figure>` : ""}
      </div>
    </article>`).join("") || `<p class="ach-empty">Nothing here yet.</p>`;
  $$("#achWall [data-photo]").forEach(f => renderFigure(f, f.dataset.photo, { noRotate: true, showCapOnPlaceholder: false }));
}
$("#achWall").addEventListener("click", e => {
  const b = e.target.closest(".ach-head"); if (!b) return;
  const card = b.parentElement, open = !card.classList.contains("open");
  card.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
});
renderAch();

/* =====================================================================
   D. BEYOND
   ===================================================================== */
const B = D.beyond || {};
$("#roles").innerHTML = (B.roles || []).map((r, i) => `
  <div class="role ${i === 0 ? "lead" : ""}"><span class="kind">${esc(r.kind)}</span><h3>${esc(r.title)}</h3>
  ${r.details ? `<p>${esc(r.details)}</p>` : ""}</div>`).join("");
$("#yotList").innerHTML = (B.yotInitiatives || []).map(y => `
  <div class="init"><span class="tag ${y.status === "upcoming" ? "upcoming" : ""}">${y.status === "upcoming" ? "Upcoming · not started" : "Done"}</span>
  <div><b>${esc(y.title)}</b>${y.details ? `<p>${esc(y.details)}</p>` : ""}</div></div>`).join("");
if (B.funFact) $("#codFact").innerHTML = `<span class="badge">Fun fact</span><div><b>${esc(B.funFact.title)}</b><p>${esc(B.funFact.details)}</p></div>`;

/* =====================================================================
   E. PROJECTS
   ===================================================================== */
$("#projList").innerHTML = (D.projects || []).map((p, i) => `
  <article class="proj reveal">
    <div>
      <p class="p-kicker">${esc(p.kicker || "")}</p>
      <h3>${esc(p.title)}</h3>
      <span class="state">${esc(p.state || "")}</span>
      <p class="summary">${esc(p.summary || "")}</p>
      <details ${i === 0 ? "open" : ""}><summary>What it involves</summary>
        <ul>${(p.points || []).map(x => `<li>${pendingText(x, "More details coming.")}</li>`).join("")}</ul>
      </details>
      ${p.caveat ? `<p class="caveat"><b>To be clear:</b> ${esc(p.caveat)}</p>` : ""}
    </div>
    <div class="proj-media">${p.photo ? `<figure class="ph" data-photo="${esc(p.photo)}"></figure>` : ""}</div>
  </article>`).join("");
$$("#projList [data-photo]").forEach(f => renderFigure(f, f.dataset.photo));

/* =====================================================================
   F. WHERE COULD I END UP? (map + pathways)
   ===================================================================== */
const STATUS = {
  "completed": "Completed", "in-progress": "In progress", "planned": "Planned",
  "considering": "Considering", "future": "Future possibility"
};
const REGIONS = D.regions || [];
const PATHS = D.pathways || [];
let region = REGIONS[0] && REGIONS[0].id;
$("#statusLegend").innerHTML = `<span class="lt">Status key:</span>` + Object.entries(STATUS).map(([k, v]) => `<span class="st ${k}">${v}</span>`).join("");

// rough, hand-drawn continents (lon, lat)
const LAND = [
  [[-168,65],[-140,70],[-95,72],[-75,62],[-60,50],[-67,44],[-80,25],[-97,18],[-85,10],[-105,22],[-118,33],[-125,42],[-132,56]],
  [[-80,10],[-60,8],[-35,-6],[-40,-22],[-58,-38],[-70,-54],[-75,-40],[-70,-18],[-81,-5]],
  [[-55,60],[-20,70],[-30,83],[-62,80]],
  [[-10,36],[-9,44],[-2,48],[-5,58],[10,64],[25,71],[40,66],[45,45],[28,41],[15,38]],
  [[-6,50],[1,51],[-2,58],[-6,57]],
  [[-17,15],[-5,35],[10,37],[32,31],[43,12],[51,11],[40,-15],[32,-28],[19,-35],[12,-17],[9,4],[-8,5]],
  [[40,66],[70,73],[105,78],[140,72],[180,66],[160,58],[140,50],[122,40],[121,30],[108,20],[100,13],[104,1],[98,8],[92,22],[80,8],[72,20],[60,25],[48,30],[35,36],[45,45]],
  [[114,-22],[130,-12],[142,-11],[153,-27],[146,-39],[135,-35],[115,-34]],
  [[95,5],[106,-6],[103,-5],[97,1]], [[105,-6],[114,-7],[114,-8.5],[106,-7.5]], [[109,1],[117,7],[119,1],[116,-4],[110,-3]],
  [[131,-1],[141,-3],[150,-10],[140,-8]], [[130,31],[135,34],[141,36],[142,43],[140,41],[135,35]]
];
const mapSvg = $("#worldMap");
function drawMap() {
  const W = mapSvg.clientWidth, H = mapSvg.clientHeight; if (!W || !H) return;
  const L0 = -135, L1 = 175, T = 75, Bm = -45;
  const px = lon => (lon - L0) / (L1 - L0) * W, py = lat => (T - lat) / (T - Bm) * H;
  let g = `<defs><pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.6" fill="#e9b23a" fill-opacity=".75"/></pattern></defs>`;
  for (let lo = -120; lo <= 170; lo += 30) g += `<line x1="${px(lo)}" x2="${px(lo)}" y1="0" y2="${H}" stroke="#f6ecd6" stroke-opacity=".07"/>`;
  for (let la = -30; la <= 60; la += 30) g += `<line x1="0" x2="${W}" y1="${py(la)}" y2="${py(la)}" stroke="#f6ecd6" stroke-opacity="${la === 0 ? .25 : .07}" ${la === 0 ? 'stroke-dasharray="4 5"' : ""}/>`;
  g += LAND.map(poly => `<polygon points="${poly.map(([a, b]) => `${px(a)},${py(b)}`).join(" ")}" fill="url(#dots)" stroke="#e9b23a" stroke-opacity=".35" stroke-linejoin="round"/>`).join("");
  const h = D.home || { lat: -6.4, lon: 106.8, name: "Depok" };
  const hx = px(h.lon), hy = py(h.lat);
  REGIONS.forEach(r => {
    const rx = px(r.lon), ry = py(r.lat), on = r.id === region;
    const mx = (hx + rx) / 2, my = Math.min(hy, ry) - Math.abs(rx - hx) * .22 - 20;
    g += `<path d="M${hx},${hy} Q${mx},${my} ${rx},${ry}" fill="none" stroke="${on ? "#f26b1d" : "#f6ecd6"}" stroke-opacity="${on ? 1 : .3}" stroke-width="${on ? 3 : 1.5}" stroke-dasharray="${on ? "8 6" : "3 6"}"><animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.2s" repeatCount="indefinite"/></path>`;
  });
  REGIONS.forEach(r => {
    const rx = px(r.lon), ry = py(r.lat), on = r.id === region;
    const lbl = W < 460 ? r.name.split(" ")[0] : r.name;
    const anchor = rx > W - 90 ? "end" : rx < 60 ? "start" : "middle";
    g += `<g class="pin" data-r="${esc(r.id)}" style="cursor:pointer" tabindex="0" role="button" aria-label="Show ${esc(r.name)}">
      <circle cx="${rx}" cy="${ry}" r="20" fill="transparent"/>
      <circle cx="${rx}" cy="${ry}" r="${on ? 10 : 7}" fill="${on ? "#f26b1d" : "#ef4f45"}" stroke="#f6ecd6" stroke-width="2.5"/>
      <text x="${rx}" y="${r.labelBelow ? ry + 26 : ry - 16}" text-anchor="${anchor}" font-size="${W < 460 ? 11 : 13}" font-weight="700" fill="${on ? "#f26b1d" : "#f6ecd6"}" paint-order="stroke" stroke="#2f2925" stroke-width="4">${esc(lbl)}</text></g>`;
  });
  g += `<circle cx="${hx}" cy="${hy}" r="8" fill="#e9b23a" stroke="#231f1c" stroke-width="2.5"/><text x="${hx}" y="${hy + 24}" text-anchor="middle" font-size="13" font-weight="700" fill="#e9b23a" paint-order="stroke" stroke="#2f2925" stroke-width="4">${esc(h.name)} (home)</text>`;
  mapSvg.innerHTML = g;
}
mapSvg.addEventListener("click", e => { const p = e.target.closest(".pin"); if (p) pickRegion(p.dataset.r); });
mapSvg.addEventListener("keydown", e => { const p = e.target.closest(".pin"); if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pickRegion(p.dataset.r); } });
const mapRO = new ResizeObserver(drawMap); mapRO.observe(mapSvg);

function renderRegionTabs() {
  $("#regionTabs").innerHTML = REGIONS.map(r => `<button role="tab" type="button" data-r="${esc(r.id)}" aria-selected="${r.id === region}">${esc(r.name)} <span aria-hidden="true">·</span> ${PATHS.filter(p => p.region === r.id).length}</button>`).join("");
}
$("#regionTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pickRegion(b.dataset.r); });
function renderPathPanel() {
  const r = REGIONS.find(x => x.id === region) || {};
  const list = PATHS.filter(p => p.region === region);
  $("#pathPanel").innerHTML = `<h3>${esc(r.name || "")}</h3><p class="p-sub">${list.length} pathway${list.length === 1 ? "" : "s"}. Tap one to open it.</p>` +
    list.map((p, i) => `
    <div class="pw" id="pw-${esc(region)}-${i}">
      <button type="button" aria-expanded="false"><span><b>${esc(p.name)}</b><span class="k">${esc(p.kind)} · ${esc(p.country)}</span></span><span class="st ${esc(p.status)}">${esc(STATUS[p.status] || p.status)}</span></button>
      <div class="pw-body"><dl>
        <dt>Country</dt><dd>${esc(p.country)}</dd>
        <dt>Institution / scholarship</dt><dd>${esc(p.name)}</dd>
        <dt>Intended programme</dt><dd>${p.programme ? esc(p.programme) : `<span class="pending">To be added</span>${TODO}`}</dd>
        <dt>Why I'm interested</dt><dd>${p.why ? esc(p.why) : `<span class="pending">To be added</span>${TODO}`}</dd>
        <dt>Status</dt><dd><span class="st ${esc(p.status)}">${esc(STATUS[p.status] || p.status)}</span>${p.statusNote ? ` ${esc(p.statusNote)}` : ""}</dd>
        <dt>Milestones</dt><dd>${(p.milestones || []).length ? `<ul>${p.milestones.map(m => `<li>${esc(m)}</li>`).join("")}</ul>` : `<span class="pending">None recorded yet.</span>`}</dd>
        <dt>Next steps</dt><dd>${p.next ? esc(p.next) : `<span class="pending">To be decided.</span>`}</dd>
      </dl></div>
    </div>`).join("");
}
$("#pathPanel").addEventListener("click", e => {
  const b = e.target.closest(".pw>button"); if (!b) return;
  const w = b.parentElement, open = !w.classList.contains("open");
  w.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
});
function pickRegion(id) { region = id; renderRegionTabs(); renderPathPanel(); drawMap(); }
pickRegion(region);

/* =====================================================================
   G. THE ROAD AHEAD (HORIZN)
   ===================================================================== */
const CAT_LABEL = { University: "University applications", Scholarship: "Scholarships", Exam: "Examinations", Milestone: "Important milestones", Project: "Projects" };
const ROAD_STATUS = { completed: "Completed", ongoing: "Ongoing", upcoming: "Upcoming", possibility: "Possibility", review: "Date passed · check status" };
function evStatus(ev) {
  const s = parseDate(ev.start), e = parseDate(ev.end) || s;
  const hs = (ev.status || "").toLowerCase();
  if (hs === "completed") return "completed";
  if (e < today) return "review";          // never show a past event as upcoming
  if (s <= today && today <= e) return "ongoing";
  if (hs === "considering") return "possibility";
  return "upcoming";
}
const ROAD = EVENTS.map(ev => ({ ...ev, _s: evStatus(ev), _d: parseDate(ev.start) })).sort((a, b) => a._d - b._d);
const roadCats = ["All", ...Object.keys(CAT_LABEL)];
let roadFilter = "All";
const openMonths = new Set();
ROAD.forEach(ev => {
  const key = `${ev._d.getFullYear()}-${ev._d.getMonth()}`;
  const diff = (ev._d.getFullYear() - today.getFullYear()) * 12 + ev._d.getMonth() - today.getMonth();
  if (diff >= -1 && diff <= 1) openMonths.add(key);
});
$("#snapDate").textContent = fmtFull(parseDate(window.HORIZN_SNAPSHOT || "2026-12-06"));
if (window.HORIZN_URL) $$("a.ext").forEach(a => a.href = window.HORIZN_URL);
$("#roadLegend").innerHTML = `<span class="lt">Status:</span>` + Object.entries(ROAD_STATUS).map(([k, v]) => `<span class="st ${k}">${v}</span>`).join("");
function renderRoad() {
  const counts = Object.fromEntries(roadCats.map(c => [c, c === "All" ? ROAD.length : ROAD.filter(e => e.category === c).length]));
  const box = $("#roadFilters");
  box.innerHTML = roadCats.map(c => `<button type="button" data-c="${c}" aria-pressed="${c === roadFilter}" ${counts[c] === 0 ? "disabled title=\"No events yet\"" : ""}>${c === "All" ? "Everything" : CAT_LABEL[c]}<span class="count">${counts[c]}</span></button>`).join("");
  box.onclick = e => { const b = e.target.closest("button"); if (b && !b.disabled) { roadFilter = b.dataset.c; renderRoad(); } };
  const list = ROAD.filter(e => roadFilter === "All" || e.category === roadFilter);
  const groups = new Map();
  list.forEach(ev => { const k = `${ev._d.getFullYear()}-${ev._d.getMonth()}`; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(ev); });
  $("#roadList").innerHTML = [...groups].map(([k, evs]) => {
    const [y, m] = k.split("-").map(Number);
    const rel = y * 12 + m - (today.getFullYear() * 12 + today.getMonth());
    const open = openMonths.has(k);
    return `<div class="month ${rel < 0 ? "past" : rel === 0 ? "now" : ""} ${open ? "open" : ""}" data-k="${k}">
      <button type="button" aria-expanded="${open}"><h3>${MONTHS[m]} ${y}</h3><span class="m-count">${evs.length} event${evs.length === 1 ? "" : "s"}${rel === 0 ? " · this month" : ""}</span><span class="m-tog" aria-hidden="true">${open ? "−" : "+"}</span></button>
      <div class="ev-list">${evs.map(ev => `
        <div class="ev cat-${esc(ev.category)}">
          <span class="d">${esc(fmtRange(ev))}</span>
          <div><span class="t">${esc(ev.title)}</span><span class="c">${esc(CAT_LABEL[ev.category] || ev.category)}</span>
            ${ev.result ? `<span class="r"><b>Result:</b> ${esc(ev.result)}</span>` : ""}
            ${ev.review ? `<span class="flag">⚑ Needs review: ${esc(ev.review)}</span>` : ""}
            ${ev.approx ? `<span class="flag" style="color:var(--ink2)">Approximate date.</span>` : ""}</div>
          <div class="sts"><span class="st ${ev._s}">${ROAD_STATUS[ev._s]}</span></div>
        </div>`).join("")}</div></div>`;
  }).join("") || `<p class="road-empty">No events in this category yet.</p>`;
}
$("#roadList").addEventListener("click", e => {
  const b = e.target.closest(".month>button"); if (!b) return;
  const mEl = b.parentElement, k = mEl.dataset.k;
  openMonths.has(k) ? openMonths.delete(k) : openMonths.add(k);
  renderRoad();
});
$("#expandAll").addEventListener("click", () => { ROAD.forEach(ev => openMonths.add(`${ev._d.getFullYear()}-${ev._d.getMonth()}`)); renderRoad(); });
$("#collapseAll").addEventListener("click", () => { openMonths.clear(); renderRoad(); });
renderRoad();

/* =====================================================================
   H. PHASES
   ===================================================================== */
const PHASES = D.phases || [];
const PHASE_ST = { current: "Current", "in-progress": "In progress", awaiting: "Awaiting results", planned: "Planned", future: "Possible future" };
let phaseIdx = 0;
function renderPhaseTabs() {
  $("#phaseTabs").innerHTML = PHASES.map((p, i) => `<button role="tab" type="button" id="ptab-${i}" aria-selected="${i === phaseIdx}" tabindex="${i === phaseIdx ? 0 : -1}"><span class="n">${String(i + 1).padStart(2, "0")}</span>${esc(p.name)}</button>`).join("");
}
function renderPhase(anim) {
  const p = PHASES[phaseIdx]; if (!p) return;
  const from = parseDate(p.from), to = parseDate(p.to);
  const rx = p.match ? new RegExp(p.match, "i") : null;
  const ms = ROAD.filter(ev => { const s = ev._d, e = parseDate(ev.end) || s; return s <= to && e >= from && (!rx || rx.test(ev.title)); }).slice(0, 8);
  const pws = PATHS.filter(x => (p.pathwayStatuses || []).includes(x.status)).slice(0, 8);
  const page = $("#phasePage");
  page.setAttribute("aria-labelledby", `ptab-${phaseIdx}`);
  page.innerHTML = `
    <div class="phase-top"><h3>${esc(p.title)}</h3><span class="st ${esc(p.status)}">${esc(PHASE_ST[p.status] || p.label)}</span></div>
    <p class="phase-blurb">${esc(p.blurb)}</p>
    <div class="phase-cols">
      <div><h4>Goals</h4><ul>${(p.goals || []).map(g => `<li>${pendingText(g, "Goals to be written.")}</li>`).join("")}</ul></div>
      <div><h4>Timeline highlights</h4>${ms.length ? `<ul class="pm">${ms.map(ev => `<li><span>${esc(fmtRange(ev))}</span><div>${esc(ev.title)} <span class="st ${ev._s}" style="font-size:11px;padding:1px 6px">${ROAD_STATUS[ev._s]}</span></div></li>`).join("")}</ul>` : `<p class="pending">No dated milestones yet. That's what makes it the future.</p>`}</div>
      <div><h4>Related pathways</h4>${pws.length ? `<ul>${pws.map(x => `<li>${esc(x.name)} <span class="tiny">(${esc(STATUS[x.status])})</span></li>`).join("")}</ul>` : `<p class="pending">To be decided.</p>`}</div>
    </div>`;
  if (anim) { page.classList.remove("flip"); void page.offsetWidth; page.classList.add("flip"); }
}
$("#phaseTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; phaseIdx = $$("#phaseTabs button").indexOf(b); renderPhaseTabs(); renderPhase(true); $(`#ptab-${phaseIdx}`).focus(); });
$("#phaseTabs").addEventListener("keydown", e => {
  if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  phaseIdx = (phaseIdx + (e.key === "ArrowRight" ? 1 : -1) + PHASES.length) % PHASES.length;
  renderPhaseTabs(); renderPhase(true); $(`#ptab-${phaseIdx}`).focus();
});
renderPhaseTabs(); renderPhase(false);

/* =====================================================================
   I. YEARBOOK EDITIONS
   ===================================================================== */
const EDS = D.editions || [];
let edIdx = 0;
function renderEditions() {
  $("#editionTabs").innerHTML = EDS.map((ed, i) => `<button role="tab" type="button" aria-selected="${i === edIdx}">${esc(ed.years)}${ed.ready ? "" : '<span class="soon">soon</span>'}</button>`).join("");
  const ed = EDS[edIdx]; if (!ed) return;
  const page = $("#editionPage");
  if (ed.ready) {
    page.innerHTML = `<div class="ed-grid">
      <div class="ed-cover"><p class="kicker">Edition ${edIdx + 1}</p><h3>${esc(ed.years)}</h3><p>${esc(ed.title)}</p>${ed.cover ? `<figure class="ph" data-photo="${esc(ed.cover)}" style="max-width:300px"></figure>` : ""}</div>
      <div class="ed-secs">${Object.entries(ed.sections || {}).map(([h, items]) => `<div class="ed-sec"><h4>${esc(h)}</h4><ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
    </div>`;
    $$("#editionPage [data-photo]").forEach(f => renderFigure(f, f.dataset.photo, { caption: "" }));
  } else {
    page.innerHTML = `<div class="soon-page"><p class="kicker">Edition ${edIdx + 1}</p><div class="big">${esc(ed.years)}</div><p>${esc(ed.title)}. This edition hasn't been lived yet. Results, photos, projects and reflections will appear here when they exist.</p><p class="note">check back later. the tiger is guarding the pages.</p><div style="width:90px;margin:10px auto 0">${tigerSVG("wave")}</div></div>`;
  }
}
$("#editionTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; edIdx = $$("#editionTabs button").indexOf(b); renderEditions(); });
renderEditions();

/* =====================================================================
   J. REFLECTION
   ===================================================================== */
const R = D.reflection || {};
$("#proudQuote").textContent = `"${R.proudOf || ""}"`;
$("#strengths").innerHTML = (R.strengths || []).map(s => `<li>${esc(s)}</li>`).join("");
$("#challenges").innerHTML = (R.challenges || []).map(s => `<li>${esc(s)}</li>`).join("");
$("#reflGoals").innerHTML = (R.goals || []).map(g => `<div class="goal"><b>${esc(g.kind)}</b>${esc(g.text)}</div>`).join("");
$("#commitments").innerHTML = (R.commitments || []).map(s => `<li>${esc(s)}</li>`).join("");
$("#closingLine").textContent = R.closing || "";

/* =====================================================================
   K. GALLERY
   ===================================================================== */
const galItems = GALLERY.filter(id => PHOTOS[id] && PHOTOS[id].enabled !== false);
const galCats = ["All", ...new Set(galItems.map(id => PHOTOS[id].category || "Other"))];
let galFilter = "All";
function renderGallery() {
  renderFilters($("#galFilters"), galCats, galFilter, null, c => { galFilter = c; renderGallery(); });
  const list = galItems.filter(id => galFilter === "All" || PHOTOS[id].category === galFilter);
  const grid = $("#galGrid");
  grid.innerHTML = list.map(id => `<figure class="ph" data-photo="${esc(id)}"></figure>`).join("");
  $$("[data-photo]", grid).forEach(f => { renderFigure(f, f.dataset.photo, { showCapOnPlaceholder: false }); f.insertAdjacentHTML("afterbegin", `<span class="cat-tag">${esc(PHOTOS[f.dataset.photo].category || "")}</span>`); });
}
renderGallery();

/* =====================================================================
   NAV, TOP BUTTON, REVEAL
   ===================================================================== */
const menuBtn = $("#menuBtn"), nav = $("#nav");
menuBtn.addEventListener("click", () => { const o = !nav.classList.contains("open"); nav.classList.toggle("open", o); menuBtn.setAttribute("aria-expanded", o); });
nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });
const toTop = $("#toTop");
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 700), { passive: true });
const navLinks = $$(".nav a");
const secObs = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)); });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => secObs.observe(s));
$$(".sec-head, .ach-wall, .acad-top, .tests, .map-wrap, .phase-page, .edition, .refl-grid, .gal-grid").forEach(el => el.classList.add("reveal"));
const revObs = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); } }), { threshold: .08 });
$$(".reveal").forEach(el => revObs.observe(el));
}
