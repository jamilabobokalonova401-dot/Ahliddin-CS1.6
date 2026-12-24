// Sayt uchun o‘yin kontenti MA’LUMOT (DATA) ko‘rinishida.
//
// NEGA BU FAYL MAVJUD VA HAQIQAT MANBASI QAYERDA
// /armas, /mapas va /personagens sahifalari arzon organik SEO beradi: odamlar
// nomi bo‘yicha qidiradigan real matnlar ("ferro velho xaritasi", "AWP",
// "personajlar"). Lekin sayt Astro/SSR, o‘yin esa `three` ni import qiladigan
// oddiy ES modullardan iborat — server build’iga butun Three.js ni tortmasdan
// bu yerdan public/js/game.js ni import qilishning imkoni yo‘q.
//
// HAQIQAT MANBASI hamon o‘yinning o‘zi; tahririy katalog esa offline yaratiladi.
// SSR faqat statik `catalog.generated.ts` modulini import qiladi, hech qachon fayl tizimini emas.
//
//   WEAPONS       <- public/js/game.js, WEAPONS obyekti (dmg/mag/reserve/rate)
//   MAPAS       <- public/js/maps.js, MAPS obyekti
//   CHARACTERS <- scripts/site-catalog.mjs <- public/js/characters.js
//
// Xaritalar hozircha ekvivalent generatorga ega bo‘lmagani uchun shu faylda qolgan.
// 2026-08-05 da qayta tekshirilgan — MAPAS ro‘yxati sonda bir-birini yopib ketgan
// IKKITA sababga ko‘ra noto‘g‘ri edi va shuning uchun hech kim sezmagan:
//   · `praca_old` ("Maydon (klassik)") registrdan CHIQARILGAN (`public/js/maps.js:11-20`,
//     loyiha egasining aniq talabi: "klassik maydonni o‘chirib tashlaymiz"; `map.js` ham
//     birga o‘chirilgan). U esa bu yerda, /mapas, llms.txt va JSON-LD da qolib ketgan edi;
//   · `quebrada` ("Quebrada (Raqs ko‘chasi)") QO‘SHILGAN (`maps.js:35`), lekin saytning
//     hech qayerida ko‘rsatilmagan edi.
// Bitta xarita kam, bitta xarita ko‘p: jami soni 5 ligicha qolib, matn noto‘g‘ri ma’lumot beravergan.
// Shuning oqibatida sukut bo‘yicha rejim ham xato edi.
// loja_h, ferro_velho va quebrada da `ctfMode: true` bo‘lgani uchun hozir
// 2 ta arena raundlarda va 3 tasi CTF da — sahifalar esa "uchta raundda va ikkita CTF da" deb yozgan edi.

export interface Arma {
  id: string; nome: string; curto: string; classe: string;
  dano: number; pente: number; reserva: number; cadencia: number; nota: string;
}

/** 26 ta qurol — `dano` bitta o‘qqa to‘g‘ri keladi; M3 14 zarardan 9 ta sochma o‘q otadi. */
export const WEAPONS: Arma[] = [
  { id: 'awp', nome: 'AWP "HAL QILUVCHI"', curto: 'AWP', classe: 'Snayper', dano: 400, pente: 5, reserva: 25, cadencia: 1.7, nota: 'Tananing istalgan joyiga bitta o‘q bilan o‘ldiradi. Arenani belgilaydigan qurol — yugurib otadiganlarni esa eng qattiq jazolaydi.' },
  { id: 'mosin', nome: 'MOSIN "RUS BUVISI"', curto: 'MOSIN', classe: 'Snayper', dano: 120, pente: 5, reserva: 25, cadencia: 1.5, nota: 'Zatvor sekin, zarari shafqatsiz. AWP dan kamroq kechiradi va cho‘kkalab otishni ko‘proq mukofotlaydi.' },
  { id: 'rem700', nome: 'REM 700 "OVCHI"', curto: 'REM', classe: 'Snayper', dano: 130, pente: 5, reserva: 25, cadencia: 1.5, nota: 'Mosinning fuqarolik varianti: xuddi shu ritm, zarari biroz ko‘proq.' },
  { id: 'svd', nome: 'SVD "AROQ"', curto: 'SVD', classe: 'Yarim avtomatik snayper', dano: 62, pente: 10, reserva: 40, cadencia: 0.28, nota: 'Yarim avtomatik: ikki o‘q yiqitadi va ular orasida nishonni yo‘qotmaysiz.' },
  { id: 'g3sg1', nome: 'G3SG1 "FRITS"', curto: 'G3SG1', classe: 'Yarim avtomatik snayper', dano: 55, pente: 20, reserva: 60, cadencia: 0.22, nota: 'Yarim avtomatik snayperda 20 talik magazin. Uzoq burchakni yolg‘iz ushlaydiganlar tanlovi.' },
  { id: 'sks', nome: 'SKS "MILITSIYA"', curto: 'SKS', classe: 'Yarim avtomatik snayper', dano: 48, pente: 10, reserva: 50, cadencia: 0.18, nota: 'Yarim avtomatiklarning eng tezi. Shoshilib ikkinchi o‘qni tekkiza olganlarni mukofotlaydi.' },
  { id: 'ak', nome: 'AK-47 "QOZIQQOQAR"', curto: 'AK', classe: 'Avtomat', dano: 36, pente: 30, reserva: 90, cadencia: 0.1, nota: 'Tanaga 3 ta o‘q bilan o‘ldiradi. Avtomatlarning oltin standarti: yuqori zarar, halol tepish.' },
  { id: 'akm', nome: 'AKM "KAMPIRNING KALASHI"', curto: 'AKM', classe: 'Avtomat', dano: 34, pente: 30, reserva: 90, cadencia: 0.105, nota: 'AK ga qaraganda otish tezligi biroz sekinroq, bitta o‘q zarari esa yaqin.' },
  { id: 'm4', nome: 'M4A1 "NOZIKLIK"', curto: 'M4', classe: 'Avtomat', dano: 31, pente: 30, reserva: 90, cadencia: 0.09, nota: 'AK dan tezroq va barqarorroq, buning evaziga o‘q zarari kamroq.' },
  { id: 'g3', nome: 'HK G3 "FRITS"', curto: 'G3', classe: 'Jangovar miltiq', dano: 37, pente: 20, reserva: 80, cadencia: 0.11, nota: 'Magazin qisqa, zarbasi og‘riqli. O‘qlarni sanab otadiganlarning miltig‘i.' },
  { id: 'md97', nome: 'MD97 "VATAN MILTIG‘I"', curto: 'MD97', classe: 'Jangovar miltiq', dano: 38, pente: 20, reserva: 80, cadencia: 0.12, nota: 'Arsenaldagi Braziliya miltig‘i. O‘q zarari yuqori va magazini qisqa.' },
  { id: 'm400', nome: 'M400 "ANIQ NISHON"', curto: 'M400', classe: 'Jangovar miltiq', dano: 40, pente: 20, reserva: 80, cadencia: 0.11, nota: 'Jangovar miltiq zarari va M4 barqarorligi birlashgan.' },
  { id: 'scar', nome: 'SCAR "TAQLIDCHI"', curto: 'SCAR', classe: 'Jangovar miltiq', dano: 37, pente: 20, reserva: 80, cadencia: 0.11, nota: 'Haddan tashqari muvozanatli — yaxshi va yomon ma’noda eng kam hayratga soladigan qurol.' },
  { id: 'm92', nome: 'ZASTAVA M92 "YUGOSLAV"', curto: 'M92', classe: 'Karabin', dano: 32, pente: 30, reserva: 90, cadencia: 0.1, nota: 'Qisqartirilgan AK. Kalta, ekranda salmoqli va yo‘laklarda qulay.' },
  { id: 'tavor', nome: 'TAVOR "QISQACHA"', curto: 'TAVOR', classe: 'Bullpup', dano: 32, pente: 30, reserva: 90, cadencia: 0.09, nota: 'Bullpup: SMG tanasida avtomat stvoli. Tor joylarda juda yaxshi.' },
  { id: 'famas', nome: 'FAMAS "BAGET"', curto: 'FAMAS', classe: 'Bullpup', dano: 29, pente: 25, reserva: 90, cadencia: 0.075, nota: 'Otish tezligi juda yuqori va magazini qisqa. Ocheredni boshqara olgan kam xato qiladi.' },
  { id: 'carbine', nome: 'KARABIN "DEHQON GAP"', curto: 'CARB', classe: 'Richagli karabin', dano: 42, pente: 10, reserva: 40, cadencia: 0.5, nota: 'Richag sekin, zarar baland. O‘yindagi eng qishloqcha va zavqli qurol.' },
  { id: 'lmg', nome: 'PULEMYOT "OG‘IR TO‘POLON"', curto: 'LMG', classe: 'Pulemyot', dano: 31, pente: 100, reserva: 200, cadencia: 0.085, nota: 'Qayta o‘qlamasdan 100 ta o‘q. Agar og‘irligiga chidasangiz, butun yo‘lakni yopadi.' },
  { id: 'mp5', nome: 'MP5 "SUPURGI"', curto: 'MP5', classe: 'SMG', dano: 26, pente: 30, reserva: 120, cadencia: 0.075, nota: 'Namuna SMG: oldindan aytib bo‘ladigan, aniq va ortiqcha injiqliksiz.' },
  { id: 'uzi', nome: 'UZI "TAQ-TAQ-TAQ"', curto: 'UZI', classe: 'SMG', dano: 25, pente: 25, reserva: 100, cadencia: 0.07, nota: 'Magazinni 1,7 soniyada bo‘shatadi. Yaqinda ishlaydi, uzoqda esa mushakbozlik.' },
  { id: 'p90', nome: 'P90 "SHIPPAK"', curto: 'P90', classe: 'SMG', dano: 23, pente: 50, reserva: 100, cadencia: 0.065, nota: '50 ta o‘q va arsenaldagi eng yuqori otish tezligi. Buning narxi — bitta o‘qning kichik zarari.' },
  { id: 'shotgun', nome: 'M3 "QURUQ GAP"', curto: 'M3', classe: 'Drobovik', dano: 14, pente: 7, reserva: 32, cadencia: 0.9, nota: 'Har otishda 14 zarardan 9 ta sochma: hammasi tegsa 126 zarar. Lekin hammasi hech qachon tegmaydi.' },
  { id: 'deagle', nome: 'DEAGLE "BOLG‘A"', curto: 'DE', classe: 'To‘pponcha', dano: 53, pente: 7, reserva: 35, cadencia: 0.28, nota: '2 ta o‘q bilan o‘ldiradigan to‘pponcha. Boshga tekkan o‘q raundni hal qiladi.' },
  { id: 'revolver38', nome: 'REVOLVER .38 "MOMAQALDIROQ"', curto: '.38', classe: 'To‘pponcha', dano: 46, pente: 6, reserva: 24, cadencia: 0.36, nota: 'Oltita o‘q, baland ovoz va hech qanday shoshilish yo‘q.' },
  { id: 'pistol', nome: 'PT-38 "HUSHTAK"', curto: 'PT-38', classe: 'To‘pponcha', dano: 34, pente: 12, reserva: 48, cadencia: 0.24, nota: 'Asosiy zaxira qurol. 3 ta o‘q bilan o‘ldiradi va asosiy qurol tugaganda qiyin vaziyatdan olib chiqadi.' },
  { id: 'knife', nome: 'PICHOQ "QURUQ GAP"', curto: 'PICHOQ', classe: 'Yaqin jang', dano: 55, pente: 0, reserva: 0, cadencia: 0.55, nota: 'Masofasi 2,4 m. Qo‘lingizda bo‘lsa tezroq yurasiz — va raqibni ko‘proq izza qilasiz.' },
];

export interface Arremesso {
  id: string; nome: string; classe: string; tecla: string;
  /** Har bir raund boshida o‘yinchiga nechtadan beriladi. */
  quantidade: number;
  /** Uloqtirilganidan portlashigacha bo‘lgan soniyalar. */
  fusivel: number;
  /** Ta’sir radiusi metrda — parchalanuvchi granatada zarar, tutunda bulut. */
  raio: number;
  efeito: string; nota: string;
}

/* IKKITA ULOQTIRILADIGAN VOSITA — va nega ular `WEAPONS` ro‘yxatiga kiritilmagan.
 *
 * O‘yinda granata va tutun doim bo‘lgan (`_spawnGrenade`, `_explodeFrag`,
 * `_updateGrenades` — `public/js/game.js`) va HUD ularni har bir o‘yinda ko‘rsatadi
 * ("💨 5  🧨 1", `#smoke-count`, `src/pages/index.astro`). /armas esa 26 ta o‘qotar qurolni
 * sanab, uloqtiriladigan ikkitasini chetda qoldirgan — sahifa "butun arsenal"ni va’da qilib,
 * uning bir qismini bergan edi.
 *
 * Ular ataylab ALOHIDA massivda turadi. `WEAPONS.length` — sarlavha, meta description,
 * kicker, JSON-LD va mashina ko‘zgularidagi "26" sonining manbasi; bu ikkitasini
 * `WEAPONS` ichiga qo‘shsak, hamma joyda "28 ta qurol"ga aylanib, tutunni ham o‘qotar qurol
 * sifatida sanar edi — ustiga-ustak jadval ustunlarini ham buzar edi (granatada magazin,
 * zaxira va otish tezligi yo‘q). Ular boshqa narsalar, shuning uchun ro‘yxatlar ham alohida.
 *
 * Quyidagi HAR BIR raqam fayl:qator bo‘yicha to‘g‘ridan-to‘g‘ri dvigatel kodidan olingan. Bu yerda taxmin yo‘q. */
export const ARREMESSO: Arremesso[] = [
  {
    id: 'smoke', nome: 'TUTUN GRANATASI', classe: 'Uloqtiriladigan', tecla: '4 (yoki G)',
    // quantidade  game.js:2174  har raundda `this.player.smokes = 5`
    // fusível     game.js:3752  `fuse: kind === 'frag' ? 1.5 : 2.2`
    // raio        game.js:3828 (`const R = 2.6`) + 3843 (`radius: R + 1.4`) = 4,0 m to‘sish radiusi
    // duração     game.js:3843  `dur: 13`
    // tecla       game.js:1986 (`Digit4`) va 1988 (`KeyG`, eski tezkor tugma)
    quantidade: 5, fusivel: 2.2, raio: 4.0,
    efeito: '13 soniya davomida ko‘rish chizig‘ini to‘sadigan bulut',
    nota: 'Har raundda beshta — yetarli darajada beriladi. Snayper burchagini kesadi, o‘tish yo‘lini yopadi '
      + 'va CTF da bayroqni berkitadi. Bulut rangi xarita osmonining 0,75 ga ko‘paytirilgan qiymatiga teng, '
      + 'shuning uchun ekranni hech qachon oppoq qilib yubormaydi.',
  },
  {
    id: 'frag', nome: 'PARCHALANUVCHI GRANATA', classe: 'Uloqtiriladigan', tecla: '5',
    // quantidade  game.js:2174  har raundda `this.player.frags = 1`
    // fusível     game.js:3752  `fuse: kind === 'frag' ? 1.5 : 2.2`
    // raio/dano   game.js:3775 (`const R = 6.5`) va 3785 (`Math.round(95 * (1 - d / R))`)
    // só inimigo  game.js:3781  `if (!c.alive || c.team === team) continue`
    // tecla       game.js:1987  `Digit5`
    quantidade: 1, fusivel: 1.5, raio: 6.5,
    efeito: 'Markazda 95 gacha zarar, chetga qarab nolga tushadi',
    nota: 'Har raundda BITTA. Zarar masofa bilan chiziqli kamayadi: ustida 95, radius yarmida ~47, '
      + 'chetida nol. O‘z jamoasiga tegmaydi va qisqa fitil (1,5 s) tufayli deyarli tushgan joyida '
      + 'portlaydi — uni uzoqqa otish emas, pana ortidan oshirib tashlash ma’qul.',
  },
];

export interface Mapa {
  id: string; nome: string; modo: string; resumo: string; detalhe: string;
  /** O‘yin registrida `ctfMode: true` — arena Capture the Flag rejimida OCHILADI.
   *  Bu qattiq cheklov emas: menyudan istalgan xaritada istalgan rejimni tanlash mumkin.
   *  U `modo` ichidagi matn emas, ataylab BOOLEAN sifatida turadi, chunki sahifalar
   *  "nechtasi raundlarda va nechtasi CTF da ochiladi" deb sanashi kerak edi; bu gapni qo‘lda
   *  sanash tufayli /mapas va /como-jogar 2×3 o‘rniga 3×2 deb xato yozgan edi. */
  ctf: boolean;
}

/** Tahririy tavsifli arenalar; o‘ynaladigan registr public/js/maps.js faylida saqlanadi. */
export const MAPAS: Mapa[] = [
  /* `mansao` va `campomorro` vitrinadan olib tashlandi: qayta ishlash uchun TO‘XTATILGAN
     va menyudan tashqarida. O‘ynaladigan registr public/js/maps.js (MAPAS_PARADOS) da. */
  {
    id: 'praca_poderes', nome: 'Uch hokimiyat maydoni', modo: 'Raundlar · asosiy', ctf: false,
    resumo: 'Asosiy arena: o‘rtasida ulkan yorilgan ovoz berish qutisi bo‘lgan xayoliy Braziliya.',
    detalhe: 'CS 1.6 dagi praca_poderes xaritasining Braziliya talqini. Ikki baland platforma bir-biriga qaragan, ' +
      'markaz (mid) esa asosiy pana vazifasini bajaradigan ulkan yorilgan elektron urna bilan band. ' +
      'Atrofda: qahvaxona, pastel aravachasi, chodirlar lageri va ufqda Kongress silueti. ' +
      'Bu yerda AWP hukmronlik qiladi — uzoq burchaklar, qisqa pana va haqiqatan xavfsiz joy yo‘q.',
  },
  {
    id: 'piscina_treta', nome: 'To‘polon hovuzi', modo: 'Raundlar', ctf: false,
    resumo: 'O‘rtasida hovuz bo‘lgan yopiq zal — Braziliya uslubidagi piscina_treta.',
    detalhe: 'Osmonsiz yopiq arena, pastga tushirilgan hovuz xaritani ikki qavatga bo‘lib turadi. ' +
      'Yaqin va vertikal jang: chetini nazorat qilgan raundni ham nazorat qiladi. ' +
      'Bu yerda drobovik va SMG lar nihoyat AWP dan ustun keladi.',
  },
  {
    id: 'upa_24h', nome: '24 soatlik Shifoxona', modo: 'CTF · raundlar ixtiyoriy', ctf: true,
    resumo: 'Yo‘laklar va o‘n ikkita ichki o‘tish yo‘li bilan bog‘langan oltita bo‘limli yopiq tez yordam bo‘limi.',
    detalhe: 'Qabulxona, saralash, shifokor xonalari, kuzatuv, shoshilinch yordam va dorixona arenani bo‘lib turadi. ' +
      'Zambillar, pardalar va peshtaxtalar pana beradi; poldagi chiziqlar har bir bo‘lim yo‘lini ko‘rsatadi. ' +
      'Uchta bayroq qabulxona, yo‘lak va shoshilinch yordam uchun talashiladi. Capture the Flag rejimida ochiladi, ' +
      'menyuda raundlar rejimi ham mavjud.',
  },
  {
    id: 'loja_h', nome: 'H do‘koni (Avtoturargoh)', modo: 'CTF · raundlar ixtiyoriy', ctf: true,
    resumo: 'Haykal, aravachalar va har o‘yinda tasodifiy joylashadigan mashinalari bor yirik do‘kon avtoturargohi.',
    detalhe: 'Asfalt va beton xarita; mashinalar qatori har bir o‘yinda O‘ZGARADI ' +
      '(tanlov seed orqali belgilanadi), shuning uchun pana hech qachon ikki marta bir xil bo‘lmaydi. ' +
      'Geometriyasi bayroqlar atrofida chizilgani uchun Capture the Flag rejimida ochiladi — ' +
      'lekin menyudan raundlarga almashtirish mumkin.',
  },
  {
    id: 'ferro_velho', nome: 'Zening temir-tersak maydoni', modo: 'CTF · raundlar ixtiyoriy', ctf: true,
    resumo: 'Kechki paytdagi temir-tersak maydoni va G‘ARBIY YO‘LAK dagi ustma-ust mashinalar darasi.',
    detalhe: 'Ustma-ust terilgan mashinalar haqiqiy devorlarni hosil qiladi. G‘arbiy qanot — G‘ARBIY YO‘LAK: ' +
      'ikki qator mashina devorlaridan iborat to‘g‘ri dara, markazga chiqadigan ikkita yon chiqish va janubiy kirishda osilgan belgi bor. ' +
      'Past va iliq yorug‘lik, uzun soyalar. To‘rtta bayroqning barchasiga ikkala spawn’dan ham yetib borish mumkin.',
  },
  {
    id: 'quebrada', nome: 'Quebrada (Raqs ko‘chasi)', modo: 'CTF · raundlar ixtiyoriy', ctf: true,
    resumo: 'Bir uchida raqs maydoni, ikkinchi uchida tuproq stadioncha bo‘lgan uzun va to‘g‘ri chekka ko‘cha.',
    detalhe: 'Eng yangi xarita va to‘liq KO‘CHA ko‘rinishidagi yagona arena: o‘rtada asfalt, ikki yonda trotuar, ' +
      'atrofda mahalla uylari va do‘konlari — ichimliklar do‘koni, asai, muzqaymoqxona, tamaddixona, mebel do‘koni. ' +
      'Bir uchida tyuning qilingan mashinalar va ulkan dinamiklar devori bilan raqs maydoni; narigi uchida tuproq stadioncha. ' +
      'O‘rtada: bekatda to‘xtagan avtobus, trotuarda plastik stulli bar va to‘siqlar. Orqadagi ikkita tor ko‘cha bezak emas — ' +
      'ko‘cha faqat snayper yo‘lagiga aylanib qolmasligi uchun muqobil yo‘l vazifasini bajaradi. To‘rtta bayroq: stadioncha, burchakdagi bar, ' +
      'avtobus bekati va raqs maydoni.',
  },
  {
    id: 'lajes', nome: 'Tomlar (Mahalla)', modo: 'CTF · raundlar ixtiyoriy', ctf: true,
    resumo: 'G‘ishtli uylar orasidagi tor ko‘chalar, markazda ochiq maydon va tomlardagi janglar.',
    detalhe: 'Ikkala jamoa ham yerda boshlaydi. Uylar orasidagi uchta yo‘l spawn’larni bog‘laydi, ' +
      'yerda esa faqat markaziy maydon keng ochiq joy beradi. To‘rtta zinapoya tor ko‘chalarni suv baklari, ' +
      'past devorlar va kir dori iplari bor ikkita yuqori o‘tish yo‘liga bog‘laydi. To‘rtta bayroq tomlarda joylashgan: ' +
      'yuqoriga chiqish ko‘rishni kengaytiradi, lekin kirish yo‘llari va panalar uchun kurashishni talab qiladi.',
  },
  {"id": "amazonia", "nome": "Amazonkadagi to‘polon", "modo": "CTF · raundlar ixtiyoriy", "ctf": true, "resumo": "Jang yo‘llari atrofida binolar va o‘simliklari bor Amazonka o‘rmonidagi arena.", "detalhe": "O‘simliklar va binolar orasidan yo‘lni tanlang. Capture the Flag rejimida ochiladi; rejimni menyuda o‘zgartirish mumkin."},
  {"id": "escadao", "nome": "Katta zina (Tepalik)", "modo": "CTF · raundlar ixtiyoriy", "ctf": true, "resumo": "Zinapoyalar, uylar va qavatlararo janglarga ega tepalik arenasi.", "detalhe": "Zinapoyalar mahalla hududlarini bog‘laydi. Capture the Flag rejimida ochiladi; raundlar rejimi ham mavjud."},
  {"id": "corrego", "nome": "Soy (SP favellasi)", "modo": "CTF · raundlar ixtiyoriy", "ctf": true, "resumo": "Soy atrofida tashkil etilgan San-Paulu favellasi.", "detalhe": "Soy manzaraga va kesib o‘tish yo‘llariga kiradi. O‘yindan oldin Capture the Flag yoki raundlarni tanlang."},
  {"id": "posto_treta", "nome": "To‘polon zapravkasi", "modo": "CTF · raundlar ixtiyoriy", "ctf": true, "resumo": "Yoqilg‘i nasoslari, soyabon va do‘koni bor yo‘l bo‘yidagi zapravka.", "detalhe": "Nasoslar, soyabon va do‘kon jang hududlarini ajratib turadi. Capture the Flag rejimida ochiladi; raundlar ham bor."},
  {"id": "velho_oeste", "nome": "To‘polon cho‘li", "modo": "CTF · raundlar ixtiyoriy", "ctf": true, "resumo": "Cho‘l hududidagi bino va kaatinga manzarali arena.", "detalhe": "Cho‘l arenasi yo‘llarini o‘rganing. Capture the Flag rejimida ochiladi; o‘ynashdan oldin menyuda rejimni tanlang."},
  {
    id: 'invasao_javaporcos', nome: 'Bosib olingan shahar', modo: 'Yovvoyi cho‘chqalar ovi', ctf: false,
    resumo: 'To‘dalar o‘rmondan chiqib, do‘konlar va mavzelar orasiga tarqalib ketadi.',
    detalhe: 'Bo‘limlarni qaytarib oling, jamoangizni himoya qiling va ikki qavatli uylar, tomlar hamda oziq-ovqat do‘konini o‘rganing. Hududlarni tozalasangiz, nazorat pasayadi.',
  },
  {
    id: 'operacao_flavio', nome: 'Flavio operatsiyasi', modo: 'Kuzatib borish', ctf: false,
    resumo: '6 daqiqa tugashidan oldin senator Nolinchi Birni ofisdan shaxsiy samolyotgacha kuzatib boring.',
    detalhe: 'Yo‘nalish ofislar halqasi, xavfsizlik nazorati, xizmat hovlisi va angardan o‘tadi. ' +
      'Flavio faqat kamida bitta himoyachi 6 metr ichida bo‘lsa oldinga siljiydi; 4 metr ichidagi hujumchi maqsadni to‘xtatadi. ' +
      'B jamoasi samolyot zinasida 3 soniya turgach g‘alaba qozonadi. E jamoasi nishonni yo‘q qilsa g‘alaba qozonadi.',
  },
];

import { faction } from '../../public/js/factions.js';
export const TIMES = (['E', 'B'] as const).map((id) => ({
  id, nome: `${id} jamoasi`, cor: faction(id).color,
}));

/** `public/js/characters.js` dan yaratilgan tahririy katalog; SSR da fayl tizimini hech qachon o‘qimang. */
export { GRUPOS, CHARACTERS, capaDoGrupo } from './catalog.generated';
export type { Grupo, Personagem } from './catalog.generated';

export interface Controle { tecla: string; acao: string; }

/** Manba: public/js/main.js (klaviatura bog‘lanishi) + o‘yin sozlamalari ekrani. */
export const CONTROLES: Controle[] = [
  { tecla: 'W A S D', acao: 'Harakatlanish' },
  { tecla: 'Sichqoncha', acao: 'Nishonga olish' },
  { tecla: 'Shift', acao: 'Yugurish' },
  { tecla: 'Ctrl yoki C', acao: 'Cho‘kkalash — nishonni ancha barqaror qiladi' },
  { tecla: 'Bo‘sh joy (Space)', acao: 'Sakrash' },
  { tecla: 'Chap tugma', acao: 'Otish' },
  { tecla: 'O‘ng tugma', acao: 'Optik nishon (durbinli qurollar) / ADS' },
  { tecla: 'R', acao: 'Qayta o‘qlash' },
  { tecla: 'I', acao: 'Qurolni ko‘zdan kechirish va butun skinni ko‘rish' },
  { tecla: '1 / 2 / 3', acao: 'Asosiy qurol / to‘pponcha / pichoq' },
  { tecla: 'Z / X / V', acao: 'Ovozli buyruqlar (CS uslubidagi radio)' },
  { tecla: 'M', acao: 'Istalgan paytda jamoani almashtirish' },
  { tecla: 'Tab', acao: 'Hisob jadvali' },
  { tecla: 'Esc', acao: 'Pauza' },
];