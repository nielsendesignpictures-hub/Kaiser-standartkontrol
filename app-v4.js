/* =========================================================
   KONFIGURATION – ret her
   ========================================================= */

const FORMSUBMIT_EMAIL = "Stefan@cafekaiser.dk";

const LOCATIONS = [
  "Café Kaiser Helsingør",
  "Café Kaiser Hillerød",
  "Café Kaiser Farum",
  "Café Kaiser Hørsholm",
  "Café Kaiser Vanløse",
  "Café Kaiser Enghave Brygge"
];

const MEALS = ["Morgenmad", "Frokost", "Aften"];

// Måltid vælges automatisk ud fra klokken (kan rettes på problem-skærmen)
function mealForNow() {
  const h = new Date().getHours() + new Date().getMinutes() / 60;
  if (h < 11) return "Morgenmad";
  if (h < 16.5) return "Frokost";
  return "Aften";
}

const ISSUES = [
  "Kold",
  "For lille portion",
  "For stor portion",
  "Ser forkert ud",
  "Smager forkert",
  "Mangler noget",
  "Ventetid",
  "Andet"
];

const DISHES = [
  { name: "Byg selv brunch", meals: ["Morgenmad"] },
  { name: "Ostemad", meals: ["Morgenmad", "Frokost"] },
  { name: "Fiskefilet smørrebrød", meals: ["Frokost"] },
  { name: "Hønsesalat smørrebrød", meals: ["Frokost"] },
  { name: "Æg & Rejer smørrebrød", meals: ["Frokost"] },
  { name: "Hakkebøf smørrebrød", meals: ["Frokost"] },
  { name: "Roastbeef smørrebrød", meals: ["Frokost"] },
  { name: "Kylling wrap", meals: ["Frokost", "Aften"] },
  { name: "Pariserbøf", meals: ["Frokost", "Aften"] },
  { name: "Fish'n'chips", meals: ["Frokost", "Aften"] },
  { name: "Stjerneskud", meals: ["Frokost", "Aften"] },
  { name: "Kaiser burger", meals: ["Frokost", "Aften"] },
  { name: "Signatur burger", meals: ["Frokost", "Aften"] },
  { name: "Mexicansk burger", meals: ["Frokost", "Aften"] },
  { name: "Bearnaise burger", meals: ["Frokost", "Aften"] },
  { name: "Kylling sandwich", meals: ["Frokost", "Aften"] },
  { name: "Kaiser sandwich", meals: ["Frokost", "Aften"] },
  { name: "Tunmousse sandwich", meals: ["Frokost", "Aften"] },
  { name: "Serrano sandwich", meals: ["Frokost", "Aften"] },
  { name: "Cæsar salat", meals: ["Frokost", "Aften"] },
  { name: "Pokebowl", meals: ["Frokost", "Aften"] },
  { name: "Varmrøget lakse salat", meals: ["Frokost", "Aften"] },
  { name: "Pommes frites", meals: ["Frokost", "Aften"] },
  { name: "Snack kurv", meals: ["Frokost", "Aften"] },
  { name: "Nachos deluxe", meals: ["Frokost", "Aften"] },
  { name: "Kaiser børneburger", meals: ["Frokost", "Aften"] },
  { name: "Kaiser børnefiskefilet", meals: ["Frokost", "Aften"] },
  { name: "Kaiser børnenuggets", meals: ["Frokost", "Aften"] },
  { name: "Stegt flæsk", meals: ["Aften"] },
  { name: "Wienerschitzel", meals: ["Aften"] },
  { name: "Oksemørbrad", meals: ["Aften"] },
  { name: "Chili con carne", meals: ["Aften"] },
  { name: "Ærte pasta", meals: ["Aften"] },
  { name: "Pandekager med is", meals: ["Frokost", "Aften"] },
  { name: "Chokolade kage", meals: ["Frokost", "Aften"] },
  { name: "Rabarber crumble", meals: ["Frokost", "Aften"] },
  { name: "Hindbær dome", meals: ["Frokost", "Aften"] },
  { name: "Æble-Karameltærte", meals: ["Frokost", "Aften"] },
  { name: "Trøffelkugle med salt karamel", meals: ["Frokost", "Aften"] }
];

const QUOTES = [
  "Små forbedringer hver dag bliver til store resultater.",
  "Kvalitet er ikke en handling – det er en vane.",
  "Detaljer skaber helheden.",
  "Konsekvens slår inspiration.",
  "Vi rammer samme kvalitet – hver gang.",
  "Fokus på detaljen. Gæsten mærker det."
];

/* =========================================================
   APP
   ========================================================= */

const STORE_REVIEWER = "kaiser_eftersyn_navn";   // samme nøgler som v4 – folk skal ikke udfylde igen
const STORE_LOCATION = "kaiser_eftersyn_lokation";
const STORE_RECENT = "kaiser_eftersyn_seneste_retter";
const UNKNOWN_DISH = "Ved ikke / flere retter";

const state = {
  reviewer: "",
  location: "",
  meal: mealForNow(),
  dish: "",
  issues: new Set(),
  imageFile: null,
  comment: "",
  sending: false
};

const $ = (id) => document.getElementById(id);
const lsGet = (k) => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const hide = (el, h) => el && el.classList.toggle("hidden", h);

/* ---------- Skærme ---------- */

const SCREENS = ["setup", "home", "problem", "done"];

function show(name) {
  SCREENS.forEach((s) => hide($("screen-" + s), s !== name));
  hide($("whoBox"), name === "setup" || !state.reviewer);
  if (name === "home") renderHome();
  if (name === "done") {
    $("quoteText").textContent = "“" + QUOTES[Math.floor(Math.random() * QUOTES.length)] + "”";
  }
  window.scrollTo(0, 0);
}

function renderWho() {
  $("whoText").textContent = state.reviewer + " · " + state.location.replace("Café Kaiser ", "");
}

function renderHome() {
  state.meal = mealForNow();
  $("homeMeal").textContent = state.meal;
  $("homeLoc").textContent = state.location;
  renderWho();
}

/* ---------- Opsætning ---------- */

function initSetup() {
  const input = $("reviewerInput");
  const select = $("locationSelect");
  LOCATIONS.forEach((loc) => select.add(new Option(loc, loc)));

  const check = () => { $("btnSaveSetup").disabled = !(input.value.trim() && select.value); };
  input.addEventListener("input", check);
  select.addEventListener("change", check);

  $("btnSaveSetup").addEventListener("click", () => {
    state.reviewer = input.value.trim();
    state.location = select.value;
    lsSet(STORE_REVIEWER, state.reviewer);
    lsSet(STORE_LOCATION, state.location);
    show("home");
  });

  $("btnChangeWho").addEventListener("click", () => {
    input.value = state.reviewer;
    select.value = state.location;
    check();
    show("setup");
  });
}

/* ---------- Problem-skærm ---------- */

function renderIssueChips() {
  const wrap = $("issueChips");
  wrap.innerHTML = "";
  ISSUES.forEach((issue) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (state.issues.has(issue) ? " on" : "");
    b.textContent = issue;
    b.addEventListener("click", () => {
      state.issues.has(issue) ? state.issues.delete(issue) : state.issues.add(issue);
      renderIssueChips();
      updatePhotoNudge();
      updateSend();
    });
    wrap.appendChild(b);
  });
}

function renderMealChips() {
  const wrap = $("mealChips");
  wrap.innerHTML = "";
  MEALS.forEach((meal) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip meal" + (state.meal === meal ? " on" : "");
    b.textContent = meal;
    b.addEventListener("click", () => {
      state.meal = meal;
      renderMealChips();
      renderDishSelect();
    });
    wrap.appendChild(b);
  });
}

function getRecent() {
  try { return JSON.parse(lsGet(STORE_RECENT) || "[]"); } catch (e) { return []; }
}
function pushRecent(dish) {
  if (!dish || dish === UNKNOWN_DISH) return;
  const list = [dish, ...getRecent().filter((d) => d !== dish)].slice(0, 5);
  lsSet(STORE_RECENT, JSON.stringify(list));
}

function renderDishSelect() {
  const select = $("dishSelect");
  const forMeal = DISHES.filter((d) => d.meals.includes(state.meal)).map((d) => d.name);
  const recent = getRecent().filter((d) => forMeal.includes(d));

  select.innerHTML = "";
  select.add(new Option("Vælg ret…", ""));
  select.add(new Option(UNKNOWN_DISH, UNKNOWN_DISH));

  if (recent.length) {
    const g = document.createElement("optgroup");
    g.label = "Senest brugt";
    recent.forEach((d) => g.appendChild(new Option(d, d)));
    select.appendChild(g);
  }
  const g2 = document.createElement("optgroup");
  g2.label = "Alle retter – " + state.meal;
  forMeal.forEach((d) => g2.appendChild(new Option(d, d)));
  select.appendChild(g2);

  select.value = forMeal.includes(state.dish) || state.dish === UNKNOWN_DISH ? state.dish : "";
  state.dish = select.value;
  updateSend();
}

function updatePhotoNudge() {
  const visual = state.issues.has("Ser forkert ud") || state.issues.has("For lille portion") || state.issues.has("For stor portion");
  $("photoBtn").classList.toggle("nudge", visual && !state.imageFile);
}

function updateSend() {
  $("btnSend").disabled = state.sending || state.issues.size === 0 || !state.dish;
}

function resetProblem() {
  state.meal = mealForNow();
  state.dish = "";
  state.issues = new Set();
  state.imageFile = null;
  state.comment = "";
  $("commentInput").value = "";
  $("imageInput").value = "";
  $("photoPreview").removeAttribute("src");
  hide($("photoPreview"), true);
  hide($("photoIco"), false);
  $("photoT").textContent = "Tag billede";
  $("photoS").textContent = "Hjælper meget ved anretning og portion";
  $("photoBtn").classList.remove("solid", "nudge");
  setError("");
  renderIssueChips();
  renderMealChips();
  renderDishSelect();
}

function initProblem() {
  $("btnBad").addEventListener("click", () => { resetProblem(); show("problem"); });
  $("btnBack").addEventListener("click", () => show("home"));
  $("dishSelect").addEventListener("change", (e) => { state.dish = e.target.value; updateSend(); });
  $("commentInput").addEventListener("input", (e) => { state.comment = e.target.value; });

  $("photoBtn").addEventListener("click", () => $("imageInput").click());
  $("imageInput").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    state.imageFile = f;
    $("photoPreview").src = URL.createObjectURL(f);
    hide($("photoPreview"), false);
    hide($("photoIco"), true);
    $("photoT").textContent = "Billede vedhæftet";
    $("photoS").textContent = "Tryk for at tage et nyt";
    $("photoBtn").classList.add("solid");
    updatePhotoNudge();
  });

  $("btnSend").addEventListener("click", sendProblem);
  $("btnHome").addEventListener("click", () => show("home"));
}

/* ---------- Indsendelse ---------- */

function setError(msg) {
  $("sendError").textContent = msg || "";
  hide($("sendError"), !msg);
}

function setSending(on) {
  state.sending = on;
  $("sendLabel").textContent = on ? "Sender…" : "Send";
  updateSend();
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  hide(t, false);
  clearTimeout(toast._t);
  toast._t = setTimeout(() => hide(t, true), 2200);
}

function baseFields() {
  return {
    Lokation: state.location,
    Måltid: state.meal,
    Navn: state.reviewer,
    Dato: new Date().toLocaleString("da-DK")
  };
}

// Uden billede: send via FormSubmit AJAX (ingen sidegenindlæsning)
async function sendAjax(subject, fields) {
  const res = await fetch("https://formsubmit.co/ajax/" + FORMSUBMIT_EMAIL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", ...fields })
  });
  if (!res.ok) throw new Error("Serveren svarede " + res.status);
  const data = await res.json().catch(() => ({}));
  if (data.success === false || data.success === "false") throw new Error(data.message || "Afvist af FormSubmit");
}

// Med billede: almindelig formular-post (FormSubmit AJAX tager ikke vedhæftninger)
const IMAGE_MAX_SIDE = 1600;
const IMAGE_QUALITY = 0.8;

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Kunne ikke læse billedet")); };
    img.src = url;
  });
}

async function compressImage(file) {
  try {
    const img = await loadImage(file);
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return file;
    const scale = Math.min(1, IMAGE_MAX_SIDE / Math.max(w, h));
    const c = document.createElement("canvas");
    c.width = Math.round(w * scale);
    c.height = Math.round(h * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", IMAGE_QUALITY));
    if (!blob || blob.size >= file.size) return file;
    const base = (file.name || "billede").replace(/\.[^.]+$/, "");
    return new File([blob], base + ".jpg", { type: "image/jpeg", lastModified: Date.now() });
  } catch (e) {
    return file;
  }
}

async function sendWithImage(subject, fields) {
  const form = $("hiddenSubmitForm");
  form.innerHTML = "";
  form.action = "https://formsubmit.co/" + FORMSUBMIT_EMAIL;

  const add = (name, value) => {
    const i = document.createElement("input");
    i.type = "hidden"; i.name = name; i.value = value;
    form.appendChild(i);
  };
  add("_subject", subject);
  add("_captcha", "false");
  add("_template", "table");
  add("_next", window.location.href.split("#")[0]);
  Object.entries(fields).forEach(([k, v]) => add(k, v));

  const file = await compressImage(state.imageFile);
  const fi = document.createElement("input");
  fi.type = "file"; fi.name = "attachment";
  const dt = new DataTransfer();
  dt.items.add(file);
  fi.files = dt.files;
  form.appendChild(fi);

  sessionStorage.setItem("kaiser_formsubmitted", "1");
  form.submit();
}

async function sendProblem() {
  setError("");
  if (!state.issues.size) return setError("Vælg mindst ét problem.");
  if (!state.dish) return setError("Vælg en ret (eller 'Ved ikke').");

  const issues = [...state.issues].join(", ");
  const subject = "⚠️ Problem – " + state.location.replace("Café Kaiser ", "") + " – " + state.dish + " – " + issues;
  const fields = {
    Type: "PROBLEM",
    ...baseFields(),
    Ret: state.dish,
    Problem: issues,
    Kommentar: state.comment || ""
  };

  setSending(true);
  pushRecent(state.dish);
  try {
    if (state.imageFile) {
      await sendWithImage(subject, fields);   // siden genindlæses og viser bekræftelse
      return;
    }
    await sendAjax(subject, fields);
    setSending(false);
    show("done");
  } catch (err) {
    console.error(err);
    setSending(false);
    setError("Kunne ikke sende: " + (err.message || "prøv igen"));
  }
}

async function sendOk() {
  const btn = $("btnOk");
  if (btn.disabled) return;
  btn.disabled = true;
  state.meal = mealForNow();
  try {
    await sendAjax("👍 OK – " + state.location.replace("Café Kaiser ", "") + " – " + state.meal, {
      Type: "OK",
      ...baseFields()
    });
    toast("👍 Registreret – tak!");
  } catch (err) {
    console.error(err);
    toast("Kunne ikke sende – prøv igen");
  } finally {
    setTimeout(() => { btn.disabled = false; }, 1500);
  }
}

/* ---------- Start ---------- */

function boot() {
  state.reviewer = lsGet(STORE_REVIEWER);
  const loc = lsGet(STORE_LOCATION);
  state.location = LOCATIONS.includes(loc) ? loc : "";

  initSetup();
  initProblem();
  $("btnOk").addEventListener("click", sendOk);

  if (sessionStorage.getItem("kaiser_formsubmitted") === "1") {
    sessionStorage.removeItem("kaiser_formsubmitted");
    show("done");
    return;
  }

  // QR-genvej: ?problem åbner direkte i klageflowet
  const wantsProblem = new URLSearchParams(location.search).has("problem");

  if (!state.reviewer || !state.location) {
    show("setup");
  } else if (wantsProblem) {
    resetProblem();
    show("problem");
  } else {
    show("home");
  }
}

document.addEventListener("DOMContentLoaded", boot);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((e) => console.error("SW fejl:", e));
  });
}
