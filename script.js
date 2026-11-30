/* Mara Vey's public address. Leave it empty while the game is not out: every
   "Play" button reads "Coming soon" and the status badge says "Close to
   release". Fill it in at launch (then bump ?v= on script.js in the HTML). */
const PLAY_URL = "https://mara.davidpalmero.dev/";

const root = document.documentElement;
const header = document.querySelector("[data-header]");
const progress = document.querySelector(".scroll-progress span");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const allNavLinks = [...navigation.querySelectorAll("a")];
const languageButtons = document.querySelectorAll("[data-lang]");
const menuLabel = menuButton.querySelector(".sr-only");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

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

// Spanish unless the visitor picked English before. The page is not switched
// by browser language: crawlers render with an English browser and would
// index the English text under the Spanish page.
let currentLanguage = readStoredLanguage() === "en" ? "en" : "es";

function updateMenuLabel() {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  const state = expanded ? "close" : "open";
  const languageKey =
    currentLanguage[0].toUpperCase() + currentLanguage.slice(1);
  const label = menuButton.dataset[`${state}${languageKey}`];

  if (label) menuLabel.textContent = label;
}

function updateLanguage(language) {
  currentLanguage = language;
  const languageKey = language[0].toUpperCase() + language.slice(1);
  root.lang = language;
  storeLanguage(language);

  document.querySelectorAll("[data-es][data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  document
    .querySelectorAll("[data-html-es][data-html-en]")
    .forEach((element) => {
      element.innerHTML = element.dataset[`html${languageKey}`];
    });

  document
    .querySelectorAll("[data-aria-es][data-aria-en]")
    .forEach((element) => {
      element.setAttribute("aria-label", element.dataset[`aria${languageKey}`]);
    });

  document
    .querySelectorAll("[data-href-es][data-href-en]")
    .forEach((element) => {
      element.href = element.dataset[`href${languageKey}`];
    });

  document
    .querySelectorAll("[data-meta-es][data-meta-en]")
    .forEach((element) => {
      element.setAttribute("content", element.dataset[`meta${languageKey}`]);
    });

  document
    .querySelectorAll("[data-alt-es][data-alt-en]")
    .forEach((element) => {
      element.setAttribute("alt", element.dataset[`alt${languageKey}`]);
    });

  languageButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.lang === language),
    );
  });

  // Language-specific images (screenshots of the game's own UI, for example).
  document
    .querySelectorAll("[data-srcset-es][data-srcset-en]")
    .forEach((element) => {
      element.setAttribute("srcset", element.dataset[`srcset${languageKey}`]);
    });

  document
    .querySelectorAll("[data-src-es][data-src-en]")
    .forEach((element) => {
      element.setAttribute("src", element.dataset[`src${languageKey}`]);
    });

  document
    .querySelectorAll("[data-tsl-srcset-es][data-tsl-srcset-en]")
    .forEach((element) => {
      element.dataset.tslSrcset = element.dataset[`tslSrcset${languageKey}`];
    });
  pickTeselaSources();

  updateMenuLabel();
  updateMotionToggles();
}

function isMenuOpen() {
  return menuButton.getAttribute("aria-expanded") === "true";
}

// While the full-screen menu is open, the page behind it is inert, so screen
// readers and the keyboard stay inside the menu.
const pageBehindMenu = document.querySelectorAll("main, footer, .skip-link");

function openMenu() {
  menuButton.setAttribute("aria-expanded", "true");
  navigation.classList.add("is-open");
  document.body.classList.add("menu-open");
  pageBehindMenu.forEach((element) => (element.inert = true));
  updateMenuLabel();
}

function closeMenu({ returnFocus = false } = {}) {
  if (!isMenuOpen()) return;
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  pageBehindMenu.forEach((element) => (element.inert = false));
  updateMenuLabel();
  if (returnFocus) menuButton.focus();
}

// While the menu is open, Tab cycles between the toggle and the menu items.
function menuFocusables() {
  return [
    menuButton,
    ...navigation.querySelectorAll("a[href], button:not([disabled])"),
  ].filter((element) => element.offsetParent !== null || element === menuButton);
}

function updateScrollUi() {
  const maxScroll = root.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => updateLanguage(button.dataset.lang));
});

menuButton.addEventListener("click", () => {
  if (isMenuOpen()) closeMenu();
  else openMenu();
});

allNavLinks.forEach((link) =>
  link.addEventListener("click", () => closeMenu()),
);

document.addEventListener("keydown", (event) => {
  if (!isMenuOpen()) return;
  if (event.key === "Escape") {
    closeMenu({ returnFocus: true });
    return;
  }
  if (event.key !== "Tab") return;
  const items = menuFocusables();
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  } else if (!items.includes(document.activeElement)) {
    event.preventDefault();
    first.focus();
  }
});

let scrollFrame = 0;
window.addEventListener(
  "scroll",
  () => {
    if (!scrollFrame)
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateScrollUi();
      });
  },
  { passive: true },
);
window.addEventListener("resize", () => {
  if (window.innerWidth > 1080) closeMenu();
  if (!pillTarget) movePill(activeNavLink());
});

// Reveal on scroll.
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
);

document
  .querySelectorAll(".reveal")
  .forEach((element) => revealObserver.observe(element));

// Highlight the nav link of the section in view.
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);

// Desktop nav pill: slides to the active link and follows the hovered one.
const desktopNav = window.matchMedia("(min-width: 1081px)");
const pill = document.createElement("span");
pill.className = "nav-indicator";
pill.setAttribute("aria-hidden", "true");
navigation.prepend(pill);
let pillTarget = null;

function movePill(link) {
  if (!desktopNav.matches || !link) {
    pill.classList.remove("is-on");
    return;
  }
  pill.style.setProperty("--pill-x", `${link.offsetLeft}px`);
  pill.style.setProperty("--pill-s", (link.offsetWidth / 100).toFixed(3));
  pill.classList.add("is-on");
}

function activeNavLink() {
  return navigation.querySelector(":scope > a.is-active");
}

const pillObserver = new MutationObserver(() => {
  if (!pillTarget) movePill(activeNavLink());
});
navigation
  .querySelectorAll(":scope > a")
  .forEach((link) => pillObserver.observe(link, { attributeFilter: ["class"] }));

navigation.querySelectorAll(":scope > a").forEach((link) => {
  link.addEventListener("pointerenter", () => {
    pillTarget = link;
    movePill(link);
  });
  link.addEventListener("focus", () => {
    pillTarget = link;
    movePill(link);
  });
  link.addEventListener("blur", () => {
    pillTarget = null;
    movePill(activeNavLink());
  });
});
navigation.addEventListener("pointerleave", () => {
  pillTarget = null;
  movePill(activeNavLink());
});
desktopNav.addEventListener("change", () => movePill(activeNavLink()));
// Re-measure once fonts and layout settle, and whenever the nav changes size.
new ResizeObserver(() => {
  if (!pillTarget) movePill(activeNavLink());
}).observe(navigation);
document.fonts?.ready.then(() => movePill(activeNavLink()));

// Every section is observed (hero included) so the highlight clears when a
// section without a nav link, like the hero, is in view.
document
  .querySelectorAll("main section[id]")
  .forEach((section) => sectionObserver.observe(section));

// Soft light that follows the pointer in the hero, plus a slight tilt of the
// layer stack. Both only change transforms (no repaint), at most once per frame.
const hero = document.querySelector(".hero");
const heroBg = hero?.querySelector(".hero-bg");
const stack = hero?.querySelector(".stack");

if (
  hero &&
  heroBg &&
  stack &&
  !reducedMotionQuery.matches &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
  let frame = 0;
  let pointer = null;
  const apply = () => {
    frame = 0;
    if (!pointer) {
      stack.style.transform = "";
      return;
    }
    const rect = hero.getBoundingClientRect();
    const x = pointer.x - rect.left;
    const y = pointer.y - rect.top;
    const tx = (x / rect.width) * 2 - 1;
    const ty = (y / rect.height) * 2 - 1;
    heroBg.style.setProperty("--gx", `${x.toFixed(0)}px`);
    heroBg.style.setProperty("--gy", `${y.toFixed(0)}px`);
    stack.style.transform = `perspective(1600px) rotateX(${(ty * 3).toFixed(2)}deg) rotateY(${(tx * -4).toFixed(2)}deg)`;
  };
  hero.addEventListener("pointermove", (event) => {
    pointer = { x: event.clientX, y: event.clientY };
    if (!frame) frame = requestAnimationFrame(apply);
  });
  hero.addEventListener("pointerleave", () => {
    pointer = null;
    if (!frame) frame = requestAnimationFrame(apply);
  });
}

// Spotlight on the project cards: with a mouse or pen, styles.css draws a
// light in the project's accent at --sx/--sy. Updated at most once per frame;
// touch and reduced motion get the plain cards.
if (
  !reducedMotionQuery.matches &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
  document.querySelectorAll(".project-card").forEach((card) => {
    let frame = 0;
    let pointer = null;
    const apply = () => {
      frame = 0;
      if (!pointer) {
        card.classList.remove("is-lit");
        return;
      }
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--sx", `${(pointer.x - rect.left).toFixed(0)}px`);
      card.style.setProperty("--sy", `${(pointer.y - rect.top).toFixed(0)}px`);
      card.classList.add("is-lit");
    };
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(apply);
    });
    card.addEventListener("pointerleave", () => {
      pointer = null;
      if (!frame) frame = requestAnimationFrame(apply);
    });
  });
}

// Experience timeline fallback: where scroll-driven animations are missing,
// fill the rail up to where the periods stick and mark the entries already
// reached. Listens to scroll only while the timeline is on screen.
const timeline = document.querySelector(".timeline");

if (
  timeline &&
  !reducedMotionQuery.matches &&
  !CSS.supports("animation-timeline: view()")
) {
  const entries = [...timeline.querySelectorAll(".timeline-entry")];
  const marker = timeline.querySelector(".timeline-marker");
  let frame = 0;
  const update = () => {
    frame = 0;
    const stickTop = parseFloat(getComputedStyle(marker).top) || 0;
    const rect = timeline.getBoundingClientRect();
    const ratio = (stickTop - rect.top) / rect.height;
    timeline.style.setProperty(
      "--tl-progress",
      Math.min(1, Math.max(0, ratio)).toFixed(4),
    );
    entries.forEach((entry) =>
      entry.classList.toggle(
        "is-reached",
        entry.getBoundingClientRect().top <= stickTop,
      ),
    );
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    } else {
      window.removeEventListener("scroll", onScroll);
      onScroll();
    }
  }).observe(timeline);
}

// Pause the hero illustration's loops while the hero is off screen.
if (hero) {
  new IntersectionObserver(([entry]) => {
    hero.classList.toggle("is-offscreen", !entry.isIntersecting);
  }).observe(hero);
}

// Launch switch: with PLAY_URL set, "Coming soon" buttons become real links
// and badges swap to their data-live-* text.
if (PLAY_URL) {
  document.querySelectorAll("[data-play]").forEach((link) => {
    link.href = PLAY_URL;
    link.removeAttribute("aria-disabled");
    link.rel = "noopener";
  });

  document
    .querySelectorAll("[data-live-es][data-live-en]")
    .forEach((element) => {
      element.dataset.es = element.dataset.liveEs;
      element.dataset.en = element.dataset.liveEn;
      element.classList.replace("badge-near", "badge-live");
    });
}

// Videos marked data-autoplay play muted while on screen and pause when they
// leave it. With reduced motion they stay on the poster until the user plays.
const autoplayVideos = document.querySelectorAll("video[data-autoplay]");

if (autoplayVideos.length && !reducedMotionQuery.matches) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          if (video.dataset.userPaused) return;
          const attempt = video.play();
          if (attempt) attempt.catch(() => {});
        } else if (!video.paused) {
          video.pause();
          video.dataset.autoPaused = "1";
        }
      });
    },
    { threshold: 0.35 },
  );

  autoplayVideos.forEach((video) => {
    video.addEventListener("pause", () => {
      if (video.dataset.autoPaused) delete video.dataset.autoPaused;
      else if (document.visibilityState === "visible")
        video.dataset.userPaused = "1";
    });
    video.addEventListener("play", () => delete video.dataset.userPaused);
    videoObserver.observe(video);
  });
}

// Pause buttons (WCAG 2.2.2): one for the hero illustration's loops and one
// per card video. Each keeps a hidden label in the current language.
const motionToggles = document.querySelectorAll("[data-motion]");

function updateMotionToggles() {
  const languageKey =
    currentLanguage[0].toUpperCase() + currentLanguage.slice(1);
  motionToggles.forEach((button) => {
    const paused = button.dataset.state === "paused";
    const label = button.dataset[`${paused ? "play" : "pause"}${languageKey}`];
    button.querySelector(".sr-only").textContent = label;
  });
}

motionToggles.forEach((button) => {
  if (button.dataset.motion === "hero") {
    button.addEventListener("click", () => {
      const paused = hero.classList.toggle("is-paused");
      root.classList.toggle("motion-paused", paused);
      button.dataset.state = paused ? "paused" : "playing";
      updateMotionToggles();
    });
    return;
  }

  const video = document.getElementById(button.getAttribute("aria-controls"));
  if (!video) return;
  const sync = () => {
    button.dataset.state = video.paused ? "paused" : "playing";
    updateMotionToggles();
  };
  // Videos start on their poster; with reduced motion they stay there.
  button.dataset.state = "paused";
  video.addEventListener("play", sync);
  video.addEventListener("pause", sync);
  button.addEventListener("click", () => {
    if (video.paused) {
      delete video.dataset.userPaused;
      const attempt = video.play();
      if (attempt) attempt.catch(() => {});
    } else {
      // Off-screen pauses are automatic; a paused card stays paused until
      // the visitor plays it again.
      if (button.dataset.state === "playing") video.dataset.userPaused = "1";
      video.pause();
    }
  });
});

// Project images in Tesela (.tsl), my own image format: every image below the
// fold on the project pages (galleries, stories, screenshots), decoded by
// assets/tesela/tesela-lite.js. Heroes and posters stay WebP/JPEG. Pages with
// such images get that script from here, once the first one is within 1500px
// of the screen, so it never competes with the first paint.
// Bump TESELA_LITE's ?v= when you copy newer tesela-lite.js/tesela-dec.wasm
// files (they are cached as immutable). tesela-lite decodes <img data-tsl="x.tsl"> but has no srcset, so the
// gallery uses a small convention of its own:
//
//   <img src="data:image/svg+xml,…" width="1024" height="576" loading="lazy"
//        data-tsl-srcset="x-640.tsl 640w, x-1024.tsl 1024w, x-1600.tsl 1600w">
//
// (plus data-tsl-srcset-es / -en when the image has text in it). For each one
// this picks the smallest candidate at least as wide as the image is drawn
// (CSS width × devicePixelRatio, 5% leeway; else the largest) and writes it
// to data-tsl, with data-fallback set to the WebP of the same name and size,
// which is only downloaded when Tesela can't run. It picks again on a language switch and on
// resize, never a smaller size. The lightbox opens the largest candidate. A
// <noscript> next to each image keeps the original <picture> for no-JS visits.
function teselaCandidates(img) {
  return (img.dataset.tslSrcset || "")
    .split(",")
    .map((entry) => entry.trim().split(/\s+/))
    .filter(([url, width]) => url && width)
    .map(([url, width]) => ({ url, width: parseInt(width, 10) }))
    .sort((a, b) => a.width - b.width);
}

const TESELA_LITE = "assets/tesela/tesela-lite.js?v=6cb8063";
const TESELA_WASM = "tesela-dec.wasm?v=6cb8063"; // relative to TESELA_LITE
let teselaFailed = false; // tesela-lite.js itself could not load

function showTeselaFallbacks() {
  document.querySelectorAll("img[data-tsl][data-fallback]").forEach((img) => {
    img.src = img.dataset.fallback;
  });
}

function loadTeselaLite() {
  if (document.querySelector("script[data-tesela-lite]")) return;
  const script = document.createElement("script");
  script.src = TESELA_LITE;
  script.dataset.wasm = TESELA_WASM;
  script.dataset.teselaLite = "";
  script.addEventListener("error", () => {
    teselaFailed = true;
    showTeselaFallbacks();
  });
  document.head.append(script);
}

function pickTeselaSources() {
  document.querySelectorAll("img[data-tsl-srcset]").forEach((img) => {
    const candidates = teselaCandidates(img);
    if (!candidates.length) return;
    const drawn = img.clientWidth || img.parentElement?.clientWidth || window.innerWidth;
    const needed = Math.max(
      drawn * (window.devicePixelRatio || 1),
      Number(img.dataset.tslWidth || 0),
    );
    // 5% leeway: a 1027px-wide image takes the 1024 file, not the 1600 one.
    const pick =
      candidates.find((candidate) => candidate.width >= needed * 0.95) ||
      candidates[candidates.length - 1];
    if (img.dataset.tsl === pick.url) return;
    img.dataset.tslWidth = pick.width;
    img.dataset.fallback = pick.url.replace(/\.tsl$/, ".webp");
    img.dataset.tsl = pick.url; // last: tesela-lite watches this attribute
    if (teselaFailed) img.src = img.dataset.fallback;
  });
}

if (document.querySelector("img[data-tsl-srcset]")) {
  let teselaResize = 0;
  window.addEventListener("resize", () => {
    clearTimeout(teselaResize);
    teselaResize = setTimeout(pickTeselaSources, 200);
  });
  if (typeof IntersectionObserver === "function") {
    const teselaNear = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        teselaNear.disconnect();
        loadTeselaLite();
      },
      { rootMargin: "1500px 0px" },
    );
    document
      .querySelectorAll("img[data-tsl-srcset]")
      .forEach((img) => teselaNear.observe(img));
  } else {
    loadTeselaLite();
  }
}

// Gallery lightbox. Each gallery image is a plain link to its large version,
// so it still works without JavaScript; with it, the image opens in a dialog
// with previous/next buttons and arrow-key navigation.
const galleryLinks = [...document.querySelectorAll("a[data-lightbox]")];

if (galleryLinks.length && typeof HTMLDialogElement === "function") {
  const labels = {
    es: { close: "Cerrar", prev: "Anterior", next: "Siguiente", dialog: "Imagen ampliada" },
    en: { close: "Close", prev: "Previous", next: "Next", dialog: "Enlarged image" },
  };
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML = `
    <div class="lightbox-bar">
      <button type="button"><span aria-hidden="true">←</span><span class="sr-only"></span></button>
      <button type="button"><span aria-hidden="true">→</span><span class="sr-only"></span></button>
      <button type="button"><span aria-hidden="true">×</span><span class="sr-only"></span></button>
    </div>
    <figure><img alt="" /><figcaption></figcaption></figure>`;
  document.body.append(dialog);

  const image = dialog.querySelector("img");
  const caption = dialog.querySelector("figcaption");
  const [prevButton, nextButton, closeButton] = dialog.querySelectorAll("button");
  let index = 0;
  let request = 0;

  const show = (i) => {
    index = (i + galleryLinks.length) % galleryLinks.length;
    const link = galleryLinks[index];
    const text = labels[currentLanguage] || labels.en;
    const thumb = link.querySelector("img[data-tsl-srcset]");
    const large = thumb && teselaCandidates(thumb).pop();
    const current = ++request;
    if (large && window.TeselaLite) {
      // The gallery's own decoded image at once (same ratio, so nothing
      // jumps), then the largest .tsl; the link's JPG if Tesela fails.
      image.setAttribute("width", thumb.getAttribute("width"));
      image.setAttribute("height", thumb.getAttribute("height"));
      image.src = thumb.src;
      window.TeselaLite.decodeToURL(large.url).then(
        (url) => {
          if (current === request) image.src = url;
        },
        () => {
          if (current === request) image.src = link.href;
        },
      );
    } else {
      image.removeAttribute("width");
      image.removeAttribute("height");
      image.src = link.href;
    }
    image.alt = link.querySelector("img")?.alt || "";
    caption.textContent =
      link.closest("figure")?.querySelector("figcaption")?.textContent || "";
    dialog.setAttribute("aria-label", text.dialog);
    prevButton.lastChild.textContent = text.prev;
    nextButton.lastChild.textContent = text.next;
    closeButton.lastChild.textContent = text.close;
  };

  galleryLinks.forEach((link, i) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      show(i);
      dialog.showModal();
    });
  });

  prevButton.addEventListener("click", () => show(index - 1));
  nextButton.addEventListener("click", () => show(index + 1));
  // Close with a short scale-fade; the "close" event fires afterwards.
  const closeLightbox = () => {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;
    dialog.classList.add("is-closing");
    dialog.addEventListener(
      "animationend",
      () => {
        dialog.classList.remove("is-closing");
        dialog.close();
      },
      { once: true },
    );
  };
  closeButton.addEventListener("click", closeLightbox);
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeLightbox();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeLightbox();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
  dialog.addEventListener("close", () => galleryLinks[index].focus());
}

// Short status messages in the current language. One polite live region,
// also shown as a pill at the bottom unless the change is visible already.
const messages = {
  es: {
    copied: "Email copiado: {email}",
    copyFailed: "No se ha podido copiar. El email es {email}",
    language: "Ahora en español",
  },
  en: {
    copied: "Email copied: {email}",
    copyFailed: "Couldn't copy it. The email is {email}",
    language: "Now in English",
  },
};
// Kept in two parts so the address is not sitting whole in the page source.
const EMAIL = ["davidpalmerojara", "gmail.com"].join("@");

function message(key) {
  return (messages[currentLanguage] || messages.es)[key].replace("{email}", EMAIL);
}

const toast = document.createElement("p");
toast.className = "toast";
toast.setAttribute("role", "status");
document.body.append(toast);
let toastTimer = 0;

function announce(text, { visible = true } = {}) {
  clearTimeout(toastTimer);
  toast.classList.toggle("is-silent", !visible);
  toast.classList.remove("is-shown");
  toast.textContent = "";
  // A fresh text node in the next frame, so a repeated message is read again.
  requestAnimationFrame(() => {
    toast.textContent = text;
    toast.classList.add("is-shown");
  });
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-shown");
    toastTimer = setTimeout(() => (toast.textContent = ""), 400);
  }, 2800);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers or a blocked Clipboard API: copy from a hidden field.
    const previousFocus = document.activeElement;
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.className = "sr-only";
    document.body.append(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
    return copied;
  }
}

async function copyEmail({ visible = true } = {}) {
  const copied = await copyText(EMAIL);
  announce(message(copied ? "copied" : "copyFailed"), {
    visible: visible || !copied,
  });
  return copied;
}

// Contact: copy button with a short confirmation on the button itself.
document.querySelectorAll(".copy-email").forEach((button) => {
  let resetTimer = 0;
  button.addEventListener("click", async () => {
    const copied = await copyEmail({ visible: false });
    if (!copied) return;
    clearTimeout(resetTimer);
    button.classList.add("is-copied");
    resetTimer = setTimeout(() => button.classList.remove("is-copied"), 2200);
  });
});

// Contact: the current time in Valladolid, refreshed on the minute.
const contactTime = document.querySelector(".contact-time");

if (contactTime) {
  const timeFormat = new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const zoneFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    timeZoneName: "short",
  });
  const tick = () => {
    const now = new Date();
    const zone =
      zoneFormat.formatToParts(now).find((part) => part.type === "timeZoneName")
        ?.value || "";
    contactTime.textContent = `${timeFormat.format(now)} ${zone}`.trim();
    setTimeout(tick, 60000 - (now.getTime() % 60000) + 50);
  };
  tick();
}

// Command palette ("quick access"): ⌘K / Ctrl+K or the header button opens a
// modal dialog to jump to a section or project, download the CV, switch the
// language, copy the email or open a profile. Combobox pattern: focus stays
// in the search field, the arrow keys move the active option
// (aria-activedescendant), Enter runs it, Esc closes and focus returns.
const paletteTrigger = document.querySelector(".palette-trigger");

if (paletteTrigger && typeof HTMLDialogElement === "function") {
  const onHome = Boolean(document.getElementById("experience"));
  const homeHref = onHome ? "" : "index.html";
  const profileHref = (host) =>
    document.querySelector(`a[href*="${host}"]`)?.href || `https://${host}/`;
  const text = {
    es: {
      title: "Acceso rápido",
      placeholder: "Busca o elige una opción",
      close: "Cerrar",
      groups: {
        sections: "Secciones",
        projects: "Proyectos",
        actions: "Acciones",
        profiles: "Perfiles",
      },
      results: (count) => (count === 1 ? "1 resultado" : `${count} resultados`),
      empty: "Nada coincide con «{query}».",
      newTab: ", se abre en otra pestaña",
      keys: ["para moverte", "para abrir", "para cerrar"],
    },
    en: {
      title: "Quick access",
      placeholder: "Search or pick an option",
      close: "Close",
      groups: {
        sections: "Sections",
        projects: "Projects",
        actions: "Actions",
        profiles: "Profiles",
      },
      results: (count) => (count === 1 ? "1 result" : `${count} results`),
      empty: "Nothing matches “{query}”.",
      newTab: ", opens in a new tab",
      keys: ["to move", "to open", "to close"],
    },
  };
  const section = (hash, es, en, keys = "") => ({
    group: "sections",
    glyph: "#",
    es,
    en,
    keys,
    run: () => goToSection(hash),
  });
  const project = (page, name, es, en) => ({
    group: "projects",
    glyph: "→",
    es: name,
    en: name,
    hint: { es, en },
    run: () => (location.href = page),
  });
  const items = [
    section("top", "Inicio", "Home", "hero portada start"),
    section("experience", "Experiencia", "Experience", "syltec trabajo work timeline"),
    section("projects", "Proyectos", "Projects", "portfolio trabajos work"),
    section("stack", "Stack", "Stack", "tecnologias technologies tools herramientas"),
    section("about", "Sobre mí", "About", "42 madrid formacion education estudios"),
    section("contact", "Contacto", "Contact", "email correo mail"),
    project("mara-vey.html", "Mara Vey", "Videojuego", "Video game"),
    project("tesela.html", "Tesela", "Formato de imagen", "Image format"),
    project("paxl.html", "Paxl", "Editor de landing pages", "Landing-page editor"),
    project("picklet.html", "Picklet", "Extensión de Chrome", "Chrome extension"),
    {
      group: "actions",
      glyph: "↓",
      es: "Descargar el CV",
      en: "Download the CV",
      hint: { es: "PDF", en: "PDF" },
      keys: "curriculum resume pdf",
      run: () => document.querySelector(".header-cv")?.click(),
    },
    {
      group: "actions",
      glyph: () => (currentLanguage === "es" ? "EN" : "ES"),
      es: "Ver la web en inglés",
      en: "View the site in Spanish",
      hint: { es: "English", en: "Español" },
      keys: "idioma language english espanol ingles spanish",
      run: () => {
        updateLanguage(currentLanguage === "es" ? "en" : "es");
        announce(message("language"));
      },
    },
    {
      group: "actions",
      glyph: "@",
      es: "Copiar el email",
      en: "Copy the email",
      hint: { es: EMAIL, en: EMAIL },
      keys: "correo mail contacto contact",
      run: () => copyEmail(),
    },
    {
      group: "profiles",
      glyph: "↗",
      es: "LinkedIn",
      en: "LinkedIn",
      external: profileHref("linkedin.com"),
    },
    {
      group: "profiles",
      glyph: "↗",
      es: "GitHub",
      en: "GitHub",
      keys: "codigo code repositorios",
      external: profileHref("github.com"),
    },
  ];
  const normalize = (value) =>
    value
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
  items.forEach((item, index) => {
    item.id = `palette-option-${index}`;
    item.haystack = normalize(
      [item.es, item.en, item.hint?.es, item.hint?.en, item.keys]
        .filter(Boolean)
        .join(" "),
    );
  });

  const dialog = document.createElement("dialog");
  dialog.className = "palette";
  dialog.innerHTML = `
    <div class="palette-search">
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="7" cy="7" r="4.25" /><path d="m10.25 10.25 3.25 3.25" /></svg>
      <input class="palette-input" type="text" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="palette-list" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" />
      <button class="palette-close" type="button"><span aria-hidden="true">×</span><span class="sr-only"></span></button>
    </div>
    <div class="palette-list" id="palette-list" role="listbox"></div>
    <p class="palette-empty" hidden></p>
    <p class="palette-foot" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> <span></span></span><span><kbd>Enter</kbd> <span></span></span><span><kbd>Esc</kbd> <span></span></span></p>
    <p class="sr-only palette-status" role="status"></p>`;
  document.body.append(dialog);

  const input = dialog.querySelector(".palette-input");
  const list = dialog.querySelector(".palette-list");
  const empty = dialog.querySelector(".palette-empty");
  const status = dialog.querySelector(".palette-status");
  const closeButton = dialog.querySelector(".palette-close");
  const footLabels = dialog.querySelectorAll(".palette-foot > span > span");
  let visible = [];
  let active = 0;

  const strings = () => text[currentLanguage] || text.es;

  function goToSection(hash) {
    if (!onHome) {
      location.href = `${homeHref}#${hash}`;
      return;
    }
    const target = document.getElementById(hash);
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotionQuery.matches ? "instant" : "smooth",
      block: "start",
    });
    history.pushState(null, "", `#${hash}`);
    // Move focus to the section heading so keyboard and screen reader users
    // continue from there.
    const heading = target.querySelector("h1, h2") || target;
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }

  function render() {
    const words = strings();
    const query = normalize(input.value.trim());
    const tokens = query.split(/\s+/).filter(Boolean);
    visible = items.filter((item) =>
      tokens.every((token) => item.haystack.includes(token)),
    );
    active = Math.min(active, Math.max(visible.length - 1, 0));
    list.replaceChildren();

    Object.keys(words.groups).forEach((group) => {
      const groupItems = visible.filter((item) => item.group === group);
      if (!groupItems.length) return;
      const wrapper = document.createElement("div");
      wrapper.className = "palette-group";
      wrapper.setAttribute("role", "group");
      wrapper.setAttribute("aria-label", words.groups[group]);
      const label = document.createElement("p");
      label.className = "palette-group-label";
      label.setAttribute("aria-hidden", "true");
      label.textContent = words.groups[group];
      wrapper.append(label);

      groupItems.forEach((item) => {
        const option = document.createElement("div");
        option.className = "palette-option";
        option.id = item.id;
        option.setAttribute("role", "option");
        option.dataset.index = String(visible.indexOf(item));
        const glyph = document.createElement("span");
        glyph.className = "palette-glyph";
        glyph.setAttribute("aria-hidden", "true");
        glyph.textContent = typeof item.glyph === "function" ? item.glyph() : item.glyph;
        const name = document.createElement("span");
        name.className = "palette-label";
        name.textContent = item[currentLanguage];
        option.append(glyph, name);
        if (item.hint) {
          const hint = document.createElement("span");
          hint.className = "palette-hint";
          hint.textContent = item.hint[currentLanguage];
          option.append(hint);
        }
        if (item.external) {
          const note = document.createElement("span");
          note.className = "sr-only";
          note.textContent = words.newTab;
          option.append(note);
        }
        wrapper.append(option);
      });
      list.append(wrapper);
    });

    empty.hidden = visible.length > 0;
    empty.textContent = words.empty.replace("{query}", input.value.trim());
    status.textContent = query ? words.results(visible.length) : "";
    setActive(active);
  }

  function setActive(index) {
    active = index;
    list.querySelectorAll(".palette-option").forEach((option) => {
      const selected = Number(option.dataset.index) === index;
      option.setAttribute("aria-selected", String(selected));
      if (selected) option.scrollIntoView({ block: "nearest" });
    });
    if (visible[index]) input.setAttribute("aria-activedescendant", visible[index].id);
    else input.removeAttribute("aria-activedescendant");
  }

  function openPalette() {
    if (dialog.open) return;
    closeMenu();
    const words = strings();
    dialog.setAttribute("aria-label", words.title);
    input.setAttribute("aria-label", words.title);
    input.placeholder = words.placeholder;
    closeButton.lastChild.textContent = words.close;
    list.setAttribute("aria-label", words.title);
    footLabels.forEach((label, i) => (label.textContent = words.keys[i]));
    input.value = "";
    active = 0;
    render();
    dialog.showModal();
    input.focus();
  }

  function closePalette() {
    if (dialog.open) dialog.close();
  }

  function runItem(item) {
    if (!item) return;
    closePalette();
    if (item.external) window.open(item.external, "_blank", "noopener,noreferrer");
    else item.run();
  }

  paletteTrigger.addEventListener("click", openPalette);

  const isMac = /Mac|iPhone|iPad/.test(
    navigator.userAgentData?.platform || navigator.platform || "",
  );
  // On Apple devices the hint, which is also part of the button's name,
  // shows ⌘K instead of Ctrl K.
  if (isMac) paletteTrigger.querySelector(".palette-kbd").textContent = "⌘K";

  document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
    if (event.altKey || event.shiftKey) return;
    // Leave other dialogs (the lightbox) alone.
    if (!dialog.open && document.querySelector("dialog[open]")) return;
    event.preventDefault();
    if (dialog.open) closePalette();
    else openPalette();
  });

  input.addEventListener("input", () => {
    active = 0;
    render();
  });

  input.addEventListener("keydown", (event) => {
    const count = visible.length;
    if (event.key === "ArrowDown" && count) {
      event.preventDefault();
      setActive((active + 1) % count);
    } else if (event.key === "ArrowUp" && count) {
      event.preventDefault();
      setActive((active - 1 + count) % count);
    } else if (event.key === "PageDown" && count) {
      event.preventDefault();
      setActive(count - 1);
    } else if (event.key === "PageUp" && count) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "Enter") {
      event.preventDefault();
      runItem(visible[active]);
    }
  });

  // Focus stays inside: Tab moves between the search field and Close.
  dialog.addEventListener("keydown", (event) => {
    // Typing on the Close button goes back to the search field.
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
      if (document.activeElement !== input) input.focus();
      return;
    }
    if (event.key !== "Tab") return;
    event.preventDefault();
    (document.activeElement === input ? closeButton : input).focus();
  });

  closeButton.addEventListener("click", closePalette);

  list.addEventListener("pointermove", (event) => {
    const option = event.target.closest(".palette-option");
    if (option && Number(option.dataset.index) !== active)
      setActive(Number(option.dataset.index));
  });

  list.addEventListener("click", (event) => {
    const option = event.target.closest(".palette-option");
    if (option) runItem(visible[Number(option.dataset.index)]);
  });

  // A click on the backdrop (outside the panel) closes it.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closePalette();
  });
}

// Card ↔ page morph (cross-document view transitions). styles.css names each
// card's media and title after its project, matching the hero frame and title
// of that project's page. Right before a transition, each page keeps only the
// pair that really morphs: on the home page the card of the project being
// opened (or come back from), on a project page its own frame and title when
// going home. Anything off screen is left out too, so it cross-fades instead
// of flying in. Without support none of these events fire and links just
// navigate; if this script is late, the static names in styles.css still
// pair up because each one is unique on its page.
const morphTargets = [
  ...document.querySelectorAll(
    ".project-card .project-media, .project-card h3, .project-video-frame, .project-title",
  ),
];
const isProjectPage = document.body.classList.contains("project-page");

function pageOf(url) {
  try {
    return new URL(url, location.href).pathname.split("/").pop() || "index.html";
  } catch {
    return "";
  }
}

function isOnScreen(element) {
  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
}

function clearMorph() {
  morphTargets.forEach((element) => (element.style.viewTransitionName = ""));
  document.querySelectorAll("[data-morph-clip]").forEach((element) => {
    element.style.viewTransitionName = "";
    delete element.dataset.morphClip;
  });
}

function prepareMorph(otherPage) {
  clearMorph();
  const card = document
    .querySelector(`.project-card a[href="${otherPage}"]`)
    ?.closest(".project-card");

  morphTargets.forEach((element) => {
    const pairs = card
      ? card.contains(element)
      : isProjectPage && otherPage === "index.html";
    if (!pairs || !isOnScreen(element)) element.style.viewTransitionName = "none";
  });

  // On the card, the clip itself grows into the page's hero frame (the
  // playing video, or the poster under it) rather than its padded box.
  const media = card?.querySelector(".project-media");
  if (!media || media.style.viewTransitionName === "none") return;
  const video = media.querySelector("video");
  const clip =
    video && !video.paused && video.readyState >= 2
      ? video
      : media.querySelector(".project-poster");
  if (!clip) return;
  clip.style.viewTransitionName = getComputedStyle(media).viewTransitionName;
  clip.dataset.morphClip = "";
  media.style.viewTransitionName = "none";
}

// The page being left, for the next page's pagereveal: navigation.activation
// is not always filled in, notably after a back/forward cache restore.
function rememberPage() {
  try {
    sessionStorage.setItem("portfolio-from", pageOf(location.href));
  } catch {
    // Without storage the next page keeps its static names.
  }
}

function previousPage() {
  const from = window.navigation?.activation?.from?.url;
  if (from) return pageOf(from);
  try {
    return sessionStorage.getItem("portfolio-from");
  } catch {
    return null;
  }
}

window.addEventListener("pageswap", (event) => {
  rememberPage();
  if (!event.viewTransition) return;
  const url = event.activation?.entry?.url;
  if (url) prepareMorph(pageOf(url));
  else event.viewTransition.skipTransition();
});

window.addEventListener("pagereveal", (event) => {
  clearMorph();
  if (!event.viewTransition) return;
  const from = previousPage();
  if (from) prepareMorph(from);
  event.viewTransition.finished.finally(clearMorph);
});

updateLanguage(currentLanguage);
// Measure after the first layout instead of forcing one right away.
requestAnimationFrame(updateScrollUi);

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
