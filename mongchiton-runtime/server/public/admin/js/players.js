import { h, api, fmt, compact, partyName, state } from './core.js';
import { table, pager, searchBox, select, status, badge, button, dialog, field, input, number, val, toast, row } from './ui.js';

// Shared with the account page.
export function createRole(account = '') {
  const { catalog } = state;
  dialog('Tạo nhân vật', close => {
    const owner = input(account, { autocomplete: 'off', placeholder: 'Tài khoản đã đăng ký' }), name = input('', { maxlength: '24' });
    const party = select(catalog.parties.filter(p => p.open).map(p => [p.id, p.name]), 1), sex = select([[0, 'Nam'], [1, 'Nữ']], 0);
    const head = number(catalog.head.min, catalog.head.min, catalog.head.max);
    return h('div', { class: 'stack' }, h('div', { class: 'fields' }, field('Tài khoản', owner), field('Tên nhân vật', name), field('Môn phái', party), field('Giới tính', sex), field(`Kiểu đầu (${catalog.head.min}–${catalog.head.max})`, head)),
      h('div', { class: 'row end' }, button('Tạo nhân vật', async () => {
        const data = await api('role-create', { account: owner.value, name: name.value, party: Number(party.value), sex: Number(sex.value), head: val(head, 'Kiểu đầu') });
        toast(data.message); close(); location.hash = '#/players/' + data.role.id;
      }, { kind: 'primary' })));
  });
}

export async function playersPage(ctx) {
  // Filters live in the address, so Back returns to the same list.
  const f = { q: '', party: '', state: '', sort: 'level', dir: 'desc', page: '1', ...Object.fromEntries(ctx.query) };
  const box = h('div'), total = h('p', { class: 'muted' });
  let turn = 0;
  const go = async change => {
    Object.assign(f, { page: '1' }, change);
    const mine = ++turn, query = new URLSearchParams(Object.entries(f).filter(([, v]) => v !== ''));
    history.replaceState(null, '', '#/players?' + query);
    const data = await api('roles?size=30&' + query);
    if (mine !== turn || !ctx.alive()) return;
    total.textContent = `${fmt(data.total)} nhân vật`;
    const by = pick => ({ sort: pick, num: pick !== 'name' });
    box.replaceChildren(table([
      ['Nhân vật', r => h('span', { class: 'who' }, h('a', { href: '#/players/' + r.id, text: r.name }), h('small', { class: 'muted', text: `#${r.id} · ${r.account}` })), by('name')],
      ['Trạng thái', r => r.standIn ? badge('Thế thân') : status(r.online)],
      ['Cấp', r => fmt(r.level), by('level')], ['Phái', r => partyName(r.party)], ['Bang', r => r.guild || '—'], ['Bản đồ', r => r.sceneName || '—'],
      ['Lực chiến', r => fmt(r.power), by('power')], ['Đồng', r => compact(r.copper), by('copper')], ['TPoint', r => compact(r.gold), by('gold')],
    ], data.roles, { sort: f.sort, dir: f.dir, onsort: s => run({ sort: s, dir: f.sort === s && f.dir === 'desc' ? 'asc' : 'desc' }), onrow: r => { location.hash = '#/players/' + r.id; }, emptyText: 'Không có nhân vật nào khớp bộ lọc.' }),
    pager(data.page, data.pages, p => run({ page: String(p) })) || '');
  };
  const run = change => go(change).catch(e => toast(e.message, false));
  await go({ page: f.page });
  return h('div', { class: 'page' }, h('header', { class: 'page-head' }, h('div', {}, ctx.title('Người chơi'), total), button('Tạo nhân vật', () => createRole(), { kind: 'primary', icon: 'plus' })),
    h('section', { class: 'card' }, row(searchBox('Tên, tài khoản hoặc ID', f.q, q => run({ q }), 250),
      select([['', 'Mọi trạng thái'], ['online', 'Đang online'], ['offline', 'Offline']], f.state, v => run({ state: v }), { 'aria-label': 'Trạng thái' }),
      select([['', 'Mọi phái'], ...state.catalog.parties.map(p => [p.id, p.name])], f.party, v => run({ party: v }), { 'aria-label': 'Môn phái' })), box));
}
