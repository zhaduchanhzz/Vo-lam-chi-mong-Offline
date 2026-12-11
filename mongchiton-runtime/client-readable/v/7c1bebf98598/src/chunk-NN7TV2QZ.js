function u(i = globalThis) {
  let j = i.navigator || {},
    p = String(j.userAgent || ""),
    q = j.maxTouchPoints || 0,
    s = (z) => {
      try {
        return typeof i.matchMedia == "function" && i.matchMedia(z).matches === !0;
      } catch {
        return !1;
      }
    };
  if (/iPad|iPhone|iPod/.test(p) || (/Macintosh/.test(p) && q > 1)) return !0;
  if (/Android/.test(p)) return q > 0 || s("(pointer: coarse)");
  if (/Windows|Macintosh/.test(p) || q === 0) return !1;
  let v = i.screen || {},
    w = Math.min(Number(v.width) || 0, Number(v.height) || 0);
  return (w > 0 && w <= 500) || (s("(pointer: coarse)") && !s("(any-pointer: fine)"));
}
function l(j = globalThis) {
  let p = j.navigator || {},
    q = String(p.userAgent || ""),
    v = p.maxTouchPoints || 0,
    w = (F) => {
      try {
        return typeof j.matchMedia == "function" && j.matchMedia(F).matches === !0;
      } catch {
        return !1;
      }
    },
    z = /iPad|iPhone|iPod/.test(q) || (/Macintosh/.test(q) && v > 1),
    C = /Android/.test(q),
    D = null;
  try {
    let F = new URLSearchParams(j.location ? j.location.search : "").get("mobile");
    (F === "1" || F === "0") && (D = F === "1");
  } catch {}
  return {
    touchPrimary: D !== null ? D : u(j),
    ios: z,
    android: C,
    touchPoints: v,
    memoryGB: Number(p.deviceMemory) || 0,
    cores: Number(p.hardwareConcurrency) || 0,
    standalone:
      p.standalone === !0 || w("(display-mode: standalone)") || w("(display-mode: fullscreen)"),
  };
}
var b =
  "Võ Lâm Chân Mệnh hiện chỉ chơi được trên máy tính. Bản điện thoại đang hoàn thiện, bạn vui lòng vào game bằng máy tính.";
function y(e = globalThis) {
  return u(e);
}
function E(e = globalThis) {
  try {
    return u(e) || l(e).touchPrimary || d(e);
  } catch {
    return !1;
  }
}
function d(i = globalThis) {
  let j = (i && i.navigator) || {},
    o = j.userAgent || "";
  return i && i.Android && typeof i.Android.retry == "function"
    ? !0
    : g.test(o)
      ? !1
      : /AppleWebKit/.test(o) &&
        !/Safari\/|CriOS|FxiOS|EdgiOS/.test(o) &&
        (/iPhone|iPad|iPod/.test(o) || (/Macintosh/.test(o) && j.maxTouchPoints > 1));
}
var h = [
    ["WeChat", /MicroMessenger/i],
    ["Messenger", /Orca-Android|MessengerForiOS|MessengerLiteForiOS|\bMessenger\b/i],
    ["Instagram", /\bInstagram\b/i],
    ["Facebook Lite", /FBAN\/EMA\b|FB_IAB\/EMA\b/i],
    ["Facebook", /FBAN|FBAV|FB_IAB|FBIOS|FB4A/i],
    ["Zalo", /\bZalo\b/i],
    ["TikTok", /musical_ly|BytedanceWebview|\btrill_|\bTikTok\b/i],
    ["Line", /\bLine\//i],
  ],
  g = new RegExp(h.map(([, e]) => e.source).join("|"), "i");
function P(i) {
  let j = String(i || ""),
    o = h.find(([, p]) => p.test(j));
  return o ? o[0] : "";
}
function x(e = globalThis) {
  return [
    ["WebSocket", typeof e.WebSocket == "function"],
    ["Pointer Events", typeof e.PointerEvent == "function"],
    ["Web Worker", typeof e.Worker == "function"],
    ["OffscreenCanvas", typeof e.OffscreenCanvas == "function"],
    ["DecompressionStream", typeof e.DecompressionStream == "function"],
    ["createImageBitmap", typeof e.createImageBitmap == "function"],
  ]
    .filter(([, i]) => !i)
    .map(([i]) => i);
}
function B(e) {
  return (
    "Trình duyệt này thiếu " +
    e.join(",\x20") +
    " nên không chạy được game. Hãy cập nhật trình duyệt: Chrome 80 trở lên, Safari / iOS 16.4 trở lên."
  );
}
function M(i) {
  let j = i && i.message ? String(i.message) : "",
    o = "Không khởi tạo được WebGL2 (đồ hoạ 3D của trình duyệt)",
    p =
      'Hãy bật "Dùng tăng tốc phần cứng khi khả dụng" trong Cài đặt của trình duyệt (Chrome / Edge: Cài đặt → Hệ thống) rồi mở lại trình duyệt; vẫn không được thì dùng Firefox hoặc Edge bản mới. Đóng bớt thẻ đang mở rồi tải lại trang.';
  return /WebGL2/i.test(j) || !j ? o + ".\x20" + p : o + ":\x20" + j + ".\x20" + p;
}
function S(i) {
  if (!i.touchPrimary) return {};
  let j = 128 * 1048576;
  i.memoryGB > 0 && i.memoryGB <= 2 ? (j = 96 * 1048576) : i.memoryGB >= 6 && (j = 192 * 1048576);
  let o = i.ios || !(i.memoryGB > 0) ? 1 : 2;
  return { budgetBytes: j, workers: 2, perWorker: o };
}
function T(i) {
  try {
    let j = i.getContext("webgl2");
    if (!j) return null;
    let o = j.getParameter(j.MAX_TEXTURE_SIZE) || 0;
    return { maxTextureSize: o, ok: o >= 4096 };
  } catch {
    return null;
  }
}
var f = /swiftshader|llvmpipe|softpipe|software|basic render|mesa offscreen/i;
function A(i) {
  try {
    let j = i.getContext("webgl2");
    if (!j) return { gpu: "", soft: !1 };
    let o = m(j).slice(0, 80);
    return { gpu: o, soft: f.test(o) };
  } catch {
    return { gpu: "", soft: !1 };
  }
}
function m(i) {
  let j = i.getExtension("WEBGL_debug_renderer_info");
  return String(
    (j && i.getParameter(j.UNMASKED_RENDERER_WEBGL)) || i.getParameter(i.RENDERER) || "",
  );
}
function k(e) {
  try {
    return f.test(m(e));
  } catch {
    return !1;
  }
}
export {
  u as a,
  l as b,
  b as c,
  y as d,
  E as e,
  d as f,
  g,
  P as h,
  x as i,
  B as j,
  M as k,
  S as l,
  T as m,
  A as n,
  k as o,
};
