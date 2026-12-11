import { a } from "./chunk-QG56HPWB.js";
import { a as h } from "./chunk-NR7G7JTR.js";
import { a as j, b as n, c, e as o } from "./chunk-465FAI4E.js";
import { d as p } from "./chunk-6R4OMS7L.js";
import { v as q } from "./chunk-M2HFZX25.js";
var k = 1013,
  y = 9249,
  v = 731649;
function g(r) {
  return r > 7 ? v : r > 5 ? y : k;
}
function b(r, t) {
  let z = r;
  return (
    t.forEach((A, B) => {
      z = z.replace("$" + B, String(A));
    }),
    z
  );
}
var s = Object.freeze({
  title: a["BackpackExpandPanel#格数扩展"],
  need: a["BackpackExpandPanel#激活行囊X需要在背包中有X个“扩展符”"],
  ask: a["BackpackExpandPanel#请问您是要激活行囊X吗"],
  how: a["获得途径"],
  way1: a["1.参与线上活动获得"],
  way2: a["2.通过商城付费购买"],
  way3: a["3.击杀野外BOSS获得"],
  gain: a["激活后您将获得额外30个物品存储格"],
  buy: a["购买"],
  ok: a["确定"],
  cancel: a["取消"],
});
function w(r) {
  let z = r.pages + 1,
    A = r.expandCosts.get(z),
    B = A ? A.itemId : g(z),
    D = A ? A.count : z > 5 ? 1 : 0,
    E = r.countOf(B),
    F = r.def(B);
  return (
    F || r.askDefs([B]),
    { page: z, itemId: B, need: D, have: E, enough: E >= D, def: F, normal: B === k, text: s }
  );
}
var C = class {
  constructor(r, z, A) {
    ((this.store = z),
      (this.env = A),
      (this.visible = !1),
      (this.page = 0),
      (this.itemId = 0),
      (this.root = j("div", "it-prompt it-expand hidden")));
    let B = j("div", "it-prompt-head it-skin");
    (B.appendChild(j("span", "it-prompt-title", s.title)),
      B.appendChild(n("it-close", "Đóng", "", () => this.hide())),
      this.root.appendChild(B));
    let D = j("div", "it-prompt-body it-expand-body it-skin");
    ((this.tip = j("div", "it-expand-l it-expand-need")),
      (this.name = j("div", "it-expand-l it-expand-name")),
      D.appendChild(this.tip),
      D.appendChild(this.name),
      D.appendChild(j("div", "it-expand-l it-expand-how", s.how)),
      D.appendChild(j("div", "it-expand-slot")),
      (this.icon = j("div", "it-expand-icon")),
      (this.count = j("div", "it-expand-count")),
      p(this.icon, () =>
        this.itemId > 0 ? { id: this.itemId, count: Math.max(z.countOf(this.itemId), 1) } : null,
      ),
      D.appendChild(this.icon),
      D.appendChild(this.count),
      D.appendChild(j("div", "it-expand-l it-expand-way it-expand-way1", s.way1)),
      D.appendChild(j("div", "it-expand-l it-expand-way it-expand-way2", s.way2)),
      (this.way3 = j("div", "it-expand-l it-expand-way it-expand-way3", s.way3)),
      D.appendChild(this.way3),
      (this.buyBtn = n("it-btn it-expand-buy", s.buy, "", () => this.env.quote(this.itemId))),
      D.appendChild(this.buyBtn),
      (this.ask = j("div", "it-expand-l it-expand-ask")),
      D.appendChild(this.ask),
      D.appendChild(j("div", "it-expand-l it-expand-gain", s.gain)),
      (this.okBtn = n("it-btn2 it-expand-ok", s.ok, "", () => this.submit())),
      D.appendChild(this.okBtn),
      D.appendChild(n("it-btn2 it-expand-cancel", s.cancel, "", () => this.hide())),
      this.root.appendChild(D),
      r.appendChild(this.root),
      z.onChange((E) => {
        this.visible && (E === "bag" || E === "defs" || E === "expand") && this.render();
      }));
  }
  ["show"]() {
    ((this.visible = !0), c(this.root, !1), this.render(), q(this.root));
  }
  ["render"]() {
    let { page: z, itemId: A, need: B, have: D, enough: E, def: F, normal: G } = w(this.store);
    ((this.page = z),
      (this.itemId = A),
      (this.tip.textContent = b(s.need, [z, B, F ? F.name : ""])),
      this.tip.classList.toggle("is-lack", !E),
      (this.name.textContent = F ? F.name : ""),
      this.name.classList.toggle("is-wide", !G),
      o(this.icon, F ? h(F.icon) : ""),
      this.icon.classList.toggle("is-lack", !E),
      (this.count.textContent = D > 0 ? String(D) : ""),
      c(this.way3, !G),
      c(this.buyBtn, A === v),
      (this.ask.textContent = b(s.ask, [z])),
      (this.okBtn.disabled = !E));
  }
  ["submit"]() {
    !this.visible || this.okBtn.disabled || (this.hide(), this.store.expand());
  }
  ["hide"]() {
    this.visible && ((this.visible = !1), c(this.root, !0));
  }
};
export { v as a, b, w as c, C as d };
