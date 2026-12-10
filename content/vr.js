/* Категорія: VR і AR. Джерела: justbuy.com.ua (10.12.2026), навчальні матеріали компанії. */
JB.register({
  id: "vr",
  title: "VR і AR",
  icon: "🥽",
  owner: "Операційний директор",
  updated: "10.12.2026",
  intro: "Шоломи віртуальної реальності, AR-окуляри з великим «екраном» і смарт-окуляри. Головне: зрозуміти сценарій (ігри, фітнес, кіно, робота) і що вже є в клієнта (PS5, комп'ютер, смартфон). Дай приміряти: VR продається враженням.",
  segments: [["vr", "VR-шоломи"], ["ar", "AR-окуляри"], ["smart", "Смарт-окуляри"]],

  lessons: [
    {
      id: "vr-basics",
      title: "1. VR, AR, MR, XR: що це",
      minutes: 5,
      blocks: [
        { t: "table", head: ["Термін", "Що робить", "Приклади", "Для чого"], rows: [
          ["VR (віртуальна реальність)", "Повністю замінює світ навколо віртуальним", "Meta Quest 3 / 3S, PlayStation VR2", "Ігри, фітнес, навчання, симулятори"],
          ["AR (доповнена реальність)", "Додає віртуальні об'єкти поверх реального світу", "XREAL, смартфон з AR", "Великий екран для фільмів і роботи, навігація"],
          ["MR (змішана реальність)", "Віртуальні об'єкти взаємодіють з реальною кімнатою", "Meta Quest 3, Apple Vision Pro", "Робота, дизайн, ігри в кімнаті"],
          ["XR", "Спільна назва для VR, AR і MR", "—", "—"]
        ]},
        { t: "list", v: [
          "<b>Автономний шолом</b> працює без комп'ютера і консолі (Meta Quest).",
          "<b>Під'єднуваний</b> потребує PS5 або потужного ПК (PlayStation VR2).",
          "<b>AR-окуляри XREAL</b> підключаються кабелем USB-C до смартфона, ноутбука, Steam Deck."
        ]}
      ],
      quiz: [
        { q: "Що робить VR?", a: ["Додає об'єкти поверх світу", "Повністю замінює світ віртуальним", "Тільки показує час", "Робить фото"], c: 1, why: "Повне занурення." },
        { q: "Який шолом працює без ПК і консолі?", a: ["PlayStation VR2", "Meta Quest 3", "Жоден", "Тільки з ПК"], c: 1, why: "Meta Quest автономний." }
      ]
    },
    {
      id: "vr-headsets",
      title: "2. VR-шоломи: Meta Quest і PlayStation VR2",
      minutes: 7,
      blocks: [
        { t: "table", head: ["", "Meta Quest 3", "Meta Quest 3S", "PlayStation VR2"], rows: [
          ["Робота", "Автономний", "Автономний", "Тільки з PS5 (і ПК через адаптер)"],
          ["Лінзи", "Pancake: чітка картинка до країв", "Fresnel: простіші", "—"],
          ["Чіткість", "Вища (2208×2064 на око за даними сайту)", "Нижча", "OLED 2000×2040 на око"],
          ["Огляд", "110°", "≈96°", "≈110°"],
          ["Змішана реальність", "Кольоровий passthrough", "Так", "—"],
          ["Кому", "Хто хоче якість і комфорт", "Перший VR, бюджет, сім'я", "Власники PS5"]
        ]},
        { t: "list", v: [
          "Meta Quest можна підключити до ПК і грати в ПК-VR ігри.",
          "Meta Quest Pro (є на сайті): відстеження очей і обличчя, для роботи; важчий (722 г).",
          "PS VR2: один кабель USB-C до PS5, відстеження погляду, вібрація в шоломі."
        ]},
        { t: "warn", v: "PS VR2 не працює без PS5. Перепитай, чи є консоль." }
      ],
      quiz: [
        { q: "Чим Quest 3 кращий за Quest 3S?", a: ["Нічим", "Pancake-лінзи і вища чіткість", "Він дешевший", "Не потрібна батарея"], c: 1, why: "3S простіший і дешевший." },
        { q: "Клієнт без PS5 хоче PS VR2. Що скажеш?", a: ["Беріть", "PS VR2 потрібна PS5; без неї радимо автономний Meta Quest", "Підключіть до телевізора", "Підключіть до телефону"], c: 1, why: "Інакше повернення." }
      ]
    },
    {
      id: "vr-ar",
      title: "3. AR-окуляри XREAL і смарт-окуляри Ray-Ban Meta",
      minutes: 6,
      blocks: [
        { t: "p", v: "AR-окуляри XREAL це «великий екран перед очима»: фільми, ігри, робота з ноутбуком у поїздці. Вони не замінюють повний VR-шолом." },
        { t: "list", v: [
          "Підключення кабелем USB-C: телефон або ноутбук має підтримувати виведення зображення (DisplayPort Alt Mode). Перевір модель телефона клієнта.",
          "До PS5, Xbox, Switch потрібен адаптер. XREAL Beam Pro: адаптер-приставка з Android для окулярів.",
          "XREAL One / One Pro: власний чип X1 (зображення закріплюється в просторі), Micro-OLED 1920×1080, до 120 Гц, 87 г.",
          "Затемнення лінз (у старших моделях) відрізає зовнішнє світло для кіно."
        ]},
        { t: "h", v: "Ray-Ban Meta (смарт-окуляри)" },
        { t: "list", v: [
          "Класичний вигляд Wayfarer + камера 12 Мп: фото і відео «від першої особи».",
          "Динаміки відкритого типу: музика, дзвінки, без навушників.",
          "Працюють з iPhone і Android через застосунок; 51 г.",
          "Це не VR і не AR-екран: це аксесуар для зйомки, музики і дзвінків."
        ]}
      ],
      quiz: [
        { q: "Що обов'язково перевірити, продаючи XREAL до телефона?", a: ["Колір телефона", "Підтримку виведення зображення через USB-C (DisplayPort Alt Mode)", "Об'єм пам'яті", "Наявність NFC"], c: 1, why: "Інакше окуляри не покажуть картинку." },
        { q: "Ray-Ban Meta це…", a: ["Повний VR-шолом", "Смарт-окуляри з камерою, музикою і дзвінками", "AR-екран для кіно", "Окуляри для PS5"], c: 1, why: "Аксесуар для зйомки і звуку." }
      ]
    },
    {
      id: "vr-sale",
      title: "4. Підбір, комфорт, допродаж",
      minutes: 4,
      blocks: [
        { t: "table", head: ["Задача", "Що радимо"], rows: [
          ["Ігри, фітнес, перший VR", "Meta Quest 3S (бюджет) або Quest 3 (якість)"],
          ["Є PS5", "PlayStation VR2"],
          ["Кіно і робота в дорозі", "XREAL One / One Pro"],
          ["Фото, відео, музика без телефона в руках", "Ray-Ban Meta"]
        ]},
        { t: "list", v: [
          "Почати з 15–20 хвилин: у частини людей з незвички може паморочитись голова.",
          "Окуляри для зору: перевір, чи вони поміщаються, або пропонуй вставки з діоптріями.",
          "Для VR потрібне вільне місце в кімнаті.",
          "Допродаж: зручний ремінь з батареєю (довше грати), кейс, кабель для ПК, Easy Care."
        ]}
      ],
      quiz: [
        { q: "Клієнт хоче дивитися фільми в літаку на «великому екрані». Що?", a: ["PS VR2", "AR-окуляри XREAL", "Meta Quest Pro", "Ray-Ban Meta"], c: 1, why: "Легкі окуляри з великим віртуальним екраном." }
      ]
    }
  ],

  cheats: [
    { q: "VR / AR / MR", a: "VR замінює світ, AR додає поверх, MR взаємодіє з кімнатою." },
    { q: "Quest 3 / 3S", a: "3: pancake-лінзи, чіткіше. 3S: дешевше, Fresnel. Обидва автономні, працюють з ПК." },
    { q: "PS VR2", a: "Тільки з PS5. OLED 2000×2040 на око, відстеження погляду." },
    { q: "XREAL", a: "USB-C з виведенням зображення (DP Alt Mode). До консолей потрібен адаптер. Beam Pro: Android-приставка." },
    { q: "Ray-Ban Meta", a: "Камера 12 Мп, музика, дзвінки. Не VR." }
  ],

  sku: [
    { id: "meta-quest-3", seg: "vr", name: "Meta Quest 3 512 ГБ", url: "https://justbuy.com.ua/ua/p/okulyari-virtualnoyi-realnosti-meta-quest-3-512gb", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/5fad4f24-9a4b-4c6b-a1fb-496fdf04170c/image-1.jpg", code: "17014",
      facts: [["Процесор", "Snapdragon XR2 Gen 2"], ["Екран", "2208×2064, 120 Гц"], ["Огляд", "110°"], ["Пам'ять", "512 ГБ"]], who: "Якісний автономний VR і MR.", args: ["Pancake-лінзи", "Змішана реальність"], care: ["—"], alt: "Quest 3S", upsell: ["Ремінь з батареєю", "Кейс", "Easy Care"] },
    { id: "meta-quest-3s", seg: "vr", name: "Meta Quest 3S 128 ГБ", url: "https://justbuy.com.ua/ua/p/okulyari-virtualnoyi-realnosti-meta-quest-3s-128gb", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/2aaa390c-0757-484c-862a-9fd00d7e5dc1/preview/4882996055.jpg", code: "12499",
      facts: [["Процесор", "Snapdragon XR2 Gen 2"], ["Частота", "120 Гц"], ["Огляд", "≈96°"], ["Пам'ять", "128 ГБ"]], who: "Перший VR, сім'я, бюджет.", args: ["Найдоступніший Quest"], care: ["Fresnel-лінзи"], alt: "Quest 3", upsell: ["Ремінь", "Кейс"] },
    { id: "meta-quest-pro", seg: "vr", name: "Meta Quest Pro", url: "https://justbuy.com.ua/ua/p/okulyari-virtualnoyi-realnosti-meta-quest-pro", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/3aa8e56b-7355-41a3-b237-5def476a81db/image1image-1-103027d8.webp", code: "20528",
      facts: [["Процесор", "Snapdragon XR2+"], ["Частота", "90 Гц"], ["Маса", "722 г"]], who: "Робота, відстеження очей і обличчя.", args: ["Професійні функції"], care: ["Важчий, старший процесор"], alt: "Quest 3", upsell: ["Кейс"] },
    { id: "ps-vr2", seg: "vr", name: "PlayStation VR2", url: "https://justbuy.com.ua/ua/p/okulyari-virtualnoyi-realnosti-sony-playstation-vr2-playstationvr2", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/df057af9-dd62-47d4-b2bd-4061e51a3c6f/image1image-1-567115ef.jpg", code: "20744",
      facts: [["Екран", "2040×2000, 120 Гц"], ["Огляд", "110°"], ["Підключення", "Кабель до PS5"]], who: "Власники PS5.", args: ["OLED, відстеження погляду"], care: ["Тільки з PS5", "Під замовлення: уточни"], alt: "Meta Quest 3", upsell: ["Зарядна станція PS VR2 Sense"] },
    { id: "xreal-one-pro", seg: "ar", name: "XREAL One Pro", url: "https://justbuy.com.ua/ua/p/okulyari-virtualnoyi-realnosti-xreal-one-pro", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/78c1f0d4-235f-481a-9afd-8540907cb35f/image-1.jpg", code: "39426",
      facts: [["Екран", "1920×1080, 120 Гц"], ["Огляд", "57°"], ["Чип", "XREAL X1"], ["Маса", "87 г"]], who: "Кіно і робота в дорозі, максимум якості.", args: ["Широкий огляд серед XREAL"], care: ["Перевір USB-C пристрою"], alt: "XREAL One", upsell: ["XREAL Beam Pro", "Кейс"] },
    { id: "xreal-one", seg: "ar", name: "XREAL One", url: "https://justbuy.com.ua/ua/p/okulyari-virtualnoyi-realnosti-xreal-one", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/c5eed9c2-d8de-4284-8b78-8af1158207b2/image111-8436beed.webp", code: "47037",
      facts: [["Екран", "1920×1080, 120 Гц"], ["Чип", "XREAL X1"], ["Маса", "87 г"]], who: "Великий екран для фільмів і ігор.", args: ["Легкі"], care: ["Перевір USB-C пристрою"], alt: "XREAL One Pro", upsell: ["Beam Pro"] },
    { id: "xreal-beam-pro", seg: "ar", name: "XREAL Beam Pro 128 ГБ", url: "https://justbuy.com.ua/ua/p/adapter-dlya-okulyariv-virtualnoyi-realnosti-xreal-beam-pro-128gb", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/0703bd03-7c4f-4f3b-ba09-a72a1d4f0c7d/preview/5472924605.jpg", code: "39245",
      facts: [["Тип", "Адаптер-приставка на Android"]], who: "Коли телефон не підтримує вивід через USB-C.", args: ["Android-застосунки в окулярах"], care: ["Під замовлення"], alt: "—", upsell: ["—"] },
    { id: "ray-ban-meta-gen2", seg: "smart", name: "Ray-Ban Meta Wayfarer Gen 2", url: "https://justbuy.com.ua/ua/p/smart-okulyari-ray-ban-meta-wayfarer-gen-2-standard-matte-black-frameclear-to-grey-transitions-lenses-rw4012-601s1z-50-22-rw4012-601s1z-50-22", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/d2065696-5c26-46bc-9462-8fc08610cbb5/preview/5501163255.jpg", code: "41992",
      facts: [["Камера", "12 Мп"], ["Маса", "51 г"], ["Лінзи", "Хамелеон (Transitions)"]], who: "Зйомка, музика, дзвінки без телефона в руках.", args: ["Класичний вигляд Ray-Ban"], care: ["Час роботи обмежений: заряджає кейс"], alt: "—", upsell: ["Easy Care"] }
  ],

  objections: [
    { o: "Від VR нудить", a: ["Починати з 15–20 хвилин і спокійних ігор. Quest 3 з чіткішими лінзами комфортніший."] },
    { o: "Це іграшка", a: ["Фітнес, навчання, фільми на великому екрані, робота з віртуальними моніторами."] }
  ]
});
