// Server-wide admin operations: overview, accounts, guild list, announcement, mail, giftcodes.
// Edits of ONE character stay in actions.cjs. Every writer returns the Vietnamese message shown in
// the panel; http.cjs persists, records the audit line and answers.
const { AdminError, int, MONEY_MAX, MAX_COUNT, GUILD_RANKS } = require('./actions.cjs');
const { hashPassword, normalizeName, validName, validPassword, PASSWORD_MIN, PASSWORD_MAX } = require('../auth/accounts.cjs');
const { itemDefinitions } = require('../gameplay/inventory.cjs');
const items = require('../data/items.cjs');
const { rules: soloRules } = require('../gameplay/solo.cjs');

const I32_MAX = 2 ** 31 - 1;            // TPoint travels as i32 in mail (S2422) and giftcode (S555)
const MAIL_ITEMS = 16;                  // mail.cjs keeps claimed lines in a u16 mask
const CODE = /^[A-Z0-9_-]{3,32}$/;
const SAMPLE_MS = 60_000, SAMPLES = 24 * 60;
const itemById = new Map(itemDefinitions.map(d => [d.id, d]));

// Stand-ins (solo.cjs) are saved characters nobody plays: they must not count as players.
const isStandIn = r => !!r && r.account === soloRules.standIns?.account;
const accountKey = r => String(r.account ?? '').toLowerCase();

function line(value, max, label, required = true) {
  const text = String(value ?? '').normalize('NFC').trim();
  if (required && !text) throw new AdminError(`${label}: không được để trống.`);
  if (text.length > max) throw new AdminError(`${label}: tối đa ${max} ký tự.`);
  return text;
}
function itemLines(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) throw new AdminError('Danh sách vật phẩm không hợp lệ.');
  if (value.length > MAIL_ITEMS) throw new AdminError(`Tối đa ${MAIL_ITEMS} dòng vật phẩm.`);
  return value.map(row => {
    const id = int(row?.id, 1, I32_MAX, 'Mã vật phẩm');
    if (!itemById.has(id)) throw new AdminError(`Không có vật phẩm #${id} trong danh mục.`);
    return { id, count: int(row.count ?? 1, 1, MAX_COUNT, `Số lượng ${itemById.get(id).name}`) };
  });
}
const itemView = rows => (rows || []).map(({ id, count }) => {
  const d = itemById.get(id);
  return { id, count, name: d?.name || `#${id}`, iconUrl: items.iconUrl(d) };
});
const rewardText = r => [r.copper && `${r.copper.toLocaleString('vi-VN')} đồng`, r.gold && `${r.gold.toLocaleString('vi-VN')} TPoint`,
  r.locked && `${r.locked.toLocaleString('vi-VN')} TPoint khóa`, r.items?.length && `${r.items.length} loại vật phẩm`].filter(Boolean).join(', ');

module.exports = function createOps({ roles, accounts, online, sockets, notice, kick, mail, codes, store, health, power, scenes, now = Date.now }) {
  // --- overview ----------------------------------------------------------------------------------
  const samples = [];
  const players = () => roles().filter(r => !isStandIn(r));
  const playing = () => players().filter(online);
  function sample() {
    samples.push({ t: now(), online: playing().length });
    if (samples.length > SAMPLES) samples.shift();
  }
  sample();
  const timer = setInterval(sample, SAMPLE_MS);
  timer.unref();

  const powerOf = r => { try { return power(r); } catch { return 0; } };   // a role never opened has no stats yet
  const brief = r => ({ id: r.id, name: r.name, level: r.level || 1, party: r.party, sceneName: scenes.get(r.scene)?.name || '' });
  const guildList = () => roles().map(r => r.guildData).filter(Boolean);
  function guildNames() {
    const names = new Map();
    for (const g of guildList()) for (const m of g.members) names.set(m.id, g.name);
    return names;
  }

  async function overview() {
    const list = players(), here = playing();
    const top = value => list.map(r => ({ ...brief(r), value: value(r) })).sort((a, b) => b.value - a.value || a.id - b.id).slice(0, 8);
    const levels = Array.from({ length: 10 }, (_, i) => ({ from: i * 20 + 1, to: (i + 1) * 20, count: 0 }));
    const parties = {};
    for (const r of list) {
      levels[Math.min(9, Math.floor(((r.level || 1) - 1) / 20))].count++;
      parties[r.party || 0] = (parties[r.party || 0] || 0) + 1;
    }
    const sum = pick => list.reduce((n, r) => n + (Number(pick(r)) || 0), 0);
    return {
      counts: { online: here.length, roles: list.length, accounts: (await accountRows()).length, guilds: guildList().length },
      economy: { copper: sum(r => r.copper), gold: sum(r => r.wallet?.gold), locked: sum(r => r.wallet?.locked) },
      online: here.slice(0, 50).map(brief), samples, levels, parties,
      top: { power: top(powerOf), level: top(r => r.level || 1), copper: top(r => r.copper || 0) },
      health: health(),
      audit: store.audit().slice(-8).reverse(),
    };
  }

  // --- accounts ----------------------------------------------------------------------------------
  // Password rows plus the names that only exist on characters (OPEN_LOGIN, legacy saves).
  async function accountRows() {
    const byName = new Map();
    for (const a of await accounts().list()) byName.set(a.name, { name: a.name, known: true, locked: !!a.lockedAt, createdAt: a.createdAt || null, lastLoginAt: a.lastLoginAt || null, roles: [] });
    for (const r of players()) {
      const name = accountKey(r);
      if (!byName.has(name)) byName.set(name, { name, known: false, locked: false, createdAt: null, lastLoginAt: null, roles: [] });
      byName.get(name).roles.push({ id: r.id, name: r.name, level: r.level || 1, party: r.party, online: !!online(r) });
    }
    return [...byName.values()].sort((a, b) => a.name < b.name ? -1 : 1);
  }
  async function createAccount(b) {
    const name = normalizeName(b.account);
    if (!validName(name)) throw new AdminError('Tên tài khoản: 4–32 ký tự, chỉ gồm chữ thường không dấu, số và dấu gạch dưới.');
    if (!validPassword(b.password)) throw new AdminError(`Mật khẩu cần ${PASSWORD_MIN}–${PASSWORD_MAX} ký tự.`);
    if (roles().some(r => accountKey(r) === name) || !await accounts().create({ name, passwordHash: await hashPassword(b.password) }))
      throw new AdminError(`Tài khoản ${name} đã tồn tại.`);
    return `Đã tạo tài khoản ${name}.`;
  }
  async function exists(name) { return roles().some(r => accountKey(r) === name) || !!await accounts().get(name); }
  async function setPassword(account, b) {
    const name = normalizeName(account);
    if (!await exists(name)) throw new AdminError(`Tài khoản ${name} không tồn tại.`);
    if (!validPassword(b.password)) throw new AdminError(`Mật khẩu cần ${PASSWORD_MIN}–${PASSWORD_MAX} ký tự.`);
    await accounts().setPassword(name, await hashPassword(b.password));
    return `Đã đặt mật khẩu mới cho tài khoản ${name}.`;
  }
  // Locking puts EVERY character of the account offline; app.cjs refuses the hello of a locked one.
  async function setLocked(account, b) {
    const name = normalizeName(account), lock = b.locked !== false;
    if (!await exists(name)) throw new AdminError(`Tài khoản ${name} không tồn tại.`);
    if (lock && !await accounts().get(name)) throw new AdminError(`Tài khoản ${name} chưa có mật khẩu nên chưa đăng nhập được; không cần khóa.`);
    await accounts().setLocked(name, lock);
    if (!lock) return `Đã mở khóa tài khoản ${name}.`;
    let kicked = 0;
    for (const r of roles()) if (accountKey(r) === name) { const ws = online(r); if (ws) { notice(ws, 'Tài khoản đã bị khóa.'); kick(ws); kicked++; } }
    return `Đã khóa tài khoản ${name}: không đăng nhập được cho tới khi mở khóa.${kicked ? ` Đã đưa ${kicked} nhân vật ra khỏi game.` : ''}`;
  }

  // --- guilds ------------------------------------------------------------------------------------
  // Editing goes through actions.cjs `guild` on a member; this only reads.
  function guilds() {
    const byId = new Map(roles().map(r => [r.id, r]));
    return guildList().map(g => ({
      id: g.id, name: g.name, notice: g.notice || '', flagName: g.flagName || '', autoJoin: g.autoJoin === true, copper: g.copper || 0,
      createdAt: g.at || null, applies: g.applies?.length || 0,
      leaderId: g.members.find(m => m.rank === 1)?.id || g.members[0]?.id || 0,
      members: g.members.map(m => {
        const r = byId.get(m.id);
        return { id: m.id, name: r?.name || `#${m.id}`, level: r?.level || 1, party: r?.party || 0, online: !!(r && online(r)), rank: m.rank, rankName: GUILD_RANKS[m.rank] || '', title: m.title || '', gong: m.gong || 0 };
      }).sort((a, b) => (b.rank === 1) - (a.rank === 1) || b.gong - a.gong),
    }));
  }

  // --- announcement and mail ---------------------------------------------------------------------
  function broadcast(b) {
    const text = line(b.text, 200, 'Nội dung thông báo');
    const to = sockets();
    if (!to.length) throw new AdminError('Không có người chơi nào đang online để nhận thông báo.');
    for (const ws of to) notice(ws, text);
    return `Đã gửi thông báo tới ${to.length} người chơi đang online.`;
  }
  function recipients(b) {
    if (b.to === 'all') return players();
    if (b.to === 'online') return playing();
    if (b.to !== 'roles' || !Array.isArray(b.roleIds)) throw new AdminError('Hãy chọn người nhận.');
    const ids = new Set(b.roleIds.map(id => int(id, 1, I32_MAX, 'Mã nhân vật')));
    const found = roles().filter(r => ids.has(r.id));
    if (found.length !== ids.size) throw new AdminError('Có người nhận không còn tồn tại.');
    return found;
  }
  function sendMail(b) {
    const parcel = {
      from: line(b.from ?? 'Hệ thống', 32, 'Người gửi'), title: line(b.title, 64, 'Tiêu đề'), body: line(b.body, 1000, 'Nội dung', false),
      copper: int(b.copper ?? 0, 0, MONEY_MAX, 'Đồng'), gold: int(b.gold ?? 0, 0, I32_MAX, 'TPoint'), locked: int(b.locked ?? 0, 0, I32_MAX, 'TPoint khóa'),
      items: itemLines(b.items),
    };
    const to = recipients(b);
    if (!to.length) throw new AdminError(b.to === 'online' ? 'Không có người chơi nào đang online.' : 'Không có người nhận nào.');
    for (const r of to) mail().deliver(r, parcel);
    const gift = rewardText(parcel);
    return `Đã gửi thư "${parcel.title}" tới ${to.length} nhân vật${gift ? `, đính kèm ${gift}` : ''}.`;
  }

  // --- giftcodes ---------------------------------------------------------------------------------
  // `codes` is the live map welfare.cjs redeems from; the file's own codes are remembered as built-in.
  const builtin = new Map(codes);
  for (const [code, def] of Object.entries(store.giftcodes())) codes.set(code, def);
  function giftcodes() {
    const used = new Map();
    for (const r of roles()) for (const code of Object.keys(r.welfare?.codes || {})) {
      if (!used.has(code)) used.set(code, new Set());
      used.get(code).add(r.account);
    }
    return [...codes].map(([code, d]) => ({
      code, copper: d.copper || 0, gold: d.gold || 0, items: itemView(d.items), enabled: d.enabled !== false,
      expiresAt: d.expiresAt || 0, limit: d.limit || 0, note: d.note || '', used: used.get(code)?.size || 0,
      builtin: builtin.has(code), edited: !!store.giftcodes()[code],
    })).sort((a, b) => a.code < b.code ? -1 : 1);
  }
  const codeName = value => {
    const code = String(value ?? '').trim().toUpperCase();
    if (!CODE.test(code)) throw new AdminError('Mã quà: 3–32 ký tự, gồm chữ không dấu, số, "-" hoặc "_".');
    return code;
  };
  function saveGiftcode(b) {
    const code = codeName(b.code), old = codes.get(code);
    if (b.create === true && old) throw new AdminError(`Mã ${code} đã tồn tại.`);
    if (b.create !== true && !old) throw new AdminError(`Không có mã ${code}.`);
    const def = {
      copper: int(b.copper ?? old?.copper ?? 0, 0, I32_MAX, 'Đồng'), gold: int(b.gold ?? old?.gold ?? 0, 0, I32_MAX, 'TPoint'),
      items: b.items === undefined ? old?.items || [] : itemLines(b.items),
      enabled: b.enabled === undefined ? old?.enabled !== false : b.enabled === true,
      expiresAt: int(b.expiresAt ?? old?.expiresAt ?? 0, 0, Number.MAX_SAFE_INTEGER, 'Hạn dùng'),
      limit: int(b.limit ?? old?.limit ?? 0, 0, 1_000_000, 'Số tài khoản tối đa'),
      note: line(b.note ?? old?.note, 100, 'Ghi chú', false),
    };
    if (!rewardText(def)) throw new AdminError('Mã quà cần ít nhất một phần thưởng.');
    store.setGiftcode(code, def);
    codes.set(code, def);
    return `Đã lưu mã ${code}: ${rewardText(def)}${def.enabled ? '' : ' (đang tắt)'}.`;
  }
  // A code from giftcodes.json goes back to the file's version; one made here disappears.
  function deleteGiftcode(b) {
    const code = codeName(b.code);
    if (!codes.has(code)) throw new AdminError(`Không có mã ${code}.`);
    if (builtin.has(code) && !store.giftcodes()[code]) throw new AdminError(`Mã ${code} nằm trong tệp giftcodes.json nên không xóa được; hãy tắt mã.`);
    store.setGiftcode(code, null);
    if (builtin.has(code)) { codes.set(code, builtin.get(code)); return `Đã khôi phục mã ${code} về bản gốc trong giftcodes.json.`; }
    codes.delete(code);
    return `Đã xóa mã ${code}.`;
  }

  return { overview, accountRows, createAccount, setPassword, setLocked, guilds, guildNames, broadcast, sendMail, giftcodes, saveGiftcode, deleteGiftcode, powerOf, isStandIn, close: () => clearInterval(timer) };
};
