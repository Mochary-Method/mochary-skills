import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import vm from 'node:vm';

const file = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const source = file('skills/setup-defacto/scripts/Coordinator.gs');
const hour = 3600000;
const start = Date.parse('2026-01-13T10:00:00Z');
const iso = ms => new Date(ms).toISOString();

function fixture(stage = 3) {
  const people = ['U1', 'U2', 'U3'].map(slack => ({slack, email: `${slack}@example.com`}));
  const config = {people, stage, owner: 'U1', calendarId: 'calendar', seriesId: 'series', zone: 'UTC',
    folderId: 'folder', templateId: 'template', trackerId: 'tracker', teamId: 'T1'};
  const event = {id: 'occurrence1', start: {dateTime: iso(start)}, status: 'confirmed',
    attendees: people.map(({email}) => ({email})), organizer: {email: people[0].email}};
  const properties = new Map([['SLACK_BOT_TOKEN', 'test']]);
  const props = {getProperty: key => properties.get(key), setProperty: (k, v) => properties.set(k, v)};
  const messages = [], rows = [], triggers = [], docs = new Map();
  const actions = [['Action','Owner','Date','State','URL','Private key'],
    ['Hire', 'U1', '2026-01-12', 'Open', 'https://linear.example/1', 'hidden'],
    ['Done', 'U2', '', 'Done', '', 'hidden']];
  const tracker = {
    getDataRange: () => ({getDisplayValues: () => actions}),
    getLastRow: () => rows.length + 1,
    getRange: n => n === 'A:A' ? {createTextFinder: key => ({matchEntireCell() {return this;}, findNext() {
      const i = rows.findIndex(row => row[0] === key);
      return i < 0 ? null : {getRow: () => i + 2};
    }})} : {setValues: ([row]) => {rows[n - 2] = row;}}
  };
  const folder = {
    getEditors: () => people.slice(1).map(p => ({getEmail: () => p.email})),
    getViewers: () => [], getOwner: () => ({getEmail: () => people[0].email}),
    getSharingAccess: () => 'private', getFilesByName: () => ({hasNext: () => false})
  };
  const privateFile = {getOwner: folder.getOwner, getEditors: () => [], getViewers: () => [],
    getSharingAccess: () => 'private', isTrashed: () => false};
  const template = {...privateFile, getBody: () => ({findText: () => true}), makeCopy() {
    const id = `doc${docs.size + 1}`;
    const doc = {...privateFile, marker: true, tables: [], getId: () => id, getBody() {return this;},
      setName(name) {this.name = name;}, getChild: () => ({asParagraph: () => ({setText() {}})}),
      findText() {return this.marker;}, replaceText() {this.marker = false;},
      appendTable(table) {this.tables.push(table);}, saveAndClose() {}};
    docs.set(id, doc);
    return doc;
  }};
  let now, locked = false;
  const script = vm.createContext({
    Date: class extends Date {static now() {return now;}},
    ScriptApp: {
      getProjectTriggers: () => [...triggers], deleteTrigger: t => triggers.splice(triggers.indexOf(t), 1),
      newTrigger: name => ({timeBased() {return this;}, everyMinutes(n) {assert.equal(n, 15); return this;},
        create() {triggers.push({getHandlerFunction: () => name});}})
    },
    PropertiesService: {getScriptProperties: () => props},
    LockService: {getScriptLock: () => ({tryLock() {assert(!locked); return locked = true;}, releaseLock() {locked = false;}})},
    Calendar: {Events: {instances: (_, series, {timeMax}) => {
      assert.equal(series, config.seriesId);
      return {items: event.start.dateTime < timeMax ? [event] : []};
    }}},
    Session: {getEffectiveUser: folder.getOwner},
    DriveApp: {Access: {PRIVATE: 'private'}, getFolderById: () => folder,
      getFileById: id => id === 'template' ? template : id === 'tracker' ? privateFile : docs.get(id)},
    DocumentApp: {openById: id => id === 'template' ? template : docs.get(id)},
    Utilities: {formatDate: d => d.toISOString(), sleep() {}},
    SpreadsheetApp: {openById: () => ({getSheetByName: () => tracker})},
    UrlFetchApp: {fetch(url, opts) {
      assert.equal(opts.headers.Authorization, 'Bearer test');
      const {pathname, searchParams} = new URL(url);
      const input = opts.payload && JSON.parse(opts.payload);
      let result;
      switch (pathname) {
        case '/api/auth.test': result = {team_id: 'T1'}; break;
        case '/api/conversations.open': result = {channel: {id: 'D' + input.users}}; break;
        case '/api/chat.postMessage':
          result = {...input, ts: String(messages.length), reactions: []};
          messages.push(result);
          if (config.timeout) throw Error('Timeout after send');
          break;
        case '/api/reactions.get': {
          const message = messages[Number(searchParams.get('timestamp'))];
          assert.equal(message.channel, searchParams.get('channel'));
          result = {message};
          break;
        }
        default: assert.fail(pathname);
      }
      return {getContentText: () => JSON.stringify({ok: true, ...result})};
    }}
  });
  vm.runInContext(source, script);
  function tick(hours, command = 'coordinate') {
    now = start - hours * hour;
    properties.set('MEETING', JSON.stringify(config));
    const before = messages.length;
    script[command]();
    return messages.slice(before);
  }
  function react(message, user = message.channel.slice(1)) {
    message.reactions.push({name: 'white_check_mark', users: [user]});
  }
  return {tick, react, event, config, folder, docs, messages, rows, triggers};
}

test('catalog describes the same installable standalone skill', () => {
  const meta = JSON.parse(file('skills.json')).skills.find(s => s.slug === 'setup-defacto');
  assert.ok(file('skills/setup-defacto/SKILL.md').includes('description: ' + meta.description + '\n'));
});

test('reinstallation replaces the trigger; no send before a real tick', () => {
  const {tick, triggers, messages, docs} = fixture();
  tick(80, 'install'); tick(80, 'install');
  assert.equal(triggers.length, 1);
  assert.equal(messages.length + docs.size, 0);
  tick(80, 'stop');
  assert.equal(triggers.length, 0);
});

test('only outstanding writers and readers get reminders; track actual reaction author', () => {
  const {tick, react, rows} = fixture();
  const writes = tick(96);
  assert.equal(writes.length, 3);
  assert.match(writes[0].text, /2026-01-12T10:00/);
  react(writes[0]); react(writes[1]); react(writes[2], 'U2');
  const nudge = tick(26);
  assert.deepEqual(nudge.map(m => m.channel), ['DU3']);
  assert.equal(tick(25).length, 0);
  const due = tick(24);
  const reads = due.filter(m => m.text.includes('Read the published'));
  assert.equal(reads.length, 3);
  assert.match(due.find(m => m.channel === 'DU1' && m.text.includes('Waiting')).text, /writes: <@U3>/);
  react(nudge[0]); react(reads[0]); react(reads[2]);
  assert.deepEqual(tick(2).map(m => m.channel), ['DU2']);
  assert.equal(tick(0.5).length, 1);
  assert.equal(tick(0).length, 0);
  assert.equal(rows.length, 1);
  assert.equal(rows[0][4], 'U1, U2, U3');
  assert.equal(rows[0][5], 'U1, U3');
});

test('all submitted releases early; a move reuses the Doc, cancellation suppresses delivery', () => {
  const {tick, event, react, docs, rows} = fixture();
  for (const m of tick(80)) react(m);
  assert.equal(tick(79).filter(m => m.text.includes('Read the published')).length, 3);
  event.start.dateTime = iso(start + hour);
  assert.equal(tick(78).filter(m => m.text.includes('Time changed')).length, 3);
  assert.equal(tick(77).length, 0);
  assert.equal(docs.size, 1);
  assert.equal(rows.length, 1);
  assert.equal(rows[0][1], event.start.dateTime);
  event.status = 'cancelled';
  assert.equal(tick(1).length, 0);
});

test('new occurrence carries only approved open fields, never previous receipts or private keys', () => {
  const {tick, event, docs} = fixture();
  tick(72); tick(72);
  event.id = 'occurrence2';
  event.start.dateTime = iso(start + 168 * hour);
  assert.equal(tick(-96).length, 3);
  assert.equal(docs.size, 2);
  const {tables} = docs.get('doc2');
  assert.equal(tables.length, 1);
  assert.equal(tables[0].length, 2);
  assert.equal(tables[0][1][0], 'Hire');
  assert.equal(tables[0][1].length, 5);
});

test('first stage models in the room; second stage skips declined and optional writers', () => {
  const first = fixture(1);
  assert.equal(first.tick(80).length, 0);
  assert.match(first.tick(1)[0].text, /No homework/);
  const second = fixture(2);
  second.config.people[1].write = false;
  second.event.attendees[2].responseStatus = 'declined';
  assert.deepEqual(second.tick(90).map(m => m.channel), ['DU1']);
  assert.equal(second.tick(24).length, 0);
});

test('stop on roster, sharing or Slack workspace change before copying or sending', () => {
  const {config, tick, folder, event, docs, messages} = fixture();
  config.teamId = 'wrong';
  assert.throws(() => tick(72), /Wrong Slack workspace/);
  config.teamId = 'T1';
  event.attendees.push({email: 'new@example.com'});
  assert.throws(() => tick(72), /Roster changed/);
  event.attendees.pop();
  folder.getViewers = () => ['outsider'];
  assert.throws(() => tick(72), /restricted/);
  assert.equal(docs.size + messages.length, 0);
});

test('a re-shared individual Doc blocks new messages even with a restricted folder', () => {
  const {tick, docs, messages} = fixture();
  tick(119);
  docs.get('doc1').getEditors = () => [{getEmail: () => 'unexpected@example.com'}];
  assert.throws(() => tick(96), /sharing permissions/);
  assert.equal(messages.length, 0);
});

test('an ambiguous send stops for human reconciliation rather than retrying blindly', () => {
  const {config, tick, messages} = fixture();
  config.timeout = true;
  assert.throws(() => tick(72), /Timeout/);
  assert.throws(() => tick(71), /Reconcile pending/);
  assert.equal(messages.length, 1);
});
