import { h, api, fmt, compact, clock, when, duration, partyName } from './core.js';
import { card, stat, stats, table, columns, bars, lineChart, chips, hint, link } from './ui.js';

const BOARDS = [['power', 'Lực chiến'], ['level', 'Cấp'], ['copper', 'Đồng']];
let board = 'power';
const roleLink = r => h('a', { href: '#/players/' + r.id, text: r.name });

export async function overviewPage(ctx) {
  const box = h('div', { class: 'page' }), title = ctx.title('Tổng quan');
  const draw = async () => {
    const d = await api('overview');
    if (!ctx.alive()) return;
    ctx.setLive(d.counts.online);
    const top = h('div'), pick = h('div');
    const fill = () => {
      pick.replaceChildren(chips(BOARDS, board, v => { board = v; fill(); }, 'Bảng xếp hạng'));
      top.replaceChildren(table([['#', r => String(d.top[board].indexOf(r) + 1), { num: true }], ['Nhân vật', roleLink], ['Phái', r => partyName(r.party)], [BOARDS.find(b => b[0] === board)[1], r => fmt(r.value), { num: true }]], d.top[board], { emptyText: 'Chưa có nhân vật nào.' }));
    };
    fill();
    const save = d.health.persistence || {}, lag = save.error ? `Lỗi ghi: ${save.error}` : save.dirtyRevision > save.savedRevision ? 'Đang ghi' : 'Đã lưu';
    box.replaceChildren(h('header', { class: 'page-head' }, title),
      stats(stat('Đang online', fmt(d.counts.online)), stat('Nhân vật', fmt(d.counts.roles)), stat('Tài khoản', fmt(d.counts.accounts)), stat('Bang hội', fmt(d.counts.guilds)),
        stat('Tổng đồng', compact(d.economy.copper)), stat('Tổng TPoint', compact(d.economy.gold), `Khóa: ${compact(d.economy.locked)}`)),
      h('div', { class: 'grid' },
        card('Người chơi online', { sub: 'Lấy mẫu mỗi phút, giữ 24 giờ kể từ lúc server chạy', wide: true },
          lineChart(d.samples.map(s => ({ value: s.online, label: clock(s.t) })), p => `${p.label}: ${fmt(p.value)} người`)),
        card('Phân bố cấp', {}, d.counts.roles ? columns(d.levels.map(l => ({ label: `Cấp ${l.from}–${l.to}`, short: String(l.to), value: l.count })), 'nhân vật') : hint('Chưa có nhân vật nào.')),
        card('Môn phái', {}, d.counts.roles ? bars(Object.entries(d.parties).map(([id, value]) => ({ label: partyName(Number(id)), value }))) : hint('Chưa có nhân vật nào.')),
        card('Xếp hạng', { actions: pick }, top),
        card('Đang chơi', { actions: link('Xem tất cả', '#/players?state=online') }, table([['Nhân vật', roleLink], ['Cấp', r => fmt(r.level), { num: true }], ['Bản đồ', r => r.sceneName || '—']], d.online.slice(0, 8), { emptyText: 'Chưa có ai online.' })),
        card('Máy chủ', { actions: link('Chi tiết', '#/system') }, h('dl', { class: 'facts' },
          [['Thời gian chạy', duration(d.health.uptime)], ['Dữ liệu', lag], ['Kết nối', fmt(d.health.connections)], ['Phó bản đang mở', fmt(d.health.instances)], ['Bộ nhớ', `${fmt(Math.round(d.health.memory.rss / 1048576))} MB`]].map(([k, v]) => h('div', {}, h('dt', { text: k }), h('dd', { text: v }))))),
        card('Thao tác gần đây', { actions: link('Nhật ký', '#/audit') }, d.audit.length ? h('ul', { class: 'feed' }, d.audit.map(a => h('li', {}, h('span', { text: a.message }), h('small', { class: 'muted', text: [a.target, when(a.at)].filter(Boolean).join(' · ') })))) : hint('Chưa có thao tác quản trị nào.'))));
  };
  await draw();
  ctx.every(15000, () => { if (!box.contains(document.activeElement) && !box.querySelector(':hover .cross:not([hidden])')) draw().catch(() => {}); });
  return box;
}
