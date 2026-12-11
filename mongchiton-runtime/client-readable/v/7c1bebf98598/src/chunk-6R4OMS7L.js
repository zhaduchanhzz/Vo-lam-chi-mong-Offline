import { b as e } from "./chunk-5WUPSKXB.js";
var l = null,
  h = 3000,
  u = null,
  s = new WeakSet();
function m(f) {
  l = f;
}
function D() {
  return l;
}
function T(f) {
  !f ||
    s.has(f) ||
    typeof f.onChange != "function" ||
    (s.add(f),
    f.onChange((g) => {
      if (g !== "defs" || !u) return;
      let i = u;
      if (Date.now() - i.at > h) {
        u = null;
        return;
      }
      if (i.api() !== f || !f.def(i.it.id)) return;
      u = null;
      let j = i.node.vlItemTip ? i.node.vlItemTip.get() : i.it;
      d(i.node, j && j.id === i.it.id ? j : i.it, f);
    }));
}
function y(f) {
  let g = typeof f.getBoundingClientRect == "function" ? f.getBoundingClientRect() : null;
  return g ? [g.left + g.width / 2, g.top + g.height / 2] : [0, 0];
}
function d(g, i, j, q) {
  if (!j.def(i.id)) return !1;
  let r = i.inst || {
      slot: 0,
      id: i.id,
      count: Math.max(i.count || 1, 1),
      quality: i.quality || 1,
      bind: i.bind,
      dur: 0,
      innate: 0,
      stars: [],
      opts: [],
      hours: i.hours,
    },
    [v, w] = q ? [q.clientX, q.clientY] : y(g);
  return (
    j.tooltip.show(i.id, () => j.describe(r, "bag"), v, w, {
      anchor: g,
      compare: j.compareFor ? j.compareFor(r) : null,
    }),
    !0
  );
}
function k(f, g = l) {
  g && typeof g.askDefs == "function" && g.askDefs([...f].filter((i) => i > 0 && !g.def(i)));
}
function I(g, i, j = () => l) {
  let o = g.vlItemTip;
  if (
    ((g.vlItemTip = { get: i, api: j }),
    g.dataset && (g.dataset.vlItemTip = "1"),
    o || typeof g.addEventListener != "function")
  )
    return;
  let q = () => g.vlItemTip,
    r = (v) => {
      let w = q().get(),
        x = q().api();
      return !x || !x.tooltip || !w || !(w.id > 0)
        ? !1
        : (T(x),
          d(g, w, x, v)
            ? ((u = null), !0)
            : ((u = { node: g, it: w, api: q().api, at: Date.now() }),
              typeof x.askDefs == "function" && x.askDefs([w.id]),
              !0));
    };
  (g.addEventListener("pointerenter", (v) => {
    if (v.pointerType === "touch" && e(g)) {
      let w = q().get(),
        x = q().api();
      x &&
        w &&
        w.id > 0 &&
        typeof x.def == "function" &&
        !x.def(w.id) &&
        typeof x.askDefs == "function" &&
        x.askDefs([w.id]);
      return;
    }
    r(v);
  }),
    g.addEventListener("contextmenu", (v) => {
      v.pointerType === "touch" && r(v) && v.preventDefault();
    }),
    g.addEventListener("pointermove", (v) => {
      let w = q().api();
      w && w.tooltip && w.tooltip.move(v.clientX, v.clientY);
    }),
    g.addEventListener("pointerleave", (v) => {
      u && u.node === g && (!v || v.pointerType === "mouse") && (u = null);
      let w = q().api();
      w && w.tooltip && w.tooltip.hide();
    }));
}
export { m as a, D as b, k as c, I as d };
