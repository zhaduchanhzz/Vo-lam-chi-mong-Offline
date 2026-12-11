var d = Object.freeze({ Sheet: 370, Add: 371, Reset: 372 }),
  l = Object.freeze({ Sheet: 380, Result: 381 }),
  x = 1,
  m = 2,
  R = 0,
  T = 1,
  g = 2,
  s = 4;
function k(e) {
  return {
    level: e.u16(),
    exp: e.f64(),
    expNeed: e.f64(),
    hp: e.i32(),
    maxHp: e.i32(),
    maxMp: e.i32(),
    maxPp: e.i32(),
    atk: e.i32(),
    def: e.i32(),
    crit: e.i32(),
    dodge: e.i32(),
    attackSpeed: e.u16(),
    moveSpeed: e.u16(),
    free: e.i32(),
    points: [e.i32(), e.i32(), e.i32(), e.i32()],
    copper: e.f64(),
  };
}
function _(e) {
  return { op: e.u8(), code: e.u8(), text: e.str() };
}
function A(j, n) {
  for (let q = 0; q < s; q++) j.i32(n[q] | 0);
}
var v = Object.freeze({ Head: 1200 }),
  E = Object.freeze({ Info: 1210, Head: 1211, Fight: 1213, Sets: 1214, FightDetail: 1215 });
function O(j) {
  let n = [];
  for (let q = j.u8(); q > 0 && !j.bad; q--) n.push(j.u8());
  return n;
}
function S(j) {
  let q = j.u32(),
    w = [];
  for (let y = 0; y < 8; y++) w.push(j.i32());
  return { id: q, values: w };
}
function M(e) {
  return {
    party: e.u8(),
    head: e.u8(),
    guild: e.str(),
    spouse: e.str(),
    achieve: e.i32(),
    qi: e.i32(),
    qiMax: e.i32(),
    mp: e.i32(),
    mpMax: e.i32(),
    pp: e.i32(),
    ppMax: e.i32(),
    prestige: e.i32(),
    flag: e.u8(),
  };
}
var f = Object.freeze([
    {
      short: "T.công",
      name: "tấn công",
      tip: "Cộng điểm tấn công sẽ tăng tấn công",
      effect: { atk: 2 },
    },
    {
      short: "P.thủ",
      name: "phòng thủ",
      tip: "Cộng điểm phòng thủ sẽ tăng phòng thủ",
      effect: { def: 2 },
    },
    {
      short: "T.pháp",
      name: "thân pháp",
      tip: "Cộng điểm thân pháp sẽ tăng Né tránh và Bạo kích",
      effect: { crit: 1, dodge: 2 },
    },
    {
      short: "S.khỏe",
      name: "sức khỏe",
      tip: "Tăng thêm điểm SL, NL và TL",
      effect: { maxHp: 8, maxMp: 4, maxPp: 1 },
    },
  ]),
  u = 30;
function r() {
  return new Array(s).fill(0);
}
function o(j) {
  let n = 0;
  for (let q of j) n += q;
  return n;
}
function p(j, n) {
  for (let q = 0; q < s; q++) if (j[q] !== n[q]) return !1;
  return !0;
}
var h = class {
    constructor() {
      ((this.base = r()), (this.add = r()), (this.free = 0));
    }
    get ["pending"]() {
      return o(this.add);
    }
    get ["left"]() {
      return this.free - this.pending;
    }
    get ["spent"]() {
      return o(this.base);
    }
    ["sync"](j) {
      let n = !p(this.base, j.points);
      ((this.base = j.points.slice(0, s)),
        (this.free = Math.max(0, j.free)),
        (n || this.pending > this.free) && this.clear());
    }
    ["clear"]() {
      this.add = r();
    }
    ["give"](j, q) {
      let t = Math.min(q, this.left);
      return t <= 0 ? !1 : ((this.add[j] += t), !0);
    }
    ["giveAll"](i) {
      return this.give(i, this.left);
    }
    ["take"](j, q) {
      let t = Math.min(q, this.add[j]);
      return t <= 0 ? !1 : ((this.add[j] -= t), !0);
    }
    ["takeAll"](i) {
      return this.take(i, this.add[i]);
    }
    ["recommend"]() {
      if (this.free <= 0) return !1;
      let i = Math.floor(this.free * 0.2);
      return ((this.add = [this.free - 3 * i, i, i, i]), !0);
    }
    ["preview"]() {
      let j = { atk: 0, def: 0, crit: 0, dodge: 0, maxHp: 0, maxMp: 0, maxPp: 0 };
      for (let q = 0; q < s; q++) {
        let t = f[q].effect;
        for (let w in t) j[w] += t[w] * this.add[q];
      }
      return j;
    }
  },
  c = class {
    constructor() {
      ((this.have = r()), (this.take = r()));
    }
    get ["total"]() {
      return o(this.take);
    }
    ["sync"](j) {
      let n = !p(this.have, j.points);
      ((this.have = j.points.slice(0, s)), n && this.clear());
    }
    ["clear"]() {
      this.take = r();
    }
    ["remove"](j, q) {
      let t = Math.min(q, this.have[j] - this.take[j]);
      return t <= 0 ? !1 : ((this.take[j] += t), !0);
    }
    ["removeAll"](i) {
      return this.remove(i, this.have[i]);
    }
    ["keep"](j, q) {
      let t = Math.min(q, this.take[j]);
      return t <= 0 ? !1 : ((this.take[j] -= t), !0);
    }
    ["keepAll"](i) {
      return this.keep(i, this.take[i]);
    }
    ["cost"](i) {
      return i > u ? this.total : 0;
    }
  };
export {
  d as a,
  l as b,
  x as c,
  m as d,
  R as e,
  T as f,
  g,
  k as h,
  _ as i,
  A as j,
  v as k,
  E as l,
  O as m,
  S as n,
  M as o,
  f as p,
  h as q,
  c as r,
};
