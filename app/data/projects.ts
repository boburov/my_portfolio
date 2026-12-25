import type { StaticImageData } from "next/image";

import sevenedu from "../../assets/projects/sevenedu/01-home.png";
import seveneduCourses from "../../assets/projects/sevenedu/02-courses.png";
import seveneduSpeaking from "../../assets/projects/sevenedu/03-speaking.png";
import primeprint from "../../assets/primeprint.png";
import dexfilm from "../../assets/dexfilm.png";
import bayyinaAdmin from "../../assets/bayyina_admin.png";
import bayyinaStudent from "../../assets/bayyina_student.png";
import bayyinaTeacher from "../../assets/bayyina_teacher.png";
import intelaHelp from "../../assets/intela_help.png";
import intelaMain from "../../assets/intela.png";
import mobileHome from "../../assets/projects/sevenedu-mobile/01-home.png";
import mobileCourses from "../../assets/projects/sevenedu-mobile/02-courses.png";
import mobileGames from "../../assets/projects/sevenedu-mobile/03-games.png";
import rosella from "../../assets/projects/rosella-flowers/rosella-home.png";
import rosellaCatalog from "../../assets/projects/rosella-flowers/rosella-catalog.png";
import learnstuff from "../../assets/projects/learnstuff/learnstuff-home.jpg";
import learnstuffMolecules from "../../assets/projects/learnstuff/learnstuff-molecules.jpg";
import lcSystem from "../../assets/projects/lc-system/01-dashboard.png";
import lcFinance from "../../assets/projects/lc-system/02-finance.png";
import lcAnalytics from "../../assets/projects/lc-system/03-analytics.png";
import alango from "../../assets/projects/alango/alango-home.jpg";
import alangoLesson from "../../assets/projects/alango/alango-lesson.jpg";
import telefonBozor from "../../assets/projects/telefon-bozor/01-listings.jpg";
import telefonBozorListing from "../../assets/projects/telefon-bozor/02-listing.jpg";
import pronunciation from "../../assets/projects/pronunciation-coach/pronunciation-coach.jpg";

export type ProjectStatus = "Live" | "In Development" | "Delivered" | "Personal";

export type Project = {
  id: number;
  slug: string;
  img: StaticImageData;
  images: StaticImageData[];
  projectName: string;
  tagline: string;
  /** Search-result title for the project page; keep it under 60 characters. */
  seoTitle: string;
  problem: string;
  description: string;
  longDescription: string;
  role: string;
  duration?: string;
  year: string;
  status: ProjectStatus;
  featured: boolean;
  /** Short headline number shown on the project folder, e.g. "3k+ users". */
  badge?: string;
  features: string[];
  challenges: string[];
  results: { label: string; value: string }[];
  usingLanguage: string[];
  type: "project";
  gitHb: string;
  netlify: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
};

export const projects: Project[] = [
  {
    "id": 7,
    "slug": "learnstuff",
    "img": learnstuff,
    "images": [
      learnstuff,
      learnstuffMolecules
    ],
    "projectName": "LearnStuff",
    "tagline": "3D, VR and AI learning labs — first place at the Andijan Nation AI hackathon",
    "seoTitle": "LearnStuff: 3D, VR and AI Learning Labs | Case Study",
    "problem": "Textbook diagrams make it hard for students to explore a molecule, experiment with a scientific model or see how a system behaves.",
    "description": "An Uzbek-language education startup with interactive 3D models, science simulations, VR support and a contextual AI teacher. Our team won first place at the Andijan Nation AI hackathon with LearnStuff.",
    "longDescription": "LearnStuff turns lessons in chemistry, biology, physics, electronics and history into interactive experiences in the browser. Students inspect 3D models, change simulation parameters and ask a contextual AI teacher for an explanation in Uzbek. The project also includes VR and WebXR experiences. Our team took first place at the Andijan Nation AI hackathon with this startup.",
    "role": "Full-Stack Developer · Team project",
    "year": "2026",
    "status": "Live",
    "featured": true,
    "features": [
      "Five subject areas: chemistry, biology, physics, electronics and history",
      "Interactive 3D models with camera and exploration controls",
      "Chemistry and physics simulations",
      "A contextual AI teacher with Uzbek explanations",
      "VR and WebXR support",
      "Browser access across phone, tablet and computer"
    ],
    "challenges": [
      "Keeping interactive 3D scenes usable across devices with different graphics capabilities.",
      "Connecting subject content, simulation controls and AI explanations in the same learning experience."
    ],
    "results": [
      {
        "label": "Andijan Nation AI hackathon · Team award",
        "value": "1st place"
      },
      {
        "label": "Subject areas",
        "value": "5"
      }
    ],
    "usingLanguage": [
      "react",
      "typescript",
      "vite",
      "threejs",
      "react-three-fiber",
      "webxr",
      "nodejs",
      "express",
      "tailwind"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov/LearnStuff",
    "netlify": "https://learnstuff.uz/"
  },
  {
    "id": 0,
    "slug": "sevenedu",
    "img": sevenedu,
    "images": [
      sevenedu,
      seveneduCourses,
      seveneduSpeaking
    ],
    "projectName": "SevenEdu Web",
    "tagline": "Online education platform — 3k+ users, 1bn+ so'm in turnover",
    "seoTitle": "SevenEdu Web: Online Education Platform, 3k+ Users",
    "badge": "3k+ users",
    "problem": "Course providers in Uzbekistan had no single place to sell courses, deliver video lessons, test students and track their progress.",
    "description": "A language-learning web platform with courses, video lessons, assessments, progress tracking, payments and an administration panel. The web and mobile clients share the same backend.",
    "longDescription": "SevenEdu is a language-learning platform for the Uzbek market, with courses in seven languages. Students watch lessons, take tests, practise speaking and track their progress. I built the web client, backend and administration tools, including authentication, payments and course management. The same backend serves the published iOS and Android apps.",
    "role": "Full-Stack Developer (Lead)",
    "duration": "1+ year",
    "year": "2025 — Present",
    "status": "Live",
    "featured": true,
    "features": [
      "JWT authentication with refresh tokens",
      "Course and module management through an admin panel",
      "Video streaming and storage",
      "Payments via Click and Payme",
      "Quiz engine with automatic grading",
      "Real-time notifications over Redis pub/sub",
      "Responsive UI across phone, tablet and desktop",
      "Speaking practice with pronunciation assessment",
      "Learning streaks, coins, rankings and course certificates",
      "Shared API for the web, iOS and Android clients"
    ],
    "challenges": [
      "Delivering large video files efficiently. AWS S3 plus a CDN solved the delivery problem but pushed the monthly bill from $100 to $500. I migrated the video library to a cheaper provider, which brought the monthly server cost for that line to zero and made playback faster for users at the same time.",
      "Carrying a load of 1k+ active users, addressed with Redis caching."
    ],
    "results": [
      {
        "label": "Registered users",
        "value": "3k+"
      },
      {
        "label": "Active users",
        "value": "1k+"
      },
      {
        "label": "Turnover",
        "value": "1bn+ so'm"
      },
      {
        "label": "Video hosting cost",
        "value": "$500 → $0 / mo"
      }
    ],
    "usingLanguage": [
      "nextjs",
      "typescript",
      "nestjs",
      "tailwind",
      "prisma",
      "postgres",
      "redis"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov",
    "netlify": "https://sevenedu.org"
  },
  {
    "id": 2,
    "slug": "sevenedu-mobile",
    "img": mobileHome,
    "images": [
      mobileHome,
      mobileCourses,
      mobileGames
    ],
    "projectName": "SevenEdu Mobile",
    "tagline": "Language learning on iOS and Android — 1k+ users, rated 4.5 on Google Play",
    "seoTitle": "SevenEdu Mobile: Language Learning App, 4.5 on Google Play",
    "badge": "★ 4.5 · 1k+",
    "problem": "Most Sevenedu students study on their phones, and a mobile browser is a poor place to watch a lesson or study offline.",
    "description": "A Flutter app for learning seven languages through lessons, tests, speaking practice and games. Available on both App Store and Google Play.",
    "longDescription": "SevenEdu Mobile brings the language-learning platform to iPhone, iPad and Android from a shared Flutter codebase. Students follow courses, continue lessons, practise pronunciation and review progress. Streaks, coins, rankings and games support regular practice. I integrated the app with the SevenEdu backend and prepared the mobile store releases.",
    "role": "Mobile Developer",
    "duration": "3 months",
    "year": "2026",
    "status": "Live",
    "featured": true,
    "features": [
      "A shared Flutter codebase for iOS, iPadOS and Android",
      "Published on App Store and Google Play",
      "Courses, video lessons, tests and progress tracking",
      "Speaking practice and pronunciation assessment",
      "Learning games, streaks, coins and rankings",
      "Course certificates with PDF sharing",
      "Firebase push notifications",
      "Local learning-data cache with Drift and SQLite"
    ],
    "challenges": [
      "Connecting both mobile platforms to the same course, account and progress API as the web product.",
      "Keeping cached learning data and server progress consistent.",
      "Preparing signing, store metadata and screenshots for the iOS and Android releases."
    ],
    "results": [
      {
        "label": "Mobile users",
        "value": "1k+"
      },
      {
        "label": "Google Play rating",
        "value": "★ 4.5"
      },
      {
        "label": "Published on",
        "value": "App Store + Google Play"
      },
      {
        "label": "Learning languages",
        "value": "7"
      }
    ],
    "usingLanguage": [
      "flutter",
      "dart",
      "firebase",
      "drift",
      "sqlite"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov",
    "netlify": "",
    "appStoreUrl": "https://apps.apple.com/app/sevenedu/id6818105760",
    "playStoreUrl": "https://play.google.com/store/apps/details?id=com.sevenedu.app"
  },
  {
    "id": 8,
    "slug": "lc-system",
    "img": lcSystem,
    "images": [
      lcSystem,
      lcFinance,
      lcAnalytics
    ],
    "projectName": "LC System / Nester",
    "tagline": "Education-centre management: CRM, finance, payroll, branches and Telegram",
    "seoTitle": "LC System / Nester: Education-Centre CRM and ERP",
    "problem": "Education centres need one consistent view of students, schedules, payments, staff and branches instead of disconnected spreadsheets and chats.",
    "description": "An education-centre management platform with student and staff records, scheduling, attendance, finance, payroll, CRM and Telegram workflows.",
    "longDescription": "LC System, also presented as Nester, supports daily operations for education centres. Staff manage students, groups, timetables, attendance, payments, debt and salaries through role-based web panels. Separate administration tools provision centre-specific deployments and settings. Telegram bots and a Mini App support communication, reminders and access from chat. The codebase includes branch-scoped permissions, audit history, Excel workflows and AI-assisted reports.",
    "role": "Full-Stack Developer",
    "year": "2026",
    "status": "Live",
    "featured": true,
    "features": [
      "Students, teachers, groups, courses, rooms and schedules",
      "Attendance, grades and assignments",
      "Payments, debt, expenses and a cash ledger",
      "Teacher salaries, staff payroll and KPI calculations",
      "Lead pipeline and follow-up workflows",
      "Branch-scoped role-based access control",
      "Telegram bot, reminders and Mini App integration",
      "Excel import and export, reporting and audit history",
      "Separate centre databases and deployments",
      "AI-assisted operational reports"
    ],
    "challenges": [
      "Keeping tenant and branch permissions enforced in the backend.",
      "Keeping payments, refunds, debt and payroll tied to consistent financial records.",
      "Provisioning and maintaining separate deployments for education centres."
    ],
    "results": [
      {
        "label": "Product scope",
        "value": "ERP + CRM"
      },
      {
        "label": "Interfaces",
        "value": "Web + Telegram"
      }
    ],
    "usingLanguage": [
      "react",
      "vite",
      "tailwind",
      "nestjs",
      "typescript",
      "prisma",
      "postgres",
      "telegram-bot"
    ],
    "type": "project",
    "gitHb": "",
    "netlify": "https://markaz.nester.uz/owner/dashboard"
  },
  {
    "id": 11,
    "slug": "telefon-bozor",
    "img": telefonBozor,
    "images": [
      telefonBozor,
      telefonBozorListing
    ],
    "projectName": "Telefon Bozor",
    "tagline": "A phone marketplace app for Uzbekistan — 500+ installs on Google Play",
    "seoTitle": "Telefon Bozor: Flutter Phone Marketplace App on Google Play",
    "badge": "500+ installs",
    "problem": "People buying a new or used phone in Uzbekistan need to compare listings by brand, condition, price and region, then reach the seller quickly.",
    "description": "A Flutter app for browsing new and used phone listings across Uzbekistan, with search, filters, saved listings and one-tap calls to sellers. Published on Google Play.",
    "longDescription": "Telefon Bozor puts phone listings from across Uzbekistan in one Android app. Buyers search and filter by brand, condition, region and price, open a listing to see its photos and details, and call the seller directly. No account is needed to browse. I rewrote the original React Native (Expo) app in Flutter, keeping the same interface and behaviour, and connected it to the Telefon Bozor API. I built the app; the Google Play release was handled by someone else on the project.",
    "role": "Mobile Developer",
    "year": "2026",
    "status": "Live",
    "featured": false,
    "features": [
      "Search with brand, condition, region, currency and price filters",
      "Listing pages with a photo gallery and seller details",
      "One-tap calls to the seller",
      "Saved listings available offline",
      "Paginated catalogue that loads as you scroll",
      "Browsing without registration"
    ],
    "challenges": [
      "Rewriting the React Native app in Flutter while keeping its layout, text and behaviour the same.",
      "Keeping search responsive without flooding the API, handled with a 400 ms debounce and paginated requests."
    ],
    "results": [
      {
        "label": "Google Play installs",
        "value": "500+"
      },
      {
        "label": "Published on",
        "value": "Google Play"
      }
    ],
    "usingLanguage": [
      "flutter",
      "dart",
      "riverpod"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov/TelefonBozor",
    "netlify": "",
    "playStoreUrl": "https://play.google.com/store/apps/details?id=com.telefonbozor.app"
  },
  {
    "id": 6,
    "slug": "rosella-flowers",
    "img": rosella,
    "images": [
      rosella,
      rosellaCatalog
    ],
    "projectName": "Rosella Flowers",
    "tagline": "A flower-shop website with a bouquet catalogue and Telegram ordering",
    "seoTitle": "Rosella Flowers: Flower-Shop Site with Telegram Orders",
    "problem": "A flower boutique needed a place for customers to browse bouquets, compare prices and prepare an order from their phone.",
    "description": "A mobile-first flower-shop website with a catalogue, product pages, a shopping basket and an order handoff to Telegram.",
    "longDescription": "Rosella Flowers presents bouquets in an app-style web storefront. Customers browse categories, search and sort products, review a bouquet and collect items in a basket. The site prepares a Telegram message containing the order so the customer can review and send it. An admin bot in the project lets authorised staff add products and photos to the catalogue.",
    "role": "Full-Stack Developer",
    "year": "2026",
    "status": "Live",
    "featured": false,
    "features": [
      "Responsive app-style landing page and bouquet catalogue",
      "Product pages with prices and bouquet photos",
      "Catalogue search, categories and sorting",
      "Shopping basket with quantity and total calculations",
      "Orders prepared as a Telegram message for the customer to send",
      "Telegram admin bot for adding products and photos",
      "Next.js metadata and product pages for search engines"
    ],
    "challenges": [
      "Keeping the shopping flow usable on a small screen.",
      "Sharing one product catalogue between the website and the Telegram admin bot."
    ],
    "results": [
      {
        "label": "Order channel",
        "value": "Telegram"
      },
      {
        "label": "Website",
        "value": "rosellaflowers.uz"
      }
    ],
    "usingLanguage": [
      "nextjs",
      "typescript",
      "tailwind",
      "prisma",
      "postgres",
      "telegram-bot"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov/flower_shop",
    "netlify": "https://rosellaflowers.uz/"
  },
  {
    "id": 4,
    "slug": "bayyina-erp",
    "img": bayyinaAdmin,
    "images": [
      bayyinaAdmin,
      bayyinaTeacher,
      bayyinaStudent
    ],
    "projectName": "Bayyina ERP",
    "tagline": "Education-centre ERP with admin, teacher and student panels",
    "seoTitle": "Bayyina ERP: Education-Centre ERP | Case Study",
    "problem": "An education centre was tracking finance, attendance, groups and schedules across disconnected tools, with no single view of the business.",
    "description": "A complete ERP for an education centre covering finance, attendance, teachers, students and groups, with a separate panel for each of the three roles.",
    "longDescription": "Bayyina ERP is a full management system for education centres. Three roles — admin, teacher and student — each get their own panel. The system covers finance, attendance, groups, class schedules and academic results, all served by a single backend with role-based access control.",
    "role": "Full-Stack Developer",
    "duration": "1 month",
    "year": "2026",
    "status": "Delivered",
    "featured": false,
    "features": [
      "Admin panel — finance, reporting and user management",
      "Teacher panel — groups, attendance and grades",
      "Student panel — schedule, attendance history and payments",
      "Role-based access control (RBAC)",
      "PostgreSQL with Prisma ORM",
      "Containerised deployment with Docker"
    ],
    "challenges": [
      "Designing one secure API surface that serves three different roles without leaking data between them.",
      "An attendance system that updates in real time while keeping a queryable archive.",
      "Financial reporting that aggregates large datasets efficiently on the database side."
    ],
    "results": [
      {
        "label": "Roles",
        "value": "3 — admin, teacher, student"
      },
      {
        "label": "Status",
        "value": "Delivered"
      }
    ],
    "usingLanguage": [
      "nextjs",
      "nestjs",
      "postgres",
      "tailwind",
      "docker",
      "prisma"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov",
    "netlify": ""
  },
  {
    "id": 3,
    "slug": "dexfilm-bot",
    "img": dexfilm,
    "images": [
      dexfilm
    ],
    "projectName": "DexFilm Bot",
    "tagline": "Telegram film bot serving 2k+ users",
    "seoTitle": "DexFilm Telegram Bot: 2k+ Users | Case Study",
    "problem": "Sharing a film library over Telegram by hand doesn't scale past a few dozen people, and there was no way to control access or see what was being watched.",
    "description": "A Telegram bot that lets 2k+ users search a film library and watch for free, with subscription-based access control and an admin panel.",
    "longDescription": "DexFilm delivers films through Telegram. Users search by title or pick a category and the bot sends the video directly. The backend is written in Node.js and stores data in a JSON file acting as a lightweight database. It currently serves more than 2,000 active users.",
    "role": "Backend Developer",
    "duration": "2 days",
    "year": "2024",
    "status": "Live",
    "featured": false,
    "features": [
      "Film search and category filtering",
      "Channel-subscription access control",
      "Admin panel for adding new titles",
      "Usage statistics and user monitoring"
    ],
    "challenges": [
      "A race condition on concurrent writes to the JSON store, fixed with file locking.",
      "Telegram's file-size limit on large uploads, handled with a caching strategy."
    ],
    "results": [
      {
        "label": "Users",
        "value": "2k+"
      },
      {
        "label": "Status",
        "value": "Live"
      }
    ],
    "usingLanguage": [
      "nodejs",
      "telegraf",
      "json-db"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov/kino_bot",
    "netlify": "https://t.me/DEX_Filmbot"
  },
  {
    "id": 1,
    "slug": "primeprint",
    "img": primeprint,
    "images": [
      primeprint
    ],
    "projectName": "PrimePrint",
    "tagline": "Book-printing landing page with a live price calculator",
    "seoTitle": "PrimePrint: Book-Printing Site with Price Calculator",
    "problem": "A book-printing service was quoting every job manually over chat, which slowed down orders and lost customers.",
    "description": "A landing page and online calculator for a book-printing service. Customers price their own job and the finished order goes straight to the owner through a Telegram bot.",
    "longDescription": "PrimePrint is a landing page and pricing calculator for a book-printing service. The customer picks page count, format and paper type, the price is calculated instantly, and the completed order is sent to the business owner through a Telegram bot — removing the manual quoting step entirely.",
    "role": "Frontend Developer",
    "duration": "2 weeks",
    "year": "2024",
    "status": "Live",
    "featured": false,
    "features": [
      "Real-time price calculator",
      "Orders delivered through a Telegram bot",
      "Responsive design",
      "Optimised for SEO"
    ],
    "challenges": [
      "Translating the owner's pricing rules into a formula that stayed correct across formats.",
      "Making the Telegram handoff reliable, with error handling around delivery."
    ],
    "results": [
      {
        "label": "Build time",
        "value": "2 weeks"
      },
      {
        "label": "Status",
        "value": "Live"
      }
    ],
    "usingLanguage": [
      "nextjs",
      "tailwind",
      "telegram-bot"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov",
    "netlify": "https://prime-print.uz"
  },
  {
    "id": 5,
    "slug": "intela-music",
    "img": intelaHelp,
    "images": [
      intelaHelp,
      intelaMain
    ],
    "projectName": "Intela",
    "tagline": "A personal music player for saved YouTube tracks",
    "seoTitle": "Intela: Personal YouTube Music Player | Case Study",
    "problem": "Tracks I liked on YouTube were scattered across watch history with no way to keep them as a collection.",
    "description": "A pet project: save tracks you like from YouTube into one collection and play them back anywhere, any number of times.",
    "longDescription": "Intela is a personal music player. It collects tracks from YouTube into a single playable library, with playlist management and an offline mode. I built it for myself, but anyone can use it.",
    "role": "Frontend Developer (Solo)",
    "duration": "1 hour",
    "year": "2026",
    "status": "Personal",
    "featured": false,
    "features": [
      "Add YouTube links and build playlists",
      "Clean, transparent player UI",
      "Collection stored in browser storage",
      "Fast search and filtering"
    ],
    "challenges": [
      "Working within the constraints of the YouTube embed API.",
      "Keeping the data structure compact enough for localStorage limits."
    ],
    "results": [
      {
        "label": "Status",
        "value": "Personal / open to use"
      },
      {
        "label": "Build time",
        "value": "1 hour"
      }
    ],
    "usingLanguage": [
      "nextjs",
      "tailwind",
      "youtube-api"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov",
    "netlify": "https://intela-snowy.vercel.app/"
  },
  {
    "id": 9,
    "slug": "alango",
    "img": alango,
    "images": [
      alango,
      alangoLesson
    ],
    "projectName": "Alango",
    "tagline": "A pixel-art English-learning prototype with short game-like lessons",
    "seoTitle": "Alango: Pixel-Art English Learning App Prototype",
    "problem": "An early product exploration of how short vocabulary games and a visual course map could make English practice easier to start.",
    "description": "An English-learning web prototype with a pixel-art interface, a six-unit course map and a playable sample lesson.",
    "longDescription": "Alango explores a game-like approach to English practice. The prototype combines a pixel-art visual system, a 3D voxel scene, an English course map and a sample vocabulary lesson. It is an early-stage personal product, with its prototype scope kept separate from the AI and league features described as future product ideas.",
    "role": "Frontend Developer",
    "year": "2026",
    "status": "In Development",
    "featured": false,
    "features": [
      "Original pixel-art interface and fox identity",
      "3D voxel hero with a static reduced-motion fallback",
      "Six-unit English course map",
      "Playable sample vocabulary lesson",
      "Responsive layouts for phones and computers"
    ],
    "challenges": [
      "Keeping the 3D presentation accessible with a reduced-motion fallback.",
      "Turning vocabulary practice into a short, understandable interaction."
    ],
    "results": [
      {
        "label": "Stage",
        "value": "Prototype"
      },
      {
        "label": "Course map",
        "value": "6 units"
      }
    ],
    "usingLanguage": [
      "react",
      "vite",
      "threejs",
      "react-three-fiber",
      "tailwind"
    ],
    "type": "project",
    "gitHb": "",
    "netlify": ""
  },
  {
    "id": 10,
    "slug": "pronunciation-coach",
    "img": pronunciation,
    "images": [
      pronunciation
    ],
    "projectName": "Pronunciation Coach API",
    "tagline": "An open-source pronunciation-scoring service built with wav2vec2 and phonemes",
    "seoTitle": "Pronunciation Coach API: Open-Source wav2vec2 Scoring",
    "problem": "Language-learning apps need feedback on how a word sounds without making every assessment depend on a hosted speech API.",
    "description": "A Python service that compares recorded speech with reference phonemes and returns a pronunciation score, with a small browser recording interface.",
    "longDescription": "Pronunciation Coach accepts a short recording, target word and language. FFmpeg normalises the audio, wav2vec2 predicts phonemes and espeak-ng provides a reference pronunciation. The service compares the sequences and returns an accuracy score with phoneme-level data. It supports eight languages and includes API-key subscriptions, quotas, concurrency limits and usage reporting. Models are downloaded during setup; scoring can then run locally.",
    "role": "Backend Developer",
    "year": "2026",
    "status": "Delivered",
    "featured": false,
    "features": [
      "Pronunciation assessment for eight languages",
      "Audio upload and a browser recording interface",
      "wav2vec2 phoneme recognition and espeak-ng reference phonemes",
      "Accuracy score with predicted and reference phonemes",
      "FastAPI endpoints for assessment, languages and health",
      "API keys, subscriptions, quotas and rate limits",
      "Bounded inference concurrency and request queues"
    ],
    "challenges": [
      "Comparing reference and predicted phonemes in a consistent IPA space.",
      "Bounding CPU inference load while keeping the API responsive.",
      "Keeping subscription enforcement and usage reporting consistent with the control plane."
    ],
    "results": [
      {
        "label": "Supported languages",
        "value": "8"
      },
      {
        "label": "Scoring engine",
        "value": "Local inference"
      }
    ],
    "usingLanguage": [
      "python",
      "fastapi",
      "pytorch",
      "transformers",
      "wav2vec2",
      "ffmpeg",
      "espeak"
    ],
    "type": "project",
    "gitHb": "https://github.com/boburov/edu.pronauns.api.service",
    "netlify": ""
  }
];

export const techLabels: Record<string, string> = {
  "nextjs": "Next.js",
  "nestjs": "NestJS",
  "nodejs": "Node.js",
  "react": "React",
  "typescript": "TypeScript",
  "vite": "Vite",
  "tailwind": "Tailwind CSS",
  "redis": "Redis",
  "postgres": "PostgreSQL",
  "postgresql": "PostgreSQL",
  "prisma": "Prisma",
  "aws": "AWS S3",
  "docker": "Docker",
  "flutter": "Flutter",
  "dart": "Dart",
  "riverpod": "Riverpod",
  "telegraf": "Telegraf",
  "firebase": "Firebase",
  "drift": "Drift",
  "sqlite": "SQLite",
  "threejs": "Three.js",
  "webxr": "WebXR",
  "express": "Express",
  "python": "Python",
  "fastapi": "FastAPI",
  "pytorch": "PyTorch",
  "transformers": "Hugging Face Transformers",
  "wav2vec2": "wav2vec2",
  "ffmpeg": "FFmpeg",
  "espeak": "espeak-ng",
  "json-db": "JSON store",
  "telegram-bot": "Telegram Bot API",
  "youtube-api": "YouTube API",
  "react-three-fiber": "React Three Fiber"
};

export const techLabel = (key: string) => techLabels[key] ?? key;

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
