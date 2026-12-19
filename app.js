(() => {
"use strict";
const RAW_EN = window.QUIZ_DATA || [];
const RAW_LT_MAP = window.QUIZ_DATA_LT || {};

function buildLtData(){
  return RAW_EN.map(en => {
    const tr = RAW_LT_MAP[en.id];
    if(!tr) return {...en};
    const singleCharAl = (en.al || []).filter(x => x.length === 1);
    const mergedAl = [...singleCharAl, ...(tr.al || [])];
    return {
      id: en.id,
      set: en.set,
      a: tr.a || en.a,
      m: tr.m,
      hd: tr.hd,
      ad: tr.ad || en.ad,
      ...(tr.altMeanings ? {altMeanings: tr.altMeanings} : {}),
      ...(tr.altAl ? {altAl: tr.altAl} : {}),
      ...(tr.note ? {note: tr.note} : {}),
      ...(mergedAl.length ? {al: mergedAl} : {})
    };
  });
}

const DATA_BY_LANG = { en: RAW_EN, lt: buildLtData() };
const BY_ID_EN = new Map(RAW_EN.map(d => [d.id, d]));
const BY_ID_LT = new Map(DATA_BY_LANG.lt.map(d => [d.id, d]));

const I18N = {
  en: {
    pageTitle: "AArtyP Acronym Quiz",
    appTitle: "AArtyP Acronym Quiz",
    appSub: "AArtyP-01(D) · Allied Artillery Publication",
    modes: { quiz: "Quiz", cards: "Flashcards", list: "List" },
    sets: { aartyp: "AArtyP Acronyms", all: "All", march: "MARCH PAWS", notes: "Field Notes", missed: "Missed only" },
    setNames: { aartyp: "AArtyP Acronyms", march: "MARCH PAWS", notes: "Field Notes" },
    lblSet: "Set",
    lblDir: "Direction",
    lblDiff: "Difficulty",
    lblRound: "Round size",
    dirA2m: "Acronym → Meaning",
    dirM2a: "Meaning → Acronym",
    diffStd: "Standard",
    diffStdSub: "4 choices",
    diffHard: "Hard",
    diffHardSub: "Type answer",
    roundAll: "All",
    start: "Start",
    startMissed: "Start missed drill",
    exit: "← Exit",
    exitAria: "Back to setup",
    resetMissed: "Reset missed",
    offlineNote: "Works offline once loaded.",
    installBtn: "Install app",
    statsLine: (c, a, p, b, m) => "All time: " + c + "/" + a + " correct (" + p + "%), best streak " + b + ". Missed items: " + m + ".",
    noMissed: "No missed items. Nice work.",
    cardLabel: "Card",
    questionLabel: "Question",
    cardsScore: (k, r) => "Knew <b>" + k + "</b>, review <b>" + r + "</b>",
    quizScore: (s, st) => "Score <b>" + s + "</b>, streak <b>" + st + "</b>",
    alsoValid: "Also valid: ",
    alsoShort: "Also: ",
    notePrefix: "Note: ",
    correct: "Correct",
    wrong: "Wrong",
    answer: "Answer:",
    youTyped: "You typed:",
    missedLabel: "Missed:",
    next: "Next",
    seeResults: "See results",
    whatMeans: "What does this mean?",
    whichTerm: "Which term is this?",
    typeMeanings: n => "Type the meanings (" + n + " valid)",
    typeMeaning: "Type the meaning",
    typeAcronym: "Type the acronym",
    stepLeft: (m, t, rem) => m + "/" + t + " correct. " + (rem === 1 ? "Enter the other meaning:" : "Enter another meaning:"),
    dupLeft: rem => rem === 1 ? "Already entered. Type the other meaning." : "Already entered. Type another meaning.",
    phOther: "Other meaning",
    phFull: "Type full meaning",
    phAcronym: "Type acronym",
    showAnswer: "Show answer",
    check: "Check",
    cardTerm: "Term",
    cardMeaning: "Meaning",
    tapReveal: "Tap to reveal",
    cardAnswerAria: "Card answer",
    needReview: "Need review",
    knewIt: "Knew it",
    reveal: "Reveal",
    roundFinished: "Round finished",
    pctKnown: "known",
    pctCorrect: "correct",
    missedThisRound: "Missed this round",
    nothingMissed: "Nothing missed this round.",
    newRound: "New round",
    drillMissed: n => "Drill missed (" + n + ")",
    settingsBtn: "Settings",
    missedBadge: "missed",
    searchPh: "Search term, meaning or note",
    searchAria: "Search",
    catAria: "Category",
    listMissedOpt: n => "Missed (" + n + ")",
    itemsCount: n => "<b>" + n + "</b> " + (n === 1 ? "item" : "items"),
    noMatches: "No matches."
  },
  lt: {
    pageTitle: "AArtyP santrumpų testas",
    appTitle: "AArtyP santrumpų testas",
    appSub: "AArtyP-01(D) · Sąjungininkų artilerijos leidinys",
    modes: { quiz: "Testas", cards: "Kortelės", list: "Sąrašas" },
    sets: { aartyp: "AArtyP santrumpos", all: "Visi", march: "MARCH PAWS", notes: "Lauko užrašai", missed: "Tik suklysti" },
    setNames: { aartyp: "AArtyP santrumpos", march: "MARCH PAWS", notes: "Lauko užrašai" },
    lblSet: "Rinkinys",
    lblDir: "Kryptis",
    lblDiff: "Sudėtingumas",
    lblRound: "Raundo dydis",
    dirA2m: "Santrumpa → Reikšmė",
    dirM2a: "Reikšmė → Santrumpa",
    diffStd: "Standartinis",
    diffStdSub: "4 variantai",
    diffHard: "Sunkus",
    diffHardSub: "Įvesti atsakymą",
    roundAll: "Visi",
    start: "Pradėti",
    startMissed: "Kartoti suklystus",
    exit: "← Išeiti",
    exitAria: "Grįžti į nustatymus",
    resetMissed: "Išvalyti suklystus",
    offlineNote: "Veikia be interneto, kai užkraunama.",
    installBtn: "Įdiegti programėlę",
    statsLine: (c, a, p, b, m) => "Iš viso: " + c + "/" + a + " teisingai (" + p + "%), geriausia serija " + b + ". Suklysti: " + m + ".",
    noMissed: "Suklystų nėra. Puikus darbas.",
    cardLabel: "Kortelė",
    questionLabel: "Klausimas",
    cardsScore: (k, r) => "Žinojau <b>" + k + "</b>, kartoti <b>" + r + "</b>",
    quizScore: (s, st) => "Taškai <b>" + s + "</b>, serija <b>" + st + "</b>",
    alsoValid: "Taip pat tinka: ",
    alsoShort: "Taip pat: ",
    notePrefix: "Pastaba: ",
    correct: "Teisingai",
    wrong: "Neteisingai",
    answer: "Atsakymas:",
    youTyped: "Jūsų atsakymas:",
    missedLabel: "Praleista:",
    next: "Kitas",
    seeResults: "Rezultatai",
    whatMeans: "Ką tai reiškia?",
    whichTerm: "Kuri tai santrumpa?",
    typeMeanings: n => "Įveskite reikšmes (" + n + " galimos)",
    typeMeaning: "Įveskite reikšmę",
    typeAcronym: "Įveskite santrumpą",
    stepLeft: (m, t, rem) => m + "/" + t + " teisingai. " + (rem === 1 ? "Įveskite kitą reikšmę:" : "Įveskite dar vieną reikšmę:"),
    dupLeft: rem => rem === 1 ? "Jau įvesta. Įveskite kitą reikšmę." : "Jau įvesta. Įveskite dar vieną reikšmę.",
    phOther: "Kita reikšmė",
    phFull: "Įveskite pilną reikšmę",
    phAcronym: "Įveskite santrumpą",
    showAnswer: "Rodyti atsakymą",
    check: "Tikrinti",
    cardTerm: "Santrumpa",
    cardMeaning: "Reikšmė",
    tapReveal: "Palieskite, kad pamatytumėte",
    cardAnswerAria: "Kortelės atsakymas",
    needReview: "Reikia kartoti",
    knewIt: "Žinojau",
    reveal: "Rodyti",
    roundFinished: "Raundas baigtas",
    pctKnown: "žinota",
    pctCorrect: "teisingai",
    missedThisRound: "Suklysta šiame raunde",
    nothingMissed: "Šiame raunde klaidų nebuvo.",
    newRound: "Naujas raundas",
    drillMissed: n => "Kartoti suklystus (" + n + ")",
    settingsBtn: "Nustatymai",
    missedBadge: "suklysta",
    searchPh: "Ieškoti santrumpos, reikšmės ar pastabos",
    searchAria: "Paieška",
    catAria: "Kategorija",
    listMissedOpt: n => "Suklysti (" + n + ")",
    itemsCount: n => {
      const m10 = n % 10, m100 = n % 100;
      const w = (m10 === 1 && m100 !== 11) ? "įrašas" : (m10 >= 2 && m10 <= 9 && (m100 < 12 || m100 > 19)) ? "įrašai" : "įrašų";
      return "<b>" + n + "</b> " + w;
    },
    noMatches: "Atitikmenų nerasta."
  }
};

const SET_IDS = ["aartyp", "all", "march", "notes", "missed"];
const KEY = "aartyp-quiz-v1";

const defaults = {mode:"quiz", set:"aartyp", dir:"a2m", diff:"standard", round:"10", lang:"en"};
let store = load();
function load(){
  const s = {prefs:{...defaults}, missed:[], stats:{answered:0, correct:0, bestStreak:0}};
  try{
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if(raw && typeof raw === "object"){
      Object.assign(s.prefs, raw.prefs || {});
      if(Array.isArray(raw.missed)) s.missed = raw.missed.filter(id => BY_ID_EN.has(id));
      Object.assign(s.stats, raw.stats || {});
    }
  }catch(e){}
  const p = s.prefs;
  if(p.mode === "type"){ p.mode = "quiz"; p.diff = "hard"; }
  if(!["quiz","cards","list"].includes(p.mode)) p.mode = "quiz";
  if(!SET_IDS.includes(p.set)) p.set = "aartyp";
  if(!["a2m","m2a"].includes(p.dir)) p.dir = "a2m";
  if(!["standard","hard"].includes(p.diff)) p.diff = "standard";
  if(!["10","20","all"].includes(String(p.round))) p.round = "10";
  if(!["en","lt"].includes(p.lang)) p.lang = "en";
  p.round = String(p.round);
  return s;
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(store)); }catch(e){} }

const lang = () => store.prefs.lang;
const tr = () => I18N[lang()];
const currentData = () => DATA_BY_LANG[lang()];
const byId = id => (lang() === "lt" ? BY_ID_LT : BY_ID_EN).get(id);

const $ = sel => document.querySelector(sel);
const main = $("#main");

function pool(){
  const data = currentData();
  const set = store.prefs.set;
  if(set === "all") return data.slice();
  if(set === "missed"){ const m = new Set(store.missed); return data.filter(d => m.has(d.id)); }
  return data.filter(d => d.set === set);
}
function setCount(id){
  const data = currentData();
  if(id === "all") return data.length;
  if(id === "missed") return store.missed.length;
  return data.filter(d => d.set === id).length;
}

function shuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function norm(s){
  return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
}

const promptOf = (it, dir) => dir === "a2m" ? it.a : it.m;
const answerOf = (it, dir) => dir === "a2m" ? it.m : it.a;

function hardOptions(it, dir){
  const correct = answerOf(it, dir);
  const ds = (dir === "a2m" ? it.hd : it.ad).slice(0, 3);
  return shuffle([correct, ...ds]).map(t => ({t, ok: t === correct}));
}

function slotsOf(it, dir){
  if(dir === "m2a"){
    const al = [it.a];
    if(it.set === "march" && it.al) al.push(...it.al.filter(x => x.length === 1));
    if(it.id === "pace") al.push("PACE");
    return [{text: it.a, aliases: al}];
  }
  const primaryAliases = [it.m];
  if(it.al) primaryAliases.push(...it.al.filter(x => x.length > 1));
  if(it.m.includes(" / ")) it.m.split(" / ").forEach(x => primaryAliases.push(x));
  const slots = [{text: it.m, aliases: primaryAliases}];
  (it.altMeanings || []).forEach((am, idx) => {
    const extra = (it.altAl && it.altAl[idx]) ? it.altAl[idx] : [];
    slots.push({text: am, aliases: [am, ...extra]});
  });
  return slots;
}

function slotMatches(slot, val){
  const v = norm(val);
  if(!v) return false;
  return slot.aliases.some(a => norm(a) === v);
}

let round = null;
let view = "setup"; // setup | play

function startRound(){
  const p = pool();
  let items = shuffle(p);
  const n = store.prefs.round === "all" ? items.length : Math.min(parseInt(store.prefs.round,10), items.length);
  items = items.slice(0, n);
  round = {
    items, i:0, score:0, streak:0, missedRound:[],
    answered:false, chosen:null, typed:"", revealed:false,
    known:0, review:0, opts:null, result:null,
    slots:null, matched:[], dupHint:""
  };
  prepare();
}

function prepare(){
  if(!round || round.i >= round.items.length) return;
  const it = round.items[round.i];
  round.answered = false; round.chosen = null; round.typed = ""; round.revealed = false; round.result = null;
  round.matched = []; round.dupHint = "";
  const isQuiz = store.prefs.mode === "quiz";
  round.opts = (isQuiz && store.prefs.diff === "standard") ? hardOptions(it, store.prefs.dir) : null;
  round.slots = (isQuiz && store.prefs.diff === "hard") ? slotsOf(it, store.prefs.dir) : null;
}

function markMissed(id){ if(!store.missed.includes(id)) store.missed.push(id); save(); }
function clearMissed(id){ const k = store.missed.indexOf(id); if(k >= 0){ store.missed.splice(k,1); save(); } }
function recordAnswer(it, ok){
  store.stats.answered++;
  if(ok){ store.stats.correct++; round.streak++; if(round.streak > store.stats.bestStreak) store.stats.bestStreak = round.streak; round.score++; clearMissed(it.id); }
  else { round.streak = 0; round.missedRound.push(it.id); markMissed(it.id); }
  save();
}

function applyStaticLabels(){
  const t = tr();
  document.documentElement.lang = lang();
  document.title = t.pageTitle;
  $("#appTitle").textContent = t.appTitle;
  $("#appSub").textContent = t.appSub;
  document.querySelectorAll("#langSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang())));
  document.querySelectorAll(".mode").forEach(b => { b.textContent = t.modes[b.dataset.mode]; });
  $("#lblSet").textContent = t.lblSet;
  $("#lblDir").textContent = t.lblDir;
  $("#lblDiff").textContent = t.lblDiff;
  $("#lblRound").textContent = t.lblRound;
  $('#dirSeg [data-dir="a2m"]').textContent = t.dirA2m;
  $('#dirSeg [data-dir="m2a"]').textContent = t.dirM2a;
  $('#diffSeg [data-diff="standard"]').innerHTML = "<span>" + esc(t.diffStd) + "</span><small>" + esc(t.diffStdSub) + "</small>";
  $('#diffSeg [data-diff="hard"]').innerHTML = "<span>" + esc(t.diffHard) + "</span><small>" + esc(t.diffHardSub) + "</small>";
  $("#roundAllBtn").textContent = t.roundAll;
  $("#exitBtn").textContent = t.exit;
  $("#exitBtn").setAttribute("aria-label", t.exitAria);
  $("#resetMissed").textContent = t.resetMissed;
  $("#offlineNote").textContent = t.offlineNote;
  $("#installBtn").textContent = t.installBtn;
}

function renderControls(){
  applyStaticLabels();
  const t = tr();
  const mode = store.prefs.mode;
  const isList = mode === "list";
  const playing = view === "play" && !isList && !!round;
  const finished = playing && round.i >= round.items.length;
  document.body.className = playing ? (finished ? "view-summary" : "view-play") : "view-setup";
  $("#settings").hidden = isList;
  $("#startWrap").hidden = isList;
  const sb = $("#startBtn");
  sb.disabled = !pool().length;
  sb.textContent = store.prefs.set === "missed" ? t.startMissed : t.start;
  const pb = $("#playbar");
  pb.hidden = !(playing && !finished);
  if(playing && !finished){
    const total = round.items.length;
    const cards = mode === "cards";
    $("#playPos").innerHTML = (cards ? t.cardLabel : t.questionLabel) + " <b>" + (round.i + 1) + "</b> / " + total;
    $("#playScore").innerHTML = cards ? t.cardsScore(round.known, round.review) : t.quizScore(round.score, round.streak);
    $("#playFill").style.width = Math.round(round.i / total * 100) + "%";
  }
  document.querySelectorAll(".mode").forEach(b => b.setAttribute("aria-selected", String(b.dataset.mode === mode)));
  const chips = $("#setChips");
  chips.innerHTML = SET_IDS.filter(id => id !== "missed" || store.missed.length > 0 || store.prefs.set === "missed")
    .map(id => '<button type="button" class="chip" data-set="' + id + '" aria-pressed="' + (store.prefs.set === id) + '">' + esc(t.sets[id]) + ' (' + setCount(id) + ')</button>').join("");
  document.querySelectorAll("#dirSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dir === store.prefs.dir)));
  document.querySelectorAll("#diffSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.diff === store.prefs.diff)));
  document.querySelectorAll("#roundSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.round === store.prefs.round)));
  const st = store.stats;
  const acc = st.answered ? Math.round(st.correct / st.answered * 100) : 0;
  $("#statsLine").textContent = t.statsLine(st.correct, st.answered, acc, st.bestStreak, store.missed.length);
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
    main.innerHTML = !pool().length && store.prefs.set === "missed" ? '<div class="card empty">' + esc(tr().noMissed) + '</div>' : "";
    return;
  }
  if(!round) startRound();
  if(round.i >= round.items.length) return renderSummary();
  if(mode === "cards") renderCards();
  else if(store.prefs.diff === "hard") renderHardType();
  else renderQuiz();
}

function altHtml(it){
  return (it.altMeanings && it.altMeanings.length) ? '<p class="alt">' + esc(tr().alsoValid) + esc(it.altMeanings.join(" / ")) + '</p>' : "";
}
function noteHtml(it){ return it.note ? '<p class="note">' + esc(tr().notePrefix) + esc(it.note) + '</p>' : ""; }
function catTag(it){ return '<span class="tag">' + esc(tr().setNames[it.set]) + '</span>'; }

function renderQuiz(){
  const t = tr();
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
    return '<button type="button" class="' + cls + '" data-k="' + k + '"' + (round.answered ? " disabled" : "") + '><span class="k">' + letters[k] + '</span><span class="t">' + esc(o.t) + '</span></button>';
  }).join("");
  let fb = "";
  if(round.answered){
    const ok = round.result;
    fb = '<div class="feedback ' + (ok ? "ok" : "no") + '" role="status"><p class="verdict">' + esc(ok ? t.correct : t.wrong) + '</p>' +
      (ok ? "" : '<p>' + esc(t.answer) + ' <b>' + esc(it.a) + '</b>, ' + esc(it.m) + '</p>') +
      altHtml(it) + noteHtml(it) + '</div>' +
      '<div class="actions"><button type="button" class="btn primary" id="nextBtn">' + esc(round.i + 1 < round.items.length ? t.next : t.seeResults) + '</button></div>';
  }
  main.innerHTML = '<div class="card"><p class="prompt-label">' + esc(dir === "a2m" ? t.whatMeans : t.whichTerm) + '</p>' +
    '<p class="prompt ' + (dir === "a2m" ? "term" : "meaning") + '">' + esc(promptOf(it, dir)) + '</p>' + (store.prefs.set !== it.set ? catTag(it) : "") + '</div>' +
    '<div class="options">' + opts + '</div>' + fb;
  if(round.answered) $("#nextBtn").focus({preventScroll:true});
}

function renderHardType(forceFocus){
  const t = tr();
  const it = round.items[round.i];
  const dir = store.prefs.dir;
  const slots = round.slots;
  const matchedPills = round.matched.length
    ? '<div class="matched-list">' + round.matched.map(idx => '<div class="matched-pill"><span class="chk">&#10003;</span><span>' + esc(slots[idx].text) + '</span></div>').join("") + '</div>'
    : "";

  let body = "";
  if(round.answered){
    const ok = round.result;
    const missedSlots = slots.filter((_, idx) => !round.matched.includes(idx));
    let details = "";
    if(!ok && round.typed) details += '<p>' + esc(t.youTyped) + ' ' + esc(round.typed) + '</p>';
    if(!ok && round.matched.length && missedSlots.length){
      details += '<p>' + esc(t.missedLabel) + ' <b>' + esc(missedSlots.map(s => s.text).join(" / ")) + '</b></p>';
    }else if(!ok){
      details += '<p>' + esc(t.answer) + ' <b>' + esc(it.a) + '</b>, ' + esc(it.m) + '</p>';
      if(it.altMeanings && it.altMeanings.length) details += altHtml(it);
    }else{
      details += '<p><b>' + esc(it.a) + '</b>, ' + esc(it.m) + '</p>';
      if(it.altMeanings && it.altMeanings.length) details += altHtml(it);
    }
    body = matchedPills +
      '<div class="feedback ' + (ok ? "ok" : "no") + '" role="status"><p class="verdict">' + esc(ok ? t.correct : t.wrong) + '</p>' +
      details + noteHtml(it) + '</div>' +
      '<div class="actions"><button type="button" class="btn primary" id="nextBtn">' + esc(round.i + 1 < round.items.length ? t.next : t.seeResults) + '</button></div>';
  }else{
    const rem = slots.length - round.matched.length;
    let step = "";
    if(round.matched.length > 0){
      step = '<p class="type-step">' + esc(t.stepLeft(round.matched.length, slots.length, rem)) + '</p>';
    }
    const dup = round.dupHint ? '<p class="dup-hint" role="alert">' + esc(round.dupHint) + '</p>' : "";
    const ph = dir === "a2m" ? (round.matched.length > 0 ? t.phOther : t.phFull) : t.phAcronym;
    body = matchedPills +
      '<form class="type-wrap" id="typeForm" autocomplete="off">' +
      step +
      '<input id="typeInput" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="' + esc(ph) + '">' +
      dup +
      '<div class="actions"><button type="button" class="btn" id="skipBtn">' + esc(t.showAnswer) + '</button><button type="submit" class="btn primary">' + esc(t.check) + '</button></div></form>';
  }

  const label = dir === "a2m"
    ? (slots.length > 1 ? t.typeMeanings(slots.length) : t.typeMeaning)
    : t.typeAcronym;
  main.innerHTML = '<div class="card"><p class="prompt-label">' + esc(label) + '</p>' +
    '<p class="prompt ' + (dir === "a2m" ? "term" : "meaning") + '">' + esc(promptOf(it, dir)) + '</p>' + (store.prefs.set !== it.set ? catTag(it) : "") + '</div>' + body;

  const inp = $("#typeInput");
  if(inp && (forceFocus || round.matched.length > 0 || round.dupHint || matchMedia("(pointer:fine)").matches)){
    inp.focus({preventScroll:true});
  }
  if(round.answered) $("#nextBtn").focus({preventScroll:true});
}

function renderCards(){
  const t = tr();
  const it = round.items[round.i];
  const dir = store.prefs.dir;
  const front = promptOf(it, dir), back = answerOf(it, dir);
  const frontCls = dir === "a2m" ? "answer term" : "answer";
  const backCls = dir === "m2a" ? "answer term" : "answer";
  let body;
  if(!round.revealed){
    body = '<p class="prompt-label">' + esc(dir === "a2m" ? t.cardTerm : t.cardMeaning) + '</p><div class="' + frontCls + '">' + esc(front) + '</div><div class="hint">' + esc(t.tapReveal) + '</div>';
  }else{
    body = '<div class="small">' + esc(front) + '</div><div class="' + backCls + '">' + esc(back) + '</div>' +
      ((it.altMeanings && it.altMeanings.length) ? '<div class="alt-card">' + esc(t.alsoShort) + esc(it.altMeanings.join(" / ")) + '</div>' : "") +
      (it.note ? '<div class="small" style="color:var(--amber)">' + esc(t.notePrefix) + esc(it.note) + '</div>' : "");
  }
  const actions = round.revealed
    ? '<div class="actions"><button type="button" class="btn bad" id="reviewBtn">' + esc(t.needReview) + '</button><button type="button" class="btn good" id="knewBtn">' + esc(t.knewIt) + '</button></div>'
    : '<div class="actions"><button type="button" class="btn primary" id="revealBtn">' + esc(t.reveal) + '</button></div>';
  main.innerHTML = '<button type="button" class="flash" id="flash" aria-label="' + esc(round.revealed ? t.cardAnswerAria : t.showAnswer) + '">' + body + '</button>' + actions;
}

function renderSummary(){
  const t = tr();
  const mode = store.prefs.mode;
  const total = round.items.length;
  const got = mode === "cards" ? round.known : round.score;
  const pct = total ? Math.round(got / total * 100) : 0;
  const missIds = [...new Set(round.missedRound)];
  const miss = missIds.map(id => byId(id)).map(it => '<li><b>' + esc(it.a) + '</b>: ' + esc(it.m) + (it.altMeanings && it.altMeanings.length ? ' <span style="color:var(--green)">(' + esc(t.alsoShort) + esc(it.altMeanings.join(" / ")) + ')</span>' : "") + '</li>').join("");
  main.innerHTML = '<div class="card summary"><h2>' + esc(t.roundFinished) + '</h2><p class="big">' + got + ' / ' + total + '</p><p>' + pct + '% ' + esc(mode === "cards" ? t.pctKnown : t.pctCorrect) + '</p>' +
    (miss ? '<p class="prompt-label" style="text-align:left">' + esc(t.missedThisRound) + '</p><ul class="miss-list">' + miss + '</ul>' : '<p>' + esc(t.nothingMissed) + '</p>') +
    '<div class="actions"><button type="button" class="btn primary" id="againBtn">' + esc(t.newRound) + '</button>' +
    (store.missed.length ? '<button type="button" class="btn" id="missedBtn">' + esc(t.drillMissed(store.missed.length)) + '</button>' : "") +
    '<button type="button" class="btn" id="setupBtn">' + esc(t.settingsBtn) + '</button></div></div>';
}

let listQuery = "", listCat = "all";
function renderList(){
  const t = tr();
  const data = currentData();
  const q = norm(listQuery);
  let items = data.filter(d => listCat === "all" || (listCat === "missed" ? store.missed.includes(d.id) : d.set === listCat));
  if(q) items = items.filter(d => norm([d.a, d.m, ...(d.altMeanings || []), d.note || ""].join(" ")).includes(q));
  const rows = items.map(d =>
    '<li><span class="ra">' + esc(d.a) + (store.missed.includes(d.id) ? '<span class="rmiss">' + esc(t.missedBadge) + '</span>' : "") + '</span>' +
    '<span class="rm">' + esc(d.m) +
    ((d.altMeanings && d.altMeanings.length) ? '<span class="ra-alt">' + esc(t.alsoShort) + esc(d.altMeanings.join(" / ")) + '</span>' : "") +
    (d.note ? '<span class="rn">' + esc(d.note) + '</span>' : "") +
    '</span></li>'
  ).join("");
  const existing = $("#listSearch");
  const keepFocus = existing && document.activeElement === existing;
  main.innerHTML = '<div class="list-tools"><input id="listSearch" type="search" placeholder="' + esc(t.searchPh) + '" value="' + esc(listQuery) + '" aria-label="' + esc(t.searchAria) + '">' +
    '<select id="listCat" aria-label="' + esc(t.catAria) + '"><option value="all">' + esc(t.sets.all) + ' (' + data.length + ')</option><option value="aartyp">' + esc(t.sets.aartyp) + ' (' + setCount("aartyp") + ')</option><option value="march">' + esc(t.sets.march) + ' (' + setCount("march") + ')</option><option value="notes">' + esc(t.sets.notes) + ' (' + setCount("notes") + ')</option>' + (store.missed.length ? '<option value="missed">' + esc(t.listMissedOpt(store.missed.length)) + '</option>' : "") + '</select></div>' +
    '<div class="progress"><span>' + t.itemsCount(items.length) + '</span></div>' +
    (rows ? '<ul class="ref">' + rows + '</ul>' : '<div class="card empty">' + esc(t.noMatches) + '</div>');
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
$("#langSeg").addEventListener("click", e => {
  const b = e.target.closest("[data-lang]"); if(!b) return;
  if(store.prefs.lang === b.dataset.lang) return;
  store.prefs.lang = b.dataset.lang;
  round = null;
  save();
  render();
});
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
  if(opt && mode === "quiz" && store.prefs.diff === "standard" && round && !round.answered){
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
  if(e.target.closest("#skipBtn") && mode === "quiz" && store.prefs.diff === "hard" && round && !round.answered){
    round.answered = true; round.result = false; round.typed = ""; round.dupHint = "";
    recordAnswer(round.items[round.i], false); render();
  }
});

main.addEventListener("submit", e => {
  if(e.target.id !== "typeForm") return;
  e.preventDefault();
  if(!round || round.answered) return;
  const inp = $("#typeInput");
  const val = inp.value;
  if(!norm(val)) return;
  const it = round.items[round.i];
  const slots = round.slots;

  // Check unmatched slots first
  const matchIdx = slots.findIndex((s, idx) => !round.matched.includes(idx) && slotMatches(s, val));
  if(matchIdx >= 0){
    round.matched.push(matchIdx);
    round.dupHint = "";
    if(round.matched.length === slots.length){
      round.answered = true;
      round.result = true;
      recordAnswer(it, true);
      render();
    }else{
      renderHardType(true);
    }
    return;
  }

  // Check if user re-entered an already matched meaning
  const alreadyIdx = slots.findIndex((s, idx) => round.matched.includes(idx) && slotMatches(s, val));
  if(alreadyIdx >= 0){
    const rem = slots.length - round.matched.length;
    round.dupHint = tr().dupLeft(rem);
    renderHardType(true);
    return;
  }

  // Wrong answer
  round.typed = val.trim();
  round.dupHint = "";
  round.answered = true;
  round.result = false;
  recordAnswer(it, false);
  render();
});

main.addEventListener("input", e => {
  if(e.target.id === "listSearch"){ listQuery = e.target.value; renderList(); }
});
main.addEventListener("change", e => {
  if(e.target.id === "listCat"){ listCat = e.target.value; renderList(); }
});

document.addEventListener("keydown", e => {
  if(store.prefs.mode !== "quiz" || view !== "play" || !round || e.ctrlKey || e.metaKey || e.altKey) return;
  if(round.i >= round.items.length) return;
  if(/input|select|textarea/i.test((e.target.tagName || ""))) return;
  if(!round.answered && store.prefs.diff === "standard"){
    const map = {a:0,b:1,c:2,d:3,"1":0,"2":1,"3":2,"4":3};
    const k = map[e.key.toLowerCase()];
    if(k != null){ const btn = main.querySelector('.opt[data-k="' + k + '"]'); if(btn) btn.click(); }
  }else if(round.answered && e.key === "Enter"){
    e.preventDefault(); next();
  }
});

render();

window.__quiz = {
  get round(){ return round; },
  get view(){ return view; },
  get lang(){ return lang(); },
  get DATA(){ return currentData(); },
  DATA_BY_LANG,
  store: () => store,
  slotsOf,
  slotMatches
};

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
