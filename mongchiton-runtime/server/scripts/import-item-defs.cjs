#!/usr/bin/env node
// Item-definition capture: bundle the browser helper, then validate and import what it captured.
// Full walk-through (English + a Vietnamese how-to): docs/ITEM-STATS-CAPTURE.md.
//
//   node server/scripts/import-item-defs.cjs ids    [--all-kinds] [--zero-only]
//        Print the item ids to ask for (default: every equipment id, kind 2, of the publisher catalog).
//   node server/scripts/import-item-defs.cjs bundle [--all-kinds] [--zero-only] [--out capture-paste.js]
//        Write capture-item-defs.browser.js with that id list filled in, ready to paste into the
//        DevTools console of YOUR OWN logged-in tab of the original game. This script itself never
//        opens a network connection.
//   node server/scripts/import-item-defs.cjs import <capture.json> [--replace] [--out <file>]
//        Re-parse the raw S240/S1442 frames of a capture (strictly, with the build 7c1bebf98598
//        layout), validate every row and merge it into resolved-data/captured/item-defs.json (new rows
//        win per id; --replace starts from an empty file). Nothing about the server it came from (host,
//        account, character) is written.
//   node server/scripts/import-item-defs.cjs report
//        How many equipment definitions have real base stats, and from which layer.
const fs = require('node:fs');
const path = require('node:path');
const wire = require('../src/data/item-def-wire.cjs');
const captured = require('../src/data/captured-items.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const HELPER = path.join(__dirname, 'capture-item-defs.browser.js');
const BUILD = '7c1bebf98598';
const STAT_KEYS = ['attack', 'defence', 'crit', 'dodge', 'hp', 'mp', 'sp', 'attackSpeed', 'moveSpeed'];
const hasStats = d => STAT_KEYS.some(k => (d?.[k] || 0) !== 0);

function args(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') out.out = argv[++i];
    else if (a.startsWith('--')) out[a.slice(2)] = true;
    else out._.push(a);
  }
  return out;
}

// The ids to ask for. Default: the equipment (kind 2) of the publisher catalog — the original's own ids;
// the project's LOCAL items (900xxx, "(local)", VIP 1pp999) do not exist on the original server.
function wantedIds({ allKinds = false, zeroOnly = false } = {}) {
  const publisher = require('../src/data/publisher.cjs');
  const served = new Map(require('../src/gameplay/inventory.cjs').itemDefinitions.map(d => [d.id, d]));
  const source = publisher.present ? [...publisher.catalog.values()]
    : [...served.values()].filter(d => d.id < 900000 && !/\(local\)/.test(d.name || '') && d.id % 1000 !== 999);
  return source.filter(d => (allKinds || d.kind === 2) && (!zeroOnly || !hasStats(served.get(d.id) || d)))
    .map(d => d.id).filter(id => Number.isInteger(id) && id > 0).sort((a, b) => a - b);
}

function bundle(ids) {
  const src = fs.readFileSync(HELPER, 'utf8');
  const marker = /\/\*IDS\*\/\[[^\]]*\]\/\*END IDS\*\//;
  if (!marker.test(src)) throw Error('id marker not found in capture-item-defs.browser.js');
  return src.replace(marker, `/*IDS*/[${ids.join(',')}]/*END IDS*/`);
}

// Turns a capture file into clean definitions. Raw frames are authoritative; the helper's own parse
// (`defs`) is used only when a capture carries no frames, and is cross-checked when it does.
function readCapture(json) {
  const report = { frames: 0, badFrames: [], rows: 0, invalid: [], mismatched: [], build: json?.build || '' };
  const byId = new Map();
  const frames = json?.frames || {};
  (frames.s240 || []).forEach((f, i) => {
    report.frames++;
    try { for (const d of wire.parseDefs(Buffer.from(f, 'base64'))) byId.set(d.id, d); }
    catch (e) { report.badFrames.push(`S240 #${i}: ${e.message}`); }
  });
  const more = new Map();
  (frames.s1442 || []).forEach((f, i) => {
    try { for (const m of wire.parseDefMore(Buffer.from(f, 'base64'))) more.set(m.id, m); }
    catch (e) { report.badFrames.push(`S1442 #${i}: ${e.message}`); }
  });
  const listed = Array.isArray(json) ? json : Array.isArray(json?.defs) ? json.defs : Array.isArray(json?.items) ? json.items : [];
  for (const d of listed) {
    if (!d || !Number.isInteger(d.id)) continue;
    const framed = byId.get(d.id);
    if (!framed) { byId.set(d.id, d); continue; }
    if (['name', 'kind', 'position', 'attack', 'defence', 'hp'].some(k => d[k] !== undefined && d[k] !== framed[k])) report.mismatched.push(d.id);
    for (const k of ['grade', 'quality']) if (Number.isInteger(d[k]) && !more.has(d.id)) more.set(d.id, { ...(more.get(d.id) || {}), [k]: d[k] });
  }
  const items = [];
  for (const [id, d] of byId) {
    report.rows++;
    const m = more.get(id);
    const row = captured.normalize(m ? { ...d, ...m, id } : d);
    if (row) items.push(row); else report.invalid.push(id);
  }
  items.sort((a, b) => a.id - b.id);
  return { items, report };
}

function writeFile(file, items, meta) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const body = {
    source: 'Read-only C1663 DefAsk capture of the original game, answered with S240 Defs (+ S1442 DefMore), '
      + 'made by the operator with their own account (server/scripts/capture-item-defs.browser.js) and imported '
      + 'by server/scripts/import-item-defs.cjs. Every row is the original server\'s own definition. '
      + 'Precedence in the catalog: captured > publisher > project (docs/ITEM-STATS-CAPTURE.md).',
    format: 'mct-item-defs/1',
    build: meta.build || '',
    capturedAt: meta.capturedAt || '',
    importedAt: meta.importedAt || '',
    items,
  };
  fs.writeFileSync(file, JSON.stringify(body, null, 1) + '\n');
}

function importCapture(file, { replace = false, out = captured.FILE } = {}) {
  const json = JSON.parse(fs.readFileSync(file, 'utf8'));
  const { items, report } = readCapture(json);
  if (report.frames && report.badFrames.length === report.frames)
    throw Error(`none of the ${report.frames} S240 frame(s) parsed with the ${BUILD} layout (${report.badFrames[0]}); nothing imported`);
  const old = !replace && fs.existsSync(out) ? (JSON.parse(fs.readFileSync(out, 'utf8')).items || []) : [];
  const merged = new Map(old.map(d => [d.id, d]));
  let added = 0, updated = 0;
  for (const d of items) { if (merged.has(d.id)) updated++; else added++; merged.set(d.id, d); }
  const all = [...merged.values()].sort((a, b) => a.id - b.id);
  writeFile(out, all, { build: report.build, capturedAt: json?.capturedAt || '', importedAt: new Date().toISOString() });
  return { out, added, updated, total: all.length, report, withStats: all.filter(d => d.kind === 2 && hasStats(d)).length };
}

function coverage() {
  const inv = require('../src/gameplay/inventory.cjs');
  const publisher = require('../src/data/publisher.cjs');
  const core = new Map(inv.coreDefinitions.map(d => [d.id, d]));
  const gear = inv.itemDefinitions.filter(d => d.kind === 2 && d.position >= 1);
  const by = { captured: 0, publisher: 0, project: 0, none: 0 };
  for (const d of gear) {
    if (!hasStats(d)) by.none++;
    else if (captured.catalog.has(d.id)) by.captured++;
    else if (publisher.present && hasStats(publisher.catalog.get(d.id))) by.publisher++;   // task-items.json
    else by.project++;
  }
  const base = gear.filter(d => d.position <= 12 && d.limitGrade >= 1);
  return { equipment: gear.length, withStats: gear.length - by.none, from: by,
    baseGear: base.length, baseGearWithStats: base.filter(hasStats).length, capturedRows: captured.catalog.size };
}

function main(argv) {
  const a = args(argv), cmd = a._[0];
  const pick = { allKinds: !!a['all-kinds'], zeroOnly: !!a['zero-only'] };
  if (cmd === 'ids') { console.log(JSON.stringify(wantedIds(pick))); return 0; }
  if (cmd === 'bundle') {
    const ids = wantedIds(pick), text = bundle(ids);
    if (a.out) { fs.writeFileSync(a.out, text); console.error(`wrote ${a.out}: the browser helper with ${ids.length} id(s)`); }
    else process.stdout.write(text);
    return 0;
  }
  if (cmd === 'import') {
    if (!a._[1]) { console.error('usage: import <capture.json> [--replace] [--out <file>]'); return 2; }
    const r = importCapture(a._[1], { replace: !!a.replace, out: a.out ? path.resolve(a.out) : captured.FILE });
    const rp = r.report;
    if (rp.build && rp.build !== BUILD) console.warn(`note: captured from client build ${rp.build}; the layout check below decides whether it parsed`);
    if (rp.badFrames.length) console.warn(`${rp.badFrames.length} frame(s) refused:\n  ` + rp.badFrames.slice(0, 5).join('\n  '));
    if (rp.invalid.length) console.warn(`${rp.invalid.length} row(s) failed validation: ${rp.invalid.slice(0, 20).join(', ')}`);
    if (rp.mismatched.length) console.warn(`${rp.mismatched.length} row(s) differ between the helper's parse and the raw frames (frames kept): ${rp.mismatched.slice(0, 20).join(', ')}`);
    console.log(`${path.relative(ROOT, r.out)}: ${r.total} definitions (${r.added} new, ${r.updated} updated), ${r.withStats} equipment rows with base stats. Restart the server to load them.`);
    return 0;
  }
  if (cmd === 'report') { console.log(JSON.stringify(coverage(), null, 2)); return 0; }
  console.error('usage: import-item-defs.cjs ids|bundle|import|report  (see the header of this file)');
  return 2;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { wantedIds, bundle, readCapture, importCapture, coverage, main };
