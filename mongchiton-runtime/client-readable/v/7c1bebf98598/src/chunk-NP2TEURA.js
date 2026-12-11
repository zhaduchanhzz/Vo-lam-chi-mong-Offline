import { b as i, e as l } from "./chunk-NN7TV2QZ.js";
import { d as n } from "./chunk-DUIZS5LM.js";
import { i as o } from "./chunk-XLVHUKE3.js";
var h;
function C(q = globalThis) {
  if (q === globalThis && h !== void 0) return h;
  let s = "";
  try {
    let z = q.document,
      B = z && typeof z.createElement == "function" ? z.createElement("canvas") : null,
      F = B ? B.getContext("webgl") || B.getContext("experimental-webgl") : null;
    if (F) {
      let G = F.getExtension("WEBGL_debug_renderer_info");
      s = String(
        (G && F.getParameter(G.UNMASKED_RENDERER_WEBGL)) || F.getParameter(F.RENDERER) || "",
      ).slice(0, 160);
      let H = F.getExtension("WEBGL_lose_context");
      H && H.loseContext();
    }
  } catch {
    s = "";
  }
  return (q === globalThis && (h = s), s);
}
function f(q = globalThis) {
  let s = q.navigator || {},
    z = (I) => {
      try {
        return typeof q.matchMedia == "function" && q.matchMedia(I).matches === !0;
      } catch {
        return !1;
      }
    },
    B = q.screen || {},
    F = !1;
  try {
    F = new URLSearchParams(q.location ? q.location.search : "").get("mobile") === "1";
  } catch {
    F = !1;
  }
  let G = s.userAgentData && typeof s.userAgentData == "object" ? s.userAgentData : null,
    H = {
      mtp: Number(s.maxTouchPoints) || 0,
      touch: "ontouchstart" in q || typeof q.TouchEvent == "function",
      coarse: z("(pointer: coarse)"),
      hoverNone: z("(hover: none)"),
      anyFine: z("(any-pointer: fine)"),
      anyHover: z("(any-hover: hover)"),
      sw: Number(B.width) || 0,
      sh: Number(B.height) || 0,
      dpr: Number(q.devicePixelRatio) || 0,
      ori: String((B.orientation && B.orientation.type) || ""),
      plat: String(s.platform || ""),
      uad: !!G,
      gpu: C(q),
      touchUI: i(q).touchPrimary,
      forced: F,
    };
  return (G && ((H.uadMobile = G.mobile === !0), (H.uadPlat = String(G.platform || ""))), H);
}
function D(q = globalThis) {
  try {
    return JSON.stringify(f(q));
  } catch {
    return "";
  }
}
function u() {
  try {
    return f();
  } catch {
    return;
  }
}
var E = "Kết nối thất bại, hãy thử lại";
function p(q) {
  if (q && q.ok) {
    let r = o(q.res);
    r && console.error("[resenc] khoá tài nguyên hỏng:", r);
  }
  return q;
}
var A = 15000;
async function c(q, z, B, F) {
  let G = typeof AbortController == "function" ? new AbortController() : null,
    H = G ? setTimeout(() => G.abort(), A) : 0;
  try {
    let I = {};
    (B !== void 0 && (I["Content-Type"] = "application/json"),
      F && (I.Authorization = "Bearer " + F));
    let K = await fetch(z, {
        method: q,
        headers: I,
        body: B === void 0 ? void 0 : JSON.stringify(B),
        cache: "no-store",
        signal: G ? G.signal : void 0,
      }),
      L = await K.json();
    return L && typeof L == "object"
      ? ((L.httpStatus = K.status),
        K.status === 429 && K.headers && (L.retryAfter = Number(K.headers.get("Retry-After")) || 0),
        L)
      : { ok: !1, error: E };
  } catch {
    return { ok: !1, error: E, network: !0 };
  } finally {
    clearTimeout(H);
  }
}
function J(q) {
  let r = q ? q.httpStatus | 0 : 0;
  return (
    !q ||
    q.network === !0 ||
    r === 0 ||
    r === 429 ||
    r >= 500 ||
    /bảo trì/i.test(String(q.error || ""))
  );
}
function U(q) {
  return /bị (khóa|khoá)/i.test(String(q || ""));
}
var g = "vlcm_login_cho:",
  m = 15000,
  M = 5 * 60000,
  d = 10 * 60000,
  b = d + m,
  y = new Map();
function v(q) {
  try {
    return JSON.parse(globalThis.localStorage.getItem(g + q)) || null;
  } catch {
    return y.get(q) || null;
  }
}
function w(q, r) {
  y.set(q, r);
  try {
    globalThis.localStorage.setItem(g + q, JSON.stringify(r));
  } catch {}
}
function _(q) {
  y.delete(q);
  try {
    globalThis.localStorage.removeItem(g + q);
  } catch {}
}
function k(q, r, s = Math.random()) {
  return Math.max(Math.min(r * 1000, d), Math.min(m * 2 ** q, M)) + s * m;
}
function O(q, r) {
  let s = Math.ceil(q / 1000),
    z =
      s < 60
        ? s + " giây"
        : Math.floor(s / 60) + " phút" + (s % 60 ? "\x20" + (s % 60) + " giây" : "");
  return (
    (r ? "Đăng nhập sai quá nhiều lần" : "Đăng nhập quá nhanh") +
    ". Vui lòng chờ " +
    z +
    " rồi thử lại."
  );
}
async function R(q, z) {
  let B = String(q || "")
      .trim()
      .toLowerCase(),
    F = v(B),
    G = Date.now();
  if ((F && !(F.den - G <= b) && (_(B), (F = null)), F && G < F.den))
    return { ok: !1, httpStatus: 429, error: O(F.den - G, F.khoa) };
  let H = await z();
  if (H.httpStatus === 429) {
    let I = F && G - F.den < d ? F.lan + 1 : 0,
      K = k(I, H.retryAfter || 0),
      L = /tạm kh[oó]a/i.test(String(H.error || ""));
    (w(B, { den: G + K, lan: I, khoa: L }), (H.error = O(K, L)));
  } else F && !H.network && _(B);
  return H;
}
function P(q = "") {
  let r = (s, z) => c("POST", q + s, z);
  return {
    base: q,
    login: (s) => r("/api/login", { account: s, hints: u() }).then(p),
    loginTicket: (s) => r("/api/login", { ticket: s, hints: u() }).then(p),
    resume: (s, z) => r("/api/session/resume", { token: s, channel: z, hints: u() }).then(p),
    selectChannel: (s, z, B) =>
      r(
        "/api/channel/select",
        B ? { token: s, channel: z, server: B, hints: u() } : { token: s, channel: z, hints: u() },
      ),
    roleList: (s) => r("/api/role/list", { token: s }),
    randomName: (s) => r("/api/role/random-name", { token: s }),
    createRole: (s, z, B, F) => r("/api/role/create", { token: s, name: z, party: B, head: F }),
    deleteRole: (s, z) => r("/api/role/delete", { token: s, roleId: z }),
    deletedRoles: (s) => r("/api/role/deleted", { token: s }),
    restoreRole: (s, z) => r("/api/role/restore", { token: s, roleId: z }),
  };
}
var $ = P("");
function j(q, r = n) {
  let s = { ...(r ? { o: r } : {}), ...(l() ? { dt: !0 } : {}) };
  return {
    base: q,
    login: (z, B, F) =>
      R(z, () =>
        c(
          "POST",
          q + "/login",
          F ? { account: z, password: B, remember: !0, ...s } : { account: z, password: B, ...s },
        ),
      ),
    loginSaved: (z, B) => R(z, () => c("POST", q + "/login", { account: z, token: B, ...s })),
    forget: (z) => c("POST", q + "/forget", { token: z }),
    servers: (z) => c("GET", q + "/servers", void 0, z),
    ticket: (z, B) => c("POST", q + "/ticket", { server: B }, z),
    wallet: (z) => c("GET", q + "/wallet", void 0, z),
    logout: (z) => c("POST", q + "/logout", {}, z),
    resolve: (z) => c("POST", q + "/resolve", { ticket: z }),
  };
}
export { D as a, J as b, U as c, P as d, $ as e, j as f };
