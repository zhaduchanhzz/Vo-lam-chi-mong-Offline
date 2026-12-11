import { f, n as g, o as i } from "./chunk-XO7GRDPU.js";
import { a as p, c as q, e as r, g as s } from "./chunk-HFCGIUM3.js";
import { a as t } from "./chunk-XG4P5EDJ.js";
import { a as u, b as z } from "./chunk-465FAI4E.js";
var O = "#ffd700",
  j = "#87ceeb",
  a = (A, B) => "<font color='" + A + "\x27>" + B + "</font>";
function E(A) {
  return (
    a(O, q("#虎翼本属上古邪兵之列，曾被神器击碎散落于世，自此销声匿迹于世。")) +
    "<br>" +
    a(p.green, q("#后人机缘巧合之下重铸虎翼，但其展现其的实力却大不如前！")) +
    "<br>" +
    a(j, q(A))
  );
}
var n = (A) => a(p.yellow, q(A)) + "<br>",
  c = (A) => a(p.white, "    " + q(A)) + "<br>",
  L = {
    open: {
      op: f.Open,
      title: "#开光",
      start: "#开光",
      intro: "#传说通过开光灵石便能让虎翼重新觉醒为神兵，大展远古神兵之威！",
      body: (A) =>
        n("#激活条件：") +
        c("#拥有虎翼神兵") +
        n("#隐藏属性激活后加成：") +
        c("#攻击：6500，血量上限：100000") +
        c("#所有武功层数增加2层") +
        c("#减少50%被击落下坐骑的几率") +
        n("#激活将消耗：") +
        A +
        "<br>" +
        n("#激活成功几率：") +
        a(p.white, "    100%"),
      cost: (A, B) => A + B + q("#颗"),
      joiner: ",",
    },
    spirit: {
      op: f.Spirit,
      title: "#灵化",
      start: "#灵化",
      intro: "#传说中通过灵化,能让虎翼获得神秘的力量，大展远古神兵之威！",
      body: (A) =>
        n("#灵化条件：") +
        c("#拥有虎翼神兵") +
        n("#灵化效果：") +
        c("#虎翼将拥有6条附加属性(攻击力)") +
        c("#附加属性的初始值为1") +
        n("#灵化将消耗：") +
        A +
        "\x0a" +
        n("#灵化成功几率：") +
        a(p.white, "    100%"),
      cost: (A, B) => A + B + q("#颗"),
      joiner: "",
    },
    wash: {
      op: f.Wash,
      title: "#洗炼",
      start: "#洗炼",
      intro: "#传说中通过洗炼,能让虎翼攻击力得到大幅提升！",
      body: (A) =>
        n("#洗炼条件：") +
        c("#拥有已灵化的虎翼神兵") +
        n("#洗炼效果：") +
        c("#每次洗炼能随机增加1至10点") +
        c("#每条附加属性满值为600") +
        n("#洗炼将消耗：") +
        A +
        "\x0a" +
        n("#洗炼成功几率：") +
        a(p.white, "    100%"),
      cost: (A, B) => A + "\x20" + B + q("#颗"),
      joiner: "",
    },
    expand: {
      op: f.Expand,
      title: "#激活",
      start: "#激活",
      intro: "#传说中通过激活,能让虎翼获得神秘的力量，大展远古神兵之威！",
      body: (A) =>
        n("#激活条件：") +
        c("#拥有虎翼神兵") +
        n("#激活效果：") +
        c("#攻击：+5000") +
        n("#激活将消耗：") +
        A +
        "\x0a" +
        n("#激活成功几率：") +
        a(p.white, "    100%"),
      cost: (A, B) => A + "×" + B,
      joiner: "",
    },
  };
function k(A, B) {
  return A.store.countOf(B);
}
var C = class extends t {
    constructor(A, B, D) {
      let F = L[B];
      (super(A, {
        className: "eq-huyi eq-huyi-" + B,
        title: q(F.title),
        skin: "panel",
        onClose: () => this.afterClose(),
      }),
        (this.kind = B),
        (this.def = F),
        (this.items = D.items),
        (this.store = D.store),
        (this.slot = 0));
      let G = this.body,
        H = u("div", "eq-rich eq-huyi-intro");
      (r(H, E(F.intro)),
        (this.text = u("div", "eq-rich eq-huyi-text")),
        G.append(H, u("div", "eq-huyi-box it-skin"), this.text));
      let J = B === "open" ? 2 : 1;
      this.mats = [];
      for (let K = 0; K < J; K++) {
        let M = u("div", "eq-huyi-name eq-huyi-name" + (K + 1)),
          N = new s("eq-huyi-face eq-huyi-face" + (K + 1), this.items);
        (G.append(M, u("div", "eq-huyi-slot eq-huyi-slot" + (K + 1)), N.root),
          this.mats.push({ name: M, face: N }));
      }
      ((this.startBtn = z("it-btn2 eq-huyi-start", q(F.start), "", () => this.onStart())),
        G.appendChild(this.startBtn),
        this.store.onChange((P, Q) => this.onStore(P, Q)));
    }
    ["afterClose"]() {
      ((this.slot = 0), this.items.tooltip.hide());
    }
    ["onStore"](A, B) {
      A === "reset"
        ? this.close()
        : A === "shenbingInfo" && B.op === this.def.op
          ? this.show(B)
          : A === "shenbingResult" &&
            B.op === this.def.op &&
            (B.status === 1 ? this.close() : (this.slot = B.slot));
    }
    ["show"](A) {
      let B = this.kind !== "expand" || i.includes(A.itemId);
      if (((this.slot = A.slot), this.open(), !B)) return;
      let D = this.items.store,
        F = [];
      (this.mats.forEach((G, H) => {
        let J = A.mats[H],
          K = J ? D.def(J.id) : void 0,
          M = K ? K.name : "",
          N = J ? k(this.items, J.id) : 0;
        if (
          ((G.name.textContent = M),
          G.face.set(K, K ? { count: N, quality: 1, bind: !1 } : null, N <= 0),
          J)
        ) {
          let P =
            (H === 0 ? "    " : "") +
            this.def.cost(M, J.count) +
            (H < this.mats.length - 1 ? this.def.joiner : "");
          F.push(a(N >= J.count ? p.green : p.red, P));
        }
      }),
        r(this.text, this.def.body(F.join(""))));
    }
    ["onStart"]() {
      this.store.shenbingStart(this.def.op, this.slot);
    }
  },
  I = class extends t {
    constructor(A, B) {
      (super(A, {
        className: "eq-legend",
        title: q("#史诗开封"),
        skin: "panel-btn",
        onClose: () => this.afterClose(),
      }),
        (this.items = B.items),
        (this.store = B.store),
        (this.slot = 0));
      let D = this.body;
      ((this.attr = u("div", "eq-rich eq-lg-attr")),
        (this.desc = u("div", "eq-rich eq-lg-desc")),
        (this.equipFace = new s("eq-lg-equip", this.items)),
        (this.matFace = new s("eq-lg-mat", this.items)),
        D.append(
          u("div", "eq-lg-top it-skin"),
          u("div", "eq-lg-mid it-skin"),
          u("span", "eq-lg-label eq-lg-label1", q("#当前装备") + "："),
          u("div", "eq-lg-slot eq-lg-slot1"),
          u("span", "eq-lg-label eq-lg-label2", q("#开封材料") + "："),
          u("div", "eq-lg-slot eq-lg-slot2"),
          this.equipFace.root,
          this.matFace.root,
          this.attr,
          this.desc,
          z("it-btn2 eq-lg-start", q("#开封"), "", () => this.onStart()),
        ),
        this.store.onChange((F, G) => this.onStore(F, G)));
    }
    ["afterClose"]() {
      ((this.slot = 0), this.items.tooltip.hide());
    }
    ["onStore"](A, B) {
      A === "reset"
        ? this.close()
        : A === "shenbingInfo" && B.op === f.Legend
          ? this.show(B)
          : A === "shenbingResult" && B.op === f.Legend && this.close();
    }
    ["show"](A) {
      let B = this.items.store;
      ((this.slot = A.slot), this.open());
      let D = B.slots.get(A.slot);
      this.equipFace.set(D ? B.def(D.id) : void 0, D ? { ...D, count: 1 } : null);
      let F = A.mats[0],
        G = F ? B.def(F.id) : void 0,
        H = F ? B.countOf(F.id) : 0;
      if (
        (this.matFace.set(G, G ? { count: H, quality: 1, bind: !1 } : null, !!F && H < F.count),
        F && F.id === g)
      ) {
        let J = A.kind === 1 ? q("#攻击") : "";
        (r(this.attr, a(p.yellow, q("#开封后增加属性") + "：<br>" + J + "+" + A.value)),
          r(
            this.desc,
            a(
              p.green,
              q("#上古神兵都将可以进行开封，开封后进阶为史诗神兵，从而施放神兵内强大的能量。"),
            ),
          ));
      } else (r(this.attr, ""), r(this.desc, ""));
    }
    ["onStart"]() {
      this.store.shenbingStart(f.Legend, this.slot);
    }
  };
export { a, E as b, L as c, C as d, I as e };
