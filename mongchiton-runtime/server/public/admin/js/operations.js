// Announcement, mail with attachments, giftcodes.
import { h, api, fmt, when } from './core.js';
import { card, field, input, textarea, number, val, button, row, chips, table, badge, dialog, ask, rewardEditor, searchBox, status, check, send, toast, itemIcon, icon } from './ui.js';

export async function broadcastPage(ctx) {
  const online = (await api('roles?state=online&size=1')).total;
  const text = textarea('', { maxlength: '200', rows: 3, placeholder: 'Ví dụ: Máy chủ bảo trì lúc 22:00, vui lòng thoát game trước giờ này.' });
  return h('div', { class: 'page narrow' }, h('header', { class: 'page-head' }, ctx.title('Thông báo')),
    card('Gửi tới mọi người đang online', { sub: `Hiện có ${fmt(online)} người chơi online. Người offline không nhận được; hãy dùng thư nếu cần.` }, h('div', { class: 'stack' }, field('Nội dung (tối đa 200 ký tự)', text),
      row(button('Gửi thông báo', async () => { if (!text.value.trim()) throw Error('Hãy nhập nội dung.'); await send('broadcast', { text: text.value }); text.value = ''; }, { kind: 'primary', icon: 'broadcast', disabled: !online })))));
}

export async function mailPage(ctx) {
  const picked = new Map();
  for (const id of (ctx.query.get('to') || '').split(',').filter(Boolean)) { const { role } = await api('roles/' + id); picked.set(role.id, role); }
  const item = Number(ctx.query.get('item'));
  let to = 'roles';
  const from = input('Hệ thống', { maxlength: '32' }), title = input('', { maxlength: '64' }), body = textarea('', { maxlength: '1000', rows: 5 });
  const reward = rewardEditor(item ? { items: [{ id: item, count: 1 }] } : {}), who = h('div', { class: 'stack' });
  function drawWho() {
    const list = h('div', { class: 'picker-list' });
    const fill = async q => { const data = await api('roles?size=12&q=' + encodeURIComponent(q)); list.replaceChildren(...data.roles.filter(r => !picked.has(r.id)).map(r => h('button', { type: 'button', onclick: () => { picked.set(r.id, r); drawWho(); } }, h('span', {}, h('b', { text: r.name }), h('small', { class: 'muted', text: `Cấp ${r.level} · ${r.account}` })), status(r.online)))); };
    who.replaceChildren(chips([['roles', 'Chọn nhân vật'], ['online', 'Đang online'], ['all', 'Toàn bộ nhân vật']], to, v => { to = v; drawWho(); }, 'Người nhận'));
    if (to !== 'roles') return;
    if (picked.size) who.append(h('div', { class: 'row tight' }, [...picked.values()].map(r => h('span', { class: 'tag' }, r.name, h('button', { type: 'button', 'aria-label': `Bỏ ${r.name}`, onclick: () => { picked.delete(r.id); drawWho(); } }, icon('close'))))));
    who.append(h('div', { class: 'picker' }, searchBox('Tìm nhân vật để thêm', '', q => fill(q).catch(e => toast(e.message, false)), 200), list));
    fill('').catch(e => toast(e.message, false));
  }
  drawWho();
  const submit = async () => {
    const parcel = { to, from: from.value, title: title.value, body: body.value, ...reward.read(), ...(to === 'roles' && { roleIds: [...picked.keys()] }) };
    if (to === 'roles' && !picked.size) throw Error('Hãy chọn ít nhất một người nhận.');
    if (!title.value.trim()) throw Error('Hãy nhập tiêu đề thư.');
    const count = to === 'roles' ? picked.size : (await api(`roles?size=1${to === 'online' ? '&state=online' : ''}`)).total;
    if (to !== 'roles' && !await ask('Gửi thư hàng loạt', `Gửi "${title.value.trim()}" tới ${to === 'online' ? `khoảng ${fmt(count)} nhân vật đang online` : `toàn bộ khoảng ${fmt(count)} nhân vật`}? Thư đã gửi không thu hồi được.`, { confirm: 'Gửi thư', danger: false })) return;
    await send('mail', parcel); title.value = body.value = ''; picked.clear(); drawWho();
  };
  return h('div', { class: 'page' }, h('header', { class: 'page-head' }, h('div', {}, ctx.title('Gửi thư và quà'), h('p', { class: 'muted', text: 'Thư vào Phi Cáp Truyền Thư. Nhân vật offline nhận khi đăng nhập.' }))),
    h('div', { class: 'grid' }, card('Người nhận', {}, who),
      h('div', { class: 'stack' }, card('Nội dung', {}, h('div', { class: 'stack' }, h('div', { class: 'fields' }, field('Người gửi', from), field('Tiêu đề', title)), field('Nội dung', body))),
        card('Quà đính kèm', { sub: 'Tối đa 16 dòng vật phẩm.' }, reward), row(button('Gửi thư', submit, { kind: 'primary', icon: 'mail' })))));
}

const local = t => { const d = new Date(t); return new Date(t - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };
export async function giftcodesPage(ctx) {
  const { giftcodes } = await api('giftcodes');
  const stateOf = c => !c.enabled ? badge('Đang tắt') : c.expiresAt && c.expiresAt <= Date.now() ? badge('Hết hạn', 'warn') : c.limit && c.used >= c.limit ? badge('Hết lượt', 'warn') : badge('Đang mở', 'good');
  const edit = c => { dialog(c ? `Sửa mã ${c.code}` : 'Tạo giftcode', close => {
    const code = input(c?.code || '', { maxlength: '32', disabled: !!c, autocomplete: 'off' }), limit = number(c?.limit || 0, 0, 1000000), note = input(c?.note || '', { maxlength: '100' });
    const expires = h('input', { type: 'datetime-local', value: c?.expiresAt ? local(c.expiresAt) : '' }), on = check('Cho phép nhận', c ? c.enabled : true), reward = rewardEditor(c || {}, { locked: false });
    const random = () => { const set = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; code.value = [...crypto.getRandomValues(new Uint8Array(10))].map(n => set[n % set.length]).join(''); };
    return h('div', { class: 'stack' }, h('div', { class: 'fields' }, field('Mã quà', code, 'Không phân biệt chữ hoa, chữ thường.'), field('Hạn dùng', expires, 'Để trống: không hết hạn.'), field('Số tài khoản tối đa', limit, '0: không giới hạn.'), field('Ghi chú nội bộ', note)), on, h('h3', { text: 'Phần thưởng' }), reward,
      h('div', { class: 'row end' }, !c && button('Tạo mã ngẫu nhiên', random), button('Lưu mã', async () => {
        await send('giftcode-save', { code: code.value, create: !c, enabled: on.box.checked, limit: val(limit, 'Số tài khoản'), note: note.value, expiresAt: expires.value ? new Date(expires.value).getTime() : 0, ...reward.read() });
        close(); await ctx.reload();
      }, { kind: 'primary' })));
  }, { wide: true }); };
  const remove = async c => { if (await ask(c.builtin ? 'Khôi phục mã gốc' : 'Xóa giftcode', c.builtin ? `Đưa ${c.code} về đúng nội dung trong giftcodes.json?` : `Xóa mã ${c.code}? Người chơi sẽ không nhập được mã này nữa.`, { confirm: c.builtin ? 'Khôi phục' : 'Xóa mã' })) { await send('giftcode-delete', { code: c.code }); await ctx.reload(); } };
  return h('div', { class: 'page' }, h('header', { class: 'page-head' }, h('div', {}, ctx.title('Giftcode'), h('p', { class: 'muted', text: 'Mỗi tài khoản nhận một mã một lần. Thay đổi có hiệu lực ngay, không cần khởi động lại.' })), button('Tạo giftcode', () => edit(), { kind: 'primary', icon: 'plus' })),
    h('section', { class: 'card' }, table([
      ['Mã', c => h('span', { class: 'who' }, h('b', { class: 'mono', text: c.code }), c.note && h('small', { class: 'muted', text: c.note }))], ['Trạng thái', stateOf],
      ['Phần thưởng', c => h('span', { class: 'row tight' }, c.copper ? badge(`${fmt(c.copper)} đồng`) : null, c.gold ? badge(`${fmt(c.gold)} TPoint`) : null, c.items.map(i => h('span', { class: 'mini', title: i.name }, itemIcon(i), `×${fmt(i.count)}`)))],
      ['Đã nhận', c => c.limit ? `${fmt(c.used)} / ${fmt(c.limit)}` : fmt(c.used), { num: true }], ['Hạn dùng', c => c.expiresAt ? when(c.expiresAt) : 'Không giới hạn'],
      ['', c => row(button('Sửa', () => edit(c), { small: true }), button(c.enabled ? 'Tắt' : 'Bật', async () => { await send('giftcode-save', { code: c.code, enabled: !c.enabled }); await ctx.reload(); }, { small: true }), (!c.builtin || c.edited) && button(c.builtin ? 'Khôi phục' : 'Xóa', () => remove(c), { small: true, kind: 'danger' })), { actions: true }],
    ], giftcodes, { emptyText: 'Chưa có giftcode nào.' })));
}
