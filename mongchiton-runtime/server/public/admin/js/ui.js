// The panel's components. Every page is assembled from these.
import { h, svg, api, fmt, fold, itemOf, isCharGear, isMountGear, slotName, state } from './core.js';

// 24-unit stroke icons.
const PATHS = {
  overview: 'M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-4H3zM13 3v4h8V3z',
  players: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  account: 'M4 4h16v16H4zM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M6 16c.5-1.7 1.6-2.5 3-2.5s2.5.8 3 2.5M15 9h2M15 13h2',
  guild: 'M5 22V3M5 4h13l-3 4.5 3 4.5H5',
  broadcast: 'M3 11v3l4 .5L18 19V5L7 10.5zM7 14.5V19h3v-3.6M21 10v4',
  mail: 'M3 5h18v14H3zM3 7l9 6 9-6',
  gift: 'M4 12v9h16v-9M2 7h20v5H2zM12 21V7M12 7H8a2.5 2.5 0 1 1 4-3zM12 7h4a2.5 2.5 0 1 0-4-3z',
  library: 'M4 19.5V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1 0-4h14',
  audit: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  system: 'M3 4h18v7H3zM3 13h18v7H3zM7 7.5h.01M7 16.5h.01',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
  menu: 'M4 6h16M4 12h16M4 18h16', close: 'M18 6 6 18M6 6l12 12', plus: 'M12 5v14M5 12h14', left: 'M15 18l-6-6 6-6', right: 'M9 18l6-6-6-6',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9', refresh: 'M21 12a9 9 0 1 1-2.6-6.4L21 8M21 3v5h-5',
};
export const icon = name => svg('svg', { viewBox: '0 0 24 24', class: 'icon', 'aria-hidden': 'true' }, svg('path', { d: PATHS[name] || PATHS.audit }));

export function toast(text, ok = true) {
  const el = h('div', { class: 'toast ' + (ok ? 'ok' : 'bad'), role: ok ? undefined : 'alert' }, h('span', { text }),
    h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Đóng', onclick: () => el.remove() }, icon('close')));
  document.getElementById('toasts').append(el);
  setTimeout(() => el.remove(), ok ? 5000 : 9000);
}

// A button that stays disabled while its handler runs, so a slow save cannot be sent twice.
export function button(label, onclick, { kind = '', icon: name, disabled, title, type = 'button', small } = {}) {
  const el = h('button', { type, class: `btn ${kind} ${small ? 'small' : ''}`.trim(), disabled, title }, name && icon(name), h('span', { text: label }));
  if (onclick) el.addEventListener('click', async e => {
    if (el.disabled) return;
    el.disabled = true;
    try { await onclick(e); } catch (error) { toast(error.message, false); } finally { el.disabled = !!disabled; }
  });
  return el;
}
export const link = (label, href, kind = '') => h('a', { class: `btn ${kind}`.trim(), href, text: label });
export const badge = (text, kind = '') => h('span', { class: `badge ${kind}`.trim(), text });
export const status = on => badge(on ? 'Online' : 'Offline', on ? 'good dot' : 'dot');

export function card(title, { sub, actions, wide } = {}, ...body) {
  return h('section', { class: 'card' + (wide ? ' wide' : '') },
    title && h('header', { class: 'card-head' }, h('div', {}, h('h2', { text: title }), sub && h('p', { class: 'muted', text: sub })), actions && h('div', { class: 'row' }, actions)),
    ...body);
}
export const stat = (label, value, hint) => h('div', { class: 'stat' }, h('span', { class: 'k', text: label }), h('span', { class: 'v' }, value instanceof Node ? value : String(value)), hint && h('span', { class: 'hint', text: hint }));
export const stats = (...list) => h('div', { class: 'stats' }, ...list);
export const row = (...children) => h('div', { class: 'row' }, ...children);
export const grid = (...children) => h('div', { class: 'grid' }, ...children);
export const hint = text => h('p', { class: 'muted note', text });
export const empty = (text, ...more) => h('div', { class: 'empty' }, h('p', { text }), ...more);
export const loading = () => h('div', { class: 'loading', 'aria-label': 'Đang tải' }, h('i'), h('i'), h('i'));

// --- form controls ---------------------------------------------------------------------------
export const field = (label, control, help) => h('label', { class: 'field' }, h('span', { text: label }), control, help && h('small', { class: 'muted', text: help }));
export const input = (value = '', props = {}) => h('input', { type: 'text', value: String(value), ...props });
export const number = (value, min, max, props = {}) => h('input', { type: 'number', inputmode: 'numeric', step: '1', value: String(value ?? 0), min: String(min), max: max === undefined ? undefined : String(max), ...props });
export const textarea = (value = '', props = {}) => { const el = h('textarea', { rows: 4, ...props }); el.value = value; return el; };
export const select = (options, value, onchange, props = {}) => h('select', { ...props, onchange: onchange && (e => onchange(e.target.value)) },
  options.map(([v, text]) => h('option', { value: String(v), text, selected: String(v) === String(value) })));
export function check(label, checked, onchange) {
  const box = h('input', { type: 'checkbox', checked: !!checked, onchange: onchange && (e => onchange(e.target.checked)) });
  const el = h('label', { class: 'check' }, box, h('span', { text: label }));
  el.box = box;
  return el;
}
// The number typed in a control. Empty or non-integer input stops the action with a clear message.
export function val(el, label = 'Giá trị') {
  const n = el.value.trim() === '' ? NaN : Number(el.value);
  if (!Number.isInteger(n)) { el.focus(); throw Error(`${label}: cần một số nguyên.`); }
  return n;
}
export function searchBox(placeholder, value, oninput, wait = 0) {
  let timer = 0;
  const box = h('input', { type: 'search', placeholder, value, 'aria-label': placeholder, oninput: () => { clearTimeout(timer); timer = setTimeout(() => oninput(box.value.trim()), wait); } });
  return h('div', { class: 'search' }, icon('search'), box);
}
export const chips = (options, value, onpick, label) => h('div', { class: 'chips', role: 'group', 'aria-label': label },
  options.map(([v, text]) => h('button', { type: 'button', 'aria-pressed': String(v === value), text, onclick: () => onpick(v) })));

// --- table -----------------------------------------------------------------------------------
// columns: [title, cell(row), { num, sort }]; onrow makes the first cell the row's link target.
export function table(columns, rows, { sort, dir, onsort, onrow, emptyText = 'Không có dữ liệu.' } = {}) {
  if (!rows.length) return empty(emptyText);
  return h('div', { class: 'table-wrap' }, h('table', {},
    h('thead', {}, h('tr', {}, columns.map(([title, , o = {}]) => h('th', { class: o.num ? 'num' : '', scope: 'col', 'aria-sort': o.sort && o.sort === sort ? (dir === 'desc' ? 'descending' : 'ascending') : undefined },
      o.sort && onsort ? h('button', { type: 'button', class: 'sort', text: title + (o.sort === sort ? (dir === 'desc' ? ' ↓' : ' ↑') : ''), onclick: () => onsort(o.sort) }) : title)))),
    h('tbody', {}, rows.map(r => h('tr', { class: onrow ? 'click' : '', onclick: onrow && (e => { if (!e.target.closest('a,button,input,select')) onrow(r); }) },
      columns.map(([title, cell, o = {}]) => h('td', { class: o.num ? 'num' : o.actions ? 'actions' : '', 'data-label': title }, cell(r))))))));
}
export function pager(page, pages, go) {
  if (pages < 2) return null;
  return h('div', { class: 'pager' }, button('Trước', () => go(page - 1), { icon: 'left', disabled: page <= 1, small: true }),
    h('span', { class: 'muted', text: `Trang ${fmt(page)} / ${fmt(pages)}` }), button('Sau', () => go(page + 1), { disabled: page >= pages, small: true }));
}
// Client-side filtering and paging for catalog lists. `memo` keeps the page across re-renders.
export function pagedTable(columns, rows, memo, { size = 25, ...options } = {}) {
  const box = h('div');
  const draw = () => {
    const pages = Math.max(1, Math.ceil(rows.length / size));
    memo.page = Math.min(Math.max(1, memo.page || 1), pages);
    box.replaceChildren(table(columns, rows.slice((memo.page - 1) * size, memo.page * size), options), pager(memo.page, pages, p => { memo.page = p; draw(); }) || '');
  };
  draw();
  return box;
}

// --- dialogs ---------------------------------------------------------------------------------
export function dialog(title, build, { wide } = {}) {
  const back = document.activeElement;
  const el = h('dialog', { class: wide ? 'wide' : '', 'aria-label': title });
  const close = () => el.close();
  el.addEventListener('close', () => { el.remove(); if (back?.isConnected) back.focus(); });
  el.addEventListener('mousedown', e => { if (e.target === el) close(); });
  el.append(h('header', {}, h('h2', { text: title }), h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Đóng', onclick: close }, icon('close'))), h('div', { class: 'dialog-body' }, build(close)));
  document.body.append(el);
  el.showModal();
  return el;
}
// Resolves true when confirmed. `typed` must be retyped exactly first.
export function ask(title, text, { confirm = 'Đồng ý', danger = true, typed } = {}) {
  return new Promise(resolve => {
    let answer = false;
    const el = dialog(title, close => {
      const yes = button(confirm, () => { answer = true; close(); }, { kind: danger ? 'danger solid' : 'primary' });
      const box = typed && input('', { autocomplete: 'off', oninput: () => { yes.disabled = box.value.trim() !== typed; } });
      if (typed) yes.disabled = true;
      return h('div', { class: 'stack' }, h('p', { text }), typed && field(`Nhập "${typed}" để xác nhận`, box), h('div', { class: 'row end' }, button('Hủy', close), yes));
    });
    el.addEventListener('close', () => resolve(answer));
  });
}

// --- items -----------------------------------------------------------------------------------
export function itemIcon(d, size = '') {
  const box = h('span', { class: `item-icon ${size}`.trim(), style: d?.color && d.color !== '#ffffff' ? { '--q': d.color } : undefined });
  if (d?.iconUrl) { const img = h('img', { src: d.iconUrl, alt: '', loading: 'lazy' }); img.addEventListener('error', () => img.remove()); box.append(img); }
  return box;
}
export const itemLabel = (d, extra) => h('span', { class: 'item' }, itemIcon(d), h('span', {}, h('b', { text: d.name }), h('small', { class: 'muted', text: extra ?? `#${d.id}` })));
export const itemKind = d => d.kind === 2 ? slotName(d.position) : `Xếp chồng ${fmt(d.stack)}`;
export const ITEM_FILTERS = [
  ['all', 'Tất cả', () => true], ['gear', 'Trang bị', isCharGear], ['mount', 'Trang bị thú', isMountGear],
  ['upgrade', 'Nguyên liệu nâng cấp', d => state.catalog.upgradeItems.includes(d.id)], ['other', 'Vật phẩm khác', d => d.kind !== 2],
];
export function findItems(query, test = () => true) {
  const q = fold(query);
  return state.catalog.items.filter(d => test(d) && (!q || String(d.id) === q || fold(d.name).includes(q)));
}
// Search field plus result list; calls onpick(item).
export function itemPicker(onpick, { test, placeholder = 'Tìm vật phẩm theo tên hoặc mã' } = {}) {
  const LIMIT = 40, list = h('div', { class: 'picker-list' });
  const fill = q => {
    const found = findItems(q, test);
    list.replaceChildren(...found.slice(0, LIMIT).map(d => h('button', { type: 'button', onclick: () => onpick(d) }, itemLabel(d, `#${d.id} · ${itemKind(d)}`))),
      found.length > LIMIT ? h('p', { class: 'muted', text: `Còn ${fmt(found.length - LIMIT)} kết quả, hãy gõ thêm để thu hẹp.` }) : found.length ? '' : h('p', { class: 'muted', text: 'Không tìm thấy vật phẩm.' }));
  };
  fill('');
  return h('div', { class: 'picker' }, searchBox(placeholder, '', fill, 120), list);
}
// Money and item lines, shared by mail and giftcodes. read() returns the API body.
export function rewardEditor(start = {}, { locked = true } = {}) {
  const lines = (start.items || []).map(i => ({ id: i.id, count: i.count }));
  const copper = number(start.copper || 0, 0), gold = number(start.gold || 0, 0), lock = number(start.locked || 0, 0);
  const list = h('div', { class: 'lines' });
  const draw = () => list.replaceChildren(...lines.map((l, i) => h('div', { class: 'line' }, itemLabel(itemOf(l.id) || { id: l.id, name: `#${l.id}` }),
    number(l.count, 1, 9999, { 'aria-label': 'Số lượng', oninput: e => { l.count = Number(e.target.value); } }),
    h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Bỏ vật phẩm', onclick: () => { lines.splice(i, 1); draw(); } }, icon('close')))));
  draw();
  const add = button('Thêm vật phẩm', () => {
    if (lines.length >= 16) throw Error('Tối đa 16 dòng vật phẩm.');
    dialog('Chọn vật phẩm', close => itemPicker(d => { lines.push({ id: d.id, count: 1 }); draw(); close(); }));
  }, { icon: 'plus', small: true });
  const el = h('div', { class: 'stack' }, h('div', { class: 'fields' }, field('Đồng', copper), field('TPoint', gold), locked && field('TPoint khóa', lock)), list, row(add));
  el.read = () => ({ copper: val(copper, 'Đồng'), gold: val(gold, 'TPoint'), ...(locked && { locked: val(lock, 'TPoint khóa') }), items: lines.map(l => ({ ...l })) });
  return el;
}

// --- charts ----------------------------------------------------------------------------------
// One series per chart, one hue. Hover shows the exact value; the same numbers are in the labels.
export function columns(data, unit) {
  const max = Math.max(1, ...data.map(d => d.value));
  return h('div', { class: 'columns' }, data.map(d => h('div', { class: 'col', tabindex: 0, 'data-tip': `${d.label}: ${fmt(d.value)} ${unit}`, 'aria-label': `${d.label}: ${fmt(d.value)} ${unit}` },
    h('span', { class: 'plot' }, h('i', { style: { height: `${d.value / max * 100}%` } })), h('small', { text: d.short ?? d.label }))));
}
export function bars(data) {
  const max = Math.max(1, ...data.map(d => d.value));
  return h('div', { class: 'bars' }, data.map(d => h('div', { class: 'bar' }, h('span', { text: d.label }), h('span', { class: 'track' }, h('i', { style: { width: `${d.value / max * 100}%` } })), h('b', { text: fmt(d.value) }))));
}
export function lineChart(points, tip) {
  if (points.length < 2) return empty('Biểu đồ có dữ liệu sau khi server chạy được vài phút.');
  const W = 600, H = 140, max = Math.max(2, ...points.map(p => p.value));
  const x = i => i / (points.length - 1) * W, y = v => H - v / max * (H - 8);
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join('');
  const mark = h('div', { class: 'cross', hidden: true }), label = h('div', { class: 'tip', hidden: true });
  const plot = h('div', { class: 'line-plot' }, svg('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' },
    svg('path', { class: 'area', d: `${path}L${W} ${H}L0 ${H}Z` }), svg('path', { class: 'stroke', d: path })), mark, label);
  plot.addEventListener('pointermove', e => {
    const box = plot.getBoundingClientRect(), i = Math.round(Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)) * (points.length - 1)), at = i / (points.length - 1);
    mark.hidden = label.hidden = false;
    mark.style.left = label.style.left = `${at * 100}%`;
    label.classList.toggle('flip', at > .6);
    label.textContent = tip(points[i]);
  });
  plot.addEventListener('pointerleave', () => { mark.hidden = label.hidden = true; });
  return h('div', { class: 'line-chart' }, h('span', { class: 'axis', text: fmt(max) }), plot, h('div', { class: 'ends' }, h('small', { text: points[0].label }), h('small', { text: points.at(-1).label })));
}

// Sends one server-wide write and shows its result.
export async function send(route, body = {}) { const data = await api(route, body); toast(data.message); return data; }
// For handlers that are not a button() and so have nowhere to throw to.
export const fail = error => toast(error.message, false);
