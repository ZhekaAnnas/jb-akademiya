/* Категорія: Wi-Fi та мережі. Джерела: justbuy.com.ua, hotline.ua (09.12.2026). */
JB.register({
  id: "wifi",
  title: "Wi-Fi та мережі",
  icon: "📶",
  owner: "Операційний директор",
  updated: "09.12.2026",
  intro: "Клієнт купує не роутер, а інтернет, який не зникає. Питай про площу, кількість пристроїв, тариф провайдера і що буде без світла. Звідси комплект: роутер + mini UPS, а для дачі чи бізнесу: 4G-роутер або Starlink.",
  segments: [["router", "Роутери і Mesh"], ["mobile", "4G і Starlink"], ["power", "Живлення"]],

  lessons: [
    {
      id: "wf-basics",
      title: "1. Як обрати роутер",
      minutes: 6,
      blocks: [
        { t: "table", head: ["Стандарт", "Як називають", "Кому"], rows: [
          ["802.11n", "Wi-Fi 4", "Найпростіше: 1 кімната, тариф до 100 Мбіт/с (Xiaomi 4C)"],
          ["802.11ac", "Wi-Fi 5", "Квартира, тариф до 500 Мбіт/с (TP-Link Archer A64)"],
          ["802.11ax", "Wi-Fi 6", "Багато пристроїв, сучасні смартфони (Archer AX12, Xiaomi Mesh AX3000 NE)"],
          ["802.11be", "Wi-Fi 7", "Запас на роки, гігабітний тариф (Archer BE220)"]
        ]},
        { t: "list", v: [
          "<b>Порти 1000 Мбіт/с (гігабітні)</b>: якщо тариф понад 100 Мбіт/с, порти 10/100 його «зріжуть». У Xiaomi 4C порти 10/100.",
          "<b>Дводіапазонний (2,4 + 5 ГГц)</b>: 2,4 ГГц далі б'є крізь стіни, 5 ГГц швидше поруч.",
          "<b>Mesh</b>: кілька блоків в одній мережі для великої квартири чи будинку. Archer BE220 підтримує Mesh, Xiaomi Mesh AX3000 NE продається комплектом із 2 блоків.",
          "<b>MikroTik</b>: для офісу і тих, хто налаштовує сам (VPN, брандмауер). Звичайному клієнту краще TP-Link."
        ]},
        { t: "tip", v: "Швидкість Wi-Fi у характеристиках (наприклад 2882 Мбіт/с) теоретична. Реальна швидкість залежить від тарифу, стін і телефона клієнта." }
      ],
      quiz: [
        { q: "Тариф 500 Мбіт/с. Чому не підійде Xiaomi 4C?", a: ["Він білий", "Порти 10/100 Мбіт/с і Wi-Fi 4", "Немає антен", "Нема VPN"], c: 1, why: "Роутер зріже швидкість до 100 Мбіт/с." },
        { q: "Великий будинок, Wi-Fi не добиває в дальні кімнати. Що радимо?", a: ["Довший кабель", "Mesh-систему", "Дешевший роутер", "Повербанк"], c: 1, why: "Кілька блоків покривають весь будинок однією мережею." },
        { q: "Що означає 802.11ax?", a: ["Wi-Fi 4", "Wi-Fi 5", "Wi-Fi 6", "Wi-Fi 7"], c: 2, why: "ax = Wi-Fi 6, be = Wi-Fi 7." }
      ]
    },
    {
      id: "wf-blackout",
      title: "2. Інтернет без світла: UPS, 4G, Starlink",
      minutes: 6,
      blocks: [
        { t: "list", v: [
          "<b>Mini UPS для роутера</b> (ArmorStandart 103 DC, 10 400 мА·год, виходи DC 12 В / 9 В і USB): роутер працює кілька годин, поки у провайдера є живлення. Перевір напругу роутера: у TP-Link у характеристиках 12,6 В, тож потрібен вихід 12 В і кабель під роз'єм.",
          "<b>4G-роутер ZTE U10s Pro</b>: Wi-Fi 6, акумулятор 3000 мА·год, працює від SIM-картки. Для дачі, авто, коли кабельний інтернет зник.",
          "<b>Starlink</b>: супутниковий інтернет там, де немає нічого. Mini (2,7 кг, 25–40 Вт, вбудований Wi-Fi), 3gen (зовнішня антена в комплекті), Standard 4X (IP67, 75–100 Вт, покриття Wi-Fi до 297 м²)."
        ]},
        { t: "warn", v: "Starlink споживає багато: Mini 25–40 Вт, Standard 4X 75–100 Вт. Без світла йому потрібна зарядна станція, а не mini UPS. Підкажи клієнту станцію з категорії «Зарядні станції»." },
        { t: "warn", v: "Для Starlink потрібна підписка на сервіс, вона оплачується окремо. Проговори це до оплати, щоб не було повернень." },
        { t: "tip", v: "Допродаж до роутера: mini UPS, кабель USB → DC (XOKO 5–12 В), патч-корд. До Starlink: зарядна станція, кріплення." }
      ],
      quiz: [
        { q: "Клієнт хоче Starlink на випадок відключень. Що додати?", a: ["Mini UPS на 10 000 мА·год", "Зарядну станцію", "Ще один роутер", "Нічого"], c: 1, why: "Starlink споживає 25–100 Вт, mini UPS не потягне." },
        { q: "Дача без кабельного інтернету, бюджет обмежений. Що з асортименту?", a: ["MikroTik hEX S", "ZTE 4G U10s Pro", "Archer BE220", "Xiaomi 4C"], c: 1, why: "Працює від SIM-картки мобільного оператора." }
      ]
    },
    {
      id: "wf-remote",
      title: "3. Продаж у чаті",
      minutes: 3,
      blocks: [
        { t: "template", v: "Вітаємо в JustBuy! Підкажіть, будь ласка: яка площа квартири чи будинку, скільки пристроїв підключаєте і який тариф у провайдера (Мбіт/с)? І чи потрібно, щоб інтернет працював без світла?" },
        { t: "template", v: "Під ваші умови раджу {модель}: {посилання}. Щоб інтернет був під час відключень, додайте mini UPS для роутера: {посилання}. Оформлюємо разом?" }
      ],
      quiz: [
        { q: "Яке питання обов'язкове в чаті при продажу роутера?", a: ["Колір стін", "Тариф провайдера і площа", "Марка телевізора", "Улюблений сайт"], c: 1, why: "Від них залежить модель." }
      ]
    }
  ],

  cheats: [
    { q: "Wi-Fi 4 / 5 / 6 / 7", a: "n / ac / ax / be. Для нових смартфонів і тарифу 500+ Мбіт/с беремо Wi-Fi 6 або 7." },
    { q: "Порти", a: "Тариф понад 100 Мбіт/с потребує гігабітних портів (1000). Xiaomi 4C має 10/100." },
    { q: "Mesh", a: "Archer BE220 підтримує Mesh; Xiaomi Mesh AX3000 NE: комплект 2 блоки (статус: очікується)." },
    { q: "Без світла", a: "Роутер: mini UPS 12 В. Starlink: зарядна станція (Mini 25–40 Вт, 4X 75–100 Вт)." },
    { q: "Starlink", a: "Mini: компактний, вбудований Wi-Fi. 3gen: зовнішня антена. Standard 4X: IP67, Wi-Fi до 297 м². Підписка окремо." },
    { q: "4G-роутер", a: "ZTE U10s Pro: SIM-картка, Wi-Fi 6, акумулятор 3000 мА·год." }
  ],

  sku: [
    { id: "archer-be220", seg: "router", rank: 3, name: "TP-Link Archer BE220", url: "https://justbuy.com.ua/ua/p/wi-fi-marshrutizator-tp-link-archer-be220", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/880094ea-dc8d-46c5-8e2f-451dd614232f/image_1__29_600-removebg-preview-722baca6.png", code: "51653",
      facts: [["Стандарт", "Wi-Fi 7 (802.11be)"], ["Швидкість", "688 + 2882 Мбіт/с"], ["Порти", "4 LAN + WAN, 1000 Мбіт/с"], ["Mesh", "Так"], ["Антени", "4"]],
      who: "Квартира чи будинок з гігабітним тарифом, запас на роки.", args: ["Wi-Fi 7", "Підтримка Mesh", "VPN"], care: ["Для тарифу до 100 Мбіт/с переплата"], alt: "Archer AX12", upsell: ["Mini UPS", "Патч-корд"] },
    { id: "archer-ax12", seg: "router", rank: 7, name: "TP-Link Archer AX12", url: "https://justbuy.com.ua/ua/p/bezdrotovij-marshrutizator-router-tp-link-archer-ax12", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/7fcbd8bc-a888-453d-8f07-fb4c9666f9b9/image1image-1-99e68caa.png", code: "60564",
      facts: [["Стандарт", "Wi-Fi 6 (802.11ax)"], ["Швидкість", "300 + 1201 Мбіт/с"], ["Порти", "3 LAN + WAN, 1000 Мбіт/с"], ["Антени", "4 зовнішні"]],
      who: "Звичайна квартира, сучасні смартфони.", args: ["Wi-Fi 6 за доступну ціну", "IPTV"], care: ["—"], alt: "Archer BE220", upsell: ["Mini UPS"] },
    { id: "archer-a64", seg: "router", name: "TP-Link Archer A64", url: "https://justbuy.com.ua/ua/p/bezdrotovij-marshrutizator-router-tp-link-archer-a64", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/7abecf93-b5dd-46aa-8908-a2313575db1e/image1image-1-801e2790.png", code: "60565",
      facts: [["Стандарт", "Wi-Fi 5"], ["Швидкість", "300 + 867 Мбіт/с"], ["Порти", "4 LAN + WAN, 1000 Мбіт/с"]],
      who: "Бюджетний дводіапазонний роутер.", args: ["Гігабітні порти", "Компактний"], care: ["Не Wi-Fi 6"], alt: "Archer AX12", upsell: ["Mini UPS"] },
    { id: "xiaomi-4c", seg: "router", name: "Xiaomi Mi WiFi Router 4C", url: "https://justbuy.com.ua/ua/p/bezdrotovij-marshrutizator-router-xiaomi-mi-wifi-router-4c-global-dvb4231gl-dvb4231gl", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/09ef1737-91f7-4b06-b9ab-5d6919565ad3/image1image-1-7163da9a.png", code: "51449",
      facts: [["Стандарт", "Wi-Fi 4 (802.11n), 2,4 ГГц"], ["Порти", "10/100 Мбіт/с"]],
      who: "Найдешевший варіант для маленької квартири і тарифу до 100 Мбіт/с.", args: ["Найнижча ціна"], care: ["Зріже тариф понад 100 Мбіт/с"], alt: "Archer A64", upsell: ["Mini UPS"] },
    { id: "xiaomi-mesh-ax3000", seg: "router", name: "Xiaomi Mesh System AX3000 NE (2 шт.)", url: "https://justbuy.com.ua/ua/p/mesh-sistema-xiaomi-mesh-system-ax3000-ne-2-pack-dvb4458gl-dvb4458gl", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/745b0c38-fed1-4fb6-a20a-5e199b4a5ad1/image1image-1-386adb3a.png", code: "57612",
      facts: [["Стандарт", "Wi-Fi 6"], ["Швидкість", "574 + 2402 Мбіт/с"], ["Комплект", "2 блоки"], ["Статус", "Очікується"]],
      who: "Великі квартири і будинки.", args: ["Одна мережа по всьому дому"], care: ["Перевір наявність перед продажем"], alt: "Archer BE220 + Mesh", upsell: ["Mini UPS"] },
    { id: "mikrotik-hex-s", seg: "router", name: "MikroTik hEX S 2025", url: "https://justbuy.com.ua/ua/p/marshrutizator-mikrotik-hex-s-2025-e60iugs-e60iugs", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/de296064-3706-484a-8e37-c83ecdff8c15/image111-689f2b08.webp", code: "72382",
      facts: [["Тип", "Дротовий маршрутизатор"], ["Порти", "4 LAN + WAN, 1000 Мбіт/с"], ["Функції", "VPN, Firewall, NAT, PoE"]],
      who: "Офіси і системні адміністратори.", args: ["Професійні налаштування"], care: ["Без Wi-Fi, потребує налаштування"], alt: "Archer BE220", upsell: ["Точка доступу Wi-Fi"] },
    { id: "zte-u10s-pro", seg: "mobile", name: "ZTE 4G UFi U10s Pro", url: "https://justbuy.com.ua/ua/p/wi-fi-router-zte-4g-ufi-u10s-pro", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/385acafe-063e-40b9-80fd-67d578cbac50/image1image-1-622e295c.png", code: "41810",
      facts: [["Зв'язок", "4G / 3G / 2G, SIM"], ["Wi-Fi", "Wi-Fi 6"], ["Акумулятор", "3000 мА·год"], ["Маса", "119 г"]],
      who: "Дача, авто, резерв на випадок аварії кабелю.", args: ["Працює від SIM", "Свій акумулятор"], care: ["Швидкість залежить від покриття оператора"], alt: "Starlink Mini", upsell: ["SIM з пакетом інтернету", "Повербанк"] },
    { id: "starlink-mini", seg: "mobile", name: "Starlink Mini", url: "https://justbuy.com.ua/ua/p/suputnikovij-modem-starlink-internet-satellite-mini", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/d7bf8c35-2eae-40b0-aeaa-45ba320770dd/image11-e65261b8.webp", code: "13260",
      facts: [["Швидкість", "40–220 Мбіт/с"], ["Wi-Fi", "Вбудований, до 120 м²"], ["Споживання", "25–40 Вт"], ["Маса", "2,7 кг"]],
      who: "Компактний супутниковий інтернет у поїздки і на дачу.", args: ["Вбудований роутер", "Мале споживання серед Starlink"], care: ["Підписка окремо"], alt: "Starlink 3gen", upsell: ["Зарядна станція", "Повербанк з PD 100 Вт"] },
    { id: "starlink-3gen", seg: "mobile", name: "Starlink 3gen", url: "https://justbuy.com.ua/ua/p/suputnikovij-modem-starlink-internet-satellite-3gen", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/412a1cb7-63f6-4662-82b9-9276fbe3222e/image101-f2d2461b.webp", code: "13548",
      facts: [["Швидкість", "40–220 Мбіт/с"], ["Антена", "Зовнішня (в комплекті)"], ["Роутер", "Tri Band 4x4 MIMO"], ["Гарантія магазину", "Базова 1 міс"]],
      who: "Стаціонарний супутниковий інтернет для будинку.", args: ["Стаціонарна установка"], care: ["Підписка окремо", "Потрібне живлення"], alt: "Starlink Standard 4X", upsell: ["Зарядна станція", "Кріплення"] },
    { id: "starlink-4x", seg: "mobile", name: "Starlink Standard 4X (преміум-комплект)", url: "https://justbuy.com.ua/ua/p/suputnikovij-modem-terminal-z-wi-fi-routerom-premium-komplektaciya-starlink-standard-4x", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/184ac1fe-5953-4948-ab76-d9e97c35a56e/image1image-1-0be28d61.webp", code: "74287",
      facts: [["Швидкість", "10–220 Мбіт/с"], ["Wi-Fi", "Wi-Fi 6, Router 3, до 297 м²"], ["Захист", "IP56 / IP66 / IP67"], ["Споживання", "75–100 Вт"]],
      who: "Будинок, бізнес, велике покриття.", args: ["Найбільше покриття Wi-Fi", "Захист від пилу і води"], care: ["Велике споживання", "Підписка окремо"], alt: "Starlink 3gen", upsell: ["Зарядна станція 1000+ Вт·год"] },
    { id: "armor-mini-ups", seg: "power", name: "ArmorStandart 103 DC mini UPS 10400 мА·год", url: "https://justbuy.com.ua/ua/p/portativne-dzherelo-zhivlennya-dlya-routera-armorstandart-103-dc-mini-ups-10400mah-black-arm93868-arm93868", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/70740265-7dfe-4e80-b0cb-5a23d947528f/image1image-1-ca5306d0.webp", code: "12258",
      facts: [["Ємність", "10 400 мА·год"], ["Виходи DC", "12 В / 9 В, 1 А"], ["USB-A", "5 / 9 / 12 В, 18 Вт"], ["Маса", "400 г"]],
      who: "Кожен, хто купує роутер.", args: ["Інтернет під час відключень"], care: ["Перевір напругу роутера (12 В)", "Не для Starlink"], alt: "Зарядна станція", upsell: ["Кабель USB → DC"] }
  ],

  objections: [
    { o: "Мені провайдер дав роутер", a: ["Роутер провайдера часто старий Wi-Fi 4/5. Новий дасть стабільний сигнал і швидкість, за яку ви платите."] },
    { o: "Навіщо UPS, у мене станція", a: ["Mini UPS дешевший, тихий і живить роутер окремо, станцію не треба вмикати заради інтернету."] }
  ]
});
