var p = "Mọi phím tắt",
  c = Object.freeze([52006, 52007, 52009, 52008]),
  a = 2,
  A = 100,
  f = 99,
  S = 500,
  n = Object.freeze([
    ["isSupplyHP", "u8"],
    ["hpCount", "u8"],
    ["hpType", "u8"],
    ["isSupplyMP", "u8"],
    ["mpCount", "u8"],
    ["mpType", "u8"],
    ["isSupplySP", "u8"],
    ["spCount", "u8"],
    ["spType", "u8"],
    ["isAutoUseCharExp", "u8"],
    ["isAutoUseCharZhenqi", "u8"],
    ["isAutoUseMountExp", "u8"],
    ["isAutoPickUpEquip", "u8"],
    ["equipMenpai", "u8"],
    ["equipLevel", "i32"],
    ["equipPinZhi", "u8"],
    ["isAutoPickUpTask", "u8"],
    ["isAutoPickUpDrug", "u8"],
    ["isAutoPickUpCaiLiao", "u8"],
    ["isAutoPickUpOther", "u8"],
    ["isAutoPickUpMoney", "u8"],
    ["charSkill", "i32"],
    ["mountSkill", "i32"],
    ["isAutoUseWuShenLinTi", "u8"],
    ["isAutoUseZhanYiJiAng", "u8"],
    ["afkRangeCount", "u8"],
    ["afkTime", "i32"],
    ["isAfkOverComeback", "u8"],
    ["isHideBoss", "u8"],
    ["isAutoUseFlower", "u8"],
    ["isAutoUseMountCaoLiao", "u8"],
    ["isAutoUseHuoLiShenDan", "u8"],
    ["isAutoUseDaMoShi", "u8"],
    ["isAutoUseGeKongDuQi", "u8"],
    ["isAutoUsePuDuCiHang", "u8"],
    ["isAutoUseFuQiShouHu", "u8"],
    ["isAutoUsePoXueKuangSha", "u8"],
    ["isAutoUseNingXueLiHun", "u8"],
    ["isAutoUseAllSKill", "u8"],
  ]);
function l() {
  let g = {};
  for (let [i] of n) g[i] = 0;
  return ((g.charSkill = 0), g);
}
function L(g) {
  let i = {};
  for (let [j, k] of n) i[j] = k === "i32" ? g.i32() : g.u8();
  return g.bad ? null : i;
}
function h(g, j) {
  for (let [k, q] of n) {
    let v = Number(j[k]) || 0;
    q === "i32" ? g.i32(v | 0) : g.u8(Math.max(0, Math.min(255, v | 0)));
  }
}
function m(g, i) {
  let j = parseInt(String(g).replace(/[^0-9]/g, ""), 10) || 0;
  return String(j > i ? i : j);
}
function x(g) {
  let j = [];
  for (let k of g) {
    let q = k.def;
    if (!q || c.includes(q.id)) continue;
    let v = q.mode !== a && (q.tab === 1 || q.tab === 2 || q.tab === 4);
    (q.id === 50000 || v) && j.push({ id: q.id, name: q.name });
  }
  return (j.sort((w, y) => w.id - y.id), j.unshift({ id: 0, name: p }), j);
}
function U() {
  let g = [0];
  for (let i = 7; i < 101; i++) g.push(i);
  return g;
}
var s = -3,
  r = 132;
function M(g) {
  return Math.max(0, Math.min(100, Math.trunc(((g - s) / r) * 100)));
}
function d(g) {
  return (Math.max(0, Math.min(100, g)) / 100) * r + s;
}
function _(g, i) {
  return String(g).replace(/\$(\d+)/g, (j, k) =>
    i[Number(k)] !== void 0 ? String(i[Number(k)]) : j,
  );
}
export {
  A as a,
  f as b,
  S as c,
  l as d,
  L as e,
  h as f,
  m as g,
  x as h,
  U as i,
  s as j,
  r as k,
  M as l,
  d as m,
  _ as n,
};
