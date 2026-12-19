(() => {
"use strict";
const RAW_EN = window.QUIZ_DATA || [];
const RAW_LT_MAP = window.QUIZ_DATA_LT || {};
const DOC_EN = window.DOCTRINE_DATA || [];
const DOC_LT_MAP = window.DOCTRINE_DATA_LT || {};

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
      ...(tr.exp ? {exp: tr.exp} : {}),
      ...(mergedAl.length ? {al: mergedAl} : {})
    };
  });
}

function buildLtDoctrine(){
  return DOC_EN.map(en => {
    const tr = DOC_LT_MAP[en.id];
    if(!tr) return {...en};
    return {
      id: en.id,
      topic: en.topic,
      q: tr.q,
      a: tr.a,
      d: tr.d,
      cite: tr.cite || en.cite,
      exp: tr.exp
    };
  });
}

const DATA_BY_LANG = { en: RAW_EN, lt: buildLtData() };
const DOC_BY_LANG = { en: DOC_EN, lt: buildLtDoctrine() };
const BY_ID_EN = new Map(RAW_EN.map(d => [d.id, d]));
const BY_ID_LT = new Map(DATA_BY_LANG.lt.map(d => [d.id, d]));
const DOC_ID_EN = new Map(DOC_EN.map(d => [d.id, d]));
const DOC_ID_LT = new Map(DOC_BY_LANG.lt.map(d => [d.id, d]));

const I18N = {
  en: {
    pageTitle: "AArtyP Acronym Quiz",
    appTitle: "AArtyP Acronym Quiz",
    appSub: "AArtyP-01(D) · Allied Artillery Publication",
    tracks: { acronyms: "Acronyms", doctrine: "Doctrine", vehicles: "Vehicles" },
    modes: { quiz: "Quiz", cards: "Flashcards", list: "List" },
    sets: { aartyp: "AArtyP Acronyms", all: "All", march: "MARCH PAWS", notes: "Field Notes", missed: "Missed only" },
    setNames: { aartyp: "AArtyP Acronyms", march: "MARCH PAWS", notes: "Field Notes" },
    docTopics: {
      all: "All",
      cff: "CFF & MTO",
      cmd: "Commands & Adjustment",
      tle: "TLE & Survey",
      tgt: "Targets & BDA",
      mun: "Illum, Smoke & PGMs",
      rol: "Observer Roles",
      missed: "Missed only"
    },
    lblSet: "Set",
    lblTopic: "Topic",
    lblDir: "Direction",
    lblDiff: "Difficulty",
    lblRound: "Round size",
    lblFeedback: "Answer feedback",
    fbEnd: "At end of test",
    fbInstant: "Right away",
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
    docPromptLabel: "AArtyP-01(D) Doctrine",
    typeMeanings: n => "Type the meanings (" + n + " valid)",
    typeMeaning: "Type the meaning",
    typeAcronym: "Type the acronym",
    stepLeft: (m, t, rem) => m + "/" + t + " correct. " + (rem === 1 ? "Enter the other meaning:" : "Enter another meaning:"),
    dupLeft: rem => rem === 1 ? "Already entered. Type the other meaning." : "Already entered. Type another meaning.",
    phOther: "Other meaning",
    phFull: "Type full meaning",
    phAcronym: "Type acronym",
    showAnswer: "Show answer",
    skipBtn: "Skip",
    check: "Check",
    submitBtn: "Submit",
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
    searchPh: "Search term, meaning or explanation",
    showAllExp: "Show all explanations",
    hideAllExp: "Hide all explanations",
    explainAria: "Explanation",
    docSearchPh: "Search question, answer, citation or explanation",
    searchAria: "Search",
    catAria: "Category",
    listMissedOpt: n => "Missed (" + n + ")",
    itemsCount: n => "<b>" + n + "</b> " + (n === 1 ? "item" : "items"),
    noMatches: "No matches.",
    reviewHeading: "Question review",
    reviewAll: n => "All (" + n + ")",
    reviewMissed: n => "Missed (" + n + ")",
    yourAnswer: "Your answer:",
    correctAnswer: "Correct:",
    skipped: "Skipped",
    noMissedReview: "No missed questions in this round."
  },
  lt: {
    pageTitle: "AArtyP santrumpų testas",
    appTitle: "AArtyP santrumpų testas",
    appSub: "AArtyP-01(D) · Sąjungininkų artilerijos leidinys",
    tracks: { acronyms: "Santrumpos", doctrine: "Doktrina", vehicles: "Technika" },
    modes: { quiz: "Testas", cards: "Kortelės", list: "Sąrašas" },
    sets: { aartyp: "AArtyP santrumpos", all: "Visi", march: "MARCH PAWS", notes: "Lauko užrašai", missed: "Tik suklysti" },
    setNames: { aartyp: "AArtyP santrumpos", march: "MARCH PAWS", notes: "Lauko užrašai" },
    docTopics: {
      all: "Visi",
      cff: "Ugnies iškvietimas ir MTO",
      cmd: "Komandos ir koregavimas",
      tle: "TLE ir topografija",
      tgt: "Taikiniai ir BDA",
      mun: "Apšvietimas, dūmai ir PGM",
      rol: "Žvalgų vaidmenys",
      missed: "Tik suklysti"
    },
    lblSet: "Rinkinys",
    lblTopic: "Tema",
    lblDir: "Kryptis",
    lblDiff: "Sudėtingumas",
    lblRound: "Raundo dydis",
    lblFeedback: "Atsakymų rodymas",
    fbEnd: "Testo pabaigoje",
    fbInstant: "Iš karto",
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
    docPromptLabel: "AArtyP-01(D) doktrina",
    typeMeanings: n => "Įveskite reikšmes (" + n + " galimos)",
    typeMeaning: "Įveskite reikšmę",
    typeAcronym: "Įveskite santrumpą",
    stepLeft: (m, t, rem) => m + "/" + t + " teisingai. " + (rem === 1 ? "Įveskite kitą reikšmę:" : "Įveskite dar vieną reikšmę:"),
    dupLeft: rem => rem === 1 ? "Jau įvesta. Įveskite kitą reikšmę." : "Jau įvesta. Įveskite dar vieną reikšmę.",
    phOther: "Kita reikšmė",
    phFull: "Įveskite pilną reikšmę",
    phAcronym: "Įveskite santrumpą",
    showAnswer: "Rodyti atsakymą",
    skipBtn: "Praleisti",
    check: "Tikrinti",
    submitBtn: "Pateikti",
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
    searchPh: "Ieškoti santrumpos, reikšmės ar paaiškinimo",
    showAllExp: "Rodyti paaiškinimus",
    hideAllExp: "Slėpti paaiškinimus",
    explainAria: "Paaiškinimas",
    docSearchPh: "Ieškoti klausimo, atsakymo, nuorodos ar paaiškinimo",
    searchAria: "Paieška",
    catAria: "Kategorija",
    listMissedOpt: n => "Suklysti (" + n + ")",
    itemsCount: n => {
      const m10 = n % 10, m100 = n % 100;
      const w = (m10 === 1 && m100 !== 11) ? "įrašas" : (m10 >= 2 && m10 <= 9 && (m100 < 12 || m100 > 19)) ? "įrašai" : "įrašų";
      return "<b>" + n + "</b> " + w;
    },
    noMatches: "Atitikmenų nerasta.",
    reviewHeading: "Klausimų peržiūra",
    reviewAll: n => "Visi (" + n + ")",
    reviewMissed: n => "Klaidos (" + n + ")",
    yourAnswer: "Jūsų atsakymas:",
    correctAnswer: "Teisingas:",
    skipped: "Praleista",
    noMissedReview: "Šiame raunde klaidų nebuvo."
  }
};

const SET_IDS = ["aartyp", "all", "march", "notes", "missed"];
const DOC_TOPIC_IDS = ["all", "cff", "cmd", "tle", "tgt", "mun", "rol", "missed"];
const KEY = "aartyp-quiz-v1";

const defaults = {track:"acronyms", mode:"quiz", set:"aartyp", docTopic:"all", dir:"a2m", diff:"standard", round:"10", lang:"en", feedback:"end"};
let store = load();
(function applyUrlParams(){
  try{
    const u = new URL(location.href);
    let changed = false;
    let tk = u.searchParams.get("track") || (u.hash.match(/track=(\w+)/) || [])[1] || u.hash.replace("#","");
    if(tk === "acronyms" || tk === "doctrine"){
      store.prefs.track = tk;
      changed = true;
    }
    const lg = u.searchParams.get("lang");
    if(lg === "en" || lg === "lt"){
      store.prefs.lang = lg;
      changed = true;
    }
    if(changed){
      try{ localStorage.setItem(KEY, JSON.stringify(store)); }catch(e){}
    }
    if(u.searchParams.has("track") || u.searchParams.has("lang") || /track|acronyms|doctrine/.test(u.hash)){
      u.searchParams.delete("track");
      u.searchParams.delete("lang");
      u.hash = "";
      history.replaceState(null, "", u.pathname + u.search);
    }
  }catch(e){}
})();
function load(){
  const s = {
    prefs:{...defaults},
    missed:[],
    stats:{answered:0, correct:0, bestStreak:0},
    doctrineMissed:[],
    doctrineStats:{answered:0, correct:0, bestStreak:0}
  };
  try{
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if(raw && typeof raw === "object"){
      Object.assign(s.prefs, raw.prefs || {});
      if(Array.isArray(raw.missed)) s.missed = raw.missed.filter(id => BY_ID_EN.has(id));
      Object.assign(s.stats, raw.stats || {});
      if(Array.isArray(raw.doctrineMissed)) s.doctrineMissed = raw.doctrineMissed.filter(id => DOC_ID_EN.has(id));
      Object.assign(s.doctrineStats, raw.doctrineStats || {});
    }
  }catch(e){}
  const p = s.prefs;
  if(p.mode === "type"){ p.mode = "quiz"; p.diff = "hard"; }
  if(!["acronyms","doctrine"].includes(p.track)) p.track = "acronyms";
  if(!["quiz","cards","list"].includes(p.mode)) p.mode = "quiz";
  if(!SET_IDS.includes(p.set)) p.set = "aartyp";
  if(!DOC_TOPIC_IDS.includes(p.docTopic)) p.docTopic = "all";
  if(!["a2m","m2a"].includes(p.dir)) p.dir = "a2m";
  if(!["standard","hard"].includes(p.diff)) p.diff = "standard";
  if(!["10","20","all"].includes(String(p.round))) p.round = "10";
  if(!["en","lt"].includes(p.lang)) p.lang = "en";
  if(!["end","instant"].includes(p.feedback)) p.feedback = "end";
  p.round = String(p.round);
  return s;
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(store)); }catch(e){} }

const isDoc = () => store.prefs.track === "doctrine";
const isEndFeedback = () => store.prefs.feedback !== "instant";
const lang = () => store.prefs.lang;
const tr = () => I18N[lang()];
const currentData = () => DATA_BY_LANG[lang()];
const currentDoctrine = () => DOC_BY_LANG[lang()];
const byId = id => (lang() === "lt" ? BY_ID_LT : BY_ID_EN).get(id);
const docById = id => (lang() === "lt" ? DOC_ID_LT : DOC_ID_EN).get(id);
const activeMissed = () => isDoc() ? store.doctrineMissed : store.missed;
const activeStats = () => isDoc() ? store.doctrineStats : store.stats;

const $ = sel => document.querySelector(sel);
const main = $("#main");

function pool(){
  if(isDoc()){
    const data = currentDoctrine();
    const topic = store.prefs.docTopic;
    if(topic === "all") return data.slice();
    if(topic === "missed"){ const m = new Set(store.doctrineMissed); return data.filter(d => m.has(d.id)); }
    return data.filter(d => d.topic === topic);
  }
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
function docCount(id){
  const data = currentDoctrine();
  if(id === "all") return data.length;
  if(id === "missed") return store.doctrineMissed.length;
  return data.filter(d => d.topic === id).length;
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
function doctrineOptions(it){
  return shuffle([it.a, ...it.d.slice(0, 3)]).map(t => ({t, ok: t === it.a}));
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
let advanceTimer = null;
function clearAdvance(){ if(advanceTimer){ clearTimeout(advanceTimer); advanceTimer = null; } }

function startRound(){
  clearAdvance();
  const p = pool();
  let items = shuffle(p);
  const n = store.prefs.round === "all" ? items.length : Math.min(parseInt(store.prefs.round,10), items.length);
  items = items.slice(0, n);
  round = {
    track: store.prefs.track,
    items, i:0, score:0, streak:0, missedRound:[], history:[],
    reviewFilter:"all", advancing:false,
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
  if(round.track === "doctrine"){
    round.opts = isQuiz ? doctrineOptions(it) : null;
    round.slots = null;
  }else{
    round.opts = (isQuiz && store.prefs.diff === "standard") ? hardOptions(it, store.prefs.dir) : null;
    round.slots = (isQuiz && store.prefs.diff === "hard") ? slotsOf(it, store.prefs.dir) : null;
  }
}

function markMissed(id){
  const arr = activeMissed();
  if(!arr.includes(id)) arr.push(id);
  save();
}
function clearMissed(id){
  const arr = activeMissed();
  const k = arr.indexOf(id);
  if(k >= 0){ arr.splice(k,1); save(); }
}
function recordAnswer(it, ok){
  const st = activeStats();
  st.answered++;
  if(ok){
    st.correct++;
    round.streak++;
    if(round.streak > st.bestStreak) st.bestStreak = round.streak;
    round.score++;
    clearMissed(it.id);
  }else{
    round.streak = 0;
    round.missedRound.push(it.id);
    markMissed(it.id);
  }
  save();
}

function applyStaticLabels(){
  const t = tr();
  document.documentElement.lang = lang();
  document.title = t.pageTitle;
  $("#appTitle").textContent = t.appTitle;
  $("#appSub").textContent = t.appSub;
  document.querySelectorAll("#langSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang())));
  $("#vehiclesLink").textContent = t.tracks.vehicles;
  $("#vehiclesLink").href = "https://atpazink.laysiakas.com/?lang=" + lang();
  document.querySelectorAll("button.track").forEach(b => {
    b.textContent = t.tracks[b.dataset.track];
    b.setAttribute("aria-selected", String(b.dataset.track === store.prefs.track));
  });
  document.querySelectorAll(".mode").forEach(b => { b.textContent = t.modes[b.dataset.mode]; });
  $("#lblSet").textContent = isDoc() ? t.lblTopic : t.lblSet;
  $("#lblDir").textContent = t.lblDir;
  $("#lblDiff").textContent = t.lblDiff;
  $("#lblRound").textContent = t.lblRound;
  $("#lblFeedback").textContent = t.lblFeedback;
  $('#feedbackSeg [data-feedback="end"]').textContent = t.fbEnd;
  $('#feedbackSeg [data-feedback="instant"]').textContent = t.fbInstant;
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
  const doc = isDoc();
  const mode = store.prefs.mode;
  const isList = mode === "list";
  const playing = view === "play" && !isList && !!round;
  const finished = playing && round.i >= round.items.length;
  document.body.className = playing ? (finished ? "view-summary" : "view-play") : "view-setup";
  $("#settings").hidden = isList;
  $("#startWrap").hidden = isList;
  const sb = $("#startBtn");
  sb.disabled = !pool().length;
  const isMissedSelected = doc ? store.prefs.docTopic === "missed" : store.prefs.set === "missed";
  sb.textContent = isMissedSelected ? t.startMissed : t.start;
  const pb = $("#playbar");
  pb.hidden = !(playing && !finished);
  if(playing && !finished){
    const total = round.items.length;
    const cards = mode === "cards";
    $("#playPos").innerHTML = (cards ? t.cardLabel : t.questionLabel) + " <b>" + (round.i + 1) + "</b> / " + total;
    $("#playScore").innerHTML = cards ? t.cardsScore(round.known, round.review) : (isEndFeedback() ? "" : t.quizScore(round.score, round.streak));
    $("#playFill").style.width = Math.round(round.i / total * 100) + "%";
  }
  document.querySelectorAll(".mode").forEach(b => b.setAttribute("aria-selected", String(b.dataset.mode === mode)));
  const chips = $("#setChips");
  if(doc){
    chips.innerHTML = DOC_TOPIC_IDS.filter(id => id !== "missed" || store.doctrineMissed.length > 0 || store.prefs.docTopic === "missed")
      .map(id => '<button type="button" class="chip" data-topic="' + id + '" aria-pressed="' + (store.prefs.docTopic === id) + '">' + esc(t.docTopics[id]) + ' (' + docCount(id) + ')</button>').join("");
  }else{
    chips.innerHTML = SET_IDS.filter(id => id !== "missed" || store.missed.length > 0 || store.prefs.set === "missed")
      .map(id => '<button type="button" class="chip" data-set="' + id + '" aria-pressed="' + (store.prefs.set === id) + '">' + esc(t.sets[id]) + ' (' + setCount(id) + ')</button>').join("");
  }
  document.querySelectorAll("#dirSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dir === store.prefs.dir)));
  document.querySelectorAll("#diffSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.diff === store.prefs.diff)));
  document.querySelectorAll("#roundSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.round === store.prefs.round)));
  document.querySelectorAll("#feedbackSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.feedback === store.prefs.feedback)));
  const st = activeStats();
  const miss = activeMissed();
  const acc = st.answered ? Math.round(st.correct / st.answered * 100) : 0;
  $("#statsLine").textContent = t.statsLine(st.correct, st.answered, acc, st.bestStreak, miss.length);
  $("#resetMissed").hidden = miss.length === 0;
  $("#rowControls").style.display = doc ? "none" : "";
  $("#diffSeg").closest(".field").style.display = (!doc && mode === "quiz") ? "" : "none";
  $("#roundSeg").closest(".row2").style.display = isList ? "none" : "";
  $("#dirSeg").closest(".field").style.display = (!doc && !isList) ? "" : "none";
  $("#feedbackField").style.display = mode === "quiz" ? "" : "none";
}

function render(){
  renderControls();
  const mode = store.prefs.mode;
  if(mode === "list") return isDoc() ? renderDoctrineList() : renderList();
  if(view !== "play"){
    const isMissedEmpty = !pool().length && (isDoc() ? store.prefs.docTopic === "missed" : store.prefs.set === "missed");
    main.innerHTML = isMissedEmpty ? '<div class="card empty">' + esc(tr().noMissed) + '</div>' : "";
    return;
  }
  if(!round || round.track !== store.prefs.track) startRound();
  if(round.i >= round.items.length) return renderSummary();
  if(isDoc()){
    if(mode === "cards") renderDoctrineCards();
    else renderDoctrineQuiz();
    return;
  }
  if(mode === "cards") renderCards();
  else if(store.prefs.diff === "hard") renderHardType();
  else renderQuiz();
}

function altHtml(it){
  return (it.altMeanings && it.altMeanings.length) ? '<p class="alt">' + esc(tr().alsoValid) + esc(it.altMeanings.join(" / ")) + '</p>' : "";
}
function expHtml(it){ return it.exp ? '<p class="exp">' + esc(it.exp) + '</p>' : ""; }
function noteHtml(it){ return it.note ? '<p class="note">' + esc(tr().notePrefix) + esc(it.note) + '</p>' : ""; }
function catTag(it){ return '<span class="tag">' + esc(tr().setNames[it.set]) + '</span>'; }
function docTag(it){ return '<span class="tag">' + esc(tr().docTopics[it.topic]) + '</span>'; }

function renderQuiz(){
  const t = tr();
  const it = round.items[round.i];
  const dir = store.prefs.dir;
  const letters = ["A","B","C","D"];
  const endMode = isEndFeedback();
  const opts = round.opts.map((o, k) => {
    let cls = "opt" + (dir === "m2a" ? " term-opt" : "");
    if(round.answered){
      if(endMode){
        if(k === round.chosen) cls += " selected";
      }else{
        if(o.ok) cls += " correct";
        else if(k === round.chosen) cls += " wrong";
        else cls += " dim";
      }
    }
    return '<button type="button" class="' + cls + '" data-k="' + k + '"' + (round.answered ? " disabled" : "") + '><span class="k">' + letters[k] + '</span><span class="t">' + esc(o.t) + '</span></button>';
  }).join("");
  let fb = "";
  if(round.answered && !endMode){
    const ok = round.result;
    fb = '<div class="feedback ' + (ok ? "ok" : "no") + '" role="status"><p class="verdict">' + esc(ok ? t.correct : t.wrong) + '</p>' +
      (ok ? "" : '<p>' + esc(t.answer) + ' <b>' + esc(it.a) + '</b>, ' + esc(it.m) + '</p>') +
      altHtml(it) + expHtml(it) + noteHtml(it) + '</div>' +
      '<div class="actions"><button type="button" class="btn primary" id="nextBtn">' + esc(round.i + 1 < round.items.length ? t.next : t.seeResults) + '</button></div>';
  }
  main.innerHTML = '<div class="card"><p class="prompt-label">' + esc(dir === "a2m" ? t.whatMeans : t.whichTerm) + '</p>' +
    '<p class="prompt ' + (dir === "a2m" ? "term" : "meaning") + '">' + esc(promptOf(it, dir)) + '</p>' + (store.prefs.set !== it.set ? catTag(it) : "") + '</div>' +
    '<div class="options">' + opts + '</div>' + fb;
  if(round.answered && !endMode) $("#nextBtn").focus({preventScroll:true});
}

function renderDoctrineQuiz(){
  const t = tr();
  const it = round.items[round.i];
  const letters = ["A","B","C","D"];
  const endMode = isEndFeedback();
  const opts = round.opts.map((o, k) => {
    let cls = "opt doc-opt";
    if(round.answered){
      if(endMode){
        if(k === round.chosen) cls += " selected";
      }else{
        if(o.ok) cls += " correct";
        else if(k === round.chosen) cls += " wrong";
        else cls += " dim";
      }
    }
    return '<button type="button" class="' + cls + '" data-k="' + k + '"' + (round.answered ? " disabled" : "") + '><span class="k">' + letters[k] + '</span><span class="t">' + esc(o.t) + '</span></button>';
  }).join("");
  let fb = "";
  if(round.answered && !endMode){
    const ok = round.result;
    fb = '<div class="feedback ' + (ok ? "ok" : "no") + '" role="status"><p class="verdict">' + esc(ok ? t.correct : t.wrong) + '</p>' +
      (ok ? "" : '<p>' + esc(t.answer) + ' <b>' + esc(it.a) + '</b></p>') +
      '<p class="note">' + esc(it.exp) + '</p>' +
      '<span class="cite">' + esc(it.cite) + '</span></div>' +
      '<div class="actions"><button type="button" class="btn primary" id="nextBtn">' + esc(round.i + 1 < round.items.length ? t.next : t.seeResults) + '</button></div>';
  }
  main.innerHTML = '<div class="card"><p class="prompt-label">' + esc(t.docPromptLabel) + '</p>' +
    '<p class="prompt doc-q">' + esc(it.q) + '</p>' + docTag(it) + '</div>' +
    '<div class="options">' + opts + '</div>' + fb;
  if(round.answered && !endMode) $("#nextBtn").focus({preventScroll:true});
}

function renderHardType(forceFocus){
  const t = tr();
  const it = round.items[round.i];
  const dir = store.prefs.dir;
  const slots = round.slots;
  const endMode = isEndFeedback();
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
      details + expHtml(it) + noteHtml(it) + '</div>' +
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
      '<div class="actions"><button type="button" class="btn" id="skipBtn">' + esc(endMode ? t.skipBtn : t.showAnswer) + '</button><button type="submit" class="btn primary">' + esc(endMode ? t.submitBtn : t.check) + '</button></div></form>';
  }

  const label = dir === "a2m"
    ? (!endMode && slots.length > 1 ? t.typeMeanings(slots.length) : t.typeMeaning)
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
      (it.exp ? '<div class="exp-card">' + esc(it.exp) + '</div>' : "") +
      (it.note ? '<div class="small" style="color:var(--amber)">' + esc(t.notePrefix) + esc(it.note) + '</div>' : "");
  }
  const actions = round.revealed
    ? '<div class="actions"><button type="button" class="btn bad" id="reviewBtn">' + esc(t.needReview) + '</button><button type="button" class="btn good" id="knewBtn">' + esc(t.knewIt) + '</button></div>'
    : '<div class="actions"><button type="button" class="btn primary" id="revealBtn">' + esc(t.reveal) + '</button></div>';
  main.innerHTML = '<button type="button" class="flash" id="flash" aria-label="' + esc(round.revealed ? t.cardAnswerAria : t.showAnswer) + '">' + body + '</button>' + actions;
}

function renderDoctrineCards(){
  const t = tr();
  const it = round.items[round.i];
  let body;
  if(!round.revealed){
    body = docTag(it) + '<div class="doc-front">' + esc(it.q) + '</div><div class="hint">' + esc(t.tapReveal) + '</div>';
  }else{
    body = '<div class="small">' + esc(it.q) + '</div>' +
      '<div class="doc-ans">' + esc(it.a) + '</div>' +
      '<div class="small" style="color:var(--text);opacity:.9">' + esc(it.exp) + '</div>' +
      '<span class="cite">' + esc(it.cite) + '</span>';
  }
  const actions = round.revealed
    ? '<div class="actions"><button type="button" class="btn bad" id="reviewBtn">' + esc(t.needReview) + '</button><button type="button" class="btn good" id="knewBtn">' + esc(t.knewIt) + '</button></div>'
    : '<div class="actions"><button type="button" class="btn primary" id="revealBtn">' + esc(t.reveal) + '</button></div>';
  main.innerHTML = '<button type="button" class="flash" id="flash" aria-label="' + esc(round.revealed ? t.cardAnswerAria : t.showAnswer) + '">' + body + '</button>' + actions;
}

function renderSummary(){
  const t = tr();
  const doc = isDoc();
  const mode = store.prefs.mode;
  const total = round.items.length;
  const got = mode === "cards" ? round.known : round.score;
  const pct = total ? Math.round(got / total * 100) : 0;
  const totalMissed = activeMissed().length;
  const actionsHtml = '<div class="actions"><button type="button" class="btn primary" id="againBtn">' + esc(t.newRound) + '</button>' +
    (totalMissed ? '<button type="button" class="btn" id="missedBtn">' + esc(t.drillMissed(totalMissed)) + '</button>' : "") +
    '<button type="button" class="btn" id="setupBtn">' + esc(t.settingsBtn) + '</button></div>';

  if(mode === "quiz" && round.history && round.history.length){
    const filter = round.reviewFilter || "all";
    const missedCount = round.history.filter(h => !h.ok).length;
    const shown = filter === "missed" ? round.history.filter(h => !h.ok) : round.history;
    const rows = shown.map(h => {
      const badge = '<span class="rv-badge ' + (h.ok ? "ok" : "no") + '">' + esc(h.ok ? t.correct : t.wrong) + '</span>';
      if(doc){
        const it = docById(h.id);
        if(!it) return "";
        const yourHtml = !h.ok ? '<p class="rv-your">' + esc(t.yourAnswer) + ' <span class="rv-bad">' + esc(h.userAnswer) + '</span></p>' : "";
        return '<li class="review-card ' + (h.ok ? "is-ok" : "is-no") + '">' +
          '<div class="rv-top"><span class="rv-num">#' + h.num + '</span>' + docTag(it) + badge + '</div>' +
          '<p class="rv-q">' + esc(it.q) + '</p>' +
          yourHtml +
          '<p class="rv-correct">' + esc(t.correctAnswer) + ' <b>' + esc(it.a) + '</b></p>' +
          '<p class="exp">' + esc(it.exp) + '</p>' +
          '<span class="cite">' + esc(it.cite) + '</span></li>';
      }else{
        const it = byId(h.id);
        if(!it) return "";
        const yourText = h.skipped ? t.skipped : h.userAnswer;
        const yourHtml = !h.ok ? '<p class="rv-your">' + esc(t.yourAnswer) + ' <span class="rv-bad">' + esc(yourText) + '</span></p>' : "";
        const correctHtml = h.dir === "m2a"
          ? '<p class="rv-correct">' + esc(t.correctAnswer) + ' <b>' + esc(it.a) + '</b> · ' + esc(it.m) + '</p>'
          : '<p class="rv-correct">' + esc(t.correctAnswer) + ' <b>' + esc(it.m) + '</b></p>';
        return '<li class="review-card ' + (h.ok ? "is-ok" : "is-no") + '">' +
          '<div class="rv-top"><span class="rv-num">#' + h.num + '</span><strong class="rv-term">' + esc(it.a) + '</strong>' + badge + '</div>' +
          yourHtml + correctHtml + altHtml(it) + expHtml(it) + noteHtml(it) + '</li>';
      }
    }).join("");
    const reviewHtml = '<section class="review-section" aria-label="' + esc(t.reviewHeading) + '">' +
      '<div class="review-head"><h3 class="review-title">' + esc(t.reviewHeading) + '</h3>' +
      '<div class="review-filters" role="group">' +
      '<button type="button" class="review-filter" data-review-filter="all" aria-pressed="' + (filter === "all") + '">' + esc(t.reviewAll(round.history.length)) + '</button>' +
      '<button type="button" class="review-filter" data-review-filter="missed" aria-pressed="' + (filter === "missed") + '">' + esc(t.reviewMissed(missedCount)) + '</button>' +
      '</div></div>' +
      (rows ? '<ol class="review-list">' + rows + '</ol>' : '<div class="card empty">' + esc(t.noMissedReview) + '</div>') +
      '</section>';
    main.innerHTML = '<div class="card summary"><h2>' + esc(t.roundFinished) + '</h2><p class="big">' + got + ' / ' + total + '</p><p>' + pct + '% ' + esc(t.pctCorrect) + '</p>' + actionsHtml + '</div>' + reviewHtml;
    return;
  }

  const missIds = [...new Set(round.missedRound)];
  const miss = doc
    ? missIds.map(id => docById(id)).map(it => '<li><b>' + esc(it.q) + '</b><br>' + esc(it.a) + ' <span style="color:var(--amber)">(' + esc(it.cite) + ')</span></li>').join("")
    : missIds.map(id => byId(id)).map(it => '<li><b>' + esc(it.a) + '</b>: ' + esc(it.m) + (it.altMeanings && it.altMeanings.length ? ' <span style="color:var(--green)">(' + esc(t.alsoShort) + esc(it.altMeanings.join(" / ")) + ')</span>' : "") + '</li>').join("");
  main.innerHTML = '<div class="card summary"><h2>' + esc(t.roundFinished) + '</h2><p class="big">' + got + ' / ' + total + '</p><p>' + pct + '% ' + esc(mode === "cards" ? t.pctKnown : t.pctCorrect) + '</p>' +
    (miss ? '<p class="prompt-label" style="text-align:left">' + esc(t.missedThisRound) + '</p><ul class="miss-list">' + miss + '</ul>' : '<p>' + esc(t.nothingMissed) + '</p>') +
    actionsHtml + '</div>';
}

let listQuery = "", listCat = "all", listShowAllExp = false;
const listExpanded = new Set();
function renderList(){
  const t = tr();
  const data = currentData();
  const q = norm(listQuery);
  let items = data.filter(d => listCat === "all" || (listCat === "missed" ? store.missed.includes(d.id) : d.set === listCat));
  if(q) items = items.filter(d => norm([d.a, d.m, ...(d.altMeanings || []), d.exp || "", d.note || ""].join(" ")).includes(q));
  const rows = items.map(d => {
    const open = listShowAllExp || listExpanded.has(d.id);
    return '<li class="ref-item' + (open ? " is-open" : "") + '"><span class="ra">' + esc(d.a) + (store.missed.includes(d.id) ? '<span class="rmiss">' + esc(t.missedBadge) + '</span>' : "") + '</span>' +
      '<span class="rm">' + esc(d.m) +
      ((d.altMeanings && d.altMeanings.length) ? '<span class="ra-alt">' + esc(t.alsoShort) + esc(d.altMeanings.join(" / ")) + '</span>' : "") +
      (open && d.exp ? '<span class="rexp">' + esc(d.exp) + '</span>' : "") +
      (d.note ? '<span class="rn">' + esc(d.note) + '</span>' : "") +
      '</span>' +
      (d.exp ? '<button type="button" class="exp-btn" data-exp-id="' + esc(d.id) + '" aria-expanded="' + open + '" aria-label="' + esc(t.explainAria + ": " + d.a) + '">?</button>' : "") +
      '</li>';
  }).join("");
  const existing = $("#listSearch");
  const keepFocus = existing && document.activeElement === existing;
  main.innerHTML = '<div class="list-tools"><input id="listSearch" type="search" placeholder="' + esc(t.searchPh) + '" value="' + esc(listQuery) + '" aria-label="' + esc(t.searchAria) + '">' +
    '<div class="list-tools-row"><select id="listCat" aria-label="' + esc(t.catAria) + '"><option value="all">' + esc(t.sets.all) + ' (' + data.length + ')</option><option value="aartyp">' + esc(t.sets.aartyp) + ' (' + setCount("aartyp") + ')</option><option value="march">' + esc(t.sets.march) + ' (' + setCount("march") + ')</option><option value="notes">' + esc(t.sets.notes) + ' (' + setCount("notes") + ')</option>' + (store.missed.length ? '<option value="missed">' + esc(t.listMissedOpt(store.missed.length)) + '</option>' : "") + '</select>' +
    '<button type="button" class="toggle-exp-btn" id="toggleAllExp" aria-pressed="' + listShowAllExp + '">' + esc(listShowAllExp ? t.hideAllExp : t.showAllExp) + '</button></div></div>' +
    '<div class="progress"><span>' + t.itemsCount(items.length) + '</span></div>' +
    (rows ? '<ul class="ref">' + rows + '</ul>' : '<div class="card empty">' + esc(t.noMatches) + '</div>');
  $("#listCat").value = listCat;
  if(keepFocus){ const s = $("#listSearch"); s.focus({preventScroll:true}); s.setSelectionRange(s.value.length, s.value.length); }
}

let docListQuery = "", docListTopic = "all";
function renderDoctrineList(){
  const t = tr();
  const data = currentDoctrine();
  const q = norm(docListQuery);
  let items = data.filter(d => docListTopic === "all" || (docListTopic === "missed" ? store.doctrineMissed.includes(d.id) : d.topic === docListTopic));
  if(q) items = items.filter(d => norm([d.q, d.a, d.exp, d.cite, t.docTopics[d.topic]].join(" ")).includes(q));
  const rows = items.map(d =>
    '<li><div class="dmeta">' + docTag(d) + '<span class="cite">' + esc(d.cite) + '</span>' +
    (store.doctrineMissed.includes(d.id) ? '<span class="rmiss">' + esc(t.missedBadge) + '</span>' : "") +
    '</div><div class="dq">' + esc(d.q) + '</div><div class="da">' + esc(d.a) + '</div><div class="de">' + esc(d.exp) + '</div></li>'
  ).join("");
  const existing = $("#docListSearch");
  const keepFocus = existing && document.activeElement === existing;
  const topicOpts = ["all","cff","cmd","tle","tgt","mun","rol"].map(id =>
    '<option value="' + id + '">' + esc(t.docTopics[id]) + ' (' + docCount(id) + ')</option>'
  ).join("") + (store.doctrineMissed.length ? '<option value="missed">' + esc(t.listMissedOpt(store.doctrineMissed.length)) + '</option>' : "");
  main.innerHTML = '<div class="list-tools"><input id="docListSearch" type="search" placeholder="' + esc(t.docSearchPh) + '" value="' + esc(docListQuery) + '" aria-label="' + esc(t.searchAria) + '">' +
    '<select id="docListTopic" aria-label="' + esc(t.catAria) + '">' + topicOpts + '</select></div>' +
    '<div class="progress"><span>' + t.itemsCount(items.length) + '</span></div>' +
    (rows ? '<ul class="ref ref-doc">' + rows + '</ul>' : '<div class="card empty">' + esc(t.noMatches) + '</div>');
  $("#docListTopic").value = docListTopic;
  if(keepFocus){ const s = $("#docListSearch"); s.focus({preventScroll:true}); s.setSelectionRange(s.value.length, s.value.length); }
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
  clearAdvance();
  store.prefs.lang = b.dataset.lang;
  round = null;
  save();
  render();
});
$("#trackSeg").addEventListener("click", e => {
  const b = e.target.closest("[data-track]"); if(!b) return;
  if(store.prefs.track === b.dataset.track) return;
  clearAdvance();
  store.prefs.track = b.dataset.track;
  view = "setup";
  round = null;
  save();
  render();
});
document.querySelectorAll(".mode").forEach(b => b.addEventListener("click", () => {
  if(store.prefs.mode === b.dataset.mode) return;
  clearAdvance(); store.prefs.mode = b.dataset.mode; view = "setup"; save(); render();
}));
$("#setChips").addEventListener("click", e => {
  if(isDoc()){
    const b = e.target.closest("[data-topic]"); if(!b) return;
    store.prefs.docTopic = b.dataset.topic; save(); startRound(); render();
  }else{
    const b = e.target.closest("[data-set]"); if(!b) return;
    store.prefs.set = b.dataset.set; save(); startRound(); render();
  }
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
$("#feedbackSeg").addEventListener("click", e => {
  const b = e.target.closest("[data-feedback]"); if(!b) return;
  store.prefs.feedback = b.dataset.feedback; save(); render();
});
$("#startBtn").addEventListener("click", () => { if(!pool().length) return; startRound(); view = "play"; render(); window.scrollTo(0, 0); });
$("#exitBtn").addEventListener("click", () => { clearAdvance(); view = "setup"; round = null; render(); window.scrollTo(0, 0); });
$("#resetMissed").addEventListener("click", () => {
  if(isDoc()){
    store.doctrineMissed = [];
    if(store.prefs.docTopic === "missed") store.prefs.docTopic = "all";
  }else{
    store.missed = [];
    if(store.prefs.set === "missed") store.prefs.set = "aartyp";
  }
  save(); render();
});

main.addEventListener("click", e => {
  const mode = store.prefs.mode;
  if(e.target.closest("#toggleAllExp")){
    listShowAllExp = !listShowAllExp;
    listExpanded.clear();
    renderList();
    return;
  }
  const expBtn = e.target.closest(".exp-btn");
  if(expBtn){
    const id = expBtn.dataset.expId;
    if(listShowAllExp){
      listShowAllExp = false;
      currentData().forEach(d => { if(d.id !== id) listExpanded.add(d.id); });
    }else if(listExpanded.has(id)){
      listExpanded.delete(id);
    }else{
      listExpanded.add(id);
    }
    renderList();
    return;
  }
  const rvFilter = e.target.closest("[data-review-filter]");
  if(rvFilter && round){
    round.reviewFilter = rvFilter.dataset.reviewFilter;
    renderSummary();
    return;
  }
  const opt = e.target.closest(".opt");
  const isChoiceQuiz = mode === "quiz" && (isDoc() || store.prefs.diff === "standard");
  if(opt && isChoiceQuiz && round && !round.answered && !round.advancing){
    const k = +opt.dataset.k;
    const it = round.items[round.i];
    round.chosen = k; round.answered = true;
    round.result = !!round.opts[k].ok;
    recordAnswer(it, round.result);
    round.history.push({ num: round.i + 1, id: it.id, ok: round.result, userAnswer: round.opts[k].t, skipped: false, dir: store.prefs.dir });
    if(isEndFeedback()){
      round.advancing = true;
      render();
      clearAdvance();
      advanceTimer = setTimeout(() => {
        advanceTimer = null;
        if(!round) return;
        round.advancing = false;
        next();
      }, 200);
    }else{
      render();
    }
    return;
  }
  if(e.target.closest("#nextBtn")){ next(); return; }
  if(e.target.closest("#againBtn")){ startRound(); view = "play"; render(); window.scrollTo(0, 0); return; }
  if(e.target.closest("#setupBtn")){ clearAdvance(); view = "setup"; round = null; render(); window.scrollTo(0, 0); return; }
  if(e.target.closest("#missedBtn")){
    if(isDoc()) store.prefs.docTopic = "missed";
    else store.prefs.set = "missed";
    save(); startRound(); view = "play"; render(); window.scrollTo(0, 0); return;
  }
  if(mode === "cards" && round){
    if((e.target.closest("#flash") && !round.revealed) || e.target.closest("#revealBtn")){ round.revealed = true; render(); return; }
    const it = round.items[round.i];
    if(e.target.closest("#knewBtn")){ round.known++; clearMissed(it.id); next(); return; }
    if(e.target.closest("#reviewBtn")){ round.review++; round.missedRound.push(it.id); markMissed(it.id); next(); return; }
  }
  if(e.target.closest("#skipBtn") && !isDoc() && mode === "quiz" && store.prefs.diff === "hard" && round && !round.answered){
    const it = round.items[round.i];
    round.answered = true; round.result = false; round.typed = ""; round.dupHint = "";
    recordAnswer(it, false);
    round.history.push({ num: round.i + 1, id: it.id, ok: false, userAnswer: "", skipped: true, dir: store.prefs.dir });
    if(isEndFeedback()){ next(); } else { render(); }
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

  if(isEndFeedback()){
    const ok = slots.some(s => slotMatches(s, val));
    round.typed = val.trim();
    round.dupHint = "";
    round.answered = true;
    round.result = ok;
    recordAnswer(it, ok);
    round.history.push({ num: round.i + 1, id: it.id, ok, userAnswer: val.trim(), skipped: false, dir: store.prefs.dir });
    next();
    return;
  }

  const matchIdx = slots.findIndex((s, idx) => !round.matched.includes(idx) && slotMatches(s, val));
  if(matchIdx >= 0){
    round.matched.push(matchIdx);
    round.dupHint = "";
    if(round.matched.length === slots.length){
      round.answered = true;
      round.result = true;
      recordAnswer(it, true);
      round.history.push({ num: round.i + 1, id: it.id, ok: true, userAnswer: slots.map(s => s.text).join(" / "), skipped: false, dir: store.prefs.dir });
      render();
    }else{
      renderHardType(true);
    }
    return;
  }

  const alreadyIdx = slots.findIndex((s, idx) => round.matched.includes(idx) && slotMatches(s, val));
  if(alreadyIdx >= 0){
    const rem = slots.length - round.matched.length;
    round.dupHint = tr().dupLeft(rem);
    renderHardType(true);
    return;
  }

  round.typed = val.trim();
  round.dupHint = "";
  round.answered = true;
  round.result = false;
  recordAnswer(it, false);
  round.history.push({ num: round.i + 1, id: it.id, ok: false, userAnswer: val.trim(), skipped: false, dir: store.prefs.dir });
  render();
});

main.addEventListener("input", e => {
  if(e.target.id === "listSearch"){ listQuery = e.target.value; renderList(); }
  else if(e.target.id === "docListSearch"){ docListQuery = e.target.value; renderDoctrineList(); }
});
main.addEventListener("change", e => {
  if(e.target.id === "listCat"){ listCat = e.target.value; renderList(); }
  else if(e.target.id === "docListTopic"){ docListTopic = e.target.value; renderDoctrineList(); }
});

document.addEventListener("keydown", e => {
  if(store.prefs.mode !== "quiz" || view !== "play" || !round || e.ctrlKey || e.metaKey || e.altKey) return;
  if(round.i >= round.items.length) return;
  if(/input|select|textarea/i.test((e.target.tagName || ""))) return;
  const isChoiceQuiz = isDoc() || store.prefs.diff === "standard";
  if(!round.answered && isChoiceQuiz){
    const map = {a:0,b:1,c:2,d:3,"1":0,"2":1,"3":2,"4":3};
    const k = map[e.key.toLowerCase()];
    if(k != null){ const btn = main.querySelector('.opt[data-k="' + k + '"]'); if(btn) btn.click(); }
  }else if(round.answered && !isEndFeedback() && e.key === "Enter"){
    e.preventDefault(); next();
  }
});

render();

window.__quiz = {
  get round(){ return round; },
  get view(){ return view; },
  get track(){ return store.prefs.track; },
  get lang(){ return lang(); },
  get DATA(){ return currentData(); },
  get DOCTRINE(){ return currentDoctrine(); },
  DATA_BY_LANG,
  DOC_BY_LANG,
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
