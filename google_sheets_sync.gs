/**
 * GetHuge — Optional Google Sheets Sync Backend
 *
 * Setup:
 * 1. Open your "TrainWise Workouts" Google Sheet.
 * 2. Click Extensions -> Apps Script.
 * 3. Delete any default code and paste this entire file.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 * 5. Set "Execute as: Me" and "Who has access: Anyone".
 * 6. Click Deploy, authorize, and copy the Web App URL (ends in /exec).
 * 7. Paste that URL into GetHuge -> History -> Cloud Sync.
 */

const STATE_SHEET = 'GetHuge State';
const LOG_SHEET = 'GetHuge Log';

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(STATE_SHEET);
    if (!sh) {
      return jsonOut({ ok: true, state: null });
    }
    const raw = sh.getRange('A1').getValue();
    if (!raw) {
      return jsonOut({ ok: true, state: null });
    }
    return jsonOut({ ok: true, state: JSON.parse(raw), updatedAt: sh.getRange('B1').getValue() });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    // Save full backup JSON in GetHuge State (cell A1)
    let stateSh = ss.getSheetByName(STATE_SHEET);
    if (!stateSh) {
      stateSh = ss.insertSheet(STATE_SHEET);
      stateSh.hideSheet();
    }
    const stateObj = body.state || {};
    stateSh.getRange('A1').setValue(JSON.stringify(stateObj));
    stateSh.getRange('B1').setValue(new Date().toISOString());

    // Rebuild readable GetHuge Log sheet from history
    if (Array.isArray(stateObj.history)) {
      let logSh = ss.getSheetByName(LOG_SHEET);
      if (!logSh) {
        logSh = ss.insertSheet(LOG_SHEET);
      }
      logSh.clear();
      const rows = [['Date', 'Program', 'Week', 'Day', 'Focus', 'Duration (s)', 'Exercise', 'Prescription', 'Set', 'Weight', 'Reps', 'Unit', 'Note']];
      stateObj.history.forEach((sess) => {
        const d = sess.date ? new Date(sess.date).toLocaleDateString() : '';
        (sess.exercises || []).forEach((ex) => {
          (ex.sets || []).forEach((s, idx) => {
            rows.push([
              d, sess.programName || '', sess.week || '', sess.dayLabel || '', sess.focus || '',
              sess.durationSec || '', ex.name || '', ex.prescription || '', idx + 1,
              s.weight || '', s.reps || '', sess.unit || 'lbs', ex.note || ''
            ]);
          });
        });
      });
      if (rows.length > 0) {
        logSh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
      }
    }

    return jsonOut({ ok: true, savedAt: new Date().toISOString() });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
