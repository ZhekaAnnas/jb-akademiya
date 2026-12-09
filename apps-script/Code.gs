/**
 * Академія JustBuy: вхід співробітників і збереження результатів тестів.
 * Встановлення: Google Таблиця → Розширення → Apps Script → вставити цей код →
 * Розгорнути → Нове розгортання → Тип «Веб-застосунок» → Виконувати як: Я, Доступ: Усі → Розгорнути.
 * Отриману адресу (закінчується на /exec) вставити в config.js → API_URL.
 */

var SHEET_STAFF = 'Співробітники';
var SHEET_RESULTS = 'Результати';

function doGet(e) {
  var p = (e && e.parameter) || {};
  var out;
  try {
    if (p.action === 'login') out = login_(p);
    else if (p.action === 'result') out = saveResult_(p);
    else if (p.action === 'progress') out = progress_(p);
    else out = { ok: true, service: 'JB Academy' };
  } catch (err) {
    out = { ok: false, error: String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function setup() {
  var ss = SpreadsheetApp.getActive();
  var st = ss.getSheetByName(SHEET_STAFF) || ss.insertSheet(SHEET_STAFF);
  if (st.getLastRow() === 0) {
    st.appendRow(['Прізвище та ім\'я', 'PIN', 'Посада', 'Активний']);
    st.appendRow(['Тестовий Продавець', '1111', 'Продавець', 'так']);
    st.getRange('A1:D1').setFontWeight('bold');
    st.setFrozenRows(1);
    st.getRange('B:B').setNumberFormat('@');
  }
  var rs = ss.getSheetByName(SHEET_RESULTS) || ss.insertSheet(SHEET_RESULTS);
  if (rs.getLastRow() === 0) {
    rs.appendRow(['Дата', 'Співробітник', 'Посада', 'Категорія', 'Тест', 'Правильно', 'З', '%', 'Зараховано', 'cat_id', 'test_id']);
    rs.getRange('A1:K1').setFontWeight('bold');
    rs.setFrozenRows(1);
  }
}

function norm_(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[ʼ'’`]/g, "'"); }

function findUser_(name, pin) {
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET_STAFF);
  if (!sh) return null;
  var rows = sh.getDataRange().getDisplayValues();
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    var active = norm_(r[3]);
    if (norm_(r[0]) === norm_(name) && String(r[1]).trim() === String(pin).trim() && active !== 'ні' && active !== 'no') {
      return { name: r[0], role: r[2] };
    }
  }
  return null;
}

function login_(p) {
  var u = findUser_(p.name, p.pin);
  if (!u) return { ok: false, auth: false, error: "Невірне ім'я або PIN. Звернись до керівника." };
  return { ok: true, name: u.name, role: u.role, results: best_(u.name) };
}

function saveResult_(p) {
  var u = findUser_(p.name, p.pin);
  if (!u) return { ok: false, auth: false, error: 'Немає доступу' };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var pct = Number(p.pct) || 0;
    SpreadsheetApp.getActive().getSheetByName(SHEET_RESULTS).appendRow([
      new Date(), u.name, u.role, String(p.catTitle || p.cat).slice(0, 80), String(p.testTitle || p.test).slice(0, 120),
      Number(p.score) || 0, Number(p.max) || 0, pct, pct >= 80 ? 'так' : 'ні', String(p.cat).slice(0, 40), String(p.test).slice(0, 60)
    ]);
  } finally { lock.releaseLock(); }
  return { ok: true };
}

function progress_(p) {
  var u = findUser_(p.name, p.pin);
  if (!u) return { ok: false, auth: false };
  return { ok: true, results: best_(u.name) };
}

function best_(name) {
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET_RESULTS);
  if (!sh || sh.getLastRow() < 2) return [];
  var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 11).getValues();
  var best = {};
  rows.forEach(function (r) {
    if (norm_(r[1]) !== norm_(name)) return;
    var k = r[9] + '/' + r[10];
    if (!best[k] || r[7] > best[k].pct) best[k] = { cat: r[9], test: r[10], pct: Number(r[7]) };
  });
  return Object.keys(best).map(function (k) { return best[k]; });
}
