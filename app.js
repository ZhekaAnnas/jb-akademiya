(function () {
  "use strict";
  var CFG = window.JB_CONFIG || {};
  var CATS = JB.categories;
  CATS.forEach(function (c) {
    var n = (JB.NEEDS || {})[c.id]; if (!n) return;
    c.lessons.unshift({ id: c.id + "-needs", title: "0. Виявлення потреб: питання, явні й приховані потреби", minutes: 5, blocks: [
      { t: "p", v: "Явна потреба це те, що клієнт каже вголос. Прихована: те, що для нього насправді важливо, але він про це не говорить (спокій, статус, економія часу, безпека). Продаємо під обидві: явна визначає модель, прихована дає аргументи і допродаж." },
      { t: "fig", fig: "bs_iceberg" },
      { t: "h", v: "Як почати" }, { t: "template", v: n.start },
      { t: "h", v: "Питання і що вони дають" }, { t: "table", head: ["Питання", "Що дізнаємось"], rows: n.q },
      { t: "h", v: "Явні потреби (клієнт каже)" }, { t: "list", v: n.ex },
      { t: "h", v: "Приховані потреби і що запропонувати" }, { t: "table", head: ["Прихована потреба", "Що пропонуємо"], rows: n.hid },
      { t: "warn", v: "Перша фраза: «Вітаємо в JustBuy!» і відкрите питання («Що вас цікавить?», «Що саме шукаєте? Я вас зорієнтую»). Бюджет не питаємо: показуємо 2–3 варіанти в різних цінах і йдемо за тим, що зацікавило." },
      { t: "tip", v: "Після відповідей підсумуй: «Тобто вам важливо … і …, правильно?» Клієнт чує, що його зрозуміли, і далі легше презентувати." }
    ], quiz: n.quiz });
  });
  CATS.forEach(function (c) {
    c.lessons.forEach(function (l) {
      var v = (JB.VIS || {})[l.id]; if (!v) return;
      var out = [];
      for (var i = 0; i <= l.blocks.length; i++) {
        v.forEach(function (x) { if (x[0] === i || (i === l.blocks.length && x[0] > i)) out.push(x[1]); });
        if (i < l.blocks.length) out.push(l.blocks[i]);
      }
      l.blocks = out;
    });
  });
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
  function ic(n, s) { return window.JB_ICON ? window.JB_ICON(n, s) : ""; }
  function cic(id, s) { return window.JB_CATICON ? window.JB_CATICON(id, s) : ""; }
  function noEmoji(s) { return String(s).replace(/(\p{Extended_Pictographic}|[\u2600-\u27BF])\uFE0F?\s?/gu, function (m) { return /[\u2713\u2715\u2717\u2192\u2190]/.test(m) ? m : ""; }); }
  function initials(u) { return ((u.first || "?")[0] + ((u.last || "")[0] || "")).toUpperCase(); }
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function markActive() { var d = load("jb_days", []); var t = today(); if (d[d.length - 1] !== t) { d.push(t); if (d.length > 60) d = d.slice(-60); save("jb_days", d); } }
  function streak() {
    var d = load("jb_days", []), n = 0, cur = new Date();
    for (var k = 0; k < 60; k++) { var s = cur.getFullYear() + "-" + (cur.getMonth() + 1) + "-" + cur.getDate(); if (d.indexOf(s) >= 0) n++; else if (k > 0) break; cur.setDate(cur.getDate() - 1); }
    return n;
  }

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
      (back ? '<button class="back" aria-label="Назад" id="bk0">' + ic("back", 22) + "</button>" : "") +
      '<a class="logo" href="#/">' + window.JB_LOGO + '<small>Академія</small></a>' +
      '<span class="sp"></span>' + topnav() +
      (user ? '<button class="who" aria-label="Мій прогрес" title="' + esc(fullName(user)) + '" onclick="location.hash=\'#/me\'">' + esc(initials(user)) + "</button>" : "") +
      '</div></div><div class="wrap">' + body + '<div class="foot">Академія JustBuy · навчання для магазину і кол-центру</div></div>' + bnav();
    document.body.classList.add("has-bnav");
    window.scrollTo(0, 0);
    var bk = document.getElementById("bk0");
    if (bk) bk.onclick = function () { if (NAV > 1) history.back(); else go(parentOf(location.hash)); };
    var t = $app.querySelector(".tab.on"); if (t && t.scrollIntoView) t.scrollIntoView({ inline: "center", block: "nearest" });
    document.title = (title ? title + " · " : "") + "Академія JustBuy";
  }
  var NAV = 0;
  window.addEventListener("hashchange", function () { NAV++; });
  function parentOf(h) { var p = (h || "").replace(/^#\//, "").split("/"); if (p[0] === "c" && p.length > 2) return "#/c/" + p[1]; if (p[0] === "c") return "#/s/" + spaceOf(p[1]).id; return "#/"; }
  function topnav() {
    var h = location.hash || "#/", s = h.indexOf("#/search") === 0, m = h.indexOf("#/me") === 0;
    return '<nav class="topnav"><a class="' + (!s && !m ? "on" : "") + '" href="#/">Головна</a><a class="' + (s ? "on" : "") + '" href="#/search/">' + ic("search", 16) + 'Пошук</a><a class="' + (m ? "on" : "") + '" href="#/me">Мій прогрес</a></nav>';
  }

  function bnav() {
    var h = location.hash || "#/";
    var on = function (t) { return t ? " on" : ""; };
    var isSearch = h.indexOf("#/search") === 0, isMe = h.indexOf("#/me") === 0, isHome = !isSearch && !isMe;
    return '<nav class="bnav"><a class="' + on(isHome) + '" href="#/">' + ic("home", 22) + 'Головна</a>' +
      '<a class="' + on(isSearch) + '" href="#/search/">' + ic("search", 22) + 'Пошук</a>' +
      '<a class="' + on(isMe) + '" href="#/me">' + ic("chart", 22) + 'Мій прогрес</a></nav>';
  }

  /* ---------- login ---------- */
  function viewLogin() {
    var demo = !CFG.API_URL;
    document.body.classList.remove("has-bnav");
    $app.innerHTML =
      '<div class="login"><div class="box">' +
      '<div class="logo">' + window.JB_LOGO + '</div>' +
      "<h1>Академія</h1><p>Навчання для магазину і кол-центру. Увійди, щоб продовжити.</p>" +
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
      '<div class="logo">' + window.JB_LOGO + '</div><h1>Реєстрація</h1><p>Керівник підтвердить доступ.</p>' +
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
        $app.querySelector(".box").innerHTML = '<div class="logo">' + window.JB_LOGO + '</div><h1>Заявку надіслано</h1><p>Керівник підтвердить доступ, і ти зможеш увійти зі своїм ім\'ям, прізвищем і PIN.</p><button class="btn block" id="bk">До входу</button>';
        document.getElementById("bk").onclick = viewLogin;
      }).catch(function () { re.textContent = "Немає зв'язку. Спробуй ще раз."; rb.disabled = false; rb.textContent = "Надіслати заявку"; });
    };
  }
  function mergeResults(list) {
    list.forEach(function (x) { var k = bestKey(x.cat, x.test); if (!results[k] || x.pct > results[k]) results[k] = x.pct; });
    save(LS_RES, results);
  }

  /* ---------- home ---------- */
  var GROUPS = [
    ["Основи продажу", ["basics", "sales"]],
    ["Посади і процеси", ["sm", "sklad"]],
    ["Документи і закони", ["zpp"], [["reg", "Регламенти"], ["docs", "Положення і договори"]]],
    ["Енергонезалежність", ["stations", "inverters", "generators"]],
    ["Смартфони і гаджети", ["phones", "apple", "gadgets", "audio", "speakers", "wifi"]],
    ["Комп'ютери і екрани", ["laptops", "pc", "pcparts", "monitors", "tv"]],
    ["Фото, відео, дрони", ["photo", "action", "drones"]],
    ["Дім, розваги, транспорт", ["consoles", "vr", "smallhome", "etransport", "printers3d"]]
  ];
  var SPACES = [
    { id: "learn", title: "Навчання продажу", sub: "Стандарти, навички продажу і всі товарні категорії", icon: "book",
      groups: GROUPS.filter(function (g) { return g[0] !== "Посади і процеси" && g[0] !== "Документи і закони"; }) },
    { id: "service", title: "Сервіс", sub: "Робота сервіс-менеджера: приймання, перевірка товару, конфлікти", icon: "wrench",
      groups: [["Посада", ["sm"], [["reg", "Регламент сервісу"]]]] },
    { id: "sklad", title: "Склад", sub: "Процеси складу, хто що робить, шпаргалки і нагадування", icon: "box",
      groups: [["Процеси", ["sklad"], [["reg", "Регламенти складу"]]]] },
    { id: "docs", title: "Документи", sub: "Закони, регламенти, положення і договори", icon: "doc",
      groups: [["Закони", ["zpp"]], ["Внутрішні документи", [], [["reg", "Регламенти"], ["docs", "Положення і договори"]]]] }
  ];
  var SOON_SPACES = [{ title: "Звіти і цілі", sub: "Плани, прогрес і показники магазину", icon: "chart" }];
  function spaceOf(id) { for (var i = 0; i < SPACES.length; i++) { if (SPACES[i].groups.some(function (g) { return g[1].indexOf(id) >= 0; })) return SPACES[i]; } return SPACES[0]; }
  function spaceCats(s) { var r = []; s.groups.forEach(function (g) { g[1].forEach(function (id) { var c = cat(id); if (c) r.push(c); }); }); return r; }
  function groupsHtml(groups) {
    var h = "";
    groups.forEach(function (g) {
      var cs = g[1].map(cat).filter(Boolean), soon = g[2] || [];
      if (!cs.length && !soon.length) return;
      h += '<div class="group"><h2>' + esc(g[0]) + '</h2><div class="grid">' + cs.map(tile).join("") + soon.map(function (s) { return '<div class="tile soon"><span class="ic">' + cic(s[0], 24) + "</span><b>" + esc(s[1]) + '</b><span class="meta">Скоро</span></div>'; }).join("") + "</div></div>";
    });
    return h;
  }
  function viewSpace(id) {
    var s = SPACES.filter(function (x) { return x.id === id; })[0]; if (!s) return viewHome();
    var h = '<div class="hello"><p class="eyebrow">Розділ</p><h1>' + esc(s.title) + '</h1><p class="sub">' + esc(s.sub) + "</p></div>" + groupsHtml(s.groups);
    if (id === "learn") {
      var used = {}; s.groups.forEach(function (g) { g[1].forEach(function (x) { used[x] = 1; }); });
      SPACES.forEach(function (o) { o.groups.forEach(function (g) { g[1].forEach(function (x) { used[x] = 1; }); }); });
      var rest = CATS.filter(function (c) { return !used[c.id]; });
      if (rest.length) h += groupsHtml([["Інше", rest.map(function (c) { return c.id; })]]);
    }
    shell(s.title, true, h);
  }
  function examPassed(c) { var r = results[bestKey(c.id, "exam")]; return r != null && r >= (CFG.PASS_PERCENT || 80); }
  function tile(c) {
    var p = catProgress(c);
    return '<a class="tile" href="#/c/' + c.id + '"><span class="ic">' + cic(c.id, 24) + "</span><b>" + esc(c.title) + '</b><span class="meta">' + uroky(c.lessons.length) + (c.draft ? ' · <span class="draft">Чернетка</span>' : "") + "</span>" + '<div class="bar"><i style="width:' + p + '%"></i></div><span class="meta' + (p ? "" : " go") + '">' + (p ? (examPassed(c) ? "Іспит складено" : "Пройдено " + p + "%") : "Почати") + "</span></a>";
  }
  function viewHome() {
    var h = '<div class="hello"><p class="eyebrow">' + new Date().toLocaleDateString("uk-UA", { weekday: "long", day: "numeric", month: "long" }) + "</p><h1>Привіт, " + esc(user.first) + '</h1><p class="sub">Вчись між клієнтами, повертайся як до шпаргалки, складай іспити.</p></div>';
    h += '<div class="search">' + ic("search", 20) + '<input id="sq" type="search" aria-label="Пошук" placeholder="Пошук: «котел», «розстрочка», «DELTA 3»" autocomplete="off"></div>';
    var last = load("jb_last", null), lc = last && cat(last.c), ll = lc && lc.lessons.filter(function (l) { return l.id === last.l; })[0];
    var done = 0, total = 0; CATS.forEach(function (c) { c.lessons.forEach(function (l) { total++; var r = results[bestKey(c.id, l.id)]; if (r != null && r >= (CFG.PASS_PERCENT || 80)) done++; }); });
    if (ll) h += '<a class="hero-card" href="#/c/' + lc.id + "/l/" + ll.id + '"><span class="t"><small>Продовжити · ' + esc(lc.title) + "</small><b>" + esc(ll.title) + '</b></span><span class="go">' + ic("next", 22) + "</span></a>";
    h += '<div class="stats"><div><b>' + done + "</b>уроків складено з " + total + '</div><div><b>' + streak() + "</b>днів поспіль</div><div><b>" + CATS.filter(examPassed).length + "</b>іспитів складено</div></div>";
    h += '<div class="group"><h2>Розділи</h2><div class="spaces">';
    SPACES.forEach(function (s) {
      var cs = spaceCats(s), tot = 0, dn = 0;
      cs.forEach(function (c) { c.lessons.forEach(function (l) { tot++; var r = results[bestKey(c.id, l.id)]; if (r != null && r >= (CFG.PASS_PERCENT || 80)) dn++; }); });
      var p = tot ? Math.round(dn / tot * 100) : 0;
      h += '<a class="space" href="#/s/' + s.id + '"><span class="ic">' + ic(s.icon, 26) + '</span><span class="t"><b>' + esc(s.title) + "</b><span>" + esc(s.sub) + '</span><small>' + cs.length + " " + (cs.length % 10 === 1 && cs.length % 100 !== 11 ? "тема" : [2, 3, 4].indexOf(cs.length % 10) >= 0 && [12, 13, 14].indexOf(cs.length % 100) < 0 ? "теми" : "тем") + " · " + tot + " уроків" + (p ? " · " + p + "%" : "") + '</small></span><span class="chev">' + ic("next", 20) + "</span></a>";
    });
    SOON_SPACES.forEach(function (s) { h += '<div class="space soon"><span class="ic">' + ic(s.icon, 26) + '</span><span class="t"><b>' + esc(s.title) + "</b><span>" + esc(s.sub) + "</span><small>Скоро</small></span></div>"; });
    h += "</div></div>";
    var path = ["basics", "sales", "phones", "stations"].map(cat).filter(Boolean), curSet = false;
    h += '<div class="group"><h2>Твій шлях новачка</h2><p class="sub">Спочатку стандарти і навички продажу, далі головні категорії магазину.</p><div class="path">';
    path.forEach(function (c, i) {
      var ok = examPassed(c) || catProgress(c) === 100, cls = ok ? " done" : !curSet ? " cur" : "";
      if (!ok && !curSet) curSet = true;
      h += '<a class="step' + cls + '" href="#/c/' + c.id + '"><span class="n">' + (ok ? ic("check", 16) : i + 1) + "</span><b>" + esc(c.title) + "</b><span>" + (ok ? "Готово" : (["День 1", "День 1–2", "Тиждень 1", "Тиждень 1"][i] || "") + " · " + uroky(c.lessons.length)) + "</span></a>";
    });
    h += "</div></div>";
    shell("", false, h);
    var sq = document.getElementById("sq");
    sq.onkeydown = function (e) { if (e.key === "Enter" && sq.value.trim()) go("#/search/" + encodeURIComponent(sq.value.trim())); };
  }

  function uroky(n) { var m10 = n % 10, m100 = n % 100; return n + (m10 === 1 && m100 !== 11 ? " урок" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? " уроки" : " уроків"); }

  /* ---------- category ---------- */
  var TABS = [["learn", "Уроки"], ["sku", "Моделі"], ["calc", "Калькулятор"], ["dict", "Словник"], ["cheat", "Шпаргалка"], ["obj", "Заперечення"], ["exam", "Іспит"]];
  function tabs(c, on) {
    return '<div class="tabs">' + TABS.filter(function (t) { return (t[0] !== "calc" || c.id === "stations" || c.id === "generators") && (t[0] !== "sku" || (c.sku && c.sku.length)); }).map(function (t) {
      return '<button class="tab' + (t[0] === on ? " on" : "") + '"' + (t[0] === on ? ' aria-current="page"' : "") + ' onclick="location.hash=\'#/c/' + c.id + "/" + t[0] + '\'">' + t[1] + "</button>";
    }).join("") + "</div>";
  }

  function viewLearn(c) {
    var sp = spaceOf(c.id);
    var h = tabs(c, "learn") + '<p class="eyebrow" style="margin-top:24px"><a href="#/s/' + sp.id + '" style="color:inherit">' + esc(sp.title) + "</a></p><h1 style=\"margin-top:0\">" + esc(c.title) + '</h1>' + (c.draft ? '<p><span class="draft">Чернетка · в розробці</span></p>' : "") + '<p class="sub">' + esc(c.intro) + "</p>";
    h += '<div class="list">';
    c.lessons.forEach(function (l) {
      var r = results[bestKey(c.id, l.id)];
      var b = r == null ? "" : (r >= (CFG.PASS_PERCENT || 80) ? '<span class="badge ok">' + r + "%</span>" : '<span class="badge">' + r + "%</span>");
      h += '<button class="row" onclick="location.hash=\'#/c/' + c.id + "/l/" + l.id + '\'"><span class="t"><b>' + esc(noEmoji(l.title)) + "</b><span>" + l.minutes + " хв · тест " + l.quiz.length + " питань</span></span>" + b + '<span class="chev">' + ic("next", 18) + "</span></button>";
    });
    h += "</div>";
    h += '<a class="btn dark" href="#/c/' + c.id + '/exam">Скласти іспит розділу</a><p class="sub" style="font-size:13px;margin-top:24px">Оновлено ' + esc(c.updated) + "</p>";
    shell(c.title, true, h);
  }

  var HN = 0;
  function renderBlocks(blocks, c) {
    return blocks.map(function (b) {
      switch (b.t) {
        case "p": return "<p>" + b.v + "</p>";
        case "h": return '<h3 id="h' + (HN++) + '">' + noEmoji(b.v) + "</h3>";
        case "list": return "<ul>" + b.v.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
        case "tip": return '<div class="note tip">' + b.v + "</div>";
        case "warn": return '<div class="note warn">' + b.v + "</div>";
        case "example": return '<div class="note ex">' + b.v + "</div>";
        case "law": return '<blockquote class="law">' + esc(b.v) + "</blockquote>";
        case "formula": return '<div class="formula">' + b.v + "</div>";
        case "case": return '<div class="case"><b>' + noEmoji(b.title) + "</b>" + b.v + "</div>";
        case "template": return '<div class="tpl"><button class="copy" data-copy="' + esc(b.v) + '">' + ic("copy", 16) + "Копіювати</button>" + esc(b.v) + "</div>";
        case "table": return '<div class="tbl"><table><thead><tr>' + b.head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" + b.rows.map(function (r) { return "<tr>" + r.map(function (x, k) { return '<td data-label="' + esc(strip(b.head[k] || "")) + '">' + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
        case "fig": var f = (window.JB_FIGS || {})[b.fig]; return f ? '<figure class="fig">' + f.svg + "<figcaption>" + esc(b.cap || f.cap) + "</figcaption></figure>" : "";
        case "skus": return '<div class="pics-wrap"><div class="pics">' + b.ids.map(function (x) {
            var s = c && c.sku.filter(function (k) { return k.id === x[0]; })[0]; if (!s) return "";
            return '<a class="pic" href="#/c/' + c.id + "/s/" + s.id + '"><span class="ph"><img loading="lazy" src="' + esc(s.img) + '" alt=""></span><b>' + esc(x[1]) + "</b><span>" + esc(s.name) + "</span></a>";
          }).join("") + '</div><div class="pics-cap">' + esc(b.cap || "Приклади з асортименту") + " · натисни, щоб відкрити картку</div></div>";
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
    HN = 0; save("jb_last", { c: c.id, l: l.id }); markActive();
    var body = renderBlocks(l.blocks, c), heads = l.blocks.filter(function (b) { return b.t === "h"; });
    var h = tabs(c, "learn") + '<div class="lesson-wrap"><div class="lesson"><p class="eyebrow">' + esc(c.title) + " · урок " + (idx + 1) + " / " + c.lessons.length + "</p><h1>" + esc(noEmoji(l.title).replace(/^\d+\.\s*/, "")) + '</h1><p class="sub">' + l.minutes + ' хв читання · <span class="gl-hint">підкреслені слова натискай: там пояснення</span></p>' + body;
    h += '<div class="btns"><a class="btn" href="#/c/' + c.id + "/q/" + l.id + '">Пройти тест · ' + l.quiz.length + " питань</a>" + (next ? '<a class="btn ghost" href="#/c/' + c.id + "/l/" + next.id + '">Далі: ' + esc(noEmoji(next.title)) + "</a>" : "") + "</div></div>";
    h += heads.length > 1 ? '<aside class="toc"><b>У цьому уроці</b>' + heads.map(function (b, k) { return '<a href="javascript:void 0" data-h="h' + k + '">' + esc(noEmoji(strip(b.v))) + "</a>"; }).join("") + "</aside>" : "";
    h += "</div>";
    shell(l.title, true, h);
    $app.querySelectorAll(".toc a").forEach(function (a) { a.onclick = function () { var t = document.getElementById(a.getAttribute("data-h")); if (t) t.scrollIntoView({ behavior: "smooth" }); }; });
    annotate($app.querySelector(".lesson"), c);
    bindCopy();
  }

  /* ---------- glossary ---------- */
  var GLC = {};
  function glossFor(c) {
    if (GLC[c.id]) return GLC[c.id];
    var G = JB.GLOSS || {}, own = G[c.id] || [], seen = {}, list = [];
    own.concat(G._common || []).forEach(function (e) { var k = e[0].toLowerCase(); if (seen[k]) return; seen[k] = 1; list.push({ t: e[0], d: e[1], al: e[2] || [], own: own.indexOf(e) >= 0 }); });
    var forms = [], map = {};
    list.forEach(function (e, i) { [e.t].concat(e.al).forEach(function (f) { if (map[f.toLowerCase()] == null) { map[f.toLowerCase()] = i; forms.push(f); } }); });
    forms.sort(function (a, b) { return b.length - a.length; });
    var re = forms.length ? new RegExp("(?<![\\p{L}\\p{N}])(" + forms.map(function (f) { return f.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }).join("|") + ")(?![\\p{L}\\p{N}])", "giu") : null;
    return (GLC[c.id] = { list: list, map: map, re: re });
  }
  function glMatch(g, m) {
    var i = g.map[m.toLowerCase()]; if (i == null) return -1;
    var e = g.list[i], forms = [e.t].concat(e.al);
    var exact = forms.some(function (f) { return f === m; });
    var caps = forms.some(function (f) { return f.toLowerCase() === m.toLowerCase() && !/[a-zа-яіїєґ]{2}/.test(f); });
    return exact || !caps ? i : -1;
  }
  function annotate(root, c) {
    var g = glossFor(c); if (!g.re || !root) return;
    var done = {}, nodes = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      for (var p = n.parentNode; p && p !== root; p = p.parentNode) { if (/^(FIGURE|BUTTON|A|H1|svg|text|tspan|SCRIPT|INPUT|TEXTAREA)$/i.test(p.nodeName) || (p.classList && (p.classList.contains("tpl") || p.classList.contains("gl")))) return NodeFilter.FILTER_REJECT; }
      return NodeFilter.FILTER_ACCEPT; } });
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (n) {
      var s = n.nodeValue, out = [], last = 0, m; g.re.lastIndex = 0;
      while ((m = g.re.exec(s))) {
        var i = glMatch(g, m[1]); if (i < 0 || done[i]) continue;
        done[i] = 1; out.push(document.createTextNode(s.slice(last, m.index)));
        var sp = document.createElement("button"); sp.type = "button"; sp.className = "gl"; sp.setAttribute("data-gl", i); sp.textContent = m[1]; out.push(sp); last = m.index + m[1].length;
      }
      if (!out.length) return;
      out.push(document.createTextNode(s.slice(last)));
      var f = document.createDocumentFragment(); out.forEach(function (x) { f.appendChild(x); }); n.parentNode.replaceChild(f, n);
    });
    root.querySelectorAll(".gl").forEach(function (sp) { sp.onclick = function (ev) { ev.stopPropagation(); glPop(g.list[+sp.getAttribute("data-gl")]); }; });
  }
  function glPop(e) {
    var old = document.getElementById("glp"); if (old) old.remove();
    var d = document.createElement("div"); d.id = "glp"; d.className = "glp";
    d.innerHTML = '<div class="glc" role="dialog" aria-modal="true" aria-label="' + esc(e.t) + '"><button class="glx" aria-label="Закрити">' + ic("x", 18) + "</button><b>" + esc(e.t) + "</b><p>" + esc(e.d) + "</p></div>";
    function close() { d.remove(); document.removeEventListener("keydown", onk); }
    function onk(ev) { if (ev.key === "Escape") close(); }
    d.onclick = function (ev) { if (ev.target === d || ev.target.closest(".glx")) close(); };
    document.addEventListener("keydown", onk);
    document.body.appendChild(d); d.querySelector(".glx").focus();
  }
  function viewDict(c) {
    var g = glossFor(c), txt = JSON.stringify([c.lessons, c.sku, c.cheats]);
    var items = g.list.filter(function (e) { if (e.own) return true; return [e.t].concat(e.al).some(function (f) { return new RegExp("(?<![\\p{L}\\p{N}])" + f.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&") + "(?![\\p{L}\\p{N}])", "iu").test(txt); }); });
    items.sort(function (a, b) { return a.t.localeCompare(b.t, "uk"); });
    var h = tabs(c, "dict") + '<h1>Словник</h1><p class="sub">Що означають скорочення і терміни цього розділу, простими словами. У уроках такі слова підкреслені: натисни, щоб побачити пояснення.</p><div class="search" style="margin:0 0 12px"><input id="ds" placeholder="Знайти термін"></div><div id="dl"></div>';
    shell("Словник", true, h);
    function draw(q) {
      q = norm(q || "");
      document.getElementById("dl").innerHTML = items.filter(function (e) { return !q || norm(e.t + " " + e.al.join(" ") + " " + e.d).indexOf(q) >= 0; }).map(function (e) {
        return '<div class="dict"><b>' + esc(e.t) + "</b>" + (e.al.length ? ' <span class="meta">' + esc(e.al.join(", ")) + "</span>" : "") + "<p>" + esc(e.d) + "</p></div>";
      }).join("") || '<div class="empty">Не знайшов такого терміна</div>';
    }
    document.getElementById("ds").oninput = function () { draw(this.value); };
    draw("");
  }

  /* ---------- quiz ---------- */
  function runQuiz(c, testId, title, questions) {
    var qs = shuffle(questions).map(function (q) {
      var idx = shuffle(q.a.map(function (_, j) { return j; }));
      return { q: q.q, a: idx.map(function (j) { return q.a[j]; }), c: idx.indexOf(q.c), why: q.why };
    }), i = 0, right = 0, answered = false;
    function draw() {
      var q = qs[i];
      var h = tabs(c, testId === "exam" ? "exam" : "learn") + "<h1>" + esc(title) + '</h1><div class="card"><div class="progress">Питання ' + (i + 1) + " з " + qs.length + '</div><div class="qbar"><i style="width:' + Math.round(i / qs.length * 100) + '%"></i></div><div class="q">' + esc(q.q) + "</div>";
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
          document.getElementById("wh").innerHTML = '<div class="why">' + (k === q.c ? '<b class="ok">Правильно.</b> ' : '<b class="no">Не зовсім.</b> ') + esc(q.why) + '</div><button class="btn block" id="nx">' + (last ? "Результат" : "Далі") + "</button>";
          document.getElementById("nx").onclick = function () { if (last) finish(); else { i++; draw(); } };
        };
      });
    }
    function finish() {
      markActive();
      var pct = Math.round(right / qs.length * 100);
      var pass = pct >= (CFG.PASS_PERCENT || 80);
      var k = bestKey(c.id, testId);
      if (results[k] == null || pct > results[k]) { results[k] = pct; save(LS_RES, results); }
      var h = tabs(c, testId === "exam" ? "exam" : "learn") + "<h1>" + esc(title) + '</h1><div class="card" style="text-align:center"><div class="score">' + pct + '%</div><p>' + right + " з " + qs.length + " правильно</p><p><b>" + (pass ? "Тему зараховано" : "Ще раз: для заліку потрібно " + (CFG.PASS_PERCENT || 80) + "%") + '</b></p><p class="sub" id="sv">' + (CFG.API_URL ? "Зберігаю результат…" : "Демо-режим: результат збережено на цьому пристрої") + "</p></div>";
      var li = -1; c.lessons.forEach(function (l, n) { if (l.id === testId) li = n; });
      var nxt = li >= 0 ? c.lessons[li + 1] : null;
      h += '<div class="btns">' + (pass && nxt ? '<a class="btn" href="#/c/' + c.id + "/l/" + nxt.id + '">Далі: ' + esc(nxt.title) + "</a>" : "") + (pass && li >= 0 && !nxt ? '<a class="btn" href="#/c/' + c.id + '/exam">Скласти іспит розділу</a>' : "") + '<button class="btn' + (pass ? " ghost" : "") + '" id="rt">Пройти ще раз</button><a class="btn ghost" href="#/c/' + c.id + '">До уроків</a></div>';
      shell(title, true, h);
      document.getElementById("rt").onclick = function () { runQuiz(c, testId, title, questions); };
      if (CFG.API_URL) {
        api({ action: "result", id: user.id, pin: user.pin, cat: c.id, catTitle: c.title, test: testId, testTitle: title, score: right, max: qs.length, pct: pct })
          .then(function (r) { document.getElementById("sv").textContent = r.ok ? "Результат збережено" : "Не вдалось зберегти: " + (r.error || ""); })
          .catch(function () { document.getElementById("sv").textContent = "Немає зв'язку, результат збережено лише на пристрої"; });
      }
    }
    draw();
  }

  /* ---------- SKU ---------- */
  var skuFilter = "all";
  var SEG = [["all", "Усі"], ["s", "до 600 Вт·год"], ["m", "~1 кВт·год"], ["l", "1,4–1,6 кВт·год"], ["xl", "2+ кВт·год"]];
  function seg(s) { var c = s.spec.cap; return c < 700 ? "s" : c < 1200 ? "m" : c < 1900 ? "l" : "xl"; }
  function segOf(c, s) { return c.segments ? s.seg : seg(s); }
  function segLabel(c, s) { if (!c.segments) return ""; var x = c.segments.filter(function (g) { return g[0] === s.seg; })[0]; return x ? x[1] : ""; }
  function skuLine(s) { return s.facts ? s.facts.slice(0, 3).map(function (f) { return f[1]; }).join(" · ") : fmt(s.spec.cap) + " Вт·год · " + fmt(s.spec.power) + " Вт · " + String(s.spec.kg).replace(".", ",") + " кг"; }
  function viewSku(c) {
    var segs = c.segments ? [["all", "Усі"]].concat(c.segments) : SEG;
    if (!segs.some(function (g) { return g[0] === skuFilter; })) skuFilter = "all";
    var order = c.segments ? c.segments.map(function (g) { return g[0]; }) : [];
    var list = c.sku.filter(function (s) { return skuFilter === "all" || segOf(c, s) === skuFilter; }).sort(function (a, b) { return (order.indexOf(a.seg) - order.indexOf(b.seg)) || (a.rank||99) - (b.rank||99); });
    var h = tabs(c, "sku") + '<h1>Топ SKU</h1><p class="sub">Порядок за популярністю на Hotline; «Асортимент JB» означає модель, якої немає в топі Hotline, але вона є в нас. Усі моделі є на justbuy.com.ua. Ціну й наявність дивись на сайті.</p>';
    h += '<div class="chips">' + segs.map(function (s) { return '<button class="chip' + (skuFilter === s[0] ? " on" : "") + '" data-f="' + s[0] + '">' + s[1] + "</button>"; }).join("") + "</div>";
    h += '<div class="list">';
    list.forEach(function (s) {
      h += '<button class="row sku" onclick="location.hash=\'#/c/' + c.id + "/s/" + s.id + '\'"><img loading="lazy" src="' + esc(s.img) + '" alt=""><span class="t"><span class="rank">' + (s.rank ? '#' + s.rank : 'Асортимент JB ·') + (c.segments ? " " + esc(segLabel(c, s)) : "") + "</span><b>" + esc(s.name) + "</b><span>" + esc(skuLine(s)) + "</span></span></button>";
    });
    h += "</div>";
    shell("Топ SKU", true, h);
    $app.querySelectorAll("[data-f]").forEach(function (b) { b.onclick = function () { skuFilter = b.getAttribute("data-f"); viewSku(c); }; });
  }
  function yn(v) { return v === true ? "є" : v === false ? "немає" : "уточнюй"; }
  function viewSkuOne(c, id) {
    var s = c.sku.filter(function (x) { return x.id === id; })[0]; if (!s) return go("#/c/" + c.id + "/sku");
    var p = s.spec || {};
    var h = tabs(c, "sku") + '<div class="card"><div class="hero"><img src="' + esc(s.img) + '" alt=""><div><span class="rank">' + (s.rank ? '#' + s.rank + " на Hotline" : "Асортимент JB") + (c.segments ? " · " + esc(segLabel(c, s)) : "") + "</span><h1 style=\"margin:4px 0\">" + esc(s.name) + '</h1><span class="sub">Код ' + esc(s.code) + "</span></div></div>";
    if (s.facts) h += '<div class="specs">' + s.facts.map(function (f) { return "<div><span>" + esc(f[0]) + "</span><b>" + esc(f[1]) + "</b></div>"; }).join("") + "</div>";
    else h += '<div class="specs">' +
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
    shell(s.name, true, h); annotate($app.querySelector(".wrap:not(.top .wrap)") || $app, c);
  }

  /* ---------- calculator (stations) ---------- */
  // [id, назва, Вт, група, годин роботи за відключення (null = весь час), шпаргалка-коефіцієнт роботи (duty), множник пуску, heavy (вмикається по черзі), DC/USB]
  var APPL = [
    ["router", "Wi-Fi роутер", 12, "Зв'язок і робота", null, 1, 1, false, true],
    ["onu", "Оптичний термінал (ONU)", 6, "Зв'язок і робота", null, 1, 1, false, true],
    ["starlink", "Starlink", 75, "Зв'язок і робота", null, 1, 1, false, false],
    ["phone", "Заряджання телефона", 15, "Зв'язок і робота", 2, 1, 1, false, true],
    ["laptop", "Ноутбук", 65, "Зв'язок і робота", 6, 1, 1, false, false],
    ["glaptop", "Ігровий ноутбук", 180, "Зв'язок і робота", 4, 1, 1, false, false],
    ["pc", "Офісний ПК + монітор", 180, "Зв'язок і робота", 6, 1, 1, false, false],
    ["gpc", "Ігровий ПК + монітор", 500, "Зв'язок і робота", 4, 1, 1, false, false],
    ["led", "LED-лампа", 10, "Світло й опалення", 5, 1, 1, false, false],
    ["boiler", "Газовий котел (автоматика + насос)", 100, "Світло й опалення", null, 1, 1.5, false, false],
    ["circ", "Циркуляційний насос", 50, "Світло й опалення", null, 1, 2, false, false],
    ["blanket", "Електроковдра", 80, "Світло й опалення", 6, 0.6, 1, false, false],
    ["heater", "Обігрівач", 1500, "Світло й опалення", 2, 0.7, 1, true, false],
    ["fridge", "Холодильник", 120, "Кухня", null, 0.5, 3, false, false],
    ["kettle", "Електрочайник", 2000, "Кухня", 0.1, 1, 1, true, false],
    ["micro", "Мікрохвильовка", 1200, "Кухня", 0.15, 1, 1, true, false],
    ["cooker", "Мультиварка", 800, "Кухня", 0.75, 0.7, 1, true, false],
    ["coffee", "Кавомашина", 1300, "Кухня", 0.1, 1, 1, true, false],
    ["tv", "Телевізор", 80, "Побут і медіа", 4, 1, 1, false, false],
    ["fan", "Вентилятор", 40, "Побут і медіа", 4, 1, 1, false, false],
    ["cam", "Камера / відеореєстратор", 10, "Побут і медіа", null, 1, 1, false, true],
    ["aqua", "Акваріум", 30, "Побут і медіа", null, 1, 1, false, false],
    ["cpap", "CPAP / медичний прилад", 50, "Побут і медіа", 8, 1, 1, false, false],
    ["fen", "Фен", 1500, "Побут і медіа", 0.15, 1, 1, true, false],
    ["pump", "Насос свердловини", 1000, "Будинок і дача", 0.5, 1, 3, true, false],
    ["tool", "Електроінструмент (дриль)", 800, "Будинок і дача", 0.3, 1, 2, true, false],
    ["carfridge", "Автохолодильник", 50, "Будинок і дача", null, 0.5, 1, false, true],
    ["projector", "Проектор", 150, "Будинок і дача", 3, 1, 1, false, false]
  ];
  var PRESETS = [
    ["Блекаут у квартирі", { router: 1, onu: 1, phone: 2, laptop: 1, led: 2, tv: 1 }, 4],
    ["Котел", { boiler: 1, circ: 1, router: 1, led: 1 }, 8],
    ["Робота з дому", { router: 1, onu: 1, laptop: 1, phone: 1, led: 1 }, 8],
    ["Холодильник і кухня", { fridge: 1, kettle: 1, micro: 1, router: 1, led: 1 }, 8],
    ["Приватний будинок", { boiler: 1, circ: 1, fridge: 1, pump: 1, router: 1, led: 3, tv: 1 }, 12],
    ["Дача і похід", { phone: 2, led: 2, carfridge: 1, projector: 1 }, 24]
  ];
  var EFF = 0.85, RESERVE = 1, POWER_RESERVE = 1.15;
  var GPRESETS = [
    ["Котел і базове", { boiler: 1, circ: 1, fridge: 1, router: 1, led: 3 }, 8],
    ["Приватний будинок", { boiler: 1, circ: 1, fridge: 1, pump: 1, router: 1, led: 4, tv: 1, kettle: 1 }, 12],
    ["Робота з дому", { router: 1, onu: 1, pc: 1, led: 2, fridge: 1, kettle: 1 }, 8],
    ["Магазин / кав'ярня", { coffee: 1, fridge: 2, pc: 1, router: 1, led: 6 }, 10],
    ["Дача і будова", { tool: 1, pump: 1, led: 2, kettle: 1 }, 6]
  ];
  var SENS = { boiler: 1, circ: 1, pc: 1, gpc: 1, laptop: 1, glaptop: 1, tv: 1, router: 1, onu: 1, starlink: 1, cpap: 1, projector: 1 };
  var CKEY = "jb_calc2", GEN = false;
  var calc = load(CKEY, { q: {}, w: {}, h: {}, hours: 4, custom: [], search: "" });
  function useCalc(c) { var g = c.id === "generators"; if (g === GEN && calc) return; GEN = g; CKEY = g ? "jb_calcg" : "jb_calc2"; calc = load(CKEY, { q: {}, w: {}, h: {}, hours: g ? 8 : 4, custom: [], search: "" }); }
  function allAppl() { return APPL.concat(calc.custom.map(function (c) { return [c.id, c.name, c.w, "Свої прилади", c.h, 1, 1, c.w >= 1000, false]; })); }
  function aW(a) { return calc.w[a[0]] || a[2]; }
  function aH(a) { var H = calc.hours; var h = calc.h[a[0]] != null ? calc.h[a[0]] : (a[4] == null ? H : a[4]); return Math.min(h, H); }

  function calcNumbers() {
    var energy = 0, run = 0, heavyMax = 0, peakExtra = 0, heavyStart = 0, lightExtra = 0, items = [];
    allAppl().forEach(function (a) {
      var q = calc.q[a[0]] || 0; if (!q) return;
      var w = aW(a), h = aH(a);
      energy += w * q * h * a[5];
      if (a[7]) heavyMax = Math.max(heavyMax, w); else run += w * q;
      peakExtra = Math.max(peakExtra, w * (a[6] - 1));
      if (a[7]) heavyStart = Math.max(heavyStart, w * a[6]); else lightExtra = Math.max(lightExtra, w * (a[6] - 1));
      items.push({ a: a, q: q, w: w, h: h });
    });
    var simult = run + heavyMax;
    return {
      items: items, simult: simult,
      needP: Math.ceil(simult * POWER_RESERVE / 50) * 50,
      needPeak: Math.round(simult + peakExtra),
      peakGen: Math.round(run + Math.max(heavyMax, heavyStart) + lightExtra),
      avgW: energy / calc.hours,
      needWh: Math.ceil(energy / EFF * RESERVE / 10) * 10
    };
  }

  function viewCalc(c) {
    useCalc(c);
    var PR = GEN ? GPRESETS : PRESETS;
    var h = tabs(c, "calc") + (GEN ? '<h1>Калькулятор генератора</h1><p class="sub">Відміть прилади клієнта і скільки годин немає світла. Покажемо потрібну потужність, тип генератора, орієнтовну витрату пального і наші моделі.</p>' : '<h1>Калькулятор станції</h1><p class="sub">Відміть прилади клієнта і скільки годин немає світла. Одразу покажемо наші станції, які впораються.</p>');
    h += '<div class="card"><h3 style="margin-top:0">1. ' + (GEN ? "Для чого генератор" : "Для чого станція") + '</h3><div class="chips">' + PR.map(function (p, i) { return '<button class="chip" data-pre="' + i + '">' + p[0] + "</button>"; }).join("") + '</div><p class="sub" style="font-size:13px;margin:0">Швидкий старт: далі все можна змінити.</p></div>';
    h += '<div class="card"><h3 style="margin-top:0">2. Скільки триває відключення: <span id="hv" style="color:var(--red)">' + calc.hours + ' год</span></h3><input type="range" id="hr" min="1" max="48" value="' + calc.hours + '" style="width:100%;accent-color:var(--red)"><div class="chips">' + [2, 4, 8, 12, 24, 48].map(function (x) { return '<button class="chip' + (calc.hours === x ? " on" : "") + '" data-hrs="' + x + '">' + x + " год</button>"; }).join("") + "</div></div>";
    h += '<div class="card"><h3 style="margin-top:0">3. Що буде працювати</h3><div class="search" style="margin:0 0 10px"><input id="as" placeholder="Пошук приладу" value="' + esc(calc.search) + '"></div><div id="al"></div>' +
      '<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)"><b style="font-size:14px">Немає приладу? Додай свій</b><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><input id="cn" placeholder="Назва" style="flex:2;min-width:120px;padding:10px;border:1px solid var(--line);border-radius:10px"><input id="cw" type="number" placeholder="Вт" style="width:80px;padding:10px;border:1px solid var(--line);border-radius:10px"><button class="btn" id="ca" style="padding:10px 14px">Додати</button></div></div></div>';
    h += '<div id="set"></div><div id="cres"></div><div id="crec"></div>';
    if (GEN) h += '<div class="note ex" style="font-size:13px"><b>Як рахуємо.</b> Номінальна потужність = одночасне навантаження ÷ 0,8 (генератор не має довго працювати понад 80%). Чайник, мікрохвильовка, насос, інструмент вмикаються по черзі: враховуємо найпотужніший. Максимальна потужність має перекрити пуск (холодильник і насос ≈3×). Котел, ПК, ТВ, роутер → потрібен інверторний генератор. Трифазний на однофазних приладах дає на фазу ≈⅓ потужності. Пальне: ≈0,45 л бензину на 1 кВт·год плюс холостий хід; розрахунок орієнтовний.</div>';
    else h += '<div class="note ex" style="font-size:13px"><b>Як рахуємо.</b> Ємність: потужність × години × кількість, ділимо на ККД 0,85. Холодильник і автохолодильник працюють циклами (≈50% часу). Чайник, мікрохвильовка, фен, насос вмикаються по черзі, тому в потужності враховуємо лише найпотужніший з них. Потужність станції беремо з запасом 15%. Пуск холодильника ≈3×, насоса ≈3×. Розрахунок орієнтовний: точні цифри на табличці приладу.</div>';
    shell("Калькулятор", true, h);
    $app.querySelectorAll("[data-pre]").forEach(function (b) { b.onclick = function () { var p = (GEN ? GPRESETS : PRESETS)[+b.getAttribute("data-pre")]; calc.q = JSON.parse(JSON.stringify(p[1])); calc.hours = p[2]; calc.h = {}; save(CKEY, calc); viewCalc(c); toast(p[0].replace(/^\S+\s/, "") + ": прилади відмічено"); }; });
    var hr = document.getElementById("hr");
    hr.oninput = function () { calc.hours = +hr.value; document.getElementById("hv").textContent = calc.hours + " год"; $app.querySelectorAll("[data-hrs]").forEach(function (x) { x.classList.toggle("on", +x.getAttribute("data-hrs") === calc.hours); }); renderSet(c); recalc(c); };
    $app.querySelectorAll("[data-hrs]").forEach(function (b) { b.onclick = function () { calc.hours = +b.getAttribute("data-hrs"); hr.value = calc.hours; hr.oninput(); }; });
    var as = document.getElementById("as"); as.oninput = function () { calc.search = as.value; renderAppl(c); };
    document.getElementById("ca").onclick = function () {
      var n = document.getElementById("cn").value.trim(), w = +document.getElementById("cw").value;
      if (!n || !w) { toast("Введи назву і потужність"); return; }
      var id = "c" + Date.now(); calc.custom.push({ id: id, name: n, w: w, h: null }); calc.q[id] = 1; save(CKEY, calc); viewCalc(c);
    };
    renderAppl(c); renderSet(c); recalc(c);
  }

  function renderAppl(c) {
    var s = norm(calc.search || ""), groups = {};
    allAppl().forEach(function (a) { if (s && norm(a[1]).indexOf(s) < 0) return; (groups[a[3]] = groups[a[3]] || []).push(a); });
    var h = "";
    Object.keys(groups).forEach(function (g) {
      h += '<div style="font-size:13px;font-weight:700;color:var(--mute);margin:12px 0 6px">' + esc(g) + '</div><div class="atiles">';
      groups[g].forEach(function (a) {
        var q = calc.q[a[0]] || 0;
        h += '<div class="atile' + (q ? " on" : "") + '" data-tog="' + a[0] + '"><span class="an">' + esc(a[1]) + '</span><span class="aw">' + fmt(aW(a)) + " Вт</span>" +
          (q ? '<span class="aq"><button data-m="' + a[0] + '">−</button><b>' + q + '</b><button data-p="' + a[0] + '">+</button></span>' : "") + "</div>";
      });
      h += "</div>";
    });
    document.getElementById("al").innerHTML = h || '<div class="empty">Не знайшов. Додай свій прилад нижче.</div>';
    $app.querySelectorAll("[data-tog]").forEach(function (el) { el.onclick = function (e) { if (e.target.tagName === "BUTTON") return; var id = el.getAttribute("data-tog"); calc.q[id] = calc.q[id] ? 0 : 1; upd(c); }; });
    $app.querySelectorAll("[data-p]").forEach(function (b) { b.onclick = function () { var id = b.getAttribute("data-p"); calc.q[id] = Math.min(20, (calc.q[id] || 0) + 1); upd(c); }; });
    $app.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { var id = b.getAttribute("data-m"); calc.q[id] = Math.max(0, (calc.q[id] || 0) - 1); upd(c); }; });
  }
  function upd(c) { save(CKEY, calc); renderAppl(c); renderSet(c); recalc(c); }

  function renderSet(c) {
    var n = calcNumbers(), el = document.getElementById("set");
    if (!n.items.length) { el.innerHTML = ""; return; }
    var h = '<div class="card"><h3 style="margin-top:0">Набір клієнта</h3><p class="sub" style="font-size:13px;margin:0 0 6px">Можна змінити потужність і скільки годин прилад реально працює.</p>';
    n.items.forEach(function (it) {
      h += '<div class="calc-row"><label><span>' + esc(it.a[1]) + (it.q > 1 ? " × " + it.q : "") + (it.a[5] < 1 ? ' <small>циклами</small>' : "") + (it.a[7] ? ' <small>по черзі</small>' : "") + '</span></label><input type="number" min="1" data-sw="' + it.a[0] + '" value="' + it.w + '"><small>Вт</small><input type="number" min="0.1" step="0.5" max="48" style="width:56px" data-sh="' + it.a[0] + '" value="' + (Math.round(it.h * 10) / 10) + '"><small>год</small></div>';
    });
    el.innerHTML = h + "</div>";
    el.querySelectorAll("[data-sw]").forEach(function (i) { i.onchange = function () { calc.w[i.getAttribute("data-sw")] = Math.max(1, +i.value || 1); save(CKEY, calc); renderAppl(c); recalc(c); }; });
    el.querySelectorAll("[data-sh]").forEach(function (i) { i.onchange = function () { calc.h[i.getAttribute("data-sh")] = Math.max(0.1, +i.value || 0.1); save(CKEY, calc); recalc(c); }; });
  }

  function recalc(c) {
    if (GEN) return recalcGen(c);
    save(CKEY, calc);
    var n = calcNumbers(), res = document.getElementById("cres"), rec = document.getElementById("crec");
    var bar = document.getElementById("cbar");
    if (!bar) { bar = document.createElement("div"); bar.id = "cbar"; bar.className = "cbar"; document.getElementById("app").appendChild(bar); }
    if (!n.items.length) { bar.style.display = "none"; res.innerHTML = '<div class="res">Обери сценарій або відміть прилади 👆</div>'; rec.innerHTML = ""; return; }
    bar.style.display = "flex";
    bar.innerHTML = '<div><b>' + fmt(n.needWh) + ' Вт·год · ' + fmt(n.needP) + ' Вт</b><span>' + n.items.length + ' прил. · ' + calc.hours + ' год</span></div><button class="btn" style="padding:10px 16px">Станції ↓</button>';
    bar.querySelector("button").onclick = function () { document.getElementById("cres").scrollIntoView({ behavior: "smooth" }); };
    res.innerHTML = '<div class="res"><div style="text-align:center;font-size:13px;opacity:.75">Клієнту потрібна станція</div><div class="grid3" style="margin-top:8px"><div><span>Ємність від</span><div class="big">' + fmt(n.needWh) + ' Вт·год</div></div><div><span>Потужність від</span><div class="big">' + fmt(n.needP) + ' Вт</div></div><div><span>Пік від</span><div class="big">' + fmt(n.needPeak) + ' Вт</div></div></div><div style="font-size:12px;opacity:.7;text-align:center;margin-top:8px">У середньому споживає ≈ ' + fmt(n.avgW) + " Вт, відключення " + calc.hours + " год</div></div>";
    var fit = c.sku.filter(function (s) { var pk = s.spec.peak || s.spec.power; return s.spec.power >= n.needP && pk >= n.needPeak; });
    var full = fit.filter(function (s) { return s.spec.cap * EFF >= n.needWh * EFF / RESERVE * 1.0 && s.spec.cap >= n.needWh; }).sort(function (a, b) { return a.spec.cap - b.spec.cap || a.spec.power - b.spec.power || (a.rank||99) - (b.rank||99); });
    var h = "<h2>Наші станції для клієнта</h2>", pick = [];
    if (!fit.length) h += '<div class="note warn">Жодна станція з топу не потягне це одночасно. Порадь вмикати потужні прилади по черзі або дивись потужніші моделі на сайті.</div>';
    else if (!full.length) {
      pick = fit.sort(function (a, b) { return b.spec.cap - a.spec.cap; }).slice(0, 3);
      h += '<div class="note warn">Потужності вистачає, але на ' + calc.hours + " год ємності жодної моделі з топу не досить. Пропонуй найбільшу + додаткову батарею або сонячну панель, чи скороти години роботи приладів.</div>" + skuRows(c, pick, n);
    } else {
      var tight = full[0], spare = full.filter(function (s) { return s.spec.cap >= tight.spec.cap * 1.3; }).sort(function (a, b) { return a.spec.cap - b.spec.cap || (a.rank||99) - (b.rank||99); })[0];
      pick = [tight].concat(spare ? [spare] : []);
      h += '<p class="sub">Час роботи рахується при наборі клієнта.</p>' + skuRows(c, [tight], n, "Впритул") + (spare ? skuRows(c, [spare], n, "З запасом") : "");
      var others = full.filter(function (s) { return pick.indexOf(s) < 0; }).sort(function (a, b) { return (a.rank||99) - (b.rank||99); }).slice(0, 5);
      if (others.length) h += "<h3>Також підходять</h3>" + skuRows(c, others, n);
    }
    if (pick.length) {
      h += '<div class="card"><b>Не забудь запропонувати</b><ul class="pl"><li>Easy Care: заміна, якщо ремонт довше 10 днів (≈10% ціни)</li><li>ТехноРятівник: падіння, волога, удари (≈12%)</li>' +
        (calc.hours >= 8 ? "<li>Сонячна панель або додаткова батарея: відключення довге</li>" : "") + (n.items.length > 2 ? "<li>Подовжувач, якщо розеток у станції мало</li>" : "") + "</ul></div>";
      h += '<button class="btn block" id="cp">Скопіювати розрахунок для клієнта</button>';
    }
    rec.innerHTML = h;
    var cp = document.getElementById("cp");
    if (cp) cp.onclick = function () {
      var t = "Розрахунок зарядної станції\nПрилади: " + n.items.map(function (it) { return it.a[1] + (it.q > 1 ? " ×" + it.q : ""); }).join(", ") +
        "\nВідключення: " + calc.hours + " год\nПотрібно: від " + fmt(n.needWh) + " Вт·год, потужність від " + fmt(n.needP) + " Вт\n\n" +
        pick.map(function (s, i) { return (i === 0 ? "Варіант 1 (впритул): " : "Варіант 2 (з запасом): ") + s.name + ", " + fmt(s.spec.cap) + " Вт·год / " + fmt(s.spec.power) + " Вт, пропрацює ≈ " + hrsTxt(s.spec.cap * EFF / Math.max(n.avgW, 1)) + "\n" + s.url; }).join("\n\n") +
        "\n\nРаджу додати Easy Care: якщо ремонт триває понад 10 днів, отримуєте заміну.";
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast("Скопійовано, встав у чат клієнту"); }).catch(function () { toast("Не вдалось скопіювати"); });
    };
  }
  function genFuel(s, n) {
    var kwh = n.avgW * calc.hours / 1000, idle = s.spec.inv ? 0.12 + 0.02 * s.spec.nom : 0.25 + 0.06 * s.spec.nom;
    var k = /Дизель/.test(s.spec.fuel) ? 0.3 : 0.45;
    return kwh * k + idle * calc.hours;
  }
  function genNom(s) { return s.spec.ph === 3 ? s.spec.nom / 3 : s.spec.nom; }
  function recalcGen(c) {
    save(CKEY, calc);
    var n = calcNumbers(), res = document.getElementById("cres"), rec = document.getElementById("crec");
    var bar = document.getElementById("cbar");
    if (!bar) { bar = document.createElement("div"); bar.id = "cbar"; bar.className = "cbar"; document.getElementById("app").appendChild(bar); }
    if (!n.items.length) { bar.style.display = "none"; res.innerHTML = '<div class="res">Обери сценарій або відміть прилади 👆</div>'; rec.innerHTML = ""; return; }
    var nom = Math.ceil(n.simult / 0.8 / 100) * 100, mx = n.peakGen;
    var inv = n.items.some(function (it) { return SENS[it.a[0]]; });
    bar.style.display = "flex";
    bar.innerHTML = '<div><b>від ' + (nom / 1000).toFixed(1).replace(".", ",") + ' кВт · ' + (inv ? "інверторний" : "будь-який тип") + '</b><span>' + n.items.length + ' прил. · ' + calc.hours + ' год</span></div><button class="btn" style="padding:10px 16px">Моделі ↓</button>';
    bar.querySelector("button").onclick = function () { document.getElementById("cres").scrollIntoView({ behavior: "smooth" }); };
    res.innerHTML = '<div class="res"><div style="text-align:center;font-size:13px;opacity:.75">Клієнту потрібен генератор</div><div class="grid3" style="margin-top:8px"><div><span>Номінальна від</span><div class="big">' + (nom / 1000).toFixed(1).replace(".", ",") + ' кВт</div></div><div><span>Максимальна від</span><div class="big">' + (mx / 1000).toFixed(1).replace(".", ",") + ' кВт</div></div><div><span>Тип</span><div class="big" style="font-size:18px">' + (inv ? "Інверторний" : "Будь-який") + '</div></div></div><div style="font-size:12px;opacity:.7;text-align:center;margin-top:8px">Одночасно ≈ ' + fmt(n.simult) + " Вт, у середньому ≈ " + fmt(n.avgW) + " Вт</div></div>" +
      (inv ? '<div class="note tip" style="font-size:13px">Є котел, ПК, ТВ або роутер: потрібна чиста синусоїда. Класичний генератор тільки через стабілізатор або ДБЖ.</div>' : "");
    var fit = c.sku.filter(function (s) { return s.spec && genNom(s) * 1000 >= nom && s.spec.max * 1000 >= mx && (!inv || s.spec.inv); }).sort(function (a, b) { return genNom(a) - genNom(b) || (a.spec.kg || 99) - (b.spec.kg || 99); });
    var h = "<h2>Наші генератори для клієнта</h2>", pick = [];
    if (!fit.length) h += '<div class="note warn">Жоден генератор з асортименту не потягне це одночасно' + (inv ? " в інверторному виконанні" : "") + '. Порадь вмикати потужні прилади по черзі, два інверторні паралельно або дивись потужніші моделі на сайті.</div>';
    else {
      var tight = fit[0], spare = fit.filter(function (s) { return genNom(s) >= genNom(tight) * 1.3; })[0];
      pick = [tight].concat(spare ? [spare] : []);
      h += '<p class="sub">Пальне за відключення ' + calc.hours + ' год, орієнтовно.</p>' + genRows(c, [tight], n, "Впритул") + (spare ? genRows(c, [spare], n, "З запасом") : "");
      var others = fit.filter(function (s) { return pick.indexOf(s) < 0; }).slice(0, 4);
      if (others.length) h += "<h3>Також підходять</h3>" + genRows(c, others, n);
      h += '<div class="card"><b>Не забудь запропонувати</b><ul class="pl"><li>Моторне масло: генератор може бути без масла' + (pick.some(function (s) { return /2T/.test(s.spec.fuel); }) ? ", для двотактного масло 2T для суміші" : "") + '</li><li>Каністра для пального</li><li>Подовжувач з товстим кабелем</li><li>Рубильник або АВР: монтує електрик</li>' + (!inv ? "" : "") + '<li>Easy Care</li></ul></div><div class="note warn" style="font-size:13px">Генератор працює тільки надворі. Квартирі пропонуємо станцію.</div>';
      h += '<button class="btn block" id="cp">Скопіювати розрахунок для клієнта</button>';
    }
    rec.innerHTML = h;
    var cp = document.getElementById("cp");
    if (cp) cp.onclick = function () {
      var t = "Розрахунок генератора\nПрилади: " + n.items.map(function (it) { return it.a[1] + (it.q > 1 ? " ×" + it.q : ""); }).join(", ") +
        "\nПотрібно: номінальна потужність від " + (nom / 1000).toFixed(1) + " кВт, максимальна від " + (mx / 1000).toFixed(1) + " кВт" + (inv ? ", інверторний (чиста синусоїда)" : "") + "\n\n" +
        pick.map(function (s, i) { return (i === 0 ? "Варіант 1: " : "Варіант 2 (з запасом): ") + s.name + ", " + s.spec.nom + "/" + s.spec.max + " кВт, " + s.spec.fuel.toLowerCase() + ", ≈ " + genFuel(s, n).toFixed(1) + " л пального за " + calc.hours + " год\n" + s.url; }).join("\n\n") +
        "\n\nВажливо: генератор працює тільки надворі; перед першим запуском залийте моторне масло; до будинку підключає електрик через рубильник або АВР.";
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast("Скопійовано, встав у чат клієнту"); }).catch(function () { toast("Не вдалось скопіювати"); });
    };
  }
  function genRows(c, list, n, label) {
    return (label ? '<div style="font-size:13px;font-weight:700;color:var(--red);margin:10px 0 -4px">' + label + "</div>" : "") + '<div class="list">' + list.map(function (s) {
      var d = String(s.spec.nom).replace(".", ",") + "/" + String(s.spec.max).replace(".", ",") + " кВт · " + (s.spec.inv ? "інверторний" : "класичний") + " · " + s.spec.fuel + (s.spec.ph === 3 ? " · 3 фази" : "") + " · " + s.spec.db + " дБ" + (s.spec.kg ? " · " + String(s.spec.kg).replace(".", ",") + " кг" : "");
      return '<button class="row sku" onclick="location.hash=\'#/c/' + c.id + "/s/" + s.id + '\'"><img loading="lazy" src="' + esc(s.img) + '" alt=""><span class="t"><b>' + esc(s.name) + "</b><span>" + d + '</span></span><span class="badge red">≈ ' + genFuel(s, n).toFixed(1).replace(".", ",") + " л</span></button>";
    }).join("") + "</div>";
  }
  function hrsTxt(h) { return h >= 10 ? fmt(h) + " год" : h.toFixed(1).replace(".", ",") + " год"; }
  function skuRows(c, list, n, label) {
    return (label ? '<div style="font-size:13px;font-weight:700;color:var(--red);margin:10px 0 -4px">' + label + "</div>" : "") + '<div class="list">' + list.map(function (s) {
      var hrs = s.spec.cap * EFF / Math.max(n.avgW, 1);
      return '<button class="row sku" onclick="location.hash=\'#/c/' + c.id + "/s/" + s.id + '\'"><img loading="lazy" src="' + esc(s.img) + '" alt=""><span class="t"><b>' + esc(s.name) + "</b><span>" + fmt(s.spec.cap) + " Вт·год · " + fmt(s.spec.power) + " Вт · " + String(s.spec.kg).replace(".", ",") + ' кг</span></span><span class="badge red">≈ ' + hrsTxt(hrs) + "</span></button>";
    }).join("") + "</div>";
  }

  /* ---------- cheats / objections / exam ---------- */
  function viewCheat(c) {
    var h = tabs(c, "cheat") + '<h1>Шпаргалка</h1><p class="sub">Короткі відповіді, коли клієнт поруч або на лінії.</p>';
    c.cheats.forEach(function (x) { h += '<div class="card"><b>' + esc(x.q) + "</b><p style=\"margin:6px 0 0\">" + esc(x.a) + "</p></div>"; });
    shell("Шпаргалка", true, h);
    annotate($app, c);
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
  var SIDX = null;
  function searchIndex() {
    if (SIDX) return SIDX;
    var idx = [];
    function add(w, where, text, href, kind) { idx.push({ w: w, where: where, text: strip(text), href: href, kind: kind, n: norm(strip(text)) }); }
    CATS.forEach(function (c) {
      add(4, "Розділ", c.title + ". " + (c.intro || ""), "#/c/" + c.id, "Розділ");
      if (c.id === "stations" || c.id === "generators") add(5, c.title, "Калькулятор: підбір під прилади (котел, холодильник, насос, роутер, ПК)", "#/c/" + c.id + "/calc", "Калькулятор");
      c.lessons.forEach(function (l) {
        add(4, c.title, l.title, "#/c/" + c.id + "/l/" + l.id, "Урок");
        l.blocks.forEach(function (b) {
          if (b.t === "fig" || b.t === "skus") return;
          var txt = b.t === "list" ? b.v.join(" · ") : b.t === "table" ? b.rows.map(function (r) { return r.join(" — "); }).join(" · ") : b.t === "case" ? b.title + ": " + b.v : b.v;
          add(b.t === "h" ? 3 : 1, c.title + " · " + l.title, txt, "#/c/" + c.id + "/l/" + l.id, "Урок");
        });
      });
      c.cheats.forEach(function (x) { add(3, c.title + " · Шпаргалка", x.q + ": " + x.a, "#/c/" + c.id + "/cheat", "Шпаргалка"); });
      c.sku.forEach(function (s) { add(5, c.title + " · Модель", s.name, "#/c/" + c.id + "/s/" + s.id, "Модель"); add(1, c.title + " · " + s.name, s.who + " " + s.args.join(". ") + " " + s.care.join(". "), "#/c/" + c.id + "/s/" + s.id, "Модель"); });
      c.objections.forEach(function (o) { add(2, c.title + " · Заперечення", "«" + o.o + "» " + o.a.join(" "), "#/c/" + c.id + "/obj", "Заперечення"); });
      var G = (JB.GLOSS || {})[c.id] || [];
      G.forEach(function (g) { add(3, c.title + " · Словник", g[0] + (g[2] ? " (" + g[2].join(", ") + ")" : "") + ": " + g[1], "#/c/" + c.id + "/dict", "Словник"); });
    });
    ((JB.GLOSS || {})._common || []).forEach(function (g) { add(3, "Словник", g[0] + (g[2] ? " (" + g[2].join(", ") + ")" : "") + ": " + g[1], "#/c/" + (CATS[0] ? CATS[0].id : "") + "/dict", "Словник"); });
    return (SIDX = idx);
  }
  function norm(s) { return s.toLowerCase().replace(/[ʼ'’`]/g, "'").replace(/ё/g, "е"); }
  var SYN = { "розстрочка": ["кредит", "частинами"], "розстрочку": ["кредит", "частинами"], "кредит": ["розстрочк", "частинами"], "телик": ["телевізор"], "ноут": ["ноутбук"], "наушники": ["навушники"], "навушники": ["tws"], "павербанк": ["power bank", "павербанк"], "вайфай": ["wi-fi", "wifi"], "блютуз": ["bluetooth"], "сяомі": ["xiaomi"], "ксіомі": ["xiaomi"], "ліфепо": ["lifepo4"], "ліфепо4": ["lifepo4"], "айфон": ["iphone"], "мак": ["mac"], "джбл": ["jbl"], "екофлоу": ["ecoflow"], "делта": ["delta"], "дельта": ["delta"], "повернення": ["поверн"], "котел": ["котл"], "пс5": ["ps5", "playstation"], "плейстейшн": ["playstation", "ps5"], "дрон": ["dji", "дрон"] };
  var TR = { "а": "a", "б": "b", "в": "v", "г": "h", "ґ": "g", "д": "d", "е": "e", "є": "ie", "ж": "zh", "з": "z", "и": "y", "і": "i", "ї": "i", "й": "i", "к": "k", "л": "l", "м": "m", "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u", "ф": "f", "х": "kh", "ц": "ts", "ч": "ch", "ш": "sh", "щ": "shch", "ь": "", "ю": "iu", "я": "ia", "'": "" };
  function translit(w) { return w.split("").map(function (ch) { return TR[ch] != null ? TR[ch] : ch; }).join(""); }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }
  function wordAlts(w) {
    var alts = [w.length > 5 && /[а-яіїєґ]/.test(w) ? w.slice(0, w.length - 2) : w];
    if (SYN[w]) alts = alts.concat(SYN[w]);
    if (/[а-яіїєґ]/.test(w)) { var t = translit(w); if (t.length > 2) alts.push(t, t.replace(/kh/g, "h").replace(/ie/g, "e")); }
    return alts.map(function (a) { return new RegExp("(?<![\\p{L}\\p{N}])" + escRe(norm(a)), "u"); });
  }
  function runSearch(q) {
    var words = norm(q).split(/\s+/).filter(Boolean); if (!words.length) return { words: [], hits: [] };
    var res = words.map(wordAlts), seen = {};
    var hits = searchIndex().map(function (x) {
      for (var i = 0; i < res.length; i++) { if (!res[i].some(function (r) { return r.test(x.n); })) return null; }
      return { x: x, s: x.w * 10 - Math.min(x.n.length, 400) / 100 };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).filter(function (r) { var k = r.x.href + "|" + r.x.text.slice(0, 40); if (seen[k]) return false; seen[k] = 1; return true; });
    return { words: words, res: res, hits: hits };
  }
  function viewSearch(q) {
    shell("Пошук", true, '<h1>Пошук</h1><div class="search">' + ic("search", 20) + '<input id="sq" type="search" aria-label="Пошук" placeholder="Що шукаємо? «котел», «розстрочка», «DELTA 3»" autocomplete="off" value="' + esc(q || "") + '"></div><div id="sr"></div>');
    var sq = document.getElementById("sq"), t;
    function draw() {
      var v = sq.value.trim(), out = document.getElementById("sr");
      if (!v) { out.innerHTML = '<div class="empty">Почни вводити: модель, термін, ситуацію клієнта</div>'; return; }
      var r = runSearch(v), show = r.hits.slice(0, 40);
      var h = '<p class="sub">' + (r.hits.length ? "Знайдено " + r.hits.length + (r.hits.length > 40 ? ", показано 40 найкращих" : "") : "Нічого не знайшов. Спробуй інше слово або назву моделі") + "</p>";
      show.forEach(function (it) {
        var txt = it.x.text.length > 220 ? it.x.text.slice(0, 220) + "…" : it.x.text, tx = esc(txt);
        r.words.forEach(function (w) { var st = w.length > 5 && /[а-яіїєґ]/.test(w) ? w.slice(0, w.length - 2) : w; if (st.length > 1) tx = tx.replace(new RegExp("(?<![\\p{L}\\p{N}])(" + escRe(st) + ")", "giu"), "<mark>$1</mark>"); });
        h += '<a class="hit" href="' + it.x.href + '"><small><span class="kind">' + esc(it.x.kind) + "</span> " + esc(it.x.where) + "</small><div>" + tx + "</div></a>";
      });
      out.innerHTML = h;
      try { history.replaceState(null, "", "#/search/" + encodeURIComponent(v)); } catch (e) {}
    }
    sq.oninput = function () { clearTimeout(t); t = setTimeout(draw, 150); };
    sq.onkeydown = function (e) { if (e.key === "Enter") { clearTimeout(t); draw(); sq.blur(); } };
    draw(); if (!q) sq.focus();
  }

  /* ---------- me ---------- */
  function viewMe() {
    var pass = CFG.PASS_PERCENT || 80, done = 0, total = 0;
    CATS.forEach(function (c) { c.lessons.forEach(function (l) { total++; var r = results[bestKey(c.id, l.id)]; if (r != null && r >= pass) done++; }); });
    var h = '<div class="me-head"><div class="avatar">' + esc(initials(user)) + "</div><div><h1>" + esc(fullName(user)) + "</h1>" + (user.role ? '<p class="sub" style="margin:4px 0 0">' + esc(user.role) + "</p>" : "") + "</div></div>";
    h += '<div class="stats"><div><b>' + done + "</b>уроків з " + total + '</div><div><b>' + CATS.filter(examPassed).length + "</b>іспитів з " + CATS.length + '</div><div><b>' + streak() + "</b>днів поспіль</div></div>";
    h += '<h2>Прогрес за розділами</h2><div style="border-top:1px solid var(--line)">';
    CATS.forEach(function (c) {
      var p = catProgress(c), ex = results[bestKey(c.id, "exam")];
      h += '<details class="sect"><summary><span class="ic">' + cic(c.id, 20) + '</span><span class="t"><b>' + esc(c.title) + "</b><span>" + (p ? "Пройдено " + p + "%" : "Не розпочато") + (ex != null ? " · іспит " + ex + "%" : "") + '</span></span><span class="chev">' + ic("next", 16) + '</span></summary><div class="in">';
      c.lessons.forEach(function (l) { var r = results[bestKey(c.id, l.id)]; h += '<div class="mini"><span>' + esc(noEmoji(l.title)) + "</span>" + (r == null ? '<span class="badge">—</span>' : '<span class="badge' + (r >= pass ? " ok" : "") + '">' + r + "%</span>") + "</div>"; });
      h += "</div></details>";
    });
    h += "</div>";
    h += '<h2>Налаштування</h2><details class="sect"><summary><span class="ic">' + ic("user", 20) + '</span><span class="t"><b>Змінити ім\'я</b><span>Якщо помилився або змінилось прізвище</span></span></summary><div class="in" style="padding-left:4px">' +
      '<div class="login" style="min-height:0;padding:0;display:block"><input id="pf" value="' + esc(user.first) + '" placeholder="Ім\'я" aria-label="Ім\'я"><input id="pl" value="' + esc(user.last) + '" placeholder="Прізвище" aria-label="Прізвище"></div>' +
      '<div class="err" id="pe"></div><button class="btn" id="ps">Зберегти</button></div></details>';
    h += '<div class="btns"><button class="btn ghost" id="lo">' + ic("logout", 18) + "Вийти</button></div>";
    shell("Мій прогрес", true, h);
    document.getElementById("ps").onclick = function () {
      var f = document.getElementById("pf").value.trim(), l = document.getElementById("pl").value.trim(), pe = document.getElementById("pe");
      if (!f || !l) { pe.textContent = "Ім'я і прізвище не можуть бути порожніми"; return; }
      var b = this; b.disabled = true; b.textContent = "Зберігаю…";
      api({ action: "rename", id: user.id, pin: user.pin, first: f, last: l }).then(function (r) {
        if (!r.ok) { pe.textContent = r.error || "Не вдалось зберегти"; b.disabled = false; b.textContent = "Зберегти"; return; }
        user.first = f; user.last = l; save(LS_USER, user); toast("Збережено"); viewMe();
      }).catch(function () { pe.textContent = "Немає зв'язку"; b.disabled = false; b.textContent = "Зберегти"; });
    };
    document.getElementById("lo").onclick = function () {
      if (!confirm(CFG.API_URL ? "Вийти з Академії на цьому пристрої?" : "Вийти? У демо-режимі результати на цьому пристрої буде стерто.")) return;
      localStorage.removeItem(LS_USER); localStorage.removeItem(LS_RES); user = null; results = {}; go("#/"); route();
    };
  }

  /* ---------- router ---------- */
  function route() {
    if (!user) return viewLogin();
    var p = (location.hash || "#/").slice(2).split("/");
    if (p[0] === "search") return viewSearch(decodeURIComponent(p.slice(1).join("/")).trim());
    if (p[0] === "me") return viewMe();
    if (p[0] === "s") return viewSpace(p[1]);
    if (p[0] === "c") {
      var c = cat(p[1]); if (!c) return viewHome();
      switch (p[2]) {
        case "l": return viewLesson(c, p[3]);
        case "q": var l = c.lessons.filter(function (x) { return x.id === p[3]; })[0]; return l ? runQuiz(c, l.id, "Тест: " + l.title.replace(/^\d+\.\s*/, ""), l.quiz) : viewLearn(c);
        case "sku": return viewSku(c);
        case "s": return viewSkuOne(c, p[3]);
        case "calc": return viewCalc(c);
        case "cheat": return viewCheat(c);
        case "dict": return viewDict(c);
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
