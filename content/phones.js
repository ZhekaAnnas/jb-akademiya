/* Категорія: Смартфони. Джерела: justbuy.com.ua, hotline.ua (09.12.2026). */
JB.register({
  id: "phones",
  title: "Смартфони",
  icon: "📱",
  owner: "Операційний директор",
  updated: "09.12.2026",
  intro: "Смартфон обирають на 2–4 роки, тому клієнт боїться помилитись. Допоможи визначитись з системою (iPhone чи Android), пам'яттю і бюджетом, обов'язково перевір версію SIM, а потім збери комплект: чохол, скло, зарядний блок, сервіс. На смартфонах базова гарантія магазину коротка (1 міс), тож Easy Care тут найсильніший допродаж.",
  segments: [["apple", "iPhone"], ["samsung", "Samsung"], ["android", "Інші Android"]],

  lessons: [
    {
      id: "pn-basics",
      title: "1. На що дивитись у смартфоні",
      minutes: 7,
      blocks: [
        { t: "table", head: ["Параметр", "Що важливо", "Як пояснити"], rows: [
          ["Система", "iOS (iPhone) або Android (Samsung, Motorola, OnePlus, POCO)", "«Якщо вже є Mac, Apple Watch, AirPods, iPhone зручніший. Якщо важлива свобода налаштувань і вибір цін, Android»"],
          ["Пам'ять (ГБ)", "256 ГБ = комфортний мінімум для фото й відео", "«128 ГБ закінчиться за рік, якщо знімаєте відео»"],
          ["Оперативна пам'ять", "8–12 ГБ вистачає з запасом", "«Більше вкладок і застосунків без перезавантаження»"],
          ["Екран", "OLED/AMOLED + 120 Гц = яскраво і плавно", "«Плавна прокрутка, менше втомлюються очі»"],
          ["Батарея (мА·год)", "5000 = день; 6700–8500 = до двох днів", "«POCO X8 Pro Max 8500, OnePlus 15 7300, Moto G86 Power 6720»"],
          ["Захист IP68 / IP69", "Пил, вода, дощ", "«Не страшно під дощем»"],
          ["NFC", "Оплата телефоном", "«Платите телефоном замість картки»"]
        ]},
        { t: "warn", v: "<b>SIM чи eSIM?</b> У назві iPhone буває <b>«eSIM»</b>: така версія без фізичної SIM-картки, тільки електронні (у картці «2 eSIM»). Перед продажем спитай, чи підтримує оператор клієнта eSIM і чи готовий він до цього. Звичайні версії: «SIM + eSIM»." },
        { t: "warn", v: "<b>Комплектація iPhone</b>: телефон, кабель USB-C, документація. Зарядного блока в коробці немає, продавай одразу." }
      ],
      quiz: [
        { q: "У назві iPhone «eSIM». Що це означає?", a: ["Подвійна фізична SIM", "Немає слоту під звичайну SIM, тільки eSIM", "Без камери", "Китайська версія з двома SIM"], c: 1, why: "У картці «2 eSIM». Обов'язково попередь клієнта." },
        { q: "Що НЕ входить у коробку iPhone?", a: ["Кабель USB-C", "Зарядний блок", "Документація", "Сам телефон"], c: 1, why: "Блок продаємо окремо." },
        { q: "Який мінімум пам'яті радимо тому, хто знімає відео?", a: ["32 ГБ", "64 ГБ", "256 ГБ", "16 ГБ"], c: 2, why: "Відео займає багато місця." }
      ]
    },
    {
      id: "pn-select",
      title: "2. Підбір і моделі з топу",
      minutes: 6,
      blocks: [
        { t: "list", v: [
          "«Яким телефоном користуєтесь зараз і що в ньому не влаштовує?»",
          "«iPhone чи Android, чи ще не вирішили?»",
          "«Що найважливіше: камера, батарея, розмір, ціна?»",
          "«Скільки пам'яті зайнято на нинішньому телефоні?»"
        ]},
        { t: "case", title: "Користувач iPhone", v: "iPhone 17 (6,3\", 120 Гц ProMotion, 48 Мп Fusion, A19) як збалансований вибір. iPhone 17 Pro / Pro Max або нові 18 Pro / 18 Pro Max для максимуму камери й екрана 6,9\". Пропонуй Trade-in старого iPhone." },
        { t: "case", title: "Флагман Android", v: "Samsung Galaxy S26 Ultra (6,9\", 12/256, 5000 мА·год), S26+ (6,7\", 12/512), S25 Ultra (дешевше, попереднє покоління). OnePlus 15: Snapdragon 8 Elite Gen 5, 165 Гц, 7300 мА·год, IP68/IP69K." },
        { t: "case", title: "Хороший телефон за розумні гроші", v: "Samsung Galaxy A57 5G (6,7\", 8/256, 5000 мА·год). Moto G86 Power (IP68/IP69, 6720 мА·год, 12/256). POCO X8 Pro Max (8500 мА·год, 12/512, IP68)." },
        { t: "tip", v: "Порівняння «iPhone 17 чи 17 Pro»: Pro потрібен тим, хто серйозно знімає відео і хоче телеоб'єктив. Для решти iPhone 17 дає 90% вражень за меншу ціну." }
      ],
      quiz: [
        { q: "Клієнту головне автономність. Що з топу?", a: ["iPhone 17", "POCO X8 Pro Max (8500 мА·год)", "Galaxy S26+", "AirPods"], c: 1, why: "Найбільший акумулятор у топі." },
        { q: "Що запропонувати власнику старого iPhone?", a: ["Нічого", "Trade-in старого пристрою", "Продати Instax", "Мінус гарантію"], c: 1, why: "На сайті є Trade-in: знижка за старий пристрій." }
      ]
    },
    {
      id: "pn-upsell",
      title: "3. Комплект і сервіси",
      minutes: 5,
      blocks: [
        { t: "table", head: ["Що", "Фраза"], rows: [
          ["Чохол", "«Корпус склом, без чохла перше падіння = ремонт»"],
          ["Захисне скло", "«Подряпини і тріщини екрана, заміна екрана в рази дорожча»"],
          ["Зарядний блок (для iPhone обов'язково)", "«У коробці лише кабель, блок треба окремо»"],
          ["Повербанк", "«При відключеннях світла телефон завжди заряджений»"],
          ["Навушники TWS", "«AirPods / Galaxy Buds працюють в екосистемі без налаштувань»"],
          ["Easy Care / Comfort Care", "«Базова гарантія на смартфон 1 місяць. Easy Care дає 12 місяців і заміну, якщо ремонт довше 10 днів»"],
          ["ТехноРятівник", "«Розбитий екран і вода не покриваються гарантією, а це найчастіші поломки телефона»"]
        ]},
        { t: "tip", v: "Сервіси на сайті: Easy Care ≈10%, Comfort Care ≈15%, ТехноРятівник 1 рік ≈12%, 2 роки ≈18% від ціни. Точна сума у вікні «Додатковий захист» у картці." }
      ],
      quiz: [
        { q: "Яка базова гарантія магазину на смартфони з топу?", a: ["3 роки", "1 місяць", "6 місяців", "Немає"], c: 1, why: "У картці: Базова гарантія (1 міс). Тому Easy Care дуже доречний." },
        { q: "Найчастіша поломка, яку покриває ТехноРятівник?", a: ["Заводський брак", "Розбитий екран і вода", "Оновлення ПЗ", "Сіла батарея за 3 роки"], c: 1, why: "Випадкові пошкодження." }
      ]
    },
    {
      id: "pn-remote",
      title: "4. Продаж у чаті",
      minutes: 3,
      blocks: [
        { t: "template", v: "Вітаємо в JustBuy! Щоб порадити, підкажіть: iPhone чи Android? Що найважливіше: камера, батарея, розмір? І скільки пам'яті потрібно?" },
        { t: "template", v: "Раджу:\n1) {модель}, {пам'ять}: {посилання}\n2) {модель}: {посилання}\nЗверніть увагу: версія з фізичною SIM + eSIM. До телефона раджу чохол, скло і зарядний блок. Базова гарантія 1 міс, тому раджу Easy Care: 12 міс і заміна, якщо ремонт довше 10 днів. Оформлюємо?" }
      ],
      quiz: [
        { q: "Що обов'язково уточнити в чаті при продажу iPhone?", a: ["Колір кабелю", "Версію SIM (eSIM чи SIM + eSIM)", "Країну складання", "Розмір коробки"], c: 1, why: "eSIM-версія без слоту SIM, клієнт має знати." }
      ]
    }
  ],

  cheats: [
    { q: "eSIM у назві iPhone", a: "Версія без фізичної SIM (у картці «2 eSIM»). Звичайна: «SIM + eSIM». Завжди проговорюй." },
    { q: "Що в коробці iPhone", a: "Телефон, кабель USB-C, документація. Блока живлення немає." },
    { q: "Гарантія на смартфони", a: "Базова гарантія магазину 1 міс (дивись у картці). Easy Care 12 міс, Comfort Care 24 міс, ТехноРятівник від падінь і води." },
    { q: "Найбільша батарея в топі", a: "POCO X8 Pro Max 8500, OnePlus 15 7300, Moto G86 Power 6720 мА·год." },
    { q: "Захищені від води", a: "Moto G86 Power IP68/IP69, OnePlus 15 IP68/IP69K, POCO X8 Pro Max IP68 (за характеристиками на сайті)." },
    { q: "Trade-in", a: "На сайті є обмін старого пристрою зі знижкою: пропонуй власникам старих iPhone." },
    { q: "iPhone 17 коротко", a: "6,3\", 120 Гц ProMotion, A19, подвійна камера 48 Мп Fusion, Ceramic Shield 2, до 27 год відео (за описом на сайті)." }
  ],

  sku: [
    { id: "iphone-18-pro-max", seg: "apple", rank: 1, name: "Apple iPhone 18 Pro Max 256GB", url: "https://justbuy.com.ua/ua/p/smartfon-apple-iphone-18-pro-max-256gb-burgundy-mjxq4-mjxq4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/32cddd33-2c37-48cd-9da8-444ce0841960/image1image-1-1cfd2a7d.png", code: "62322",
      facts: [["Екран", "6,9\""], ["Пам'ять", "12 / 256 ГБ (є 512 ГБ–2 ТБ)"], ["SIM", "SIM + eSIM"], ["Гарантія магазину", "Базова 1 міс"]],
      who: "Максимум від Apple: великий екран і камера.", args: ["Найпопулярніший смартфон на Hotline", "Флагман лінійки 18 Pro"], care: ["Є eSIM-версія: не переплутай", "Блок живлення окремо"], alt: "iPhone 18 Pro, 17 Pro Max", upsell: ["Чохол + скло", "Блок 20 Вт+", "Easy Care / ТехноРятівник"] },
    { id: "iphone-17", seg: "apple", rank: 2, name: "Apple iPhone 17 256GB", url: "https://justbuy.com.ua/ua/p/smartfon-apple-iphone-17-256gb-black-mg6j4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/1f49dac8-0418-4298-8f9e-bfdef4e03b90/image1image-1-c393fec0.png", code: "39826",
      facts: [["Екран", "6,3\", ProMotion 120 Гц"], ["Процесор", "A19"], ["Камера", "Подвійна 48 Мп Fusion"], ["Пам'ять", "8 / 256 ГБ"], ["SIM", "SIM + eSIM"], ["Батарея", "до 27 год відео (за описом)"]],
      who: "Більшість користувачів iPhone.", args: ["120 Гц тепер і в базовій моделі", "Ceramic Shield 2", "Trade-in на сайті"], care: ["Без телеоб'єктива (є в Pro)"], alt: "iPhone 17 Pro", upsell: ["Чохол + скло", "Блок живлення", "AirPods", "Easy Care"] },
    { id: "iphone-17-pro-max", seg: "apple", rank: 3, name: "Apple iPhone 17 Pro Max 256GB", url: "https://justbuy.com.ua/ua/p/smartfon-apple-iphone-17-pro-max-256gb-silver-mfym4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/84bcf11e-ef24-4990-9b30-342df546d9c0/image1image-1-76b398ec.png", code: "40002",
      facts: [["Екран", "6,9\""], ["Пам'ять", "12 / 256 ГБ"], ["SIM", "SIM + eSIM"]],
      who: "Великий екран і Pro-камера дешевше за 18 Pro Max.", args: ["Pro-рівень камери", "Великий екран"], care: ["Попереднє покоління відносно 18 Pro"], alt: "iPhone 18 Pro Max", upsell: ["Чохол + скло", "Блок", "Comfort Care"] },
    { id: "iphone-17-pro", seg: "apple", rank: 4, name: "Apple iPhone 17 Pro 256GB", url: "https://justbuy.com.ua/ua/p/smartfon-apple-iphone-17-pro-256gb-silver-mg8g4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/05f89e05-e530-4df5-b0f2-a5118fc5eb0e/image1image-1-afd1fa13.png", code: "39993",
      facts: [["Екран", "6,3\""], ["Пам'ять", "12 / 256 ГБ"], ["SIM", "SIM + eSIM"]],
      who: "Pro-камера в компактному розмірі.", args: ["Компактний Pro"], care: ["Блок живлення окремо"], alt: "iPhone 17, 18 Pro", upsell: ["Чохол + скло", "Блок", "Easy Care"] },
    { id: "iphone-18-pro", seg: "apple", rank: 5, name: "Apple iPhone 18 Pro 256GB", url: "https://justbuy.com.ua/ua/p/smartfon-apple-iphone-18-pro-256gb-burgundy-mjrr4-mjrr4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/65bcec4d-07d1-4a2e-a9e2-68fbdf95b0fb/image1image-1-d1a4e993.png", code: "62292",
      facts: [["Екран", "6,3\""], ["Пам'ять", "12 / 256 ГБ"], ["SIM", "SIM + eSIM"]],
      who: "Новітній Pro у компактному розмірі.", args: ["Нове покоління"], care: ["Є eSIM-версія"], alt: "iPhone 17 Pro", upsell: ["Чохол + скло", "Блок", "Easy Care"] },
    { id: "galaxy-s26-ultra", seg: "samsung", rank: 6, name: "Samsung Galaxy S26 Ultra 12/256GB", url: "https://justbuy.com.ua/ua/p/smartfon-samsung-galaxy-s26-ultra", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/390fe027-f04a-4766-bdd0-2baeba9d79a8/image111111600b0985-a52d-4355-b383-264552415aa9-cd6ca5c7.png", code: "43556",
      facts: [["Екран", "6,9\""], ["Пам'ять", "12 / 256 ГБ"], ["SIM", "Nano-SIM + eSIM, 2 SIM"], ["Батарея", "5000 мА·год"]],
      who: "Флагман Android.", args: ["Найпопулярніший Samsung на Hotline", "Дві SIM"], care: ["Базова гарантія 1 міс"], alt: "S25 Ultra (дешевше), S26+", upsell: ["Чохол + скло", "Galaxy Buds4 Pro", "Easy Care"] },
    { id: "galaxy-s26-plus", seg: "samsung", rank: 7, name: "Samsung Galaxy S26+ 12/512GB", url: "https://justbuy.com.ua/ua/p/smartfon-samsung-galaxy-s26plus-12512gb-black-sm-s947bzkg-sm-s947bzkg", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/1a21adad-8da8-4ba6-ba07-3b903a74d2a1/image11111fbfa89bd-49ac-419f-8378-f64e1f3fdb8c-dabc885f.png", code: "47277",
      facts: [["Екран", "6,7\""], ["Пам'ять", "12 / 512 ГБ"], ["SIM", "Nano-SIM + eSIM"], ["Батарея", "4900 мА·год"]],
      who: "Флагман Samsung трохи менший і з 512 ГБ.", args: ["512 ГБ пам'яті"], care: ["Батарея менша за Ultra"], alt: "S26 Ultra", upsell: ["Чохол + скло", "Блок", "Easy Care"] },
    { id: "galaxy-s25-ultra", seg: "samsung", rank: 8, name: "Samsung Galaxy S25 Ultra 12/256GB", url: "https://justbuy.com.ua/ua/p/smartfon-samsung-galaxy-s25-ultra-12256gb-titanium-black-sm-s938bzkd", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/d598b806-83f0-4508-81b5-9a5393fdea50/image1image-1-20b29528.png", code: "32700",
      facts: [["Екран", "6,9\""], ["Пам'ять", "12 / 256 ГБ"], ["SIM", "Nano-SIM + eSIM"], ["Батарея", "5000 мА·год"]],
      who: "Ultra-флагман дешевше за S26 Ultra.", args: ["Різниця в ціні з S26 Ultra"], care: ["Попереднє покоління"], alt: "S26 Ultra", upsell: ["Чохол + скло", "Easy Care"] },
    { id: "galaxy-a57", seg: "samsung", rank: 17, name: "Samsung Galaxy A57 5G 8/256GB", url: "https://justbuy.com.ua/ua/p/smartfon-samsung-galaxy-a57-5g-8256gb-navy-sm-a576bdbd", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/fe38e62b-6e95-4583-8c61-2c9b9883d8af/image1image-1-e84fbe2a.png", code: "50711",
      facts: [["Екран", "6,7\""], ["Пам'ять", "8 / 256 ГБ"], ["SIM", "Nano-SIM + eSIM, 2 SIM"], ["Батарея", "5000 мА·год"]],
      who: "Надійний Samsung середнього класу.", args: ["256 ГБ", "Дві SIM"], care: ["Не флагман"], alt: "Moto G86 Power, POCO X8 Pro Max", upsell: ["Чохол + скло", "Блок", "ТехноРятівник"] },
    { id: "moto-g86-power", seg: "android", rank: 18, name: "Motorola Moto G86 Power 12/256GB", url: "https://justbuy.com.ua/ua/p/smartfon-motorola-moto-g86-power-12256gb-spellbound-pb8x0046-pb8x0046", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/2ac62862-be16-4342-8a3e-5da98eb02d01/image1image-1-bb38d56f.png", code: "40393",
      facts: [["Екран", "6,67\" OLED 120 Гц"], ["Процесор", "Dimensity 7300"], ["Пам'ять", "12 / 256 ГБ"], ["Батарея", "6720 мА·год"], ["Захист", "IP68 / IP69"], ["Маса", "195 г"]],
      who: "Довга батарея і захист за доступну ціну.", args: ["6720 мА·год", "IP68/IP69", "NFC"], care: ["Пластиковий корпус"], alt: "Galaxy A57", upsell: ["Чохол + скло", "Блок"] },
    { id: "oneplus-15", seg: "android", rank: 19, name: "OnePlus 15 16/512GB", url: "https://justbuy.com.ua/ua/p/smartfon-oneplus-15-16512gb-black-global-version", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/5da09b80-9eda-46c4-b9c6-ee1c82f05e48/image182404563273903893-851c507f.png", code: "41884",
      facts: [["Екран", "6,78\" AMOLED 165 Гц"], ["Процесор", "Snapdragon 8 Elite Gen 5"], ["Пам'ять", "16 / 512 ГБ"], ["Камера", "50 + 50 + 50 Мп"], ["Батарея", "7300 мА·год"], ["Захист", "IP68 / IP69K"]],
      who: "Флагманська потужність, ігри, батарея.", args: ["Топовий процесор", "165 Гц", "7300 мА·год"], care: ["Global Version"], alt: "Galaxy S26+", upsell: ["Чохол + скло", "Easy Care"] },
    { id: "poco-x8-pro-max", seg: "android", rank: 21, name: "POCO X8 Pro Max 12/512GB", url: "https://justbuy.com.ua/ua/p/smartfon-poco-x8-pro-max-12512gb-black", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/e5160c3b-5434-4f88-8794-8b3dd41b8e2a/image1image-1-91f3747c.png", code: "49927",
      facts: [["Екран", "6,83\" AMOLED 120 Гц"], ["Процесор", "Dimensity 9500s"], ["Пам'ять", "12 / 512 ГБ"], ["Батарея", "8500 мА·год"], ["Захист", "IP68"], ["Маса", "218 г"]],
      who: "Максимум батареї і пам'яті за гроші.", args: ["8500 мА·год", "512 ГБ", "Металевий корпус"], care: ["Важкий: 218 г"], alt: "Moto G86 Power", upsell: ["Чохол + скло", "Блок"] }
  ],

  objections: [
    { o: "Почекаю, поки подешевшає", a: ["Ціни на сайті змінюються, а знижка діє зараз.", "Можна взяти частинами, платіж у картці."] },
    { o: "В іншому магазині дешевше", a: ["Порівняй версію (eSIM / SIM + eSIM), пам'ять і гарантію.", "Якщо різниця велика, передай керівнику."] },
    { o: "Гарантія лише місяць?", a: ["Базова гарантія магазину 1 міс. Easy Care: 12 міс і заміна при ремонті довше 10 днів, Comfort Care: 24 міс."] },
    { o: "iPhone чи Samsung?", a: ["Питання екосистеми: що вже є (годинник, навушники, ноутбук). Дай потримати обидва."] }
  ]
});
