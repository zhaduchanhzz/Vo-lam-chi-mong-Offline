// Server-wide admin API: overview, list filters, accounts, guilds, announcement, mail, giftcodes, audit.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const fs = require('node:fs/promises'), os = require('node:os'), path = require('node:path');
const { WebSocket } = require('ws');
const { ACTIONS, AdminError } = require('../src/admin/actions.cjs');
const createStore = require('../src/admin/store.cjs');
const extras = require('../src/admin/role-extras.cjs');

const PORT = 32197, BASE = `http://127.0.0.1:${PORT}`;
const delay = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, what) => { for (let i = 0; i < 300; i++) { if (fn()) return; await delay(10); } throw Error('timed out: ' + what); };
const tempDir = () => fs.mkdtemp(path.join(os.tmpdir(), 'mct-admin-ops-'));

async function start(state) {
  const child = spawn(process.execPath, ['server/index.cjs'], {
    env: { ...process.env, OPEN_LOGIN: '1', MYSQL_URL: '', REDIS_URL: '', ADMIN_TOKEN: '', ADMIN_REMOTE: '', ADMIN_LOCAL: '1', PORT: String(PORT), STATE_FILE: state },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await once(child.stdout, 'data');
  return async () => { if (child.exitCode === null) { const exit = once(child, 'exit'); child.kill(); await exit; } };
}
const post = async (url, body, headers = {}) => { const res = await fetch(BASE + url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) }); return { status: res.status, body: await res.json() }; };
const write = (route, body = {}) => post('/admin-api/' + route, body, { 'x-vlcm-admin': '1' });
const read = async route => { const res = await fetch(`${BASE}/admin-api/${route}`, { headers: { 'x-vlcm-admin': '1' } }); return { status: res.status, body: await res.json() }; };
const frame = (id, body) => { const b = Buffer.alloc(6 + body.length); b.writeUInt16BE(b.length); b.writeInt32BE(id, 2); body.copy(b, 6); return b; };

// Logs a character in and enters the scene. `token` reuses a game session, as a reconnecting client does.
async function play(account, roleId, token) {
  token ||= (await post('/api/login', { account })).body.token;
  const ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws`), packets = [];
  ws.on('message', b => packets.push(b)); ws.on('error', () => {});
  const closed = once(ws, 'close');
  await once(ws, 'open');
  const hello = Buffer.alloc(8 + token.length);
  hello.writeUInt16BE(3); hello.writeUInt16BE(token.length, 2); hello.write(token, 4); hello.writeInt32BE(roleId, 4 + token.length);
  ws.send(frame(1, hello));
  const has = id => packets.some(p => p.readInt32BE(2) === id);
  await until(() => has(102) || ws.readyState === WebSocket.CLOSED, 'enter scene');
  if (has(102)) { const ready = Buffer.alloc(4); ready.writeInt32BE(20001); ws.send(frame(2, ready)); await until(() => has(103), 'scene ready'); }
  return { ws, packets, has, token, closed };
}

test('admin ops over HTTP', { timeout: 40000 }, async t => {
  const dir = await tempDir(), state = path.join(dir, 'state.json');
  let stop = await start(state);
  const sockets = [];
  try {
    const ids = {};
    await t.test('accounts: create, validate, list without password hashes', async () => {
      assert.equal((await write('account-create', { account: 'player_a', password: 'secret-1' })).status, 200);
      assert.equal((await write('account-create', { account: 'player_a', password: 'secret-1' })).status, 400);
      assert.equal((await write('account-create', { account: 'X!', password: 'secret-1' })).status, 400);
      assert.equal((await write('account-create', { account: 'player_b', password: '123' })).status, 400);
      assert.equal((await write('account-create', { account: 'player_b', password: 'secret-2' })).status, 200);
      for (const [account, name, party] of [['player_a', 'An', 1], ['player_a', 'Anh', 2], ['player_b', 'Bình', 2]])
        ids[name] = (await write('role-create', { account, name, party })).body.role.id;
      const { accounts } = (await read('accounts')).body;
      assert.deepEqual(accounts.map(a => [a.name, a.known, a.roles.length]), [['player_a', true, 2], ['player_b', true, 1]]);
      assert.ok(!JSON.stringify(accounts).includes('scrypt'));
    });

    await t.test('character list filters, sorts and pages', async () => {
      await write(`roles/${ids.Anh}/basic`, { level: 50 });
      const names = async query => (await read('roles?' + query)).body.roles.map(r => r.name);
      assert.deepEqual(await names('party=2&sort=level&dir=desc'), ['Anh', 'Bình']);
      assert.deepEqual(await names('sort=name&size=1&page=2'), ['Anh']);
      assert.deepEqual(await names('state=online'), []);
      assert.equal((await read('roles?size=1')).body.pages, 3);
      assert.equal((await read('roles?size=x&page=-4')).status, 200);
    });

    const a = await play('player_a', ids.An), b = await play('player_a', ids.Anh); sockets.push(a.ws, b.ws);
    await t.test('overview, announcement and mail reach players', async () => {
      const o = (await read('overview')).body;
      assert.deepEqual(o.counts, { online: 2, roles: 3, accounts: 2, guilds: 0 });
      assert.equal(o.levels.reduce((n, l) => n + l.count, 0), 3);
      assert.deepEqual(o.parties, { 1: 1, 2: 2 });

      a.packets.length = 0;
      assert.equal((await write('broadcast', { text: '  ' })).status, 400);
      assert.match((await write('broadcast', { text: 'Bảo trì lúc 22:00' })).body.message, /2 người chơi/);
      await until(() => a.packets.some(p => p.readInt32BE(2) === 112 && p.includes('Bảo trì')), 'announcement');

      const parcel = { title: 'Quà', body: 'Chúc vui', copper: 500, items: [{ id: 900001, count: 3 }] };
      for (const bad of [{ to: 'roles', roleIds: [1] }, { to: 'roles', roleIds: [] }, { to: 'nobody' }, { to: 'all', title: '' }, { to: 'all', items: [{ id: 5, count: 1 }] }, { to: 'all', copper: -1 }, { to: 'all', items: Array(17).fill({ id: 900001 }) }])
        assert.equal((await write('mail', { ...parcel, ...bad })).status, 400, JSON.stringify(bad));
      assert.equal((await write('mail', { ...parcel, to: 'online' })).status, 200);
      await until(() => a.has(2423), 'new-mail packet');
      assert.equal((await write('mail', { ...parcel, to: 'roles', roleIds: [ids['Bình']] })).status, 200); // offline
      assert.deepEqual((await read(`roles/${ids['Bình']}`)).body.role.mail, { total: 1, pending: 1 });
    });

    await t.test('guild list, and a guild edit refreshes the other members', async () => {
      await write(`roles/${ids.An}/guild`, { mode: 'create', name: 'Thiên' });
      await write(`roles/${ids.Anh}/guild`, { mode: 'join', guildId: ids.An });
      b.packets.length = 0;
      assert.equal((await write(`roles/${ids.An}/guild`, { mode: 'treasury', copper: 900 })).status, 200);
      await until(() => b.has(475), 'guild state on the other member');
      const [g] = (await read('guilds')).body.guilds;
      assert.deepEqual([g.name, g.copper, g.leaderId, g.members.length, g.members[0].rankName], ['Thiên', 900, ids.An, 2, 'Bang chủ']);
    });

    await t.test('locking an account ends all its sessions and refuses a reconnect', async () => {
      assert.match((await write('account-lock', { account: 'player_a', locked: true })).body.message, /2 nhân vật/);
      assert.equal((await a.closed)[0], 4000); await b.closed;
      const again = await play('player_a', ids.An, a.token); sockets.push(again.ws);
      await again.closed;
      assert.ok(again.has(114) && !again.has(102), 'the still-valid game session is refused with a reason');
      await write('account-lock', { account: 'player_a', locked: false });
      const back = await play('player_a', ids.An, a.token); sockets.push(back.ws);
      assert.ok(back.has(102));
      assert.equal((await write('account-lock', { account: 'nobody_here' })).status, 400);
    });

    await t.test('giftcodes: create, edit, built-in restore, survive a restart', async () => {
      const codes = async () => new Map((await read('giftcodes')).body.giftcodes.map(c => [c.code, c]));
      assert.equal((await write('giftcode-save', { code: 'TET 2027', create: true, copper: 1 })).status, 400);
      assert.equal((await write('giftcode-save', { code: 'tet2027', create: true })).status, 400); // no reward
      assert.equal((await write('giftcode-save', { code: 'tet2027', create: true, copper: 100, limit: 5, items: [{ id: 900001, count: 2 }] })).status, 200);
      assert.equal((await write('giftcode-save', { code: 'TET2027', create: true, copper: 1 })).status, 400);
      assert.equal((await write('giftcode-save', { code: 'PHUCLOI', enabled: false })).status, 200);
      assert.equal((await write('giftcode-delete', { code: 'VIPTHANG' })).status, 400); // only in the file
      await stop(); stop = await start(state);
      let now = await codes();
      assert.deepEqual([now.get('TET2027').copper, now.get('TET2027').limit, now.get('TET2027').items[0].count], [100, 5, 2]);
      assert.equal(now.get('PHUCLOI').enabled, false);
      assert.equal(now.get('PHUCLOI').items.length, 2, 'switching a code off keeps its reward');
      await write('giftcode-delete', { code: 'PHUCLOI' }); await write('giftcode-delete', { code: 'TET2027' });
      now = await codes();
      assert.equal(now.get('PHUCLOI').enabled, true);
      assert.ok(!now.has('TET2027'));
    });

    await t.test('audit keeps every edit and no password; page files are an exact list', async () => {
      await write('account-password', { account: 'player_b', password: 'very-secret-pw' });
      const { audit } = (await read('audit')).body;
      assert.equal(audit[0].action, 'account-password');
      assert.ok(audit.some(x => x.action === 'mail') && audit.some(x => x.action === 'guild' && x.target === 'An'));
      assert.ok(!(await fs.readFile(path.join(dir, 'state.admin-audit.jsonl'), 'utf8')).includes('very-secret-pw'));
      const page = await fetch(BASE + '/admin/');
      assert.match(page.headers.get('content-security-policy'), /script-src 'self';/);
      for (const [, src] of (await page.text()).matchAll(/(?:src|href)="(\/admin\/[^"]+)"/g)) assert.equal((await fetch(BASE + src)).status, 200, src);
      for (const no of ['/admin/js/', '/admin/js/nope.js', '/admin/..%2fdang-ky.html', '/admin/constructor']) assert.equal((await fetch(BASE + no)).status, 404, no);
      assert.equal((await fetch(BASE + '/admin-api/overview')).status, 403);
      assert.equal((await write('constructor')).status, 404);
    });
  } finally { for (const ws of sockets) ws.terminate(); await stop(); await fs.rm(dir, { recursive: true, force: true }); }
});

test('giftcode rules: switched off, expired and used up', () => {
  const role = { id: 1, account: 'a', copper: 0, inventory: { pages: 1, slots: [] } }, other = { id: 2, account: 'b', welfare: { codes: { ONCE: 1 } } };
  const w = require('../src/gameplay/welfare.cjs')({ send: () => {}, save: () => {}, grant: () => true, roles: () => [role, other], now: () => 1000,
    codes: { OFF: { copper: 1, enabled: false }, OLD: { copper: 1, expiresAt: 1000 }, ONCE: { copper: 1, limit: 1 }, FINE: { copper: 7, enabled: true, expiresAt: 1001, limit: 1 } } });
  const redeem = code => { const b = Buffer.alloc(2 + code.length + 4); b.writeUInt16BE(code.length); b.write(code, 2); w.handle({ ready: true, role }, w.C.CodeRedeem, b); return role.copper; };
  assert.deepEqual(['OFF', 'OLD', 'ONCE', 'FINE'].map(redeem), [0, 0, 0, 7]);
});

test('admin sect converts the sect skills and refuses the same sect', () => {
  const skills = require('../data/skills.json');
  const from = skills.filter(s => s.party === 1 && s.tab === 1), known = Object.fromEntries(from.map(s => [s.id, { level: 9, slot: 0 }]));
  const r = { party: 1, known };
  ACTIONS.sect.run(r, { party: 2 }, {});
  const owned = Object.keys(r.known).map(id => skills.find(s => s.id === Number(id)));
  assert.equal(r.party, 2);
  assert.ok(owned.length && owned.every(s => s.party === 2));
  assert.throws(() => ACTIONS.sect.run(r, { party: 2 }, {}), AdminError);
});

test('reading a character never starts a dormant system on it', () => {
  const r = { id: 1, party: 1, inventory: { pages: 1, slots: [] } };
  extras.detail(r);
  for (const key of ['honhoan', 'luclong', 'thienphu', 'yuanpan', 'vanbao', 'biguan', 'welfare', 'achievements']) assert.equal(r[key], undefined, key);
});

test('admin store sets a damaged file aside and keeps running', async () => {
  const dir = await tempDir(), errors = [];
  try {
    await fs.writeFile(path.join(dir, 's.admin.json'), '{broken');
    const store = createStore(path.join(dir, 's.json'), { onError: e => errors.push(e) });
    store.setGiftcode('NEW', { copper: 1 });
    assert.equal(errors.length, 1);
    assert.ok((await fs.readdir(dir)).some(f => f.includes('.bad-')));
    assert.deepEqual(createStore(path.join(dir, 's.json')).giftcodes(), { NEW: { copper: 1 } });
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
});
