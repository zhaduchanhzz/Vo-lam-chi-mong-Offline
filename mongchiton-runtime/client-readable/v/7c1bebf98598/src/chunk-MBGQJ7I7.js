import { f as c } from "./chunk-QNC2KIPX.js";
import { t as d } from "./chunk-M2HFZX25.js";
import {
  d as e,
  g as f,
  h as g,
  i as h,
  k as i,
  n as k,
  o as l,
  p as m,
  s as n,
  t as o,
  u as p,
} from "./chunk-ZJQM76WU.js";
import { a as r } from "./chunk-NN7TV2QZ.js";
import { a as s } from "./chunk-22EERFU2.js";
import {
  I as t,
  K as u,
  L as v,
  v as w,
  w as x,
  x as z,
  y as A,
  z as C,
} from "./chunk-DUIZS5LM.js";
import {
  d as F,
  f as I,
  g as J,
  l as O,
  m as S,
  n as T,
  o as Z,
  p as a0,
  r as a1,
  s as a2,
  t as a3,
  u as a4,
  v as a5,
  w as a6,
} from "./chunk-XLVHUKE3.js";
var as = 1500,
  Wn = /^[0-9A-Za-z._-]{1,32}$/,
  Ce = null;
function fs() {
  if (w) return (S(v ? ["*"] : []), Promise.resolve(Wn.test(x) ? x : ""));
  let a7;
  try {
    ((a7 = fetch(u("boot.json")).then((a8) => (a8.ok ? a8.json() : null))),
      O(a7.then((a8) => !!(a8 && a8.dataEnc))),
      S(a7.then((a8) => (a8 && Array.isArray(a8.resEnc) ? a8.resEnc : []))));
  } catch {
    return Promise.resolve("");
  }
  return a7
    .then((a8) =>
      a8 && typeof a8.clientBuild == "string" && Wn.test(a8.clientBuild) ? a8.clientBuild : "",
    )
    .catch(() => "");
}
function _e() {
  return (Ce || (Ce = fs()), Promise.race([Ce, new Promise((a7) => setTimeout(() => a7(""), as))]));
}
function lr(a7, a8) {
  return a8 ? a7 + (a7.includes("?") ? "&" : "?") + "b=" + encodeURIComponent(a8) : a7;
}
function us() {
  try {
    let a7 = globalThis.localStorage,
      a8 = a7.getItem("vlcm_did");
    if (!a8) {
      let a9 = new Uint8Array(12);
      (globalThis.crypto.getRandomValues(a9),
        (a8 = Array.from(a9, (aa) => aa.toString(16).padStart(2, "0")).join("")),
        a7.setItem("vlcm_did", a8));
    }
    return a8;
  } catch {
    return "";
  }
}
function ar(a7) {
  let a8 = us();
  return a8 ? a7 + (a7.includes("?") ? "&" : "?") + "d=" + a8 : a7;
}
typeof location < "u" && typeof fetch == "function" && _e();
var $ = null,
  Oe = !1,
  hs = 0,
  Mt = new Map(),
  zt = !1;
function Bn(a7) {
  ((Oe = !0), $ && ($.terminate(), ($ = null)));
  for (let a8 of Mt.values()) a8(null);
  (Mt.clear(),
    zt ||
      ((zt = !0),
      e(new Error("cổng ảnh: worker không chạy được (" + a7 + "), tải ở luồng chính"), {
        where: "resgate",
      })));
}
function ds() {
  if ($ || Oe) return $;
  if (typeof Worker != "function") return ((Oe = !0), null);
  try {
    $ = t(new URL("./res/resgate.worker.js", import.meta.url));
  } catch (a7) {
    return (Bn(String(a7 && a7.message ? a7.message : a7)), null);
  }
  return (
    ($.onmessage = (a8) => {
      for (let a9 of (a8.data && a8.data.results) || []) {
        let aa = Mt.get(a9.id);
        aa && (Mt.delete(a9.id), aa(a9));
      }
    }),
    ($.onerror = (a8) => {
      (a8 && a8.preventDefault && a8.preventDefault(), Bn((a8 && a8.message) || "lỗi"));
    }),
    $
  );
}
function zn(a7, a8 = !1) {
  return Ie(z("/" + a6(a7)), i(a7), a7, a8);
}
function Ie(a7, a8, a9 = a7, aa = !1) {
  let ab = a1(),
    ac = ab ? ds() : null;
  if (!ac) return Promise.resolve(null);
  let ad = ++hs;
  return new Promise((af) => {
    (Mt.set(ad, (ag) => {
      if (!ag) {
        af(null);
        return;
      }
      let ah = ag.ok && ag.buf ? new Uint8Array(ag.buf, ag.off, ag.len) : null;
      (ag.why &&
        !zt &&
        ((zt = !0),
        e(
          new Error("tài nguyên mã hoá hỏng (" + ag.why + "), thử đường trần"),
          { where: "resgate", what: a9 },
          { text: "Mạng chập chờn, đang tải lại…" },
        )),
        af({
          ok: !!ah,
          status: ag.status,
          data: ah,
          enc: !!ag.enc,
          why: ag.why,
          workerMs: ag.ms || 0,
        }));
    }),
      ac.postMessage({ id: ad, url: a7, plain: a8, k: ab.k, g: ab.g, hi: aa }));
  });
}
var Zn = new Set(["ico", "ui", "map"]),
  Xe = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  ps = "R0lGODlhAQABAIAAAAAAAP",
  M = globalThis,
  Jn = r(M),
  ms = Jn ? 600 : 2000,
  gs = (Jn ? 16 : 48) << 20,
  qt = 6,
  ys = 30000,
  ws = Object.freeze({
    "--res-ui-shu": "ui/xiangyangzhanchang/shu.png",
    "--res-ui-qz-up": "ui/button/mengzhiqianzhuang_up.png",
    "--res-ui-qz-over": "ui/button/mengzhiqianzhuang_over.png",
    "--res-ui-qz-down": "ui/button/mengzhiqianzhuang_down.png",
    "--res-ui-zp-up": "ui/button/20170510/zhenpinshangdian_up.png",
    "--res-ui-zp-over": "ui/button/20170510/zhenpinshangdian_over.png",
    "--res-ui-zp-down": "ui/button/20170510/zhenpinshangdian_down.png",
    "--res-ico-2446": "data/ico_big/ico2446.png",
    "--res-ui-world": "ui/world.jpg",
    "--res-ui-party-help": "ui/partyHelpBg.png",
  }),
  U = new Map(),
  te = 0,
  to = new Map(),
  vs = 0,
  Lt = new Map(),
  eo = new Map(),
  D = [],
  et = [],
  W = [],
  K = 0,
  y = {
    hits: 0,
    loads: 0,
    fails: 0,
    evicted: 0,
    waits: 0,
    maxQueue: 0,
    loadMs: 0,
    loadMaxMs: 0,
    cpuMs: 0,
    workerMs: 0,
    hiN: 0,
    hiWaitMs: 0,
    hiRunMs: 0,
    hiRunMax: 0,
  };
function bs(a7) {
  let a8 = a7.toLowerCase();
  return a8.endsWith(".png") ? "image/png" : a8.endsWith(".gif") ? "image/gif" : "image/jpeg";
}
function xs() {
  for (; U.size > 0 && (U.size > ms || te > gs);) {
    let [a7, a8] = U.entries().next().value;
    (U.delete(a7),
      (te -= a8.bytes),
      y.evicted++,
      setTimeout(() => URL.revokeObjectURL(a8.url), 10000));
  }
}
function Ve(a7) {
  let a8 = to.get(a7);
  if (a8) return (y.hits++, a8.url);
  let a9 = U.get(a7);
  return a9 ? (U.delete(a7), U.set(a7, a9), y.hits++, a9.url) : "";
}
var qn = 2,
  Ms = 6,
  Yt = 0,
  Re = !1;
function ee() {
  for (; K < qt + Ms && et.length > 0;) (K++, et.pop().run("hi"));
  for (; K < qt && D.length > 0;) (K++, D.pop().run(!1));
  if (W.length > 0 && D.length === 0 && et.length === 0 && K < qt && Yt < qn && !Re) {
    Re = !0;
    let a7 = () => {
      for (Re = !1; D.length === 0 && W.length > 0 && K < qt && Yt < qn;)
        (K++, Yt++, W.pop().run(!0));
    };
    typeof M.requestIdleCallback == "function"
      ? M.requestIdleCallback(a7, { timeout: 1000 })
      : setTimeout(a7, 0);
  }
}
var St = new Map(),
  Ls = 500,
  Ne = 0;
function no(a7) {
  let a8 = a7.trim().split(/[\s>+~]+/),
    a9 = a8[a8.length - 1].match(go);
  if (!a9) return "";
  let aa = a9[0].replace(/\\(.)/g, "$1");
  return aa[0] === "." ? aa.slice(1) : aa;
}
function Ts(a7, a8) {
  let a9 = new Map();
  for (let ac of a7)
    if (!a8.has(ac)) {
      for (let ad of St.get(ac.k) || [])
        for (let af of ad.tests) {
          let ag = no(af);
          if (ag) {
            let ah = a9.get(ag);
            ah ? ah.push([ac, af]) : a9.set(ag, [[ac, af]]);
          }
        }
    }
  if (a9.size === 0) return;
  let aa = (aj, ak) => {
      if (aj.getClientRects().length !== 0) {
        for (let [al, am] of ak)
          try {
            !a8.has(al) && aj.matches(am) && a8.add(al);
          } catch {}
      }
    },
    ab = document.getElementsByTagName("*");
  for (let aj = 0; aj < ab.length; aj++) {
    let ak = ab[aj],
      al = ak.classList;
    for (let am = 0; am < al.length; am++) {
      let ap = a9.get(al[am]);
      ap && aa(ak, ap);
    }
    if (ak.id) {
      let aq = a9.get("#" + ak.id);
      aq && aa(ak, aq);
    }
  }
}
function Ze(a7, a8) {
  if (!Lt.has(a7)) return;
  let a9 = St.get(a7) || [];
  (a9.push(a8), St.set(a7, a9));
}
function oo(a7) {
  return !!a7 && a7.isConnected && a7.getClientRects().length > 0;
}
var ne = [],
  oe = new Set(),
  We = new Set(),
  dt = [];
function Lr(a7) {
  a7 && !dt.includes(a7) && dt.push(a7);
}
function ks() {
  let a7 = new Set();
  for (let a8 of dt)
    for (let a9 of a8.querySelectorAll("[class],[id]"))
      (a9.classList.forEach((aa) => a7.add(aa)), a9.id && a7.add("#" + a9.id));
  return a7;
}
function As(a7, a8, a9) {
  return a8 && a8 !== !0 && dt.some((aa) => aa.contains(a8))
    ? !0
    : a7.tests.some((aa) => {
        let ab = no(aa);
        return (
          (!ab || a9.has(ab)) &&
          dt.some((ac) => {
            try {
              return !!ac.querySelector(aa);
            } catch {
              return !1;
            }
          })
        );
      });
}
function so(a7, a8) {
  (ne.push([a7, a8]), ne.length === 1 && queueMicrotask(Ss));
}
function Ss() {
  let a7 = ne;
  ne = [];
  let a8 = !1;
  for (let [a9, aa] of a7) Lt.has(a9) && oo(aa) && (oe.add(a9), (a8 = ro(a9, "hi") || a8));
  a8 && ee();
}
function io() {
  Ne ||
    (W.length === 0 && D.length === 0) ||
    (Ne = setTimeout(() => {
      ((Ne = 0), document.documentElement.getBoundingClientRect());
      let a7 = W.concat(D),
        a8 = new Set();
      for (let aa of a7) {
        let ab = St.get(aa.k);
        ab && ab.some((ac) => oo(ac.el)) && a8.add(aa);
      }
      let a9 = performance.now();
      if (
        (Ts(a7, a8),
        (y.shownChecks = (y.shownChecks || 0) + a7.length),
        (y.shownMs = (y.shownMs || 0) + performance.now() - a9),
        a8.size > 0)
      ) {
        for (let ac of [W, D])
          for (let ad = ac.length - 1; ad >= 0; ad--)
            a8.has(ac[ad]) && et.unshift(ac.splice(ad, 1)[0]);
        ((y.shownMoved = (y.shownMoved || 0) + a8.size), ee());
      }
      io();
    }, Ls));
}
function ro(a7, a8) {
  for (let a9 of a8 === "hi" ? [W, D] : [W]) {
    let aa = a9.findIndex((ab) => ab.k === a7);
    if (aa >= 0) return ((a8 === "hi" ? et : D).push(a9.splice(aa, 1)[0]), !0);
  }
  return !1;
}
function co(a7) {
  let a8 = U.get(a7);
  a8 && (U.delete(a7), (te -= a8.bytes), to.set(a7, a8), (vs += a8.bytes));
}
function Es(a7, a8 = "", a9 = !1) {
  return (
    a9 !== "hi" && oe.has(a8)
      ? (a9 = "hi")
      : (a9 === "soon" || (a9 === !0 && We.has(a8))) && (a9 = !1),
    new Promise((aa) => {
      let ab = performance.now(),
        ac = (ad) => {
          let af = performance.now();
          a7(ad)
            .then(aa, () => aa(null))
            .finally(() => {
              if (ad === "hi") {
                let ag = performance.now();
                (y.hiN++,
                  (y.hiWaitMs += af - ab),
                  (y.hiRunMs += ag - af),
                  (y.hiRunMax = Math.max(y.hiRunMax, ag - af)));
              }
              (K--, ad === !0 && Yt--, ee());
            });
        };
      ((a9 === "hi" ? et : a9 ? W : D).push({ k: a8, run: ac }),
        a9 !== "hi" && io(),
        (y.maxQueue = Math.max(y.maxQueue, D.length + W.length + et.length)),
        ee());
    })
  );
}
function Qt(a7) {
  return a7.kind === "res" ? i(a7.rel) : a7.url;
}
async function Cs(a7) {
  let a8 = a3();
  if (a8)
    try {
      let aa = await fetch(z("/" + a5(a7.file, a7.leaf)));
      if (aa.ok) return { ok: !0, status: aa.status, data: F(a8, await aa.arrayBuffer()) };
    } catch {}
  let a9 = await fetch(a7.url);
  return a9.ok
    ? { ok: !0, status: a9.status, data: new Uint8Array(await a9.arrayBuffer()) }
    : { ok: !1, status: a9.status, data: null };
}
async function lo(a7, a8 = !1) {
  y.loads++;
  let a9 = performance.now(),
    aa = await Es(
      async (ac) => {
        let ad = ac === "hi",
          af =
            a7.kind === "res"
              ? await zn(a7.rel, ad)
              : await Ie(z("/" + a5(a7.file, a7.leaf)), a7.url, a7.file + "/" + a7.leaf, ad);
        return af ? ((y.workerMs += af.workerMs || 0), af) : a7.kind === "res" ? m(a7.rel) : Cs(a7);
      },
      a7.k,
      a8,
    ),
    ab = performance.now() - a9;
  return (
    (y.loadMs += ab),
    (y.loadMaxMs = Math.max(y.loadMaxMs, ab)),
    !aa || !aa.ok ? (y.fails++, eo.set(a7.k, performance.now()), null) : aa.data
  );
}
async function _s(a7, a8) {
  let a9 = await lo(a7, a8);
  if (!a9) return "";
  let aa = performance.now(),
    ab = URL.createObjectURL(
      new Blob([a9], { type: a7.kind === "art" ? "image/png" : bs(a7.rel) }),
    );
  return (
    U.set(a7.k, { url: ab, bytes: a9.byteLength }),
    (te += a9.byteLength),
    xs(),
    (y.cpuMs += performance.now() - aa),
    ab
  );
}
function ao(a7) {
  return a7.kind === "res" ? k(a7.rel) : l("art");
}
function Je(a7, a8 = !1) {
  let a9 = typeof a7 == "string" ? uo(a7) : a7,
    aa = Ve(a9.k);
  if (aa) return Promise.resolve(aa);
  let ab = Lt.get(a9.k);
  if (ab) return (a8 !== !0 && ((a8 === "hi" ? oe : We).add(a9.k), ro(a9.k, a8)), ab);
  let ac = eo.get(a9.k);
  return ac !== void 0 && performance.now() - ac < ys
    ? Promise.resolve(Qt(a9))
    : (y.waits++,
      (ab = ao(a9)
        .then((ad) => (ad === "enc" ? _s(a9, a8) : ""))
        .then(
          (ad) => ad || Qt(a9),
          () => Qt(a9),
        )
        .finally(() => {
          (Lt.delete(a9.k), St.delete(a9.k), oe.delete(a9.k), We.delete(a9.k));
        })),
      Lt.set(a9.k, ab),
      ab);
}
async function fo(a7) {
  let a8 = Q(a7);
  if (a8 && (await ao(a8)) === "enc") return lo(a8);
  let a9 = await fetch(a7);
  return a9.ok ? new Uint8Array(await a9.arrayBuffer()) : null;
}
function uo(a7) {
  return { k: "r:" + a7.toLowerCase(), kind: "res", rel: a7, url: i(a7) };
}
function Os(a7) {
  let a8 = a7.slice(a7.lastIndexOf("/") + 1).replace(/\.png$/, "");
  return (
    (a8 = a8
      .replace(/@t\d+$/, "")
      .replace(/@(over|down)$/, "")
      .replace(/@\d+$/, "")),
    a8
  );
}
function Q(a7) {
  if (a7.indexOf("art/") >= 0) {
    let aa = C(a7);
    if (aa && !aa.skin)
      return !(a4("art") || T("art")) || I(aa.file, Os(aa.leaf))
        ? null
        : {
            k: "a:" + aa.file + "\x00" + aa.leaf,
            kind: "art",
            url: a7,
            file: aa.file,
            leaf: aa.leaf,
          };
  }
  let a8 = A(a7);
  if (a8 === "") return null;
  let a9 = a2(a8);
  return Zn.has(a9) && (a4(a9) || T(a9)) ? uo(a8) : null;
}
function Tr(a7) {
  let a8 = X(a7) ? Q(a7) : null;
  return !!a8 && !Ve(a8.k) && T(a8.kind === "art" ? "art" : a2(a8.rel));
}
function Tt(a7) {
  return Ve(a7.k);
}
function X(a7) {
  return typeof a7 == "string" && (a7.indexOf("res/") >= 0 || a7.indexOf("art/") >= 0);
}
var j = new WeakMap(),
  Be = null,
  $t = null,
  ze = null,
  qe = null,
  Is = /^(https?:)?\/\//i;
function Gt(a7, a8) {
  if (a7.crossOrigin === null && typeof a8 == "string" && Is.test(a8)) {
    let a9 = !1;
    try {
      a9 = new URL(a8, document.baseURI).origin !== M.location.origin;
    } catch {
      a9 = !1;
    }
    a9 && (a7.crossOrigin = "anonymous");
  }
  Be.set.call(a7, a8);
}
function $n(a7, a8) {
  let a9 = String(a8);
  if (g(a9)) {
    (j.delete(a7), h(a9, a7.id || a7.className || ""), Gt(a7, f));
    return;
  }
  let aa = X(a9) ? Q(a9) : null;
  if (aa === null) {
    (j.delete(a7), Gt(a7, a8));
    return;
  }
  let ab = performance.now(),
    ac = { value: a9 };
  j.set(a7, ac);
  let ad = Tt(aa);
  if (ad) {
    (Gt(a7, ad), (y.cpuMs += performance.now() - ab));
    return;
  }
  (qe.call(a7, "src"),
    (ac.wait = Je(aa).then((af) => {
      if (j.get(a7) === ac) {
        let ag = performance.now();
        (Gt(a7, af), (y.cpuMs += performance.now() - ag));
      }
    })),
    Ze(aa.k, { el: a7, tests: [] }),
    so(aa.k, a7),
    (y.cpuMs += performance.now() - ab));
}
var pt = /url\(\s*(['"]?)([^'")]*)\1\s*\)/g,
  se = new WeakMap();
function Xt(a7, a8, a9) {
  let aa = se.get(a7);
  if (!aa) {
    if (a9 === null) return;
    ((aa = new Map()), se.set(a7, aa));
  }
  a9 === null ? aa.delete(a8) : aa.set(a8, a9);
}
function kt(a7, a8, a9, aa) {
  if (typeof a9 != "string" || a9.indexOf("url(") < 0 || !X(a9)) {
    (Xt(a7, a8, null), aa(a9));
    return;
  }
  let ab = performance.now();
  try {
    Rs(a7, a8, a9, aa);
  } finally {
    y.cpuMs += performance.now() - ab;
  }
}
function Rs(a7, a8, a9, aa) {
  let ab = [],
    ac = a9.replace(pt, (ak, al, am) => {
      let ap = Q(am);
      return ap === null ? ak : (ab.push(ap), 'url("' + (Tt(ap) || Xe) + "\x22)");
    });
  if (ab.length === 0) {
    (Xt(a7, a8, null), aa(a9));
    return;
  }
  let ad = ab.filter((ak) => Tt(ak) === "");
  if (ad.length === 0) {
    (Xt(a7, a8, null), aa(ac));
    return;
  }
  let af = {};
  (Xt(a7, a8, af), aa(ac));
  let ag = Zt;
  Promise.all(ad.map((ak) => Je(ak, ag))).then(() => (ag ? Hs(aj) : aj()));
  let ah = tn.get(a7);
  if (ah) {
    for (let ak of ad) (Ze(ak.k, { el: ah, tests: [] }), so(ak.k, ah));
  }
  function aj() {
    let al = se.get(a7);
    if (!al || al.get(a8) !== af) return;
    al.delete(a8);
    let am = "";
    try {
      am = a8 === "cssText" ? a7.cssText : a7.getPropertyValue(a8);
    } catch {
      am = "";
    }
    if (am.indexOf(ps) < 0) return;
    let ap = performance.now();
    (aa(
      a9.replace(pt, (aq, au, av) => {
        let aw = Q(av);
        return aw === null ? aq : 'url("' + (Tt(aw) || Qt(aw)) + "\x22)";
      }),
    ),
      (y.cpuMs += performance.now() - ap));
  }
}
var Ns = 250,
  He = [],
  Pe = 0;
function Hs(a7) {
  (He.push(a7),
    Pe ||
      (Pe = setTimeout(() => {
        Pe = 0;
        let a8 = He;
        He = [];
        for (let a9 of a8) a9();
      }, Ns)));
}
function Ps(a7) {
  let a8 = a7.replace(/[A-Z]/g, (a9) => "-" + a9.toLowerCase());
  return a8.startsWith("webkit-") ? "-" + a8 : a8;
}
var Fs = [
    "background",
    "backgroundImage",
    "borderImage",
    "borderImageSource",
    "cursor",
    "listStyleImage",
    "content",
    "maskImage",
    "webkitMaskImage",
  ],
  Y = null,
  ho = null,
  po = new WeakSet(),
  tn = new WeakMap(),
  $e = 0;
function Gn(a7) {
  po.add(a7);
  for (let a8 of Fs) {
    let a9 = Ps(a8);
    try {
      Object.defineProperty(a7, a8, {
        configurable: !0,
        enumerable: !0,
        get() {
          return ho.call(this, a9);
        },
        set(aa) {
          ($e++, kt(this, a9, aa, (ab) => Y.call(this, a9, ab == null ? "" : String(ab), "")));
        },
      });
    } catch {}
  }
}
var Vt = null,
  Kt = !1;
function Ge(a7) {
  let a8 = ze.call(a7, "style");
  if (!a8 || a8.indexOf("url(") < 0 || !X(a8)) return;
  let a9 = a7.style;
  if (a9) {
    tn.set(a9, a7);
    for (let aa = 0; aa < a9.length; aa++) {
      let ab = a9[aa],
        ac = a9.getPropertyValue(ab);
      if (ac.indexOf("url(") >= 0 && X(ac)) {
        let ad = a9.getPropertyPriority(ab);
        kt(a9, ab, ac, (af) => Y.call(a9, ab, af, ad));
      }
    }
  }
}
function mo(a7) {
  if (a7.nodeType === 1 && (Ge(a7), a7.firstElementChild)) {
    for (let a8 of a7.querySelectorAll('[style*="url("]')) Ge(a8);
  }
}
function Ds(a7) {
  for (let a8 of a7)
    if (a8.type === "attributes") Ge(a8.target);
    else {
      for (let a9 of a8.addedNodes) mo(a9);
    }
}
function Us() {
  for (let a7 of [...Zn, "art"]) if (a4(a7) || T(a7)) return !0;
  return !1;
}
var Ke = !1;
function Fe() {
  if (((Ke = Us()), !Vt)) return;
  let a7 = Ke;
  a7 && !Kt
    ? ((Kt = !0),
      Vt.observe(document, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeFilter: ["style"],
      }),
      document.body && mo(document.body))
    : !a7 && Kt && ((Kt = !1), Vt.disconnect());
}
var ie = !1,
  Kn = "";
function ut(a7, a8) {
  for (let a9 = a7; a9; a9 = Object.getPrototypeOf(a9)) {
    let aa = Object.getOwnPropertyDescriptor(a9, a8);
    if (aa) return { owner: a9, d: aa };
  }
  return null;
}
function Ws() {
  if (
    ie ||
    typeof M.HTMLImageElement != "function" ||
    typeof M.HTMLElement != "function" ||
    typeof M.Element != "function" ||
    typeof document > "u"
  )
    return;
  let a7 = ut(M.HTMLImageElement.prototype, "src"),
    a8 = ut(M.HTMLElement.prototype, "style"),
    a9 = document.createElement("div").style,
    aa = Object.getPrototypeOf(a9),
    ab = ut(aa, "setProperty"),
    ac = ut(aa, "getPropertyValue");
  if (
    !a7 ||
    typeof a7.d.set != "function" ||
    !a8 ||
    typeof a8.d.get != "function" ||
    !ab ||
    typeof ab.d.value != "function" ||
    !ac ||
    typeof ac.d.value != "function"
  )
    return;
  ((ie = !0),
    (Be = a7.d),
    (Y = ab.d.value),
    (ho = ac.d.value),
    Object.defineProperty(M.HTMLImageElement.prototype, "src", {
      configurable: !0,
      enumerable: a7.d.enumerable,
      get() {
        let aj = j.get(this);
        if (aj)
          try {
            return new URL(aj.value, document.baseURI).href;
          } catch {
            return aj.value;
          }
        return Be.get.call(this);
      },
      set(aj) {
        $n(this, aj);
      },
    }));
  let ad = M.HTMLImageElement.prototype.decode;
  typeof ad == "function" &&
    (M.HTMLImageElement.prototype.decode = function () {
      let aj = j.get(this);
      return aj && aj.wait ? aj.wait.then(() => ad.call(this)) : ad.call(this);
    });
  let af = M.Element.prototype;
  (($t = af.setAttribute),
    (ze = af.getAttribute),
    (qe = af.removeAttribute),
    (af.setAttribute = function (aj, ak) {
      if (typeof aj == "string") {
        let al = aj.toLowerCase();
        if (al === "src" && this instanceof M.HTMLImageElement) {
          $n(this, ak);
          return;
        }
        if (al === "style" && this.style) {
          kt(this.style, "cssText", String(ak), (am) => $t.call(this, "style", am));
          return;
        }
        if (al === "href" && this instanceof M.HTMLLinkElement) {
          (Qn(this, ak), $t.call(this, aj, ak), Yn(this));
          return;
        }
      }
      $t.call(this, aj, ak);
    }),
    (af.getAttribute = function (aj) {
      if (
        this instanceof M.HTMLImageElement &&
        typeof aj == "string" &&
        aj.toLowerCase() === "src"
      ) {
        let ak = j.get(this);
        if (ak) return ak.value;
      }
      return ze.call(this, aj);
    }),
    (af.removeAttribute = function (aj) {
      if (typeof aj == "string") {
        let ak = aj.toLowerCase();
        ak === "src" ? j.delete(this) : ak === "style" && this.style && se.delete(this.style);
      }
      qe.call(this, aj);
    }));
  let ag = typeof M.HTMLLinkElement == "function" ? ut(M.HTMLLinkElement.prototype, "href") : null;
  ag &&
    typeof ag.d.set == "function" &&
    Object.defineProperty(ag.owner, "href", {
      configurable: !0,
      enumerable: ag.d.enumerable,
      get: ag.d.get,
      set(aj) {
        (Qn(this, aj), ag.d.set.call(this, aj), Yn(this));
      },
    });
  let ah = ut(aa, "cssText");
  if (ah && typeof ah.d.set == "function") {
    let aj = ah.d;
    Object.defineProperty(ah.owner, "cssText", {
      configurable: !0,
      enumerable: aj.enumerable,
      get: aj.get,
      set(ak) {
        kt(this, "cssText", ak, (al) => aj.set.call(this, al));
      },
    });
  }
  if (
    ((ab.owner.setProperty = function (ak, al, am) {
      if (typeof al != "string" || typeof ak != "string") return Y.call(this, ak, al, am);
      let ap = ak.startsWith("--") ? ak : ak.toLowerCase();
      kt(this, ap, al, (aq) => Y.call(this, ak, aq, am === void 0 ? "" : am));
    }),
    Gn(a9),
    ($e = 0),
    (a9.backgroundImage = "none"),
    $e > 0 && a9.getPropertyValue("background-image") === "none")
  ) {
    Kn = "accessor";
    let ak = a8.d.get;
    Object.defineProperty(M.HTMLElement.prototype, "style", {
      configurable: !0,
      enumerable: a8.d.enumerable,
      get() {
        let al = ak.call(this);
        return (Ke && al && !po.has(al) && (Gn(al), tn.set(al, this)), al);
      },
      set(al) {
        ak.call(this).cssText = al;
      },
    });
  } else
    typeof M.MutationObserver == "function" &&
      ((Kn = "observer"), (Vt = new M.MutationObserver(Ds)));
  (Fe(),
    typeof location < "u" && typeof fetch == "function" && _e(),
    a0().then(() => {
      (Fe(), Ue());
    }),
    jn(),
    Ue(),
    J(() => {
      (Fe(), jn(), Ue());
    }));
}
function jn() {
  if (!ie) return;
  let a7 = document.documentElement.style;
  for (let [a8, a9] of Object.entries(ws)) a7.setProperty(a8, 'url("' + z("/res/" + a9) + "\x22)");
}
function Bs(a7) {
  if (a7.indexOf("url(") < 0 || !X(a7)) return !1;
  for (let a8 of a7.matchAll(pt)) if (Q(a8[2]) !== null) return !0;
  return !1;
}
function zs(a7) {
  let a8 = !0;
  return {
    out: a7.replace(pt, (a9, aa, ab) => {
      let ac = Q(ab);
      if (ac === null) return a9;
      let ad = Tt(ac);
      return (ad ? co(ac.k) : (a8 = !1), 'url("' + (ad || Xe) + "\x22)");
    }),
    ready: a8,
  };
}
function qs(a7) {
  let a8 = "";
  for (let a9 = 0; a9 < a7.length;) {
    let aa = a7[a9];
    if (aa === "\x5c") ((a8 += a7.slice(a9, a9 + 2)), (a9 += 2));
    else {
      if (aa === "[" || aa === ":") {
        if (aa === ":") {
          for (a9 += a7[a9 + 1] === ":" ? 2 : 1; a9 < a7.length && /[\w-]/.test(a7[a9]);) a9++;
          if (a7[a9] !== "(") continue;
        }
        let ab = a7[a9],
          ac = ab === "[" ? "]" : ")";
        for (let ad = 0; a9 < a7.length; a9++)
          if (a7[a9] === ab) ad++;
          else {
            if (a7[a9] === ac && --ad === 0) {
              a9++;
              break;
            }
          }
      } else ((a8 += aa), a9++);
    }
  }
  return a8
    .split(",")
    .map((af) => ((af = af.trim()), af === "" || /[>+~]$/.test(af) ? (af + "\x20*").trim() : af));
}
var Zt = !1,
  go = /[.#](?:\\.|[\w-])+/g,
  Et = new Map(),
  je = 0,
  ht = null;
function yo(a7, a8) {
  for (let a9 of a7.tests)
    try {
      for (let aa of a8) {
        if (aa.nodeType === 1 && aa.matches(a9)) return aa;
        let ab = aa.querySelector(a9);
        if (ab) return ab;
      }
    } catch {
      return !0;
    }
  return null;
}
var re = [];
function wo(a7, a8) {
  (re.push([a7, a8]), re.length === 1 && queueMicrotask($s));
}
function $s() {
  let a7 = re;
  re = [];
  let a8 = a7.map(
      ([, aa]) => aa !== !0 && !!aa && aa.isConnected && aa.getClientRects().length > 0,
    ),
    a9 = dt.length > 0 && !a8.every(Boolean) ? ks() : null;
  a7.forEach(([aa, ab], ac) => Gs(aa, ab, a8[ac] ? "hi" : a9 && As(aa, ab, a9) ? "soon" : !0));
}
function Gs(a7, a8 = null, a9 = !0) {
  if (!a7.done) {
    if (((a7.done = !0), a7.held)) {
      je--;
      for (let aa of a7.keys) {
        let ab = Et.get(aa);
        ab && (ab.delete(a7), ab.size === 0 && Et.delete(aa));
      }
    }
    Zt = a9;
    try {
      for (let [ac, ad, af] of a7.props) {
        a7.style.setProperty(ac, ad, af);
        for (let ag of ad.matchAll(pt)) {
          let ah = Q(ag[2]);
          ah !== null &&
            (Je(ah, Zt).then(() => co(ah.k)),
            Ze(ah.k, { el: a8 && a8 !== !0 ? a8 : null, tests: a7.tests }));
        }
      }
    } finally {
      Zt = !1;
    }
    (nt.released++, je === 0 && ht && (ht.disconnect(), (ht = null)));
  }
}
var ce = new Set(),
  le = new Set(),
  Ye = 0,
  Ks = 64;
function js(a7) {
  let a8 = performance.now(),
    a9 = (aa) => {
      aa.id && ce.add("#" + aa.id);
      let ab = aa.classList;
      if (ab) {
        for (let ac = 0; ac < ab.length; ac++) ce.add("." + ab[ac]);
      }
    };
  for (let aa of a7) {
    if (aa.type === "attributes") {
      (a9(aa.target), le.add(aa.target));
      continue;
    }
    for (let ab of aa.addedNodes)
      if (ab.nodeType === 1 && (a9(ab), le.add(ab), ab.firstElementChild)) {
        for (let ac of ab.querySelectorAll("[class],[id]")) a9(ac);
      }
  }
  (Ye || (Ye = setTimeout(Ys, 50)), (nt.mutMs += performance.now() - a8));
}
function Ys() {
  Ye = 0;
  let a7 = performance.now(),
    a8 = [...le].filter((ab) => ab.isConnected);
  a8.length > Ks && (a8 = [document]);
  let a9 = [...ce];
  (ce.clear(), le.clear());
  let aa = new Set();
  for (let ab of a9) {
    let ac = Et.get(ab);
    if (ac) {
      for (let ad of [...ac])
        if (!aa.has(ad)) {
          aa.add(ad);
          let af = yo(ad, a8);
          af && wo(ad, af);
        }
    }
  }
  nt.flushMs += performance.now() - a7;
}
function Qs(a7, a8, a9) {
  let aa = typeof a9 == "string" ? qs(a9) : [],
    ab = new Set(),
    ac = aa.length === 0;
  for (let ag of aa) {
    let ah = ag.match(go);
    ah ? ah.forEach((aj) => ab.add(aj.replace(/\\(.)/g, "$1"))) : (ac = !0);
  }
  let ad = { style: a7, props: a8, tests: aa, keys: ac ? [] : [...ab], held: !1, done: !1 },
    af = ac ? !0 : yo(ad, [document]);
  if (af) {
    wo(ad, af);
    return;
  }
  ((ad.held = !0), je++, nt.held++);
  for (let aj of ad.keys) {
    let ak = Et.get(aj);
    (ak || ((ak = new Set()), Et.set(aj, ak)), ak.add(ad));
  }
  !ht &&
    typeof M.MutationObserver == "function" &&
    ((ht = new M.MutationObserver(js)),
    ht.observe(document, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "id"],
    }));
}
function Xs(a7) {
  let a8 = new Map();
  for (let a9 of a7)
    if (!(!a9.style || typeof a9.selectorText != "string"))
      for (let aa of (a9.style.getPropertyValue("animation-name") || "").split(",")) {
        let ab = aa.trim();
        ab &&
          ab !== "none" &&
          a8.set(ab, a8.has(ab) ? a8.get(ab) + ",\x20" + a9.selectorText : a9.selectorText);
      }
  return a8;
}
function vo(a7, a8) {
  let a9 = null;
  for (let aa of a7) {
    if (aa.cssRules) {
      let ad;
      (typeof aa.name == "string" &&
        typeof CSSKeyframesRule < "u" &&
        aa instanceof CSSKeyframesRule &&
        ((a9 = a9 || Xs(a7)), (ad = a9.get(aa.name))),
        vo(aa.cssRules, ad));
    }
    let ab = aa.style;
    if (!ab) continue;
    let ac = null;
    for (let af = 0; af < ab.length; af++) {
      let ag = ab[af],
        ah = ab.getPropertyValue(ag);
      if (!Bs(ah)) continue;
      let aj = ab.getPropertyPriority(ag),
        ak = zs(ah);
      (Y.call(ab, ag, ak.out, aj), ak.ready || (ac || (ac = [])).push([ag, ah, aj]));
    }
    ac && Qs(ab, ac, a8 !== void 0 ? a8 : aa.selectorText);
  }
}
var nt = { sheets: 0, ms: 0, held: 0, released: 0, mutMs: 0, flushMs: 0 };
function bo(a7) {
  let a8 = null;
  try {
    a8 = a7 && a7.cssRules;
  } catch {
    return;
  }
  if (a8) {
    let a9 = performance.now();
    (vo(a8), nt.sheets++, (nt.ms += performance.now() - a9));
  }
}
function ae() {
  return a4("art") ? "on" : Z() ? (T("art") ? "on" : "off") : "wait";
}
var Ct = new Map();
function xo(a7) {
  Ct.has(a7) || (Ct.set(a7, a7.media), (a7.media = "not all"));
}
var fe = new Map();
function Mo(a7) {
  if (fe.has(a7) || !At(a7)) return;
  let a8 = performance.now(),
    a9 = [],
    aa = (ab) => {
      for (let ac of ab) {
        ac.cssRules && aa(ac.cssRules);
        let ad = ac.style;
        if (ad)
          for (let af = 0; af < ad.length; af++) {
            let ag = ad[af],
              ah = ad.getPropertyValue(ag);
            if (ah.indexOf("url(") >= 0 && X(ah)) {
              let aj = ad.getPropertyPriority(ag);
              (a9.push([ad, ag, ah, aj]),
                Y.call(
                  ad,
                  ag,
                  ah.replace(pt, (ak, al, am) => (X(am) ? 'url("' + Xe + "\x22)" : ak)),
                  aj,
                ));
            }
          }
      }
    };
  (aa(a7.sheet.cssRules), fe.set(a7, a9), (nt.ms += performance.now() - a8));
}
function ue(a7) {
  let a8 = fe.get(a7);
  if (a8) {
    fe.delete(a7);
    for (let [a9, aa, ab, ac] of a8) Y.call(a9, aa, ab, ac);
  }
}
function Yn(a7) {
  String(a7.rel).toLowerCase() === "stylesheet" &&
    !a7.isConnected &&
    !mt.has(a7) &&
    ae() !== "off" &&
    xo(a7);
}
function Qn(a7, a8) {
  if (!(
    a7.crossOrigin !== null ||
    a7.hasAttribute("data-no-cors") ||
    String(a7.rel).toLowerCase() !== "stylesheet"
  ))
    try {
      new URL(String(a8), document.baseURI).origin !== location.origin &&
        (a7.crossOrigin = "anonymous");
    } catch {}
}
var Xn = !1;
function Lo(a7) {
  (mt.add(a7),
    ue(a7),
    Jt(a7),
    Xn ||
      ((Xn = !0),
      e(new Error("CSS ở nguồn khác không đọc được luật (CDN thiếu CORS): " + a7.href), {
        where: "style",
      })));
}
function kr(a7) {
  a7.sheet && !At(a7) && Lo(a7);
}
function Ar() {
  let a7 = 0;
  for (let a8 of Ct.keys()) a8.isConnected && a8.sheet && a7++;
  return a7;
}
function Jt(a7) {
  let a8 = Ct.get(a7);
  a8 !== void 0 && (Ct.delete(a7), (a7.media = a8));
}
function At(a7) {
  try {
    return !!(a7.sheet && a7.sheet.cssRules);
  } catch {
    return !1;
  }
}
var mt = new WeakSet(),
  jt = new WeakSet();
function Qe(a7, a8) {
  if (!(a7.rel !== "stylesheet" || mt.has(a7))) {
    if (a8 === "off") {
      (ue(a7), Jt(a7));
      return;
    }
    if (a7.sheet && !At(a7)) {
      Lo(a7);
      return;
    }
    if (At(a7)) {
      (a8 === "on" ? (ue(a7), mt.add(a7), bo(a7.sheet)) : Mo(a7), Jt(a7));
      return;
    }
    (xo(a7),
      !jt.has(a7) &&
        !At(a7) &&
        (jt.add(a7),
        a7.addEventListener(
          "load",
          () => {
            (jt.delete(a7), Qe(a7, ae()));
          },
          { once: !0 },
        ),
        a7.addEventListener(
          "error",
          () => {
            (jt.delete(a7), Jt(a7));
          },
          { once: !0 },
        )));
  }
}
function Vn(a7, a8) {
  if (!mt.has(a7)) {
    if (a8 === "wait") {
      Mo(a7);
      return;
    }
    (ue(a7), a8 === "on" && (mt.add(a7), bo(a7.sheet)));
  }
}
var De = null;
function Ue() {
  if (!ie || typeof document > "u") return;
  let a7 = ae();
  for (let a8 of document.querySelectorAll('link[rel="stylesheet"]')) Qe(a8, a7);
  for (let a9 of document.querySelectorAll("style")) Vn(a9, a7);
  a7 !== "off" &&
    !De &&
    typeof M.MutationObserver == "function" &&
    ((De = new M.MutationObserver((aa) => {
      let ab = ae();
      for (let ac of aa)
        for (let ad of ac.addedNodes)
          ad.tagName === "LINK" ? Qe(ad, ab) : ad.tagName === "STYLE" && Vn(ad, ab);
    })),
    De.observe(document.head || document.documentElement, { childList: !0 }));
}
Ws();
var de = 30,
  Vs = 120,
  Zs = new Map([["cycle_stage", { ticks: 24, loopFrom: 12 }]]);
function _r(a7) {
  return ln(a7, "program526/skin/skin.tse", "cycle_stage", { mode: "tick" });
}
var en = new Map(),
  To = new Map(),
  Js = new Map(),
  Eo = new Set();
function Co(a7, a8, a9 = "auto") {
  let aa = a7 + "|" + a8 + "|" + a9,
    ab = en.get(aa);
  return (
    ab ||
      ((ab = Promise.resolve()
        .then(() => p(a7))
        .then((ac) => {
          let ad = ac.get(a8);
          if (!ad || ad.error) return null;
          let af = ad.frames > 1 ? ad.frames : 1,
            ag = ad.live ? Zs.get(ad.name) : null,
            ah = ag
              ? ag.ticks
              : ad.live && ad.live.ticks > 1 && ad.live.ticks <= Vs
                ? ad.live.ticks
                : 0,
            aj = a9 === "auto" ? (af > 1 ? "frame" : ah ? "tick" : "") : a9,
            ak = [];
          if (aj === "frame" && af > 1) {
            for (let al = 1; al <= af; al++) ak.push(o(a7, a8, { frame: al, version: ac.version }));
            return {
              urls: ak,
              mode: "frame",
              entry: ad,
              box: { x: ad.x || 0, y: ad.y || 0, w: ad.w, h: ad.h },
            };
          }
          if (aj === "tick" && ah) {
            for (let ap = 0; ap < ah; ap++) ak.push(o(a7, a8, { tick: ap, version: ac.version }));
            let am = ad.live;
            return {
              urls: ak,
              mode: "tick",
              entry: ad,
              box: { x: am.x, y: am.y, w: am.w, h: am.h },
              loopFrom: ag ? ag.loopFrom : 0,
            };
          }
          return null;
        })
        .catch(() => (en.delete(aa), null))),
      en.set(aa, ab)),
    ab
  );
}
function ti(a7) {
  let a8 = To.get(a7);
  if (!a8) {
    let a9 = new Image();
    ((a9.decoding = "async"),
      (a9.src = a7),
      Js.set(a7, a9),
      (a8 = (
        typeof a9.decode == "function"
          ? a9.decode()
          : new Promise((aa, ab) => {
              ((a9.onload = () => aa()), (a9.onerror = ab));
            })
      )
        .then(
          () => !0,
          () => a9.complete && a9.naturalWidth > 0,
        )
        .then((aa) => {
          aa && Eo.add(a7);
        })),
      To.set(a7, a8));
  }
  return a8;
}
function Or(a7) {
  return !!a7 && a7.urls.every((a8) => Eo.has(a8));
}
var ot = new Map(),
  _t = new WeakMap(),
  Ot = new WeakMap(),
  ei = 1,
  sn = 0,
  B = null;
function ni() {
  return (
    !B &&
      typeof IntersectionObserver == "function" &&
      (B = new IntersectionObserver((a7) => {
        for (let a8 of a7) {
          let a9 = a8.target,
            aa = ot.get(a9);
          if (aa) aa.visible = a8.isIntersecting;
          else {
            if (a8.isIntersecting && a9.isConnected !== !1 && _t.has(a9)) {
              let ab = _t.get(a9);
              (_t.delete(a9), (ab.visible = !0), ot.set(a9, ab), rn());
            }
          }
        }
      })),
    B
  );
}
function pe(a7, a8) {
  a7.tagName === "IMG" ? (a7.src = a8) : (a7.style.backgroundImage = 'url("' + a8 + "\x22)");
}
var oi = 48,
  si = 1000 / 15,
  ko = 0,
  Ao = 0;
function So(a7) {
  sn = 0;
  let a8 = ko <= oi || a7 - Ao >= si - 1;
  a8 && (Ao = a7);
  let a9 = 0;
  for (let aa of ot.values()) {
    if (aa.node.isConnected === !1) {
      (ot.delete(aa.node),
        aa.loop
          ? (_t.set(aa.node, aa), B && (B.unobserve(aa.node), B.observe(aa.node)))
          : B && B.unobserve(aa.node));
      continue;
    }
    let ab = aa.urls.length,
      ac = Math.max(0, Math.floor((a7 - aa.start) / aa.frameMs)),
      ad = !1;
    (aa.loop
      ? (ac = ac < ab ? ac : aa.loopFrom + ((ac - aa.loopFrom) % (ab - aa.loopFrom)))
      : ac >= ab - 1 && ((ac = ab - 1), (ad = !0)),
      aa.visible && a9++,
      ac !== aa.shown && ((aa.visible && a8) || ad) && ((aa.shown = ac), pe(aa.node, aa.urls[ac])),
      ad && (cn(aa.node), aa.onDone && aa.onDone()));
  }
  ((ko = a9), rn());
}
function rn() {
  !sn &&
    ot.size > 0 &&
    (sn =
      typeof requestAnimationFrame == "function"
        ? requestAnimationFrame(So)
        : setTimeout(() => So(performance.now()), 1000 / de));
}
function cn(a7) {
  (ot.delete(a7) || _t.delete(a7)) && B && B.unobserve(a7);
}
function ln(a7, a8, a9, aa = {}) {
  let ab = aa.loop !== !1,
    ac = a8 + "|" + a9 + "|" + (aa.mode || "auto") + "|" + (aa.fps || de),
    ad = Ot.get(a7);
  if (ab && ad && ad.loop && ad.key === ac) return ad.plan;
  let af = ei++;
  cn(a7);
  let ag = Math.max(0, aa.from || 0);
  pe(a7, o(a8, a9, ag > 0 ? { frame: ag + 1 } : void 0));
  let ah = ii(a7, a8, a9, aa, af, ag);
  return (Ot.set(a7, { seq: af, key: ac, loop: ab, plan: ah }), ah);
}
async function ii(a7, a8, a9, aa, ab, ac) {
  let ad = () => {
      let ak = Ot.get(a7);
      return !!(ak && ak.seq === ab);
    },
    af = await Co(a8, a9, aa.mode || "auto");
  if (!ad()) return af;
  if (!af) return (Ot.delete(a7), aa.onDone && aa.onDone(), null);
  let ag = Math.min(af.urls.length - 1, ac);
  if ((pe(a7, af.urls[ag]), await Promise.all(af.urls.map(ti)), !ad())) return af;
  let ah = 1000 / (aa.fps || de);
  ot.set(a7, {
    node: a7,
    urls: af.urls,
    loopFrom: af.loopFrom || 0,
    frameMs: ah,
    start: performance.now() - ag * ah,
    shown: ag,
    loop: aa.loop !== !1,
    onDone: aa.onDone,
    visible: !0,
    seq: ab,
  });
  let aj = ni();
  return (aj && aj.observe(a7), rn(), af);
}
function _o(a7, a8) {
  (Ot.delete(a7),
    cn(a7),
    a8 && a8.file && a8.name !== void 0 && pe(a7, o(a8.file, a8.name, { frame: a8.frame || 1 })));
}
var nn = new Map(),
  he = null;
function ri(a7, a8, a9) {
  if (!he) {
    he = new Uint32Array(256);
    for (let ab = 0; ab < 256; ab++) {
      let ac = ab;
      for (let ad = 0; ad < 8; ad++) ac = ac & 1 ? 3988292384 ^ (ac >>> 1) : ac >>> 1;
      he[ab] = ac >>> 0;
    }
  }
  let aa = 4294967295;
  for (let af = a8; af < a9; af++) aa = he[(aa ^ a7[af]) & 255] ^ (aa >>> 8);
  return (aa ^ 4294967295) >>> 0;
}
function ci(a7) {
  let a8 = [137, 80, 78, 71, 13, 10, 26, 10];
  if (a7.length < 8 || a8.some((ac, ad) => a7[ad] !== ac)) return null;
  let a9 = [],
    aa = new DataView(a7.buffer, a7.byteOffset, a7.byteLength),
    ab = 8;
  for (; ab + 12 <= a7.length;) {
    let ac = aa.getUint32(ab),
      ad = String.fromCharCode(a7[ab + 4], a7[ab + 5], a7[ab + 6], a7[ab + 7]);
    if (ab + 12 + ac > a7.length) return null;
    if (
      (a9.push({ type: ad, data: a7.subarray(ab + 8, ab + 8 + ac) }),
      (ab += 12 + ac),
      ad === "IEND")
    )
      break;
  }
  return a9;
}
function on(a7, a8) {
  if (!a7 || !a8) return a7 === a8;
  if (a7.length !== a8.length) return !1;
  for (let a9 = 0; a9 < a7.length; a9++) if (a7[a9] !== a8[a9]) return !1;
  return !0;
}
function li(a7, a8, a9) {
  let aa = a7.map(ci);
  if (aa.length === 0 || aa.some((av) => !av)) return null;
  let ab = (av, aw) => {
      let ax = av.find((ay) => ay.type === aw);
      return ax ? ax.data : null;
    },
    ac = ab(aa[0], "IHDR"),
    ad = ab(aa[0], "PLTE"),
    af = ab(aa[0], "tRNS");
  if (!ac || ac.length !== 13) return null;
  for (let av of aa)
    if (
      !on(ab(av, "IHDR"), ac) ||
      !on(ab(av, "PLTE"), ad) ||
      !on(ab(av, "tRNS"), af) ||
      !av.some((aw) => aw.type === "IDAT")
    )
      return null;
  let ag = [{ type: "IHDR", data: ac }],
    ah = (aw) => [(aw >>> 24) & 255, (aw >>> 16) & 255, (aw >>> 8) & 255, aw & 255];
  (ag.push({ type: "acTL", data: new Uint8Array([...ah(aa.length), ...ah(0)]) }),
    ad && ag.push({ type: "PLTE", data: ad }),
    af && ag.push({ type: "tRNS", data: af }));
  let aj = ac.subarray(0, 4),
    ak = ac.subarray(4, 8),
    al = 0;
  (aa.forEach((aw, ax) => {
    ag.push({
      type: "fcTL",
      data: new Uint8Array([
        ...ah(al++),
        ...aj,
        ...ak,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        (a8 >>> 8) & 255,
        a8 & 255,
        (a9 >>> 8) & 255,
        a9 & 255,
        0,
        0,
      ]),
    });
    for (let ay of aw)
      if (ay.type === "IDAT") {
        if (ax === 0) ag.push(ay);
        else {
          let az = new Uint8Array(4 + ay.data.length);
          (az.set(ah(al++), 0), az.set(ay.data, 4), ag.push({ type: "fdAT", data: az }));
        }
      }
  }),
    ag.push({ type: "IEND", data: new Uint8Array(0) }));
  let am = 8;
  for (let aw of ag) am += 12 + aw.data.length;
  let ap = new Uint8Array(am);
  ap.set([137, 80, 78, 71, 13, 10, 26, 10], 0);
  let aq = new DataView(ap.buffer),
    au = 8;
  for (let ax of ag) {
    aq.setUint32(au, ax.data.length);
    for (let ay = 0; ay < 4; ay++) ap[au + 4 + ay] = ax.type.charCodeAt(ay);
    (ap.set(ax.data, au + 8),
      aq.setUint32(au + 8 + ax.data.length, ri(ap, au + 4, au + 8 + ax.data.length)),
      (au += 12 + ax.data.length));
  }
  return ap;
}
function Oo(a7, a8, a9 = "auto") {
  let aa = a7 + "|" + a8 + "|" + a9,
    ab = nn.get(aa);
  return (
    ab ||
      ((ab = ai(a7, a8, a9)
        .catch(() => null)
        .then((ac) => (ac || nn.delete(aa), ac))),
      nn.set(aa, ab)),
    ab
  );
}
async function ai(a7, a8, a9) {
  if (
    typeof Blob != "function" ||
    typeof URL > "u" ||
    typeof URL.createObjectURL != "function" ||
    typeof fetch != "function"
  )
    return null;
  let aa = await Co(a7, a8, a9);
  if (!aa) return null;
  let ab = await Promise.all(
      aa.urls.map(async (ad) => {
        let af = await fo(ad);
        if (!af) throw new Error("không tải được " + ad);
        return af;
      }),
    ),
    ac = li(ab, 1, de);
  return ac ? URL.createObjectURL(new Blob([ac], { type: "image/png" })) : null;
}
var fi = 30,
  ui = 30000,
  ge = 15,
  me = 18,
  hi = 100,
  Nt = [
    { id: 0, label: "Thường" },
    { id: 1, label: "Thế giới" },
  ],
  It,
  L,
  G,
  R,
  gt,
  Rt,
  N,
  ye = 0,
  Ro = !1,
  Io = 0,
  P = { onSubmit: null, onMessage: null, system: null, outgoing: [], links: [] };
function di(a7) {
  for (let a8 of P.outgoing) a7 = a8(a7);
  return a7;
}
function an(a7, a8, a9 = []) {
  let aa = [];
  for (let ad of [...a9, ...P.links])
    for (let af of a8.matchAll(ad.pattern)) aa.push({ at: af.index, m: af, kind: ad });
  aa.sort((ag, ah) => ag.at - ah.at);
  let ab = 0,
    ac = (ag) => {
      if (ag > ab) {
        let ah = document.createElement("span");
        ((ah.textContent = a8.slice(ab, ag)), a7.appendChild(ah));
      }
    };
  for (let ag of aa) {
    if (ag.at < ab) continue;
    let ah = ag.kind.node(ag.m);
    ah && (ac(ag.at), a7.appendChild(ah), (ab = ag.at + ag.m[0].length));
  }
  ac(a8.length);
}
function H(a7, a8) {
  let a9 = document.createElement(a7);
  return ((a9.className = a8), a9);
}
function No(a7, a8, a9) {
  let aa = Math.max(0, a7 - 2 * me);
  if (!(a8 > a7 + 1) || aa <= 0) return { show: !1, top: me, height: aa };
  let ab = Math.max(8, Math.min(aa, Math.round((a7 / a8) * aa))),
    ac = a8 - a7,
    ad = ac > 0 ? Math.max(0, Math.min(1, a9 / ac)) : 0;
  return { show: !0, top: me + Math.round((aa - ab) * ad), height: ab };
}
var pi = 3;
function Ho() {
  let a7 = Math.round((L.scrollTop || 0) / ge) * ge;
  a7 !== L.scrollTop && (L.scrollTop = a7);
}
function st() {
  if (!Rt || !L) return;
  let a7 = No(L.clientHeight || 0, L.scrollHeight || 0, L.scrollTop || 0);
  (Rt.classList.toggle("hidden", !a7.show),
    (N.style.top = a7.top + "px"),
    (N.style.height = a7.height + "px"));
}
function mi() {
  L && ((L.scrollTop = L.scrollHeight), st());
}
function Nr(a7) {
  G &&
    (G.appendChild(a7),
    G.classList.remove("hidden"),
    (G.scrollTop = G.scrollHeight),
    clearTimeout(Io),
    (Io = setTimeout(() => {
      (G.replaceChildren(), G.classList.add("hidden"));
    }, ui)));
}
function gi() {
  Rt = H("div", "chat-scroll hidden");
  let a7 = H("button", "chat-scroll-up"),
    a8 = H("button", "chat-scroll-down");
  ((N = H("div", "chat-scroll-slip")),
    (a7.type = "button"),
    (a8.type = "button"),
    a7.setAttribute("aria-label", "Cuộn lên"),
    a8.setAttribute("aria-label", "Cuộn xuống"),
    Rt.append(H("div", "chat-scroll-track"), a7, a8, N));
  let a9 = 0,
    aa = () => {
      (clearInterval(a9), (a9 = 0));
    },
    ab = (af) => (ag) => {
      if (ag.button !== void 0 && ag.button !== 0) return;
      let ah = () => {
        ((L.scrollTop += af * ge), st());
      };
      (ah(), aa(), (a9 = setInterval(ah, hi)));
    };
  for (let [af, ag] of [
    [a7, -1],
    [a8, 1],
  ])
    (af.addEventListener("pointerdown", ab(ag)),
      af.addEventListener("pointerup", aa),
      af.addEventListener("pointerleave", aa),
      af.addEventListener("pointercancel", aa),
      af.addEventListener("click", () => af.blur()));
  let ac = null;
  (N.addEventListener("pointerdown", (ah) => {
    (ah.button !== void 0 && ah.button !== 0) ||
      ((ac = { y: ah.clientY, top: L.scrollTop }),
      N.classList.add("is-down"),
      typeof N.setPointerCapture == "function" &&
        ah.pointerId !== void 0 &&
        N.setPointerCapture(ah.pointerId));
  }),
    N.addEventListener("pointermove", (ah) => {
      if (!ac) return;
      let aj = L.clientHeight || 0,
        ak = No(aj, L.scrollHeight || 0, 0),
        al = aj - 2 * me - ak.height;
      al > 0 &&
        ((L.scrollTop = ac.top + ((ah.clientY - ac.y) / al) * (L.scrollHeight - aj)), Ho(), st());
    }));
  let ad = () => {
    ((ac = null), N.classList.remove("is-down"));
  };
  return (N.addEventListener("pointerup", ad), N.addEventListener("pointercancel", ad), Rt);
}
function Hr(a7) {
  ((It = H("div", "chat-panel hidden")),
    (G = H("div", "chat-horn hidden")),
    (L = H("div", "chat-log")),
    (gt = H("div", "chat-tabs")));
  let a8 = H("div", "chat-input-row");
  ((R = H("input", "chat-input")),
    (R.type = "text"),
    (R.maxLength = 90),
    (R.autocomplete = "off"),
    R.setAttribute("enterkeyhint", "send"),
    a8.append(R),
    It.append(H("div", "chat-bg"), G, gi(), L, gt, a8),
    a7.appendChild(It),
    L.addEventListener("scroll", st),
    typeof window < "u" &&
      typeof window.addEventListener == "function" &&
      (window.addEventListener(
        "wheel",
        (a9) => {
          if (It.classList.contains("hidden")) return;
          let aa = L.getBoundingClientRect();
          a9.clientX >= aa.left &&
            a9.clientX < aa.right &&
            a9.clientY >= aa.top &&
            a9.clientY < aa.bottom &&
            ((L.scrollTop += Math.sign(a9.deltaY) * pi * ge), Ho(), st());
        },
        { passive: !0 },
      ),
      window.addEventListener("resize", st)));
  for (let a9 of Nt) gt.appendChild(Po(a9));
  (R.addEventListener("keydown", (aa) => {
    aa.key === "Enter"
      ? (aa.stopPropagation(), yi(R.value) && (R.value = ""))
      : aa.key === "Escape" && (aa.stopPropagation(), R.blur());
  }),
    s.on("chat", (aa) => {
      if (P.onMessage && P.onMessage(aa)) return;
      let { channel: ab, name: ac, text: ad } = aa,
        af = Nt.find((ag) => ag.id === ab)?.label ?? "Kênh " + ab;
      wi("『" + af + "』\x20", ac, "\x20：", { rich: String(ad) });
    }),
    document.addEventListener("keydown", (aa) => {
      Ro && aa.key === "Enter" && document.activeElement !== R && (aa.preventDefault(), R.focus());
    }));
}
function yi(a7) {
  let a8 = di(String(a7).trim());
  if (!a8) return !1;
  let a9 = Nt.find((aa) => aa.id === ye);
  return (
    (P.onSubmit && P.onSubmit(a8)) ||
      (a9 && a9.send ? a9.send(a8) : s.emit("ui:chat", { channel: ye, text: a8 })),
    !0
  );
}
function Pr() {
  ((Ro = !0), It.classList.remove("hidden"), st());
}
function Po(a7) {
  let a8 = document.createElement("button");
  return (
    (a8.type = "button"),
    (a8.className = "chat-tab" + (a7.id === ye ? " active" : "")),
    (a8.textContent = a7.label),
    (a8.dataset.ch = a7.id),
    a8.addEventListener("click", () => vi(a7.id)),
    a8
  );
}
function wi(...a7) {
  let a8 = document.createElement("div");
  a8.className = "chat-line";
  for (let a9 of a7) {
    let aa = document.createElement("span");
    (typeof a9 == "string" ? (aa.textContent = a9) : an(aa, a9.rich), a8.appendChild(aa));
  }
  for (L.appendChild(a8); L.children.length > fi;) L.removeChild(L.firstChild);
  mi();
}
function vi(a7) {
  ((ye = a7),
    gt.querySelectorAll(".chat-tab").forEach((a8) => {
      a8.classList.toggle("active", Number(a8.dataset.ch) === a7);
    }));
}
function Fr(a7) {
  Nt.some((a8) => a8.id === a7.id) || (Nt.push(a7), gt && (P.onSubmit || gt.appendChild(Po(a7))));
}
function Fo(a7) {
  let a8 = 0,
    a9 = () => {
      ((a8 = 0), a7());
    },
    aa = () => {
      typeof requestAnimationFrame != "function" ? a7() : a8 || (a8 = requestAnimationFrame(a9));
    };
  return (
    (aa.huy = () => {
      a8 && (cancelAnimationFrame(a8), (a8 = 0));
    }),
    aa
  );
}
function Ur(a7) {
  if (typeof requestAnimationFrame != "function") {
    a7.blur();
    return;
  }
  a7.__boTieuDiem ||
    (a7.__boTieuDiem = requestAnimationFrame(() => {
      ((a7.__boTieuDiem = 0), document.activeElement === a7 && a7.blur());
    }));
}
var bi = [
    ["chan", "Chữ bay chân", "22"],
    ["chan0", "Chữ bay chân kèm góc phải", "0 / 1"],
    ["phai", "Dòng góc phải", "5 / 23 / 25"],
    ["vang", "Chữ vàng giữa màn", "6"],
    ["do", "Chữ đỏ giữa màn", "7"],
    ["chay", "Chữ chạy ngang", "4"],
    ["ghim", "Dòng ghim trên giữa", "8"],
    ["loa", "Lời Loa chạy trong khung chat", ""],
    ["chat", "Tin kênh Hệ thống", "24"],
  ],
  we = "vlcm_an_tb_",
  it = 0,
  rt = new Set();
function xi() {
  try {
    let a7 = window.localStorage.getItem(we + it);
    return a7 ? new Set(JSON.parse(a7)) : new Set();
  } catch {
    return rt;
  }
}
function Do() {
  try {
    window.localStorage.setItem(we + it, JSON.stringify([...rt]));
  } catch {}
}
var zr = () => it,
  fn = (a7) => rt.has(a7);
function qr(a7, a8) {
  (a8 ? rt.add(a7) : rt.delete(a7), Do());
}
function $r(a7) {
  ((rt = a7 ? new Set(bi.map((a8) => a8[0])) : new Set()), Do());
}
function Gr() {
  try {
    return window.localStorage.getItem(we + "goiy_" + it) === "1";
  } catch {
    return !0;
  }
}
function Kr() {
  try {
    window.localStorage.setItem(we + "goiy_" + it, "1");
  } catch {}
}
s.on("self:info", (a7) => {
  let a8 = a7 && a7.id > 0 ? a7.id : 0;
  a8 !== it && ((it = a8), (rt = xi()), s.emit("an-tb:doi", {}));
});
var Uo = { on: !1 },
  Mi = 3,
  jo = 4,
  Li = 5,
  Yo = 6,
  Ti = 7,
  Qo = 8,
  ki = 22,
  Ai = 23,
  Si = 24,
  Xo = 26,
  Ei = 25,
  Ci = "Lệnh GM",
  _i = 10,
  Oi = 40000,
  Wo = 5000,
  Bo = 100,
  zo = 5,
  Ii = 2,
  Ri = 40,
  Ni = 4,
  Hi = 250,
  qo = 3700,
  Pi = 8000,
  $o = 5,
  ve = 26,
  Fi = 4,
  Di = 3000,
  Ui = 55,
  Wi = 5,
  Bi = 10,
  zi = 4,
  qi = 1500,
  Go = 500,
  $i = { vaoDanhSach: !1 },
  Gi = new Set([jo, Yo, Xo, Qo]),
  Ki =
    "#game, .vl-stick, .vl-joy, .vl-pad-cancel, .vl-ctl-attack, .vl-ctl-skill, .vl-ctl-jump, .vl-ctl-fly, .vl-ctl-chain, .vl-ctl-tab, .vl-ctl-lock, .vl-ctl-counter, .vl-ctl-auto, .vl-ctl-mount",
  ji = 3000;
function E(a7, a8) {
  let a9 = document.createElement("div");
  return ((a9.className = a7), a8 && a8.appendChild(a9), a9);
}
function Ht() {
  let a7 = typeof document < "u" ? document.documentElement : null;
  if (!a7 || !a7.classList || !a7.classList.contains("vl-touch")) return 1;
  let a8 = Number.parseFloat(a7.style.getPropertyValue("--vl-text-k"));
  return a8 > 0 ? a8 : 1;
}
function V() {
  let a7 = typeof document < "u" ? document.documentElement : null;
  return !!(a7 && a7.classList && a7.classList.contains("vl-touch"));
}
var Yi = 0.82,
  Ko = 12;
function Qi(a7, a8) {
  let a9 = (a8 * Yi) / 1.5 / Ht();
  if (!(a9 > 0)) return;
  a7.style.whiteSpace = "nowrap";
  for (let ab = 36; ab >= Ko; ab--)
    if (
      ((a7.style.fontSize = ab + "px"),
      (a7.style.lineHeight = Math.round(ab * 1.14) + "px"),
      Math.max(a7.offsetWidth, a7.scrollWidth) <= a9)
    )
      return;
  let aa = (Ko * a9) / Math.max(a7.offsetWidth, a7.scrollWidth);
  for (let ac = 0; ac < 4; ac++) {
    ((a7.style.fontSize = aa + "px"),
      (a7.style.lineHeight = Math.round(aa * 1.14 * 10) / 10 + "px"));
    let ad = Math.max(a7.offsetWidth, a7.scrollWidth);
    if (ad <= a9) return;
    aa *= (a9 / ad) * 0.99;
  }
}
function Xi(a7, a8) {
  if (!a8) {
    a7.remove();
    return;
  }
  (a7.classList.add("tip-out"), setTimeout(() => a7.remove(), Hi));
}
var Vi = () => {};
function ec(a7) {
  let a8 = 0,
    a9 = 0,
    aa = 0;
  typeof document < "u" &&
    document.addEventListener(
      "pointerdown",
      (aY) => {
        a8 = Date.now();
        let aZ = aY && aY.target;
        (aZ && typeof aZ.closest == "function" && aZ.closest(Ki)) || (a9 = a8);
      },
      !0,
    );
  function ab(aY, aZ) {
    return aY.beQuan
      ? !1
      : aY.noi === !0
        ? !0
        : aY.tuBao
          ? !1
          : aY.tuCo
            ? aZ - aa <= Go
            : aY.srv && Gi.has(aY.type)
              ? !1
              : aZ - (aY.srv ? a9 : a8) <= qi;
  }
  let ac = E("tip-right hidden", a7),
    ad = E("tip-right-body t-sys-tip", ac),
    af = [],
    ag = 0;
  function ah(aY, aZ) {
    aZ.includes("ξ") ? an(aY, aZ) : (aY.textContent = aZ);
  }
  function aj(aY, aZ = !0, b0 = !1) {
    let b1 = V() ? 0 : _i;
    for (af.push({ text: aY, noi: aZ, tuCo: b0, at: Date.now() }); af.length > b1 + 1;) af.shift();
    ad.textContent = "";
    for (let b2 of af) ah(E("tip-right-line" + (b2.noi ? "" : " tip-tu-co"), ad), b2.text);
    (ac.classList.remove("hidden"),
      ac.classList.add("tip-right-fade"),
      ac.classList.toggle("tip-lai"),
      clearTimeout(ag),
      (ag = setTimeout(() => {
        ((af.length = 0), (ad.textContent = ""), ac.classList.add("hidden"));
      }, Oi)));
  }
  function ak(aY) {
    af.forEach((aZ, b0) => {
      if (aZ.tuCo && !aZ.noi && aY - aZ.at <= Go) {
        aZ.noi = !0;
        let b1 = ad.children[b0];
        b1 && b1.classList.remove("tip-tu-co");
      }
    });
  }
  let al = E("tip-roll hidden", a7),
    am = E("tip-roll-strip", al),
    ap = E("tip-center-up t-tip-center-up hidden", a7),
    aq = E("tip-switch", a7),
    au = E("tip-center", a7),
    av = E("tip-foot", a7),
    aw = [];
  function ax(aY, aZ) {
    return aY.lift + Bo * Math.min(1, Math.max(0, aZ - aY.at) / Wo);
  }
  function ay(aY, aZ) {
    let b0 = aw.indexOf(aY);
    (b0 >= 0 && aw.splice(b0, 1), clearTimeout(aY.timer), Xi(aY.el, aZ));
  }
  function az() {
    let aY = Ht(),
      aZ = aq.offsetTop + ve * aY + zi;
    return Math.max(Ri, (av.offsetTop - aZ) / aY - Bo);
  }
  function aA(aY) {
    let aZ = Number.parseFloat(getComputedStyle(aY[0].firstChild).lineHeight) || 16,
      b0 = Math.max(1, Math.floor((a7.clientHeight - av.offsetTop - Ni) / Ht() / aZ));
    for (let b1 of aY) {
      let b2 = b1.firstChild.style;
      ((b2.display = "-webkit-box"),
        (b2.webkitBoxOrient = "vertical"),
        (b2.webkitLineClamp = String(b0)),
        (b2.overflow = "hidden"));
    }
  }
  let aB = [],
    aC = Fo(aE);
  function aD(aY, aZ = !0) {
    (aB.push({ text: aY, noi: aZ }), aB.length > zo && aB.shift(), aC());
  }
  function aE() {
    let aY = aB.splice(0).map(({ text: b2, noi: b3 }) => {
      let b4 = E("tip-foot-line" + (b3 ? "" : " tip-tu-co"), av),
        b5 = E("tip-foot-rise t-tip-foot", b4);
      return ((b5.textContent = b2), b4);
    });
    V() && aY.length && aA(aY);
    let aZ = aY.map((b2) => b2.offsetHeight || ve),
      b0 = aY.length === 0 ? 0 : az(),
      b1 = Date.now();
    aY.forEach((b2, b3) => {
      let b4 = aZ[b3],
        b5 = aw[aw.length - 1];
      if (b5) {
        let b7 = b5.h + Ii - ax(b5, b1);
        if (b7 > 0) {
          for (let b8 of aw) ((b8.lift += b7), (b8.el.style.top = -b8.lift + "px"));
        }
      }
      let b6 = { el: b2, at: b1, lift: 0, h: b4, timer: 0 };
      for (
        b6.timer = setTimeout(() => ay(b6, !1), Wo), aw.push(b6);
        aw.length > zo || (aw.length > 1 && aw[0].lift > b0);
      )
        ay(aw[0], !0);
    });
  }
  function aF() {
    let aY = [...aq.children].filter((b0) => !b0.classList.contains("tip-out")),
      aZ = 0;
    for (let b0 = aY.length - 1; b0 >= 0; b0--) {
      let b1 = aY[b0];
      (b0 < aY.length - 1 && (aZ -= Math.max(ve, (b1.offsetHeight || 0) + 2)),
        (b1.style.top = aZ + "px"));
    }
    aY.length > 1 &&
      V() &&
      aq.offsetTop + (Number.parseFloat(aY[0].style.top) || 0) * Ht() < Fi &&
      (aY[0].remove(), aF());
  }
  function aG(aY, aZ = !0, b0 = !1) {
    for (; aq.children.length >= $o;) aq.firstChild.remove();
    let b1 = aq.children.length === 0,
      b2 = E(
        "tip-switch-line t-tip-switch" +
          (b1 && !V() ? " tip-switch-rise" : "") +
          (aZ ? "" : " tip-tu-co") +
          (b0 ? " tip-switch-lau" : ""),
        aq,
      );
    ((b2.textContent = aY),
      aF(),
      setTimeout(
        () => {
          (b2.remove(), aF());
        },
        b0 ? Pi : qo,
      ));
  }
  let aH = null;
  function aI() {
    if (!aH) return;
    let aY = Ht(),
      aZ = ap.classList.contains("hidden")
        ? 0
        : Math.max(0, (ap.offsetTop + ap.offsetHeight * aY - aH.offsetTop) / aY + 2);
    for (let b0 of aH.children)
      ((b0.style.top = aZ + "px"), (aZ += Math.max(ve, (b0.offsetHeight || 0) + 2)));
  }
  Vi = (aY) => {
    if (V() && fn("loa")) return;
    for (aH ||= E("tip-switch tip-loa", a7); aH.children.length >= $o;) aH.firstChild.remove();
    let aZ = E("tip-switch-line t-tip-switch t-tip-loa", aH);
    (aY(aZ),
      aI(),
      setTimeout(() => {
        (aZ.remove(), aI());
      }, qo));
  };
  let aJ = [],
    aK = !1;
  function aL() {
    if (aJ.length === 0) {
      aK = !1;
      return;
    }
    let aY = aJ.shift(),
      aZ = E("tip-center-line t-tip-center" + (aY.noi ? "" : " tip-tu-co"), au);
    ((aZ.textContent = aY.text),
      V() && Qi(aZ, au.offsetWidth || window.innerWidth),
      (aK = !0),
      setTimeout(() => {
        (aZ.remove(), aL());
      }, Di));
  }
  function aM(aY, aZ = !0) {
    (aJ.push({ text: aY, noi: aZ }), aK || aL());
  }
  function aN(aY, aZ = !0) {
    ((ap.textContent = aY),
      ap.classList.toggle("tip-tu-co", !aZ),
      ap.classList.toggle("hidden", aY === ""),
      aI());
  }
  let aO = [],
    aP = 0,
    aQ = 0,
    aR = 0;
  function aS(aY) {
    let aZ = aQ ? Math.min(0.25, (aY - aQ) / 1000) : 0;
    for (
      aQ = aY, aP -= Ui * aZ;
      aO.length && aP + aO[0].x + (aO[0].w = aO[0].el.offsetWidth || aO[0].w) < 0 && aO[0].w > 0;
    )
      aO.shift().el.remove();
    if (aO.length === 0) {
      ((aR = 0), al.classList.add("hidden"));
      return;
    }
    ((am.style.transform = "translateX(" + aP + "px)"), (aR = requestAnimationFrame(aS)));
  }
  function aT(aY) {
    let aZ = al.offsetWidth || Math.max(window.innerWidth * 0.55, 200);
    aO.length === 0 && (al.classList.remove("hidden"), (aP = al.offsetWidth || aZ));
    let b0 = E("tip-roll-item t-tip-roll", am);
    ah(b0, aY);
    let b1 = (al.offsetWidth || aZ) - aP,
      b2 = aO[aO.length - 1],
      b3 = b2 ? Math.max(b1, b2.x + (b2.el.offsetWidth || b2.w) + Wi) : b1;
    for (
      b0.style.left = b3 + "px", aO.push({ el: b0, x: b3, w: b0.offsetWidth || 0 });
      aO.length > Bi;
    )
      aO.shift().el.remove();
    ((am.style.transform = "translateX(" + aP + "px)"),
      aR || ((aQ = 0), (aR = requestAnimationFrame(aS))));
  }
  function aU(aY, aZ) {
    (typeof P.system == "function" && P.system({ label: Ci, text: aZ, error: aY === 1 })) || aj(aZ);
  }
  function aV(aY) {
    c({
      title: "",
      text: aY.replace(/<br\s*\/?>/gi, "\x0a").replace(/<[^>]*>/g, ""),
      cls: "notice-alert",
      root: a7,
    });
  }
  function aW(aY) {
    typeof P.system == "function" && P.system({ label: "", text: aY, error: !1 });
  }
  let aX = { text: "", at: 0, type: -1, cap: !1 };
  s.on("notice", (aY) => {
    let { type: aZ, text: b0, gm: b1 } = aY;
    if (typeof b0 != "string" || Uo.on) return;
    let b2 = Date.now(),
      b3 = ab(aY, b2);
    b3 && aY.srv && ((aa = b2), ak(b2));
    let b4 = (b8) => V() && fn(b8) && !/bảo trì/i.test(b0);
    if (aZ === Qo) {
      (aN(b4("ghim") ? "" : b0, b3), aF());
      return;
    }
    if (b0 === "") return;
    if (b1 && (aZ === 0 || aZ === 1)) {
      aU(aZ, b0);
      return;
    }
    let b5 = $i.vaoDanhSach && !aY.gap,
      b6 = () =>
        s.emit("notice:phai", {
          type: aZ,
          text: b0,
          noi: b3,
          tuCo: !!aY.tuCo,
          beQuan: !!aY.beQuan,
          loai: aY.loai,
          so: aY.so,
        }),
      b7 = () => {
        if (b0 === aX.text && aZ !== aX.type && !aX.cap && b2 - aX.at <= ji) {
          aX.cap = !0;
          return;
        }
        ((aX.text = b0), (aX.at = b2), (aX.type = aZ), (aX.cap = !1), b6());
      };
    switch (aZ) {
      case jo:
        (b4("chay") || aT(b0), b7());
        break;
      case Yo:
        (b4("vang") || aG(b0, b3), b5 && b7());
        break;
      case Xo:
        (aG(b0, !0, !0), b7());
        break;
      case Ti:
        b4("do") || aM(b0, b3);
        break;
      case ki:
        (b4("chan") || aD(b0, b3), b5 && b6());
        break;
      case Li:
      case Ai:
      case Ei:
        (b4("phai") || aj(b0, b3, !!aY.tuCo), b6());
        break;
      case Mi:
        aV(b0);
        break;
      case Si:
        b4("chat") ? b6() : aW(b0);
        break;
      default:
        (b4("chan0") || (aD(b0, b3), V() || aj(b0, b3)), b6());
        break;
    }
  });
}
var yt = 18,
  un = 18,
  Jo = 36,
  Zi = 20,
  Vo = 10,
  Ji = 500,
  tr = 33,
  er = 8,
  nr = 0.25,
  or = 0.95,
  sr = 0.02;
function sc(a7, a8 = a7.height) {
  let a9 = Math.max(1, a8 - 2 * yt),
    aa = a7.range > 0 ? Math.min(a9, Math.max(Jo, (a7.height / (a7.height + a7.range)) * a9)) : 20;
  ((a7.slip.style.height = aa + "px"),
    (a7.slipTravel = Math.max(0, a9 - aa)),
    a7.setOffset(a7.offset));
}
var Zo = class {
    constructor(a7) {
      ((this.content = a7.content),
        (this.horizontal = !!a7.horizontal),
        (this.vuot = !!a7.vuot),
        (this.fling = 0),
        (this.onScroll = a7.onScroll || null),
        (this.viewport = a7.viewport),
        (this.height = a7.height),
        (this.range = 0),
        (this.offset = 0),
        (this.slipTravel = 0),
        (this.holdTimer = 0),
        (this.repeatTimer = 0));
      let a8 = document.createElement("div");
      ((a8.className = this.horizontal ? "vsb vsb-h hidden" : "vsb hidden"),
        (a8.style.left = a7.x + "px"),
        (a8.style.top = a7.y + "px"),
        (a8.style.height = a7.height + "px"));
      let a9 = document.createElement("div");
      if (
        ((a9.className = "vsb-track"),
        (this.up = this.button("vsb-up", "Cuộn lên", -1)),
        (this.down = this.button("vsb-down", "Cuộn xuống", 1)),
        (this.slip = document.createElement("div")),
        (this.slip.className = "vsb-slip"),
        (this.slip.style.top = yt + "px"),
        (this.slip.style.height = un + "px"),
        a8.append(a9, this.up, this.down, this.slip),
        a7.parent.append(a8),
        (this.node = a8),
        a7.viewport.addEventListener("wheel", (aa) => {
          if ((this.refit(), this.range <= 0)) return;
          aa.preventDefault && aa.preventDefault();
          let ab = this.horizontal && !aa.deltaY ? aa.deltaX : aa.deltaY;
          this.wheel(ab > 0 ? 1 : -1);
        }),
        this.slip.addEventListener("pointerdown", (aa) => this.startDrag(aa)),
        a8.addEventListener("pointerdown", (aa) => {
          (aa.target === a8 || aa.target === a9) && this.startSwipe(aa);
        }),
        a7.viewport.classList && a7.viewport.classList.add("vl-swipe"),
        a7.viewport.addEventListener("pointerdown", (aa) => this.startSwipe(aa)),
        d() && typeof ResizeObserver == "function")
      ) {
        let aa = new ResizeObserver(() => this.refit());
        (aa.observe(a7.viewport), aa.observe(a7.content));
      }
    }
    ["button"](a7, a8, a9) {
      let aa = document.createElement("button");
      ((aa.type = "button"), (aa.className = a7), aa.setAttribute("aria-label", a8));
      let ab = () => this.stopHold();
      return (
        aa.addEventListener("pointerdown", (ac) => {
          (ac.preventDefault && ac.preventDefault(),
            this.refit(),
            this.step(a9 * Vo),
            this.stopHold(),
            (this.holdTimer = setTimeout(() => {
              this.repeatTimer = setInterval(() => this.step(a9 * Vo), tr);
            }, Ji)));
        }),
        aa.addEventListener("pointerup", ab),
        aa.addEventListener("pointerleave", ab),
        aa.addEventListener("pointercancel", ab),
        aa
      );
    }
    ["stopHold"]() {
      (clearTimeout(this.holdTimer),
        clearInterval(this.repeatTimer),
        (this.holdTimer = 0),
        (this.repeatTimer = 0));
    }
    get ["visible"]() {
      return this.range > 0;
    }
    ["update"](a7, a8 = !1) {
      let a9 = a8 ? this.offset : 0;
      if (((this.declared = a7), d())) {
        let ab = (this.horizontal ? this.viewport.clientWidth : this.viewport.clientHeight) || 0;
        ab > 0 && ab !== this.height && ((this.height = ab), (this.node.style.height = ab + "px"));
        let ac = this.horizontal
          ? Math.max(this.content.offsetWidth || 0, this.content.scrollWidth || 0)
          : Math.max(this.content.offsetHeight || 0, this.content.scrollHeight || 0);
        ac > a7 && (a7 = ac);
      }
      ((this.range = Math.max(0, Math.ceil(a7) - this.height)),
        this.node.classList.toggle("hidden", this.range <= 0),
        this.viewport.style &&
          ((this.viewport.style.touchAction =
            this.canSwipe() && this.range > 0 ? (this.horizontal ? "pan-y" : "none") : ""),
          (this.node.style.touchAction = this.canSwipe() ? "none" : "")));
      let aa = un;
      (this.range > 0 &&
        ((aa = Math.max(1, (this.height / a7) * (this.height - un - 2 * yt))),
        d() && (aa = Math.min(Math.max(aa, Jo), Math.max(1, this.height - 2 * yt)))),
        (this.slip.style.height = aa + "px"),
        (this.slipTravel = Math.max(0, this.height - aa - 2 * yt)),
        this.setOffset(a9));
    }
    ["refit"]() {
      if (!d() || this.declared === void 0) return;
      let a7 = this.horizontal
          ? Math.max(this.declared, this.content.offsetWidth || 0, this.content.scrollWidth || 0)
          : Math.max(this.declared, this.content.offsetHeight || 0, this.content.scrollHeight || 0),
        a8 =
          (this.horizontal ? this.viewport.clientWidth : this.viewport.clientHeight) || this.height;
      Math.max(0, Math.ceil(a7) - a8) !== this.range && this.update(this.declared, !0);
    }
    ["wheel"](a7) {
      this.step(a7 * Zi);
    }
    ["step"](a7) {
      (this.stopFling(), this.setOffset(this.offset + a7));
    }
    ["setOffset"](a7) {
      ((this.offset = Math.max(0, Math.min(this.range, Math.round(a7)))),
        (this.content.style[this.horizontal ? "left" : "top"] = -this.offset + "px"));
      let a8 = this.range > 0 ? this.offset / this.range : 0;
      ((this.slip.style.top = yt + this.slipTravel * a8 + "px"),
        this.onScroll && this.onScroll(this.offset));
    }
    ["startSwipe"](a7) {
      this.refit();
      let a8 = this.fling !== 0;
      if ((this.stopFling(), !this.canSwipe() || this.range <= 0 || (a7.button || 0) > 0)) return;
      let a9 = a7.pointerId,
        aa = (aq) => (this.horizontal ? aq.clientX : aq.clientY) || 0,
        ab = aa(a7),
        ac = this.offset,
        ad = this.viewport.getBoundingClientRect(),
        [af, ag] = this.horizontal
          ? [ad.width, this.viewport.offsetWidth]
          : [ad.height, this.viewport.offsetHeight],
        ah = af > 0 && ag > 0 ? af / ag : 1,
        aj = !1,
        ak = [[performance.now(), ab]],
        al = (aq) => {
          if (aq.pointerId !== a9) return;
          let au = aa(aq) - ab;
          (!aj && Math.abs(au) < er) ||
            ((aj = !0),
            ak.push([performance.now(), aa(aq)]),
            ak.length > 6 && ak.shift(),
            this.setOffset(ac - au / ah));
        },
        am = (aq) => {
          (aq.stopPropagation(), aq.preventDefault());
        },
        ap = (aq) => {
          if (
            aq.pointerId === a9 &&
            (document.removeEventListener("pointermove", al),
            document.removeEventListener("pointerup", ap),
            document.removeEventListener("pointercancel", ap),
            (aj || a8) &&
              (this.viewport.addEventListener("click", am, !0),
              setTimeout(() => this.viewport.removeEventListener("click", am, !0), 400)),
            aj && aq.type === "pointerup")
          ) {
            let au = performance.now(),
              av = ak.filter((aw) => au - aw[0] <= 100);
            if (av.length >= 2) {
              let aw = av[0],
                ax = av[av.length - 1],
                ay = ax[0] > aw[0] ? (ax[1] - aw[1]) / (ax[0] - aw[0]) : 0;
              Math.abs(ay) >= nr && this.startFling(-ay / ah);
            }
          }
        };
      (document.addEventListener("pointermove", al),
        document.addEventListener("pointerup", ap),
        document.addEventListener("pointercancel", ap));
    }
    ["canSwipe"]() {
      return d() || this.vuot;
    }
    ["startFling"](a7) {
      this.stopFling();
      let a8 = performance.now(),
        a9 = (aa) => {
          let ab = Math.min(50, aa - a8);
          a8 = aa;
          let ac = this.offset;
          if (
            (this.setOffset(this.offset + a7 * ab),
            (a7 *= Math.pow(or, ab / 16)),
            Math.abs(a7) < sr || this.offset === ac)
          ) {
            this.fling = 0;
            return;
          }
          this.fling = requestAnimationFrame(a9);
        };
      this.fling = requestAnimationFrame(a9);
    }
    ["stopFling"]() {
      this.fling && (cancelAnimationFrame(this.fling), (this.fling = 0));
    }
    ["startDrag"](a7) {
      if ((this.stopFling(), this.range <= 0 || this.slipTravel <= 0)) return;
      (a7.preventDefault && a7.preventDefault(), this.slip.classList.add("is-down"));
      let a8 = (ah) => (this.horizontal ? ah.clientX : ah.clientY) || 0,
        a9 = a8(a7),
        aa = this.offset,
        ab = this.node.getBoundingClientRect(),
        ac = this.horizontal ? ab.width : ab.height,
        ad =
          this.canSwipe() && ac > 0 && this.node.offsetHeight > 0 ? ac / this.node.offsetHeight : 1,
        af = (ah) => {
          let aj = (a8(ah) - a9) / ad;
          this.setOffset(aa + (aj / this.slipTravel) * this.range);
        },
        ag = () => {
          (document.removeEventListener("pointermove", af),
            document.removeEventListener("pointerup", ag),
            document.removeEventListener("pointercancel", ag),
            this.slip.classList.remove("is-down"));
        };
      (document.addEventListener("pointermove", af),
        document.addEventListener("pointerup", ag),
        document.addEventListener("pointercancel", ag));
    }
  },
  ir = Object.freeze({ 4: "ui.item.light3", 5: "ui.item.light4", 6: "ui.item.shishi.mc" });
function lc(a7, a8) {
  let a9 = ir[a8] || "";
  a7.dataset.light !== a9 &&
    ((a7.dataset.light = a9),
    _o(a7),
    (a7.style.backgroundImage = ""),
    a9 &&
      Oo(n.UI, a9).then((aa) => {
        a7.dataset.light === a9 &&
          (aa ? (a7.style.backgroundImage = 'url("' + aa + "\x22)") : ln(a7, n.UI, a9));
      }));
}
export {
  _e as a,
  lr as b,
  ar as c,
  Lr as d,
  Tr as e,
  kr as f,
  Ar as g,
  de as h,
  _r as i,
  Or as j,
  ln as k,
  _o as l,
  Uo as m,
  fi as n,
  P as o,
  di as p,
  an as q,
  st as r,
  Nr as s,
  Hr as t,
  Pr as u,
  Fr as v,
  Fo as w,
  Ur as x,
  bi as y,
  zr as z,
  fn as A,
  qr as B,
  $r as C,
  Gr as D,
  Kr as E,
  Mi as F,
  jo as G,
  Li as H,
  Yo as I,
  Ti as J,
  Qo as K,
  ki as L,
  Ai as M,
  Si as N,
  Ei as O,
  $i as P,
  ec as Q,
  Jo as R,
  Zi as S,
  Vo as T,
  sc as U,
  Zo as V,
  lc as W,
};
