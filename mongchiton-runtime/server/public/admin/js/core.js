// DOM builder, API client, formatting and the names shared by every page.
// Text always goes through textContent: character, guild and mail text is player input.
const KEY = 'vlcm-admin-token';
let token = '';
try { token = sessionStorage.getItem(KEY) || ''; } catch { /* storage blocked: the token lasts for this page */ }

export const state = { catalog: null, open: false, onLogout: () => {} };
export const hasToken = () => !!token;
export function setToken(value) {
  token = value;
  try { if (value) sessionStorage.setItem(KEY, value); else sessionStorage.removeItem(KEY); } catch { /* see above */ }
}

export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'style') for (const [name, value] of Object.entries(v)) el.style.setProperty(name, value);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...children.flat(Infinity).filter(c => c !== null && c !== undefined && c !== false && c !== ''));
  return el;
}
export function svg(tag, props, ...children) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(props || {})) if (v !== undefined) el.setAttribute(k, v);
  el.append(...children);
  return el;
}

export async function api(path, body) {
  let res;
  try {
    res = await fetch('/admin-api/' + path, {
      method: body ? 'POST' : 'GET',
      headers: { 'X-VLCM-Admin': '1', ...(token && { Authorization: 'Bearer ' + token }), ...(body && { 'Content-Type': 'application/json' }) },
      body: body && JSON.stringify(body),
    });
  } catch { throw Error('Không kết nối được máy chủ. Hãy kiểm tra server còn chạy.'); }
  let data;
  try { data = await res.json(); } catch { data = { ok: false, error: `Lỗi máy chủ (${res.status}).` }; }
  if (res.status === 401) { setToken(''); state.onLogout(data.error); }
  if (!data.ok) throw Object.assign(Error(data.error || `Lỗi (${res.status}).`), { status: res.status });
  return data;
}

export const fmt = n => Number(n || 0).toLocaleString('vi-VN');
const oneDecimal = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 });
// Full digits below a million, then triệu / tỷ.
export const compact = n => { const v = Number(n) || 0; return v < 1e6 ? fmt(v) : v < 999.95e6 ? `${oneDecimal.format(v / 1e6)} triệu` : `${oneDecimal.format(v / 1e9)} tỷ`; };
export const when = t => t ? new Date(t).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
export const clock = t => new Date(t).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
export function duration(seconds) {
  const s = Math.max(0, Math.floor(seconds)), d = Math.floor(s / 86400), hr = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
  if (d) return `${d} ngày ${hr} giờ`;
  if (hr) return m ? `${hr} giờ ${m} phút` : `${hr} giờ`;
  return m ? `${m} phút` : `${s} giây`;
}
// Search that ignores Vietnamese accents: "kiem" finds "Kiếm".
export const fold = s => String(s ?? '').normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase();
export const capital = s => s ? s[0].toUpperCase() + s.slice(1) : '';

// Worn positions as named by the repository's own gear data; 15–18 from the client's slot table.
export const SLOTS = { 1: 'Vũ khí', 2: 'Kỳ binh', 3: 'Áo', 4: 'Hộ thủ', 5: 'Đai lưng', 6: 'Giày', 7: 'Mũ', 8: 'Dây chuyền', 9: 'Nhẫn', 10: 'Vòng tay', 11: 'Ngọc bội', 12: 'Phi phong', 13: 'Bảo phù', 14: 'Thần khí', 15: 'Ngọc cưới 1', 16: 'Ngọc cưới 2', 17: 'Du Long', 18: 'Hiên Viên', 21: 'Yên', 22: 'Dây cương', 23: 'Bàn đạp', 24: 'Móng sắt' };
export const slotName = pos => SLOTS[pos] || `Ô ${pos}`;
export const TABS = { 1: 'Phái', 2: 'Giang Hồ', 3: 'Cơ bản', 4: 'Bang hội', 5: 'Phu thê', 9: 'Đan Điền', 13: 'Bang hội', 14: 'Dịch Cân Kinh' };
export const partyName = id => id ? state.catalog?.parties.find(p => p.id === id)?.name || `Phái ${id}` : 'Chung';
export const isCharGear = d => d.kind === 2 && d.position >= 1 && d.position < 21;
export const isMountGear = d => d.kind === 2 && d.position >= 21 && d.position <= 31;
let itemIndex = null;
export function itemOf(id) {
  itemIndex ||= new Map(state.catalog.items.map(d => [d.id, d]));
  return itemIndex.get(id);
}
