import { d as c, e, f, g, h, i, j as l, k as n, l as o, m as p, n as r } from "./chunk-IHQ6HGSG.js";
var K = "stand",
  L = "walk",
  X = "attack",
  Z = "mount_attack",
  pt = "injured",
  tt = "death",
  et = "sit",
  $ = "jump",
  ot = 7,
  x = 0,
  T = 1,
  d = 2,
  J = 3,
  v = 4,
  Y = 5,
  m = 6,
  k = 7,
  q = 8,
  nt = [-100, 0, 22, -21, -23, -22, 29, 29],
  rt = [-100, 0, 22, 21, 24, 23, 29, 29];
function it(s) {
  return s === 3 || s === 4 || s === 5;
}
function z(s) {
  let u = [];
  for (let A = 0; A < q; A++) u.push(A);
  return (u.sort((D, E) => s[D] - s[E] || D - E), Uint8Array.from(u));
}
var ct = z(nt),
  st = z(rt);
function _t(s) {
  return it(s) ? st : ct;
}
function ut(s) {
  return s === K || s === L || s === et;
}
var y = 0,
  dt = 1,
  j = 2;
function Q(s) {
  return s === m || s === k;
}
function xt(s, u) {
  if (Q(s)) return K;
  if (s === x) {
    if (u === $) return L;
    if (u === X) return Z;
  }
  return u;
}
function Tt(s, u, A) {
  return A && s === T && u === $ ? L : s === T || s === x ? K : "";
}
function mt(s, u, A) {
  return Q(s) || u === tt ? 0 : A;
}
var at = -18;
function At(s, u) {
  return s === m && u ? at : 0;
}
function Ot(s) {
  return /^mid\d+$/.test(s) ? "midm" + s.slice(3) : "";
}
function ft(s) {
  for (let u = 0; u < s.length; u++) if (s[u].kind === l) return s[u].avatar;
  return 0;
}
function Nt(s, u) {
  let A = ft(u || []);
  return A > 0 ? "mid" + A : s;
}
function ht() {
  return { files: new Array(q).fill(""), onMount: !1, riding: !1, sitting: !1, mount: 0 };
}
function Pt(a0, a1, a2, a3, a4, a5, a6 = y, a7 = 0) {
  let a8 = 0,
    a9 = 0,
    aa = 0,
    ab = 0,
    ac = 0,
    ad = 0,
    ae = 0,
    af = "",
    ag = "",
    ah = 0;
  for (let an = 0; an < a0.length; an++) {
    let ao = a0[an].avatar;
    switch (a0[an].kind) {
      case e:
        a8 = ao;
        break;
      case c:
        a9 = ao;
        break;
      case h:
        aa = ao;
        break;
      case f:
        ab = ao;
        break;
      case g:
        ac = ao;
        break;
      case i:
        ad = ao;
        break;
      case ot:
        ae = ao;
        break;
      case n:
        af = ao > 0 ? "clothes/mid" + ao : af;
        break;
      case o:
        af = ao > 0 ? "clothes/midf" + ao : af;
        break;
      case p:
        ao > 0 && ((ag = "clothes/mid"), (ah = ao));
        break;
      case r:
        ao > 0 && ((ag = "clothes/midf"), (ah = ao));
        break;
      default:
        break;
    }
  }
  let ai = a6 !== y && !a2,
    aj = a5.files;
  if (a7 > 0) {
    let ap = a8 > 0 && a3;
    return (
      (aj[x] = ap && a6 !== j ? "clothes/mid" + a8 : ""),
      (aj[T] = ap ? (ai ? "clothes/mid" : "clothes/midm") + a7 : ""),
      (aj[d] = ap && !ai ? af : ""),
      (aj[J] = ""),
      (aj[v] = ""),
      (aj[Y] = ""),
      (aj[m] = ""),
      (aj[k] = ""),
      (a5.onMount = a8 > 0),
      (a5.riding = ap),
      (a5.sitting = !1),
      (a5.mount = a8),
      a5
    );
  }
  let ak = ae > 0 && !a2 && a4 && !ai,
    al = a8 > 0 && !a2 && !ak && a3,
    am = al && !ai ? Ot(a1) : "";
  return (
    (aj[x] = al && a6 !== j ? "clothes/mid" + a8 : ""),
    (aj[T] = am ? "clothes/" + am : ""),
    al
      ? (aj[d] = ai ? "" : ag ? ag + ah : af)
      : ag
        ? (aj[d] = !ak && !ai ? ag + (ah + 1) : "")
        : (aj[d] = a9 > 0 && !ak && !ai ? "clothes/mid" + a9 : ""),
    (aj[J] = aa > 0 && !ak && !ai ? (al ? "clothes/midm" : "clothes/mid") + aa : ""),
    (aj[v] = ab > 0 ? "clothes/mid" + ab : ""),
    (aj[Y] = ac > 0 ? "clothes/mid" + ac : ""),
    (aj[m] = ad > 0 ? "effect/eid" + ad : ""),
    (aj[k] = ak ? "effect/eid" + ae : ""),
    (a5.onMount = a8 > 0),
    (a5.riding = al),
    (a5.sitting = ak),
    (a5.mount = a8),
    a5
  );
}
export {
  K as a,
  L as b,
  X as c,
  pt as d,
  tt as e,
  et as f,
  $ as g,
  ot as h,
  x as i,
  T as j,
  d as k,
  J as l,
  q as m,
  _t as n,
  ut as o,
  y as p,
  dt as q,
  j as r,
  Q as s,
  xt as t,
  Tt as u,
  mt as v,
  At as w,
  Ot as x,
  ft as y,
  Nt as z,
  ht as A,
  Pt as B,
};
