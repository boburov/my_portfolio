/**
 * Boburov Shukurillo — barcha portfolio loyihalari.
 * Siz yuborgan obyekt formatiga mos, tashqi kutubxonasiz ESM JavaScript fayl.
 * Rasmlar: shu papkadagi app/assets/projects/<slug>/.
 * category asl namunadagi qiymatlarni saqlaydi; bot/API turi platforms ichida.
 * Noma’lum muddat, ochiq kod yoki ishlaydigan demo havolasi uydirib yozilmagan.
 * LearnStuff mukofoti loyiha muallifining ma’lumotiga asoslangan jamoaviy yutuq.
 */

export const projects = [
  {
    "id": 1,
    "slug": "learnstuff",
    "title": "LearnStuff — 3D, VR va AI ta’lim platformasi",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "Startup · Jamoaviy loyiha",
    "summary": "Fanlarni 3D modellar, interaktiv tajribalar, VR va AI o‘qituvchi yordamida o‘rgatuvchi startup. Jamoamiz ushbu loyiha bilan Andijondagi National AI xakatonida 1-o‘rinni olgan.",
    "description": "LearnStuff kimyo, biologiya, fizika, elektronika va tarixni brauzerda amaliy o‘rganishga yordam beradi. O‘quvchi 3D modelni aylantiradi, tajriba parametrlarini o‘zgartiradi va mavzuni biladigan AI o‘qituvchidan o‘zbek tilida izoh oladi. Platformada VR va WebXR imkoniyatlari ham mavjud. Ushbu startup bilan jamoamiz Andijondagi National AI xakatonida 1-o‘rinni egallagan.",
    "features": [
      "5 ta fan yo‘nalishi",
      "Aylantirish va yaqinlashtirish mumkin bo‘lgan 3D modellar",
      "Kimyo va fizika bo‘yicha interaktiv simulyatsiyalar",
      "Mavzu kontekstini biladigan AI o‘qituvchi",
      "VR va WebXR rejimlari",
      "O‘zbek tilidagi tushuntirishlar",
      "Telefon, planshet va kompyuter brauzeridan foydalanish"
    ],
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "Three.js",
      "React Three Fiber",
      "WebXR",
      "Node.js",
      "Express",
      "Tailwind CSS"
    ],
    "liveUrl": "https://learnstuff.uz/",
    "sourceUrl": "https://github.com/boburov/LearnStuff",
    "platforms": [
      "Web",
      "VR"
    ],
    "status": "Ishlamoqda",
    "awards": [
      "Andijon National AI xakatoni — 1-o‘rin (jamoaviy yutuq)"
    ],
    "cover": "app/assets/projects/learnstuff/learnstuff-home.jpg",
    "images": [
      "app/assets/projects/learnstuff/learnstuff-home.jpg",
      "app/assets/projects/learnstuff/learnstuff-molecules.jpg"
    ]
  },
  {
    "id": 2,
    "slug": "rosella-flowers",
    "title": "Rosella Flowers",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "Rosella Flowers",
    "summary": "Gul do‘koni uchun landing sahifa, buketlar katalogi, savat va Telegram orqali buyurtma tayyorlash imkoniyatiga ega sayt.",
    "description": "Rosella Flowers mijozlarga buketlar, ularning rasmlari va narxlarini telefonda qulay ko‘rish imkonini beradi. Mahsulotlarni toifalar orqali izlash, saralash va savatga yig‘ish mumkin. Sayt buyurtma tarkibi va umumiy summani Telegram xabariga tayyorlab beradi; xabarni mijozning o‘zi ko‘rib yuboradi. Loyihada katalogga mahsulot va rasm qo‘shish uchun administrator Telegram boti ham bor.",
    "features": [
      "Mobil ilovaga o‘xshash moslashuvchan dizayn",
      "Buketlar va kompozitsiyalar katalogi",
      "Mahsulot rasmi, tavsifi va narxi",
      "Qidiruv, toifalar va saralash",
      "Savat, mahsulot miqdori va umumiy summa",
      "Telegram uchun tayyor buyurtma xabari",
      "Telegram administrator boti orqali mahsulot va rasm qo‘shish",
      "SEO metadata va mahsulot sahifalari"
    ],
    "stack": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Telegram Bot API"
    ],
    "liveUrl": "https://rosellaflowers.uz/",
    "sourceUrl": "https://github.com/boburov/flower_shop",
    "platforms": [
      "Web",
      "Telegram bot"
    ],
    "status": "Ishlamoqda",
    "cover": "app/assets/projects/rosella-flowers/rosella-home.png",
    "images": [
      "app/assets/projects/rosella-flowers/rosella-home.png",
      "app/assets/projects/rosella-flowers/rosella-catalog.png"
    ]
  },
  {
    "id": 3,
    "slug": "sevenedu",
    "title": "SevenEdu — Web platforma",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "SevenEdu",
    "duration": "1 yildan ortiq",
    "summary": "Til kurslari, videodarslar, testlar, speaking mashqlari, to‘lovlar va o‘quv natijalarini birlashtirgan ta’lim platformasi.",
    "description": "SevenEdu chet tillarini o‘rganish uchun yaratilgan web platforma. O‘quvchilar kursga yoziladi, videodarslarni ko‘radi, test ishlaydi, talaffuzini mashq qiladi va o‘z rivojlanishini kuzatadi. Administratorlar kurs, modul va darslarni boshqaradi. Autentifikatsiya, to‘lovlar, bildirishnomalar va natijalar umumiy backend orqali ishlaydi; iOS va Android ilovalari ham shu tizimga ulangan.",
    "features": [
      "7 ta til bo‘yicha kurslar",
      "Videodarslar va modul boshqaruvi",
      "Avtomatik tekshiriladigan testlar",
      "Speaking va talaffuzni baholash",
      "O‘quv progressi, streak, tangalar va reyting",
      "Kurs yakunida sertifikat",
      "Click va Payme to‘lov integratsiyalari",
      "Kurs va foydalanuvchilarni boshqarish paneli",
      "Web va mobil ilovalar uchun umumiy API"
    ],
    "stack": [
      "Next.js",
      "TypeScript",
      "NestJS",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Redis"
    ],
    "liveUrl": "https://sevenedu.org/",
    "platforms": [
      "Web"
    ],
    "status": "Ishlamoqda",
    "cover": "app/assets/projects/sevenedu/01-home.png",
    "images": [
      "app/assets/projects/sevenedu/01-home.png",
      "app/assets/projects/sevenedu/02-courses.png",
      "app/assets/projects/sevenedu/03-speaking.png"
    ]
  },
  {
    "id": 4,
    "slug": "sevenedu-mobile",
    "title": "SevenEdu — iOS va Android ilovasi",
    "category": "Mobil ilova",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "SevenEdu",
    "duration": "3 oy",
    "summary": "App Store va Google Play’da chop etilgan, til kurslari, videodarslar, testlar, speaking va o‘yinlarni birlashtirgan Flutter ilova.",
    "description": "SevenEdu mobil ilovasi yagona Flutter kod bazasi orqali iPhone, iPad va Android qurilmalarida ishlaydi. O‘quvchi kurslarni davom ettiradi, test va talaffuz mashqlarini bajaradi, o‘yinlar orqali bilimini mustahkamlaydi. Streak, tangalar, reyting, push bildirishnomalar va sertifikatlar muntazam o‘rganishni qo‘llab-quvvatlaydi. Ilova SevenEdu web platformasi bilan umumiy backendga ulangan.",
    "features": [
      "iOS, iPadOS va Android uchun yagona kod bazasi",
      "App Store va Google Play’da mavjud",
      "7 ta til bo‘yicha kurslar va videodarslar",
      "Testlar, speaking va talaffuz mashqlari",
      "O‘quv o‘yinlari, streak, tangalar va reyting",
      "Firebase push bildirishnomalari",
      "Drift va SQLite yordamida o‘quv ma’lumotlarini keshlash",
      "Sertifikatni PDF ko‘rinishida ko‘rish va ulashish",
      "Web platforma bilan umumiy API"
    ],
    "stack": [
      "Flutter",
      "Dart",
      "Firebase",
      "Drift",
      "SQLite",
      "REST API"
    ],
    "liveUrl": "https://apps.apple.com/app/sevenedu/id6818105760",
    "appStoreUrl": "https://apps.apple.com/app/sevenedu/id6818105760",
    "playStoreUrl": "https://play.google.com/store/apps/details?id=com.sevenedu.app",
    "platforms": [
      "iOS",
      "iPadOS",
      "Android"
    ],
    "status": "Ishlamoqda",
    "cover": "app/assets/projects/sevenedu-mobile/01-home.png",
    "images": [
      "app/assets/projects/sevenedu-mobile/01-home.png",
      "app/assets/projects/sevenedu-mobile/02-courses.png",
      "app/assets/projects/sevenedu-mobile/03-games.png"
    ]
  },
  {
    "id": 5,
    "slug": "lc-system",
    "title": "LC System / Nester — O‘quv markazi tizimi",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "O‘quv markazlari",
    "summary": "O‘quv markazlari uchun o‘quvchi, guruh, jadval, davomat, moliya, maosh, CRM va Telegram ish jarayonlarini birlashtirgan boshqaruv tizimi.",
    "description": "LC System / Nester o‘quv markazining kundalik faoliyatini bitta tizimda boshqaradi. O‘quvchilar, o‘qituvchilar, dars jadvali, davomat, to‘lovlar, qarzdorlik va maoshlar o‘zaro bog‘langan. Filiallar kesimida rollar va ruxsatlar belgilanadi. Alohida boshqaruv paneli markazlar uchun mustaqil baza va sozlamalarni tayyorlaydi. Telegram botlar va Mini App eslatmalar, aloqa va tizimga chat ichidan kirish jarayonlarini qo‘llab-quvvatlaydi.",
    "features": [
      "O‘quvchi, xodim, guruh, kurs va xonalar bazasi",
      "Dars jadvali, davomat, baholar va uy vazifalari",
      "To‘lov, qarzdorlik, xarajat va kassa jurnali",
      "O‘qituvchi maoshi, xodim oyligi va KPI",
      "Lidlar va qayta aloqa uchun CRM",
      "Ko‘p filialli boshqaruv va rollar bo‘yicha ruxsatlar",
      "Telegram bot, eslatmalar va Mini App",
      "Excel import va eksport",
      "Hisobotlar va amallar tarixi",
      "Markazlar uchun alohida baza va joylashtirish",
      "AI yordamidagi tahliliy hisobotlar"
    ],
    "stack": [
      "React",
      "Vite",
      "Tailwind CSS",
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Telegram Bot API"
    ],
    "platforms": [
      "Web",
      "Telegram bot",
      "Telegram Mini App"
    ],
    "status": "Ishlamoqda",
    "cover": "app/assets/projects/lc-system/01-dashboard.png",
    "images": [
      "app/assets/projects/lc-system/01-dashboard.png",
      "app/assets/projects/lc-system/02-finance.png",
      "app/assets/projects/lc-system/03-analytics.png"
    ],
    "liveUrl": "https://markaz.nester.uz/owner/dashboard"
  },
  {
    "id": 6,
    "slug": "bayyina-erp",
    "title": "Bayyina ERP",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "Bayyina o‘quv markazi",
    "duration": "1 oy",
    "summary": "Administrator, o‘qituvchi va o‘quvchi uchun alohida panellarga ega o‘quv markazi boshqaruv tizimi.",
    "description": "Bayyina ERP o‘quv markazidagi moliya, davomat, guruhlar, dars jadvali va natijalarni boshqarish uchun yaratilgan. Administrator foydalanuvchi va moliyani, o‘qituvchi guruh va baholarni, o‘quvchi esa jadval, davomat va to‘lovlarini ko‘radi. Rollar bo‘yicha kirish nazorati yagona backendda amalga oshiriladi.",
    "features": [
      "Administrator, o‘qituvchi va o‘quvchi panellari",
      "Moliya, hisobot va foydalanuvchi boshqaruvi",
      "Guruh, jadval, davomat va baholar",
      "O‘quvchining to‘lov va davomat tarixi",
      "Rollar bo‘yicha kirish nazorati",
      "PostgreSQL va Prisma orqali ma’lumotlar modeli",
      "Docker orqali joylashtirish"
    ],
    "stack": [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Docker"
    ],
    "platforms": [
      "Web"
    ],
    "status": "Topshirilgan",
    "cover": "app/assets/projects/bayyina-erp/bayyina_admin.png",
    "images": [
      "app/assets/projects/bayyina-erp/bayyina_admin.png",
      "app/assets/projects/bayyina-erp/bayyina_teacher.png",
      "app/assets/projects/bayyina-erp/bayyina_student.png"
    ]
  },
  {
    "id": 7,
    "slug": "dexfilm-bot",
    "title": "DexFilm Bot",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "Shaxsiy loyiha",
    "duration": "2 kun",
    "summary": "Telegram ichida filmlarni qidirish, toifalar orqali ko‘rish va boshqarish uchun bot.",
    "description": "DexFilm foydalanuvchilarga Telegram ichida film nomi yoki toifasi bo‘yicha qidirish imkonini beradi. Bot kanalga obunani tekshiradi, administratorlarga yangi material qo‘shish va foydalanish statistikasini ko‘rish imkonini beradi. Backend Node.js’da yozilgan; ma’lumotlar yengil JSON omborida saqlanadi.",
    "features": [
      "Film nomi va toifasi bo‘yicha qidiruv",
      "Kanalga obuna orqali kirishni tekshirish",
      "Yangi material qo‘shish uchun administrator boshqaruvi",
      "Foydalanish statistikasi",
      "Telegram orqali video yetkazish"
    ],
    "stack": [
      "Node.js",
      "Telegraf",
      "Telegram Bot API",
      "JSON"
    ],
    "liveUrl": "https://t.me/DEX_Filmbot",
    "sourceUrl": "https://github.com/boburov/kino_bot",
    "platforms": [
      "Telegram bot"
    ],
    "status": "Portfolioda mavjud loyiha",
    "cover": "app/assets/projects/dexfilm-bot/dexfilm.png",
    "images": [
      "app/assets/projects/dexfilm-bot/dexfilm.png"
    ]
  },
  {
    "id": 8,
    "slug": "primeprint",
    "title": "PrimePrint",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "PrimePrint",
    "duration": "2 hafta",
    "summary": "Kitob chop etish uchun landing sahifa, tezkor narx kalkulyatori va Telegram orqali buyurtma qabul qilish tizimi.",
    "description": "PrimePrint mijozga sahifa soni, format va qog‘oz turini tanlab, bosma ish narxini darhol hisoblash imkonini beradi. Tayyor buyurtma Telegram bot orqali biznes egasiga uzatiladi. Shu bilan qo‘lda narx aytish va buyurtma ma’lumotlarini qayta yig‘ish ishlari kamayadi.",
    "features": [
      "Real vaqt rejimidagi narx kalkulyatori",
      "Sahifa soni, format va qog‘oz turi bo‘yicha hisoblash",
      "Telegram bot orqali buyurtma uzatish",
      "Moslashuvchan dizayn",
      "SEO uchun tayyorlangan sahifa"
    ],
    "stack": [
      "Next.js",
      "Tailwind CSS",
      "Telegram Bot API"
    ],
    "liveUrl": "https://prime-print.uz",
    "platforms": [
      "Web",
      "Telegram bot"
    ],
    "status": "Portfolioda mavjud loyiha",
    "cover": "app/assets/projects/primeprint/primeprint.png",
    "images": [
      "app/assets/projects/primeprint/primeprint.png"
    ]
  },
  {
    "id": 9,
    "slug": "intela-music",
    "title": "Intela — Musiqa pleyeri",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "Shaxsiy loyiha",
    "duration": "1 soat",
    "summary": "YouTube havolalaridan shaxsiy musiqa to‘plami va pleylistlar yaratish uchun web pleyer.",
    "description": "Intela yoqqan YouTube treklarini bitta to‘plamga yig‘ish va qulay interfeysda tinglash uchun yaratilgan shaxsiy loyiha. Foydalanuvchi havola qo‘shadi, pleylist tuzadi va to‘plamdan izlaydi. Ma’lumotlar brauzer xotirasida saqlanadi; musiqa ijrosi YouTube embed imkoniyatlariga bog‘liq.",
    "features": [
      "YouTube havolalari orqali trek qo‘shish",
      "Shaxsiy to‘plam va pleylistlar",
      "Brauzer xotirasida saqlash",
      "Qidiruv va saralash",
      "Sodda musiqa pleyeri interfeysi"
    ],
    "stack": [
      "Next.js",
      "Tailwind CSS",
      "YouTube API"
    ],
    "liveUrl": "https://intela-snowy.vercel.app/",
    "platforms": [
      "Web"
    ],
    "status": "Shaxsiy loyiha",
    "cover": "app/assets/projects/intela-music/intela_help.png",
    "images": [
      "app/assets/projects/intela-music/intela_help.png",
      "app/assets/projects/intela-music/intela.png"
    ]
  },
  {
    "id": 10,
    "slug": "alango",
    "title": "Alango — Ingliz tilini o‘yin orqali o‘rganish",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "Shaxsiy startup prototipi",
    "summary": "Pixel-art dizayn, 3D voxel sahna, 6 bo‘limli xarita va o‘ynash mumkin bo‘lgan namuna darsdan iborat ingliz tili prototipi.",
    "description": "Alango ingliz tilini qisqa o‘yin mashqlari orqali o‘rgatish g‘oyasini sinovdan o‘tkazuvchi web prototip. Unda pixel-art interfeys, tulki obrazi, 3D voxel bosh sahifa va 6 ta bo‘limdan iborat kurs xaritasi bor. Namuna darsda so‘z tarjimasini tanlash mumkin. Bu rivojlantirilayotgan prototip; AI suhbatdosh va ligalar kabi kengroq g‘oyalar tayyor imkoniyat sifatida ko‘rsatilmaydi.",
    "features": [
      "Pixel-art interfeys va tulki obrazi",
      "3D voxel bosh sahifa",
      "Harakatni kamaytirish rejimi uchun statik ko‘rinish",
      "6 bo‘limli ingliz tili xaritasi",
      "O‘ynash mumkin bo‘lgan namuna lug‘at darsi",
      "Telefon va kompyuterga moslashuvchan ko‘rinish"
    ],
    "stack": [
      "React",
      "Vite",
      "Three.js",
      "React Three Fiber",
      "Tailwind CSS"
    ],
    "platforms": [
      "Web"
    ],
    "status": "Prototip · ishlab chiqilmoqda",
    "cover": "app/assets/projects/alango/alango-home.jpg",
    "images": [
      "app/assets/projects/alango/alango-home.jpg",
      "app/assets/projects/alango/alango-lesson.jpg"
    ]
  },
  {
    "id": 11,
    "slug": "pronunciation-coach",
    "title": "Pronunciation Coach — Talaffuzni baholash API",
    "category": "Veb-sayt",
    "author": {
      "name": "Boburov Shukurillo",
      "portfolio": "https://boburov.uz",
      "image": "https://avatars.githubusercontent.com/u/137058543?v=4"
    },
    "client": "Shaxsiy loyiha / SevenEdu ekotizimi",
    "summary": "Yozib olingan nutqni fonemalar bilan solishtirib, 8 tilda talaffuz aniqligini baholaydigan Python servisi.",
    "description": "Servis audioyozuv, maqsad so‘z va tilni qabul qiladi. FFmpeg audioni tayyorlaydi, wav2vec2 aytilgan fonemalarni aniqlaydi, espeak-ng esa namunaviy talaffuzni yaratadi. Natija 0–100 ball va fonema ketma-ketliklari bilan qaytariladi. Model birinchi sozlashda yuklab olinadi; shundan keyin hisoblash mahalliy bajarilishi mumkin. API kalitlar, tariflar, kvota, navbat va yuklamani cheklash ham qo‘llab-quvvatlanadi.",
    "features": [
      "8 tilda talaffuzni baholash",
      "Brauzerdan audio yozish interfeysi",
      "wav2vec2 va espeak-ng orqali fonema tahlili",
      "0–100 aniqlik bali va fonemalarni qaytarish",
      "FastAPI assessment, languages va health endpointlari",
      "API kalitlar, tariflar va kvotalar",
      "So‘rov tezligi va parallel hisoblash cheklovlari",
      "Navbat va foydalanish hisoboti"
    ],
    "stack": [
      "Python",
      "FastAPI",
      "PyTorch",
      "Hugging Face Transformers",
      "wav2vec2",
      "FFmpeg",
      "espeak-ng"
    ],
    "sourceUrl": "https://github.com/boburov/edu.pronauns.api.service",
    "platforms": [
      "REST API",
      "Web demo"
    ],
    "status": "Ishlab chiqilgan",
    "cover": "app/assets/projects/pronunciation-coach/pronunciation-coach.jpg",
    "images": [
      "app/assets/projects/pronunciation-coach/pronunciation-coach.jpg"
    ]
  }
];

export default projects;
