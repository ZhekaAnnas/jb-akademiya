/* Категорія: Дрібна побутова техніка. Джерела: justbuy.com.ua (09.12.2026). Рейтинг Hotline додамо окремо. */
JB.register({
  id: "smallhome",
  title: "Дрібна побутова техніка",
  icon: "🧹",
  owner: "Операційний директор",
  updated: "09.12.2026",
  intro: "Роботи-пилососи, вертикальні й миючі пилососи, техніка для волосся. Тут продає демонстрація і питання про побут: площа, тварини, килими, тип підлоги, довжина волосся. Не забуваємо про витратні матеріали: це повторні покупки.",
  segments: [["robot", "Роботи-пилососи"], ["vacuum", "Пилососи"], ["hair", "Догляд за волоссям"]],

  lessons: [
    {
      id: "sh-robot",
      title: "1. Роботи-пилососи",
      minutes: 7,
      blocks: [
        { t: "table", head: ["Функція", "Що дає", "Як пояснити"], rows: [
          ["Лазерна навігація (LiDAR)", "Будує карту квартири, прибирає по кімнатах", "«Не їздить хаотично: знає, де кухня, а де спальня»"],
          ["Вологе прибирання", "Миє підлогу серветками або валиком", "«Пилососить і миє за один прохід»"],
          ["База з самоочищенням", "Сама вивантажує пил (до 3,2 л у базі Dreame)", "«Контейнер не чистите тижнями»"],
          ["Підйом швабри на килимах", "Не мочить килим", "«Килими залишаються сухими»"],
          ["Висота робота", "Чи заїде під меблі", "«Saros 10R лише 79,8 мм: під диван заїде»"],
          ["Площа і час роботи", "Скільки прибере без підзарядки", "«До 100–330 м² за даними карток»"]
        ]},
        { t: "list", v: [
          "Питання: «Яка площа? Є тварини? Килими? Які пороги?»",
          "Перед першим запуском прибрати дроти, шкарпетки, дрібні іграшки.",
          "Допродаж: набір витратних (щітки, фільтри, мішки для бази, серветки), Easy Care."
        ]}
      ],
      quiz: [
        { q: "Навіщо LiDAR у роботі-пилососі?", a: ["Для музики", "Будує карту і прибирає по кімнатах", "Для Wi-Fi", "Миє вікна"], c: 1, why: "Лазер сканує приміщення." },
        { q: "Що зробити перед першим запуском робота?", a: ["Нічого", "Прибрати дроти, шкарпетки, дрібні речі з підлоги", "Помити робота", "Вимкнути Wi-Fi"], c: 1, why: "Інакше робот намотає їх на щітку." }
      ]
    },
    {
      id: "sh-vacuum",
      title: "2. Вертикальні, миючі й професійні пилососи",
      minutes: 5,
      blocks: [
        { t: "table", head: ["Тип", "Для чого", "Приклад з асортименту"], rows: [
          ["Вертикальний + ручний (2в1)", "Щоденне сухе прибирання, меблі, авто", "Xiaomi G20 Max (до 45–60 хв в економ-режимі)"],
          ["Миючий вертикальний", "Пилососить і миє підлогу, збирає рідину", "Dreame H12 Dual (баки для чистої і брудної води)"],
          ["Професійний (сухе і вологе)", "Гараж, ремонт, майстерня, рідина", "Karcher WD 3 (17 л, 1000 Вт)"]
        ]},
        { t: "tip", v: "Власникам тварин: турбощітка і щітка для шерсті (є в Xiaomi G20 Max). Алергікам: HEPA-фільтр." }
      ],
      quiz: [
        { q: "Клієнт робить ремонт і хоче прибирати будівельний пил. Що?", a: ["Робот-пилосос", "Професійний Karcher WD", "Ручний 2в1", "Фен"], c: 1, why: "Великий бак, сухе і вологе прибирання." }
      ]
    },
    {
      id: "sh-hair",
      title: "3. Техніка для волосся",
      minutes: 4,
      blocks: [
        { t: "table", head: ["Тип", "Для чого", "Приклад"], rows: [
          ["Фен", "Сушіння і укладка", "Dyson Supersonic R Pro (1700 Вт, 5 насадок, 680 г); Philips BHD720 (1800 Вт, іонізація)"],
          ["Мультистайлер", "Сушить і завиває в одному", "Shark FlexStyle 5-in-1"],
          ["Фен-щітка", "Об'єм і укладка за раз", "Rowenta Air Rotate 3-in-1"],
          ["Випрямляч", "Рівне волосся", "BaByliss ST496E, Braun Satin Hair 7"]
        ]},
        { t: "list", v: [
          "Питання: «Яке волосся: довге, кучеряве, тонке? Що хочете: сушити, завивати, випрямляти?»",
          "<b>Іонізація</b>: волосся менше електризується і блищить.",
          "<b>Холодне повітря</b>: фіксує укладку.",
          "Ідеальний подарунок: пропонуй подарункове пакування і термозахист."
        ]}
      ],
      quiz: [
        { q: "Клієнтка хоче сушити і завивати одним приладом. Що?", a: ["Випрямляч", "Мультистайлер (Shark FlexStyle)", "Фен без насадок", "Пилосос"], c: 1, why: "Мультистайлер поєднує сушіння і укладку." }
      ]
    }
  ],

  cheats: [
    { q: "Робот: головне", a: "LiDAR, вологе прибирання, база з самоочищенням, висота під меблі. Витратні = повторні продажі." },
    { q: "Миючий пилосос", a: "Dreame H12 Dual: баки для чистої і брудної води, сухе і вологе." },
    { q: "Ремонт", a: "Karcher WD 3: 17 л, сухе і вологе, рідина." },
    { q: "Волосся", a: "Фен, мультистайлер, фен-щітка, випрямляч. Іонізація = менше електризується." }
  ],

  sku: [
    { id: "dreame-d20-ultra", seg: "robot", name: "Dreame Bot D20 Ultra", url: "https://justbuy.com.ua/ua/p/robot-pilosos-z-vologim-pribirannyam-dreame-bot-d20-ultra-rld31se", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/367b3386-f4ec-4294-9ef4-63eaef7aedb0/image-1.jpg", code: "40336",
      facts: [["Навігація", "Лазерна"], ["Пилозбірник", "700 мл (база 3200 мл)"], ["Робота", "до 260 хв"], ["Площа", "до 100 м²"]],
      who: "Квартира, щоденне прибирання.", args: ["База з самоочищенням", "Вологе прибирання"], care: ["Витратні матеріали"], alt: "Roborock Qrevo 5AE", upsell: ["Витратні", "Easy Care"] },
    { id: "roborock-saros-10r", seg: "robot", name: "Roborock Saros 10R", url: "https://justbuy.com.ua/ua/p/robot-pilosos-z-vologim-pribirannyam-roborock-saros-10r-black", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/1a09704a-ee84-4d37-9261-1b9653a91637/image-1.jpg", code: "37835",
      facts: [["Висота", "79,8 мм"], ["Шум", "61 дБ"], ["Площа", "до 130 м²"], ["Акумулятор", "6400 мА·год"]],
      who: "Низькі меблі, тиша.", args: ["Найнижчий у підборі", "Тихий"], care: ["—"], alt: "Dreame L50s Pro Ultra", upsell: ["Витратні"] },
    { id: "dreame-l50s-pro-ultra", seg: "robot", name: "Dreame L50s Pro Ultra", url: "https://justbuy.com.ua/ua/p/robot-pilosos-z-vologim-pribirannyam-dreame-l50s-pro-ultra-black-rll88he-bl-rll88he-bl", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/18e223e6-391a-482c-9df9-d1357bcbf6ac/image19751570a-f5b6-49cc-b5ae-e6af5fa6b1f6-photoroom-9b436edb.png", code: "53760",
      facts: [["Навігація", "LiDAR"], ["Пилозбірник", "395 мл (база 3200 мл)"], ["Площа", "понад 100 м²"], ["Режими", "По кімнатах, підсилення на килимах"]],
      who: "Великі квартири, налаштування кожної кімнати.", args: ["Персональне прибирання кімнат"], care: ["—"], alt: "Dreame D20 Ultra", upsell: ["Витратні", "Comfort Care"] },
    { id: "roborock-qrevo-5ae", seg: "robot", name: "Roborock Qrevo 5AE", url: "https://justbuy.com.ua/ua/p/robot-pilosos-z-vologim-pribirannyam-roborock-qrevo-5ae-white", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/9966bc3a-47d1-4cd3-8ca0-efe04c8fb791/image-1.jpg", code: "39731",
      facts: [["Площа", "до 330 м²"], ["Робота", "до 180 хв"], ["Шум", "67 дБ"]],
      who: "Будинок, велика площа.", args: ["Велика площа прибирання"], care: ["—"], alt: "Dreame D20 Ultra", upsell: ["Витратні"] },
    { id: "dreame-h12-dual", seg: "vacuum", name: "Dreame H12 Dual (миючий 2в1)", url: "https://justbuy.com.ua/ua/p/miyuchij-vertikalnijruchnij-pilosos-2v1-dreame-h12-dual", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/0cb790ef-6b94-4f4c-bec9-fa4f2592e57f/image-1.jpg", code: "36166",
      facts: [["Тип", "Миючий вертикальний + ручний"], ["Баки", "0,9 л чиста / 0,7 л брудна вода"], ["Робота", "35 хв"], ["Маса", "5,1 кг"]],
      who: "Миє підлогу і пилососить.", args: ["Сухе і вологе прибирання"], care: ["—"], alt: "Робот-пилосос", upsell: ["Засіб для миття", "Easy Care"] },
    { id: "xiaomi-g20-max", seg: "vacuum", name: "Xiaomi Vacuum Cleaner G20 Max", url: "https://justbuy.com.ua/ua/p/vertikalnij-plus-ruchnij-pilosos-2v1-xiaomi-vacuum-cleaner-g20-max", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/43383314-3bfa-4984-9f5a-645c8335771b/image-1.jpg", code: "49195",
      facts: [["Тип", "Вертикальний + ручний"], ["Робота", "25 хв / 45–60 хв економ"], ["Фільтр", "HEPA"], ["Насадки", "Щітка для шерсті, шланг"]],
      who: "Тварини, алергіки, щоденне прибирання.", args: ["HEPA", "Щітка для шерсті"], care: ["Без вологого прибирання"], alt: "Dreame H12 Dual", upsell: ["Додаткові фільтри"] },
    { id: "karcher-wd3", seg: "vacuum", name: "Karcher WD 3 V-17/4/20", url: "https://justbuy.com.ua/ua/p/profesijnij-pilosos-karcher-wd-3-v-17420-1628-1300-1628-1300", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/bfc8540b-ea8b-4a60-83d4-7b18cfa18ea8/image143600-photoroom-405aa7df.png", code: "55153",
      facts: [["Бак", "17 л"], ["Потужність", "1000 Вт"], ["Функції", "Сухе прибирання, збір рідини"]],
      who: "Гараж, ремонт, майстерня.", args: ["Великий бак, рідина"], care: ["Не для щоденного прибирання квартири"], alt: "Karcher WD 2 Plus", upsell: ["Мішки"] },
    { id: "dyson-supersonic-r", seg: "hair", name: "Dyson Supersonic R Pro", url: "https://justbuy.com.ua/ua/p/fen-dyson-hd18-supersonic-r-pro-ceramic-pinkrose-gold-113332-01-113332-01", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/4b13d7a4-31ce-401d-9c69-991043010e10/image1image-1-5bbcaf3b.webp", code: "38435",
      facts: [["Потужність", "1700 Вт"], ["Насадки", "5"], ["Режими", "4 температури, 3 швидкості"], ["Маса", "680 г"], ["Іонізація", "Так"]],
      who: "Преміум-подарунок, професійна укладка.", args: ["Dyson", "Холодне повітря, іонізація"], care: ["—"], alt: "Philips BHD720", upsell: ["Подарункове пакування", "Easy Care"] },
    { id: "shark-flexstyle", seg: "hair", name: "Shark FlexStyle 5-in-1", url: "https://justbuy.com.ua/ua/p/multistajler-shark-flexstyle-5-in-1-hair-styler-and-dryer-stone-hd446sleu", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/4dd35b10-3656-4f54-aacd-5b1563c34d0f/image1shark-flexstyle-5in1-hair-styler-and-dryer-99-stone-01-600x600-photoroom-d2fd2134.png", code: "54503",
      facts: [["Тип", "Мультистайлер і фен"], ["Режими", "5 в 1"], ["Гарантія магазину", "Базова 1 міс"]],
      who: "Сушити і завивати одним приладом.", args: ["5 в 1"], care: ["—"], alt: "Rowenta Air Rotate", upsell: ["Термозахист", "Пакування"] },
    { id: "philips-bhd720", seg: "hair", name: "Philips BHD720", url: "https://justbuy.com.ua/ua/p/fen-philips-bhd72010-8720689010795-8720689010795", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/6fc39852-304a-4ef6-8b93-1f1b2c660c73/image-1.jpg", code: "36086",
      facts: [["Потужність", "1800 Вт"], ["Насадки", "Концентратор і дифузор"], ["Іонізація", "Так"], ["Шнур", "1,8 м, обертовий"]],
      who: "Надійний фен на щодень.", args: ["Дифузор для кучерявого волосся"], care: ["Без холодного повітря"], alt: "Dyson Supersonic", upsell: ["Термозахист"] }
  ],

  objections: [
    { o: "Робот усе одно не прибере як я", a: ["Робот прибирає щодня, а генеральне ви робите рідше. Карта кімнат і вологе прибирання."] },
    { o: "Dyson дуже дорогий", a: ["Покажи альтернативу (Philips) і різницю: маса, насадки, температурний контроль."] }
  ]
});
