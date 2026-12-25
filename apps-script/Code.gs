/**
 * Академія JustBuy: вхід співробітників і збереження результатів тестів.
 * Встановлення: Google Таблиця → Розширення → Apps Script → вставити цей код →
 * Розгорнути → Нове розгортання → Тип «Веб-застосунок» → Виконувати як: Я, Доступ: Усі → Розгорнути.
 * Отриману адресу (закінчується на /exec) вставити в config.js → API_URL.
 *
 * Аркуш «Співробітники»: ID | Ім'я | Прізвище | PIN | Посада | Активний
 * Активний: «так» = може входити (нова реєстрація отримує «так» одразу), «ні» = доступ закрито.
 * Роль керівника при реєстрації не дається: її ставить керівник у колонці «Посада».
 * ID заповнюється сам при першому вході. Результати прив'язані до ID, тому ім'я можна міняти без втрати історії.
 *
 * Чек-листи стандартів: стовпець «Чек-листи» в аркуші «Співробітники» (з'явиться сам).
 * «так» = людина може проводити перевірки (директор магазину, відповідальний за зміну).
 * Посада зі словом «директор» або «керівник» має доступ автоматично.
 * Перевірки пишуться в аркуші «Чек-листи» (одна перевірка = рядок) і «Чек-листи: пункти» (один пункт = рядок).
 * Аркуш «Помилки» (створюється сам): Дата | ID | Співробітник | Розділ | Тест | Ключ питання | Питання.
 * Аркуш «KPI» (заповнює керівник): ID | Місяць | далі будь-які показники (ТО, АСС %, Сервіси %).
 *   Екран «Команда» показує останній місяць кожного співробітника.
 * Екран «Команда» бачить той, у кого в колонці «Посада» є слово «Керівник», «Директор», «Адмін» або «Власник».
 *
 * Оновлення скрипта: вставити новий код → Зберегти → Розгорнути → Керування розгортаннями →
 * олівець → Версія: «Нова версія» → Розгорнути. Адреса /exec не зміниться.
 */

var SHEET_STAFF = 'Співробітники';
var SHEET_RESULTS = 'Результати';
var PASS = 80;
var SHEET_CHECKS = 'Чек-листи';
var SHEET_ITEMS = 'Чек-листи: пункти';
var COL_CHECKER = 'Чек-листи';
var SHEET_ERR = 'Помилки';
var SHEET_KPI = 'KPI';
var LEAD_RE = /керівн|директор|адмін|власник|менеджер магаз/i;

function doGet(e) {
  var p = (e && e.parameter) || {};
  var out;
  try {
    if (p.action === 'login') out = login_(p);
    else if (p.action === 'result') out = saveResult_(p);
    else if (p.action === 'progress') out = progress_(p);
    else if (p.action === 'rename') out = rename_(p);
    else if (p.action === 'register') out = register_(p);
    else if (p.action === 'staff') out = staffList_(p);
    else if (p.action === 'checks') out = checks_(p);
    else if (p.action === 'checkDelete') out = checkDelete_(p);
    else if (p.action === 'team') out = team_(p);
    else out = { ok: true, service: 'JB Academy' };
  } catch (err) {
    out = { ok: false, error: String(err) };
  }
  return json_(out);
}

/* POST використовується для збереження перевірки: відповіді не влазять в адресу запиту */
function doPost(e) {
  var out;
  try {
    var p = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (p.action === 'checkSave') out = checkSave_(p);
    else out = { ok: false, error: 'Невідома дія' };
  } catch (err) {
    out = { ok: false, error: String(err) };
  }
  return json_(out);
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function norm_(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[ʼ'’`]/g, "'"); }
function staff_() { return SpreadsheetApp.getActive().getSheetByName(SHEET_STAFF); }
function isActive_(v) { var a = norm_(v); return a === 'так' || a === 'yes'; }
function toUser_(r, row) { return { row: row, id: String(r[0]), first: String(r[1]).trim(), last: String(r[2]).trim(), role: String(r[4]).trim(), checker: isChecker_(r) }; }

/* Хто може проводити перевірки: «так» у стовпці «Чек-листи» або посада директора / керівника */
var CHECKER_COL_ = null;
function checkerCol_() {
  if (CHECKER_COL_ != null) return CHECKER_COL_;
  var sh = staff_(); if (!sh) return (CHECKER_COL_ = -1);
  var head = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 6)).getDisplayValues()[0];
  for (var i = 0; i < head.length; i++) if (norm_(head[i]) === norm_(COL_CHECKER)) return (CHECKER_COL_ = i);
  var c = Math.max(sh.getLastColumn(), 6) + 1;
  sh.getRange(1, c).setValue(COL_CHECKER).setFontWeight('bold');
  return (CHECKER_COL_ = c - 1);
}
function isChecker_(r) {
  var c = checkerCol_();
  if (c >= 0 && isActive_(r[c])) return true;
  return /директор|керівник/i.test(String(r[4] || ''));
}

/* Вхід по імені, прізвищу та PIN */
function findByName_(first, last, pin) {
  var sh = staff_(); if (!sh) return null;
  var rows = sh.getDataRange().getDisplayValues();
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (norm_(r[1]) === norm_(first) && norm_(r[2]) === norm_(last) && String(r[3]).trim() === String(pin).trim() && isActive_(r[5])) {
      return ensureId_(sh, toUser_(r, i + 1));
    }
  }
  return null;
}

/* Перевірка для наступних запитів: ID + PIN */
function findById_(id, pin) {
  var sh = staff_(); if (!sh || !id) return null;
  var rows = sh.getDataRange().getDisplayValues();
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (String(r[0]) === String(id) && String(r[3]).trim() === String(pin).trim() && isActive_(r[5])) return toUser_(r, i + 1);
  }
  return null;
}

function ensureId_(sh, u) {
  if (u.id) return u;
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var ids = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map(function (x) { return Number(x[0]) || 0; });
    u.id = String(Math.max.apply(null, ids.concat([0])) + 1);
    sh.getRange(u.row, 1).setValue(u.id);
  } finally { lock.releaseLock(); }
  return u;
}

function status_(first, last, pin) {
  var sh = staff_(); if (!sh) return '';
  var rows = sh.getDataRange().getDisplayValues();
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (norm_(r[1]) === norm_(first) && norm_(r[2]) === norm_(last) && String(r[3]).trim() === String(pin).trim()) return norm_(r[5]);
  }
  return '';
}

function register_(p) {
  var first = String(p.first || '').trim(), last = String(p.last || '').trim(), pin = String(p.pin || '').trim(), role = String(p.role || '').trim();
  if (!first || !last) return { ok: false, error: "Введи ім'я і прізвище" };
  if (!/^\d{4}$/.test(pin)) return { ok: false, error: 'PIN має бути з 4 цифр' };
  var sh = staff_();
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var rows = sh.getDataRange().getDisplayValues();
    for (var i = 1; i < rows.length; i++) {
      if (norm_(rows[i][1]) === norm_(first) && norm_(rows[i][2]) === norm_(last)) {
        return { ok: false, error: 'Такий співробітник уже є. Якщо забув PIN, звернись до керівника.' };
      }
    }
    var ids = rows.slice(1).map(function (r) { return Number(r[0]) || 0; });
    var id = String(Math.max.apply(null, ids.concat([0])) + 1);
    if (LEAD_RE.test(role)) role = 'Інше';
    sh.appendRow([id, first, last, "'" + pin, role.slice(0, 40), 'так']);
  } finally { lock.releaseLock(); }
  var u = findByName_(first, last, pin);
  return u ? { ok: true, user: pub_(u), results: [] } : { ok: true };
}

function pub_(u) { return { id: u.id, first: u.first, last: u.last, role: u.role, checker: !!u.checker }; }

function login_(p) {
  var u = findByName_(p.first, p.last, p.pin);
  if (!u && status_(p.first, p.last, p.pin) === 'очікує') return { ok: false, auth: false, error: 'Заявку отримано. Чекай, поки керівник підтвердить доступ.' };
  if (!u) return { ok: false, auth: false, error: "Невірне ім'я, прізвище або PIN. Звернись до керівника." };
  return { ok: true, user: pub_(u), results: best_(u.id) };
}

function rename_(p) {
  var u = findById_(p.id, p.pin);
  if (!u) return { ok: false, auth: false, error: 'Немає доступу' };
  var first = String(p.first || '').trim(), last = String(p.last || '').trim();
  if (!first || !last) return { ok: false, error: "Ім'я і прізвище не можуть бути порожніми" };
  staff_().getRange(u.row, 2, 1, 2).setValues([[first, last]]);
  u.first = first; u.last = last;
  return { ok: true, user: pub_(u) };
}

function saveResult_(p) {
  var u = findById_(p.id, p.pin);
  if (!u) return { ok: false, auth: false, error: 'Немає доступу' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var pct = Number(p.pct) || 0;
    SpreadsheetApp.getActive().getSheetByName(SHEET_RESULTS).appendRow([
      new Date(), u.id, u.first + ' ' + u.last, u.role, String(p.catTitle || p.cat).slice(0, 80), String(p.testTitle || p.test).slice(0, 120),
      Number(p.score) || 0, Number(p.max) || 0, pct, pct >= PASS ? 'так' : 'ні', String(p.cat).slice(0, 40), String(p.test).slice(0, 60)
    ]);
    if (p.wrong) {
      var es = sheet_(SHEET_ERR, ['Дата', 'ID', 'Співробітник', 'Розділ', 'Тест', 'Ключ питання', 'Питання']);
      var now = new Date();
      String(p.wrong).split('\n').slice(0, 6).forEach(function (line) {
        var i = line.indexOf('~'); if (i < 0) return;
        es.appendRow([now, u.id, u.first + ' ' + u.last, String(p.catTitle || p.cat).slice(0, 80), String(p.testTitle || p.test).slice(0, 120), line.slice(0, i).slice(0, 60), line.slice(i + 1).slice(0, 120)]);
      });
    }
  } finally { lock.releaseLock(); }
  return { ok: true };
}

function progress_(p) {
  var u = findById_(p.id, p.pin);
  if (!u) return { ok: false, auth: false };
  return { ok: true, user: pub_(u), results: best_(u.id) };
}

function best_(id) {
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET_RESULTS);
  if (!sh || sh.getLastRow() < 2) return [];
  var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 12).getValues();
  var best = {};
  rows.forEach(function (r) {
    if (String(r[1]) !== String(id)) return;
    var k = r[10] + '/' + r[11];
    if (!best[k] || Number(r[8]) > best[k].pct) best[k] = { cat: r[10], test: r[11], pct: Number(r[8]) };
  });
  return Object.keys(best).map(function (k) { return best[k]; });
}

/* ---------- Чек-листи стандартів ---------- */
var CHECK_HEAD = ['Дата', 'ID перевірки', 'Перевіряв', 'ID співробітника', 'Співробітник', 'Посада', 'ID чек-листа', 'Чек-лист', 'Ок', 'Не ок', 'Не застосовно', '%', 'Загальний коментар', 'Відповіді (для сайту)', 'ID перевіряючого'];
var ITEM_HEAD = ['ID перевірки', 'Дата', 'Співробітник', 'Чек-лист', 'Блок', 'Пункт', 'Оцінка', 'Коментар', 'Перевіряв', 'ID пункту'];

function sheet_(name, head) {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

/* Список активних співробітників для вибору в чек-листі */
function staffList_(p) {
  var u = findById_(p.id, p.pin);
  if (!u) return { ok: false, auth: false };
  if (!u.checker) return { ok: false, error: 'Немає доступу до чек-листів' };
  var sh = staff_(), rows = sh.getDataRange().getDisplayValues(), list = [];
  for (var i = 1; i < rows.length; i++) {
    if (!isActive_(rows[i][5]) || !String(rows[i][1]).trim()) continue;
    list.push(pub_(ensureId_(sh, toUser_(rows[i], i + 1))));
  }
  return { ok: true, staff: list };
}

function checkSave_(p) {
  var u = findById_(p.id, p.pin);
  if (!u) return { ok: false, auth: false, error: 'Немає доступу' };
  if (!u.checker) return { ok: false, error: 'Немає доступу до чек-листів' };
  var c = p.check || {};
  if (!c.uid || !c.list || !c.items || !c.items.length) return { ok: false, error: 'Порожня перевірка' };
  var sh = sheet_(SHEET_CHECKS, CHECK_HEAD), shi = sheet_(SHEET_ITEMS, ITEM_HEAD);
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    if (sh.getLastRow() > 1) {
      var ids = sh.getRange(2, 2, sh.getLastRow() - 1, 1).getDisplayValues();
      for (var i = 0; i < ids.length; i++) if (ids[i][0] === String(c.uid)) return { ok: true, dup: true };
    }
    var ok = 0, no = 0, na = 0;
    c.items.forEach(function (x) { if (x.v === 'ok') ok++; else if (x.v === 'no') no++; else na++; });
    var pct = ok + no ? Math.round(ok * 100 / (ok + no)) : 0;
    var when = c.date ? new Date(c.date) : new Date();
    var by = u.first + ' ' + u.last;
    var answers = JSON.stringify({ items: c.items.map(function (x) { return [x.i, x.v, x.c || '']; }) });
    sh.appendRow([when, String(c.uid), by, String(c.emp || ''), String(c.empName || '').slice(0, 80), String(c.empRole || '').slice(0, 40),
      String(c.list).slice(0, 40), String(c.listTitle || c.list).slice(0, 80), ok, no, na, pct, String(c.comment || '').slice(0, 2000), answers, u.id]);
    var v = { ok: 'ок', no: 'не ок', na: 'н/з' };
    var rows = c.items.map(function (x) {
      return [String(c.uid), when, String(c.empName || ''), String(c.listTitle || c.list), String(x.b || ''), String(x.t || x.i), v[x.v] || 'н/з', String(x.c || '').slice(0, 1000), by, String(x.i)];
    });
    shi.getRange(shi.getLastRow() + 1, 1, rows.length, ITEM_HEAD.length).setValues(rows);
  } finally { lock.releaseLock(); }
  return { ok: true };
}

/* Історія перевірок: керівник бачить усі, співробітник лише свої */
function checks_(p) {
  var u = findById_(p.id, p.pin);
  if (!u) return { ok: false, auth: false };
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET_CHECKS);
  if (!sh || sh.getLastRow() < 2) return { ok: true, checks: [], checker: u.checker };
  var rows = sh.getRange(2, 1, sh.getLastRow() - 1, CHECK_HEAD.length).getValues(), out = [];
  rows.forEach(function (r) {
    if (!u.checker && String(r[3]) !== String(u.id)) return;
    var a = {}; try { a = JSON.parse(r[13] || '{}'); } catch (e) {}
    out.push({ uid: String(r[1]), date: r[0] instanceof Date ? r[0].toISOString() : String(r[0]), by: String(r[2]), byId: String(r[14] || ''),
      emp: String(r[3]), empName: String(r[4]), empRole: String(r[5]), list: String(r[6]), listTitle: String(r[7]), comment: String(r[12] || ''),
      items: (a.items || []).map(function (x) { return { i: x[0], v: x[1], c: x[2] }; }) });
  });
  return { ok: true, checks: out, checker: u.checker };
}

/* Видалити помилкову перевірку (лише той, хто її провів) */
function checkDelete_(p) {
  var u = findById_(p.id, p.pin);
  if (!u) return { ok: false, auth: false };
  if (!u.checker) return { ok: false, error: 'Немає доступу' };
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(SHEET_CHECKS), shi = ss.getSheetByName(SHEET_ITEMS);
    if (sh && sh.getLastRow() > 1) {
      var r = sh.getRange(2, 1, sh.getLastRow() - 1, CHECK_HEAD.length).getDisplayValues();
      for (var i = r.length - 1; i >= 0; i--) {
        if (r[i][1] !== String(p.uid)) continue;
        if (r[i][14] && r[i][14] !== String(u.id)) return { ok: false, error: 'Видалити може лише той, хто проводив перевірку' };
        sh.deleteRow(i + 2);
      }
    }
    if (shi && shi.getLastRow() > 1) {
      var ri = shi.getRange(2, 1, shi.getLastRow() - 1, 1).getDisplayValues();
      for (var j = ri.length - 1; j >= 0; j--) if (ri[j][0] === String(p.uid)) shi.deleteRow(j + 2);
    }
  } finally { lock.releaseLock(); }
  return { ok: true };
}

/* Дані для екрана «Команда»: тільки для керівника */
function team_(p) {
  var me = findById_(p.id, p.pin);
  if (!me) return { ok: false, auth: false, error: 'Немає доступу' };
  if (!LEAD_RE.test(me.role)) return { ok: false, error: 'Екран «Команда» доступний керівнику' };
  var staff = staff_().getDataRange().getDisplayValues().slice(1).filter(function (r) { return r[0] && isActive_(r[5]); });
  var by = {};
  staff.forEach(function (r) { by[String(r[0])] = { id: String(r[0]), name: (String(r[1]) + ' ' + String(r[2])).trim(), role: String(r[4]), lessons: 0, exams: 0, trainer: 0, mentor: 0, last: null, res: {}, _t: {} }; });
  var rs = SpreadsheetApp.getActive().getSheetByName(SHEET_RESULTS);
  if (rs && rs.getLastRow() > 1) {
    rs.getRange(2, 1, rs.getLastRow() - 1, 12).getValues().forEach(function (r) {
      var u = by[String(r[1])]; if (!u) return;
      var d = r[0] instanceof Date ? r[0] : new Date(r[0]);
      if (!u.last || d > u.last) u.last = d;
      var cat = String(r[10]), test = String(r[11]), k = cat + '/' + test, sc = Number(r[8]) || 0, ok = sc >= PASS;
      if (cat && test) { var e = u.res[k]; if (!e) u.res[k] = [sc, 1]; else { e[1]++; if (sc > e[0]) e[0] = sc; } }
      if (!ok || u._t[k]) return; u._t[k] = 1;
      if (cat === 'onboard') u.mentor++;
      else if (cat === 'trainer') u.trainer++;
      else if (test === 'exam') u.exams++;
      else u.lessons++;
    });
  }
  var kpiHead = [], ks = SpreadsheetApp.getActive().getSheetByName(SHEET_KPI);
  if (ks && ks.getLastRow() > 1) {
    var kv = ks.getDataRange().getDisplayValues(); kpiHead = kv[0].slice(2).filter(String);
    var lastM = {};
    kv.slice(1).forEach(function (r) { var u = by[String(r[0])]; if (!u) return; var m = String(r[1]); if (!lastM[u.id] || m >= lastM[u.id]) { lastM[u.id] = m; u.kpi = r.slice(2, 2 + kpiHead.length); } });
    if (kpiHead.length) kpiHead = ['Місяць'].concat(kpiHead);
    Object.keys(by).forEach(function (id) { if (by[id].kpi) by[id].kpi = [lastM[id]].concat(by[id].kpi); });
  }
  var hard = [], es = SpreadsheetApp.getActive().getSheetByName(SHEET_ERR);
  if (es && es.getLastRow() > 1) {
    var cnt = {}, since = new Date(Date.now() - 60 * 864e5);
    es.getRange(2, 1, es.getLastRow() - 1, 7).getValues().forEach(function (r) {
      var d = r[0] instanceof Date ? r[0] : new Date(r[0]); if (d < since) return;
      var k = String(r[5]); if (!cnt[k]) cnt[k] = { key: k, text: String(r[6]), cat: String(r[3]), n: 0 }; cnt[k].n++;
    });
    hard = Object.keys(cnt).map(function (k) { return cnt[k]; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 15);
  }
  return { ok: true, staff: Object.keys(by).map(function (id) { var u = by[id]; delete u._t; if (u.last) u.last = u.last.toISOString(); return u; }), kpiHead: kpiHead, hard: hard };
}
