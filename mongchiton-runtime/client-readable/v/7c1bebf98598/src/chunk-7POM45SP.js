import { d } from "./chunk-PZ4QCT6Y.js";
var E = [300, 1000],
  D = 100,
  S = 6,
  g = Object.freeze({ l: 0, r: 0, t: 0, b: 0 });
function x(f, j, l = g) {
  if (!(f > 0) || !(j > 0)) return 1;
  let m = f - 2 * Math.max(l.l, l.r, 0),
    o = j - Math.max(l.t, 0) - Math.max(l.b, 0);
  if (!(m > 0) || !(o > 0)) return 0.3;
  let p = Math.min(1, m / 1000, o / 480);
  return Math.max(0.3, Math.floor(p * 1000 + 0.000001) / 1000);
}
function _(e) {
  let f = Math.max(e.t, e.b),
    j = Math.max(e.l, e.r);
  return { l: f, r: f, t: 0, b: Math.min(j, e.b > 0 ? e.b : j) };
}
function A(f, j, l = g) {
  let m = j > f,
    p = x(f, j, l),
    q = m ? x(j, f, _(l)) : p,
    v = m,
    z = v ? q : p;
  return {
    scale: z,
    needRotate: v,
    portrait: m,
    layoutW: Math.round(f / z),
    layoutH: Math.round(j / z),
  };
}
function L(e) {
  let f = String(Math.round(e * 1000) / 1000);
  return (
    "width=device-width, initial-scale=" +
    f +
    ", minimum-scale=" +
    f +
    ", maximum-scale=" +
    f +
    ", user-scalable=no, viewport-fit=cover, interactive-widget=resizes-visual"
  );
}
function k(e, f) {
  return Math.max(1, (e > 0 ? e : 1) * f);
}
function u(e) {
  return (
    e != null && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable === !0)
  );
}
var w = class {
    constructor(e) {
      ((this.win = e.win),
        (this.doc = e.doc),
        (this.meta = e.meta),
        (this.box = e.box || null),
        (this.safe = e.safe || null),
        (this.rotation = e.rotation || null),
        (this.active = !!(e.active && e.meta)),
        (this.now = e.now || (() => Date.now())),
        (this.setTimer = e.setTimer || ((f, j) => setTimeout(f, j))),
        (this.warn = e.warn || (() => {})),
        (this.emulate = e.emulate > 0 && e.emulate <= 1 ? e.emulate : 0),
        (this.applied = 1),
        (this.pending = null),
        (this.misses = 0),
        (this.writes = []),
        (this.stable = null),
        (this.listeners = []),
        (this.state = {
          active: this.active,
          scale: 1,
          layoutW: 0,
          layoutH: 0,
          dipW: 0,
          dipH: 0,
          portrait: !1,
          needRotate: !1,
          rotated: !1,
          keyboard: !1,
          failed: !1,
        }));
    }
    ["start"]() {
      if (!this.active) return;
      let e = () => this.refresh();
      (this.win.addEventListener("resize", e),
        this.win.addEventListener("orientationchange", () => {
          e();
          for (let f of E) this.setTimer(e, f);
        }),
        this.win.addEventListener("pageshow", e),
        typeof this.doc.addEventListener == "function" &&
          this.doc.addEventListener("visibilitychange", () => {
            this.doc.visibilityState !== "hidden" && e();
          }),
        this.refresh());
    }
    ["onChange"](e) {
      this.listeners.push(e);
    }
    ["emit"]() {
      let e = JSON.stringify(this.state);
      if (e !== this.sent) {
        this.sent = e;
        for (let f of this.listeners) f(this.state);
      }
    }
    get ["scale"]() {
      return this.applied;
    }
    ["measure"]() {
      if (this.rotation !== null) return this.rotation.physical();
      let f = this.doc.documentElement,
        j = f && f.clientWidth > 0 ? f.clientWidth : this.win.innerWidth,
        l = f && f.clientHeight > 0 ? f.clientHeight : this.win.innerHeight;
      return { w: j, h: l };
    }
    ["frame"]() {
      let e = this.win;
      if (!this.active)
        return { w: e.innerWidth, h: e.innerHeight, ratio: e.devicePixelRatio || 1 };
      let f = this.box ? this.box() : null;
      return (
        (!f || !(f.w > 0) || !(f.h > 0)) &&
          ((f = this.measure()), this.state.rotated && (f = { w: f.h, h: f.w })),
        { w: f.w, h: f.h, ratio: k(e.devicePixelRatio || 1, this.applied) }
      );
    }
    ["setMeta"](e) {
      let f = this.misses > 0 ? ", shrink-to-fit=no" : "";
      this.meta.setAttribute("content", L(e) + f);
    }
    ["giveUp"](f) {
      (this.warn("bỏ tỉ lệ giao diện: " + f),
        (this.active = !1),
        (this.pending = null),
        (this.applied = 1),
        this.rotation !== null && this.rotation.set(!1, 0, 0),
        this.setMeta(1));
      let { w: j, h: l } = this.measure();
      ((this.state = {
        active: !1,
        scale: 1,
        layoutW: j,
        layoutH: l,
        dipW: j,
        dipH: l,
        portrait: l > j,
        needRotate: !1,
        rotated: !1,
        keyboard: !1,
        failed: !0,
      }),
        this.emit());
    }
    ["refresh"]() {
      if (!this.active) return;
      let j = this.now(),
        { w: q, h: r } = this.measure();
      if (!(q > 0) || !(r > 0)) return;
      this.emulate > 0 && ((this.applied = this.emulate), (this.pending = null));
      let v = this.pending;
      if (v) {
        let Y = v.dipW / v.scale;
        if (Math.abs(q - Y) <= Math.max(2, Y * 0.02))
          ((this.applied = v.scale), (this.pending = null), (this.misses = 0));
        else {
          if (j - v.at < 400) return;
          if (Math.abs(q - v.fromW) <= 2) {
            if (((this.pending = null), ++this.misses >= 2)) {
              this.giveUp("trình duyệt không áp dụng thẻ viewport");
              return;
            }
          } else ((this.applied = v.scale), (this.pending = null));
        }
      }
      let z = q * this.applied,
        B = r * this.applied,
        F = this.doc.activeElement,
        G = u(F),
        J = this.stable;
      if (G && J && Math.abs(z - J.dipW) <= 2 && B < J.dipH - D) {
        ((this.state.keyboard = !0),
          (this.state.layoutW = this.state.rotated ? r : q),
          (this.state.layoutH = this.state.rotated ? q : r),
          this.emit());
        return;
      }
      (G && J && Math.abs(z - J.dipW) > J.dipW * 0.1 && typeof F.blur == "function" && F.blur(),
        (this.stable = { dipW: z, dipH: B }));
      let K = g;
      if (this.safe) {
        let Z = this.safe();
        Z &&
          (K = {
            l: (Z.l || 0) * this.applied,
            r: (Z.r || 0) * this.applied,
            t: (Z.t || 0) * this.applied,
            b: (Z.b || 0) * this.applied,
          });
      }
      let Q = A(z, B, K);
      if (
        this.emulate === 0 &&
        this.pending === null &&
        Math.abs(Q.scale - this.applied) / this.applied > 0.012
      ) {
        if (((this.writes = this.writes.filter((a0) => j - a0 < 3000)), this.writes.length >= S)) {
          this.giveUp("tỉ lệ dao động liên tục");
          return;
        }
        (this.writes.push(j),
          this.setMeta(Q.scale),
          (this.pending = { scale: Q.scale, dipW: z, fromW: q, at: j }),
          this.setTimer(() => this.refresh(), 450));
      }
      let V = Q.needRotate && this.rotation !== null;
      (this.rotation !== null && this.rotation.set(V, q, r),
        (this.state = {
          active: !0,
          scale: this.pending ? this.pending.scale : this.applied,
          layoutW: V ? r : q,
          layoutH: V ? q : r,
          dipW: V ? B : z,
          dipH: V ? z : B,
          safe: K,
          portrait: Q.portrait,
          needRotate: Q.needRotate && !V,
          rotated: V,
          keyboard: !1,
          failed: !1,
        }),
        this.emit());
    }
  },
  P = 500,
  b = 350,
  C = 350,
  y = 10,
  U = 30,
  R = 80,
  I = 700,
  H = 800,
  W = 60,
  N = 800,
  O = "vl-raw",
  X = 32;
function h(e, f) {
  return e === f || (e !== null && f !== null && typeof e.contains == "function" && e.contains(f));
}
var M = class {
  constructor(e) {
    ((this.root = e.root),
      (this.fire = e.fire),
      (this.now = e.now || (() => Date.now())),
      (this.setTimer = e.setTimer || ((f, j) => setTimeout(f, j))),
      (this.clearTimer = e.clearTimer || ((f) => clearTimeout(f))),
      (this.scale = e.scale || (() => 1)),
      (this.active = e.active || (() => null)),
      (this.showTip = e.showTip || (() => {})),
      (this.hideTip = e.hideTip || (() => {})),
      (this.onDebug = e.onDebug || (() => {})),
      (this.press = null),
      (this.longTimer = null),
      (this.prevTap = null),
      (this.lastTouchAt = -1000000000),
      (this.clickGuardUntil = 0),
      (this.nativeDblAt = -1000000000),
      (this.synthDblAt = -1000000000),
      (this.synthCtxAt = -1000000000),
      (this.deferred = []),
      (this.cancelledId = -1),
      (this.fingers = new Set()),
      (this.debugTimer = null),
      (this.extra = new Map()),
      (this.extraTap = null),
      (this.synthClickAt = -1000000000),
      (this.synthClickId = -1),
      (this.sink = null),
      (this.raw = new Set()));
  }
  ["isRaw"](e) {
    for (let f = e; f && f !== this.root; f = f.parentNode)
      if (f.classList && typeof f.classList.contains == "function" && f.classList.contains(O))
        return !0;
    return !1;
  }
  ["install"](f, j) {
    let l = (m, o) => f.addEventListener(m, o, !0);
    (l("pointerdown", (m) => this.pointerDown(m)),
      l("pointermove", (m) => this.pointerMove(m)),
      l("pointerup", (m) => this.pointerUp(m)),
      l("pointercancel", (m) => this.pointerCancel(m)),
      l("pointerout", (m) => this.pointerLeave(m)),
      l("pointerleave", (m) => this.pointerLeave(m)),
      l("click", (m) => this.click(m)),
      l("dblclick", (m) => this.dblClick(m)),
      l("contextmenu", (m) => this.contextMenu(m)),
      l("dragstart", (m) => this.dragStart(m)),
      j.addEventListener("contextmenu", (m) => this.contextMenuAfter(m)));
    for (let m of ["gesturestart", "gesturechange", "gestureend"])
      j.addEventListener(m, (o) => o.preventDefault(), { passive: !1 });
    j.addEventListener("visibilitychange", () => {
      j.visibilityState === "hidden" && this.reset();
    });
  }
  ["isTouch"](e) {
    return e.pointerType === "touch";
  }
  ["fromTouch"](e) {
    return e.pointerType === "touch"
      ? !0
      : e.pointerType === "mouse" || e.pointerType === "pen"
        ? !1
        : this.now() - this.lastTouchAt < H;
  }
  ["slop"](e) {
    let f = this.scale();
    return e / (f > 0 ? f : 1);
  }
  ["cancelLong"]() {
    this.longTimer !== null && (this.clearTimer(this.longTimer), (this.longTimer = null));
  }
  ["cancelDebug"]() {
    this.debugTimer !== null && (this.clearTimer(this.debugTimer), (this.debugTimer = null));
  }
  ["reset"]() {
    (this.cancelLong(),
      this.cancelDebug(),
      (this.press = null),
      (this.prevTap = null),
      this.fingers.clear(),
      this.raw.clear(),
      this.extra.clear(),
      (this.extraTap = null),
      this.flushHover(null, 0, 0),
      this.hideTip());
  }
  ["armDebug"]() {
    (this.cancelDebug(),
      this.fingers.size === 3 &&
        (this.debugTimer = this.setTimer(() => {
          ((this.debugTimer = null), this.fingers.size >= 3 && this.onDebug());
        }, N)));
  }
  ["pointerDown"](f) {
    if (!this.isTouch(f)) {
      this.deferred.length > 0 && this.flushHover(f.target, f.clientX, f.clientY);
      return;
    }
    let j = this.now();
    if (((this.lastTouchAt = j), this.isRaw(f.target))) {
      (f.isPrimary !== !1
        ? (this.extra.clear(),
          this.fingers.clear(),
          this.raw.clear(),
          (this.cancelledId = -1),
          (this.clickGuardUntil = 0),
          this.flushHover(f.target, f.clientX, f.clientY),
          this.hideTip(),
          (this.press = null))
        : this.press !== null && (this.press.multi = !0),
        this.cancelLong(),
        (this.prevTap = null),
        this.fingers.add(f.pointerId),
        this.raw.add(f.pointerId),
        this.armDebug(),
        this.blurOutside(f.target));
      return;
    }
    if (f.isPrimary === !1) {
      (f.stopImmediatePropagation(),
        this.fingers.add(f.pointerId),
        this.cancelLong(),
        this.press !== null && (this.press.multi = !0),
        (this.prevTap = null),
        this.armDebug(),
        this.blurOutside(f.target));
      let m = h(this.root, f.target);
      (this.extra.set(f.pointerId, {
        target: f.target,
        x: f.clientX,
        y: f.clientY,
        t: j,
        moved: !1,
        inUi: m,
      }),
        !m && this.sink !== null && this.sink("down", f));
      return;
    }
    (this.extra.clear(),
      this.fingers.clear(),
      this.raw.clear(),
      this.fingers.add(f.pointerId),
      this.cancelDebug(),
      this.cancelLong(),
      (this.cancelledId = -1),
      (this.clickGuardUntil = 0),
      this.flushHover(f.target, f.clientX, f.clientY),
      this.hideTip(),
      this.blurOutside(f.target));
    let l = h(this.root, f.target);
    ((this.press = {
      id: f.pointerId,
      target: f.target,
      x: f.clientX,
      y: f.clientY,
      t: j,
      moved: !1,
      long: !1,
      multi: !1,
      inUi: l,
    }),
      l &&
        !u(f.target) &&
        (this.longTimer = this.setTimer(() => {
          ((this.longTimer = null), this.longPress());
        }, P)));
  }
  ["block"](e) {
    for (let f = e; f; f = f.parentNode) if (f.parentNode === this.root) return f;
    return null;
  }
  ["blurOutside"](f) {
    let j = this.active();
    if (!u(j) || typeof j.blur != "function") return;
    let l = this.block(j),
      m = this.block(f);
    l !== null && m !== null && l !== m && j.blur();
  }
  ["pointerMove"](f) {
    if (!this.isTouch(f) || this.raw.has(f.pointerId)) return;
    if (f.isPrimary === !1) {
      f.stopImmediatePropagation();
      let q = this.extra.get(f.pointerId);
      if (q === void 0) return;
      if (!q.moved) {
        let r = this.slop(y);
        q.moved =
          (f.clientX - q.x) * (f.clientX - q.x) + (f.clientY - q.y) * (f.clientY - q.y) > r * r;
      }
      !q.inUi && this.sink !== null && this.sink("move", f);
      return;
    }
    let j = this.press;
    if (j === null || j.id !== f.pointerId || j.moved) return;
    let l = f.clientX - j.x,
      m = f.clientY - j.y,
      p = this.slop(y);
    l * l + m * m > p * p && ((j.moved = !0), this.cancelLong());
  }
  ["pointerUp"](f) {
    if (!this.isTouch(f)) return;
    let j = this.now();
    if (
      ((this.lastTouchAt = j),
      this.fingers.delete(f.pointerId),
      this.cancelDebug(),
      this.raw.delete(f.pointerId))
    )
      return;
    if (f.isPrimary === !1) {
      (f.stopImmediatePropagation(), this.extraUp(f, j, !1));
      return;
    }
    this.cancelLong();
    let l = this.press;
    if (((this.press = null), l === null || l.id !== f.pointerId)) return;
    if (l.long) {
      ((this.clickGuardUntil = j + I), (this.prevTap = null));
      return;
    }
    if (l.moved || l.multi || !l.inUi || j - l.t > b) {
      this.prevTap = null;
      return;
    }
    let m = this.prevTap,
      o = this.slop(U);
    m !== null &&
    j - m.t <= C &&
    (l.x - m.x) * (l.x - m.x) + (l.y - m.y) * (l.y - m.y) <= o * o &&
    (h(m.target, l.target) || h(l.target, m.target))
      ? ((this.prevTap = null),
        this.setTimer(() => {
          this.nativeDblAt < j &&
            ((this.synthDblAt = this.now()),
            this.fire(l.target, "dblclick", { clientX: l.x, clientY: l.y, button: 0, detail: 2 }));
        }, R))
      : (this.prevTap = { t: j, x: l.x, y: l.y, target: l.target });
  }
  ["pointerCancel"](e) {
    if (
      this.isTouch(e) &&
      (this.fingers.delete(e.pointerId), this.cancelDebug(), !this.raw.delete(e.pointerId))
    ) {
      if (e.isPrimary === !1) {
        (e.stopImmediatePropagation(), this.extraUp(e, this.now(), !0));
        return;
      }
      (this.cancelLong(),
        (this.cancelledId = e.pointerId),
        (this.press = null),
        (this.prevTap = null));
    }
  }
  ["extraUp"](f, j, l) {
    let m = this.extra.get(f.pointerId);
    if (m === void 0) return;
    if ((this.extra.delete(f.pointerId), !m.inUi)) {
      this.sink !== null && this.sink("up", f);
      return;
    }
    if (l || m.moved || j - m.t > b || u(m.target)) return;
    let o = { target: m.target, x: m.x, y: m.y, t: j, id: f.pointerId, native: !1 };
    ((this.extraTap = o),
      this.setTimer(() => {
        (this.extraTap === o && (this.extraTap = null),
          !o.native &&
            o.target.isConnected !== !1 &&
            ((this.synthClickAt = this.now()),
            (this.synthClickId = o.id),
            this.fire(o.target, "click", {
              clientX: o.x,
              clientY: o.y,
              button: 0,
              detail: 1,
              pointerType: "touch",
            })));
      }, W));
  }
  ["pointerLeave"](e) {
    if (
      !(e.isTrusted === !1 || !this.isTouch(e)) &&
      !(this.raw.has(e.pointerId) || this.isRaw(e.target))
    ) {
      if (e.isPrimary === !1) {
        e.stopImmediatePropagation();
        return;
      }
      e.pointerId === this.cancelledId ||
        !h(this.root, e.target) ||
        (e.stopImmediatePropagation(),
        this.deferred.length >= X && this.flushHover(null, e.clientX, e.clientY),
        this.deferred.push({ type: e.type, target: e.target }));
    }
  }
  ["flushHover"](f, j, l) {
    if (this.deferred.length === 0) return;
    let m = this.deferred;
    this.deferred = [];
    for (let o of m)
      o.target.isConnected === !1 ||
        (f !== null && h(o.target, f)) ||
        this.fire(o.target, o.type, {
          clientX: j,
          clientY: l,
          pointerType: "touch",
          bubbles: o.type === "pointerout",
        });
  }
  ["longPress"]() {
    let e = this.press;
    if (e === null || e.moved || e.multi || e.long) return;
    ((e.long = !0),
      (this.prevTap = null),
      (this.synthCtxAt = this.now()),
      this.fire(e.target, "contextmenu", {
        clientX: e.x,
        clientY: e.y,
        button: 2,
        pointerType: "touch",
      }) || this.titleTip(e.target, e.x, e.y));
  }
  ["titleTip"](f, j, l) {
    for (let m = f; m && m !== this.root; m = m.parentNode) {
      let o = m.dataset ? m.dataset.vlTitle : m.vlTitle;
      if (typeof o == "string" && o !== "") return (this.showTip(o, j, l, d(m)), !0);
    }
    return !1;
  }
  ["contextMenu"](f) {
    if (f.isTrusted === !1 || !this.fromTouch(f) || u(f.target)) return;
    if (this.isRaw(f.target)) {
      (f.stopImmediatePropagation(), f.preventDefault());
      return;
    }
    let j = this.now(),
      l = this.press;
    if ((l !== null && l.long) || j - this.synthCtxAt < 1500) {
      (f.stopImmediatePropagation(), f.preventDefault());
      return;
    }
    (this.cancelLong(),
      (this.prevTap = null),
      l !== null ? (l.long = !0) : (this.clickGuardUntil = j + I));
  }
  ["contextMenuAfter"](e) {
    e.isTrusted === !1 ||
      !this.fromTouch(e) ||
      u(e.target) ||
      e.defaultPrevented ||
      (e.preventDefault(), h(this.root, e.target) && this.titleTip(e.target, e.clientX, e.clientY));
  }
  ["click"](f) {
    if (f.isTrusted === !1 || !this.fromTouch(f)) return;
    let j = this.now(),
      l = this.extraTap;
    if (l !== null && h(l.target, f.target) && (f.pointerId === void 0 || f.pointerId === l.id)) {
      l.native = !0;
      return;
    }
    if (
      j - this.synthClickAt < 400 &&
      f.pointerId !== void 0 &&
      f.pointerId === this.synthClickId
    ) {
      ((this.synthClickAt = -1000000000), f.stopImmediatePropagation(), f.preventDefault());
      return;
    }
    j < this.clickGuardUntil &&
      ((this.clickGuardUntil = 0), f.stopImmediatePropagation(), f.preventDefault());
  }
  ["dblClick"](e) {
    if (e.isTrusted === !1 || !this.fromTouch(e)) return;
    let f = this.now();
    ((this.nativeDblAt = f),
      f - this.synthDblAt < 600 && (e.stopImmediatePropagation(), e.preventDefault()));
  }
  ["dragStart"](e) {
    e.isTrusted !== !1 && this.fromTouch(e) && (this.cancelLong(), (this.prevTap = null));
  }
};
export { u as a, w as b, P as c, y as d, O as e, M as f };
