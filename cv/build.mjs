// Builds the role-specific CV PDFs: node cv/build.mjs (needs Google Chrome on macOS)
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const out = fileURLToPath(new URL("../public/", import.meta.url));

const job = (role, org, period, link, bullets) => ({ role, org, period, link, bullets });

const seven = (bullets, role = "Full-Stack Developer (Lead)") =>
  job(role, "SevenEdu, language-learning platform", "2025 – Present", "sevenedu.org", bullets);
const sevenMobile = (bullets) =>
  job("Mobile Developer", "SevenEdu Mobile, iOS and Android app", "2026", "Google Play · App Store", bullets);
const telefon = (bullets) =>
  job("Mobile Developer", "Telefon Bozor, phone marketplace app", "2026", "Google Play", bullets);
const lc = (bullets) =>
  job("Full-Stack Developer", "LC System / Nester, education-centre ERP and CRM", "2026", "nester.uz", bullets);
const bayyina = (bullets) =>
  job("Full-Stack Developer", "Bayyina ERP, education-centre management", "2026", "", bullets);
const learn = (bullets) =>
  job("Full-Stack Developer, team project", "LearnStuff, 3D and VR science labs", "2026", "learnstuff.uz", bullets);
const coach = (bullets) =>
  job("Backend Developer", "Pronunciation Coach API, open source", "2026", "github.com/boburov", bullets);
const freelance = (bullets) =>
  job("Freelance Developer", "Independent", "2024 – Present", "", bullets);

const B = {
  sevenBuild: "Built the web client, backend and admin panel for a platform with 3k+ registered users and 1bn+ so'm in turnover.",
  sevenCost: "Cut video hosting from $500 a month to zero by moving the library off AWS S3 and a CDN, with faster playback for users.",
  sevenPay: "Integrated Click and Payme payments, JWT authentication with refresh tokens, and a quiz engine with automatic grading.",
  sevenRedis: "Added Redis caching for 1k+ active users and Redis pub/sub for real-time notifications.",
  sevenApi: "Designed one NestJS API that serves the web, iOS and Android clients.",
  hack: "Won first place at the Andijan Nation AI hackathon as a team.",
  dex: "DexFilm: a Telegram film bot with 2k+ users, search, subscription-based access and an admin panel.",
  prime: "PrimePrint: a book-printing site with a live price calculator that sends finished orders to the owner on Telegram.",
};

const cvs = [
  {
    file: "", // keeps the original /Boburov_Shukurillo_CV.pdf address
    title: "Full-Stack Developer",
    summary: "Full-stack developer with 3 years of experience, including 1 year in mobile. I build products end to end: React and Next.js interfaces, NestJS APIs, PostgreSQL databases and Flutter apps. Lead developer of SevenEdu, a learning platform with 3k+ registered web users and apps on the App Store and Google Play.",
    skills: [
      ["Frontend", "TypeScript, JavaScript, React, Next.js (App Router), Tailwind CSS, Vite, Three.js"],
      ["Backend", "Node.js, NestJS, Express, REST APIs, JWT, role-based access control, Python, FastAPI"],
      ["Data", "PostgreSQL, Prisma, Redis, MongoDB, Supabase"],
      ["Mobile", "Flutter, Dart, Firebase, Drift, SQLite"],
      ["Tools", "Docker, Linux, Nginx, Vercel, AWS S3, Git, Playwright"],
    ],
    jobs: [
      seven([B.sevenBuild, B.sevenCost, B.sevenPay, "Built the Flutter app on the same API: 1k+ users, rated 4.5 on Google Play."]),
      lc(["Built an ERP and CRM covering students, schedules, attendance, payments, debt and payroll.", "Enforced branch-level permissions in the backend and kept an audit history of changes.", "Connected Telegram bots and a Mini App for reminders and access from chat."]),
      telefon(["Rewrote a React Native marketplace app in Flutter; it has 500+ installs on Google Play."]),
      learn([B.hack, "Worked on browser-based 3D models, simulations and an AI teacher that explains topics in Uzbek."]),
      freelance([B.dex, B.prime]),
    ],
  },
  {
    file: "Frontend",
    title: "Frontend Developer",
    summary: "Frontend developer with 3 years of full-stack experience, focused on React, Next.js and TypeScript. I build responsive product interfaces, admin dashboards and interactive 3D pages, and I know the API side well enough to ship features without waiting on a backend team.",
    skills: [
      ["Core", "TypeScript, JavaScript (ES6+), React, Next.js (App Router), HTML, CSS"],
      ["UI", "Tailwind CSS, responsive layouts, dark and light themes, accessibility, Figma"],
      ["3D and XR", "Three.js, React Three Fiber, WebXR"],
      ["Tools", "Vite, Git, Playwright, Vercel, SEO metadata and structured data"],
      ["Also", "Node.js, NestJS, PostgreSQL, Prisma, Flutter"],
    ],
    jobs: [
      seven(["Built the Next.js student interface and admin panel for a platform with 3k+ registered users.", "Built course, video lesson, quiz, speaking practice and progress screens for phone, tablet and desktop.", "Added Click and Payme checkout, learning streaks, rankings and course certificates."]),
      learn([B.hack, "Worked on interactive 3D models and science simulations in React Three Fiber, with VR support through WebXR.", "Kept 3D scenes usable on devices with different graphics power."]),
      lc(["Built role-based React panels for students, schedules, attendance, finance and payroll.", "Added reporting screens with Excel import and export."]),
      job("Full-Stack Developer", "Rosella Flowers, online flower shop", "2026", "rosellaflowers.uz", ["Built a mobile-first Next.js shop with a searchable catalogue, a basket and order handoff to Telegram."]),
      job("Frontend Developer", "Alango, English-learning prototype", "2026", "", ["Designed a pixel-art interface with a 3D voxel hero and a static fallback for reduced motion."]),
      freelance([B.prime]),
    ],
  },
  {
    file: "Backend",
    title: "Backend Developer",
    summary: "Backend developer with 3 years of full-stack experience, focused on Node.js, NestJS and PostgreSQL. I design APIs, data models and permissions for products that handle payments, payroll and multiple user roles. Comfortable with Redis caching, Docker and Linux servers.",
    skills: [
      ["Languages", "TypeScript, JavaScript, Python"],
      ["Frameworks", "Node.js, NestJS, Express, FastAPI, Telegraf"],
      ["Data", "PostgreSQL, Prisma, Redis (caching, pub/sub), MongoDB, Supabase"],
      ["API and security", "REST API design, JWT with refresh tokens, role-based access control, rate limits"],
      ["Infrastructure", "Docker, Linux, Nginx, AWS S3, Vercel, Git, CI basics"],
    ],
    jobs: [
      seven([B.sevenApi, B.sevenCost, B.sevenRedis, B.sevenPay]),
      lc(["Built backend modules for payments, refunds, debt, expenses, salaries and KPI calculations.", "Enforced tenant and branch permissions in the API, with an audit history.", "Set up separate databases and deployments for each education centre."]),
      bayyina(["Designed one API for admin, teacher and student roles with role-based access control.", "Modelled attendance and finance in PostgreSQL with Prisma, with reports aggregated in the database.", "Containerised the deployment with Docker."]),
      coach(["Built a FastAPI service that scores pronunciation in eight languages using wav2vec2 and espeak-ng.", "Added API keys, quotas, rate limits and a bounded queue for CPU inference."]),
      freelance([B.dex, "Fixed a race condition in its file-based storage by adding file locking."]),
    ],
  },
  {
    file: "Mobile",
    title: "Mobile Developer (Flutter)",
    summary: "Flutter developer with 1 year of mobile experience and 3 years in full-stack development. I have built two apps that are live on Google Play, one of them also on the App Store. My backend work means I can design the API, the offline cache and the app screens together.",
    skills: [
      ["Mobile", "Flutter, Dart, iOS, iPadOS, Android"],
      ["State and navigation", "Riverpod, go_router"],
      ["Data", "Dio, REST APIs, Drift, SQLite, shared_preferences, offline caching"],
      ["Services", "Firebase Cloud Messaging, app signing, App Store and Google Play releases"],
      ["Backend and web", "Node.js, NestJS, PostgreSQL, Prisma, React, Next.js, TypeScript"],
    ],
    jobs: [
      sevenMobile(["Built a language-learning app for iPhone, iPad and Android from one Flutter codebase: 1k+ users, rated 4.5 on Google Play.", "Built courses, video lessons, tests, speaking practice, games, streaks and rankings.", "Cached learning data on the device with Drift and SQLite and kept it consistent with server progress.", "Added Firebase push notifications and PDF certificate sharing.", "Prepared signing, store metadata and screenshots for both stores."]),
      telefon(["Rewrote a React Native (Expo) app in Flutter with the same interface and behaviour; 500+ installs on Google Play.", "Built search with brand, condition, region and price filters, and a catalogue that loads as you scroll.", "Managed state with Riverpod and stored saved listings on the device for offline use.", "Debounced search input by 400 ms to limit API requests."]),
      seven(["Built the NestJS API shared by the web, iOS and Android clients, with JWT authentication and Redis caching.", "Built the web client and admin panel for 3k+ registered users."]),
      freelance([B.dex, B.prime]),
    ],
  },
  {
    file: "AI-Integration",
    title: "AI Integration Developer",
    summary: "Full-stack developer with 3 years of experience who adds AI features to working products: contextual AI teachers, speech scoring and AI-assisted reports. I work across Python model services, Node.js APIs and the React interfaces people use them through.",
    skills: [
      ["AI and speech", "LLM integration, Hugging Face Transformers, PyTorch, wav2vec2, espeak-ng, FFmpeg"],
      ["Backend", "Python, FastAPI, Node.js, NestJS, Express, REST APIs"],
      ["Data", "PostgreSQL, Prisma, Redis"],
      ["Frontend", "TypeScript, React, Next.js, Tailwind CSS, Three.js"],
      ["Tools", "Docker, Linux, Git, Telegram Bot API"],
    ],
    jobs: [
      coach(["Built a service that compares recorded speech with reference phonemes and returns an accuracy score in eight languages.", "Combined FFmpeg audio clean-up, wav2vec2 phoneme recognition and espeak-ng references; scoring runs locally, without a hosted speech API.", "Limited CPU inference load with bounded concurrency and request queues, plus API keys and quotas."]),
      learn([B.hack, "Worked on a contextual AI teacher that explains science topics in Uzbek alongside 3D models and simulations."]),
      lc(["Added AI-assisted operational reports to an ERP and CRM for education centres."]),
      seven(["Added speaking practice with pronunciation assessment to a platform with 3k+ registered users.", B.sevenApi, B.sevenCost]),
      job("Developer", "Telefon Bozor import bot", "2026", "github.com/boburov", ["Built a Telegram bot that turns channel posts into phone listings, using a regex parser with Gemini as a fallback and admin review before upload."]),
      freelance([B.dex]),
    ],
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const html = (cv) => `<!doctype html><html lang="en"><meta charset="utf-8"><title>Boburov Shukurillo – ${esc(cv.title)}</title><style>
@page{size:A4;margin:11mm 15mm}
*{box-sizing:border-box;margin:0;padding:0}
body{font:9.4pt/1.36 "Helvetica Neue",Arial,sans-serif;color:#1a1a1a}
h1{font-size:23pt;line-height:1.1;letter-spacing:-.02em}
.title{font-size:12pt;color:#444;margin-top:3pt}
.contact{margin-top:7pt;font-size:9pt;color:#444}
a{color:inherit;text-decoration:none}
h2{font-size:10.5pt;margin:10pt 0 5pt;padding-bottom:3pt;border-bottom:.6pt solid #bbb}
.skills{display:grid;grid-template-columns:34mm 1fr;row-gap:2pt}
dt{font-weight:600}
.job{break-inside:avoid;margin-top:6.5pt}h2+.job{margin-top:0}
.row{display:flex;justify-content:space-between;gap:12pt}
.row b{font-weight:600}.muted{color:#555;font-size:9pt;white-space:nowrap}
ul{padding-left:12pt;margin-top:2pt}li{margin-top:1.2pt}
</style>
<h1>Boburov Shukurillo</h1><p class="title">${esc(cv.title)}</p>
<p class="contact">Uzbekistan, open to remote · <a href="mailto:info@boburov.uz">info@boburov.uz</a> · <a href="tel:+998200020446">+998 20 002 04 46</a><br>
<a href="https://www.boburov.uz">boburov.uz</a> · <a href="https://github.com/boburov">github.com/boburov</a> · <a href="https://linkedin.com/in/boburovdev">linkedin.com/in/boburovdev</a> · <a href="https://t.me/boburov_sh">t.me/boburov_sh</a></p>
<h2>Summary</h2><p>${esc(cv.summary)}</p>
<h2>Skills</h2><dl class="skills">${cv.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
<h2>Experience and projects</h2>${cv.jobs.map((j) => `<div class="job"><div class="row"><b>${esc(j.org)}</b><span class="muted">${j.period}</span></div>
<div class="row"><span>${esc(j.role)}</span><span class="muted">${esc(j.link)}</span></div><ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("")}
<h2>Education and languages</h2><p>Frontend Development, WebKing Academy</p><p>Uzbek (native), English (technical working proficiency)</p></html>`;

const tmp = mkdtempSync(join(tmpdir(), "cv-"));
for (const cv of cvs) {
  const src = join(tmp, `${cv.title}.html`);
  const pdf = join(out, `Boburov_Shukurillo_${cv.file && `${cv.file}_`}CV.pdf`);
  writeFileSync(src, html(cv));
  execFileSync(CHROME, ["--headless=new", `--user-data-dir=${join(tmp, "profile")}`, "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, `file://${src}`], { stdio: "ignore", timeout: 30000 });
  const pages = readFileSync(pdf, "latin1").match(/\/Type\s*\/Page\b/g).length;
  console.log(cv.title, `${pages} page(s)`);
  if (pages !== 1) process.exitCode = 1;
}
