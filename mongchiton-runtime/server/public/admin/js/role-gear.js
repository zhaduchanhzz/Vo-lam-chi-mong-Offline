// Worn gear, bag and the forge editor.
import { h, fmt, slotName, isCharGear } from './core.js';
import { card, button, row, dialog, itemIcon, itemPicker, itemKind, field, number, val, select, chips, hint, icon, stat, ITEM_FILTERS } from './ui.js';

const BODY = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
const forged = f => f ? [f.stars && `+${f.stars}`, f.gems.length && `${f.gems.length} ngọc`].filter(Boolean).join(' · ') : '';

function itemDialog(t, it, worn) {
  const { c, act } = t;
  dialog(it.name, close => {
    const done = async (...args) => { if (await act(...args)) close(); };
    const count = number(1, 1, it.count);
    const parts = [h('div', { class: 'item-hero' }, itemIcon(it, 'big'), h('p', { class: 'muted', text: `#${it.id} · ${worn ? `đang mặc, ${slotName(it.slot)}` : `ô ${it.slot - 99} · ${fmt(it.count)} cái`}` }))];
    if (it.forge) {
      const f = it.forge, stars = number(f.stars, 0, c.forge.stars), innate = number(f.innate, 0, c.forge.innate), ascend = number(f.ascend, 0, c.forge.ascend);
      const gems = Array.from({ length: c.forge.sockets }, (_, i) => select([[0, 'Trống'], ...c.forge.gems.map(g => [g.id, g.name])], f.gems[i] || 0, null, { 'aria-label': `Lỗ khảm ${i + 1}` }));
      const opts = f.opts.map(o => ({ ...o })), lines = h('div', { class: 'lines' });
      const draw = () => lines.replaceChildren(...opts.map((o, i) => h('div', { class: 'line' }, select(c.forge.opts.map(x => [x.id, x.name]), o.type, v => { o.type = Number(v); }, { 'aria-label': 'Thuộc tính' }),
        number(o.val, 0, 1000000, { 'aria-label': 'Giá trị', oninput: e => { o.val = Number(e.target.value); } }), h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Bỏ dòng', onclick: () => { opts.splice(i, 1); draw(); } }, icon('close')))));
      draw();
      // Only what changed is sent: gems the socket list cannot show must not be rewritten by a star edit.
      const save = () => {
        const body = { slot: it.slot }, put = (key, value, old) => { if (JSON.stringify(value) !== JSON.stringify(old)) body[key] = value; };
        put('stars', val(stars, 'Cường hóa'), f.stars); put('innate', val(innate, 'Thiên sinh'), f.innate); put('ascend', val(ascend, 'Thăng cấp'), f.ascend);
        put('gems', gems.map(el => Number(el.value)).filter(Boolean), f.gems); put('opts', opts, f.opts);
        if (Object.keys(body).length === 1) throw Error('Không có thay đổi nào.');
        return done('equip-forge', body);
      };
      const max = () => { stars.value = c.forge.stars; innate.value = c.forge.innate; ascend.value = c.forge.ascend; };
      parts.push(h('h3', { text: 'Rèn trang bị' }), h('div', { class: 'fields' }, field(`Cường hóa (0–${c.forge.stars})`, stars), field(`Thiên sinh (0–${c.forge.innate})`, innate), field(`Thăng cấp (0–${c.forge.ascend})`, ascend)),
        h('h3', { text: 'Đá quý' }), h('div', { class: 'fields' }, gems), h('h3', { text: 'Thuộc tính tẩy luyện' }), lines,
        row(button('Thêm dòng', () => { if (opts.length >= c.forge.optLines) throw Error(`Tối đa ${c.forge.optLines} dòng.`); opts.push({ type: 1, val: 0 }); draw(); }, { icon: 'plus', small: true }), button('Điền mức tối đa', max, { small: true })),
        h('div', { class: 'row end' }, button('Lưu rèn', save, { kind: 'primary' })));
    }
    parts.push(h('div', { class: 'row end danger-zone' }, !worn && it.count > 1 && [h('span', { class: 'muted', text: 'Số lượng xóa' }), count, button('Xóa bớt', () => done('item-remove', { slot: it.slot, count: val(count, 'Số lượng') }), { kind: 'danger' })],
      button(it.count > 1 ? 'Xóa tất cả' : 'Xóa vật phẩm', () => done('item-remove', { slot: it.slot }, { title: 'Xóa vật phẩm', text: `Xóa ${fmt(it.count)} × ${it.name}? Không hoàn tác được.`, confirm: 'Xóa' }), { kind: 'danger' })));
    return h('div', { class: 'stack' }, parts);
  }, { wide: !!it.forge });
}

export function gearTab(t) {
  const { r, c, act, memo } = t, worn = new Map(r.worn.map(it => [it.slot, it])), bag = new Map(r.bag.map(it => [it.slot, it]));
  const slots = BODY.filter(s => s <= 14 || worn.has(s));
  memo.bagPage = Math.min(memo.bagPage || 1, r.pages);
  const cell = (it, name) => it
    ? h('button', { type: 'button', class: 'cell full', title: it.name, 'aria-label': `${name}: ${it.name}`, onclick: () => itemDialog(t, it, it.slot < 100) }, itemIcon(it), it.count > 1 && h('small', { class: 'count', text: fmt(it.count) }), it.slot >= 100 && it.forge?.stars ? h('small', { class: 'star', text: `+${it.forge.stars}` }) : null)
    : h('span', { class: 'cell', title: name });
  const add = test => dialog('Thêm vật phẩm', close => {
    const chosen = h('div', { class: 'stack' }), count = number(1, 1, 9999);
    const pick = d => chosen.replaceChildren(h('div', { class: 'item-hero' }, itemIcon(d, 'big'), h('div', {}, h('b', { text: d.name }), h('p', { class: 'muted', text: `#${d.id} · ${itemKind(d)}` }))),
      row(field('Số lượng', count), button('Thêm vào túi', () => act('item-add', { itemId: d.id, count: val(count, 'Số lượng') }), { kind: 'primary' }), isCharGear(d) && button('Mặc ngay', async () => { if (await act('item-add', { itemId: d.id, equip: true })) close(); })));
    const list = h('div');
    const show = key => { memo.addKind = key; list.replaceChildren(chips(ITEM_FILTERS.map(f => [f[0], f[1]]), key, show, 'Loại vật phẩm'), itemPicker(pick, { test: ITEM_FILTERS.find(f => f[0] === key)[2] })); };
    show(test || memo.addKind || 'all');
    return h('div', { class: 'stack' }, list, chosen);
  }, { wide: true });
  const packCount = number('', 1, 9999, { placeholder: 'đầy ô' });
  const first = 100 + (memo.bagPage - 1) * 30;
  return h('div', { class: 'grid' },
    card(`Đang mặc (${r.worn.length})`, { sub: 'Bấm vào món đồ để rèn hoặc xóa.', actions: [button('Cởi hết', () => act('gear-set', { clear: true }, { title: 'Cởi trang bị', text: `Chuyển cả ${r.worn.length} trang bị vào túi?`, confirm: 'Cởi hết', danger: false }), { small: true, disabled: !r.worn.length })] },
      h('div', { class: 'body-slots' }, slots.map(s => { const it = worn.get(s); return h('div', { class: 'body-slot' }, cell(it, slotName(s)), h('span', {}, h('small', { class: 'muted', text: slotName(s) }), h('b', { text: it?.name || 'Trống', class: it ? '' : 'muted' }), it && forged(it.forge) && h('small', { class: 'accent-text', text: forged(it.forge) }))); }))),
    card(`Túi đồ (${r.bag.length} / ${r.pages * 30})`, { actions: [button('Thêm vật phẩm', () => { add(); }, { kind: 'primary', icon: 'plus', small: true })] },
      r.pages > 1 && chips(Array.from({ length: r.pages }, (_, i) => [i + 1, String(i + 1)]), memo.bagPage, p => { memo.bagPage = p; t.redraw(); }, 'Trang túi'),
      h('div', { class: 'bag' }, Array.from({ length: 30 }, (_, i) => cell(bag.get(first + i), `Ô ${first + i - 99}`)))),
    card('Mặc nguyên bộ', { sub: 'Món đang mặc ở cùng ô chuyển vào túi, nên túi cần đủ chỗ trống.' }, row(c.gearSets.map(s => button(`${s.name} (${s.slots})`, () => act('gear-set', { set: s.key }), { disabled: !s.slots, small: true })))),
    card('Nguyên liệu nâng cấp', { sub: `${c.upgradeItems.length} loại mà hệ thống nâng cấp trong game tiêu hao.` }, row(field('Số lượng mỗi loại', packCount), button('Thêm toàn bộ', () => act('material-pack', packCount.value ? { count: val(packCount, 'Số lượng') } : {})))));
}
