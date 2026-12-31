# Portfolio ma’lumotlari

`portfolio-projects.js` — 11 ta loyiha, siz bergan asosiy maydonlar bilan.
`import projects from "./portfolio-projects.js"` orqali ishlating yoki kerakli obyektlarni ko‘chiring.

Rasmlar `app/assets/projects/<slug>/` papkalarida. `images` va `cover` shu paket ichidagi yo‘llar: ular tayyor web URL emas. Qabul qiluvchi portfolio shu papkadan import qilishi mumkin. Agar rasmlar oddiy URL bilan kerak bo‘lsa, papkalarni `public/assets/projects/` ichiga qo‘yib, yo‘llarni `/assets/projects/<slug>/<fayl>`ga almashtiring.

Asosiy format saqlangan: id, slug, title, category, author, client, summary, description, features, stack va mavjud bo‘lsa duration/liveUrl/sourceUrl. Qo‘shimcha ixtiyoriy maydonlar: images, cover, platforms, status, awards, appStoreUrl, playStoreUrl. Qabul qiluvchi portfolio faqat asl maydonlarni olsa, qo‘shimchalarini tashlab ketish mumkin.

Category namunadagi qiymatlardan foydalanadi: asosan Veb-sayt, mobil uchun Mobil ilova. Botlar va API alohida platforms maydonida aniq ko‘rsatilgan. Desktop ilova yo‘q. Noma’lum muddatlar va tekshirilmagan repo/demo manzillari kiritilmagan. Rosella boti va LC bot/Mini App imkoniyatlari tegishli loyiha ichida yozilgan.

LearnStuff’ning Andijondagi National AI xakatonida 1-o‘rin olgani muallif bergan ma’lumotga asoslangan va jamoaviy yutuq sifatida yozilgan. Alango prototip deb belgilangan. Eski DexFilm, PrimePrint, Bayyina va Intela ma’lumotlari mavjud portfolio yozuvlaridan olingan; ularning barcha imkoniyatlari bu ishda qayta sinovdan o‘tkazilmadi.

## Skrinshotlar manbasi

- SevenEdu Mobile: mobil ilovaning joriy Flutter kodidan demo o‘quv ma’lumotlari bilan tayyorlangan yangi ekranlar. Eski App Store rasmlari almashtirilgan; asl mobil loyiha o‘zgartirilmagan.
- SevenEdu Web: Chrome’dagi joriy hisobdan olingan yangi bosh sahifa, kurslar va speaking skrinshotlari.
- Bayyina, DexFilm, PrimePrint, Intela: portfolioda avvaldan mavjud skrinshotlar.
- Rosella: rosellaflowers.uz bosh sahifasi va katalogining brauzer skrinshotlari.
- LearnStuff: learnstuff.uz bosh sahifasi va molekulalar sahnasining brauzer skrinshotlari.
- LC System: foydalanuvchi ko‘rsatgan markaz.nester.uz tizimidagi demo hisobdan Chrome orqali olingan dashboard, moliya va analitika skrinshotlari. liveUrl shu tizimga yangilangan.
- Alango: loyihaning Gitdagi mavjud prototip nusxasidan olingan; asl papkadagi fayllar o‘zgartirilmagan.
- Pronunciation Coach: servisning haqiqiy web demo interfeysi. API modeli va mikrofon orqali baholash bu ishda ishga tushirilmagan.

Tekshirish sanasi: 2026-11-07.
