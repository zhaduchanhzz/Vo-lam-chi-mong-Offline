import { a as c, b as d, c as i } from "./chunk-RISS3N4M.js";
import { a as l } from "./chunk-WKYB46DC.js";
import { a as n, b as r, c as s, d as t, e as u, f as x } from "./chunk-SSHGDYFI.js";
import { a as y } from "./chunk-RMEIXAO2.js";
import { d as z } from "./chunk-E7IVD3HZ.js";
import { a as B } from "./chunk-QNHFWYD3.js";
import { a as C, b as E, d as J } from "./chunk-5KNA3AGO.js";
import { a as Q, b as T, c as Z, d as a0, e as a1, f as a2 } from "./chunk-6FNWBOG3.js";
import { i as a3 } from "./chunk-M2HFZX25.js";
var U = 120,
  F = ["无", "少林派", "全真教", "古墓派", "桃花岛", "白驼山", "明教"],
  X = [
    { y: 237, key: "进攻型" },
    { y: 262, key: "防御型" },
    { y: 289, key: "轻身型" },
    { y: 314, key: "健体型" },
  ],
  j = [374, 352, 330, 308],
  $ = [238, 263, 289, 314, 340],
  M = 16;
function K(a4) {
  return a4 > 999999999999
    ? Math.trunc(a4 / 1000000000000) + "VIP"
    : a4 > 99999999
      ? Math.trunc(a4 / 100000000) + "TT"
      : String(a4);
}
function p(a4, a5) {
  return a1(Z(B["Attribute#" + a4], a5));
}
function D(a4) {
  [...a4.children].forEach((a5, a6) => {
    let a7 = $[a6];
    (a5.classList.toggle("hidden", a7 === void 0),
      a7 !== void 0 &&
        ((a5.style.top = a7 + "px"),
        (a5.style.height = M + "px"),
        (a5.style.lineHeight = M + "px")));
  });
}
var Y = class {
  constructor(a4, a5, a6, a7) {
    ((this.plan = a5),
      (this.tip = a6),
      (this.actions = a7),
      (this.sheet = null),
      (this.info = null),
      (this.name = ""),
      (this.busy = !1),
      (this.root = C("div", "cp-window cp-char hidden")));
    let a8 = C("div", "cp-title cp-skin");
    (a8.appendChild(C("span", "cp-title-text", B["人物属性"])),
      a8.appendChild(E("cp-close", "", "", () => this.close())),
      this.root.appendChild(a8));
    let a9 = C("div", "cp-body cp-skin");
    a9.appendChild(C("div", "cp-menu-bar"));
    let aa = C("div", "cp-menu");
    (aa.appendChild(E("cp-menu-btn is-down", B["基础"], "", () => {})), a9.appendChild(aa));
    let ab = C("div", "cp-page");
    ((this.page = ab),
      (this.flag = new c(ab)),
      ab.appendChild(C("div", "cp-bar-bg cp-bar-bg-exp")),
      ab.appendChild(C("div", "cp-bar-bg cp-bar-bg-qi")),
      this.buildHeader(ab),
      this.buildBars(ab),
      (this.figure = new y()),
      ab.appendChild(this.figure.node),
      (this.equipHost = C("div", "cp-equip")),
      ab.appendChild(this.equipHost),
      this.buildCombat(ab),
      this.buildPoints(ab),
      (this.star = new z(a4)),
      this.star.node.classList.add("cp-star"),
      ab.appendChild(this.star.node),
      (this.other = new i(ab, a6, {
        onShop: () => this.actions.onShop(),
        onDetail: () => (this.actions.onDetail ? this.actions.onDetail() : void 0),
      })),
      (this.otherButton = this.other.makeButton(
        "",
        () => (this.sheet ? this.sheet.level : 0),
        (ac) => this.actions.onNotice && this.actions.onNotice(ac),
      )),
      ab.appendChild(this.otherButton),
      l(ab, 305, 234, 90, 130),
      a9.appendChild(ab),
      this.root.appendChild(a9),
      a4.appendChild(this.root));
  }
  ["field"](a4, a5, a6, a7) {
    let a8 = C("div", "cp-tf " + a5);
    return ((a8.style.left = a6 + "px"), (a8.style.top = a7 + "px"), a4.appendChild(a8), a8);
  }
  ["hotText"](a4, a5, a6) {
    let a7 = Object.keys(a6),
      a8 = new Set(),
      a9 = T + a5.leading;
    a4.textContent = "";
    for (let aa of a5.lines) {
      let ab = C("div", "lan-line");
      ((ab.style.height = a9 + "px"), (ab.style.lineHeight = a9 + "px"));
      for (let ac of aa) {
        let ad = ac.t;
        for (; ad !== "";) {
          let ae = -1,
            af = "";
          for (let ai of a7) {
            let aj = a8.has(ai) ? -1 : ad.indexOf(ai);
            aj >= 0 && (ae < 0 || aj < ae) && ((ae = aj), (af = ai));
          }
          let ag = ae < 0 ? ad : ad.slice(0, ae);
          if (ag !== "") {
            let ak = C("span", "", ag);
            ((ak.style.color = ac.c), ab.appendChild(ak));
          }
          if (ae < 0) break;
          a8.add(af);
          let ah = C("span", "cp-hot", af);
          ((ah.style.color = ac.c),
            this.tip.attach(ah, "follow", a6[af]),
            ab.appendChild(ah),
            (ad = ad.slice(ae + af.length)));
        }
      }
      a4.appendChild(ab);
    }
  }
  ["buildHeader"](a4) {
    let a5 = this.field(a4, "cp-base-title", 20, 4);
    this.hotText(a5, a1(B["Attribute#人物基本属性标题"], Q.BLUE20), {
      [B["帮派"]]: () => p("帮派提示信息", [Q.GREEN, Q.RED]),
      [B["配偶"]]: () => p("配偶提示信息", [Q.GREEN, Q.RED]),
      [B["当前经验"]]: () => p("当前经验提示信息", [Q.YELLOW, Q.GREEN]),
      [B["需要真气"]]: () => p("在线打坐，离线闭关均可以获得真气", [Q.YELLOW, Q.GREEN]),
    });
    let a6 = this.field(a4, "cp-col", 50, 4);
    ((this.nameValue = C("div", "lan-line cp-name")),
      (this.guildValue = C("div", "lan-line")),
      a6.appendChild(this.nameValue),
      a6.appendChild(this.guildValue));
    let a7 = this.field(a4, "cp-col", 190, 4);
    ((this.levelValue = C("div", "lan-line")),
      (this.spouseValue = C("div", "lan-line")),
      a7.appendChild(this.levelValue),
      a7.appendChild(this.spouseValue));
    let a8 = this.field(a4, "cp-col", 329, 4);
    ((this.partyValue = C("div", "lan-line")),
      (this.achieveValue = C("div", "lan-line")),
      a8.appendChild(this.partyValue),
      a8.appendChild(this.achieveValue));
  }
  ["buildBars"](a4) {
    ((this.expBar = new x(u, 99, 5, {
      percent: !0,
      curTip: B["当前经验"],
      maxTip: B["本级经验"],
      tip: Z(B["Attribute#经验获得途径"], [Q.YELLOW, Q.GREEN]),
    })),
      this.expBar.root.classList.add("cp-exp-bar"),
      this.tip.attach(this.expBar.root, "bar", () => this.expBar.tipText()),
      a4.appendChild(this.expBar.root),
      (this.qiBar = new x(u, 99, 5, {
        percent: !0,
        curTip: B["当前真气"],
        maxTip: B["修炼上限"],
        tip: Z(B["Attribute#真气获得途径"], [Q.YELLOW, Q.GREEN]),
      })),
      this.qiBar.root.classList.add("cp-qi-bar"),
      this.tip.attach(this.qiBar.root, "bar", () => this.qiBar.tipText()),
      a4.appendChild(this.qiBar.root));
    let a5 = C("div", "cp-bars");
    for (let a8 = 0; a8 < 3; a8++)
      a5.appendChild(C("div", "cp-bar-bg cp-bar-bg-wide cp-bar-bg" + a8));
    ((this.hpBar = new x(n, 156, 5)),
      (this.mpBar = new x(r, 156, 5)),
      (this.ppBar = new x(t, 156, 5)),
      [this.hpBar, this.mpBar, this.ppBar].forEach((a9, aa) => {
        ((a9.root.style.left = "6px"),
          (a9.root.style.top = 3 + 15 * aa + "px"),
          a5.appendChild(a9.root));
      }));
    let a6 = this.field(a5, "cp-hp-title", -30, -5),
      a7 = [Q.WHITE];
    (this.hotText(
      a6,
      { lines: a1(a0(B["Attribute#生命内力体力"]), Q.BLUE20).lines, leading: 0 },
      {
        [B["生命"]]: () => p("生命为0将会死亡复活", a7),
        [B["内力"]]: () => p("使用武功攻击时将会消耗内力", a7),
        [B["体力"]]: () => p("使用轻功跳跃时将会消耗体力", a7),
      },
    ),
      a4.appendChild(a5));
  }
  ["buildCombat"](a4) {
    a4.appendChild(C("div", "cp-fight-title"));
    let a5 = [Q.WHITE],
      a6 = this.field(a4, "cp-skill-title", 256, 82);
    (this.hotText(a6, a1(Z(B["Attribute#攻击防御暴击闪避"], [Q.GREEN]), Q.GOLD), {
      [B["攻　　击"]]: () => p("攻击值越高则战斗中造成的伤害越大", a5),
      [B["防　　御"]]: () => p("防御值越高则战斗中受到的伤害越小", a5),
      [B["暴　　击"]]: () => p("爆击值越高则战斗中出现爆击的几率越大", a5),
      [B["闪　　避"]]: () => p("闪避值越高则战斗中出现闪避的几率越大", a5),
      [B["攻击速度"]]: () => p("攻击速度值越高则出招的速度就会越快", a5),
      [B["移动速度"]]: () => p("移动速度值越高则跑动或跳跃时的速度就会越快", a5),
    }),
      (this.skillValue = this.field(a4, "cp-skill-value", 326, 82)),
      this.tip.attach(this.skillValue, "follow", () => this.skillTip()));
  }
  ["buildPoints"](a4) {
    let a5 = [Q.RED, Q.GREEN],
      a6 = this.field(a4, "cp-point-title", 227, 0),
      a7 = a1(a0(B["Attribute#进攻型防御型轻身型健体型潜能点"]), Q.ORANGE).lines;
    (this.hotText(
      a6,
      { lines: a7, leading: 10 },
      {
        [B["进攻型"]]: () => p("进攻型加点将提高您的攻击力", a5),
        [B["防御型"]]: () => p("防御型加点将提高您的防御力", a5),
        [B["轻身型"]]: () => p("轻身型加点将提高您的闪避和爆击能力", a5),
        [B["健体型"]]: () => p("健体型加点将提高生命，内力与体力值", a5),
        [B["Attribute#潜能点"]]: () => p("人物升级后将获得一定数量的潜能点", a5),
      },
    ),
      D(a6),
      (this.pointValue = this.field(a4, "cp-point-value", 268, 0)));
    let a8 = "将未确定分配的1个点数还原到潜能点上",
      a9 = "将全部未确定分配的点数还原到潜能点上",
      aa = [
        ["将剩余的潜能点全部分配到进攻型", a8, "", a9],
        ["将剩余的潜能点全部分配到防御型", "将1点潜能点分配到防御型", a8, a9],
        ["将剩余的潜能点全部分配到轻身型", a8, "", a9],
        ["将剩余的潜能点全部分配到健体型", a8 + "2", "", a9 + "2"],
      ],
      ab = ["cp-b-all", "cp-b-add", "cp-b-sub", "cp-b-back"],
      ac = [
        (ad) => this.plan.giveAll(ad),
        (ad) => this.plan.give(ad, 1),
        (ad) => this.plan.take(ad, 1),
        (ad) => this.plan.takeAll(ad),
      ];
    ((this.pointButtons = X.map((ad, ae) =>
      ab.map((af, ag) => {
        let ah = E("cp-btn " + af, "", "", () => {
          !this.busy && ac[ag](ae) && this.renderPoints();
        });
        return (
          (ah.style.left = j[ag] + "px"),
          (ah.style.top = ad.y + "px"),
          aa[ae][ag] &&
            this.tip.attach(ah, "button", () => a1(Z(B["Attribute#" + aa[ae][ag]], a5), "#000000")),
          a4.appendChild(ah),
          ah
        );
      }),
    )),
      (this.okButton = E("cp-text-btn cp-ok", B["确定"], "", () => {
        this.busy || this.actions.onConfirm();
      })),
      this.tip.attach(this.okButton, "button", () =>
        a1(Z(B["Attribute#分配潜能点之后，点确定按钮让分配方案生效"], [Q.WHITE]), "#000000"),
      ),
      (this.autoButton = E("cp-text-btn cp-auto", B["推荐"], "", () => {
        !this.busy && this.plan.recommend() && this.renderPoints();
      })),
      this.tip.attach(this.autoButton, "button", () =>
        a1(Z(B["Attribute#推荐新手"], [Q.WHITE]), "#000000"),
      ),
      a4.appendChild(this.okButton),
      a4.appendChild(this.autoButton));
  }
  ["skillTip"]() {
    let a4 = this.sheet;
    if (!a4) return null;
    let a5 = [
      ["攻　　击", a4.atk],
      ["防　　御", a4.def],
      ["暴　　击", a4.crit],
      ["闪　　避", a4.dodge],
      ["攻击速度", a4.attackSpeed],
      ["移动速度", a4.moveSpeed],
    ];
    return a1(a5.map(([a6, a7]) => B[a6] + "：" + a7).join("<br>"));
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["open"]() {
    (J(this.root, !1), a3(this.root), this.render());
  }
  ["close"]() {
    (this.other.hideNow(),
      this.tip.hide(),
      this.star.hide(),
      J(this.root, !0),
      this.actions.onClosed && this.actions.onClosed());
  }
  ["setName"](a4) {
    ((this.name = a4), (this.nameValue.textContent = a4));
  }
  ["setSheet"](a4) {
    ((this.sheet = a4), this.render());
  }
  ["setInfo"](a4) {
    ((this.info = a4), this.render());
  }
  ["setBusy"](a4) {
    this.busy = a4;
  }
  ["renderPoints"]() {
    let a4 = this.plan,
      a5 = [0, 1, 2, 3].map((a6) => String(a4.base[a6] + a4.add[a6]));
    (a5.push(String(a4.left), ""),
      a2(this.pointValue, {
        lines: a5.map((a6) => (a6 === "" ? [] : [{ t: a6, c: Q.ORANGE }])),
        leading: 10,
      }),
      D(this.pointValue));
  }
  ["render"]() {
    let a4 = this.sheet;
    if (!a4 || !this.visible) return;
    let a5 = this.info;
    ((this.levelValue.textContent = String(a4.level)),
      (this.guildValue.textContent = a5 ? a5.guild : ""),
      (this.spouseValue.textContent = a5 ? a5.spouse : ""),
      (this.partyValue.textContent = (a5 && B[F[a5.party]]) || ""),
      (this.achieveValue.textContent = a5 ? String(a5.achieve) : ""),
      this.flag.set(a5 ? a5.flag : 0),
      a4.level === U
        ? (this.expBar.setType(s), this.expBar.setValue(0, 0))
        : (this.expBar.setType(u), this.expBar.setValue(a4.exp, a4.expNeed)),
      this.qiBar.setValue(a5 ? a5.qi : 0, a5 ? a5.qiMax : 0),
      this.hpBar.setValue(Math.floor(a4.hp), Math.floor(a4.maxHp)),
      this.mpBar.setValue(a5 ? a5.mp : a4.maxMp, a5 ? a5.mpMax : a4.maxMp),
      this.ppBar.setValue(a5 ? a5.pp : a4.maxPp, a5 ? a5.ppMax : a4.maxPp));
    let a6 = [a4.atk, a4.def, a4.crit, a4.dodge, a4.attackSpeed, a4.moveSpeed];
    (a2(this.skillValue, {
      lines: a6.map((a7, a8) => [{ t: K(a7), c: a8 >= 4 ? Q.GREEN : Q.WHITE }]),
      leading: 6,
    }),
      this.renderPoints(),
      this.other.setValues(a5 ? a5.prestige : 0),
      a4.level < d && this.other.hideNow());
  }
};
export { F as a, K as b, Y as c };
