import { c as i, d as j, e as k } from "./chunk-7POM45SP.js";
var d = 450,
  m = i + 1500,
  p = 64,
  f = new Set(["pointerover", "pointerenter"]),
  g = new Set(["mouseover", "mouseenter", "mousemove"]);
function I(l, n = !0) {
  return (l && l.dataset && (l.dataset.vlTap = n ? "1" : "0"), l);
}
function y(l) {
  for (let n = l; n && typeof n.tagName == "string"; n = n.parentNode) {
    let q = n.dataset ? n.dataset.vlTap : void 0;
    if (q === "1") return !0;
    if (q === "0") return !1;
    if (n.tagName === "BUTTON") return !0;
  }
  return !1;
}
function T(l) {
  for (let n = l; n && typeof n.tagName == "string"; n = n.parentNode)
    if (n.classList && typeof n.classList.contains == "function" && n.classList.contains(k))
      return !0;
  return !1;
}
var u = class {
    constructor(l = {}) {
      ((this.now = () => Date.now()),
        (this.setTimer = (n, o) => setTimeout(n, o)),
        (this.clearTimer = (n) => clearTimeout(n)),
        (this.scale = () => 1),
        (this.root = null),
        (this.replay = () => {}),
        this.configure(l),
        (this.press = null),
        (this.timer = null),
        (this.releasing = !1),
        (this.installed = !1),
        (this.mouseIn = null));
    }
    ["configure"](l) {
      for (let n of ["now", "setTimer", "clearTimer", "scale", "replay"])
        typeof l[n] == "function" && (this[n] = l[n]);
      l.root !== void 0 && (this.root = l.root);
    }
    ["install"](l, n = {}) {
      if (
        (this.configure({
          replay(q, v, x) {
            let z = v.startsWith("pointer") ? l.PointerEvent : l.MouseEvent;
            q.dispatchEvent(new z(v, { cancelable: !0, composed: !0, view: l, ...x }));
          },
          ...n,
        }),
        this.installed)
      )
        return;
      this.installed = !0;
      let o = (q, v) => l.addEventListener(q, v, !0);
      for (let q of [...f, ...g]) o(q, (v) => this.hover(v));
      (o("pointerdown", (r) => this.pointerDown(r)),
        o("pointermove", (r) => this.pointerMove(r)),
        o("pointerup", (r) => this.pointerUp(r)),
        o("pointercancel", (r) => this.cancel(r)),
        o("dragstart", (r) => this.cancel(r)),
        o("contextmenu", (r) => this.contextMenu(r)),
        o("click", (r) => this.click(r)));
    }
    ["clearTimerNow"]() {
      this.timer !== null && (this.clearTimer(this.timer), (this.timer = null));
    }
    ["reset"]() {
      (this.clearTimerNow(), (this.press = null));
    }
    ["inUi"](l) {
      let n = this.root;
      return !n || n === l || (typeof n.contains == "function" && n.contains(l));
    }
    ["begin"](l) {
      let n = this.press;
      return n !== null && n.id === l.pointerId && !n.up
        ? n
        : (this.reset(),
          this.mouseOut(l.target, l.clientX, l.clientY),
          T(l.target) || !this.inUi(l.target)
            ? null
            : ((this.press = {
                id: l.pointerId,
                target: l.target,
                x: l.clientX,
                y: l.clientY,
                t: this.now(),
                moved: !1,
                long: !1,
                up: !1,
                clicked: !1,
                dismissed: !1,
                held: [],
              }),
              this.press));
    }
    ["holding"]() {
      let l = this.press;
      return l === null || this.releasing || l.long || l.clicked
        ? !1
        : l.up || this.now() - l.t <= m;
    }
    ["hover"](l) {
      if (l.isTrusted === !1 || this.releasing) return;
      if (f.has(l.type)) {
        if (l.pointerType !== "touch") {
          (l.pointerType === "mouse" || l.pointerType === "pen") &&
            (this.reset(),
            l.type === "pointerover" && this.mouseOut(l.target, l.clientX, l.clientY));
          return;
        }
        if (l.isPrimary === !1) return;
        let o = l.type === "pointerover" ? this.begin(l) : this.press;
        if (o === null || o.id !== l.pointerId || o.up || !this.holding()) return;
        this.hold(o, l, { pointerId: l.pointerId, pointerType: "touch", isPrimary: !0 });
        return;
      }
      let n = this.press;
      n === null || !n.up || !this.holding() || this.hold(n, l, {});
    }
    ["hold"](l, n, o) {
      (n.stopImmediatePropagation(),
        !l.moved &&
          l.held.length < p &&
          l.held.push({
            kind: "event",
            type: n.type,
            target: n.target,
            init: {
              bubbles: n.bubbles,
              clientX: n.clientX,
              clientY: n.clientY,
              screenX: n.screenX,
              screenY: n.screenY,
              button: 0,
              buttons: 0,
              ...o,
            },
          }));
    }
    ["pointerDown"](l) {
      l.pointerType !== "touch" || l.isPrimary === !1 || l.isTrusted === !1 || this.begin(l);
    }
    ["pointerMove"](l) {
      let o = this.press;
      if (o === null || l.pointerType !== "touch" || l.pointerId !== o.id || o.up || o.moved)
        return;
      let q = this.scale(),
        v = j / (q > 0 ? q : 1),
        x = l.clientX - o.x,
        z = l.clientY - o.y;
      x * x + z * z > v * v && ((o.moved = !0), (o.held = []));
    }
    ["pointerUp"](l) {
      let n = this.press;
      if (!(
        n === null ||
        l.pointerType !== "touch" ||
        l.pointerId !== n.id ||
        l.isTrusted === !1
      )) {
        if (n.long) {
          this.reset();
          return;
        }
        ((n.up = !0),
          this.clearTimerNow(),
          (this.timer = this.setTimer(() => {
            ((this.timer = null),
              this.press === n && !n.clicked && ((this.press = null), this.release(n)));
          }, d)));
      }
    }
    ["cancel"](l) {
      let n = this.press;
      n !== null &&
        (l.type === "dragstart" || (l.pointerType === "touch" && l.pointerId === n.id)) &&
        this.reset();
    }
    ["contextMenu"](l) {
      let n = this.press;
      n === null ||
        n.up ||
        n.moved ||
        n.long ||
        (l.pointerType !== void 0 && l.pointerType !== "touch") ||
        ((n.long = !0),
        this.setTimer(() => {
          this.press === n && this.run(n, !0);
        }, 0));
    }
    ["click"](l) {
      let n = this.press;
      n === null ||
        !n.up ||
        n.clicked ||
        l.pointerType === "mouse" ||
        l.pointerType === "pen" ||
        ((n.clicked = !0),
        this.clearTimerNow(),
        this.setTimer(() => {
          (this.press === n && (this.press = null), this.release(n));
        }, 0));
    }
    ["release"](l) {
      if (l.moved || l.dismissed || y(l.target) || l.target.isConnected === !1) {
        l.held = [];
        return;
      }
      this.run(l);
    }
    ["run"](l, n = !1) {
      let o = l.held;
      ((l.held = []), (this.releasing = !0));
      try {
        let q = new Set();
        for (let v of o) {
          if (v.kind === "call") {
            v.fn();
            continue;
          }
          v.target.isConnected !== !1 &&
            (this.replay(v.target, v.type, v.init), v.type === "pointerenter" && q.add(v.target));
        }
        n && l.target.isConnected !== !1 && this.hoverChain(l, q);
      } finally {
        this.releasing = !1;
      }
    }
    ["hoverChain"](l, o) {
      let q = [];
      for (let z = l.target; z && z !== this.root && typeof z.tagName == "string"; z = z.parentNode)
        q.unshift(z);
      let v = { clientX: l.x, clientY: l.y, button: 0, buttons: 0 },
        x = { ...v, pointerId: l.id, pointerType: "touch", isPrimary: !0 };
      if (!o.has(l.target)) {
        this.replay(l.target, "pointerover", { ...x, bubbles: !0 });
        for (let A of q) o.has(A) || this.replay(A, "pointerenter", { ...x, bubbles: !1 });
      }
      this.replay(l.target, "mouseover", { ...v, bubbles: !0 });
      for (let B of q) this.replay(B, "mouseenter", { ...v, bubbles: !1 });
      this.mouseIn = { over: l.target, enters: q };
    }
    ["mouseOut"](o, q, v) {
      let x = this.mouseIn;
      if (x === null) return;
      this.mouseIn = null;
      let z = (B) => o && typeof B.contains == "function" && B.contains(o),
        A = { clientX: q, clientY: v, button: 0, buttons: 0 };
      this.releasing = !0;
      try {
        x.over !== null &&
          x.over !== o &&
          x.over.isConnected !== !1 &&
          this.replay(x.over, "mouseout", { ...A, bubbles: !0 });
        for (let B of x.enters.slice().reverse())
          !z(B) && B.isConnected !== !1 && this.replay(B, "mouseleave", { ...A, bubbles: !1 });
      } finally {
        this.releasing = !1;
      }
    }
    ["defer"](l) {
      let n = this.press;
      return this.holding()
        ? (!n.moved && n.held.length < p && n.held.push({ kind: "call", fn: l }), !0)
        : !1;
    }
    ["dismiss"]() {
      let l = this.press;
      l !== null && l.clicked && (l.dismissed = !0);
    }
  },
  w = new u();
export { I as a, y as b, w as c };
