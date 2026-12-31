// Titles, achievements, quests, guild, welfare, buffs and the owning account.
import { h, api, fmt, fold, when, duration, state } from './core.js';
import { card, button, row, field, input, number, val, select, check, hint, stat, stats, table, pagedTable, badge, chips, searchBox, empty, toast, ask, link, fail } from './ui.js';
import { createRole } from './players.js';

const TITLE_KIND = { ranked: 'Theo xếp hạng', earned: 'Tự đạt', granted: 'Quản trị trao' };
const ACHIEVE_KIND = ['Đăng nhập', 'Hướng dẫn', 'Cấp và tu luyện', 'Trang bị và thú', 'PvP'];
export function titlesTab({ r, c, act, memo }) {
  const done = new Set(r.achievements.completed), claimed = new Set(r.achievements.claimed), m = memo.ach ||= { q: '', kind: -1, page: 1 }, box = h('div'), pick = h('div');
  const draw = () => {
    pick.replaceChildren(chips([[-1, 'Tất cả'], ...ACHIEVE_KIND.map((n, i) => [i, n])], m.kind, v => { m.kind = v; m.page = 1; draw(); }, 'Nhóm thành tựu'));
    const q = fold(m.q);
    box.replaceChildren(pagedTable([
      ['Thành tựu', a => h('span', { class: 'who' }, h('b', { text: a.name }), h('small', { class: 'muted', text: a.desc }))], ['Điểm', a => fmt(a.point), { num: true }], ['Danh hiệu thưởng', a => a.title || '—'],
      ['Trạng thái', a => claimed.has(a.id) ? badge('Đã nhận thưởng', 'good') : done.has(a.id) ? badge('Đã đạt', 'good') : badge('Chưa đạt')],
      ['', a => button(done.has(a.id) ? 'Gỡ' : 'Trao', () => act('achievement', { id: a.id, ...(done.has(a.id) && { state: 'clear' }) }), { small: true, kind: done.has(a.id) ? 'danger' : '' }), { actions: true }],
    ], c.achievements.filter(a => (m.kind < 0 || a.kind === m.kind) && (!q || fold(a.name).includes(q) || fold(a.desc).includes(q))), m, { size: 15 }));
  };
  draw();
  return h('div', { class: 'stack' },
    card(`Danh hiệu (${r.titles.filter(t => t.owned).length} / ${r.titles.length})`, { sub: 'Gỡ chỉ thu lại phần quản trị trao; danh hiệu nhân vật tự đạt vẫn được giữ.', actions: [button('Trao tất cả', () => act('title', { all: true }), { small: true }), button('Gỡ phần đã trao', () => act('title', { all: false }, { title: 'Gỡ danh hiệu', text: 'Gỡ mọi danh hiệu quản trị đã trao?', confirm: 'Gỡ' }), { small: true, kind: 'danger' })] },
      check('Hiện danh hiệu trên đầu nhân vật', r.titleShowAll, on => act('title', { showAll: on }).catch(fail)),
      table([['Danh hiệu', t => h('b', { text: t.name })], ['Nguồn', t => TITLE_KIND[t.kind]], ['Sở hữu', t => t.owned ? badge(t.granted ? 'Được trao' : 'Tự đạt', 'good') : badge('Chưa có')], ['Trên đầu', t => !t.owned ? '—' : t.hidden ? 'Ẩn' : 'Hiện'],
        ['', t => row(button(t.granted ? 'Gỡ' : 'Trao', () => act('title', { titleId: t.id, owned: !t.granted }), { small: true, kind: t.granted ? 'danger' : '' }), t.owned && button(t.hidden ? 'Hiện' : 'Ẩn', () => act('title', { titleId: t.id, shown: t.hidden }), { small: true })), { actions: true }]], r.titles)),
    card(`Thành tựu (${done.size} / ${c.achievements.length})`, { sub: `${fmt(r.achievements.points)} điểm. Vật phẩm thưởng do người chơi tự nhận trong bảng Thành tựu.`, actions: [button('Mở khóa tất cả', () => act('achievement', { unlockAll: true }, { title: 'Mở khóa thành tựu', text: `Trao mọi thành tựu và danh hiệu thưởng cho ${r.name}?`, confirm: 'Mở khóa', danger: false }), { small: true }), button('Xóa tiến trình', () => act('achievement', { clearAll: true }, { title: 'Xóa thành tựu', text: 'Xóa toàn bộ điểm và tiến trình thành tựu?', confirm: 'Xóa' }), { small: true, kind: 'danger' })] },
      h('div', { class: 'stack' }, row(searchBox('Tìm thành tựu', m.q, q => { m.q = q; m.page = 1; draw(); }, 120), pick), box)));
}

export function questsTab({ r, c, act, memo }) {
  const active = new Set(r.tasks.active), completed = new Set(r.tasks.completed), m = memo.quests ||= { q: '', show: active.size ? 'active' : 'all', page: 1 }, box = h('div'), pick = h('div');
  const SHOW = [['all', 'Tất cả', () => true], ['active', `Đang làm (${active.size})`, t => active.has(t.id)], ['done', `Đã xong (${completed.size})`, t => completed.has(t.id)], ['new', 'Chưa nhận', t => !active.has(t.id) && !completed.has(t.id)]];
  const draw = () => {
    pick.replaceChildren(chips(SHOW.map(s => [s[0], s[1]]), m.show, v => { m.show = v; m.page = 1; draw(); }, 'Trạng thái nhiệm vụ'));
    const q = fold(m.q), test = SHOW.find(s => s[0] === m.show)[2], set = (t, to) => act('task', { taskId: t.id, state: to });
    box.replaceChildren(pagedTable([
      ['Nhiệm vụ', t => h('span', { class: 'who' }, h('b', { text: t.name }), h('small', { class: 'muted', text: [`#${t.id}`, t.npc, t.scene].filter(Boolean).join(' · ') }))], ['Cấp', t => String(t.level), { num: true }],
      ['Trạng thái', t => active.has(t.id) ? badge('Đang làm', 'accent') : completed.has(t.id) ? badge('Đã xong', 'good') : badge('Chưa nhận')],
      ['', t => row(!active.has(t.id) && button('Giao', () => set(t, 'active'), { small: true }), active.has(t.id) && button('Xong mục tiêu', () => set(t, 'ready'), { small: true }), !completed.has(t.id) && button('Hoàn thành', () => set(t, 'completed'), { small: true }),
        !completed.has(t.id) && t.premise > 0 && button('Cả chuỗi', () => act('task', { taskId: t.id, completeChain: true }), { small: true, title: 'Hoàn thành nhiệm vụ này và mọi nhiệm vụ tiền đề' }), (active.has(t.id) || completed.has(t.id)) && button('Xóa', () => set(t, 'clear'), { small: true, kind: 'danger' })), { actions: true }],
    ], c.tasks.filter(t => test(t) && (!q || String(t.id) === q || fold(t.name).includes(q))), m, { size: 20, emptyText: 'Không có nhiệm vụ nào khớp.' }));
  };
  draw();
  return card('Nhiệm vụ', { sub: 'Hoàn thành từ trang này không trao thưởng. Mục tiêu nộp vật phẩm hoặc thú cưỡi vẫn do server tự đếm.', actions: [button('Hoàn thành tất cả', () => act('task', { completeAll: true }, { title: 'Hoàn thành tất cả', text: `Đánh dấu xong mọi nhiệm vụ của ${r.name}, không trao thưởng?`, confirm: 'Hoàn thành' }), { small: true }), button('Xóa tất cả', () => act('task', { clearAll: true }, { title: 'Xóa nhiệm vụ', text: 'Xóa mọi nhiệm vụ đang làm và đã xong?', confirm: 'Xóa' }), { small: true, kind: 'danger', disabled: !active.size && !completed.size })] },
    h('div', { class: 'stack' }, row(searchBox('Tên hoặc mã nhiệm vụ', m.q, q => { m.q = q; m.page = 1; draw(); }, 120), pick), box));
}

export function guildTab({ r, c, act }) {
  const g = r.guild;
  if (g) {
    const rank = select(c.guildRanks.map((n, i) => [i, n]), g.rank), title = input(g.title, { maxlength: '6' }), gong = number(g.gong, 0, 1000000);
    return card(g.name, { actions: [link('Quản lý bang', '#/guilds/' + g.id)] }, h('div', { class: 'stack' }, stats(stat('Chức vụ', c.guildRanks[g.rank] || g.rank), stat('Bang chủ', g.leader || '—'), stat('Thành viên', `${g.members} / 50`), stat('Bang cống', fmt(g.gong))),
      row(field('Chức vụ', rank), button('Lưu', () => act('guild', { mode: 'rank', rank: Number(rank.value) }))), row(field('Chức danh (tối đa 6 ký tự)', title), button('Lưu', () => act('guild', { mode: 'title', title: title.value }))), row(field('Bang cống', gong), button('Lưu', () => act('guild', { mode: 'gong', gong: val(gong, 'Bang cống') }))),
      row(button('Rời bang', () => act('guild', { mode: 'leave' }, { title: 'Rời bang', text: `Cho ${r.name} rời bang ${g.name}?`, confirm: 'Rời bang' }), { kind: 'danger' }))));
  }
  const name = input('', { maxlength: '6' }), flag = input('', { maxlength: '6' }), img = select([1, 2, 3, 4].map(n => [n, `Mẫu ${n}`]), 1), join = select(r.guilds.map(x => [x.id, `${x.name} (${x.members} thành viên)`]));
  return h('div', { class: 'grid' },
    card('Lập bang', { sub: 'Không cần cấp, đồng hay Bang Chủ Lệnh.' }, h('div', { class: 'stack' }, h('div', { class: 'fields' }, field('Tên bang (2–6 ký tự)', name), field('Tên cờ (2–6 ký tự)', flag, 'Để trống: dùng tên bang.'), field('Cờ', img)), row(button('Lập bang', () => act('guild', { mode: 'create', name: name.value, flagName: flag.value || name.value, flagImg: Number(img.value) }), { kind: 'primary' })))),
    card('Vào bang có sẵn', {}, r.guilds.length ? row(field('Bang', join), button('Đưa vào bang', () => act('guild', { mode: 'join', guildId: Number(join.value) }), { kind: 'primary' })) : empty('Máy chủ chưa có bang nào.')));
}

export function welfareTab({ r, c, act }) {
  const w = r.welfare, now = Date.now(), on = new Map(r.buffs.filter(b => b.until > now).map(b => [b.id, b])), days = number(30, 1, 3650);
  const seal = until => until > now ? `Còn ${Math.ceil((until - now) / 86400000)} ngày` : 'Hết hạn';
  const newer = 'Thuộc bản client mới; client đang phục vụ chưa có giao diện này.';
  return h('div', { class: 'grid' },
    card('Phúc lợi', { sub: 'Đặt lại để người chơi nhận được thưởng lần nữa.' }, h('div', { class: 'stack' }, stats(stat('Điểm danh tháng', `${w.signDays} ngày`), stat('Online hôm nay', duration(w.onlineSeconds)), stat('Tổng ngày đăng nhập', fmt(w.loginTotal))),
      row(button('Đặt lại điểm danh', () => act('welfare', { resetSign: true })), button('Đặt lại quà online', () => act('welfare', { resetOnline: true }, { title: 'Đặt lại quà online', text: 'Đặt lại thời gian online và cả tổng ngày đăng nhập về 0?', confirm: 'Đặt lại' }))))),
    card(`Giftcode đã nhận (${w.codes.length})`, { sub: 'Mở lại chỉ có tác dụng khi không nhân vật nào khác cùng tài khoản đã nhận mã.', actions: w.codes.length ? [button('Mở lại tất cả', () => act('welfare', { clearCodes: true }), { small: true })] : null }, table([['Mã', x => h('b', { class: 'mono', text: x.code })], ['Nhận lúc', x => when(x.at)], ['', x => button('Mở lại', () => act('welfare', { clearCode: x.code }), { small: true }), { actions: true }]], w.codes, { emptyText: 'Chưa nhận giftcode nào.' })),
    card(`Buff vật phẩm (${on.size} đang chạy)`, { wide: true, actions: [button('Bật tất cả', () => act('buffs', { all: true }), { small: true }), button('Gỡ tất cả', () => act('buffs', { clear: true }), { small: true, kind: 'danger', disabled: !r.buffs.length })] },
      table([['Vật phẩm', b => h('b', { text: b.name })], ['Thời lượng', b => duration(b.duration / 1000)], ['Còn lại', b => on.has(b.id) ? badge(duration((on.get(b.id).until - now) / 1000), 'good') : '—'], ['', b => button(on.has(b.id) ? 'Gỡ' : 'Bật', () => act('buffs', { itemId: b.id, on: !on.has(b.id) }), { small: true, kind: on.has(b.id) ? 'danger' : '' }), { actions: true }]], c.buffs)),
    card('Ấn Lăng Ba', { sub: r.seals.learned ? undefined : 'Hiệu ứng chỉ hiện khi nhân vật đã học Lăng Ba Vi Bộ.' }, h('div', { class: 'stack' }, stats(stat('Đi bộ', seal(r.seals.foot)), stat('Thú cưỡi', seal(r.seals.mount))), row(field('Số ngày', days), button('Đi bộ', () => act('seals', { days: val(days, 'Số ngày'), kind: 'foot' })), button('Thú cưỡi', () => act('seals', { days: val(days, 'Số ngày'), kind: 'mount' })), button('Cả hai', () => act('seals', { days: val(days, 'Số ngày') }), { kind: 'primary' }), button('Gỡ', () => act('seals', { days: 0 }), { kind: 'danger' })))),
    card('Giới hạn trong ngày', {}, h('div', { class: 'lines' },
      line(`Kỳ Trân Các: ${r.mall.rows} mục đã mua`, button('Đặt lại', () => act('mall-reset'), { small: true, disabled: !r.mall.rows })),
      line(`Yến tiệc: ${r.feast.servings} lượt hôm nay`, button('Làm mới lượt', () => act('feast', { resetDaily: true }), { small: true })),
      line(`Lì xì chưa nhận: ${r.feast.gifts}`, button('Xóa', () => act('feast', { clearGifts: true }, { title: 'Xóa lì xì', text: 'Xóa mọi lì xì chưa nhận?', confirm: 'Xóa' }), { small: true, kind: 'danger', disabled: !r.feast.gifts })),
      line(`Chặn thoại: ${r.voice.muted} người`, button('Bỏ chặn tất cả', () => act('voice', { clearMutes: true }), { small: true, disabled: !r.voice.muted })))),
    card('Bàn Quay và Vạn Bảo Các', { sub: newer }, h('div', { class: 'lines' },
      line(`Bàn Quay: ${r.yuanpan.owned} / ${c.yuanpanPrizes} phần thưởng`, row(button('Đánh dấu đủ', () => act('yuanpan', { unlockAll: true }), { small: true }), button('Đặt lại', () => act('yuanpan', { clear: true }), { small: true, disabled: !r.yuanpan.owned }))),
      line(`Vạn Bảo Các: ${r.vanBao.picks} lệnh đang đặt`, button('Hủy lượt', () => act('van-bao', { clear: true }), { small: true, disabled: !r.vanBao.picks })))),
    card('Hộp thư', { sub: `${r.mail.total} thư, ${r.mail.pending} thư còn quà chưa nhận.` }, row(link('Gửi thư', '#/mail?to=' + r.id))));
}
const line = (text, control) => h('div', { class: 'line' }, h('span', { text }), control);

export function accountTab({ r, act }) {
  const { min, max } = state.catalog.password, password = input('', { type: 'password', autocomplete: 'new-password', minlength: String(min), maxlength: String(max) });
  const remove = async () => {
    if (!await ask('Xóa nhân vật', `Xóa vĩnh viễn ${r.name}? Không hoàn tác được.${r.guild ? ' Nếu là người lập bang, bang cũng bị giải tán.' : ''}`, { confirm: 'Xóa vĩnh viễn', typed: r.name })) return;
    const data = await api(`roles/${r.id}/delete`, { confirmName: r.name }); toast(data.message); location.hash = '#/players';
  };
  return h('div', { class: 'grid' },
    card(`Tài khoản ${r.account}`, { actions: [r.accountLocked ? badge('Đang khóa', 'bad') : r.accountKnown ? badge('Hoạt động', 'good') : badge('Chưa có mật khẩu', 'warn')] }, h('div', { class: 'stack' }, row(field(`Mật khẩu mới (${min}–${max} ký tự)`, password), button('Đặt mật khẩu', () => act('password', { password: password.value }))),
      row(button(r.accountLocked ? 'Mở khóa tài khoản' : 'Khóa tài khoản', () => act('account-lock', { locked: !r.accountLocked }, r.accountLocked ? null : { title: 'Khóa tài khoản', text: `Khóa ${r.account}? Mọi nhân vật của tài khoản sẽ bị đưa ra khỏi game.`, confirm: 'Khóa tài khoản' }), { kind: r.accountLocked ? '' : 'danger', disabled: !r.accountKnown }), button('Thêm nhân vật', () => createRole(r.account))))),
    card('Xóa nhân vật', { sub: 'Xóa vĩnh viễn nhân vật cùng toàn bộ vật phẩm và tiến trình.' }, row(button('Xóa nhân vật', remove, { kind: 'danger' }))));
}
