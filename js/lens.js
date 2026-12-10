{
/* Site config (author name, LinkedIn URL, public site URL): edit js/config.js. */
let CFG = {};
try { CFG = window.CSF_LENS_CONFIG || {}; } catch (err) { CFG = {}; }
const isHttps = u => typeof u === "string" && /^https:\/\/[^\s"'<>]+$/.test(u);
document.querySelectorAll('[data-cfg="author"]').forEach(e => { if (typeof CFG.author === "string") e.textContent = CFG.author; });
document.querySelectorAll('a[data-cfg="linkedin"]').forEach(a => { if (isHttps(CFG.linkedin)) { a.setAttribute("href", CFG.linkedin); a.target = "_blank"; a.rel = "noopener noreferrer"; } });
const DATA = window.CSF_LENS_DATA, D = DATA.c, RR = DATA.r;
const CN = D.filter(c => c.t === "c"), CK = D.filter(c => c.t === "k"), CF = D.filter(c => c.t === "f"), RO = D.filter(c => c.t === "r");
const DD = D.filter(c => c.t === "d");
const TNAME = {c: "Concept", r: "Role", k: "CSF Category", f: "CSF Function", d: "Domain"};
const FN = [["Govern","--gv","Strategy, policy, roles, oversight and supply chain risk"],["Identify","--id","Assets, risk assessment and improvement"],["Protect","--pr","Access, awareness, data, platform and resilience"],["Detect","--de","Monitoring and adverse event analysis"],["Respond","--rs","Incident management, analysis and mitigation"],["Recover","--rc","Recovery execution and communication"],["CSF structure","--fw","Concepts that describe the Cybersecurity Framework itself (Core, Profiles, Tiers). Not a CSF Function."],["Not named in the Core","--nc","Supporting risk and governance terms"]];
const col = f => (FN.find(x => x[0] === f) || FN[7])[1];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* one unique slug per name, also when names differ only by capital letters */
const SLG = {}, SLU = new Set();
const slug = s => { if (SLG[s]) return SLG[s]; const b = s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); let k = b, i = 2; while (SLU.has(k)) k = b + "-" + i++; SLU.add(k); return (SLG[s] = k); };
const by = {}; D.forEach(c => { slug(c.n); by[c.n] = c; });  /* slugs fixed in data order */
/* hierarchy verbs */
const REL = {t:"is a type of", a:"is a", g:"is grouped under", n:"is included in", c:"is a component of", o:"is a security objective of", q:"is a principle of", s:"is a step in"};
const INV = {t:"has type", a:"lists", g:"groups", n:"includes", c:"has component", o:"has security objective", q:"applies the principle of", s:"has step"};
const app = document.getElementById("app");
const sorted = a => a.slice().sort((x, y) => x.n.localeCompare(y.n));
const short = d => d.length > 140 ? d.slice(0, 137).replace(/\s+\S*$/, "") + "…" : d;
const E = [...RR.map(([s, rel, o, inv, g, e]) => ({a: s, b: o, rel, inv, g, p: e === "P"})), ...D.flatMap(c => c.b.map(([t, r, p]) => ({a: c.n, b: t, rel: REL[r], inv: INV[r], g: "H", p: !!p})))];
/* typed domain links from the 'Domain links' sheet; the domain is the subject */
(DATA.dl || []).forEach(([d, rel, n, inv]) => E.push({a: d, b: n, rel, inv, g: "D", p: false}));
const adj = {}; D.forEach(c => adj[c.n] = []); E.forEach(e => { adj[e.a].push(e); adj[e.b].push(e); });
/* plural names take a plural verb, e.g. "Executives direct Managers" */
const PLURAL = new Set(["Cybersecurity risk governance practices", "Executives", "External stakeholders", "Managers", "Other internal partners", "Practitioners", "Risks from emerging technologies", "Security controls"]);
const agree = (v, subj) => { if (!PLURAL.has(subj)) return v; const w = v.split(" "), f = w[0];
  w[0] = f === "is" ? "are" : f === "has" ? "have" : f === "can" ? f : /ies$/.test(f) ? f.slice(0, -3) + "y" : /(sh|ch|ss|x|z)es$/.test(f) ? f.slice(0, -2) : /s$/.test(f) && !/ss$/.test(f) ? f.slice(0, -1) : f;
  return w.join(" "); };
const other = (e, n) => e.a === n ? e.b : e.a, verb = (e, n) => agree(e.a === n ? e.rel : e.inv, n);
const sentence = e => `${e.a} ${agree(e.rel, e.a)} ${e.b}.`;
const llink = n => `<a href="#l-${slug(n)}">${esc(n)}</a>`;
const wrap = (t, w, max) => { const L = []; let cur = "";
  for (const x of t.split(" ")) { if (cur && (cur + " " + x).length > w) { L.push(cur); cur = x; } else cur = cur ? cur + " " + x : x; }
  if (cur) L.push(cur); if (L.length > max) { L.length = max; L[max - 1] = cut(L[max - 1] + " …", w + 1); } return L.map(l => cut(l, w + 2)); };
const cut = (t, m) => t.length > m ? t.slice(0, m - 1) + "…" : t;
const f1 = v => v.toFixed(1);
/* node shapes: circle = concept, rounded square = CSF Category or Function, box = domain, person = role */
const shape = (x, y, t, r, fill) => {
  const st = `fill="${fill}" stroke="var(--bg)" stroke-width="2"`;
  if (t === "k" || t === "f") return `<rect x="${f1(x - r * .9)}" y="${f1(y - r * .9)}" width="${f1(r * 1.8)}" height="${f1(r * 1.8)}" rx="${f1(r * .35)}" ${st}/>`;
  if (t === "r") return `<circle cx="${f1(x)}" cy="${f1(y - r * .5)}" r="${f1(r * .5)}" ${st}/><path d="M${f1(x - r)} ${f1(y + r)}Q${f1(x - r)} ${f1(y)} ${f1(x)} ${f1(y)}Q${f1(x + r)} ${f1(y)} ${f1(x + r)} ${f1(y + r)}Z" ${st}/>`;
  if (t === "d") return `<rect x="${f1(x - r * 1.4)}" y="${f1(y - r * .85)}" width="${f1(r * 2.8)}" height="${f1(r * 1.7)}" rx="${f1(r * .2)}" fill="var(--soft)" stroke="var(--ink)" stroke-width="2"/>`;
  return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" ${st}/>`; };
const legend = (hs, ts, grey) => `<div class="legend">${HD.filter(x => hs.includes(x[0])).map(([h, l, c]) => `<span><svg width="22" height="8" aria-hidden="true"><line x1="0" y1="4" x2="22" y2="4" stroke="${c}" stroke-width="3"/></svg> ${esc(l)}</span>`).join("")}${grey ? `<span><svg width="22" height="8" aria-hidden="true"><line x1="0" y1="4" x2="22" y2="4" stroke="#9aa3a8" stroke-width="2"/></svg> Link between two other concepts</span>` : ""}</div>`
  + `<div class="legend">${[["c", "Concept"], ["k", "CSF Category or Function"], ["d", "Domain"], ["r", "Role"]].filter(([t]) => ts.includes(t) || (t === "k" && ts.includes("f"))).map(([t, l]) => `<span><svg width="16" height="16" viewBox="-9 -9 18 18" aria-hidden="true">${shape(0, 0, t, 7, "var(--mute)")}</svg> ${l}</span>`).join("")}</div>`;

/* Relation list and lens colours: grouped by reader question. Colours meet 4.5:1 on the lens background. */
const HD = [["1","What it is","var(--h1)"],["2","What it does","var(--h2)"],["3","Who is involved","var(--h3)"],["4","Related","var(--h4)"],["5","Includes","var(--h5)"],["6","Affected by","var(--h6)"]];
/* "Affected by" rows sort by kind of link, then verb. No sub-headings. */
const KIND = [["states outcomes for"],
  ["sets priorities for","directs","governs","characterises the rigour of","sets limits for","prioritises","sets objectives for","is the basis for","is updated to reflect"],
  ["implements","updates","plans for","prepares the response to","produces","is compared with","improves","is designed for","helps manage","is stated in","is provided to"],
  ["can compromise","jeopardises","threatens","involves","reduces","is a factor in","exploits","mitigates"],
  ["manages","analyses","protects","assesses","identifies","monitors","secures","is responsible for"],
  ["is a prerequisite for","precedes","triggers","escalates to"],
  ["informs","indicates"],
  ["records","measures","describes","tracks"]];
const KI = {}; KIND.forEach((l, i) => l.forEach(r => KI[r] = i));
const UNMAPPED = new Set();
const kind = e => { if (!(e.rel in KI)) { UNMAPPED.add(e.rel); return KIND.length; } return KI[e.rel]; };
const hd = (e, n) => {
  const subj = e.a === n, role = by[e.a].t === "r" || by[e.b].t === "r";
  if (e.g === "D") return by[n].t === "d" ? "5" : "1";
  if (e.g === "H") return subj ? "1" : "5";
  if (role) return "3";
  if (e.g === "5") return "4";
  if (subj) return "2";
  kind(e);
  return "6";
};
const hcol = h => HD.find(x => x[0] === h)[2], hname = h => HD.find(x => x[0] === h)[1];
const MAXI = 8;
const relList = n => HD.map(([h]) => { const es = lk(n).filter(e => hd(e, n) === h); if (!es.length) return "";
  es.sort((x, y) => (h === "6" ? kind(x) - kind(y) : 0) || verb(x, n).localeCompare(verb(y, n)) || other(x, n).localeCompare(other(y, n)));
  const lim = h === "5" && es.length > MAXI && by[n].t !== "d" ? MAXI : es.length;
  const li = (e, i) => { const o = other(e, n); return `<li${i >= lim ? ' class="xtra" hidden' : ""} data-o="${esc(o)}" data-s="${esc(sentence(e))}"><details${LS.exp ? " open" : ""}><summary><span>${esc(verb(e, n))}</span>${llink(o)}${by[o].t === "r" ? ' <span class="badge sm">Role</span>' : ""}</summary><p class="dd">${esc(by[o].d)}</p></details></li>`; };
  return `<div class="rg" data-h="${h}"><h3 style="--c:${hcol(h)}"><i></i>${esc(hname(h))}</h3><ul>${es.map(li).join("")}</ul>${lim < es.length ? `<button type="button" class="more" data-more="${es.length - lim}" aria-expanded="false">+${es.length - lim} more</button>` : ""}</div>`; }).join("");
/* Copy link: shown on the public site, or when the page is the top window (not inside a preview frame) */
const TOPWIN = (() => { try { return window.top === window.self; } catch (err) { return false; } })();
const CANCOPY = isHttps(CFG.site) || TOPWIN;
const linkFor = c => (isHttps(CFG.site) ? CFG.site.replace(/#.*$/, "") : String(location.href).replace(/#.*$/, "")) + "#l-" + slug(c.n);
/* a concept's domains show as box chips on its card, not as nodes in its rings */
const dchips = c => { if (c.t === "d") return "";
  const es = adj[c.n].filter(e => e.g === "D").sort((x, y) => other(x, c.n).localeCompare(other(y, c.n)));
  return es.length ? `<p class="dchips"><span>${es.length > 1 ? "Domains" : "Domain"}</span>${es.map(e => { const n = other(e, c.n), t = `${c.n} ${verb(e, c.n)} ${n}.`; return `<a class="dchip" href="#l-${slug(n)}" title="${esc(t)}" aria-label="${esc(t)}">${esc(n.replace(/ domain$/, ""))}</a>`; }).join("")}</p>` : ""; };
/* links shown in the lens and the list: domain links only when a domain is at the centre */
const lk = n => by[n].t === "d" ? adj[n] : adj[n].filter(e => e.g !== "D");
function panel(c) {
  return `<section class="dpanel"><div class="dhead"><h1 tabindex="-1">${esc(c.n)}</h1><span class="badge">${TNAME[c.t] || "Concept"}</span>${CANCOPY ? `<button type="button" class="more" data-copy>Copy link</button><span class="cstat" role="status"></span>` : ""}</div>
  <p class="def">${esc(c.d)}</p>${dchips(c)}
  </section>`;
}
let CUR = null, TR = [];
const bitem = c => `<li><a href="#l-${slug(c.n)}"${c.n === CUR ? ' class="cur" aria-current="true"' : ""}>${esc(c.n)}${c.t !== "c" ? ` <span class="badge sm">${TNAME[c.t]}</span>` : ""}<small>${esc(short(c.d))}</small></a></li>`;
/* Header nav: Functions map and Domains map; A to Z is a page linked beside the search box */
const setNav = k => document.querySelectorAll(".nav [data-nav]").forEach(a => { if (a.dataset.nav === k) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
let wasPhone = null;
window.addEventListener("resize", () => { if (phoneW() !== wasPhone) route(); });
/* Usage tips: one collapsible box above every view, open until the reader closes it.
   The only stored value is the flag "csflens-hint" ("0" = closed). */
{ const T = document.querySelector("details.tips"); let open = true; try { open = localStorage.getItem("csflens-hint") !== "0"; } catch (err) { /* storage blocked: open */ }
  T.open = open; T.addEventListener("toggle", () => { try { localStorage.setItem("csflens-hint", T.open ? "1" : "0"); } catch (err) { /* ignore */ } }); }
/* Linked highlight between the lens and the relation list, and the link read as a sentence */
let PIN = null, PINT = "";
const phoneW = () => window.innerWidth < 700;
const DEFSENT = () => phoneW() ? "Tap a line or a list row to read the link as a sentence." : "Point to a line, a concept or a list row to read the link as a sentence.";
function hl(o, txt) {
  const fig = document.getElementById("lensfig"), sent = document.getElementById("sent");
  app.querySelectorAll(".hl").forEach(x => x.classList.remove("hl"));
  if (fig && fig.classList) fig.classList.toggle("hashl", !!o);
  if (o) app.querySelectorAll("[data-o],[data-n]").forEach(x => { if (x.dataset.o === o || x.dataset.n === o) x.classList.add("hl"); });
  if (sent) sent.textContent = txt || DEFSENT();
}
const unhl = () => hl(PIN, PINT);
/* 1 Concept lens: ego network with 1- and 2-step rings */
const LS = {two: false, exp: true, big: false};
let LP = null, LC = null, FIRST = true;
function lens(c) {
  c = c || by["Cybersecurity risk"];
  document.title = "Lens: " + c.n + " · CSF 2.0 Concept Lens";
  const phone = phoneW();
  PIN = null; PINT = "";
  const e1 = lk(c.n);
  const first = {}; e1.forEach(e => { const o = other(e, c.n); if (!(o in first) || +hd(e, c.n) < +hd(first[o], c.n)) first[o] = e; });
  const r1 = Object.keys(first).sort((x, y) => +hd(first[x], c.n) - +hd(first[y], c.n) || x.localeCompare(y));
  /* second step: collapsed by default, shown with a toggle; available on every screen and for any number of links */
  const can2 = r1.some(n => lk(n).some(e => !(other(e, n) in first) && other(e, n) !== c.n));
  const on2 = LS.two && can2, many = r1.length > 12, VB = on2 ? (many || phone ? 900 : 760) : phone ? 500 : 640;
  const why2 = "No second step for this concept";
  const compact = phone && !LS.big, pan = phone && LS.big && on2;
  const big = phone ? `<button type="button" class="more" data-big aria-pressed="${LS.big}">${LS.big ? "View smaller" : "View larger"}</button>` : "";
  const tog = `<div class="ltools">${big}${can2 ? `<button type="button" class="more" data-two aria-pressed="${LS.two}">${LS.two ? "Hide second step" : "Show second step"}</button>` : `<button type="button" class="more" data-two-off disabled aria-disabled="true">${why2}</button>`}</div>`;
  app.innerHTML = `<div class="view">${TR.length ? `<nav class="trail" aria-label="Recently viewed"><span>Recent:</span>${TR.map(llink).join("")}</nav>` : ""}${panel(c)}
  <div class="lensgrid"><div class="gcol">${tog}<div class="fig${compact ? " compact" : ""}${pan ? " pan" : ""}" id="lensfig"${pan ? ' tabindex="0" aria-label="Lens, scroll to see all of it"' : ""}><svg id="ls" viewBox="-${VB} -${VB - 20} ${2 * VB} ${2 * VB - 40}" role="group" aria-label="${esc(c.n)} and the concepts linked to it"></svg></div><p class="sent" id="sent" aria-live="polite">${DEFSENT()}</p><div id="lgd"></div></div>
  <aside class="side" id="lside"><div class="shead"><p class="key" style="margin:0">${e1.length} links. Select a concept to put it in the centre.</p><div class="xall"><button type="button" class="more" data-x="1">Expand all</button><button type="button" class="more" data-x="0">Collapse all</button></div></div><div class="rgs">${relList(c.n)}</div></aside></div></div>`;
  wasPhone = phoneW(); setNav("");
  app.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { LS.exp = b.dataset.x === "1"; app.querySelectorAll("#lside details").forEach(d => d.open = LS.exp); });
  app.querySelectorAll("[data-more]").forEach(b => b.onclick = () => { const on = b.getAttribute("aria-expanded") !== "true"; b.parentElement.querySelectorAll("li.xtra").forEach(li => li.hidden = !on); b.setAttribute("aria-expanded", String(on)); b.textContent = on ? "Show fewer" : "+" + b.dataset.more + " more"; });
  app.querySelectorAll("[data-two]").forEach(b => b.onclick = () => { LS.two = !LS.two; lens(c); const t = app.querySelector("[data-two]"); if (t) t.focus(); });
  app.querySelectorAll("[data-big]").forEach(b => b.onclick = () => { LS.big = !LS.big; lens(c); const t = app.querySelector("[data-big]"); if (t) t.focus(); });
  app.querySelectorAll("[data-copy]").forEach(b => b.onclick = () => { const url = linkFor(c), st = app.querySelector(".cstat");
    const done = ok => { if (!st) return; if (ok) st.textContent = "Link copied"; else { st.innerHTML = `<input class="curl" readonly aria-label="Link to this concept" value="${esc(url)}">`; const i = st.querySelector("input"); if (i) { i.focus(); i.select(); } } };
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(() => done(true), () => done(false)); else done(false); } catch (err) { done(false); } });
  app.querySelectorAll("#lside li[data-o]").forEach(li => { const on = () => hl(li.dataset.o, li.dataset.s); li.addEventListener("mouseenter", on); li.addEventListener("focusin", on); li.addEventListener("mouseleave", unhl); li.addEventListener("focusout", unhl); });
  const s = document.getElementById("ls");
  const R1 = on2 ? (many || phone ? 270 : 250) : phone ? 200 : many ? 230 : 300, R2 = on2 && (many || phone) ? 620 : 500, pos = {[c.n]: {x: 0, y: 0}};
  r1.forEach((n, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, r1.length); pos[n] = {x: R1 * Math.cos(a), y: R1 * Math.sin(a), a}; });
  let r2 = [], e2 = [];
  if (on2) {
    const cand = {};
    r1.forEach(n => lk(n).forEach(e => { const o = other(e, n); if (o in pos) return; if (e.g === "D") return; const sc = (e.g === "H" ? 1 : 0); if (!(o in cand) || sc < cand[o].sc) cand[o] = {sc, par: n, e}; }));
    r2 = Object.keys(cand).sort((x, y) => cand[x].sc - cand[y].sc || x.localeCompare(y));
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
  const among = E.filter(e => e.g !== "D" && e.a !== c.n && e.b !== c.n && r1.includes(e.a) && r1.includes(e.b));
  const line = (e, w, op, main) => { const A = pos[e.a], B = pos[e.b], o = main ? other(e, c.n) : (e.a in first ? e.b : e.a);
    const xy = `x1="${f1(A.x)}" y1="${f1(A.y)}" x2="${f1(B.x)}" y2="${f1(B.y)}"`, da = `data-o="${esc(o)}" data-s="${esc(sentence(e))}"`;
    return `<line ${xy} ${da} stroke="${main ? hcol(hd(e, c.n)) : "#9aa3a8"}" stroke-width="${w}" stroke-opacity="${op}" ${e.p ? 'stroke-dasharray="7 5"' : ""}><title>${esc(sentence(e))}</title></line>`
      + (main ? `<line class="hit" ${xy} ${da} stroke="transparent" stroke-width="${phone ? 28 : 18}"/>` : ""); };
  const showLab = !phone && r1.length <= 12, radial1 = r1.length > 12;
  const cb = (() => { const fz = c.t === "d" ? (phone ? 34 : 30) : phone ? 30 : 24, CL = c.t === "d" ? wrap(c.n.replace(/ domain$/, ""), 13, 3) : wrap(c.n, 18, 3), w = Math.max(...CL.map(l => l.length)) * fz * .58 + 32, h = CL.length * fz * 1.15 + 18;
    const dom = c.t === "d"; return { fz, CL, h, dom, W: dom ? w + 28 : w, H: dom ? h + 28 : h }; })();
  /* place each link label clear of the centre box: start past the box edge on that line */
  const labAt = (o, txt) => { const R = Math.hypot(o.x, o.y) || 1, ux = Math.abs(o.x) / R, uy = Math.abs(o.y) / R,
      edge = Math.min(ux > .001 ? cb.W / 2 / ux : 1e9, uy > .001 ? cb.H / 2 / uy : 1e9), room = R - edge - 34,
      fs = Math.max(13, Math.min(18, room / (txt.length * .6))), half = txt.length * fs * .3, t = Math.min(Math.max(.7, (edge + half + 16) / R), (R - 18 - half) / R);
    return [o.x * t, o.y * t, fs]; };
  const elab = e1.map(e => { const o = pos[other(e, c.n)], k = adj[c.n].filter(x => other(x, c.n) === other(e, c.n)).indexOf(e);
    const [lx, ly, lf] = labAt(o, verb(e, c.n)), left = o.x < -0.01, deg = Math.atan2(o.y, o.x) * 180 / Math.PI + (left ? 180 : 0);
    return showLab ? `<text transform="rotate(${f1(deg)} ${f1(lx)} ${f1(ly)})" x="${f1(lx)}" y="${f1(ly + (k ? 20 : -7))}" text-anchor="middle" class="ev" data-o="${esc(other(e, c.n))}" data-s="${esc(sentence(e))}" style="fill:${hcol(hd(e, c.n))};font-size:${f1(lf)}px">${esc(verb(e, c.n))}</text>` : ""; }).join("");
  const node = (n, ring) => { const P = pos[n], cc = by[n], right = Math.cos(P.a || 0) >= -0.01, rr = ring === 1 ? 12 : 8, fs = phone && on2 ? (ring === 1 ? 30 : 24) : phone ? (radial1 ? 26 : 32) : ring === 1 ? (radial1 ? (on2 ? 19 : 20) : on2 ? 22 : 25) : (r2.length > 60 ? 15 : 18);
    const rad = ring === 2 || radial1, vert = !rad && Math.abs(Math.cos(P.a || 0)) < .15, up = Math.sin(P.a || 0) < 0, L = ring === 2 ? [cut(n, phone ? 18 : 26)] : rad ? [cut(n, on2 ? (phone ? 12 : 20) : phone ? 16 : 34)] : wrap(n, phone ? 14 : on2 ? 16 : 20, 3), k = L.length - 1;
    const tx = vert ? P.x : P.x + (right ? 1 : -1) * (rr + 6), ty = vert ? P.y + (up ? -(rr + 8) - k * fs * 1.1 : rr + fs) : P.y + fs * .35 - k * fs * .55;
    const rot = rad ? ` transform="rotate(${f1((P.a || 0) * 180 / Math.PI + (right ? 0 : 180))} ${f1(P.x)} ${f1(P.y)})"` : "";
    return `<g data-n="${esc(n)}" class="ln" tabindex="0" role="link" aria-label="${esc(n)}: put in the centre">${shape(P.x, P.y, cc.t, rr, `var(${col(cc.f[0])})`)}<text${rot} x="${f1(tx)}" y="${f1(ty)}" text-anchor="${vert ? "middle" : right ? "start" : "end"}" style="font-size:${fs}px">${L.map((l, i) => `<tspan x="${f1(tx)}"${i ? ` dy="${f1(fs * 1.1)}"` : ""}>${esc(l)}</tspan>`).join("")}</text><title>${esc(n)}</title></g>`; };
  s.innerHTML = e2.map(e => line(e, 1.4, .5)).join("") + among.map(e => line(e, 1.2, .35)).join("") + e1.map(e => line(e, 2.6, .9, true)).join("") + elab
    + r2.map(n => node(n, 2)).join("") + r1.map(n => node(n, 1)).join("")
    + (() => { const { fz, CL, h, dom, W, H } = cb;
      return `<g class="ctr"><rect x="${f1(-W / 2)}" y="${f1(-H / 2)}" width="${f1(W)}" height="${f1(H)}" rx="${dom ? 8 : f1(h / 2)}" fill="${dom ? "var(--soft)" : "var(--teal)"}"${dom ? ' stroke="var(--ink)" stroke-width="4"' : ""}/><text text-anchor="middle" y="${f1(-(CL.length - 1) * fz * .575 + fz * .35)}" style="font-size:${fz}px;font-weight:700;fill:${dom ? "var(--ink)" : "var(--bg)"};stroke:none">${CL.map((l, i) => `<tspan x="0"${i ? ` dy="${f1(fz * 1.15)}"` : ""}>${esc(l)}</tspan>`).join("")}</text></g>`; })()
    + (r1.length ? "" : `<text y="90" text-anchor="middle" style="fill:var(--mute)">No links for this concept</text>`);
  const lg = document.getElementById("lgd"); if (lg) lg.innerHTML = legend([...new Set(adj[c.n].map(e => hd(e, c.n)))], [...new Set([...r1, ...r2].map(n => by[n].t))], among.length + e2.length > 0);
  const go = n => { location.hash = "l-" + slug(n); };
  const sentsFor = n => n in first ? adj[c.n].filter(e => other(e, c.n) === n).map(sentence).join(" ") : e2.filter(e => e.a === n || e.b === n).map(sentence).join(" ");
  s.querySelectorAll("g[data-n]").forEach(g => { const n = g.dataset.n, on = () => hl(n, sentsFor(n));
    g.onclick = () => go(n); g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); go(n); } });
    g.addEventListener("mouseenter", on); g.addEventListener("focus", on); g.addEventListener("mouseleave", unhl); g.addEventListener("blur", unhl); });
  s.querySelectorAll("line.hit, text.ev").forEach(x => { x.addEventListener("mouseenter", () => hl(x.dataset.o, x.dataset.s)); x.addEventListener("mouseleave", unhl);
    x.addEventListener("click", ev => { ev.stopPropagation(); PIN = x.dataset.o; PINT = x.dataset.s; hl(PIN, PINT); }); });
  s.addEventListener("click", ev => { if (ev.target === s) { PIN = null; PINT = ""; hl(null); } });
  /* re-centre animation: nodes move from their old place; none when the reader asks for reduced motion */
  const RM = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!RM && LP && LC !== c.n && typeof requestAnimationFrame === "function") {
    const gs = [...s.querySelectorAll("g[data-n]"), ...s.querySelectorAll("g.ctr")];
    s.classList.add("anim0");
    gs.forEach(g => { const n = g.dataset.n || c.n, P = pos[n], O = LP[n] || {x: 0, y: 0}; g.style.transform = `translate(${f1(O.x - P.x)}px,${f1(O.y - P.y)}px)`; });
    requestAnimationFrame(() => requestAnimationFrame(() => { s.classList.remove("anim0"); s.classList.add("anim"); gs.forEach(g => g.style.transform = ""); }));
  }
  LP = pos; LC = c.n;
  if (pan) { const f = document.getElementById("lensfig"); if (f) { f.scrollLeft = (f.scrollWidth - f.clientWidth) / 2; f.scrollTop = (f.scrollHeight - f.clientHeight) / 2; } }
}

/* 0 Home: the six CSF Functions, Govern in the centre. Drawn in the Lens style, not the NIST wheel graphic. */
const FCODE = {Govern: "GV", Identify: "ID", Protect: "PR", Detect: "DE", Respond: "RS", Recover: "RC"};
const fnode = f => by[`${f} (${FCODE[f]})`];
function home() {
  document.title = "CSF 2.0 Concept Lens";
  LP = null; LC = null;
  const F6 = FN.slice(0, 6), cnt = f => D.filter(c => c.f.includes(f)).length, phone = phoneW();
  const ring = F6.slice(1), RR = 330, pos = {};
  ring.forEach((x, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / ring.length; pos[x[0]] = {x: RR * Math.cos(a), y: RR * Math.sin(a)}; });
  pos.Govern = {x: 0, y: 0};
  const gov = fnode("Govern"), lk = gov ? adj[gov.n].filter(e => e.a === gov.n && e.rel === "sets priorities for").map(e => by[e.b].n) : [];
  const nd = ([f, v, note]) => { const P = pos[f], r = f === "Govern" ? 118 : 100, c = fnode(f), n = c ? c.n : f;
    return `<g class="fn" data-f="${esc(f)}" data-n="${esc(n)}" tabindex="0" role="link" aria-label="${esc(n)}: ${cnt(f)} concepts. Open in the lens"><circle cx="${f1(P.x)}" cy="${f1(P.y)}" r="${r}" fill="var(--bg)" stroke="var(${v})" stroke-width="${f === "Govern" ? 14 : 10}"/>
    <text x="${f1(P.x)}" y="${f1(P.y - 8)}" text-anchor="middle" style="font-size:${phone ? 40 : 34}px;font-weight:700">${esc(f)}</text><text x="${f1(P.x)}" y="${f1(P.y + 30)}" text-anchor="middle" style="font-size:${phone ? 30 : 22}px;fill:var(--mute)">${FCODE[f]} · ${cnt(f)}${phone ? "" : " concepts"}</text><title>${esc(n)}</title></g>`; };
  const lines = ring.filter(([f]) => { const c = fnode(f); return c && lk.includes(c.n); }).map(([f]) => { const P = pos[f], d = Math.hypot(P.x, P.y), ux = P.x / d, uy = P.y / d;
    return `<line x1="${f1(ux * 125)}" y1="${f1(uy * 125)}" x2="${f1(P.x - ux * 108)}" y2="${f1(P.y - uy * 108)}" stroke="var(--h2)" stroke-width="3" stroke-opacity=".7"/>`; }).join("");
  const card = ([f, v, note]) => { const c = fnode(f); return `<li class="fcard" style="--c:var(${v})"><h3><a href="#l-${slug(c ? c.n : f)}">${esc(c ? c.n : f)}</a></h3><p>${esc(c ? short(c.d) : note)}</p><p class="fmeta">${cnt(f)} concepts</p></li>`; };
  app.innerHTML = `<div class="view"><section class="dpanel"><div class="dhead"><h1 tabindex="-1">CSF 2.0 Concept Lens</h1><span class="badge">Start</span></div>
  <p class="def">The six CSF 2.0 Functions. Govern is in the centre: it sets priorities for the other five. Select a Function to open it in the lens.</p></section><div class="lensgrid"><div class="gcol"><div class="fig" id="homefig"><svg id="hs" viewBox="-500 -480 1000 960" role="group" aria-label="The six CSF 2.0 Functions">
  <circle cx="0" cy="0" r="${RR}" fill="none" stroke="var(--rule)" stroke-width="3"/>${lines}${F6.map(nd).join("")}</svg></div>
  <p class="sent">Lines: Govern sets priorities for the Function (CSWP 29). The circle groups the five Functions; it does not show a sequence. "CSF structure" concepts (Core, Profiles, Tiers) are not a Function. Find them with search or Browse A to Z.</p></div>
  <ul class="fcards">${F6.map(card).join("")}</ul></div></div>`;
  wasPhone = phoneW(); setNav("home");
  app.querySelectorAll("#hs g.fn").forEach(g => { const go = () => { location.hash = "l-" + slug(g.dataset.n); };
    g.onclick = go; g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); go(); } }); });
}

/* Domains page: the 16 domains as boxes, in lanes by the CSF Function of their first CSF Category */
function domains() {
  document.title = "Security domains · CSF 2.0 Concept Lens"; LP = null; LC = null;
  const cnt = c => adj[c.n].filter(e => e.g === "D").length;
  const box = c => `<li><a class="dbox" href="#l-${slug(c.n)}" aria-label="${esc(c.n)}: ${cnt(c)} concepts. Open in the lens"><b>${esc(c.n.replace(/ domain$/, ""))}</b><span class="dn2">${cnt(c)} concepts</span><span class="ds2">${esc(c.d)}</span>${c.f.length > 1 ? `<span class="da2">Also ${esc(c.f.slice(1).join(", "))}</span>` : ""}</a></li>`;
  const lanes = FN.slice(0, 6).map(([f, v]) => { const ds = DD.filter(c => c.f[0] === f); if (!ds.length) return "";
    return `<section class="dlane" style="--c:var(${v})" aria-labelledby="dl-${FCODE[f]}"><h2 id="dl-${FCODE[f]}"><i aria-hidden="true"></i><span>${esc(f)}<small>${ds.length} ${ds.length > 1 ? "domains" : "domain"}</small></span></h2><ul class="dboxes">${ds.map(box).join("")}</ul></section>`; }).join("");
  app.innerHTML = `<div class="view"><section class="dpanel"><div class="dhead"><h1 tabindex="-1">Security domains</h1><span class="badge">Map</span></div>
  <p class="def">16 groups of CSF 2.0 Categories, proposed by the author. They are not a NIST term. Select a domain to see its concepts in the lens.</p></section>
  <div class="dlanes">${lanes}</div>
  <p class="sent">Each row is the CSF Function of the domain's first CSF Category. "Also" names the other Functions that the domain covers.</p></div>`;
  wasPhone = phoneW(); setNav("domains");
}
/* A to Z index page */
function az() {
  document.title = "A to Z · CSF 2.0 Concept Lens"; LP = null; LC = null;
  const letters = [...new Set(D.map(c => c.n[0].toUpperCase()))].sort();
  app.innerHTML = `<div class="view"><section class="dpanel"><div class="dhead"><h1 tabindex="-1">A to Z</h1><span class="badge">Index</span></div>
  <p class="def">${CN.length} concepts, ${CK.length} CSF Categories, ${CF.length} CSF Functions, ${DD.length} domains and ${RO.length} roles. Select a name to open it in the lens.</p></section>
  <nav class="baz" aria-label="Letters">${letters.map(L => `<a href="#az-${L}" data-j="az-${L}">${L}</a>`).join("")}</nav>
  <div class="azcols">${letters.map(L => `<h2 id="az-${L}">${L}</h2><ul class="blist">${sorted(D.filter(c => c.n[0].toUpperCase() === L)).map(bitem).join("")}</ul>`).join("")}</div></div>`;
  app.querySelectorAll("[data-j]").forEach(a => a.onclick = ev => { ev.preventDefault(); const h = document.getElementById(a.dataset.j); if (h && h.scrollIntoView) h.scrollIntoView({block: "start"}); });
  wasPhone = phoneW(); setNav("");
}

function route(nav) {
  let h = ""; try { h = decodeURIComponent(location.hash.slice(1)); } catch (err) { h = ""; }
  const c = D.find(x => "l-" + slug(x.n) === h || "c-" + slug(x.n) === h);
  if (!c) { if (CUR) TR = [CUR, ...TR.filter(x => x !== CUR)].slice(0, 5); CUR = null;
    const view = h === "domains" ? domains : h === "az" ? az : home; view(); window.scrollTo(0, 0);
    const an = document.getElementById("announce"); if (an) an.textContent = h === "domains" ? "Map of the 16 security domains." : h === "az" ? "A to Z index." : "Start: the six CSF 2.0 Functions.";
    if (nav && !FIRST) { const h1 = app.querySelector("h1"); if (h1 && h1.focus) h1.focus({preventScroll: true}); }
    FIRST = false; return; }
  if (CUR && CUR !== c.n) TR = [CUR, ...TR.filter(x => x !== CUR)].slice(0, 5);
  CUR = c.n; TR = TR.filter(x => x !== CUR);
  lens(c);
  window.scrollTo(0, 0);
  const an = document.getElementById("announce"); if (an) an.textContent = `${c.n}, ${TNAME[c.t] || "Concept"}. ${lk(c.n).length} links.`;
  if (nav && !FIRST) { const h1 = app.querySelector("h1"); if (h1 && h1.focus) h1.focus({preventScroll: true}); }
  FIRST = false;
}
/* Search: names first, then definitions; close matches when nothing matches exactly */
const q = document.getElementById("q"), hits = document.getElementById("hits");
let sel = -1;
const showHits = on => { hits.style.display = on ? "block" : "none"; q.setAttribute("aria-expanded", String(on)); if (!on) q.removeAttribute("aria-activedescendant"); };
const lev = (a, b, m) => { if (Math.abs(a.length - b.length) > m) return m + 1; let p = Array.from({length: b.length + 1}, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const r = [i]; let best = i; for (let j = 1; j <= b.length; j++) { r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); best = Math.min(best, r[j]); } if (best > m) return m + 1; p = r; }
  return p[b.length]; };
const fuzzy = t => { const qw = t.split(/\s+/).filter(w => w.length >= 4); if (!qw.length) return [];
  return D.map(c => { const nw = c.n.toLowerCase().split(/[^a-z0-9.]+/).filter(Boolean); let sc = 0;
    for (const w of qw) { const m = w.length >= 8 ? 2 : 1, d = Math.min(...nw.map(x => lev(w, x, m))); if (d > m) return null; sc += d; } return [c, sc]; })
    .filter(Boolean).sort((a, b) => a[1] - b[1] || a[0].n.localeCompare(b[0].n)).slice(0, 8); };
const opt = ([c], i) => `<a id="h-${i}" href="#l-${slug(c.n)}" role="option" aria-selected="false">${esc(c.n)}${c.t !== "c" ? ` <span class="badge sm">${TNAME[c.t]}</span>` : ""}<small>${esc(short(c.d))}</small></a>`;
q.addEventListener("input", () => {
  const t = q.value.trim().toLowerCase(); sel = -1;
  if (t.length < 2) { showHits(false); return; }
  const r = D.map(c => [c, c.n.toLowerCase().includes(t) ? (c.n.toLowerCase().startsWith(t) ? 0 : 1) : c.d.toLowerCase().includes(t) ? 2 : 9]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1] || a[0].n.localeCompare(b[0].n)).slice(0, 12);
  const f = r.length ? [] : fuzzy(t);
  hits.innerHTML = r.length ? r.map(opt).join("") : f.length ? `<p class="hnote">No exact match. Close matches:</p>` + f.map(opt).join("") : `<p class="hnote">No concept matches "${esc(q.value)}"</p>`;
  showHits(true);
});
q.addEventListener("keydown", e => {
  if (e.key === "Escape") { showHits(false); return; }
  const a = [...hits.querySelectorAll("a[href]")]; if (!a.length) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + a.length) % a.length; a.forEach((x, i) => { x.classList.toggle("on", i === sel); x.setAttribute("aria-selected", String(i === sel)); }); q.setAttribute("aria-activedescendant", a[sel].id); }
  if (e.key === "Enter") { location.hash = a[Math.max(sel, 0)].getAttribute("href").slice(1); }
});
document.addEventListener("keydown", e => {
  const tg = e.target || {}, tn = tg.tagName || "";
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tn) || tg.isContentEditable;
  if (e.key === "/" && !typing) { e.preventDefault(); q.focus(); }
});
window.addEventListener("hashchange", () => { showHits(false); q.value = ""; route(true); });
document.addEventListener("click", e => { if (!e.target.closest(".sw")) showHits(false); });
route();
}
