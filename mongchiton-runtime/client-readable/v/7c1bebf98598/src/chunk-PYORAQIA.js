function u(c, g, h, j, k) {
  return {
    x: c.right + g > j ? c.left - g : c.right + 10,
    y: c.bottom + h > k ? c.top - h : c.bottom + 10,
  };
}
function f(c, g, h, j, k, l) {
  return { x: c + h > k ? c - h : c + 10, y: g + j > l ? g - j : g + 10 };
}
function d() {
  return {
    sw: typeof window < "u" && window.innerWidth ? window.innerWidth : 1000000,
    sh: typeof window < "u" && window.innerHeight ? window.innerHeight : 1000000,
  };
}
export { u as a, f as b, d as c };
