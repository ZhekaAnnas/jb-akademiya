/* Категорія: Ігрові консолі. Джерела: justbuy.com.ua (10.12.2026), навчальні матеріали компанії. */
JB.register({
  id: "consoles",
  title: "Ігрові консолі",
  icon: "🎮",
  owner: "Операційний директор",
  updated: "10.12.2026",
  intro: "Консоль це «увімкнув і граєш»: без налаштувань, як на комп'ютері. Підбираємо за трьома питаннями: де грати (телевізор чи в руках), у які ігри (ексклюзиви PlayStation, Xbox, Nintendo, Steam) і диски чи цифра. Потім комплект: другий геймпад, гарнітура, пам'ять, сервіс.",
  segments: [["home", "Стаціонарні"], ["portable", "Портативні і гібридні"]],

  lessons: [
    {
      id: "cn-basics",
      title: "1. Типи консолей і як обрати",
      minutes: 6,
      blocks: [
        { t: "table", head: ["Тип", "Плюси", "Мінуси", "Приклади"], rows: [
          ["Стаціонарні", "Максимальна потужність, 4K на великому телевізорі, багато ігор і аксесуарів", "Потрібен телевізор або монітор, грати тільки вдома", "PlayStation 5, Xbox Series X / S"],
          ["Портативні", "Грати будь-де, вбудований екран і керування", "Менша потужність, менший екран", "Nintendo Switch Lite, Steam Deck"],
          ["Гібридні", "І в руках, і на телевізорі через док-станцію", "Компроміс по потужності", "Nintendo Switch OLED, Switch 2"]
        ]},
        { t: "h", v: "Три головні питання" },
        { t: "list", v: [
          "<b>Де грати?</b> Вдома на телевізорі → стаціонарна. У дорозі, у ліжку → портативна. І так, і так → гібридна.",
          "<b>У які ігри?</b> Ексклюзиви: God of War, Spider-Man → PlayStation; Halo, Forza, Game Pass → Xbox; Zelda, Mario, Pokemon → Nintendo; бібліотека Steam → Steam Deck.",
          "<b>Диски чи цифра?</b> Версія з дисководом: можна купувати і продавати диски. Цифрова дешевша, ігри тільки з онлайн-магазину."
        ]},
        { t: "tip", v: "Спитай, у що грає друг чи дитина клієнта: граючи на одній платформі, легше грати разом онлайн." }
      ],
      quiz: [
        { q: "Клієнт хоче грати і на телевізорі, і в дорозі. Що порадиш?", a: ["PS5", "Гібридну Nintendo Switch OLED або Switch 2", "Xbox Series X", "Тільки ПК"], c: 1, why: "Гібрид працює і в руках, і через док." },
        { q: "Яка платформа для ексклюзивів God of War і Spider-Man?", a: ["Xbox", "PlayStation", "Nintendo", "Steam Deck"], c: 1, why: "Ексклюзиви Sony." },
        { q: "Чим цифрова версія відрізняється від версії з дисководом?", a: ["Слабша графіка", "Немає дисковода: ігри тільки з онлайн-магазину", "Немає Wi-Fi", "Без геймпада"], c: 1, why: "Дешевша, але без дисків." }
      ]
    },
    {
      id: "cn-ps",
      title: "2. PlayStation 5",
      minutes: 6,
      blocks: [
        { t: "table", head: ["Модель", "Особливості", "Кому"], rows: [
          ["PS5 Slim (з дисководом), 1 ТБ", "Ultra HD Blu-ray: ігри і фільми на дисках; компактніший корпус", "Хто купує і продає диски, дивиться фільми"],
          ["PS5 Slim Digital Edition", "Без дисковода, та сама потужність, дешевша", "Тільки цифрові ігри"],
          ["PS5 Pro, 2 ТБ", "Потужніша графіка, покращене масштабування, більший SSD; без дисковода (дисковод продається окремо)", "4K-телевізор, максимум графіки, гра «на роки»"]
        ]},
        { t: "list", v: [
          "<b>DualSense</b>: геймпад з адаптивними курками і тактильною віддачею. Є DualSense Edge (налаштування, змінні елементи).",
          "Гарнітури під PS5: SteelSeries Arctis Nova 3P, HyperX Cloud Stinger Core for PlayStation; від Sony серія Pulse.",
          "Пам'ять: SSD можна розширити; є зовнішні диски (наприклад Seagate Game Drive for PS5 2 ТБ) для зберігання ігор.",
          "PS VR2 працює з PS5 (детально в розділі «VR і AR»)."
        ]},
        { t: "warn", v: "PS5 Pro без дисковода. Якщо клієнт хоче диски, або пропонуй окремий дисковод, або PS5 Slim з дисководом." }
      ],
      quiz: [
        { q: "Чи є дисковод у PS5 Pro?", a: ["Так", "Ні, продається окремо", "Тільки в США", "Тільки для фільмів"], c: 1, why: "Важливо сказати до оплати." },
        { q: "Клієнт купує і продає ігри на дисках. Що порадиш?", a: ["PS5 Slim Digital", "PS5 Slim з дисководом", "PS5 Pro без дисковода", "Xbox Series S"], c: 1, why: "Потрібен дисковод." }
      ]
    },
    {
      id: "cn-xbox",
      title: "3. Xbox Series X і S",
      minutes: 5,
      blocks: [
        { t: "table", head: ["Модель", "Дисковод", "Графіка", "Пам'ять", "Кому"], rows: [
          ["Series X", "4K Blu-ray", "Нативний 4K, до 120 кадрів/с", "1–2 ТБ", "4K-телевізор, максимум якості"],
          ["Series X Digital", "Немає", "Як у Series X", "1 ТБ", "Потужність без дисків"],
          ["Series S", "Немає", "1440p, масштабування до 4K", "512 ГБ або 1 ТБ", "Бюджет, компактність, Game Pass"]
        ]},
        { t: "list", v: [
          "<b>Game Pass</b>: підписка Microsoft з великою бібліотекою ігор. Найсильніший аргумент Xbox.",
          "<b>Зворотна сумісність</b>: багато ігор з попередніх Xbox.",
          "Пам'ять розширюють картою Expansion Card (наприклад WD Black C50 512 ГБ для Xbox Series X|S).",
          "Геймпади: Xbox Wireless Controller, Elite Series 2 для вимогливих гравців."
        ]}
      ],
      quiz: [
        { q: "Яка роздільна здатність у Series S?", a: ["8K", "1440p з масштабуванням до 4K", "720p", "Тільки 1080p"], c: 1, why: "Спрощена версія для бюджету." },
        { q: "Головний аргумент Xbox для геймера з малим бюджетом на ігри?", a: ["Дисковод", "Game Pass: велика бібліотека за підпискою", "Колір", "Вага"], c: 1, why: "Бібліотека ігор за підпискою." }
      ]
    },
    {
      id: "cn-portable",
      title: "4. Nintendo і портативні консолі",
      minutes: 7,
      blocks: [
        { t: "table", head: ["Модель", "Формат", "Екран", "Кому"], rows: [
          ["Switch Lite", "Тільки портативна, до телевізора не підключається", "5,5\", 1280×720", "Дитині, найдоступніша"],
          ["Switch OLED", "Гібрид (в руках і на ТВ)", "7\" OLED, яскраві кольори", "Грати багато в руках"],
          ["Switch 2", "Гібрид нового покоління", "Більший екран 1080p з HDR; на ТВ до 4K", "Нові ігри, максимум від Nintendo"],
          ["Steam Deck OLED", "Портативний ПК з SteamOS", "7,4\" OLED з HDR", "Бібліотека Steam, грати в дорозі; можна підключити до монітора"]
        ]},
        { t: "list", v: [
          "Joy-Con знімаються: двоє можуть грати на одній консолі (Switch, OLED, Switch 2). У Switch Lite контролери вбудовані.",
          "Пам'ять розширюють microSD. Для Switch 2 потрібні саме карти <b>microSD Express</b>, звичайні microSD не підходять.",
          "ASUS ROG Ally / Xbox Ally: портативні ПК на Windows (Steam, Xbox, Epic). Зараз закінчились, але питають: орієнтуйся на Steam Deck.",
          "Steam Deck Dock: підключення до монітора і телевізора."
        ]},
        { t: "warn", v: "Switch Lite не підключається до телевізора. Обов'язково скажи, якщо клієнт згадує телевізор." }
      ],
      quiz: [
        { q: "Чи можна підключити Switch Lite до телевізора?", a: ["Так", "Ні, тільки портативна", "Через Bluetooth", "Тільки з доком"], c: 1, why: "Головна відмінність Lite." },
        { q: "Яку карту пам'яті потрібно для Switch 2?", a: ["Будь-яку microSD", "microSD Express", "SD", "CFexpress"], c: 1, why: "Звичайні microSD Switch 2 не підтримує для ігор." },
        { q: "Клієнт хоче грати в ігри зі Steam у дорозі. Що порадиш?", a: ["Switch Lite", "Steam Deck OLED", "PS5", "Xbox Series S"], c: 1, why: "Портативний ПК зі Steam." }
      ]
    },
    {
      id: "cn-upsell",
      title: "5. Комплект і продаж",
      minutes: 4,
      blocks: [
        { t: "table", head: ["Що", "Фраза"], rows: [
          ["Другий геймпад", "«Грати вдвох з другом чи дитиною»"],
          ["Гарнітура", "«Голосовий чат з командою і не заважати домашнім»"],
          ["Пам'ять (SSD, карта, microSD)", "«Сучасні ігри важать 50–150 ГБ, місце закінчується швидко»"],
          ["Зарядна станція для геймпадів", "«Геймпад завжди заряджений»"],
          ["Чохол і скло (портативні)", "«Екран Switch і Steam Deck дряпається в сумці»"],
          ["Easy Care", "«Консоль працює годинами, захист на рік»"]
        ]},
        { t: "template", v: "Вітаємо в JustBuy! Щоб підібрати консоль, підкажіть: грати будете на телевізорі чи в руках, у які ігри і чи потрібні диски? Для кого консоль?" }
      ],
      quiz: [
        { q: "Що найлогічніше запропонувати до консолі сім'ї з двома дітьми?", a: ["Нічого", "Другий геймпад", "Флешку", "Мишку"], c: 1, why: "Щоб грати вдвох." }
      ]
    }
  ],

  cheats: [
    { q: "Де грати", a: "ТВ: PS5, Xbox. Руки: Switch Lite, Steam Deck. І те, і те: Switch OLED, Switch 2." },
    { q: "Ексклюзиви", a: "PlayStation: God of War, Spider-Man. Xbox: Halo, Forza, Game Pass. Nintendo: Zelda, Mario, Pokemon." },
    { q: "Без дисковода", a: "PS5 Slim Digital, PS5 Pro, Xbox Series X Digital, Series S." },
    { q: "Пам'ять", a: "Switch 2: тільки microSD Express. Xbox: Expansion Card. PS5: SSD або зовнішній диск." },
    { q: "Switch Lite", a: "Тільки в руках, до ТВ не підключається." }
  ],

  sku: [
    { id: "ps5-slim", seg: "home", name: "PlayStation 5 Slim 1 ТБ (з дисководом)", url: "https://justbuy.com.ua/ua/p/stacionarna-igrova-pristavka-sony-playstation-5-slim-1tb-1000040591", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/f3eecdd7-bf05-4370-8124-b250a57791c4/image11jpg-e7a377e2.png", code: "16406",
      facts: [["Пам'ять", "1 ТБ SSD"], ["Дисковод", "Так"], ["Процесор", "AMD Zen 2, 8 ядер / RDNA 2"]], who: "Більшість гравців PlayStation.", args: ["Диски і цифра"], care: ["—"], alt: "PS5 Slim Digital", upsell: ["Другий DualSense", "Гарнітура", "Easy Care"] },
    { id: "ps5-digital", seg: "home", name: "PlayStation 5 Slim Digital Edition", url: "https://justbuy.com.ua/ua/p/stacionarna-igrova-pristavka-sony-playstation-5-slim-digital-edition-825gb-white-1000040658", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/bd6f776b-f135-480d-a360-ca87af19208a/image1image-1-8d129676.jpg", code: "42043",
      facts: [["Пам'ять", "825 ГБ (за назвою на сайті)"], ["Дисковод", "Немає"]], who: "Тільки цифрові ігри.", args: ["Дешевша"], care: ["Без дисків"], alt: "PS5 Slim", upsell: ["Зовнішній диск", "Геймпад"] },
    { id: "ps5-pro", seg: "home", name: "PlayStation 5 Pro 2 ТБ", url: "https://justbuy.com.ua/ua/p/stacionarna-igrova-pristavka-sony-playstation-5-pro-2tb", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/fa4032c5-6b7a-49d6-b91b-ba8526254cd9/image1image-1-2669881c.jpg", code: "12617",
      facts: [["Пам'ять", "2 ТБ SSD"], ["Дисковод", "Немає (окремо)"], ["Графіка", "Покращена, для 4K"]], who: "4K-телевізор, максимум графіки.", args: ["Найпотужніша PlayStation"], care: ["Без дисковода"], alt: "PS5 Slim", upsell: ["Дисковод", "DualSense Edge", "Comfort Care"] },
    { id: "xbox-series-x", seg: "home", name: "Xbox Series X 1 ТБ", url: "https://justbuy.com.ua/ua/p/stacionarna-igrova-pristavka-microsoft-xbox-series-x-1tb-889842640816", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/e61bee6c-7d58-4f7c-993d-ef32b5c14cbb/image1image-1-d5b2e9f7.jpg", code: "21086",
      facts: [["Пам'ять", "1 ТБ"], ["Дисковод", "Blu-ray 4K UHD"], ["Графіка", "52 CU RDNA 2, 4K"]], who: "4K і Game Pass.", args: ["Потужна + диски"], care: ["Великий корпус"], alt: "Series S", upsell: ["Expansion Card", "Геймпад"] },
    { id: "xbox-series-x-2tb", seg: "home", name: "Xbox Series X 2 ТБ Galaxy Black", url: "https://justbuy.com.ua/ua/p/stacionarna-igrova-pristavka-microsoft-xbox-series-x-2-tb-galaxy-black", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/82865456-de76-4037-ab57-b31100a4e044/image1image-1-c462003b.jpg", code: "11709",
      facts: [["Пам'ять", "2 ТБ"], ["Дисковод", "Blu-ray 4K UHD"]], who: "Багато ігор, особливий дизайн.", args: ["Подвійна пам'ять"], care: ["—"], alt: "Series X 1 ТБ", upsell: ["Геймпад Elite"] },
    { id: "xbox-series-s", seg: "home", name: "Xbox Series S 512 ГБ", url: "https://justbuy.com.ua/ua/p/stacionarna-igrova-pristavka-microsoft-xbox-series-s-512gb-889842651386", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/9ff510e5-c095-436e-a786-6d84057b85b9/image1image-1-7f86b9ef.jpg", code: "20267",
      facts: [["Пам'ять", "512 ГБ"], ["Дисковод", "Немає"], ["Графіка", "1440p, до 4K масштабуванням"]], who: "Бюджет, Game Pass, дитині.", args: ["Найдоступніша і компактна"], care: ["512 ГБ мало: пропонуй карту"], alt: "Series X", upsell: ["Expansion Card", "Геймпад"] },
    { id: "switch-2", seg: "portable", name: "Nintendo Switch 2", url: "https://justbuy.com.ua/ua/p/portativna-igrova-pristavka-nintendo-switch-2-black", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/acc08e53-2600-4738-8d1e-2b2fa6b0db0a/image-1.jpg", code: "34945",
      facts: [["Формат", "Гібрид"], ["Процесор", "NVIDIA (T239)"], ["Пам'ять", "Розширення тільки microSD Express"]], who: "Нові ігри Nintendo, сім'я.", args: ["Найновіша Nintendo"], care: ["microSD Express"], alt: "Switch OLED", upsell: ["microSD Express", "Pro Controller", "Чохол і скло"] },
    { id: "switch-oled", seg: "portable", name: "Nintendo Switch OLED", url: "https://justbuy.com.ua/ua/p/portativna-igrova-pristavka-nintendo-switch-oled-with-neon-blue-and-neon-red-joy-con", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/b3e61581-0ded-4325-8a96-a204a53bc853/image-2.jpg", code: "20878",
      facts: [["Формат", "Гібрид"], ["Екран", "7\" OLED"]], who: "Багато грати в руках.", args: ["Яскравий OLED"], care: ["Потужність як у звичайної Switch"], alt: "Switch 2", upsell: ["microSD", "Чохол"] },
    { id: "switch-lite", seg: "portable", name: "Nintendo Switch Lite", url: "https://justbuy.com.ua/ua/p/portativna-igrova-pristavka-nintendo-switch-lite-coral-045496453176-045496453176", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/08c92774-c0fc-4b74-bf3b-5ca818759b63/image1image-1-1346cc05.webp", code: "20873",
      facts: [["Формат", "Тільки портативна"], ["Екран", "5,5\", 1280×720"]], who: "Дитині, найдоступніша Nintendo.", args: ["Легка і компактна"], care: ["Без ТВ"], alt: "Switch OLED", upsell: ["Чохол", "Скло"] },
    { id: "steam-deck-oled", seg: "portable", name: "Steam Deck OLED 512 ГБ", url: "https://justbuy.com.ua/ua/p/portativna-igrova-pristavka-valve-steam-deck-oled-512-gb", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/264f1cb2-5b80-459d-a4b7-ec07ab9fdbb0/preview/4238017405.jpg", code: "16405",
      facts: [["Формат", "Портативний ПК, SteamOS"], ["Екран", "OLED"], ["Процесор", "AMD APU Zen 2 + RDNA 2"], ["Комплект", "Чохол"]], who: "Бібліотека Steam у дорозі.", args: ["Ігри зі Steam", "Можна до монітора"], care: ["Деякі ігри можуть не підтримуватись"], alt: "Switch 2", upsell: ["Steam Deck Dock", "Скло", "microSD"] }
  ],

  objections: [
    { o: "Краще купити комп'ютер", a: ["Консоль дешевша за ігровий ПК, не потребує налаштувань, ігри оптимізовані. Steam Deck якщо потрібен саме Steam."] },
    { o: "Ігри дорогі", a: ["Game Pass і PS Plus дають бібліотеку ігор за підпискою. Версія з дисководом дозволяє купувати вживані диски."] }
  ]
});
