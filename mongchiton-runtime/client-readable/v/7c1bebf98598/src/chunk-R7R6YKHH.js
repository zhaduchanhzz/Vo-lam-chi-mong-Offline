import { k as g } from "./chunk-JPJB2LUO.js";
function d(h) {
  let j = { next: h.str(), secs: h.i32(), rows: [] };
  for (let k = h.u8(); k > 0 && !h.bad; k--)
    j.rows.push({
      id: h.i32(),
      name: h.str(),
      level: h.u16(),
      model: h.i32(),
      map: h.str(),
      sceneId: h.i32(),
      x: h.i16(),
      y: h.i16(),
      percent: h.u8(),
      killer: h.str(),
      killerId: h.i32(),
      killerOnline: h.u8() !== 0,
      des: h.str(),
      skill: h.str(),
    });
  return j;
}
function c(h) {
  let j = { tab: h.u8(), page: h.u16(), pages: h.u16(), rows: [] };
  for (let k = h.u8(); k > 0 && !h.bad; k--) {
    let m = {
      id: h.i32(),
      activeId: h.u8(),
      name: h.str(),
      time: h.str(),
      type: h.str(),
      cond: h.str(),
      text: h.str(),
      counted: h.u8() !== 0,
      done: 0,
      max: 0,
      awards: [],
      btn: !1,
      btnType: 0,
      npcId: 0,
      panel: 0,
      sceneId: 0,
      x: 0,
      y: 0,
      hot: !1,
      open: !1,
      isNew: !1,
      countdown: 0,
    };
    m.counted && ((m.done = h.i32()), (m.max = h.i32()));
    for (let q = h.u8(); q > 0 && !h.bad; q--) m.awards.push(h.u8());
    if (((m.btn = h.u8() !== 0), m.btn)) {
      m.btnType = h.u8();
      let r = h.i32();
      (m.btnType === g ? (m.panel = r) : (m.npcId = r),
        (m.sceneId = h.i32()),
        (m.x = h.i16()),
        (m.y = h.i16()));
    }
    ((m.hot = h.u8() !== 0),
      (m.open = h.u8() !== 0),
      (m.isNew = h.u8() !== 0),
      (m.countdown = h.i32()),
      j.rows.push(m));
  }
  return j;
}
var a = new Set([3, 7, 19]),
  l = (h) => h.open && (h.hot || h.countdown < 0 || (!h.btn && !a.has(h.activeId)));
function p(h) {
  return { kind: h.u8(), name: h.str() };
}
function f(h) {
  let j = Math.max(0, Math.floor(h)),
    k = (m) => (m < 10 ? "0" + m : String(m));
  return k(Math.floor(j / 3600)) + ":" + k(Math.floor(j / 60) % 60) + ":" + k(j % 60);
}
export { d as a, c as b, l as c, p as d, f as e };
