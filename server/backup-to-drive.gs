/**
 * Step2Code: automatic daily backup to Google Drive.
 *
 * Runs inside your own Google account (script.google.com), not on the website.
 * Every day it downloads the backup from the site and saves it in a Drive folder
 * called "Step2Code backups". It keeps the newest 30 and moves older ones to the bin.
 *
 * Setup (once):
 *  1. Render → your service → Environment → add BACKUP_TOKEN = a long random text (24+ characters). Save (the site restarts).
 *  2. Sign in to Google as step2code.help@gmail.com → open script.google.com → New project.
 *  3. Delete what is in the editor, paste this whole file, and click Save.
 *  4. Project Settings (gear icon) → Script Properties → Add script property:
 *       SITE   = https://step2code-2ud1.onrender.com   (later: https://step2code.in)
 *       TOKEN  = the same text as BACKUP_TOKEN in Render
 *  5. Back in the editor, choose the function "backupNow" and click Run. Allow the permissions Google asks for.
 *     A file appears in Drive → "Step2Code backups".
 *  6. Choose the function "setUpDailyBackup" and click Run once. From now on it runs every day around 2–3 AM.
 */

const FOLDER_NAME = 'Step2Code backups';
const KEEP = 30;

function backupNow() {
  const props = PropertiesService.getScriptProperties();
  const site = String(props.getProperty('SITE') || '').replace(/\/+$/, '');
  const token = props.getProperty('TOKEN');
  if (!site || !token) throw new Error('Add SITE and TOKEN in Project Settings → Script Properties first.');

  // the free Render plan may be asleep: the first try wakes it up, so try a few times
  let res;
  for (let i = 0; i < 3; i++) {
    res = UrlFetchApp.fetch(site + '/api/backup/auto', { headers: { 'x-backup-token': token }, muteHttpExceptions: true });
    if (res.getResponseCode() === 200) break;
    Utilities.sleep(30000);
  }
  if (res.getResponseCode() !== 200) throw new Error('Backup failed: ' + res.getResponseCode() + ' ' + res.getContentText().slice(0, 200));

  const folders = DriveApp.getFoldersByName(FOLDER_NAME);
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(FOLDER_NAME);
  const name = 'step2code-backup-' + Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd_HH-mm') + '.json';
  folder.createFile(name, res.getContentText(), 'application/json');

  // keep only the newest KEEP files
  const files = [];
  const it = folder.getFiles();
  while (it.hasNext()) files.push(it.next());
  files.sort((a, b) => b.getDateCreated() - a.getDateCreated());
  files.slice(KEEP).forEach((f) => f.setTrashed(true));
}

function setUpDailyBackup() {
  ScriptApp.getProjectTriggers().forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('backupNow').timeBased().everyDays(1).atHour(2).inTimezone('Asia/Kolkata').create();
}
