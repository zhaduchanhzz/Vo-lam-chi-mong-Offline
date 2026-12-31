// What the admin panel itself remembers, kept beside the game state and never inside it (the MySQL
// store only persists characters):
//   <state>.admin.json         giftcode edits, layered over server/data/giftcodes.json
//   <state>.admin-audit.jsonl  one line per admin edit, newest last; rotated to .1 past ROTATE_BYTES
const fs = require('node:fs');
const path = require('node:path');
const KEEP = 500;                       // audit entries held in memory for the panel
const ROTATE_BYTES = 5 * 1024 * 1024;

module.exports = function createStore(stateFile, { onError = error => console.error('admin store', error.code || error.message) } = {}) {
  const base = stateFile.replace(/\.json$/, '');
  const file = base + '.admin.json', auditFile = base + '.admin-audit.jsonl';
  let data = { giftcodes: {} };
  if (fs.existsSync(file)) {
    // A damaged file must not stop the game server; it is set aside instead of being overwritten.
    try { data = { giftcodes: {}, ...JSON.parse(fs.readFileSync(file, 'utf8')) }; }
    catch (error) { onError(error); try { fs.renameSync(file, `${file}.bad-${Date.now()}`); } catch (e) { onError(e); } }
  }
  let audit = [];
  try {
    audit = fs.readFileSync(auditFile, 'utf8').split('\n').filter(Boolean).slice(-KEEP)
      .flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });
  } catch (error) { if (error.code !== 'ENOENT') onError(error); }

  function write() {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file + '.tmp', JSON.stringify(data, null, 2), { mode: 0o600 });
    fs.renameSync(file + '.tmp', file);
  }
  return {
    giftcodes: () => data.giftcodes,
    // Written before it counts: a failed write leaves the previous codes in force.
    setGiftcode(code, def) {
      const before = data;
      data = { ...data, giftcodes: { ...data.giftcodes } };
      if (def === null) delete data.giftcodes[code]; else data.giftcodes[code] = def;
      try { write(); } catch (error) { data = before; throw error; }
    },
    // The edit has already happened, so a full disk here is reported, not thrown.
    record(entry) {
      const row = { at: Date.now(), ...entry };
      audit.push(row);
      if (audit.length > KEEP) audit = audit.slice(-KEEP);
      try {
        fs.mkdirSync(path.dirname(auditFile), { recursive: true });
        if (fs.existsSync(auditFile) && fs.statSync(auditFile).size > ROTATE_BYTES) fs.renameSync(auditFile, auditFile + '.1');
        fs.appendFileSync(auditFile, JSON.stringify(row) + '\n', { mode: 0o600 });
      } catch (error) { onError(error); }
    },
    audit: () => audit,
  };
};
