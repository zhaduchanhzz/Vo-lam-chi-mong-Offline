// The systems actions.cjs can edit beyond the original character sheet, as the panel shows them.
// Reading must not start a system on a role: the newer-build modules push packets only when the role
// carries their state (CLAUDE.md), so their fields are read here without calling init().
const { amuletSummary } = require('./actions.cjs');
const equipUpgrade = require('../gameplay/equip-upgrade.cjs');
const amulet = require('../gameplay/amulet.cjs');
const honHoan = require('../gameplay/hon-hoan.cjs');
const thienPhu = require('../gameplay/thien-phu.cjs');
const yuanpan = require('../gameplay/yuanpan.cjs');
const biguan = require('../gameplay/biguan.cjs');
const { loadCatalog } = require('../gameplay/achievements.cjs');
const parties = require('../../data/party-change.json').parties;

const cfg = equipUpgrade.cfg;
const OPT_NAMES = { 1: 'Tấn công', 2: 'Phòng thủ', 3: 'Bạo kích', 4: 'Né tránh', 5: 'Sinh lực', 6: 'Nội lực', 7: 'Thể lực' };
const talents = [];
for (const base of [thienPhu.rules.permBase, thienPhu.rules.tempBase])
  for (let i = 0; i < thienPhu.rules.heOrder.length * thienPhu.rules.loaiPerHe; i++) {
    const t = thienPhu.talentInfo(base + i);
    talents.push({ id: base + i, name: `${thienPhu.rules.attrNames[t.he]} · loại ${t.loai}${t.perm ? '' : ' (tạm thời)'}` });
  }

const catalog = {
  parties: parties.map(p => ({ id: p.party, name: p.name, open: p.open === true })),
  forge: {
    stars: cfg.strengthen.maxLevel, innate: cfg.innate.maxLevel, ascend: cfg.ascend.maxLevel, sockets: cfg.gems.maxSockets, optLines: 8,
    opts: Object.entries(OPT_NAMES).map(([id, name]) => ({ id: Number(id), name })),
    gems: Object.entries(cfg.gems.catalog).map(([id, g]) => ({ id: Number(id), name: `${g.name} (${OPT_NAMES[g.type]} +${g.val})` })),
  },
  achievements: loadCatalog().rows.map(a => ({ id: a.id, name: a.name, desc: a.desc || '', kind: a.kind || 0, point: a.point || 0, title: a.title || '' })),
  talents, honHoanMax: honHoan.rules.maxLevel, amuletMax: amulet.MAX_GRADE, biguanMax: biguan.packets.MAX_SECONDS, yuanpanPrizes: yuanpan.rules.wheel.length,
};

// Forge state of one item instance; nothing for what cannot be forged (stacks, mount gear, bows).
function forge(it) {
  if (!equipUpgrade.wearable(it)) return {};
  return { forge: { stars: equipUpgrade.starLevel(it), innate: it.innate || 0, ascend: it.ascend || 0, gems: (it.gems || []).map(g => g.id), opts: (it.opts || []).map(o => ({ type: o.type, val: o.val })) } };
}

const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function detail(r) {
  const w = r.welfare || {}, a = r.achievements || {}, f = r.feast || {}, box = r.mail?.list || [];
  return {
    achievements: { points: a.points || 0, completed: a.completed || [], claimed: a.claimed || [] },
    welfare: {
      signDays: (w.sign?.mask ? w.sign.mask.toString(2).replace(/0/g, '').length : 0), signMonth: w.sign?.month || '',
      onlineSeconds: w.online?.day === today() ? w.online.seconds || 0 : 0, loginTotal: w.online?.loginTotal || 0,
      codes: Object.entries(w.codes || {}).map(([code, at]) => ({ code, at })),
    },
    amulet: amuletSummary(r),
    feast: { servings: f.day === today() ? f.servings || 0 : 0, gifts: f.gifts?.length || 0 },
    biguan: { seconds: r.biguan ? biguan.seconds(r, Date.now()) : 0 },
    voice: { muted: r.voice?.muted?.length || 0 },
    honHoan: { lv: r.honhoan?.lv || 0 },
    lucLong: { long: r.luclong?.long === true, dieu: r.luclong?.dieu === true },
    thienPhu: { talents: (r.thienphu?.talents || []).map(t => t.id), free: r.thienphu?.free?.doan ?? thienPhu.rules.fortune.doanFree },
    yuanpan: { owned: Object.keys(r.yuanpan?.owned || {}).length },
    vanBao: { picks: r.vanbao?.picks?.length || 0 },
    mail: { total: box.length, pending: box.filter(m => (m.flags & 2) && !(m.flags & 4)).length },
  };
}
module.exports = { catalog, forge, detail };
