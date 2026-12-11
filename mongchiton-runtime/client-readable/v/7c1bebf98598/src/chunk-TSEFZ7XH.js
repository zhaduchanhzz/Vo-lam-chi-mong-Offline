import { b as c, d } from "./chunk-TKLMSBFT.js";
import { a as e, b as g, c as h, d as i, f as k, g as l, h as m } from "./chunk-66XOTRMY.js";
import { a as n, b as o, c as p } from "./chunk-RISS3N4M.js";
import { a as r } from "./chunk-5MABBOYB.js";
import { a as s, e as t } from "./chunk-SJH4PNTV.js";
import { a as u, b as v, d as w, e as y } from "./chunk-WMJD3VX7.js";
import { a as A, b as B, c as C, d as E, e as L, f as O } from "./chunk-SSHGDYFI.js";
import { a as Z, k as a0, l as a1 } from "./chunk-D2HUG73V.js";
import { a as a2 } from "./chunk-TP7LR553.js";
import { a as a3 } from "./chunk-RMEIXAO2.js";
import { a as a4, d as a5 } from "./chunk-E7IVD3HZ.js";
import { a as a6, b as a7, d as a8 } from "./chunk-5KNA3AGO.js";
import { a as a9, e as aa, f as ab } from "./chunk-6FNWBOG3.js";
import { k as ac, l as ad, m as ae } from "./chunk-JDZN5XQZ.js";
import { P as af, b as ag } from "./chunk-NS4DOI7Q.js";
import { a as ah } from "./chunk-PZ4QCT6Y.js";
import { f as ai } from "./chunk-HROAJWRT.js";
import { I as aj, t as ak } from "./chunk-IHQ6HGSG.js";
import { i as al } from "./chunk-M2HFZX25.js";
var _ = Object.freeze({
    加为好友: "Thêm bạn",
    发送私聊信息: "Gửi tin chat mật",
    展开更多操作: "Mở nhiều thao tác",
    帮邀: "Mời",
    赠花: "Tặng hoa",
    求婚: "Cầu hôn",
    看摊: "Xem hàng",
    双修: "Song tu",
    疗伤: "Trị liệu",
    成就对比: "Thành tựu",
    "MainUI_MainUIMediator#同性之间暂时不能求婚": "Cùng giới không thể cầu hôn",
  }),
  T = Object.freeze({
    人物属性: "Thuộc tính",
    基础: "Cơ bản",
    查看: "Xem tin",
    查看信息: "Xem tin",
    "攻\u3000\u3000击": "Tấn công",
    "防\u3000\u3000御": "Phòng thủ",
    "暴\u3000\u3000击": "Bạo kích",
    "闪\u3000\u3000避": "Né tránh",
    攻击速度: "Tốc độ đánh",
    移动速度: "Tốc độ chạy",
    生命上限: "Sinh lực",
    内力上限: "Nội lực",
    体力上限: "Thể lực",
    等级在60级以上的玩家将拥有更多战斗属性:
      "Người chơi trên cấp 60 sẽ có thêm nhiều thuộc tính chiến đấu",
    无: "(không)",
    少林派: "Thiếu Lâm",
    全真教: "Toàn Chân",
    古墓派: "Cổ Mộ",
    桃花岛: "Đào Hoa",
    白驼山: "Bạch Đà",
    明教: "Minh Giáo",
    "很抱歉，不能查看自己": "Không thể xem chính mình",
    角色: "Nhân vật",
    功法: "Công pháp",
    兵器: "Binh khí",
    "很抱歉，未开启功能": "Tính năng hiện chưa mở",
    "很抱歉，只有14级以上玩家才可以获得暗器":
      "Người chơi cấp 14 trở lên mới có thể nhận được Ám Khí",
    坐骑: "Thú cưỡi",
    "OtherPlayerAttributeCanvas#其他玩家基本属性标题":
      "<textformat leading='0'>Tên:                                          Cấp:                                    Phái:<br>Bang:                               Phối ngẫu:                          Thành tựu:<br>Kinh nghiệm:                                    Chân khí:",
    "OtherPlayerAttributeCanvas#生命内力体力":
      "<textformat leading='2'>SL<br>NL<br>TL</textformat>",
    "OtherPlayerAttributeCanvas#武功境界经脉进度":
      "<textformat leading='10'>Võ học<br>Kinh mạch<br><u><a href='event:'>Thành tựu</a></u></textformat>",
    "OtherPlayerAttributeCanvas#密聊": "Tán     gẫu",
    "OtherPlayerAttributeCanvas#交易": "Giao  dịch ",
    "OtherPlayerAttributeCanvas#加友": "Thêm  bạn ",
    "OtherPlayerAttributeCanvas#组队": "Tổ      Đội",
    "OtherPlayerAttributeCanvas#崇拜一下": "Ấn    thích ",
    "OtherPlayerAttributeCanvas#鄙视一下": "Ấn   Ghét",
  }),
  qt = 30000,
  Ot = ["char", "kungfu", "weapon"],
  Kt = { char: "角色", kungfu: "功法", weapon: "兵器" },
  X = class {
    constructor(am, an) {
      ((this.body = am),
        (this.opt = an),
        (this.now = an.now || (() => Date.now())),
        (this.info = null),
        (this.tab = "char"),
        (this.active = null),
        (this.items = new Map()),
        (this.got = new Map()));
      let ao = a6("div", "lk-tabs");
      this.tabButtons = {};
      for (let ap of Ot) {
        let aq = a7("lk-tab", T[Kt[ap]], "", () => this.selectTab(ap));
        ((this.tabButtons[ap] = aq), ao.appendChild(aq));
      }
      (am.appendChild(ao), (this.menus = { char: an.charMenu }));
      for (let ar of ["kungfu", "weapon"]) {
        let as = a6("div", "cp-menu lk-menu hidden");
        ((this.menus[ar] = as), am.appendChild(as));
      }
      this.sync();
    }
    ["visible"](am) {
      let an = this.info;
      return !!an && ((an.pages >>> am.page) & 1) === 1 && an.level >= am.level;
    }
    ["permitted"](am) {
      let an = this.info;
      return !!an && ((an.pages >>> am.page) & 1) === 1;
    }
    ["item"](am) {
      let an = this.items.get(am.key);
      return (
        an ||
          ((an = {
            button: a7("cp-menu-btn lk-page-btn", am.label, "", () => this.select(am)),
            view: null,
            wrap: null,
          }),
          this.items.set(am.key, an)),
        an
      );
    }
    ["view"](am) {
      let an = this.item(am);
      if (!an.view) {
        an.view = am.create({ ask: (ap) => this.ask(am, ap, !0) });
        let ao = am.host ? a6("div", am.host + " lk-host") : an.view.root;
        (ao !== an.view.root && ao.appendChild(an.view.root),
          (an.wrap = ao),
          a8(an.view.root, !0),
          an.view.root.classList.add("lk-wait"),
          this.body.appendChild(ao));
      }
      return an.view;
    }
    ["sync"]() {
      let am = c(),
        an = { char: 0, kungfu: 0, weapon: 0 },
        ao = !1;
      for (let ap of am) {
        let aq = this.item(ap),
          ar = this.menus[ap.tab];
        if (!ar) continue;
        ap.tab === "char" ? ar.insertBefore(aq.button, this.opt.tail) : ar.appendChild(aq.button);
        let as = this.visible(ap);
        (a8(aq.button, !as),
          as && an[ap.tab]++,
          ap.tab === "kungfu" && this.permitted(ap) && (ao = !0));
      }
      (a8(this.tabButtons.kungfu, !ao),
        this.active && !this.visible(this.active) && this.select(null),
        this.tab === "kungfu" && !ao && this.selectTab("char"),
        this.paintTabs());
    }
    ["paintTabs"]() {
      for (let am of Ot)
        (this.tabButtons[am].classList.toggle("is-down", am === this.tab),
          a8(this.menus[am], am !== this.tab));
    }
    ["selectTab"](am) {
      if (am === "char") {
        ((this.tab = "char"), this.paintTabs(), this.select(null));
        return;
      }
      let an = c().find((ao) => ao.tab === am && this.visible(ao));
      if (!an) {
        this.belowLevel(am);
        return;
      }
      ((this.tab = am), this.paintTabs(), this.select(an));
    }
    ["belowLevel"](am) {
      let an = c().find((ao) => ao.tab === am && this.permitted(ao));
      an
        ? an.low
          ? this.opt.notice(an.low)
          : this.info && this.opt.ask(an, an.arg ? an.arg() : 0)
        : this.opt.notice(T["很抱歉，未开启功能"]);
    }
    ["select"](am) {
      if (am && !this.visible(am)) return;
      let an = this.active;
      if (an && an !== am) {
        let aq = this.items.get(an.key);
        aq && aq.view && (a8(aq.view.root, !0), aq.view.setActive && aq.view.setActive(!1));
      }
      ((this.active = am),
        a8(this.opt.basePage, !!am),
        this.opt.baseBtn.classList.toggle("is-down", !am));
      for (let [ar, as] of this.items) as.button.classList.toggle("is-down", !!am && ar === am.key);
      if (!am) {
        this.tab !== "char" && ((this.tab = "char"), this.paintTabs());
        return;
      }
      am.tab !== this.tab && ((this.tab = am.tab), this.paintTabs());
      let ao = this.view(am);
      (a8(ao.root, !1), ao.setActive && ao.setActive(!0));
      let ap = this.got.get(am.key);
      (!ap || !this.info || ap.id !== this.info.id || this.now() - ap.at > qt) &&
        this.ask(am, am.arg ? am.arg() : 0, !1);
    }
    ["ask"](am, an, ao) {
      this.info &&
        (ao || this.got.set(am.key, { id: this.info.id, at: this.now() }), this.opt.ask(am, an));
    }
    ["deliver"](am, an, ao) {
      let ap = c().find((ar) => ar.key === am);
      if (!ap || !this.info || an !== this.info.id) return !1;
      this.got.set(am, { id: an, at: this.now() });
      let aq = this.view(ap);
      return (aq.show(ao, this.info), aq.root.classList.remove("lk-wait"), !0);
    }
    ["refused"](am) {
      let an = this.active,
        ao = an && this.items.get(an.key);
      an &&
        an.denied === am &&
        ao &&
        ao.view &&
        ao.view.root.classList.contains("lk-wait") &&
        this.select(null);
    }
    ["setInfo"](am) {
      ((!this.info || this.info.id !== am.id) && this.reset(), (this.info = am), this.sync());
    }
    ["reset"]() {
      this.got.clear();
      for (let am of this.items.values())
        am.view && (am.view.clear(), am.view.root.classList.add("lk-wait"));
    }
    ["close"]() {
      (this.select(null), (this.tab = "char"), this.paintTabs(), this.reset(), (this.info = null));
    }
  },
  Gt = 120,
  Ht = ["无", "少林派", "全真教", "古墓派", "桃花岛", "白驼山", "明教"],
  z = (am) => T["OtherPlayerAttributeCanvas#" + am];
function Ft(am) {
  return am > 99999999 ? Math.trunc(am / 100000000) + "TT" : String(am);
}
var Q = class {
  constructor(am, an, ao, ap) {
    ((this.items = an),
      (this.tip = ao),
      (this.act = ap),
      (this.info = null),
      (this.root = a6("div", "cp-window lk-win hidden")));
    let aq = a6("div", "cp-title cp-skin lk-title");
    (aq.appendChild(a6("span", "cp-title-text", T["人物属性"])),
      aq.appendChild(a7("cp-close", "", "", () => this.close())),
      this.root.appendChild(aq),
      this.enableDrag(aq));
    let ar = a6("div", "cp-body cp-skin");
    ar.appendChild(a6("div", "cp-menu-bar"));
    let as = a6("div", "cp-menu"),
      at = a7("cp-menu-btn is-down", T["基础"], "", () => this.tabs.select(null)),
      au = a7(
        "cp-menu-btn lk-power-btn",
        a4["查看战斗力"],
        "",
        () => this.act.onPower && this.act.onPower(),
      ),
      av = a7(
        "cp-menu-btn lk-compare-btn",
        "So sánh",
        "",
        () => this.act.onCompare && this.act.onCompare(),
      );
    (as.append(at, au, av),
      ar.appendChild(as),
      (this.awayNote = a6("div", "lk-away hidden")),
      ar.appendChild(this.awayNote));
    let aw = a6("div", "cp-page lk-page");
    ((this.page = aw),
      (this.flag = new n(aw)),
      this.buildBars(aw),
      this.buildHeader(aw),
      (this.figure = new a3()),
      aw.appendChild(this.figure.node),
      this.buildEquip(aw),
      this.buildCombat(aw),
      this.buildProgress(aw),
      this.buildButtons(aw),
      (this.star = new a5(am)),
      this.star.node.classList.add("cp-star"),
      aw.appendChild(this.star.node),
      (this.detail = new t(am)),
      (this.other = new p(aw, ao, { onShop: () => {}, onDetail: () => this.detail.toggle() })),
      (this.otherButton = this.other.makeButton(
        "lk-other-btn",
        () => o,
        (ay) => this.act.onNotice && this.act.onNotice(ay),
      )),
      aw.appendChild(this.otherButton));
    let ax = this.other.root.querySelector(".cp-other-shop");
    (ax && (ax.disabled = !0),
      ar.appendChild(aw),
      (this.tabs = new X(ar, {
        basePage: aw,
        baseBtn: at,
        charMenu: as,
        tail: au,
        ask: (ay, az) => this.act.onAsk && this.act.onAsk(ay, az),
        notice: (ay) => this.act.onNotice && this.act.onNotice(ay),
      })),
      this.root.appendChild(ar),
      this.root.addEventListener("pointerdown", () => al(this.root)),
      am.appendChild(this.root));
  }
  ["field"](am, an, ao, ap) {
    let aq = a6("div", "cp-tf " + an);
    return ((aq.style.left = ao + "px"), (aq.style.top = ap + "px"), am.appendChild(aq), aq);
  }
  ["enableDrag"](am) {
    let an = !1,
      ao = 0,
      ap = 0;
    (am.addEventListener("pointerdown", (ar) => {
      if (ar.button !== 0 || (ar.target && ar.target.tagName === "BUTTON")) return;
      let as = this.root.getBoundingClientRect();
      ((an = !0),
        (ao = ar.clientX - as.left),
        (ap = ar.clientY - as.top),
        am.setPointerCapture(ar.pointerId));
    }),
      am.addEventListener("pointermove", (ar) => {
        if (!an) return;
        let as = this.root.getBoundingClientRect(),
          at = Math.min(Math.max(ar.clientX - ao, 0), Math.max(0, window.innerWidth - as.width)),
          au = Math.min(Math.max(ar.clientY - ap, 0), Math.max(0, window.innerHeight - 40));
        ((this.root.style.left = at + "px"), (this.root.style.top = au + "px"));
      }));
    let aq = (ar) => {
      an && ((an = !1), am.releasePointerCapture(ar.pointerId));
    };
    (am.addEventListener("pointerup", aq), am.addEventListener("pointercancel", aq));
  }
  ["buildHeader"](am) {
    let an = aa(z("其他玩家基本属性标题"), a9.BLUE20).lines.map((aB) =>
        aB
          .map((aC) => aC.t)
          .join("")
          .split(/\s{2,}/)
          .map((aC) => aC.trim())
          .filter(Boolean),
      ),
      ao = a6("div", "cp-tf lk-head");
    ((ao.style.left = "20px"), (ao.style.top = "4px"));
    let ap = (aB, aC) => a6("span", "lk-hl " + aC, aB || ""),
      aq = (aB) => a6("span", "lk-hv " + aB),
      ar = (aB) => {
        let aC = a6("div", "lk-hrow"),
          aD = a6("div", "lk-hab"),
          aE = a6("div", "lk-hc lk-hc-a"),
          aF = a6("div", "lk-hc lk-hc-b"),
          aG = [aq("lk-hv1"), aq("lk-hv2"), aq("lk-hv3")];
        return (
          aE.append(ap(aB[0], "lk-hl1"), aG[0], ap(aB[1], "lk-hl2")),
          aF.append(aG[1], ap(aB[2], "lk-hl3")),
          aD.append(aE, aF),
          aC.append(aD, aG[2]),
          ao.appendChild(aC),
          aG
        );
      },
      [as, at, au] = [an[0] || [], an[1] || [], an[2] || []];
    (([this.nameValue, this.levelValue, this.partyValue] = ar(as)),
      ([this.guildValue, this.spouseValue, this.achieveValue] = ar(at)),
      this.nameValue.classList.add("cp-name"));
    let av = a6("div", "lk-hrow lk-hrow-bar"),
      aw = () => {
        let aB = a6("div", "lk-hbar");
        aB.appendChild(a6("div", "cp-bar-bg"));
        let aC = new O(L, 99, 5, { percent: !0 });
        return (aB.appendChild(aC.root), [aB, aC]);
      },
      [ax, ay] = aw(),
      [az, aA] = aw();
    ((this.expBar = ay),
      (this.qiBar = aA),
      av.append(ap(au[0], "lk-hl1 lk-hc-exp"), ax, ap(au[1], "lk-hl3 lk-hc-qi"), az),
      ao.appendChild(av),
      am.appendChild(ao));
  }
  ["buildBars"](am) {
    let an = a6("div", "cp-bars");
    for (let ao = 0; ao < 3; ao++)
      an.appendChild(a6("div", "cp-bar-bg cp-bar-bg-wide cp-bar-bg" + ao));
    ((this.hpBar = new O(A, 156, 7)),
      (this.mpBar = new O(B, 156, 7)),
      (this.ppBar = new O(E, 156, 7)),
      [this.hpBar, this.mpBar, this.ppBar].forEach((ap, aq) => {
        ((ap.root.style.left = "6px"),
          (ap.root.style.top = 3 + 15 * aq + "px"),
          an.appendChild(ap.root));
      }),
      ab(this.field(an, "cp-hp-title", -30, -5), aa(z("生命内力体力"), a9.BLUE20)),
      am.appendChild(an));
  }
  ["buildEquip"](am) {
    let an = a6("div", "lk-equip");
    ((this.slotViews = new Map()), (this.worn = new Map()));
    for (let ap of Object.keys(a2)) {
      let aq = Number(ap),
        ar = ac("it-eslot lk-eslot");
      ((ar.slot = aq),
        (ar.root.style.left = a2[aq][0] + "px"),
        (ar.root.style.top = a2[aq][1] + "px"),
        this.bindTip(ar),
        an.appendChild(ar.root),
        this.slotViews.set(aq, ar));
    }
    am.appendChild(an);
    let ao = ac("it-eslot lk-jade");
    ((ao.slot = k), this.bindTip(ao), am.appendChild(ao.root), this.slotViews.set(k, ao));
  }
  ["bindTip"](am) {
    let an = this.items;
    if (!an) return;
    let ao = am.root;
    (ao.addEventListener("pointerenter", (ap) => {
      let aq = this.worn.get(am.slot);
      aq &&
        an.tooltip.show(
          aq.id,
          () => an.describe(this.worn.get(am.slot) || aq, "other", this.info ? this.info.name : ""),
          ap.clientX,
          ap.clientY,
          { anchor: ao },
        );
    }),
      ao.addEventListener("pointermove", (ap) => an.tooltip.move(ap.clientX, ap.clientY)),
      ao.addEventListener("pointerleave", () => {
        an.tooltip.anchor === ao && an.tooltip.hide();
      }),
      ao.addEventListener("dragstart", (ap) => ap.preventDefault()));
  }
  ["buildCombat"](am) {
    am.appendChild(a6("div", "cp-fight-title"));
    let an =
      "<textformat leading='5'>" +
      ["攻　　击", "防　　御", "暴　　击", "闪　　避"].map((ao) => T[ao]).join("<br>") +
      "<br><font color='" +
      a9.GREEN +
      "\x27>" +
      T["攻击速度"] +
      "<br>" +
      T["移动速度"] +
      "</font></textformat>";
    (ab(this.field(am, "lk-skill-title", 253, 82), aa(an, a9.ORANGE)),
      (this.skillValue = this.field(am, "cp-skill-value", 323, 82)),
      this.tip.attach(this.skillValue, "follow", () => this.skillTip()));
  }
  ["buildProgress"](am) {
    let an = this.field(am, "lk-progress-title", 230, 207);
    ab(an, aa(z("武功境界经脉进度"), a9.ORANGE));
    for (let ao of Array.from(an.children))
      for (let ap of Array.from(ao.children))
        ap.style.textDecoration === "underline" &&
          (ap.classList.add("lk-link"), ap.addEventListener("click", () => this.act.onAchieve()));
    ((this.kungfuBar = new O(L, 100, 5)),
      (this.meridianBar = new O(L, 100, 5)),
      (this.achieveBar = new O(L, 100, 5)),
      [
        [this.kungfuBar, 215],
        [this.meridianBar, 240],
        [this.achieveBar, 266],
      ].forEach(([aq, ar]) => {
        ((aq.root.style.left = "290px"), (aq.root.style.top = ar + "px"), am.appendChild(aq.root));
      }));
  }
  ["buildButtons"](am) {
    let an = this.act,
      ao = (ap, aq, ar) => am.appendChild(a7("cp-btn2 " + ap, z(aq), "", ar));
    (ao("lk-btn-chat", "密聊", () => an.onChat()),
      ao("lk-btn-trade", "交易", () => an.onTrade()),
      ao("lk-btn-friend", "加友", () => an.onFriend()),
      ao("lk-btn-team", "组队", () => an.onTeam()),
      ao("lk-btn-like", "崇拜一下", () => an.onLike()),
      ao("lk-btn-dislike", "鄙视一下", () => an.onDislike()));
  }
  ["skillTip"]() {
    let am = this.info;
    if (!am) return null;
    let an = [
      ["生命上限", am.maxHp],
      ["内力上限", am.mpMax],
      ["体力上限", am.ppMax],
      ["攻　　击", am.atk],
      ["防　　御", am.def],
      ["暴　　击", am.crit],
      ["闪　　避", am.dodge],
      ["攻击速度", am.attackSpeed],
      ["移动速度", am.moveSpeed],
    ];
    return aa(an.map(([ao, ap]) => T[ao] + "：" + ap).join("<br>"));
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["open"]() {
    (this.tabs.close(), this.clear(), a8(this.root, !1), al(this.root));
  }
  ["close"]() {
    this.visible &&
      (this.other.hideNow(),
      this.detail.close(),
      this.tip.hide(),
      this.items && this.items.tooltip.hide(),
      a8(this.root, !0),
      this.tabs.close(),
      this.act.onClose());
  }
  ["clear"]() {
    ((this.info = null), this.worn.clear());
    for (let am of [
      this.nameValue,
      this.guildValue,
      this.levelValue,
      this.spouseValue,
      this.partyValue,
      this.achieveValue,
      this.skillValue,
    ])
      am.textContent = "";
    for (let an of [
      this.expBar,
      this.qiBar,
      this.hpBar,
      this.mpBar,
      this.ppBar,
      this.kungfuBar,
      this.meridianBar,
      this.achieveBar,
    ])
      an.setValue(0, 0);
    (this.figure.clear(),
      this.flag.set(0),
      (this.awayNote.textContent = ""),
      a8(this.awayNote, !0),
      this.renderEquip(),
      this.other.hideNow(),
      this.other.setValues(0),
      this.other.setFight([0, 0, 0, 0, 0, 0, 0, 0]),
      this.setDetail([]));
  }
  ["setDetail"](am) {
    (this.other.setDetail(am), this.detail.set(am));
  }
  ["setInfo"](am) {
    ((this.info = am), this.worn.clear());
    for (let an of am.items) this.worn.set(an.slot, an);
    (this.star.set(am.sets || []), this.render(), this.tabs.setInfo(am));
  }
  ["renderEquip"]() {
    let am = [];
    for (let [an, ao] of this.slotViews) {
      let ap = this.worn.get(an) || null,
        aq = ap && this.items ? this.items.def(ap.id) : void 0;
      (ap && this.items && !aq && am.push(ap.id),
        ad(ao, aq, ap, { mark: !1 }),
        ae(ao, ap),
        (ao.root.draggable = !1),
        an === k && a8(ao.root, !ap));
    }
    am.length > 0 && typeof this.items.askDefs == "function" && this.items.askDefs(am);
  }
  ["render"]() {
    let am = this.info;
    if (!am) return;
    ((this.nameValue.textContent = am.name),
      (this.guildValue.textContent = am.guild),
      (this.levelValue.textContent = String(am.level)),
      (this.spouseValue.textContent = am.spouse),
      (this.partyValue.textContent = T[Ht[am.party]] || ""),
      (this.achieveValue.textContent = String(am.achieve)),
      this.flag.set(am.flag),
      am.level === Gt
        ? (this.expBar.setType(C), this.expBar.setValue(0, 0))
        : (this.expBar.setType(L), this.expBar.setValue(am.exp, am.expNeed)),
      this.qiBar.setValue(am.qi, am.qiMax),
      this.hpBar.setValue(Math.floor(am.hp), Math.floor(am.maxHp)),
      this.mpBar.setValue(Math.floor(am.mp), Math.floor(am.mpMax)),
      this.ppBar.setValue(Math.floor(am.pp), Math.floor(am.ppMax)));
    let an = [am.atk, am.def, am.crit, am.dodge, am.attackSpeed, am.moveSpeed];
    (ab(this.skillValue, {
      lines: an.map((ao, ap) => [{ t: Ft(ao), c: ap >= 4 ? a9.GREEN : a9.WHITE }]),
      leading: 5,
    }),
      this.kungfuBar.setValue(am.kungfu, am.kungfuMax),
      this.meridianBar.setValue(am.meridian, am.meridianMax),
      this.achieveBar.setValue(am.achieve, am.achieveMax),
      this.other.setValues(am.prestige),
      this.renderEquip(),
      this.figure.set("mid" + am.body, am.look),
      this.renderAway(am));
  }
  ["renderAway"](am) {
    let an = Yt(am.away, am.seen),
      ao = am.seen > 0 && an.length > 2 ? 2 : 0;
    (this.awayNote.replaceChildren(
      ...an.map((ap, aq) => a6("div", aq >= an.length - ao ? "lk-away-time" : "lk-away-head", ap)),
    ),
      a8(this.awayNote, an.length === 0));
  }
};
function Yt(am, an) {
  if (am !== l.Offline && am !== l.Xserver) return [];
  let ao = am === l.Xserver ? ["Đang ở", "Liên Server"] : ["Đang offline"],
    ap = new Date(an);
  if (an > 0 && !Number.isNaN(ap.getTime())) {
    let aq = (ar) => String(ar).padStart(2, "0");
    ao.push(
      "lần cuối lúc",
      aq(ap.getHours()) + ":" + aq(ap.getMinutes()),
      aq(ap.getDate()) + "/" + aq(ap.getMonth() + 1) + "/" + ap.getFullYear(),
    );
  }
  return ao;
}
var It = 550,
  Ut = 250;
function G(am) {
  return String(am).replace(/^\[[^\]]*\]/, "");
}
r({
  name: "look",
  init(am) {
    let { bus: an, socket: ao } = am;
    (am.addStyle("css/look.css"),
      (aj[g.Player] = "C.LookPlayer"),
      (aj[i.Player] = "S.LookPlayer"),
      (aj[g.Page] = "C.LookPage"),
      (aj[i.Page] = "S.LookPage"));
    let ap = () => (am.game.self ? am.game.self.id : 0),
      aq = (aO) => an.emit("notice", { type: 1, text: aO }),
      ar = 0,
      as = 0,
      au = 0,
      av = [],
      aw = new Set(),
      ax = new Map(),
      ay = new e(am.ui),
      az = () => (aA.info && aA.info.id === ar ? aA.info : null),
      aA = new Q(am.ui, am.game.items || null, ay, {
        onChat: () => az() && an.emit("social:whisper", { name: G(az().name) }),
        onTrade: () => az() && an.emit("trade:request", { id: ar }),
        onFriend: () => az() && ao.send(ag, (aO) => aO.u8(af).str(G(az().name))),
        onTeam: () => az() && ao.send(421, (aO) => aO.u8(0).i32(ar)),
        onLike: () => az() && ao.send(Z.Vote, (aO) => aO.i32(ar).u8(a1)),
        onDislike: () => az() && ao.send(Z.Vote, (aO) => aO.i32(ar).u8(a0)),
        onAchieve: () => {
          if (!az()) return;
          let aO = { id: ar, name: az().name, handled: !1 };
          (an.emit("achieve:compare", aO), aO.handled || aq("Hệ thống chưa hỗ trợ tính năng này!"));
        },
        onPower: () => az() && an.emit("power:open", { id: ar, rank: !0 }),
        onCompare: () => az() && an.emit("compare:open", { id: ar }),
        onNotice: (aO) => aq(aO),
        onAsk: (aO, aP) => aE(aO, aP),
        onClose: () => {
          ar = 0;
        },
      });
    an.on("look:m-noi", (aO) => {
      aO.win = aA;
    });
    let aB = [],
      aC = 0,
      aD = 0;
    function aE(aO, aP) {
      if (!(ar > 0)) return;
      let aQ = aB.findIndex((aS) => aS.def.page === aO.page),
        aR = { def: aO, id: ar, arg: Number(aP) >>> 0 };
      (aQ >= 0 ? (aB[aQ] = aR) : aB.push(aR), aF());
    }
    function aF() {
      if (aC || aB.length === 0) return;
      let aO = Ut - (Date.now() - aD);
      if (aO > 0) {
        aC = setTimeout(() => {
          ((aC = 0), aF());
        }, aO);
        return;
      }
      let aP = aB.shift();
      (aP.id === ar &&
        ((aD = Date.now()),
        aP.def.request
          ? aP.def.request(aP.id, aP.arg)
          : ao.send(g.Page, (aQ) => aQ.u8(aP.def.page).i32(aP.id).u32(aP.arg))),
        aF());
    }
    (d({
      deliver: (aO, aP, aQ) => {
        aA.visible && aA.tabs.deliver(aO, aP, aQ);
      },
      added: () => aA.tabs.sync(),
    }),
      an.on("notice", (aO) => aO && aA.visible && aA.tabs.refused(aO.text)),
      ao.on(i.Page, (aO) => {
        let aP = aO.u8(),
          aQ = aO.u32(),
          aR = c().find((aT) => aT.page === aP);
        if (aO.bad || !aR || !aR.read || aQ !== ar || !aA.visible) return;
        let aS = aR.read(aO);
        aO.bad || aA.tabs.deliver(aR.key, aQ, aS);
      }),
      an.on("attr:fight", ({ id: aO, values: aP }) => {
        aO === ar && aA.visible && Array.isArray(aP) && aA.other.setFight(aP);
      }),
      ao.on(i.FightDetail, (aO) => {
        let aP = aO.u32(),
          aQ = s(aO);
        aO.bad ||
          (an.emit("look:detail", { id: aP, lines: aQ }),
          aP === ar && aA.visible && aA.setDetail(aQ));
      }));
    function aG() {
      (clearTimeout(au), (au = 0));
      let aO = av.shift();
      if (aO > 0) {
        as = Date.now();
        let aP = aw.delete(aO);
        ao.send(g.Player, (aQ) => {
          (aQ.i32(aO), aP && aQ.u8(h));
        });
      }
      av.length > 0 && (au = setTimeout(aG, It));
    }
    function aH(aO) {
      if ((av.includes(aO) || av.push(aO), au)) return;
      let aP = It - (Date.now() - as);
      aP > 0 ? (au = setTimeout(aG, aP)) : aG();
    }
    function aI(aO, aP = !1) {
      let aQ = Math.trunc(Number(aO));
      if (!(!(aQ > 0) || !am.game.self)) {
        if (aQ === ap()) {
          aq(T["很抱歉，不能查看自己"]);
          return;
        }
        for (let aR = av.length - 1; aR >= 0; aR--)
          av[aR] === ar && !ax.has(ar) && av.splice(aR, 1);
        ((ar = aQ), aP ? aw.add(aQ) : aw.delete(aQ), aH(aQ));
      }
    }
    function aJ(aO, aP) {
      let aQ = Math.trunc(Number(aO));
      if (!(aQ > 0) || aQ === ap() || typeof aP != "function") return;
      let aR = ax.get(aQ) || [];
      (aR.push(aP), ax.set(aQ, aR), aH(aQ));
    }
    (ao.on(i.Player, (aO) => {
      let aP = m(aO);
      if (aO.bad) return;
      let aQ = ax.get(aP.id);
      if (aQ) {
        ax.delete(aP.id);
        for (let aR of aQ) aR(aP);
      }
      aP.id === ar &&
        (aA.visible ? al(aA.root) : aA.open(), aA.setInfo(aP), an.emit("look:info", { info: aP }));
    }),
      an.on("social:name-menu", ({ id: aO, items: aP }) => {
        if (!(aO > 0) || aO === ap() || !Array.isArray(aP)) return;
        let aQ = aP.length > 0 && aP[0].label === "Mật" ? 1 : 0;
        aP.splice(aQ, 0, { label: T["查看"], order: 2, run: () => aI(aO) });
      }),
      an.on("look:open", (aO) => aI(aO && aO.id, !!(aO && aO.rank))));
    let aK = (aO) => !!aO && aO.kind === ak && !aO.isSelf,
      aL = w("lk-target-btn hidden", "target-view", T["查看信息"], () => {
        let aO = am.scene.target;
        aK(aO) && aI(aO.id);
      }),
      aM = am.ui.querySelector(".hud-target");
    (aM && aM.append(aL),
      an.on("target", () => aL.classList.toggle("hidden", !aK(am.scene.target))),
      ai((aO) => y(aL, !aO)),
      am.game.items &&
        am.game.items.onChange((aO) => {
          aO === "defs" && aA.visible && aA.renderEquip();
        }));
    let aN = () => {
      (clearTimeout(au),
        (au = 0),
        (av.length = 0),
        ax.clear(),
        clearTimeout(aC),
        (aC = 0),
        (aB.length = 0),
        aA.close(),
        (ar = 0));
    };
    (an.on("self:info", aN),
      an.on("net:state", ({ state: aO }) => {
        aO === "closed" && aN();
      }),
      (am.game.look = { open: aI, fetch: aJ, window: aA, id: () => ar }));
  },
});
var nt = Object.freeze({ Watch: 2947 }),
  st = Object.freeze({ Info: 2948 });
function Dt(am) {
  return {
    id: am.u32(),
    level: am.u16(),
    hp: am.i32(),
    maxHp: am.i32(),
    mp: am.i32(),
    mpMax: am.i32(),
    pp: am.i32(),
    ppMax: am.i32(),
  };
}
var jt = 200,
  $t = "Hệ thống chưa hỗ trợ tính năng này!",
  Xt = Object.freeze([
    { key: "帮邀", act: "guild" },
    { key: "赠花", act: "flower" },
    { key: "求婚", act: "propose" },
    { key: "看摊", act: "stall" },
    { key: "双修", act: "dual" },
    { key: "疗伤", act: "heal" },
    { key: "成就对比", act: "achieve" },
  ]);
function J(am) {
  return !!am && am.kind === ak && !am.isSelf && !am.cike;
}
r({
  name: "target",
  init(am) {
    let { bus: an, socket: ao } = am;
    (am.addStyle("css/target.css"),
      (aj[nt.Watch] = "C.TargetWatch"),
      (aj[st.Info] = "S.TargetInfo"));
    let ap = (aF) => an.emit("notice", { type: 1, text: aF }),
      aq = am.ui.querySelector(".hud-target"),
      ar = () => am.scene.target,
      as = 0,
      at = 0,
      au = -1 / 0,
      av = null,
      aw = () => {
        if (((av = null), as !== at)) {
          let aF = as;
          ((at = aF), (au = performance.now()), ao.send(nt.Watch, (aG) => aG.u32(aF)));
        }
      };
    if (
      (an.on("target", () => {
        let aF = ar();
        if (((as = aF && aF.kind === ak && !aF.isSelf ? aF.id : 0), as === at || av !== null))
          return;
        let aG = au + jt - performance.now();
        aG <= 0 ? aw() : (av = setTimeout(aw, aG));
      }),
      ao.on(st.Info, (aF) => {
        let aG = Dt(aF);
        if (aF.bad) return;
        let aH = am.scene.chars ? am.scene.chars.get(aG.id) : null;
        !aH ||
          aH.kind !== ak ||
          ((aH.level = aG.level),
          (aH.hp = aG.hp),
          (aH.maxHp = aG.maxHp),
          (aH.mp = aG.mp),
          (aH.mpMax = aG.mpMax),
          (aH.pp = aG.pp),
          (aH.ppMax = aG.ppMax),
          ar() === aH && am.game.emitTarget());
      }),
      an.on("scene:enter", () => {
        ((as = 0), (at = 0), clearTimeout(av), (av = null));
      }),
      !aq)
    )
      return;
    let ax = (aF) => () => {
        let aG = ar();
        J(aG) && aF(aG);
      },
      ay = w(
        "tg-btn tg-friend hidden",
        "target-friend",
        _["加为好友"],
        ax((aF) => an.emit("social:add-friend", { name: G(aF.name) })),
      ),
      az = w(
        "tg-btn tg-chat hidden",
        "target-chat",
        _["发送私聊信息"],
        ax((aF) => an.emit("social:whisper", { name: G(aF.name) })),
      ),
      aA = w("tg-btn tg-more hidden", "menu-more", _["展开更多操作"], () => {
        J(ar()) && aB.classList.toggle("hidden");
      });
    ah(aA, _["展开更多操作"]);
    let aB = u("div", "tg-menu hidden");
    for (let aF of Xt)
      aB.append(
        v("tg-menu-item", _[aF.key], (aG) => {
          (aG.stopPropagation(), aB.classList.add("hidden"));
          let aH = ar();
          J(aH) && aD(aF.act, aH);
        }),
      );
    aq.append(ay, az, aA, aB);
    let aC = (aG, aH) => {
      (an.emit(aG, aH), aH.handled || ap($t));
    };
    function aD(aG, aH) {
      let aI = G(aH.name);
      switch (aG) {
        case "guild":
          aC("guild:invite-player", { id: aH.id, name: aI, handled: !1 });
          break;
        case "flower":
          an.emit("social:send-flower", { id: aH.id, name: aI });
          break;
        case "propose": {
          let aJ = am.game.self;
          if (aJ && (aJ.sex === 1) == (aH.sex === 1)) {
            an.emit("notice", { type: 5, text: _["MainUI_MainUIMediator#同性之间暂时不能求婚"] });
            return;
          }
          aC("wedding:propose", { id: aH.id, handled: !1 });
          break;
        }
        case "stall":
          an.emit("stall:view", { id: aH.id });
          break;
        case "dual":
        case "heal":
          aC("dazuo:pair", { kind: aG, id: aH.id, handled: !1 });
          break;
        case "achieve":
          aC("achieve:compare", { id: aH.id, name: aH.name, handled: !1 });
          break;
      }
    }
    document.addEventListener(
      "pointerdown",
      (aG) => {
        let aH = aG.target;
        !aB.classList.contains("hidden") &&
          !aB.contains(aH) &&
          !aA.contains(aH) &&
          aB.classList.add("hidden");
      },
      !0,
    );
    let aE = 0;
    an.on("target", () => {
      let aG = ar(),
        aH = J(aG);
      for (let aJ of [ay, az, aA]) aJ.classList.toggle("hidden", !aH);
      let aI = aG ? aG.id : 0;
      ((!aH || aI !== aE) && aB.classList.add("hidden"), (aE = aI));
    });
  },
});
export { T as a, _ as b, J as c };
