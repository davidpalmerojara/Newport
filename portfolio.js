(() => {
  "use strict";
  const root = document.documentElement;
  root.dataset.enhanced = "true";
  const query = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const store = {
    get(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch {
        /* Storage is optional. */
      }
    },
  };
  // ?lang=en|es gives each language its own URL (hreflang); otherwise the
  // visitor's last choice.
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = ["es", "en"].includes(urlLang) ? urlLang : store.get("portfolio-language") === "en" ? "en" : "es";
  const say = (es, en) => (lang === "es" ? es : en);
  function setLanguage(value) {
    lang = value;
    root.lang = lang;
    query(".brand")?.setAttribute(
      "aria-label",
      say("David Palmero, inicio", "David Palmero, home"),
    );
    query("#main-nav")?.setAttribute(
      "aria-label",
      say("Navegación principal", "Main navigation"),
    );
    all(".languages, .nav-languages").forEach(el => el.setAttribute("aria-label", say("Idioma", "Language")));
    const staticCompare = query("#comparador .tc-static img");
    if (staticCompare) staticCompare.alt = say("La plataforma de Tesela fotografiada por Mara, render de Blender (WebP)", "The Tesela platform photographed by Mara, Blender render (WebP)");
    query('[data-demo-control="left"]')?.setAttribute("aria-label", say("Izquierda", "Left"));
    query('[data-demo-control="right"]')?.setAttribute("aria-label", say("Derecha", "Right"));
    const game = query(".mara-player-frame iframe");
    if (game) game.title = gameTitle();
    all("[data-es][data-en]").forEach((el) => {
      el.textContent = el.dataset[lang];
    });
    all("[data-lang]").forEach((el) =>
      el.setAttribute("aria-pressed", String(el.dataset.lang === lang)),
    );
    all("[data-cv]").forEach((el) => {
      el.href = `output/pdf/david-palmero-jara-cv-${lang}.pdf`;
    });
    const alt = query(".hero-art img");
    query('.hero-art')?.setAttribute('aria-label', say(
      'Mara Vey en la escalera del templo, entre el arco y los pilares del juego',
      'Mara Vey on the temple stairs, between the game’s arch and pillars',
    ));
    query('.experience-art')?.setAttribute('aria-label', say(
      'Mara Vey trabaja con un portátil en su taller entre las ruinas, de noche',
      'Mara Vey working on a laptop in her workshop among the ruins, at night',
    ));
    if (alt)
      alt.alt = say(
        "Mara Vey en la escalera del templo, entre el arco y los pilares del juego",
        "Mara Vey on the temple stairs, between the game’s arch and pillars",
      );
    all(".cinema-stills img + img").forEach((img) => {
      img.alt = say(
        "La foto de Mara: el arco esmaltado de Tesela sobre el estanque",
        "Mara’s photo: Tesela’s glazed arch over the pool",
      );
    });
    const stagePoster = query("[data-demo-stage] > picture img");
    if (stagePoster) stagePoster.alt = say("Mara bajo un arco al inicio del Umbral de la selva", "Mara under an arch at the start of the Jungle Threshold");
    const teselaPoster = query(".cinema-stills img");
    if (teselaPoster) teselaPoster.alt = say("Mara en la plataforma de Tesela, ante el arco esmaltado y el estanque", "Mara on the Tesela platform, by the glazed arch and the pool");
    if (query(".cinema-home")) document.title = say("David Palmero | Desarrollador web full stack", "David Palmero | Full stack web developer");
    store.set("portfolio-language", lang);
    syncLanguageUrl();
    document.dispatchEvent(new CustomEvent("portfolio-language", { detail: { lang } }));
  }
  // Keep the address, canonical and Open Graph locale in step with the language.
  function syncLanguageUrl() {
    const url = new URL(location.href);
    if (url.searchParams.has("lang") || lang === "en") {
      if (lang === "en") url.searchParams.set("lang", "en");
      else url.searchParams.delete("lang");
      if (url.href !== location.href) history.replaceState(history.state, "", url);
    }
    const canonical = query('link[rel="canonical"]');
    if (canonical && /\/(index\.html)?$/.test(location.pathname)) {
      canonical.href = lang === "en" ? "https://davidpalmero.dev/?lang=en" : "https://davidpalmero.dev/";
    }
    query('meta[property="og:locale"]')?.setAttribute("content", lang === "en" ? "en_GB" : "es_ES");
  }
  function gameTitle() {
    return say("Mara Vey, juego interactivo", "Mara Vey, interactive game");
  }

  all("[data-lang]").forEach((el) =>
    el.addEventListener("click", () => setLanguage(el.dataset.lang)),
  );

  // Motion and the home-page adventure live in src/core (assets/app); the Tesela
  // comparator in src/tesela (assets/tesela-compare).

  const menu = query("#main-nav");
  const menuButton = query(".menu-toggle");
  function closeMenu() {
    menu?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
  menuButton?.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  menu?.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (menu?.classList.contains("is-open")) {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
  matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);

  const player = query(".mara-player");
  if (player) {
    const start = player.querySelector("[data-game-start]");
    const close = player.querySelector("[data-game-close]");
    const fullscreen = player.querySelector("[data-game-fullscreen]");
    const cover = player.querySelector(".mara-player-cover");
    const stage = player.querySelector(".mara-player-frame");
    const actions = player.querySelector(".mara-player-actions");
    const playOnArrival = new URLSearchParams(location.search).has("play");
    let frame;
    let source;

    // The hosted game permits HTTPS ancestors on davidpalmero.dev.
    if (location.protocol === "https:" && /(^|\.)davidpalmero\.dev$/.test(location.hostname)) {
      source = start.href;
      if (playOnArrival) launch();
    } else if (["localhost", "127.0.0.1"].includes(location.hostname)) {
      const local = "/tmp/mara-play/index.html?nosw";
      fetch(local, { method: "HEAD" }).then(response => {
        if (!response.ok) return;
        source = local;
        if (playOnArrival) launch();
      }).catch(() => {});
    }

    function launch(event) {
      if (!source || event?.metaKey || event?.ctrlKey || event?.shiftKey || event?.altKey) return;
      if (event?.currentTarget === start) event.preventDefault();
      if (!frame) {
        frame = document.createElement("iframe");
        frame.title = gameTitle();
        frame.allow = "fullscreen; gamepad";
        const url = new URL(source, location.href);
        url.searchParams.set("lang", lang);
        frame.src = url.href;
        cover.hidden = true;
        actions.hidden = stage.hidden = false;
        fullscreen.hidden = !document.fullscreenEnabled;
        stage.append(frame);
      }
      player.scrollIntoView({ block: "start" });
      frame.focus({ preventScroll: true });
    }

    start.addEventListener("click", launch);
    query("[data-game-jump]").addEventListener("click", launch);
    close.addEventListener("click", () => {
      frame.remove();
      frame = undefined;
      actions.hidden = stage.hidden = true;
      cover.hidden = false;
      start.focus({ preventScroll: true });
    });
    fullscreen.addEventListener("click", () => frame?.requestFullscreen().catch(() => {}));
  }

  let toastTimer;
  const copyButton = query(".copy-email");
  if (copyButton && navigator.clipboard) {
    copyButton.hidden = false;
    copyButton.addEventListener("click", async () => {
      const toast = query(".toast");
      try {
        await navigator.clipboard.writeText("davidpalmerojara@gmail.com");
        toast.textContent = say("Correo copiado.", "Email copied.");
      } catch {
        toast.textContent = say(
          "Puedes copiar el correo desde el enlace.",
          "You can copy the email from the link.",
        );
      }
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.textContent = "";
      }, 3500);
    });
  }
  setLanguage(lang);

  // Preserve the existing counter and its opt-out. Local previews never report.
  if (
    ["davidpalmero.dev", "www.davidpalmero.dev"].includes(location.hostname)
  ) {
    const params = new URLSearchParams(location.search);
    if (params.has("notrack")) store.set("portfolio-notrack", "1");
    if (params.has("track")) store.set("portfolio-notrack", "0");
    if (store.get("portfolio-notrack") !== "1") {
      const loadCounter = () =>
        setTimeout(() => {
          const beacon = document.createElement("script");
          beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
          beacon.defer = true;
          beacon.dataset.cfBeacon = JSON.stringify({
            token: "9540193e317243778f4d078691130345",
          });
          document.body.append(beacon);
        }, 2000);
      if (document.readyState === "complete") loadCounter();
      else addEventListener("load", loadCounter, { once: true });
    }
  }
})();
