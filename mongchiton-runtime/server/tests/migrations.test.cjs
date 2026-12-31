const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const { splitStatements } = require('../src/database/migrations.cjs');

test('a semicolon inside a comment does not split a statement', () => {
  assert.deepEqual(splitStatements('-- one; two\nSELECT 1;\n  -- three;\nSELECT\n 2;\n'), ['SELECT 1', 'SELECT\n 2']);
});

test('every migration file splits into whole SQL statements', () => {
  const dir = path.join(__dirname, '../migrations');
  for (const file of fs.readdirSync(dir).filter(n => n.endsWith('.sql'))) {
    const statements = splitStatements(fs.readFileSync(path.join(dir, file), 'utf8'));
    assert.ok(statements.length, file);
    for (const sql of statements) assert.match(sql, /^(CREATE TABLE|ALTER TABLE|INSERT IGNORE INTO) /, file);
  }
  assert.deepEqual(splitStatements(fs.readFileSync(path.join(dir, '003_account_lock.sql'), 'utf8')), ['ALTER TABLE accounts ADD COLUMN locked_at TIMESTAMP(3) NULL']);
});
