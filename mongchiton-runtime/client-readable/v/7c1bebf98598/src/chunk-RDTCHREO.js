import { t as c } from "./chunk-IHQ6HGSG.js";
var Jt = "vlcm_pad_v2:",
  xt = /^[A-Za-z0-9:_.-]{1,48}$/,
  B = Object.freeze({
    joy: { anchor: "bl", x: 140, y: 96, size: 132, alpha: 0.85, on: !0 },
    attack: { anchor: "br", x: 70, y: 110, size: 72, alpha: 0.92, on: !0 },
    s0: { anchor: "br", x: 70, y: 216, size: 48, alpha: 0.92, on: !0 },
    s1: { anchor: "br", x: 120, y: 204, size: 48, alpha: 0.92, on: !0 },
    s2: { anchor: "br", x: 158, y: 169, size: 48, alpha: 0.92, on: !0 },
    s3: { anchor: "br", x: 175, y: 121, size: 48, alpha: 0.92, on: !0 },
    s4: { anchor: "br", x: 168, y: 70, size: 48, alpha: 0.92, on: !0 },
    jump: { anchor: "br", x: 236, y: 90, size: 56, alpha: 0.92, on: !0 },
    pk: { anchor: "br", x: 216, y: 160, size: 46, alpha: 0.92, on: !0 },
    tab: { anchor: "br", x: 22, y: 168, size: 44, alpha: 0.92, on: !0 },
    p0: { anchor: "br", x: 322, y: 52, size: 44, alpha: 0.92, on: !0 },
    p1: { anchor: "br", x: 292, y: 98, size: 44, alpha: 0.92, on: !0 },
    pages: { anchor: "br", x: 110, y: 22, size: 44, alpha: 0.9, on: !0 },
    chain: { anchor: "br", x: 226, y: 26, size: 48, alpha: 0.92, on: !0 },
    bag: { anchor: "br", x: 214, y: 226, size: 44, alpha: 0.92, on: !1 },
    auto: { anchor: "br", x: 278, y: 24, size: 44, alpha: 0.92, on: !0 },
    grid: { anchor: "tr", x: 168, y: 98, size: 44, alpha: 0.92, on: !0 },
    tc: { anchor: "tr", x: 220, y: 98, size: 52, alpha: 0.95, on: !0 },
    mail: { anchor: "tr", x: 360, y: 40, size: 44, alpha: 0.92, on: !1 },
    chat: { anchor: "tr", x: 272, y: 98, size: 44, alpha: 0.9, on: !1 },
    pick: { anchor: "tr", x: 324, y: 98, size: 44, alpha: 0.9, on: !1 },
    buff: { anchor: "tr", x: 376, y: 98, size: 44, alpha: 0.9, on: !1 },
    ride: { anchor: "tr", x: 428, y: 98, size: 44, alpha: 0.9, on: !1 },
    eye: { anchor: "tr", x: 480, y: 98, size: 44, alpha: 0.85, on: !1 },
    fly: { anchor: "bl", x: 26, y: 130, size: 44, alpha: 0.9, on: !1 },
    sit: { anchor: "bl", x: 26, y: 78, size: 44, alpha: 0.9, on: !1 },
    act: { anchor: "bl", x: 26, y: 26, size: 44, alpha: 0.9, on: !1 },
    m0: { anchor: "bl", x: 67, y: 170, size: 44, alpha: 0.9, on: !0 },
    m1: { anchor: "bl", x: 111, y: 196, size: 44, alpha: 0.9, on: !0 },
    m2: { anchor: "bl", x: 163, y: 198, size: 44, alpha: 0.9, on: !0 },
    m3: { anchor: "bl", x: 209, y: 174, size: 44, alpha: 0.9, on: !0 },
    m4: { anchor: "bl", x: 238, y: 132, size: 44, alpha: 0.9, on: !0 },
  }),
  Vt = Object.freeze(["tc", "chain"]),
  Wt = 52,
  yt = Object.freeze(["joy", "attack", "grid"]),
  ht = Object.freeze({
    skills: Object.freeze([
      "attack",
      "s0",
      "s1",
      "s2",
      "s3",
      "s4",
      "jump",
      "pk",
      "chain",
      "tab",
      "p0",
      "p1",
      "pages",
      "bag",
      "auto",
    ]),
    top: Object.freeze(["grid", "tc", "mail", "chat", "pick", "buff", "ride", "eye"]),
    left: Object.freeze(["fly", "sit", "act"]),
    mount: Object.freeze(["m0", "m1", "m2", "m3", "m4"]),
    joy: Object.freeze(["joy"]),
  });
function Cn(d) {
  if (nt(d)) return "top";
  for (let e of Object.keys(ht)) if (ht[e].includes(d)) return e;
  return "";
}
var mt = Object.freeze([
    { id: "self", scale: !0 },
    { id: "map", scale: !0 },
    { id: "target", scale: !0 },
    { id: "quest", scale: !1 },
    { id: "chat", scale: !1 },
  ]),
  Zt = Object.freeze(mt.map((d) => d.id)),
  qt = 0.7,
  $t = 1.4,
  Qt = 0.3,
  K = 2000,
  Ln = Object.freeze({ pages: 4 }),
  Rn = 5;
function Et(d) {
  return d.length === 2 && d[0] === "m" && d[1] >= "0" && d[1] <= "4" ? d.charCodeAt(1) - 48 : -1;
}
var tt = Object.freeze(Object.keys(B)),
  bt = Object.freeze({
    s5: 48,
    s6: 48,
    s7: 48,
    s8: 48,
    s9: 48,
    lock: 44,
    counter: 46,
    spage: 44,
    pgsw: 44,
    back: 44,
    pkf: 48,
    kc: 48,
    tuchoi: 44,
  }),
  zn = Object.freeze(Object.keys(bt)),
  jn = 10;
function vt(d) {
  return B[d] ? B[d].size : bt[d] || 44;
}
function nt(d) {
  return typeof d == "string" && d.startsWith("g:");
}
function Dn(d) {
  return typeof d == "string" && xt.test(d) ? "g:" + d : "";
}
function Gn(d) {
  return nt(d) || (tt.includes(d) && !yt.includes(d) && Et(d) < 0);
}
function Fn(d) {
  return d.length === 2 && d[0] === "s" && d[1] >= "0" && d.charCodeAt(1) - 48 < 5
    ? d.charCodeAt(1) - 48
    : -1;
}
function Un(d, f) {
  let g = (d * 5 + f) % 20;
  return g < 10 ? { bar: g, extra: -1 } : { bar: -1, extra: g - 10 };
}
function N(d, f, g) {
  return d < f ? f : d > g ? g : d;
}
function tn() {
  let d = {};
  for (let f of tt) {
    let g = B[f];
    d[f] = { anchor: g.anchor, x: g.x, y: g.y, scale: 1, alpha: g.alpha, on: g.on };
  }
  return d;
}
function nn() {
  let d = {};
  for (let e of Zt) d[e] = { dx: 0, dy: 0, scale: 1, alpha: 1 };
  return d;
}
var en = [26, 78, 130, 182, 234],
  on = 196;
function Q(d, e) {
  ((e.anchor === "bl" || e.anchor === "br" || e.anchor === "tl" || e.anchor === "tr") &&
    (d.anchor = e.anchor),
    Number.isFinite(e.x) &&
      Number.isFinite(e.y) &&
      ((d.x = N(Math.round(e.x), 20, 4000)), (d.y = N(Math.round(e.y), 20, 4000))),
    Number.isFinite(e.scale) && (d.scale = N(e.scale, 0.6, 1.7)),
    Number.isFinite(e.alpha) && (d.alpha = N(e.alpha, 0.25, 1)),
    typeof e.on == "boolean" && (d.on = e.on));
}
function rn(d) {
  let g = [],
    h = [];
  for (let j = 0; j < 3; j++) {
    let k = tn(),
      l = d && Array.isArray(d.presets) && d.presets[j] ? d.presets[j] : null;
    if (l && typeof l == "object") {
      for (let A of tt) {
        let C = l[A];
        if (C && typeof C == "object") {
          let E = Et(A);
          if (E >= 0 && C.anchor === "bl" && C.x === en[E] && C.y === on) {
            Q(k[A], { scale: C.scale, alpha: C.alpha, on: C.on });
            continue;
          }
          Q(k[A], C);
        }
      }
      let y = 0;
      for (let G of Object.keys(l)) {
        let I = l[G];
        if (y >= 24 || !nt(G) || !xt.test(G.slice(2)) || !I || typeof I != "object") continue;
        let L = { anchor: "tr", x: 220, y: 150, scale: 1, alpha: 0.92, on: !0 };
        (Q(L, I), (k[G] = L), y++);
      }
    }
    if (l && typeof l == "object") {
      for (let M of Vt)
        if (!l[M] || typeof l[M] != "object") {
          let O = k[M];
          O.on =
            O.on &&
            !Object.keys(k).some(
              (P) =>
                P !== M &&
                k[P].on &&
                k[P].anchor === O.anchor &&
                Math.hypot(k[P].x - O.x, k[P].y - O.y) < Wt,
            );
        }
    }
    for (let P of yt) k[P].on = !0;
    g.push(k);
    let m = nn(),
      w =
        d && Array.isArray(d.blocks) && d.blocks[j] && typeof d.blocks[j] == "object"
          ? d.blocks[j]
          : null;
    if (w)
      for (let S of mt) {
        let T = w[S.id];
        if (!T || typeof T != "object") continue;
        let X = m[S.id];
        (Number.isFinite(T.dx) &&
          Number.isFinite(T.dy) &&
          ((X.dx = N(Math.round(T.dx), -K, K)), (X.dy = N(Math.round(T.dy), -K, K))),
          S.scale && Number.isFinite(T.scale) && (X.scale = N(T.scale, qt, $t)),
          Number.isFinite(T.alpha) && (X.alpha = N(T.alpha, Qt, 1)));
      }
    h.push(m);
  }
  return { presets: g, blocks: h };
}
function v(d, e = 0) {
  return Jt + (d || "") + (e > 0 ? "#" + e : "");
}
function dt(d, f) {
  try {
    let g = d ? d.getItem(f) : null;
    return g ? JSON.parse(g) : null;
  } catch {
    return null;
  }
}
function wn(d, f, g = 0) {
  let h = g > 0 ? dt(d, v(f, g)) : null;
  return (h || (h = dt(d, v(f))), rn(h));
}
function Xn(d, f, g, h = 0) {
  try {
    if (d)
      return (d.setItem(v(f, h), JSON.stringify({ presets: g.presets, blocks: g.blocks })), !0);
  } catch {}
  return !1;
}
function Kn(d, f, g) {
  let h = vt(d);
  return Math.max(d === "pages" ? 36 : 44, Math.round(h * f.scale * g));
}
function cn(d, e) {
  return (d.anchor[1] === "l") !== (e && d.anchor[0] === "b");
}
function Bn(d, f, g, h, i) {
  return ((i.x = cn(d, h) ? d.x : f - d.x), (i.y = d.anchor[0] === "t" ? d.y : g - d.y), i);
}
function Hn(d, f, g, h, j, k) {
  ((f = N(f, 20, Math.max(20, h - 20))), (g = N(g, 20, Math.max(20, j - 20))));
  let l = f < h / 2,
    m = g < j / 2;
  ((d.anchor = (m ? "t" : "b") + (l !== (k && !m) ? "l" : "r")),
    (d.x = Math.round(l ? f : h - f)),
    (d.y = Math.round(m ? g : j - g)));
}
function Yn(d, f, g, h, j) {
  let k = -1 / 0,
    l = 1 / 0,
    m = -1 / 0,
    w = 1 / 0;
  for (let x of d)
    ((k = Math.max(k, 20 - x.x)),
      (l = Math.min(l, Math.max(20, h - 20) - x.x)),
      (m = Math.max(m, 20 - x.y)),
      (w = Math.min(w, Math.max(20, j - 20) - x.y)));
  return { dx: k > l ? 0 : N(f, k, l), dy: m > w ? 0 : N(g, m, w) };
}
var an = 520,
  gt = 16,
  sn = 96,
  At = 100,
  fn = 0.7;
function Y(d, f) {
  let g = d - f;
  return Math.abs(Math.atan2(Math.sin(g), Math.cos(g)));
}
var H = 6000,
  un = 0.35;
function V(d, f) {
  let g = d.pk;
  return f.kind === c && g !== void 0 && g !== null && (g.sameTeam(f) || g.sameGuild(f));
}
function et(d, f) {
  if (f.kind !== c) return !1;
  if (V(d, f)) return !0;
  let g = d.wedding && d.wedding.state ? d.wedding.state.self : null;
  if (
    (g && g.spouseId && g.spouseId === f.id) ||
    (typeof d.isFriend == "function" && d.isFriend(f.id))
  )
    return !0;
  let h = d.mentor && d.mentor.state && d.mentor.state.members ? d.mentor.state.members.rows : null;
  return Array.isArray(h) && h.some((i) => i && i.id === f.id);
}
function ln(d) {
  let e = d.r;
  return !e || !(e.width > 0) || typeof d.camX != "number"
    ? null
    : { x0: d.camX, y0: d.camY, x1: d.camX + e.width, y1: d.camY + e.height };
}
function W(d, f) {
  let g = ln(d);
  return g === null || (f.px >= g.x0 && f.px <= g.x1 && f.py >= g.y0 && f.py <= g.y1);
}
function kt(d, f) {
  let g = d.main;
  if (!g || !d.chars) return null;
  let h = null,
    j = null,
    k = 1 / 0,
    l = 1 / 0;
  for (let m of d.chars.values()) {
    if (
      m === g ||
      m.dead ||
      !f.canAttack(m) ||
      et(f, m) ||
      !W(d, m) ||
      (typeof f.noAutoPick == "function" && f.noAutoPick(m))
    )
      continue;
    let o = Math.hypot(m.px - g.px, m.py - g.py);
    m.kind === c ? o < k && ((k = o), (h = m)) : o < l && ((l = o), (j = m));
  }
  return h || j;
}
function Wn(d, g, h, j, l, w = null, y = -1) {
  let L = d.main;
  if (!L || !d.chars) return null;
  let M = Math.max(h, an),
    P = j !== 0 || l !== 0,
    S = !P && y >= 0,
    X = P ? Math.atan2(l, j) : S ? (((y & 7) * 45 + 90) * Math.PI) / 180 : 0,
    a0 = null,
    a1 = 1 / 0;
  for (let a2 of d.chars.values()) {
    if (
      a2 === L ||
      !g.canAttack(a2) ||
      V(g, a2) ||
      (typeof g.noAutoPick == "function" && g.noAutoPick(a2))
    )
      continue;
    if (a2.kind === c && w !== null && a2.id !== w.engageId) {
      let a7 = w.hitMe.get(a2.id);
      if (a7 === void 0 || w.now - a7 > H) continue;
    }
    let a3 = a2.px - L.px,
      a4 = a2.py - L.py,
      a5 = Math.hypot(a3, a4);
    if (a5 > M) continue;
    let a6 = a5;
    if (
      (P
        ? (a6 *= 0.35 + (Y(Math.atan2(a4, a3), X) / Math.PI) * 1.6)
        : S && (a6 *= 0.8 + (Y(Math.atan2(a4, a3), X) / Math.PI) * 0.4),
      w !== null)
    ) {
      let a8 = w.hitMe.get(a2.id),
        a9 = a8 !== void 0 && w.now - a8 <= H;
      (a9 && (a6 *= 0.35), a2.id === w.engageId && (a6 *= 0.6));
      let aa = w.byOther.get(a2.id);
      !a9 &&
        aa !== void 0 &&
        w.now - aa <= H &&
        a2.maxHp > 0 &&
        a2.hp / a2.maxHp < un &&
        (a6 *= 2.5);
    }
    a6 < a1 && ((a1 = a6), (a0 = a2));
  }
  return a0;
}
function Zn(d, g, h, j, k = 0) {
  let l = d.main;
  if (!l || !d.chars) return null;
  let w = Math.max(j * 1.4, 220),
    y = null,
    A = 1 / 0;
  for (let C of d.chars.values()) {
    if (
      (k !== 0 && C.kind !== k) ||
      C === l ||
      C.isSelf ||
      C.dead ||
      V(g, C) ||
      (k === 0 && !g.canAttack(C))
    )
      continue;
    let G = C.px - l.px,
      I = C.py - l.py,
      L = Math.hypot(G, I);
    if (L > w) continue;
    let M = Y(Math.atan2(I, G), h);
    if (M > fn) continue;
    let P = M * 260 + L * 0.5;
    P < A && ((A = P), (y = C));
  }
  return y;
}
var pn = 640;
function qn(d, g, h, j, k, l = 0) {
  let w = d.main;
  if (!w || !d.chars) return null;
  let y = h !== 0 || j !== 0,
    C = y ? Math.atan2(j, h) : 0,
    G = g.pk,
    L = null,
    M = 1 / 0;
  for (let P of d.chars.values()) {
    if (P.kind !== c || P === w || P.isSelf || P.dead || P.id === l || V(g, P)) continue;
    let S = P.px - w.px,
      T = P.py - w.py,
      X = Math.hypot(S, T);
    if (X > pn) continue;
    let a0 = X + 40;
    if ((y && (a0 *= 0.35 + (Y(Math.atan2(T, S), C) / Math.PI) * 1.6), k !== null)) {
      let a1 = k.hitMe.get(P.id);
      a1 !== void 0 && k.now - a1 <= H * 2 && (a0 *= 0.3);
    }
    (G && G.hate(P.id) > 0 && (a0 *= 0.5), a0 < M && ((M = a0), (L = P)));
  }
  return L;
}
function $n(d, f) {
  let g = Math.min(1, Math.max(0, (d - gt) / (sn - gt)));
  return At + g * Math.max(0, f - At);
}
var D = 144,
  _t = new Float32Array(D),
  It = new Float32Array(D);
for (let t = 0; t < D; t++)
  ((_t[t] = Math.cos((t * 2 * Math.PI) / D)), (It[t] = Math.sin((t * 2 * Math.PI) / D)));
var hn = 9231615,
  dn = 7929760,
  xn = 16768110,
  yn = 16734800,
  mn = 16765550,
  Ot = 7923455;
function J(d, f, g, h, j, k) {
  let l = h / 2;
  (d.fillRect(f - l - 1, g - l - 1, h + 2, h + 2, 0, k * 0.5),
    d.fillRect(f - l, g - l, h, h, j, k));
}
function F(d, f, g, h, j, k, l, m, w) {
  for (let x = 0; x < D; x += m) J(d, f + _t[x] * h, g + It[x] * j, w, k, l);
}
function Qn(d, f, g, h) {
  F(d, f, g, 26, 13, h, 0.95, 6, 3);
}
function vn(d, g, h, j, k, l) {
  let m = j - g,
    w = k - h,
    x = Math.hypot(m, w);
  if (!(x < 150))
    for (let y = 0; y < 4; y++) {
      let A = (52 + y * 14) / x;
      J(d, g + m * A, h - 18 + w * A, 3 + y, l, 0.95);
    }
}
function te() {
  return {
    on: !1,
    cancel: !1,
    kind: "",
    x: 0,
    y: 0,
    ok: !1,
    moved: !1,
    max: 0,
    range: 0,
    cand: null,
  };
}
function ne(d, g, h) {
  if (!g.on || g.cancel || !h) return;
  let j = h.px,
    k = h.py;
  if (g.kind === "jump") {
    F(d, j, k, g.max, g.max, hn, 0.45, 2, 3);
    let l = g.ok ? (g.moved ? xn : dn) : yn,
      m = (j + g.x) / 2,
      w = (k + g.y) / 2 - 120;
    for (let y = 1; y < 30; y++) {
      if (y % 3 === 0) continue;
      let A = y / 30,
        C = (1 - A) * (1 - A),
        G = 2 * A * (1 - A),
        I = A * A;
      J(d, C * j + G * m + I * g.x, C * (k - 20) + G * w + I * g.y, 4, l, 0.95);
    }
    for (let L = -2; L <= 2; L++) {
      let M = 20 * Math.sqrt(1 - ((L * 4) / 11) * ((L * 4) / 11));
      d.fillRect(g.x - M, g.y + L * 4 - 2, M * 2, 4, l, 0.25);
    }
    F(d, g.x, g.y, 20, 11, l, 0.95, 6, 3);
  } else {
    if (g.kind === "skill") {
      F(d, j, k, g.range, g.range, mn, 0.6, g.range > 150 ? 2 : 4, 3);
      let O = g.cand;
      if (O) {
        let P = O.px - j,
          S = O.py - 14 - (k - 18),
          T = Math.max(2, Math.min(60, Math.round(Math.hypot(P, S) / 9)));
        for (let X = 1; X < T; X++) J(d, j + (P * X) / T, k - 18 + (S * X) / T, 3, Ot, 0.95);
        F(d, O.px, O.py, 22, 11, Ot, 0.95, 6, 3);
      }
    }
  }
}
var Z = 4,
  z = 10,
  U = 8,
  En = 100,
  Lt = 350,
  Mt = 1500,
  bn = 3000,
  gn = 300,
  Rt = 50000,
  ct = 0,
  it = 1,
  zt = 4,
  An = 3,
  Nt = 3,
  On = 1500,
  ot = 3000,
  _ = Object.freeze({
    USER: "user",
    NO_TARGET: "none",
    DEAD: "dead",
    BLOCKED: "blocked",
    NO_MP: "mp",
    SCENE: "scene",
    SELF: "self",
    EMPTY: "empty",
    AUTO: "auto",
  }),
  Pt = Object.freeze({
    on: "Chuỗi chiêu %: bắt đầu",
    off: "Chuỗi chiêu: đã dừng",
    needTarget: "Cần chọn mục tiêu mới có thể xuất chiêu",
    lost: "Mất mục tiêu: chuỗi chiêu dừng",
    dead: "Mục tiêu đã ngã: chuỗi chiêu dừng",
    mp: "Điểm NL không đủ: chuỗi chiêu dừng",
    empty: "Chuỗi chiêu % chưa có chiêu nào",
    auto: "Đang Tự Đánh: chuỗi chiêu dừng",
    autoOff: "Đã tắt Tự Đánh để chạy chuỗi chiêu",
  }),
  kn = Object.freeze({
    on: "PK: bật — đánh người chơi trong màn hình trước, tự nhảy, xoay mọi kỹ năng phím tắt",
    off: "PK: đã tắt",
    auto: "Đang Tự Đánh: PK đã tắt",
    autoOff: "Đã tắt Tự Đánh để bật PK",
  });
function _n(d) {
  let e = d && d.def;
  return !!e && e.id !== Rt && (e.mode === it || (e.mode === ct && (e.flags & zt) !== 0));
}
function In(d, f) {
  let g = [];
  for (let h = 0; h < 10; h++) g.push(d(h) | 0);
  for (let i = 0; i < 10; i++) g.push(f("padX" + i) | 0);
  return g;
}
function rt(d, e) {
  return d < 3 && e < U
    ? "padC" + (d * U + e)
    : "padCE" + (d < 3 ? d * (z - U) + (e - U) : 3 * (z - U) + e);
}
function Sn(d, e) {
  return Math.max(Lt, Math.max(0, d("padCG" + e) | 0) * 1000);
}
function Mn(d) {
  return !!(d && d.def) && (d.def.mode === ct || d.def.mode === it) && d.def.id !== Rt;
}
function Nn(d) {
  let f = [];
  for (let g of Array.isArray(d) ? d : []) {
    let h = Number(g);
    Number.isInteger(h) && h > 0 && h <= 999999 && !f.includes(h) && f.length < z && f.push(h);
  }
  for (; f.length < z;) f.push(0);
  return f;
}
function Tt(d, f, g) {
  let h = d.length;
  for (let i = 0; i < h; i++) {
    let j = (f + i) % h;
    if (g(d[j])) return j;
  }
  return -1;
}
function Ct(d, f, g) {
  let h = d.map((k, l) => l).sort((k, l) => d[k].sentAt - d[l].sentAt || k - l),
    j = [];
  for (let k of h) {
    let l = d[k];
    if (!(l.grp && j.includes(l.grp))) {
      if (g(l)) return k;
      l.grp && l.def.cdOwn > 0 && f < l.cdEnd && f >= l.sentAt + l.def.cdOwn && j.push(l.grp);
    }
  }
  return -1;
}
function ie(d) {
  let { game: g, scene: h, bus: l, combat: y } = d,
    L = d.notice || ((aA, aB = 1) => l.emit("notice", { type: aB, text: aA })),
    P = d.full === !0,
    a0 = P ? "pkfull" : "pkchain",
    a1 = P ? { ...Pt, ...kn } : Pt,
    a2 = {
      on: !1,
      chain: 0,
      ptr: 0,
      rounds: 0,
      casts: 0,
      last: 0,
      reason: "",
      nextAt: 0,
      waitUntil: 0,
    },
    a3 = { k: null, at: 0, cdEnd: 0, heard: -1 },
    a4 = [],
    a5 = [],
    a6 = { on: !1, chain: 0, reason: "" },
    a7 = { chain: 0, slot: 0, id: 0 },
    a8 = null,
    a9 = null,
    aa = { n: 0, at: 0, restUntil: 0 },
    ab = -1,
    ac = () => g.nowMs || 0,
    ad = () => g.skillBar || null,
    ae = () => (g.skills && g.skills.model ? g.skills.model.mp : 0);
  function af() {
    let aA = d.opt("padChain") | 0;
    return aA >= 0 && aA < Z ? aA : 0;
  }
  a2.chain = af();
  function ag(aA) {
    let aB = [];
    for (let aC = 0; aC < z; aC++) aB.push(d.opt(rt(aA, aC)) | 0);
    return aB;
  }
  let ah = (aA) => {
    let aB = ad() && ad().bar ? ad().bar[aA] : null;
    return aB && aB.known ? aB.known.def.id : 0;
  };
  function ai(aA) {
    ((a4.length = 0), (a5.length = 0));
    let aB = ad();
    if (!aB || typeof aB.known != "function") return a4;
    if (P) {
      let aC = In(ah, d.opt);
      for (let aD = 0; aD < aC.length; aD++) {
        let aE = aC[aD] > 0 ? aB.known(aC[aD]) : null;
        _n(aE) && !a4.includes(aE) && (a4.push(aE), a5.push(aD));
      }
      return a4;
    }
    for (let aF = 0; aF < z; aF++) {
      let aG = d.opt(rt(aA, aF)) | 0,
        aH = aG > 0 ? aB.known(aG) : null;
      Mn(aH) && (a4.push(aH), a5.push(aF));
    }
    return a4;
  }
  function aj() {
    ((a6.on = a2.on), (a6.chain = a2.chain), (a6.reason = a2.reason), l.emit(a0 + ":state", a6));
  }
  function ak(aA, aB, aC) {
    let aD = Math.max(aC.def.range, 1) * 25,
      aE = aB.px - aA.px,
      aF = aB.py - aA.py;
    return aE * aE + aF * aF <= aD * aD;
  }
  function al() {
    let aA = h.target,
      aB = !!aA && !aA.dead && g.canAttack(aA) && !et(g, aA);
    if (aB && aA.kind === c && (aA !== a9 || W(h, aA))) return aA;
    let aC = kt(h, g);
    return aC && (aC.kind === c || !aB || (aA === a9 && !W(h, aA))) ? aC : aB ? aA : null;
  }
  function am(aA, aB, aC) {
    let aD = g.jump;
    if (typeof d.jump != "function" || !aD || !aD.state || aC.kind !== c) return;
    aa.n > 0 && aA - aa.at > On && ((aa.n = 0), (aa.restUntil = aa.at + ot));
    let aE = aD.state;
    if (aA < aa.restUntil || !g.canAct || !aE.permit || (!aE.free && aE.pp < (aD.cost || 0)))
      return;
    if (typeof aD.isFlying == "function" && aD.isFlying(aB)) {
      let aG = aD.flights && typeof aD.flights.get == "function" ? aD.flights.get(aB.id) : void 0;
      aa.n > 0 &&
        aa.n < Nt &&
        aE.second &&
        aG &&
        !aG.second &&
        aD.progress(aB, aA) >= 0.5 &&
        d.jump() &&
        (aa.n++, (aa.at = aA));
      return;
    }
    let aF = ad();
    if (!(y.busy(aB) || (aF && typeof aF.pending == "function" && aF.pending()) || ax(aA))) {
      if (aa.n >= Nt) {
        ((aa.n = 0), (aa.restUntil = aA + ot));
        return;
      }
      d.jump() ? (aa.n++, (aa.at = aA)) : ((aa.n = 0), (aa.restUntil = aA + ot));
    }
  }
  function ao() {
    let aA = h.target;
    if (aA && !aA.dead && g.canAttack(aA)) return aA;
    if (P) return al();
    let aB = g.hitSkill && typeof g.hitSkill.reachPx == "function" ? g.hitSkill.reachPx() : 75;
    return typeof y.pick == "function" ? y.pick(aB) : null;
  }
  function ap(aA, aB) {
    return a2.on ? ((a2.on = !1), (a2.reason = aA), aB && L(aB), aj(), !0) : !1;
  }
  function aq(aA) {
    if (
      (Number.isInteger(aA) && aA >= 0 && aA < Z && aA !== a2.chain && ar(aA), !h.main || !g.canAct)
    )
      return !1;
    if (!P && ai(a2.chain).length === 0) return (l.emit(a0 + ":open", { chain: a2.chain }), !1);
    P && typeof d.askAllies == "function" && d.askAllies();
    let aB = ao();
    if (!aB && !P) {
      let aE = h.target,
        aF = aE && typeof g.noHitReason == "function" ? g.noHitReason(aE) : "";
      return (L(aF || a1.needTarget, aF ? 1 : 5), !1);
    }
    let aC = P && !!aB && h.target !== aB;
    aB && h.target !== aB && g.setTarget(aB);
    let aD = g.auto;
    return (
      (ab = -1),
      aD &&
        aD.state &&
        aD.state.isStart &&
        typeof aD.stop == "function" &&
        (aD.stop(), (ab = ac()), L(a1.autoOff)),
      (a2.on = !0),
      (a2.reason = ""),
      (a8 = aB),
      (a2.ptr = 0),
      (a2.rounds = 0),
      (a2.casts = 0),
      (a2.last = 0),
      (a2.nextAt = 0),
      (a2.waitUntil = 0),
      (a3.k = null),
      (a9 = aC ? aB : null),
      (aa.n = 0),
      (aa.restUntil = 0),
      L(P ? a1.on : a1.on.replace("%", String(a2.chain + 1))),
      aj(),
      ay(ac()),
      !0
    );
  }
  function ar(aA) {
    return !Number.isInteger(aA) || aA < 0 || aA >= Z
      ? !1
      : (aA !== af() && d.setOpt("padChain", aA), (a2.chain = aA), (a2.ptr = 0), aj(), !0);
  }
  function as(aA, aB) {
    if (!Number.isInteger(aA) || aA < 0 || aA >= Z) return !1;
    let aC = Nn(aB),
      aD = ag(aA);
    for (let aE = 0; aE < z; aE++) aC[aE] !== aD[aE] && d.setOpt(rt(aA, aE), aC[aE]);
    return (aA === a2.chain && (a2.ptr = 0), aj(), !0);
  }
  function au(aA, aB, aC, aD, aE) {
    if (aB < aA.cdEnd || aB - aA.sentAt < gn || aA.mpCost > ae()) return !1;
    let aF = aA.def.mode === it || (aA.def.mode === ct && (aA.def.flags & zt) !== 0);
    return !(aE && aF && aD && !ak(aC, aD, aA));
  }
  let av = { nowMs: 0, main: null, t: null, steering: !1 },
    aw = (aA) => au(aA, av.nowMs, av.main, av.t, av.steering);
  function ax(aA) {
    let aB = a3.k;
    if (aB === null) return !1;
    let aC = aB.sentAt >= a3.at ? aB.sentAt : -1;
    if (aC < 0) {
      if (aA - a3.at > Mt) return ((a3.k = null), !1);
      let aD = ad();
      return aD && typeof aD.pending == "function" && aD.pending() ? !0 : ((a3.k = null), !1);
    }
    return aB.cdEnd !== a3.cdEnd || a3.heard >= aC || aA - aC > Mt ? ((a3.k = null), !1) : !0;
  }
  function ay(aA) {
    if (!a2.on || aA < a2.nextAt) return;
    a2.nextAt = aA + En;
    let aB = h.main;
    if (!aB || aB.dead) {
      ap(_.SELF, "");
      return;
    }
    let aC = g.auto;
    if (aC && aC.state && aC.state.isStart) {
      if (ab >= 0 && aA - ab < bn) return;
      ap(_.AUTO, a1.auto);
      return;
    }
    ab = -1;
    let aD = h.target;
    if (P) {
      if (((aD = al()), !aD)) return;
      aD !== h.target && ((a9 = aD), g.setTarget(aD));
    }
    if (!aD) {
      (a8 !== null && a8.dead ? ap(_.DEAD, a1.dead) : ap(_.NO_TARGET, a1.lost), (a8 = null));
      return;
    }
    if (((a8 = aD), aD.dead)) {
      ap(_.DEAD, a1.dead);
      return;
    }
    if (!g.canAttack(aD)) {
      let aH = typeof g.noHitReason == "function" ? g.noHitReason(aD) : "";
      ap(aH ? _.BLOCKED : _.NO_TARGET, aH || a1.lost);
      return;
    }
    if (ai(a2.chain).length === 0 && !P) {
      ap(_.EMPTY, a1.empty.replace("%", String(a2.chain + 1)));
      return;
    }
    let aE = ae();
    if (!P && a4.every((aI) => aI.mpCost > aE)) {
      ap(_.NO_MP, a1.mp);
      return;
    }
    P && am(aA, aB, aD);
    let aF = ad();
    if (
      !g.canAct ||
      y.busy(aB) ||
      (aF && typeof aF.pending == "function" && aF.pending()) ||
      aA < a2.waitUntil ||
      ax(aA)
    )
      return;
    (a2.ptr >= a4.length && (a2.ptr = 0),
      (av.nowMs = aA),
      (av.main = aB),
      (av.t = aD),
      (av.steering = d.steering()));
    let aG = P ? Ct(a4, aA, aw) : Tt(a4, a2.ptr, aw);
    if (aG >= 0) {
      let aI = a4[aG],
        aJ = aI.cdEnd;
      y.castKnown(aI, aD, -1) &&
        (aG + 1 >= a4.length && a2.rounds++,
        (a2.ptr = (aG + 1) % a4.length),
        a2.casts++,
        (a2.last = aI.def.id),
        (a2.waitUntil = aA + (P ? Lt : Sn(d.opt, a2.chain))),
        (a3.k = aI),
        (a3.at = aA),
        (a3.cdEnd = aJ),
        (a7.chain = a2.chain),
        (a7.slot = a5[aG]),
        (a7.id = aI.def.id),
        l.emit(a0 + ":cast", a7));
      return;
    }
    (P || d.opt("padChainBasic") === 1) &&
      !g.autoAttack &&
      g.hitSkill &&
      !(typeof g.hitSkill.cooling == "function" && g.hitSkill.cooling()) &&
      y.attack(aD, !0);
  }
  function az(aA) {
    let aB = h.main,
      aC = h.target;
    if (!a2.on || !aB || !aC || ai(a2.chain).length === 0) return -1;
    ((av.nowMs = aA), (av.main = aB), (av.t = aC), (av.steering = d.steering()));
    let aD = P ? Ct(a4, aA, aw) : Tt(a4, a2.ptr < a4.length ? a2.ptr : 0, aw);
    return aD >= 0 ? a5[aD] : -1;
  }
  return (
    l.on("scene:enter", () => ap(_.SCENE, "")),
    l.on("combat:swing", (aA) => {
      a3.k !== null && aA && g.self && aA.attackerId === g.self.id && (a3.heard = ac());
    }),
    l.on("skill:fail", (aA) => {
      (a3.k !== null && (a3.heard = ac()),
        a2.on &&
          !P &&
          aA &&
          aA.reason === An &&
          a4.some((aB) => aB.def.id === aA.id) &&
          ap(_.NO_MP, a1.mp));
    }),
    l.on(a0 + ":toggle", (aA) => {
      let aB = aA && Number.isInteger(aA.chain) ? aA.chain : -1;
      a2.on && (aB < 0 || aB === a2.chain) ? ap(_.USER, a1.off) : aq(aB >= 0 ? aB : void 0);
    }),
    l.on("settings:changed", (aA) => {
      if (!P) {
        if (aA && aA.key === "padChain") {
          let aB = af();
          aB !== a2.chain && ((a2.chain = aB), (a2.ptr = 0), aj());
        } else
          aA &&
            typeof aA.key == "string" &&
            aA.key.startsWith("padC") &&
            aA.key !== "padChainBasic" &&
            aj();
      }
    }),
    {
      state: a2,
      ids: ag,
      set: as,
      select: ar,
      start: aq,
      stop: () => ap(_.USER, a1.off),
      toggle(aA) {
        return (l.emit(a0 + ":toggle", { chain: Number.isInteger(aA) ? aA : -1 }), a2.on);
      },
      update: ay,
      nextSlot: az,
      learned(aA) {
        return ai(Number.isInteger(aA) ? aA : a2.chain).map((aB) => aB.def.id);
      },
    }
  );
}
var Pn = Object.freeze([Object.freeze([88001, 88002, 88003])]);
function q(d, f) {
  for (let g of Pn)
    if (g.includes(d)) {
      for (let h = g.length - 1; h >= 0; h--) if (f(g[h])) return g[h];
    }
  return d;
}
function Tn(d, f) {
  let g = new Set();
  return d.map((h) => {
    if (!(h > 0) || !f(h)) return h;
    let i = q(h, f);
    return g.has(i) ? 0 : (g.add(i), i);
  });
}
function jt(d, f) {
  let g = [];
  for (let h = 0; h < 10; h++) {
    let i = d.bar[h];
    g.push(i && i.known ? i.known.def.id : 0);
  }
  for (let j = 0; j < 10; j++) g.push(f("padX" + j) | 0);
  return g;
}
var Dt = (d) => (e) => !!d.known(e),
  Gt = (d) => !!(d && d.bar && typeof d.known == "function" && typeof d.place == "function");
function se(d, f, g) {
  if (!Gt(d)) return 0;
  let h = jt(d, f),
    j = Tn(h, Dt(d)),
    k = 0;
  for (let l = 0; l < 10; l++) h[l] > 0 && j[l] === 0 && (d.clear(l + 1), k++);
  for (let m = 0; m < 10; m++) {
    let o = j[m] > 0 && j[m] !== h[m] ? d.known(j[m]) : null;
    o && !(o.slot >= 1 && o.slot <= 10) && (d.place(j[m], m + 1), k++);
  }
  for (let u = 0; u < 10; u++) j[10 + u] !== h[10 + u] && (g("padX" + u, j[10 + u]), k++);
  return k;
}
function fe(d, g, h, j, k) {
  if (!Gt(d)) return;
  let l = Dt(d),
    m = k > 0 ? q(k, l) : 0,
    w = (A) => m > 0 && A > 0 && l(A) && q(A, l) === m,
    x = jt(d, g),
    y = k > 0 ? d.known(k) : null;
  for (let A = 0; A < 20; A++)
    A === j ||
      !w(x[A]) ||
      (j < 10 && A < 10 && y && y.slot === A + 1) ||
      (A < 10 ? d.clear(A + 1) : h("padX" + (A - 10), 0));
  j >= 10 ? h("padX" + (j - 10), k) : k > 0 ? d.place(k, j + 1) : d.clear(j + 1);
}
function ue(d) {
  let e = new Set(d.map((f) => f.def.id));
  return d.filter((f) => q(f.def.id, (g) => e.has(g)) === f.def.id);
}
export {
  Cn as a,
  mt as b,
  qt as c,
  $t as d,
  Qt as e,
  Ln as f,
  Rn as g,
  tt as h,
  zn as i,
  jn as j,
  nt as k,
  Dn as l,
  Gn as m,
  Fn as n,
  Un as o,
  tn as p,
  nn as q,
  wn as r,
  Xn as s,
  Kn as t,
  cn as u,
  Bn as v,
  Hn as w,
  Yn as x,
  an as y,
  gt as z,
  Wn as A,
  Zn as B,
  pn as C,
  qn as D,
  $n as E,
  Qn as F,
  vn as G,
  te as H,
  ne as I,
  Z as J,
  z as K,
  rt as L,
  Mn as M,
  ie as N,
  se as O,
  fe as P,
  ue as Q,
};
