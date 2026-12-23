<div align="center">

# 🛡️ Ahliddin 1.6 CS — Xavfsizlik Siyosati (SECURITY)

### Xavfsizlik zaifliklari, chitlar haqida xabar berish va adolatli o‘yin qoidalari

![Xavfsizlik](https://img.shields.io/badge/Xavfsizlik-Faol%20nazoratda-46e08a?style=for-the-badge)
![Fair Play](https://img.shields.io/badge/Fair%20Play-Chitlar%20taqiqlangan-e03232?style=for-the-badge)
![Litsenziya](https://img.shields.io/badge/Litsenziya-AGPL--3.0-red?style=for-the-badge)

***Ahliddin 1.6 CS** loyihasida o‘yinchilar xavfsizligi, maxfiyligi va halol raqobat eng muhim ustuvorliklardir.*

</div>

---

## 📋 Mundarija

- [📦 Qo‘llab-quvvatlanadigan versiyalar](#-qollab-quvvatlanadigan-versiyalar)
- [🚨 Xato, chit yoki zaiflik haqida xabar berish](#-xato-chit-yoki-zaiflik-haqida-xabar-berish)
- [⏱️ Ko‘rib chiqish va javob berish muddatlari](#️-korib-chiqish-va-javob-berish-muddatlari)
- [🔒 O‘yinchilar ma’lumotlari xavfsizligi va maxfiylik](#-oyinchilar-malumotlari-xavfsizligi-va-maxfiylik)
- [⚖️ Adolatli o‘yin (Fair Play) qoidalari](#️-adolatli-oyin-fair-play-qoidalari)
- [🚫 Taqiqlangan harakatlar va jazo choralari](#-taqiqlangan-harakatlar-va-jazo-choralari)
- [✅ Mas’uliyatli tadqiqotchilar uchun ko‘rsatmalar](#-masuliyatli-tadqiqotchilar-uchun-korsatmalar)
- [👨‍💻 Muallif va aloqa](#-muallif-va-aloqa)

---

## 📦 Qo‘llab-quvvatlanadigan versiyalar

Quyidagi jadvalda qaysi versiyalar uchun xavfsizlik yangilanishlari va xato tuzatishlari chiqarilishi ko‘rsatilgan:

| Versiya / Tarmoq | Holat | Xavfsizlik yangilanishlari | Izoh |
| :--- | :---: | :---: | :--- |
| **Oxirgi asosiy versiya (`main`)** | ✅ Faol | ✅ Ha | Barcha yangi xavfsizlik va barqarorlik tuzatishlari shu yerga chiqariladi. |
| **Multiplayer Beta** | ✅ Faol | ✅ Ha | Server, xona kodi, chat va anti-cheat yangilanishlari doimiy qo‘llab-quvvatlanadi. |
| **Oldingi relizlar / eskirgan taglar** | ⚠️ Cheklangan | ❌ Yo‘q | Eng so‘nggi versiyaga yangilash tavsiya etiladi. |
| **Uchinchi tomon nusxalari (forklar)** | ❌ Qo‘llab-quvvatlanmaydi | ❌ Yo‘q | Rasmiy bo‘lmagan nusxalar xavfsizligi uchun muallif javobgar emas. |

> 💡 **Tavsiya:** Loyihani o‘z serveringizda ishlatayotgan bo‘lsangiz, har doim eng so‘nggi `main` versiyasini ishlating va bog‘liqliklarni (`npm audit`) muntazam tekshiring.

---

## 🚨 Xato, chit yoki zaiflik haqida xabar berish

Agar **Ahliddin 1.6 CS** o‘yinida:
- 🔐 **Xavfsizlik zaifligi** (XSS, CSRF, API xatosi, serverni qulatish, ruxsatsiz kirish);
- 🕵️ **Chit / eksploit** (aimbot, wallhack, speedhack, o‘q yoki jonni soxtalashtirish, devordan otish bugi);
- 🐞 **Kritik texnik xato** (o‘yinni to‘liq to‘xtatib qo‘yadigan crash yoki ma’lumot yo‘qolishi);
- 💬 **Chat qoidabuzarligi** (ta’qib, spam, haqorat yoki shaxsiy ma’lumotlarni tarqatish)

kabi holatlarga duch kelsangiz, iltimos, quyidagi tartibda xabar bering:

### 1. Xavfsizlik zaifliklari (Ommaviy joyda e’lon QILMANG!)
Kritik xavfsizlik zaifliklari va ishlaydigan chit/eksploit usullarini **ochiq Issues, chat yoki ijtimoiy tarmoqlarda oshkor qilmang**. Bu boshqa o‘yinchilarga zarar yetkazishi mumkin.

Xabar berish usullari:
1. **GitHub Security Advisories** *(eng afzal usul)* — repozitoriyning **Security → Report a vulnerability** bo‘limi orqali shaxsiy hisobot yuboring.
2. **Muallif GitHub profili orqali bog‘lanish** — [github.com/jamilabobokalonova401-dot](https://github.com/jamilabobokalonova401-dot).
3. **O‘yin ichidagi Fikr-mulohaza bo‘limi** — `XATO` toifasini tanlab, tafsilotlarni yuboring (maxfiy ma’lumotlar yoki parollarni yozmang).

### 2. Oddiy xato (bug) va chit haqida xabar berish
- Xavfsizlik xavfi bo‘lmagan oddiy vizual yoki gameplay xatolarini GitHub **Issues** bo‘limida ochiq yozishingiz mumkin.
- Multiplayer chati ichidagi qoidabuzarlar uchun xabar ustiga bosib **SHIKOYAT QILISH** va **BLOKLASH** tugmalaridan foydalaning.

### 📝 Samarali hisobot shabloni

Muammoni tezroq tuzatishimiz uchun imkon qadar quyidagi ma’lumotlarni kiriting:

```markdown
### Hisobot turi
[ ] Xavfsizlik zaifligi   [ ] Chit / Eksploit   [ ] Kritik xato (bug)   [ ] Chat qoidabuzarligi

### Qisqacha tavsif
Muammo nima ekanligini qisqa tushuntiring.

### Qayta hosil qilish qadamlari (Steps to Reproduce)
1. ...
2. ...
3. ...

### Kutilgan va haqiqiy natija
- Kutilgan natija: ...
- Haqiqiy natija: ...

### Muhit ma’lumotlari
- Qurilma / OT: (masalan: Windows 11, Android 14, iOS)
- Brauzer: (masalan: Chrome 12x, Safari)
- Xarita / Rejim: (masalan: Uch hokimiyat maydoni, CTF)
- Xato kodi (agar `#launch-error` da chiqqan bo‘lsa): ...

### Dalillar
Skrinshot, qisqa video yoki konsol xabari (shaxsiy ma’lumotlarsiz).
```

---

## ⏱️ Ko‘rib chiqish va javob berish muddatlari

Har bir hisobot jiddiy qabul qilinadi va quyidagi maqsadli muddatlarda ko‘rib chiqiladi:

| Bosqich | Kritik zaifliklar | O‘rta / Past darajali | Chit / Eksploit |
| :--- | :---: | :---: | :---: |
| **Qabul qilinganini tasdiqlash** | 24–48 soat ichida | 3–5 kun ichida | 2–3 kun ichida |
| **Dastlabki texnik tahlil** | 3 kun ichida | 7 kun ichida | 5 kun ichida |
| **Tuzatish (patch) chiqarish** | Imkon qadar tez (7 kun ichida) | Keyingi yangilanishda | Ustuvor tartibda |

---

## 🔒 O‘yinchilar ma’lumotlari xavfsizligi va maxfiylik

**Ahliddin 1.6 CS** «minimal ma’lumot yig‘ish» tamoyili asosida ishlaydi:

- 🔑 **Ro‘yxatdan o‘tish majburiy emas:** O‘yinni boshlash uchun parol, telefon raqami yoki bank kartasi talab qilinmaydi.
- 💾 **Mahalliy saqlash (`localStorage`):** Sozlamalaringiz, til tanlovingiz (`cs_lang`), anonim sessiya identifikatoringiz (`cs_anon`) va mahalliy o‘yin statistikangiz faqat o‘z brauzeringizda saqlanadi.
- 🛠️ **Anonim xato hisobotlari (`/api/jserror`):** Xato yuz berganda faqat texnik ma’lumot (xato matni, brauzer/stack, xarita va rejim nomi, oxirgi bosilgan tugma ID lari) yuboriladi. **Foydalanuvchi yozgan matnlar yoki parollar hech qachon yig‘ilmaydi.**
- 💬 **Chat va shikoyatlar:** Chatda shikoyat yuborilganda, moderatsiya maqsadida faqat shikoyat qilingan xabar va anonim identifikator **90 kun** davomida saqlanadi, so‘ngra o‘chiriladi.
- 📧 **Fikr-mulohaza formasi:** Email manzili faqat ixtiyoriy fikr-mulohaza yuborilganda olinadi va uchinchi shaxslarga berilmaydi.
- 🌐 **Xavfsiz ulanish:** Barcha multiplayer va API so‘rovlari HTTPS / WSS shifrlangan kanallari orqali ishlashi shart.
- 🚫 **API kalitlar va maxfiy ma’lumotlar:** Repozitoriy kodida hech qanday shaxsiy token, parol yoki maxfiy kalitlar saqlanmaydi; ular faqat server muhit o‘zgaruvchilari (`env`) orqali boshqariladi.

> 📌 O‘yinchilar istalgan paytda brauzer xotirasini tozalash orqali mahalliy ma’lumotlarini o‘chirib tashlashlari mumkin.

---

## ⚖️ Adolatli o‘yin (Fair Play) qoidalari

Barcha o‘yinchilar teng va yoqimli muhitda bellashishlari uchun quyidagi **Fair Play** qoidalari amal qiladi:

1. **Halol mahorat:** G‘alaba faqat o‘yinchining o‘z reaksiyasi, strategiyasi va jamoaviy hamkorligi bilan qo‘lga kiritilishi kerak.
2. **O‘zaro hurmat:** Chat, nik va ovozli radio buyruqlarida boshqa o‘yinchilarga hurmat bilan munosabatda bo‘ling.
3. **Jamoaviy mas’uliyat:** O‘yinni ataylab buzish, jamoadoshlarga xalaqit berish yoki dushman bilan til biriktirish taqiqlanadi.
4. **Maxfiylikni asrash:** O‘zingizning va boshqalarning shaxsiy ma’lumotlarini (telefon, manzil, parol) chatda hech qachon yozmang.

---

## 🚫 Taqiqlangan harakatlar va jazo choralari

Quyidagi harakatlar qat’iyan man etiladi:

| Qoidabuzarlik | Misollar | Mumkin bo‘lgan chora |
| :--- | :--- | :--- |
| **Chit va uchinchi tomon dasturlari** | Aimbot, Wallhack, ESP, Speedhack, No-recoil skriptlar, brauzer konsoli orqali xotirani buzish | Ogohlantirish / Xonadan chetlatish / Reytingdan o‘chirish va bloklash |
| **Eksploitlardan foydalanish** | Xarita chegarasidan chiqish, devor ortidan ko‘rinmas o‘q otish, ball/o‘qni sun’iy ko‘paytirish | Hisob/natijalarni bekor qilish va bloklash |
| **Tarmoq hujumlari** | DDoS, xonalarni botlar bilan to‘ldirish, `/api/*` endpointlariga spam so‘rovlar yuborish | IP/sessiya blokirovkasi |
| **Chat qoidabuzarligi** | Haqorat, nafrat nutqi, tahdid, spam, reklama yoki shaxsiy ma’lumotlarni tarqatish (*doxxing*) | O‘yinchini bloklash, chatdan chetlatish |
| **Soxtalashtirish** | Muallif yoki moderator nomidan foydalanib boshqalarni aldash | Doimiy bloklash |

> ✅ **Eslatma:** Agar siz xato yoki zaiflikni qasddan ishlatmasdan, uni yaxshi niyat bilan muallifga xabar qilsangiz, bu qoidabuzarlik hisoblanmaydi — aksincha, loyihaga katta yordam sifatida qadrlanadi!

---

## ✅ Mas’uliyatli tadqiqotchilar uchun ko‘rsatmalar

Xavfsizlikni tekshirayotgan tadqiqotchilardan quyidagilarga rioya qilishlari so‘raladi:

- **Qiling:**
  - Faqat o‘zingizning lokal nusxangizda yoki alohida shaxsiy test xonasida tekshiring.
  - Topilgan zaiflikni minimal zarar bilan isbotlang (*Proof of Concept*).
  - Tuzatish chiqarilishi uchun muallifga yetarli vaqt bering.
- **Qilmang:**
  - Boshqa o‘yinchilarning o‘yinini buzish, xonalarni qulatish yoki DDoS hujumlar o‘tkazish.
  - Boshqa foydalanuvchilarning ma’lumotlarini o‘qish, o‘zgartirish yoki o‘chirish.
  - Zaiflikni tuzatilmasdan turib ommaviy e’lon qilish.

---

## 👨‍💻 Muallif va aloqa

| Ma’lumot | Tafsilot |
| :--- | :--- |
| **Loyiha** | **Ahliddin 1.6 CS** |
| **Muallif** | **Ahliddin** (*"Yosh Ijodkor"*) |
| **GitHub** | [github.com/jamilabobokalonova401-dot](https://github.com/jamilabobokalonova401-dot) |
| **Xavfsizlik hisoboti** | GitHub → *Security* → *Report a vulnerability* |
| **Litsenziya** | AGPL-3.0 |

<div align="center">

🤝 ***Ahliddin 1.6 CS** loyihasini xavfsiz va halol saqlashda yordam berganingiz uchun rahmat!*

</div>