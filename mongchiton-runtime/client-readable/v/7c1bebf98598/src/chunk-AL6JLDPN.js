import { a as d } from "./chunk-E5IESI6W.js";
import {
  c as e,
  d as g,
  e as h,
  g as i,
  j,
  k as m,
  p as n,
  q as o,
  r as p,
} from "./chunk-XUEWC4VW.js";
import { d as q } from "./chunk-6R4OMS7L.js";
var x = 425,
  H = 258,
  L = { tao: null };
function k(s, u) {
  return s && s.name ? s.name.replace(/"/g, "") : String(u);
}
function I(u, w = 150) {
  if (!u) return "";
  let z = u
    .replace(/<[^>]*>/g, "")
    .split("\x0a")
    .map((C) => C.replace(/[　\s]+/g, "\x20").trim())
    .filter((C) => C && !/^\[(Bí kíp võ công|Hiệu quả kỹ năng)\]:?$/.test(C))
    .map((C) => C.replace(/^\[(.*)\]$/, "$1").replace(/^\[([^\]]*)\]:\s*/, ""))
    .map((C) => (/[.!?…:]$/.test(C) ? C : C + "."))
    .join("\x20");
  if (z.length <= w) return z;
  let A = z.slice(0, w);
  return A.slice(0, Math.max(A.lastIndexOf("\x20"), w - 20)).replace(/[\s,.;:]+$/, "") + "…";
}
var T = 991607,
  O = class {
    constructor(u, w) {
      ((this.env = w),
        (this.cur = null),
        (this.picked = -1),
        (this.win = d(u.ui, {
          kind: "panel",
          title: "",
          w: x,
          h: H,
          className: "mr-wuxuedan tg-choose",
        })),
        (this.title = this.win.root.querySelector(".mr-window-title")),
        (this.hint = h(15, 10, "mr-c-yellow")),
        (this.row = g(e("div", "mr-layer"), 0, 0)),
        (this.pickName = h(110, 122, "mr-c-green")),
        (this.pickDesc = h(15, 142, "mr-c-white mr-wrap tg-choose-desc", "", 325)),
        (this.boxSlot = p()),
        g(this.boxSlot.root, 362, 136),
        (this.btn = g(
          m("secondButton", "Nhận", () => this.take()),
          360,
          181,
        )),
        this.win.body.append(
          this.hint,
          this.row,
          j(10, 114, 405),
          h(15, 122, "mr-c-yellow", "Món đang chọn:"),
          this.pickName,
          this.pickDesc,
          i("ui.tiem.slot", 360, 134),
          this.boxSlot.root,
          this.btn,
        ));
      let z = w.items();
      z &&
        z.onChange &&
        z.onChange((A) => {
          !this.win.visible ||
            !this.cur ||
            (A === "bag" ? this.paintBox() : (A === "desc" || A === "defs") && this.paintPick());
        });
    }
    get ["visible"]() {
      return this.win.visible;
    }
    ["def"](s) {
      let u = this.env.items();
      return u && u.def ? u.def(s) : null;
    }
    ["paintBox"]() {
      let u = this.env.items(),
        w = this.cur.box,
        z = this.def(w),
        A = u && u.store && u.store.countOf ? u.store.countOf(w) : 0;
      this.boxSlot.set(z ? { id: w, name: z.name, icon: z.icon } : void 0, A);
    }
    ["paintPick"]() {
      let u = this.cur && this.picked >= 0 ? this.cur.items[this.picked] : null;
      if (!u) {
        ((this.pickName.className = "mr-text t-label mr-c-red"),
          (this.pickName.textContent = "Chưa chọn — bấm vào một ô ở trên"),
          (this.pickDesc.textContent = ""));
        return;
      }
      let w = this.env.items(),
        z = w && w.store && w.store.desc ? w.store.desc(u.id) : "";
      ((this.pickName.className = "mr-text t-label mr-c-green"),
        (this.pickName.textContent =
          k(this.def(u.id), u.id) + (u.count > 1 ? "\x20x" + u.count : "")),
        (this.pickDesc.textContent = I(z)));
    }
    ["show"](u) {
      let z = this.def(u.box);
      ((this.cur = u),
        (this.picked = -1),
        (this.btn.disabled = !0),
        this.title &&
          (this.title.textContent = z ? z.name.replace(" (tự chọn)", "") : "Hòm tự chọn"));
      let A = u.items.length;
      ((this.hint.textContent =
        "Chọn 1 trong " +
        A +
        " món dưới đây rồi bấm Nhận (mỗi " +
        (u.box === T ? "đơn" : "hòm") +
        " nhận 1 món):"),
        this.row.replaceChildren());
      let C = Math.min(100, Math.floor((x - 20) / A)),
        F = Math.round((x - A * C) / 2),
        G = [],
        J = [],
        K = this.env.items();
      (u.items.forEach((P, Q) => {
        let R = this.def(P.id);
        K && K.store && K.store.desc && K.store.desc(P.id);
        let U = F + Q * C + Math.round(C / 2);
        this.row.appendChild(i("ui.tiem.slot", U - 20, 34));
        let V = g(e("button", "mr-wxd-skill"), U - 18, 36);
        ((V.type = "button"), V.setAttribute("aria-label", k(R, P.id)));
        let W = R ? o(R.icon) : "";
        if (W) {
          let Z = e("img", "mr-wxd-icon");
          ((Z.alt = ""), (Z.draggable = !1), (Z.src = W), V.appendChild(Z));
        }
        P.count > 1 && V.appendChild(e("div", "mr-slot-count", String(P.count)));
        let X = e("span", "mr-wxd-select hidden");
        (G.push(X), V.appendChild(X));
        let Y = g(
          e("div", "mr-text t-label mr-c-white tg-choose-name", k(R, P.id)),
          U - Math.round(C / 2) + 2,
          78,
          C - 4,
        );
        (J.push(Y),
          q(V, () => ({ id: P.id, count: P.count, bind: P.bind })),
          V.addEventListener("click", () => {
            (V.blur(),
              G.forEach((a0) => n(a0, a0 !== X)),
              J.forEach((a0) => a0.classList.toggle("is-chon", a0 === Y)),
              (this.picked = Q),
              (this.btn.disabled = !1),
              this.paintPick());
          }),
          this.row.append(V, Y));
      }),
        this.paintBox(),
        this.paintPick(),
        this.win.open());
    }
    ["take"]() {
      this.cur &&
        this.picked >= 0 &&
        !this.btn.disabled &&
        (this.env.take(this.cur.box, this.cur.slot, this.picked), this.win.close());
    }
  };
export { L as a, k as b, I as c, O as d };
