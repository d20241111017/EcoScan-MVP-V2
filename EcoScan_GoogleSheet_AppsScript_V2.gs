/**
 * EcoScan ByteMind – Google Sheet connector (MVP V2 · Kolej Za'ba)
 * -----------------------------------------
 * Saves EcoScan data (sign-ups, scans, feedback, full-bin reports) into this
 * Google Sheet, and lets the "Bin Reports" page read the full-bin reports.
 *
 * HOW TO USE
 * 1. Create a new Google Sheet (e.g. "EcoScan Data").
 * 2. Extensions → Apps Script. Delete everything there and paste this file.
 * 3. Click Deploy → New deployment → type: Web app
 *      Execute as: Me
 *      Who has access: Anyone
 *    → Deploy → Authorize access (choose your Google account → Allow).
 * 4. Copy the "Web app URL" (ends with /exec) and put it in index.html:
 *      const SHEET_URL = "https://script.google.com/macros/s/.../exec";
 *
 * Each type of data gets its own tab in the Sheet:
 *   ecoscan-users     – user_id (anonymous), role, phone (optional), block
 *   ecoscan-scans     – each question/photo, the AI's bin, sources (RAG), ms
 *   ecoscan-feedback  – 👍 / 👎 on answers
 *   ecoscan-binfull   – full-bin reports (block, bin type, where, status)
 *
 * V2 CHANGES: block column added to the public Bin Reports data; phone
 * numbers and user IDs are never returned by doGet.
 * UPDATING AN EXISTING DEPLOYMENT (keeps the same /exec URL):
 *   Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy
 */

const BIN_TAB = 'ecoscan-binfull';
// Only these columns are shown on the public Bin Reports page
// (no user IDs, roles or phone numbers).
const PUBLIC_COLUMNS = ['report_id', 'college', 'collegeName', 'block', 'location', 'source',
                        'status', 'time', 'time_local', 'cleared_time'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.form === 'clear') {
      markCleared_(data.report_id);
    } else if (data.form) {
      appendRow_(String(data.form), data);
    }
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error: ' + err);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const type = (e && e.parameter && e.parameter.type) || '';
  if (type !== 'binfull') return json_({ ok: true });

  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BIN_TAB);
  if (!sh || sh.getLastRow() < 2) return json_({ rows: [] });

  const values = sh.getDataRange().getValues();
  const head = values.shift();
  const rows = values.slice(-300).reverse().map(function (r) {
    const o = {};
    PUBLIC_COLUMNS.forEach(function (k) {
      const i = head.indexOf(k);
      let v = i >= 0 ? r[i] : '';
      if (v instanceof Date) v = v.toISOString();
      o[k] = v;
    });
    return o;
  });
  return json_({ rows: rows });
}

/* ---------- helpers ---------- */
function appendRow_(tabName, data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(tabName);
  const keys = Object.keys(data).filter(function (k) { return k !== 'form'; });
  if (!sh) {
    sh = ss.insertSheet(tabName);
    sh.appendRow(keys);
    sh.setFrozenRows(1);
  }
  const head = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0];
  keys.forEach(function (k) {               // add any new column automatically
    if (head.indexOf(k) < 0) {
      head.push(k);
      sh.getRange(1, head.length).setValue(k);
    }
  });
  // Store as plain text so Sheets does not change the values
  sh.appendRow(head.map(function (h) {
    return data[h] === undefined ? '' : "'" + String(data[h]);
  }));
}

function markCleared_(reportId) {
  if (!reportId) return;
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BIN_TAB);
  if (!sh) return;
  const values = sh.getDataRange().getValues();
  const head = values[0];
  let idCol = head.indexOf('report_id');
  let stCol = head.indexOf('status');
  let clCol = head.indexOf('cleared_time');
  if (idCol < 0) return;
  if (stCol < 0) { head.push('status'); stCol = head.length - 1; sh.getRange(1, stCol + 1).setValue('status'); }
  if (clCol < 0) { head.push('cleared_time'); clCol = head.length - 1; sh.getRange(1, clCol + 1).setValue('cleared_time'); }
  for (let r = 1; r < values.length; r++) {
    if (String(values[r][idCol]) === String(reportId)) {
      sh.getRange(r + 1, stCol + 1).setValue('cleared');
      sh.getRange(r + 1, clCol + 1).setValue("'" + new Date().toISOString());
      break;
    }
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}