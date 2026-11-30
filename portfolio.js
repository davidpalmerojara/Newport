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
  let lang = store.get("portfolio-language") === "en" ? "en" : "es";
  const say = (es, en) => (lang === "es" ? es : en);
  let demoState = "idle";
  const demoMessage = () => {
    const status = query(".demo-status");
    if (!status) return;
    const messages = {
      idle: [
        "El mismo render, codificado en .tsl. Activa la comparación.",
        "The same render, encoded as .tsl. Start the comparison.",
      ],
      loading: [
        "Reconstruyendo el archivo .tsl…",
        "Reconstructing the .tsl file…",
      ],
      ready: [
        "Archivo .tsl decodificado en tu navegador. Arrastra para comparar.",
        "A .tsl file decoded in your browser. Drag to compare.",
      ],
      error: [
        "No se pudo abrir el .tsl. Puedes probar el comparador completo.",
        "The .tsl could not be opened. You can try the full comparator.",
      ],
    };
    status.textContent = say(...messages[demoState]);
  };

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
    query(".languages")?.setAttribute("aria-label", say("Idioma", "Language"));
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
      'Mara Vey con su arco y templo, modelos originales del juego',
      'Mara Vey with her arch and temple, original game models',
    ));
    query('.experience-art')?.setAttribute('aria-label', say(
      'Mara Vey trabaja con un portátil entre las ruinas mayas',
      'Mara Vey working on a laptop among the Maya ruins',
    ));
    if (alt)
      alt.alt = say(
        "Modelo original de Mara Vey ante el arco y el templo del juego",
        "Original Mara Vey character in front of the game’s arch and temple",
      );
    all(".cinema-stills img + img").forEach((img) => {
      img.alt = say(
        "Arco de Mara Vey en el relieve lila y melocotón de Tesela",
        "Mara Vey’s arch in Tesela’s lilac and peach relief",
      );
    });
    all(".comparison .compare-base").forEach((el) => {
      el.alt = el.closest("[data-file]")
        ? say("El arco de Mara Vey en melocotón y lila", "Mara Vey’s arch in peach and lilac")
        : say(
            "Relieve de Tesela a partir de la escena de Mara Vey, renderizado en Blender",
            "Tesela relief based on the Mara Vey scene, rendered in Blender",
          );
    });
    syncMotionButton();
    demoMessage();
    store.set("portfolio-language", lang);
  }
  function gameTitle() {
    return say("Mara Vey, juego interactivo", "Mara Vey, interactive game");
  }

  all("[data-lang]").forEach((el) =>
    el.addEventListener("click", () => setLanguage(el.dataset.lang)),
  );

  const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = motionPreference.matches || store.get("dp-motion") === "paused";
  const motionButtons = all(".motion-toggle");
  function syncMotionButton() {
    for (const button of motionButtons) {
      button.hidden = motionPreference.matches;
      button.textContent = paused
        ? say("Activar movimiento", "Enable motion")
        : say("Pausar movimiento", "Pause motion");
    }
  }
  let cinemaLoading;
  function loadCinema() {
    if (!query('.cinema') || paused || navigator.connection?.saveData) return;
    cinemaLoading ??= import('./plates.js?v=18').then(({ mount }) => mount()).catch(() => null);
    return cinemaLoading;
  }

  function applyMotion() {
    root.classList.toggle("motion-paused", paused);
    syncMotionButton();
    document.dispatchEvent(new Event('portfolio-motion'));
    loadCinema();
  }
  for (const button of motionButtons) {
    button.addEventListener("click", () => {
      paused = !paused;
      store.set("dp-motion", paused ? "paused" : "enabled");
      applyMotion();
    });
  }
  motionPreference.addEventListener("change", () => {
    paused = motionPreference.matches || store.get("dp-motion") === "paused";
    applyMotion();
  });

  const menu = query("#main-nav");
  const menuButton = query(".menu-toggle");
  const projectMenu = query("#project-menu");
  function closeProjects() {
    if (projectMenu) projectMenu.open = false;
  }
  function closeMenu() {
    closeProjects();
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
    if (projectMenu?.open) {
      closeProjects();
      projectMenu.querySelector("summary").focus();
    } else if (menu?.classList.contains("is-open")) {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
    else if (!event.target.closest("#project-menu")) closeProjects();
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

  let prepareViewer;
  const demo = query("[data-demo]");
  if (demo) {
    const start = demo.querySelector(".demo-start");
    const decoded = demo.querySelector(".compare-decoded");
    const range = demo.querySelector('input[type="range"]');
    range.addEventListener("input", () => {
      demo
        .querySelector(".comparison")
        .style.setProperty("--split", `${range.value}%`);
      demo.querySelector("output").value = `${range.value} %`;
      range.setAttribute(
        "aria-valuetext",
        `${range.value} % ${say("original", "original")}`,
      );
    });
    const comparison = demo.querySelector(".comparison");
    let dragging = false;
    function moveComparison(event) {
      if (!dragging || demoState !== "ready") return;
      const bounds = comparison.getBoundingClientRect();
      range.value = String(
        Math.round(
          Math.max(
            0,
            Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100),
          ),
        ),
      );
      range.dispatchEvent(new Event("input"));
    }
    comparison.addEventListener("pointerdown", (event) => {
      if (demoState !== "ready") return;
      dragging = true;
      comparison.setPointerCapture(event.pointerId);
      moveComparison(event);
    });
    comparison.addEventListener("pointermove", moveComparison);
    comparison.addEventListener("pointerup", () => {
      dragging = false;
    });
    comparison.addEventListener("pointercancel", () => {
      dragging = false;
    });
    let decoderPromise;
    const loadDecoder = () => {
      if (!decoderPromise)
        decoderPromise = new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "assets/tesela/tesela-lite.js?v=20261123";
          script.onload = resolve;
          script.onerror = reject;
          document.head.append(script);
        });
      return decoderPromise;
    };
    async function decodeViewer() {
      demoState = "loading";
      demoMessage();
      start.disabled = true;
      try {
        await loadDecoder();
        const url = await window.TeselaLite.decodeToURL(demo.dataset.file || "assets/art/image.tsl");
        decoded.src = url;
        await decoded.decode();
        decoded.hidden = false;
        demo.querySelector(".compare-line").hidden = false;
        demo.querySelector(".decoded-label").hidden = false;
        demo.querySelector(".demo-controls").hidden = false;
        start.hidden = true;
        demoState = "ready";
      } catch {
        demoState = "error";
        decoderPromise = undefined;
        start.disabled = false;
      }
      demoMessage();
      return demoState === "ready";
    }
    let viewerOpening;
    function openViewer(focus = false) {
      viewerOpening ??= decodeViewer().then(ready => {
        if (!ready) viewerOpening = undefined;
        return ready;
      });
      return viewerOpening.then(ready => {
        if (ready && focus) range.focus({ preventScroll: true });
        return ready;
      });
    }
    start.addEventListener("click", () => openViewer(true));
    prepareViewer = async () => {
      const original = demo.querySelector(".compare-base");
      original.loading = "eager";
      const [ready] = await Promise.all([openViewer(), original.decode()]);
      return ready;
    };
    if (demo.dataset.file && !motionPreference.matches && !navigator.connection?.saveData) {
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < .3) return;
        observer.disconnect();
        openViewer();
      }, { threshold: .3 });
      observer.observe(comparison);
    }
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
  applyMotion();
  setLanguage(lang);

  function prepareOpening() {
    const dialog = query("#opening-loader");
    if (!dialog?.showModal) return;
    const progress = dialog.querySelector("progress");
    const status = dialog.querySelector("[data-opening-status]");
    const skip = dialog.querySelector("[data-opening-skip]");
    const animated = !paused && !navigator.connection?.saveData;
    const tasks = [{
      label: say("Cargando la portada…", "Loading the opening image…"),
      run: async () => {
        await Promise.all([query(".hero-art img").decode(), document.fonts.ready]);
        return true;
      },
    }];
    if (animated) tasks.push(
      {
        label: say("Preparando las escenas 3D…", "Preparing the 3D scenes…"),
        run: async () => (await loadCinema())?.prepareRoute(),
      },
      {
        label: say("Cargando el nivel de Mara Vey…", "Loading the Mara Vey level…"),
        run: async () => (await import("./mara-demo.js?v=5")).prepareLevel?.(),
      },
      {
        label: say("Preparando el visor de Tesela…", "Preparing the Tesela viewer…"),
        run: () => prepareViewer?.(),
      },
    );
    const pending = new Set(tasks);
    let finished = false;
    dialog.hidden = false;
    progress.max = tasks.length;
    root.classList.add("opening-active");
    dialog.showModal();

    function update() {
      progress.value = tasks.length - pending.size;
      status.textContent = pending.size === 1
        ? pending.values().next().value.label
        : say(`${progress.value} de ${tasks.length} recursos preparados`, `${progress.value} of ${tasks.length} resources ready`);
    }
    const revealSkip = setTimeout(() => { skip.hidden = false; }, 9000);
    const deadline = setTimeout(() => finish(true), 35000);
    function finish(light = false) {
      if (finished) return;
      finished = true;
      clearTimeout(revealSkip);
      clearTimeout(deadline);
      if (light && animated) {
        paused = true;
        applyMotion();
      }
      root.classList.remove("opening-active");
      dialog.close();
      dialog.hidden = true;
      const anchor = document.getElementById(location.hash.slice(1));
      anchor?.scrollIntoView({ block: "start", behavior: "instant" });
      document.dispatchEvent(new Event("portfolio-open"));
    }
    skip.addEventListener("click", () => finish(true));
    dialog.addEventListener("cancel", event => {
      event.preventDefault();
      finish(true);
    });
    update();
    const work = tasks.map(task => Promise.resolve().then(task.run).catch(() => false).finally(() => {
      if (finished) return;
      pending.delete(task);
      update();
    }));
    Promise.all(work).then(results => finish(results.some(ready => !ready)));
  }
  prepareOpening();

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
