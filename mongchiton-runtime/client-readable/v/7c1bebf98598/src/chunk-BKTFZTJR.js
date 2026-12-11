var a = [0, 1],
  y = Object.freeze([60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120]),
  l = 85,
  i = 10,
  k = 24,
  h = 16,
  d = 999999,
  r = 999999999;
function f(g, j) {
  return Array.isArray(g.values)
    ? g.values.includes(j)
    : Number.isInteger(j) && j >= g.min && j <= g.max;
}
var m = [
    { name: "hidePlayers", key: 0, def: 0, values: a },
    { name: "hideNames", key: 1, def: 0, values: a },
    { name: "noShake", key: 2, def: 1, values: a },
    { name: "noHeart", key: 3, def: 0, values: a },
    { name: "hideTaskTrack", key: 4, def: 0, values: a },
    { name: "hideTeamInfo", key: 5, def: 0, values: a },
    { name: "refuseWhisper", key: 8, def: 0, values: a },
    { name: "refuseFriend", key: 9, def: 0, values: a },
    { name: "refuseTrade", key: 10, def: 0, values: a },
    { name: "refuseGuild", key: 11, def: 0, values: a },
    { name: "refuseTeam", key: 12, def: 0, values: a },
    { name: "hideMonsterNames", key: 100, def: 0, values: a },
    { name: "fpsCap", key: 101, def: 0, values: [0, 30, 60] },
    { name: "renderScale", key: 102, def: 200, values: [75, 100, 150, 200] },
    { name: "effects", key: 103, def: 2, values: [0, 1, 2] },
    { name: "guideOff", key: 104, def: 0, values: a },
    { name: "padMove", key: 110, def: 0, values: a },
    { name: "padStick", key: 111, def: 0, values: a },
    {
      name: "padJump",
      key: 112,
      def: 14,
      values: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    },
    { name: "padHold", key: 113, def: 1, values: a },
    { name: "padHand", key: 114, def: 0, values: a },
    { name: "padPreset", key: 116, def: 0, values: [0, 1, 2] },
    { name: "padPkAfk", key: 117, def: 0, values: [0, 1, 2] },
    { name: "padPkPath", key: 118, def: 1, values: [0, 1, 2] },
    { name: "padPkLock", key: 119, def: 1, values: a },
    { name: "mobText", key: 120, def: 100, values: [100, 115, 130, 150] },
    { name: "mobFocus", key: 121, def: 0, values: a },
    { name: "mobAutoHide", key: 122, def: 1, values: a },
    { name: "mobHideTask", key: 123, def: 0, values: a },
    { name: "mobHideEvents", key: 124, def: 1, values: a },
    { name: "mobHideChat", key: 125, def: 0, values: a },
    { name: "mobHideMap", key: 126, def: 0, values: a },
    { name: "mobHideInfo", key: 127, def: 0, values: a },
    { name: "mobHideTeam", key: 128, def: 0, values: a },
    { name: "padPage", key: 130, def: 0, values: [0, 1, 2, 3] },
    ...Array.from({ length: i }, (g, j) => ({
      name: "padX" + j,
      key: 131 + j,
      def: 0,
      min: 0,
      max: d,
    })),
    { name: "padPot0", key: 141, def: 0, min: 0, max: r },
    { name: "padPot1", key: 142, def: 0, min: 0, max: r },
    { name: "voiceAuto", key: 143, def: 0, values: a },
    { name: "mobWake", key: 144, def: 1, values: a },
    ...Array.from({ length: k }, (g, j) => ({
      name: "padC" + j,
      key: 150 + j,
      def: 0,
      min: 0,
      max: d,
    })),
    { name: "padChain", key: 174, def: 0, values: [0, 1, 2, 3] },
    { name: "padChainBasic", key: 175, def: 1, values: a },
    { name: "mobZoom", key: 176, def: l, values: y },
    ...Array.from({ length: h }, (g, j) => ({
      name: "padCE" + j,
      key: 177 + j,
      def: 0,
      min: 0,
      max: d,
    })),
    ...Array.from({ length: 4 }, (g, j) => ({
      name: "padCG" + j,
      key: 193 + j,
      def: 0,
      min: 0,
      max: 999,
    })),
    ...Array.from({ length: 4 }, (g, j) => ({
      name: "padCU" + j,
      key: 197 + j,
      def: 4,
      min: 0,
      max: 10,
    })),
    { name: "padCP", key: 201, def: 3, min: 3, max: 4 },
  ],
  o = class {
    constructor(g = {}) {
      ((this.onChange = g.onChange || (() => {})),
        (this.send = g.send || (() => {})),
        (this.byName = new Map(m.map((j) => [j.name, j]))),
        (this.byKey = new Map(m.map((j) => [j.key, j]))),
        (this.values = new Map(m.map((j) => [j.name, j.def]))));
    }
    ["get"](g) {
      return this.values.get(g);
    }
    ["on"](g) {
      return (this.values.get(g) || 0) !== 0;
    }
    ["all"]() {
      return Object.fromEntries(this.values);
    }
    ["set"](g, j) {
      let q = this.byName.get(g);
      return !q || q.locked || !f(q, j)
        ? !1
        : (this.values.get(g) !== j && (this.values.set(g, j), this.onChange(g, j)),
          this.send(q.key, j),
          !0);
    }
    ["toggle"](g) {
      let j = this.on(g) ? 0 : 1;
      return (this.set(g, j), this.on(g));
    }
    ["applyServer"](g, j) {
      let q = this.byKey.get(g);
      return !q || !f(q, j)
        ? !1
        : (this.values.get(q.name) !== j && (this.values.set(q.name, j), this.onChange(q.name, j)),
          !0);
    }
    ["reset"]() {
      for (let g of m)
        this.values.get(g.name) !== g.def &&
          (this.values.set(g.name, g.def), this.onChange(g.name, g.def));
    }
  },
  u = "vlcm_dung_can_nhay";
function p() {
  try {
    return window.localStorage.getItem(u) !== "0";
  } catch {
    return !0;
  }
}
function c(g) {
  try {
    window.localStorage.setItem(u, g ? "1" : "0");
  } catch {}
}
export { y as a, l as b, o as c, p as d, c as e };
