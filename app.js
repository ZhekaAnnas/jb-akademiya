(function () {
  "use strict";
  var CFG = window.JB_CONFIG || {};
  var CATS = JB.categories;
  var $app = document.getElementById("app");
  var LS_USER = "jb_user", LS_RES = "jb_results";

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function strip(html) { return String(html).replace(/<[^>]+>/g, ""); }
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function cat(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return null; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(n) { return Math.round(n).toLocaleString("uk-UA"); }
  function toast(t) { var el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(function () { el.classList.add("on"); }, 10); setTimeout(function () { el.classList.remove("on"); setTimeout(function () { el.remove(); }, 300); }, 2200); }
  function go(h) { location.hash = h; }

  var user = load(LS_USER, null);
  if (user && !user.first) user = null; // старий формат входу
  function fullName(u) { return (u.first + " " + u.last).trim(); }
  var results = load(LS_RES, {});

  function api(params) {
    if (!CFG.API_URL) return Promise.resolve({ ok: true, demo: true });
    var qs = Object.keys(params).map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]); }).join("&");
    return fetch(CFG.API_URL + "?" + qs, { redirect: "follow" }).then(function (r) { return r.json(); });
  }

  function bestKey(catId, testId) { return catId + "/" + testId; }
  function catProgress(c) {
    var n = c.lessons.length, done = 0;
    c.lessons.forEach(function (l) { var r = results[bestKey(c.id, l.id)]; if (r && r >= (CFG.PASS_PERCENT || 80)) done++; });
    return n ? Math.round(done / n * 100) : 0;
  }

  /* ---------- shell ---------- */
  function shell(title, back, body) {
    $app.innerHTML =
      '<div class="top"><div class="wrap">' +
      (back ? '<button class="back" aria-label="Назад" onclick="history.length>1?history.back():location.hash=\'#/\'">‹</button>' : "") +
      '<a class="logo" href="#/">' + window.JB_LOGO + '<small>Академія</small></a>' +
      '<span class="sp"></span>' +
      (user ? '<button class="who" onclick="location.hash=\'#/me\'">👤 ' + esc(user.first) + "</button>" : "") +
      '</div></div><div class="wrap">' + body + '<div class="foot">Академія JustBuy · навчання для магазину і кол-центру</div></div>' + bnav();
    document.body.classList.add("has-bnav");
    window.scrollTo(0, 0);
  }

  function bnav() {
    var h = location.hash || "#/";
    var on = function (t) { return t ? " on" : ""; };
    var isSearch = h.indexOf("#/search") === 0, isMe = h.indexOf("#/me") === 0, isHome = !isSearch && !isMe;
    return '<nav class="bnav"><a class="' + on(isHome) + '" href="#/"><span class="i">🏠</span>Головна</a>' +
      '<a class="' + on(isSearch) + '" href="#/search/"><span class="i">🔍</span>Пошук</a>' +
      '<a class="' + on(isMe) + '" href="#/me"><span class="i">👤</span>Мій прогрес</a></nav>';
  }

  /* ---------- login ---------- */
  function viewLogin() {
    var demo = !CFG.API_URL;
    document.body.classList.remove("has-bnav");
    $app.innerHTML =
      '<div class="login"><div class="box">' +
      '<div class="logo">' + window.JB_LOGO + '</div>' +
      "<p>Академія продажу</p>" +
      '<input id="lf" placeholder="Ім\'я" autocomplete="given-name">' +
      '<input id="ll" placeholder="Прізвище" autocomplete="family-name">' +
      (demo ? "" : '<input id="lp" placeholder="PIN-код" inputmode="numeric" type="password">') +
      '<div class="err" id="le"></div>' +
      '<button class="btn block" id="lb">Увійти</button>' +
      (demo ? '<p style="margin-top:14px;font-size:13px">Демо-режим: результати зберігаються тільки на цьому пристрої.</p>' : '<p style="margin:16px 0 0">Вперше тут? <a href="#" id="toreg">Зареєструватись</a></p>') +
      "</div></div>";
    var lb = document.getElementById("lb");
    function submit() {
      var first = document.getElementById("lf").value.trim();
      var last = document.getElementById("ll").value.trim();
      var pinEl = document.getElementById("lp");
      var pin = pinEl ? pinEl.value.trim() : "";
      var le = document.getElementById("le");
      if (!first || !last) { le.textContent = "Введи ім'я і прізвище"; return; }
      if (!demo && !pin) { le.textContent = "Введи PIN"; return; }
      lb.disabled = true; lb.textContent = "Перевіряю…";
      api({ action: "login", first: first, last: last, pin: pin }).then(function (r) {
        if (!r.ok) { le.textContent = r.error || "Невірне ім'я, прізвище або PIN"; lb.disabled = false; lb.textContent = "Увійти"; return; }
        var u = r.user || {};
        user = { id: u.id || "local", first: u.first || first, last: u.last || last, pin: pin, role: u.role || "" };
        save(LS_USER, user);
        if (r.results) { mergeResults(r.results); }
        route();
      }).catch(function () { le.textContent = "Немає зв'язку. Спробуй ще раз."; lb.disabled = false; lb.textContent = "Увійти"; });
    }
    lb.onclick = submit;
    $app.querySelectorAll("input").forEach(function (i) { i.onkeydown = function (e) { if (e.key === "Enter") submit(); }; });
    var tr = document.getElementById("toreg"); if (tr) tr.onclick = function (e) { e.preventDefault(); viewRegister(); };
  }

  function viewRegister() {
    document.body.classList.remove("has-bnav");
    $app.innerHTML =
      '<div class="login"><div class="box">' +
      '<div class="logo">' + window.JB_LOGO + '</div><p>Реєстрація в Академії</p>' +
      '<input id="rf" placeholder="Ім\'я" autocomplete="given-name">' +
      '<input id="rl" placeholder="Прізвище" autocomplete="family-name">' +
      '<select id="rr"><option value="">Посада</option><option>Продавець</option><option>Оператор кол-центру</option><option>Інше</option></select>' +
      '<input id="rp" placeholder="Придумай PIN (4 цифри)" inputmode="numeric" maxlength="4" type="password">' +
      '<input id="rp2" placeholder="Повтори PIN" inputmode="numeric" maxlength="4" type="password">' +
      '<div class="err" id="re"></div><button class="btn block" id="rb">Надіслати заявку</button>' +
      '<p style="margin:16px 0 0"><a href="#" id="tolog">Вже є доступ? Увійти</a></p></div></div>';
    document.getElementById("tolog").onclick = function (e) { e.preventDefault(); viewLogin(); };
    var rb = document.getElementById("rb");
    rb.onclick = function () {
      var f = document.getElementById("rf").value.trim(), l = document.getElementById("rl").value.trim(), r = document.getElementById("rr").value,
        p1 = document.getElementById("rp").value.trim(), p2 = document.getElementById("rp2").value.trim(), re = document.getElementById("re");
      if (!f || !l) { re.textContent = "Введи ім'я і прізвище"; return; }
      if (!r) { re.textContent = "Обери посаду"; return; }
      if (!/^\d{4}$/.test(p1)) { re.textContent = "PIN має бути з 4 цифр"; return; }
      if (p1 !== p2) { re.textContent = "PIN-коди не збігаються"; return; }
      rb.disabled = true; rb.textContent = "Надсилаю…";
      api({ action: "register", first: f, last: l, role: r, pin: p1 }).then(function (res) {
        if (!res.ok) { re.textContent = res.error || "Не вдалось"; rb.disabled = false; rb.textContent = "Надіслати заявку"; return; }
        $app.querySelector(".box").innerHTML = '<div class="logo">' + window.JB_LOGO + '</div><h2 style="text-align:center">Заявку надіслано ✓</h2><p>Керівник підтвердить доступ, і ти зможеш увійти зі своїм ім\'ям, прізвищем і PIN.</p><button class="btn block" id="bk">До входу</button>';
        document.getElementById("bk").onclick = viewLogin;
      }).catch(function () { re.textContent = "Немає зв'язку. Спробуй ще раз."; rb.disabled = false; rb.textContent = "Надіслати заявку"; });
    };
  }
  function mergeResults(list) {
    list.forEach(function (x) { var k = bestKey(x.cat, x.test); if (!results[k] || x.pct > results[k]) results[k] = x.pct; });
    save(LS_RES, results);
  }

  /* ---------- home ---------- */
  function viewHome() {
    var h = '<div class="search"><input id="sq" placeholder="Пошук: «котел», «чайник», «гарантія»…" autocomplete="off"></div>';
    h += "<h1>Привіт, " + esc(user.first) + "!</h1><p class=\"sub\">Обери категорію. Вчись, повертайся як до шпаргалки, проходь тести.</p>";
    h += '<div class="grid">';
    CATS.forEach(function (c) {
      var p = catProgress(c);
      h += '<button class="tile" onclick="location.hash=\'#/c/' + c.id + '\'"><span class="ic">' + c.icon + "</span><b>" + esc(c.title) + '</b><span class="meta">' + c.lessons.length + " уроків · " + c.sku.length + " SKU</span>" + '<div class="bar"><i style="width:' + p + '%"></i></div><span class="meta">Пройдено ' + p + "%</span></button>";
    });
    (JB.SOON || []).forEach(function (s) { h += '<div class="tile soon"><span class="ic">' + s.icon + "</span><b>" + esc(s.title) + "</b></div>"; });
    h += "</div>";
    shell("", false, h);
    var sq = document.getElementById("sq");
    sq.onkeydown = function (e) { if (e.key === "Enter" && sq.value.trim()) go("#/search/" + encodeURIComponent(sq.value.trim())); };
  }

  /* ---------- category ---------- */
  var TABS = [["learn", "📚 Навчання"], ["sku", "🏆 Топ SKU"], ["calc", "🧮 Калькулятор"], ["cheat", "⚡ Шпаргалка"], ["obj", "💬 Заперечення"], ["exam", "🎯 Іспит"]];
  function tabs(c, on) {
    return '<div class="tabs">' + TABS.filter(function (t) { return t[0] !== "calc" || c.id === "stations"; }).map(function (t) {
      return '<button class="tab' + (t[0] === on ? " on" : "") + '" onclick="location.hash=\'#/c/' + c.id + "/" + t[0] + '\'">' + t[1] + "</button>";
    }).join("") + "</div>";
  }

  function viewLearn(c) {
    var h = tabs(c, "learn") + "<h1>" + c.icon + " " + esc(c.title) + '</h1><p class="sub">' + esc(c.intro) + "</p>";
    h += '<div class="list">';
    c.lessons.forEach(function (l) {
      var r = results[bestKey(c.id, l.id)];
      var b = r == null ? '<span class="badge">' + l.minutes + " хв</span>" : (r >= (CFG.PASS_PERCENT || 80) ? '<span class="badge ok">✓ ' + r + "%</span>" : '<span class="badge">' + r + "%</span>");
      h += '<button class="row" onclick="location.hash=\'#/c/' + c.id + "/l/" + l.id + '\'"><span class="t"><b>' + esc(l.title) + "</b><span>" + l.quiz.length + " питань у тесті</span></span>" + b + "</button>";
    });
    h += "</div>";
    h += '<p class="sub" style="font-size:13px">Оновлено ' + esc(c.updated) + " · Відповідальний: " + esc(c.owner) + "</p>";
    shell(c.title, true, h);
  }

  function renderBlocks(blocks) {
    return blocks.map(function (b) {
      switch (b.t) {
        case "p": return "<p>" + b.v + "</p>";
        case "h": return "<h3>" + b.v + "</h3>";
        case "list": return "<ul>" + b.v.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
        case "tip": return '<div class="note tip">' + b.v + "</div>";
        case "warn": return '<div class="note warn">' + b.v + "</div>";
        case "example": return '<div class="note ex">' + b.v + "</div>";
        case "formula": return '<div class="formula">' + b.v + "</div>";
        case "case": return '<div class="case"><b>' + b.title + "</b>" + b.v + "</div>";
        case "template": return '<div class="tpl"><button class="copy" data-copy="' + esc(b.v) + '">Копіювати</button>' + esc(b.v) + "</div>";
        case "table": return '<div class="tbl"><table><thead><tr>' + b.head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" + b.rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
        default: return "";
      }
    }).join("");
  }
  function bindCopy() {
    $app.querySelectorAll("[data-copy]").forEach(function (b) {
      b.onclick = function () { var t = b.getAttribute("data-copy"); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast("Скопійовано"); }).catch(function () { toast("Виділи текст і скопіюй вручну"); }); };
    });
  }

  function viewLesson(c, lid) {
    var idx = -1; c.lessons.forEach(function (l, i) { if (l.id === lid) idx = i; });
    var l = c.lessons[idx]; if (!l) return go("#/c/" + c.id);
    var next = c.lessons[idx + 1];
    var h = tabs(c, "learn") + '<div class="lesson"><h1>' + esc(l.title) + '</h1><p class="sub">≈ ' + l.minutes + " хв читання</p>" + renderBlocks(l.blocks) + "</div>";
    h += '<div class="btns"><a class="btn" href="#/c/' + c.id + "/q/" + l.id + '">🎯 Пройти тест (' + l.quiz.length + ")</a>" + (next ? '<a class="btn ghost" href="#/c/' + c.id + "/l/" + next.id + '">Далі: ' + esc(next.title) + "</a>" : "") + "</div>";
    shell(l.title, true, h);
    bindCopy();
  }

  /* ---------- quiz ---------- */
  function runQuiz(c, testId, title, questions) {
    var qs = shuffle(questions), i = 0, right = 0, answered = false;
    function draw() {
      var q = qs[i];
      var h = tabs(c, testId === "exam" ? "exam" : "learn") + "<h1>" + esc(title) + '</h1><div class="card"><div class="progress">Питання ' + (i + 1) + " з " + qs.length + '</div><div class="q">' + esc(q.q) + "</div>";
      q.a.forEach(function (a, k) { h += '<button class="opt" data-k="' + k + '">' + esc(a) + "</button>"; });
      h += '<div id="wh"></div></div>';
      shell(title, true, h);
      answered = false;
      $app.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          if (answered) return; answered = true;
          var k = +b.getAttribute("data-k");
          $app.querySelectorAll(".opt").forEach(function (o) { var ok = +o.getAttribute("data-k") === q.c; if (ok) o.classList.add("right"); });
          if (k === q.c) right++; else b.classList.add("wrong");
          var last = i === qs.length - 1;
          document.getElementById("wh").innerHTML = '<div class="why">' + (k === q.c ? "✅ Правильно. " : "❌ Ні. ") + esc(q.why) + '</div><button class="btn block" id="nx">' + (last ? "Результат" : "Далі") + "</button>";
          document.getElementById("nx").onclick = function () { if (last) finish(); else { i++; draw(); } };
        };
      });
    }
    function finish() {
      var pct = Math.round(right / qs.length * 100);
      var pass = pct >= (CFG.PASS_PERCENT || 80);
      var k = bestKey(c.id, testId);
      if (results[k] == null || pct > results[k]) { results[k] = pct; save(LS_RES, results); }
      var h = tabs(c, testId === "exam" ? "exam" : "learn") + "<h1>" + esc(title) + '</h1><div class="card" style="text-align:center"><div class="score">' + pct + '%</div><p>' + right + " з " + qs.length + " правильно</p><p><b>" + (pass ? "✅ Тему зараховано" : "Ще раз: для заліку потрібно " + (CFG.PASS_PERCENT || 80) + "%") + '</b></p><p class="sub" id="sv">' + (CFG.API_URL ? "Зберігаю результат…" : "Демо-режим: результат збережено на цьому пристрої") + "</p></div>";
      h += '<div class="btns"><button class="btn" id="rt">Пройти ще раз</button><a class="btn ghost" href="#/c/' + c.id + '">До уроків</a></div>';
      shell(title, true, h);
      document.getElementById("rt").onclick = function () { runQuiz(c, testId, title, questions); };
      if (CFG.API_URL) {
        api({ action: "result", id: user.id, pin: user.pin, cat: c.id, catTitle: c.title, test: testId, testTitle: title, score: right, max: qs.length, pct: pct })
          .then(function (r) { document.getElementById("sv").textContent = r.ok ? "Результат збережено ✓" : "Не вдалось зберегти: " + (r.error || ""); })
          .catch(function () { document.getElementById("sv").textContent = "Немає зв'язку, результат збережено лише на пристрої"; });
      }
    }
    draw();
  }

  /* ---------- SKU ---------- */
  var skuFilter = "all";
  var SEG = [["all", "Усі"], ["s", "до 600 Вт·год"], ["m", "~1 кВт·год"], ["l", "1,4–1,6 кВт·год"], ["xl", "2+ кВт·год"]];
  function seg(s) { var c = s.spec.cap; return c < 700 ? "s" : c < 1200 ? "m" : c < 1900 ? "l" : "xl"; }
  function viewSku(c) {
    var list = c.sku.filter(function (s) { return skuFilter === "all" || seg(s) === skuFilter; }).sort(function (a, b) { return a.rank - b.rank; });
    var h = tabs(c, "sku") + '<h1>Топ SKU</h1><p class="sub">Порядок за популярністю на Hotline. Усі моделі є на justbuy.com.ua. Ціну й наявність дивись на сайті.</p>';
    h += '<div class="chips">' + SEG.map(function (s) { return '<button class="chip' + (skuFilter === s[0] ? " on" : "") + '" data-f="' + s[0] + '">' + s[1] + "</button>"; }).join("") + "</div>";
    h += '<div class="list">';
    list.forEach(function (s) {
      h += '<button class="row sku" onclick="location.hash=\'#/c/' + c.id + "/s/" + s.id + '\'"><img loading="lazy" src="' + esc(s.img) + '" alt=""><span class="t"><span class="rank">#' + s.rank + "</span><b>" + esc(s.name) + "</b><span>" + fmt(s.spec.cap) + " Вт·год · " + fmt(s.spec.power) + " Вт · " + String(s.spec.kg).replace(".", ",") + " кг</span></span></button>";
    });
    h += "</div>";
    shell("Топ SKU", true, h);
    $app.querySelectorAll("[data-f]").forEach(function (b) { b.onclick = function () { skuFilter = b.getAttribute("data-f"); viewSku(c); }; });
  }
  function yn(v) { return v === true ? "є" : v === false ? "немає" : "уточнюй"; }
  function viewSkuOne(c, id) {
    var s = c.sku.filter(function (x) { return x.id === id; })[0]; if (!s) return go("#/c/" + c.id + "/sku");
    var p = s.spec;
    var h = tabs(c, "sku") + '<div class="card"><div class="hero"><img src="' + esc(s.img) + '" alt=""><div><span class="rank">#' + s.rank + " на Hotline</span><h1 style=\"margin:4px 0\">" + esc(s.name) + '</h1><span class="sub">Код ' + esc(s.code) + "</span></div></div>";
    h += '<div class="specs">' +
      "<div><span>Ємність</span><b>" + fmt(p.cap) + " Вт·год</b></div>" +
      "<div><span>Потужність</span><b>" + fmt(p.power) + " Вт</b></div>" +
      "<div><span>Пік</span><b>" + (p.peak ? fmt(p.peak) + " Вт" : "—") + "</b></div>" +
      "<div><span>Вага</span><b>" + String(p.kg).replace(".", ",") + " кг</b></div>" +
      "<div><span>Розетки 230 В</span><b>" + p.ac + "</b></div>" +
      "<div><span>USB-C / USB-A</span><b>" + p.usbc + " / " + p.usba + "</b></div>" +
      "<div><span>Зарядка від мережі</span><b>" + esc(p.charge) + "</b></div>" +
      "<div><span>Сонячний вхід</span><b>" + (p.solar ? p.solar + " Вт" : "—") + "</b></div>" +
      "<div><span>Цикли</span><b>" + (p.cycles || "—") + "</b></div>" +
      "<div><span>ДБЖ</span><b>" + yn(p.ups) + "</b></div>" +
      "<div><span>Дод. батарея</span><b>" + yn(p.expand) + "</b></div>" +
      "<div><span>Роутер 15 Вт</span><b>≈ " + fmt(p.cap * 0.85 / 15) + " год</b></div>" +
      "</div>";
    h += '<a class="btn block" target="_blank" rel="noopener" href="' + esc(s.url) + '">Ціна і наявність на сайті ↗</a></div>';
    h += '<div class="card"><h3 style="margin-top:0">Кому</h3><p>' + esc(s.who) + '</p><h3>Аргументи</h3><ul class="pl">' + s.args.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += '<h3>Будь чесним</h3><ul class="pl minus">' + s.care.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += "<h3>Альтернатива</h3><p>" + esc(s.alt) + "</p><h3>Допродаж</h3><p>" + s.upsell.map(function (x) { return '<span class="badge" style="margin:2px">' + esc(x) + "</span>"; }).join(" ") + "</p></div>";
    shell(s.name, true, h);
  }

  /* ---------- calculator (stations) ---------- */
  var APPL = [
    ["Роутер / ONU", 15, 15, 15], ["Смартфон (заряджання)", 20, 15, 20], ["Ноутбук", 65, 65, 65], ["ПК з монітором", 300, 300, 300],
    ["Телевізор", 100, 100, 100], ["LED-лампа", 10, 10, 10], ["Газовий котел", 120, 120, 120], ["Циркуляційний насос", 60, 60, 60],
    ["Холодильник", 150, 60, 700], ["Насос свердловини", 1000, 1000, 3000], ["Мікрохвильовка", 1300, 1300, 1300],
    ["Електрочайник", 2000, 2000, 2000], ["Кавомашина", 1400, 1400, 1400], ["Мультиварка", 800, 800, 800], ["Обігрівач", 1500, 1500, 1500],
    ["Камера відеоспостереження", 8, 8, 8]
  ]; // [назва, Вт у роботі, Вт у середньому за годину (для ємності), Вт на пуску]
  var calcState = load("jb_calc", { on: {}, w: {}, n: {}, hours: 4 });
  function viewCalc(c) {
    var h = tabs(c, "calc") + '<h1>Калькулятор станції</h1><p class="sub">Відміть, що клієнт вмикатиме одночасно. Потужність можна змінити: візьми з наклейки приладу.</p><div class="card">';
    APPL.forEach(function (a, i) {
      var on = !!calcState.on[i], w = calcState.w[i] || a[1], n = calcState.n[i] || 1;
      h += '<div class="calc-row"><label><input type="checkbox" data-i="' + i + '"' + (on ? " checked" : "") + "><span>" + a[0] + (a[3] > a[1] ? " <small>пуск ≈ " + fmt(a[3] * (w / a[1])) + " Вт</small>" : "") + '</span></label><input type="number" min="1" data-w="' + i + '" value="' + w + '"><small>Вт</small><input type="number" min="1" max="20" style="width:46px" data-n="' + i + '" value="' + n + '"><small>шт</small></div>';
    });
    h += '<div class="field"><span>Скільки годин немає світла:</span><input type="number" min="1" max="72" id="hrs" value="' + calcState.hours + '"></div></div><div id="cres"></div><div id="crec"></div>';
    shell("Калькулятор", true, h);
    $app.querySelectorAll("[data-i]").forEach(function (el) { el.onchange = function () { calcState.on[el.getAttribute("data-i")] = el.checked; recalc(c); }; });
    $app.querySelectorAll("[data-w]").forEach(function (el) { el.oninput = function () { calcState.w[el.getAttribute("data-w")] = Math.max(1, +el.value || 1); recalc(c); }; });
    $app.querySelectorAll("[data-n]").forEach(function (el) { el.oninput = function () { calcState.n[el.getAttribute("data-n")] = Math.max(1, +el.value || 1); recalc(c); }; });
    document.getElementById("hrs").oninput = function () { calcState.hours = Math.max(1, +this.value || 1); recalc(c); };
    recalc(c);
  }
  function recalc(c) {
    save("jb_calc", calcState);
    var run = 0, avg = 0, startExtra = 0, any = false;
    APPL.forEach(function (a, i) {
      if (!calcState.on[i]) return; any = true;
      var k = (calcState.w[i] || a[1]) / a[1], n = calcState.n[i] || 1;
      run += a[1] * k * n; avg += a[2] * k * n;
      startExtra = Math.max(startExtra, (a[3] - a[1]) * k);
    });
    var needP = Math.ceil(run * 1.25 / 50) * 50, needPeak = run + startExtra, energy = avg * calcState.hours / 0.85;
    var res = document.getElementById("cres"), rec = document.getElementById("crec");
    if (!any) { res.innerHTML = '<div class="res">Відміть прилади вище 👆</div>'; rec.innerHTML = ""; return; }
    res.innerHTML = '<div class="res"><div class="grid3"><div><span>Одночасно</span><div class="big">' + fmt(run) + ' Вт</div></div><div><span>Потрібна потужність</span><div class="big">' + fmt(needP) + ' Вт</div></div><div><span>Ємність на ' + calcState.hours + ' год</span><div class="big">' + fmt(energy) + " Вт·год</div></div></div>" + (startExtra > 0 ? '<div style="font-size:13px;opacity:.8;margin-top:8px;text-align:center">Пуск: станція має витримати ≈ ' + fmt(needPeak) + " Вт (пікова потужність)</div>" : "") + "</div>";
    var fit = c.sku.filter(function (s) { var pk = s.spec.peak || s.spec.power; return s.spec.power >= needP && pk >= needPeak; });
    var full = fit.filter(function (s) { return s.spec.cap * 0.85 >= avg * calcState.hours; }).sort(function (a, b) { return a.spec.cap - b.spec.cap || a.rank - b.rank; });
    var h = "<h2>Що запропонувати</h2>";
    if (!fit.length) h += '<div class="note warn">Жодна станція з топу не потягне таке навантаження одночасно. Розділи прилади (не вмикати все разом) або дивись потужніші моделі на сайті.</div>';
    else if (!full.length) {
      var big = fit.sort(function (a, b) { return b.spec.cap - a.spec.cap; }).slice(0, 3);
      h += '<div class="note warn">Потужність є, але на ' + calcState.hours + " год ємності жодної моделі з топу не вистачить. Пропонуй найбільшу + сонячну панель або додаткову батарею.</div>";
      h += skuRows(c, big, avg);
    } else {
      var tight = full[0], spare = full.filter(function (s) { return s.spec.cap >= tight.spec.cap * 1.3; })[0];
      h += '<p class="sub">Варіант «впритул» і «з запасом». Час роботи рахується при твоєму навантаженні.</p>' + skuRows(c, [tight].concat(spare ? [spare] : []), avg);
      var others = full.filter(function (s) { return s !== tight && s !== spare; }).slice(0, 4);
      if (others.length) h += "<h3>Також підходять</h3>" + skuRows(c, others, avg);
    }
    rec.innerHTML = h;
  }
  function skuRows(c, list, avg) {
    return '<div class="list">' + list.map(function (s) {
      var hrs = s.spec.cap * 0.85 / Math.max(avg, 1);
      return '<button class="row sku" onclick="location.hash=\'#/c/' + c.id + "/s/" + s.id + '\'"><img loading="lazy" src="' + esc(s.img) + '" alt=""><span class="t"><b>' + esc(s.name) + "</b><span>" + fmt(s.spec.cap) + " Вт·год · " + fmt(s.spec.power) + " Вт · " + String(s.spec.kg).replace(".", ",") + ' кг</span></span><span class="badge red">≈ ' + (hrs >= 10 ? fmt(hrs) : hrs.toFixed(1).replace(".", ",")) + " год</span></button>";
    }).join("") + "</div>";
  }

  /* ---------- cheats / objections / exam ---------- */
  function viewCheat(c) {
    var h = tabs(c, "cheat") + '<h1>Шпаргалка</h1><p class="sub">Короткі відповіді, коли клієнт поруч або на лінії.</p>';
    c.cheats.forEach(function (x) { h += '<div class="card"><b>' + esc(x.q) + "</b><p style=\"margin:6px 0 0\">" + esc(x.a) + "</p></div>"; });
    shell("Шпаргалка", true, h);
  }
  function viewObj(c) {
    var h = tabs(c, "obj") + '<h1>Робота із запереченнями</h1><p class="sub">Спершу вислухай і уточни, що саме зупиняє. Потім відповідай.</p>';
    c.objections.forEach(function (o) { h += '<details class="obj"><summary>«' + esc(o.o) + '»</summary><ul>' + o.a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>"; });
    shell("Заперечення", true, h);
  }
  function viewExam(c) {
    var all = []; c.lessons.forEach(function (l) { all = all.concat(l.quiz); });
    var r = results[bestKey(c.id, "exam")];
    var h = tabs(c, "exam") + '<h1>Іспит: ' + esc(c.title) + '</h1><div class="card"><p>' + Math.min(CFG.EXAM_SIZE || 12, all.length) + " випадкових питань з усіх уроків. Для заліку потрібно " + (CFG.PASS_PERCENT || 80) + "%.</p>" + (r != null ? "<p>Твій найкращий результат: <b>" + r + "%</b></p>" : "") + '<button class="btn block" id="ex">Почати іспит</button></div>';
    shell("Іспит", true, h);
    document.getElementById("ex").onclick = function () { runQuiz(c, "exam", "Іспит: " + c.title, shuffle(all).slice(0, CFG.EXAM_SIZE || 12)); };
  }

  /* ---------- search ---------- */
  function searchIndex() {
    var idx = [];
    CATS.forEach(function (c) {
      c.lessons.forEach(function (l) {
        l.blocks.forEach(function (b) {
          var txt = b.t === "list" ? b.v.join(" · ") : b.t === "table" ? b.rows.map(function (r) { return r.join(" — "); }).join(" · ") : b.t === "case" ? b.title + ": " + b.v : b.v;
          idx.push({ where: c.title + " · " + l.title, text: strip(txt), href: "#/c/" + c.id + "/l/" + l.id });
        });
      });
      c.cheats.forEach(function (x) { idx.push({ where: c.title + " · Шпаргалка", text: x.q + ": " + x.a, href: "#/c/" + c.id + "/cheat" }); });
      c.sku.forEach(function (s) { idx.push({ where: c.title + " · Топ SKU", text: s.name + ". " + s.who + " " + s.args.join(". ") + " " + s.care.join(". "), href: "#/c/" + c.id + "/s/" + s.id }); });
      c.objections.forEach(function (o) { idx.push({ where: c.title + " · Заперечення", text: "«" + o.o + "» " + o.a.join(" "), href: "#/c/" + c.id + "/obj" }); });
    });
    return idx;
  }
  function norm(s) { return s.toLowerCase().replace(/[ʼ'’`]/g, "'"); }
  function viewSearch(q) {
    var words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) { shell("Пошук", false, '<div class="search"><input id="sq" placeholder="Що шукаємо? «котел», «гарантія», «DELTA 3»" autocomplete="off"></div><div class="empty">Введи слово і натисни Enter</div>'); var e0 = document.getElementById("sq"); e0.focus(); e0.onkeydown = function (e) { if (e.key === "Enter" && e0.value.trim()) go("#/search/" + encodeURIComponent(e0.value.trim())); }; return; }
    var hits = searchIndex().map(function (x) {
      var t = norm(x.text), score = 0;
      words.forEach(function (w) { var stem = w.length > 5 ? w.slice(0, w.length - 2) : w; if (t.indexOf(stem) >= 0) score++; });
      return { x: x, s: score };
    }).filter(function (r) { return r.s === words.length; }).slice(0, 40);
    var h = '<div class="search"><input id="sq" value="' + esc(q) + '" autocomplete="off"></div><h1>Знайдено: ' + hits.length + "</h1>";
    if (!hits.length) h += '<div class="empty">Нічого не знайшов. Спробуй інше слово.</div>';
    hits.forEach(function (r) {
      var t = esc(r.x.text.length > 260 ? r.x.text.slice(0, 260) + "…" : r.x.text);
      words.forEach(function (w) { var stem = w.length > 5 ? w.slice(0, w.length - 2) : w; if (stem.length > 1) t = t.replace(new RegExp("(" + stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>"); });
      h += '<div class="hit" onclick="location.hash=\'' + r.x.href + '\'"><small>' + esc(r.x.where) + "</small><div>" + t + "</div></div>";
    });
    shell("Пошук", true, h);
    var sq = document.getElementById("sq");
    sq.onkeydown = function (e) { if (e.key === "Enter" && sq.value.trim()) go("#/search/" + encodeURIComponent(sq.value.trim())); };
  }

  /* ---------- me ---------- */
  function viewMe() {
    var h = "<h1>👤 " + esc(fullName(user)) + "</h1>" + (user.role ? '<p class="sub">' + esc(user.role) + "</p>" : "");
    h += '<div class="card"><b>Моє ім\'я в Академії</b><p class="sub" style="margin:4px 0 8px">Якщо помилився або змінилось прізвище, виправ тут. Результати збережуться.</p>' +
      '<div class="login" style="min-height:0;background:none;padding:0;display:block"><input id="pf" value="' + esc(user.first) + '" placeholder="Ім\'я"><input id="pl" value="' + esc(user.last) + '" placeholder="Прізвище"></div>' +
      '<div class="err" id="pe"></div><button class="btn" id="ps">Зберегти</button></div>';
    CATS.forEach(function (c) {
      h += '<div class="card"><b>' + c.icon + " " + esc(c.title) + " · " + catProgress(c) + "%</b>";
      c.lessons.concat([{ id: "exam", title: "Іспит" }]).forEach(function (l) {
        var r = results[bestKey(c.id, l.id)];
        h += '<div class="calc-row"><span style="flex:1">' + esc(l.title) + "</span>" + (r == null ? '<span class="badge">не пройдено</span>' : '<span class="badge' + (r >= (CFG.PASS_PERCENT || 80) ? " ok" : "") + '">' + r + "%</span>") + "</div>";
      });
      h += "</div>";
    });
    h += '<div class="btns"><button class="btn ghost" id="lo">Вийти</button></div>';
    shell("Профіль", true, h);
    document.getElementById("ps").onclick = function () {
      var f = document.getElementById("pf").value.trim(), l = document.getElementById("pl").value.trim(), pe = document.getElementById("pe");
      if (!f || !l) { pe.textContent = "Ім'я і прізвище не можуть бути порожніми"; return; }
      var b = this; b.disabled = true; b.textContent = "Зберігаю…";
      api({ action: "rename", id: user.id, pin: user.pin, first: f, last: l }).then(function (r) {
        if (!r.ok) { pe.textContent = r.error || "Не вдалось зберегти"; b.disabled = false; b.textContent = "Зберегти"; return; }
        user.first = f; user.last = l; save(LS_USER, user); toast("Збережено"); viewMe();
      }).catch(function () { pe.textContent = "Немає зв'язку"; b.disabled = false; b.textContent = "Зберегти"; });
    };
    document.getElementById("lo").onclick = function () { localStorage.removeItem(LS_USER); localStorage.removeItem(LS_RES); user = null; results = {}; go("#/"); route(); };
  }

  /* ---------- router ---------- */
  function route() {
    if (!user) return viewLogin();
    var p = (location.hash || "#/").slice(2).split("/");
    if (p[0] === "search") return viewSearch(decodeURIComponent(p.slice(1).join("/")).trim());
    if (p[0] === "me") return viewMe();
    if (p[0] === "c") {
      var c = cat(p[1]); if (!c) return viewHome();
      switch (p[2]) {
        case "l": return viewLesson(c, p[3]);
        case "q": var l = c.lessons.filter(function (x) { return x.id === p[3]; })[0]; return l ? runQuiz(c, l.id, "Тест: " + l.title, l.quiz) : viewLearn(c);
        case "sku": return viewSku(c);
        case "s": return viewSkuOne(c, p[3]);
        case "calc": return viewCalc(c);
        case "cheat": return viewCheat(c);
        case "obj": return viewObj(c);
        case "exam": return viewExam(c);
        default: return viewLearn(c);
      }
    }
    viewHome();
  }
  window.addEventListener("hashchange", route);
  route();
  if (user && CFG.API_URL) api({ action: "progress", id: user.id, pin: user.pin }).then(function (r) { if (r.ok && r.user) { user.first = r.user.first; user.last = r.user.last; user.role = r.user.role; save(LS_USER, user); } if (r.ok && r.results) { mergeResults(r.results); } else if (r.ok === false && r.auth === false) { localStorage.removeItem(LS_USER); user = null; route(); } }).catch(function () {});
})();
