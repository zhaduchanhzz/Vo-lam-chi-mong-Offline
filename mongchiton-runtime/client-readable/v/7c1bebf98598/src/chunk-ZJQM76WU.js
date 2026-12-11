import { a as e } from "./chunk-22EERFU2.js";
import { H as f, J as g, x as h } from "./chunk-DUIZS5LM.js";
import {
  b as i,
  c as l,
  d as m,
  f as n,
  g as o,
  h as r,
  j as s,
  k as t,
  n as u,
  p as v,
  s as w,
  t as F,
  u as S,
  v as T,
  w as a0,
} from "./chunk-XLVHUKE3.js";
var L = new Array(500),
  M = 0,
  U = 0,
  St = [],
  kt = (() => {
    let a1 = globalThis;
    if (!a1.VLCM_BOOT) return !1;
    try {
      return a1.localStorage.getItem("vlcm_log") !== "1";
    } catch {
      return !0;
    }
  })();
function qt(a1) {
  return a1
    .map((a2) => {
      if (a2 instanceof Error) return a2.stack ? a2.message + "\x0a" + a2.stack : a2.message;
      if (typeof a2 == "object" && a2 !== null)
        try {
          return JSON.stringify(a2);
        } catch {
          return String(a2);
        }
      return String(a2);
    })
    .join("\x20");
}
function P(a1, a2, a3) {
  let a4 = { t: Date.now(), level: a1, tag: a2, msg: qt(a3) };
  ((L[M] = a4), (M = (M + 1) % 500), U < 500 && U++);
  let a5 = "[" + a2 + "]";
  switch (a1) {
    case "debug":
      kt || console.debug(a5, ...a3);
      break;
    case "info":
      kt || console.info(a5, ...a3);
      break;
    case "warn":
      console.warn(a5, ...a3);
      break;
    case "error":
      console.error(a5, ...a3);
      break;
  }
  for (let a6 of St)
    try {
      a6(a4);
    } catch {}
}
var d = {
    debug(a1, ...a2) {
      P("debug", a1, a2);
    },
    info(a1, ...a2) {
      P("info", a1, a2);
    },
    warn(a1, ...a2) {
      P("warn", a1, a2);
    },
    error(a1, ...a2) {
      P("error", a1, a2);
    },
    get entries() {
      return U < 500 ? L.slice(0, U) : L.slice(M).concat(L.slice(0, M));
    },
    onEntry(a1) {
      St.push(a1);
    },
  },
  vt = new Map(),
  C = new Set(),
  Q = { text: "Mạng chập chờn, đang tải lại…" },
  Xt = /Failed to fetch|NetworkError|Load failed|quá \d+ giây/i,
  Zt = /HTTP [0-9]{3}/,
  $ = 0,
  _t = 0,
  Z = 20,
  Et = "/debug/client-error",
  Vt = 5,
  E = [],
  B = 0,
  It = [1000, 3000, 8000],
  At = new WeakMap();
function Qt(a1) {
  let a2 = a1.getAttribute("src") || "";
  if (a2 === "" || /^(data|blob):/i.test(a2)) return !1;
  let a3 = At.get(a1),
    a4 = a3 && a3.src === a2 ? a3.n : 0;
  return a4 >= It.length
    ? !1
    : (At.set(a1, { src: a2, n: a4 + 1 }),
      setTimeout(() => {
        a1.getAttribute("src") === a2 && (a1.src = a2);
      }, It[a4]),
      !0);
}
var Yt = /(chrome|moz|safari-web)-extension:\/\//i,
  te = /ResizeObserver loop (limit exceeded|completed with undelivered notifications)/i;
function ee(a1) {
  try {
    let a2 = Date.now();
    if ((a2 - _t > 60000 && (($ = 0), (_t = a2)), $ >= Z)) return;
    let a3 = f(Et);
    if (a3 === "") {
      (E.length < Vt && E.push(a1),
        B ||
          (B = setInterval(() => {
            let a4 = f(Et);
            if (a4 !== "") {
              for (clearInterval(B), B = 0; E.length > 0 && $ < Z;) ($++, V(a4, E.shift()));
            }
          }, 2000)));
      return;
    }
    for (; E.length > 0 && $ < Z - 1;) ($++, V(a3, E.shift()));
    ($++, V(a3, a1));
  } catch {}
}
function V(a1, a2) {
  let a3 = g(),
    a4 = a3.split
      ? { ...(a2.extra || {}), build: a3.build, dataVersion: a3.dataVersion, server: a3.server }
      : a2.extra;
  fetch(a1, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(a3.split ? { ...a2, extra: a4 } : a2),
    keepalive: !0,
  }).catch(() => {});
}
function ne(a1) {
  return String(a1)
    .replace(/:?\s*https?:\/\/\S+/gi, "")
    .trim();
}
function re(a1, a2) {
  if (a2 && a2.text) return a2.text;
  let a3 = a2 !== void 0 ? String(a2) : ne(a1).replace(/^UnhandledRejection:\s*/, "");
  return Xt.test(a3) ? Q.text : Zt.test(a3) ? "" : "Lỗi: " + a3;
}
function I(a1, a2, a3, a4, a5) {
  try {
    let a6 = a1 + "|" + a3,
      a7 = vt.get(a6) || 0;
    if (
      (vt.set(a6, a7 + 1),
      d.error("errors", "" + a1 + (a2 ? "\x0a" + a2 : "") + (a3 ? " @ " + a3 : "")),
      a7 === 0 && a5 !== null)
    ) {
      let a8 = re(a1, a5);
      if (a8 !== "" && !C.has(a8)) {
        C.add(a8);
        try {
          e.emit("notice", { type: 1, text: a8 });
        } catch {}
      }
    }
    ee({ message: a1, stack: a2, url: a3 || location.href, extra: { ...a4, count: a7 + 1 } });
  } catch {}
}
function Ce() {
  (window.addEventListener(
    "error",
    (a1) => {
      try {
        if (a1.target && a1.target !== window) {
          if (
            (a1.target.dataset && a1.target.dataset.optional !== void 0) ||
            (a1.target.tagName === "IMG" && Qt(a1.target))
          )
            return;
          let a2 = a1.target.src || a1.target.href || "(unknown)";
          I(
            "Không tải được tài nguyên: " + a2,
            "",
            location.href,
            { tagName: a1.target.tagName },
            "Không tải được một tài nguyên của trò chơi",
          );
        } else
          te.test(a1.message || "")
            ? d.debug("errors", a1.message)
            : I(a1.message || "(không có thông điệp)", a1.error?.stack || "", a1.filename || "", {
                lineno: a1.lineno,
                colno: a1.colno,
              });
      } catch {}
    },
    !0,
  ),
    window.addEventListener("unhandledrejection", (a1) => {
      try {
        let a2 = a1.reason,
          a3 = a2 instanceof Error ? a2.message : typeof a2 == "string" ? a2 : JSON.stringify(a2),
          a4 = (a2 instanceof Error && a2.stack) || "";
        if (Yt.test(a4)) {
          d.debug("errors", "UnhandledRejection từ tiện ích: " + a3);
          return;
        }
        I("UnhandledRejection: " + a3, a4, "", { reason: String(a2) });
      } catch {}
    }));
}
function W(a1, a2, a3) {
  try {
    let a4 = a1 instanceof Error ? a1.message : String(a1),
      a5 = (a1 instanceof Error && a1.stack) || "";
    I(a4, a5, "", a2, a3);
  } catch {}
}
function Y(a1, a2) {
  try {
    let a3 = a1 instanceof Error ? a1.message : String(a1),
      a4 = (a1 instanceof Error && a1.stack) || "";
    I(a3, a4, "", a2, null);
  } catch {}
}
function We(a1) {
  if (!C.has(a1)) {
    C.add(a1);
    try {
      e.emit("notice", { type: 1, text: a1 });
    } catch {}
  }
}
var Ke = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  Mt = new Set();
function He(a1) {
  return /(^|\/)undefined(\?.*)?$/.test(String(a1).trim());
}
function ze(a1, a2) {
  try {
    let a3 = new Error("img src undefined").stack || "",
      a4 = a3.split("\x0a").slice(2, 6).join("|");
    if (Mt.has(a4)) return;
    (Mt.add(a4),
      I('Hình đặt src "' + a1 + '" (bỏ qua, không gửi yêu cầu)', a3, "", { name: a2 || "" }, null));
  } catch {}
}
var oe = [6000, 10000, 20000],
  se = 3,
  ae = 45000;
function ie(a1) {
  if (!a1) return 1;
  let a2 = String(a1.effectiveType || ""),
    a3 = Number(a1.rtt) || 0;
  return a2 === "slow-2g" || a2 === "2g" || a3 >= 800 ? 2.5 : a2 === "3g" || a3 >= 400 ? 1.5 : 1;
}
function ce(a1, a2, a3) {
  let a4 = a1[Math.min(a2, a1.length) - 1];
  return Math.min(Math.round(a4 * a3), Math.max(a4, ae));
}
var b = () => (typeof performance < "u" && performance.now ? performance.now() : Date.now()),
  nt = 0,
  ue = { fail: 8, ok: 4, dead: 3, resfail: 8, resok: 4, resdead: 3 },
  Tt = { fail: 0, ok: 0, dead: 0, resfail: 0, resok: 0, resdead: 0 };
function tt(a1) {
  let a2 = { inflight: nt };
  try {
    let a3 = typeof navigator < "u" ? navigator.connection : null;
    a3 && (a2.net = { type: a3.effectiveType, rtt: a3.rtt, down: a3.downlink });
  } catch {}
  try {
    let a4 = /[?&]o=(\d{1,2})(?:&|$)/.exec(typeof location < "u" ? location.search : "");
    a2.khe = a4 ? Number(a4[1]) : 0;
  } catch {}
  try {
    let a5 = typeof location < "u" ? new URL(a1, location.href).href : a1,
      a6 =
        typeof performance < "u" && performance.getEntriesByName
          ? performance.getEntriesByName(a5)
          : [];
    a6.length > 0 && (a2.proto = a6[a6.length - 1].nextHopProtocol || "");
  } catch {}
  try {
    a2.vis = typeof document < "u" ? document.visibilityState : "";
  } catch {}
  return a2;
}
function et(a1, a2) {
  return (
    String(a2).startsWith("res ") && (a1 = "res" + a1),
    Tt[a1] >= ue[a1] ? !1 : (Tt[a1]++, !0)
  );
}
async function Rt(a1, a2) {
  let a3 = a2.what || a1,
    a4 = a2.tries || se,
    a5 = a2.timeoutsMs || (a2.timeoutMs ? [a2.timeoutMs] : oe),
    a6 =
      a2.timeoutMs || a2.timeoutsMs ? 1 : ie(typeof navigator < "u" ? navigator.connection : null),
    a7 = a2.fetchImpl || fetch,
    a8 = a2.signal || null,
    a9 = () => Object.assign(new Error(a3 + ": đã huỷ"), { name: "AbortError" }),
    aa = b(),
    ab = [],
    ac = null;
  nt++;
  try {
    for (let ad = 1; ad <= a4; ad++) {
      if (a8 && a8.aborted) throw a9();
      let af = ce(a5, ad, a6),
        ag = typeof AbortController == "function" ? new AbortController() : null,
        ah = 0,
        ai = null,
        aj = new Promise((am, ao) => {
          ((ah = setTimeout(() => {
            (ag && ag.abort(),
              ao(
                new Error(
                  a3 +
                    ": quá " +
                    Math.round(af / 1000) +
                    " giây chưa tải xong (lượt " +
                    ad +
                    "/" +
                    a4 +
                    ")",
                ),
              ));
          }, af)),
            a8 &&
              ((ai = () => {
                (ag && ag.abort(), ao(a9()));
              }),
              a8.addEventListener("abort", ai, { once: !0 })));
        }),
        ak = b(),
        al = {};
      (ag && (al.signal = ag.signal), a2.priority && (al.priority = a2.priority));
      try {
        let am = await Promise.race([
          (async () => {
            let ao = await a7(a1, Object.keys(al).length > 0 ? al : void 0);
            if (!ao.ok) return { ok: !1, status: ao.status, data: null };
            let ap = a2.as === "json" ? await ao.json() : await ao.arrayBuffer();
            return { ok: !0, status: ao.status, data: ap };
          })(),
          aj,
        ]);
        return (
          clearTimeout(ah),
          a8 && ai && a8.removeEventListener("abort", ai),
          ad > 1 &&
            !a2.quiet &&
            et("ok", a3) &&
            Y(
              new Error(
                a3 + ": tải xong ở lượt " + ad + "/" + a4 + " sau " + Math.round(b() - aa) + " ms",
              ),
              {
                where: "fetchRetry",
                what: a3,
                url: a1,
                outcome: "ok",
                try: ad,
                ms: Math.round(b() - ak),
                totalMs: Math.round(b() - aa),
                failedMs: ab,
                ...tt(a1),
              },
            ),
          am
        );
      } catch (ao) {
        if ((clearTimeout(ah), a8 && ai && a8.removeEventListener("abort", ai), a8 && a8.aborted))
          throw a9();
        ac = ao;
        let ap = Math.round(b() - ak);
        (ab.push(ap),
          d.warn("net", a3 + ":\x20" + (ao && ao.message ? ao.message : ao)),
          ad === 1 &&
            !a2.quiet &&
            et("fail", a3) &&
            W(
              ao,
              {
                where: "fetchRetry",
                what: a3,
                url: a1,
                try: ad,
                outcome: "fail",
                ms: ap,
                ...tt(a1),
              },
              Q,
            ));
      }
    }
    throw (
      !a2.quiet &&
        et("dead", a3) &&
        Y(new Error(a3 + ": hết " + a4 + " lượt, " + Math.round(b() - aa) + " ms"), {
          where: "fetchRetry",
          what: a3,
          url: a1,
          outcome: "dead",
          totalMs: Math.round(b() - aa),
          failedMs: ab,
          ...tt(a1),
        }),
      ac || new Error(a3 + ": không tải được")
    );
  } finally {
    nt--;
  }
}
function k(a1) {
  return String(a1)
    .replace(/^\/+/, "")
    .replace(/^res\//i, "");
}
var Ot = !1;
function K(a1) {
  return h("/res/" + k(a1));
}
function Qe(a1) {
  return H(a1);
}
function H(a1) {
  let a2 = w(k(a1));
  return a2 !== "" && S(a2);
}
function Ye(a1) {
  return rt(w(k(a1)));
}
async function rt(a1) {
  for (let a2 = 0; a2 < 4; a2++) {
    if (a1 === "") return "plain";
    if (S(a1) && F()) return "enc";
    if (!u(a1)) return "plain";
    await Promise.race([t(), v()]);
  }
  return (await t(), S(a1) && F() ? "enc" : "plain");
}
var fe = [10000, 20000];
async function Nt(a1, a2, a3) {
  if (a3.timed)
    return Rt(a1, {
      as: "arrayBuffer",
      what: "res " + a2,
      tries: 2,
      timeoutsMs: fe,
      signal: a3.signal,
      priority: a3.priority,
    });
  let a4 = await fetch(a1, { signal: a3.signal });
  return a4.ok
    ? { ok: !0, status: a4.status, data: await a4.arrayBuffer() }
    : { ok: !1, status: a4.status, data: null };
}
async function le(a1, a2 = {}) {
  let a3 = k(a1),
    a4 = F();
  if (a4 && H(a3)) {
    let a6 = h("/" + a0(a3)),
      a7 = "";
    try {
      let a8 = await Nt(a6, a3, a2);
      if (a8.ok) return { ok: !0, status: a8.status, data: m(a4, a8.data), enc: !0 };
      a7 = "HTTP " + a8.status;
    } catch (a9) {
      if (a9 && a9.name === "AbortError") throw a9;
      a7 = String(a9 && a9.message ? a9.message : a9);
    }
    Ot ||
      ((Ot = !0),
      W(
        new Error("tài nguyên mã hoá hỏng (" + a7 + "), thử đường trần"),
        { where: "resfetch", what: a3 },
        { text: "Mạng chập chờn, đang tải lại…" },
      ));
  }
  let a5 = await Nt(K(a3), a3, a2);
  return a5.ok
    ? { ok: !0, status: a5.status, data: new Uint8Array(a5.data) }
    : { ok: !1, status: a5.status, data: null };
}
function de(a1) {
  let a2 = a1.toLowerCase();
  return a2.endsWith(".jpg") || a2.endsWith(".jpeg")
    ? "image/jpeg"
    : a2.endsWith(".png")
      ? "image/png"
      : a2.endsWith(".bgm")
        ? "audio/mpeg"
        : "application/octet-stream";
}
async function pe(a1, a2 = {}) {
  let a3 = await le(a1, a2);
  return a3.ok ? new Blob([a3.data], { type: de(k(a1)) }) : null;
}
var ge = 24,
  x = new Map();
function he(a1) {
  let a2 = k(a1);
  if (!H(a2)) return Promise.resolve(K(a2));
  let a3 = r() + "|" + a2.toLowerCase(),
    a4 = x.get(a3);
  if (a4 === void 0) {
    if (
      ((a4 = pe(a2)
        .then(
          (a5) => (a5 ? URL.createObjectURL(a5) : ""),
          () => "",
        )
        .then((a5) => (a5 === "" ? (x.delete(a3), K(a2)) : a5))),
      x.set(a3, a4),
      x.size > ge)
    ) {
      let [a5, a6] = x.entries().next().value;
      (x.delete(a5),
        a6.then((a7) => {
          a7.startsWith("blob:") && setTimeout(() => URL.revokeObjectURL(a7), 10000);
        }));
    }
  } else (x.delete(a3), x.set(a3, a4));
  return a4;
}
var jt = new WeakMap();
function tn(a1, a2) {
  let a3 = k(a2);
  if ((jt.set(a1, a3), !H(a3))) {
    a1.src = K(a3);
    return;
  }
  he(a3).then((a4) => {
    jt.get(a1) === a3 && (a1.src = a4);
  });
}
var me = Object.freeze({
    SKIN: "program526/skin/skin.tse",
    UI: "program526/skin/ui.tse",
    LOGIN: "program526/skin/loginui.tse",
    SCENE: "program526/skin/sceneRes.tse",
  }),
  we = new Set([
    "ui.panel.canvas.bg",
    "ui.panel.canvas.noBtn.bg",
    "ui.sceondPanel.canvas.bg",
    "ui.secondPanel.canvas.noBtn.bg",
  ]),
  z = new Map();
function ut(a1) {
  return String(a1).split("/").map(encodeURIComponent).join("/");
}
function it(a1, a2, a3) {
  let a4 = "/art/" + ut(a1) + "/" + encodeURIComponent(String(a2)) + ".png",
    a5 = [];
  return (
    a3 &&
      (a3.frame > 1 && a5.push("frame=" + Math.floor(a3.frame)),
      a3.state && a3.state !== "up" && a5.push("state=" + encodeURIComponent(a3.state)),
      Number.isInteger(a3.tick) && a3.tick >= 0 && a5.push("tick=" + a3.tick),
      a3.version && a5.push("Ver=" + encodeURIComponent(a3.version))),
    a5.length && (a4 += "?" + a5.join("&")),
    h(a4)
  );
}
function Ut(a1, a2) {
  let a3 = new Map(),
    a4 = Array.isArray(a2.images) ? a2.images : [];
  for (let a5 of a4) a5.name && !a3.has(a5.name) && a3.set(a5.name, a5);
  for (let a6 of a4) {
    let a7 = String(a6.id);
    a3.has(a7) || a3.set(a7, a6);
  }
  return { file: a1, version: a2.version || "", images: a4, get: (a8) => a3.get(String(a8)) };
}
function Bt(a1) {
  let a2 = new Map();
  for (let a3 of (a1 && a1.components) || []) a2.has(a3.name) || a2.set(a3.name, a3.parts || []);
  return a2;
}
function Ct(a1) {
  let a2 = z.get(a1);
  return (
    a2 ||
      ((a2 = zt(a1, "/art/" + ut(a1) + "/index.json")
        .catch((a3) => {
          throw new Error("không nạp được danh sách hình của " + a1 + "\x20(" + a3.message + ")");
        })
        .then((a3) => Ut(a1, a3))),
      a2.catch(() => z.delete(a1)),
      z.set(a1, a2)),
    a2
  );
}
async function ye(a1, a2) {
  let a3 = Dt() && n(a1, String(a2)) ? await je(a1) : await Ct(a1),
    a4 = a3.get(a2);
  if (!(!a4 || a4.error)) return { entry: a4, version: a3.version };
}
function ft(a1, a2, a3) {
  return {
    top: Math.max(0, a3.y),
    right: Math.max(0, a1 - a3.x - a3.w),
    bottom: Math.max(0, a2 - a3.y - a3.h),
    left: Math.max(0, a3.x),
  };
}
function be(a1, a2, a3, a4) {
  let a5 = ft(a2, a3, a4),
    a6 = a5.top + "\x20" + a5.right + "\x20" + a5.bottom + "\x20" + a5.left + " fill",
    a7 = a5.top + "px " + a5.right + "px " + a5.bottom + "px " + a5.left + "px";
  return "" + (a1 ? 'url("' + a1 + '") ' : "") + a6 + " / " + a7 + " / 0 stretch";
}
function xe(a1, a2, a3, a4 = {}) {
  let a5 = a3.name || a3.id,
    a6 = it(a2, a5, a4),
    a7 = a4.grid || a3.grid,
    a8 = a4.mode && a4.mode !== "auto" ? a4.mode : a7 ? "slice" : "background",
    a9 = a1.style;
  if (a8 === "slice" && a7) {
    let aa = ft(a3.w, a3.h, a7);
    ((a9.boxSizing = "border-box"),
      (a9.borderStyle = "solid"),
      (a9.borderColor = "transparent"),
      (a9.borderWidth = a4.inset
        ? aa.top + "px " + aa.right + "px " + aa.bottom + "px " + aa.left + "px"
        : "0"),
      (a9.borderImage = be(a6, a3.w, a3.h, a7)));
    let ab = a2 === me.SKIN && we.has(a5);
    (a1.classList.toggle("vl-body2", ab),
      ab ? a9.setProperty("--vl-body2", a9.borderImage) : a9.removeProperty("--vl-body2"),
      (a9.minWidth = aa.left + aa.right + "px"),
      (a9.minHeight = aa.top + aa.bottom + "px"),
      (a9.backgroundImage = ""));
    return;
  }
  ((a9.borderImage = ""),
    a1.classList.remove("vl-body2"),
    a9.removeProperty("--vl-body2"),
    (a9.backgroundImage = 'url("' + a6 + "\x22)"),
    (a9.backgroundRepeat = "no-repeat"),
    a4.fit === !1
      ? (a9.backgroundSize = "100% 100%")
      : ((a9.backgroundSize = a3.w + "px " + a3.h + "px"),
        (a9.width = a3.w + "px"),
        (a9.height = a3.h + "px")));
}
function $e(a1, a2, a3, a4 = {}) {
  return D(a1, ke(a1, a2, a3, a4));
}
async function ke(a1, a2, a3, a4) {
  try {
    let a5 = await ye(a2, a3);
    return a5
      ? (xe(a1, a2, a5.entry, { ...a4, version: a5.version }), !0)
      : (d.warn("art", "không có hình " + a3 + " trong " + a2), !1);
  } catch (a6) {
    return (d.warn("art", a6.message), !1);
  }
}
var Se = 8000,
  ct = new Set(),
  ot = new Map(),
  Wt = new Set(),
  ve = [];
function D(a1, a2) {
  let a3 = { el: a1, p: a2 };
  ct.add(a3);
  let a4 = () => ct.delete(a3);
  return (a2.then(a4, a4), a2);
}
function _e(a1) {
  let a2 = ot.get(a1);
  return (
    a2 ||
      ((a2 = new Promise((a3) => {
        let a4 = new Image();
        ((a4.onload = () => {
          (ve.push(a4), Wt.add(a1), a3(!0));
        }),
          (a4.onerror = () => {
            (ot.delete(a1), a3(!1));
          }),
          (a4.src = a1));
      })),
      ot.set(a1, a2)),
    a2
  );
}
function Kt(a1, a2 = new Set()) {
  let a3 = a1.style;
  if (a3) {
    let a4 = typeof getComputedStyle == "function" ? getComputedStyle(a1) : null,
      a5 = a4
        ? (a4.backgroundImage || "") + "\x20" + (a4.borderImageSource || "")
        : Object.values(a3).join("\x20");
    for (let a6 of a5.matchAll(/url\("([^"]+)"\)/g)) a2.add(a6[1]);
  }
  for (let a7 of a1.children || []) Kt(a7, a2);
  return a2;
}
function Ht(a1) {
  return [...ct].filter((a2) => a1.contains(a2.el)).map((a2) => a2.p);
}
function lt(a1, a2 = new Set()) {
  let a3 = [...Kt(a1)].filter((a4) => a4.includes("/art/") && !Wt.has(a4) && !a2.has(a4));
  return a3.length
    ? (a3.forEach((a4) => a2.add(a4)),
      Promise.all([...a3.map(_e), ...Ht(a1)]).then(() => lt(a1, a2) || void 0))
    : null;
}
function Ee(a1) {
  let a2 = Ht(a1);
  return Promise.all(a2).then(() => (a2.length ? Ee(a1) : lt(a1) || void 0));
}
function an(a1) {
  let a2 = lt(a1);
  if (!a2) return (a1.classList.remove("hidden"), () => {});
  let a3 = !0,
    a4 = () => {
      a3 && ((a3 = !1), clearTimeout(a5), a1.classList.remove("hidden"));
    },
    a5 = setTimeout(a4, Se);
  return (
    a2.then(a4),
    () => {
      ((a3 = !1), clearTimeout(a5));
    }
  );
}
var p = "art-button",
  Pt = !1;
function Ie() {
  if (Pt) return;
  Pt = !0;
  let a1 = document.createElement("style");
  ((a1.dataset.art = "button"),
    (a1.textContent =
      "\x0a." +
      p +
      " { background-color: transparent; cursor: pointer; }\n." +
      p +
      ".art-slice { border-image-source: var(--art-up); }\n." +
      p +
      ".art-slice:hover { border-image-source: var(--art-over, var(--art-up)); }\n." +
      p +
      ".art-slice:active, ." +
      p +
      ".art-slice.is-down { border-image-source: var(--art-down, var(--art-over, var(--art-up))); }\n." +
      p +
      ".art-plain { background-image: var(--art-up); }\n." +
      p +
      ".art-plain:hover { background-image: var(--art-over, var(--art-up)); }\n." +
      p +
      ".art-plain:active, ." +
      p +
      ".art-plain.is-down { background-image: var(--art-down, var(--art-over, var(--art-up))); }\n." +
      p +
      ":disabled, ." +
      p +
      ".is-disabled { filter: grayscale(1); cursor: default; pointer-events: none; }\n"),
    document.head.appendChild(a1));
}
function Ae(a1, a2, a3, a4 = {}) {
  return D(a1, Me(a1, a2, a3, a4));
}
async function Me(a1, a2, a3, a4) {
  try {
    let a5 = await Ct(a2),
      a6 = a3.button || a3.up,
      a7 = a5.get(a6);
    if (!a7 || a7.error) return (d.warn("art", "không có hình " + a6 + " trong " + a2), !1);
    let a8 = a5.version,
      a9 = {};
    if (a3.button) {
      let ad = a7.states || ["up"];
      for (let af of ["up", "over", "down"])
        ad.includes(af) && (a9[af] = it(a2, a3.button, { state: af, version: a8 }));
    } else
      for (let ag of ["up", "over", "down"]) {
        let ah = a3[ag] && a5.get(a3[ag]);
        ah && !ah.error && (a9[ag] = it(a2, a3[ag], { version: a8 }));
      }
    Ie();
    let aa = a4.grid || a7.grid,
      ab = a4.mode === "slice" || (a4.mode !== "background" && !!aa),
      ac = a1.style;
    (a1.classList.add(p),
      a1.classList.toggle("art-slice", ab && !!aa),
      a1.classList.toggle("art-plain", !(ab && aa)));
    for (let ai of ["up", "over", "down"])
      a9[ai]
        ? (ac.setProperty("--art-" + ai, 'url("' + a9[ai] + "\x22)"),
          ai !== "up" && (new Image().src = a9[ai]))
        : ac.removeProperty("--art-" + ai);
    if (ab && aa) {
      let aj = ft(a7.w, a7.h, aa);
      ((ac.boxSizing = "border-box"),
        (ac.borderStyle = "solid"),
        (ac.borderColor = "transparent"),
        (ac.borderWidth = a4.inset
          ? aj.top + "px " + aj.right + "px " + aj.bottom + "px " + aj.left + "px"
          : "0"),
        (ac.borderImageSlice =
          aj.top + "\x20" + aj.right + "\x20" + aj.bottom + "\x20" + aj.left + " fill"),
        (ac.borderImageWidth =
          aj.top + "px " + aj.right + "px " + aj.bottom + "px " + aj.left + "px"),
        (ac.borderImageOutset = "0"),
        (ac.borderImageRepeat = "stretch"),
        (ac.minWidth = aj.left + aj.right + "px"),
        (ac.minHeight = aj.top + aj.bottom + "px"));
    } else
      ((ac.backgroundRepeat = "no-repeat"),
        (ac.borderStyle = "none"),
        a4.fit === !1
          ? (ac.backgroundSize = "100% 100%")
          : ((ac.backgroundSize = a7.w + "px " + a7.h + "px"),
            (ac.width = a7.w + "px"),
            (ac.height = a7.h + "px")));
    return !0;
  } catch (ak) {
    return (d.warn("art", ak.message), !1);
  }
}
var A = null;
function Te() {
  return (
    A ||
      ((A = zt(null, "/art/skin.json")
        .catch((a1) => {
          throw new Error("không nạp được bảng thành phần giao diện (" + a1.message + ")");
        })
        .then(Bt)),
      A.catch(() => {
        A = null;
      })),
    A
  );
}
function cn(a1, a2, a3 = {}) {
  return D(a1, Re(a1, a2, a3));
}
async function Re(a1, a2, a3) {
  try {
    let a4 = await Ft(a2),
      a5 = (a9) => a4 && a4.find((aa) => aa.part === a9 && aa.file),
      a6 = a5("upImage");
    if (!a6) return (d.warn("art", "thành phần " + a2 + " không có hình trong SWF"), !1);
    let a7 = a5("overImage"),
      a8 = a5("downImage");
    return Ae(
      a1,
      a6.file,
      {
        up: a6.name,
        over: a7 && a7.file === a6.file ? a7.name : void 0,
        down: a8 && a8.file === a6.file ? a8.name : void 0,
      },
      { mode: a6.grid ? "slice" : "background", ...a3, grid: a6.grid },
    );
  } catch (a9) {
    return (d.warn("art", a9.message), !1);
  }
}
function un(a1, a2, a3 = {}) {
  return D(a1, Oe(a1, a2, a3));
}
async function Oe(a1, a2, a3) {
  try {
    let a4 = await Ft(a2),
      a5 = a4 && a4.find((a6) => a6.part === "backgroundImage" && a6.file);
    return a5
      ? $e(a1, a5.file, a5.name, { ...a3, grid: a3.grid || a5.grid })
      : (d.warn("art", "thành phần " + a2 + " không có ảnh nền trong SWF"), !1);
  } catch (a6) {
    return (d.warn("art", a6.message), !1);
  }
}
async function Ne(a1) {
  if (a1.length >= 2 && a1[0] === 31 && a1[1] === 139 && typeof DecompressionStream == "function") {
    let a2 = new Blob([a1]).stream().pipeThrough(new DecompressionStream("gzip"));
    return JSON.parse(await new Response(a2).text());
  }
  return JSON.parse(new TextDecoder().decode(a1));
}
async function zt(a1, a2) {
  if ((await rt("art")) === "enc") {
    let a3 = F(),
      a4 = a1 === null ? null : l(a1);
    if (a1 !== null && !a4) return Lt(a2);
    let a5 =
      a1 === null
        ? a0(i + "skin.json")
        : T(a4.file, a4.rest ? a4.rest + "/index.json" : "index.json");
    try {
      let a6 = await fetch(h("/" + a5));
      if (a6.ok && a3) return await Ne(m(a3, await a6.arrayBuffer()));
    } catch {}
  }
  return Lt(a2);
}
async function Lt(a1) {
  let a2 = await fetch(h(a1));
  if (!a2.ok) throw new Error("HTTP " + a2.status);
  return a2.json();
}
function Dt() {
  return u("art") && !s();
}
var st = new Map();
o(() => {
  (z.clear(), (A = null));
});
function je(a1) {
  let a2 = st.get(a1);
  return (
    a2 ||
      ((a2 = fetch(h("/art/" + ut(a1) + "/index.json"))
        .then((a3) => {
          if (!a3.ok)
            throw new Error(
              "không nạp được danh sách hình của " + a1 + " (HTTP " + a3.status + ")",
            );
          return a3.json();
        })
        .then((a3) => Ut(a1, a3))),
      a2.catch(() => st.delete(a1)),
      st.set(a1, a2)),
    a2
  );
}
var at = null;
async function Ft(a1) {
  if (Dt()) {
    at ||
      (at = fetch(h("/art/skin.json"))
        .then((a3) => (a3.ok ? a3.json() : { components: [] }))
        .then(Bt, () => new Map()));
    let a2 = (await at).get(a1);
    if (a2) return a2;
  }
  return (await Te()).get(a1);
}
export {
  d as a,
  Q as b,
  Ce as c,
  W as d,
  Y as e,
  We as f,
  Ke as g,
  He as h,
  ze as i,
  Rt as j,
  K as k,
  Qe as l,
  H as m,
  Ye as n,
  rt as o,
  le as p,
  pe as q,
  tn as r,
  me as s,
  it as t,
  Ct as u,
  ye as v,
  xe as w,
  $e as x,
  Ee as y,
  an as z,
  Ae as A,
  cn as B,
  un as C,
};
