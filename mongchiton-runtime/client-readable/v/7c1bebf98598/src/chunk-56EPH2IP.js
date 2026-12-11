import { n as c, o as d } from "./chunk-L26IDQ3S.js";
var D = [
    { id: "joy", x: 217, y: 383, w: 190, h: 190, ax: "l" },
    { id: "auto", x: 20, y: 132, w: 60, h: 60, ax: "l" },
    { id: "tuchoi", x: 20, y: 214, w: 60, h: 67, ax: "l" },
    { id: "jump", x: 20, y: 296, w: 60, h: 60, ax: "l" },
    { id: "act", x: 444, y: 588, w: 60, h: 60, ax: "c" },
    { id: "sit", x: 522, y: 588, w: 60, h: 60, ax: "c" },
    { id: "buff", x: 920, y: 312, w: 50, h: 50, ax: "r", tat: 1 },
    { id: "pick", x: 1060, y: 242, w: 50, h: 50, ax: "r" },
    { id: "ride", x: 1130, y: 242, w: 50, h: 50, ax: "r" },
    { id: "lock", x: 953, y: 477, w: 50, h: 50, ax: "r", cum: 1 },
    { id: "kc", x: 1190, y: 297, w: 74, h: 74, ax: "r" },
    { id: "s0", x: 1112, y: 555, w: 106, h: 106, ax: "r", cum: 1, o10: 1 },
    { id: "s1", x: 1015, y: 635, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s2", x: 1015, y: 550, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s3", x: 1100, y: 465, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s4", x: 1185, y: 465, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s5", x: 930, y: 635, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s6", x: 930, y: 550, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s7", x: 1015, y: 465, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s8", x: 1100, y: 380, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s9", x: 1185, y: 380, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "tab", x: 1035, y: 392, w: 50, h: 50, ax: "r", cum: 1 },
    { id: "pk", x: 934, y: 467, w: 50, h: 50, ax: "r", tat: 1 },
    { id: "chain", x: 1100, y: 561, w: 106, h: 106, ax: "r", cum: 1, combo: 1 },
    { id: "spage", x: 1220, y: 545, w: 30, h: 30, ax: "r", cum: 1 },
    { id: "pkf", x: 824, y: 412, w: 74, h: 74, ax: "r", cum: 1 },
    { id: "m0", x: 365, y: 343, w: 50, h: 50, ax: "l" },
    { id: "m1", x: 409, y: 396, w: 50, h: 50, ax: "l" },
    { id: "m2", x: 422, y: 449, w: 50, h: 50, ax: "l" },
    { id: "m3", x: 413, y: 502, w: 50, h: 50, ax: "l" },
    { id: "m4", x: 375, y: 555, w: 50, h: 50, ax: "l" },
  ],
  mt = { x: 1200, y: 242, w: 50, h: 50 },
  N = { an: [], thuoc: [] },
  G = "vlcm_mhud_zeplin_v1",
  q = {
    joy: 5,
    auto: 5,
    jump: 6,
    buff: 5,
    ride: 5,
    pick: 5,
    lock: 6,
    kc: 6,
    tab: 6,
    pkf: 6,
    act: 5,
    sit: 5,
    s0: 6,
    s1: 6,
    s2: 6,
    s3: 6,
    s4: 6,
    s5: 6,
    s6: 6,
    s7: 6,
    s8: 6,
    s9: 6,
    chain: 6,
    spage: 6,
  },
  T = 1280,
  R = 720;
function Y(e, f, g, h) {
  let k = e.x + e.w / 2,
    l = e.y + e.h / 2,
    m = f.k / (g * h),
    p = e.ax === "r" ? (T - k) * m : e.ax === "c" ? (f.ex + k) * m : k * m;
  return { anchor: "b" + (e.ax === "r" ? "r" : "l"), x: Math.round(p), y: Math.round((R - l) * m) };
}
function tt(e, f, g, h) {
  if (!(e > 0 || f > 0)) return null;
  let k = ((Number(h) % 360) + 360) % 360,
    l = e > f ? "l" : f > e ? "r" : k === 90 ? "l" : k === 270 ? "r" : "";
  if (!l) return null;
  let m = Math.max(e, f),
    p = Math.round(et * g * 100) / 100;
  return { sl: p, sr: p, cam: l, D: (e === f ? nt : 1) * m, G: m };
}
var et = 10,
  nt = 0.8,
  ot = 4,
  Z = 85,
  it = 1;
function st(e, f, g, h) {
  let k = 0;
  f === g.cam && e.t < h / 2 + Z && e.b > h / 2 - Z && (k = g.D + ot);
  for (let l of [e.t, h - e.b])
    l < g.G &&
      (k = Math.max(
        k,
        g.G - Math.sqrt(Math.max(0, (g.G + it) ** 2 - (g.G - Math.max(0, l)) ** 2)),
      ));
  return Math.max(0, k - e.e);
}
var at = [
  {
    ben: "l",
    hud: [".mkh-nv", ".mkh-pk", ".mkh-nvu", ".mkh-i-tuoi"],
    pad: ["auto", "tuchoi", "jump"],
  },
  { ben: "l", pad: ["joy", "m0", "m1", "m2", "m3", "m4"] },
  { ben: "l", hud: [".mkh-info"] },
  { ben: "r", hud: [".mkh-bd", ".mkh-buff", ".mkh-sub", ".mkh-i-sub-mui"] },
  {
    ben: "r",
    hud: [".mkh-i-nguoi", ".mkh-i-luoi", ".mkh-bd-maintip"],
    pad: D.filter((e) => e.ax === "r").map((e) => e.id),
  },
  { ben: "r", hud: [".mkh-luoi"] },
];
function $(e, f) {
  return (f > e - ct && (K = f), K > 0 ? Math.min(e, K) : e);
}
var ct = 80,
  K = 0;
function rt(e) {
  let f = j ? getComputedStyle(j) : null,
    g = document.getElementById("ui"),
    h = g ? g.getBoundingClientRect() : { width: 0, height: 0 },
    k = window.visualViewport,
    l = screen.orientation;
  return [
    e.style.getPropertyValue("--vl-scale"),
    f ? f.paddingLeft + f.paddingRight + f.paddingBottom : "",
    l ? l.angle : window.orientation,
    h.width,
    h.height,
    k ? k.width + "x" + $(h.height, k.height) : "",
    e.classList.contains("vl-rot"),
  ].join("|");
}
var Q = null,
  j = null;
function dt(e, f) {
  j ||
    ((j = document.createElement("div")),
    (j.style.cssText =
      "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:0 env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)"),
    document.body.appendChild(j));
  let g = getComputedStyle(j),
    h = screen.orientation,
    k = h && Number.isFinite(h.angle) ? h.angle : window.orientation,
    l = e.classList.contains("vl-rot")
      ? null
      : tt(parseFloat(g.paddingLeft) || 0, parseFloat(g.paddingRight) || 0, f, k),
    m = e.style;
  return (
    l
      ? ((l.sb = parseFloat(g.paddingBottom) || 0),
        (l.S = Number.parseFloat(m.getPropertyValue("--vl-scale")) || 1),
        m.setProperty("--mkh-sl", l.sl + "px"),
        m.setProperty("--mkh-sr", l.sr + "px"),
        m.setProperty("--mkh-dx", (l.sl - l.sr) / 2 + "px"))
      : (m.removeProperty("--mkh-sl"), m.removeProperty("--mkh-sr"), m.removeProperty("--mkh-dx")),
    (Q = l),
    l
  );
}
function ut(g, l, p) {
  let r = new Map(),
    s = document.querySelector(".mk-frame.mkh"),
    x = document.getElementById("ui"),
    E = l.k;
  for (let I of at) {
    let L = s ? (I.hud || []).map((X) => s.querySelector(":scope > " + X)).filter(Boolean) : [],
      V = 0;
    if (g && x) {
      let { width: X, height: a0 } = x.getBoundingClientRect(),
        a1 = g.S,
        a2 = window.visualViewport,
        a3 = a2 ? Math.min(X, a2.width) : X,
        a4 = a2 ? $(a0, a2.height) : a0,
        a5 = l.y - l.ey * E,
        a6 = I.ben === "l" ? g.sl : g.sr,
        a7 = (a8, a9, aa) => {
          let ab = I.ben === "r" ? a8 - (X - a3) : a8;
          V = Math.max(V, st({ e: ab * a1, t: a9 * a1, b: aa * a1 }, I.ben, g, a4 * a1) / a1);
        };
      for (let a8 of L)
        for (let a9 of a8.style.width
          ? [a8]
          : a8.classList.contains("mkh-luoi")
            ? [...a8.children]
            : []) {
          let aa = a9.style,
            ab = parseFloat(aa.width),
            ac = parseFloat(aa.height),
            ad = parseFloat(I.ben === "r" ? aa.right : aa.left);
          if (!(ab > 0 && ac > 0) || !Number.isFinite(ad) || aa.left.includes("calc")) continue;
          let ae =
            aa.bottom !== "" ? a0 - (parseFloat(aa.bottom) + ac) * E : a5 + parseFloat(aa.top) * E;
          a7(a6 + ad * E, ae, ae + ac * E);
        }
      for (let af of I.pad || []) {
        let ag = p(af);
        if (!ag) continue;
        let ah = a0 - g.sb - (R - ag.y - ag.h) * E;
        a7(a6 + (I.ben === "r" ? T - ag.x - ag.w : ag.x) * E, ah - ag.h * E, ah);
      }
    }
    let W = (Math.round((V / E) * 100) / 100) * (I.ben === "r" ? -1 : 1);
    for (let ai of L)
      W
        ? (ai.style.setProperty("--mkh-doi", W + "px"), (ai.dataset.mkhDoi = String(W)))
        : (ai.style.removeProperty("--mkh-doi"), delete ai.dataset.mkhDoi);
    for (let aj of I.pad || []) r.set(aj, W);
  }
  return r;
}
function lt(e, f, g, h, k) {
  let l = (h * k) / g.k,
    m = R - e.y * l,
    p;
  return (
    e.anchor[1] === "r" ? (p = T - e.x * l) : (p = f.ax === "c" ? e.x * l - g.ex : e.x * l),
    { x: Math.round(p - f.w / 2), y: Math.round(m - f.h / 2) }
  );
}
function ft(l) {
  let { pad: r, html: x, ctx: E } = l;
  if (!r) return null;
  let I = (() => {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    })(),
    L = new Map(D.map((ah) => [ah.id, ah])),
    V = [{}, {}, {}];
  try {
    let ah = I && JSON.parse(I.getItem(G) || "null");
    if (Array.isArray(ah) && ah.length === 3) {
      V = ah.map((ai) => (ai && typeof ai == "object" ? ai : {}));
      for (let ai of V)
        for (let [aj, ak] of Object.entries(q))
          ai[aj] && ai[aj].v !== ak && (delete ai[aj].x, delete ai[aj].y);
    }
  } catch {}
  let W = () => Math.max(0, Math.min(2, r.opt("padPreset") | 0)),
    X = !1,
    a0 = !1,
    a1 = !1,
    a2 = !1,
    a3 = null,
    a4 = new Set(),
    a5 = "",
    a6 = (al) => {
      let am = r.ctl[al];
      return !!am && !am.el.classList.contains("is-empty") && !am.el.classList.contains("is-out");
    };
  function a7() {
    let al = getComputedStyle(x),
      am = parseFloat(al.getPropertyValue("--vl-fit")) || 1;
    return {
      u: 1 / ((E.mobile && typeof E.mobile.scale == "function" ? E.mobile.scale() : 1) || 1),
      fit: am,
    };
  }
  let a8 = new Map();
  function a9() {
    let al = ag(),
      { u: am, fit: an } = a7(),
      ao = {},
      ap = V[W()],
      aq = !a2,
      ar = N.thuoc.filter((av) => !aq || a6(av));
    ((a5 = N.thuoc.map(a6).join()), (a4 = new Set()));
    let as = new Set(),
      au = (av) => {
        let aw = ap[av.id] || {},
          ax = {
            ...av,
            x: Number.isFinite(aw.x) ? aw.x : av.x,
            y: Number.isFinite(aw.y) ? aw.y : av.y,
          };
        if (!aq) return ax;
        let ay = ar.indexOf(av.id);
        return (
          N.thuoc.includes(av.id)
            ? (a4.add(av.id), ay < 0 && as.add(av.id))
            : a1 && N.an.includes(av.id) && (a4.add(av.id), as.add(av.id)),
          ax
        );
      };
    a8 = ut(Q, al, (av) => au(L.get(av)));
    for (let av of D) {
      let aw = ap[av.id] || {},
        ax = au(av);
      ax.x += a8.get(av.id) || 0;
      let ay = Y(ax, al, am, an),
        az =
          (av.cum && X) ||
          as.has(av.id) ||
          !!av.tat ||
          (av.o10 && a0 && !a2) ||
          (av.combo && !a0 && !a2);
      ao[av.id] = {
        ...ay,
        scale: Number.isFinite(aw.scale) ? aw.scale : 1,
        alpha: Number.isFinite(aw.alpha) ? aw.alpha : 1,
        on: !az && aw.on !== !1,
      };
    }
    ((a3 = { ctl: ao, joy: !0, dups: [] }), r.usePage(a3));
    for (let aA of D) {
      let aB = r.ctl[aA.id];
      aB &&
        (a8.get(aA.id)
          ? (aB.el.dataset.mkhDoi = String(a8.get(aA.id)))
          : delete aB.el.dataset.mkhDoi);
    }
    aa();
  }
  function aa() {
    for (let al of D) {
      let am = r.ctl[al.id];
      if (!am) continue;
      let an = a3 && a3.ctl[al.id];
      (am.el.style.setProperty("--mz", String(al.w * (an ? an.scale : 1))),
        am.el.classList.add("mkh-dk", "mkh-dk-" + al.id),
        /^s[0-9]$/.test(al.id) && (am.el.dataset.mkhSo = String((Number(al.id[1]) + 1) % 10)));
    }
  }
  function ab() {
    if (!a3) return !1;
    let al = ag(),
      { u: am, fit: an } = a7(),
      ao = {};
    for (let ap of D) {
      let aq = a3.ctl[ap.id];
      if (!aq) continue;
      if (a4.has(ap.id)) {
        V[W()][ap.id] && (ao[ap.id] = V[W()][ap.id]);
        continue;
      }
      let ar = lt(aq, ap, al, am, an);
      ((ar.x -= a8.get(ap.id) || 0),
        (ao[ap.id] = {
          x: ar.x,
          y: ar.y,
          scale: aq.scale,
          alpha: aq.alpha,
          on: ap.cum && X ? (V[W()][ap.id] || {}).on !== !1 : aq.on !== !1,
        }),
        q[ap.id] && (ao[ap.id].v = q[ap.id]),
        (N.thuoc.includes(ap.id) || N.an.includes(ap.id) || ap.id === "act" || ap.id === "sit") &&
          Math.abs(ar.x - ap.x) <= 2 &&
          Math.abs(ar.y - ap.y) <= 2 &&
          (delete ao[ap.id].x, delete ao[ap.id].y));
    }
    V[W()] = ao;
    try {
      I && I.setItem(G, JSON.stringify(V));
    } catch {}
    return (aa(), !0);
  }
  r.setPageHooks({
    save: ab,
    reset() {
      ((V[W()] = {}), ac(), a9());
    },
  });
  function ac() {
    try {
      I && I.setItem(G, JSON.stringify(V));
    } catch {}
  }
  (E.bus.on("settings:changed", (al) => {
    (al && al.key === "padPreset" && a9(),
      al && al.key === "padPage" && (r.opt("padPage") | 0) !== 0 && r.setOpt("padPage", 0));
  }),
    (r.opt("padPage") | 0) !== 0 && r.setOpt("padPage", 0),
    E.bus.on("pad:chuyen-cum", () => {
      ((a0 = !a0),
        !a0 && E.game && E.game.pkChain && E.game.pkChain.state.on && E.game.pkChain.stop(),
        a9());
    }));
  let ad = 0;
  (E.bus.on("pad:editing", (al) => {
    let am = a2;
    ((a2 = !!(al && al.on)),
      a2 !== am && (a1 || a5.includes("false")) && a9(),
      clearInterval(ad),
      al && al.on ? (ad = setInterval(aa, 300)) : aa());
  }),
    E.mobile &&
      typeof E.mobile.onChange == "function" &&
      E.mobile.onChange(() => requestAnimationFrame(a9)),
    d(() => a9()));
  let ae = "",
    af = () =>
      requestAnimationFrame(() => {
        let al = rt(x);
        al !== ae && ((ae = al), a9());
      });
  if (
    (window.addEventListener("orientationchange", af),
    window.addEventListener("resize", af),
    window.visualViewport && window.visualViewport.addEventListener("resize", af),
    screen.orientation &&
      typeof screen.orientation.addEventListener == "function" &&
      screen.orientation.addEventListener("change", af),
    typeof MutationObserver == "function" &&
      new MutationObserver(af).observe(x, { attributes: !0, attributeFilter: ["style", "class"] }),
    r.setMenu(l.menu),
    typeof MutationObserver == "function")
  ) {
    let al = new MutationObserver(() => {
      N.thuoc.map(a6).join() !== a5 && a9();
    });
    for (let am of N.thuoc)
      r.ctl[am] && al.observe(r.ctl[am].el, { attributes: !0, attributeFilter: ["class"] });
  }
  return (
    a9(),
    {
      dung: a9,
      get luoi() {
        return X;
      },
      datLuoi(an) {
        ((X = !!an), l.onLuoi(X), a9());
      },
      get gap() {
        return a1;
      },
      datGap(an) {
        a1 !== !!an && ((a1 = !!an), a9());
      },
    }
  );
  function ag() {
    let an = c(),
      ao = dt(x, an.k);
    if (!ao) return an;
    let ap = document.getElementById("ui"),
      aq = ap ? ap.getBoundingClientRect().width : window.innerWidth;
    return { ...an, ex: Math.round((((aq - ao.sl - ao.sr) / an.k - T) / 2) * 100) / 100 };
  }
}
export { D as a, mt as b, ft as c };
