import { P as c, U as d, V as e, W as f } from "./chunk-MBGQJ7I7.js";
import { d as g } from "./chunk-QNC2KIPX.js";
import { c as i, e as k, f as l, i as m } from "./chunk-M2HFZX25.js";
import { d as n } from "./chunk-ZJQM76WU.js";
import { a as o } from "./chunk-22EERFU2.js";
import { A as p } from "./chunk-DUIZS5LM.js";
import { a as r } from "./chunk-WOT6VMZA.js";
var Nn = {};
r(Nn, {
  HINH: () => ut,
  THANH_CUON_W: () => it,
  TOP_H: () => Gt,
  TOUCH_DIP: () => Mt,
  ZH: () => Tt,
  ZW: () => Dt,
  anXuong: () => S,
  bang: () => $t,
  cham: () => M,
  chamGiai: () => Ft,
  chu: () => A,
  chuGiai: () => Zt,
  clampNumber: () => q,
  cuaSo: () => R,
  cuaSoDoc: () => on,
  dangChay: () => j,
  danhSach: () => ln,
  dat: () => v,
  datChu: () => B,
  datDichKeo: () => hn,
  dayThe: () => Wt,
  dinhSo: () => nt,
  goc: () => V,
  hangSao: () => en,
  heSo: () => H,
  hinhUrl: () => pt,
  hop: () => _t,
  hopHoi: () => Vt,
  kd: () => rn,
  khoiDong: () => Pn,
  khung: () => P,
  loiBao: () => Jt,
  luoiDo: () => dn,
  meo: () => jt,
  moGiai: () => mt,
  nut: () => T,
  nutKd: () => sn,
  oDo: () => ft,
  oGiaTri: () => Rt,
  oNhap: () => zt,
  oSo: () => Ut,
  oTick: () => et,
  oTien: () => Yt,
  pageCount: () => W,
  pageToZeplin: () => Z,
  placeBeside: () => _,
  sao: () => nn,
  tao: () => h,
  thaKd: () => un,
  thanhKd: () => cn,
  thanhTienDo: () => at,
  theoDoiHeSo: () => Q,
  thieuArt: () => Nt,
  thucDon: () => ot,
  tieuDeMuc: () => qt,
  vungCuon: () => an,
  zeplinFit: () => $,
  zeplinToPage: () => Et,
});
var wt =
    ".npc-lead-text, .mr-lead-text, .sg-lead-text, .tg-lead-tip, .fe-lead-text, .it-tip-scroll, .ntl-m .ntl-desc",
  xn = 25;
function Ct(s) {
  if (s.dataset.mkVan) return;
  s.dataset.mkVan = "1";
  let u = document.createElement("div");
  ((u.className = "mk-van-noi"), u.append(...s.childNodes), s.append(u), s.classList.add("mk-van"));
  let w = new e({ parent: s, viewport: s, content: u, x: 0, y: 0, height: s.clientHeight });
  w.node.addEventListener("pointerdown", (C) => C.stopPropagation());
  let x = w.update.bind(w);
  w.update = (C, D) => {
    (x(C, D), d(w));
  };
  let y = () => {
    s.clientHeight &&
      ((w.node.style.left = Math.max(0, s.clientWidth - xn) + "px"),
      w.update(u.offsetHeight, !0),
      w.range > 0 && s.classList.add("mk-van-co-thanh"));
  };
  if (typeof ResizeObserver == "function") {
    let C = new ResizeObserver(y);
    (C.observe(s), C.observe(u));
  }
  y();
}
function Lt(s) {
  let u = (w) => {
    w.nodeType === 1 && (w.matches(wt) && Ct(w), w.querySelectorAll(wt).forEach(Ct));
  };
  (u(s),
    typeof MutationObserver == "function" &&
      new MutationObserver((w) => w.forEach((x) => x.addedNodes.forEach(u))).observe(s, {
        childList: !0,
        subtree: !0,
      }));
}
var Dt = 1280,
  Tt = 720,
  Mt = 40,
  I = (s, u) => Math.round(s * u) / u;
function $(s, u = 1) {
  let w = s && s.w > 0 ? s.w : 1280,
    x = s && s.h > 0 ? s.h : 720,
    y = I(Math.min(w / 1280, x / 720), 100000),
    C = u > 0 ? u : 1,
    D = 1 / (y * C);
  return {
    k: y,
    x: I(((s && s.x) || 0) + (w - 1280 * y) / 2, 100),
    y: I(((s && s.y) || 0) + (x - 720 * y) / 2, 100),
    ex: I(Math.max(0, (w / y - 1280) / 2), 100),
    ey: I(Math.max(0, (x / y - 720) / 2), 100),
    u: I(D, 10000),
    hit: I(40 * D, 100),
  };
}
function Z(s, u, w) {
  return { x: (u - s.x) / s.k, y: (w - s.y) / s.k };
}
function Et(s, u, w) {
  return { x: s.x + u * s.k, y: s.y + w * s.k };
}
function _(w, x, y = {}) {
  let C = y.ex || 0,
    D = y.ey || 0,
    E = y.gap === void 0 ? 6 : y.gap,
    N = -C,
    O = 1280 + C - x.w,
    Y = -D,
    a0 = 720 + D - x.h,
    a1 = w.x + w.w + E;
  (a1 > O && (a1 = w.x - E - x.w),
    a1 < N && (a1 = Math.max(N, Math.min(O, w.x + (w.w - x.w) / 2))));
  let a2 = Math.max(Y, Math.min(a0, w.y));
  return { x: a1, y: a2 };
}
function W(s, u) {
  return Math.max(1, Math.ceil(Math.max(0, s) / Math.max(1, u)));
}
function q(s, u, w) {
  let x = Math.floor(Number(String(s).replace(/[^\d-]/g, "")));
  return Number.isFinite(x) ? Math.max(u, Math.min(w, x)) : u;
}
var ut = [
    "top",
    "than",
    "hoa-van",
    "tieu-de",
    "dong",
    "dong-an",
    "the-ngang",
    "the-ngang-chon",
    "the-trai",
    "the-trai-chon",
    "nut",
    "nut-an",
    "nut-vang",
    "nut-nho",
    "nut-nho-an",
    "nut-nho-tat",
    "nut-nho-vang",
    "nut-trang",
    "nut-trang-an",
    "cong",
    "cong-an",
    "tru",
    "x-nho",
    "x-nho-an",
    "tick",
    "tick-bat",
    "o",
    "o-chon",
    "o-khoa",
    "luoi-dem",
    "dong-chon",
    "sao-nho",
    "sao-nho-bat",
    "sao-1",
    "sao-2",
    "sao-3",
    "sao-4",
    "sao-5",
    "sao-6",
    "sao-7",
    "mui-len",
    "mui-xuong",
    "mui-trai",
    "mui-phai",
    "chu-giai",
    "meo",
    "thuc-don",
    "o-dien",
    "thanh",
    "muc-trai",
    "muc-phai",
    "muc",
    "nv-nen",
    "nv-be",
    "nv-18",
    "nv-p-shaolin",
    "nv-ps-shaolin",
    "nv-p-quanzhen",
    "nv-ps-quanzhen",
    "nv-p-taohua",
    "nv-ps-taohua",
    "nv-p-gumu",
    "nv-ps-gumu",
    "nv-tao",
    "nv-thanh-ten",
    "nv-tieu-nv",
    "nv-tieu-phai",
    "nv-tieu-anh",
    "nv-o-ten",
    "nv-hop",
    "nv-bang",
    "nv-dong-chon",
    "nv-dong",
    "npc-nut",
    "npc-nut-roi",
    "npc-nv-chinh",
    "npc-nv-phu",
    "npc-nv-ngay",
    "npc-nv-tuan",
    "nvu-nhom",
    "nvu-nhom-mo",
    "nvu-dong",
    "nvu-dong-chon",
    "nvu-co-xanh",
    "nvu-co-tim",
    "nvu-co-luc",
    "nvu-co-xanh-mo",
    "nvu-co-tim-mo",
    "nvu-co-luc-mo",
    "nvu-cuon-phu",
    "nvu-cuon-phu-mo",
    "nvu-cuon-ngay",
    "nvu-cuon-ngay-mo",
    "nvu-cuon-tuan",
    "nvu-cuon-tuan-mo",
    "nvu-nut",
    "nvu-nut-tat",
    "nvu-nut-vang",
    "nvu-nut-vang-40",
    "nvu-npc",
    "nvu-npc-toi",
    "nvu-npc-cam",
    "nvu-trai-a",
    "nvu-trai-b",
    "nvu-vong-nen",
    "nvu-a-hop1",
    "nvu-a-mota",
    "nvu-a-nv",
    "nvu-a-thuong",
    "nvu-b-o",
    "vt-nen-ca",
    "vt-nen-nc",
    "vt-o-chon",
    "vt-mui-vang",
    "vt-mui-ngoc",
    "vt-o-nc",
    "vt-ds",
    "vt-ink",
    "vt-o-thuong",
    "vt-hop-nho",
    "vt-tieu-nho",
    "vt-nen-moi",
    "vt-nen-thuong",
    "nut-tat",
    "nut-vang-tat",
    "nut-vang-an",
    "nut-nho-vang-an",
    "tru-an",
    "cong-tat",
    "tru-tat",
    "tick-tat",
    "tick-bat-tat",
    "o-tat",
    "o-pc-trang",
    "o-pc-lam",
    "o-pc-luc",
    "o-pc-tim",
    "o-pc-cam",
    "thanh-vang",
    "thanh-do",
    "loi-bao",
    "bd-nen",
    "bd-nen-gioi",
    "bd-dong",
    "bd-dong-chon",
    "truyen-nen",
    "pb-nen",
    "pb-dong",
    "pb-dong-chon",
    "pb-o-chon",
    "pb-menu",
    "pb-menu-chon",
    "pb-mui",
    "pb-sao",
    "pb-sao-tat",
    "pl-nen",
    "tai-nen",
    "tai-thanh",
    "tai-day",
    "dn-nen",
    "dn-bia",
    "dn-o",
    "dn-nut",
    "dn-nut-an",
    "dn-may",
    "dn-may-an",
    "dn-tk",
    "dn-o-may",
    "dn-o-may-chon",
  ],
  kn = ["css/m/font.css", "css/m/kit.css"],
  vn = [
    '500 18px "MK Grenze"',
    '600 28px "MK Grenze"',
    '600 16px "MK Manrope"',
    '500 15px "MK Roboto Slab"',
    '500 12px "MK Inter"',
    '500 18px "MK IBM Plex Sans"',
  ];
function pt(s) {
  return new URL(p("img/brand/m-" + s + ".webp"), document.baseURI).href;
}
var L = null;
function j() {
  return L !== null;
}
function V() {
  return L ? L.ui : null;
}
function H() {
  return L && L.fit ? L.fit : $({ x: 0, y: 0, w: 1280, h: 720 }, 1);
}
function Q(s) {
  return L ? (L.listeners.add(s), () => L && L.listeners.delete(s)) : () => {};
}
function ht(s) {
  let u = Number.parseFloat(s.style.getPropertyValue("--vl-scale"));
  return u > 0 ? u : 1;
}
function K() {
  if (!L) return;
  let s = L.probe,
    u = { x: s.offsetLeft, y: s.offsetTop, w: s.offsetWidth, h: s.offsetHeight };
  if (!(u.w > 0) || !(u.h > 0)) return;
  let w = document.documentElement,
    x = $(u, ht(w)),
    y = L.fit;
  if (
    y &&
    y.k === x.k &&
    y.x === x.x &&
    y.y === x.y &&
    y.u === x.u &&
    w.style.getPropertyValue("--mk-k") !== ""
  )
    return;
  L.fit = x;
  let C = w.style;
  (C.setProperty("--mk-k", String(x.k)),
    C.setProperty("--mk-x", x.x + "px"),
    C.setProperty("--mk-y", x.y + "px"),
    C.setProperty("--mk-ex", String(x.ex)),
    C.setProperty("--mk-ey", String(x.ey)),
    C.setProperty("--mk-hit", x.hit + "px"));
  for (let D of L.listeners) D(x);
}
function St(s, u) {
  return new Promise((w) => {
    let x = (y, C) => {
      let D = document.createElement("link");
      ((D.rel = "stylesheet"),
        (D.href = y),
        u && (D.media = "print"),
        (D.onload = () => {
          ((D.media = "all"), w(!0));
        }),
        (D.onerror = () => {
          (D.remove(),
            C
              ? x(y + (y.includes("?") ? "&" : "?") + "retry=1", !1)
              : (n(new Error("không nạp được " + s), { where: "m-kit" }), w(!1)));
        }),
        document.head.appendChild(D));
    };
    x(p(s), !0);
  });
}
var F = null;
function Pt(w) {
  if (F) return F;
  let x = w && w.ui ? w.ui : document.getElementById("ui");
  if (!x) return Promise.reject(new Error("bộ khung điện thoại: không thấy #ui"));
  let y = document.documentElement;
  (y.classList.add("mk-on"), i((a1) => y.classList.toggle("mk-co-cua-so", a1.length > 0)), Lt(x));
  for (let a1 of ut) y.style.setProperty("--mk-i-" + a1, 'url("' + pt(a1) + "\x22)");
  let C = w && w.trang === "web-login",
    D = kn.map((a2) => (C && a2.endsWith("/font.css") ? void St(a2, !0) : St(a2))),
    E = document.createElement("div");
  ((E.className = "mk-do"),
    (E.dataset.stack = "none"),
    (E.style.cssText =
      "position:absolute;left:var(--vl-safe-x,0px);right:var(--vl-safe-x,0px);top:var(--vl-safe-t,0px);bottom:0;visibility:hidden;pointer-events:none;z-index:-1"),
    x.appendChild(E),
    (L = { ui: x, fit: null, probe: E, listeners: new Set() }),
    K(),
    window.addEventListener("resize", K),
    window.addEventListener("orientationchange", K));
  let N = !1,
    O = () => {
      N ||
        ((N = !0),
        requestAnimationFrame(() => {
          ((N = !1), K());
        }));
    };
  (typeof ResizeObserver == "function" && new ResizeObserver(O).observe(E),
    typeof MutationObserver == "function" &&
      new MutationObserver(O).observe(y, { attributes: !0, attributeFilter: ["style", "class"] }));
  let Y = () =>
      document.fonts && typeof document.fonts.load == "function"
        ? Promise.all(vn.map((a2) => document.fonts.load(a2).catch(() => null)))
        : Promise.resolve(),
    a0 = new Promise((a2) => setTimeout(a2, 6000));
  return (
    (F = Promise.race([Promise.all(D).then(C ? null : Y), a0]).then(() => {
      K();
    })),
    F
  );
}
function h(s, u, w) {
  let x = document.createElement(s);
  return (u && (x.className = u), w != null && (x.textContent = String(w)), x);
}
function v(s, u) {
  if (!u) return s;
  let w = s.style;
  return (
    u.x != null && (w.left = u.x + "px"),
    u.y != null && (w.top = u.y + "px"),
    u.w != null && (w.width = u.w + "px"),
    u.h != null && (w.height = u.h + "px"),
    s
  );
}
function A(s, u) {
  let w = h("span", "mk-chu mk-chu--" + u);
  return (B(w, s), w);
}
function B(s, u) {
  ((s.textContent = String(u)), (s.dataset.t = String(u)));
}
function S(s) {
  let u = () => s.classList.remove("is-an");
  return (
    s.addEventListener("pointerdown", (w) => {
      (w.button || 0) === 0 &&
        !s.disabled &&
        !s.classList.contains("is-tat") &&
        s.classList.add("is-an");
    }),
    s.addEventListener("pointerup", u),
    s.addEventListener("pointercancel", u),
    s.addEventListener("pointerleave", u),
    s
  );
}
function M(s, u, w, x) {
  (s.classList.add("mk-cham"),
    x &&
      typeof x == "object" &&
      x.lap &&
      (s.classList.add("mk-cham--lap"),
      Array.isArray(x.lap) &&
        (s.style.setProperty("--mk-lap-l", x.lap[0] + "px"),
        s.style.setProperty("--mk-lap-r", x.lap[1] + "px"))),
    s.style.setProperty("--mk-w", u + "px"),
    s.style.setProperty("--mk-h", w + "px"));
  let y = typeof x == "number" ? x : x && x.x,
    C = typeof x == "number" ? x : x && x.y;
  return (
    y != null && s.style.setProperty("--mk-khe-x", y + "px"),
    C != null && s.style.setProperty("--mk-khe-y", C + "px"),
    s
  );
}
function Nt(s, u) {
  let w = h("span", "mk-thieu-art", "THIẾU ART: " + s);
  return ((w.hidden = !/[?&]thieuart/.test(location.search)), u && u.append(w), w);
}
function yn(s) {
  let { bar: u, cs: w, dong: x, vung: y, k: C } = s,
    D = x ? x.right : w.right,
    E = w.right - w.left <= y.right - y.left;
  return {
    x0: y.left - (E ? w.left : u.left),
    x1: y.right - D,
    y0: y.top - u.top,
    y1: y.bottom - (w.top + 56 * C),
  };
}
var Bt = ".mk-cs-top, .mk-cs-tieu-de, .mk-cs-keo, [data-keo]";
function At(s, u) {
  s.style.translate = u;
  let w = parseFloat(getComputedStyle(s).getPropertyValue("--mk-k")) || 1;
  for (let x of s.querySelectorAll(":scope > .mk-che"))
    x.style.translate =
      u &&
      u
        .split("\x20")
        .map((y) => -parseFloat(y) / w + "px")
        .join("\x20");
}
function J(s) {
  At(s, "");
}
var Ht = (s, u, w) => Math.max(u, Math.min(w, s));
function tt(s, u) {
  let w = null,
    x = (D) => {
      let E = D.target;
      if (w || (D.button !== void 0 && D.button > 0) || !E.closest(Bt) || E.closest("button"))
        return;
      let N = s.parentElement,
        O = document.querySelector(".mk-do");
      if (!N || !O) return;
      let Y = u.getBoundingClientRect(),
        a0 = u.querySelector(".mk-close"),
        a1 = N.getBoundingClientRect().width / N.offsetWidth || 1,
        a2 = (s.style.translate || "").split("\x20"),
        a3 = parseFloat(a2[0]) || 0,
        a4 = parseFloat(a2[1]) || 0;
      w = {
        id: D.pointerId,
        x: D.clientX,
        y: D.clientY,
        bx: a3,
        by: a4,
        k: a1,
        on: !1,
        gh: yn({
          bar: (u.querySelector(".mk-cs-tieu-de, .mk-cs-keo") || u).getBoundingClientRect(),
          cs: Y,
          dong: a0 ? a0.getBoundingClientRect() : null,
          vung: O.getBoundingClientRect(),
          k: Y.width / u.offsetWidth || 1,
        }),
      };
    },
    y = (D) => {
      if (!w || D.pointerId !== w.id) return;
      let E = D.clientX - w.x,
        N = D.clientY - w.y;
      if (!w.on) {
        if (Math.hypot(E, N) < 8) return;
        w.on = !0;
        try {
          u.setPointerCapture(D.pointerId);
        } catch {}
      }
      let O = w.gh,
        Y = Ht(E, O.x0, O.x1),
        a0 = Ht(N, O.y0, O.y1);
      (At(s, w.bx + Y / w.k + "px " + (w.by + a0 / w.k) + "px"), D.preventDefault());
    },
    C = (D) => {
      w && D.pointerId === w.id && (w = null);
    };
  (u.addEventListener("pointerdown", x),
    u.addEventListener("pointermove", y),
    u.addEventListener("pointerup", C),
    u.addEventListener("pointercancel", C),
    u.addEventListener("lostpointercapture", (D) => D.target === u && C(D)));
  for (let D of u.querySelectorAll(Bt)) D.style.touchAction = "none";
}
var Gt = 56;
function P(s = {}) {
  let u = h(
    "div",
    "mk-frame" +
      (s.full ? " mk-full" : "") +
      (s.ten ? "\x20" + s.ten : "") +
      (s.an ? " hidden" : ""),
  );
  s.z != null && (u.style.zIndex = String(s.z));
  let w = V();
  return (w && w.appendChild(u), u);
}
function R(w) {
  let x = w.w,
    y = w.h,
    C = w.x != null ? w.x : Math.round((1280 - x) / 2),
    D = w.y != null ? w.y : Math.round((720 - y) / 2 + 10),
    E = P({ ten: w.ten, an: w.an !== !1 }),
    N = v(h("div", "mk-cs"), { x: C, y: D, w: x, h: y });
  (N.append(h("div", "mk-cs-than"), h("div", "mk-cs-top")),
    w.hoaVan !== !1 && y >= 300 && N.append(h("div", "mk-cs-hoa")));
  let O = h("div", "mk-cs-tieu-de"),
    Y = A(w.tieuDe || "", "tieu-de");
  (O.append(Y),
    w.tieuDeW && ((O.style.width = w.tieuDeW + "px"), (O.style.padding = "0")),
    N.append(O),
    E.append(N));
  let a0 = {
    el: E,
    cs: N,
    x: C,
    y: D,
    w: x,
    h: y,
    nutDong: null,
    them(...a1) {
      return (E.append(...a1), a0);
    },
    tieuDe(a1) {
      B(Y, a1);
    },
    get mo() {
      return !E.classList.contains("hidden");
    },
    hien() {
      (E.classList.contains("hidden") && J(E),
        E.classList.remove("hidden"),
        m(E),
        w.neCan && Ot(E, N));
    },
    an() {
      E.classList.add("hidden");
    },
    dong() {
      E.classList.contains("hidden") || (E.classList.add("hidden"), w.onDong && w.onDong());
    },
    huy() {
      E.remove();
    },
  };
  if (
    (w.neCan &&
      Q(() => {
        E.classList.contains("hidden") || Ot(E, N);
      }),
    w.dong !== !1)
  ) {
    let a1 = S(M(h("button", "mk-close"), 80, 80));
    ((a1.type = "button"),
      a1.setAttribute("aria-label", "Đóng"),
      a1.addEventListener("click", () => a0.dong()),
      N.append(a1),
      (a0.nutDong = a1));
  }
  return (tt(E, N), a0);
}
var It = 8;
function Ot(u, w) {
  u.style.translate = "";
  let x = document.querySelector(".vl-joy"),
    y = document.querySelector(".mk-do"),
    C = u.parentElement;
  if (!x || !y || !C || !C.offsetWidth) return 0;
  let D = x.getBoundingClientRect();
  if (!D.width) return 0;
  let E = w.getBoundingClientRect(),
    N = Math.floor(y.getBoundingClientRect().right - It - E.right),
    O = Math.max(0, Math.min(Math.ceil(D.right + It - E.left), N));
  if (O > 0) {
    let Y = C.getBoundingClientRect().width / C.offsetWidth || 1;
    u.style.translate = O / Y + "px 0";
  }
  return O;
}
var bn = 660;
function Wt(s) {
  let u = s.kieu || "ngang",
    w = s.buoc || { ngang: 181, trai: 70, trang: 52 }[u];
  u === "trai" &&
    !s.buoc &&
    s.ds.length > 1 &&
    (w = Math.max(44, Math.min(w, Math.floor((bn - s.y - 60) / (s.ds.length - 1)))));
  let x = [],
    y = -1,
    C = {
      nodes: x,
      buoc: w,
      get chon() {
        return y;
      },
      datChon(D) {
        ((y = D),
          x.forEach((E, N) => {
            E.classList.toggle("is-chon", N === D);
            let O = E.querySelector(".mk-chu");
            O &&
              (O.className =
                "mk-chu mk-chu--" + (u === "trai" ? "the-trai" : "the") + (N === D ? "-chon" : ""));
          }));
      },
      datChu(D, E) {
        let N = x[D] && x[D].querySelector(".mk-chu");
        N ? B(N, E) : x[D] && (x[D].textContent = E);
      },
      hien(D, E) {
        x[D] && x[D].classList.toggle("hidden", !E);
      },
    };
  return (
    s.ds.forEach((D, E) => {
      let N = h("button", "mk-the mk-the--" + u);
      ((N.type = "button"), u === "trang" ? (N.textContent = D) : N.append(A(D, "the")));
      let O = u === "ngang" ? { x: s.x + E * w, y: s.y } : { x: s.x, y: s.y + E * w };
      v(N, O);
      let Y = u === "trang" ? 107 : 180,
        a0 = u === "ngang" ? 50 : u === "trai" ? 60 : 42;
      (M(N, Y, a0, u === "ngang" ? { x: w - Y } : { y: Math.max(0, w - a0) }),
        N.addEventListener("click", () => {
          E !== y && (C.datChon(E), s.onChon && s.onChon(E));
        }),
        x.push(N),
        s.vao && s.vao.append(N));
    }),
    C.datChon(s.chon != null ? s.chon : 0),
    C
  );
}
function $t(s) {
  let u = v(h("div", "mk-bang"), { x: s.x - 1, y: s.y - 1, w: s.w + 2, h: s.h + 2 });
  return (s.vao && s.vao.append(u), u);
}
function _t(s) {
  let u = v(h("div", "mk-hop-" + (s.kieu || "toi")), s);
  return (s.vao && s.vao.append(u), u);
}
function qt(s) {
  let u = v(h("div", "mk-muc"), { x: s.x, y: s.y, w: s.w }),
    w = h("span", "mk-muc-chu", s.chu);
  return (u.append(w), s.vao && s.vao.append(u), { el: u, datChu: (x) => (w.textContent = x) });
}
var Kt = {
    to: { w: 200, h: 65 },
    vang: { w: 200, h: 65 },
    nho: { w: 130, h: 40 },
    "nho-vang": { w: 130, h: 40 },
    cong: { w: 45, h: 39 },
    tru: { w: 45, h: 39 },
    x: { w: 30, h: 26 },
  },
  wn = { to: "vang", nho: "nho-vang" };
function T(s) {
  let u = wn[s.kieu || "to"] || s.kieu || "to",
    w = Kt[u] || Kt.to,
    x = h("button", "mk-nut mk-nut--" + u, s.chu);
  x.type = "button";
  let y = s.w != null ? s.w : w.w,
    C = s.h != null ? s.h : w.h;
  return (
    v(x, { x: s.x, y: s.y, w: y, h: C }),
    M(x, y, C, s.khe),
    S(x),
    (s.nhan || (!s.chu && u === "x")) && x.setAttribute("aria-label", s.nhan || "Đóng"),
    s.onBam && x.addEventListener("click", (D) => s.onBam(D)),
    (x.datChu = (D) => {
      x.textContent = D;
    }),
    (x.datTat = (D) => {
      x.disabled = !!D;
    }),
    x.datTat(s.tat),
    s.vao && s.vao.append(x),
    x
  );
}
function et(s) {
  let u = h("div", "mk-tick");
  u.setAttribute("role", "checkbox");
  let w = h("span", "mk-tick-o"),
    x = h("span", "mk-tick-chu", s.chu);
  (u.append(w, x), v(u, { x: s.x, y: s.y }), M(u, 300, 32, s.khe));
  let y = !!s.bat,
    C = !!s.tat,
    D = () => {
      (u.classList.toggle("is-bat", y),
        u.classList.toggle("is-tat", C),
        u.setAttribute("aria-checked", y ? "true" : "false"));
    };
  return (
    (u.dataset.vlTap = "1"),
    u.addEventListener("click", () => {
      C || ((y = !y), D(), s.onDoi && s.onDoi(y));
    }),
    D(),
    s.vao && s.vao.append(u),
    {
      el: u,
      get bat() {
        return y;
      },
      datBat(E) {
        ((y = !!E), D());
      },
      datTat(E) {
        ((C = !!E), D());
      },
      datChu(E) {
        x.textContent = E;
      },
    }
  );
}
function Rt(s) {
  let u = v(h("div", "mk-dien" + (s.giua ? " is-giua" : "")), {
      x: s.x,
      y: s.y,
      w: s.w,
      h: s.h || 39,
    }),
    w = h("span", "", s.chu != null ? String(s.chu) : "");
  return (
    u.append(w),
    s.mau && (u.style.color = s.mau),
    s.vao && s.vao.append(u),
    { el: u, datChu: (x) => (w.textContent = String(x)) }
  );
}
function Yt(s) {
  let u = v(h("div", "mk-dien"), { x: s.x, y: s.y, w: s.w, h: s.h || 46 }),
    w = h("span", "mk-tien-hinh");
  s.hinh ? (w.style.backgroundImage = 'url("' + s.hinh + "\x22)") : (w.style.display = "none");
  let x = h("span", "", s.so != null ? nt(s.so) : "");
  return (
    u.append(w, x),
    s.vao && s.vao.append(u),
    {
      el: u,
      datSo: (y) => (x.textContent = nt(y)),
      datHinh: (y) => {
        ((w.style.display = y ? "" : "none"),
          (w.style.backgroundImage = y ? 'url("' + y + "\x22)" : ""));
      },
    }
  );
}
function nt(s) {
  return typeof s != "number" || !Number.isFinite(s)
    ? String(s)
    : Math.trunc(s)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function zt(s) {
  let u = v(h("label", "mk-dien"), { x: s.x, y: s.y, w: s.w, h: s.h || 46 }),
    w = h("input");
  return (
    (w.type = "text"),
    (w.autocomplete = "off"),
    (w.spellcheck = !1),
    s.goiY && (w.placeholder = s.goiY),
    s.toiDa && (w.maxLength = s.toiDa),
    (w.value = s.giaTri || ""),
    w.addEventListener("input", () => s.onDoi && s.onDoi(w.value)),
    w.addEventListener("keydown", (x) => {
      x.key === "Enter" && (w.blur(), s.onXong && s.onXong(w.value));
    }),
    u.append(w),
    M(u, s.w, s.h || 46, s.khe),
    s.vao && s.vao.append(u),
    {
      el: u,
      input: w,
      get giaTri() {
        return w.value;
      },
      datGiaTri: (x) => (w.value = x),
    }
  );
}
function Ut(w) {
  let x = w.min != null ? w.min : 1,
    C = w.buoc || 1,
    D = w.max,
    E = w.w || 120,
    N = w.khe != null ? w.khe : 5,
    O = q(w.giaTri != null ? w.giaTri : x, x, D),
    Y = !1,
    a0 = v(h("div", "mk-abs"), { x: w.x, y: w.y, w: 45 + N + E + N + 45, h: 39 }),
    a1 = w.kheY != null ? { y: w.kheY } : void 0,
    a2 = T({ kieu: "tru", x: 0, y: 0, nhan: "Giảm", khe: a1 }),
    a3 = T({ kieu: "cong", x: 45 + N + E + N, y: 0, nhan: "Tăng", khe: a1 }),
    a4 = v(h("label", "mk-dien is-giua"), { x: 45 + N, y: 0, w: E, h: 39 });
  M(a4, E, 39, { x: N, y: w.kheY });
  let a5 = h("input");
  ((a5.type = "text"),
    (a5.inputMode = "numeric"),
    (a5.autocomplete = "off"),
    a4.append(a5),
    a0.append(a2, a4, a3));
  let a6 = (a8, a9) => {
      let aa = Y && a9 ? O : q(a8, x, D),
        ab = aa !== O;
      ((O = aa),
        (a5.value = String(aa)),
        (a3.disabled = Y || aa >= D),
        (a2.disabled = Y || aa <= x),
        (a5.disabled = Y),
        ab && a9 && w.onDoi && w.onDoi(aa));
    },
    a7 = (a8, a9) => {
      let aa = 0,
        ab = 0,
        ac = () => {
          (clearTimeout(aa), clearInterval(ab));
        };
      a8.addEventListener("pointerdown", () => {
        (ac(),
          (aa = setTimeout(() => {
            ab = setInterval(() => a6(O + a9 * C, !0), 80);
          }, 450)));
      });
      for (let ad of ["pointerup", "pointercancel", "pointerleave"]) a8.addEventListener(ad, ac);
      a8.addEventListener("click", () => a6(O + a9 * C, !0));
    };
  return (
    a7(a3, 1),
    a7(a2, -1),
    a5.addEventListener("change", () => a6(a5.value, !0)),
    a5.addEventListener("blur", () => a6(a5.value, !0)),
    a5.addEventListener("keydown", (a8) => {
      a8.key === "Enter" && a5.blur();
    }),
    a6(O, !1),
    w.vao && w.vao.append(a0),
    {
      el: a0,
      get giaTri() {
        return O;
      },
      datGiaTri: (a8) => a6(a8, !1),
      datMax(a8) {
        ((D = a8), a6(O, !1));
      },
      datTat(a8) {
        ((Y = !!a8), a6(O, !1));
      },
    }
  );
}
function lt(s) {
  if (!s) return { x: 640, y: 360, w: 0, h: 0 };
  if (typeof s.getBoundingClientRect == "function") {
    let u = s.getBoundingClientRect(),
      w = H(),
      x = Z(w, u.left, u.top);
    return { x: x.x, y: x.y, w: u.width / w.k, h: u.height / w.k };
  }
  return s;
}
function Xt(s, u) {
  let w = h("div", "mk-che");
  return (
    w.addEventListener("pointerdown", (x) => {
      (x.preventDefault(), u());
    }),
    s.append(w),
    w
  );
}
function Zt(w = {}) {
  let x = P({ ten: "mk-lop-chu-giai", z: 58 });
  x.dataset.stack = "none";
  let y = w.w || 327,
    C = v(h("div", "mk-hop-toi mk-chu-giai"), { w: y }),
    D = h("div");
  C.append(D);
  for (let Y of w.dong || []) {
    if (Y.kieu === "ke") {
      D.append(h("div", "mk-chu-giai-ke"));
      continue;
    }
    let a0 = h("div", Y.kieu === "mo-ta" ? "mk-chu-giai-mo-ta" : "mk-chu-giai-dong", Y.chu || "");
    if ((Y.mau && (a0.style.color = Y.mau), Y.phai != null)) {
      ((a0.style.display = "flex"), (a0.style.justifyContent = "space-between"));
      let a1 = h("span", "", Y.phai);
      ((a1.style.cssText =
        "font-family:var(--mk-font-so);font-size:16px;font-weight:600;color:" +
        (Y.mauPhai || "var(--mk-trang)")),
        a0.append(a1));
    }
    D.append(a0);
  }
  let E = l(k(), () => N.an()),
    N = {
      el: x,
      hop: C,
      noiDung: D,
      datCho() {
        let a2 = H(),
          a3 = _(lt(w.neo), { w: y, h: C.offsetHeight || 200 }, { ex: a2.ex, ey: a2.ey });
        v(C, a3);
      },
      an() {
        (E(),
          x.isConnected &&
            (x.remove(), document.removeEventListener("pointerdown", O, !0), w.onAn && w.onAn()));
      },
    },
    O = () => N.an();
  return (
    w.xuyen
      ? ((x.style.pointerEvents = "none"),
        (C.style.pointerEvents = "none"),
        document.addEventListener("pointerdown", O, !0))
      : Xt(x, () => N.an()),
    x.append(C),
    N.datCho(),
    N
  );
}
var dt = null;
function mt(s) {
  (dt && dt.an(), (dt = s(!0) || null));
}
function Ft(s, u) {
  let w = () => mt(u);
  return (
    s.addEventListener("click", w, !0),
    s.addEventListener("contextmenu", (x) => {
      (x.preventDefault(), w());
    }),
    s
  );
}
function jt(s) {
  let u = s.vao || P({ ten: "mk-lop-meo", z: 56 });
  s.vao || (u.dataset.stack = "none");
  let w = s.w || 300,
    x = v(h("div", "mk-hop-meo mk-meo"), { x: s.x, y: s.y, w: w }),
    y = h("div", "", s.chu || "");
  if (
    ((y.style.cssText =
      "text-align:center;font-size:18px;line-height:26px;color:" +
      (s.mau || "var(--mk-vang)") +
      ";white-space:pre-line"),
    x.append(y),
    s.nut)
  ) {
    let E = T({ kieu: "nho", chu: s.nut.chu, onBam: s.nut.onBam });
    ((E.style.position = "relative"),
      (E.style.display = "block"),
      (E.style.margin = "10px auto 0"),
      x.append(E));
  }
  let C = {
      el: x,
      noiDung: y,
      dong() {
        (s.vao ? x.remove() : u.remove(), s.onDong && s.onDong());
      },
    },
    D = T({ kieu: "x", nhan: "Đóng", onBam: () => C.dong() });
  return (x.append(D), u.append(x), C);
}
function ot(w) {
  let x = P({ ten: "mk-lop-thuc-don", z: 72 });
  x.dataset.stack = "none";
  let y = w.w || 140,
    C = v(
      h(
        "div",
        "mk-hop-sang mk-thuc-don" +
          (w.to ? " mk-thuc-don--to" : "") +
          (w.cao ? " mk-thuc-don--cao" : ""),
      ),
      { w: y },
    ),
    D = l(k(), () => E.an()),
    E = {
      el: x,
      an() {
        (D(), x.isConnected && (x.remove(), w.onAn && w.onAn()));
      },
    };
  (w.ds.forEach((a1, a2) => {
    let a3 = h("button", "mk-thuc-don-muc" + (a2 === w.chon ? " is-chon" : ""));
    ((a3.type = "button"),
      a3.append(h("span", "", a1.chu)),
      (a3.disabled = !!a1.tat),
      a3.addEventListener("click", () => {
        (E.an(), a1.onBam());
      }),
      C.append(a3));
  }),
    Xt(x, () => E.an()),
    x.append(C));
  let N = H(),
    O = lt(w.neo),
    Y = { w: y, h: C.offsetHeight || w.ds.length * 43 + 20 },
    a0 = _(O, Y, { ex: N.ex, ey: N.ey });
  if (w.trong) {
    let a1 = lt(w.trong);
    (a0.x + Y.w > a1.x + a1.w && (a0.x = O.x - 6 - Y.w),
      (a0.x = Math.max(a1.x, Math.min(a1.x + a1.w - Y.w, a0.x))),
      (a0.y = Math.max(a1.y, Math.min(a1.y + a1.h - Y.h, a0.y))));
  }
  return (v(C, a0), E);
}
function Vt(s) {
  let u = () => {},
    w = new Promise((x) => {
      let C = s.w || 385,
        D = s.huy === null,
        E = !1,
        N = (a3) => {
          E || ((E = !0), O.huy(), x(a3));
        },
        O = R({
          tieuDe: s.tieuDe || "Thông báo",
          w: C,
          h: 283,
          tieuDeW: 202,
          hoaVan: !1,
          ten: "mk-hop-hoi",
          onDong: () => N(!1),
        });
      ((O.el.dataset.stack = "modal"), (O.el.style.zIndex = "54"));
      let Y = h("div", "mk-che");
      (s.nenToi && (Y.style.background = "rgba(0,0,0,.7)"), O.el.insertBefore(Y, O.el.firstChild));
      let a0 = v(h("div", "mk-bang"), { x: O.x + 20, y: O.y + 39, w: C - 40, h: 149 }),
        a1 = h("div", "", typeof s.chu == "string" ? s.chu : "");
      (typeof s.chu != "string" && a1.append(s.chu),
        (a1.style.cssText =
          "left:16px;right:16px;top:0;bottom:" +
          (s.tick ? 56 : 0) +
          "px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:18px;line-height:27px;color:var(--mk-vang);white-space:pre-line"),
        a0.append(a1),
        s.tick &&
          et({
            chu: s.tick.chu,
            x: 16,
            y: 95,
            bat: s.tick.bat,
            onDoi: s.tick.onDoi,
            vao: a0,
          }).el.classList.add("mk-hop-hoi-tick"),
        O.them(a0));
      let a2 = O.y + 198;
      (D
        ? O.them(
            T({
              kieu: s.nutDongY || "to",
              chu: s.dongY || "Đồng ý",
              x: O.x + (C - 150) / 2,
              y: a2,
              w: 150,
              onBam: () => N(!0),
            }),
          )
        : (O.them(
            T({
              kieu: s.nutDongY || "to",
              chu: s.dongY || "Đồng ý",
              x: O.x + 20.5,
              y: a2,
              w: 150,
              onBam: () => N(!0),
            }),
          ),
          O.them(
            T({
              kieu: "to",
              chu: s.huy || "Hủy",
              x: O.x + C - 20.5 - 150,
              y: a2,
              w: 150,
              onBam: () => N(!1),
            }),
          )),
        O.hien(),
        (u = () => N(!1)));
    });
  return ((w.dong = () => u()), w);
}
var Cn = 9.2;
function Ln(s) {
  let u = document.createElement("canvas").getContext("2d");
  return u ? ((u.font = '600 22px "MK Grenze", serif'), u.measureText(s).width) : s.length * 13;
}
function Qt({ opts: Y, list: a0, answer: a1, cancelIndex: a2 }) {
  let a3 = (Y.cls || "").split("\x20").filter(Boolean),
    a4 = Y.text,
    a5 = Array.isArray(a4) ? a4.map((ao) => (typeof ao == "string" ? { text: ao } : ao)) : null,
    a6 = a5
      ? a5.map((ao) => ao.text).join("\x0a")
      : a4 && typeof a4 == "object"
        ? a4.textContent || ""
        : String(a4 ?? ""),
    a7 = a0.length,
    a8 = Math.max(150, Math.ceil(Math.max(...a0.map((ao) => Ln(String(ao.label))))) + 48),
    a9 = Math.min(1100, Math.max(385, a7 * a8 + (a7 + 1) * 20)),
    aa = a7 * a8 + (a7 + 1) * 20 > a9 ? Math.floor((a9 - (a7 + 1) * 20) / a7) : a8,
    ab = Math.max(8, Math.floor((a9 - 72) / Cn)),
    ac = a6.split("\x0a").reduce((ao, ap) => ao + Math.max(1, Math.ceil(ap.length / ab)), 0),
    ad = Math.min(330, Math.max(149, ac * 27 + 24 + (Y.extra ? 56 : 0))),
    ae = Y.keys === !1,
    af = R({
      tieuDe: Y.title || "Thông báo",
      w: a9,
      h: 134 + ad,
      tieuDeW: 202,
      hoaVan: !1,
      ten: "mk-hop-hoi mk-hop-bao",
      dong: !ae,
      onDong: () => a1(a2),
    });
  ((af.el.dataset.stack = ae || a3.some((ao) => ao.startsWith("conn")) ? "none" : "modal"),
    (af.el.style.zIndex = af.el.dataset.stack === "none" ? "200" : "54"),
    af.el.classList.add(...a3, ...a3.map((ao) => ao + "-veil")));
  let ag = h("div", "mk-che");
  ((ag.style.background = "rgba(0,0,0,.7)"), af.el.insertBefore(ag, af.el.firstChild));
  let ah = v(h("div", "mk-bang"), { x: af.x + 20, y: af.y + 39, w: a9 - 40, h: ad }),
    ai = h("div", "mk-hop-bao-cuon");
  ai.style.cssText =
    "left:0;top:0;right:0;bottom:0;overflow-y:auto;display:flex;flex-direction:column;padding:8px 16px;";
  let aj = h("div", a3.map((ao) => ao + "-text").join("\x20"));
  if (
    ((aj.style.cssText =
      "margin:auto 0;text-align:center;font-size:18px;line-height:27px;color:var(--mk-vang);white-space:pre-line;overflow-wrap:anywhere"),
    a5)
  )
    for (let ao of a5) {
      let ap = h(
        "div",
        a3.map((aq) => aq + "-line").join("\x20") + (ao.cls ? "\x20" + ao.cls : ""),
        ao.text,
      );
      aj.append(ap);
    }
  else a4 && typeof a4 == "object" ? aj.append(a4) : (aj.textContent = a6);
  (ai.append(aj), Y.extra && ai.append(Y.extra), ah.append(ai), af.them(ah));
  let ak = af.y + 49 + ad,
    al = af.x + (a9 - (a7 * aa + (a7 - 1) * 20)) / 2;
  a0.forEach((aq, ar) => {
    let as = T({
      kieu: "to",
      chu: aq.label,
      x: al + ar * (aa + 20),
      y: ak,
      w: aa,
      khe: a7 > 1 ? { x: 10 } : void 0,
      onBam: () => a1(ar),
    });
    ((as.className +=
      "\x20" + a3.map((au) => au + "-btn").join("\x20") + (aq.cls ? "\x20" + aq.cls : "")),
      af.them(as));
  });
  let am = Y.root;
  return (
    am && am.closest && am.closest(".lg-screen") && am.append(af.el),
    af.hien(),
    { node: af.el, layer: af.el }
  );
}
function Jt(s, u = {}) {
  if (c.vaoDanhSach && !u.giu)
    return (o.emit("notice", { type: 1, text: String(s || ""), noi: !0 }), null);
  let w = P({ ten: "mk-lop-loi-bao", z: 62 });
  w.dataset.stack = "none";
  let x = h("div", "mk-hop-meo mk-loi-bao is-an", s);
  (u.mau && (x.style.color = u.mau),
    u.y != null && (x.style.top = u.y + "px"),
    w.append(x),
    requestAnimationFrame(() => x.classList.remove("is-an")));
  let y = u.ms || 2500;
  return (
    setTimeout(() => {
      (x.classList.add("is-an"), setTimeout(() => w.remove(), 350));
    }, y),
    w
  );
}
var tn = [
  ["discord", () => import("./m-discord-GJ5QWZPQ.js"), "game"],
  ["nap", () => import("./m-nap-USJ6CZZV.js"), "game"],
  ["thu-tro-chien", () => import("./m-thu-tro-chien-TMSIXJCG.js"), "game"],
  ["keo-tha-thanh", () => import("./m-keo-tha-thanh-JZVZ7SZF.js"), "game"],
  ["bando", () => import("./m-bando-PEA54QVI.js"), "game"],
  ["treo-may", () => import("./m-treo-may-JO6HQT2V.js"), "game"],
  ["truyentong", () => import("./m-portal-ZAHM4EP3.js"), "game"],
  ["phoban", () => import("./m-list-37XVM3MU.js"), "game"],
  ["como", () => import("./m-como-3NV6PF72.js"), "game"],
  ["nhac-man-hinh-chinh", () => import("./m-nhac-man-hinh-chinh-7N4Z3OZY.js"), "game"],
  ["tai", () => import("./m-tai-D4OFOHVJ.js"), "game"],
  ["dang-nhap", () => import("./m-dang-nhap-KHREKFHE.js"), "game"],
  ["web-login", () => import("./m-web-login-ZYQKXINX.js"), "web-login"],
  ["trinh-duyet-nhung", () => import("./trinh-duyet-nhung-Z5R56FUV.js"), "web-login"],
  ["trinh-duyet-nhung", () => import("./trinh-duyet-nhung-Z5R56FUV.js"), "game"],
  ["nhan-vat", () => import("./m-nhan-vat-6SJG7PT3.js"), "game"],
  ["chat", () => import("./m-chat-QGTDWOUV.js"), "game"],
  ["hoat-dong", () => import("./m-hoat-dong-HJDLPEJF.js"), "game"],
  ["am-luong", () => import("./m-am-luong-236XN577.js"), "game"],
  ["thiet-lap", () => import("./m-thiet-lap-2KWAVG4I.js"), "game"],
  ["vo-cong", () => import("./m-vo-cong-ZP2OS2H7.js"), "game"],
  ["lien-dau", () => import("./m-lien-dau-VTYN6X4F.js"), "game"],
  ["cong-thanh", () => import("./m-cong-thanh-4JXHQBQG.js"), "game"],
  ["hao-huu", () => import("./m-hao-huu-KETGBI5E.js"), "game"],
  ["su-do", () => import("./m-su-do-4X3AKBOA.js"), "game"],
  ["hop-moi", () => import("./m-hop-moi-JISCR4AI.js"), "game"],
  ["tuong-tac", () => import("./m-tuong-tac-XXIIFUDD.js"), "game"],
  ["thu-cuoi", () => import("./m-thu-cuoi-IYJ3OMKX.js"), "game"],
  ["bang-hoi", () => import("./m-bang-hoi-BOZY64WV.js"), "game"],
  ["co-bang", () => import("./m-co-bang-SOXQ2QV7.js"), "game"],
  ["hslk", () => import("./m-hslk-U5BEY7HC.js"), "game"],
  ["phao", () => import("./m-phao-RBQVWLOV.js"), "game"],
  ["gio-nhan-doi", () => import("./m-gio-nhan-doi-B3ZOAFCS.js"), "game"],
  ["xem-tin", () => import("./m-xem-tin-Y6HGXFYO.js"), "game"],
  ["thanh-tuu", () => import("./m-thanh-tuu-TL37TIN7.js"), "game"],
  ["tui-thanh-tuu", () => import("./m-tui-thanh-tuu-MCKY7XQW.js"), "game"],
  ["phuc-loi", () => import("./m-phuc-loi-T5MWNJ36.js"), "game"],
  ["hom-tu-chon", () => import("./m-hom-tu-chon-VZSMVO63.js"), "game"],
  ["tui-nhu-y", () => import("./m-tui-nhu-y-W7FWOGK6.js"), "game"],
  ["vo-cong-don", () => import("./m-vo-cong-don-DF5DOHTR.js"), "game"],
  ["hanh-ly", () => import("./m-hanh-ly-4SWZDXI3.js"), "game"],
  ["da-quy", () => import("./m-da-quy-NUSCC4GW.js"), "game"],
  ["hop-vat-pham", () => import("./m-hop-vat-pham-IX7EMLU6.js"), "game"],
  ["than-binh", () => import("./m-than-binh-ONSWK6P4.js"), "game"],
  ["xa-loi", () => import("./m-xa-loi-XHYEF4UJ.js"), "game"],
  ["tay-luyen-than-long", () => import("./m-tay-luyen-than-long-EYVYVKUX.js"), "game"],
  ["duc-lo", () => import("./m-duc-lo-GFIWJOU7.js"), "game"],
  ["khoa-ruong", () => import("./m-khoa-ruong-OB5P4OIO.js"), "game"],
  ["giao-dich", () => import("./m-giao-dich-7HQD3VQX.js"), "game"],
  ["rut-tpoint", () => import("./m-rut-tpoint-XDE34HTM.js"), "game"],
  ["thu-khoa", () => import("./m-thu-khoa-JVQPT7T2.js"), "game"],
  ["mua-do", () => import("./m-mua-do-3K7QXKRZ.js"), "game"],
  ["nguyen-bao", () => import("./m-nguyen-bao-ORQ56DYS.js"), "game"],
  ["tran-pham", () => import("./m-tran-pham-CF5NSZHJ.js"), "game"],
  ["npc", () => import("./m-dialog-NENHT33H.js"), "game"],
  ["xep-hang", () => import("./m-xep-hang-S5VE7L24.js"), "game"],
  ["dua-top", () => import("./m-dua-top-BPCNYQYD.js"), "game"],
  ["nap-tich-luy", () => import("./m-nap-tich-luy-GYLLYVMI.js"), "game"],
  ["tieu-phi", () => import("./m-tieu-phi-FLZNX5CD.js"), "game"],
  ["nhiem-vu", () => import("./m-nhiem-vu-YFHZZEEY.js"), "game"],
  ["cisha", () => import("./m-cisha-E56OCK4B.js"), "game"],
  ["nhiem-vu-vong", () => import("./m-vong-EJRGKKOQ.js"), "game"],
  ["van-tieu", () => import("./m-van-tieu-QMWCP2GT.js"), "game"],
  ["to-doi", () => import("./m-to-doi-OFXXVTK3.js"), "game"],
  ["thuoc-tinh", () => import("./m-nhan-vat-CR4ZPVS4.js"), "game"],
  ["kenh", () => import("./m-kenh-WUYUOQUT.js"), "game"],
  ["anh-dai-dien", () => import("./m-anh-dai-dien-32JQORC5.js"), "game"],
  ["xem-nguoi-khac", () => import("./m-xem-JXM5LBR2.js"), "game"],
  ["binh-khi", () => import("./m-binh-khi-OSM3ITLS.js"), "game"],
  ["ban-hang", () => import("./m-bb-ban-hang-NJDA7OPN.js"), "game"],
  ["doi-ten", () => import("./m-doi-ten-4QMOKNHK.js"), "game"],
  ["tai-tao-cam", () => import("./m-ttb-cam-JFV5WBNU.js"), "game"],
  ["the-thuoc-tinh", () => import("./m-ttb-the-W3S7JZ4P.js"), "game"],
  ["thien-chuy", () => import("./m-ttb-chuy-ED254CUA.js"), "game"],
  ["bua-may-man", () => import("./m-ttb-bua-IXL7ASZH.js"), "game"],
  ["the-do-dang", () => import("./m-the-do-dang-CFQ7VR5C.js"), "game"],
  ["tam-bao", () => import("./m-tam-bao-ZB63B5OP.js"), "game"],
  ["chien-hon", () => import("./m-chien-hon-6MAF3B54.js"), "game"],
  ["cuong-hoa", () => import("./m-cuong-hoa-IWGSUUYO.js"), "game"],
  ["kinh-mach", () => import("./m-kinh-mach-7AC327YR.js"), "game"],
  ["ren-luyen", () => import("./m-ren-luyen-D4O5S5ZC.js"), "game"],
  ["canh-gioi", () => import("./m-canh-gioi-HDVHUCMW.js"), "game"],
  ["dan-dien", () => import("./m-dan-dien-6U423634.js"), "game"],
  ["tro-chien", () => import("./m-tro-chien-LDWI6OEP.js"), "game"],
  ["tro-chien-phu", () => import("./m-tro-chien-phu-HX7QZX5G.js"), "game"],
  ["bi-quan", () => import("./m-bi-quan-WWRRQ2LJ.js"), "game"],
  ["quan-dinh", () => import("./m-quan-dinh-PFIMTQL7.js"), "game"],
  ["cong-phap", () => import("./m-cong-phap-G32CDZEP.js"), "game"],
  ["do-co", () => import("./m-do-co-UVPA52VF.js"), "game"],
  ["suc-manh", () => import("./m-suc-manh-RFDUU47W.js"), "game"],
  ["so-sanh", () => import("./m-so-sanh-P6DP7BIZ.js"), "game"],
  ["cua-hang", () => import("./m-cua-hang-AVLKB4NM.js"), "game"],
  ["sua-do", () => import("./m-sua-do-KO4QA652.js"), "game"],
  ["song-tu", () => import("./m-song-tu-QEXMQBPK.js"), "game"],
  ["danh-vong", () => import("./m-danh-vong-CW2V4P5B.js"), "game"],
  ["hon-nhan", () => import("./m-hon-nhan-JDTQEBOO.js"), "game"],
  ["tiec-cuoi", () => import("./m-tiec-cuoi-EBC3B7P6.js"), "game"],
  ["tang-hoa", () => import("./m-tang-hoa-F6UBFEQ4.js"), "game"],
  ["hong-bao", () => import("./m-hong-bao-64KNKZDC.js"), "game"],
  ["ds-buff", () => import("./m-ds-buff-KSC3FZIS.js"), "game"],
  ["hom-thu", () => import("./m-thu-5GWP3FBV.js"), "game"],
];
function at(s) {
  let u = v(h("div", "mk-thanh"), { x: s.x, y: s.y, w: s.w || 108, h: s.h || 8 }),
    w = h("div", "mk-thanh-day"),
    x = h("div", "mk-thanh-chu");
  (u.append(w, x),
    s.mau && s.mau !== "xanh" && w.classList.add(s.mau === "do" ? "is-do" : "is-vang"));
  let y = 0,
    C = 1,
    D = () => {
      let N = C > 0 ? Math.max(0, Math.min(1, y / C)) : 0;
      ((w.style.width = "calc((100% - 2px) * " + N + ")"),
        (w.style.display = N > 0 ? "" : "none"),
        s.chu === "so"
          ? (x.textContent = y + "/" + C)
          : s.chu !== "khong" && (x.textContent = Math.floor(N * 100) + "%"));
    },
    E = {
      el: u,
      datGiaTri(N, O) {
        ((y = Number(N) || 0), O != null && (C = Number(O) || 0), D());
      },
    };
  return (E.datGiaTri(s.giaTri || 0, s.toiDa != null ? s.toiDa : 1), s.vao && s.vao.append(u), E);
}
function nn(s) {
  let u = s.co || 58,
    w = v(h("div", "mk-sao"), { x: s.x, y: s.y, w: u, h: Math.round((u * 57) / 58) }),
    x = {
      el: w,
      datCap(y) {
        let C = Math.max(1, Math.min(7, Math.round(y) || 1));
        w.style.backgroundImage = "var(--mk-i-sao-" + C + ")";
      },
    };
  return (x.datCap(s.cap), s.vao && s.vao.append(w), x);
}
function en(s) {
  let u = s.buoc || 29.035,
    w = v(h("div", "mk-abs"), { x: s.x, y: s.y, w: (s.tong - 1) * u + 24, h: 24 }),
    x = [];
  for (let C = 0; C < s.tong; C++) {
    let D = v(h("div", "mk-sao-nho"), { x: C * u, y: 0 });
    (x.push(D), w.append(D));
  }
  let y = {
    el: w,
    datSang(E) {
      x.forEach((N, O) => N.classList.toggle("is-bat", O < E));
    },
  };
  return (y.datSang(s.sang || 0), s.vao && s.vao.append(w), y);
}
function on(w) {
  let x = P({ full: !0, an: !0, ten: "mk-kd" + (w.ten ? "\x20" + w.ten : "") }),
    C = h("div", "mk-cs mk-kd-cs");
  C.append(h("div", "mk-cs-than"), h("div", "mk-cs-top"));
  let D = h("div", "mk-cs-tieu-de"),
    E = A(w.tieuDe || "", "tieu-de");
  (D.append(E), C.append(D));
  let N = h("div", "mk-kd-noi"),
    O = h("div", "mk-kd-trai");
  w.rongThe && O.style.setProperty("--mk-kd-the-w", String(w.rongThe));
  let Y = h("div", "mk-kd-day-the"),
    a0 = h("div", "mk-kd-duoi-trai");
  O.append(Y, a0);
  let a1 = h("div", "mk-kd-than"),
    a2 = w.phai ? h("div", "mk-kd-phai") : null;
  (N.append(O, a1),
    a2 && N.append(a2),
    (!w.the || w.the.length === 0) && O.classList.add("hidden"),
    C.append(N),
    x.append(C));
  let a3 = [],
    a4 = -1,
    a5 = {
      nodes: a3,
      get chon() {
        return a4;
      },
      datChon(a8) {
        ((a4 = a8),
          a3.forEach((a9, aa) => {
            (a9.classList.toggle("is-chon", aa === a8),
              (a9.firstChild.className = "mk-chu mk-chu--the-trai" + (aa === a8 ? "-chon" : "")));
          }));
      },
      datChu(a8, a9) {
        a3[a8] && B(a3[a8].firstChild, a9);
      },
      hien(a8, a9) {
        a3[a8] && a3[a8].classList.toggle("hidden", !a9);
      },
      them(a8) {
        let a9 = a3.length,
          aa = S(h("button", "mk-kd-the"));
        return (
          (aa.type = "button"),
          aa.append(A(a8, "the-trai")),
          aa.addEventListener("click", () => {
            (a9 === a4 && !w.chamLai) || (a5.datChon(a9), w.onChon && w.onChon(a9));
          }),
          a3.push(aa),
          Y.append(aa),
          O.classList.remove("hidden"),
          a9
        );
      },
    };
  ((w.the || []).forEach((a8) => a5.them(a8)),
    a3.length && a5.datChon(w.chon != null ? w.chon : 0));
  let a6 = {
      el: x,
      cs: C,
      noi: N,
      trai: O,
      duoiTrai: a0,
      than: a1,
      phai: a2,
      the: a5,
      nutDong: null,
      them(...a8) {
        return (a1.append(...a8), a6);
      },
      tieuDe(a8) {
        B(E, a8);
      },
      get mo() {
        return !x.classList.contains("hidden");
      },
      hien() {
        (x.classList.contains("hidden") && J(x), x.classList.remove("hidden"), m(x));
      },
      an() {
        x.classList.add("hidden");
      },
      dong() {
        x.classList.contains("hidden") || (x.classList.add("hidden"), w.onDong && w.onDong());
      },
      huy() {
        x.remove();
      },
    },
    a7 = S(h("button", "mk-close"));
  return (
    (a7.type = "button"),
    a7.setAttribute("aria-label", "Đóng"),
    a7.addEventListener("click", () => a6.dong()),
    C.append(a7),
    (a6.nutDong = a7),
    tt(x, C),
    a6
  );
}
function an(s = {}) {
  let u = h("div", "mk-ds mk-kd-cuon" + (s.ten ? "\x20" + s.ten : "")),
    w = h("div", "mk-kd-cuon-nhin"),
    x = h("div", "mk-kd-cuon-noi");
  (w.append(x), u.append(w));
  let y = new e({ parent: u, viewport: w, content: x, x: 0, y: 0, height: 100 }),
    C = {
      el: u,
      noi: x,
      vs: y,
      capNhat(D = !1) {
        y.update(x.offsetHeight || 0, D);
      },
    };
  return (s.vao && s.vao.append(u), C);
}
function rn(s, u, w) {
  let x = h(/^mk-kd-(nhan|so|ten|cam|xanh)\b/.test(s) ? "span" : "div", s, u);
  return (w && w.append(x), x);
}
function sn(s) {
  let u = T({ kieu: "to", ...s });
  return (
    u.style.removeProperty("width"),
    u.style.removeProperty("height"),
    s.rong && u.classList.add("mk-kd-rong"),
    s.to && u.classList.add("mk-kd-to"),
    u
  );
}
function cn(s = {}) {
  let u = at({ x: 0, y: 0, giaTri: s.giaTri, toiDa: s.toiDa, chu: "khong", vao: s.vao });
  return (
    u.el.style.removeProperty("width"),
    u.el.style.removeProperty("height"),
    u.el.style.removeProperty("left"),
    u.el.style.removeProperty("top"),
    u
  );
}
function un(s) {
  let u = S(h("button", "mk-dien mk-kd-tha"));
  ((u.type = "button"),
    s.nhan && u.setAttribute("aria-label", s.nhan),
    s.rong && (u.style.width = "calc(" + s.rong + " * var(--r))"));
  let w = h("span", "", "");
  u.append(w);
  let x = s.ds || [],
    y = {
      el: u,
      giaTri: s.giaTri,
      datDs(C) {
        ((x = C), y.datChon(y.giaTri));
      },
      datChon(C) {
        y.giaTri = C;
        let D = x.find((E) => E.giaTri === C);
        w.textContent = D ? D.chu : "";
      },
    };
  return (
    u.addEventListener("click", () => {
      if (!x.length) return;
      let C = (s.rong || 80) + 12;
      ot({
        neo: u,
        w: Math.round((C * H().hit) / 40),
        to: !0,
        chon: x.findIndex((D) => D.giaTri === y.giaTri),
        ds: x.map((D) => ({
          chu: D.chu,
          onBam: () => {
            (y.datChon(D.giaTri), s.onChon(D.giaTri));
          },
        })),
      });
    }),
    y.datChon(s.giaTri),
    s.vao && s.vao.append(u),
    y
  );
}
var gt = new WeakMap(),
  pn = [];
function hn(s, u) {
  pn.push({ el: s, nhan: u });
}
var Dn = 10,
  Tn = {
    "#ffffff": 1,
    trang: 1,
    trắng: 1,
    1: 1,
    "#1e90ff": 2,
    lam: 2,
    2: 2,
    "#00ff00": 3,
    luc: 3,
    lục: 3,
    3: 3,
    "#9933fa": 4,
    tim: 4,
    tím: 4,
    4: 4,
    "#ffd700": 5,
    cam: 5,
    5: 5,
    đỏ: 6,
    do: 6,
    6: 6,
  },
  Mn = ["", "trang", "lam", "luc", "tim", "cam", "cam"],
  En = ["trang", "lam", "luc", "tim", "cam"].map((s) => "pc-" + s);
function Sn(s) {
  return Tn[String(s ?? "").toLowerCase()] || 0;
}
function ft(u = {}) {
  let w = u.co || 60,
    x = v(h("div", "mk-o"), { x: u.x, y: u.y, w: w, h: w }),
    y = h("div", "mk-o-hinh"),
    C = h("div", "mk-o-sang"),
    D = h("div", "it-light");
  ((D.style.transform = "scale(" + (w - 8) / 35 + ")"), C.append(D));
  let E = h("div", "mk-o-khoa"),
    N = h("div", "mk-o-so");
  (x.append(y, C, E, N),
    M(x, w, w, u.khe),
    u.onBam && ((x.dataset.vlTap = "1"), x.addEventListener("click", (Y) => u.onBam(Y))),
    u.onGiu &&
      x.addEventListener("contextmenu", (Y) => {
        (Y.preventDefault(), u.onGiu(Y));
      }));
  let O = {
    el: x,
    coDo: !1,
    datDo(Y = {}) {
      ((O.coDo = !!Y.hinh), (y.style.backgroundImage = Y.hinh ? 'url("' + Y.hinh + "\x22)" : ""));
      let a0 = Sn(Y.pc),
        a1 = a0 ? "pc-" + Mn[a0] : "";
      En.forEach((a4) => x.classList.toggle(a4, a4 === a1));
      let a2 = Y.hinh && typeof Y.pc == "number" ? a0 : 0;
      for (let a4 = 2; a4 <= 6; a4++) C.classList.toggle("it-q" + a4, a2 === a4);
      (f(D, a2), E.classList.toggle("is-khoa", !!Y.khoa));
      let a3 = Y.so;
      ((N.textContent =
        a3 != null && a3 !== "" && (Y.hienMot || Number(a3) !== 1) ? String(a3) : ""),
        x.classList.toggle("is-chon", !!Y.chon),
        x.classList.toggle("is-tat", !!Y.tat),
        x.classList.toggle("is-chua-mo", !!Y.chuaMo),
        x.classList.toggle("is-het-han", !!Y.hetHan),
        Y.nhan ? x.setAttribute("aria-label", Y.nhan) : x.removeAttribute("aria-label"));
    },
    datChon(Y) {
      x.classList.toggle("is-chon", !!Y);
    },
  };
  return (O.datDo(u), u.vao && u.vao.append(x), O);
}
function dn(w) {
  let x = w.co || 60,
    C = w.buocX || x + 1,
    D = w.buocY || x + 1,
    E = w.cot * w.hang,
    N = v(h("div", "mk-luoi"), { x: w.x, y: w.y, w: (w.cot - 1) * C + x, h: (w.hang - 1) * D + x }),
    O = 0,
    Y = w.tong,
    a0 = [];
  for (let a9 = 0; a9 < E; a9++) {
    let aa = ft({
      x: (a9 % w.cot) * C,
      y: Math.floor(a9 / w.cot) * D,
      co: x,
      khe: Math.min(C, D) - x,
      onBam: w.onBam ? (ab) => w.onBam(O * E + a9, ab) : null,
      onGiu: w.onGiu ? (ab) => w.onGiu(O * E + a9, ab) : null,
    });
    (a0.push(aa), N.append(aa.el));
  }
  let a1 = null;
  w.dem && (a1 = v(h("div", "mk-luoi-trang"), { x: w.dem.x, y: w.dem.y }));
  let a2 = {
    el: N,
    dem: a1,
    cells: a0,
    get trang() {
      return O;
    },
    get soTrang() {
      return W(Y, E);
    },
    ve() {
      for (let ab = 0; ab < E; ab++) {
        let ac = O * E + ab,
          ad = ac < Y ? w.layDo(ac) || {} : { tat: !1 };
        (a0[ab].datDo(ad), a0[ab].el.classList.toggle("hidden", ac >= Y));
      }
    },
    sangTrang(ab) {
      let ac = W(Y, E),
        ad = Math.max(0, Math.min(ac - 1, ab));
      if (ad === O) {
        a2.ve();
        return;
      }
      ((O = ad), a2.ve(), w.onTrang && w.onTrang(O));
    },
    datTong(ab) {
      ((Y = ab), a2.sangTrang(Math.min(O, W(Y, E) - 1)));
    },
    datDem(ab, ac) {
      a1 && (a1.textContent = ab + "/" + ac);
    },
  };
  (a0.forEach((ab, ac) => gt.set(ab.el, { luoi: a2, k: ac })),
    (a2.keo = w.keo || null),
    (a2.chiSo = (ab) => O * E + ab));
  let a3 = 0,
    a4 = 0,
    a5 = -1,
    a6 = null,
    a7 = 0,
    a8 = () => {
      (a6 && a6.ghost && a6.ghost.remove(), (a6 = null));
    };
  return (
    N.addEventListener("pointerdown", (ab) => {
      ((a5 = ab.pointerId), (a3 = ab.clientX), (a4 = ab.clientY), a8());
      let ac = w.keo && ab.target.closest ? gt.get(ab.target.closest(".mk-o")) : null;
      ac &&
        ac.luoi === a2 &&
        a0[ac.k].coDo &&
        w.keo.duocKeo(a2.chiSo(ac.k)) &&
        (a6 = { id: ab.pointerId, k: ac.k, x: ab.clientX, y: ab.clientY, ghost: null });
    }),
    w.keo &&
      (window.addEventListener(
        "pointermove",
        (ab) => {
          if (!(!a6 || ab.pointerId !== a6.id)) {
            if (!a6.ghost) {
              if (
                Math.hypot(ab.clientX - a6.x, ab.clientY - a6.y) * ht(document.documentElement) <
                Dn
              )
                return;
              let ac = a0[a6.k].el,
                ad = ac.getBoundingClientRect(),
                ae = document.createElement("div");
              ((ae.style.cssText =
                "position:fixed;z-index:99999;pointer-events:none;opacity:.85;width:" +
                ad.width +
                "px;height:" +
                ad.height +
                "px;background:" +
                getComputedStyle(ac.querySelector(".mk-o-hinh")).backgroundImage +
                " center/contain no-repeat"),
                document.body.append(ae),
                (a6.ghost = ae),
                (a6.w = ad.width),
                (a6.h = ad.height),
                w.keo.batDau && w.keo.batDau(a2.chiSo(a6.k)));
            }
            ((a6.ghost.style.left = ab.clientX - a6.w / 2 + "px"),
              (a6.ghost.style.top = ab.clientY - a6.h / 2 + "px"));
          }
        },
        !0,
      ),
      window.addEventListener(
        "pointerup",
        (ab) => {
          if (!a6 || ab.pointerId !== a6.id) return;
          let ac = a6;
          if ((a8(), !ac.ghost)) return;
          a7 = Date.now();
          let ad = (ag) => {
            (ag.stopPropagation(), ag.preventDefault());
          };
          (window.addEventListener("click", ad, !0),
            setTimeout(() => window.removeEventListener("click", ad, !0), 400));
          let ae = document.elementFromPoint(ab.clientX, ab.clientY),
            af = ae && ae.closest ? gt.get(ae.closest(".mk-o")) : null;
          if (af && af.luoi.keo && !(af.luoi === a2 && af.k === ac.k))
            af.luoi.keo.nhan(
              w.keo.loai,
              w.keo.slotOf(a2.chiSo(ac.k)),
              af.luoi.keo.slotOf(af.luoi.chiSo(af.k)),
            );
          else {
            if (!af && ae) {
              let ag = pn.find((ah) => ah.el.contains(ae));
              ag && ag.nhan(w.keo.loai, w.keo.slotOf(a2.chiSo(ac.k)));
            }
          }
        },
        !0,
      ),
      window.addEventListener(
        "pointercancel",
        (ab) => {
          a6 && ab.pointerId === a6.id && a8();
        },
        !0,
      )),
    N.addEventListener("pointerup", (ab) => {
      if (ab.pointerId !== a5 || ((a5 = -1), Date.now() - a7 < 100)) return;
      let ac = N.getBoundingClientRect(),
        ad = ac.width > 0 && N.offsetWidth > 0 ? ac.width / N.offsetWidth : 1,
        ae = (ab.clientX - a3) / ad,
        af = (ab.clientY - a4) / ad;
      if (Math.abs(ae) > 60 && Math.abs(ae) > Math.abs(af) * 1.5) {
        a2.sangTrang(O + (ae < 0 ? 1 : -1));
        let ag = (ah) => {
          (ah.stopPropagation(), ah.preventDefault());
        };
        (N.addEventListener("click", ag, !0),
          setTimeout(() => N.removeEventListener("click", ag, !0), 400));
      }
    }),
    a2.ve(),
    w.vao && (w.vao.append(N), a1 && w.vao.append(a1)),
    a2
  );
}
var it = 25;
function ln(w) {
  let x = w.dongCao || 37,
    C = w.khe || 0,
    D = v(h("div", "mk-ds"), { x: w.x, y: w.y, w: w.w, h: w.h }),
    E = v(h("div", "mk-abs"), { x: 0, y: 0, w: w.rong || w.w - it - 4, h: w.h });
  E.style.overflow = "hidden";
  let N = h("div", "mk-ds-noi");
  (N.style.setProperty("--mk-dong-khe", C + "px"), E.append(N), D.append(E));
  let O = w.thanh || { x: w.w - it, y: 0, h: w.h },
    Y = new e({ parent: D, viewport: E, content: N, x: O.x, y: O.y, height: O.h, vuot: !0 }),
    a0 = Y.update.bind(Y);
  Y.update = (a7, a8) => {
    a0(a7, a8);
    let a9 = w.thanh ? w.thanh.h : Y.height;
    ((Y.node.style.height = a9 + "px"), d(Y, a9));
  };
  let a1 = [],
    a2 = w.chon != null ? w.chon : -1,
    a3 = [],
    a4 = [],
    a5 = [],
    a6 = {
      el: D,
      vs: Y,
      rows: a5,
      get chon() {
        return a2;
      },
      datDs(a7, a8 = !1) {
        ((a1 = a7 || []),
          (N.textContent = ""),
          (a5.length = 0),
          (a3 = a1.map((a9) => (w.caoDong ? w.caoDong(a9) : x))),
          (a4 = a3.map((a9, aa) => a3.slice(0, aa).reduce((ab, ac) => ab + ac + C, 0))),
          a1.forEach((a9, aa) => {
            let ab = h(
              "div",
              w.kieu === "tron" || w.kieu === "ds" ? "mk-dong mk-dong--" + w.kieu : "mk-dong",
            );
            ((ab.style.height = a3[aa] + "px"),
              w.kieu === "tron" && ((ab.style.background = "none"), (ab.style.boxShadow = "none")),
              w.veDong(a9, aa, ab),
              w.onChon &&
                ((ab.dataset.vlTap = "1"),
                ab.addEventListener("click", () => {
                  (a6.datChon(aa), w.onChon(a1[aa], aa));
                })),
              ab.classList.toggle("is-chon", aa === a2),
              a5.push(ab),
              N.append(ab));
          }),
          Y.update(a1.length ? a4[a1.length - 1] + a3[a1.length - 1] : 0, a8));
      },
      datChon(a7) {
        ((a2 = a7), a5.forEach((a8, a9) => a8.classList.toggle("is-chon", a9 === a7)));
      },
      cuonToi(a7) {
        let a8 = a4[a7] || 0,
          a9 = a3[a7] || x;
        a8 < Y.offset
          ? Y.setOffset(a8)
          : a8 + a9 > Y.offset + Y.height && Y.setOffset(a8 + a9 - Y.height);
      },
    };
  return (a6.datDs(w.ds || []), w.vao && w.vao.append(D), a6);
}
var mn = null;
function Pn(s) {
  g({ dang: j, dung: Qt });
  let u = Pt(s || {});
  if (!mn) {
    let w = (s && s.trang) || "game";
    mn = u.then(() =>
      Promise.all(
        tn
          .filter((x) => x[2] === w)
          .map(([x, y]) =>
            y()
              .then((C) => C.dung(s || {}))
              .catch((C) => {
                n(C, { where: "m:" + x });
              }),
          ),
      ),
    );
  }
  return u;
}
export {
  Dt as a,
  Tt as b,
  Mt as c,
  $ as d,
  Z as e,
  Et as f,
  _ as g,
  W as h,
  q as i,
  ut as j,
  pt as k,
  j as l,
  V as m,
  H as n,
  Q as o,
  h as p,
  v as q,
  A as r,
  B as s,
  S as t,
  M as u,
  Nt as v,
  J as w,
  tt as x,
  Gt as y,
  P as z,
  R as A,
  Wt as B,
  $t as C,
  _t as D,
  qt as E,
  T as F,
  et as G,
  Rt as H,
  Yt as I,
  nt as J,
  zt as K,
  Ut as L,
  Zt as M,
  mt as N,
  Ft as O,
  jt as P,
  ot as Q,
  Vt as R,
  Jt as S,
  at as T,
  nn as U,
  en as V,
  on as W,
  an as X,
  rn as Y,
  sn as Z,
  cn as _,
  un as $,
  hn as aa,
  ft as ba,
  dn as ca,
  it as da,
  ln as ea,
  Pn as fa,
  Nn as ga,
};
