/* Категорія: Apple (екосистема, Mac, iPad). Джерела: justbuy.com.ua (09.12.2026). Рейтинг Hotline додамо окремо. */
JB.register({
  id: "apple",
  title: "Apple",
  icon: "🍎",
  owner: "Операційний директор",
  updated: "09.12.2026",
  intro: "Apple продається екосистемою: кожен наступний пристрій робить попередні кориснішими. Клієнт з iPhone, який купує Mac, iPad, AirPods чи Apple Watch, отримує більше, ніж просто ще один гаджет. Тут лінійки Mac та iPad, а iPhone, AirPods і Apple Watch детально в категоріях «Смартфони», «Навушники» і «Гаджети».",
  segments: [["mac", "Mac"], ["ipad", "iPad"], ["eco", "iPhone, AirPods, Watch"]],

  lessons: [
    {
      id: "ap-eco",
      title: "1. Екосистема: чому Apple купують разом",
      minutes: 6,
      blocks: [
        { t: "table", head: ["Функція", "Що робить", "Як пояснити"], rows: [
          ["AirDrop", "Миттєво передає фото і файли між Apple", "«Фото з iPhone на Mac за секунду, без кабелю»"],
          ["Універсальний буфер обміну", "Скопіював на iPhone, вставив на Mac", "«Текст чи фото з телефона одразу в документ»"],
          ["Handoff", "Почав на iPhone, продовжив на Mac чи iPad", "«Лист, сайт, документ переходять за вами»"],
          ["iCloud", "Фото, нотатки, паролі на всіх пристроях", "«Все однаково на телефоні, планшеті і ноутбуці»"],
          ["AirPods", "Автоматично перемикаються між пристроями", "«Слухали на iPhone, сіли за Mac, звук перейшов сам»"],
          ["Apple Watch", "Розблоковує Mac, знаходить iPhone", "«Підійшли до Mac, і він відкрився»"]
        ]},
        { t: "tip", v: "Головне питання: «Які пристрої Apple у вас вже є?». Чим більше є, тим сильніше аргумент екосистеми." },
        { t: "warn", v: "Apple Watch працює тільки з iPhone. Mac і iPad працюють і без iPhone, але найкраще з ним." }
      ],
      quiz: [
        { q: "Клієнт з iPhone обирає між Windows-ноутбуком і MacBook Air. Найсильніший аргумент для Mac?", a: ["Колір", "Екосистема: AirDrop, буфер обміну, iCloud з його iPhone", "Ціна", "Більше портів"], c: 1, why: "Вигода саме для того, хто вже має iPhone." },
        { q: "Що робить Handoff?", a: ["Заряджає iPhone", "Дозволяє почати справу на одному пристрої й продовжити на іншому", "Блокує дзвінки", "Знижує яскравість"], c: 1, why: "Лист, сайт чи документ «переходять» між пристроями." }
      ]
    },
    {
      id: "ap-mac",
      title: "2. Лінійка Mac",
      minutes: 7,
      blocks: [
        { t: "table", head: ["Модель", "Для кого", "Що всередині (з карток на сайті)"], rows: [
          ["MacBook Neo", "Навчання, браузер, документи, перший Mac", "Apple A18 Pro, 8 ГБ, від 256 ГБ"],
          ["MacBook Air 13 / 15", "Більшість: робота, навчання, фото, легкий монтаж", "M4 або M5, 16 ГБ, 256–512 ГБ; 13\" важить 1,23 кг"],
          ["MacBook Pro 14 / 16", "Відео, 3D, програмування, тривале навантаження", "M5, M5 Pro, M4 Pro; 16–24+ ГБ; екран до 1000 кд/м²"]
        ]},
        { t: "list", v: [
          "<b>Оперативна пам'ять у Mac не додається потім</b>: вона в чипі. Бери з запасом: 16 ГБ комфортно на роки.",
          "<b>SSD (256 / 512 / 1 ТБ)</b>: теж не розширити всередині. Для фото і відео бери 512 ГБ або продавай зовнішній диск.",
          "<b>Air чи Pro</b>: Air тонкий і легкий, Pro довше тримає високе навантаження і має яскравіший екран.",
          "<b>13\" чи 15\"</b>: 15\" для таблиць і монтажу, 13\" для поїздок."
        ]},
        { t: "warn", v: "Не порівнюй Mac з Windows-ноутбуком за «гігабайтами». Порівнюй за сценарієм клієнта і тим, які програми він використовує (деякі програми лише під Windows)." }
      ],
      quiz: [
        { q: "Чи можна додати оперативну пам'ять у MacBook пізніше?", a: ["Так, як у будь-якому ноутбуці", "Ні, тому обираємо з запасом при покупці", "Тільки в сервісі Apple", "Тільки в Pro"], c: 1, why: "Пам'ять інтегрована в чип." },
        { q: "Студенту для навчання і браузера з обмеженим бюджетом радимо…", a: ["MacBook Pro 16", "MacBook Neo або MacBook Air M4", "iPad Pro", "Тільки Windows"], c: 1, why: "Найдоступніші Mac під простий сценарій." },
        { q: "Монтажеру відео, який працює годинами?", a: ["MacBook Neo", "MacBook Pro (M5 / M5 Pro)", "iPad mini", "Air 13 з 256 ГБ"], c: 1, why: "Pro тримає тривале навантаження." }
      ]
    },
    {
      id: "ap-ipad",
      title: "3. Лінійка iPad",
      minutes: 6,
      blocks: [
        { t: "table", head: ["Модель", "Для кого", "З карток на сайті"], rows: [
          ["iPad (2025)", "Діти, навчання, фільми, браузер", "11\", Apple A16, від 128 ГБ"],
          ["iPad mini 7", "Читання, подорожі, компактність", "8,3\", A17 Pro, від 128 ГБ"],
          ["iPad Air 11 (2026)", "Навчання з Apple Pencil, нотатки, малювання", "11\", Apple M4, 12 ГБ"],
          ["iPad Pro 11 / 13 (2025)", "Художники, монтаж, заміна ноутбука", "Apple M5, від 256 ГБ"]
        ]},
        { t: "list", v: [
          "<b>Wi-Fi чи Wi-Fi + Cellular</b>: Cellular має SIM/eSIM і інтернет без Wi-Fi. Уточнюй, чи потрібно.",
          "<b>Apple Pencil і клавіатура</b>: сумісність залежить від моделі iPad. Завжди перевіряй сумісні аксесуари в картці.",
          "<b>Пам'ять</b>: 128 ГБ для фільмів і навчання; 256+ ГБ для малювання, ігор і відео."
        ]},
        { t: "tip", v: "Допродаж до iPad: чохол-підставка, скло, Apple Pencil (якщо малює чи пише), клавіатура, Easy Care. Для дитини обов'язково чохол." }
      ],
      quiz: [
        { q: "Клієнт хоче iPad з інтернетом у дорозі без Wi-Fi. Яку версію?", a: ["Wi-Fi", "Wi-Fi + Cellular", "Будь-яку", "Тільки mini"], c: 1, why: "Cellular працює з SIM/eSIM." },
        { q: "Що обов'язково перевірити, продаючи Apple Pencil?", a: ["Колір", "Сумісність з моделлю iPad", "Нічого", "Країну"], c: 1, why: "Різні iPad підтримують різні Pencil." }
      ]
    },
    {
      id: "ap-sale",
      title: "4. Продаж Apple: Trade-in, гарантія, налаштування",
      minutes: 4,
      blocks: [
        { t: "list", v: [
          "<b>Trade-in</b>: старий iPhone, iPad чи Mac можна здати зі знижкою на новий.",
          "<b>Гарантія магазину</b>: базова 1 міс на MacBook і iPad (дивись у картці). Пропонуй Easy Care або Comfort Care.",
          "<b>Перший запуск</b>: допоможи увійти в Apple ID і перенести дані зі старого пристрою, клієнт оцінить це більше за знижку.",
          "<b>Комплект</b>: Mac → чохол або сумка, адаптер USB-C, мишка; iPad → чохол, скло, Pencil; iPhone → чохол, скло, блок."
        ]},
        { t: "template", v: "Ви казали, що у вас iPhone. З MacBook Air фото з телефона будуть на ноутбуці одразу, а скопійований на iPhone текст вставляється на Mac. Старий пристрій можна здати в Trade-in. Оформлюємо з Easy Care?" }
      ],
      quiz: [
        { q: "Яка базова гарантія магазину на MacBook з карток?", a: ["2 роки", "1 міс, тому пропонуємо Easy Care", "Немає", "5 років"], c: 1, why: "Дивись у картці конкретного товару." }
      ]
    }
  ],

  cheats: [
    { q: "Екосистема", a: "AirDrop, спільний буфер, Handoff, iCloud, AirPods перемикаються, Watch розблоковує Mac." },
    { q: "Mac: пам'ять", a: "Оперативну пам'ять і SSD не додати потім. 16 ГБ і 512 ГБ для запасу." },
    { q: "Neo / Air / Pro", a: "Neo: навчання і браузер. Air: більшість. Pro: відео, 3D, тривале навантаження." },
    { q: "iPad", a: "iPad: діти, фільми. mini: компактний. Air: навчання з Pencil. Pro: творчість, заміна ноутбука." },
    { q: "Cellular", a: "iPad з SIM/eSIM: інтернет без Wi-Fi." }
  ],

  sku: [
    { id: "macbook-neo", seg: "mac", name: "Apple MacBook Neo 256GB", url: "https://justbuy.com.ua/ua/p/apple-macbook-neo-256gb-indigo-mhff4-mhff4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/f7bfd7ba-26f1-4206-bdcc-e3c6c865df04/image1macbook-neo-indigo1622d1b2b-51f9-4ef8-940e-5ba4564563453-4-88041fae.png", code: "49110",
      facts: [["Процесор", "Apple A18 Pro"], ["Пам'ять", "8 / 256 ГБ"], ["Графіка", "5 core GPU"], ["Яскравість", "500 кд/м²"], ["Гарантія магазину", "Базова 1 міс"]],
      who: "Навчання, браузер, документи, перший Mac.", args: ["Найдоступніший MacBook", "Кольори"], care: ["8 ГБ: для простих задач"], alt: "MacBook Air M4", upsell: ["Чохол", "Мишка", "Easy Care"] },
    { id: "macbook-air-13-m4", seg: "mac", name: "MacBook Air 13 M4 16/256", url: "https://justbuy.com.ua/ua/p/noutbuk-apple-macbook-air-13-256gb-8-cpu-10-gpu-16gb-ram-with-apple-m4-2025-midnight-mw123", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/04df2431-acf3-412a-81c2-d2d9dfe8baff/image1image-1-45dd872a.png", code: "33657",
      facts: [["Процесор", "Apple M4"], ["Пам'ять", "16 / 256 ГБ"], ["Графіка", "8 core GPU"], ["Яскравість", "500 кд/м²"]],
      who: "Більшість: робота і навчання.", args: ["16 ГБ з запасом", "Легкий"], care: ["256 ГБ: для фото мало"], alt: "Air 13 M5 512", upsell: ["Зовнішній диск", "Чохол", "Easy Care"] },
    { id: "macbook-air-13-m5", seg: "mac", name: "MacBook Air 13,6\" M5 16/512 (2026)", url: "https://justbuy.com.ua/ua/p/noutbuk-apple-macbook-air-136-2026-apple-m5-8-core-gpu-16gb-512gb-midnight-mdhe4-mdhe4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/45e61479-a279-4d00-a71c-559ef7f33181/image1image-1-45dd872a.png", code: "51796",
      facts: [["Процесор", "Apple M5"], ["Пам'ять", "16 / 512 ГБ"], ["Екран", "2560×1664, 500 кд/м²"], ["Маса", "1,23 кг"], ["Батарея", "53,8 Вт·год"]],
      who: "Новий Air з запасом пам'яті.", args: ["Новий чип M5", "512 ГБ"], care: ["—"], alt: "Air 15 M5", upsell: ["Чохол", "Адаптер USB-C"] },
    { id: "macbook-air-15-m5", seg: "mac", name: "MacBook Air 15\" M5 16/512 (2026)", url: "https://justbuy.com.ua/ua/p/noutbuk-apple-macbook-air-15-2026-apple-m5-10-core-gpu-16gb-512gb-midnight-mdvh4-mdvh4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/1ddbaa28-dd88-47aa-98a1-c78b785bb834/image1image-1-22223380.png", code: "49839",
      facts: [["Процесор", "Apple M5"], ["Графіка", "10 core GPU"], ["Пам'ять", "16 / 512 ГБ"]],
      who: "Великий екран для таблиць і монтажу.", args: ["15 дюймів у легкому корпусі"], care: ["Більший для поїздок"], alt: "Air 13 M5", upsell: ["Сумка", "Мишка"] },
    { id: "macbook-pro-14-m5", seg: "mac", name: "MacBook Pro 14\" M5 16/1TB (Late 2025)", url: "https://justbuy.com.ua/ua/p/noutbuk-apple-macbook-pro-14-late-2025-space-black-mde14-mde14", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/023b88de-5728-470d-b941-05f7055a72eb/mac14pro2006m5_black_1.png", code: "41444",
      facts: [["Процесор", "Apple M5"], ["Пам'ять", "16 ГБ / 1 ТБ"], ["Графіка", "10 core GPU"], ["Яскравість", "до 1000 кд/м²"]],
      who: "Фото, відео, програмування.", args: ["1 ТБ", "Яскравий екран"], care: ["—"], alt: "Pro 14 M5 Pro", upsell: ["Хаб USB-C", "Comfort Care"] },
    { id: "macbook-pro-14-m5pro", seg: "mac", name: "MacBook Pro 14\" M5 Pro 24/1TB (2026)", url: "https://justbuy.com.ua/ua/p/noutbuk-apple-macbook-pro-14-2026-apple-m5-pro-15-core-cpu-24-gb-1tb-space-black-mgdr4-mgdr4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/63dce259-7efe-4198-a2d5-868837a3dcfc/image1image-1-5a0878ca.png", code: "49897",
      facts: [["Процесор", "Apple M5 Pro, 15-core CPU"], ["Графіка", "16 core GPU"], ["Пам'ять", "24 ГБ / 1 ТБ"], ["Яскравість", "до 1000 кд/м²"]],
      who: "Професійний монтаж, 3D, тривале навантаження.", args: ["M5 Pro", "24 ГБ"], care: ["Дорогий для простих задач"], alt: "Pro 14 M5", upsell: ["Монітор", "Comfort Care"] },
    { id: "ipad-2025", seg: "ipad", name: "iPad (2025) Wi-Fi 128GB", url: "https://justbuy.com.ua/ua/p/planshet-apple-ipad-2025-wi-fi-128gb-blue-md4a4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/1a57e3c0-ce5d-4d97-a6f7-191407678454/image1image-1-14442d6f.png", code: "33631",
      facts: [["Екран", "11\""], ["Процесор", "Apple A16"], ["Пам'ять", "6 / 128 ГБ"], ["Зв'язок", "Wi-Fi"]],
      who: "Діти, навчання, фільми.", args: ["Найдоступніший iPad"], care: ["Без SIM"], alt: "iPad Air", upsell: ["Чохол", "Скло", "Easy Care"] },
    { id: "ipad-mini-7", seg: "ipad", name: "iPad mini 7 Wi-Fi 128GB", url: "https://justbuy.com.ua/ua/p/planshet-apple-ipad-mini-7-wi-fi-128gb-space-gray-mxn63-mxn63", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/d5fb8b50-df81-4ff1-81b6-7f0f155cff52/image1ipad-mini7-spacegray-1-153573-6a945543.png", code: "12561",
      facts: [["Екран", "8,3\""], ["Процесор", "Apple A17 Pro"], ["Пам'ять", "8 / 128 ГБ"]],
      who: "Читання, подорожі.", args: ["Компактний і потужний"], care: ["Малий екран для малювання"], alt: "iPad", upsell: ["Чохол"] },
    { id: "ipad-air-11-m4", seg: "ipad", name: "iPad Air 11 (2026) M4 128GB", url: "https://justbuy.com.ua/ua/p/planshet-apple-ipad-air-11-2026-wi-fi-128gb-space-gray", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/7139be94-a77a-4a22-8bf7-71bffb74a338/image1image-1-5ffa94f7.png", code: "48276",
      facts: [["Екран", "11\""], ["Процесор", "Apple M4"], ["Пам'ять", "12 / 128 ГБ"]],
      who: "Навчання з Apple Pencil, нотатки.", args: ["Чип M4"], care: ["Перевір сумісний Pencil"], alt: "iPad Pro", upsell: ["Apple Pencil", "Клавіатура", "Чохол"] },
    { id: "ipad-pro-11-m5", seg: "ipad", name: "iPad Pro 11 (2025) M5 256GB", url: "https://justbuy.com.ua/ua/p/planshet-apple-ipad-pro-11-2025-wi-fi-256gb-space-black-mdwk4-mdwk4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/6edd672d-1c6a-4834-9d94-4332aea4e3c2/image1ipadpro112025spacegray1212355-b6ff808f.png", code: "41391",
      facts: [["Екран", "11\""], ["Процесор", "Apple M5"], ["Пам'ять", "12 / 256 ГБ"]],
      who: "Художники, монтаж, заміна ноутбука.", args: ["Найпотужніший iPad"], care: ["—"], alt: "iPad Air", upsell: ["Pencil", "Клавіатура", "Comfort Care"] },
    { id: "iphone-17-apple", seg: "eco", name: "iPhone 17 256GB", url: "https://justbuy.com.ua/ua/p/smartfon-apple-iphone-17-256gb-black-mg6j4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/1f49dac8-0418-4298-8f9e-bfdef4e03b90/image1image-1-c393fec0.png", code: "39826",
      facts: [["Екран", "6,3\", 120 Гц"], ["Процесор", "A19"], ["SIM", "SIM + eSIM"]], who: "Центр екосистеми.", args: ["Детально в «Смартфонах»"], care: ["Блок живлення окремо"], alt: "iPhone 17 Pro", upsell: ["AirPods", "Apple Watch"] },
    { id: "airpods-pro-3-apple", seg: "eco", name: "AirPods Pro 3", url: "https://justbuy.com.ua/ua/p/navushniki-apple-airpods-pro-3-mfhp4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/21cb54c4-4deb-4d7a-8ba1-b584e40af5bd/image1image-1-d6942d98.png", code: "39989",
      facts: [["Тип", "TWS, ANC"]], who: "До iPhone і Mac.", args: ["Автоперемикання між пристроями Apple"], care: ["—"], alt: "AirPods 4", upsell: ["Чохол"] },
    { id: "aw-series-12-apple", seg: "eco", name: "Apple Watch Series 12", url: "https://justbuy.com.ua/ua/p/smart-godinnik-apple-watch-series-12-gps-42mm-light-gold-aluminum-case-with-sand-sport-band-sm-mjed4-mjed4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/12f96e05-8655-4223-9c5a-014595a1f14f/image1image-1-83f08f43.webp", code: "64923",
      facts: [["Сумісність", "Тільки iPhone"]], who: "Власники iPhone.", args: ["Розблоковує Mac"], care: ["Тільки з iPhone"], alt: "Ultra 4", upsell: ["Ремінець"] }
  ],

  objections: [
    { o: "Mac дорогий", a: ["Порівняй за сценарієм і строком служби. MacBook Neo і Air M4 доступніші. Trade-in і оплата частинами."] },
    { o: "Я не розберусь з macOS", a: ["Перший тиждень незвично, далі простіше. Допоможемо з налаштуванням і перенесенням даних."] }
  ]
});
