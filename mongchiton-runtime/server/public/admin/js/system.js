import { h, api, fmt, fold, when, duration } from './core.js';
import { card, stat, stats, button, pagedTable, searchBox, row, send, badge } from './ui.js';

export async function systemPage(ctx) {
  const box = h('div', { class: 'stack' });
  const mb = n => `${fmt(Math.round(n / 1048576))} MB`;
  const draw = async () => {
    const { health: s } = await api('health'), p = s.persistence, pending = p.dirtyRevision - p.savedRevision;
    if (!ctx.alive()) return;
    box.replaceChildren(stats(stat('Thời gian chạy', duration(s.uptime)), stat('Kết nối', fmt(s.connections)), stat('Phó bản đang mở', fmt(s.instances)), stat('Độ trễ vòng lặp (p95)', `${s.eventLoopP95Ms.toFixed(1)} ms`)),
      h('div', { class: 'grid' },
        card('Lưu trữ', {}, h('dl', { class: 'facts' }, [['Dữ liệu nhân vật', s.storage.database === 'mysql' ? 'MySQL' : 'Tệp JSON'], ['Phiên đăng nhập', s.storage.sessions === 'redis' ? 'Redis' : 'Bộ nhớ'], ['Trạng thái', p.error ? badge(`Lỗi: ${p.error}`, 'bad') : badge(pending ? 'Đang ghi' : 'Đã lưu', pending ? 'warn' : 'good')]].map(([k, v]) => h('div', {}, h('dt', { text: k }), h('dd', {}, v))))),
        card('Tài nguyên', {}, h('dl', { class: 'facts' }, [['Bộ nhớ tiến trình', mb(s.memory.rss)], ['Heap đang dùng', `${mb(s.memory.heapUsed)} / ${mb(s.memory.heapTotal)}`], ['CPU đã dùng', duration((s.cpu.user + s.cpu.system) / 1e6)]].map(([k, v]) => h('div', {}, h('dt', { text: k }), h('dd', { text: v }))))),
        card('Mạng', { sub: 'Tính từ lúc server khởi động' }, h('dl', { class: 'facts' }, [['Gói nhận', s.packetsIn], ['Gói gửi', s.packetsOut], ['Gói lỗi', s.packetErrors], ['Bị giới hạn tốc độ', s.rateLimited], ['Ngắt do nghẽn', s.backpressure]].map(([k, v]) => h('div', {}, h('dt', { text: k }), h('dd', { text: fmt(v) })))))));
  };
  await draw();
  ctx.every(5000, () => draw().catch(() => {}));
  return h('div', { class: 'page' }, h('header', { class: 'page-head' }, h('div', {}, ctx.title('Máy chủ'), h('p', { class: 'muted', text: 'Tự cập nhật mỗi 5 giây.' })), button('Lưu dữ liệu ngay', async () => { await send('save'); await draw(); }, { kind: 'primary' })), box);
}

const memo = { q: '', page: 1 };
export async function auditPage(ctx) {
  const { audit } = await api('audit'), box = h('div');
  const draw = () => { const q = fold(memo.q); box.replaceChildren(pagedTable([
    ['Thời gian', a => when(a.at)], ['Đối tượng', a => a.roleId && a.action !== 'delete' ? h('a', { href: '#/players/' + a.roleId, text: a.target }) : a.target || 'Máy chủ'],
    ['Nội dung', a => a.message], ['Thao tác', a => h('span', { class: 'mono muted', text: a.action })], ['IP', a => h('span', { class: 'mono muted', text: a.ip })],
  ], audit.filter(a => !q || [a.target, a.message, a.action].some(v => fold(v).includes(q))), memo, { size: 40, emptyText: 'Chưa có thao tác nào được ghi.' })); };
  draw();
  return h('div', { class: 'page' }, h('header', { class: 'page-head' }, h('div', {}, ctx.title('Nhật ký quản trị'), h('p', { class: 'muted', text: 'Hiện 500 thao tác gần nhất. Mật khẩu không bao giờ được ghi.' }))),
    h('section', { class: 'card' }, row(searchBox('Tìm trong nhật ký', memo.q, q => { memo.q = q; memo.page = 1; draw(); }, 150)), box));
}
