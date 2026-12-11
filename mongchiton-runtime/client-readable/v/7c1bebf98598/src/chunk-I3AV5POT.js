import { c as e } from "./chunk-D2HUG73V.js";
import { a as i } from "./chunk-TP7LR553.js";
import { a as j } from "./chunk-RMEIXAO2.js";
import { d as k } from "./chunk-E7IVD3HZ.js";
import { g as o, k as q, l as r, m } from "./chunk-JDZN5XQZ.js";
function h(s, v) {
  let w = document.createElement(s);
  return ((w.className = v), w);
}
var g = class {
  constructor(v, w) {
    ((this.items = v),
      (this.worn = new Map()),
      (this.views = new Map()),
      (this.figure = new j()),
      (this.figureBox = h("div", "rk-figure")),
      this.figureBox.append(this.figure.node),
      (this.equip = h("div", "rk-equip")));
    for (let y of Object.keys(i)) {
      let z = Number(y),
        A = q("rk-eslot");
      ((A.slot = z),
        (A.root.style.left = i[z][0] + "px"),
        (A.root.style.top = i[z][1] + "px"),
        this.bindTip(A),
        this.equip.append(A.root),
        this.views.set(z, A));
    }
    let x = q("rk-eslot rk-jade hidden");
    ((x.slot = e),
      this.bindTip(x),
      this.views.set(e, x),
      (this.jade = x.root),
      (this.setStar = w ? new k(w) : null),
      (this.star = this.setStar ? this.setStar.node : h("div", "rk-star")),
      this.star.classList.add("rk-star"));
  }
  get ["nodes"]() {
    return [this.figureBox, this.equip, this.jade];
  }
  ["bindTip"](s) {
    let v = s.root;
    (v.addEventListener("pointerenter", (w) => {
      let x = this.items(),
        y = this.worn.get(s.slot);
      x &&
        y &&
        x.tooltip.show(
          y.id,
          () => x.describe(this.worn.get(s.slot) || y, "other", this.ownerName || ""),
          w.clientX,
          w.clientY,
          { anchor: v },
        );
    }),
      v.addEventListener("pointermove", (w) => {
        let x = this.items();
        x && x.tooltip.move(w.clientX, w.clientY);
      }),
      v.addEventListener("pointerleave", () => this.hideTip()),
      v.addEventListener("dragstart", (w) => w.preventDefault()));
  }
  ["hideTip"]() {
    this.setStar && this.setStar.hide();
    let s = this.items();
    s && s.tooltip.hide();
  }
  ["clear"]() {
    (this.worn.clear(),
      this.figure.clear(),
      this.hideTip(),
      this.setStar && (this.setStar.hide(), this.setStar.set([])),
      this.render());
  }
  ["set"](s) {
    this.worn.clear();
    for (let v of s.items) this.worn.set(v.slot, v);
    return (
      this.setStar && this.setStar.set(s.sets),
      this.render(),
      this.figure.set("mid" + s.body, s.look)
    );
  }
  ["render"]() {
    let v = this.items(),
      w = v ? v.store : null;
    for (let [x, y] of this.views) {
      let z = this.worn.get(x) || null,
        A = z && v ? v.def(z.id) : void 0;
      if (x === e) {
        (r(y, A, A ? { count: 1, quality: z.quality, bind: !1 } : null),
          y.root.classList.toggle("hidden", !A),
          (y.root.draggable = !1));
        continue;
      }
      (r(
        y,
        A,
        A ? { count: 1, quality: z.quality, bind: !1, dur: z.dur, durMax: z.durMax } : null,
        { unfit: !!(A && w && !o(A, w.level, w.sex, w.party)) },
      ),
        (y.root.draggable = !1),
        m(y, A ? z : null));
    }
  }
};
export { g as a };
