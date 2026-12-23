<div align="center">

# 🗺️ Ahliddin 1.6 CS — Rivojlanish Rejasi (ROADMAP)

### Loyihaning bosib o‘tgan yo‘li va kelajakdagi strategik maqsadlari

![Holat](https://img.shields.io/badge/Holat-Faol%20rivojlanishda-b4d92e?style=for-the-badge)
![Muallif](https://img.shields.io/badge/Muallif-Ahliddin%20(%22Yosh%20Ijodkor%22)-049EF4?style=for-the-badge)
![Litsenziya](https://img.shields.io/badge/Litsenziya-AGPL--3.0-red?style=for-the-badge)

*Ushbu hujjat **Ahliddin 1.6 CS** brauzer FPS o‘yinining hozirgacha bajarilgan ishlari va yaqin kelajakdagi rejalari bilan tanishish uchun mo‘ljallangan.*

</div>

---

## 📋 Mundarija

- [📊 Umumiy ko‘rsatkichlar](#-umumiy-korsatkichlar)
- [✅ Hozirgacha bajarilgan ishlar](#-hozirgacha-bajarilgan-ishlar)
- [🚀 1-bosqich: Yaqin maqsadlar (Mobil, Skinlar va Optimizatsiya)](#-1-bosqich-yaqin-maqsadlar)
- [🏆 2-bosqich: Hamjamiyat, Yangi O‘zbekcha Xaritalar va Reyting](#-2-bosqich-hamjamiyat-yangi-ozbekcha-xaritalar-va-reyting)
- [🎙️ 3-bosqich: Ovozli Chat, Turnirlar va Kengayish](#️-3-bosqich-ovozli-chat-turnirlar-va-kengayish)
- [📌 Qanday hissa qo‘shish mumkin?](#-qanday-hissa-qoshish-mumkin)
- [👨‍💻 Muallif](#-muallif)

---

## 📊 Umumiy ko‘rsatkichlar

| Yo‘nalish | Joriy holat | Maqsad | Progress |
| :--- | :---: | :---: | :--- |
| **3D Dvigatel (Three.js / WebGL)** | Tayyor | Kengaytirilgan optimizatsiya | `██████████` **100%** |
| **Xaritalar (zonalar)** | 14 ta | 20+ ta (o‘zbekcha xaritalar bilan) | `███████░░░` **70%** |
| **Qurollar va granatalar** | 26 + 2 ta | Yangi skinlar va balansing | `█████████░` **90%** |
| **O‘zbekcha interfeys va hujjatlar** | Tayyor | To‘liq ovozli lokalizatsiya | `█████████░` **95%** |
| **Multiplayer (beta)** | Ishlamoqda | Barqaror serverlar + ovozli chat | `██████░░░░` **60%** |
| **Global reyting va turnirlar** | Flag orqali tayyorlangan | Jonli mavsumlar va turnirlar | `███░░░░░░░` **30%** |
| **Mobil versiya (sensorli)** | Beta holatida | Native darajasidagi qulaylik | `█████░░░░░` **50%** |

---

## ✅ Hozirgacha bajarilgan ishlar

O‘yin poydevori to‘liq qurildi va foydalanuvchilar brauzerda hech narsa o‘rnatmasdan o‘ynashlari mumkin:

### 🎮 O‘yin dvigateli va grafika
- [x] **Three.js (WebGL) asosidagi 3D dvigatel** — yorug‘lik, soyalar, tuman, otish chaqnashi va portlash effektlari bilan.
- [x] **Grafika sozlamalari** — *Past*, *O‘rtacha* va *Yuqori (oltin standart)* rejimlari hamda otish chaqnashini kamaytirish parametri.
- [x] **Kamera rejimlari** — 1-shaxs, 3-shaxs va yelka orqasidan qarash (`N`, `Shift + N`) hamda orbit rejimi (`Alt + Sichqoncha`).
- [x] **Yuklanish tizimi** — `THREE.LoadingManager` asosidagi progress ekrani va maslahatlar almashinuvi.
- [x] **Zaxira himoyasi** — WebGL xatolari va yuklanish qotishlarini aniqlovchi *watchdog* hamda anonim xato hisoboti (`/api/jserror`).

### 🗺️ Xaritalar, qurollar va rejimlar
- [x] **14 ta xarita (zona)** — *Uch hokimiyat maydoni*, *To‘polon hovuzi*, *24 soatlik Shifoxona*, *H do‘koni*, *Zening temir-tersak maydoni*, *Quebrada*, *Tomlar*, *Amazonkadagi to‘polon*, *Katta zina*, *Soy*, *To‘polon zapravkasi*, *To‘polon cho‘li*, *Bosib olingan shahar* va *Flavio operatsiyasi*.
- [x] **26+ qurollar arsenali** — 6 ta snayper, 7 ta avtomat/miltiq, 4 ta karabin/bullpup, 4 ta pulemyot/SMG, 1 ta drobovik, 3 ta to‘pponcha va 1 ta pichoq.
- [x] **Uloqtiriladigan vositalar** — Tutun granatasi (`4` / `G`, har raundda 5 ta) va Parchalanuvchi granata (`5`, har raundda 1 ta).
- [x] **E jamoasi × B jamoasi** — doimiy ikki tomonli qarshilik va o‘yin ichida tomonni almashtirish (`M`).
- [x] **O‘yin rejimlari** — **Olishuv / Deathmatch (Mata-Mata)**, **Bayroqni egallash (Capture the Flag)**, **Tomon almashish (Vira-Casaca)**, **Yovvoyi cho‘chqalar ovi** va **Kuzatib borish**.
- [x] **Aqlli botlar** — turli mahorat darajasiga ega tasodifiy botlar (0–7 ta jamoadosh va 1–8 ta dushman sozlanadi).

### 🌐 Multiplayer, interfeys va infratuzilma
- [x] **Multiplayer (beta)** — ochiq serverlar, hududiy ping tekshiruvi, parolli/parolsiz shaxsiy xonalar va `BR-7K3M` uslubidagi taklif kodlari.
- [x] **Xona va jamoa chati** — `Y` (xona) va `U` (jamoa) chatlari, foydalanuvchini bloklash, shikoyat qilish va qoidalar roziligi.
- [x] **To‘liq o‘zbekcha interfeys** — `index.astro`, `Layout.astro`, `/app` landing sahifasi, barcha menyular, jadvallar, tugmalar, xato xabarlari va `site.ts` / `jogo.ts` modullari to‘liq **"Ahliddin 1.6 CS"** brendiga va o‘zbek tiliga o‘girildi.
- [x] **3D personaj tanlash** — aylanuvchi model, emotsiyalar va `I` tugmasi bilan qurol skinini ko‘rish.
- [x] **O‘yinni yozib olish** — brauzerning o‘zidan o‘yin lahzalarini kliplar uchun yozib olish.
- [x] **SEO va arxitektura** — Astro, TypeScript, JSON-LD, OpenGraph, `hreflang="uz"`, Cloudflare Workers va yengil `/app` WebView kirish sahifasi.
- [x] **Mahalliy statistika** — brauzer xotirasida saqlanadigan natijalar va `Tab` hisob jadvali.

---

## 🚀 1-bosqich: Yaqin maqsadlar

> 🎯 **Fokus:** Mobil o‘yinchilar tajribasini keskin yaxshilash, qurollarga yangi skinlar qo‘shish va FPS unumdorligini oshirish.

| Vazifa | Yo‘nalish | Ustuvorlik | Holat |
| :--- | :--- | :---: | :---: |
| Sensorli joystiklar va tugmalarni foydalanuvchi xohishiga ko‘ra surish/o‘lchamini o‘zgartirish | 📱 Mobil | 🔴 Yuqori | Rejalashtirilgan |
| Kuchsiz telefonlar uchun «Ultra-yengil» grafika va teksturalarni dinamik siqish | ⚡ Optimizatsiya | 🔴 Yuqori | Rejalashtirilgan |
| Avtomatik otish (Auto-fire) va mobil nishon yordamchisini (sozlanadigan) qo‘shish | 📱 Mobil | 🟡 O‘rta | Rejalashtirilgan |
| AWP, AK-47, M4A1, Deagle va Pichoq uchun yangi noyob **qurol skinlari** to‘plami | 🎨 Vizual | 🔴 Yuqori | Rejalashtirilgan |
| Qurol ovozlari, qadam tovushlari va o‘zbekcha radio iboralarini boyitish | 🔊 Audio | 🟡 O‘rta | Rejalashtirilgan |
| Xona yaratishda o‘zbekcha taklif kodlari va tez ulashish (Telegram / WhatsApp) kartalari | 🌐 Multiplayer | 🟡 O‘rta | Rejalashtirilgan |

### 1-bosqich nazorat ro‘yxati
- [ ] Telefon uchun moslashtirilgan **HUD muharriri** (tugmalarni joylashtirish va shaffofligini sozlash).
- [ ] Boshlang‘ich yuklanish hajmini kamida **25–30%** ga qisqartirish (lazy-loading va GLB siqish).
- [ ] **15+ ta yangi qurol skinlari** (Oltin, Neon, Cho‘l kamuflyaji, Milliy naqshli va boshqa kolleksiyalar).
- [ ] Pichoq va to‘pponchalar uchun yangi inspeksiya (`I`) animatsiyalari.
- [ ] Har bir xarita uchun minimap/radar aniqligini oshirish.
- [ ] `localStorage` sozlamalarini eksport/import qilish imkoniyati.

---

## 🏆 2-bosqich: Hamjamiyat, Yangi O‘zbekcha Xaritalar va Reyting

> 🎯 **Fokus:** O‘zbekcha ruhdagi yangi xaritalarni yaratish, global reytingni qayta ishga tushirish va o‘yinchilar hamjamiyatini kuchaytirish.

| Vazifa | Yo‘nalish | Ustuvorlik | Holat |
| :--- | :--- | :---: | :---: |
| **Registon maydoni** (Samarqand uslubidagi keng snayper va taktika arenasi) | 🗺️ Yangi xarita | 🔴 Yuqori | G‘oya bosqichida |
| **Chorsu bozori** (tor rastalar, soyabonlar va yaqin janglar uchun CTF xaritasi) | 🗺️ Yangi xarita | 🔴 Yuqori | G‘oya bosqichida |
| **Toshkent metrosi** (yerosti perronlari, vagonlar va ikki qavatli o‘tishlar) | 🗺️ Yangi xarita | 🟡 O‘rta | G‘oya bosqichida |
| Global reyting jadvalini (`RANKING_ON = true`) qayta yoqish va mavsumiy ball tizimi | 🏆 Reyting | 🔴 Yuqori | Tayyorgarlikda |
| Do‘stlar ro‘yxati, klan yaratish va klanlar o‘rtasidagi 5v5 uchrashuvlar | 👥 Hamjamiyat | 🟡 O‘rta | Rejalashtirilgan |
| Kunlik va haftalik vazifalar (Quests) — skin va tangalar yutish tizimi | 🎮 Gameplay | 🟢 Oddiy | Rejalashtirilgan |

### 2-bosqich nazorat ro‘yxati
- [ ] Kamida **3 ta yangi o‘zbekcha xarita** (*Registon*, *Chorsu*, *Metro*) 3D modellari va muvozanati.
- [ ] **Global reyting jadvali**: `/ranking` va `/u/<id>/<nick>` profillarini xavfsiz ID asosida ishga tushirish.
- [ ] O‘yinchi profiliga **daraja (Level), XP, yutuqlar (Achievements)** va statistika grafiklari qo‘shish.
- [ ] **Klanlar tizimi**: klan tegi, emblemasi va do‘stlar bilan jamoaviy kirish.
- [ ] Mavsumiy mukofotlar (Top-10, Top-50 va eng faol o‘yinchilar uchun maxsus skinlar).
- [ ] **Anti-cheat** tekshiruvlarini server tomonida kuchaytirish (g‘ayritabiiy tezlik va nishonni aniqlash).

---

## 🎙️ 3-bosqich: Ovozli Chat, Turnirlar va Kengayish

> 🎯 **Fokus:** Real vaqtli jamoaviy aloqa, rasmiy turnirlar, kuzatuvchi rejimi va professional kibersport imkoniyatlari.

| Vazifa | Yo‘nalish | Ustuvorlik | Holat |
| :--- | :--- | :---: | :---: |
| WebRTC asosidagi **ovozli chat** (Push-to-Talk, jamoa va xona kanallari) | 🎙️ Aloqa | 🔴 Yuqori | Rejalashtirilgan |
| Rasmiy **onlayn turnirlar** (1v1 AWP, 2v2 Wingman va 5v5 jamoaviy chempionatlar) | 🏆 Turnirlar | 🔴 Yuqori | Rejalashtirilgan |
| **Kuzatuvchi (Spectator) rejimi** va o‘yin takrorlarini (Replay) ko‘rish | 🎥 E-sport | 🟡 O‘rta | Rejalashtirilgan |
| O‘yinchilar uchun **xarita muharriri** (yoki hamjamiyat xaritalarini qabul qilish) | 🛠️ Kontent | 🟢 Oddiy | Uzoq muddatli |
| Yangi klassik rejim: **Bomba o‘rnatish / zararsizlantirish (Defuse)** | 🎮 Gameplay | 🟡 O‘rta | Rejalashtirilgan |
| Alohida PWA o‘rnatish va oflayn mashg‘ulot (botlar bilan) imkoniyati | 📱 Platforma | 🟡 O‘rta | Rejalashtirilgan |

### 3-bosqich nazorat ro‘yxati
- [ ] **Ovozli chat**: shovqinni pasaytirish, alohida o‘yinchini ovozsiz qilish (*mute*) va moderatsiya tugmalari.
- [ ] **Turnir jadvali (Bracket)**: jamoalarni ro‘yxatdan o‘tkazish, avtomatik natija qayd etish va sovrinli mavsumlar.
- [ ] **Bomba rejimi (A / B nuqtalar)** va klassik iqtisodiyot (raund bo‘yicha qurol sotib olish).
- [ ] **Spectator rejimi**: jonli turnir efirlari uchun qulay kamera boshqaruvi.
- [ ] Hamjamiyat tomonidan yasalgan xaritalarni tekshirish va rasmiy ro‘yxatga qo‘shish jarayoni.
- [ ] Qo‘shimcha hududiy server tugunlari (Markaziy Osiyo / Yevropa pingini yanada tushirish).

---

## 📌 Qanday hissa qo‘shish mumkin?

Sizning g‘oyalaringiz va takliflaringiz **Ahliddin 1.6 CS** loyihasini yanada yaxshilashga yordam beradi:

1. **Yangi g‘oya taklif qilish:** GitHub’dagi **Issues** bo‘limida taklifingizni yozing.
2. **Xarita yoki skin yaratish:** 3D model, tekstura yoki dizayn g‘oyalaringiz bilan **Pull Request** yuboring.
3. **Xatolarni bildirish:** O‘yin ichidagi *Fikr-mulohaza* bo‘limi yoki GitHub orqali xabar bering.

> ⚠️ **Eslatma:** Ushbu reja jonli hujjat hisoblanadi — muddatlar, ustuvorliklar va funksiyalar hamjamiyat fikrlari hamda texnik imkoniyatlarga qarab yangilanib boriladi.

---

## 👨‍💻 Muallif

| Ma’lumot | Tafsilot |
| :--- | :--- |
| **Loyiha** | **Ahliddin 1.6 CS** |
| **Muallif** | **Ahliddin** (*"Yosh Ijodkor"*) |
| **GitHub** | [github.com/jamilabobokalonova401-dot](https://github.com/jamilabobokalonova401-dot) |
| **Litsenziya** | AGPL-3.0 |

<div align="center">

⭐ *Loyihaning rivojlanishini qo‘llab-quvvatlash uchun GitHub’da **Star** bosishni unutmang!*

</div>