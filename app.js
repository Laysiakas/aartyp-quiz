(() => {
"use strict";
const DATA = window.QUIZ_DATA || [];
const BY_ID = new Map(DATA.map(d => [d.id, d]));
const SETS = [
  {id:"aartyp", label:"AArtyP Acronyms"},
  {id:"all", label:"All"},
  {id:"march", label:"MARCH PAWS"},
  {id:"notes", label:"Field Notes"},
  {id:"missed", label:"Missed only"}
];
const SET_NAMES = {aartyp:"AArtyP Acronyms", march:"MARCH PAWS", notes:"Field Notes"};
const KEY = "aartyp-quiz-v1";

const defaults = {mode:"quiz", set:"aartyp", dir:"a2m", diff:"hard", round:"10", settingsOpen:true};
let store = load();
function load(){
  const s = {prefs:{...defaults}, missed:[], stats:{answered:0, correct:0, bestStreak:0}};
  try{
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if(raw && typeof raw === "object"){
      Object.assign(s.prefs, raw.prefs || {});
      if(Array.isArray(raw.missed)) s.missed = raw.missed.filter(id => BY_ID.has(id));
      Object.assign(s.stats, raw.stats || {});
    }
  }catch(e){}
  const p = s.prefs;
  if(!["quiz","cards","type","list"].includes(p.mode)) p.mode = "quiz";
  if(!SETS.some(x => x.id === p.set)) p.set = "aartyp";
  if(!["a2m","m2a"].includes(p.dir)) p.dir = "a2m";
  if(!["hard","standard"].includes(p.diff)) p.diff = "hard";
  if(!["10","20","all"].includes(String(p.round))) p.round = "10";
  p.round = String(p.round);
  return s;
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(store)); }catch(e){} }

const $ = sel => document.querySelector(sel);
const main = $("#main");

function pool(){
  const set = store.prefs.set;
  if(set === "all") return DATA.slice();
  if(set === "missed"){ const m = new Set(store.missed); return DATA.filter(d => m.has(d.id)); }
  return DATA.filter(d => d.set === set);
}
function setCount(id){
  if(id === "all") return DATA.length;
  if(id === "missed") return store.missed.length;
  return DATA.filter(d => d.set === id).length;
}

function shuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function norm(s){
  return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
}

const promptOf = (it, dir) => dir === "a2m" ? it.a : it.m;
const answerOf = (it, dir) => dir === "a2m" ? it.m : it.a;

function options(it, dir, diff){
  const correct = answerOf(it, dir);
  let ds;
  if(diff === "hard"){
    ds = (dir === "a2m" ? it.hd : it.ad).slice(0,3);
  }else{
    const same = DATA.filter(o => o.id !== it.id && o.set === it.set);
    const other = DATA.filter(o => o.id !== it.id && o.set !== it.set);
    const pick = shuffle(same).concat(shuffle(other));
    ds = [];
    const seen = new Set([norm(correct)]);
    for(const o of pick){ const v = answerOf(o, dir); if(!seen.has(norm(v))){ seen.add(norm(v)); ds.push(v); } if(ds.length === 3) break; }
  }
  return shuffle([correct, ...ds]).map(t => ({t, ok: t === correct}));
}

let round = null;
let view = "setup"; // setup | play
function startRound(){
  const p = pool();
  let items = shuffle(p);
  const n = store.prefs.round === "all" ? items.length : Math.min(parseInt(store.prefs.round,10), items.length);
  items = items.slice(0, n);
  round = {items, i:0, score:0, streak:0, missedRound:[], answered:false, chosen:null, typed:"", revealed:false, known:0, review:0, opts:null, result:null};
  prepare();
}
function prepare(){
  if(!round || round.i >= round.items.length) return;
  const it = round.items[round.i];
  round.answered = false; round.chosen = null; round.typed = ""; round.revealed = false; round.result = null;
  round.opts = store.prefs.mode === "quiz" ? options(it, store.prefs.dir, store.prefs.diff) : null;
}

function markMissed(id){ if(!store.missed.includes(id)) store.missed.push(id); save(); }
function clearMissed(id){ const k = store.missed.indexOf(id); if(k >= 0){ store.missed.splice(k,1); save(); } }
function recordAnswer(it, ok){
  store.stats.answered++;
  if(ok){ store.stats.correct++; round.streak++; if(round.streak > store.stats.bestStreak) store.stats.bestStreak = round.streak; round.score++; clearMissed(it.id); }
  else { round.streak = 0; round.missedRound.push(it.id); markMissed(it.id); }
  save();
}

function renderControls(){
  const mode = store.prefs.mode;
  const isList = mode === "list";
  const playing = view === "play" && !isList && !!round;
  const finished = playing && round.i >= round.items.length;
  document.body.className = playing ? (finished ? "view-summary" : "view-play") : "view-setup";
  $("#settings").hidden = isList;
  $("#startWrap").hidden = isList;
  const sb = $("#startBtn");
  sb.disabled = !pool().length;
  sb.textContent = store.prefs.set === "missed" ? "Start missed drill" : "Start";
  const pb = $("#playbar");
  pb.hidden = !(playing && !finished);
  if(playing && !finished){
    const total = round.items.length;
    const cards = mode === "cards";
    $("#playPos").innerHTML = (cards ? "Card" : "Question") + " <b>" + (round.i + 1) + "</b> / " + total;
    $("#playScore").innerHTML = cards ? "Knew <b>" + round.known + "</b>, review <b>" + round.review + "</b>" : "Score <b>" + round.score + "</b>, streak <b>" + round.streak + "</b>";
    $("#playFill").style.width = Math.round(round.i / total * 100) + "%";
  }
  document.querySelectorAll(".mode").forEach(b => b.setAttribute("aria-selected", String(b.dataset.mode === store.prefs.mode)));
  const chips = $("#setChips");
  chips.innerHTML = SETS.filter(s => s.id !== "missed" || store.missed.length > 0 || store.prefs.set === "missed")
    .map(s => `<button type="button" class="chip" data-set="${s.id}" aria-pressed="${store.prefs.set === s.id}">${esc(s.label)} (${setCount(s.id)})</button>`).join("");
  document.querySelectorAll("#dirSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dir === store.prefs.dir)));
  document.querySelectorAll("#diffSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.diff === store.prefs.diff)));
  document.querySelectorAll("#roundSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.round === store.prefs.round)));
  const st = store.stats;
  const acc = st.answered ? Math.round(st.correct / st.answered * 100) : 0;
  $("#statsLine").textContent = `All time: ${st.correct}/${st.answered} correct (${acc}%), best streak ${st.bestStreak}. Missed items: ${store.missed.length}.`;
  $("#resetMissed").hidden = store.missed.length === 0;
  $("#diffSeg").closest(".field").style.display = mode === "quiz" ? "" : "none";
  $("#roundSeg").closest(".row2").style.display = isList ? "none" : "";
  $("#dirSeg").closest(".field").style.display = isList ? "none" : "";
}

function render(){
  renderControls();
  const mode = store.prefs.mode;
  if(mode === "list") return renderList();
  if(view !== "play"){
    main.innerHTML = !pool().length && store.prefs.set === "missed" ? `<div class="card empty">No missed items. Nice work.</div>` : "";
    return;
  }
  if(!round) startRound();
  if(round.i >= round.items.length) return renderSummary();
  if(mode === "quiz") renderQuiz();
  else if(mode === "cards") renderCards();
  else renderType();
}

function head(kind){
  const total = round.items.length;
  const pct = Math.round(round.i / total * 100);
  let right = "";
  if(kind === "cards") right = `Knew <b>${round.known}</b>, review <b>${round.review}</b>`;
  else right = `Score <b>${round.score}</b>, streak <b>${round.streak}</b>`;
  return `<div class="progress"><span>${kind === "cards" ? "Card" : "Question"} <b>${round.i + 1}</b> / ${total}</span><span>${right}</span></div><div class="bar"><i style="width:${pct}%"></i></div>`;
}
function noteHtml(it){ return it.note ? `<p class="note">Note: ${esc(it.note)}</p>` : ""; }
function catTag(it){ return `<span class="tag">${esc(SET_NAMES[it.set])}</span>`; }

function renderQuiz(){
  const it = round.items[round.i];
  const dir = store.prefs.dir;
  const letters = ["A","B","C","D"];
  const opts = round.opts.map((o, k) => {
    let cls = "opt" + (dir === "m2a" ? " term-opt" : "");
    if(round.answered){
      if(o.ok) cls += " correct";
      else if(k === round.chosen) cls += " wrong";
      else cls += " dim";
    }
    return `<button type="button" class="${cls}" data-k="${k}" ${round.answered ? "disabled" : ""}><span class="k">${letters[k]}</span><span class="t">${esc(o.t)}</span></button>`;
  }).join("");
  let fb = "";
  if(round.answered){
    const ok = round.result;
    fb = `<div class="feedback ${ok ? "ok" : "no"}" role="status"><p class="verdict">${ok ? "Correct" : "Wrong"}</p>` +
      (ok ? "" : `<p>Answer: <b>${esc(it.a)}</b>, ${esc(it.m)}</p>`) +
      noteHtml(it) + `</div>` +
      `<div class="actions"><button type="button" class="btn primary" id="nextBtn">${round.i + 1 < round.items.length ? "Next" : "See results"}</button></div>`;
  }
  main.innerHTML =     `<div class="card"><p class="prompt-label">${dir === "a2m" ? "What does this mean?" : "Which term is this?"}</p>` +
    `<p class="prompt ${dir === "a2m" ? "term" : "meaning"}">${esc(promptOf(it, dir))}</p>${store.prefs.set !== it.set ? catTag(it) : ""}</div>` +
    `<div class="options">${opts}</div>` + fb;
  if(round.answered) $("#nextBtn").focus({preventScroll:true});
}

function renderCards(){
  const it = round.items[round.i];
  const dir = store.prefs.dir;
  const front = promptOf(it, dir), back = answerOf(it, dir);
  const frontCls = dir === "a2m" ? "answer term" : "answer";
  const backCls = dir === "m2a" ? "answer term" : "answer";
  let body;
  if(!round.revealed){
    body = `<p class="prompt-label">${dir === "a2m" ? "Term" : "Meaning"}</p><div class="${frontCls}">${esc(front)}</div><div class="hint">Tap to reveal</div>`;
  }else{
    body = `<div class="small">${esc(front)}</div><div class="${backCls}">${esc(back)}</div>` +
      (it.note ? `<div class="small" style="color:var(--amber)">Note: ${esc(it.note)}</div>` : "");
  }
  const actions = round.revealed
    ? `<div class="actions"><button type="button" class="btn bad" id="reviewBtn">Need review</button><button type="button" class="btn good" id="knewBtn">Knew it</button></div>`
    : `<div class="actions"><button type="button" class="btn primary" id="revealBtn">Reveal</button></div>`;
  main.innerHTML = `<button type="button" class="flash" id="flash" aria-label="${round.revealed ? "Card answer" : "Show answer"}">${body}</button>` + actions;
}

function checkTyped(it, dir, val){
  const v = norm(val);
  if(!v) return false;
  const answers = [answerOf(it, dir)];
  if(it.al){
    if(dir === "a2m") answers.push(...it.al.filter(x => x.length > 1));
    else if(it.set === "march") answers.push(...it.al.filter(x => x.length === 1));
  }
  if(dir === "a2m" && it.m.includes(" / ")) it.m.split(" / ").forEach(x => answers.push(x));
  return answers.some(a => norm(a) === v);
}

function renderType(){
  const it = round.items[round.i];
  const dir = store.prefs.dir;
  let fb = "";
  if(round.answered){
    const ok = round.result;
    fb = `<div class="feedback ${ok ? "ok" : "no"}" role="status"><p class="verdict">${ok ? "Correct" : "Wrong"}</p>` +
      (!ok && round.typed ? `<p>You typed: ${esc(round.typed)}</p>` : "") +
      `<p>Answer: <b>${esc(it.a)}</b>, ${esc(it.m)}</p>` + noteHtml(it) + `</div>` +
      `<div class="actions"><button type="button" class="btn primary" id="nextBtn">${round.i + 1 < round.items.length ? "Next" : "See results"}</button></div>`;
  }
  main.innerHTML =     `<div class="card"><p class="prompt-label">${dir === "a2m" ? "Type the meaning" : "Type the term"}</p>` +
    `<p class="prompt ${dir === "a2m" ? "term" : "meaning"}">${esc(promptOf(it, dir))}</p>${store.prefs.set !== it.set ? catTag(it) : ""}</div>` +
    (round.answered ? "" :
    `<form class="type-form" id="typeForm" autocomplete="off"><label class="sr" for="typeInput">Your answer</label>` +
    `<input id="typeInput" name="answer" type="text" enterkeyhint="done" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${dir === "a2m" ? "Meaning" : "Term"}">` +
    `<div class="actions"><button type="button" class="btn" id="skipBtn">Skip</button><button type="submit" class="btn primary">Check</button></div></form>`) + fb;
  const inp = $("#typeInput");
  if(inp && matchMedia("(pointer:fine)").matches) inp.focus({preventScroll:true});
  if(round.answered) $("#nextBtn").focus({preventScroll:true});
}

function renderSummary(){
  const mode = store.prefs.mode;
  const total = round.items.length;
  const got = mode === "cards" ? round.known : round.score;
  const pct = total ? Math.round(got / total * 100) : 0;
  const missIds = [...new Set(round.missedRound)];
  const miss = missIds.map(id => BY_ID.get(id)).map(it => `<li><b>${esc(it.a)}</b>: ${esc(it.m)}</li>`).join("");
  main.innerHTML = `<div class="card summary"><h2>Round finished</h2><p class="big">${got} / ${total}</p><p>${pct}% ${mode === "cards" ? "known" : "correct"}</p>` +
    (miss ? `<p class="prompt-label" style="text-align:left">Missed this round</p><ul class="miss-list">${miss}</ul>` : `<p>Nothing missed this round.</p>`) +
    `<div class="actions"><button type="button" class="btn primary" id="againBtn">New round</button>` +
    (store.missed.length ? `<button type="button" class="btn" id="missedBtn">Drill missed (${store.missed.length})</button>` : "") +
    `<button type="button" class="btn" id="setupBtn">Settings</button></div></div>`;
}

let listQuery = "", listCat = "all";
function renderList(){
  const q = norm(listQuery);
  let items = DATA.filter(d => listCat === "all" || (listCat === "missed" ? store.missed.includes(d.id) : d.set === listCat));
  if(q) items = items.filter(d => norm([d.a, d.m, d.note || ""].join(" ")).includes(q));
  const rows = items.map(d => `<li><span class="ra">${esc(d.a)}${store.missed.includes(d.id) ? '<span class="rmiss">missed</span>' : ""}</span><span class="rm">${esc(d.m)}${d.note ? `<span class="rn">${esc(d.note)}</span>` : ""}</span></li>`).join("");
  const existing = $("#listSearch");
  const keepFocus = existing && document.activeElement === existing;
  main.innerHTML = `<div class="list-tools"><input id="listSearch" type="search" placeholder="Search term, meaning or note" value="${esc(listQuery)}" aria-label="Search">` +
    `<select id="listCat" aria-label="Category"><option value="all">All (${DATA.length})</option><option value="aartyp">AArtyP Acronyms (${setCount("aartyp")})</option><option value="march">MARCH PAWS (${setCount("march")})</option><option value="notes">Field Notes (${setCount("notes")})</option>${store.missed.length ? `<option value="missed">Missed (${store.missed.length})</option>` : ""}</select></div>` +
    `<div class="progress"><span><b>${items.length}</b> items</span></div>` +
    (rows ? `<ul class="ref">${rows}</ul>` : `<div class="card empty">No matches.</div>`);
  $("#listCat").value = listCat;
  if(keepFocus){ const s = $("#listSearch"); s.focus({preventScroll:true}); s.setSelectionRange(s.value.length, s.value.length); }
}

function next(){
  round.i++;
  prepare();
  render();
  window.scrollTo(0, 0);
}

// ---------- events ----------
document.querySelectorAll(".mode").forEach(b => b.addEventListener("click", () => {
  if(store.prefs.mode === b.dataset.mode) return;
  store.prefs.mode = b.dataset.mode; view = "setup"; save(); render();
}));
$("#setChips").addEventListener("click", e => {
  const b = e.target.closest("[data-set]"); if(!b) return;
  store.prefs.set = b.dataset.set; save(); startRound(); render();
});
$("#dirSeg").addEventListener("click", e => {
  const b = e.target.closest("[data-dir]"); if(!b) return;
  store.prefs.dir = b.dataset.dir; save(); startRound(); render();
});
$("#diffSeg").addEventListener("click", e => {
  const b = e.target.closest("[data-diff]"); if(!b) return;
  store.prefs.diff = b.dataset.diff; save(); startRound(); render();
});
$("#roundSeg").addEventListener("click", e => {
  const b = e.target.closest("[data-round]"); if(!b) return;
  store.prefs.round = b.dataset.round; save(); startRound(); render();
});
$("#startBtn").addEventListener("click", () => { if(!pool().length) return; startRound(); view = "play"; render(); window.scrollTo(0, 0); });
$("#exitBtn").addEventListener("click", () => { view = "setup"; round = null; render(); window.scrollTo(0, 0); });
$("#resetMissed").addEventListener("click", () => {
  store.missed = []; if(store.prefs.set === "missed") store.prefs.set = "aartyp"; save(); render();
});
main.addEventListener("click", e => {
  const mode = store.prefs.mode;
  const opt = e.target.closest(".opt");
  if(opt && mode === "quiz" && round && !round.answered){
    const k = +opt.dataset.k;
    round.chosen = k; round.answered = true;
    round.result = !!round.opts[k].ok;
    recordAnswer(round.items[round.i], round.result);
    render();
    return;
  }
  if(e.target.closest("#nextBtn")){ next(); return; }
  if(e.target.closest("#againBtn")){ startRound(); view = "play"; render(); window.scrollTo(0, 0); return; }
  if(e.target.closest("#setupBtn")){ view = "setup"; round = null; render(); window.scrollTo(0, 0); return; }
  if(e.target.closest("#missedBtn")){ store.prefs.set = "missed"; save(); startRound(); view = "play"; render(); window.scrollTo(0, 0); return; }
  if(mode === "cards" && round){
    if((e.target.closest("#flash") && !round.revealed) || e.target.closest("#revealBtn")){ round.revealed = true; render(); return; }
    const it = round.items[round.i];
    if(e.target.closest("#knewBtn")){ round.known++; clearMissed(it.id); next(); return; }
    if(e.target.closest("#reviewBtn")){ round.review++; round.missedRound.push(it.id); markMissed(it.id); next(); return; }
  }
  if(e.target.closest("#skipBtn") && mode === "type" && round && !round.answered){
    round.answered = true; round.result = false; round.typed = "";
    recordAnswer(round.items[round.i], false); render();
  }
});
main.addEventListener("submit", e => {
  if(e.target.id !== "typeForm") return;
  e.preventDefault();
  if(!round || round.answered) return;
  const val = $("#typeInput").value;
  if(!norm(val)) return;
  const it = round.items[round.i];
  round.typed = val.trim();
  round.answered = true;
  round.result = checkTyped(it, store.prefs.dir, val);
  recordAnswer(it, round.result);
  render();
});
main.addEventListener("input", e => {
  if(e.target.id === "listSearch"){ listQuery = e.target.value; renderList(); }
});
main.addEventListener("change", e => {
  if(e.target.id === "listCat"){ listCat = e.target.value; renderList(); }
});
document.addEventListener("keydown", e => {
  if(store.prefs.mode !== "quiz" || !round || e.ctrlKey || e.metaKey || e.altKey) return;
  if(round.i >= round.items.length) return;
  if(/input|select|textarea/i.test((e.target.tagName || ""))) return;
  if(!round.answered){
    const map = {a:0,b:1,c:2,d:3,"1":0,"2":1,"3":2,"4":3};
    const k = map[e.key.toLowerCase()];
    if(k != null){ const btn = main.querySelector(`.opt[data-k="${k}"]`); if(btn) btn.click(); }
  }else if(e.key === "Enter"){ e.preventDefault(); next(); }
});

render();

window.__quiz = { get round(){ return round; }, get view(){ return view; }, store: () => store, DATA };

if("serviceWorker" in navigator){
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); deferredPrompt = e;
  const b = $("#installBtn"); b.hidden = false;
  b.onclick = async () => { b.hidden = true; if(deferredPrompt){ deferredPrompt.prompt(); deferredPrompt = null; } };
});
})();
