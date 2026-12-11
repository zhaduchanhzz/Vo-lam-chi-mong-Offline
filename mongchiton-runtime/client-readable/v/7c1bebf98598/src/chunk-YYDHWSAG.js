import { a as f } from "./chunk-7PIQG7SR.js";
var x = Object.freeze({ List: 1720, Go: 1721, Follow: 1722 }),
  l = Object.freeze({ List: 1730, Start: 1731, Viewers: 1732, End: 1733 }),
  d = 1,
  h = 2,
  m = 1,
  S = 2,
  g = 20,
  a = 1,
  u = 2;
function M(j) {
  let k = { kind: j.u8(), rows: [], sched: null };
  for (let o = j.u16(); o > 0 && !j.bad; o--)
    k.rows.push({
      id: j.i32(),
      name: j.str(),
      fighters: j.u16(),
      viewers: j.u16(),
      cap: j.u16(),
      yellow: j.u8(),
      blue: j.u8(),
      left: -1,
      partyY: 0,
      nY: 0,
      partyB: 0,
      nB: 0,
      sword: "",
    });
  if (!j.bad && j.left > 0) {
    k.sched = { state: j.u8(), secs: j.u32(), hhmm: j.u16() };
    for (let q of k.rows)
      Object.assign(q, {
        left: j.u32(),
        partyY: j.u8(),
        nY: j.u8(),
        partyB: j.u8(),
        nB: j.u8(),
        sword: j.str(),
      });
  }
  return k;
}
function w(j, k) {
  let o = String(j || "")
    .split(",\x20")
    .filter(Boolean);
  return { name: o[0] || "", mates: Math.max(0, (k || o.length) - 1) };
}
function i(j) {
  let k = Math.max(0, Math.floor(j));
  return String(Math.floor(k / 3600)).padStart(2, "0") + ":" + p(k % 3600);
}
function c(j) {
  return String(Math.floor(j / 60) % 24).padStart(2, "0") + ":" + String(j % 60).padStart(2, "0");
}
function E(j, k, q) {
  if (!k || k.state === u) return "";
  let s = i(k.secs - q);
  return k.state === a ? f.openNow(j, s) : f.nextOpen(j, c(k.hhmm), s);
}
function T(j, k, q) {
  let v = Math.max(1, Math.ceil(j.length / q)),
    y = Math.min(Math.max(1, k), v);
  return { page: y, pages: v, rows: j.slice((y - 1) * q, y * q), from: (y - 1) * q };
}
function _(j) {
  let k = {
    kind: j.u8(),
    key: j.i32(),
    sceneId: j.i32(),
    follow: j.u32(),
    x: j.i16(),
    y: j.i16(),
    first: j.u8() === 1,
    choices: [],
  };
  for (let o = j.u16(); o > 0 && !j.bad; o--)
    k.choices.push({ id: j.u32(), name: j.str(), team: j.u8() });
  return k;
}
function C(j) {
  let k = { total: j.u16(), names: [] };
  for (let o = j.u16(); o > 0 && !j.bad; o--) k.names.push(j.str());
  return k;
}
function H(j) {
  return { reason: j.u8(), text: j.str(), seconds: j.u8() };
}
function L(j) {
  let k = String(j || ""),
    o = k.indexOf(" VS ");
  return o < 0 ? [k, ""] : [k.slice(0, o), k.slice(o + 4)];
}
function O(j, k, q) {
  if (j.length === 0) return 0;
  let s = j.findIndex((v) => v.id === k);
  return s < 0 ? j[0].id : j[(s + q + j.length) % j.length].id;
}
function p(j) {
  let k = Math.max(0, Math.floor(j));
  return String(Math.floor(k / 60)).padStart(2, "0") + ":" + String(k % 60).padStart(2, "0");
}
export {
  x as a,
  l as b,
  d as c,
  h as d,
  m as e,
  S as f,
  g,
  M as h,
  w as i,
  E as j,
  T as k,
  _ as l,
  C as m,
  H as n,
  L as o,
  O as p,
  p as q,
};
