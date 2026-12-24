// Owner-only standalone Apps Script, one project per recurring series.
// Enable the Calendar advanced service. See references/stack-mapping.md.
const HOUR = 3600000;

function settings() {
  const props = PropertiesService.getScriptProperties();
  const c = JSON.parse(props.getProperty('MEETING') || '{}');
  if (!c.calendarId || !c.seriesId || !c.folderId || !c.templateId || !c.trackerId ||
      !c.zone || !c.teamId || ![1, 2, 3].includes(c.stage) || !Array.isArray(c.people) ||
      c.people.length < 2 || c.people.length > 12 || !c.people.some(p => p.slack === c.owner) ||
      c.people.some(p => !p.email || !/^[UW][A-Z0-9]+$/.test(p.slack)) ||
      new Set(c.people.map(p => p.slack)).size !== c.people.length ||
      new Set(c.people.map(p => p.email.toLowerCase())).size !== c.people.length) {
    throw Error('Check MEETING and the approved one-to-one participant mapping.');
  }
  return c;
}

function slack(method, args) {
  const token = PropertiesService.getScriptProperties().getProperty('SLACK_BOT_TOKEN');
  if (!token) throw Error('Missing Slack bot credential.');
  let url = 'https://slack.com/api/' + method;
  const options = {headers: {Authorization: 'Bearer ' + token}, followRedirects: false};
  if (method === 'reactions.get') {
    url += '?' + Object.keys(args).map(k => k + '=' + encodeURIComponent(args[k])).join('&');
  } else {
    Object.assign(options, {method: 'post', contentType: 'application/json', payload: JSON.stringify(args)});
  }
  const result = JSON.parse(UrlFetchApp.fetch(url, options).getContentText());
  if (!result.ok) throw Error(method + ': ' + result.error);
  return result;
}

function participants(c, event) {
  if (event.attendeesOmitted || !event.start.dateTime) throw Error('Need full timed occurrence.');
  const guests = (event.attendees || []).filter(a => !a.resource);
  const addresses = new Set(guests.map(a => (a.email || '').toLowerCase()));
  addresses.add(event.organizer.email.toLowerCase());
  if (addresses.size !== c.people.length || c.people.some(p => !addresses.has(p.email.toLowerCase()))) {
    throw Error('Roster changed. Stop and review permissions before updating MEETING.');
  }
  return c.people.filter(p => !guests.some(a => a.email.toLowerCase() === p.email.toLowerCase() && a.responseStatus === 'declined'));
}

function restrictedFolder(c) {
  const folder = DriveApp.getFolderById(c.folderId);
  const authorized = c.people.map(p => p.email.toLowerCase());
  const editors = folder.getEditors().concat([folder.getOwner()]).map(p => p.getEmail().toLowerCase());
  if (folder.getSharingAccess() !== DriveApp.Access.PRIVATE || folder.getViewers().length ||
      editors.some(email => !authorized.includes(email)) || authorized.some(email => !editors.includes(email))) {
    throw Error('Use a restricted My Drive folder shared only with the approved participants as editors.');
  }
  return folder;
}

// A folder editor could have re-shared an individual Doc. Recheck the file
// before adding content or sending its URL, not just its parent.
function checkFile(file, editors) {
  const owner = file.getOwner().getEmail().toLowerCase();
  if (file.isTrashed() || file.getSharingAccess() !== DriveApp.Access.PRIVATE ||
      owner !== Session.getEffectiveUser().getEmail().toLowerCase() || file.getViewers().length ||
      file.getEditors().some(user => ![owner, ...editors].includes(user.getEmail().toLowerCase()))) {
    throw Error('Review the file owner and sharing permissions before continuing.');
  }
}

function instances(c, now) {
  const result = Calendar.Events.instances(c.calendarId, c.seriesId, {
    timeMin: new Date(now).toISOString(), timeMax: new Date(now + 120 * HOUR).toISOString(),
    showDeleted: false
  });
  if (result.nextPageToken) throw Error('Expected a single weekly series.');
  return (result.items || []).filter(e => e.status === 'confirmed' && Date.parse(e.start.dateTime) > now);
}

// Read-only check of service access, roster and destinations. Never log the token.
function preview() {
  const c = settings();
  if (slack('auth.test', {}).team_id !== c.teamId) throw Error('Wrong Slack workspace.');
  restrictedFolder(c);
  checkFile(DriveApp.getFileById(c.templateId), []);
  checkFile(DriveApp.getFileById(c.trackerId), []);
  if (!DocumentApp.openById(c.templateId).getBody().findText('CARRY_FORWARD')) {
    throw Error('Missing CARRY_FORWARD in the template.');
  }
  const tracker = SpreadsheetApp.openById(c.trackerId);
  tracker.getSheetByName('Actions').getLastRow();
  tracker.getSheetByName('Meetings').getLastRow();
  const now = Date.now();
  const events = instances(c, now);
  events.forEach(e => console.log(e.id, e.start.dateTime, participants(c, e).map(p => p.slack)));
  if (!events.length) throw Error('No occurrence to verify in the next five days. Try again inside the window.');
}

function install() {
  preview();
  stop();
  ScriptApp.newTrigger('coordinate').timeBased().everyMinutes(15).create();
}

function stop() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'coordinate')
    .forEach(t => ScriptApp.deleteTrigger(t));
}

// A missed tick catches up only the current step. All times are instants; the
// calendar (not a fixed weekly cron expression) determines DST and exceptions.
function tasks(stage, start, now, people, state) {
  if (now >= start || now < start - 120 * HOUR) return [];
  const due = start - (stage === 3 ? 24 : stage === 2 ? 0.25 : 0) * HOUR;
  const todo = [];
  const missing = people.filter(p => p.write !== false && !state.written[p.slack]);
  const read = stage === 3 && (now >= due || !missing.length);
  for (const person of people) {
    const id = person.slack;
    const add = kind => {
      if (!state.sent[kind + ':' + id]) todo.push({kind, id, due});
    };
    if (stage === 1) {
      if (now >= start - HOUR) add('room');
      continue;
    }
    if (missing.includes(person) && now >= start - 96 * HOUR) {
      if (!state.sent['write:' + id]) add('write');
      else if (now >= due - 2 * HOUR && now < due) add('writeReminder');
    }
    if (read && person.read !== false && !state.read[id]) {
      if (!state.sent['read:' + id]) add('read');
      else if (now >= start - 2 * HOUR) add('readReminder');
    }
  }
  return todo;
}

function prepareDocument(c, key, state, save) {
  // Recover the copy by its unique event ID if execution stopped before save().
  const folder = DriveApp.getFolderById(c.folderId);
  const files = folder.getFilesByName(key);
  const file = files.hasNext() ? files.next() : DriveApp.getFileById(c.templateId).makeCopy(key, folder);
  if (files.hasNext()) throw Error('Duplicate occurrence copies; review before sending.');
  state.doc = file.getId();
  save();
}

function refreshDocument(c, state, start) {
  const doc = DocumentApp.openById(state.doc);
  const body = doc.getBody();
  const date = Utilities.formatDate(new Date(start), c.zone, 'EEE, yyyy-MM-dd HH:mm z');
  body.getChild(0).asParagraph().setText('Leadership meeting · ' + date);
  DriveApp.getFileById(state.doc).setName('Leadership meeting · ' + date);
  // The template's final paragraph is a marker. Keep historical commitments
  // as a snapshot, not a live filter that erases them when a ticket closes.
  const marker = body.findText('CARRY_FORWARD');
  if (marker) {
    const rows = SpreadsheetApp.openById(c.trackerId).getSheetByName('Actions').getDataRange().getDisplayValues();
    const open = rows.slice(1).filter(row => row[0] && row[3] === 'Open');
    if (open.length) body.appendTable([rows[0], ...open].map(row => row.slice(0, 5)));
    body.replaceText('CARRY_FORWARD', open.length ? 'Previous commitments — review YES / NO' : 'No open commitments');
  }
  doc.saveAndClose();
}

function acknowledged(receipt, user) {
  const r = slack('reactions.get', {channel: receipt.channel, timestamp: receipt.ts, full: true});
  return (r.message.reactions || []).some(x => x.name === 'white_check_mark' && (x.users || []).includes(user));
}

function deliver(state, save, kind, id, text) {
  const key = kind + ':' + id;
  if (state.sent[key]) return;
  const channel = slack('conversations.open', {users: id}).channel.id;
  // A timeout after a successful post is ambiguous. Stop instead of spamming
  // someone on every tick. The owner can reconcile the receipt in Script Properties.
  state.pending = {key, channel};
  save();
  const message = slack('chat.postMessage', {channel, text, unfurl_links: false, unfurl_media: false});
  state.sent[key] = {channel, ts: message.ts};
  delete state.pending;
  save();
}

function runMeeting(c, event, now, props) {
  const people = participants(c, event);
  const start = Date.parse(event.start.dateTime);
  const key = 'meeting:' + event.id;
  const state = JSON.parse(props.getProperty(key) || 'null') || {stage: c.stage, sent: {}, written: {}, read: {}};
  const save = () => props.setProperty(key, JSON.stringify(state));
  if (state.pending) throw Error('Reconcile pending delivery in ' + key);
  if (!state.doc) prepareDocument(c, key, state, save);
  checkFile(DriveApp.getFileById(state.doc), c.people.map(p => p.email.toLowerCase()));
  const format = t => Utilities.formatDate(new Date(t), c.zone, 'EEE, yyyy-MM-dd HH:mm z');
  const link = 'https://docs.google.com/document/d/' + state.doc + '/edit';
  const header = 'Leadership meeting · ' + format(start) + '\n' + link + '\n';
  if (state.start !== start) {
    refreshDocument(c, state, start);
    if (state.start) {
      for (const {slack: id} of people) {
        if (['room', 'write', 'read'].some(k => state.sent[k + ':' + id])) {
          deliver(state, save, 'moved' + start, id, header + 'Time changed. Use this date instead of the previous one.');
        }
      }
    }
    state.start = start;
    save();
  }
  for (const {slack: id} of people) {
    for (const [kind, done] of [['write', state.written], ['read', state.read]]) {
      for (const name of [kind, kind + 'Reminder']) {
        const receipt = state.sent[name + ':' + id];
        if (!done[id] && receipt && acknowledged(receipt, id)) done[id] = now;
      }
    }
  }
  save();
  for (const {kind, id, due} of tasks(state.stage, start, now, people, state)) {
    const text = kind === 'room' ? 'No homework. We will write and read together.' :
      kind.startsWith('write') ? 'Fill in your section ' + (now < due ? 'by ' + format(due) : 'now') + '. React ✅ here when submitted.' :
        'Read the published updates, comment on proposals and react ✅ here when finished.';
    deliver(state, save, kind, id, header + text);
  }
  if (people.some(p => p.slack === c.owner)) {
    const missing = (field, done) => people.filter(p => p[field] !== false && !done[p.slack]).map(p => '<@' + p.slack + '>').join(', ') || 'none';
    const status = state.stage === 1 ? 'Model your update, then write and read together.' :
      'Waiting for writes: ' + missing('write', state.written) + '. ' + (state.stage === 2 ? 'Read together.' : 'Waiting for reads: ' + missing('read', state.read) + '.');
    if (now >= start - 0.5 * HOUR) {
      deliver(state, save, 'owner', c.owner, header + status + ' Check the agenda and assign a note taker.');
    } else if (state.stage === 3 && now >= start - 24 * HOUR) {
      deliver(state, save, 'deadline', c.owner, header + status + ' Offer private help if needed.');
    }
  }
  const row = [key, format(start), link, state.stage, Object.keys(state.written).join(', '), Object.keys(state.read).join(', ')];
  if (state.summary !== JSON.stringify(row)) {
    const sheet = SpreadsheetApp.openById(c.trackerId).getSheetByName('Meetings');
    const found = sheet.getRange('A:A').createTextFinder(key).matchEntireCell(true).findNext();
    sheet.getRange(found ? found.getRow() : sheet.getLastRow() + 1, 1, 1, row.length).setValues([row]);
    state.summary = JSON.stringify(row);
    save();
  }
}

function coordinate() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const c = settings();
    const now = Date.now();
    const events = instances(c, now);
    if (!events.length) return;
    if (slack('auth.test', {}).team_id !== c.teamId) throw Error('Wrong Slack workspace.');
    restrictedFolder(c);
    checkFile(DriveApp.getFileById(c.trackerId), []);
    checkFile(DriveApp.getFileById(c.templateId), []);
    for (const event of events) runMeeting(c, event, now, PropertiesService.getScriptProperties());
  } finally {
    lock.releaseLock();
  }
}
