const root = document.documentElement;
const languageButtons = document.querySelectorAll("[data-lang]");

function readStoredLanguage() {
  try {
    return localStorage.getItem("portfolio-language");
  } catch {
    return null;
  }
}

function storeLanguage(language) {
  try {
    localStorage.setItem("portfolio-language", language);
  } catch {
    // Storage can be unavailable (private mode, blocked site data).
  }
}

// Spanish unless the visitor picked English before (same rule as script.js).
let currentLanguage = readStoredLanguage() === "en" ? "en" : "es";

function updateLanguage(language) {
  const languageKey = language[0].toUpperCase() + language.slice(1);
  currentLanguage = language;
  root.lang = language;
  storeLanguage(language);

  document.querySelectorAll("[data-es][data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  document.querySelectorAll("[data-html-es][data-html-en]").forEach((element) => {
    element.innerHTML = element.dataset[`html${languageKey}`];
  });

  document.querySelectorAll("[data-aria-es][data-aria-en]").forEach((element) => {
    element.setAttribute("aria-label", element.dataset[`aria${languageKey}`]);
  });

  document.querySelectorAll("[data-meta-es][data-meta-en]").forEach((element) => {
    element.setAttribute("content", element.dataset[`meta${languageKey}`]);
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => updateLanguage(button.dataset.lang));
});

updateLanguage(currentLanguage);

// Cloudflare Web Analytics: cookieless visit counts. Added two seconds after
// the page has loaded, so the third-party request stays clear of the first
// and the largest paint.
function loadVisitCounter() {
  const beacon = document.createElement("script");
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.defer = true;
  beacon.dataset.cfBeacon = JSON.stringify({ token: "9540193e317243778f4d078691130345" });
  document.body.append(beacon);
}

function scheduleVisitCounter() {
  setTimeout(loadVisitCounter, 2000);
}

// ?notrack on any page stops counting visits from this browser (handy for the
// owner's own devices); ?track turns it back on.
function visitCounterAllowed() {
  try {
    const params = new URLSearchParams(location.search);
    if (params.has("notrack")) localStorage.setItem("portfolio-notrack", "1");
    if (params.has("track")) localStorage.removeItem("portfolio-notrack");
    return localStorage.getItem("portfolio-notrack") !== "1";
  } catch {
    return true;
  }
}

if (visitCounterAllowed()) {
  if (document.readyState === "complete") scheduleVisitCounter();
  else window.addEventListener("load", scheduleVisitCounter, { once: true });
}
