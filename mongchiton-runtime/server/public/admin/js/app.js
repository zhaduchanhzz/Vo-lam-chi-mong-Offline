// Shell: sign-in, navigation, theme and the hash router. A page is `(ctx) => Node | Promise<Node>`.
import { h, api, state, setToken, hasToken, fmt } from './core.js';
import { icon, toast, button, loading, empty, searchBox, dialog, status } from './ui.js';
import { overviewPage } from './overview.js';
import { playersPage } from './players.js';
import { rolePage } from './role.js';
import { accountsPage, guildsPage, guildPage } from './directory.js';
import { broadcastPage, mailPage, giftcodesPage } from './operations.js';
import { libraryPage } from './library.js';
import { auditPage, systemPage } from './system.js';

const NAV = [
  [null, [['overview', 'Tổng quan', 'overview']]],
  ['Quản lý', [['players', 'Người chơi', 'players'], ['accounts', 'Tài khoản', 'account'], ['guilds', 'Bang hội', 'guild']]],
  ['Vận hành', [['broadcast', 'Thông báo', 'broadcast'], ['mail', 'Gửi thư và quà', 'mail'], ['giftcodes', 'Giftcode', 'gift']]],
  ['Dữ liệu', [['library', 'Thư viện game', 'library']]],
  ['Hệ thống', [['system', 'Máy chủ', 'system'], ['audit', 'Nhật ký quản trị', 'audit']]],
];
const PAGES = {
  overview: overviewPage, players: ctx => ctx.parts[1] ? rolePage(ctx) : playersPage(ctx), accounts: accountsPage,
  guilds: ctx => ctx.parts[1] ? guildPage(ctx) : guildsPage(ctx), broadcast: broadcastPage, mail: mailPage, giftcodes: giftcodesPage,
  library: libraryPage, system: systemPage, audit: auditPage,
};
const root = document.getElementById('root');
let main = null, nav = null, visit = 0, cleanup = [];

function login(message = '') {
  leave(); main = null;
  const box = h('input', { type: 'password', autocomplete: 'current-password', 'aria-label': 'Mã quản trị', placeholder: 'Mã quản trị', required: true });
  root.replaceChildren(h('main', { class: 'login' }, h('form', { class: 'card', onsubmit: e => { e.preventDefault(); setToken(box.value.trim()); start(); } },
    h('img', { src: '/apple-touch-icon.png', alt: '', width: 48, height: 48 }), h('h1', { text: 'Quản trị Mộng Chí Tôn' }),
    h('p', { class: 'muted', text: 'Nhập mã ADMIN_TOKEN của máy chủ. Mã chỉ được giữ trong thẻ trình duyệt này.' }),
    box, message && h('p', { class: 'error', role: 'alert', text: message }), button('Đăng nhập', null, { kind: 'primary', type: 'submit' }))));
  box.focus();
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('vlcm-admin-theme', next); } catch { /* the choice lasts for this page */ }
}
// Quick jump to a character from anywhere (Ctrl/⌘ K).
function quickSearch() {
  if (document.querySelector('dialog[open]')) return;
  dialog('Tìm người chơi', close => {
    const list = h('div', { class: 'picker-list' });
    let turn = 0;
    const fill = async q => {
      const mine = ++turn;
      try {
        const data = await api('roles?size=12&q=' + encodeURIComponent(q));
        if (mine !== turn) return;
        list.replaceChildren(...data.roles.map(r => h('a', { href: '#/players/' + r.id, onclick: close }, h('span', {}, h('b', { text: r.name }), h('small', { class: 'muted', text: `Cấp ${r.level} · ${r.account} · #${r.id}` })), status(r.online))));
        if (!data.roles.length) list.append(h('p', { class: 'muted', text: 'Không tìm thấy nhân vật.' }));
      } catch (e) { toast(e.message, false); }
    };
    fill('');
    return h('div', { class: 'picker' }, searchBox('Tên nhân vật, tài khoản hoặc ID', '', fill, 150), list);
  });
}

function shell() {
  nav = h('nav', { class: 'side', id: 'side', 'aria-label': 'Điều hướng chính' },
    h('a', { class: 'brand', href: '#/overview' }, h('img', { src: '/apple-touch-icon.png', alt: '', width: 32, height: 32 }), h('span', {}, h('b', { text: 'Mộng Chí Tôn' }), h('small', { text: 'Bảng quản trị' }))),
    NAV.map(([title, items]) => h('div', { class: 'nav-group' }, title && h('p', { text: title }),
      items.map(([id, label, ico]) => h('a', { href: '#/' + id, 'data-page': id }, icon(ico), label)))),
    h('div', { class: 'side-foot' },
      h('button', { type: 'button', onclick: toggleTheme }, h('span', { class: 'when-light' }, icon('moon'), 'Giao diện tối'), h('span', { class: 'when-dark' }, icon('sun'), 'Giao diện sáng')),
      !state.open && h('button', { type: 'button', onclick: () => { setToken(''); login(); } }, icon('logout'), 'Đăng xuất')));
  main = h('main', { id: 'main', tabindex: -1 });
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  root.replaceChildren(h('div', { class: 'app' }, nav, h('button', { type: 'button', class: 'scrim', 'aria-label': 'Đóng menu', onclick: () => nav.classList.remove('show') }),
    h('div', { class: 'body' }, h('header', { class: 'top' },
      h('button', { type: 'button', class: 'icon-btn menu-btn', 'aria-label': 'Mở menu', onclick: () => nav.classList.add('show') }, icon('menu')),
      h('button', { type: 'button', class: 'jump', onclick: quickSearch }, icon('search'), h('span', { text: 'Tìm người chơi' }), h('kbd', { text: mac ? '⌘ K' : 'Ctrl K' })),
      h('a', { class: 'live', id: 'live', href: '#/players?state=online' })), main)));
}
function setLive(online) { const el = document.getElementById('live'); if (el) el.replaceChildren(h('i'), `${fmt(online)} đang online`); }
function leave() { for (const fn of cleanup) fn(); cleanup = []; }

async function route() {
  if (!main) return;
  const mine = ++visit;
  leave();
  const [path, query = ''] = location.hash.replace(/^#\/?/, '').split('?'), parts = path.split('/').filter(Boolean);
  const page = Object.hasOwn(PAGES, parts[0] || '') ? parts[0] : 'overview';
  nav.classList.remove('show');
  for (const a of nav.querySelectorAll('[data-page]')) if (a.dataset.page === page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  const slow = setTimeout(() => { if (mine === visit) main.replaceChildren(loading()); }, 150);
  const ctx = {
    parts, query: new URLSearchParams(query), setLive,
    alive: () => mine === visit,
    // Timers and listeners of a page end with it.
    every(ms, fn) { const id = setInterval(() => { if (!document.hidden) fn(); }, ms); cleanup.push(() => clearInterval(id)); },
    title(text) { document.title = `${text} · Quản trị Mộng Chí Tôn`; return h('h1', { text }); },
    reload: route,
  };
  try {
    const view = await PAGES[page](ctx);
    if (mine !== visit || !main) return;
    main.replaceChildren(view); window.scrollTo(0, 0);
  } catch (e) {
    if (mine !== visit || !main) return;
    main.replaceChildren(empty(e.message, button('Thử lại', route, { icon: 'refresh' })));
  } finally { clearTimeout(slow); }
}

async function start() {
  const had = hasToken();
  try {
    state.open = (await api('me')).open;
    root.replaceChildren(loading());
    state.catalog = await api('catalog');
    shell();
    const counts = async () => setLive((await api('roles?state=online&size=1')).total);
    counts().catch(() => {});
    clearInterval(start.timer);
    start.timer = setInterval(() => { if (main && !document.hidden) counts().catch(() => {}); }, 20000);
    route();
  } catch (e) { login(had || e.status !== 401 ? e.message : ''); }
}
state.onLogout = message => { if (main) login(message); };
addEventListener('hashchange', route);
addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && main) { e.preventDefault(); quickSearch(); } });
start();
