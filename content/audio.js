/* Категорія: Навушники та аудіо. Джерела: justbuy.com.ua, hotline.ua (09.12.2026). */
JB.register({
  id: "audio",
  title: "Навушники та аудіо",
  icon: "🎧",
  owner: "Операційний директор",
  updated: "09.12.2026",
  intro: "Навушники купують під сценарій: дорога і метро (шумозаглушення), спорт (надійна посадка), робота і дзвінки (мікрофон), ігри (ігрова гарнітура). Друге питання: телефон клієнта. AirPods найкращі з iPhone, Galaxy Buds із Samsung.",
  segments: [["tws", "TWS-вкладиші"], ["over", "Повнорозмірні"], ["gaming", "Ігрові"]],

  lessons: [
    {
      id: "au-basics",
      title: "1. Типи навушників і функції",
      minutes: 6,
      blocks: [
        { t: "table", head: ["Тип", "Плюси", "Мінуси", "Приклади"], rows: [
          ["TWS-вкладиші (без вушних амбушур)", "Легкі, не тиснуть", "Слабше ізолюють шум", "AirPods 4, AirPods 4 з ANC"],
          ["TWS внутрішньоканальні (з амбушурами)", "Кращий бас і шумоізоляція", "Комусь незручно в каналі", "AirPods Pro 3, Galaxy Buds4 Pro"],
          ["Накладні", "Компактні, довга батарея", "Тиснуть при довгому носінні", "Marshall Major V (до 100 год)"],
          ["Повнорозмірні", "Найкращий звук і шумозаглушення", "Більші, важчі", "Sony WH-1000XM6, AirPods Max 2"],
          ["Ігрові гарнітури", "Мікрофон для команди, об'ємний звук", "Великі", "HATOR Hypergang 3, Razer Blackshark V2 X, HyperX Cloud III S"]
        ]},
        { t: "h", v: "Функції" },
        { t: "list", v: [
          "<b>ANC (активне шумозаглушення)</b>: гасить гул метро, літака. Є в AirPods Pro 3, AirPods 4 ANC, AirPods Max 2, Galaxy Buds4 Pro, Sony WH-1000XM6.",
          "<b>Режим прозорості</b>: чути світ навколо, не знімаючи навушники.",
          "<b>Кодеки</b>: AAC найкраще з iPhone, LDAC (Sony) і SSC (Samsung) для високої якості з Android.",
          "<b>Дротове підключення</b>: Razer Blackshark V2 X дротова (3,5 мм / USB). Бездротові ігрові мають адаптер з низькою затримкою."
        ]},
        { t: "warn", v: "AirPods 4 є у двох версіях: без ANC (MXP63) і з ANC (MXP93). Різниця в ціні, обов'язково уточнюй." }
      ],
      quiz: [
        { q: "Клієнт щодня їздить у метро і каже: «Хочу не чути цього гулу». На яку функцію звернеш увагу?", a: ["Режим прозорості, щоб чути світ", "Кодек LDAC для високої якості", "ANC (активне шумозаглушення)", "Довга автономність до 100 год"], c: 2, why: "ANC гасить гул метро і літака." },
        { q: "Клієнт каже: «Затички в каналі мені незручні, але шумозаглушення хочу». Що порадиш?", a: ["AirPods 4 з ANC", "AirPods Pro 3", "AirPods 4 без ANC", "Galaxy Buds4 Pro"], c: 0, why: "Це вкладиші без амбушур, але з активним шумозаглушенням." },
        { q: "Колега продав AirPods 4, а клієнт повернувся: «Де шумозаглушення?». Що колега зробив не так?", a: ["Не увімкнув клієнту режим прозорості", "Не порадив кодек AAC для iPhone", "Не запропонував чохол для кейса", "Не уточнив версію: з ANC чи без"], c: 3, why: "AirPods 4 є у двох версіях, MXP63 без ANC і MXP93 з ANC." },
        { q: "Геймер просить недорогу дротову гарнітуру з топу. Що покажеш?", a: ["HyperX Cloud III S Wireless", "Razer Blackshark V2 X", "HATOR Hypergang 3 Wireless", "Sony WH-1000XM6"], c: 1, why: "Razer Blackshark V2 X дротова, 3,5 мм або USB." },
        { q: "Клієнт у навушниках з ANC хоче чути оголошення на вокзалі, не знімаючи їх. Що покажеш?", a: ["Кодек SSC", "Режим низької затримки", "Режим прозорості", "Об'ємний звук"], c: 2, why: "Режим прозорості пропускає звуки навколо." },
        { q: "Клієнт носить навушники весь робочий день і скаржиться, що старі тиснуть. Який тип порадиш?", a: ["TWS-вкладиші", "Накладні", "Повнорозмірні", "Ігрову гарнітуру"], c: 0, why: "Вкладиші легкі й не тиснуть, а накладні тиснуть при довгому носінні." }
      ]
    },
    {
      id: "au-select",
      title: "2. Підбір і допродаж",
      minutes: 5,
      blocks: [
        { t: "list", v: [
          "«Який у вас телефон?» → iPhone: AirPods; Samsung: Galaxy Buds; інший Android: Sony, Marshall.",
          "«Де будете слухати: дорога, офіс, спорт, ігри?»",
          "«Заважають вкладиші у вухах чи навпаки подобаються?»"
        ]},
        { t: "case", title: "iPhone, дорога і дзвінки", v: "AirPods Pro 3 (ANC, герметичні). Хто не любить «затички»: AirPods 4 з ANC." },
        { t: "case", title: "Samsung", v: "Galaxy Buds4 Pro: ANC, Bluetooth 6.1, кодек SSC, режим прозорості." },
        { t: "case", title: "Найкраща тиша і звук у дорозі", v: "Sony WH-1000XM6 (ANC, LDAC). Для екосистеми Apple: AirPods Max 2." },
        { t: "case", title: "Стиль і довга батарея", v: "Marshall Major V: до 100 год, складні." },
        { t: "case", title: "Ігри", v: "HyperX Cloud III S Wireless (до 200 год, бездротовий адаптер + Bluetooth), HATOR Hypergang 3 Wireless (підсвічування), Razer Blackshark V2 X (дротова, недорога)." },
        { t: "table", head: ["Допродаж", "Фраза"], rows: [
          ["Чохол для кейса AirPods / Buds", "«Кейс дряпається і ковзає»"],
          ["Зарядний блок", "«Швидка зарядка кейса»"],
          ["Easy Care / ТехноРятівник", "«Навушники часто губляться і падають, кейс тріскається»"]
        ]}
      ],
      quiz: [
        { q: "Власник Samsung хоче TWS з шумозаглушенням. Що порадиш?", a: ["AirPods Pro 3", "AirPods 4 з ANC (MXP93)", "Marshall Major V", "Galaxy Buds4 Pro"], c: 3, why: "Екосистема Samsung і кодек SSC." },
        { q: "Клієнт з iPhone часто літає і хоче повнорозмірні з ANC. Що покажеш першим?", a: ["Marshall Major V", "AirPods Max 2", "AirPods 4 з ANC", "HATOR Hypergang 3"], c: 1, why: "Для екосистеми Apple серед повнорозмірних з ANC це AirPods Max 2." },
        { q: "Клієнт з Android (не Samsung) хоче повнорозмірні з ANC і якісним звуком. Що порадиш?", a: ["Sony WH-1000XM6", "AirPods Max 2", "Marshall Major V", "Galaxy Buds4 Pro"], c: 0, why: "Sony має ANC і кодек LDAC для Android." },
        { q: "Клієнт: «Заряджати не люблю, хочу складні накладні, щоб кидати в рюкзак». Що покажеш?", a: ["AirPods Max 2 з ANC", "Sony WH-1000XM6", "Marshall Major V", "AirPods 4"], c: 2, why: "Marshall Major V складні й працюють до 100 год." },
        { q: "Геймер хоче бездротову гарнітуру, щоб підключати і через адаптер, і по Bluetooth, і рідко заряджати. Що порадиш?", a: ["Razer Blackshark V2 X", "HATOR Hypergang 3 Wireless (RGB)", "Sony WH-1000XM6", "HyperX Cloud III S Wireless"], c: 3, why: "HyperX має адаптер + Bluetooth і до 200 год роботи." },
        { q: "Клієнт купує AirPods Pro 3 і каже: «Я вічно все гублю і впускаю». Що запропонуєш?", a: ["Зарядний блок", "Easy Care / ТехноРятівник", "Додатковий кабель USB-C", "Нічого, вони міцні"], c: 1, why: "Навушники часто губляться і падають, а кейс тріскається." }
      ]
    }
  ],

  cheats: [
    { q: "ANC є в", a: "AirPods Pro 3, AirPods 4 ANC (MXP93), AirPods Max 2, Galaxy Buds4 Pro, Sony WH-1000XM6." },
    { q: "AirPods 4: дві версії", a: "MXP63 без ANC, MXP93 з ANC." },
    { q: "Під iPhone / Samsung / Android", a: "iPhone: AirPods. Samsung: Galaxy Buds. Інші: Sony (LDAC), Marshall." },
    { q: "Ігрові", a: "HyperX Cloud III S Wireless (до 200 год), HATOR Hypergang 3 Wireless, Razer Blackshark V2 X (дротова)." },
    { q: "Гарантія", a: "На AirPods базова 1 міс (дивись у картці), пропонуй Easy Care." }
  ],

  sku: [
    { id: "airpods-pro-3", seg: "tws", rank: 1, name: "Apple AirPods Pro 3", url: "https://justbuy.com.ua/ua/p/navushniki-apple-airpods-pro-3-mfhp4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/21cb54c4-4deb-4d7a-8ba1-b584e40af5bd/image1image-1-d6942d98.png", code: "39989",
      facts: [["Тип", "TWS, герметичні"], ["ANC", "Так"], ["Гарантія магазину", "Базова 1 міс"]], who: "Власники iPhone: дорога, дзвінки.", args: ["Найпопулярніші навушники на Hotline", "ANC"], care: ["Базова гарантія 1 міс"], alt: "AirPods 4 ANC", upsell: ["Чохол для кейса", "Easy Care"] },
    { id: "airpods-4", seg: "tws", rank: 4, name: "Apple AirPods 4 (без ANC)", url: "https://justbuy.com.ua/ua/p/navushniki-apple-airpods-4-mxp63-mxp63", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/676412e6-8f24-4e72-87e4-549f6f20ce4d/image1image-1-9db36c7d.png", code: "12331",
      facts: [["Тип", "TWS-вкладиші"], ["ANC", "Ні"]], who: "Хто не любить «затички», бюджетніше.", args: ["Легкі вкладиші"], care: ["Без шумозаглушення"], alt: "AirPods 4 ANC", upsell: ["Чохол"] },
    { id: "airpods-4-anc", seg: "tws", rank: 9, name: "Apple AirPods 4 with ANC", url: "https://justbuy.com.ua/ua/p/navushniki-apple-airpods-4-with-active-noise-cancellation-mxp93", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/d1b89cf6-dacb-4374-b4e5-41275cbf3e99/image1image-1-9db36c7d.png", code: "12330",
      facts: [["Тип", "TWS-вкладиші"], ["ANC", "Так"]], who: "Вкладиші, але з шумозаглушенням.", args: ["ANC без амбушур"], care: ["Ізоляція слабша за Pro"], alt: "AirPods Pro 3", upsell: ["Чохол", "Easy Care"] },
    { id: "airpods-max-2", seg: "over", rank: 12, name: "Apple AirPods Max 2", url: "https://justbuy.com.ua/ua/p/navushniki-z-mikrofonom-apple-airpods-max-2-midnight", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/bc064457-6926-4098-b01a-654139d8f0de/image1423432432243-ea52bb00.png", code: "49911",
      facts: [["Тип", "Повнорозмірні"], ["ANC", "Так"]], who: "Преміум-звук в екосистемі Apple.", args: ["Повнорозмірні з ANC"], care: ["Дорогі і важчі"], alt: "Sony WH-1000XM6", upsell: ["Comfort Care"] },
    { id: "galaxy-buds4-pro", seg: "tws", rank: 8, name: "Samsung Galaxy Buds4 Pro", url: "https://justbuy.com.ua/ua/p/navushniki-tws-samsung-galaxy-buds4-pro-black-sm-r640nzka-sm-r640nzka", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/0e93b9ce-0614-400c-9b0c-f8be2f598476/preview/5620788465.jpg", code: "48248",
      facts: [["Тип", "TWS, внутрішньоканальні"], ["ANC", "Так"], ["Bluetooth", "6.1"], ["Кодеки", "SSC / AAC / SBC / LC3"], ["Режим прозорості", "Так"]], who: "Власники Samsung.", args: ["Кодек SSC", "ANC і прозорість"], care: ["Найкраще з Samsung"], alt: "AirPods Pro 3 (для iPhone)", upsell: ["Чохол", "Easy Care"] },
    { id: "marshall-major-v", seg: "over", rank: 13, name: "Marshall Major V", url: "https://justbuy.com.ua/ua/p/navushniki-z-mikrofonom-marshall-major-v-black-1006832-1006832", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/4469d83f-cbb9-49d6-92a5-1e00b1fa286f/preview/4898647665.jpg", code: "14589",
      facts: [["Тип", "Накладні, складні"], ["Робота", "до 100 год"], ["Bluetooth", "5.3"], ["Кабель", "Знімний, 3,5 мм"]], who: "Стиль, довга батарея.", args: ["До 100 годин", "Культовий дизайн"], care: ["ANC у характеристиках на сайті не вказано"], alt: "Sony WH-1000XM6", upsell: ["Чохол"] },
    { id: "sony-wh1000xm6", seg: "over", rank: 17, name: "Sony WH-1000XM6", url: "https://justbuy.com.ua/ua/p/navushniki-z-mikrofonom-sony-wh-1000xm6-midnight-blue-wh1000xm6lce7-wh1000xm6lce7", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/24b5ae3f-9194-4cce-b8bc-5958528b666b/preview/5468909645.jpg", code: "37008",
      facts: [["Тип", "Повнорозмірні"], ["ANC", "Так"], ["Кодеки", "LDAC, AAC, SBC, LC3"], ["Кабель", "3,5 мм, знімний"]], who: "Перельоти, дорога, найкраща тиша.", args: ["Флагманське ANC", "LDAC для Android"], care: ["Великі для бігу"], alt: "AirPods Max 2", upsell: ["Easy Care"] },
    { id: "hator-hypergang-3w", seg: "gaming", rank: 6, name: "HATOR Hypergang 3 Wireless", url: "https://justbuy.com.ua/ua/p/navushniki-z-mikrofonom-hator-hypergang-3-wireless-black-esh55-esh55", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/a8ade309-bf53-49a5-a86a-e1ce7355cbd1/image1image-1-fd78bd2d.png", code: "57021",
      facts: [["Тип", "Ігрова, повнорозмірна"], ["Підключення", "Бездротове"], ["Динаміки", "40 мм"], ["Підсвічування", "Так"]], who: "Геймери.", args: ["Український бренд", "Бездротова з підсвічуванням"], care: ["—"], alt: "HyperX Cloud III S", upsell: ["Підставка"] },
    { id: "razer-blackshark-v2x", seg: "gaming", rank: 7, name: "Razer Blackshark V2 X", url: "https://justbuy.com.ua/ua/p/navushniki-z-mikrofonom-razer-blackshark-v2-x-black-rz04-03240100-r3m1-rz04-03240100-r3m1", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/89b1704f-eb3a-4945-9025-281838eb22ae/razer_blackshark_v2_x_2.png", code: "42948",
      facts: [["Тип", "Ігрова, дротова"], ["Підключення", "3,5 мм / USB"], ["Динаміки", "50 мм"]], who: "Недорога гарнітура для ПК і консолей.", args: ["Великі динаміки 50 мм", "Без зарядки: дротова"], care: ["Дротова"], alt: "HATOR Hypergang 3", upsell: ["—"] },
    { id: "hyperx-cloud3s-w", seg: "gaming", rank: 11, name: "HyperX Cloud III S Wireless", url: "https://justbuy.com.ua/ua/p/navushniki-z-mikrofonom-hyperx-cloud-iii-s-wireless-blackred-a59z0aa-a59z0aa", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/ff075d95-df40-4822-b1ab-51a64f8a687d/image1image1image-1-5b9551cc-5b9551cc.jpg", code: "50335",
      facts: [["Тип", "Ігрова, бездротова"], ["Робота", "до 200 год"], ["Динаміки", "53 мм"], ["Зв'язок", "Адаптер + Bluetooth 5.3"]], who: "Геймери, яким важлива автономність.", args: ["До 200 годин", "Адаптер і Bluetooth"], care: ["—"], alt: "HATOR Hypergang 3", upsell: ["Easy Care"] }
  ],

  objections: [
    { o: "Дорого за навушники", a: ["Порівняй щоденне використання: 2–3 роки щодня.", "Альтернатива без ANC або попереднє покоління."] },
    { o: "Загублю один навушник", a: ["У AirPods / Galaxy Buds є пошук через телефон.", "ТехноРятівник / Easy Care для поломок."] }
  ]
});
