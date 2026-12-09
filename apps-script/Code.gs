/**
 * Академія JustBuy: вхід співробітників і збереження результатів тестів.
 * Встановлення: Google Таблиця → Розширення → Apps Script → вставити цей код →
 * Розгорнути → Нове розгортання → Тип «Веб-застосунок» → Виконувати як: Я, Доступ: Усі → Розгорнути.
 * Отриману адресу (закінчується на /exec) вставити в config.js → API_URL.
 *
 * Аркуш «Співробітники»: ID | Ім'я | Прізвище | PIN | Посада | Активний
 * Активний: «так» = може входити, «очікує» = нова заявка з реєстрації, «ні» = доступ закрито.
 * ID заповнюється сам при першому вході. Результати прив'язані до ID, тому ім'я можна міняти без втрати історії.
 */

var SHEET_STAFF = 'Співробітники';
var SHEET_RESULTS = 'Результати';
var PASS = 80;

function doGet(e) {
  var p = (e && e.parameter) || {};
  var out;
  try {
    if (p.action === 'login') out = login_(p);
    else if (p.action === 'result') out = saveResult_(p);
    else if (p.action === 'progress') out = progress_(p);
    else if (p.action === 'rename') out = rename_(p);
    else if (p.action === 'register') out = register_(p);
    else out = { ok: true, service: 'JB Academy' };
  } catch (err) {
    out = { ok: false, error: String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function norm_(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[ʼ'’`]/g, "'"); }
function staff_() { return SpreadsheetApp.getActive().getSheetByName(SHEET_STAFF); }
function isActive_(v) { var a = norm_(v); return a === 'так' || a === 'yes'; }
function toUser_(r, row) { return { row: row, id: String(r[0]), first: String(r[1]).trim(), last: String(r[2]).trim(), role: String(r[4]).trim() }; }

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
    sh.appendRow([id, first, last, "'" + pin, role.slice(0, 40), 'очікує']);
  } finally { lock.releaseLock(); }
  return { ok: true };
}

function pub_(u) { return { id: u.id, first: u.first, last: u.last, role: u.role }; }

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
