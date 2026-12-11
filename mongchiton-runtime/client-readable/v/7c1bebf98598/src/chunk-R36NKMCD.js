var p = Object.freeze({
    Open: 740,
    Meridian: 741,
    Dantian: 742,
    Jingjie: 743,
    Biguan: 744,
    Lianti: 745,
    Zhenqi: 746,
  }),
  f = Object.freeze({
    Config: 750,
    Zhenqi: 751,
    MeridianState: 752,
    MeridianEvent: 753,
    DantianState: 754,
    JingjieState: 755,
    BiguanState: 756,
    LiantiState: 757,
    Result: 758,
    BiguanTip: 759,
  }),
  h = 747,
  m = 40,
  g = 41,
  b = 42,
  C = 43,
  x = Object.freeze({ Meridian: 1, Dantian: 2, Jingjie: 3, Biguan: 4, Lianti: 5, Zhenqi: 6 }),
  M = Object.freeze({ Fail: 0, OK: 1, Refused: 2 }),
  k = Object.freeze({ Activate: 1, Break: 2, Qihai: 3, LongChau: 4, HoThe: 5 }),
  I = Object.freeze({ Start: 1, Success: 2, Fail: 3, Branch: 4, Break: 5 }),
  S = Object.freeze({ Upgrade: 1, Learn: 2, Book: 3, Panel: 4 }),
  A = Object.freeze({ Upgrade: 1, Weilie: 2 }),
  O = Object.freeze({ Claim: 1, ClaimDouble: 2 }),
  L = Object.freeze({ Feed: 1, Upgrade: 2, UpgradeMagic: 3 }),
  T = 43200;
function d(i) {
  let l = new Map(),
    s = i.u8();
  for (let u = 0; u < s && !i.bad; u++) {
    let w = i.i32();
    l.set(w, { id: w, name: i.str(), icon: i.i32() });
  }
  return l;
}
function c(i) {
  let l = i.u8(),
    o = [];
  for (let s = 0; s < l && !i.bad; s++) o.push(i.i32());
  return o;
}
function N(w) {
  let E = w.u16(),
    F = [];
  for (let K = 0; K < E && !w.bad; K++) {
    let Q = {
      id: w.u16(),
      tier: w.u8(),
      branch: w.u8(),
      name: w.str(),
      add: [],
      zhenqi: 0,
      odds: 0,
      itemId: 0,
      itemCount: 0,
    };
    for (let R = 0; R < 7; R++) Q.add.push(w.i32());
    ((Q.zhenqi = w.i32()),
      (Q.odds = w.u16()),
      (Q.itemId = w.i32()),
      (Q.itemCount = w.u16()),
      F.push(Q));
  }
  let G = [],
    H = w.u8();
  for (let V = 0; V < H && !w.bad; V++)
    G.push({
      id: w.u8(),
      name: w.str(),
      atk: w.i32(),
      def: w.i32(),
      hp: w.i32(),
      crit: w.i32(),
      dodge: w.i32(),
      maxZhufu: w.i32(),
      zhenqi: w.i32(),
      copper: w.f64(),
      probShow: w.u16(),
    });
  let J = {
    nodes: F,
    qihai: G,
    luckStoneMax: w.u8(),
    itemLuck: w.i32(),
    itemLuckDragon: w.i32(),
    itemLongChau: w.i32(),
    itemHoThe: w.i32(),
    breakZhenqi: w.i32(),
    breakLongChau: w.u8(),
    longChauMax: w.u16(),
    longChauAdd: [w.i32(), w.i32(), w.i32(), w.i32(), w.i32()],
    items: d(w),
    branches: [[], []],
  };
  for (let W = 0; W < 2; W++)
    for (let X = 0; X < 8; X++) J.branches[W].push({ award: null, nodes: [] });
  for (let Y of F) {
    let Z = Y.tier < 2 && Y.branch >= 1 && Y.branch <= 8 ? J.branches[Y.tier][Y.branch - 1] : null;
    Z && (Y.id % 100 === 1 ? (Z.award = Y) : Z.nodes.push(Y));
  }
  return J;
}
function _(l) {
  let s = {
      chanLong: l.u8() !== 0,
      process: [],
      add: [],
      share: 0,
      hoTheOpen: !1,
      hoThe: !1,
      longChauPct: 0,
      longChauAdd: [],
      hidden: !1,
      longChauUsed: 0,
      qihaiOpen: !1,
      qihai: [],
      pendingMs: 0,
      pendingNode: 0,
      damaged: [],
    },
    u = l.u8();
  for (let F = 0; F < u && !l.bad; F++) s.process.push(l.u16());
  for (let G = 0; G < 7; G++) s.add.push(l.i32());
  ((s.share = l.i32()),
    (s.hoTheOpen = l.u8() !== 0),
    (s.hoThe = l.u8() !== 0),
    (s.longChauPct = l.i32()));
  for (let H = 0; H < 5; H++) s.longChauAdd.push(l.i32());
  ((s.hidden = l.u8() !== 0), (s.longChauUsed = l.i32()), (s.qihaiOpen = l.u8() !== 0));
  let w = l.u8();
  for (let J = 0; J < w && !l.bad; J++) s.qihai.push({ done: l.u8() !== 0, zhufu: l.i32() });
  ((s.pendingMs = l.i32()), (s.pendingNode = l.u16()));
  let E = l.u8();
  for (let K = 0; K < E && !l.bad; K++) s.damaged.push({ branch: l.u8(), sec: l.i32() });
  return s;
}
function z(i) {
  return { role: i.u32(), kind: i.u8(), node: i.u16(), ms: i.i32() };
}
function q(l) {
  let s = l.u8(),
    u = [];
  for (let F = 0; F < s && !l.bad; F++)
    u.push({
      id: l.u8(),
      name: l.str(),
      maxSkill: l.u8(),
      atk: l.i32(),
      def: l.i32(),
      crit: l.i32(),
      dodge: l.i32(),
      hp: l.i32(),
      school: l.u8(),
      gangster: l.u8(),
      others: l.u8(),
      itemName: l.str(),
      itemId: l.i32(),
      itemCount: l.i32(),
      rate: l.u16(),
      luckyMin: l.i32(),
      luckyMax: l.i32(),
      schoolSkills: c(l),
      gangsterSkills: c(l),
      otherSkills: c(l),
    });
  let w = [],
    E = l.u8();
  for (let G = 0; G < E && !l.bad; G++)
    w.push({
      id: l.i32(),
      name: l.str(),
      desc: l.str(),
      icon: l.i32(),
      iconBig: l.i32(),
      coolMs: l.i32(),
      useway: l.u8(),
      depParam: l.u8(),
      depValue: l.i32(),
    });
  return { top: s, levels: u, skills: w, itemPill: l.i32(), itemAdvanced: l.i32(), items: d(l) };
}
function j(i) {
  let l = {
    open: i.u8() !== 0,
    unlocked: i.u8() !== 0,
    level: i.u8(),
    lucky: i.i32(),
    learned: i.u8(),
    party: 0,
    spouseParty: 0,
    wife: 0,
  };
  return (i.left >= 3 && ((l.party = i.u8()), (l.spouseParty = i.u8()), (l.wife = i.u8())), l);
}
function U(i) {
  let l = i.u8(),
    o = [];
  for (let s = 0; s < l && !i.bad; s++)
    o.push({
      id: i.u8(),
      name: i.str(),
      desc: i.str(),
      descTupo: i.str(),
      atk: i.i32(),
      def: i.i32(),
      hp: i.i32(),
      mp: i.i32(),
      sp: i.i32(),
      attPhai: i.u8(),
      attGiangHo: i.u8(),
      attOther: i.u8(),
      itemId: i.i32(),
      itemCount: i.i32(),
      prob: i.u16(),
      zhufuMax: i.i32(),
    });
  return { top: l, levels: o, itemStone: i.i32(), items: d(i) };
}
function v(i) {
  return { open: i.u8() !== 0, level: i.u8(), floor: i.u8(), zhufu: i.i32(), weilie: i.u8() !== 0 };
}
function y(i) {
  return { sec: i.i32(), exp: i.i32(), zhenqi: i.i32() };
}
function D(l) {
  let s = l.u8(),
    u = [];
  for (let w = 0; w < s && !l.bad; w++) {
    let E = {
      id: l.u8(),
      name: l.str(),
      desc: l.str(),
      descTupo: l.str(),
      values: [],
      itemId: 0,
      itemCount: 0,
      luckyMin: 0,
      foodId: 0,
      foodName: "",
      foodCount: 0,
      foodMap: "",
      foodMonster: "",
      location: "",
      prob: 0,
    };
    for (let F = 0; F < 10; F++) E.values.push(l.i32());
    ((E.itemId = l.i32()),
      (E.itemCount = l.i32()),
      (E.luckyMin = l.i32()),
      (E.foodId = l.i32()),
      (E.foodName = l.str()),
      (E.foodCount = l.i32()),
      (E.foodMap = l.str()),
      (E.foodMonster = l.str()),
      (E.location = l.str()),
      (E.prob = l.i32()),
      u.push(E));
  }
  return {
    top: s,
    levels: u,
    luckyGoal: l.i32(),
    itemMagic: l.i32(),
    magicMinRealm: l.u8(),
    itemAdvanced: l.i32(),
    items: d(l),
  };
}
function B(i) {
  let l = { realm: i.u8(), used: i.i32(), lucky: i.i32(), values: [] };
  for (let o = 0; o < 10; o++) l.values.push(i.i32());
  return l;
}
function P(i) {
  return { now: i.i32(), max: i.i32(), dollLeft: i.u8(), soulCount: i.u16(), dollPerDay: i.u8() };
}
function r(i) {
  return { system: i.u8(), act: i.u8(), status: i.u8(), a: i.i32(), b: i.i32() };
}
export {
  p as a,
  f as b,
  h as c,
  m as d,
  g as e,
  b as f,
  C as g,
  x as h,
  M as i,
  k as j,
  I as k,
  S as l,
  A as m,
  O as n,
  L as o,
  T as p,
  N as q,
  _ as r,
  z as s,
  q as t,
  j as u,
  U as v,
  v as w,
  y as x,
  D as y,
  B as z,
  P as A,
  r as B,
};
