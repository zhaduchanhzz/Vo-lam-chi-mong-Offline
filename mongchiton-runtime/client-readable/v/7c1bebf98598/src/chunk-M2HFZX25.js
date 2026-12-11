var L = null,
  dt = new WeakMap(),
  F = new WeakMap(),
  J = new WeakSet(),
  K = null,
  C = null;
function At(c) {
  C = c;
}
function de() {
  let c = (L && L.clientWidth) || (typeof window < "u" && window.innerWidth) || 0,
    d = (L && L.clientHeight) || (typeof window < "u" && window.innerHeight) || 0;
  return { w: c, h: d };
}
function at(c) {
  let d = String(c || "").trim();
  return d.length >= 2 && (d[0] === "\x22" || d[0] === "\x27") && d[d.length - 1] === d[0]
    ? d.slice(1, -1)
    : d;
}
function N(d) {
  let g = d.dataset || {},
    h = g.place || "",
    p = g.placePair || "",
    v = 0,
    w = 0,
    x = !1,
    y = 0,
    B = 0,
    E = typeof getComputedStyle == "function" ? getComputedStyle(d) : null;
  return (
    E &&
      typeof E.getPropertyValue == "function" &&
      ((h = h || at(E.getPropertyValue("--vl-place"))),
      (p = p || at(E.getPropertyValue("--vl-pair"))),
      (v = Number.parseFloat(E.getPropertyValue("--vl-place-dx")) || 0),
      (w = Number.parseFloat(E.getPropertyValue("--vl-place-dy")) || 0),
      (x = at(E.getPropertyValue("--vl-place-reopen")) === "center"),
      (y = Number.parseFloat(E.getPropertyValue("--vl-pair-gap")) || 0),
      (B = Number.parseFloat(E.getPropertyValue("--vl-place-grow")) || 0)),
    { mode: h || "center", dx: v, dy: w, pair: p, recenter: x, gap: y, grow: B }
  );
}
function lt(c, d, g, h, l, p = l, u = 0) {
  return c === "pair-left"
    ? { x: d / 2 - u / 2 - h, y: g / 2 - l / 2 }
    : c === "pair-right"
      ? { x: d / 2 + u / 2, y: g / 2 - p / 2 }
      : { x: d / 2 - h / 2, y: g / 2 - l / 2 };
}
function H(d, g, h, p, u, v, w = !1) {
  let x = Math.max(0, h - u),
    y = Math.max(0, w ? p - 34 : p - v);
  return { x: Math.min(Math.max(d, 0), x), y: Math.min(Math.max(g, 0), y) };
}
function pe(d, g, h, l, p, u) {
  let v = Math.min(d + p, h) - Math.max(d, 0),
    w = Math.min(g + u, l) - Math.max(g, 0);
  return v >= 50 && w >= 50;
}
function ut(c, d, g, h, l = 0) {
  if (!(g > 0 && h > 0 && c > 0 && d > 0)) return 1;
  let p = Math.min((c - 4) / g, (d - 4) / h);
  if (g <= c && h <= d) {
    let u = Math.min(l, (c * 0.9) / g, (d * 0.82) / h);
    return u > 1 ? Math.floor(u * 1000) / 1000 : 1;
  }
  return Math.max(0.6, Math.floor(p * 1000) / 1000);
}
function Y(c) {
  return dt.get(c) || 1;
}
function mt(c) {
  return c !== 1 ? "scale(" + c + ")" : "none";
}
function j(c, d, g, h = 1) {
  let l = c.style;
  ((l.left = Math.round(d) + "px"),
    (l.top = Math.round(g) + "px"),
    (l.right = "auto"),
    (l.bottom = "auto"),
    (l.margin = "0"),
    (l.transform = mt(h)),
    (l.transformOrigin = h !== 1 ? "0 0" : ""),
    h !== 1 ? dt.set(c, h) : dt.delete(c));
  let p = F.get(c) || { left: "", top: "", moved: !1, w: 0, h: 0 };
  return (
    (p.left = l.left),
    (p.top = l.top),
    (p.w = c.offsetWidth || 0),
    (p.h = c.offsetHeight || 0),
    F.set(c, p),
    p
  );
}
function Vt(c, d, g) {
  let h = c.style;
  ((h.left = Math.round(d) + "px"), (h.top = Math.round(g) + "px"));
  let i = F.get(c);
  i && ((i.left = h.left), (i.top = h.top));
}
function pt(c, d) {
  return (
    (c.style.left !== d.left || c.style.top !== d.top) &&
      ((d.moved = !0), (d.left = c.style.left), (d.top = c.style.top)),
    d.moved
  );
}
function Q(c) {
  return c.parentNode === L && !c.classList.contains("hidden") && c.style.display !== "none";
}
function me(c, d) {
  if (typeof c.matches != "function") return null;
  for (let g of d) {
    if (g === c || !Q(g)) continue;
    let h = N(g);
    if (h.mode === "pair-left" && h.pair && c.matches(h.pair)) return g;
  }
  return null;
}
function he(c) {
  if (!c.pair || !L || typeof L.querySelector != "function") return null;
  let d = null;
  try {
    d = L.querySelector(":scope > " + c.pair);
  } catch {
    d = null;
  }
  return d && Q(d) ? d : null;
}
function ht(E, G, a0) {
  if (!L || J.has(E) || (C !== null && C(E))) return;
  let { w: a1, h: a2 } = de();
  if (!(a1 > 0 && a2 > 0)) return;
  let a3 = N(E);
  if (a3.mode === "none") return;
  let a4 = F.get(E);
  if (!a4 && E.style.left && E.style.top) {
    J.add(E);
    return;
  }
  let a5 = E.offsetWidth || 0,
    a6 = E.offsetHeight || 0,
    a7 = C === null ? ut(a1, a2, a5, a6, a3.grow) : 1,
    a8 = a5 * a7,
    a9 = a6 * a7,
    aa = a3.mode !== "pair-left" ? me(E, G) : null;
  if (a4) {
    let ah = pt(E, a4),
      ai = Number.parseFloat(E.style.left) || 0,
      aj = Number.parseFloat(E.style.top) || 0,
      ak = !1;
    if (
      (a0 === "show"
        ? (ak =
            !(a3.mode === "pair-left" || aa !== null) &&
            !a3.recenter &&
            pe(ai, aj, a1, a2, a8, a9) &&
            (ah || (a4.w === a8 && a4.h === a9)))
        : a0 === "resize"
          ? (ak = ah && !1)
          : (ak = ah),
      ak)
    ) {
      let al = H(ai, aj, a1, a2, a8, a9, ah);
      (al.x !== ai || al.y !== aj || Y(E) !== a7) && (j(E, al.x, al.y, a7).moved = ah);
      return;
    }
  }
  let ab = a3.mode === "pair-left" ? "pair-left" : "center",
    ac = a9,
    ad = a3.mode === "pair-left" ? a3.gap : 0;
  aa && ((ab = "pair-right"), (ac = (aa.offsetHeight || 0) * Y(aa) || a9), (ad = N(aa).gap));
  let af = lt(ab, a1, a2, a8, a9, ac, ad),
    ag = H(af.x + a3.dx, af.y + a3.dy, a1, a2, a8, a9);
  if (
    ((a4 = j(E, ag.x, ag.y, a7)),
    (a4.moved = !1),
    (E.offsetWidth || 0) !== a5 || (E.offsetHeight || 0) !== a6)
  ) {
    let am = C === null ? ut(a1, a2, E.offsetWidth || 0, E.offsetHeight || 0, a3.grow) : 1,
      ao = (E.offsetWidth || 0) * am,
      ap = (E.offsetHeight || 0) * am,
      aq = lt(ab, a1, a2, ao, ap, aa ? ac : ap, ad),
      ar = H(aq.x + a3.dx, aq.y + a3.dy, a1, a2, ao, ap);
    j(E, ar.x, ar.y, am).moved = !1;
  }
  if (a3.mode === "pair-left" && a0 !== "size") {
    let as = he(a3);
    if (as && !J.has(as) && N(as).mode !== "none") {
      let au = C === null ? ut(a1, a2, as.offsetWidth || 0, as.offsetHeight || 0, N(as).grow) : 1,
        av = (as.offsetWidth || 0) * au,
        aw = (as.offsetHeight || 0) * au,
        ax = lt("pair-right", a1, a2, av, aw, (E.offsetHeight || 0) * Y(E) || a9, a3.gap),
        ay = H(ax.x, ax.y, a1, a2, av, aw),
        az = F.get(as);
      (a0 === "resize" && az && pt(as, az), (j(as, ay.x, ay.y, au).moved = !1));
    }
  }
}
function gt(c, d) {
  L && (ht(c, d, "show"), K && !J.has(c) && K.observe(c));
}
function wt(c) {
  K && K.unobserve(c);
}
function ge(c) {
  for (let d of c) Q(d) && ht(d, c, "resize");
}
function Dt(c, d) {
  if (((L = c), typeof ResizeObserver == "function")) {
    let g = new Set(),
      h = () => {
        let l = d();
        for (let p of g) {
          let u = F.get(p);
          u &&
            Q(p) &&
            !pt(p, u) &&
            (u.w !== p.offsetWidth || u.h !== p.offsetHeight) &&
            ht(p, l, "size");
        }
        g.clear();
      };
    K = new ResizeObserver((l) => {
      g.size === 0 && requestAnimationFrame(h);
      for (let p of l) g.add(p.target);
    });
  }
  typeof window < "u" &&
    typeof window.addEventListener == "function" &&
    window.addEventListener("resize", () => ge(d()));
}
var we = 1.6,
  ye = 1.3,
  Ze = 2.2,
  St = 0.5,
  I = 4,
  xe = 26,
  ve = 19,
  Ut = 640,
  be = 8;
function kt(d) {
  let g = Math.max(1, d.w),
    h = Math.max(1, d.h),
    l = Math.min(d.availW / g, d.availH / h),
    p = (d.dip || we) / (d.scale > 0 ? d.scale : 1),
    u = d.max > 0 ? d.max : 1 / 0,
    v = Math.max(St, Math.min(l, p, u)),
    w = Math.floor(v * Math.max(1, d.textK || 1) * 1000) / 1000;
  return { k: w, base: v, fit: l, over: g * w > d.availW + 0.5 || h * w > d.availH + 0.5 };
}
function qt(c, d, g, h = "start") {
  if (g <= d) {
    let p = c + (d - g) / 2;
    return { at: p, lo: p, hi: p };
  }
  let l = c + d - g;
  return { at: h === "end" ? l : c, lo: l, hi: c };
}
function nt(c, d) {
  return Math.min(d.hi, Math.max(d.lo, c));
}
var W = !1,
  k = null,
  S = null,
  U = null,
  xt = 1,
  A = new Set(),
  Xt = [],
  vt = new WeakMap(),
  tt = null,
  et = null,
  bt = 0,
  Mt = "";
function Me(c) {
  return c.parentNode === k && !c.classList.contains("hidden") && c.style.display !== "none";
}
function zt(c) {
  let d = String(c || "").trim();
  return d.length >= 2 && (d[0] === "\x22" || d[0] === "\x27") && d[d.length - 1] === d[0]
    ? d.slice(1, -1)
    : d;
}
function ot(c) {
  let d = getComputedStyle(c),
    g = zt(d.getPropertyValue("--vl-mw"));
  g !== "fit" && g !== "float" && g !== "none" && (g = N(c).mode === "none" ? "none" : "fit");
  let h = Number.parseFloat(d.getPropertyValue("--vl-mw-max")) || 0;
  return { mode: g, max: h, hit: zt(d.getPropertyValue("--vl-mw-hit")) };
}
var Nt = 0;
function V() {
  if (Nt > 0) return Nt;
  let c = Number.parseFloat(S ? S.style.getPropertyValue("--vl-scale") : "");
  return c > 0 ? c : 1;
}
function rt() {
  let c = Number.parseFloat(S ? S.style.getPropertyValue("--vl-text-k") : "");
  return c >= 1 ? Math.min(c, 1.5) : 1;
}
function Lt() {
  let c = k.clientWidth || window.innerWidth,
    d = k.clientHeight || window.innerHeight,
    g = 0,
    h = 0;
  if (U) {
    let i = getComputedStyle(U);
    ((g = Number.parseFloat(i.paddingLeft) || 0), (h = Number.parseFloat(i.paddingTop) || 0));
  }
  return { x: g + I, y: h + I, w: Math.max(50, c - 2 * (g + I)), h: Math.max(50, d - h - 2 * I) };
}
function Ne(c, d) {
  let g = N(c);
  if (g.mode === "pair-left" && g.pair) {
    for (let h of d) if (h !== c && h.matches(g.pair)) return [c, h];
    return null;
  }
  for (let i of [...d].reverse()) {
    if (i === c) continue;
    let l = N(i);
    if (l.mode === "pair-left" && l.pair && c.matches(l.pair)) return [i, c];
  }
  return null;
}
function Zt(d, g, h, p) {
  let u = d.style,
    v = Math.round(g) + "px",
    w = Math.round(h) + "px";
  (u.left !== v && (u.left = v),
    u.top !== w && (u.top = w),
    (u.right = "auto"),
    (u.bottom = "auto"),
    u.setProperty("margin", "0px", "important"),
    (u.transform = "none"),
    (u.transformOrigin = "0 0"));
  let x = String(p);
  if (u.scale !== x) {
    ((u.scale = x), u.setProperty("--vl-mw-k", x));
    let y = Math.min(1.8, Math.max(1, xe / (ve * p * V())));
    u.setProperty("--vl-mw-close", String(Math.round(y * 100) / 100));
  }
}
function Et(c, d) {
  for (let h of c.querySelectorAll(D)) (h.classList.add("vl-mw-close"), Bt(h));
  if (!d) return;
  let g = [];
  try {
    g = c.querySelectorAll(d);
  } catch {
    return;
  }
  for (let i of g) Bt(i);
}
function Bt(c) {
  c.classList.contains("vl-mw-hit") ||
    (c.classList.add("vl-mw-hit"),
    getComputedStyle(c).position === "static" && c.classList.add("vl-mw-rel"));
}
function Se(c) {
  c.classList.remove("vl-mw-on", "vl-mw-back");
}
function $t() {
  if (!W || !k) return;
  ((bt = 0),
    (xt = rt()),
    S.classList.toggle("vl-mw-compact", (k.clientHeight || window.innerHeight) <= Ut));
  let e = Math.round(1000 / V()) / 1000 + "px";
  S.style.getPropertyValue("--vl-mw-u") !== e && S.style.setProperty("--vl-mw-u", e);
  let a0 = Yt().filter((a8) => Me(a8)),
    a1 = new Map(),
    a2 = [];
  for (let a8 of a0) {
    let a9 = ot(a8);
    if (a9.mode === "none") {
      (Se(a8), (a8.style.scale = ""));
      continue;
    }
    (a1.set(a8, a9), a2.push(a8));
  }
  let a3 = new Set(),
    a4 = [];
  for (let aa = a2.length - 1; aa >= 0; aa--) {
    let ab = a2[aa];
    if (a3.has(ab)) continue;
    let ac = Ne(ab, a2) || [ab];
    for (let ad of ac) a3.add(ad);
    if ((a4.push(ac), a1.get(ab).mode !== "float")) break;
  }
  for (let af of a2) (af.classList.add("vl-mw-on"), af.classList.toggle("vl-mw-back", !a3.has(af)));
  A = a3;
  let a5 = Lt(),
    a6 = V(),
    a7 = [];
  for (let ag of a4.reverse()) {
    let ah = ag.map((ax) => ax.offsetWidth || 0),
      ai = ag.map((ax) => ax.offsetHeight || 0),
      aj = ah.reduce((ax, ay) => ax + ay, 0),
      ak = Math.max(...ai);
    if (!(aj > 0 && ak > 0)) continue;
    let al = 0;
    for (let ax of ag) {
      let ay = a1.get(ax).max;
      ay > 0 && (al = al > 0 ? Math.min(al, ay) : ay);
    }
    let am = kt({ availW: a5.w, availH: a5.h, w: aj, h: ak, scale: a6, textK: xt, max: al }),
      ao = am.k,
      ap = qt(a5.x, a5.w, aj * ao, "end"),
      aq = qt(a5.y, a5.h, ak * ao, "start"),
      ar = ag[0],
      as = ap.at,
      au = aq.at,
      av = vt.get(ar);
    av && am.over ? ((as = nt(av.x, ap)), (au = nt(av.y, aq))) : vt.delete(ar);
    let aw = { els: ag, k: ao, x: ap, y: aq, px: as, py: au, widths: ah, over: am.over };
    (a7.push(aw), jt(aw));
    for (let az of ag) Et(az, a1.get(az).hit);
  }
  ((Xt = a7), Le());
}
function jt(c) {
  let d = c.px;
  for (let g = 0; g < c.els.length; g++) (Zt(c.els[g], d, c.py, c.k), (d += c.widths[g] * c.k));
}
function ke(c) {
  return Xt.find((d) => d.els.includes(c)) || null;
}
function Le() {
  let c = [...A].map((d) => d.className).join("|");
  if (c !== Mt) {
    if (((Mt = c), tt)) {
      tt.disconnect();
      for (let d of A) tt.observe(d);
    }
    if (et) {
      et.disconnect();
      for (let g of A) et.observe(g, { childList: !0, subtree: !0 });
    }
  }
}
function yt() {
  !W || bt || (bt = requestAnimationFrame(() => $t()));
}
function $e(c) {
  return c ? (W ? c.classList.contains("vl-mw-back") : Kt(c)) : !1;
}
function Ot() {
  return W;
}
function je(p, v = null, x = {}) {
  if (!W || !k || !p) return;
  let B = (Array.isArray(p) ? p : [p]).filter((a5) => a5 && (a5.offsetWidth || 0) > 0);
  if (B.length === 0) return;
  let E = B.map((a5) => a5.offsetWidth || 0),
    G = E.reduce((a5, a6) => a5 + a6, 0),
    M = Math.max(...B.map((a5) => a5.offsetHeight || 0)),
    P = Lt(),
    R = kt({ availW: P.w, availH: P.h, w: G, h: M, scale: V(), textK: rt(), dip: x.dip || ye }),
    a0 = Math.max(St, Math.floor(Math.min(Math.max(1, R.k), R.fit) * 1000) / 1000),
    a1 = G * a0,
    a2 = M * a0,
    a3,
    a4;
  (v
    ? ((a3 = v.right + I + a1 <= P.x + P.w ? v.right + I : v.left - I - a1), (a4 = v.top))
    : ((a3 = Number.parseFloat(B[0].style.left) || 0),
      (a4 = Number.parseFloat(B[0].style.top) || 0)),
    (a3 = Math.min(Math.max(a3, P.x), P.x + P.w - a1)),
    (a4 = Math.min(Math.max(a4, P.y), P.y + P.h - a2)));
  for (let a5 = 0; a5 < B.length; a5++) {
    let a6 = B[a5].style;
    ((a6.transformOrigin = "0 0"),
      (a6.scale = String(a0)),
      (a6.left = Math.round(a3) + "px"),
      (a6.top = Math.round(a4) + "px"),
      (a3 += E[a5] * a0));
  }
}
function Je(c) {
  if (!W || !k || !c) return;
  let d = c.style ? c.style.left : void 0;
  (d === "" || (typeof d == "string" && d.endsWith("%"))) && (c.style.left = "0px");
  let g = c.offsetWidth || 0,
    h = c.offsetHeight || 0;
  if (!(g > 0 && h > 0)) return;
  let l = Lt(),
    p = kt({ availW: l.w, availH: l.h, w: g, h: h, scale: V(), textK: rt() }),
    u = Math.max(St, Math.floor(Math.min(p.k, p.fit) * 1000) / 1000);
  (Zt(c, l.x + (l.w - g * u) / 2, l.y + (l.h - h * u) / 2, u), Et(c, ot(c).hit));
}
var Ee = new Set(["BUTTON", "INPUT", "TEXTAREA", "SELECT", "A", "LABEL", "OPTION"]),
  Oe = new Set(["button", "checkbox", "radio", "tab", "slider", "link", "menuitem"]),
  We = new Set(["pointer", "grab", "grabbing"]);
function Ie(c) {
  let d = c;
  for (; d && d.parentNode !== k;) d = d.parentNode;
  return d && d.nodeType === 1 ? d : null;
}
function Te(c, d) {
  let g = "pan";
  for (let h = c; h && h !== d && h.nodeType === 1; h = h.parentNode) {
    if (h.classList.contains("vl-swipe")) return { kind: "control", scroller: null };
    let i = getComputedStyle(h);
    if (g === "pan") {
      if (Ee.has(h.tagName) || Oe.has(h.getAttribute("role")) || We.has(i.cursor)) g = "control";
      else {
        if (i.cursor === "move") return { kind: "head", scroller: null };
      }
    }
    if ((i.overflowY === "auto" || i.overflowY === "scroll") && h.scrollHeight > h.clientHeight + 1)
      return { kind: g, scroller: h };
  }
  return { kind: g, scroller: null };
}
function Pe() {
  let c = null,
    d = 0;
  k.addEventListener(
    "pointerdown",
    (p) => {
      if (!W || (p.button !== void 0 && p.button > 0)) return;
      let u = Ie(p.target);
      if (!u || !A.has(u)) return;
      let v = Te(p.target, u);
      v.kind === "head" && p.stopPropagation();
      let w = ke(u),
        x = v.scroller && p.pointerType !== "touch" ? v.scroller : null;
      (!x && !(w && w.over && !v.scroller && v.kind !== "control")) ||
        (c = {
          id: p.pointerId,
          x0: p.clientX,
          y0: p.clientY,
          moved: !1,
          g: w,
          scroller: x,
          px: w ? w.px : 0,
          py: w ? w.py : 0,
          top: x ? x.scrollTop : 0,
          k: w ? w.k : 1,
        });
    },
    !0,
  );
  let g = (l) => {
      if (!c || l.pointerId !== c.id) return;
      let p = l.clientX - c.x0,
        u = l.clientY - c.y0;
      if (!c.moved && Math.hypot(p, u) < be) return;
      if (((c.moved = !0), c.scroller)) {
        c.scroller.scrollTop = c.top - u / c.k;
        return;
      }
      let v = c.g;
      ((v.px = nt(c.px + p, v.x)),
        (v.py = nt(c.py + u, v.y)),
        vt.set(v.els[0], { x: v.px, y: v.py }),
        jt(v));
    },
    h = (i) => {
      !c || i.pointerId !== c.id || (c.moved && (d = performance.now() + 400), (c = null));
    };
  (document.addEventListener("pointermove", g),
    document.addEventListener("pointerup", h),
    document.addEventListener("pointercancel", h),
    k.addEventListener(
      "click",
      (i) => {
        performance.now() < d && ((d = 0), i.stopPropagation(), i.preventDefault());
      },
      !0,
    ));
}
function Qe(c) {
  if (
    typeof document > "u" ||
    !document.documentElement ||
    !document.documentElement.classList.contains("vl-touch")
  )
    return !1;
  try {
    let d = new URLSearchParams(window.location.search);
    if (d.get("mw") === "0") return !1;
    let g = Number.parseFloat(d.get("vlscale") || "");
    Nt = g >= 0.3 && g <= 1 ? g : 0;
  } catch {}
  if (
    ((W = !0),
    (k = c),
    (S = document.documentElement),
    S.classList.add("vl-mw"),
    S.classList.toggle("vl-mw-compact", (k.clientHeight || window.innerHeight) <= Ut),
    S.style.setProperty("--vl-mw-u", Math.round(1000 / V()) / 1000 + "px"),
    (U = document.createElement("div")),
    (U.className = "vl-mw-probe"),
    document.body.append(U),
    At((h) => h.classList.contains("vl-mw-on") || ot(h).mode !== "none"),
    Gt(() => $t()),
    window.addEventListener("resize", yt),
    typeof MutationObserver == "function")
  ) {
    new MutationObserver(() => {
      (rt() !== xt && (Mt = ""), yt());
    }).observe(S, { attributes: !0, attributeFilter: ["style", "class"] });
    let h = 0;
    et = new MutationObserver(() => {
      h ||
        (h = requestAnimationFrame(() => {
          h = 0;
          for (let i of A) Et(i, ot(i).hit);
        }));
    });
  }
  return (typeof ResizeObserver == "function" && (tt = new ResizeObserver(() => yt())), Pe(), !0);
}
var _e = 34,
  Jt = 'button, input, textarea, select, a, label, [contenteditable="true"], .vsb, [data-nodrag]';
function Qt(c) {
  if (c.drag === "off" || (c.mode === "none" && c.drag !== "on")) return !1;
  let d = c.band > 0 ? c.band : _e;
  return (
    !c.blocked && c.offsetY >= 0 && c.offsetY < d && c.cursor !== "move" && c.cursor !== "pointer"
  );
}
function Re(c, d) {
  return c || d === "on";
}
function Ce(c, d) {
  let g = (l) => {
      let p = d;
      for (; p && p.parentNode !== l;) p = p.parentNode;
      return p || null;
    },
    h = g(c);
  return h && h.classList && h.classList.contains("vl-pop-veil") ? g(h) : h;
}
function Wt(c) {
  let d = typeof getComputedStyle == "function" ? getComputedStyle(c) : null;
  return !d || typeof d.getPropertyValue != "function"
    ? { drag: "", band: 0 }
    : {
        drag: String(d.getPropertyValue("--vl-drag") || "").trim(),
        band: Number.parseFloat(d.getPropertyValue("--vl-drag-band")) || 0,
      };
}
function te(d, g, h) {
  if (
    !h ||
    typeof h.clientY != "number" ||
    (h.button !== void 0 && h.button !== 0) ||
    h.pointerType === "touch" ||
    Ot() ||
    typeof getComputedStyle != "function" ||
    typeof g.getBoundingClientRect != "function"
  )
    return !1;
  let l = h.target;
  if (!l || l.nodeType !== 1 || (l.closest && l.closest(Jt))) return !1;
  for (let v = l; v && v !== d && v.nodeType === 1; v = v.parentNode) {
    let w = getComputedStyle(v).cursor;
    if (w === "move") return !0;
    if (w === "pointer") return !1;
    if (v === g) break;
  }
  let p = g.getBoundingClientRect(),
    u = g.offsetWidth > 0 ? p.width / g.offsetWidth : 1;
  return Qt({
    ...Wt(g),
    mode: N(g).mode,
    offsetY: ((h.clientY || 0) - p.top) / (u || 1),
    cursor: getComputedStyle(l).cursor,
    blocked: !1,
  });
}
function ee(c, d) {
  if (!c || typeof c.addEventListener != "function" || typeof window > "u") return;
  let g = null;
  (c.addEventListener("pointerdown", (p) => {
    let v = p.target;
    if (p.button !== 0 || p.pointerType === "touch" || Ot() || (v && v.closest && v.closest(Jt)))
      return;
    let w = Ce(c, p.target);
    if (!w || !Re(w.parentNode === c && d(w), Wt(w).drag)) return;
    let x = w.getBoundingClientRect(),
      y = w.offsetWidth > 0 ? x.width / w.offsetWidth : 1,
      B = Y(w);
    if (
      !Qt({
        ...Wt(w),
        mode: N(w).mode,
        offsetY: (p.clientY - x.top) / (y || 1),
        cursor:
          typeof getComputedStyle == "function" && v.nodeType === 1
            ? getComputedStyle(v).cursor
            : "",
        blocked: !1,
      })
    )
      return;
    let E = (y || 1) / B;
    ((g = {
      win: w,
      dx: (p.clientX - x.left) / E,
      dy: (p.clientY - x.top) / E,
      k: E || 1,
      own: B,
      id: p.pointerId,
    }),
      p.preventDefault());
  }),
    window.addEventListener("pointermove", (p) => {
      if (!g || p.pointerId !== g.id) return;
      let v = c.getBoundingClientRect(),
        x = c.clientWidth || 0,
        y = c.clientHeight || 0,
        B = (g.win.offsetWidth || 0) * g.own,
        E = (g.win.offsetHeight || 0) * g.own,
        G = (p.clientX - v.left) / g.k - g.dx,
        M = (p.clientY - v.top) / g.k - g.dy,
        P = H(G, M, x, y, B, E, !0),
        R = g.win.style;
      ((R.left = Math.round(P.x) + "px"),
        (R.top = Math.round(P.y) + "px"),
        (R.right = "auto"),
        (R.bottom = "auto"),
        (R.margin = "0"),
        (R.transform = mt(g.own)));
    }));
  let h = (i) => {
    g && (!i || i.pointerId === g.id) && (g = null);
  };
  (window.addEventListener("pointerup", h), window.addEventListener("pointercancel", h));
}
var Ht = 40,
  Ft = 54,
  He = Ft - Ht + 1,
  Fe = 2000,
  m = null,
  f = [],
  It = new WeakMap(),
  it = null,
  ie = [],
  T = new WeakMap(),
  $ = new WeakMap(),
  st = new WeakMap(),
  X = null,
  q = null,
  Pt = null;
function Gt(c) {
  ie.push(c);
}
function ct() {
  for (let c of ie) c(f);
  for (let d of z.slice()) f.includes(d.owner) || (z.splice(z.indexOf(d), 1), d.fn());
}
function Yt() {
  return f;
}
var z = [];
function cn(c) {
  for (let d = f.length - 1; d >= 0; d--) if (O(f[d]) && (!c || f[d].contains(c))) return f[d];
  return null;
}
function fn(c, d) {
  if (!c) return () => {};
  let g = { owner: c, fn: d };
  return (
    z.push(g),
    () => {
      let h = z.indexOf(g);
      h >= 0 && z.splice(h, 1);
    }
  );
}
function se(c) {
  let d = It.get(c);
  if (d === void 0) {
    if (c.dataset && c.dataset.stack === "none") return (It.set(c, !1), !1);
    let g = Number.parseInt(getComputedStyle(c).zIndex, 10);
    if (Number.isNaN(g)) return !1;
    ((d = g >= Ht && g <= Ft), It.set(c, d));
  }
  return d;
}
function O(c) {
  return c.parentNode === m && !c.classList.contains("hidden") && c.style.display !== "none";
}
function Z() {
  return typeof performance < "u" && typeof performance.now == "function"
    ? performance.now()
    : Date.now();
}
function Tt(c) {
  return !!(c.dataset && c.dataset.stack === "modal");
}
function Ae(c) {
  let d = $.get(c) || T.get(c);
  return d && d !== c && f.includes(d) ? d : null;
}
function ne(c) {
  let d = $.get(c);
  return d && d !== c && f.includes(d) ? d : null;
}
function ce(c, d) {
  let g = ne(c);
  for (let h = 0; g && h < 64; h++) {
    if (g === d) return !0;
    g = ne(g);
  }
  return !1;
}
function an(c, d) {
  d && d !== c ? $.set(c, d) : $.delete(c);
}
function ln(c, d) {
  let g = (d || []).filter((h) => h && h !== c);
  g.length > 0 ? st.set(c, g) : st.delete(c);
}
function oe(c) {
  let d = [],
    g = Ae(c);
  g && d.push(g);
  for (let h of st.get(c) || []) !d.includes(h) && f.includes(h) && d.push(h);
  return d;
}
function _t(c, d) {
  let g = new Set([c]),
    h = oe(c);
  for (let l = 0; h.length > 0 && l < 64; l++) {
    let p = [];
    for (let u of h) {
      if (u === d) return !0;
      g.has(u) || (g.add(u), p.push(...oe(u)));
    }
    h = p;
  }
  return !1;
}
function fe(c) {
  let d = q;
  if (
    !d ||
    !d.win ||
    d.win === c ||
    Z() - d.t > Fe ||
    !f.includes(d.win) ||
    (st.get(d.win) || []).includes(c)
  )
    return;
  let g = d.win;
  for (let h = 0; g && h < 64; h++) {
    let i = T.get(g);
    if (i === c) {
      T.delete(g);
      return;
    }
    g = i;
  }
  T.set(c, d.win);
}
function Ve(c) {
  let d = typeof c.className == "string" ? c.className : "";
  return /(^|[\s-])menu(\s|$)/.test(d) && De(c);
}
function De(c) {
  if (typeof getComputedStyle != "function") return !1;
  let d = Number.parseInt(getComputedStyle(c).zIndex, 10);
  return !Number.isNaN(d) && d > Ft;
}
function ae(c) {
  T.delete(c);
  for (let d of f) T.get(d) === c && T.delete(d);
}
function le(c, d = !1) {
  let g = [c];
  for (let u of f) u !== c && (d ? ce(u, c) : _t(u, c)) && g.push(u);
  let h = g.slice(1),
    l = [c];
  for (; h.length > 0;) {
    let v = h.findIndex((w) => !h.some((x) => x !== w && _t(w, x)));
    l.push(...h.splice(Math.max(0, v), 1));
  }
  let p = f.filter((w) => !l.includes(w)).concat(l);
  return (
    p.some(Tt) && (p = p.filter((w) => !Tt(w)).concat(p.filter(Tt))),
    p.every((w, x) => w === f[x]) ? !1 : (f.splice(0, f.length, ...p), !0)
  );
}
function ft() {
  let c = Math.max(0, f.length - He);
  for (let d = 0; d < f.length; d++) {
    let g = String(Ht + Math.max(0, d - c));
    f[d].style.zIndex !== g && (f[d].style.zIndex = g);
  }
  c > 0 && qe(c + 1);
}
function qe(c) {
  if (!(!m || typeof m.insertBefore != "function"))
    for (let d = 1; d < c; d++) {
      let g = f[d - 1],
        h = f[d];
      typeof g.compareDocumentPosition == "function" &&
        g.compareDocumentPosition(h) & 2 &&
        m.insertBefore(h, g.nextSibling);
    }
}
function ue(c) {
  let d = f.indexOf(c);
  if (O(c)) d < 0 && se(c) && (f.push(c), fe(c), le(c), ft(), gt(c, f), ct());
  else {
    if (d >= 0) {
      (f.splice(d, 1), ae(c), (c.style.zIndex = ""), ft(), wt(c), ct());
      for (let g of f.slice())
        if ($.get(g) === c && O(g)) {
          let h = g.querySelector(D);
          h && h.click();
        }
    }
  }
}
function re(c) {
  c.nodeType === 1 &&
    (it && it.observe(c, { attributes: !0, attributeFilter: ["class", "style"] }), ue(c));
}
function Rt(c, d, g = !1) {
  if (!m || !c || c.parentNode !== m || !O(c)) return;
  let h = f.indexOf(c);
  (h < 0 && !se(c)) ||
    (h < 0 && f.push(c), d && fe(c), !(!le(c, g) && h >= 0) && (ft(), h < 0 && gt(c, f), ct()));
}
function un(c) {
  (c && c === Pt) || Rt(c, !0);
}
function Kt(c) {
  if (!m || !c) return !1;
  let d = f.indexOf(c);
  if (d < 0 || !O(c)) return !1;
  let g = (l) => (typeof l.getBoundingClientRect == "function" ? l.getBoundingClientRect() : null),
    h = g(c);
  for (let l = d + 1; l < f.length; l++) {
    let p = f[l];
    if (!O(p) || _t(p, c)) continue;
    let u = g(p);
    if (
      !h ||
      !u ||
      (u.width > 0 &&
        u.height > 0 &&
        u.left < h.right &&
        u.right > h.left &&
        u.top < h.bottom &&
        u.bottom > h.top)
    )
      return !0;
  }
  return !1;
}
var D = '[class$="-close"], [class*="-close "]';
function ze() {
  if (!m || m.classList.contains("it-mode-pick") || m.classList.contains("it-mode-picker"))
    return !1;
  for (let c = f.length - 1; c >= 0; c--) {
    let d = f[c];
    if (!O(d)) continue;
    let g = d.querySelector(D);
    if (g) return (g.click(), !0);
  }
  return !1;
}
var Ct = null;
function dn(c) {
  Ct = c;
}
function pn() {
  return Ct && Ct() ? !0 : ze();
}
var Be =
    ".eq-forge, .eq-synth, .eq-gem, .eq-repair, .am-refine, .am-inlay, .am-thanlong, .it-shop, .mch-cua-hang, .mch-sua, .it-depot, .sj-window, .pb-win-select, .sg-cannon, .mphao, .cp-reset, .tg-squirrel, .tg-gold, .tg-friend",
  Ge = ".tg-squirrel, .tg-gold, .tg-friend";
function mn(c) {
  if (!m) return 0;
  let d = !c || c.tay !== !1,
    g = 0;
  for (let h of f.slice()) {
    if (
      !O(h) ||
      typeof h.matches != "function" ||
      !h.matches(Be) ||
      (h.dataset && h.dataset.giuKhiDi) ||
      (!d && h.matches(Ge))
    )
      continue;
    let i = h.querySelector(D);
    i && (i.click(), g++);
  }
  return g;
}
function hn() {
  if (!m) return 0;
  let c = 0;
  for (let d of f.slice().reverse()) {
    if (!O(d)) continue;
    let g = d.querySelector(D);
    g && (g.click(), c++);
  }
  return c;
}
function Ye() {
  let d = X,
    g = d.win.offsetLeft || 0,
    h = d.win.offsetTop || 0,
    l = g - d.x,
    p = h - d.y;
  if (!(!l && !p)) {
    ((d.x = g), (d.y = h));
    for (let u of f) {
      if (!ce(u, d.win) || !O(u)) continue;
      let v = Number.parseFloat(u.style.left),
        w = Number.parseFloat(u.style.top);
      Number.isFinite(v) &&
        Number.isFinite(w) &&
        /px$/.test(u.style.left) &&
        /px$/.test(u.style.top) &&
        Vt(u, v + l, w + p);
    }
  }
}
function gn(c) {
  ((m = c),
    Dt(m, () => f),
    ee(m, (g) => f.includes(g)),
    m.addEventListener(
      "pointerdown",
      (g) => {
        let h = g.target;
        for (; h && h.parentNode !== m;) h = h.parentNode;
        if (h && f.includes(h)) {
          q = { win: h, t: Z() };
          let l = te(m, h, g);
          (Rt(h, !1, l),
            (Pt = h),
            setTimeout(() => {
              Pt = null;
            }, 0),
            (X = l ? { win: h, x: h.offsetLeft || 0, y: h.offsetTop || 0 } : null));
          return;
        }
        let i = q;
        ((q = !!(h && i && i.win && f.includes(i.win) && Ve(h))
          ? { win: i.win, t: Z() }
          : { win: null, t: Z() }),
          h && Rt(h, !1));
      },
      !0,
    ));
  let d = m.ownerDocument || (typeof document < "u" ? document : null);
  if (d && typeof d.addEventListener == "function") {
    let g = () => {
      X = null;
    };
    (d.addEventListener("pointerup", g, !0),
      d.addEventListener("pointercancel", g, !0),
      d.addEventListener(
        "pointerdown",
        (h) => {
          (h.target && typeof m.contains == "function" && m.contains(h.target)) || (q = null);
        },
        !0,
      ),
      d.addEventListener(
        "keydown",
        (h) => {
          let i = h.target;
          for (; i && i.parentNode !== m;) i = i.parentNode;
          q = i && f.includes(i) ? { win: i, t: Z() } : null;
        },
        !0,
      ));
  }
  if (typeof MutationObserver == "function") {
    ((it = new MutationObserver((h) => {
      for (let l of h) {
        if (l.type === "attributes") {
          (ue(l.target), X && l.target === X.win && Ye());
          continue;
        }
        for (let p of l.addedNodes) re(p);
        for (let s of l.removedNodes) {
          let u = f.indexOf(s);
          u >= 0 && s.parentNode !== m && (f.splice(u, 1), ae(s), ft(), wt(s), ct());
        }
      }
    })),
      it.observe(m, { childList: !0 }));
    for (let h of m.children) re(h);
  }
}
export {
  Y as a,
  mt as b,
  Gt as c,
  Yt as d,
  cn as e,
  fn as f,
  an as g,
  ln as h,
  un as i,
  Kt as j,
  ze as k,
  dn as l,
  pn as m,
  mn as n,
  hn as o,
  gn as p,
  ye as q,
  Ze as r,
  $e as s,
  Ot as t,
  je as u,
  Je as v,
  Qe as w,
};
