import { a as e } from "./chunk-RMEIXAO2.js";
import { a as g, d as h } from "./chunk-E7IVD3HZ.js";
import { a as i } from "./chunk-6NZCS2TH.js";
import { V as l } from "./chunk-MBGQJ7I7.js";
import { i as n, u as p } from "./chunk-M2HFZX25.js";
import { B as s, C as t, s as u, x } from "./chunk-ZJQM76WU.js";
var z = Object.freeze({ Info: 1980 }),
  F = Object.freeze({ Info: 1990 }),
  U = 0,
  y = 1;
function Z(K) {
  let Q = {
    kind: K.u8(),
    id: K.i32(),
    head: K.u8(),
    name: K.str(),
    level: K.u16(),
    party: K.u8(),
    spouse: K.str(),
    total: K.f64(),
    rank: K.u16(),
    pact_LvNum: K.i32(),
    pact_SpouseNum: K.i32(),
    pact_PointNum: K.f64(),
    skillActNum: K.i32(),
    nact_RouShen: K.i32(),
    nact_DanTian: K.i32(),
    nact_JingMai: K.i32(),
    nact_AnQi: K.i32(),
    nact_GongJian: K.i32(),
    nact_DongXiao: K.i32(),
    nact_CangJingGe: K.i32(),
    equip_LvNum: K.i32(),
    equip_StarNum: K.i32(),
    equip_ShuXingNum: K.i32(),
    equip_HuShenFuNum: K.i32(),
    equip_EquipColorNum: K.i32(),
    equip_StongNum: K.f64(),
    equip_ZhanWenNum: K.i32(),
    equip_YuPei: K.i32(),
    mount_LvNum: K.i32(),
    mount_PinJiNum: K.i32(),
    mount_WuXingNum: K.i32(),
    mount_JieDuanNum: K.i32(),
    mount_SkillNum: K.i32(),
    mount_MengHuanDuNum: K.i32(),
    mount_PointNum: K.i32(),
    nact_XiangLongShiBaZhang: K.i32(),
    nact_DuGuJiuJian: K.i32(),
    nact_YiJinJing: K.i32(),
    shenbingArr: [],
    shenbingNum: 0,
    playerActNum: 0,
    basicsActNum: 0,
    equipActNum: 0,
    mountActNum: 0,
    WuxueActNum: 0,
    body: 0,
    look: [],
  };
  for (let a0 = K.u8(); a0 > 0 && !K.bad; a0--) {
    let a1 = { id: K.i32(), value: K.i32() };
    a1.id !== 0 && !K.bad && (Q.shenbingArr.push(a1), (Q.shenbingNum += a1.value));
  }
  Q.body = K.i32();
  for (let a2 = K.u8(); a2 > 0 && !K.bad; a2--) Q.look.push({ kind: K.u8(), avatar: K.i32() });
  Q.sets = [];
  for (let a3 = K.u8(); a3 > 0 && !K.bad; a3--) Q.sets.push(K.u8());
  if (((Q.slots = []), K.left > 0)) {
    for (let a4 = K.u8(); a4 > 0 && !K.bad; a4--) Q.slots.push(K.i32());
  }
  return (
    (Q.guild = K.left > 0 ? K.str() : ""),
    (Q.mountActNum =
      Q.mount_LvNum +
      Q.mount_JieDuanNum +
      Q.mount_MengHuanDuNum +
      Q.mount_PinJiNum +
      Q.mount_PointNum +
      Q.mount_SkillNum +
      Q.mount_WuXingNum),
    (Q.equipActNum =
      Q.equip_EquipColorNum +
      Q.equip_HuShenFuNum +
      Q.equip_LvNum +
      Q.equip_ShuXingNum +
      Q.equip_StarNum +
      Q.equip_StongNum +
      Q.equip_YuPei +
      Q.equip_ZhanWenNum),
    (Q.playerActNum = Q.pact_LvNum + Q.pact_PointNum + Q.pact_SpouseNum + Q.skillActNum),
    (Q.basicsActNum =
      Q.nact_RouShen +
      Q.nact_DanTian +
      Q.nact_JingMai +
      Q.nact_DongXiao +
      Q.nact_AnQi +
      Q.nact_GongJian +
      Q.nact_CangJingGe),
    (Q.WuxueActNum = Q.nact_XiangLongShiBaZhang + Q.nact_DuGuJiuJian + Q.nact_YiJinJing),
    Q
  );
}
var A = Object.freeze({
    bg: [u.UI, "ui.zhandouli.ui"],
    line: [u.UI, "ui.zhandouli.line"],
    star: [u.UI, "ui.char.attribute.star.0"],
  }),
  m = Object.freeze({
    title: "title",
    canvas: "canvas_btn",
    close: "closeButton",
    open: "bottomButton",
    fold: "upButton",
    tip: "backGroud",
  }),
  q = 577,
  J = 439,
  P = 34,
  M = 32,
  O = 35,
  G = 20,
  W = 173,
  I = 50,
  C = 388,
  D = 312;
function H(K, Q) {
  if (!Q) return M;
  let a0 = Math.max(K.left.length, K.right.length, 1);
  return O + 5 + a0 * G + 10;
}
var V = ["", "少林", "全真", "古墓", "桃花"],
  Y = "Phái: ",
  B = "Chưa vào bang";
function o(K, Q = "", a0 = "") {
  let a1 = document.createElement(K);
  return (Q && (a1.className = Q), a0 !== "" && (a1.textContent = a0), a1);
}
function a(K, Q, a0, a1, a2) {
  return (
    (K.style.left = Q + "px"),
    (K.style.top = a0 + "px"),
    a1 !== void 0 && (K.style.width = a1 + "px"),
    a2 !== void 0 && (K.style.height = a2 + "px"),
    K
  );
}
function b(K, Q) {
  return (Q.then((a0) => K.classList.toggle("has-art", a0)), K);
}
function R(K, Q, a0) {
  let [a1, a2] = A[Q];
  return b(K, x(K, a1, a2, a0));
}
function j(K, Q) {
  let a0 = (a1) => g[a1];
  return [
    {
      top: a0("人物战斗力："),
      value: K.playerActNum,
      left: [a0("等级加成：") + K.pact_LvNum, a0("配偶加成：") + K.pact_SpouseNum],
      right: [a0("潜能点加成：") + K.pact_PointNum, a0("武学层数：") + K.skillActNum],
    },
    {
      top: a0("基础战斗力："),
      value: K.basicsActNum,
      left: [
        a0("肉身加成：") + K.nact_RouShen,
        a0("丹田加成：") + K.nact_DanTian,
        a0("经脉加成：") + K.nact_JingMai,
      ],
      right: [
        a0("暗器加成：") + K.nact_AnQi,
        a0("弓箭加成：") + K.nact_GongJian,
        a0("洞箫加成：") + K.nact_DongXiao,
      ],
    },
    {
      top: a0("装备战斗力："),
      value: K.equipActNum,
      left: [
        a0("装备等级：") + K.equip_LvNum,
        a0("装备星级：") + K.equip_StarNum,
        a0("附加属性：") + K.equip_ShuXingNum,
        a0("护身符加成：") + K.equip_HuShenFuNum,
      ],
      right: [
        a0("装备颜色：") + K.equip_EquipColorNum,
        a0("宝石加成：") + K.equip_StongNum,
        a0("战纹加成：") + K.equip_ZhanWenNum,
        a0("玉佩加成：") + K.equip_YuPei,
      ],
    },
    {
      top: a0("坐骑战斗力："),
      value: K.mountActNum,
      left: [
        a0("坐骑等级：") + K.mount_LvNum,
        a0("坐骑品级：") + K.mount_PinJiNum,
        a0("坐骑悟性：") + K.mount_WuXingNum,
        a0("坐骑阶段：") + K.mount_JieDuanNum,
      ],
      right: [
        a0("坐骑技能：") + K.mount_SkillNum,
        a0("梦幻度：") + K.mount_MengHuanDuNum,
        a0("潜能点：") + K.mount_PointNum,
      ],
    },
    {
      top: a0("武学战斗力："),
      value: K.WuxueActNum,
      left: [
        a0("降龙十八掌加成：") + K.nact_XiangLongShiBaZhang,
        a0("独孤九剑加成：") + K.nact_DuGuJiuJian,
        a0("易筋经：") + K.nact_YiJinJing,
      ],
      right: [],
    },
    {
      top: a0("神兵战斗力") + "：",
      value: K.shenbingNum,
      left: K.shenbingArr.map((a1) => Q(a1.id) + "：     " + a1.value),
      right: [],
    },
  ];
}
var X = class {
  constructor(K, Q) {
    ((this.env = Q), (this.info = null), (this.opened = 0), this.build(K));
  }
  ["build"](K) {
    let Q = (this.root = o("div", "pw-window hidden"));
    ((Q.style.width = q + "px"),
      (Q.style.height = J + "px"),
      (this.bar = b(o("div", "pw-title"), Promise.resolve(!1))),
      t(this.bar, m.title, { mode: "slice" }).then((a6) =>
        this.bar.classList.toggle("has-art", a6),
      ),
      this.bar.append(o("span", "t-title pw-title-text", g["战斗力评定"])));
    let a0 = o("button", "pw-close", "Đóng");
    ((a0.type = "button"),
      a0.addEventListener("click", () => {
        (a0.blur(), this.close());
      }),
      b(a0, s(a0, m.close)),
      this.bar.append(a0));
    let a1 = (this.canvas = o("div", "pw-canvas"));
    (t(a1, m.canvas, { mode: "slice" }).then((a6) => a1.classList.toggle("has-art", a6)),
      a(a1, 0, P - 1, q, J - P + 1),
      a1.append(a(R(o("div", "pw-abs pw-bg"), "bg", { mode: "background" }), 10, 0)),
      (this.figure = new e()));
    let a2 = o("div", "pw-abs pw-figure");
    (a2.append(this.figure.node),
      a1.append(a2),
      (this.star = new h(K)),
      a1.append(a(this.star.node, 120, 175)),
      (this.head = a(o("div", "pw-abs pw-head"), 60, 20, 60, 60)),
      a1.append(this.head));
    let a3 = (a6, a7, a8) => a1.append(a(o("div", "pw-abs pw-text pw-info", g[a6]), a7, a8)),
      a4 = (a6, a7, a8) => {
        let a9 = a(o("div", "pw-abs pw-text pw-info"), a6, a7, a8);
        return (a1.append(a9), a9);
      };
    (a3("姓名：", 25, 90),
      (this.nameText = a4(60, 90, 150)),
      a3("等级：", 25, 105),
      (this.levelText = a4(60, 105, 100)),
      a1.append(a(o("div", "pw-abs pw-text pw-info", Y), 25, 120)),
      (this.partyText = a4(60, 120, 150)),
      a3("帮派：", 25, 135),
      (this.guildText = a4(60, 135, 150)),
      a3("配偶：", 25, 150),
      (this.spouseText = a4(75, 150, 150)));
    let a5 = a(o("div", "pw-abs pw-sum"), 190, 20, 375);
    ((this.totalText = o("div", "pw-text pw-total")),
      (this.rankLabel = o("div", "pw-text pw-rank pw-rank-label", g["战力排名："])),
      (this.rankText = o("div", "pw-text pw-rank")),
      a5.append(
        o("div", "pw-text pw-total-label", g["综合战力评定："]),
        this.totalText,
        this.rankLabel,
        this.rankText,
      ),
      a1.append(a5),
      (this.sectionsView = a(o("div", "pw-abs pw-sections-view"), W, I, C, D)),
      (this.sections = o("div", "pw-sections")),
      this.sectionsView.append(this.sections),
      a1.append(this.sectionsView),
      (this.scroll = new l({
        parent: a1,
        viewport: this.sectionsView,
        content: this.sections,
        x: W + C,
        y: I,
        height: D,
      })),
      (this.tip = o("div", "pw-tip t-tip hidden", g["点击展开，战斗力加成项"])),
      t(this.tip, m.tip, { mode: "slice" }).then((a6) => this.tip.classList.toggle("has-art", a6)),
      Q.append(a1, this.bar),
      K.append(Q, this.tip),
      Q.addEventListener("pointerdown", () => n(Q)),
      this.enableDrag());
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["open"]() {
    (this.root.classList.remove("hidden"), n(this.root));
  }
  ["close"]() {
    this.visible &&
      (this.root.classList.add("hidden"),
      this.hideTip(),
      this.star.hide(),
      this.env.onClose && this.env.onClose());
  }
  ["enableDrag"]() {
    let K = null;
    (this.bar.addEventListener("pointerdown", (a0) => {
      a0.button !== 0 ||
        (a0.target && a0.target.tagName === "BUTTON") ||
        ((K = { x: a0.clientX - this.root.offsetLeft, y: a0.clientY - this.root.offsetTop }),
        this.bar.setPointerCapture(a0.pointerId));
    }),
      this.bar.addEventListener("pointermove", (a0) => {
        K &&
          ((this.root.style.left = Math.max(0, a0.clientX - K.x) + "px"),
          (this.root.style.top = Math.max(0, a0.clientY - K.y) + "px"));
      }));
    let Q = () => {
      K = null;
    };
    (this.bar.addEventListener("pointerup", Q), this.bar.addEventListener("pointercancel", Q));
  }
  ["setInfo"](K) {
    ((this.info = K),
      (this.opened = 0),
      (this.nameText.textContent = K.name),
      (this.levelText.textContent = String(K.level)),
      (this.partyText.textContent = g[V[K.party] || ""] || ""),
      (this.guildText.textContent = K.guild || B),
      (this.spouseText.textContent = K.spouse),
      (this.totalText.textContent = String(K.total)),
      (this.rankText.textContent = String(K.rank)));
    let Q = K.kind === y;
    (this.rankLabel.classList.toggle("hidden", Q),
      this.rankText.classList.toggle("hidden", Q),
      (this.head.style.backgroundImage = K.head > 0 ? 'url("' + i(K.head) + "\x22)" : ""),
      this.star.set(K.sets || []),
      this.figure.set("mid" + K.body, K.look),
      this.render());
  }
  ["refreshNames"]() {
    this.visible && this.info && this.render(!0);
  }
  ["toggle"](K) {
    (this.hideTip(), (this.opened = this.opened === K ? -1 : K), this.render(!0));
  }
  ["render"](K = !1) {
    let Q = j(this.info, this.env.itemName);
    this.sections.textContent = "";
    let a0 = 0;
    (Q.forEach((a1, a2) => {
      let a3 = a2 === this.opened,
        a4 = a(o("div", "pw-abs pw-section"), 0, a0);
      ((a4.style.height = H(a1, a3) + "px"),
        (a0 += H(a1, a3)),
        a4.append(a(o("div", "pw-abs pw-text pw-sec-name", a1.top), 20, 5, 226)),
        a4.append(
          a(o("div", "pw-abs pw-text pw-sec-value", String(Math.trunc(a1.value))), 250, 5, 80),
        ));
      let a5 = a(R(o("button", "pw-abs pw-line"), "line", { mode: "background" }), 0, 2);
      a5.type = "button";
      let a6 = a(o("button", "pw-abs pw-arrow", a3 ? "Gập" : "Mở"), 365, 7, 19, 18);
      ((a6.type = "button"), b(a6, s(a6, a3 ? m.fold : m.open)));
      for (let a7 of [a5, a6])
        (a7.addEventListener("click", () => {
          (a7.blur(), this.toggle(a2));
        }),
          a7.addEventListener("pointerenter", (a8) => this.showTip(a8)),
          a7.addEventListener("pointerleave", () => this.hideTip()));
      if ((a5.addEventListener("pointermove", (a8) => this.moveTip(a8)), a4.append(a5, a6), a3)) {
        let a8 = Math.max(a1.left.length, a1.right.length, 1) * G,
          a9 = a(o("div", "pw-abs pw-detail"), 0, O);
        (a9.append(a(o("div", "pw-abs pw-text pw-lines", a1.left.join("\x0a")), 30, 5, 200, a8)),
          a9.append(a(o("div", "pw-abs pw-text pw-lines", a1.right.join("\x0a")), 230, 5, 158, a8)),
          a4.append(a9));
      }
      this.sections.append(a4);
    }),
      (this.sections.style.height = a0 + "px"),
      this.scroll.update(a0, K));
  }
  ["showTip"](K) {
    K.pointerType !== "touch" && (this.tip.classList.remove("hidden"), this.moveTip(K));
  }
  ["moveTip"](K) {
    this.tip.classList.contains("hidden") ||
      ((this.tip.style.left = K.clientX + 15 + "px"),
      (this.tip.style.top = K.clientY + 12 + "px"),
      p(this.tip));
  }
  ["hideTip"]() {
    this.tip.classList.add("hidden");
  }
};
export { z as a, F as b, U as c, y as d, Z as e, Y as f, B as g, j as h, X as i };
