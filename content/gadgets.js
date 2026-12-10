/* Категорія: Гаджети (смарт-годинники, фітнес-браслети). Джерела: justbuy.com.ua, hotline.ua (09.12.2026). */
JB.register({
  id: "gadgets",
  title: "Гаджети",
  icon: "⌚",
  owner: "Операційний директор",
  updated: "09.12.2026",
  intro: "Перше питання завжди: який у клієнта телефон. Apple Watch працює тільки з iPhone. Samsung Galaxy Watch на Wear OS працює з Android. Garmin і Xiaomi працюють з обома. Далі: спорт чи щоденне носіння, і скільки днів без зарядки потрібно.",
  segments: [["apple", "Apple Watch"], ["android", "Samsung"], ["sport", "Garmin і браслети"]],

  lessons: [
    {
      id: "gd-basics",
      title: "1. Як обрати годинник",
      minutes: 6,
      blocks: [
        { t: "table", head: ["Сценарій", "Що радимо", "Чому"], rows: [
          ["iPhone, щодня", "Apple Watch Series 12 або SE 3", "Сповіщення, оплата, тренування; SE 3 дешевший"],
          ["iPhone, екстрим і подорожі", "Apple Watch Ultra 4", "Титан, до 50 год, 4G/5G"],
          ["Android (Samsung)", "Galaxy Watch8 Classic, Watch Ultra2", "Wear OS, ЕКГ, NFC; Ultra2 з LTE і до 60 год"],
          ["Біг, тріатлон, гори", "Garmin Fenix 9 Pro, Venu 4", "Fenix до 31 дня, Venu до 12 днів"],
          ["Простий трекер кроків і сну", "Xiaomi Smart Band 11 Active", "До 8 днів, iOS і Android, недорого"]
        ]},
        { t: "warn", v: "Apple Watch не працює з Android. Galaxy Watch на Wear OS не підключиться до iPhone. Перевір телефон клієнта до оплати, це найчастіша причина повернень." },
        { t: "list", v: [
          "<b>GPS / 4G (LTE, Cellular)</b>: версія з 4G дзвонить без телефона. Apple Watch Ultra 4 і Galaxy Watch Ultra2 LTE з 4G; Series 12 GPS і SE 3 GPS без.",
          "<b>NFC</b>: оплата годинником (є в Apple, Samsung, Garmin з топу).",
          "<b>Розмір корпусу</b>: 40–42 мм на тонке зап'ястя, 44–46 мм на велике. Дай приміряти.",
          "<b>ЕКГ</b>: є в Galaxy Watch, Garmin Fenix 9 Pro і Venu 4 (за характеристиками на сайті)."
        ]}
      ],
      quiz: [
        { q: "У клієнта Samsung, але він хоче Apple Watch. Що скажеш?", a: ["Apple Watch не працює з Android: порадь Galaxy Watch або Garmin", "Підійде: встановіть програму Watch з Google Play і підключіть", "Підійде, але без оплати, сповіщень і тренувань на годиннику", "Підійде лише версія з 4G, бо вона працює без телефона взагалі"], c: 0, why: "Apple Watch працює тільки з iPhone, інакше буде повернення." },
        { q: "Клієнт бігає марафони і ходить у гори на тиждень, не хоче часто заряджати. Що порадиш?", a: ["Ultra 4, до 50 год", "Galaxy Watch Ultra2 LTE, до 60 годин", "Garmin Fenix 9 Pro, до 31 дня", "Xiaomi Smart Band 11 Active, до 8 днів"], c: 2, why: "Fenix 9 Pro має найдовшу автономність серед годинників топу." },
        { q: "Власник iPhone хоче бігати без телефона і приймати дзвінки. Яку версію радиш?", a: ["Series 12 GPS, бо GPS-версія теж дзвонить сама", "З 4G (LTE / Cellular), наприклад Ultra 4", "SE 3 GPS, бо в ній є NFC для дзвінків", "Будь-яку, дзвінки без телефона є у всіх Apple Watch"], c: 1, why: "Без телефона дзвонить лише версія з 4G." },
        { q: "Клієнтка з тонким зап'ястям обирає розмір корпусу. Що порадиш?", a: ["44–46 мм, бо на великому екрані зручніше читати", "Розмір не важливий, ремінець усе одно регулюється", "Найбільший корпус, бо він найміцніший і з довшою батареєю", "40–42 мм, і обов'язково дай приміряти"], c: 3, why: "40–42 мм розраховані на тонке зап'ястя, 44–46 мм на велике." },
        { q: "Власник iPhone хоче недорогий трекер кроків і сну. Що порадиш?", a: ["Galaxy Watch8 Classic, бо в нього є ЕКГ і NFC", "Galaxy Watch Ultra2 LTE, бо він працює до 60 год", "Xiaomi Smart Band 11 Active, до 8 днів", "Apple Watch Ultra 4, бо простіших трекерів для iPhone немає"], c: 2, why: "Band 11 Active недорогий і працює з iOS та Android." },
        { q: "Колега продав Galaxy Watch8 Classic власнику iPhone. Що не так?", a: ["Galaxy Watch на Wear OS не підключиться до iPhone", "Нічого, Galaxy Watch працює з будь-яким смартфоном", "Треба було продати версію LTE, вона працює з iPhone", "Все правильно, просто треба було додати ремінець"], c: 0, why: "Перевірка телефона клієнта до оплати рятує від найчастіших повернень." }
      ]
    },
    {
      id: "gd-upsell",
      title: "2. Допродаж і сервіси",
      minutes: 4,
      blocks: [
        { t: "table", head: ["Що", "Фраза"], rows: [
          ["Захисне скло або плівка", "«Екран годинника першим зустрічає двері й стіни»"],
          ["Додатковий ремінець", "«Спортивний для залу, шкіряний для офісу»"],
          ["Зарядний блок", "«У коробці кабель, блок живлення окремо»"],
          ["Easy Care / ТехноРятівник", "«Базова гарантія магазину 1 міс (дивись у картці). Годинник часто б'ють і мочать понад норму»"]
        ]},
        { t: "tip", v: "Продаєш смартфон: запропонуй годинник тієї ж екосистеми. iPhone + Apple Watch, Galaxy + Galaxy Watch." }
      ],
      quiz: [
        { q: "Клієнт купує iPhone. Який годинник логічно запропонувати?", a: ["Galaxy Watch8 Classic, бо в нього класичний дизайн", "Будь-який годинник на Wear OS, вони універсальні", "Жоден, не пропонуємо", "Apple Watch, та сама екосистема"], c: 3, why: "До смартфона пропонуємо годинник тієї ж екосистеми." },
        { q: "Клієнт питає: «Навіщо мені скло на годинник?». Що відповіси?", a: ["«Без скла перестає працювати датчик пульсу»", "«Екран годинника першим зустрічає двері й стіни»", "«Без скла не діє гарантія виробника на екран»", "«Скло помітно збільшує автономність годинника»"], c: 1, why: "Годинник часто б'ють об двері й стіни, скло захищає екран." },
        { q: "Клієнт питає, чи є в коробці зарядка. Що скажеш?", a: ["Так, у коробці є і кабель, і блок живлення", "Кабель у коробці, блок живлення окремо", "Ні, зарядки в коробці немає", "Блок не потрібен, годинник заряджається від телефона"], c: 1, why: "Тому зарядний блок пропонуємо окремо." },
        { q: "Клієнт відмовляється від Easy Care: «Годинник же новий». Який аргумент з уроку?", a: ["Без Easy Care годинник не вийде активувати в додатку", "Easy Care подовжує автономність батареї годинника", "Базова гарантія 2 роки, але Easy Care дає знижку на ремінці", "Базова гарантія 1 міс, а годинник часто б'ють і мочать"], c: 3, why: "Базова гарантія магазину коротка, а пошкодження годинників часті." },
        { q: "Клієнт ходить у зал, а потім в офіс. Що допродаси?", a: ["Другий ремінець: спортивний і шкіряний", "Другий годинник окремо для офісу", "Захисну плівку на ремінець для залу", "Зарядний блок, щоб заряджати годинник в офісі"], c: 0, why: "Спортивний ремінець для залу, шкіряний для офісу." },
        { q: "Клієнт купує Samsung Galaxy. Що логічно запропонувати разом?", a: ["Apple Watch SE 3", "Apple Watch Ultra 4, бо в нього є 4G", "Galaxy Watch тієї ж екосистеми", "Нічого, до Android годинники не пропонуємо"], c: 2, why: "Galaxy + Galaxy Watch: одна екосистема." }
      ]
    }
  ],

  cheats: [
    { q: "Сумісність", a: "Apple Watch: тільки iPhone. Galaxy Watch (Wear OS): Android. Garmin і Xiaomi Band: iPhone і Android." },
    { q: "Автономність", a: "Fenix 9 Pro до 31 дня, Venu 4 до 12 днів, Band 11 Active до 8 днів, Galaxy Ultra2 до 60 год, Apple Ultra 4 до 50 год, Series 12 до 24 год." },
    { q: "4G у годиннику", a: "Apple Watch Ultra 4, Galaxy Watch Ultra2 LTE. Series 12 GPS, SE 3 GPS, Watch8 Classic без 4G." },
    { q: "Захист від води", a: "Watch8 Classic IP68; Apple Series 12 WR50 (за характеристиками). Плавати так, дайвінг лише Ultra-моделі за описом виробника." }
  ],

  sku: [
    { id: "aw-ultra-4", seg: "apple", rank: 1, name: "Apple Watch Ultra 4", url: "https://justbuy.com.ua/ua/p/smart-godinnik-apple-watch-ultra-4-black-titanium-case-with-translucent-black-ocean-band-mjay4-mjay4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/c2890ebf-1037-46f0-bede-50f1a28f76c6/image1image-1-2ea68f38.png", code: "62438",
      facts: [["Корпус", "Титан, 49 мм"], ["Екран", "OLED LTPO3"], ["Зв'язок", "4G/5G, GPS, NFC"], ["Робота", "до 50 год"], ["Сумісність", "iPhone"]],
      who: "Власники iPhone: спорт, подорожі, екстрим.", args: ["Найпопулярніший годинник на Hotline", "Титан і 4G"], care: ["Тільки з iPhone"], alt: "Series 12", upsell: ["Ремінець", "Easy Care"] },
    { id: "galaxy-watch-ultra2", seg: "android", rank: 3, name: "Samsung Galaxy Watch Ultra2 LTE 47 мм", url: "https://justbuy.com.ua/ua/p/smart-godinnik-samsung-galaxy-watch-ultra2-titanium-grey-47mm-lte-marine-band-black-sml-sm-l715fzka-sm-l715fzka", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/036f81d3-12b4-4d2f-9d7b-69ca37d844ba/image1image-1-dc8c13a3.png", code: "58657",
      facts: [["Корпус", "Титан, 47 мм"], ["Екран", "AMOLED"], ["Зв'язок", "LTE, GPS, NFC, BT 6.0"], ["Робота", "до 60 год"], ["ЕКГ", "Так"], ["Сумісність", "Android"]],
      who: "Власники Android, яким потрібен міцний годинник.", args: ["LTE", "До 60 год"], care: ["Не працює з iPhone"], alt: "Watch8 Classic", upsell: ["Ремінець", "Easy Care"] },
    { id: "aw-series-12", seg: "apple", rank: 4, name: "Apple Watch Series 12 GPS 42 мм", url: "https://justbuy.com.ua/ua/p/smart-godinnik-apple-watch-series-12-gps-42mm-light-gold-aluminum-case-with-sand-sport-band-sm-mjed4-mjed4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/12f96e05-8655-4223-9c5a-014595a1f14f/image1image-1-83f08f43.webp", code: "64923",
      facts: [["Корпус", "Алюміній, 42 мм"], ["Зв'язок", "GPS, NFC, без 4G"], ["Робота", "до 24 год"], ["Захист", "WR50"], ["Сумісність", "iPhone"]],
      who: "Більшість власників iPhone.", args: ["Оптимальний Apple Watch"], care: ["Заряджати щодня"], alt: "SE 3 (дешевше), Ultra 4", upsell: ["Скло", "Ремінець"] },
    { id: "garmin-fenix-9-pro", seg: "sport", rank: 6, name: "Garmin Fenix 9 Pro 51 мм", url: "https://justbuy.com.ua/ua/p/smart-godinnik-garmin-fenix-9-pro-51mm-carbon-gray-dlc-titanium-with-blackpebble-gray-silicone-band-010-04337-1516-010-04337-1516", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/96f6ef4a-860a-4c5a-96b9-88c36e10961c/image1image-1-7158d31d.png", code: "61689",
      facts: [["Корпус", "Титан, 51 мм"], ["Екран", "AMOLED"], ["Спорт", "200+ режимів"], ["Робота", "до 31 дня"], ["ЕКГ, NFC", "Так"]],
      who: "Бігуни, туристи, тріатлон.", args: ["До 31 дня", "iPhone і Android"], care: ["На Hotline в топі 47 мм, у нас 51 мм"], alt: "Venu 4", upsell: ["Скло", "Comfort Care"] },
    { id: "garmin-venu-4", seg: "sport", rank: 8, name: "Garmin Venu 4 45 мм", url: "https://justbuy.com.ua/ua/p/smart-godinnik-garmin-venu-4-45-mm-slate-with-black-silicone-band-010-03014-0040-010-03014-0040", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/621abbf7-118e-4302-b9a3-1e27e5eb67a7/image1image-1-a506ed7e.jpg", code: "47020",
      facts: [["Корпус", "Полімер і сталь, 45 мм"], ["Екран", "AMOLED"], ["Робота", "до 12 днів"], ["ЕКГ, NFC", "Так"]],
      who: "Фітнес і здоров'я без щоденної зарядки.", args: ["До 12 днів", "iPhone і Android"], care: ["—"], alt: "Fenix 9 Pro", upsell: ["Скло", "Ремінець"] },
    { id: "aw-se-3", seg: "apple", rank: 9, name: "Apple Watch SE 3 GPS 44 мм", url: "https://justbuy.com.ua/ua/p/smart-godinnik-apple-watch-se-3-gps-44mm-midnight-aluminum-case-with-midnight-sport-band-ml-mehq4-mehq4", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/2e458d2f-db8d-4f2e-97eb-9a64bc1b4ef7/image1594868134-1e6c0d4a.png", code: "40037",
      facts: [["Процесор", "Apple S10"], ["Пам'ять", "64 ГБ"], ["Зв'язок", "GPS, NFC, без 4G"], ["Гарантія магазину", "Базова 1 міс"]],
      who: "Перший Apple Watch, подарунок.", args: ["Найдоступніший Apple Watch"], care: ["Тільки з iPhone"], alt: "Series 12", upsell: ["Скло", "Easy Care"] },
    { id: "galaxy-watch8-classic", seg: "android", rank: 15, name: "Samsung Galaxy Watch8 Classic 46 мм", url: "https://justbuy.com.ua/ua/p/smart-godinnik-samsung-galaxy-watch8-classic-46-mm-black-sm-l500nzka-sm-l500nzka", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/14162eef-99c0-4b55-a345-b093776d3e79/image1image-1-465d1d6c.png", code: "39518",
      facts: [["Корпус", "Сталь, 46 мм"], ["Екран", "AMOLED"], ["Захист", "IP68"], ["Зв'язок", "GPS, NFC, без 4G"], ["ЕКГ", "Так"]],
      who: "Класичний вигляд для власників Android.", args: ["Сталь, класичний дизайн", "ЕКГ"], care: ["Не працює з iPhone"], alt: "Watch Ultra2", upsell: ["Ремінець", "Easy Care"] },
    { id: "xiaomi-band-11-active", seg: "sport", name: "Xiaomi Smart Band 11 Active", url: "https://justbuy.com.ua/ua/p/fitnes-braslet-xiaomi-smart-band-11-active-gray-bhr09afgl-bhr09afgl", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/154e2bd7-4fd2-40bc-b184-84009a530925/image1image-1-fe71d852.png", code: "61710",
      facts: [["Екран", "TFT"], ["Спорт", "50 режимів"], ["Робота", "до 8 днів"], ["Сумісність", "iPhone і Android"]],
      who: "Простий трекер кроків, пульсу і сну.", args: ["Недорого", "Працює з будь-яким телефоном"], care: ["У топі Hotline версія NFC, у нас Active"], alt: "Garmin Venu 4", upsell: ["Додатковий ремінець"] }
  ],

  objections: [
    { o: "Навіщо годинник, є телефон", a: ["Сповіщення, оплата і тренування без телефона в руці.", "Пульс, сон і активність щодня."] },
    { o: "Треба часто заряджати", a: ["Garmin Venu 4 до 12 днів, Fenix 9 Pro до 31 дня."] }
  ]
});
