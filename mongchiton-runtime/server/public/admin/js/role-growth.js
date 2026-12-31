// Skills, mounts and the martial systems (kinh mạch, công pháp, binh khí and the newer-build ones).
import { h, fmt, fold, capital, partyName, slotName, isMountGear, TABS } from './core.js';
import { card, button, row, field, number, val, select, check, hint, stat, stats, table, badge, dialog, itemPicker, itemLabel, chips, searchBox, empty, fail } from './ui.js';

export function skillsTab({ r, c, act, memo }) {
  const known = new Map(r.skills.map(s => [s.id, s])), rows = c.skills.filter(s => r.learnable.includes(s.id));
  const groups = c.skillGroups.map(g => ({ ...g, rows: rows.filter(s => g.tabs.includes(s.tab)) })).filter(g => g.rows.length);
  memo.group ||= 'all'; memo.skill ||= '';
  const level = number(memo.level || c.maxLevel, 1, c.maxLevel, { oninput: e => { memo.level = e.target.value; } }), box = h('div');
  const draw = () => {
    const g = groups.find(g => g.key === memo.group), q = fold(memo.skill), list = (g ? g.rows : rows).filter(s => !q || fold(s.name).includes(q));
    pick.replaceChildren(chips([['all', `Tất cả (${rows.length})`], ...groups.map(g => [g.key, `${capital(g.name)} (${g.rows.length})`])], memo.group, v => { memo.group = v; draw(); }, 'Nhóm kỹ năng'));
    box.replaceChildren(table([
      ['Kỹ năng', s => h('b', { text: s.name, title: s.desc })], ['Nhóm', s => TABS[s.tab] || `Nhóm ${s.tab}`], ['Phái', s => partyName(s.party)], ['Đã học', s => known.has(s.id) ? badge(`Cấp ${known.get(s.id).level}`, 'good') : badge('Chưa học')],
      ['', s => { const k = known.get(s.id), lv = number(k?.level || val(level), 1, c.maxLevel, { 'aria-label': `Cấp ${s.name}` }); return row(lv, button(k ? 'Lưu' : 'Học', () => act('skills', { skillId: s.id, level: val(lv, 'Cấp') }), { small: true }), k && button('Quên', () => act('skills', { skillId: s.id, level: 0 }, { title: 'Quên kỹ năng', text: `Xóa ${s.name} khỏi ${r.name}?`, confirm: 'Quên' }), { small: true, kind: 'danger' })); }, { actions: true }],
    ], list, { emptyText: 'Không có kỹ năng nào khớp.' }));
  };
  const pick = h('div');
  draw();
  return h('div', { class: 'stack' },
    card('Học hàng loạt', { sub: '"Học tất cả" không gồm kỹ năng phu thê, vì chúng cần có phối ngẫu.' }, row(field('Cấp kỹ năng', level), button('Học tất cả', () => act('skills', { level: val(level, 'Cấp') }), { kind: 'primary' }), groups.map(g => button(capital(g.name), () => act('skills', { group: g.key, level: val(level, 'Cấp') }))))),
    card(`Từng kỹ năng (${known.size} đã học)`, {}, h('div', { class: 'stack' }, row(searchBox('Tìm kỹ năng', memo.skill, q => { memo.skill = q; draw(); }, 100), pick), box)));
}

const QUALITY = ['Thường', 'Tốt', 'Hiếm', 'Thần'];
export function mountsTab({ r, c, act }) {
  const options = c.mounts.map(m => [m.id, m.name]), model = select(options, options[0]?.[0]), max = check('Nuôi tối đa', true), slots = number(r.mountSlots, 1, c.mountSlotMax);
  const skin = (label, key, now) => { const el = select([[0, 'Tắt ảo hóa'], ...options], now); return row(field(label, el), button('Lưu', () => act('mount-state', { [key]: Number(el.value) }))); };
  const mount = m => {
    const worn = new Map(m.gear.map(it => [it.slot, it]));
    return card(m.name, { actions: [m.riding && badge('Đang cưỡi', 'good'), m.fighting && badge('Trợ chiến', 'accent')].filter(Boolean) }, h('div', { class: 'stack' },
      stats(stat('Cấp', `${m.grade} / ${c.mountGrade}`), stat('Phẩm chất', QUALITY[m.quality] ?? m.quality), stat('Tư chất', fmt(m.savvy)), stat('Mộng Huyễn', fmt(m.dream)), stat('Kỹ năng', fmt(m.skillCount))),
      row(button('Nuôi tối đa', () => act('mount-max', { mountId: m.id }), { kind: 'primary', small: true }), button(m.riding ? 'Xuống ngựa' : 'Cho cưỡi', () => act('mount-state', { rideId: m.riding ? 0 : m.id }), { small: true }), button(m.fighting ? 'Cất trợ chiến' : 'Cho trợ chiến', () => act('mount-state', { fightId: m.fighting ? 0 : m.id }), { small: true }),
        button('Xóa thú', () => act('mount-remove', { mountId: m.id }, { title: 'Xóa thú cưỡi', text: `Xóa ${m.name}? Trang bị của thú sẽ về túi.`, confirm: 'Xóa thú' }), { small: true, kind: 'danger' })),
      h('div', { class: 'lines' }, [21, 22, 23, 24].map(s => { const it = worn.get(s); return h('div', { class: 'line' }, it ? itemLabel(it, slotName(s)) : h('span', { class: 'muted', text: `${slotName(s)}: trống` }), it && button('Tháo', () => act('mount-gear-remove', { mountId: m.id, slot: s }), { small: true })); })),
      row(button('Gắn trang bị', () => { dialog(`Trang bị cho ${m.name}`, close => itemPicker(d => act('mount-gear-add', { mountId: m.id, itemId: d.id }).then(close, fail), { test: isMountGear })); }, { small: true, icon: 'plus' }), button('Gắn bộ Chí Tôn', () => act('mount-gear-add', { mountId: m.id, set: true }), { small: true }), button('Tháo hết', () => act('mount-gear-remove', { mountId: m.id, all: true }), { small: true, disabled: !m.gear.length }))));
  };
  return h('div', { class: 'grid' },
    card('Thêm thú cưỡi', { sub: `Chuồng đang có ${r.mounts.length} / ${r.mountSlots} thú.` }, h('div', { class: 'stack' }, row(field('Loại thú', model), max, button('Thêm', () => act('mount-add', { horseId: Number(model.value), max: max.box.checked }), { kind: 'primary', disabled: r.mounts.length >= r.mountSlots })),
      row(field(`Số ô chuồng (tối đa ${c.mountSlotMax})`, slots), button('Lưu số ô', () => act('mount-slots', { slots: val(slots, 'Số ô') })), button('Nuôi tối đa cả chuồng', () => act('mount-max', { all: true }), { disabled: !r.mounts.length })))),
    card('Ảo hóa', { sub: `Đã mở ${fmt(r.mountSkins.unlocked)} / ${fmt(c.mounts.length)} mẫu.` }, h('div', { class: 'stack' }, skin('Khi cưỡi', 'rideSkin', r.mountSkins.ride), skin('Khi trợ chiến', 'fightSkin', r.mountSkins.fight), row(button('Mở khóa toàn bộ mẫu', () => act('mount-state', { unlockSkins: true }))))),
    r.mounts.length ? r.mounts.map(mount) : card(null, { wide: true }, empty('Chuồng thú đang trống.')));
}

export function martialTab({ r, c, act }) {
  const k = r.kungfu, w = r.weapon, hid = w.hidden, m = r.meridian;
  const kungfu = (name, system, s, extra = []) => {
    const grade = number(s.grade, 0, s.max), lucky = number(s.lucky, 0, 1000000), more = extra.map(([key, label, el]) => [key, label, el]);
    return h('div', { class: 'stack sub' }, h('h3', { text: name }), row(field(`Số thức (0–${s.max})`, grade), field('Chúc phúc', lucky), more.map(([, label, el]) => el.box ? el : field(label, el)),
      button('Lưu', () => act('kungfu', { system, grade: val(grade, 'Số thức'), lucky: val(lucky, 'Chúc phúc'), ...Object.fromEntries(more.map(([key, label, el]) => [key, el.box ? el.box.checked : val(el, label)])) }))));
  };
  const hId = number(hid.id || 1, 1, hid.max), hProgress = number(hid.progress, 0), hLuck = number(hid.luck, 0), use = check('Đang dùng', hid.id ? hid.use : true), attr = check('Thuộc tính', hid.attr), unsealed = check('Giải phong (từ phẩm 7)', hid.unsealed), bow = number(w.bow.id || 1, 1, w.bow.max);
  const aGrade = number(r.amulet.grade, 0, r.amulet.max), legend = check('Truyền thuyết (cần cấp tối đa)', r.amulet.legend), relics = number(r.amulet.relics, 0, 5);
  const hon = number(r.honHoan.lv, 0, c.honHoanMax), talent = select(c.talents.filter(t => !r.thienPhu.talents.includes(t.id)).map(t => [t.id, t.name])), free = number(r.thienPhu.free, 0, 9999), hours = number(Math.floor(r.biguan.seconds / 3600), 0, Math.floor(c.biguanMax / 3600));
  const newer = 'Thuộc bản client mới; client đang phục vụ chưa có giao diện này nên người chơi chưa thấy.';
  return h('div', { class: 'grid' },
    card('Kinh mạch', {}, h('div', { class: 'stack' }, stats(stat('Tầng', m.tier === 1 ? 'Chân Long' : 'Thường'), stat('Khí Hải', `${m.qihaiDone} / ${m.qihaiTotal}`), stat('Long Châu', `${fmt(m.longChauUsed)} / ${fmt(c.longChauMax)}`), stat('Hộ Thể', m.hoThe ? 'Đã mở' : 'Chưa mở')),
      row(button('Mở toàn bộ', () => act('meridian', {}), { kind: 'primary' }), button('Xóa toàn bộ', () => act('meridian', { reset: true }, { title: 'Xóa kinh mạch', text: 'Xóa kinh mạch, Khí Hải, Long Châu và Hộ Thể? Chân khí đã dùng không được hoàn lại.', confirm: 'Xóa' }), { kind: 'danger' })))),
    card('Công pháp', {}, h('div', { class: 'stack' }, kungfu('Dịch Cân Kinh', 'dck', k.dck, [['jiyuan', `Cơ duyên (tối đa ${fmt(k.dck.jiyuanMax)})`, number(k.dck.jiyuan, 0, k.dck.jiyuanMax)]]), kungfu('Độc Cô Cửu Kiếm', 'dugu', k.dugu, [['hidden', '', check('Thuộc tính ẩn', k.dugu.hidden)]]), kungfu('Giáng Long Thập Bát Chưởng', 'gl18', k.gl18), k.gl18.mix.some(Boolean) && hint(`Tổ hợp Giáng Long: ${k.gl18.mix.filter(Boolean).join(', ')}.`))),
    card('Binh khí và Đan Điền', {}, h('div', { class: 'stack' },
      h('div', { class: 'stack sub' }, h('h3', { text: 'Ám khí' }), hint(hid.id ? `${hid.name}, phẩm ${hid.grade}. Thuần thục tối đa ${fmt(hid.mastery)}, may mắn tối đa ${fmt(hid.luckMax)}.` : 'Chưa có.'), h('div', { class: 'fields' }, field(`Bậc (1–${hid.max})`, hId), field('Thuần thục', hProgress), field('May mắn', hLuck)), row(use, attr, unsealed),
        row(button(hid.id ? 'Lưu' : 'Trao ám khí', () => act('weapon', { kind: 'hidden', id: val(hId, 'Bậc'), progress: val(hProgress, 'Thuần thục'), luck: val(hLuck, 'May mắn'), use: use.box.checked, attr: attr.box.checked, unsealed: unsealed.box.checked }), { kind: 'primary' }), button('Gỡ', () => act('weapon', { kind: 'hidden', id: 0 }, { title: 'Gỡ ám khí', text: 'Gỡ ám khí? Bậc và thuần thục sẽ mất.', confirm: 'Gỡ' }), { kind: 'danger', disabled: !hid.id }))),
      h('div', { class: 'stack sub' }, h('h3', { text: 'Cung' }), hint(w.bow.id ? w.bow.name : 'Chưa có.'), row(field(`Bậc (1–${w.bow.max})`, bow), button(w.bow.id ? 'Lưu' : 'Trao cung', () => act('weapon', { kind: 'bow', id: val(bow, 'Bậc') })), button('Gỡ', () => act('weapon', { kind: 'bow', id: 0 }, { title: 'Gỡ cung', text: 'Gỡ cung khỏi nhân vật?', confirm: 'Gỡ' }), { kind: 'danger', disabled: !w.bow.id }))),
      h('div', { class: 'stack sub' }, h('h3', { text: 'Đan Điền' }), row(badge(w.dantian.unlocked ? `Đã mở, cấp ${w.dantian.level}` : 'Đang khóa', w.dantian.unlocked ? 'good' : ''), button(w.dantian.unlocked ? 'Khóa' : 'Mở Đan Điền', () => act('weapon', { kind: 'dantian', unlocked: !w.dantian.unlocked })))))),
    card('Hộ Thân Phù', {}, h('div', { class: 'stack' }, h('div', { class: 'fields' }, field(`Cấp (0–${r.amulet.max})`, aGrade), field('Số Xá Lợi khảm (0–5)', relics, 'Đổi số này sẽ khảm lại bằng Xá Lợi cấp cao nhất.')), legend,
      row(button('Lưu', () => { const n = val(relics, 'Số Xá Lợi'); return act('amulet', { grade: val(aGrade, 'Cấp'), legend: legend.box.checked, ...(n !== r.amulet.relics && { relics: n }) }); }, { kind: 'primary' })))),
    card('Bế Quan', { sub: `Đã tích lũy ${fmt(Math.floor(r.biguan.seconds / 3600))} / ${fmt(c.biguanMax / 3600)} giờ. Người chơi tự nhận thưởng trong game.` }, row(field('Số giờ tích lũy', hours), button('Lưu', () => act('biguan', { seconds: val(hours, 'Số giờ') * 3600 })), button('Đầy', () => act('biguan', { full: true })), button('Đặt lại', () => act('biguan', { reset: true })))),
    card('Hồn Hoàn', { sub: newer }, row(field(`Cấp (0–${c.honHoanMax})`, hon), button('Lưu', () => act('hon-hoan', { lv: val(hon, 'Cấp') })), button('Xóa', () => act('hon-hoan', { clear: true }, { title: 'Xóa Hồn Hoàn', text: 'Xóa toàn bộ tiến trình Hồn Hoàn?', confirm: 'Xóa' }), { kind: 'danger', disabled: !r.honHoan.lv }))),
    card('Lục Long', { sub: newer }, row(check('Lục Long', r.lucLong.long, on => act('luc-long', { long: on }).catch(fail)), check('Kim Phụng Điêu', r.lucLong.dieu, on => act('luc-long', { dieu: on }).catch(fail)))),
    card(`Thiên Phú (${r.thienPhu.talents.length})`, { sub: newer }, h('div', { class: 'stack' }, r.thienPhu.talents.length > 0 && h('div', { class: 'row tight' }, r.thienPhu.talents.map(id => badge(c.talents.find(t => t.id === id)?.name || `#${id}`))), row(field('Trao thiên phú', talent), button('Trao', () => act('thien-phu', { grant: Number(talent.value) }))),
      row(field('Lượt đoán mệnh miễn phí', free), button('Lưu', () => act('thien-phu', { free: val(free, 'Số lượt') })), button('Xóa Thiên Phú', () => act('thien-phu', { clear: true }, { title: 'Xóa Thiên Phú', text: 'Xóa mọi thiên phú của nhân vật?', confirm: 'Xóa' }), { kind: 'danger', disabled: !r.thienPhu.talents.length })))));
}
