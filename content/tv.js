/* Категорія: Телевізори. Джерела: justbuy.com.ua (10.12.2026), загальні знання про технології ТВ. */
JB.register({
  id: "tv",
  title: "Телевізори",
  icon: "📺",
  owner: "Операційний директор",
  updated: "10.12.2026",
  intro: "Телевізор обирають за розміром кімнати, технологією екрана, частотою, HDR, процесором і Smart-системою. Різні бренди називають схожі технології по-своєму: QLED, Neo QLED, QNED, Mini LED, OLED, QD-OLED. Пояснюємо клієнту простими словами, що він реально побачить.",
  segments: [["small", "32–43\": кухня, дача, спальня"], ["mid", "50–65\": вітальня"], ["premium", "OLED і великі"]],

  lessons: [
    {
      id: "tv-size",
      title: "1. Діагональ, відстань, роздільна здатність",
      minutes: 6,
      blocks: [
        { t: "table", head: ["Відстань до дивана", "Діагональ для 4K"], rows: [
          ["1,5–2 м", "43–50\""], ["2–2,5 м", "55\""], ["2,5–3 м", "65\""], ["3–3,5 м", "75\""], ["3,5 м і більше", "85–100\""]
        ]},
        { t: "formula", v: "Для 4K комфортна відстань ≈ 1–1,5 діагоналі.\n65\" = 165 см → дивитися з 1,7–2,5 м" },
        { t: "list", v: [
          "<b>HD (1366×768)</b> і <b>Full HD</b>: тільки 32\" і менше (кухня, дача, спальня).",
          "<b>4K</b>: стандарт від 43\". Весь сучасний контент і консолі.",
          "<b>8K</b>: контенту майже немає, сенс тільки на 75\"+ і з великим бюджетом.",
          "<b>Апскейл</b>: телевізор «домальовує» пікселі, коли дивимось ефірне ТБ чи YouTube у Full HD. Якість залежить від процесора."
        ]},
        { t: "tip", v: "Найчастіша порада: «Беріть на розмір більше». Майже ніхто не скаржиться, що телевізор завеликий, а на малий скаржаться через місяць." },
        { t: "warn", v: "Перевір, чи стане телевізор на тумбу: ніжки бувають по краях, тоді тумба має бути майже такої ширини, як ТВ. Або кріплення на стіну (VESA)." }
      ],
      quiz: [
        { q: "Диван за 2,5 м від стіни. Яка діагональ 4K?", a: ["32\"", "55–65\"", "100\"", "43\""], c: 1, why: "1–1,5 діагоналі." },
        { q: "Для 32\" на кухню яка роздільна достатня?", a: ["8K", "HD або Full HD", "Тільки 4K", "Немає різниці"], c: 1, why: "На малій діагоналі 4K майже не видно." },
        { q: "Що таке апскейл?", a: ["Тип пульта", "Покращення картинки низької роздільності до роздільності екрана", "Звук", "Кріплення"], c: 1, why: "Робота процесора." }
      ]
    },
    {
      id: "tv-tech",
      title: "2. Технології екрана: LED, QLED, Mini LED, QNED, OLED",
      minutes: 10,
      blocks: [
        { t: "p", v: "Усі телевізори, крім OLED, мають РК-матрицю з підсвіткою позаду. Відмінність у тому, яка підсвітка і як керують світлом." },
        { t: "table", head: ["Технологія", "Як працює", "Що бачить клієнт"], rows: [
          ["Edge LED", "Світлодіоди по краях", "Тонкий, але нерівна підсвітка, сірий чорний. Бюджет"],
          ["Direct LED", "Світлодіоди позаду всієї площі", "Рівніше, але без зон затемнення. Бюджет і середній"],
          ["QLED", "Шар квантових точок для кольору + LED-підсвітка", "Яскравіші, насиченіші кольори"],
          ["Mini LED", "Тисячі маленьких діодів, сотні зон локального затемнення", "Глибший чорний і дуже яскравий HDR; можливі ореоли навколо світлих об'єктів"],
          ["OLED", "Кожен піксель світиться сам", "Ідеальний чорний, нескінченний контраст, широкі кути, дуже швидкий відгук"]
        ]},
        { t: "h", v: "Як бренди називають свої технології" },
        { t: "table", head: ["Назва", "Бренд", "Що це насправді"], rows: [
          ["QLED", "Samsung, TCL, Xiaomi та інші", "РК + квантові точки"],
          ["Neo QLED", "Samsung", "QLED + Mini LED (Quantum Mini LED)"],
          ["QNED", "LG", "РК + квантові точки / NanoCell; у старших моделях Mini LED"],
          ["NanoCell", "LG", "РК з наночастинками-фільтром кольору"],
          ["ULED / Mini LED", "Hisense, TCL, Xiaomi", "Mini LED з локальним затемненням"],
          ["OLED, OLED evo", "LG", "WOLED-панель, evo яскравіша"],
          ["QD-OLED", "Samsung (S90/S95), Sony", "OLED + квантові точки: яскравіший колір"],
          ["Triluminos, XR", "Sony", "Технології кольору і процесор Sony"]
        ]},
        { t: "h", v: "Локальне затемнення (Local Dimming)" },
        { t: "p", v: "Телевізор гасить підсвітку там, де темно. Чим більше зон, тим кращий чорний і менше ореолів. У дешевих моделях зон немає або десятки, у Mini LED сотні і тисячі. OLED керує кожним пікселем." },
        { t: "h", v: "Матриця в РК-телевізорі: VA чи IPS" },
        { t: "list", v: [
          "<b>VA</b>: кращий контраст і чорний, але колір блякне, якщо дивитися збоку. Більшість ТВ.",
          "<b>IPS</b>: широкі кути огляду (широкий диван, кухня), але чорний сіріший.",
          "OLED не має цієї проблеми: гарний з будь-якого кута."
        ]},
        { t: "warn", v: "OLED: ризик вигорання статичних логотипів (новинні канали цілий день). Телевізори мають захист і цикли очищення пікселів: не вимикай ТВ з розетки одразу, хай пройде обслуговування в режимі очікування." }
      ],
      quiz: [
        { q: "Що таке Neo QLED у Samsung?", a: ["OLED", "QLED з Mini LED підсвіткою", "Звичайний LED", "Проектор"], c: 1, why: "Quantum Mini LED." },
        { q: "Що дає локальне затемнення?", a: ["Звук", "Глибший чорний і кращий HDR", "Більше Гц", "Smart TV"], c: 1, why: "Гасить підсвітку в темних зонах." },
        { q: "Широкий диван, дивляться збоку. Яка матриця краща серед РК?", a: ["VA", "IPS (або OLED)", "Будь-яка", "TN"], c: 1, why: "Широкі кути огляду." },
        { q: "QNED це бренд-назва…", a: ["Samsung", "LG", "Sony", "TCL"], c: 1, why: "LG QNED." }
      ]
    },
    {
      id: "tv-hdr",
      title: "3. HDR, яскравість, бітність",
      minutes: 7,
      blocks: [
        { t: "p", v: "HDR (розширений динамічний діапазон) показує одночасно дуже темні і дуже світлі ділянки з деталями: сонце і тінь в одному кадрі. Головне для HDR: висока яскравість, глибокий чорний і 10-бітний колір." },
        { t: "table", head: ["Формат", "Що це", "Хто підтримує"], rows: [
          ["HDR10", "Базовий, є у всіх", "Усі"],
          ["HDR10+", "Динамічні налаштування для кожної сцени", "Samsung, Hisense, TCL, Xiaomi"],
          ["Dolby Vision (IQ)", "Динамічний HDR від Dolby, IQ підлаштовується під освітлення кімнати", "LG, Sony, TCL, Hisense, Xiaomi; Samsung не підтримує"],
          ["HLG", "HDR для ефірного мовлення", "Більшість"]
        ]},
        { t: "list", v: [
          "Netflix, Disney+, Apple TV часто використовують Dolby Vision. Для фанатів кіно це аргумент за LG, Sony, TCL, Hisense.",
          "Яскравість: 300–400 ніт це «HDR на папері», 600–1000 помітний ефект, 1000+ (Mini LED) вау-ефект у світлій кімнаті.",
          "<b>Бітність</b>: 10 біт дає мільярд відтінків і плавне небо без «сходинок». 8 біт + FRC імітує 10 біт."
        ]},
        { t: "tip", v: "Демонстрація в магазині: увімкни HDR-ролик з темними сценами і вогнями (нічне місто). Різниця між бюджетним і Mini LED/OLED видна одразу." }
      ],
      quiz: [
        { q: "Samsung підтримує Dolby Vision?", a: ["Так", "Ні, Samsung використовує HDR10+", "Тільки OLED", "Тільки 8K"], c: 1, why: "Важливо для кіноманів." },
        { q: "Що найбільше впливає на ефект HDR?", a: ["Динаміки", "Яскравість і глибокий чорний", "Кількість HDMI", "Пульт"], c: 1, why: "Діапазон світла." }
      ]
    },
    {
      id: "tv-hz",
      title: "4. Частота (Гц), ігри, HDMI 2.1",
      minutes: 7,
      blocks: [
        { t: "table", head: ["Частота", "Для чого"], rows: [
          ["50/60 Гц", "ТБ, фільми, YouTube. Рух у спорті трохи розмитий"],
          ["100/120 Гц", "Плавний спорт і ігри PS5 / Xbox у 120 кадрів"],
          ["144 Гц і більше", "Ігри з ПК, деякі Mini LED і OLED"]
        ]},
        { t: "warn", v: "<b>Маркетингові цифри</b>: Motion Rate 200, PQI 3000, «Motion Clarity 240» це оброблена частота, не реальна. Дивись «нативна частота матриці» в характеристиках." },
        { t: "h", v: "Для ігор" },
        { t: "list", v: [
          "<b>HDMI 2.1</b>: 4K 120 Гц для PS5 / Xbox Series X. Важливо, скільки портів HDMI 2.1 (саундбар eARC теж займає порт).",
          "<b>VRR</b> (змінна частота), FreeSync, G-Sync: без розривів картинки.",
          "<b>ALLM</b> (автоматичний ігровий режим): ТВ сам вмикає режим з мінімальною затримкою, коли вмикаєш консоль.",
          "<b>Input lag</b> (затримка) в ігровому режимі: до 15–20 мс добре."
        ]}
      ],
      quiz: [
        { q: "Motion Rate 200 означає…", a: ["Справжні 200 Гц", "Маркетингову цифру обробки руху; реальна частота менша", "Яскравість", "Звук"], c: 1, why: "Дивимось нативну частоту." },
        { q: "Для PS5 у 4K 120 Гц потрібен…", a: ["HDMI 1.4", "HDMI 2.1 і матриця 120 Гц", "USB", "Антена"], c: 1, why: "Тільки HDMI 2.1." },
        { q: "Що робить ALLM?", a: ["Вмикає ігровий режим автоматично при запуску консолі", "Додає звук", "Підсвітка", "Блокує дітей"], c: 0, why: "Мінімальна затримка без ручних налаштувань." }
      ]
    },
    {
      id: "tv-cpu",
      title: "5. Процесор телевізора: навіщо він",
      minutes: 5,
      blocks: [
        { t: "p", v: "Процесор обробляє кожен кадр: покращує різкість, прибирає «шум» і блоки на слабкому відео, домальовує роздільність (апскейл), плавність руху, керує локальним затемненням. А ще від нього залежить, як швидко працює меню і застосунки." },
        { t: "table", head: ["Бренд", "Процесори (приклади)"], rows: [
          ["Samsung", "NQ4 / NQ8 AI (Neo QLED), Crystal для бюджету"],
          ["LG", "α5, α7, α8, α9 AI: чим більша цифра, тим потужніший"],
          ["Sony", "X1, Cognitive Processor XR"],
          ["TCL, Hisense, Xiaomi", "AiPQ, Hi-View Engine та інші"]
        ]},
        { t: "list", v: [
          "Ефірне ТБ і YouTube в низькій якості на дорогому ТВ виглядають краще саме через процесор.",
          "Слабкий процесор = повільне меню, застосунки довго відкриваються. Покажи клієнту швидкість меню на вітрині."
        ]}
      ],
      quiz: [
        { q: "За що відповідає процесор телевізора?", a: ["Тільки за звук", "Обробку картинки, апскейл і швидкість Smart-меню", "За кріплення", "За пульт"], c: 1, why: "Мозок телевізора." }
      ]
    },
    {
      id: "tv-smart",
      title: "6. Smart TV, застосунки, пульти, тюнер",
      minutes: 8,
      blocks: [
        { t: "table", head: ["Система", "Бренди", "Особливості"], rows: [
          ["Tizen", "Samsung", "Швидка, свій магазин, SmartThings, AirPlay"],
          ["webOS", "LG", "Зручна, Magic Remote, AirPlay"],
          ["Google TV / Android TV", "Sony, TCL, Xiaomi, Blaupunkt, Philips", "Найбільше застосунків, Chromecast вбудований, голосовий Google Асистент"],
          ["VIDAA", "Hisense", "Проста, менше застосунків"]
        ]},
        { t: "list", v: [
          "Популярні застосунки: YouTube, Netflix, Megogo, Київстар ТБ, Sweet.tv, Prime Video. Перевір, чи є потрібний клієнту застосунок у магазині цієї системи.",
          "<b>AirPlay</b>: вивести фото і відео з iPhone. <b>Chromecast</b>: з Android і з застосунків.",
          "Старий телевізор без Smart можна «оживити» приставкою (Google TV, Apple TV)."
        ]},
        { t: "h", v: "Пульти" },
        { t: "table", head: ["Пульт", "Що вміє"], rows: [
          ["Звичайний ІЧ", "Треба направляти на ТВ, батарейки"],
          ["Bluetooth з мікрофоном", "Працює в будь-якому напрямку, голосовий пошук"],
          ["LG Magic Remote", "Курсор як мишка: наводиш і клацаєш, колесо прокрутки, голос"],
          ["Samsung SolarCell", "Заряджається від світла і через USB-C, без батарейок"],
          ["Google TV пульт", "Кнопки YouTube/Netflix, Google Асистент"]
        ]},
        { t: "list", v: [
          "Керування з телефона через застосунок (LG ThinQ, SmartThings, Google Home).",
          "<b>Тюнер</b> DVB-T2 (ефір), DVB-C (кабель), DVB-S2 (супутник): чи потрібна антена або тарілка."
        ]}
      ],
      quiz: [
        { q: "Клієнт хоче голосом шукати фільми. Що шукати?", a: ["ІЧ-пульт", "Bluetooth-пульт з мікрофоном", "Без пульта", "Тюнер"], c: 1, why: "Голосовий пошук." },
        { q: "Яку систему мають Samsung?", a: ["webOS", "Tizen", "VIDAA", "Google TV"], c: 1, why: "Samsung = Tizen." },
        { q: "Що особливе в LG Magic Remote?", a: ["Сонячна батарея", "Курсор як мишка", "Немає кнопок", "Працює тільки з антеною"], c: 1, why: "Вказівка на екран." }
      ]
    },
    {
      id: "tv-sound",
      title: "7. Звук, кріплення, підключення",
      minutes: 5,
      blocks: [
        { t: "list", v: [
          "Тонкі телевізори мають слабкий звук (2×10 Вт). Для кіно пропонуємо <b>саундбар</b>.",
          "<b>HDMI eARC</b>: саундбар підключається одним кабелем, керується пультом ТВ, передає Dolby Atmos.",
          "<b>Dolby Atmos</b>: об'ємний звук «згори».",
          "<b>Кріплення</b> VESA: перевір розмір (наприклад 300×300) і вагу; на гіпсокартон тільки спеціальні дюбелі.",
          "Великий ТВ (75\"+) важкий: доставка, піднімання, монтаж."
        ]},
        { t: "tip", v: "Фраза: «Телевізор дає картинку, а враження від фільму на 50% звук. Саундбар з тим же пультом, підключається одним кабелем»." }
      ],
      quiz: [
        { q: "Навіщо HDMI eARC?", a: ["Для антени", "Підключити саундбар одним кабелем з об'ємним звуком", "Для зарядки", "Для Wi-Fi"], c: 1, why: "Аудіоканал HDMI." }
      ]
    },
    {
      id: "tv-select",
      title: "8. Підбір під клієнта",
      minutes: 6,
      blocks: [
        { t: "case", title: "Кухня, дача, спальня (32\")", v: "Blaupunkt 32QBG6000 (Full HD, Google TV), LG 32LQ6300 (Full HD, webOS), Sony KD-32W800 (HD, Android TV)." },
        { t: "case", title: "Вітальня, найкраща ціна за якість", v: "Xiaomi TV A 55 2026 (4K, Mini LED за даними сайту, Google TV), Hisense 50E7S (4K, Dolby Vision, HDMI 2.1)." },
        { t: "case", title: "Mini LED: яскраво і для консолі", v: "TCL 55C6K (Mini LED, 4 × HDMI 2.1, Dolby Vision IQ), TCL 55Q6C, Samsung 55\" M70H (Mini LED, Tizen)." },
        { t: "case", title: "LG-екосистема", v: "LG 50QNED70 (webOS, 3 × HDMI 2.1)." },
        { t: "case", title: "Кіно і ігри без компромісів", v: "LG OLED55B65 (OLED, Dolby Vision, 4 × HDMI 2.1), Samsung QE55S95H (QD-OLED, 70 Вт звук), Samsung 65\" Neo QLED QN80H (Mini LED, Wi-Fi 6E)." },
        { t: "case", title: "Домашній кінотеатр", v: "LG 100QNED87: 100\", Mini LED, 4 × HDMI 2.1." },
        { t: "h", v: "Допродаж" },
        { t: "list", v: ["Кронштейн і монтаж", "Саундбар", "Кабель HDMI 2.1 для консолі", "Сетевий фільтр / стабілізатор", "Підписка на ТБ-сервіс (якщо є партнерська)", "Easy Care: для великих діагоналей особливо (пошкодження екрана при переїзді)"] }
      ],
      quiz: [
        { q: "Фанат кіно на Netflix з Dolby Vision. Який варіант логічніший?", a: ["Samsung QLED", "LG OLED або TCL / Hisense з Dolby Vision", "Будь-який", "32\" HD"], c: 1, why: "Samsung не має Dolby Vision." },
        { q: "Що запропонувати до великого ТВ першим?", a: ["Батарейки", "Кронштейн або тумбу і саундбар", "Чохол", "Флешку"], c: 1, why: "Встановлення і звук." }
      ]
    }
  ],

  cheats: [
    { q: "Відстань", a: "4K: дивитися з 1–1,5 діагоналі. 2,5 м → 55–65\"." },
    { q: "Технології", a: "LED < QLED < Mini LED (Neo QLED, QNED Mini LED) < OLED / QD-OLED." },
    { q: "HDR", a: "Dolby Vision: LG, Sony, TCL, Hisense, Xiaomi. Samsung: HDR10+." },
    { q: "Гц", a: "Motion Rate/PQI це маркетинг. Нативні 120 Гц + HDMI 2.1 для PS5/Xbox." },
    { q: "Smart", a: "Samsung Tizen · LG webOS · Sony/TCL/Xiaomi Google TV · Hisense VIDAA." },
    { q: "Пульти", a: "LG Magic Remote курсор · Samsung SolarCell без батарейок · Google голос." },
    { q: "Звук", a: "Саундбар через HDMI eARC." }
  ],

  sku: [
    { id: "blaupunkt-32qbg6000", seg: "small", name: "Blaupunkt 32QBG6000", url: "https://justbuy.com.ua/ua/p/televizor-blaupunkt-32qbg6000", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/78302686-f57e-4703-a644-b6d5ab2e1d31/image1image-1-062b0f9f.jpg", code: "72709",
      facts: [["Екран", "32\" VA, Full HD"], ["Smart", "Google TV"], ["HDR", "HDR10"], ["Звук", "2 × 8 Вт"]], who: "Кухня, спальня, дача.", args: ["Google TV: усі застосунки і Chromecast"], care: ["VA: кути огляду менші"], alt: "LG 32LQ6300", upsell: ["Кронштейн", "Easy Care"] },
    { id: "lg-32lq6300", seg: "small", name: "LG 32LQ6300", url: "https://justbuy.com.ua/ua/p/televizor-lg-32lq6300", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/9d132bac-3141-484e-8fd0-77f0f6417298/image-1.jpg", code: "17717",
      facts: [["Екран", "32\" Full HD, Direct LED"], ["Smart", "webOS"], ["HDR", "HDR10, HLG"]], who: "Маленька кімната, LG-екосистема.", args: ["Проста і зручна webOS"], care: ["HDMI 1.4"], alt: "Blaupunkt 32QBG6000", upsell: ["Кронштейн"] },
    { id: "sony-kd32w800", seg: "small", name: "Sony KD-32W800", url: "https://justbuy.com.ua/ua/p/televizor-sony-kd-32w800", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/81d982a8-bd79-47f0-813b-923e261062c9/image1image-1-de469457.png", code: "61101",
      facts: [["Екран", "32\" HD 1366×768"], ["Smart", "Android TV"], ["HDMI", "3"]], who: "Шанувальники Sony, кухня.", args: ["Якість обробки Sony"], care: ["HD, не Full HD"], alt: "Blaupunkt 32QBG6000", upsell: ["Кронштейн"] },
    { id: "xiaomi-tv-a55-2026", seg: "mid", name: "Xiaomi TV A 55 2026", url: "https://justbuy.com.ua/ua/p/televizor-xiaomi-tv-a-55-2026", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/ff50b2c4-0c2a-44fc-8baf-26f5ad2a405a/preview/5225394305.jpg", code: "38820",
      facts: [["Екран", "55\" 4K, Mini-LED (за даними сайту)"], ["Smart", "Google TV"], ["HDR", "HDR10"], ["Звук", "2 × 10 Вт"]], who: "Велика діагональ за доступну ціну.", args: ["55\" 4K з Google TV"], care: ["Тип підсвітки звір у виробника перед обіцянками"], alt: "Hisense 50E7S", upsell: ["Кронштейн", "Саундбар"] },
    { id: "hisense-50e7s", seg: "mid", name: "Hisense 50E7S", url: "https://justbuy.com.ua/ua/p/televizor-hisense-50e7s", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/e196130b-d265-4950-9038-babacefe01cd/image1image-1-dc8bc9e1.webp", code: "61293",
      facts: [["Екран", "50\" 4K VA, Direct"], ["HDR", "HDR10, HDR10+, Dolby Vision"], ["HDMI 2.1", "3"]], who: "Кіно і консоль на бюджеті.", args: ["Dolby Vision і HDMI 2.1 недорого"], care: ["Без локального затемнення"], alt: "LG 50QNED70", upsell: ["Саундбар", "Кабель HDMI 2.1"] },
    { id: "lg-50qned70", seg: "mid", name: "LG 50QNED70", url: "https://justbuy.com.ua/ua/p/televizor-lg-50qned70", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/2c73dd2d-b1f3-4f8c-896b-2732773a2d9d/image1image-1-0862b2b9.jpg", code: "72730",
      facts: [["Екран", "50\" 4K QNED, Direct LED"], ["Smart", "webOS"], ["HDMI 2.1", "3"], ["HDR", "HDR10, HLG"]], who: "LG-екосистема, вітальня.", args: ["Квантові точки: яскравий колір", "webOS"], care: ["Dolby Vision у характеристиках не вказано"], alt: "Hisense 50E7S", upsell: ["Саундбар LG", "Кронштейн"] },
    { id: "tcl-55c6k", seg: "mid", name: "TCL 55C6K (Mini LED)", url: "https://justbuy.com.ua/ua/p/televizor-tcl-55c6k", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/a5450bb1-9ad9-4ee2-95de-0e1cb8dcc019/image1161-5703f026.webp", code: "70090",
      facts: [["Екран", "55\" 4K VA, Mini LED"], ["HDR", "HDR10+, Dolby Vision IQ, HLG"], ["HDMI 2.1", "4"], ["Звук", "2 × 10 Вт"]], who: "Яскравий HDR і консоль за розумні гроші.", args: ["Mini LED", "4 × HDMI 2.1"], care: ["Можливі ореоли на чорному (Mini LED)"], alt: "TCL 55Q6C", upsell: ["Саундбар", "Кабель HDMI 2.1"] },
    { id: "tcl-55q6c", seg: "mid", name: "TCL 55Q6C (Mini LED)", url: "https://justbuy.com.ua/ua/p/televizor-tcl-55q6c", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/37a8963a-4b49-4446-8301-57d11d05ae79/image1image-1-32481991.png", code: "61109",
      facts: [["Екран", "55\" 4K VA, Mini LED"], ["HDR", "HDR10, HDR10+, Dolby Vision IQ"], ["HDMI 2.1", "3"]], who: "Вітальня, кіно.", args: ["Mini LED і Dolby Vision"], care: ["—"], alt: "TCL 55C6K", upsell: ["Саундбар"] },
    { id: "samsung-ue55m70h", seg: "mid", name: "Samsung 55\" Mini LED M70H", url: "https://justbuy.com.ua/ua/p/televizor-samsung-55-mini-led-m70h-4k-vision-ai-smart-tv-ue55m70h-ue55m70h", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/5cb6d546-2e07-4c69-8799-8efa943b8ce6/image1image-1-3d7e4484.webp", code: "65954",
      facts: [["Екран", "55\" 4K Mini LED"], ["Smart", "Tizen"], ["HDR", "HDR10+"], ["Звук", "2 × 10 Вт"]], who: "Samsung-екосистема, вітальня.", args: ["Tizen, SmartThings, SolarCell-пульт у багатьох моделях"], care: ["Без Dolby Vision"], alt: "TCL 55C6K", upsell: ["Саундбар Samsung", "Кронштейн"] },
    { id: "samsung-qe65qn80h", seg: "premium", name: "Samsung 65\" Neo QLED QN80H", url: "https://justbuy.com.ua/ua/p/televizor-samsung-65-neo-qled-qn80h-4k-vision-ai-smart-tv-qe65qn80h-qe65qn80h", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/a8789712-a995-4856-8281-1c4cba65e03b/image1image-1-6fb9f15b.jpg", code: "72674",
      facts: [["Екран", "65\" 4K Quantum Mini LED (Full Array)"], ["HDR", "HDR10+ Advanced, HLG"], ["HDMI 2.1", "4"], ["Wi-Fi", "6E"]], who: "Світла вітальня, великий екран, ігри.", args: ["Дуже яскравий", "Без ризику вигорання"], care: ["Без Dolby Vision"], alt: "LG OLED55B65", upsell: ["Саундбар з Atmos", "Монтаж", "Easy Care"] },
    { id: "lg-oled55b65", seg: "premium", name: "LG OLED55B65", url: "https://justbuy.com.ua/ua/p/televizor-lg-oled55b65", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/50c92b2b-6ba9-4b55-8866-32b0bbc06a9d/image1image-1-700e6e01.jpg", code: "72915",
      facts: [["Екран", "55\" 4K OLED"], ["HDR", "HDR10+, Dolby Vision, HLG"], ["HDMI 2.1", "4"], ["Smart", "webOS"]], who: "Кіно в темній кімнаті, ігри.", args: ["Ідеальний чорний", "Dolby Vision", "4 × HDMI 2.1"], care: ["Статичні логотипи годинами: ризик вигорання"], alt: "Samsung QE55S95H", upsell: ["Саундбар", "Easy Care"] },
    { id: "samsung-qe55s95h", seg: "premium", name: "Samsung QE55S95H (QD-OLED)", url: "https://justbuy.com.ua/ua/p/televizor-samsung-qe55s95h", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/828b9580-23d3-43cd-bd12-246a3b4dafdb/image1image-1-b455694d.jpg", code: "72699",
      facts: [["Екран", "55\" 4K QD-OLED"], ["HDR", "HDR10+, OLED HDR Pro"], ["HDMI 2.1", "4"], ["Звук", "70 Вт"]], who: "Топ Samsung для кіно і ігор.", args: ["Яскравий OLED", "Потужний звук"], care: ["Без Dolby Vision"], alt: "LG OLED55B65", upsell: ["Кронштейн", "Easy Care"] },
    { id: "lg-100qned87", seg: "premium", name: "LG 100QNED87 (100\")", url: "https://justbuy.com.ua/ua/p/televizor-lg-100qned87", img: "https://img.justbuy.work/cdn-cgi/image/width=600,quality=80,format=auto/products/07f37f59-f1ab-4cd7-ab00-e60582bb17ab/image1image-1-5156d514.jpg", code: "72733",
      facts: [["Екран", "100\" 4K QNED, Mini LED"], ["HDR", "HDR10, Dolby Vision, HLG"], ["HDMI 2.1", "4"], ["Звук", "2 × 20 Вт"]], who: "Домашній кінотеатр замість проектора.", args: ["Розмір кінотеатру з яскравістю телевізора"], care: ["Доставка, проріз дверей, ліфт, монтаж"], alt: "Проектор", upsell: ["Монтаж", "Саундбар", "Easy Care"] }
  ],

  objections: [
    { o: "OLED вигорить", a: ["Сучасні OLED мають захист і цикли очищення. Якщо цілий день новини з логотипом, краще Mini LED."] },
    { o: "Навіщо дорожчий, картинка однакова", a: ["Увімкну HDR-ролик з темними сценами: різниця в чорному і яскравості видна одразу."] },
    { o: "Звук у ТВ нормальний", a: ["Для новин так. Для кіно запропоную саундбар: підключається одним кабелем і керується пультом ТВ."] },
    { o: "Великий, не поміститься", a: ["Порахуємо відстань: з 2,5 м 65\" виглядає нормально. Майже всі через місяць хочуть більший."] }
  ]
});
