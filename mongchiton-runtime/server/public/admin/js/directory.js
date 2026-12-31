// Accounts and guilds.
import { h, api, fmt, fold, when, partyName, state } from './core.js';
import { table, pagedTable, searchBox, status, badge, button, dialog, field, input, number, val, toast, ask, row, card, stats, stat, chips, empty, select, check, send } from './ui.js';
import { createRole } from './players.js';

const accountMemo = { q: '', show: 'all', page: 1 };
export async function accountsPage(ctx) {
  const box = h('div'), { min, max } = state.catalog.password;
  let list = [];
  const passwordBox = () => input('', { type: 'password', autocomplete: 'new-password', minlength: String(min), maxlength: String(max) });
  const load = async () => { list = (await api('accounts')).accounts; draw(); };
  const FILTERS = [['all', 'Tất cả', () => true], ['locked', 'Đang khóa', a => a.locked], ['nopass', 'Chưa có mật khẩu', a => !a.known], ['norole', 'Chưa có nhân vật', a => !a.roles.length]];
  function draw() {
    const q = fold(accountMemo.q), test = FILTERS.find(f => f[0] === accountMemo.show)[2];
    const rows = list.filter(a => test(a) && (!q || fold(a.name).includes(q) || a.roles.some(r => fold(r.name).includes(q))));
    box.replaceChildren(
      row(searchBox('Tên tài khoản hoặc nhân vật', accountMemo.q, v => { accountMemo.q = v; accountMemo.page = 1; keepFocus(draw); }, 150), chips(FILTERS.map(f => [f[0], f[1]]), accountMemo.show, v => { accountMemo.show = v; accountMemo.page = 1; draw(); }, 'Lọc tài khoản')),
      pagedTable([
        ['Tài khoản', a => h('b', { text: a.name })],
        ['Trạng thái', a => a.locked ? badge('Đang khóa', 'bad') : a.known ? badge('Hoạt động', 'good') : badge('Chưa có mật khẩu', 'warn')],
        ['Nhân vật', a => a.roles.length ? h('span', { class: 'row tight' }, a.roles.map(r => h('a', { href: '#/players/' + r.id, text: `${r.name} (${r.level})`, title: r.online ? 'Đang online' : 'Offline' }))) : '—'],
        ['Tạo lúc', a => when(a.createdAt)], ['Đăng nhập gần nhất', a => when(a.lastLoginAt)],
        ['', a => row(button('Mật khẩu', () => setPassword(a), { small: true }), a.known && button(a.locked ? 'Mở khóa' : 'Khóa', () => lock(a), { small: true, kind: a.locked ? '' : 'danger' }), a.known && button('Thêm nhân vật', () => createRole(a.name), { small: true })), { actions: true }],
      ], rows, accountMemo, { emptyText: 'Không có tài khoản nào khớp bộ lọc.' }));
  }
  function keepFocus(fn) { fn(); const el = box.querySelector('input[type=search]'); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  async function lock(a) {
    if (!a.locked && !await ask('Khóa tài khoản', `Khóa ${a.name}? Mọi nhân vật của tài khoản sẽ bị đưa ra khỏi game và không đăng nhập được cho tới khi mở khóa.`, { confirm: 'Khóa tài khoản' })) return;
    await send('account-lock', { account: a.name, locked: !a.locked }); await load();
  }
  const setPassword = a => { dialog(`Đặt mật khẩu cho ${a.name}`, close => { const box = passwordBox(); return h('div', { class: 'stack' }, field(`Mật khẩu mới (${min}–${max} ký tự)`, box), h('div', { class: 'row end' }, button('Đặt mật khẩu', async () => { await send('account-password', { account: a.name, password: box.value }); close(); await load(); }, { kind: 'primary' }))); }); };
  const create = () => { dialog('Tạo tài khoản', close => {
    const name = input('', { autocomplete: 'off' }), pw = passwordBox();
    return h('div', { class: 'stack' }, field('Tên tài khoản', name, '4–32 ký tự: chữ thường không dấu, số, dấu gạch dưới.'), field(`Mật khẩu (${min}–${max} ký tự)`, pw),
      h('div', { class: 'row end' }, button('Tạo tài khoản', async () => { await send('account-create', { account: name.value, password: pw.value }); close(); await load(); }, { kind: 'primary' })));
  }); };
  await load();
  return h('div', { class: 'page' }, h('header', { class: 'page-head' }, ctx.title('Tài khoản'), button('Tạo tài khoản', create, { kind: 'primary', icon: 'plus' })), h('section', { class: 'card' }, box));
}

export async function guildsPage(ctx) {
  const { guilds } = await api('guilds');
  return h('div', { class: 'page' }, h('header', { class: 'page-head' }, h('div', {}, ctx.title('Bang hội'), h('p', { class: 'muted', text: 'Lập bang mới tại hồ sơ nhân vật sẽ làm bang chủ, mục Bang hội.' }))),
    h('section', { class: 'card' }, table([
      ['Bang', g => h('a', { href: '#/guilds/' + g.id, text: g.name })], ['Bang chủ', g => g.members.find(m => m.rank === 1)?.name || '—'],
      ['Thành viên', g => `${g.members.length} / 50`, { num: true }], ['Online', g => fmt(g.members.filter(m => m.online).length), { num: true }], ['Quỹ bang', g => fmt(g.copper), { num: true }], ['Chờ duyệt', g => fmt(g.applies), { num: true }], ['Lập ngày', g => when(g.createdAt)],
    ], guilds, { onrow: g => { location.hash = '#/guilds/' + g.id; }, emptyText: 'Máy chủ chưa có bang nào.' })));
}

export async function guildPage(ctx) {
  const g = (await api('guilds')).guilds.find(x => x.id === Number(ctx.parts[1]));
  if (!g) return empty('Bang này không còn tồn tại.', h('a', { class: 'btn', href: '#/guilds', text: 'Về danh sách bang' }));
  // Every guild edit goes through one of its members (actions.cjs `guild`).
  const act = async (id, body, { stay = true } = {}) => { const data = await api(`roles/${id}/guild`, body); toast(data.message); if (stay) await ctx.reload(); };
  const notice = input(g.notice, { maxlength: '200' }), copper = number(g.copper, 0);
  const edit = m => { dialog(m.name, close => {
    const rank = select(state.catalog.guildRanks.map((name, i) => [i, name]), m.rank), title = input(m.title, { maxlength: '6' }), gong = number(m.gong, 0, 1000000);
    return h('div', { class: 'stack' }, h('div', { class: 'fields' }, field('Chức vụ', rank, 'Đặt bang chủ mới sẽ hạ bang chủ cũ xuống bang chúng.'), field('Chức danh (tối đa 6 ký tự)', title), field('Bang cống', gong)),
      h('div', { class: 'row end' }, button('Lưu', async () => {
        const n = val(gong, 'Bang cống');
        if (Number(rank.value) !== m.rank) await act(m.id, { mode: 'rank', rank: Number(rank.value) }, { stay: false });
        if (title.value !== m.title) await act(m.id, { mode: 'title', title: title.value }, { stay: false });
        if (n !== m.gong) await act(m.id, { mode: 'gong', gong: n }, { stay: false });
        close(); await ctx.reload();
      }, { kind: 'primary' })));
  }); };
  return h('div', { class: 'page' }, h('header', { class: 'page-head' }, h('div', {}, h('a', { class: 'back', href: '#/guilds', text: 'Bang hội' }), ctx.title(g.name)),
      button('Giải tán bang', async () => { if (await ask('Giải tán bang', `Giải tán ${g.name}? Cả ${g.members.length} thành viên sẽ mất bang và quỹ bang mất theo.`, { confirm: 'Giải tán', typed: g.name })) { await act(g.leaderId, { mode: 'disband' }, { stay: false }); location.hash = '#/guilds'; } }, { kind: 'danger' })),
    stats(stat('Thành viên', `${g.members.length} / 50`), stat('Đang online', fmt(g.members.filter(m => m.online).length)), stat('Quỹ bang', fmt(g.copper)), stat('Đơn chờ duyệt', fmt(g.applies))),
    h('div', { class: 'grid' },
      card('Thông báo bang', {}, h('div', { class: 'stack' }, field('Nội dung (tối đa 200 ký tự)', notice), row(button('Lưu thông báo', () => act(g.leaderId, { mode: 'notice', notice: notice.value }), { kind: 'primary' })))),
      card('Quỹ và tuyển người', {}, h('div', { class: 'stack' }, field('Quỹ bang (đồng)', copper), row(button('Lưu quỹ', () => act(g.leaderId, { mode: 'treasury', copper: val(copper, 'Quỹ bang') }), { kind: 'primary' })), check('Tự duyệt người xin vào bang', g.autoJoin, on => act(g.leaderId, { mode: 'auto-join', autoJoin: on }).catch(e => toast(e.message, false))))),
      card('Thành viên', { wide: true }, table([
        ['Nhân vật', m => h('a', { href: '#/players/' + m.id, text: m.name })], ['Trạng thái', m => status(m.online)], ['Cấp', m => fmt(m.level), { num: true }], ['Phái', m => partyName(m.party)],
        ['Chức vụ', m => m.rankName], ['Chức danh', m => m.title || '—'], ['Bang cống', m => fmt(m.gong), { num: true }],
        ['', m => row(button('Sửa', () => edit(m), { small: true }), button('Cho rời', async () => { if (await ask('Cho rời bang', `Đưa ${m.name} ra khỏi bang ${g.name}?`, { confirm: 'Cho rời' })) await act(m.id, { mode: 'leave' }); }, { small: true, kind: 'danger' })), { actions: true }],
      ], g.members))));
}
