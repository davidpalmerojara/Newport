/* Renders content.js into cv.html. Query string: ?lang=es|en[&phone=...]
   The phone only goes in the private version and is never stored in the repo. */
(function () {
  const params = new URLSearchParams(location.search);
  const lang = params.get("lang") === "en" ? "en" : "es";
  const phone = params.get("phone");
  const c = window.CV[lang];
  const s = window.CV.shared;

  document.documentElement.lang = lang;
  document.title = c.title;

  const esc = (t) =>
    String(t).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  const section = (id, label, body) =>
    `<section class="block block-${id}"><h2>${esc(label)}</h2>${body}</section>`;

  const contact = [
    `<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>`,
    phone ? `<span>${esc(phone)}</span>` : "",
    ...s.links.map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`),
    `<span>${esc(c.location)}</span>`,
  ]
    .filter(Boolean)
    .map((x) => `<li>${x}</li>`)
    .join("");

  const experience = c.experience
    .map(
      (job) => `
      <article class="entry">
        <h3><span class="org">${esc(job.org)}</span> <span class="muted">· ${esc(job.place)}</span></h3>
        ${job.roles
          .map(
            (r) => `
          <div class="row">
            <p class="role"><strong>${esc(r.title)}</strong>${r.note ? ` <span class="muted">· ${esc(r.note)}</span>` : ""}</p>
            <p class="dates">${esc(r.dates)}</p>
          </div>`
          )
          .join("")}
        <p class="text">${esc(job.text)}</p>
      </article>`
    )
    .join("");

  const projects = c.projects
    .map(
      (p) => `
      <article class="entry">
        <div class="row">
          <h3>${esc(p.name)} <span class="muted">· ${esc(p.meta)}</span></h3>
          <p class="dates"><a href="https://${esc(p.url)}">${esc(p.url)}</a></p>
        </div>
        <p class="text">${esc(p.text)}</p>
        <p class="text"><strong>${esc(c.labels.role)}:</strong> ${esc(p.role)}</p>
        <p class="tech">${esc(p.tech)}</p>
      </article>`
    )
    .join("") + (c.projectsNote ? `<p class="text muted projects-note">${esc(c.projectsNote)}</p>` : "");

  const skills = `<dl class="skills">${c.skills
    .map((k) => `<div><dt>${esc(k.label)}</dt><dd>${esc(k.items)}</dd></div>`)
    .join("")}</dl>`;

  const education = c.education
    .map(
      (e) => `
      <div class="row line">
        <p><strong>${esc(e.title)}</strong> <span class="muted">· ${esc(e.org)}</span></p>
        <p class="dates">${esc(e.dates)}</p>
      </div>`
    )
    .join("");

  const languages =
    `<p class="line">${c.languages
      .map((l) => `<strong>${esc(l.title)}:</strong> ${esc(l.detail)}`)
      .join('<span class="sep"> · </span>')}</p>` + (c.extra ? `<p class="line extra">${esc(c.extra)}</p>` : "");

  document.getElementById("cv").innerHTML = `
    <header class="top">
      <p class="eyebrow">${esc(c.role)}</p>
      <h1>${esc(s.name)}</h1>
      <p class="tagline">${esc(c.tagline)}</p>
      <ul class="contact" aria-label="${esc(c.labels.contact)}">${contact}</ul>
    </header>
    <div class="body">
      ${section("profile", c.labels.profile, `<p class="text">${esc(c.profile)}</p>`)}
      ${section("experience", c.labels.experience, experience)}
      ${section("projects", c.labels.projects, projects)}
      ${section("skills", c.labels.skills, skills)}
      ${section("education", c.labels.education, education)}
      ${section("languages", c.labels.languages, languages)}
    </div>`;
  document.body.dataset.ready = "1";
})();
