import { a as c, d as e } from "./chunk-5KNA3AGO.js";
import { f as g } from "./chunk-6FNWBOG3.js";
import { a as i } from "./chunk-ZGMMHQJC.js";
import { a as j, c as k } from "./chunk-LTSCT4IL.js";
import { a as n, b as o } from "./chunk-PYORAQIA.js";
import { u as p } from "./chunk-M2HFZX25.js";
var m = { follow: "cp-tip", near: "cp-tip", bar: "cp-tip cp-tip-bar", button: "cp-tip cp-tip-btn" },
  T = class {
    constructor(q) {
      ((this.root = c("div", "cp-tip hidden")),
        (this.body = c("div", "cp-tip-text")),
        this.root.appendChild(this.body),
        (this.owner = null),
        q.appendChild(this.root));
    }
    get ["visible"]() {
      return !this.root.classList.contains("hidden");
    }
    ["show"](q, t, w, z) {
      (g(this.body, t), (this.root.className = m[q]), i(this.root, () => this.hide()));
      let B = this.root.offsetWidth || 0,
        F = this.root.offsetHeight || 0,
        G = typeof window < "u" && window.innerWidth ? window.innerWidth : 1 / 0,
        H = typeof window < "u" && window.innerHeight ? window.innerHeight : 1 / 0,
        J,
        K;
      (q === "button" && z && typeof z.getBoundingClientRect == "function"
        ? ({ x: J, y: K } = n(z.getBoundingClientRect(), B, F, G, H))
        : q === "bar"
          ? ({ x: J, y: K } = o(w.clientX, w.clientY, B, F, G, H))
          : q === "near"
            ? ((J = w.clientX + 5), (K = w.clientY + 5))
            : ((J = w.clientX + 15), (K = w.clientY + 25)),
        (this.root.style.left = Math.max(0, Math.round(J)) + "px"),
        (this.root.style.top = Math.max(0, Math.round(K)) + "px"),
        p(
          this.root,
          q === "button" && z && typeof z.getBoundingClientRect == "function"
            ? z.getBoundingClientRect()
            : null,
        ));
    }
    ["hide"](q) {
      (!q || this.owner === q) && ((this.owner = null), e(this.root, !0));
    }
    ["attach"](q, r, s) {
      let t = (w) => {
        let z = s();
        if (!z) {
          this.hide(q);
          return;
        }
        ((this.owner = q), this.show(r, z, w || { clientX: 0, clientY: 0 }, q));
      };
      (q.addEventListener("mouseenter", t),
        r !== "button" && q.addEventListener("mousemove", t),
        q.addEventListener("mouseleave", () => this.hide(q)),
        q.addEventListener("click", () => this.hide(q)));
    }
  },
  I = Object.freeze({ Player: 1500, Page: 1501 }),
  N = 1,
  y = Object.freeze({ Player: 1510, Page: 1511, FightDetail: 1512 }),
  v = Object.freeze({
    Mount: 1,
    Meridian: 2,
    Lianti: 3,
    Jingjie: 4,
    Dantian: 5,
    Dck: 6,
    Dugu: 7,
    Gl18: 8,
    Anqi: 9,
    Bow: 10,
    Xiao: 11,
    ChienHon: 12,
  }),
  C = 16,
  Y = Object.freeze({ Online: 0, Offline: 1, Xserver: 2 });
function D(q) {
  let r = {
    id: q.i32(),
    name: q.str(),
    level: q.u16(),
    party: q.u8(),
    guild: q.str(),
    spouse: q.str(),
    exp: q.f64(),
    expNeed: q.f64(),
    qi: q.i32(),
    qiMax: q.i32(),
    hp: q.i32(),
    maxHp: q.i32(),
    mp: q.i32(),
    mpMax: q.i32(),
    pp: q.i32(),
    ppMax: q.i32(),
    atk: q.i32(),
    def: q.i32(),
    crit: q.i32(),
    dodge: q.i32(),
    attackSpeed: q.u16(),
    moveSpeed: q.u16(),
    kungfu: q.f64(),
    kungfuMax: q.f64(),
    meridian: q.u16(),
    meridianMax: q.u16(),
    achieve: q.i32(),
    achieveMax: q.i32(),
    prestige: q.i32(),
    body: q.i32(),
    look: [],
    items: [],
  };
  for (let s = q.u8(); s > 0 && !q.bad; s--) r.look.push({ kind: q.u8(), avatar: q.i32() });
  for (let w = q.u8(); w > 0 && !q.bad; w--) {
    let z = k(q);
    q.bad || r.items.push(z);
  }
  r.sets = [];
  for (let B = q.u8(); B > 0 && !q.bad; B--) r.sets.push(q.u8());
  return (
    (r.pages = q.u32()),
    (r.flag = q.u8()),
    (r.away = q.u8()),
    (r.seen = q.f64()),
    j(q, r.items, C),
    r
  );
}
export { T as a, I as b, N as c, y as d, v as e, C as f, Y as g, D as h };
