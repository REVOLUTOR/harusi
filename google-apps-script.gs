/**
 * Harusi ya Nawazi & Anna: jumbe za wageni (guestbook)
 * Paste this whole file into Extensions > Apps Script of a new Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 *
 * The sheet "Jumbe" gets four columns: Muda | Jina | Ujumbe | Onyesha
 * To hide a message from the page, change its "Onyesha" cell to HAPANA (or FALSE).
 */
const SHEET_NAME = 'Jumbe';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Muda', 'Jina', 'Ujumbe', 'Onyesha']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Stops a name like "=HYPERLINK(...)" from running as a formula in the sheet
function safe_(s, max) {
  s = String(s || '').replace(/\s+$/g, '').slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  const items = rows
    .filter(r => r[1] && r[2] && String(r[3]).toUpperCase() !== 'HAPANA' && r[3] !== false)
    .map(r => ({ t: new Date(r[0]).getTime(), n: String(r[1]).replace(/^'/, ''), m: String(r[2]).replace(/^'/, '') }))
    .reverse()
    .slice(0, 500);
  return out_({ ok: true, items: items });
}

function doPost(e) {
  let d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false }); }
  const n = safe_(String(d.n || '').trim(), 60);
  const m = safe_(String(d.m || '').trim(), 500);
  if (!n || !m) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try { sheet_().appendRow([new Date(), n, m, 'NDIYO']); } finally { lock.releaseLock(); }
  return out_({ ok: true });
}
