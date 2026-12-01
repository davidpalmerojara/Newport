/* CV copy, Spanish and English. cv.html renders it in the browser and
   build.cjs reuses it for the Word version. Keep it in line with the site. */
(function (root) {
  const shared = {
    name: "David Palmero Jara",
    email: "davidpalmerojara@gmail.com",
    links: [
      { label: "davidpalmero.dev", url: "https://davidpalmero.dev/" },
      { label: "linkedin.com/in/davidpalmerojara", url: "https://www.linkedin.com/in/davidpalmerojara" },
      { label: "github.com/davidpalmerojara", url: "https://github.com/davidpalmerojara" },
    ],
  };

  const es = {
    lang: "es",
    title: "David Palmero Jara · CV",
    subject: "CV · Desarrollador web full stack",
    role: "Desarrollador web full stack",
    tagline: "Hago frontend con React y TypeScript. Según el proyecto, también trabajo con Drupal y PHP, WordPress, Django o Flutter.",
    location: "Laguna de Duero, Valladolid",
    labels: {
      contact: "Contacto",
      profile: "Perfil",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Habilidades técnicas",
      education: "Formación",
      languages: "Idiomas",
      role: "Mi papel",
    },
    profile: "Trabajo en SYLTEC, en Valladolid, en aplicaciones web y móviles que ya están en producción. Donde más cómodo estoy es en el frontend, aunque también trabajo en el backend y en el CMS cuando hace falta. Empecé a programar en 42 Madrid, con proyectos en C. Fuera del trabajo hago proyectos propios.",
    experience: [
      {
        org: "SYLTEC",
        place: "Valladolid",
        roles: [
          { title: "Desarrollador web", dates: "junio 2025 – actualidad", note: "Contrato formativo y, después, indefinido." },
          { title: "Desarrollador web (prácticas)", dates: "febrero 2025 – junio 2025" },
        ],
        text: "Desarrollo web y móvil, entre otros, de portales turísticos e institucionales: frontend, sitios en Drupal y WordPress, apps con Flutter y backends con Django, del análisis al despliegue y el mantenimiento.",
        // ATS-friendly bullets: the same facts as `text`, nothing added.
        points: [
          "Desarrollo web y móvil, entre otros, de portales turísticos e institucionales.",
          "Frontend y sitios en Drupal y WordPress.",
          "Apps móviles con Flutter.",
          "Backends con Django.",
          "Participación del análisis al despliegue y el mantenimiento.",
        ],
      },
    ],
    projectsNote: "Proyectos propios desarrollados con Claude Code bajo mi dirección.",
    projects: [
      {
        name: "Mara Vey y las Piedras del Sol",
        meta: "Juego web · 2026 · publicado",
        url: "davidpalmero.dev/mara-vey.html",
        text: "Un juego de plataformas en 2.5D hecho con three.js, en unas ruinas en la selva. Se juega en el navegador y en el móvil.",
        role: "Dirección de producto y pruebas.",
        tech: "Three.js · Web Audio · PWA",
      },
      {
        name: "Tesela",
        meta: "Formato de imagen · 2026 · publicado",
        url: "tesela.davidpalmero.dev",
        text: "Un formato de imagen escrito desde cero en Rust que se ve en cualquier navegador gracias a WebAssembly: un 39 % menos que WebP en fotos profesionales a igual calidad perceptual (AVIF, un 30 %).",
        role: "Dirección de producto y pruebas.",
        tech: "Rust · WebAssembly · Web Workers · Tauri",
      },
      {
        name: "Paxl",
        meta: "Aplicación web · 2026 · próximamente",
        url: "davidpalmero.dev/paxl.html",
        text: "Un editor visual de landing pages: montas la página con bloques, la editas con otras personas a la vez y la publicas.",
        role: "Dirección de producto y pruebas.",
        tech: "Next.js · TypeScript · Django · Channels",
      },
      {
        name: "Picklet",
        meta: "Extensión de Chrome · 2026 · aún sin publicar",
        url: "davidpalmero.dev/picklet.html",
        text: "Extensión de Chrome para capturas de QA con la URL, el navegador y los errores de consola, y web para mockups.",
        role: "Dirección de producto y pruebas.",
        tech: "TypeScript · Manifest V3 · Next.js · Supabase",
      },
    ],
    skills: [
      { label: "Principal", items: "React, TypeScript, JavaScript, HTML, CSS" },
      { label: "Según el proyecto", items: "Drupal, PHP, WordPress, Django, Python, Flutter, Dart" },
      { label: "Otras", items: "Three.js, Git" },
    ],
    education: [
      { title: "CFGS Desarrollo de Aplicaciones Web", org: "Universae", dates: "2023 – 2025" },
      { title: "42 Madrid", org: "Fundación Telefónica · programación en C, memoria y algoritmos", dates: "2019 – 2023" },
    ],
    languages: [
      { title: "Español", detail: "nativo" },
      { title: "Inglés", detail: "B2 · First Certificate in English (Cambridge)" },
    ],
    extra: "Carné de conducir B.",
  };

  const en = {
    lang: "en",
    title: "David Palmero Jara · CV",
    subject: "CV · Full stack web developer",
    role: "Full stack web developer",
    tagline: "I build frontends with React and TypeScript. Depending on the project, I also work with Drupal and PHP, WordPress, Django or Flutter.",
    location: "Laguna de Duero, Valladolid, Spain",
    labels: {
      contact: "Contact",
      profile: "Profile",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
      role: "My role",
    },
    profile: "I work at SYLTEC in Valladolid on web and mobile applications that are already in production. I'm most comfortable on the frontend, but I also work on the backend and the CMS when it's needed. I started programming at 42 Madrid, writing C. Outside work I build my own projects.",
    experience: [
      {
        org: "SYLTEC",
        place: "Valladolid, Spain",
        roles: [
          { title: "Web developer", dates: "June 2025 – Present", note: "Training contract, now permanent." },
          { title: "Web developer (internship)", dates: "February 2025 – June 2025" },
        ],
        text: "Web and mobile development for tourism and public-sector portals, among others: frontend, Drupal and WordPress sites, Flutter apps and Django backends, from analysis to deployment and maintenance.",
        points: [
          "Web and mobile development for tourism and public-sector portals, among others.",
          "Frontend, and Drupal and WordPress sites.",
          "Mobile apps with Flutter.",
          "Django backends.",
          "Involved from analysis to deployment and maintenance.",
        ],
      },
    ],
    projectsNote: "Personal projects built with Claude Code under my direction.",
    projects: [
      {
        name: "Mara Vey and the Lost Sunstones",
        meta: "Web game · 2026 · out now",
        url: "davidpalmero.dev/mara-vey.html",
        text: "A 2.5D platformer built with three.js, set in jungle ruins. It runs in the browser, on phones too.",
        role: "Product direction and testing.",
        tech: "Three.js · Web Audio · PWA",
      },
      {
        name: "Tesela",
        meta: "Image format · 2026 · out now",
        url: "tesela.davidpalmero.dev",
        text: "An image format written from scratch in Rust that works in any browser through WebAssembly: 39% smaller than WebP on pro photos at equal perceptual quality (AVIF, 30%).",
        role: "Product direction and testing.",
        tech: "Rust · WebAssembly · Web Workers · Tauri",
      },
      {
        name: "Paxl",
        meta: "Web app · 2026 · coming soon",
        url: "davidpalmero.dev/paxl.html",
        text: "A visual landing-page editor: you build the page from blocks, edit it with others at the same time and publish it.",
        role: "Product direction and testing.",
        tech: "Next.js · TypeScript · Django · Channels",
      },
      {
        name: "Picklet",
        meta: "Chrome extension · 2026 · not released yet",
        url: "davidpalmero.dev/picklet.html",
        text: "A Chrome extension for QA screenshots with the URL, the browser and the console errors, plus Picklet Studio for mockups.",
        role: "Product direction and testing.",
        tech: "TypeScript · Manifest V3 · Next.js · Supabase",
      },
    ],
    skills: [
      { label: "Main", items: "React, TypeScript, JavaScript, HTML, CSS" },
      { label: "Per project", items: "Drupal, PHP, WordPress, Django, Python, Flutter, Dart" },
      { label: "Also", items: "Three.js, Git" },
    ],
    education: [
      { title: "Higher Vocational Diploma in Web Application Development (CFGS DAW)", org: "Universae", dates: "2023 – 2025" },
      { title: "42 Madrid", org: "Fundación Telefónica · programming in C, memory and algorithms", dates: "2019 – 2023" },
    ],
    languages: [
      { title: "Spanish", detail: "native" },
      { title: "English", detail: "B2 · Cambridge First Certificate in English" },
    ],
    extra: "",
  };

  const CV = { shared, es, en };
  if (typeof module !== "undefined" && module.exports) module.exports = CV;
  else root.CV = CV;
})(this);
