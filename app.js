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
        v.forEach(function (x) { if ((x[0] === i || (i === l.blocks.length && x[0] > i)) && x[2] !== "del") out.push(x[1]); });
        if (i < l.blocks.length && !v.some(function (x) { return x[0] === i && (x[2] === "rep" || x[2] === "del"); })) out.push(l.blocks[i]);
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


  /* ---------- рівні, бали, досягнення ---------- */
  function logAct(k) { var L = load("jb_log", []); L.push([dayN(), k]); if (L.length > 600) L = L.slice(-600); save("jb_log", L); }
  function weekN() { return Math.floor((dayN() + 3) / 7); }
  var CHALLENGES = [
    { k: "l", n: 5, t: "Пройди 5 уроків на 80%+", ic: "play" },
    { k: "r", n: 4, t: "Питання дня 4 дні цього тижня", ic: "target" },
    { k: "t", n: 3, t: "3 розмови в тренажері діалогів", ic: "chat" },
    { k: "e", n: 1, t: "Склади один іспит розділу", ic: "award" },
    { k: "l", n: 8, t: "Пройди 8 уроків на 80%+", ic: "play" },
    { k: "t", n: 5, t: "5 розмов у тренажері діалогів", ic: "chat" }
  ];
  function chal() {
    var w = weekN(), c = CHALLENGES[w % CHALLENGES.length], start = w * 7 - 3, seen = {};
    var got = load("jb_log", []).filter(function (x) { if (x[0] < start || x[1] !== c.k) return false; if (c.k === "r") { if (seen[x[0]]) return false; seen[x[0]] = 1; } return true; }).length;
    var done = got >= c.n, won = load("jb_chal", []);
    if (done && won.indexOf(w) < 0) { won.push(w); save("jb_chal", won); }
    return { c: c, got: Math.min(got, c.n), done: done, won: won.length, left: 7 - ((dayN() + 3) % 7) };
  }
  function chalCard() {
    var x = chal(), pct = Math.round(x.got / x.c.n * 100);
    return '<div class="chal' + (x.done ? " done" : "") + '"><span class="ic">' + ic(x.done ? "trophy" : x.c.ic, 22) + '</span><span class="t"><small>Виклик тижня' + (x.done ? " · виконано, +30 балів" : " · ще " + x.left + " " + (x.left === 1 ? "день" : x.left < 5 ? "дні" : "днів")) + "</small><b>" + esc(x.c.t) + '</b><div class="bar"><i style="width:' + pct + '%"></i></div></span><span class="n">' + x.got + "/" + x.c.n + "</span></div>";
  }
  var LEVELS = [[0, "Новачок"], [100, "Стажер"], [300, "Консультант"], [700, "Експерт"], [1300, "Профі"], [2200, "Майстер JustBuy"]];
  function gstate() {
    var cs = VCATS(), les = 0, ex = 0, exIds = {};
    cs.forEach(function (c) { c.lessons.forEach(function (l) { if (passed(c.id, l.id)) les++; }); if (examPassed(c)) { ex++; exIds[c.id] = 1; } });
    var tr = load("jb_train", {}), trn = 0, trTop = 0; (JB.TRAIN || []).forEach(function (t) { if (tr[t.id] != null) { trn++; if (tr[t.id] >= 80) trTop++; } });
    var days = load("jb_days", []).length, st = streak(), rv = load("jb_revn", 0);
    var chw = load("jb_chal", []).length;
    var xp = les * 10 + ex * 40 + trn * 15 + days * 5 + rv * 5 + chw * 30;
    return { les: les, ex: ex, exIds: exIds, trn: trn, trTop: trTop, days: days, st: st, rv: rv, xp: xp, chw: chw };
  }
  function lvl(xp) {
    var i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
    var nx = LEVELS[i + 1], base = LEVELS[i][0];
    return { i: i, name: LEVELS[i][1], next: nx ? nx[1] : null, need: nx ? nx[0] - xp : 0, pct: nx ? Math.round((xp - base) / (nx[0] - base) * 100) : 100 };
  }
  var BADGES = [
    { id: "first", t: "Перший крок", d: "Пройти перший урок", ic: "play", ok: function (s) { return s.les >= 1; } },
    { id: "std", t: "Обличчя JustBuy", d: "Скласти іспит «Стандарти продажу»", ic: "user", ok: function (s) { return !!s.exIds.basics; } },
    { id: "law", t: "Знавець закону", d: "Скласти іспит «Закон для продавця»", ic: "doc", ok: function (s) { return !!s.exIds.zpp; } },
    { id: "talk", t: "Майстер діалогу", d: "5 сценаріїв тренажера на 80%+", ic: "chat", ok: function (s) { return s.trTop >= 5; } },
    { id: "week", t: "Тиждень без пропусків", d: "7 днів навчання поспіль", ic: "flame", ok: function (s) { return s.st >= 7; } },
    { id: "rev", t: "Пам'ять як сталь", d: "10 разів пройти питання дня", ic: "target", ok: function (s) { return s.rv >= 10; } },
    { id: "l25", t: "Чверть сотні", d: "25 уроків пройдено", ic: "check", ok: function (s) { return s.les >= 25; } },
    { id: "ex5", t: "Товарний експерт", d: "5 іспитів складено", ic: "devices", ok: function (s) { return s.ex >= 5; } },
    { id: "l100", t: "Сотня", d: "100 уроків пройдено", ic: "chart", ok: function (s) { return s.les >= 100; } },
    { id: "rules", t: "Свій у команді", d: "Скласти іспит «Правила роботи в JustBuy»", ic: "list", ok: function (s) { return !!s.exIds.pravyla; } },
    { id: "svc", t: "Захисник техніки", d: "Скласти іспит «Сервіси і послуги»", ic: "shield", ok: function (s) { return !!s.exIds.posluhy; } },
    { id: "kasa", t: "Каса без помилок", d: "Скласти іспит «Каса: від А до Я»", ic: "cash", ok: function (s) { return !!s.exIds.kasa; } },
    { id: "ch1", t: "Перший виклик", d: "Виконати виклик тижня", ic: "trophy", ok: function (s) { return s.chw >= 1; } },
    { id: "ch4", t: "Місяць викликів", d: "Виконати 4 виклики тижня", ic: "trophy", ok: function (s) { return s.chw >= 4; } },
    { id: "master", t: "Майстер JustBuy", d: "Найвищий рівень Академії", ic: "target", ok: function (s) { return lvl(s.xp).i === LEVELS.length - 1; } }
  ];
  function flame(sz) { return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2c1 3.2-.6 5-2 6.6C8.6 10.2 7 12 7 14.5A5 5 0 0 0 12 20a5 5 0 0 0 5-5.3c0-2.2-1.2-3.6-2-4.7-.3 1.3-1 2.2-2 2.6.6-3.3-.2-6.6-1-10.6z"/></svg>'; }
  function ring(pct, sz, txt) { var r = sz / 2 - 5, C = 2 * Math.PI * r; return '<svg class="ring" width="' + sz + '" height="' + sz + '" viewBox="0 0 ' + sz + " " + sz + '"><circle cx="' + sz / 2 + '" cy="' + sz / 2 + '" r="' + r + '" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="6"/><circle cx="' + sz / 2 + '" cy="' + sz / 2 + '" r="' + r + '" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (C * pct / 100).toFixed(1) + " " + C.toFixed(1) + '" transform="rotate(-90 ' + sz / 2 + " " + sz / 2 + ')"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="' + Math.round(sz / 3.4) + '" font-weight="800">' + txt + "</text></svg>"; }
  function coinsEarned(s) { return s.les * 10 + s.ex * 50 + s.trTop * 15 + s.chw * 30; }
  function coinsSpent() { return load("jb_spent", []).reduce(function (t, x) { return t + (x.p || 0); }, 0); }
  function coins(s) { return Math.max(0, coinsEarned(s || gstate()) - coinsSpent()); }
  function coin(n) { return '<span class="coin">' + '<i>JB</i>' + n + "</span>"; }
  function shopCard(s) {
    var bal = coins(s), nx = (JB.SHOP || []).filter(function (x) { return x.p > bal; })[0];
    var can = (JB.SHOP || []).filter(function (x) { return x.p <= bal; }).length;
    return '<a class="shopc" href="#/shop"><span class="ic">' + ic("award", 22) + '</span><span class="t"><small>Твої JB-коїни · магазин нагород</small><b>' + bal + ' коїнів' + (can ? " · можна обміняти вже зараз" : "") + '</b><span class="hint">Коїни можна обміняти на реальні плюшки: каву, мерч, обід, ранній вихід або додатковий вихідний.</span><span>' + (nx ? "До «" + esc(nx.t) + "» ще " + (nx.p - bal) + " коїнів" : "Можеш обміняти будь-яку нагороду") + '</span></span><span class="chev">' + ic("next", 18) + "</span></a>";
  }
  function viewShop() {
    var s = gstate(), bal = coins(s), items = JB.SHOP || [], sp = load("jb_spent", []);
    var h = '<div class="hello"><p class="eyebrow">Магазин нагород</p><h1>Твої JB-коїни: ' + bal + '</h1><p class="sub">Коїни заробляєш навчанням і витрачаєш на реальні нагороди. Рівень і бали від цього не зменшуються.</p></div>';
    h += '<div class="earn"><div><b>+10</b><span>урок на 80%+</span></div><div><b>+50</b><span>іспит розділу</span></div><div><b>+30</b><span>виклик тижня</span></div><div><b>+15</b><span>розмова в тренажері на 80%+</span></div></div>';
    h += '<h2>Нагороди</h2><div class="shop">';
    items.forEach(function (it) {
      var can = bal >= it.p, pct = Math.min(100, Math.round(bal / it.p * 100));
      h += '<div class="prize' + (can ? " can" : "") + '"><span class="ic">' + ic(it.ic, 24) + '</span><b>' + esc(it.t) + '</b><span class="d">' + esc(it.d) + '</span><div class="bar"><i style="width:' + pct + '%"></i></div><div class="pr">' + coin(it.p) + (can ? '<button class="btn" data-buy="' + it.id + '">Обміняти</button>' : '<span class="left">ще ' + (it.p - bal) + "</span>") + "</div></div>";
    });
    h += "</div>";
    if (sp.length) h += '<h2>Мої заявки</h2><div class="list">' + sp.slice().reverse().map(function (x) { return '<div class="row"><span class="t"><b>' + esc(x.t) + "</b><span>" + esc(x.d) + " · код " + esc(x.code) + " · " + x.p + ' коїнів · покажи керівнику</span></span></div>'; }).join("") + "</div>";
    h += '<p class="sub" style="font-size:13px">Нагорода видається після підтвердження керівником. Призи і ціни затверджує операційний директор.</p>';
    shell("Магазин нагород", true, h);
    [].forEach.call(document.querySelectorAll("[data-buy]"), function (b) {
      b.onclick = function () {
        var it = items.filter(function (x) { return x.id === b.getAttribute("data-buy"); })[0]; if (!it || coins() < it.p) return;
        if (!confirm("Обміняти " + it.p + " JB-коїнів на «" + it.t + "»?")) return;
        var code = (user.id + "-" + Date.now().toString(36)).toUpperCase().slice(-8), d = new Date().toLocaleDateString("uk-UA");
        var L = load("jb_spent", []); L.push({ id: it.id, t: it.t, p: it.p, d: d, code: code }); save("jb_spent", L);
        var txt = "Заявка на нагороду Академії JustBuy\n" + fullName(user) + (user.role ? " (" + user.role + ")" : "") + "\nНагорода: " + it.t + "\nЦіна: " + it.p + " JB-коїнів\nКод: " + code + "\nДата: " + d;
        if (CFG.API_URL) api({ action: "result", id: user.id, pin: user.pin, cat: "shop", catTitle: "Магазин нагород", test: it.id, testTitle: it.t + " · " + code, score: it.p, max: it.p, pct: 0, wrong: "" });
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast("Заявку скопійовано, надішли керівнику"); }).catch(function () { toast("Заявку створено, покажи код керівнику"); });
        viewShop();
      };
    });
  }
  function levelCard(s) {
    var L = lvl(s.xp), got = BADGES.filter(function (b) { return b.ok(s); }).length;
    return '<a class="lvl" href="#/me"><span class="lvl-r">' + ring(L.pct, 74, L.i + 1) + '</span><span class="t"><small>Рівень ' + (L.i + 1) + " · " + s.xp + ' балів · ' + coins(s) + ' JB-коїнів</small><b>' + esc(L.name) + "</b><span>" + (L.next ? "До «" + esc(L.next) + "» ще " + L.need + " балів" : "Найвищий рівень. Ти приклад для команди") + '</span></span><span class="lvl-s"><span class="fl' + (s.st ? " on" : "") + '">' + flame(20) + "<b>" + s.st + '</b></span><span class="bd">' + got + "/" + BADGES.length + "</span></span></a>";
  }
  function badgesHtml(s) {
    return '<div class="bdg">' + BADGES.map(function (b) { var ok = b.ok(s); return '<div class="bg' + (ok ? " ok" : "") + '"><span class="bi">' + (b.ic === "flame" ? flame(24) : ic(b.ic, 24)) + "</span><b>" + esc(b.t) + "</b><span>" + esc(b.d) + "</span></div>"; }).join("") + "</div>";
  }
  function gsnap() { var s = gstate(); return { xp: s.xp, li: lvl(s.xp).i, b: BADGES.filter(function (b) { return b.ok(s); }).map(function (b) { return b.id; }) }; }
  function celebrate(before) {
    var s = gstate(), L = lvl(s.xp), plus = s.xp - before.xp, nb = BADGES.filter(function (b) { return b.ok(s) && before.b.indexOf(b.id) < 0; }), up = L.i > before.li;
    if (plus <= 0 && !nb.length) return;
    var d = document.createElement("div"); d.className = "cele";
    var conf = ""; for (var k = 0; k < 28; k++) conf += '<i style="left:' + (k * 37 % 100) + "%;animation-delay:" + (k % 7) * 0.08 + "s;background:" + ["#E30613", "#111", "#F5B400", "#fff"][k % 4] + '"></i>';
    d.innerHTML = '<div class="cf">' + conf + '</div><div class="cbox">' + (up ? "<small>Новий рівень</small><h2>" + esc(L.name) + "</h2>" : "<small>Так тримати</small><h2>+" + plus + " балів</h2>") + ring(L.pct, 96, L.i + 1) + "<p>" + (L.next ? "До «" + esc(L.next) + "» ще " + L.need + " балів" : "Найвищий рівень Академії") + "</p>" + nb.map(function (b) { return '<div class="nb"><span class="bi">' + (b.ic === "flame" ? flame(22) : ic(b.ic, 22)) + "</span><span><b>" + esc(b.t) + "</b><br>" + esc(b.d) + "</span></div>"; }).join("") + '<button class="btn">Далі</button></div>';
    document.body.appendChild(d);
    setTimeout(function () { d.classList.add("on"); }, 20);
    function close() { window.removeEventListener("hashchange", close); d.classList.remove("on"); setTimeout(function () { d.remove(); }, 250); }
    window.addEventListener("hashchange", close);
    d.querySelector("button").onclick = close; d.onclick = function (e) { if (e.target === d) close(); };
  }

  var user = load(LS_USER, null);
  if (user && !user.first) user = null; // старий формат входу
  function fullName(u) { return (u.first + " " + u.last).trim(); }
  var results = load(LS_RES, {});
  var MOVED_RULES = ["bs-discipline", "bs-dress", "bs-briefing", "bs-clean", "bs-safety", "bs-kpi", "bs-violations"];
  function migrateRes(o) { if (!o) return o; MOVED_RULES.forEach(function (id) { var k = "basics/" + id, n = "pravyla/" + id; if (o[k] != null && o[n] == null) o[n] = o[k]; }); return o; }
  migrateRes(results);
  var PASS = function () { return CFG.PASS_PERCENT || 80; };

  /* ---------- ролі і видимість ---------- */
  function role() { return (user && user.role) || ""; }
  function isLead() { return /керівн|директор|адмін|власник|менеджер магаз/i.test(role()); }
  function isStore() { return /продав|адмін|директор|керівн|власник|сервіс|касир/i.test(role()) && !/оператор|кол-центр|колцентр|склад/i.test(role()); }
  function canSee(c) {
    if (c && c.store && !isStore()) return false;
    if (!c || !c.draft) return true;
    if (isLead()) return true;
    if (c.id === "sm") return /сервіс/i.test(role());
    if (c.id === "sklad") return /склад|комірник|товарознав/i.test(role());
    return false;
  }
  function VCATS() { return CATS.filter(canSee); }
  function passed(cid, tid) { var r = results[bestKey(cid, tid)]; return r != null && r >= PASS(); }

  /* ---------- інтервальне повторення ---------- */
  var LS_SRS = "jb_srs", srs = load(LS_SRS, {}), GAPS = [1, 3, 7, 14, 30];
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function qkey(cid, q) { return cid + "|" + hash(q.q); }
  function dayN() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); }
  function srsMark(k, ok) {
    var e = srs[k];
    if (!ok) srs[k] = { b: 0, d: dayN() + 1 };
    else if (e) { e.b++; if (e.b >= GAPS.length) delete srs[k]; else e.d = dayN() + GAPS[e.b]; }
    save(LS_SRS, srs);
  }
  var QMAP = null;
  function qmap() { if (QMAP) return QMAP; QMAP = {}; CATS.forEach(function (c) { c.lessons.forEach(function (l) { l.quiz.forEach(function (q) { QMAP[qkey(c.id, q)] = { c: c, l: l, q: q }; }); }); }); return QMAP; }
  function dueKeys() { var m = qmap(), t = dayN(); return Object.keys(srs).filter(function (k) { return srs[k].d <= t && m[k] && canSee(m[k].c); }); }
  function seeded(a, seed) { a = a.slice(); var x = seed || 1; for (var i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; var j = Math.floor(x / 233280 * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function dailyQs() {
    var pool = [], m = qmap();
    Object.keys(m).forEach(function (k) { var x = m[k]; if (canSee(x.c) && passed(x.c.id, x.l.id)) pool.push(k); });
    if (pool.length < 3) pool = Object.keys(m).filter(function (k) { return m[k].c.id === "basics" && m[k].c.lessons.indexOf(m[k].l) < 3; });
    return seeded(pool.sort(), dayN()).slice(0, 3);
  }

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
      (user && (user.checker || isLead()) && (location.hash || "").indexOf("#/st") !== 0 && ["", "#", "#/"].indexOf(location.hash || "") < 0 ? '<a class="chk-pill" href="#/st/new" aria-label="Чек-лист керівника: нова перевірка">' + ic("check", 16) + '<span class="l">Чек-лист</span><span class="d"> керівника</span></a>' : "") +
      (user ? '<button class="who" aria-label="Мій прогрес" title="' + esc(fullName(user)) + '" onclick="location.hash=\'#/me\'">' + esc(initials(user)) + "</button>" : "") +
      '</div></div><div class="wrap">' + body + '<div class="foot">Академія JustBuy · навчання для магазину і кол-центру</div></div>' + bnav();
    document.body.classList.add("has-bnav");
    window.scrollTo(0, 0);
    var bk = document.getElementById("bk0");
    if (bk) bk.onclick = function () { if (NAV > 1) history.back(); else go(parentOf(location.hash)); };
    var t = $app.querySelector(".tab.on"); if (t && t.scrollIntoView) t.scrollIntoView({ inline: "center", block: "nearest" });
    var tb = $app.querySelector(".tabs");
    if (tb) { var fade = function () { tb.classList.toggle("fl", tb.scrollLeft > 4); tb.classList.toggle("fr", tb.scrollLeft + tb.clientWidth < tb.scrollWidth - 4); }; tb.addEventListener("scroll", fade, { passive: true }); setTimeout(fade, 60); }
    $app.querySelectorAll("figure.fig").forEach(function (f) { f.setAttribute("tabindex", "0"); f.setAttribute("role", "button"); f.setAttribute("aria-label", "Збільшити схему"); f.onclick = function () { figZoom(f); }; f.onkeydown = function (e) { if (e.key === "Enter") figZoom(f); }; });
    document.title = (title ? title + " · " : "") + "Академія JustBuy";
  }
  function figZoom(f) {
    var svg = f.querySelector("svg") || f.querySelector("img"); if (!svg) return;
    var d = document.createElement("div"); d.className = "figz";
    d.innerHTML = '<div class="figz-bar"><span>' + esc((f.querySelector("figcaption") || {}).textContent || "Схема") + '</span><button aria-label="Закрити">' + ic("x", 20) + '</button></div><div class="figz-in">' + svg.outerHTML + "</div>";
    function close() { d.remove(); document.removeEventListener("keydown", onk); document.body.style.overflow = ""; }
    function onk(e) { if (e.key === "Escape") close(); }
    d.querySelector("button").onclick = close; document.addEventListener("keydown", onk);
    document.body.appendChild(d); document.body.style.overflow = "hidden"; d.querySelector("button").focus();
  }
  var IMG_PH = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#F2F2F5"/><path d="M20 42l8-10 6 7 4-5 6 8z" fill="#C7C7CC"/><circle cx="26" cy="24" r="4" fill="#C7C7CC"/></svg>');
  document.addEventListener("error", function (e) { var t = e.target; if (t && t.tagName === "IMG" && !t.getAttribute("data-ph")) { t.setAttribute("data-ph", "1"); t.src = IMG_PH; } }, true);
  var NAV = 0;
  window.addEventListener("hashchange", function () { NAV++; });
  function parentOf(h) { var p = (h || "").replace(/^#\//, "").split("/"); if (p[0] === "st") return p.length > 1 && p[1] ? "#/st" : "#/"; if (p[0] === "c" && p.length > 2) return "#/c/" + p[1]; if (p[0] === "c") return "#/s/" + spaceOf(p[1]).id; if (p[0] === "train" && p[1]) { var tt = (JB.TRAIN || []).filter(function (t) { return t.id === p[1]; })[0]; return p[1] === "lead" ? "#/s/lead" : tt && tt.lead ? "#/train/lead" : "#/train"; } return "#/"; }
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
        user = { id: u.id || "local", first: u.first || first, last: u.last || last, pin: pin, role: u.role || "", checker: !!u.checker };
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
      '<div class="logo">' + window.JB_LOGO + '</div><h1>Реєстрація</h1><p>Після реєстрації одразу зможеш навчатись.</p>' +
      '<input id="rf" placeholder="Ім\'я" autocomplete="given-name">' +
      '<input id="rl" placeholder="Прізвище" autocomplete="family-name">' +
      '<select id="rr"><option value="">Посада</option><option>Продавець</option><option>Оператор кол-центру</option><option>Сервіс-менеджер</option><option>Склад</option><option>Інше</option></select>' +
      '<input id="rp" placeholder="Придумай PIN (4 цифри)" inputmode="numeric" maxlength="4" type="password">' +
      '<input id="rp2" placeholder="Повтори PIN" inputmode="numeric" maxlength="4" type="password">' +
      '<div class="err" id="re"></div><button class="btn block" id="rb">Зареєструватись</button>' +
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
        if (!res.ok) { re.textContent = res.error || "Не вдалось"; rb.disabled = false; rb.textContent = "Зареєструватись"; return; }
        if (res.user) {
          user = { id: res.user.id, first: res.user.first, last: res.user.last, pin: p1, role: res.user.role || "", checker: !!res.user.checker };
          save(LS_USER, user); SIDX = null; toast("Вітаємо в Академії!"); go("#/onboard"); route(); return;
        }
        $app.querySelector(".box").innerHTML = '<div class="logo">' + window.JB_LOGO + '</div><h1>Реєстрацію завершено</h1><p>Увійди зі своїм ім\'ям, прізвищем і PIN.</p><button class="btn block" id="bk">До входу</button>';
        document.getElementById("bk").onclick = viewLogin;
      }).catch(function () { re.textContent = "Немає зв'язку. Спробуй ще раз."; rb.disabled = false; rb.textContent = "Зареєструватись"; });
    };
  }
  function mergeResults(list) {
    list.forEach(function (x) { var k = bestKey(x.cat, x.test); if (!results[k] || x.pct > results[k]) results[k] = x.pct; });
    save(LS_RES, results);
  }

  /* ---------- home ---------- */
  var GROUPS = [
    ["Основи продажу", ["pravyla", "basics", "posluhy", "sales", "kasa"]],
    ["Посади і процеси", ["sm", "sklad", "samovyviz", "perevirky"]],
    ["Документи і закони", ["zpp"], [["reg", "Регламенти"], ["docs", "Положення і договори"]]],
    ["Енергонезалежність", ["stations", "inverters", "generators"]],
    ["Смартфони і гаджети", ["phones", "apple", "gadgets", "audio", "speakers", "wifi"]],
    ["Комп'ютери і екрани", ["laptops", "pc", "pcparts", "monitors", "tv"]],
    ["Фото, відео, дрони", ["photo", "action", "drones"]],
    ["Дім, розваги, транспорт", ["consoles", "vr", "smallhome", "etransport", "printers3d"]]
  ];
  var SPACES = [
    { id: "shop", who: "store", title: "Магазин", sub: "Стандарти продажу, продаж і послуги, каса, процеси магазину, сервіс-менеджер, навчання товару", icon: "store",
      groups: [["Стандарти продажу", ["basics"]], ["Продаж і послуги", ["posluhy", "sales"]], ["Каса", ["kasa"]], ["Процеси магазину", ["samovyviz", "perevirky"]], ["Сервіс-менеджер", ["sm"]], ["Навчання товару", [], [], [["#/s/learn", "devices", "Усі товари", "Будова, підбір під клієнта, моделі і допродаж"]]]] },
    { id: "cc", who: "cc", title: "Кол-центр", sub: "Стандарти роботи на лінії, продаж і послуги, оплата частинами, навчання товару", icon: "chat",
      groups: [["Стандарти продажу", ["basics"]], ["Продаж і послуги", ["posluhy", "sales"]], ["Навчання товару", [], [], [["#/s/learn", "devices", "Усі товари", "Будова, підбір під клієнта, моделі і допродаж"]]]] },
    { id: "wh", who: "wh", title: "Склад", sub: "Окремий підрозділ: приймання, зберігання, відвантаження, інвентаризація", icon: "box",
      groups: [["Процеси складу", ["sklad"]], ["Навчання товару", [], [], [["#/s/learn", "devices", "Усі товари", "Будова, підбір під клієнта, моделі і допродаж"]]]] },
    { id: "learn", title: "Товари", sub: "Усі категорії техніки: будова, підбір під клієнта, моделі і допродаж", icon: "devices",
      groups: GROUPS.filter(function (g) { return g[0] !== "Основи продажу" && g[0] !== "Посади і процеси" && g[0] !== "Документи і закони"; }) },
    { id: "rules", title: "Правила і закони", sub: "Для всіх: правила роботи в JustBuy і закон про захист прав споживачів", icon: "check",
      groups: [["Правила роботи", ["pravyla"]], ["Закон для продавця", ["zpp"]]] },
    { id: "lead", title: "Школа керівника", sub: "Люди, гроші, процеси: для керівників і тих, хто хоче ними стати", icon: "target",
      groups: [["Основа", ["mg-role"]], ["Три зони відповідальності", ["mg-people", "mg-money", "mg-process"]], ["Навички керівника", ["mg-customer", "mg-conflict", "mg-burnout"]]] }
  ];
  var SPACE_ALIAS = { kasa: "shop", docs: "rules" };
  function isCC() { return /оператор|кол-центр|колцентр|контакт-центр/i.test(role()); }
  function spaceVisible(s) { return true; }
  function mySpace(s) { return s.who === "store" ? isStore() : s.who === "cc" ? isCC() : s.who === "wh" ? /склад|комірник/i.test(role()) : false; }
  var LAST_SPACE = "";
  var SOON_SPACES = [];
  function spaceOf(id) { var ls = SPACES.filter(function (x) { return x.id === LAST_SPACE && spaceVisible(x) && x.groups.some(function (g) { return g[1].indexOf(id) >= 0; }); })[0]; if (ls) return ls; var own = SPACES.filter(function (x) { return mySpace(x) && x.groups.some(function (g) { return g[1].indexOf(id) >= 0; }); })[0]; if (own) return own; for (var i = 0; i < SPACES.length; i++) { if (!spaceVisible(SPACES[i])) continue; if (SPACES[i].groups.some(function (g) { return g[1].indexOf(id) >= 0; })) return SPACES[i]; } return SPACES[0]; }
  function spaceCats(s) { var r = []; s.groups.forEach(function (g) { g[1].forEach(function (id) { var c = cat(id); if (c && canSee(c)) r.push(c); }); }); return r; }
  function groupsHtml(groups) {
    var h = "";
    groups.forEach(function (g) {
      var cs = g[1].map(cat).filter(function (c) { return c && canSee(c); }), links = g[3] || [];
      var soon = (g[2] || []).concat(g[1].map(cat).filter(function (c) { return c && c.draft && !canSee(c) && !(c.store && !isStore()); }).map(function (c) { return [c.id, c.title]; }));
      if (!cs.length && !soon.length && !links.length) return;
      h += '<div class="group"><h2>' + esc(g[0]) + '</h2><div class="grid">' + cs.map(tile).join("") + links.map(function (l) { return '<a class="tile" href="' + l[0] + '"><span class="ic">' + ic(l[1], 24) + "</span><b>" + esc(l[2]) + '</b><span class="meta">' + esc(l[3]) + '</span><div class="bar"><i style="width:0"></i></div><span class="meta go">Відкрити</span></a>'; }).join("") + soon.map(function (s) { return '<div class="tile soon"><span class="ic">' + cic(s[0], 24) + "</span><b>" + esc(s[1]) + '</b><span class="meta">Скоро</span></div>'; }).join("") + "</div></div>";
    });
    return h;
  }
  function viewSpace(id) {
    if (id === "sales") id = isCC() && !isStore() ? "cc" : "shop";
    if (SPACE_ALIAS[id]) id = SPACE_ALIAS[id];
    var s = SPACES.filter(function (x) { return x.id === id; })[0]; if (!s) return viewHome();
    if (id !== "learn") LAST_SPACE = id;
    var h = '<div class="hello"><p class="eyebrow">Розділ</p><h1>' + esc(s.title) + '</h1><p class="sub">' + esc(s.sub) + "</p></div>";
    h += groupsHtml(s.groups);
    if (id === "lead") { var LT = (JB.TRAIN || []).filter(function (t) { return t.lead; }), trd = load("jb_train", {}), ld = LT.filter(function (t) { return trd[t.id] != null; }).length;
      h += '<div class="group"><h2>Практика</h2><div class="grid"><a class="tile" href="#/train/lead"><span class="ic">' + ic("chat", 24) + '</span><b>Тренажер керівника</b><span class="meta">' + LT.length + ' управлінських ситуацій</span><div class="bar"><i style="width:' + (LT.length ? Math.round(ld / LT.length * 100) : 0) + '%"></i></div><span class="meta' + (ld ? "" : " go") + '">' + (ld ? "Пройдено " + ld + " з " + LT.length : "Почати") + '</span></a><a class="tile" href="#/c/mg-money/calc"><span class="ic">' + ic("chart", 24) + '</span><b>Калькулятор продажів</b><span class="meta">ТО = Тр × КОП × СрЧ: що дасть +5% до кожного</span><div class="bar"><i style="width:0"></i></div><span class="meta go">Порахувати</span></a></div></div>'; }
    if (id === "shop" || id === "cc") h += '<div class="group"><h2>Практика</h2><div class="grid">' + practiceTiles() + "</div></div>";
    if (id === "learn") {
      var used = {}; s.groups.forEach(function (g) { g[1].forEach(function (x) { used[x] = 1; }); });
      SPACES.forEach(function (o) { o.groups.forEach(function (g) { g[1].forEach(function (x) { used[x] = 1; }); }); });
      var rest = VCATS().filter(function (c) { return !used[c.id]; });
      if (rest.length) h += groupsHtml([["Інше", rest.map(function (c) { return c.id; })]]);
    }
    shell(s.title, true, h);
  }
  function examPassed(c) { var r = results[bestKey(c.id, "exam")]; return r != null && r >= (CFG.PASS_PERCENT || 80); }
  function tile(c) {
    var p = catProgress(c);
    return '<a class="tile" href="#/c/' + c.id + '"><span class="ic">' + cic(c.id, 24) + "</span><b>" + esc(c.title) + '</b><span class="meta">' + uroky(c.lessons.length) + (c.draft ? ' · <span class="draft">Чернетка</span>' : "") + "</span>" + '<div class="bar"><i style="width:' + p + '%"></i></div><span class="meta' + (p ? "" : " go") + '">' + (p ? (examPassed(c) ? "Іспит складено" : "Пройдено " + p + "%") : "Почати") + "</span></a>";
  }
  function practiceTiles() {
    var tr = load("jb_train", {}), T = (JB.TRAIN || []).filter(function (t) { return !t.lead && (!t.store || isStore()); }), td = T.filter(function (x) { return tr[x.id] != null; }).length, due = dueKeys().length;
    return '<a class="tile" href="#/train"><span class="ic">' + ic("chat", 24) + '</span><b>Тренажер діалогів</b><span class="meta">' + T.length + " ситуацій з клієнтом</span>" + '<div class="bar"><i style="width:' + (T.length ? Math.round(td / T.length * 100) : 0) + '%"></i></div><span class="meta' + (td ? "" : " go") + '">' + (td ? "Пройдено " + td + " з " + T.length : "Почати") + "</span></a>" +
      '<a class="tile" href="#/review"><span class="ic">' + ic("target", 24) + '</span><b>Повторення</b><span class="meta">' + (due ? due + " питань чекають" : "3 питання дня") + '</span><div class="bar"><i style="width:0"></i></div><span class="meta go">1–2 хв</span></a>' +
      '<a class="tile" href="#/onboard"><span class="ic">' + ic("check", 24) + '</span><b>План новачка</b><span class="meta">Перший день і тиждень, чек-лист наставника</span><div class="bar"><i style="width:' + onbPct() + '%"></i></div><span class="meta' + (onbPct() ? "" : " go") + '">' + (onbPct() ? "Виконано " + onbPct() + "%" : "Відкрити") + "</span></a>";
  }
  function totals(cs) { var done = 0, total = 0; cs.forEach(function (c) { c.lessons.forEach(function (l) { total++; if (passed(c.id, l.id)) done++; }); }); return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0 }; }
  function tema(n) { return n + " " + (n % 10 === 1 && n % 100 !== 11 ? "тема" : [2, 3, 4].indexOf(n % 10) >= 0 && [12, 13, 14].indexOf(n % 100) < 0 ? "теми" : "тем"); }
  function viewHome() {
    var T = totals(VCATS()), fresh = T.done < 5 && !isLead();
    var h = (user.checker || isLead() ? '<a class="chk-big" href="#/st/new">' + ic("check", 22) + '<span>Чек-лист керівника</span>' + ic("next", 20) + "</a>" : "") + '<div class="hello"><p class="eyebrow">' + new Date().toLocaleDateString("uk-UA", { weekday: "long", day: "numeric", month: "long" }) + "</p><h1>Привіт, " + esc(user.first) + '</h1><p class="sub">' + (fresh ? "Почни з плану новачка: перший день займе близько години." : "Вчись між клієнтами, повертайся як до шпаргалки, складай іспити.") + "</p></div>";
    h += '<div class="search">' + ic("search", 20) + '<input id="sq" type="search" aria-label="Пошук" placeholder="Пошук: «котел», «розстрочка», «DELTA 3»" autocomplete="off"></div>';
    var last = load("jb_last", null), lc = last && cat(last.c), ll = lc && canSee(lc) && lc.lessons.filter(function (l) { return l.id === last.l; })[0];
    if (fresh && !ll) h += '<a class="hero-card" href="#/onboard"><span class="t"><small>Старт · близько 60 хвилин</small><b>Перший день у JustBuy</b></span><span class="go">' + ic("next", 22) + "</span></a>";
    else if (ll) h += '<a class="hero-card" href="#/c/' + lc.id + "/l/" + ll.id + '"><span class="t"><small>Продовжити · ' + esc(lc.title) + "</small><b>" + esc(noEmoji(ll.title)) + '</b></span><span class="go">' + ic("next", 22) + "</span></a>";
    var due = dueKeys().length, dd = load("jb_daily", "") === String(dayN());
    h += '<a class="daily" href="#/review"><span class="ic">' + ic("target", 22) + '</span><span class="t"><b>' + (due ? "Повторення: " + due + " " + (due === 1 ? "питання" : due < 5 ? "питання" : "питань") : dd ? "Питання дня пройдено" : "3 питання дня") + "</b><span>" + (due ? "Питання, де ти помилявся. Повтори, щоб не забути" : dd ? "Завтра будуть нові. Можна пройти ще раз" : "1 хвилина, щоб тримати знання свіжими") + '</span></span><span class="chev">' + ic("next", 18) + "</span></a>";
    h += mustCard() + chalCard() + shopCard(gstate());
    h += levelCard(gstate());
    if (isLead()) h += '<a class="space lead" href="#/team"><span class="ic">' + ic("chart", 26) + '</span><span class="t"><b>Команда</b><span>Хто як навчається, найважчі питання, KPI і що оновити в контенті</span><small>Для керівника</small></span><span class="chev">' + ic("next", 20) + "</span></a>";
    var path = ["pravyla", "basics", "posluhy", "sales"].map(cat).filter(Boolean), curSet = false, pathT = totals(path);
    var pathHtml = '<div class="group"><h2>Твій шлях новачка' + (pathT.pct ? ' <span class="pct">' + pathT.pct + "%</span>" : "") + '</h2><p class="sub">Іди по черзі: спершу правила, потім як продавати. Товари вивчаєш після цього.</p><div class="path">';
    path.forEach(function (c, i) {
      var p = catProgress(c), ok = examPassed(c) || p === 100, cls = ok ? " done" : !curSet ? " cur" : "";
      if (!ok && !curSet) curSet = true;
      pathHtml += '<a class="step' + cls + '" href="#/c/' + c.id + '"><span class="n">' + (ok ? ic("check", 16) : i + 1) + "</span><b>" + esc(c.title) + "</b><span>" + (ok ? "Готово" : (["День 1", "День 1–2", "Тиждень 1", "Тиждень 1"][i] || "") + " · " + (p ? "пройдено " + p + "%" : uroky(c.lessons.length))) + '</span><div class="bar"><i style="width:' + p + '%"></i></div></a>';
    });
    pathHtml += "</div></div>";
    var pathDone = path.every(function (c) { return examPassed(c) || catProgress(c) === 100; });
    if (!pathDone) h += pathHtml;
    h += newsHtml();
    h += '<div class="group"><h2>Розділи</h2><div class="spaces">';
    if (user.checker) h += '<a class="space st-space" href="#/st"><span class="ic">' + ic("check", 26) + '</span><span class="t"><b>Стандарти</b><span>Чек-листи керівника: перевірка продавців і магазину, прогрес</span><small>' + (STD.lists || []).length + ' чек-листи</small></span><span class="chev">' + ic("next", 20) + "</span></a>";
    SPACES.slice().sort(function (x, y) { return (mySpace(y) ? 1 : 0) - (mySpace(x) ? 1 : 0); }).forEach(function (s) {
      if (!spaceVisible(s)) return; var cs = spaceCats(s); if (!cs.length && !s.who) return;
      var st = totals(cs);
      h += '<a class="space" href="#/s/' + s.id + '"><span class="ic">' + ic(s.icon, 26) + '</span><span class="t"><b>' + esc(s.title) + "</b><span>" + esc(s.sub) + '</span><small>' + (mySpace(s) ? "Твій відділ · " : "") + (st.pct ? "Пройдено " + st.pct + "% · " : "") + (cs.length ? tema(cs.length) : "Наповнюється") + '</small>' + (st.pct ? '<div class="bar"><i style="width:' + st.pct + '%"></i></div>' : "") + '</span><span class="chev">' + ic("next", 20) + "</span></a>";
    });
    SOON_SPACES.forEach(function (s) { h += '<div class="space soon"><span class="ic">' + ic(s.icon, 26) + '</span><span class="t"><b>' + esc(s.title) + "</b><span>" + esc(s.sub) + "</span><small>Скоро</small></span></div>"; });
    h += "</div></div>";
    if (pathDone) h += pathHtml;
    shell("", false, h);
    var sq = document.getElementById("sq");
    sq.onkeydown = function (e) { if (e.key === "Enter" && sq.value.trim()) go("#/search/" + encodeURIComponent(sq.value.trim())); };
  }

  function uroky(n) { var m10 = n % 10, m100 = n % 100; return n + (m10 === 1 && m100 !== 11 ? " урок" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? " уроки" : " уроків"); }

  /* ---------- category ---------- */
  var TABS = [["learn", "Уроки"], ["cheat", "Швидкі відповіді"], ["sku", "Моделі"], ["calc", "Калькулятор"], ["obj", "Заперечення"], ["dict", "Словник"], ["exam", "Іспит"]];
  function tabs(c, on) {
    return '<div class="tabs" role="navigation" aria-label="Розділи теми">' + TABS.filter(function (t) { return (t[0] !== "calc" || c.id === "stations" || c.id === "generators" || c.id === "mg-money") && (t[0] !== "sku" || (c.sku && c.sku.length)) && (t[0] !== "cheat" || (c.cheats && c.cheats.length)) && (t[0] !== "obj" || (c.objections && c.objections.length)); }).map(function (t) {
      return '<button class="tab' + (t[0] === on ? " on" : "") + '"' + (t[0] === on ? ' aria-current="page"' : "") + ' onclick="location.hash=\'#/c/' + c.id + "/" + t[0] + '\'">' + t[1] + "</button>";
    }).join("") + "</div>";
  }

  function viewLearn(c) {
    var sp = spaceOf(c.id);
    var p = catProgress(c);
    var h = tabs(c, "learn") + '<p class="eyebrow" style="margin-top:24px"><a href="#/s/' + sp.id + '" style="color:inherit">' + esc(sp.title) + "</a></p><h1 style=\"margin-top:0\">" + esc(c.title) + '</h1>' + (c.draft ? '<p><span class="draft">Чернетка · в розробці</span></p>' : "") + '<p class="sub">' + esc(c.intro) + "</p>";
    h += '<div class="qa">' + (c.cheats && c.cheats.length ? '<a class="qa-b" href="#/c/' + c.id + '/cheat">' + ic("chat", 18) + "<span><b>Швидкі відповіді</b>" + c.cheats.length + " коротких відповідей клієнту</span></a>" : "") +
      (c.sku && c.sku.length > 1 ? '<a class="qa-b" href="#/c/' + c.id + '/cmp">' + ic("scale", 18) + "<span><b>Порівняти моделі</b>Дві моделі поруч</span></a>" : "") +
      (c.id === "stations" || c.id === "generators" ? '<a class="qa-b" href="#/c/' + c.id + '/calc">' + ic("target", 18) + "<span><b>Калькулятор</b>Підбір під прилади клієнта</span></a>" : "") +
      (c.objections && c.objections.length ? '<a class="qa-b" href="#/c/' + c.id + '/obj">' + ic("alert", 18) + "<span><b>Заперечення</b>" + c.objections.length + " готових відповідей</span></a>" : "") + "</div>";
    var mins = c.lessons.reduce(function (a, l) { return a + (l.minutes || 0); }, 0);
    h += '<div class="prog"><span>' + (p ? "Пройдено " + p + "%" : uroky(c.lessons.length) + " · близько " + Math.round(mins / 5) * 5 + " хв") + '</span><div class="bar"><i style="width:' + p + '%"></i></div></div>';
    h += '<div class="list">';
    c.lessons.forEach(function (l) {
      var r = results[bestKey(c.id, l.id)];
      var b = r == null ? "" : (r >= (CFG.PASS_PERCENT || 80) ? '<span class="badge ok">' + r + "%</span>" : '<span class="badge">' + r + "%</span>");
      h += '<button class="row" onclick="location.hash=\'#/c/' + c.id + "/l/" + l.id + '\'"><span class="t"><b>' + esc(noEmoji(l.title)) + "</b><span>" + l.minutes + " хв · тест " + l.quiz.length + " питань</span></span>" + b + '<span class="chev">' + ic("next", 18) + "</span></button>";
    });
    h += "</div>";
    h += '<a class="btn dark" href="#/c/' + c.id + '/exam">' + (examPassed(c) ? "Перескласти іспит" : "Скласти іспит розділу") + "</a>" + (examPassed(c) ? ' <a class="btn ghost" href="#/cert/' + c.id + '">' + ic("award", 18) + " Мій сертифікат</a>" : "") + '<p class="sub" style="font-size:13px;margin-top:24px">Оновлено ' + esc(c.updated) + "</p>";
    shell(c.title, true, h);
  }

  var HN = 0;
  function renderBlocks(blocks, c) {
    return blocks.map(function (b) {
      switch (b.t) {
        case "p": return "<p>" + b.v + "</p>";
        case "h": return '<h3 id="h' + (HN++) + '">' + noEmoji(b.v) + "</h3>";
        case "list": {
          var bold = b.v.filter(function (x) { return /^<b>/.test(x); }).length;
          if (b.v.length >= 3) {
            var numbered = b.v.every(function (x) { return /^<b>\s*\d+[.)]/.test(x); });
            return '<div class="vl' + (numbered ? " num" : "") + '">' + b.v.map(function (x, i) {
              var m = /^<b>([\s\S]*?)<\/b>\s*[:.,–—-]?\s*([\s\S]*)$/.exec(x), hd = m ? m[1].replace(/^\s*\d+[.)]\s*/, "") : "", rest = m ? m[2] : x;
              return '<div class="vi"><span class="vn">' + (numbered ? i + 1 : ic("check", 14)) + '</span><div>' + (hd ? "<b>" + hd + "</b>" : "") + (rest ? "<span>" + rest.charAt(0).toUpperCase() + rest.slice(1) + "</span>" : "") + "</div></div>";
            }).join("") + "</div>";
          }
          return "<ul>" + b.v.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
        }
        case "tip": return '<div class="note tip">' + b.v + "</div>";
        case "warn": return '<div class="note warn">' + b.v + "</div>";
        case "example": return '<div class="note ex">' + b.v + "</div>";
        case "law": return '<blockquote class="law">' + esc(b.v) + "</blockquote>";
        case "formula": return '<div class="formula">' + b.v + "</div>";
        case "case": return '<div class="case"><b>' + noEmoji(b.title) + "</b>" + b.v + "</div>";
        case "template": return '<div class="tpl"><button class="copy" data-copy="' + esc(b.v) + '">' + ic("copy", 16) + "Копіювати</button>" + esc(b.v) + "</div>";
        case "table": return '<div class="tbl"><table><thead><tr>' + b.head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" + b.rows.map(function (r) { return "<tr>" + r.map(function (x, k) { return '<td data-label="' + esc(strip(b.head[k] || "")) + '">' + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
        case "shot": return '<figure class="fig shot"><img src="' + esc(b.src) + '" alt="' + esc(b.cap || "Скріншот") + '" loading="lazy"><figcaption>' + esc(b.cap || "") + "</figcaption></figure>";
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
    shell(l.title, true, h + '<div class="readbar"><i id="rbi"></i></div>');
    var rbi = document.getElementById("rbi");
    window.onscroll = function () { if (!document.body.contains(rbi)) { window.onscroll = null; return; } var d = document.documentElement, m = d.scrollHeight - d.clientHeight; rbi.style.width = (m > 0 ? Math.min(100, Math.round(window.scrollY / m * 100)) : 100) + "%"; };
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
  function runQuiz(c, testId, title, questions, review) {
    var qs = (review ? questions : shuffle(questions)).map(function (q) {
      var idx = shuffle(q.a.map(function (_, j) { return j; }));
      return { q: q.q, a: idx.map(function (j) { return q.a[j]; }), c: idx.indexOf(q.c), why: q.why, k: qkey(q._c || c.id, q), from: q._from };
    }), i = 0, right = 0, answered = false, wrong = [];
    function head() { return c ? tabs(c, testId === "exam" ? "exam" : "learn") : ""; }
    function draw() {
      var q = qs[i];
      var h = head() + "<h1>" + esc(title) + '</h1><div class="card"><div class="progress">Питання ' + (i + 1) + " з " + qs.length + (q.from ? " · " + esc(q.from) : "") + '</div><div class="qbar"><i style="width:' + Math.round(i / qs.length * 100) + '%"></i></div><div class="q">' + esc(q.q) + "</div>";
      q.a.forEach(function (a, k) { h += '<button class="opt" data-k="' + k + '">' + esc(a) + "</button>"; });
      h += '<div id="wh"></div></div>';
      shell(title, true, h);
      answered = false;
      $app.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          if (answered) return; answered = true;
          var k = +b.getAttribute("data-k");
          $app.querySelectorAll(".opt").forEach(function (o) { var ok = +o.getAttribute("data-k") === q.c; if (ok) o.classList.add("right"); });
          if (k === q.c) right++; else { b.classList.add("wrong"); wrong.push(q); }
          srsMark(q.k, k === q.c);
          var last = i === qs.length - 1;
          document.getElementById("wh").innerHTML = '<div class="why">' + (k === q.c ? '<b class="ok">Правильно.</b> ' : '<b class="no">Не зовсім.</b> ') + esc(q.why) + '</div><button class="btn block" id="nx">' + (last ? "Результат" : "Далі") + "</button>";
          document.getElementById("nx").onclick = function () { if (last) finish(); else { i++; draw(); } };
        };
      });
    }
    function finish() {
      var g0 = gsnap();
      markActive();
      var pct = Math.round(right / qs.length * 100);
      if (review) {
        if (load("jb_daily", "") !== String(dayN())) { save("jb_revn", load("jb_revn", 0) + 1); logAct("r"); }
        save("jb_daily", String(dayN()));
        var hr = "<h1>" + esc(title) + '</h1><div class="card" style="text-align:center"><div class="score">' + right + " / " + qs.length + "</div><p>" + (wrong.length ? "Питання з помилками повернуться завтра. Так знання закріплюються." : "Усе правильно. Наступне повторення через кілька днів.") + "</p></div>";
        if (wrong.length) hr += '<h2>Перечитай</h2><div class="list">' + wrong.map(function (q) { var x = qmap()[q.k]; return x ? '<a class="row" href="#/c/' + x.c.id + "/l/" + x.l.id + '"><span class="t"><b>' + esc(noEmoji(x.l.title)) + "</b><span>" + esc(x.c.title) + '</span></span><span class="chev">' + ic("next", 18) + "</span></a>" : ""; }).join("") + "</div>";
        hr += '<div class="btns">' + (dueKeys().length ? '<a class="btn" href="#/review">Ще повторення</a>' : "") + '<a class="btn ghost" href="#/">На головну</a></div>';
        shell(title, true, hr); celebrate(g0); return;
      }
      var pass = pct >= (CFG.PASS_PERCENT || 80);
      var k = bestKey(c.id, testId);
      var wasPass = results[k] != null && results[k] >= (CFG.PASS_PERCENT || 80);
      if (results[k] == null || pct > results[k]) { results[k] = pct; save(LS_RES, results); }
      if (pct >= (CFG.PASS_PERCENT || 80) && !wasPass) logAct(testId === "exam" ? "e" : "l");
      var h = tabs(c, testId === "exam" ? "exam" : "learn") + "<h1>" + esc(title) + '</h1><div class="card" style="text-align:center"><div class="score">' + pct + '%</div><p>' + right + " з " + qs.length + " правильно</p><p><b>" + (pass ? "Тему зараховано" : "Ще раз: для заліку потрібно " + (CFG.PASS_PERCENT || 80) + "%") + '</b></p><p class="sub" id="sv">' + (CFG.API_URL ? "Зберігаю результат…" : "Демо-режим: результат збережено на цьому пристрої") + "</p></div>";
      var li = -1; c.lessons.forEach(function (l, n) { if (l.id === testId) li = n; });
      var nxt = li >= 0 ? c.lessons[li + 1] : null;
      h += '<div class="btns">' + (pass && nxt ? '<a class="btn" href="#/c/' + c.id + "/l/" + nxt.id + '">Далі: ' + esc(nxt.title) + "</a>" : "") + (pass && li >= 0 && !nxt ? '<a class="btn" href="#/c/' + c.id + '/exam">Скласти іспит розділу</a>' : "") + '<button class="btn' + (pass ? " ghost" : "") + '" id="rt">Пройти ще раз</button><a class="btn ghost" href="#/c/' + c.id + '">До уроків</a></div>';
      if (pass && testId === "exam") h = h.replace('<div class="btns">', '<div class="btns"><a class="btn" href="#/cert/' + c.id + '">' + ic("award", 18) + ' Отримати сертифікат</a>');
      shell(title, true, h); if (pass) celebrate(g0);
      document.getElementById("rt").onclick = function () { runQuiz(c, testId, title, questions); };
      if (CFG.API_URL) {
        api({ action: "result", id: user.id, pin: user.pin, cat: c.id, catTitle: c.title, test: testId, testTitle: title, score: right, max: qs.length, pct: pct, wrong: wrong.slice(0, 6).map(function (q) { return q.k + "~" + q.q.slice(0, 70); }).join("\n") })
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
    var h = tabs(c, "sku") + '<h1>Моделі</h1><p class="sub">Порядок за популярністю на Hotline; «Асортимент JB» означає модель, якої немає в топі Hotline, але вона є в нас. Усі моделі є на justbuy.com.ua. Ціну й наявність дивись на сайті.</p>';
    h += '<div class="chips">' + segs.map(function (s) { return '<button class="chip' + (skuFilter === s[0] ? " on" : "") + '" data-f="' + s[0] + '">' + s[1] + "</button>"; }).join("") + "</div>";
    if (c.sku.length > 1) h += '<a class="btn ghost" href="#/c/' + c.id + '/cmp" style="margin-top:4px">' + ic("scale", 18) + " Порівняти дві моделі</a>";
    h += '<div class="list">';
    list.forEach(function (s) {
      h += '<button class="row sku" onclick="location.hash=\'#/c/' + c.id + "/s/" + s.id + '\'"><img loading="lazy" src="' + esc(s.img) + '" alt=""><span class="t"><span class="rank">' + (s.rank ? '#' + s.rank : 'Асортимент JB ·') + (c.segments ? " " + esc(segLabel(c, s)) : "") + "</span><b>" + esc(s.name) + "</b><span>" + esc(skuLine(s)) + "</span></span></button>";
    });
    h += "</div>";
    shell("Топ SKU", true, h);
    $app.querySelectorAll("[data-f]").forEach(function (b) { b.onclick = function () { skuFilter = b.getAttribute("data-f"); viewSku(c); }; });
  }
  function yn(v) { return v === true ? "є" : v === false ? "немає" : "уточнюй"; }
  function specRows(s) {
    if (s.facts) return s.facts;
    var p = s.spec || {};
    if (p.nom != null) return [["Потужність", String(p.nom).replace(".", ",") + " / " + String(p.max).replace(".", ",") + " кВт"], ["Тип", (p.inv ? "Інверторний" : "Класичний")], ["Пальне", p.fuel], ["Фази", String(p.ph || 1)], ["Шум", p.db ? p.db + " дБ" : "—"], ["Вага", p.kg ? String(p.kg).replace(".", ",") + " кг" : "—"]];
    return [["Ємність", fmt(p.cap) + " Вт·год"], ["Потужність", fmt(p.power) + " Вт"], ["Пік", p.peak ? fmt(p.peak) + " Вт" : "—"], ["Вага", String(p.kg).replace(".", ",") + " кг"], ["Розетки 230 В", String(p.ac)], ["USB-C / USB-A", p.usbc + " / " + p.usba], ["Зарядка від мережі", String(p.charge)], ["Сонячний вхід", p.solar ? p.solar + " Вт" : "—"], ["Цикли", String(p.cycles || "—")], ["ДБЖ", yn(p.ups)], ["Дод. батарея", yn(p.expand)], ["Роутер 15 Вт", "≈ " + fmt(p.cap * 0.85 / 15) + " год"]];
  }
  var CMP = {};
  function viewCmp(c) {
    var L = c.sku; if (!L || L.length < 2) return viewSku(c);
    var st = CMP[c.id] || (CMP[c.id] = { a: L[0].id, b: L[1].id });
    var A = L.filter(function (x) { return x.id === st.a; })[0] || L[0], B = L.filter(function (x) { return x.id === st.b; })[0] || L[1];
    function sel(k, cur) { return '<select data-k="' + k + '" aria-label="Модель ' + (k === "a" ? 1 : 2) + '">' + L.map(function (s) { return '<option value="' + esc(s.id) + '"' + (s.id === cur.id ? " selected" : "") + ">" + esc(s.name) + "</option>"; }).join("") + "</select>"; }
    var ra = specRows(A), rb = specRows(B), labels = [];
    ra.concat(rb).forEach(function (r) { if (labels.indexOf(r[0]) < 0) labels.push(r[0]); });
    function val(rows, l) { var r = rows.filter(function (x) { return x[0] === l; })[0]; return r ? r[1] : "—"; }
    var h = tabs(c, "sku") + '<h1>Порівняння</h1><p class="sub">Обери дві моделі: різниця підсвічена.</p><div class="cmp-sel">' + sel("a", A) + sel("b", B) + "</div>";
    h += '<div class="cmp"><div class="cmp-h"><span></span><a href="#/c/' + c.id + "/s/" + A.id + '"><img src="' + esc(A.img) + '" alt=""><b>' + esc(A.name) + '</b></a><a href="#/c/' + c.id + "/s/" + B.id + '"><img src="' + esc(B.img) + '" alt=""><b>' + esc(B.name) + "</b></a></div>";
    labels.forEach(function (l) { var x = val(ra, l), y = val(rb, l); h += '<div class="cmp-r' + (x !== y ? " diff" : "") + '"><span>' + esc(l) + "</span><b>" + esc(x) + "</b><b>" + esc(y) + "</b></div>"; });
    function blk(t, fa, fb) { h += '<div class="cmp-r txt"><span>' + t + "</span><div>" + fa + "</div><div>" + fb + "</div></div>"; }
    blk("Кому", esc(A.who), esc(B.who));
    blk("Аргументи", (A.args || []).slice(0, 3).map(esc).join("<br>"), (B.args || []).slice(0, 3).map(esc).join("<br>"));
    blk("Будь чесним", (A.care || []).slice(0, 2).map(esc).join("<br>"), (B.care || []).slice(0, 2).map(esc).join("<br>"));
    h += '</div><div class="btns"><a class="btn ghost" target="_blank" rel="noopener" href="' + esc(A.url) + '">Ціна: ' + esc(A.name) + ' ↗</a><a class="btn ghost" target="_blank" rel="noopener" href="' + esc(B.url) + '">Ціна: ' + esc(B.name) + " ↗</a></div>";
    h += '<div class="note tip">Клієнту пояснюй різницю через його потребу: «вам важливо …, тому ця, бо …». Не перелічуй усі цифри.</div>';
    shell("Порівняння", true, h);
    $app.querySelectorAll("select[data-k]").forEach(function (x) { x.onchange = function () { st[x.getAttribute("data-k")] = x.value; viewCmp(c); }; });
  }
  function viewSkuOne(c, id) {
    var s = c.sku.filter(function (x) { return x.id === id; })[0]; if (!s) return go("#/c/" + c.id + "/sku");
    var p = s.spec || {};
    var h = tabs(c, "sku") + '<div class="card"><div class="hero"><img src="' + esc(s.img) + '" alt=""><div><span class="rank">' + (s.rank ? '#' + s.rank + " на Hotline" : "Асортимент JB") + (c.segments ? " · " + esc(segLabel(c, s)) : "") + "</span><h1 style=\"margin:4px 0\">" + esc(s.name) + '</h1><span class="sub">Код ' + esc(s.code) + "</span></div></div>";
    h += '<div class="specs">' + specRows(s).map(function (f) { return "<div><span>" + esc(f[0]) + "</span><b>" + esc(f[1]) + "</b></div>"; }).join("") + "</div>";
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
    if (c.id === "mg-money") return viewSalesCalc(c);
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
    var h = tabs(c, "cheat") + '<h1>Швидкі відповіді</h1><p class="sub">Коли клієнт поруч або на лінії: знайди питання і відповідай.</p><div class="search" style="margin:0 0 8px"><input id="cq" type="search" placeholder="Що питає клієнт?" aria-label="Пошук у швидких відповідях"></div><div id="cl"></div>';
    shell("Швидкі відповіді", true, h);
    function draw(q) {
      q = norm(q || "");
      var L = c.cheats.filter(function (x) { return !q || norm(x.q + " " + x.a).indexOf(q) >= 0; });
      document.getElementById("cl").innerHTML = L.map(function (x) { return '<div class="card qa-card"><b>' + esc(x.q) + "</b><p>" + esc(x.a) + "</p></div>"; }).join("") || '<div class="empty">Нічого не знайшов. Спробуй загальний пошук</div>';
      annotate(document.getElementById("cl"), c);
    }
    document.getElementById("cq").oninput = function () { draw(this.value); };
    draw("");
  }
  function viewObj(c) {
    var h = tabs(c, "obj") + '<h1>Робота із запереченнями</h1><p class="sub">Спершу вислухай і уточни, що саме зупиняє. Потім відповідай.</p>';
    c.objections.forEach(function (o) { h += '<details class="obj"><summary>«' + esc(o.o) + '»</summary><ul>' + o.a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>"; });
    shell("Заперечення", true, h);
  }
  function examSet(c) {
    if (c.examPerLesson) { var out = []; c.lessons.forEach(function (l) { out = out.concat(shuffle(l.quiz.slice()).slice(0, c.examPerLesson)); }); return shuffle(out); }
    var all = []; c.lessons.forEach(function (l) { all = all.concat(l.quiz); });
    return shuffle(all).slice(0, CFG.EXAM_SIZE || 12);
  }
  function examN(c) { if (c.examPerLesson) return c.lessons.length * c.examPerLesson; var n = 0; c.lessons.forEach(function (l) { n += l.quiz.length; }); return Math.min(CFG.EXAM_SIZE || 12, n); }
  function viewExam(c) {
    var r = results[bestKey(c.id, "exam")];
    var h = tabs(c, "exam") + '<h1>Іспит: ' + esc(c.title) + '</h1><div class="card"><p>' + examN(c) + (c.examPerLesson ? " питань-ситуацій, по " + c.examPerLesson + " з кожного уроку" : " випадкових питань з усіх уроків") + ". Для заліку потрібно " + (CFG.PASS_PERCENT || 80) + "%.</p>" + (r != null ? "<p>Твій найкращий результат: <b>" + r + "%</b></p>" : "") + '<button class="btn block" id="ex">Почати іспит</button></div>';
    shell("Іспит", true, h);
    document.getElementById("ex").onclick = function () { runQuiz(c, "exam", "Іспит: " + c.title, examSet(c)); };
  }



  /* ---------- калькулятор формули продажів ---------- */
  var SC = load("jb_scalc", { tr: 500, chk: 100, to: 600000, units: 160, d: 5 });
  function viewSalesCalc(c) {
    function num(v) { return Math.round(v).toLocaleString("uk-UA"); }
    var h = tabs(c, "calc") + '<h1>Калькулятор продажів</h1><p class="sub">Введи цифри свого магазину за однаковий період (день, тиждень чи місяць). Калькулятор розкладе ТО на множники і покаже, що дасть покращення кожного.</p>';
    h += '<div class="card sc-in"><label>Трафік, людей<input type="number" min="0" id="sc-tr" value="' + SC.tr + '"></label><label>Кількість чеків<input type="number" min="0" id="sc-chk" value="' + SC.chk + '"></label><label>ТО, грн<input type="number" min="0" id="sc-to" value="' + SC.to + '"></label><label>Продано одиниць товару<input type="number" min="0" id="sc-un" value="' + SC.units + '"></label></div><div id="sc-out"></div>';
    shell("Калькулятор продажів", true, h);
    function draw() {
      var tr = +document.getElementById("sc-tr").value || 0, chk = +document.getElementById("sc-chk").value || 0, to = +document.getElementById("sc-to").value || 0, un = +document.getElementById("sc-un").value || 0;
      SC.tr = tr; SC.chk = chk; SC.to = to; SC.units = un; save("jb_scalc", SC);
      var kop = tr ? chk / tr : 0, sch = chk ? to / chk : 0, asp = un ? to / un : 0, upt = chk ? un / chk : 0, d = SC.d / 100;
      var o = '<div class="stats sc-k"><div><b>' + (kop * 100).toFixed(1).replace(".", ",") + "%</b>КОП</div><div><b>" + num(sch) + "</b>СрЧ, грн</div><div><b>" + num(asp) + "</b>ASP, грн</div><div><b>" + upt.toFixed(2).replace(".", ",") + "</b>товарів у чеку</div></div>";
      o += '<div class="card"><div class="sc-f">ТО = ' + num(tr) + " × " + (kop * 100).toFixed(1).replace(".", ",") + "% × " + num(sch) + " = <b>" + num(tr * kop * sch) + ' грн</b></div><h3>Що дасть покращення на <select id="sc-d">' + [3, 5, 10, 15, 20].map(function (x) { return '<option value="' + x + '"' + (x === SC.d ? " selected" : "") + ">+" + x + "%</option>"; }).join("") + "</select></h3>";
      var base = tr * kop * sch, rows = [["Трафік", base * d, "чистота і видимість, вільний вхід, карти і відгуки, повернення постійних"], ["КОП", base * d, "вітаємось першими, потреба, аналог або замовлення, пропозиція купити кожному, люди в пік"], ["Середній чек", base * d, "2–3 варіанти в різних цінах, кредит і оплата частинами, комплект і сервіси"], ["Усі три разом", base * (Math.pow(1 + d, 3) - 1), "множники перемножуються, тому ефект більший за суму"]];
      o += '<div class="tbl"><table><thead><tr><th>Якщо +' + SC.d + '% до</th><th>Приріст ТО</th><th>Як цього досягти</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><td data-label="Множник"><b>' + r[0] + '</b></td><td data-label="Приріст ТО">+' + num(r[1]) + " грн</td><td data-label=\"Як\">" + r[2] + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
      o += '<div class="note tip">Без лічильника відвідувачів трафік можна рахувати вручну тиждень: продавець у Welcome-зоні ставить позначку на кожного, хто зайшов.</div>';
      document.getElementById("sc-out").innerHTML = o;
      document.getElementById("sc-d").onchange = function () { SC.d = +this.value; draw(); };
    }
    $app.querySelectorAll(".sc-in input").forEach(function (i) { i.oninput = draw; });
    draw();
  }

  /* ---------- повторення ---------- */
  function viewReview() {
    var m = qmap(), keys = dueKeys(), daily = !keys.length;
    if (daily) keys = dailyQs();
    keys = keys.slice(0, daily ? 3 : 5);
    if (!keys.length) { shell("Повторення", true, '<h1>Повторення</h1><div class="empty">Поки немає питань. Пройди кілька уроків.</div>'); return; }
    var qs = keys.map(function (k) { var x = m[k]; var q = Object.assign({}, x.q); q._c = x.c.id; q._from = x.c.title; return q; });
    runQuiz(null, "review", daily ? "3 питання дня" : "Повторення", qs, true);
  }

  /* ---------- план новачка ---------- */
  var ONB = [
    { d: "День 1 · близько 60 хв", t: "Як ми працюємо", items: [["basics", "bs-process"], ["basics", "bs-contact"], ["basics", "bs-needs"], ["basics", "bs-queue"], ["pravyla", "bs-dress"], ["sales", "sl-open"], ["train", "t-contact"]] },
    { d: "День 2 · 30 хв", t: "Презентація і закриття", items: [["basics", "bs-presentation"], ["basics", "bs-addon"], ["basics", "bs-close"], ["train", "t-look"]] },
    { d: "День 3 · 30 хв", t: "Заперечення і сервіси", items: [["sales", "sl-objections"], ["sales", "sl-svc-obj"], ["train", "t-expensive"], ["train", "t-service"], ["train", "t-cheaper"]] },
    { d: "День 4 · 25 хв", t: "Зал, гарантія і закон", items: [["basics", "bs-hall"], ["basics", "bs-services"], ["zpp", "zpp-cheat"], ["train", "t-return"]] },
    { d: "День 5 · 25 хв", t: "Смартфони і подарунки", items: [["phones", "pn-basics"], ["phones", "pn-select"], ["phones", "pn-upsell"], ["train", "t-gift"]] },
    { d: "День 6 · 25 хв", t: "Зарядні станції", items: [["stations", "st-basics"], ["stations", "st-calc"], ["stations", "st-select"], ["train", "t-nostock"]] },
    { d: "День 7 · 30 хв", t: "Кол-центр і атестація", items: [["basics", "bs-call"], ["train", "t-call"], ["exam", "basics"], ["exam", "sales"]] }
  ];
  var MENTOR = [
    ["m1", "Привітався першим корпоративною фразою «Вітаємо в JustBuy!» і відкритим питанням"],
    ["m2", "Виявив потребу 3–5 відкритими питаннями, без питання про бюджет"],
    ["m3", "Показав 2–3 моделі в різних цінах, почав з оптимальної"],
    ["m4", "Запропонував аксесуари і сервіс, спокійно відпрацював «ні»"],
    ["m5", "Запропонував купити і підсумував комплект"],
    ["m6", "Працює в черзі за правилами, у Welcome-зоні без телефона"],
    ["m7", "Немає товару: запропонував аналог або замовлення на сайті"],
    ["m8", "Пояснив клієнту правила обміну і гарантії без помилок"],
    ["m9", "Провів 2 розмови телефоном або в чаті за стандартом"],
    ["m10", "Самостійно провів продаж від привітання до оплати"]
  ];
  var ONB_CALL = [
    { d: "День 1 · близько 60 хв", t: "Як ми працюємо з клієнтом на лінії", items: [["basics", "bs-process"], ["basics", "bs-contact"], ["basics", "bs-needs"], ["basics", "bs-call"], ["basics", "bs-online"], ["sales", "sl-open"], ["train", "t-call"]] },
    { d: "День 2 · 30 хв", t: "Пропозиція, закриття, обзвін", items: [["basics", "bs-presentation"], ["basics", "bs-addon"], ["basics", "bs-close"], ["basics", "bs-remind"], ["train", "t-chat"]] },
    { d: "День 3 · 30 хв", t: "Заперечення і сервіси", items: [["sales", "sl-objections"], ["sales", "sl-svc-obj"], ["train", "t-expensive"], ["train", "t-service"]] },
    { d: "День 4 · 30 хв", t: "Закон, повернення, дані клієнта", items: [["basics", "bs-services"], ["zpp", "zpp-cheat"], ["zpp", "zpp-13"], ["basics", "bs-privacy"], ["basics", "bs-complaint"], ["train", "t-complaint"]] },
    { d: "День 5 · 20 хв", t: "Смартфони", items: [["phones", "pn-basics"], ["phones", "pn-select"], ["phones", "pn-remote"]] },
    { d: "День 6 · 25 хв", t: "Зарядні станції", items: [["stations", "st-basics"], ["stations", "st-calc"], ["stations", "st-remote"], ["train", "t-nostock"]] },
    { d: "День 7 · 30 хв", t: "Атестація", items: [["exam", "basics"], ["exam", "sales"]] }
  ];
  var MENTOR_CALL = [
    ["c1", "Відповідає корпоративною фразою «Вітаємо в JustBuy, мене звати …»"],
    ["c2", "Виявляє потребу 2–3 питаннями, не надсилає каталог у відповідь"],
    ["c3", "Надсилає 2–3 варіанти посиланнями з поясненням вигоди"],
    ["c4", "Пропонує аксесуари і сервіс у розмові або в чаті"],
    ["c5", "Підтверджує замовлення повністю: модель, колір, пам'ять, адреса, оплата, сервіси"],
    ["c6", "Відповідає в чаті за нормою і передзвонює в обіцяний час"],
    ["c7", "Немає товару: пропонує аналог або замовлення"],
    ["c8", "Правильно пояснює повернення онлайн-покупки (ст. 13) і гарантію"],
    ["c9", "Не диктує і не передає персональні дані стороннім"],
    ["c10", "Самостійно провів розмову від привітання до оформлення замовлення"]
  ];
  function isCall() { return /оператор|кол-центр|колцентр|call/i.test(role()); }
  function PLAN() { return isCall() ? ONB_CALL : ONB; }
  function MENT() { return isCall() ? MENTOR_CALL : MENTOR; }
  function onbItem(x) {
    if (x[0] === "train") { var t = (JB.TRAIN || []).filter(function (s) { return s.id === x[1]; })[0]; if (!t) return null; var r = load("jb_train", {})[t.id]; return { href: "#/train/" + t.id, title: "Тренажер: " + t.title, meta: "діалог · 3–5 хв", ok: r != null && r >= 60 }; }
    if (x[0] === "exam") { var e = cat(x[1]); if (!e) return null; return { href: "#/c/" + e.id + "/exam", title: "Іспит: " + e.title, meta: examN(e) + " питань", ok: examPassed(e) }; }
    var c = cat(x[0]); if (!c) return null; var l = c.lessons.filter(function (y) { return y.id === x[1]; })[0]; if (!l) return null;
    return { href: "#/c/" + c.id + "/l/" + l.id, title: noEmoji(l.title).replace(/^\d+\.\s*/, ""), meta: c.title + " · " + l.minutes + " хв + тест", ok: passed(c.id, l.id) };
  }
  function onbPct() { var n = 0, d = 0; PLAN().forEach(function (g) { g.items.forEach(function (x) { var it = onbItem(x); if (!it) return; n++; if (it.ok) d++; }); }); var mt = load("jb_mentor", {}); n += MENT().length; d += MENT().filter(function (m) { return mt[m[0]]; }).length; return n ? Math.round(d / n * 100) : 0; }
  function viewOnboard() {
    var mt = load("jb_mentor", {}), cur = false;
    var h = '<p class="eyebrow">Адаптація</p><h1>План новачка' + (isCall() ? ": кол-центр" : ": магазин") + '</h1><p class="sub">Перший тиждень у JustBuy: щодня 20–60 хвилин між ' + (isCall() ? "дзвінками" : "клієнтами") + ". Наприкінці наставник перевіряє навички " + (isCall() ? "на дзвінках і в чатах" : "в залі") + ". Виконано " + onbPct() + "%.</p>";
    PLAN().forEach(function (g, gi) {
      var its = g.items.map(onbItem).filter(Boolean), dn = its.filter(function (x) { return x.ok; }).length, all = dn === its.length, open = !all && !cur;
      if (open) cur = true;
      h += '<details class="sect onb"' + (open ? " open" : "") + '><summary><span class="ic' + (all ? " ok" : "") + '">' + (all ? ic("check", 20) : "<b>" + (gi + 1) + "</b>") + '</span><span class="t"><b>' + esc(g.t) + "</b><span>" + esc(g.d) + " · " + dn + " з " + its.length + '</span></span><span class="chev">' + ic("next", 16) + '</span></summary><div class="in"><div class="list" style="margin:0">';
      its.forEach(function (x) { h += '<a class="row" href="' + x.href + '"><span class="ck' + (x.ok ? " on" : "") + '">' + (x.ok ? ic("check", 14) : "") + '</span><span class="t"><b>' + esc(x.title) + "</b><span>" + esc(x.meta) + '</span></span><span class="chev">' + ic("next", 18) + "</span></a>"; });
      h += "</div></div></details>";
    });
    h += '<h2>Чек-лист наставника</h2><p class="sub">Наставник відмічає на телефоні новачка, коли бачив це ' + (isCall() ? "на дзвінку чи в чаті" : "в залі") + '. Відмітка йде керівнику.</p><div class="search" style="margin:0 0 12px"><input id="mn" placeholder="Ім\'я наставника" aria-label="Ім\'я наставника" value="' + esc(load("jb_mentor_name", "")) + '"></div><div class="list">';
    MENT().forEach(function (m) { var on = mt[m[0]]; h += '<label class="row mchk"><input type="checkbox" data-m="' + m[0] + '"' + (on ? " checked" : "") + '><span class="t"><b>' + esc(m[1]) + "</b>" + (on ? "<span>" + esc(on) + "</span>" : "") + "</span></label>"; });
    h += "</div>";
    shell("План новачка", true, h);
    $app.querySelectorAll("[data-m]").forEach(function (b) {
      b.onchange = function () {
        var nm = document.getElementById("mn").value.trim(), k = b.getAttribute("data-m"), m = load("jb_mentor", {});
        if (b.checked && !nm) { b.checked = false; toast("Спершу впиши ім'я наставника"); document.getElementById("mn").focus(); return; }
        save("jb_mentor_name", nm);
        if (b.checked) { m[k] = "Підтвердив " + nm + ", " + new Date().toLocaleDateString("uk-UA"); var it = MENT().filter(function (x) { return x[0] === k; })[0]; if (CFG.API_URL) api({ action: "result", id: user.id, pin: user.pin, cat: "onboard", catTitle: "Адаптація: чек-лист наставника", test: k, testTitle: it[1] + " (наставник: " + nm + ")", score: 1, max: 1, pct: 100 }).catch(function () {}); }
        else delete m[k];
        save("jb_mentor", m); viewOnboard();
      };
    });
  }

  /* ---------- тренажер діалогів ---------- */
  function viewTrainList(lead) {
    var T = (JB.TRAIN || []).filter(function (t) { return !!t.lead === !!lead && (!t.store || isStore()); }), tr = load("jb_train", {});
    if (lead) { var hl = '<p class="eyebrow">Школа керівника</p><h1>Тренажер керівника</h1><p class="sub">Управлінські ситуації: команда, конфлікти, цифри, власник. Обираєш дію і одразу бачиш наслідок. 3–5 хвилин на ситуацію.</p><div class="list">';
      T.forEach(function (t) { var r = tr[t.id]; hl += '<a class="row" href="#/train/' + t.id + '"><span class="t"><b>' + esc(t.title) + "</b><span>" + t.steps.length + " кроки</span></span>" + (r != null ? '<span class="badge' + (r >= 80 ? " ok" : "") + '">' + r + "%</span>" : "") + '<span class="chev">' + ic("next", 18) + "</span></a>"; });
      shell("Тренажер керівника", true, hl + '</div><p class="sub" style="margin-top:18px"><a href="#/train">Тренажер діалогів з клієнтом →</a></p>'); return; }
    var h = '<p class="eyebrow">Практика</p><h1>Тренажер діалогів</h1><p class="sub">Клієнт говорить, ти обираєш відповідь. Одразу бачиш, як він реагує і що спрацювало б краще. 3–5 хвилин на ситуацію.</p><div class="list">';
    T.forEach(function (t) { var r = tr[t.id]; h += '<a class="row" href="#/train/' + t.id + '"><span class="t"><b>' + esc(t.title) + "</b><span>" + esc(t.where) + " · " + t.steps.length + " кроки</span></span>" + (r != null ? '<span class="badge' + (r >= 80 ? " ok" : "") + '">' + r + "%</span>" : "") + '<span class="chev">' + ic("next", 18) + "</span></a>"; });
    shell("Тренажер", true, h + "</div>");
  }
  function viewTrain(id) {
    var t = (JB.TRAIN || []).filter(function (x) { return x.id === id; })[0]; if (!t) return viewTrainList();
    var i = -1, pts = 0, log = [];
    function draw() {
      var h = '<p class="eyebrow">' + (t.lead ? "Тренажер керівника" : "Тренажер · " + esc(t.where)) + "</p><h1>" + esc(t.title) + "</h1>";
      if (i < 0) { h += '<div class="card"><b>Ситуація</b><p style="margin:6px 0 0">' + esc(t.ctx) + '</p></div><button class="btn block" id="go">Почати</button>'; shell(t.title, true, h); document.getElementById("go").onclick = function () { i = 0; draw(); }; return; }
      var st = t.steps[i], opts = shuffle(st.o.map(function (o, k) { return { o: o, k: k }; }));
      h += '<div class="qbar"><i style="width:' + Math.round(i / t.steps.length * 100) + '%"></i></div>';
      log.forEach(function (l) { h += '<div class="bub cl" data-who="' + esc(t.who || "Клієнт") + '">' + esc(l[0]) + '</div><div class="bub me">' + esc(l[1]) + "</div>"; });
      h += '<div class="bub cl" data-who="' + esc(t.who || "Клієнт") + '">' + esc(st.c) + '</div><p class="sub" style="font-size:14px;margin:14px 0 4px">' + (t.lead ? "Що зробиш?" : "Що відповіси?") + "</p>";
      opts.forEach(function (x) { h += '<button class="opt" data-k="' + x.k + '">' + esc(x.o[0]) + "</button>"; });
      h += '<div id="fb"></div>';
      shell(t.title, true, h);
      var bs = $app.querySelectorAll(".opt"), done = false;
      bs.forEach(function (b) {
        b.onclick = function () {
          if (done) return; done = true;
          var o = st.o[+b.getAttribute("data-k")], best = st.o.reduce(function (a, x) { return x[1] > a[1] ? x : a; });
          pts += o[1]; log.push([st.c, o[0]]);
          b.classList.add(o[1] === 2 ? "right" : o[1] === 1 ? "mid" : "wrong");
          bs.forEach(function (x) { if (st.o[+x.getAttribute("data-k")] === best && x !== b) x.classList.add("right"); });
          var last = i === t.steps.length - 1;
          document.getElementById("fb").innerHTML = '<div class="why"><b class="' + (o[1] === 2 ? "ok" : "no") + '">' + (o[1] === 2 ? "Сильна відповідь." : o[1] === 1 ? "Можна краще." : "Так клієнта можна втратити.") + "</b> " + esc(o[2]) + "</div>" + '<button class="btn block" id="nx">' + (last ? "Результат" : "Далі") + "</button>";
          document.getElementById("nx").onclick = function () { if (last) fin(); else { i++; draw(); } };
          document.getElementById("fb").scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
      });
    }
    function fin() {
      var g0 = gsnap();
      markActive();
      var pct = Math.round(pts / (t.steps.length * 2) * 100), tr = load("jb_train", {});
      if (tr[t.id] == null || pct > tr[t.id]) { tr[t.id] = pct; save("jb_train", tr); }
      logAct("t");
      var T = (JB.TRAIN || []).filter(function (x) { return !!x.lead === !!t.lead; }), nx = T[T.indexOf(t) + 1];
      var h = "<h1>" + esc(t.title) + '</h1><div class="card" style="text-align:center"><div class="score">' + pct + "%</div><p>" + (pct >= 80 ? "Сильна розмова. Так і працюй з клієнтом." : pct >= 60 ? "Непогано. Пройди ще раз і обирай найсильніші відповіді." : "Пройди ще раз: подивись, що спрацювало б краще.") + "</p></div>";
      if (t.rule) h += '<div class="note tip">' + esc(t.rule) + "</div>";
      h += '<div class="btns">' + (nx ? '<a class="btn" href="#/train/' + nx.id + '">Далі: ' + esc(nx.title) + "</a>" : "") + '<button class="btn ghost" id="rt">Пройти ще раз</button><a class="btn ghost" href="#/train' + (t.lead ? "/lead" : "") + '">Усі ситуації</a></div>';
      shell(t.title, true, h); if (pct >= 60) celebrate(g0);
      document.getElementById("rt").onclick = function () { i = -1; pts = 0; log = []; draw(); };
      if (CFG.API_URL) api({ action: "result", id: user.id, pin: user.pin, cat: "trainer", catTitle: "Тренажер діалогів", test: t.id, testTitle: t.title, score: pts, max: t.steps.length * 2, pct: pct }).catch(function () {});
    }
    draw();
  }

  /* ---------- команда (для керівника) ---------- */
  function parseD(s) { var m = /(\d+)\.(\d+)\.(\d{4})/.exec(s || ""); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; }
  var TEAMRES = {};
  function memberDetail(u) {
    if (!u) return "";
    var res = u.res;
    if (!res) return '<p class="sub">Щоб бачити оцінки по темах, онови скрипт таблиці (Apps Script) до нової версії.</p>';
    var cats = CATS.filter(function (c) { return !c.draft || isLead(); });
    var rows = [], weak = [];
    cats.forEach(function (c) {
      var done = 0, sum = 0, cnt = 0, att = 0, ls = [];
      c.lessons.forEach(function (l) {
        var e = res[c.id + "/" + l.id];
        if (e) { cnt++; sum += e[0]; att += e[1]; if (e[0] >= (CFG.PASS_PERCENT || 80)) done++; else weak.push({ c: c, l: l, s: e[0] }); }
        ls.push({ l: l, e: e });
      });
      var ex = res[c.id + "/exam"];
      if (!cnt && !ex) return;
      rows.push({ c: c, done: done, n: c.lessons.length, avg: cnt ? Math.round(sum / cnt) : null, att: att, ex: ex, ls: ls });
    });
    if (!rows.length) return '<p class="sub">Ще не проходив жодного тесту.</p>';
    rows.sort(function (a, b) { return b.done / b.n - a.done / a.n; });
    var cls = function (s) { return s == null ? "" : s >= 90 ? " g" : s >= (CFG.PASS_PERCENT || 80) ? " y" : " r"; };
    var h = '<div class="tmh"><span>Тема</span><span>Уроки</span><span>Сер.</span><span>Іспит</span></div>';
    rows.forEach(function (r) {
      h += '<div class="tmc"><div class="tmr"><span class="nm">' + esc(r.c.title) + '</span><span>' + r.done + "/" + r.n + '</span><span class="sc' + cls(r.avg) + '">' + (r.avg == null ? "—" : r.avg + "%") + '</span><span class="sc' + cls(r.ex && r.ex[0]) + '">' + (r.ex ? r.ex[0] + "%" + (r.ex[1] > 1 ? " ·" + r.ex[1] : "") : "—") + "</span></div>";
      h += '<div class="tml">' + r.ls.map(function (x) { return '<div><span>' + esc(x.l.title) + '</span><span class="sc' + cls(x.e && x.e[0]) + '">' + (x.e ? x.e[0] + "%" + (x.e[1] > 1 ? " (спроб: " + x.e[1] + ")" : "") : "не проходив") + "</span></div>"; }).join("") + "</div></div>";
    });
    if (weak.length) h = '<div class="tmw"><b>Слабкі місця:</b> ' + weak.sort(function (a, b) { return a.s - b.s; }).slice(0, 5).map(function (w) { return esc(w.l.title) + " (" + w.s + "%)"; }).join(", ") + "</div>" + h;
    return h + '<p class="sub" style="font-size:12px">Найкращий результат з усіх спроб. Натисни тему, щоб побачити уроки. Зелений 90%+, жовтий 80–89%, червоний нижче заліку.</p>';
  }
  function viewTeam() {
    if (!isLead()) return viewHome();
    var stale = CATS.filter(function (c) { var d = parseD(c.updated); return !d || (Date.now() - d) / 864e5 > 30; });
    var h = '<p class="eyebrow">Для керівника</p><h1>Команда</h1><p class="sub" id="tm">Завантажую дані з таблиці…</p><div id="tb"></div>';
    h += "<h2>Контент на перевірку</h2><p class=\"sub\">Теми, які не оновлювали понад 30 днів: ціни, моделі й акції могли змінитись.</p>";
    h += stale.length ? '<div class="list">' + stale.map(function (c) { return '<a class="row" href="#/c/' + c.id + '"><span class="t"><b>' + esc(c.title) + "</b><span>Оновлено " + esc(c.updated || "—") + " · відповідальний: " + esc(c.owner || "не призначено") + '</span></span><span class="chev">' + ic("next", 18) + "</span></a>"; }).join("") + "</div>" : '<div class="card">Усі теми свіжі.</div>';
    shell("Команда", true, h);
    if (!CFG.API_URL) { document.getElementById("tm").textContent = "Демо-режим: дані команди з'являться, коли підключена таблиця."; return; }
    var nLessons = totals(CATS.filter(function (c) { return !c.draft; })).total;
    api({ action: "team", id: user.id, pin: user.pin }).then(function (r) {
      var tm = document.getElementById("tm"), tb = document.getElementById("tb"); if (!tm) return;
      if (!r.ok || !r.staff) { tm.textContent = r.error || "Онови скрипт таблиці (Apps Script) до нової версії: інструкція в README."; return; }
      tm.textContent = r.staff.length + " співробітників · дані на " + new Date().toLocaleString("uk-UA");
      var kc = r.kpiHead || [], now = Date.now();
      var dd = function (u) { return u.last ? Math.floor((now - new Date(u.last)) / 864e5) : null; };
      var week = r.staff.filter(function (u) { var d = dd(u); return d != null && d <= 7; }).length, never = r.staff.filter(function (u) { return !u.last; }).length;
      var x = '<div class="stats"><div><b>' + week + "</b>активні за 7 днів</div><div><b>" + (r.staff.length - week - never) + "</b>давно не заходили</div><div><b>" + never + "</b>ще не почали</div></div>";
      x += '<div class="list team-list">';
      r.staff.sort(function (a, b) { return b.lessons - a.lessons; }).forEach(function (u) {
        var days = dd(u), p = Math.round(u.lessons / Math.max(nLessons, 1) * 100);
        var kpi = kc.length && u.kpi ? '<span class="tk">' + kc.map(function (k, n) { return esc(k) + ": " + esc(u.kpi[n] == null || u.kpi[n] === "" ? "—" : u.kpi[n]); }).join(" · ") + "</span>" : "";
        migrateRes(u.res); TEAMRES[u.id] = u;
        x += '<div class="row tm" data-u="' + esc(u.id) + '" role="button" tabindex="0"><span class="avatar sm">' + esc(initials({ first: u.name.split(" ")[0], last: u.name.split(" ")[1] || "" })) + '</span><span class="t"><b>' + esc(u.name) + "</b><span>" + esc(u.role || "") + " · " + u.lessons + " уроків · іспитів " + u.exams + " · тренажер " + u.trainer + " · навички " + u.mentor + "/" + MENTOR.length + "</span>" + kpi + '<div class="bar"><i style="width:' + Math.max(p, u.lessons ? 2 : 0) + '%"></i></div></span><span class="tl' + (days == null || days > 7 ? " late" : "") + '">' + (days == null ? "не почав" : days === 0 ? "сьогодні" : days + " дн.") + "</span></div>";
      });
      x += "</div>";
      if (!kc.length) x += '<div class="note ex">Щоб бачити KPI поруч із навчанням, заповни аркуш «KPI» у таблиці: ID співробітника, місяць, далі показники (ТО, АСС %, Сервіси %). Колонки підтягнуться самі.</div>';
      x += "<h2>Найважчі питання</h2><p class=\"sub\">Де найчастіше помиляються. Якщо помилок багато, урок пояснює погано: переписуємо його.</p>";
      x += (r.hard || []).length ? '<div class="list">' + r.hard.map(function (q) { var m = qmap()[q.key], href = m ? "#/c/" + m.c.id + "/l/" + m.l.id : ""; return (href ? '<a class="row" href="' + href + '">' : '<div class="row">') + '<span class="t"><b>' + esc(m ? m.q.q : q.text) + "</b><span>" + esc(m ? m.c.title + " · " + noEmoji(m.l.title) : q.cat) + '</span></span><span class="badge' + (q.n >= 3 ? " red" : "") + '">' + q.n + " помил.</span>" + (href ? "</a>" : "</div>"); }).join("") + "</div>" : '<div class="card">Поки немає даних про помилки.</div>';
      tb.innerHTML = x;
      tb.querySelectorAll(".row.tm").forEach(function (row) {
        var tog = function () {
          var nx = row.nextElementSibling;
          if (nx && nx.classList.contains("tmd")) { nx.remove(); row.classList.remove("open"); return; }
          var d = document.createElement("div"); d.className = "tmd"; d.innerHTML = memberDetail(TEAMRES[row.getAttribute("data-u")]);
          row.after(d); row.classList.add("open");
          d.querySelectorAll(".tmc").forEach(function (c) { c.onclick = function () { c.classList.toggle("open"); }; });
        };
        row.onclick = tog; row.onkeydown = function (e) { if (e.key === "Enter") tog(); };
      });
    }).catch(function () { var tm = document.getElementById("tm"); if (tm) tm.textContent = "Немає зв'язку з таблицею."; });
  }

  /* ---------- search ---------- */
  var SIDX = null;
  function searchIndex() {
    if (SIDX) return SIDX;
    var idx = [];
    function add(w, where, text, href, kind) { idx.push({ w: w, where: where, text: strip(text), href: href, kind: kind, n: norm(strip(text)) }); }
    VCATS().forEach(function (c) {
      add(4, "Розділ", c.title + ". " + (c.intro || ""), "#/c/" + c.id, "Розділ");
      if (c.id === "stations" || c.id === "generators") add(5, c.title, "Калькулятор: підбір під прилади (котел, холодильник, насос, роутер, ПК)", "#/c/" + c.id + "/calc", "Калькулятор");
      c.lessons.forEach(function (l) {
        add(4, c.title, l.title, "#/c/" + c.id + "/l/" + l.id, "Урок");
        l.blocks.forEach(function (b) {
          if (b.t === "fig" || b.t === "skus" || b.t === "shot") return;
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
    add(4, "Адаптація", "План новачка: перший день і тиждень, чек-лист наставника, адаптація нового співробітника", "#/onboard", "План");
    add(3, "Практика", "Повторення: 3 питання дня і питання з помилками", "#/review", "Повторення");
    (JB.TRAIN || []).forEach(function (t) { add(3, "Тренажер діалогів", t.title + ". " + t.ctx, "#/train/" + t.id, "Тренажер"); });
    ((JB.GLOSS || {})._common || []).forEach(function (g) { add(3, "Словник", g[0] + (g[2] ? " (" + g[2].join(", ") + ")" : "") + ": " + g[1], "#/c/" + (CATS[0] ? CATS[0].id : "") + "/dict", "Словник"); });
    return (SIDX = idx);
  }
  function norm(s) { return s.toLowerCase().replace(/[ʼ'’`]/g, "'").replace(/ё/g, "е"); }
  var SYN = { "розстрочка": ["кредит", "частинами"], "розстрочку": ["кредит", "частинами"], "кредит": ["розстрочк", "частинами"], "телик": ["телевізор"], "ноут": ["ноутбук"], "наушники": ["навушники"], "навушники": ["tws"], "павербанк": ["power bank", "павербанк"], "вайфай": ["wi-fi", "wifi"], "блютуз": ["bluetooth"], "сяомі": ["xiaomi"], "ксіомі": ["xiaomi"], "ліфепо": ["lifepo4"], "ліфепо4": ["lifepo4"], "айфон": ["iphone"], "мак": ["mac"], "джбл": ["jbl"], "екофлоу": ["ecoflow"], "делта": ["delta"], "дельта": ["delta"], "повернення": ["поверн"], "котел": ["котл"], "пс5": ["ps5", "playstation"], "плейстейшн": ["playstation", "ps5"], "дрон": ["dji", "дрон"], "кпі": ["kpi"], "кпи": ["kpi"], "скарга": ["скарг", "претенз", "конфлікт"], "претензія": ["скарг", "претенз"], "відкласти": ["резерв"], "бронь": ["резерв"], "тривога": ["тривог", "укритт"], "світла": ["блекаут", "відключен"], "чекліст": ["чек-лист"], "подарунок": ["подарун"], "дешевше": ["дешевш", "інтернеті"], "новачок": ["новачк", "адаптац"] };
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
    var pass = PASS(), T = totals(VCATS());
    var h = '<div class="me-head"><div class="avatar">' + esc(initials(user)) + "</div><div><h1>" + esc(fullName(user)) + "</h1>" + (user.role ? '<p class="sub" style="margin:4px 0 0">' + esc(user.role) + "</p>" : "") + "</div></div>";
    h += '<div class="stats"><div><b>' + T.pct + "%</b>" + T.done + " з " + T.total + ' уроків</div><div><b>' + VCATS().filter(examPassed).length + "</b>іспитів з " + VCATS().length + '</div><div><b>' + streak() + "</b>днів поспіль</div></div>";
    var GS = gstate(); h += levelCard(GS) + shopCard(GS) + chalCard() + '<h2>Досягнення</h2>' + badgesHtml(GS) + '<p class="sub" style="font-size:13px">Бали: урок +10, іспит +40, сценарій тренажера +15, питання дня +5, виклик тижня +30, кожен день навчання +5.</p>';
    var certs = VCATS().filter(examPassed); if (certs.length) h += '<h2>Мої сертифікати</h2><div class="list">' + certs.map(function (c) { return '<a class="row" href="#/cert/' + c.id + '"><span class="ic">' + ic("award", 20) + '</span><span class="t"><b>' + esc(c.title) + '</b><span>Іспит ' + results[bestKey(c.id, "exam")] + '%</span></span><span class="chev">' + ic("next", 18) + '</span></a>'; }).join("") + '</div>';
    if (isLead() || user.admin) h += '<div class="list"><a class="row" href="#/health"><span class="ic">' + ic("chart", 20) + '</span><span class="t"><b>Стан контенту</b><span>Скільки уроків і питань, що треба уточнити, чернетки</span></span><span class="chev">' + ic("next", 18) + '</span></a></div>';
    h += '<div class="list"><a class="row" href="#/onboard"><span class="t"><b>План новачка</b><span>Виконано ' + onbPct() + '%</span></span><span class="chev">' + ic("next", 18) + '</span></a><a class="row" href="#/train"><span class="t"><b>Тренажер діалогів</b><span>' + Object.keys(load("jb_train", {})).length + " з " + (JB.TRAIN || []).length + ' ситуацій</span></span><span class="chev">' + ic("next", 18) + "</span></a>" + (isLead() ? '<a class="row" href="#/team"><span class="t"><b>Команда</b><span>Прогрес співробітників, найважчі питання, KPI</span></span><span class="chev">' + ic("next", 18) + "</span></a>" : "") + "</div>";
    h += '<h2>Прогрес за розділами</h2><div style="border-top:1px solid var(--line)">';
    VCATS().forEach(function (c) {
      var p = catProgress(c), ex = results[bestKey(c.id, "exam")];
      h += '<details class="sect"><summary><span class="ic">' + cic(c.id, 20) + '</span><span class="t"><b>' + esc(c.title) + "</b><span>" + (p ? "Пройдено " + p + "%" : "Не розпочато") + (ex != null ? " · іспит " + ex + "%" : "") + '</span></span><span class="chev">' + ic("next", 16) + '</span></summary><div class="in">';
      c.lessons.forEach(function (l) { var r = results[bestKey(c.id, l.id)]; h += '<div class="mini"><span>' + esc(noEmoji(l.title)) + "</span>" + (r == null ? '<span class="badge">—</span>' : '<span class="badge' + (r >= pass ? " ok" : "") + '">' + r + "%</span>") + "</div>"; });
      h += "</div></details>";
    });
    h += "</div>";
    h += '<h2>Стандарти</h2><div class="list"><button class="row" onclick="location.hash=\'#/st' + (user.checker ? "" : "/e/" + esc(user.id)) + '\'"><span class="t"><b>' + (user.checker ? "Чек-листи і прогрес команди" : "Мої перевірки за стандартами") + '</b><span>' + (user.checker ? "Перевірки продавців і магазину" : "Результати перевірок від керівника") + '</span></span><span class="chev">' + ic("next", 18) + "</span></button></div>";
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
      ["jb_srs", "jb_train", "jb_mentor", "jb_daily", "jb_last"].forEach(function (k) { if (!CFG.API_URL) localStorage.removeItem(k); });
      localStorage.removeItem(LS_USER); localStorage.removeItem(LS_RES); user = null; results = {}; SIDX = null; go("#/"); route();
    };
  }

  /* ---------- стандарти: чек-листи керівника ---------- */
  var STD = window.JB.STANDARDS || { lists: [] };
  var ST = { checks: load("jb_st_checks", []), staff: load("jb_st_staff", []), loaded: false, err: "" };
  var STORE = { id: "store", first: "Магазин", last: "", role: "" };
  function stList(id) { return STD.lists.filter(function (l) { return l.id === id; })[0]; }
  function stItems(l) { var r = []; l.blocks.forEach(function (b) { b.items.forEach(function (it) { r.push({ b: b, it: it }); }); }); return r; }
  function stQueue() { return load("jb_st_queue", []); }
  function stPct(c) { var ok = 0, no = 0; c.items.forEach(function (x) { if (x.v === "ok") ok++; else if (x.v === "no") no++; }); return ok + no ? Math.round(ok * 100 / (ok + no)) : 0; }
  function stCount(c, v) { return c.items.filter(function (x) { return x.v === v; }).length; }
  function stAll() {
    var q = stQueue(), seen = {}, out = [];
    q.forEach(function (c) { seen[c.uid] = 1; out.push(Object.assign({ pending: true }, c)); });
    ST.checks.forEach(function (c) { if (!seen[c.uid]) out.push(c); });
    return out.sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
  }
  function stEmp(id) { if (id === "store") return STORE; return ST.staff.filter(function (s) { return String(s.id) === String(id); })[0]; }
  function stEmpName(c) { return c.emp === "store" ? "Магазин" : c.empName || ""; }
  function stDate(d, withTime) { var x = new Date(d); if (isNaN(x)) return ""; var s = ("0" + x.getDate()).slice(-2) + "." + ("0" + (x.getMonth() + 1)).slice(-2) + "." + x.getFullYear(); return withTime ? s + ", " + ("0" + x.getHours()).slice(-2) + ":" + ("0" + x.getMinutes()).slice(-2) : s; }
  function stBadge(p) { return '<span class="badge ' + (p >= 90 ? "ok" : p >= 70 ? "" : "bad") + '">' + p + "%</span>"; }
  function stAgo(days) { return Date.now() - days * 864e5; }
  function apiPost(body) {
    return fetch(CFG.API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" }).then(function (r) { return r.json(); });
  }
  function stLoad() {
    if (!CFG.API_URL) { ST.loaded = true; return Promise.resolve(); }
    var jobs = [api({ action: "checks", id: user.id, pin: user.pin }).then(function (r) {
      if (r && r.ok && r.checks) { ST.checks = r.checks; save("jb_st_checks", ST.checks); ST.err = ""; if (r.checker != null && !!r.checker !== !!user.checker) { user.checker = !!r.checker; save(LS_USER, user); } }
      else if (r && r.service) ST.err = "old";
    })];
    if (user.checker) jobs.push(api({ action: "staff", id: user.id, pin: user.pin }).then(function (r) { if (r && r.ok && r.staff) { ST.staff = r.staff; save("jb_st_staff", ST.staff); } }));
    return Promise.all(jobs).then(function () { ST.loaded = true; return stFlush(); }).catch(function () { ST.loaded = true; ST.err = "net"; });
  }
  function stFlush() {
    var q = stQueue(); if (!q.length || !CFG.API_URL) return Promise.resolve();
    return q.reduce(function (p, c) {
      return p.then(function () {
        var body = { action: "checkSave", id: user.id, pin: user.pin, check: c };
        return apiPost(body).then(function (r) {
          if (r && r.ok) {
            save("jb_st_queue", stQueue().filter(function (x) { return x.uid !== c.uid; }));
            var cc = Object.assign({}, c); delete cc.pending; cc.by = fullName(user); cc.byId = user.id;
            if (!ST.checks.some(function (x) { return x.uid === c.uid; })) { ST.checks.unshift(cc); save("jb_st_checks", ST.checks); }
          } else if (r && r.service) ST.err = "old";
        });
      });
    }, Promise.resolve()).catch(function () {});
  }
  function stShell(title, h, after) {
    shell(title, true, h);
    if (after) after();
  }
  function stWithData(fn) {
    if (ST.loaded) return fn();
    fn();
    stLoad().then(function () { if ((location.hash || "").indexOf("#/st") === 0 && !document.querySelector(".st-form")) route(); });
  }
  function stNote() {
    var q = stQueue(), h = "";
    if (ST.err === "old") h += '<div class="note warn">Google Таблиця ще не оновлена під чек-листи, тому перевірки зберігаються тільки на цьому пристрої. Онови код Apps Script (інструкція у керівника).</div>';
    else if (q.length) h += '<div class="note warn">Не надіслано в таблицю: ' + q.length + ' ' + (q.length === 1 ? "перевірка" : q.length < 5 ? "перевірки" : "перевірок") + '. <a href="javascript:void 0" id="stsend">Надіслати зараз</a></div>';
    return h;
  }
  function stBindNote() {
    var b = document.getElementById("stsend");
    if (b) b.onclick = function () { b.textContent = "Надсилаю…"; stFlush().then(function () { toast(stQueue().length ? "Немає зв'язку, спробуй пізніше" : "Надіслано"); route(); }); };
  }

  /* головна розділу */
  function viewSt() {
    if (!user.checker) return viewStEmp(user.id, true);
    stWithData(function () {
      var all = stAll(), month = all.filter(function (c) { return new Date(c.date) > stAgo(30); });
      var avg = month.length ? Math.round(month.reduce(function (s, c) { return s + stPct(c); }, 0) / month.length) : 0;
      var lastStore = all.filter(function (c) { return c.emp === "store"; })[0];
      var h = '<div class="hello"><p class="eyebrow">Чек-листи керівника</p><h1>Стандарти</h1><p class="sub">Перевіряй продавців і магазин за стандартами JustBuy, дивись прогрес і повторювані помилки.</p></div>';
      h += stNote();
      h += '<a class="hero-card" href="#/st/new"><span class="t"><small>Почати</small><b>Нова перевірка</b></span><span class="go">' + ic("check", 22) + "</span></a>";
      h += '<div class="stats"><div><b>' + month.length + "</b>перевірок за 30 днів</div><div><b>" + (month.length ? avg + "%" : "—") + "</b>середній результат</div><div><b>" + (lastStore ? stPct(lastStore) + "%" : "—") + "</b>магазин, остання</div></div>";
      h += "<h2>Команда</h2>";
      var people = ST.staff.filter(function (s) { return String(s.id) !== String(user.id) || all.some(function (c) { return c.emp === String(s.id); }); });
      if (!people.length) h += '<p class="empty">' + (ST.loaded ? "Список співробітників порожній." : "Завантажую…") + "</p>";
      else {
        h += '<div class="list">';
        people.forEach(function (s) {
          var cs = all.filter(function (c) { return c.emp === String(s.id); });
          var last = cs[0], prev = cs.filter(function (c) { return last && c.list === last.list; })[1];
          var trend = last && prev ? stPct(last) - stPct(prev) : null;
          h += '<button class="row" onclick="location.hash=\'#/st/e/' + esc(s.id) + '\'"><span class="avatar sm">' + esc(initials(s)) + '</span><span class="t"><b>' + esc(fullName(s)) + "</b><span>" + esc(s.role || "") + (last ? " · остання " + stDate(last.date) : " · ще не перевіряли") + (trend ? " · " + (trend > 0 ? "▲ +" : "▼ ") + trend + "%" : "") + "</span></span>" + (last ? stBadge(stPct(last)) : "") + '<span class="chev">' + ic("next", 18) + "</span></button>";
        });
        h += "</div>";
      }
      h += "<h2>Магазин</h2>";
      h += '<div class="list"><button class="row" onclick="location.hash=\'#/st/e/store\'"><span class="avatar sm">' + ic("home", 18) + '</span><span class="t"><b>Вигляд і порядок</b><span>' + (lastStore ? "Остання перевірка " + stDate(lastStore.date) + " · " + esc(lastStore.by || "") : "Ще не перевіряли") + "</span></span>" + (lastStore ? stBadge(stPct(lastStore)) : "") + '<span class="chev">' + ic("next", 18) + "</span></button></div>";
      var top = stTopFails(month, 6);
      if (top.length) {
        h += '<h2>Найчастіше «не ок» за 30 днів</h2><div class="list">';
        top.forEach(function (x) { h += '<div class="row st-fail"><span class="t"><b>' + esc(x.t) + "</b><span>" + esc(x.list) + "</span></span>" + '<span class="badge bad">' + x.n + "×</span></div>"; });
        h += "</div>";
      }
      if (all.length) {
        h += '<h2>Останні перевірки</h2><div class="list">';
        all.slice(0, 10).forEach(function (c) { h += stRow(c, true); });
        h += "</div>";
      }
      h += '<div class="btns"><a class="btn ghost" href="#/st/std">' + ic("doc", 18) + "Що перевіряємо: усі пункти</a></div>";
      stShell("Стандарти", h, stBindNote);
    });
  }
  function stRow(c, showName) {
    var l = stList(c.list);
    return '<button class="row" onclick="location.hash=\'#/st/v/' + esc(c.uid) + '\'"><span class="t"><b>' + esc(showName && c.emp !== "store" ? stEmpName(c) + " · " + (l ? l.title : c.listTitle) : (l ? l.title : c.listTitle)) + "</b><span>" + stDate(c.date, true) + (c.by ? " · перевіряв " + esc(c.by) : "") + " · не ок: " + stCount(c, "no") + (c.pending ? " · не надіслано" : "") + "</span></span>" + stBadge(stPct(c)) + '<span class="chev">' + ic("next", 18) + "</span></button>";
  }
  function stTopFails(checks, n) {
    var m = {};
    checks.forEach(function (c) {
      var l = stList(c.list); if (!l) return;
      var map = {}; stItems(l).forEach(function (x) { map[x.it.id] = x.it.t; });
      c.items.forEach(function (x) { if (x.v !== "no" || !map[x.i]) return; var k = c.list + "/" + x.i; if (!m[k]) m[k] = { t: map[x.i], list: l.title, n: 0 }; m[k].n++; });
    });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.n - a.n; }).slice(0, n);
  }

  /* нова перевірка: вибір чек-листа і співробітника */
  function viewStNew(listId) {
    if (!user.checker) return go("#/st");
    var l = listId && stList(listId);
    if (!l) {
      var h = '<h1>Нова перевірка</h1><p class="sub">Що перевіряємо?</p><div class="spaces">';
      STD.lists.forEach(function (x) {
        var n = stItems(x).length;
        h += '<a class="space" href="#/st/new/' + x.id + '"><span class="ic">' + ic(x.target === "store" ? "home" : "user", 26) + '</span><span class="t"><b>' + esc(x.title) + "</b><span>" + esc(x.sub) + "</span><small>" + n + " пунктів" + (x.target === "store" ? " · магазин" : " · співробітник") + '</small></span><span class="chev">' + ic("next", 20) + "</span></a>";
      });
      return stShell("Нова перевірка", h + "</div>");
    }
    if (l.target === "store") return go("#/st/run/" + l.id + "/store");
    stWithData(function () {
      var h = '<p class="eyebrow">' + esc(l.title) + '</p><h1>Кого перевіряємо?</h1>';
      h += '<div class="search">' + ic("search", 20) + '<input id="stq" type="search" placeholder="Пошук за ім\'ям" autocomplete="off" aria-label="Пошук співробітника"></div>';
      h += '<div class="list" id="stp">';
      if (!ST.staff.length) h += '<p class="empty">' + (ST.loaded ? "Немає співробітників. Додай їх в аркуш «Співробітники»." : "Завантажую…") + "</p>";
      ST.staff.forEach(function (s) {
        h += '<button class="row" data-n="' + esc((fullName(s) + " " + s.role).toLowerCase()) + '" onclick="location.hash=\'#/st/run/' + l.id + "/" + esc(s.id) + '\'"><span class="avatar sm">' + esc(initials(s)) + '</span><span class="t"><b>' + esc(fullName(s)) + "</b><span>" + esc(s.role || "") + '</span></span><span class="chev">' + ic("next", 18) + "</span></button>";
      });
      h += "</div>";
      stShell("Кого перевіряємо", h, function () {
        var q = document.getElementById("stq");
        q.oninput = function () { var v = q.value.trim().toLowerCase(); document.querySelectorAll("#stp .row").forEach(function (r) { r.style.display = !v || r.getAttribute("data-n").indexOf(v) >= 0 ? "" : "none"; }); };
      });
    });
  }

  /* заповнення чек-листа */
  function viewStRun(listId, empId) {
    if (!user.checker) return go("#/st");
    var l = stList(listId), emp = stEmp(empId);
    if (!l) return go("#/st/new");
    if (!emp) { if (!ST.loaded) return stLoad().then(function () { viewStRun(listId, empId); }); return go("#/st/new/" + listId); }
    var dk = "jb_st_draft_" + listId + "_" + empId, d = load(dk, null) || { a: {}, c: {}, g: "" };
    var items = stItems(l), prev = stAll().filter(function (c) { return c.emp === String(empId) && c.list === listId; })[0];
    var prevNo = {}; if (prev) prev.items.forEach(function (x) { if (x.v === "no") prevNo[x.i] = x.c || 1; });
    var h = '<div class="st-form"><p class="eyebrow">' + esc(l.title) + "</p><h1>" + esc(empId === "store" ? "Магазин" : fullName(emp)) + '</h1><p class="sub">' + stDate(new Date(), true) + " · перевіряє " + esc(fullName(user)) + (prev ? " · минулого разу " + stPct(prev) + "%" : "") + "</p>";
    h += '<div class="note tip">Познач кожен пункт: <b>Ок</b> або <b>Не ок</b>. «Н/З» означає, що ситуації не було. До «не ок» коротко напиши, що саме. Пункти, які були «не ок» минулого разу, позначені.</div>';
    l.blocks.forEach(function (b) {
      h += "<h3>" + esc(b.title) + "</h3>";
      b.items.forEach(function (it) {
        var v = d.a[it.id] || "", c = d.c[it.id] || "";
        h += '<div class="st-it' + (v ? " v-" + v : "") + '" data-i="' + it.id + '"><div class="st-t">' + esc(it.t) + (prevNo[it.id] ? '<span class="st-prev">Минулого разу не ок' + (prevNo[it.id] !== 1 ? ": " + esc(prevNo[it.id]) : "") + "</span>" : "") + '</div><div class="st-b">' +
          '<button class="st-v ok' + (v === "ok" ? " on" : "") + '" data-v="ok">' + ic("check", 18) + "Ок</button>" +
          '<button class="st-v no' + (v === "no" ? " on" : "") + '" data-v="no">' + ic("x", 18) + "Не ок</button>" +
          (it.na ? '<button class="st-v na' + (v === "na" ? " on" : "") + '" data-v="na">Н/З</button>' : "") +
          '<button class="st-cm' + (c ? " on" : "") + '" aria-label="Коментар">' + ic("doc", 18) + "</button></div>" +
          '<textarea class="st-c" placeholder="Коментар: що саме не так або що добре"' + (c || v === "no" ? "" : " hidden") + ">" + esc(c) + "</textarea></div>";
      });
    });
    h += '<h3>Загальний коментар</h3><textarea class="st-c st-g" id="stg" placeholder="Що вийшло добре, що покращити, про що домовились і до коли">' + esc(d.g || "") + "</textarea>";
    h += '<div class="err" id="ste"></div><div class="btns"><button class="btn ghost" id="stclr">Очистити</button></div></div>';
    h += '<div class="cbar st-bar"><div><b id="stn"></b><span id="stp2"></span></div><button class="btn" id="sts">Зберегти</button></div>';
    stShell("Перевірка", h, function () {
      function persist() { save(dk, d); }
      function upd() {
        var done = items.filter(function (x) { return d.a[x.it.id]; }).length, ok = 0, no = 0;
        items.forEach(function (x) { if (d.a[x.it.id] === "ok") ok++; else if (d.a[x.it.id] === "no") no++; });
        document.getElementById("stn").textContent = "Заповнено " + done + " з " + items.length;
        document.getElementById("stp2").textContent = ok + no ? "Результат " + Math.round(ok * 100 / (ok + no)) + "% · не ок: " + no : "Позначай пункти";
      }
      document.querySelectorAll(".st-it").forEach(function (el) {
        var id = el.getAttribute("data-i"), ta = el.querySelector("textarea");
        el.querySelectorAll(".st-v").forEach(function (b) {
          b.onclick = function () {
            var v = b.getAttribute("data-v"); d.a[id] = d.a[id] === v ? "" : v;
            el.classList.remove("miss"); if (!document.querySelector(".st-it.miss")) document.getElementById("ste").textContent = "";
            el.className = "st-it" + (d.a[id] ? " v-" + d.a[id] : "");
            el.querySelectorAll(".st-v").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-v") === d.a[id]); });
            if (d.a[id] === "no") ta.hidden = false; else if (!ta.value.trim()) ta.hidden = true;
            persist(); upd();
          };
        });
        el.querySelector(".st-cm").onclick = function () { ta.hidden = false; ta.focus(); };
        ta.oninput = function () { d.c[id] = ta.value; el.querySelector(".st-cm").classList.toggle("on", !!ta.value.trim()); persist(); };
      });
      var g = document.getElementById("stg"); g.oninput = function () { d.g = g.value; persist(); };
      document.getElementById("stclr").onclick = function () { if (!confirm("Очистити всі позначки в цій перевірці?")) return; localStorage.removeItem(dk); viewStRun(listId, empId); };
      document.getElementById("sts").onclick = function () {
        var miss = items.filter(function (x) { return !d.a[x.it.id]; });
        var e = document.getElementById("ste");
        document.querySelectorAll(".st-it.miss").forEach(function (x) { x.classList.remove("miss"); });
        if (miss.length) {
          miss.forEach(function (x) { var el = document.querySelector('.st-it[data-i="' + x.it.id + '"]'); if (el) el.classList.add("miss"); });
          e.textContent = "Не позначено пунктів: " + miss.length + ". Вони підсвічені.";
          var f = document.querySelector(".st-it.miss"); if (f) f.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        var c = {
          uid: user.id + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), date: new Date().toISOString(),
          list: l.id, listTitle: l.title, emp: String(empId), empName: empId === "store" ? "Магазин" : fullName(emp), empRole: emp.role || "",
          by: fullName(user), byId: String(user.id), comment: d.g || "",
          items: items.map(function (x) { return { i: x.it.id, b: x.b.title, t: x.it.t, v: d.a[x.it.id], c: (d.c[x.it.id] || "").trim() }; })
        };
        var q = stQueue(); q.push(c); save("jb_st_queue", q); localStorage.removeItem(dk);
        var btn = this; btn.disabled = true; btn.textContent = "Зберігаю…";
        stFlush().then(function () {
          toast(stQueue().some(function (x) { return x.uid === c.uid; }) ? "Збережено на пристрої, надішлю пізніше" : "Збережено в таблицю");
          go("#/st/v/" + c.uid);
        });
      };
      upd();
    });
  }

  /* перегляд однієї перевірки */
  function viewStCheck(uid) {
    stWithData(function () {
      var all = stAll(), c = all.filter(function (x) { return x.uid === uid; })[0];
      if (!c) return stShell("Перевірка", '<p class="empty">' + (ST.loaded ? "Перевірку не знайдено." : "Завантажую…") + "</p>");
      var l = stList(c.list), p = stPct(c);
      var prev = all.filter(function (x) { return x.emp === c.emp && x.list === c.list && new Date(x.date) < new Date(c.date); })[0];
      var h = '<p class="eyebrow">' + esc(l ? l.title : c.listTitle) + "</p><h1>" + esc(stEmpName(c)) + '</h1><p class="sub">' + stDate(c.date, true) + (c.by ? " · перевіряв " + esc(c.by) : "") + (c.pending ? " · не надіслано в таблицю" : "") + "</p>";
      h += stNote();
      h += '<div class="stats"><div><b>' + p + "%</b>результат" + (prev ? " (" + (p - stPct(prev) >= 0 ? "+" : "") + (p - stPct(prev)) + "% до минулої)" : "") + '</div><div><b>' + stCount(c, "ok") + "</b>ок</div><div><b>" + stCount(c, "no") + "</b>не ок</div></div>";
      if (c.comment) h += '<div class="note">' + esc(c.comment).replace(/\n/g, "<br>") + "</div>";
      var by = {}; c.items.forEach(function (x) { by[x.i] = x; });
      var blocks = l ? l.blocks : [{ title: "", items: c.items.map(function (x) { return { id: x.i, t: x.t || x.i }; }) }];
      blocks.forEach(function (b) {
        var its = b.items.filter(function (it) { return by[it.id]; }); if (!its.length) return;
        var ok = its.filter(function (it) { return by[it.id].v === "ok"; }).length, no = its.filter(function (it) { return by[it.id].v === "no"; }).length;
        h += '<h3>' + esc(b.title) + ' <span class="st-bp">' + (ok + no ? Math.round(ok * 100 / (ok + no)) + "%" : "н/з") + "</span></h3>";
        its.forEach(function (it) {
          var x = by[it.id];
          h += '<div class="st-it ro v-' + x.v + '"><div class="st-t"><span class="st-mk">' + (x.v === "ok" ? ic("check", 16) : x.v === "no" ? ic("x", 16) : "—") + "</span>" + esc(it.t) + "</div>" + (x.c ? '<div class="st-cv">' + esc(x.c) + "</div>" : "") + "</div>";
        });
      });
      h += '<div class="btns">' + (c.emp ? '<a class="btn ghost" href="#/st/e/' + esc(c.emp) + '">' + ic("chart", 18) + "Прогрес</a>" : "") + (user.checker ? '<a class="btn dark" href="#/st/run/' + esc(c.list) + "/" + esc(c.emp) + '">Нова перевірка</a>' : "") + (user.checker && (c.pending || String(c.byId) === String(user.id)) ? '<button class="btn ghost" id="stdel">Видалити</button>' : "") + "</div>";
      stShell("Перевірка", h, function () {
        stBindNote();
        var del = document.getElementById("stdel");
        if (del) del.onclick = function () {
          if (!confirm("Видалити цю перевірку? Її буде прибрано і з Google Таблиці.")) return;
          save("jb_st_queue", stQueue().filter(function (x) { return x.uid !== uid; }));
          var done = function () { ST.checks = ST.checks.filter(function (x) { return x.uid !== uid; }); save("jb_st_checks", ST.checks); toast("Видалено"); go("#/st"); };
          if (c.pending || !CFG.API_URL) return done();
          del.disabled = true;
          api({ action: "checkDelete", id: user.id, pin: user.pin, uid: uid }).then(function (r) { if (r.ok) done(); else { toast(r.error || "Не вдалось видалити"); del.disabled = false; } }).catch(function () { toast("Немає зв'язку"); del.disabled = false; });
        };
      });
    });
  }

  /* прогрес співробітника або магазину */
  function viewStEmp(empId, self) {
    stWithData(function () {
      var all = stAll().filter(function (c) { return c.emp === String(empId); });
      var emp = self ? user : stEmp(empId) || { first: all[0] ? all[0].empName : "Співробітник", last: "", role: all[0] ? all[0].empRole : "" };
      var lists = STD.lists.filter(function (l) { return (empId === "store") === (l.target === "store"); });
      var sel = load("jb_st_tab_" + empId, null); if (!lists.some(function (l) { return l.id === sel; })) sel = (all[0] && all[0].list) || lists[0].id;
      var l = stList(sel), cs = all.filter(function (c) { return c.list === sel; });
      var h = self ? '<p class="eyebrow">Мій прогрес</p><h1>Мої перевірки</h1><p class="sub">Результати перевірок за стандартами JustBuy від керівника.</p>' : '<p class="eyebrow">Прогрес за стандартами</p><h1>' + esc(empId === "store" ? "Магазин" : fullName(emp)) + "</h1>" + (emp.role ? '<p class="sub">' + esc(emp.role) + "</p>" : "");
      if (lists.length > 1) h += '<div class="chips">' + lists.map(function (x) { var n = all.filter(function (c) { return c.list === x.id; }).length; return '<button class="chip' + (x.id === sel ? " on" : "") + '" data-l="' + x.id + '">' + esc(x.title) + (n ? " · " + n : "") + "</button>"; }).join("") + "</div>";
      if (!cs.length) {
        h += '<p class="empty">' + (ST.loaded ? "Перевірок за цим чек-листом ще немає." : "Завантажую…") + "</p>";
      } else {
        var last = cs[0], avg = Math.round(cs.reduce(function (s, c) { return s + stPct(c); }, 0) / cs.length);
        h += '<div class="stats"><div><b>' + stPct(last) + "%</b>остання, " + stDate(last.date) + '</div><div><b>' + avg + "%</b>середній</div><div><b>" + cs.length + "</b>перевірок</div></div>";
        h += stChart(cs.slice(0, 20).reverse());
        h += "<h2>За блоками</h2><div class=\"list\">";
        l.blocks.forEach(function (b) {
          var ids = {}; b.items.forEach(function (it) { ids[it.id] = 1; });
          var bp = function (c) { var ok = 0, no = 0; c.items.forEach(function (x) { if (!ids[x.i]) return; if (x.v === "ok") ok++; else if (x.v === "no") no++; }); return ok + no ? Math.round(ok * 100 / (ok + no)) : null; };
          var lp = bp(last), vals = cs.map(bp).filter(function (x) { return x != null; });
          var av = vals.length ? Math.round(vals.reduce(function (s, x) { return s + x; }, 0) / vals.length) : null;
          h += '<div class="row st-blk"><span class="t"><b>' + esc(b.title) + "</b><span>" + (av != null ? "Середній " + av + "%" : "Немає даних") + '</span><span class="bar"><i style="width:' + (lp || 0) + '%"></i></span></span>' + (lp != null ? stBadge(lp) : '<span class="badge">н/з</span>') + "</div>";
        });
        h += "</div>";
        var top = stTopFails(cs.slice(0, 5), 8);
        if (top.length) {
          h += '<h2>Повторюється «не ок»</h2><p class="sub">За останні ' + Math.min(cs.length, 5) + " перевірок</p><div class=\"list\">";
          top.forEach(function (x) { h += '<div class="row st-fail"><span class="t"><b>' + esc(x.t) + "</b></span>" + '<span class="badge bad">' + x.n + " з " + Math.min(cs.length, 5) + "</span></div>"; });
          h += "</div>";
        }
        var notes = cs.filter(function (c) { return c.comment; });
        if (notes.length) {
          h += "<h2>Коментарі</h2>";
          notes.slice(0, 10).forEach(function (c) { h += '<div class="note st-note"><small>' + stDate(c.date) + (c.by ? " · " + esc(c.by) : "") + "</small>" + esc(c.comment).replace(/\n/g, "<br>") + "</div>"; });
        }
        h += '<h2>Усі перевірки</h2><div class="list">';
        cs.forEach(function (c) { h += stRow(c, false); });
        h += "</div>";
      }
      if (user.checker && !self) h += '<div class="btns"><a class="btn" href="#/st/run/' + sel + "/" + esc(empId) + '">' + ic("check", 18) + "Нова перевірка</a></div>";
      if (self) h += '<div class="btns"><a class="btn ghost" href="#/st/std">' + ic("doc", 18) + "Що перевіряють: усі пункти</a></div>";
      stShell(self ? "Мої перевірки" : "Прогрес", h, function () {
        document.querySelectorAll(".chip[data-l]").forEach(function (b) { b.onclick = function () { save("jb_st_tab_" + empId, b.getAttribute("data-l")); route(); }; });
      });
    });
  }
  function stChart(cs) {
    if (cs.length < 2) return "";
    var W = 640, H = 200, L = 34, R = 12, T = 14, B = 28, n = cs.length;
    var x = function (i) { return L + (W - L - R) * (n === 1 ? 0.5 : i / (n - 1)); }, y = function (p) { return T + (H - T - B) * (1 - p / 100); };
    var s = '<figure class="st-chart"><svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Динаміка результатів">';
    [0, 50, 80, 100].forEach(function (g) { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(g) + '" y2="' + y(g) + '" class="gl' + (g === 80 ? " g80" : "") + '"/><text x="' + (L - 6) + '" y="' + (y(g) + 4) + '" text-anchor="end">' + g + "</text>"; });
    var pts = cs.map(function (c, i) { return x(i).toFixed(1) + "," + y(stPct(c)).toFixed(1); });
    s += '<polyline points="' + pts.join(" ") + '" class="ln"/>';
    cs.forEach(function (c, i) {
      s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(stPct(c)).toFixed(1) + '" r="4.5" class="pt"><title>' + stDate(c.date) + ": " + stPct(c) + "%</title></circle>";
      if (n <= 8 || i === 0 || i === n - 1 || i % Math.ceil(n / 6) === 0) s += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + stDate(c.date).slice(0, 5) + "</text>";
    });
    return s + "</svg><figcaption>Результат кожної перевірки, %. Пунктир: 80%.</figcaption></figure>";
  }

  /* усі пункти стандарту */
  function viewStStd() {
    var h = '<p class="eyebrow">Стандарти JustBuy</p><h1>Що перевіряємо</h1><p class="sub">Власник: ' + esc(STD.owner || "") + " · оновлено " + esc(STD.updated || "") + '. Детально кожен пункт пояснено в розділі <a href="#/c/basics">«Стандарти продажу JustBuy»</a>.</p>';
    STD.lists.forEach(function (l) {
      h += '<details class="sect"><summary><span class="ic">' + ic(l.target === "store" ? "home" : "user", 20) + '</span><span class="t"><b>' + esc(l.title) + "</b><span>" + esc(l.sub) + " · " + stItems(l).length + ' пунктів</span></span><span class="chev">' + ic("next", 16) + '</span></summary><div class="in">';
      l.blocks.forEach(function (b) { h += "<h3>" + esc(b.title) + '</h3><ul class="pl">' + b.items.map(function (it) { return "<li>" + esc(it.t) + "</li>"; }).join("") + "</ul>"; });
      h += "</div></details>";
    });
    stShell("Що перевіряємо", h);
  }

  /* ---------- router ---------- */
  function mustIds() {
    var r = role();
    if (/склад|комірник/i.test(r)) return ["pravyla", "sklad"];
    if (isCC() && !isStore()) return ["pravyla", "basics", "posluhy", "sales"];
    var base = ["pravyla", "basics", "posluhy", "kasa", "samovyviz", "perevirky"];
    if (isLead()) base.push("mg-role");
    if (/сервіс/i.test(r)) base.push("sm");
    return base;
  }
  function mustCats() { return mustIds().map(cat).filter(function (c) { return c && canSee(c); }); }
  function mustCard() {
    var cs = mustCats(); if (!cs.length) return "";
    var ok = cs.filter(examPassed).length; if (ok === cs.length) return "";
    var nx = cs.filter(function (c) { return !examPassed(c); })[0];
    return '<a class="must" href="#/must"><span class="ic">' + ic("list", 22) + '</span><span class="t"><small>Обов\'язково для твоєї посади</small><b>Склади ' + cs.length + ' іспитів · готово ' + ok + '</b><span>Далі: ' + esc(nx.title) + '</span><div class="bar"><i style="width:' + Math.round(ok / cs.length * 100) + '%"></i></div></span><span class="chev">' + ic("next", 18) + "</span></a>";
  }
  function viewMust() {
    var cs = mustCats(), ok = cs.filter(examPassed).length;
    var h = '<div class="hello"><p class="eyebrow">Обов\'язкове навчання</p><h1>Для твоєї посади</h1><p class="sub">' + esc(role() || "Працівник") + ": пройди уроки і склади іспит кожного розділу. Готово " + ok + " з " + cs.length + ".</p></div><div class=\"list\">";
    cs.forEach(function (c, i) { var p = catProgress(c), ex = examPassed(c); h += '<a class="row" href="#/c/' + c.id + '"><span class="ic">' + cic(c.id, 20) + '</span><span class="t"><b>' + (i + 1) + ". " + esc(c.title) + "</b><span>" + (ex ? "Іспит складено · " + results[bestKey(c.id, "exam")] + "%" : "Уроки " + p + "% · іспит не складено") + "</span></span>" + (ex ? '<span class="badge ok">✓</span>' : "") + '<span class="chev">' + ic("next", 18) + "</span></a>"; });
    shell("Обов'язкове", true, h + "</div>");
  }
  function newsHtml() {
    var N = (JB.NEWS || []).slice(0, 3); if (!N.length) return "";
    return '<div class="group"><h2>Нове в Академії</h2><div class="list">' + N.map(function (n) { return '<a class="row" href="' + n.h + '"><span class="t"><b>' + esc(n.t) + "</b><span>" + esc(n.d) + '</span></span><span class="chev">' + ic("next", 18) + "</span></a>"; }).join("") + "</div></div>";
  }
  function viewCert(id) {
    var c = cat(id); if (!c || !examPassed(c)) return viewHome();
    var r = results[bestKey(c.id, "exam")], d = load("jb_certd", {}); if (!d[id]) { d[id] = new Date().toLocaleDateString("uk-UA", { day: "numeric", month: "long", year: "numeric" }); save("jb_certd", d); }
    var h = '<div class="cert"><div class="cert-in"><div class="cert-logo">JUST<span>BUY</span> · Академія</div><p class="cert-k">Сертифікат</p><p class="cert-s">засвідчує, що</p><h1>' + esc(fullName(user)) + '</h1><p class="cert-s">успішно склав(-ла) іспит</p><h2>«' + esc(c.title) + '»</h2><div class="cert-row"><span><b>' + r + '%</b><small>результат</small></span><span><b>' + c.lessons.length + '</b><small>уроків</small></span><span><b>' + esc(d[id]) + '</b><small>дата</small></span></div><div class="cert-seal">' + ic("award", 44) + "</div></div></div>";
    h += '<div class="btns noprint"><button class="btn" onclick="window.print()">Зберегти PDF або надрукувати</button><a class="btn ghost" href="#/c/' + c.id + '">До розділу</a></div>';
    shell("Сертифікат", true, h);
  }
  function viewHealth() {
    var cs = CATS.filter(function (c) { return c && c.lessons; }), rows = [], tot = 0, todo = [];
    cs.forEach(function (c) {
      var q = 0, n = 0; c.lessons.forEach(function (l) { q += (l.quiz || []).length; var t = JSON.stringify(l), m = t.match(/\[уточнити[^\]]*\]/g) || []; n += m.length; m.forEach(function (x) { todo.push([c, l, x]); }); });
      tot += n; rows.push([c, q, n]);
    });
    var h = '<div class="hello"><p class="eyebrow">Для керівника</p><h1>Стан контенту</h1><p class="sub">Що вже є в Академії і що треба уточнити, щоб матеріали були точними.</p></div>';
    var L = 0, Q = 0; rows.forEach(function (r) { L += r[0].lessons.length; Q += r[1]; });
    h += '<div class="kpis"><div><b>' + rows.length + '</b><span>розділів</span></div><div><b>' + L + '</b><span>уроків</span></div><div><b>' + Q + '</b><span>питань</span></div><div><b>' + tot + '</b><span>«уточнити»</span></div></div>';
    h += '<h2>Треба уточнити (' + todo.length + ')</h2><div class="list">' + todo.map(function (x) { return '<a class="row" href="#/c/' + x[0].id + "/l/" + x[1].id + '"><span class="t"><b>' + esc(x[2].replace(/^\[уточнити:?\s*|\]$/g, "") || "уточнити") + "</b><span>" + esc(x[0].title) + " · " + esc(noEmoji(x[1].title)) + '</span></span><span class="chev">' + ic("next", 18) + "</span></a>"; }).join("") + "</div>";
    h += '<h2>Чернетки</h2><div class="list">' + rows.filter(function (r) { return r[0].draft; }).map(function (r) { return '<a class="row" href="#/c/' + r[0].id + '"><span class="t"><b>' + esc(r[0].title) + "</b><span>" + r[0].lessons.length + " уроків · потрібні реальні процеси</span></span></a>"; }).join("") + "</div>";
    h += '<h2>Усі розділи</h2><div class="list">' + rows.map(function (r) { return '<a class="row" href="#/c/' + r[0].id + '"><span class="t"><b>' + esc(r[0].title) + "</b><span>" + r[0].lessons.length + " уроків · " + r[1] + " питань · оновлено " + esc(r[0].updated || "—") + (r[2] ? " · уточнити: " + r[2] : "") + "</span></span></a>"; }).join("") + "</div>";
    shell("Стан контенту", true, h);
  }
  function route() {
    if (!user) return viewLogin();
    var p = (location.hash || "#/").slice(2).split("/");
    if (p[0] === "search") return viewSearch(decodeURIComponent(p.slice(1).join("/")).trim());
    if (p[0] === "me") return viewMe();
    if (p[0] === "st") {
      switch (p[1]) {
        case "new": return viewStNew(p[2]);
        case "run": return viewStRun(p[2], p[3]);
        case "v": return viewStCheck(p[2]);
        case "e": return user.checker ? viewStEmp(p[2], false) : viewStEmp(user.id, true);
        case "std": return viewStStd();
        default: return viewSt();
      }
    }
    if (p[0] === "s") return viewSpace(p[1]);
    if (p[0] === "review") return viewReview();
    if (p[0] === "onboard") return viewOnboard();
    if (p[0] === "train") return p[1] === "lead" ? viewTrainList(true) : p[1] ? viewTrain(p[1]) : viewTrainList();
    if (p[0] === "team") return viewTeam();
    if (p[0] === "cert") return viewCert(p[1]);
    if (p[0] === "must") return viewMust();
    if (p[0] === "shop") return viewShop();
    if (p[0] === "health") return isLead() || user.admin ? viewHealth() : viewHome();
    if (p[0] === "c") {
      var c = cat(p[1]); if (!c || !canSee(c)) return viewHome();
      switch (p[2]) {
        case "l": return viewLesson(c, p[3]);
        case "q": var l = c.lessons.filter(function (x) { return x.id === p[3]; })[0]; return l ? runQuiz(c, l.id, "Тест: " + l.title.replace(/^\d+\.\s*/, ""), l.quiz) : viewLearn(c);
        case "sku": return viewSku(c);
        case "s": return viewSkuOne(c, p[3]);
        case "cmp": return viewCmp(c);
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
  if (user && CFG.API_URL) api({ action: "progress", id: user.id, pin: user.pin }).then(function (r) { if (r.ok && r.user) { user.first = r.user.first; user.last = r.user.last; user.checker = !!r.user.checker; if (user.role !== r.user.role) { user.role = r.user.role; SIDX = null; save(LS_USER, user); route(); } else save(LS_USER, user); } if (r.ok && r.results) { mergeResults(r.results); } else if (r.ok === false && r.auth === false) { localStorage.removeItem(LS_USER); user = null; route(); } }).catch(function () {});
})();
