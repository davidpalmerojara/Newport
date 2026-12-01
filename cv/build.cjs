#!/usr/bin/env node
/*
 * Builds the CV PDFs from cv.html with Playwright (Chromium print-to-PDF).
 *
 *   node cv/build.cjs                      public PDFs (no phone) -> output/pdf/
 *   CV_PHONE="..." node cv/build.cjs --private <dir>
 *                                          also the private PDFs and .docx, with
 *                                          the phone -> <dir>, never the repo
 *
 * Needs `playwright` (and `docx` for --private) resolvable, e.g.
 * NODE_PATH="$(npm root -g)" or `npm i --no-save playwright docx` outside the repo.
 */
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const ROOT = path.resolve(__dirname, "..");
const CV = require("./content.js");

const args = process.argv.slice(2);
const privIdx = args.indexOf("--private");
const privateDir = privIdx >= 0 ? path.resolve(args[privIdx + 1] || "") : null;
if (privateDir && privateDir.startsWith(ROOT + path.sep)) {
  console.error("The private CV has the phone number: write it outside the repo.");
  process.exit(1);
}
const phone = (process.env.CV_PHONE || "").trim();
if (privateDir && !phone) {
  console.error("Set CV_PHONE for the private version (the phone is not kept in the repo).");
  process.exit(1);
}

async function buildPdfs() {
  const { chromium } = require("playwright");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const base = pathToFileURL(path.join(__dirname, "cv.html")).href;

  const jobs = [];
  for (const lang of ["es", "en"]) {
    jobs.push({ lang, phone: "", out: path.join(ROOT, "output/pdf", `david-palmero-jara-cv-${lang}.pdf`) });
    if (privateDir) {
      jobs.push({ lang, phone, out: path.join(privateDir, `David_Palmero_Jara_CV_${lang.toUpperCase()}.pdf`) });
    }
  }

  for (const job of jobs) {
    await page.goto(`${base}?lang=${job.lang}${job.phone ? `&phone=${encodeURIComponent(job.phone)}` : ""}`);
    await page.waitForSelector("body[data-ready]");
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => {
      const body = document.querySelector(".body");
      return body.scrollHeight - body.clientHeight;
    });
    if (overflow > 0) console.warn(`WARNING ${job.out}: content overflows the page by ${overflow}px`);
    fs.mkdirSync(path.dirname(job.out), { recursive: true });
    // Tagged (structure tree for screen readers and ATS) with an outline from the headings.
    await page.pdf({ path: job.out, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
    const c = CV[job.lang];
    setPdfInfo(job.out, { Title: c.title, Author: CV.shared.name, Subject: c.subject, Creator: "cv/build.cjs (Chromium)" });
    console.log("pdf ", path.relative(process.cwd(), job.out));
  }
  await browser.close();
}

/**
 * Document metadata (Chromium only writes the title): an incremental update that
 * adds a new Info dictionary and points the trailer at it. Strings in UTF-16BE.
 */
function setPdfInfo(file, info) {
  const buf = fs.readFileSync(file);
  const tail = buf.subarray(Math.max(0, buf.length - 4096)).toString("latin1");
  const startxref = Number(/startxref\s+(\d+)\s+%%EOF\s*$/.exec(tail)?.[1]);
  const trailer = /trailer\s*<<([\s\S]*?)>>\s*startxref/.exec(tail)?.[1];
  if (!trailer || !Number.isFinite(startxref)) throw new Error(`${file}: no classic trailer, cannot set metadata`);
  const size = Number(/\/Size\s+(\d+)/.exec(trailer)[1]);
  const root = /\/Root\s+(\d+\s+\d+\s+R)/.exec(trailer)[1];
  const id = /\/ID\s*(\[[^\]]*\])/.exec(trailer)?.[1];
  const hex = (t) => `<FEFF${Buffer.from(String(t), "utf16le").swap16().toString("hex").toUpperCase()}>`;
  const date = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14);
  const body = `${size} 0 obj\n<<${Object.entries(info).map(([k, v]) => `/${k} ${hex(v)}`).join(" ")} /CreationDate (D:${date}Z) /ModDate (D:${date}Z)>>\nendobj\n`;
  const offset = buf.length + 1;
  const xrefAt = offset + Buffer.byteLength(body, "latin1");
  const xref = `xref\n${size} 1\n${String(offset).padStart(10, "0")} 00000 n \ntrailer\n<</Size ${size + 1} /Root ${root} /Info ${size} 0 R${id ? ` /ID ${id}` : ""} /Prev ${startxref}>>\nstartxref\n${xrefAt}\n%%EOF\n`;
  fs.writeFileSync(file, Buffer.concat([buf, Buffer.from(`\n${body}${xref}`, "latin1")]));
}

async function buildDocx(lang) {
  const d = require("docx");
  const c = CV[lang];
  const s = CV.shared;
  const FONT = "Calibri";
  const INK = "121213";
  const MUTED = "6A665F";
  const ACCENT = "B8431D";

  const run = (text, o = {}) => new d.TextRun({ text, font: FONT, size: 20, color: INK, ...o });
  const para = (children, o = {}) => new d.Paragraph({ children, spacing: { after: 60 }, ...o });
  const heading = (text) =>
    new d.Paragraph({
      heading: d.HeadingLevel.HEADING_2,
      children: [run(text.toUpperCase(), { bold: true, size: 20, color: ACCENT, characterSpacing: 20 })],
      spacing: { before: 220, after: 80 },
      border: { bottom: { style: d.BorderStyle.SINGLE, size: 4, color: "D9D6CF", space: 2 } },
    });
  // Title on the left, dates on a right tab stop.
  const RIGHT = 9638; // A4 text width with 2 cm margins, in twips
  const titled = (left, right, o = {}) =>
    para([...left, ...(right ? [run("\t"), run(right, { color: MUTED, size: 18 })] : [])], {
      tabStops: [{ type: d.TabStopType.RIGHT, position: RIGHT }],
      ...o,
    });
  const link = (label, url) =>
    new d.ExternalHyperlink({ link: url, children: [run(label, { size: 18, color: INK })] });

  const contact = [
    link(s.email, `mailto:${s.email}`),
    run(`  ·  ${phone}`, { size: 18 }),
    ...s.links.flatMap((l) => [run("  ·  ", { size: 18, color: MUTED }), link(l.label, l.url)]),
    run(`  ·  ${c.location}`, { size: 18 }),
  ];

  const children = [
    new d.Paragraph({
      heading: d.HeadingLevel.TITLE,
      children: [run(s.name, { bold: true, size: 40 })],
      spacing: { after: 40 },
    }),
    para([run(c.role, { color: ACCENT, size: 22, bold: true })], { spacing: { after: 60 } }),
    para(contact, { spacing: { after: 60 } }),

    heading(c.labels.profile),
    para([run(c.tagline, { bold: true })], { spacing: { after: 40 } }),
    para([run(c.profile)]),

    heading(c.labels.experience),
    ...c.experience.flatMap((job) => [
      para([run(job.org, { bold: true, size: 22 }), run(` · ${job.place}`, { color: MUTED })]),
      ...job.roles.flatMap((r) => [
        titled([run(r.title, { bold: true })], r.dates, { spacing: { after: r.note ? 0 : 20 } }),
        ...(r.note ? [para([run(r.note, { color: MUTED, size: 18 })], { spacing: { after: 20 } })] : []),
      ]),
      ...(job.points
        ? job.points.map((t) => para([run(t)], { bullet: { level: 0 }, spacing: { after: 20 } }))
        : [para([run(job.text)], { spacing: { before: 60, after: 60 } })]),
    ]),

    heading(c.labels.projects),
    ...c.projects.flatMap((p, i) => [
      titled([run(p.name, { bold: true }), run(` · ${p.meta}`, { color: MUTED })], p.url, {
        spacing: { before: i ? 140 : 0, after: 40 },
      }),
      para([run(p.text)], { spacing: { after: 40 } }),
      para([run(`${c.labels.role}: `, { bold: true }), run(p.role)], { spacing: { after: 40 } }),
      para([run(p.tech, { color: ACCENT, size: 18 })]),
    ]),
    ...(c.projectsNote ? [para([run(c.projectsNote, { color: MUTED, size: 18 })], { spacing: { before: 100 } })] : []),

    heading(c.labels.skills),
    ...c.skills.map((k) =>
      para([run(`${k.label}: `, { bold: true }), run(k.items)], { spacing: { after: 30 } })
    ),

    heading(c.labels.education),
    ...c.education.map((e) =>
      titled([run(e.title, { bold: true }), run(` · ${e.org}`, { color: MUTED })], e.dates, { spacing: { after: 40 } })
    ),

    heading(c.labels.languages),
    para(
      c.languages.flatMap((l, i) => [
        ...(i ? [run("  ·  ", { color: MUTED })] : []),
        run(`${l.title}: `, { bold: true }),
        run(l.detail),
      ])
    ),
    ...(c.extra ? [para([run(c.extra)])] : []),
  ];

  const doc = new d.Document({
    creator: s.name,
    title: c.title,
    subject: c.subject,
    styles: { default: { document: { run: { font: FONT, size: 20 } } } },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 964, bottom: 850, left: 1134, right: 1134 },
          },
        },
        children,
      },
    ],
  });
  const out = path.join(privateDir, `David_Palmero_Jara_CV_${lang.toUpperCase()}.docx`);
  fs.writeFileSync(out, await d.Packer.toBuffer(doc));
  console.log("docx", path.relative(process.cwd(), out));
}

(async () => {
  await buildPdfs();
  if (privateDir) for (const lang of ["es", "en"]) await buildDocx(lang);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
