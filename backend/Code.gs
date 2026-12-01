/* 急診室小醫師｜On Call: ED — 成績單收件後端(Google Apps Script)
 *
 * 作用:學員做完前測或後測時,遊戲把成績單(一段文字)POST 到這裡,寫進這份試算表的「sheets」工作表;
 *       教師在遊戲的「教師/規則檢視 → 批次統計」輸入教師金鑰,就能把全部成績單載回去驗證與統計。
 * 這裡只負責「收」和「給」,不計分也不驗證:分數一律由遊戲端依動作紀錄重算,所以有人亂投也不會影響統計。
 *
 * 安裝步驟見 backend/README.md。金鑰放在「專案設定 → 指令碼屬性」的 TEACHER_KEY,不要寫在這個檔案裡。
 */
var TAB = 'sheets';
var CHUNK = 45000;          // 試算表單一儲存格上限 50,000 字元,成績單太長時分欄存放
var MAX_LEN = 400000;       // 單張成績單長度上限,超過就拒收
var HEAD = ['received', 'id', 'test', 'phase', 'form', 'total', 'client_time', 'sheet_1', 'sheet_2', 'sheet_3', 'sheet_4', 'sheet_5', 'sheet_6', 'sheet_7', 'sheet_8', 'sheet_9'];

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function tab_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(); var sh = ss.getSheetByName(TAB);
  if (!sh) { sh = ss.insertSheet(TAB); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function clip_(v, n) { return String(v == null ? '' : v).slice(0, n); }

function doGet() { return json_({ ok: true, service: 'oncall-ed', version: 1 }); }

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.action === 'list') return list_(d);
    var sheet = String(d.sheet || '');
    if (!/^OCED1\.[0-9A-Z-]+\..+/.test(sheet) || sheet.length > MAX_LEN) return json_({ ok: false, why: 'format' });
    var cells = []; for (var i = 0; i < sheet.length; i += CHUNK) cells.push(sheet.slice(i, i + CHUNK));
    var lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      // 開頭加單引號,避免試算表把「=」「+」開頭的文字當成公式
      tab_().appendRow([new Date(), "'" + clip_(d.who, 40), clip_(d.track, 10), clip_(d.phase, 10), clip_(d.form, 4), Number(d.total) || 0, "'" + clip_(d.at, 30)].concat(cells));
    } finally { lock.releaseLock(); }
    return json_({ ok: true });
  } catch (err) { return json_({ ok: false, why: 'error' }); }
}

function list_(d) {
  var key = PropertiesService.getScriptProperties().getProperty('TEACHER_KEY');
  if (!key || String(d.key || '') !== key) return json_({ ok: false, why: 'key' });
  var sh = tab_(); var n = sh.getLastRow(); if (n < 2) return json_({ ok: true, sheets: [] });
  var rows = sh.getRange(2, 8, n - 1, HEAD.length - 7).getValues();
  var out = rows.map(function (r) { return r.join(''); }).filter(function (x) { return x; });
  return json_({ ok: true, sheets: out });
}
