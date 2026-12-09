{
/* Site config (author name, LinkedIn URL): edit js/config.js. */
try { const CFG = window.CSF_LENS_CONFIG;
  document.querySelectorAll('[data-cfg="author"]').forEach(e => e.textContent = CFG.author);
  document.querySelectorAll('a[data-cfg="linkedin"]').forEach(a => { a.setAttribute("href", CFG.linkedin); if (/^https:\/\//.test(CFG.linkedin)) { a.target = "_blank"; a.rel = "noopener"; } });
} catch (err) { /* keep the placeholders as written */ }
const DATA = window.CSF_LENS_DATA, D = DATA.c, RR = DATA.r, CN = D.filter(c => c.t === "c"), OU = D.filter(c => c.t === "o"), RO = D.filter(c => c.t === "r");
const FN = [["Govern","--gv","Strategy, policy, roles, oversight and supply chain risk"],["Identify","--id","Assets, risk assessment and improvement"],["Protect","--pr","Access, awareness, data, platform and resilience"],["Detect","--de","Monitoring and adverse event analysis"],["Respond","--rs","Incident management, analysis and mitigation"],["Recover","--rc","Recovery execution and communication"],["Framework","--fw","The parts of the CSF itself: Core, Profiles, Tiers"],["Not named in the Core","--nc","Supporting risk and governance terms"]];
const col = f => (FN.find(x => x[0] === f) || FN[7])[1];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* one unique slug per name, also when names differ only by capital letters */
const SLG = {}, SLU = new Set();
const slug = s => { if (SLG[s]) return SLG[s]; const b = s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); let k = b, i = 2; while (SLU.has(k)) k = b + "-" + i++; SLU.add(k); return (SLG[s] = k); };
const by = {}; D.forEach(c => { c.s = "c-" + slug(c.n); c.nar = []; by[c.n] = c; });
D.forEach(c => c.b.forEach(([t, r, p]) => by[t].nar.push([c.n, r, p])));
const DM = [...new Set(D.flatMap(c => c.dm))].filter(x => !['Framework','Not named in the Core','All domains in this Function','Roles'].includes(x)).sort((a,b)=>D.filter(c=>c.dm.includes(b)).length-D.filter(c=>c.dm.includes(a)).length);
const REL = {t:"is a type of", i:"is an instance of", c:"is a component of", p:"is part of", s:"is a step in"}, INV = {t:"has type", i:"has instance", c:"consists of", p:"has part", s:"has step"};
const app = document.getElementById("app");
const sorted = a => a.slice().sort((x, y) => x.n.localeCompare(y.n));
const short = d => d.length > 140 ? d.slice(0, 137).replace(/\s+\S*$/, "") + "…" : d;
const GR = [["2","Sequence","#0f8b8d"],["3","Cause and risk","#b8323f"],["4","Governance and information","#2f6db5"],["5","Association","#8e5bb5"],["6","Planning","#c9850f"],["7","Roles","#c2417f"],["H","Hierarchy","#8a9297"]];
const gcol = g => GR.find(x => x[0] === g)[2], gname = g => GR.find(x => x[0] === g)[1], gidx = g => GR.findIndex(x => x[0] === g);
const E = [...RR.map(([s, rel, o, inv, g, e]) => ({a: s, b: o, rel, inv, g, p: e === "P"})), ...D.flatMap(c => c.b.map(([t, r, p]) => ({a: c.n, b: t, rel: REL[r], inv: INV[r], g: "H", p: !!p})))];
const adj = {}; D.forEach(c => adj[c.n] = []); E.forEach(e => { adj[e.a].push(e); adj[e.b].push(e); });
const other = (e, n) => e.a === n ? e.b : e.a, verb = (e, n) => e.a === n ? e.rel : e.inv;
const llink = n => `<a href="#l-${slug(n)}">${esc(n)}</a>`;
const wrap = (t, w, max) => { const L = []; let cur = "";
  for (const x of t.split(" ")) { if (cur && (cur + " " + x).length > w) { L.push(cur); cur = x; } else cur = cur ? cur + " " + x : x; }
  if (cur) L.push(cur); if (L.length > max) { L.length = max; L[max - 1] = cut(L[max - 1] + " …", w + 1); } return L.map(l => cut(l, w + 2)); };
const cut = (t, m) => t.length > m ? t.slice(0, m - 1) + "…" : t;
const legend = hs => `<div class="legend">${HD.filter(x => hs.includes(x[0])).map(([h, l, c]) => `<span><svg width="22" height="8" aria-hidden="true"><line x1="0" y1="4" x2="22" y2="4" stroke="${c}" stroke-width="3"/></svg> ${esc(l)}</span>`).join("")}</div>`;

/* Relation list and lens colours: grouped by reader question (K, 9 Dec 2026) */
const HD = [["1","What it is","#8a9297"],["2","What it does","#2f6db5"],["3","Who is involved","#c2417f"],["4","Related","#8e5bb5"],["5","Includes","#0f8b8d"],["6","Affected by","#c9850f"]];
/* "Affected by" rows sort by kind of link, then verb (K, 9 Dec 2026). No sub-headings. */
const KIND = [["is the outcome for"],
  ["guides","governs","characterises","sets limits for","prioritises","sets objectives for","is the basis for"],
  ["implements","updates","plans for","produces","is reviewed against","improves","is designed for","addresses"],
  ["affects","reduces","determines","exploits","mitigates"],
  ["manages","analyses","protects","assesses","identifies","monitors","secures","is responsible for"],
  ["is a prerequisite for","precedes","triggers","escalates to"],
  ["informs","indicates"],
  ["records","measures","describes","tracks"]];
const KI = {}; KIND.forEach((l, i) => l.forEach(r => KI[r] = i));
const UNMAPPED = new Set();
const kind = e => { if (!(e.rel in KI)) { UNMAPPED.add(e.rel); return KIND.length; } return KI[e.rel]; };
const hd = (e, n) => {
  const subj = e.a === n, role = by[e.a].t === "r" || by[e.b].t === "r";
  if (e.g === "H") return subj ? "1" : "5";
  if (role) return "3";
  if (e.g === "5") return "4";
  if (subj) return "2";
  kind(e);
  return "6";
};
const hcol = h => HD.find(x => x[0] === h)[2], hname = h => HD.find(x => x[0] === h)[1];
const MAXI = 8;
const relList = n => HD.map(([h]) => { const es = adj[n].filter(e => hd(e, n) === h); if (!es.length) return "";
  es.sort((x, y) => (h === "6" ? kind(x) - kind(y) : 0) || verb(x, n).localeCompare(verb(y, n)) || other(x, n).localeCompare(other(y, n)));
  const lim = h === "5" && es.length > MAXI ? MAXI : es.length;
  const li = (e, i) => { const o = other(e, n); return `<li${i >= lim ? ' class="xtra" hidden' : ""}><details${LS.exp ? " open" : ""}><summary><span>${esc(verb(e, n))}</span>${llink(o)}${by[o].t === "r" ? ' <span class="badge sm">Role</span>' : ""}</summary><p class="dd">${esc(by[o].d)}</p></details></li>`; };
  return `<div class="rg" data-h="${h}"><h3 style="--c:${hcol(h)}"><i></i>${esc(hname(h))}</h3><ul>${es.map(li).join("")}</ul>${lim < es.length ? `<button type="button" class="more" data-more="${es.length - lim}" aria-expanded="false">+${es.length - lim} more</button>` : ""}</div>`; }).join("");
const fchip = f => `<span class="chip" style="--c:var(${col(f)})"><i></i>${esc(f)}</span>`;
const dchip = (d, x) => `<span class="chip${x ? " xtra" : ""}"${x ? " hidden" : ""}>${esc(d)}</span>`;
function panel(c) {
  return `<section class="dpanel"><div class="dhead"><h1>${esc(c.n)}</h1><span class="badge">${c.t === "r" ? "Role" : c.t === "o" ? "Outcome" : "Concept"}</span></div>
  <p class="def">${esc(c.d)}</p>
  </section>`;
}
/* Browse panel: Functions, Domains, A to Z. Selecting a name puts it in the centre of the lens. */
const B = document.getElementById("browse"), BB = document.getElementById("bbody"), SC = document.getElementById("scrim");
let BT = "f", opener = null, CUR = null, TR = [];
const bitem = c => `<li><a href="#l-${slug(c.n)}"${c.n === CUR ? ' class="cur" aria-current="true"' : ""}>${esc(c.n)}${c.t === "r" ? ' <span class="badge sm">Role</span>' : ""}<small>${esc(short(c.d))}</small></a></li>`;
const DMA = DM.slice().sort((x, y) => x.localeCompare(y));
function bbody(t) {
  if (t === "f") return `<p class="bnote">Where the CSF 2.0 Core text names each concept. A concept can sit in more than one Function.</p>` + FN.map(([f, v, note]) => { const m = sorted(D.filter(c => c.f.includes(f))); return m.length ? `<details data-k="${esc(f)}"><summary><i style="--c:var(${v})"></i>${esc(f)}<small>${m.length}</small></summary><p class="bnote" style="margin-top:0">${esc(note)}</p><ul class="blist">${m.map(bitem).join("")}</ul></details>` : ""; }).join("");
  if (t === "d") return `<p class="bnote">Security domains are a proposed grouping of CSF 2.0 Categories, not a NIST term.</p>` + DMA.map(d => { const m = sorted(D.filter(c => c.dm.includes(d))); return `<details data-k="${esc(d)}"><summary>${esc(d)}<small>${m.length}</small></summary><ul class="blist">${m.map(bitem).join("")}</ul></details>`; }).join("");
  const letters = [...new Set(D.map(c => c.n[0].toUpperCase()))].sort();
  return `<p class="bnote">${CN.length} concepts, ${OU.length} outcomes (CSF Functions and Categories) and ${RO.length} roles.</p><div class="baz">${letters.map(L => `<a href="#b-${L}" data-j="b-${L}">${L}</a>`).join("")}</div>` + letters.map(L => `<h3 id="b-${L}">${L}</h3><ul class="blist">${sorted(D.filter(c => c.n[0].toUpperCase() === L)).map(bitem).join("")}</ul>`).join("");
}
function openBrowse(t, key) {
  BT = t; BB.innerHTML = bbody(t); BB.scrollTop = 0;
  B.querySelectorAll("[data-t]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.t === t)));
  document.querySelectorAll(".nav [data-tab]").forEach(b => b.setAttribute("aria-expanded", String(b.dataset.tab === t)));
  BB.querySelectorAll("[data-j]").forEach(a => a.onclick = ev => { ev.preventDefault(); const h = document.getElementById(a.dataset.j); BB.scrollTop = h.offsetTop - BB.offsetTop - 56; });
  if (key) BB.querySelectorAll("details[data-k]").forEach(d => { if (d.dataset.k === key) { d.open = true; setTimeout(() => BB.scrollTop = d.offsetTop - BB.offsetTop, 0); } });
  if (B.classList.contains("docked")) return;
  if (!B.classList.contains("open")) { opener = document.activeElement; B.classList.add("open"); SC.classList.add("open"); document.body.style.overflow = "hidden"; B.querySelector(".bclose").focus(); }
}
function closeBrowse() {
  if (!B.classList.contains("open")) return;
  B.classList.remove("open"); SC.classList.remove("open"); document.body.style.overflow = "";
  document.querySelectorAll(".nav [data-tab]").forEach(b => b.setAttribute("aria-expanded", "false"));
  if (opener && opener.focus && document.contains(opener)) opener.focus(); opener = null;
}
document.querySelectorAll(".nav [data-tab]").forEach(b => b.onclick = () => B.classList.contains("open") && BT === b.dataset.tab ? closeBrowse() : openBrowse(b.dataset.tab));
B.querySelectorAll("[data-t]").forEach(b => b.onclick = () => openBrowse(b.dataset.t));
B.querySelector(".bclose").onclick = closeBrowse; SC.onclick = closeBrowse;
document.addEventListener("keydown", e => { if (e.key === "Escape") closeBrowse(); });
/* Wide screens: the navigator (search and browse) is docked above the lens as a horizontal section. Narrow screens: header nav and a bottom sheet. */
const SWE = document.querySelector(".sw"), TOP = document.querySelector(".top"), WIDE = () => window.innerWidth >= 1000;
let wasWide = null;
function dock(slot) {
  if (slot) {
    if (B.classList.contains("open")) closeBrowse();
    B.classList.add("docked"); document.body.classList.add("wide");
    const bh = B.querySelector(".bhead"); bh.insertBefore(SWE, bh.firstChild); slot.appendChild(B);
    const st = BB.scrollTop; BB.innerHTML = bbody(BT); openBrowse(BT); BB.scrollTop = st;
  } else {
    B.classList.remove("docked"); document.body.classList.remove("wide");
    TOP.appendChild(SWE); document.body.appendChild(B);
  }
}
window.addEventListener("resize", () => { if (WIDE() !== wasWide) route(); });
/* 1 Concept lens: ego network with 1- and 2-step rings */
const LS = {on: new Set(GR.map(x => x[0])), two: false, prop: true, exp: true};
const vis = e => LS.on.has(e.g) && (LS.prop || !e.p);
function lens(c) {
  c = c || by["Cybersecurity risk"];
  document.title = "Lens: " + c.n + " · CSF 2.0 Concept Explorer";
  const phone = window.innerWidth < 700;
  const e1 = adj[c.n].filter(e => vis(e));
  const first = {}; e1.forEach(e => { const o = other(e, c.n); if (!(o in first) || +hd(e, c.n) < +hd(first[o], c.n)) first[o] = e; });
  const r1 = Object.keys(first).sort((x, y) => +hd(first[x], c.n) - +hd(first[y], c.n) || x.localeCompare(y));
  /* second step: collapsed by default, shown with a toggle (K, 9 Dec 2026); desktop only, 12 or fewer direct links */
  const can2 = !phone && r1.length <= 12 && r1.some(n => adj[n].some(e => vis(e) && !(other(e, n) in first) && other(e, n) !== c.n));
  const on2 = LS.two && can2, VB = on2 ? 760 : phone ? 500 : 640;
  const why2 = phone ? "Second step needs a wider screen" : r1.length > 12 ? "Second step: more than 12 direct links" : "No second step for this concept";
  const tog = `<div class="ltools">${can2 ? `<button type="button" class="more" data-two aria-pressed="${LS.two}">${LS.two ? "Hide second step" : "Show second step"}</button>` : `<button type="button" class="more" data-two-off disabled aria-disabled="true">${why2}</button>`}</div>`;
  app.innerHTML = `<div class="view">${TR.length ? `<nav class="trail" aria-label="Recently viewed"><span>Recent:</span>${TR.map(llink).join("")}</nav>` : ""}${panel(c)}
  ${WIDE() ? '<div id="navslot"></div>' : ""}<div class="lensgrid"><div class="gcol">${tog}<div class="fig" id="lensfig"><svg id="ls" viewBox="-${VB} -${VB - 20} ${2 * VB} ${2 * VB - 40}" role="img" aria-label="${esc(c.n)} and the concepts linked to it"></svg></div>${legend([...new Set(adj[c.n].map(e => hd(e, c.n)))])}</div>
  <aside class="side" id="lside"><div class="shead"><p class="key" style="margin:0">${adj[c.n].length} links. Select a concept to put it in the centre.</p><div class="xall"><button type="button" class="more" data-x="1">Expand all</button><button type="button" class="more" data-x="0">Collapse all</button></div></div><div class="rgs">${relList(c.n)}</div></aside></div></div>`;
  wasWide = WIDE(); dock(wasWide ? document.getElementById("navslot") : null);
  app.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { LS.exp = b.dataset.x === "1"; app.querySelectorAll("#lside details").forEach(d => d.open = LS.exp); });
  app.querySelectorAll("[data-more]").forEach(b => b.onclick = () => { const on = b.getAttribute("aria-expanded") !== "true"; b.parentElement.querySelectorAll("li.xtra").forEach(li => li.hidden = !on); b.setAttribute("aria-expanded", String(on)); b.textContent = on ? "Show fewer" : "+" + b.dataset.more + " more"; });
  app.querySelectorAll("[data-two]").forEach(b => b.onclick = () => { LS.two = !LS.two; lens(c); const t = app.querySelector("[data-two]"); if (t) t.focus(); });
  const s = document.getElementById("ls");
  const R1 = phone ? 200 : on2 ? 250 : r1.length > 12 && !phone ? 230 : 300, R2 = 500, pos = {[c.n]: {x: 0, y: 0}};
  r1.forEach((n, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, r1.length); pos[n] = {x: R1 * Math.cos(a), y: R1 * Math.sin(a), a}; });
  let r2 = [], e2 = [];
  if (on2) {
    const cand = {};
    r1.forEach(n => adj[n].filter(e => vis(e)).forEach(e => { const o = other(e, n); if (o in pos) return; const sc = (e.g === "H" ? 1 : 0); if (!(o in cand) || sc < cand[o].sc) cand[o] = {sc, par: n, e}; }));
    r2 = Object.keys(cand).sort((x, y) => cand[x].sc - cand[y].sc || x.localeCompare(y)).slice(0, 36);
    /* spread ring 2 round the full circle: keep each concept near its parent, with an even minimum gap so nothing overlaps */
    const tgt = n => { let a = pos[cand[n].par].a; while (a < -Math.PI / 2) a += 2 * Math.PI; return a; };
    r2.sort((x, y) => tgt(x) - tgt(y) || x.localeCompare(y));
    const N = r2.length, T = r2.map(tgt), gap = Math.min(2 * Math.PI / Math.max(1, N), 0.2), ang = T.slice();
    for (let it = 0; it < 400; it++) {
      for (let i = 0; i < N; i++) ang[i] += (T[i] - ang[i]) * 0.05;
      for (let i = 0; i < N; i++) { const j = (i + 1) % N, d = (j ? ang[j] : ang[j] + 2 * Math.PI) - ang[i];
        if (N > 1 && d < gap) { const m = (gap - d) / 2; ang[i] -= m; ang[j] += m; } }
    }
    r2.forEach((n, i) => pos[n] = {x: R2 * Math.cos(ang[i]), y: R2 * Math.sin(ang[i]), a: ang[i]});
    e2 = r2.map(n => cand[n].e);
  }
  const among = E.filter(e => vis(e) && e.a !== c.n && e.b !== c.n && r1.includes(e.a) && r1.includes(e.b));
  const line = (e, w, op) => { const A = pos[e.a], B = pos[e.b]; return `<line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${B.x.toFixed(1)}" y2="${B.y.toFixed(1)}" stroke="${e.a === c.n || e.b === c.n ? hcol(hd(e, c.n)) : "#9aa3a8"}" stroke-width="${w}" stroke-opacity="${op}" ${e.p ? 'stroke-dasharray="7 5"' : ""}><title>${esc(e.a + " " + e.rel + " " + e.b)}</title></line>`; };
  const showLab = !phone && r1.length <= 12, radial1 = r1.length > 12;
  const elab = e1.map(e => { const o = pos[other(e, c.n)], k = adj[c.n].filter(x => other(x, c.n) === other(e, c.n) && vis(x)).indexOf(e);
    const lx = o.x * .7, ly = o.y * .7, left = o.x < -0.01, deg = Math.atan2(o.y, o.x) * 180 / Math.PI + (left ? 180 : 0);
    return showLab ? `<text transform="rotate(${deg.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})" x="${lx.toFixed(1)}" y="${(ly + (k ? 20 : -7)).toFixed(1)}" text-anchor="middle" class="ev" style="fill:${hcol(hd(e, c.n))};font-size:18px">${esc(verb(e, c.n))}</text>` : ""; }).join("");
  const node = (n, ring) => { const P = pos[n], cc = by[n], right = Math.cos(P.a || 0) >= -0.01, rr = ring === 1 ? 12 : 8, fs = phone ? (radial1 ? 26 : 32) : ring === 1 ? (radial1 ? 20 : on2 ? 22 : 25) : 18;
    const rad = ring === 2 || radial1, vert = !rad && Math.abs(Math.cos(P.a || 0)) < .15, up = Math.sin(P.a || 0) < 0, L = ring === 2 ? [cut(n, 26)] : rad ? [cut(n, phone ? 16 : 34)] : wrap(n, phone ? 14 : on2 ? 16 : 20, 3), k = L.length - 1;
    const tx = vert ? P.x : P.x + (right ? 1 : -1) * (rr + 6), ty = vert ? P.y + (up ? -(rr + 8) - k * fs * 1.1 : rr + fs) : P.y + fs * .35 - k * fs * .55;
    const rot = rad ? ` transform="rotate(${((P.a || 0) * 180 / Math.PI + (right ? 0 : 180)).toFixed(1)} ${P.x.toFixed(1)} ${P.y.toFixed(1)})"` : "";
    return `<g data-n="${esc(n)}" class="ln"><circle cx="${P.x.toFixed(1)}" cy="${P.y.toFixed(1)}" r="${rr}" fill="var(${col(cc.f[0])})" stroke="var(--bg)" stroke-width="2"/><text${rot} x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${vert ? "middle" : right ? "start" : "end"}" style="font-size:${fs}px">${L.map((l, i) => `<tspan x="${tx.toFixed(1)}"${i ? ` dy="${(fs * 1.1).toFixed(1)}"` : ""}>${esc(l)}</tspan>`).join("")}</text><title>${esc(n)}</title></g>`; };
  s.innerHTML = e2.map(e => line(e, 1.4, .5)).join("") + among.map(e => line(e, 1.2, .35)).join("") + e1.map(e => line(e, 2.6, .9)).join("") + elab
    + r2.map(n => node(n, 2)).join("") + r1.map(n => node(n, 1)).join("")
    + (() => { const fz = phone ? 30 : 24, CL = wrap(c.n, 18, 3), w = Math.max(...CL.map(l => l.length)) * fz * .58 + 32, h = CL.length * fz * 1.15 + 18;
      return `<g class="ctr"><rect x="${(-w / 2).toFixed(1)}" y="${(-h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h / 2).toFixed(1)}" fill="var(--teal)"/><text text-anchor="middle" y="${(-(CL.length - 1) * fz * .575 + fz * .35).toFixed(1)}" style="font-size:${fz}px;font-weight:700;fill:#fff;stroke:none">${CL.map((l, i) => `<tspan x="0"${i ? ` dy="${(fz * 1.15).toFixed(1)}"` : ""}>${esc(l)}</tspan>`).join("")}</text></g>`; })()
    + (r1.length ? "" : `<text y="90" text-anchor="middle" style="fill:var(--mute)">No links in the selected groups</text>`)
    ;
  s.querySelectorAll("g[data-n]").forEach(g => g.onclick = () => { location.hash = "l-" + slug(g.dataset.n); });
}

function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const c = D.find(x => "l-" + slug(x.n) === h || "c-" + slug(x.n) === h) || by["Cybersecurity risk"];
  if (CUR && CUR !== c.n) TR = [CUR, ...TR.filter(x => x !== CUR)].slice(0, 5);
  CUR = c.n; TR = TR.filter(x => x !== CUR);
  lens(c);
  window.scrollTo(0, 0);
}
const q = document.getElementById("q"), hits = document.getElementById("hits");
let sel = -1;
q.addEventListener("input", () => {
  const t = q.value.trim().toLowerCase(); sel = -1;
  if (t.length < 2) { hits.style.display = "none"; return; }
  const r = D.map(c => [c, c.n.toLowerCase().includes(t) ? (c.n.toLowerCase().startsWith(t) ? 0 : 1) : c.d.toLowerCase().includes(t) ? 2 : 9]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1] || a[0].n.localeCompare(b[0].n)).slice(0, 12);
  hits.innerHTML = r.length ? r.map(([c]) => `<a href="#l-${slug(c.n)}" role="option">${esc(c.n)}${c.t === "r" ? " (role)" : ""}<small>${esc(short(c.d))}</small></a>`).join("") : `<a>No concept matches "${esc(q.value)}"</a>`;
  hits.style.display = "block";
});
q.addEventListener("keydown", e => {
  const a = [...hits.querySelectorAll("a[href]")]; if (!a.length) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + a.length) % a.length; a.forEach((x, i) => x.classList.toggle("on", i === sel)); }
  if (e.key === "Enter") { location.hash = a[Math.max(sel, 0)].getAttribute("href").slice(1); }
  if (e.key === "Escape") hits.style.display = "none";
});
window.addEventListener("hashchange", () => { hits.style.display = "none"; q.value = ""; closeBrowse(); route(); });
document.addEventListener("click", e => { if (!e.target.closest(".sw")) hits.style.display = "none"; });
route();
}
