// Readers for the two item-definition packets, byte for byte as the client reads them (build
// 7c1bebf98598, chunk-LTSCT4IL): S240 Defs (`Z` per row) and S1442 DefMore. Used by
// server/scripts/import-item-defs.cjs to re-parse the raw frames a capture recorded, and by the tests.
// server/scripts/capture-item-defs.browser.js carries its own copy of the same layout (it runs in a
// browser, without require), so keep the two in step.
//
// Every reader is strict: it throws when the body is shorter than the layout or has bytes left over,
// so a capture taken from a build whose layout differs is refused instead of being misread.

class Reader {
  constructor(buf) { this.b = Buffer.from(buf); this.o = 0; }
  need(n) { if (this.o + n > this.b.length) throw Error(`truncated at byte ${this.o} (need ${n}, have ${this.b.length - this.o})`); }
  u8() { this.need(1); return this.b[this.o++]; }
  u16() { this.need(2); const v = this.b.readUInt16BE(this.o); this.o += 2; return v; }
  i16() { this.need(2); const v = this.b.readInt16BE(this.o); this.o += 2; return v; }
  i32() { this.need(4); const v = this.b.readInt32BE(this.o); this.o += 4; return v; }
  f64() { this.need(8); const v = this.b.readDoubleBE(this.o); this.o += 8; return v; }
  str() { const n = this.u16(); this.need(n); const v = this.b.toString('utf8', this.o, this.o + n); this.o += n; return v; }
  get left() { return this.b.length - this.o; }
}

// One S240 row (chunk-LTSCT4IL `Z`).
function readDef(r) {
  const d = {
    id: r.i32(), kind: r.u8(), limitGrade: r.u16(), name: r.str(), party: r.u8(), position: r.i32(),
    attack: r.f64(), defence: r.f64(), crit: r.f64(), dodge: r.f64(), attackSpeed: r.i32(), moveSpeed: r.i32(),
    hp: r.f64(), mp: r.f64(), sp: r.i32(), icon: r.i32(), iconBig: r.i32(), model: r.i32(), coolingTime: r.i32(),
    publicType: r.u8(), publicTime: r.i32(), stack: r.i32(), buyPrice: r.i32(), salePrice: r.i32(), flags: r.u8(),
    durability: r.i32(), drugType: r.u16(), drugValue: r.i32(), optMax: [],
  };
  for (let i = 0; i < 7; i++) d.optMax.push(r.i32());
  return d;
}

// S240 body: u16 n, n rows.
function parseDefs(body) {
  const r = new Reader(body), out = [];
  for (let n = r.u16(); n > 0; n--) out.push(readDef(r));
  if (r.left) throw Error(`S240: ${r.left} byte(s) left over after ${out.length} definition(s)`);
  return out;
}

// S1442 body: u16 n, n x {i32 id, u16 grade}; then n x u8 quality; then per id preset stars/opts/hidden.
// The client stops reading the optional parts when the body ends, so they are optional here too.
function parseDefMore(body) {
  const r = new Reader(body), rows = [];
  for (let n = r.u16(); n > 0; n--) rows.push({ id: r.i32(), grade: r.u16() });
  if (r.left >= rows.length) for (const row of rows) row.quality = r.u8();
  for (const row of rows) {
    if (r.left === 0) break;
    const stars = []; for (let n = r.u8(); n > 0; n--) stars.push(r.u8());
    const opts = []; for (let n = r.u8(); n > 0; n--) opts.push({ type: r.u8(), val: r.i32() });
    const hidden = []; for (let n = r.u8(); n > 0; n--) hidden.push({ type: r.u8(), val: r.i32() });
    if (stars.length) row.presetStars = stars;
    if (opts.length) row.presetOpts = opts;
    if (hidden.length) row.presetHidden = hidden;
  }
  if (r.left) throw Error(`S1442: ${r.left} byte(s) left over`);
  return rows;
}

// C1663 DefAsk body (chunk-LTSCT4IL scheduleDefAsk): u8 n, n x i32 id. The client asks at most 64 ids
// per packet (chunk-QG56HPWB r = 0x40), at least 150 ms apart (g = 0x96).
const DEF_ASK = 1663, DEFS = 240, DEF_MORE = 1442, DEF_ASK_MAX = 64;
function defAsk(ids) {
  if (!Array.isArray(ids) || !ids.length || ids.length > DEF_ASK_MAX) throw Error('DefAsk takes 1..64 ids');
  const b = Buffer.alloc(1 + ids.length * 4);
  b[0] = ids.length;
  ids.forEach((id, i) => b.writeInt32BE(id, 1 + i * 4));
  return b;
}

module.exports = { Reader, readDef, parseDefs, parseDefMore, defAsk, DEF_ASK, DEFS, DEF_MORE, DEF_ASK_MAX };
