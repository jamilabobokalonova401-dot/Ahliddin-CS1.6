// Mahsulot identifikatsiyasining YAGONA MANBASI (nom, xost, tavsiflar, JSON-LD @id).
//
// NEGA BU FAYL MAVJUD
// O‘yin nomi 8 ta joyda qo‘lda yozilgan va bir-biridan farq qilgan:
//   index.astro <title>      "Ahliddin Tactical Arena (avvalgi CS BRASIL)"
//   Layout.astro og:site_name / JSON-LD / README / CHANGELOG / package.json
//                            "CS BRASIL"
// `<title>` bir narsani, JSON-LD `name` esa boshqa narsani ko‘rsatsa, qidiruv tizimi
// qaysi ob’ekt ekanini tushunmaydi va rich card nomuvofiq bo‘lib qoladi.
//
// QAROR: rasmiy nom — **Ahliddin Tactical Arena**.
// "CS 1.6" `alternateName` sifatida qoladi — interfeysdan olib tashlanadi, faqat
// qidiruvga yordam beradigan joylarda saqlanadi (JSON-LD alternateName, keywords va
// bosh sahifa title qismida). Avvalgi nom bo‘yicha qidirganlar ham topishda davom etadi;
// yangi foydalanuvchilar esa to‘g‘ri nomni ko‘radi. Kanonik xost site-origin.mjs faylida
// saqlanadi (13/10/2026 qarori).

import { SITE } from './site-origin.mjs';

export { SITE };
export const SHARE_ORIGIN = 'https://corosol.to';
export const HOST = new URL(SITE).host;

export const BRAND = 'Ahliddin Tactical Arena';
export const BRAND_FULL = 'Ahliddin Tactical Arena';
export const BRAND_ALT = 'CS 1.6';

// Barqaror tavsiflar: o‘yinda ikkita jamoa bor; katalog va xaritalar o‘zgarsa ham dolzarb qoladi.
export const DESC_SHORT =
  'CS 1.6 uslubidagi bepul brauzer FPS o‘yini: xayoliy va satirik Braziliyadagi E jamoasi B jamoasiga qarshi.';

export const DESC_LONG =
  'Ikki jamoali — E jamoasi va B jamoasidan iborat bepul brauzer FPS o‘yini: Braziliya satirasi, arenalar, qurollar, botlar, raundlar va Capture the Flag. Beta ko‘p o‘yinchili rejim va telefonda sensorli boshqaruv; ro‘yxatdan o‘tish shart emas.';

// Har bir maydonga alohida murojaat: butun `import.meta.env` obyektini olish
// SSR chunk ichiga build env obyektini joylab yuboradi (env-runtime-check ER1 qoidasi).
export const RANKING_ON = import.meta.env.RANKING_ON === 'true';
export const RANKING_DESCRIPTION_PT = RANKING_ON
  ? 'Reyting o‘yinlardagi ballarni jamlaydi. Har bir tasdiqlangan o‘ldirish bitta ball beradi; turli profillar o‘rtasidagi ko‘p o‘yinchili o‘ldirishlar qo‘shimcha bir ball beradi. Natijalarni ko‘rish uchun reytingni tekshiring.'
  : 'Global reyting hozircha mavjud emas. O‘yin statistikangiz brauzeringizda saqlanadi va o‘yinning RANKING menyusida ko‘rinadi.';
export const RANKING_DESCRIPTION_EN = RANKING_ON
  ? 'Reyting o‘yinlardagi ballarni jamlaydi. Har bir tasdiqlangan o‘ldirish bitta ball beradi; turli profillar o‘rtasidagi ko‘p o‘yinchili o‘ldirishlar qo‘shimcha bir ball beradi. Natijalarni ko‘rish uchun reytingni tekshiring.'
  : 'Global reyting hozircha mavjud emas. O‘yin statistikangiz brauzeringizda saqlanadi va o‘yinning RANKING menyusida ko‘rinadi.';

// VideoGame tugunining barqaror @id qiymati. index.astro va sobre.astro har biri
// JSON-LD chiqarganda bir xil o‘yin IKKITA alohida ob’ekt bo‘lib qolishining oldini oladi:
// @id bir xil bo‘lsa, qidiruv botlari ularni birlashtiradi; bo‘lmasa, bitta URL ostida ikki tugun paydo bo‘ladi.
export const GAME_ID = `${SITE}/#game`;
export const ORG_ID = `${SITE}/#org`;
export const WEBSITE_ID = `${SITE}/#website`;

export const abs = (path = '/') => new URL(path, SITE).toString();
export const routeOgPath = (path: string, title: string) =>
  `/api/og/pagina.png?${new URLSearchParams({ rota: path, titulo: title })}`;

/* `/discord` qisqa havolasi emas, tashqi URL: qisqa yo‘l faqat Vercel’da ishlaydi,
   footer esa dev, itch.io va CrazyGames’da ham beriladi. Bu yerda va `borda.json` faylida o‘zgartiring. */
export const DISCORD_URL = 'https://discord.com';
export const TELEGRAM_URL = 'https://t.me';
export const GITHUB_URL = 'https://github.com';

export const REDES_OFICIAIS = [
  { nome: 'X', url: 'https://x.com', icone: 'M3 3h4l5.2 6.8L18 3h3l-7.2 8.9L21 21h-4l-5.3-7L6 21H3l7.1-8.9L3 3Z' },
  { nome: 'Instagram', url: 'https://instagram.com', icone: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm6-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z' },
  { nome: 'TikTok', url: 'https://tiktok.com', icone: 'M13 2h3c.3 3 2 4.5 5 5v3a10 10 0 0 1-5-2v8a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V2Z' },
  { nome: 'YouTube', url: 'https://youtube.com', icone: 'M5 4h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm5 4v8l7-4-7-4Z' },
  { nome: 'LinkedIn', url: 'https://linkedin.com', icone: 'M3 8h4v13H3V8Zm2-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm5 6h4v2c1-2 7-3 7 4v7h-4v-7c0-3-3-3-3 0v7h-4V8Z' },
];


// Qo‘llab-quvvatlash: Braziliya kampaniyasi havolasi MeApoia’da yaratilgach kiritiladi.
// Zaxira qiymatlar sahifani birinchi deploy’dan ishlatishga yaroqli qiladi va platforma
// havolalarini butun o‘yinga yoymasdan faqat ommaviy o‘zgaruvchilar orqali almashtirish imkonini beradi.
export const SUPPORT_URL_BR = import.meta.env.PUBLIC_SUPPORT_URL_BR || 'https://meapoia.com/vaquinhas/ajude-a-manter-o-ahliddin-tactical-arena-online';
export const SUPPORT_URL_INTL = import.meta.env.PUBLIC_SUPPORT_URL_INTL || 'https://ko-fi.com/corosolto';

/* ===========================================================================
   RANKING: O‘CHIRILGAN (loyiha egasi qarori, 04/08/2026)
   ===========================================================================
   "Hozircha reytingni o‘chirib qo‘yamiz, keyinroq to‘g‘rilaymiz; hozircha
   foydalanuvchilarni kuzatish uchun Supabase’dan foydalanamiz."

   Bu O‘CHIRISH emas, FLAG — qayta yoqish bitta qatorni o‘zgartirishni talab qiladi. `false` bo‘lganda:
     · `/ranking` va `/u/*` 200 statusi, ogohlantirish va `noindex` qaytaradi (404 emas:
       URL keyinroq qaytadi, indekslangan URL’da 404 qidiruv tarixini yo‘qotadi);
     · havola navigatsiya va footer’dan yo‘qoladi (`Layout.astro`);
     · `/api/leaderboard` `{disabled:true}` qaytaradi va o‘yin panelida jadval o‘rniga
       "o‘chirilgan" holati ko‘rinadi — mijoz bu flag’ni bilmaydi, faqat API javobiga
       tayanadi. Yagona haqiqat manbasi serverda;
     · bosh sahifadagi FAQ va JSON-LD global reytingni va’da qilishni to‘xtatadi.

   NIMA TO‘XTAMAYDI: ma’lumot yig‘ish. `submit_match` yozishda davom etadi va yangi
   telemetriya (`/api/telemetry`) o‘lchashda davom etadi. Vitrina o‘chirilgani ma’lumot
   yig‘ish to‘xtadi degani emas — reyting qaytganda tarix saqlanib turadi.

   QAYTA YOQISHDAN OLDIN O‘QING: profilning kanonik yo‘li `/u/<id>/<nick>`, lekin
   mijoz eski `/u/<nick>` yo‘lini quradi (`main.js`, `renderGlobal`). Nik maxsus belgilarni
   qabul qiladi; URL albatta **id** asosida tuzilishi kerak. */
// Faqat migration 037 + mos API/tugunlar rollout’idan keyingi build’da yoqilsin.