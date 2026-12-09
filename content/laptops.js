/* Категорія: Ноутбуки (Windows). Джерела: justbuy.com.ua (09.12.2026). Рейтинг Hotline додамо окремо. */
JB.register({
  id: "laptops",
  title: "Ноутбуки",
  icon: "💻",
  owner: "Операційний директор",
  updated: "09.12.2026",
  intro: "Більшість наших популярних ноутбуків ігрові. Підбираємо за задачами: ігри (дивимось відеокарту), навчання і офіс (вага, батарея, екран). Важливий нюанс: багато моделей продаються без Windows (DOS). Про це треба сказати і запропонувати рішення.",
  segments: [["office", "Навчання й робота"], ["gaming", "Ігрові"], ["top", "Топові ігрові"]],

  lessons: [
    {
      id: "lp-basics",
      title: "1. З чого складається ноутбук",
      minutes: 7,
      blocks: [
        { t: "table", head: ["Компонент", "На що впливає", "Орієнтир"], rows: [
          ["Процесор (CPU)", "Швидкість роботи програм", "Intel Core Ultra 5/7/9, Core i5; AMD Ryzen 5/7, Ryzen AI 7"],
          ["Відеокарта (GPU)", "Ігри, монтаж, 3D", "Вбудована (Intel Arc) для офісу; NVIDIA RTX 5050 → 5060 → 5070 Ti для ігор"],
          ["Оперативна пам'ять", "Скільки програм і вкладок одночасно", "16 ГБ мінімум зараз; 32 ГБ для монтажу"],
          ["SSD", "Місце для ігор і файлів", "512 ГБ базово; ігри важать 50–150 ГБ, тож геймерам 1 ТБ"],
          ["Екран", "Якість і плавність", "IPS або OLED; 144–240 Гц для ігор, 60 Гц достатньо для офісу"],
          ["Маса", "Чи зручно носити", "1,2 кг ультрабук; 2,1–2,7 кг ігровий"]
        ]},
        { t: "warn", v: "<b>DOS = без Windows.</b> У картці «Операційна система: DOS» означає, що Windows не встановлено. Клієнт вдома увімкне ноутбук і побачить чорний екран. Завжди проговорюй це і пропонуй рішення до оплати." },
        { t: "tip", v: "Ігровому ноутбуку потрібна розетка: під навантаженням батареї вистачає ненадовго. Для навчання і дороги краще легкий ультрабук." }
      ],
      quiz: [
        { q: "У картці «Операційна система: DOS». Що це означає для клієнта?", a: ["Особлива швидка Windows", "Windows не встановлено", "Тільки ігри", "Linux"], c: 1, why: "Обов'язково говоримо до оплати." },
        { q: "Що найважливіше для ігор?", a: ["Маса", "Відеокарта", "Колір", "Кількість USB"], c: 1, why: "Ігри навантажують відеокарту." },
        { q: "Скільки оперативної пам'яті радимо зараз мінімум?", a: ["4 ГБ", "8 ГБ", "16 ГБ", "64 ГБ"], c: 2, why: "Сучасні програми й ігри." }
      ]
    },
    {
      id: "lp-select",
      title: "2. Підбір під задачу",
      minutes: 6,
      blocks: [
        { t: "list", v: ["«Для чого ноутбук: навчання, офіс, ігри, монтаж?»", "«Які ігри чи програми?»", "«Носитимете з собою?»", "«Чи є Windows, чи потрібна?»"] },
        { t: "case", title: "Навчання, офіс, поїздки", v: "ASUS Zenbook 14 OLED (1,2 кг, OLED, Intel Core Ultra 5, Windows 11 Home). Власнику iPhone: MacBook з категорії «Apple»." },
        { t: "case", title: "Ігри, старт", v: "RTX 5050: Lenovo LOQ 15, Acer Nitro V 16 (Windows 11), MSI Cyborg 15." },
        { t: "case", title: "Ігри, золота середина", v: "RTX 5060: ASUS TUF Gaming A16, Lenovo Legion 5 (OLED 165 Гц, 1,87 кг)." },
        { t: "case", title: "Ігри без компромісів", v: "RTX 5070 Ti: Acer Predator Helios Neo 16S (32 ГБ, 1 ТБ, OLED 240 Гц), MSI Vector 16 HX, Acer Nitro 16." }
      ],
      quiz: [
        { q: "Студент носить ноутбук щодня, ігри не потрібні. Що?", a: ["MSI Vector 16", "ASUS Zenbook 14 OLED", "Predator Helios", "TUF A16"], c: 1, why: "1,2 кг і Windows у комплекті." },
        { q: "Яка відеокарта сильніша?", a: ["RTX 5050", "RTX 5060", "RTX 5070 Ti", "Intel Arc 130T"], c: 2, why: "Серед перелічених найпотужніша." }
      ]
    },
    {
      id: "lp-upsell",
      title: "3. Комплект і сервіс",
      minutes: 4,
      blocks: [
        { t: "table", head: ["Що", "Фраза"], rows: [
          ["Windows (для моделей з DOS)", "«Ноутбук без системи: потрібна Windows, щоб одразу працювати»"],
          ["Мишка, ігрова гарнітура", "«У грі тачпадом не пограєш»"],
          ["Рюкзак / сумка", "«Ігровий ноутбук важить понад 2 кг»"],
          ["Охолоджувальна підставка", "«Менше нагрівається, тихіше працює»"],
          ["Easy Care / ТехноРятівник", "«Розлитий чай і падіння: найчастіші ремонти ноутбуків»"]
        ]},
        { t: "tip", v: "Для ігрового ноутбука запропонуй станцію з категорії «Зарядні станції»: під навантаженням він бере 150–300 Вт." }
      ],
      quiz: [
        { q: "Клієнт бере ноутбук з DOS. Перша пропозиція?", a: ["Чохол", "Рішення з Windows", "Нічого", "Флешка"], c: 1, why: "Без системи ноутбук не готовий до роботи." }
      ]
    }
  ],

  cheats: [
    { q: "DOS", a: "Без Windows. Кажи до оплати і пропонуй рішення." },
    { q: "Відеокарти", a: "RTX 5050 старт → 5060 середина → 5070 Ti топ. Вбудована Intel Arc для офісу." },
    { q: "Пам'ять", a: "16 ГБ мінімум, 32 ГБ монтаж. SSD 512 ГБ, геймерам 1 ТБ." },
    { q: "Легкі", a: "Zenbook 14 OLED 1,2 кг; Legion 5 1,87 кг (найлегший ігровий у підборі)." }
  ],

  sku: [
    { id: "asus-tuf-a16-5060", seg: "gaming", name: "ASUS TUF Gaming A16 (RTX 5060)", url: "https://justbuy.com.ua/ua/p/noutbuk-asus-tuf-gaming-a16-fa608umi-fa608umi-r7165-fa608umi-r7165", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/673d5036-f87f-4ec9-a32c-0498663117d1/image131-73785459.png", code: "62841",
      facts: [["Процесор", "AMD Ryzen 7 260"], ["Відеокарта", "RTX 5060"], ["Пам'ять", "16 ГБ / 512 ГБ"], ["Екран", "16\" IPS 144 Гц"], ["ОС", "DOS (без Windows)"], ["Маса", "2,2 кг"]],
      who: "Ігри: золота середина.", args: ["Міцна серія TUF"], care: ["Без Windows"], alt: "Legion 5", upsell: ["Windows", "Мишка", "Гарнітура"] },
    { id: "lenovo-loq-15", seg: "gaming", name: "Lenovo LOQ 15 (RTX 5050)", url: "https://justbuy.com.ua/ua/p/noutbuk-lenovo-loq-15ahp10-83jg003dpb-83jg003dpb", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/5640322c-7cfe-447b-ba96-7557e706c456/image-1.jpg", code: "44528",
      facts: [["Процесор", "AMD Ryzen 5 220"], ["Відеокарта", "RTX 5050"], ["Пам'ять", "16 ГБ / 512 ГБ"], ["Екран", "IPS 144 Гц"], ["ОС", "DOS"]],
      who: "Перший ігровий ноутбук.", args: ["Доступний вхід в ігри"], care: ["Без Windows"], alt: "Acer Nitro V 16", upsell: ["Windows", "Мишка"] },
    { id: "acer-nitro-v16", seg: "gaming", name: "Acer Nitro V 16 AI (RTX 5050)", url: "https://justbuy.com.ua/ua/p/noutbuk-acer-nitro-v-16-ai-anv16-42-r309-nhu2naa001-nhu2naa001", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/aed03100-a39a-422a-a348-88e3e2a3fea3/image-1.jpg", code: "44106",
      facts: [["Процесор", "AMD Ryzen 5 240"], ["Відеокарта", "RTX 5050"], ["Екран", "IPS 180 Гц"], ["ОС", "Windows 11 Home"], ["Маса", "2,44 кг"]],
      who: "Старт в ігри з Windows з коробки.", args: ["Windows уже встановлено", "180 Гц"], care: ["Важкий"], alt: "LOQ 15", upsell: ["Мишка", "Рюкзак"] },
    { id: "msi-cyborg-15", seg: "gaming", name: "MSI Cyborg 15 (RTX 5050)", url: "https://justbuy.com.ua/ua/p/noutbuk-msi-cyborg-15-b13wekg-b13wekg-629xpl-b13wekg-629xpl", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/6caded5a-0302-42d8-ac5f-8a9d6887066c/image-1.jpg", code: "44519",
      facts: [["Процесор", "Intel Core i5-13420H"], ["Відеокарта", "RTX 5050"], ["Екран", "IPS 144 Гц"], ["ОС", "DOS"], ["Маса", "2,1 кг"]],
      who: "Легший ігровий старт.", args: ["2,1 кг"], care: ["Під замовлення: уточни термін"], alt: "LOQ 15", upsell: ["Windows"] },
    { id: "lenovo-legion-5", seg: "gaming", name: "Lenovo Legion 5 (RTX 5060, OLED)", url: "https://justbuy.com.ua/ua/p/noutbuk-lenovo-legion-5-15ahp11-83q7002apb-83q7002apb", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/0bb1457f-8618-45d6-8102-9448a53ca8f0/image1image-1-d6b3a343.png", code: "62963",
      facts: [["Процесор", "AMD Ryzen 7 250"], ["Відеокарта", "RTX 5060"], ["Екран", "OLED 165 Гц"], ["Маса", "1,87 кг"], ["ОС", "DOS"]],
      who: "Ігри і робота, коли важить вага.", args: ["OLED", "Найлегший ігровий у підборі"], care: ["Під замовлення"], alt: "TUF A16", upsell: ["Windows", "Рюкзак"] },
    { id: "acer-nitro-16-5070ti", seg: "top", name: "Acer Nitro 16 AI (RTX 5070 Ti)", url: "https://justbuy.com.ua/ua/p/noutbuk-acer-nitro-16-ai-an16-61-nhqzuep001-nhqzuep001", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/b3e9200a-4d60-41bc-b059-b2bd4d82bd93/image1image-1-18fe9e8b.png", code: "63080",
      facts: [["Процесор", "AMD Ryzen AI 7 350"], ["Відеокарта", "RTX 5070 Ti"], ["Пам'ять", "16 ГБ / 1 ТБ"], ["Екран", "IPS 180 Гц"], ["ОС", "DOS"]],
      who: "Топова відеокарта дешевше флагманів.", args: ["RTX 5070 Ti", "1 ТБ"], care: ["Під замовлення", "Без Windows"], alt: "Helios Neo 16S", upsell: ["Windows", "Гарнітура"] },
    { id: "msi-vector-16", seg: "top", name: "MSI Vector 16 HX AI (RTX 5070 Ti)", url: "https://justbuy.com.ua/ua/p/noutbuk-msi-vector-16-hx-ai-a2xwhg-a2xwhg-275us-a2xwhg-275us", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/4437bdf5-486f-47e8-84f6-dea032f1e897/image1image-1-af3d2fed.png", code: "62880",
      facts: [["Процесор", "Intel Core Ultra 7 255HX"], ["Відеокарта", "RTX 5070 Ti"], ["Пам'ять", "16 ГБ / 1 ТБ"], ["ОС", "Windows 11 Home"], ["Маса", "2,7 кг"]],
      who: "Потужні ігри з Windows.", args: ["Windows уже є"], care: ["Важкий"], alt: "Nitro 16", upsell: ["Підставка", "Гарнітура"] },
    { id: "acer-helios-neo-16s", seg: "top", name: "Acer Predator Helios Neo 16S AI", url: "https://justbuy.com.ua/ua/p/noutbuk-acer-predator-helios-neo-16s-ai-phn16s-71-98rf-nhu0kaa001-nhu0kaa001", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/9ffc732e-99d8-455c-b880-b5cb1dd8795d/image-1.jpg", code: "44128",
      facts: [["Процесор", "Intel Core Ultra 9 275HX"], ["Відеокарта", "RTX 5070 Ti"], ["Пам'ять", "32 ГБ / 1 ТБ"], ["Екран", "OLED 240 Гц"], ["ОС", "Windows 11 Home"]],
      who: "Найвимогливіші гравці і стрімери.", args: ["32 ГБ, OLED 240 Гц"], care: ["Дорогий"], alt: "MSI Vector 16", upsell: ["Comfort Care", "Гарнітура"] },
    { id: "asus-zenbook-14", seg: "office", name: "ASUS Zenbook 14 OLED", url: "https://justbuy.com.ua/ua/p/noutbuk-asus-zenbook-14-oled-ux3405ca-silver-ux3405ca-qd1247w-ux3405ca-qd1247w", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/c4d15d0b-7cd5-4c44-8abc-c6a25c1757d0/image1image-1-2490c168.png", code: "62842",
      facts: [["Процесор", "Intel Core Ultra 5 225H"], ["Графіка", "Intel Arc 130T"], ["Пам'ять", "16 ГБ / 512 ГБ"], ["Екран", "14\" OLED"], ["ОС", "Windows 11 Home"], ["Маса", "1,2 кг"]],
      who: "Навчання, офіс, поїздки.", args: ["1,2 кг", "OLED", "Windows є"], care: ["Не для важких ігор"], alt: "MacBook Air", upsell: ["Чохол", "Мишка", "Easy Care"] }
  ],

  objections: [
    { o: "Без Windows? Тоді не беру", a: ["Пропонуй рішення з Windows або модель з Windows 11 у комплекті (Nitro V 16, Vector 16, Helios, Zenbook)."] },
    { o: "Ігровий ноутбук гучний", a: ["Під навантаженням так, у звичайних задачах тихий. Підставка з охолодженням допомагає."] }
  ]
});
