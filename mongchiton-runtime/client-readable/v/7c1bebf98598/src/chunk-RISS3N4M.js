import { b as e, c as f } from "./chunk-SJH4PNTV.js";
import { e as i } from "./chunk-Y6JUPMT3.js";
import { a as j } from "./chunk-QNHFWYD3.js";
import { a as k, b as o, d as p } from "./chunk-5KNA3AGO.js";
import { a as q, c as s, e as u, f as z } from "./chunk-6FNWBOG3.js";
import { l as A } from "./chunk-MBGQJ7I7.js";
var v = class {
    constructor(B) {
      ((this.img = 0),
        (this.node = k("img", "cp-flag hidden")),
        (this.node.alt = ""),
        (this.node.draggable = !1),
        B.appendChild(this.node));
    }
    ["set"](B) {
      let D = Number(B) || 0;
      D !== this.img &&
        ((this.img = D),
        D >= 11 && D <= 34
          ? (i(this.node, D), this.node.classList.remove("hidden"))
          : (A(this.node), this.node.classList.add("hidden")));
    }
  },
  y = 60,
  T = "等级在60级以上的玩家将拥有更多战斗属性",
  R = 1000;
function l(B, D, F, G) {
  let H = k("div", "cp-tf " + D);
  return ((H.style.left = F + "px"), (H.style.top = G + "px"), B.appendChild(H), H);
}
function c(B, D = []) {
  return u(s(j["OtherAttributeCanvas#" + B], D));
}
var $ = class {
  constructor(D, F, G) {
    ((this.tip = F),
      (this.resistTotals = [0, 0, 0, 0, 0]),
      (this.prestigeValue = 0),
      (this.shown = !1),
      (this.timer = 0),
      (this.button = null),
      (this.levelOf = () => 0),
      (this.notice = () => {}),
      (this.clip = k("div", "cp-other-clip hidden")),
      (this.root = k("div", "cp-other")),
      this.clip.appendChild(this.root),
      this.root.appendChild(k("div", "cp-other-shade")));
    let H = [q.RED, q.GREEN_STRONG, q.YELLOW],
      I = (Q) => Q.map((S) => j[S]).join("<br>");
    l(this.root, "cp-other-title", 9, 12).textContent = j["战纹属性"];
    let J = l(this.root, "cp-other-label", 9, 27);
    (this.hot(
      J,
      u(
        "<textformat leading='2'>" +
          I(["攻击增强比例", "伤害反弹比例", "忽视防御比例", "伤害减免比例"]) +
          "</textformat>",
        q.BLUE,
      ),
      {
        [j["攻击增强比例"]]: () => c("攻击增强比例提示", H),
        [j["伤害反弹比例"]]: () => c("伤害反弹比例提示", H),
        [j["忽视防御比例"]]: () => c("忽视防御比例提示", H),
        [j["伤害减免比例"]]: () => c("伤害减免比例提示", H),
      },
    ),
      (this.fight = l(this.root, "cp-other-num", 106, 27)),
      (this.fightAdd = l(this.root, "cp-other-num", 140, 27)),
      this.setFight([0, 0, 0, 0, 0, 0, 0, 0]),
      (l(this.root, "cp-other-title", 9, 100).textContent = j["抵抗加成"]));
    let K = l(this.root, "cp-other-label", 9, 113);
    (this.hot(
      K,
      u(
        "<textformat leading='2'>" +
          I([
            "爆击伤害减免比例",
            "暗器伤害减免比例",
            "抵抗对方暗器几率",
            "抵抗对方弓箭几率",
            "抵抗丹田武学几率",
          ]) +
          "</textformat>",
        q.BLUE,
      ),
      {
        [j["爆击伤害减免比例"]]: () => c("爆击伤害减免比例提示"),
        [j["暗器伤害减免比例"]]: () => c("暗器伤害减免比例提示"),
        [j["抵抗对方暗器几率"]]: () => c("抵抗对方暗器几率提示"),
        [j["抵抗对方弓箭几率"]]: () => c("抵抗对方弓箭几率提示"),
        [j["抵抗丹田武学几率"]]: () => c("抵抗丹田武学几率"),
      },
    ),
      (this.resist = l(this.root, "cp-other-num", 113, 113)),
      (l(this.root, "cp-other-title", 9, 202).textContent = j["拥有声望点数"]));
    let M = l(this.root, "cp-other-label", 9, 217);
    (this.hot(M, u(j["襄阳城战声望"] + "<br>", q.BLUE), {
      [j["襄阳城战声望"]]: () => c("襄阳城战声望提示", [q.WHITE, q.RED]),
    }),
      (this.prestige = l(this.root, "cp-other-num", 135, 217)));
    let O = o("cp-btn2 cp-other-shop", j["城战声望商店"], "", () => G.onShop());
    this.root.appendChild(O);
    let P = o("cp-btn2 cp-other-detail", j["MyConsort#弹出详细资料"], "", () =>
      G.onDetail ? G.onDetail() : void 0,
    );
    (this.root.appendChild(P),
      this.root.appendChild(k("div", "cp-other-hint", j["鼠标放到属性上可查看注解"])),
      D.appendChild(this.clip),
      this.setValues(0));
  }
  ["hot"](B, D, F) {
    let G = 15 + D.leading;
    for (let H of D.lines) {
      let I = k("div", "lan-line");
      ((I.style.height = G + "px"), (I.style.lineHeight = G + "px"));
      for (let J of H) {
        let K = k("span", F[J.t] ? "cp-hot" : "", J.t);
        ((K.style.color = J.c), F[J.t] && this.tip.attach(K, "follow", F[J.t]), I.appendChild(K));
      }
      B.appendChild(I);
    }
  }
  ["setFight"](B) {
    let D = (F) =>
      [0, 1, 2, 3].map((G) => (B[F + 2 * G] > 0 ? "+" + B[F + 2 * G] + "%" : "")).join("<br>") +
      "<br>";
    (z(this.fight, u("<textformat leading='2'>" + D(0) + "</textformat>")),
      z(
        this.fightAdd,
        u(
          "<textformat leading='2'><font color='" +
            q.GREEN +
            "\x27>" +
            D(1) +
            "</font></textformat>",
        ),
      ));
  }
  ["setValues"](B) {
    ((this.prestigeValue = B),
      z(
        this.resist,
        u(
          "<textformat leading='2'>" +
            this.resistTotals.map((D) => e(D) + "<br>").join("") +
            "</textformat>",
        ),
      ),
      z(this.prestige, u(B + "<br>")),
      this.syncButton());
  }
  ["setDetail"](B) {
    ((this.resistTotals = f(B).slice(4)), this.setValues(this.prestigeValue));
  }
  ["makeButton"](B, D, F) {
    let G = o("cp-other-btn " + B, "", "", () => this.press());
    return (
      G.setAttribute("aria-label", "Khác"),
      G.append(k("span", "cp-other-text"), k("span", "cp-other-arrow")),
      this.tip.attach(G, "button", () =>
        u("<font color='" + q.WHITE + "\x27>" + j[T] + "</font>", "#000000"),
      ),
      (this.button = G),
      (this.levelOf = D),
      (this.notice = F),
      this.syncButton(),
      G
    );
  }
  ["press"]() {
    if (this.levelOf() < y) {
      (this.hideNow(), this.notice(j[T]));
      return;
    }
    this.toggle();
  }
  ["syncButton"]() {
    this.button &&
      (this.button.classList.toggle("cp-other-locked", this.levelOf() < y),
      this.button.classList.toggle("cp-other-open", this.shown),
      this.button.setAttribute("aria-expanded", String(this.shown)));
  }
  ["toggle"]() {
    this.shown ? this.hide() : this.show();
  }
  ["show"]() {
    (clearTimeout(this.timer),
      (this.shown = !0),
      p(this.clip, !1),
      this.root.classList.remove("cp-other-out"),
      this.root.classList.add("cp-other-in"),
      this.syncButton());
  }
  ["hide"]() {
    this.shown &&
      ((this.shown = !1),
      this.root.classList.remove("cp-other-in"),
      this.root.classList.add("cp-other-out"),
      clearTimeout(this.timer),
      (this.timer = setTimeout(() => this.hideNow(), R)),
      this.syncButton());
  }
  ["hideNow"]() {
    (clearTimeout(this.timer),
      (this.timer = 0),
      (this.shown = !1),
      this.root.classList.remove("cp-other-in"),
      this.root.classList.remove("cp-other-out"),
      p(this.clip, !0),
      this.syncButton());
  }
};
export { v as a, y as b, $ as c };
