// One character: header, tabs and the first tab. Each tab is `(t) => Node`, t = { r, c, act, memo }.
import { h, api, fmt, partyName, state } from './core.js';
import { card, stat, stats, field, input, number, select, val, button, row, badge, status, toast, ask, hint, link } from './ui.js';
import { gearTab } from './role-gear.js';
import { skillsTab, mountsTab, martialTab } from './role-growth.js';
import { titlesTab, questsTab, guildTab, welfareTab, accountTab } from './role-life.js';

const TABS = [['summary', 'Tổng quan', summaryTab], ['gear', 'Trang bị & túi', gearTab], ['skills', 'Kỹ năng', skillsTab], ['mounts', 'Thú cưỡi', mountsTab], ['martial', 'Võ học', martialTab],
  ['titles', 'Danh hiệu & thành tựu', titlesTab], ['quests', 'Nhiệm vụ', questsTab], ['guild', 'Bang hội', guildTab], ['welfare', 'Phúc lợi & buff', welfareTab], ['account', 'Tài khoản', accountTab]];

export async function rolePage(ctx) {
  const id = Number(ctx.parts[1]), key = TABS.some(t => t[0] === ctx.parts[2]) ? ctx.parts[2] : 'summary', memo = {};
  let r = (await api('roles/' + id)).role;
  const head = h('div'), content = h('div', { class: 'tab-body' });
  // Runs one edit and redraws in place: filters live in memo and the scroll position stays.
  const act = async (action, body = {}, confirm) => {
    if (confirm && !await ask(confirm.title, confirm.text, confirm)) return false;
    const data = await api(`roles/${id}/${action}`, body);
    toast(data.message);
    if (!ctx.alive()) return true;
    r = data.role; draw();
    return true;
  };
  function draw() {
    const y = window.scrollY, t = { r, c: state.catalog, act, memo, redraw: draw };
    ctx.title(r.name);
    head.replaceChildren(h('a', { class: 'back', href: '#/players', text: 'Người chơi' }),
      h('header', { class: 'page-head' }, h('div', { class: 'identity' }, h('span', { class: 'avatar', 'aria-hidden': 'true', text: [...r.name][0]?.toUpperCase() || '?' }),
        h('div', {}, h('div', { class: 'row tight' }, h('h1', { text: r.name }), status(r.online), r.vipTitle && badge('Võ Lâm Chí Tôn', 'accent'), r.accountLocked && badge('Tài khoản bị khóa', 'bad')),
          h('p', { class: 'muted', text: `#${r.id} · ${r.account} · ${partyName(r.party)} · ${r.sex ? 'Nữ' : 'Nam'}` }))),
        row(link('Gửi thư', '#/mail?to=' + r.id), button('Đưa ra khỏi game', () => act('kick', {}, { title: 'Đưa ra khỏi game', text: `Ngắt kết nối ${r.name}? Người chơi có thể vào lại ngay.`, confirm: 'Đưa ra' }), { disabled: !r.online }))),
      stats(stat('Cấp', `${r.level} / ${state.catalog.maxLevel}`, `EXP ${fmt(r.exp)} / ${fmt(r.expNext)}`), stat('Lực chiến', fmt(r.power)), stat('Đồng', fmt(r.copper)), stat('TPoint', fmt(r.gold), `Khóa: ${fmt(r.locked)}`), stat('Vị trí', r.sceneName || '—', r.sceneName ? `(${r.x}, ${r.y})` : undefined), stat('Bang', r.guild?.name || '—', r.guild ? state.catalog.guildRanks[r.guild.rank] : undefined)),
      h('nav', { class: 'tabs', 'aria-label': 'Mục hồ sơ' }, TABS.map(([k, label]) => h('a', { href: `#/players/${id}/${k}`, 'aria-current': k === key ? 'page' : undefined, text: label }))));
    content.replaceChildren(TABS.find(t => t[0] === key)[2](t));
    window.scrollTo(0, y);
    head.querySelector('.tabs [aria-current]').scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  draw();
  return h('div', { class: 'page' }, head, content);
}

function summaryTab({ r, c, act }) {
  const FIELDS = [['name', 'Tên nhân vật', input(r.name, { maxlength: '24' }), r.name, r.online ? 'Đổi tên sẽ đưa người chơi ra để vào lại.' : ''], ['level', 'Cấp', number(r.level, 1, c.maxLevel), r.level, 'Đổi cấp sẽ tính lại điểm tiềm năng.'], ['exp', `EXP (tối đa ${fmt(r.expNext)})`, number(r.exp, 0), r.exp],
    ['copper', 'Đồng', number(r.copper, 0), r.copper], ['gold', 'TPoint', number(r.gold, 0), r.gold], ['locked', 'TPoint khóa', number(r.locked, 0), r.locked], ['zhenqi', `Chân khí (tối đa ${fmt(r.zhenqi.max)})`, number(r.zhenqi.now, 0, r.zhenqi.max), r.zhenqi.now], ['pages', 'Số trang túi (1–10)', number(r.pages, 1, 10), r.pages]];
  const saveBasic = () => {
    const body = {};
    for (const [key, label, el, old] of FIELDS) { const v = key === 'name' ? el.value.trim() : val(el, label); if (v !== old) body[key] = v; }
    if (!Object.keys(body).length) throw Error('Không có thay đổi nào.');
    return act('basic', body);
  };
  const allowance = r.free + r.points.reduce((a, n) => a + n, 0), left = h('p', { class: 'muted' });
  const points = r.points.map(n => number(n, 0, allowance, { oninput: () => count() }));
  const count = () => { const used = points.reduce((a, el) => a + (Number(el.value) || 0), 0); left.textContent = `Đã phân bổ ${fmt(used)} / ${fmt(allowance)} điểm.`; left.classList.toggle('error', used > allowance); };
  count();
  const party = select(c.parties.filter(p => p.open || p.id === r.party).map(p => [p.id, p.name]), r.party), sex = select([[0, 'Nam'], [1, 'Nữ']], r.sex || 0), head = number(r.head, c.head.min, c.head.max);
  const scene = select(c.scenes.map(s => [s.id, `${s.name} (${s.id})`]), r.scene);
  return h('div', { class: 'grid' },
    card('Chỉ số và tài sản', {}, h('div', { class: 'stack' }, h('div', { class: 'fields' }, FIELDS.map(([, label, el, , help]) => field(label, el, help))), row(button('Lưu thay đổi', saveBasic, { kind: 'primary' })))),
    h('div', { class: 'stack' },
      card('Điểm tiềm năng', {}, h('div', { class: 'stack' }, h('div', { class: 'fields' }, c.pointNames.map((name, i) => field(name[0].toUpperCase() + name.slice(1), points[i]))), left,
        row(button('Lưu phân bổ', () => act('points', { points: points.map((el, i) => val(el, c.pointNames[i])) }), { kind: 'primary' }), button('Trả lại toàn bộ', () => act('points-reset', {}, { title: 'Trả lại điểm tiềm năng', text: 'Đưa cả bốn chỉ số về 0 và trả lại toàn bộ điểm?', confirm: 'Trả lại', danger: false }))))),
      card('Môn phái và ngoại hình', {}, h('div', { class: 'stack' },
        row(field('Môn phái', party), button('Đổi phái', () => act('sect', { party: Number(party.value) }, { title: 'Đổi môn phái', text: `Chuyển ${r.name} sang ${partyName(Number(party.value))}? Kỹ năng phái được đổi sang kỹ năng tương ứng; trang bị theo phái không tự đổi.`, confirm: 'Đổi phái', danger: false }))),
        row(field('Giới tính', sex), field(`Kiểu đầu (${c.head.min}–${c.head.max})`, head), button('Lưu ngoại hình', () => act('appearance', { sex: Number(sex.value), head: val(head, 'Kiểu đầu') }))))),
      card('Dịch chuyển', {}, row(field('Bản đồ đích', scene), button('Dịch chuyển', () => act('teleport', { scene: Number(scene.value) })))),
      card('Gói VIP', {}, h('div', { class: 'stack' }, hint('Cấp, kỹ năng và kinh mạch tối đa; bộ trang bị Chí Tôn; túi 10 trang; 5 thú cưỡi tối đa; danh hiệu Võ Lâm Chí Tôn; tiền và vật phẩm tiêu hao.'),
        row(button('Trao gói VIP', () => act('vip', {}, { title: 'Trao gói VIP', text: `Trao gói VIP cho ${r.name}? Cấp, tiền, kinh mạch và trang bị đang mặc sẽ bị ghi đè.`, confirm: 'Trao gói VIP' })))))));
}
