import { a as g, b as i, d, f as l, j as n } from "./chunk-ZJQM76WU.js";
import { a as o } from "./chunk-22EERFU2.js";
import { A as r, L as s, M as t, v, x as C } from "./chunk-DUIZS5LM.js";
import {
  d as M,
  e as Q,
  j as U,
  k as V,
  q as W,
  t as X,
  u as Y,
  w as Z,
} from "./chunk-XLVHUKE3.js";
function H(a0) {
  let a1 = String(a0);
  if (a1.startsWith("/data/")) return { rel: a1.slice(6), plain: C(a1) };
  if (a1.startsWith("data/")) return { rel: a1.slice(5), plain: r(a1) };
  throw new Error('datafetch: đường dẫn phải bắt đầu bằng "data/" hoặc "/data/": ' + a1);
}
function y() {
  return X() !== null && Y("data") && (!v || s);
}
function I() {
  if (U()) return y() ? "enc" : "plain";
  let a0 = () => V().then(() => (y() ? "enc" : "plain"));
  if (v) return s ? a0() : "plain";
  let a1 = W();
  return a1 === null ? "plain" : a1.then((a2) => (a2 && !U() ? a0() : y() ? "enc" : "plain"));
}
var f = !1,
  S = null;
function F() {
  return S !== null ? S : v && s;
}
async function _(a0) {
  let a1 = a0.slice().buffer;
  return a0.length < 2 || a0[0] !== 31 || a0[1] !== 139
    ? a1
    : new Response(
        new Blob([a1]).stream().pipeThrough(new DecompressionStream("gzip")),
      ).arrayBuffer();
}
function z(a0, a1) {
  return a1 === "arrayBuffer" ? a0 : JSON.parse(new TextDecoder().decode(a0));
}
function m(a0, a1) {
  let a2 = a1.as || "json";
  return a1.retry
    ? n(a0, { as: a2, what: a1.what, priority: a1.priority, quiet: a1.quiet })
    : fetch(a0).then((a3) =>
        a3.ok
          ? (a2 === "json" ? a3.json() : a3.arrayBuffer()).then((a4) => ({
              ok: !0,
              status: a3.status,
              data: a4,
            }))
          : { ok: !1, status: a3.status, data: null },
      );
}
function O(a0, a1, a2) {
  !f &&
    !a2.quiet &&
    ((f = !0),
    d(
      new Error("cấu hình mã hoá hỏng (" + a0 + "), không có đường trần"),
      { where: "datafetch", what: a1 },
      null,
    ));
}
async function R(a0, a1, a2) {
  let a3 = X(),
    a4 = t(Z(Q + a0)),
    a5 = "",
    a6 = null;
  try {
    let a8;
    if (a2.retry)
      a8 = await n(a4, {
        as: "arrayBuffer",
        what: a2.what,
        priority: a2.priority,
        quiet: a2.quiet,
      });
    else {
      let a9 = await fetch(a4);
      a8 = a9.ok
        ? { ok: !0, status: a9.status, data: await a9.arrayBuffer() }
        : { ok: !1, status: a9.status, data: null };
    }
    if (a8.ok) {
      let aa = await _(M(a3, a8.data));
      return { ok: !0, status: a8.status, data: z(aa, a2.as || "json"), enc: !0 };
    }
    if (((a5 = "HTTP " + a8.status), F()))
      return (O(a5, a0, a2), { ok: !1, status: a8.status, data: null });
  } catch (ab) {
    ((a5 = String(ab && ab.message ? ab.message : ab)), (a6 = ab));
  }
  if (F() && a6) throw (O(a5, a0, a2), a6);
  !f &&
    !a2.quiet &&
    ((f = !0),
    d(
      new Error("cấu hình mã hoá hỏng (" + a5 + "), thử đường trần"),
      { where: "datafetch", what: a0 },
      null,
    ));
  let a7 = await m(a1, a2);
  return (a7.ok && l(i.text), a7);
}
function J(a0, a1 = {}) {
  let { rel: a2, plain: a3 } = H(a0),
    a4 = I();
  return a4 === "plain"
    ? m(a3, a1)
    : a4 === "enc"
      ? R(a2, a3, a1)
      : a4.then((a5) => (a5 === "enc" ? R(a2, a3, a1) : m(a3, a1)));
}
function G(a0) {
  return J(a0, { as: "json" }).then((a1) => {
    if (!a1.ok) throw new Error("HTTP " + a1.status);
    return a1.data;
  });
}
var L = /^Không (nạp|tải) được dữ liệu /;
o.gate("notice", (a0) =>
  a0 && typeof a0.text == "string" && L.test(a0.text) ? (g.warn("net", a0.text), !0) : !1,
);
export { J as a, G as b };
