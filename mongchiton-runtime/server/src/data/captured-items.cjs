// Optional CAPTURED item-definition layer: resolved-data/captured/item-defs.json.
//
// The file is written by server/scripts/import-item-defs.cjs from a read-only capture the operator makes
// with their own account on the original game (server/scripts/capture-item-defs.browser.js; see
// docs/ITEM-STATS-CAPTURE.md). Every row is an S240 definition exactly as the original server sent it,
// optionally with the S1442 DefMore extras (grade, quality, preset stars/opts) of the same reply.
//
// Precedence in the item catalog (gameplay/inventory.cjs): captured > publisher > the project's own
// definitions. A missing or malformed file disables the layer with one warning; the server then runs on
// the publisher + project catalog as before.
const fs = require('node:fs');
const path = require('node:path');

const FILE = path.resolve(__dirname, '../../../resolved-data/captured/item-defs.json');

// The S240 fields (chunk-LTSCT4IL `Z`), in wire order. `name` is the only string; `optMax` is i32[7].
const NUMERIC = ['id', 'kind', 'limitGrade', 'party', 'position', 'attack', 'defence', 'crit', 'dodge',
  'attackSpeed', 'moveSpeed', 'hp', 'mp', 'sp', 'icon', 'iconBig', 'model', 'coolingTime', 'publicType',
  'publicTime', 'stack', 'buyPrice', 'salePrice', 'flags', 'durability', 'drugType', 'drugValue'];
// Extras the same capture may carry (S1442 DefMore, S249 Desc).
const EXTRA_NUMERIC = ['grade', 'quality'];

const isInt = v => Number.isInteger(v);
const isNum = v => typeof v === 'number' && Number.isFinite(v);

// Returns a clean definition, or null when the row is not a usable S240 record.
function normalize(row) {
  if (!row || typeof row !== 'object' || !isInt(row.id) || row.id <= 0) return null;
  if (typeof row.name !== 'string') return null;
  const out = { id: row.id, name: row.name };
  for (const k of NUMERIC) {
    if (k === 'id') continue;
    if (!isNum(row[k])) return null;
    out[k] = row[k];
  }
  if (!Array.isArray(row.optMax) || row.optMax.length !== 7 || !row.optMax.every(isInt)) return null;
  out.optMax = row.optMax.slice();
  for (const k of EXTRA_NUMERIC) if (isInt(row[k])) out[k] = row[k];
  if (typeof row.desc === 'string' && row.desc) out.desc = row.desc;
  if (Array.isArray(row.presetStars) && row.presetStars.every(isInt) && row.presetStars.length) out.presetStars = row.presetStars.slice();
  if (Array.isArray(row.presetOpts) && row.presetOpts.length &&
      row.presetOpts.every(o => o && isInt(o.type) && isInt(o.val))) out.presetOpts = row.presetOpts.map(o => ({ type: o.type, val: o.val }));
  return out;
}

function empty(file) { return { present: false, file, source: null, catalog: new Map() }; }

function load(file = FILE) {
  if (!fs.existsSync(file)) return empty(file);
  let data;
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (e) { console.warn(`[captured] could not read ${path.basename(file)} (${e.message}); layer disabled`); return empty(file); }
  if (!data || !Array.isArray(data.items)) { console.warn('[captured] item-defs.json has no items[]; layer disabled'); return empty(file); }
  const catalog = new Map();
  let bad = 0;
  for (const row of data.items) { const d = normalize(row); if (d) catalog.set(d.id, d); else bad++; }
  if (bad) console.warn(`[captured] ${bad} malformed row(s) in item-defs.json skipped`);
  return { present: catalog.size > 0, file, source: data.source || null, catalog };
}

module.exports = load();
module.exports.load = load;
module.exports.normalize = normalize;
module.exports.FILE = FILE;
module.exports.NUMERIC = NUMERIC;
