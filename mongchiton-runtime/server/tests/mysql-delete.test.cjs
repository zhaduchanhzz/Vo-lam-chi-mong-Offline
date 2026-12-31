// Deleted characters must not come back from MySQL. The pool below is a tiny in-memory stand-in with
// real transaction semantics (rollback restores the rows), so this runs in `npm test`; the same
// behaviour is checked against a real server in mysql.integration.cjs.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { MysqlStore } = require('../src/database/mysql.cjs');

function fakePool() {
  const db = { next: 100001, revision: 0, rows: new Map() };
  const pool = { db, failCommit: false, beforeBegin: null };
  pool.getConnection = async () => {
    let saved = null;
    return {
      async beginTransaction() { await pool.beforeBegin?.(); saved = { ...db, rows: new Map(db.rows) }; },
      async commit() { if (pool.failCommit) throw Error('commit failed'); saved = null; },
      async rollback() { if (saved) Object.assign(db, saved); saved = null; },
      release() {},
      async query() { return [[]]; },
      async execute(sql, values = []) {
        if (/^SELECT .*FROM game_state_meta/.test(sql)) return [[{ next_role_id: db.next, revision: db.revision }]];
        if (/^SELECT state_json FROM characters/.test(sql)) return [[...db.rows].sort((a, b) => a[0] - b[0]).map(([, state_json]) => ({ state_json }))];
        if (/^INSERT INTO characters/.test(sql)) { for (let i = 0; i < values.length; i += 6) db.rows.set(values[i], values[i + 4]); return [{}]; }
        if (/^DELETE FROM characters WHERE id IN \(\?(,\?)*\)$/.test(sql)) { for (const id of values) db.rows.delete(id); return [{}]; }
        if (/^UPDATE game_state_meta/.test(sql)) { [db.next, db.revision] = values; return [{}]; }
        throw Error('Unexpected SQL: ' + sql);
      },
    };
  };
  return pool;
}
const role = id => ({ id, account: 'a', name: 'N' + id, scene: 20001 });
const ids = async store => (await store.load()).roles.map(r => r.id);
async function seeded() {
  const pool = fakePool(), store = new MysqlStore(pool);
  await store.load();
  await store.write({ next: 100004, roles: [100001, 100002, 100003].map(role) });
  return { pool, store };
}

test('a deleted role is gone after write + load', async () => {
  const { store } = await seeded();
  store.deleteRole(100002);
  await store.write({ next: 100004, roles: [role(100001), role(100003)] });
  assert.deepEqual(await ids(store), [100001, 100003]);
});

test('an empty or partial snapshot deletes only the recorded ids', async () => {
  const { store } = await seeded();
  await store.write({ next: 100004, roles: [] });
  assert.deepEqual(await ids(store), [100001, 100002, 100003]);
  store.deleteRole(100003);
  await store.write({ next: 100004, roles: [role(100001)] });
  assert.deepEqual(await ids(store), [100001, 100002]);
});

test('a failed write rolls the deletion back and the next write retries it', async () => {
  const { pool, store } = await seeded();
  const rest = { next: 100004, roles: [role(100001), role(100003)] };
  store.deleteRole(100002);
  pool.failCommit = true;
  await assert.rejects(store.write(rest), /commit failed/);
  assert.equal(pool.db.rows.size, 3);
  pool.failCommit = false;
  await store.write(rest);
  assert.deepEqual(await ids(store), [100001, 100003]);
});

test('a stale writer deletes nothing', async () => {
  const { pool, store } = await seeded();
  pool.db.revision++;
  store.deleteRole(100002);
  await assert.rejects(store.write({ next: 100004, roles: [] }), /Stale writer/);
  assert.equal(pool.db.rows.size, 3);
});

test('a role deleted while an older snapshot is being written goes with the next write', async () => {
  const { pool, store } = await seeded();
  pool.beforeBegin = () => { pool.beforeBegin = null; store.deleteRole(100002); };
  await store.write({ next: 100004, roles: [100001, 100002, 100003].map(role) });
  await store.write({ next: 100004, roles: [role(100001), role(100003)] });
  assert.deepEqual(await ids(store), [100001, 100003]);
});
