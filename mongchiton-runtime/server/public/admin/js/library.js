// Read-only catalogs: what this server knows, with ids to use elsewhere.
import { h, api, state, fmt, fold, partyName, TABS, duration } from './core.js';
import { pagedTable, searchBox, select, row, itemLabel, itemIcon, itemKind, ITEM_FILTERS, findItems, dialog, badge, link } from './ui.js';

const memo = {};
async function itemDialog(d) {
  const { item } = await api('items/' + d.id);
  const facts = [['Mã', `#${item.id}`], ['Loại', itemKind({ ...item, stack: item.stack || 99 })], ['Cấp yêu cầu', item.limitGrade], ['Phái', item.kind === 2 ? partyName(item.party) : ''], ['Tấn công', item.attack], ['Phòng thủ', item.defence], ['Bạo kích', item.crit], ['Né tránh', item.dodge], ['Sinh lực', item.hp], ['Nội lực', item.mp], ['Thể lực', item.sp], ['Độ bền', item.durability], ['Giá mua', item.buyPrice && fmt(item.buyPrice)]].filter(([, v]) => v);
  dialog(item.name, () => h('div', { class: 'stack' }, h('div', { class: 'item-hero' }, itemIcon({ ...item, iconUrl: item.iconBigUrl || item.iconUrl }, 'big'), h('p', { text: item.desc || 'Không có mô tả.' })),
    h('dl', { class: 'facts' }, facts.map(([k, v]) => h('div', {}, h('dt', { text: k }), h('dd', { text: String(v) })))), h('div', { class: 'row end' }, link('Gửi qua thư', '#/mail?item=' + item.id, 'primary'))));
}
const named = r => h('b', { text: r.name }), id = ['Mã', r => String(r.id), { num: true }];

export async function libraryPage(ctx) {
  const c = state.catalog, SECTIONS = {
    items: ['Vật phẩm', c.items, [['Vật phẩm', d => itemLabel(d)], ['Loại', itemKind], ['Cấp', d => String(d.limitGrade), { num: true }], ['Phái', d => d.kind === 2 ? partyName(d.party) : '—']]],
    skills: ['Kỹ năng', c.skills, [['Kỹ năng', named], ['Nhóm', s => TABS[s.tab] || `Nhóm ${s.tab}`], ['Phái', s => partyName(s.party)], ['Cấp yêu cầu', s => String(s.needLevel), { num: true }], ['Mô tả', s => h('span', { class: 'clip', title: s.desc, text: s.desc })], id]],
    tasks: ['Nhiệm vụ', c.tasks, [['Nhiệm vụ', t => h('span', { class: 'row tight' }, named(t), t.local && badge('Tự viết'))], ['Cấp', t => String(t.level), { num: true }], ['NPC giao', t => t.npc || '—'], ['Bản đồ', t => t.scene || '—'], ['Mục tiêu', t => String(t.objectives), { num: true }], id]],
    mounts: ['Thú cưỡi', c.mounts, [['Thú cưỡi', named], id]],
    scenes: ['Bản đồ', c.scenes, [['Bản đồ', named], ['Kích thước', s => `${s.w} × ${s.h}`, { num: true }], ['NPC', s => fmt(s.npcs), { num: true }], ['Cổng', s => fmt(s.portals), { num: true }], id]],
    achievements: ['Thành tựu', c.achievements, [['Thành tựu', named], ['Mô tả', a => a.desc || '—'], ['Điểm', a => fmt(a.point), { num: true }], ['Danh hiệu thưởng', a => a.title || '—'], id]],
    buffs: ['Buff vật phẩm', c.buffs, [['Vật phẩm', named], ['Thời lượng', b => duration(b.duration / 1000)], id]],
  };
  const key = Object.hasOwn(SECTIONS, ctx.parts[1] || '') ? ctx.parts[1] : 'items', [title, rows, columns] = SECTIONS[key];
  const m = memo[key] ||= { q: '', page: 1, kind: 'all' }, box = h('div');
  const draw = () => {
    const q = fold(m.q), list = key === 'items' ? findItems(m.q, ITEM_FILTERS.find(f => f[0] === m.kind)[2]) : rows.filter(r => !q || String(r.id) === q || fold(r.name).includes(q) || fold(r.desc).includes(q));
    box.replaceChildren(h('p', { class: 'muted', text: `${fmt(list.length)} / ${fmt(rows.length)} mục` }), pagedTable(columns, list, m, { onrow: key === 'items' ? d => itemDialog(d) : undefined, emptyText: 'Không có mục nào khớp.' }));
  };
  draw();
  ctx.title(title);
  return h('div', { class: 'page' }, h('header', { class: 'page-head' }, h('div', {}, h('h1', { text: 'Thư viện game' }), h('p', { class: 'muted', text: 'Dữ liệu server đang dùng, chỉ để tra cứu.' }))),
    h('nav', { class: 'tabs', 'aria-label': 'Danh mục' }, Object.entries(SECTIONS).map(([id, [label]]) => h('a', { href: '#/library/' + id, 'aria-current': id === key ? 'page' : undefined, text: label }))),
    h('section', { class: 'card' }, row(searchBox('Tên hoặc mã', m.q, q => { m.q = q; m.page = 1; draw(); }, 150), key === 'items' && select(ITEM_FILTERS.map(f => [f[0], f[1]]), m.kind, v => { m.kind = v; m.page = 1; draw(); }, { 'aria-label': 'Loại vật phẩm' })), box));
}
