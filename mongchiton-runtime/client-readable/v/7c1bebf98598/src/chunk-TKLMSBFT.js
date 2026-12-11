var n = [],
  t = null;
function s(d) {
  let g = n.findIndex((h) => h.key === d.key);
  (g >= 0 ? (n[g] = d) : n.push(d), n.sort((h, j) => h.page - j.page), t && t.added());
}
function f() {
  return n;
}
function k(d, g, h) {
  t && t.deliver(d, g, h);
}
function a(d) {
  t = d;
}
export { s as a, f as b, k as c, a as d };
