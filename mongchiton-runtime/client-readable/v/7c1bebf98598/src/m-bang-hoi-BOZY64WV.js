import {
  a as c,
  b as e,
  c as h,
  d as m,
  e as n,
  f as o,
  g as p,
  h as r,
  i as s,
  j as t,
  k as u,
  l as x,
  m as B,
  n as G,
  o as K,
  p as N,
  t as U,
  u as a0,
  v as a1,
} from "./chunk-2X5GVYAL.js";
import {
  A as a2,
  B as a3,
  C as a4,
  D as a5,
  F as a6,
  K as a7,
  M as a8,
  ba as a9,
  ea as aa,
  p as ab,
  q as ac,
  r as ad,
  u as ae,
} from "./chunk-L26IDQ3S.js";
import { a as af } from "./chunk-MIFB5LOX.js";
import {
  V as ag,
  W as ah,
  X as ai,
  Y as aj,
  Z as ak,
  n as al,
  o as am,
  p as an,
  q as ao,
  r as ap,
  s as aq,
  t as ar,
  ua as as,
} from "./chunk-TXRBR47T.js";
import "./chunk-HK34K3E6.js";
import "./chunk-R3SUXC4Y.js";
import { d as au, e as av } from "./chunk-Y6JUPMT3.js";
import { c as aw, d as ax } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import { l as ay } from "./chunk-PLARAXIY.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import { c as az } from "./chunk-RT7KKQA7.js";
import "./chunk-53P25WNB.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import { q as aA } from "./chunk-MBGQJ7I7.js";
import "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var It = 4;
function Mt(aB, aC) {
  aB.style.backgroundImage = aC ? 'url("' + aC + "\x22)" : "";
}
var M = class {
    constructor(aB) {
      this.env = aB;
      let aC = aB.store;
      ((this.lookId = 0), (this.editing = !1));
      let aD = a2({
        tieuDe: ah("帮会"),
        x: 86,
        y: 51,
        w: 1108,
        h: 625,
        tieuDeW: 385,
        ten: "mbh-info",
        onDong: () => this.onClose(),
      });
      ((this.win = aD),
        (this.p = m(aD, { onOpen: () => this.refresh(), onClose: () => this.onClose() })));
      let aE = aD.el;
      (a4({ x: 94, y: 87, w: 1088, h: 579, vao: aE }), c(aE, "nen-info", 294, 97, 900, 559));
      let aF = (aJ, aK) => () => (this.isOwn() ? aK() : aB.say(aJ)),
        aG = [
          ["帮会列表", () => aB.toggle("list")],
          [
            "帮会旗帜",
            aF(ah("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的旗帜信息"), () =>
              aB.actions.openFlag(),
            ),
          ],
          [
            "帮会武学",
            aF(ah("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的帮会武学"), () =>
              aB.toggle("kungfu"),
            ),
          ],
          ["帮会任务", aF(ah("您不能查看其他帮会的帮会任务"), () => aB.actions.openPanel("task"))],
          [
            "帮会贡献",
            aF(ah("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的帮会贡献"), () =>
              aB.toggle("contribute"),
            ),
          ],
          ["襄阳归属", () => aB.actions.openPanel("xiangyang")],
          [
            "帮会见闻",
            aF(ah("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的帮会见闻"), () =>
              aB.toggle("news"),
            ),
          ],
          [
            "成员信息",
            aF(ah("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的成员信息"), () =>
              aB.toggle("members"),
            ),
          ],
        ],
        aH = a3({
          ds: aG.map((aJ) => ah(aJ[0])),
          x: 104,
          y: 97,
          kieu: "trai",
          chon: -1,
          vao: aE,
          onChon: (aJ) => {
            (aH.datChon(-1), aG[aJ][1]());
          },
        });
      ((aH.nodes[3].dataset.nav = "帮会任务"),
        (this.flag = ab("img", "mbh-co hidden")),
        ac(this.flag, { x: 370.5, y: 117, w: 122, h: 122 }),
        (this.flag.alt = ""),
        (this.flag.draggable = !1),
        aE.append(this.flag),
        e(aE, ah("帮旗名称"), "mbh-ngoc", 324, 244.5, 90, 27),
        (this.flagName = e(aE, "", "mbh-so mbh-vang mbh-giua mbh-cat", 419, 247, 120, 22)),
        e(aE, ah("帮旗等级"), "mbh-ngoc", 324, 272.5, 90, 27),
        (this.flagLv = e(aE, "", "mbh-so mbh-vang mbh-giua", 419, 275, 120, 22)),
        e(aE, ah("加成属性"), "mbh-ngoc", 324, 312.5, 90, 27),
        (this.buff = ae(
          ac(ab("div", "mbh-buff hidden"), { x: 502, y: 308, w: 36, h: 36 }),
          36,
          36,
        )),
        (this.buff.dataset.vlTap = "1"),
        this.buff.addEventListener("click", () => {
          let aJ = this.more();
          aJ &&
            aJ.buffName &&
            a8({
              neo: this.buff,
              dong: [
                { chu: aJ.buffName, mau: "var(--mk-cam)" },
                ...String(aJ.buffDesc || "")
                  .split("\x0a")
                  .map((aK) => ({ chu: aK, kieu: "mo-ta" })),
              ],
            });
        }),
        aE.append(this.buff),
        e(aE, "Thông tin bang hội", "mbh-ngoc mbh-giua", 369.5, 376, 124, 27),
        ai("PartyPanel#帮会信息").forEach((aJ, aK) =>
          e(aE, aJ.replace(/[:：]\s*$/, ""), "mbh-ngoc", 324, 414.9 + 32.7 * aK, 90, 27),
        ),
        (this.facts = Array.from({ length: 7 }, (aJ, aK) =>
          e(aE, "", "mbh-so mbh-vang mbh-giua mbh-cat", 419, 417.4 + 32.7 * aK, 120, 22),
        )),
        e(aE, "Thông tin bang hội", "mbh-vang", 589, 122, 585, 27),
        (this.noticeArea = r({ x: 590, y: 160, w: 553, h: 152, vao: aE })),
        (this.notice = ab("div", "mbh-thong-bao")),
        this.noticeArea.noi.append(this.notice),
        (this.editor = ab("textarea", "mbh-o-go mbh-thong-bao hidden")),
        (this.editor.maxLength = 800),
        ac(this.editor, { x: 590, y: 160, w: 553, h: 152 }),
        aE.append(this.editor),
        (this.modify = a6({
          kieu: "nho",
          chu: ah("修改"),
          x: 1020,
          y: 317,
          w: 122,
          h: 40,
          vao: aE,
          onBam: () => {
            this.editing
              ? this.stopEdit(!0)
              : ((this.editing = !0),
                (this.editor.value = this.notice.textContent),
                this.render(),
                this.editor.focus());
          },
        })),
        (this.rongyu = a6({
          kieu: "nho",
          chu: ah("帮派荣誉"),
          x: 589,
          y: 317,
          w: 122,
          h: 40,
          vao: aE,
          onBam: () => aB.actions.openPanel("rongyu"),
        })),
        e(aE, "Xếp hạng thành viên", "mbh-vang", 589, 372, 553, 27));
      let aI = [
        [589, 153, "角色名"],
        [742, 70, "等级"],
        [812, 110, "帮中职务"],
        [922, 110, "帮中称号"],
        [1032, 110, "本帮贡献"],
      ];
      (aI.forEach(([aJ, aK, aL]) => e(aE, ah(aL), "mbh-ngoc mbh-giua", aJ, 413.5, aK, 27)),
        (this.officers = []));
      for (let aJ = 0; aJ < 5; aJ++) {
        let aK = 445 + 36 * aJ,
          aL = aJ === 4 ? "-cuoi" : "";
        (aJ === 0
          ? c(aE, "sq-dau", 589, aK, 553, 36)
          : (c(aE, "o-ten" + aL, 589, aK, 153, 36),
            c(aE, "o-cap", 742, aK, 70, 36),
            c(aE, "o-chuc" + aL, 812, aK, 110, 36),
            c(aE, "o-so" + aL, 922, aK, 110, 36),
            c(aE, "o-so" + aL, 1032, aK, 110, 36)),
          this.officers.push(
            aI.map(([aM, aN]) =>
              e(aE, "", "mbh-vang mbh-giua mbh-cat", aM + 4, aK + 4.5, aN - 8, 27),
            ),
          ));
      }
      (aC.on("info", () => this.visible && this.render()),
        aC.on("peek", () => this.visible && this.render()),
        aC.on("self", () => this.visible && this.render()));
    }
    get ["visible"]() {
      return this.p.visible;
    }
    get ["needs"]() {
      return this.isOwn() ? ["info"] : [];
    }
    ["isOwn"]() {
      let aB = this.env.store.self;
      return aB.id !== 0 && (this.lookId === 0 || this.lookId === aB.id);
    }
    ["data"]() {
      let aB = this.env.store;
      return this.isOwn()
        ? aB.info
        : aB.peek && aB.peek.found && aB.peek.id === this.lookId
          ? aB.peek
          : null;
    }
    ["more"]() {
      let aB = this.env.store;
      return aB.more.get(this.isOwn() ? aB.self.id : this.lookId) || null;
    }
    ["look"](aB) {
      ((this.lookId = aB), (this.editing = !1), this.p.visible && this.refresh(), this.p.open());
    }
    ["close"]() {
      this.p.close();
    }
    ["onClose"]() {
      ((this.editing = !1), this.env.watch());
    }
    ["refresh"]() {
      let aB = this.env.store;
      if (this.isOwn()) ((this.lookId = aB.self.id), this.env.watch());
      else {
        aB.askPeek(this.lookId);
        let aC = this.lookId;
        setTimeout(() => {
          this.p.visible && this.lookId === aC && !this.data() && aB.askPeek(aC);
        }, 700);
      }
      this.render();
    }
    ["stopEdit"](aB) {
      ((this.editing = !1),
        aB &&
          (this.isOwn()
            ? this.env.actions.setNotice(this.editor.value)
            : this.env.say(ah("Banghui_BanghuiInfoPanelMediator#您不能修改其他公会的公告"))),
        this.render());
    }
    ["render"]() {
      let aB = this.env.store,
        aC = this.data(),
        aD = this.more(),
        aE = this.isOwn(),
        aF = aC ? aC.level : 0;
      ((this.flagName.textContent = aD ? aD.flagName : aC ? aC.name : ""),
        (this.flagLv.textContent = aC ? aF + "\x20" + ah("等级") : ""),
        this.flag.classList.toggle("hidden", !(aD && aD.flagImg > 0)),
        aD && aD.flagImg > 0 && av(this.flag, aD.flagImg),
        this.buff.classList.toggle("hidden", !(aD && aD.buffIcon > 0)),
        Mt(this.buff, aD && aD.buffIcon > 0 ? au(aD.buffIcon) : ""),
        this.modify.datTat(!(aE && aB.self.rank === am)),
        this.modify.datChu(this.editing ? ah("确定") : ah("修改")),
        this.editor.classList.toggle("hidden", !this.editing),
        this.noticeArea.el.classList.toggle("hidden", this.editing),
        (this.notice.textContent =
          aC && aC.notice ? aC.notice : ah("帮主很懒，什么话都没写，大家一起鄙视他")),
        this.noticeArea.capNhat());
      let aG = aC
        ? [
            ak(aC.name),
            af(aC.createdAt),
            ak(aC.leader),
            String(aF),
            String(aC.members),
            String(aC.totalLevel),
            String(aD ? aD.bossWeek : 0),
          ]
        : [];
      this.facts.forEach((aI, aJ) => (aI.textContent = aG[aJ] || ""));
      let aH = aC ? aC.officers : [];
      (this.officers.forEach((aI, aJ) => {
        let aK = aH[aJ],
          aL = aK
            ? [ak(aK.name), String(aK.level), ar(aK.rank), aK.title, String(aK.contrib)]
            : ["", "", "", "", ""];
        aI.forEach((aM, aN) => (aM.textContent = aL[aN]));
      }),
        this.rongyu.classList.toggle("hidden", aE || !aC));
    }
  },
  E = class {
    constructor(aB) {
      this.env = aB;
      let aC = aB.store;
      this.tab = "log";
      let aD = a2({
        tieuDe: ah("帮会见闻"),
        x: 152,
        y: 32,
        w: 939,
        h: 680,
        tieuDeW: 385,
        ten: "mbh-news",
        onDong: () => aB.watch(),
      });
      this.p = m(aD, {
        onOpen: () => {
          (aB.watch(), this.render());
        },
        onClose: () => aB.watch(),
      });
      let aE = aD.el;
      (c(aE, "nen-tt", 172, 72, 899, 620),
        (this.tabLog = a6({
          kieu: "nho",
          chu: ah("帮会见闻"),
          x: 195,
          y: 92.5,
          w: 126,
          h: 40,
          vao: aE,
          onBam: () => this.pick("log"),
        })),
        (this.tabChat = a6({
          kieu: "nho",
          chu: ah("帮聊查询"),
          x: 922,
          y: 92.5,
          w: 126,
          h: 40,
          vao: aE,
          onBam: () => this.pick("chat"),
        })),
        (this.area = r({ x: 194, y: 177, w: 850, h: 482, vao: aE })),
        aC.on("log", () => this.p.visible && this.render()),
        aC.on("chat", () => this.p.visible && this.render()));
    }
    get ["needs"]() {
      return ["log"];
    }
    ["pick"](aB) {
      ((this.tab = aB), this.render());
    }
    ["render"]() {
      let aB = this.env.store;
      (this.tabLog.classList.toggle("mbh-the-chon", this.tab === "log"),
        this.tabChat.classList.toggle("mbh-the-chon", this.tab === "chat"));
      let aC = this.area.noi;
      aC.textContent = "";
      let aD = (aF) => {
          let aG = new Date(aF);
          return aG.getHours() + ":" + aG.getMinutes() + ":" + aG.getSeconds();
        },
        aE = (aF, aG) => {
          let aH = ab("div", "mbh-tt-dong");
          aH.append(ab("div", "mbh-tt-gio", aF ? aD(aF) : ""));
          let aI = ab("div", "mbh-tt-chu");
          for (let [aJ, aK, aL] of aG) {
            let aM = ab("span", aJ, aL ? "" : aK);
            (aL && aA(aM, aK, [ay()]), aI.append(aM));
          }
          (aH.append(aI), aC.append(aH));
        };
      if (this.tab === "log") {
        let aF = aB.log ? [...aB.log.lines].reverse() : [];
        for (let aG of aF) aE(aG.at, [["mbh-xanh-la", aG.text]]);
      } else {
        for (let aH of aB.chat)
          aE(aH.at, [
            ["mbh-vang", aH.name],
            ["mbh-xanh-la", ah("说：") + aH.text, !0],
          ]);
      }
      this.area.capNhat();
    }
  },
  _ = class {
    constructor(aB) {
      this.env = aB;
      let aC = a2({
        tieuDe: ah("帮会武学"),
        x: 161,
        y: 25,
        w: 939,
        h: 680,
        tieuDeW: 385,
        ten: "mbh-kf",
      });
      this.p = m(aC, { onOpen: () => this.render() });
      let aD = aC.el;
      (a4({ x: 181, y: 65, w: 899, h: 620, vao: aD }),
        a5({ x: 191, y: 74, w: 880, h: 601, kieu: "toi", vao: aD }),
        (this.area = r({
          x: 201,
          y: 84,
          w: 868,
          h: 576,
          thanhY: 10,
          thanhH: 560,
          thanh: !0,
          vao: aD,
        })),
        aB.store.on("self", () => this.p.visible && this.render()),
        aB.bus.on("skill:learned", () => this.p.visible && this.render()));
    }
    ["skills"]() {
      let aB = this.env.game.skills;
      return !aB || !aB.model
        ? []
        : [...aB.model.defs.values()].filter((aC) => aC.tab === It).sort((aC, aD) => aC.id - aD.id);
    }
    ["render"]() {
      let aB = this.env,
        aC = aB.game.skills ? aB.game.skills.model : null,
        aD = aB.game.items,
        aE = aB.game.attr ? aB.game.attr.level : 1,
        aF = this.skills();
      aw(aF.map((aH) => aH.book));
      let aG = this.area.noi;
      ((aG.textContent = ""),
        aF.forEach((aH) => {
          let aI = ab("div", "mbh-kf-dong"),
            aJ = !!(aC && aC.known.has(aH.id)),
            aK = a9({ x: 10, y: 10, hinh: au(aH.icon), nhan: aH.name });
          (aK.el.classList.toggle("mbh-xam-anh", !aJ), aI.append(aK.el));
          let aL = ac(ab("div", "mbh-kf-chu"), { x: 80, y: 10, w: 350, h: 108 });
          aL.append(ab("div", "mbh-vang", "[" + aH.name + "]"));
          let aM = ab("div", "");
          if (
            (aM.append(
              ab("span", "mbh-xanh", ah("效果说明") + ":\x20"),
              ab("span", "mbh-trang", aH.desc || ""),
            ),
            aL.append(aM),
            aI.append(aL),
            aJ)
          )
            (aI.append(
              ac(ab("div", "mbh-kf-dk mbh-cam", ah("可在主操作栏的武功面板中提升或使用")), {
                x: 445,
                y: 26.5,
                w: 238,
                h: 50,
              }),
            ),
              aI.append(ac(ab("div", "mbh-kf-ok"), { x: 726, y: 22, w: 74, h: 53 })));
          else {
            let aN = aD && aD.store ? aD.store.countOf(aH.book) : 0,
              aO =
                aD && aD.store && typeof aD.store.def == "function" ? aD.store.def(aH.book) : null,
              aP = (aS, aT, aU, aV, aW) => {
                let aX = ac(ab("div", "mbh-kf-o"), { x: 440, y: aS, w: 252, h: 25 });
                (aX.append(
                  ab("span", "mbh-cam", ah(aT)),
                  ab("span", "mbh-so " + (aV ? "mbh-xanh" : "mbh-do"), String(aU)),
                ),
                  (aX.lastChild.style.maxWidth = aW + "px"),
                  aI.append(aX));
              };
            (aP(10, "需要等级", aH.needLevel, aE >= aH.needLevel, 55),
              aP(50, "需要秘籍", aO ? aO.name : "", aN > 0, 145),
              aP(90, "需要帮贡", aH.bangGong, aH.bangGong <= aB.store.self.gong, 55));
            let aQ = a9({
              x: 734,
              y: 10,
              hinh: au(aH.bookIcon || (aO ? aO.icon : 0)),
              nhan: aO ? aO.name : "",
            });
            (aQ.el.classList.add("mbh-kf-sach"),
              aQ.el.classList.toggle("mbh-xam-anh", aN === 0),
              ax(aQ.el, () => (aH.book > 0 ? { id: aH.book, count: Math.max(aN, 1) } : null)),
              aI.append(aQ.el));
            let aR = a6({
              kieu: "nho",
              chu: ah("学习"),
              x: 702,
              y: 75,
              w: 124,
              h: 40,
              onBam: () => aB.actions.learnSkill(aH),
            });
            (aR.classList.add("mbh-kf-hoc"), aI.append(aR));
          }
          aG.append(aI);
        }),
        this.area.capNhat());
    }
  },
  Pt = [
    ["成员名称", 110, 120, "name", !1],
    ["等级", 230, 50, "level", !0],
    ["职务", 280, 120, "rank", !1],
    ["帮中昵称", 400, 120, "title", !1],
    ["武功层数", 520, 80, "kungfu", !0],
    ["经脉进度", 600, 140, "jingmai", !0],
    ["成就进度", 740, 140, "chengjiu", !0],
    ["城战声望", 880, 140, "shengwang", !0],
    ["本周BOSS", 1020, 143, "boss", !0],
  ],
  y = (aB) => Number(aB) || 0,
  A = class {
    constructor(aB) {
      this.env = aB;
      let aC = aB.store;
      ((this.selected = 0),
        (this.sortKey = ""),
        (this.per = 10),
        (this.filter = 2),
        (this.pageNo = 1));
      let aD = a2({
        tieuDe: ah("成员信息管理"),
        x: 86,
        y: 51,
        w: 1108,
        h: 625,
        tieuDeW: 385,
        ten: "mbh-tv",
        onDong: () => aB.watch(),
      });
      this.p = m(aD, {
        onOpen: () => {
          ((this.pageNo = 1), aB.watch(), this.render());
        },
        onClose: () => aB.watch(),
      });
      let aE = aD.el;
      (c(aE, "nen-tv", 94, 87, 1088, 579),
        (this.bang = x({
          vao: aE,
          cols: Pt,
          x0: 110,
          onSort: (aF) => {
            ((this.sortKey = aF), (this.selected = 0), this.render());
          },
        })),
        (this.area = aa({
          x: 110,
          y: 143,
          w: this.bang.w,
          h: 405,
          dongCao: 36,
          khe: 5,
          vao: aE,
          veDong: (aF, aG, aH) => this.veDong(aF, aH),
        })),
        this.area.el.classList.add("mbh-vuot"),
        e(aE, ah("每页"), "mbh-nhan", 113, 571.5, 40, 27),
        t({
          vao: aE,
          x: 155,
          y: 570,
          w: 90,
          ds: as().map((aF) => ({ id: aF.id, text: String(aF.id) })),
          chon: 10,
          onChon: (aF) => {
            ((this.per = aF), (this.pageNo = 1), this.render());
          },
        }),
        e(aE, ah("显示"), "mbh-nhan", 306, 571.5, 40, 27),
        t({
          vao: aE,
          x: 348,
          y: 570,
          w: 128,
          chon: 2,
          ds: [
            { id: 2, text: ah("所有") },
            { id: 1, text: ah("在线") },
            { id: 0, text: ah("离线") },
          ],
          onChon: (aF) => {
            ((this.filter = aF), (this.pageNo = 1), this.render());
          },
        }),
        (this.auto = h({
          chu: ah("自动同意任意玩家向本帮发出的入帮申请"),
          x: 957,
          y: 569,
          phai: !0,
          vao: aE,
          onDoi: (aF) => aB.actions.setAutoJoin(aF),
        })),
        e(aE, ag, "mbh-500", 490, 571.5, 330, 27),
        a6({
          kieu: "nho",
          chu: ah("添加成员"),
          x: 113,
          y: 611,
          w: 122,
          h: 40,
          vao: aE,
          onBam: () => aB.open("search"),
        }),
        (this.remove = a6({
          kieu: "nho",
          chu: ah("开除出帮"),
          x: 294,
          y: 611,
          w: 122,
          h: 40,
          vao: aE,
          onBam: () => {
            let aF = this.row();
            aF &&
              aB.alert.ask(
                ah("您确认开除玩家") + ":\x20" + aF.name + "?",
                () => aB.actions.kick(aF.id),
                ah("开除"),
                ah("取消"),
              );
          },
        })),
        (this.pager = u(
          aE,
          475,
          613.5,
          () => this.turn(-1),
          () => this.turn(1),
          127.5,
          !0,
        )),
        (this.gmBots = a6({
          kieu: "nho",
          chu: "Thêm 10 bot",
          x: 679,
          y: 611,
          w: 122,
          h: 40,
          vao: aE,
          onBam: () => aB.actions.gm("guild bot 10"),
        })),
        a6({
          kieu: "nho",
          chu: ah("解散帮会"),
          x: 860,
          y: 611,
          w: 122,
          h: 40,
          vao: aE,
          onBam: () =>
            aB.alert.ask(
              [ah("您确认要解散帮会吗？"), { text: ah("解散后，将无法恢复!"), cls: "c-red" }],
              () => aB.actions.disband(),
              ah("解散"),
              ah("取消"),
            ),
        }),
        a6({
          kieu: "nho",
          chu: ah("退出本帮"),
          x: 1041,
          y: 611,
          w: 122,
          h: 40,
          vao: aE,
          onBam: () =>
            aB.alert.ask(
              [ah("您确认要退出帮会吗？"), ah("退出帮会后将不再享受帮旗带来的属性加成")],
              () => aB.actions.leave(),
              ah("退出"),
              ah("取消"),
            ),
        }),
        aC.on("members", () => this.p.visible && this.render()),
        aC.on("self", () => this.p.visible && this.render()));
    }
    get ["needs"]() {
      return ["members"];
    }
    ["all"]() {
      let aB = this.env.store.members,
        aC = (aB ? aB.list : []).filter(
          (aD) => this.filter === 2 || (this.filter === 1) === aD.online,
        );
      if (this.sortKey) {
        let aD = this.sortKey;
        aC.sort((aE, aF) => y(aF[aD]) - y(aE[aD]));
      }
      return aC;
    }
    ["pages"]() {
      return Math.max(1, Math.ceil(this.all().length / this.per));
    }
    ["turn"](aB) {
      ((this.pageNo = Math.min(this.pages(), Math.max(1, this.pageNo + aB))),
        (this.selected = 0),
        this.render());
    }
    ["rows"]() {
      return (
        (this.pageNo = Math.min(this.pages(), Math.max(1, this.pageNo))),
        this.all().slice((this.pageNo - 1) * this.per, this.pageNo * this.per)
      );
    }
    ["row"]() {
      let aB = this.rows();
      return aB.find((aC) => aC.id === this.selected) || aB[0] || null;
    }
    ["openMenu"](aB, aC) {
      let aD = this.env,
        aE = "Banghui_BanghuiMemberListPanelMediator#",
        aF = (aH) => () => aD.actions.setRank(aB.id, aH),
        aG = G(aC);
      o({
        neo: aG,
        w: 128,
        ds: [
          { chu: ah(aE + "查看资料"), onBam: () => aD.actions.lookPlayer(aB.id) },
          { chu: ah(aE + "加为好友"), onBam: () => aD.actions.addFriend(aB.name) },
          {
            chu: ah(aE + "更改职务"),
            onBam: () => {
              if (aD.store.self.rank !== am) {
                aD.say(ah(aE + "只有帮主有权限更改职务"));
                return;
              }
              o({
                neo: { x: aG.x + 134, y: aG.y, w: 1, h: 1 },
                w: 128,
                ds: [
                  {
                    chu: ah(aE + "禅让帮主"),
                    onBam: () => aD.alert.ask(ah(aE + "确认将帮主禅让给", aB.name), aF(am)),
                  },
                  { chu: ah(aE + "任命副帮主"), onBam: aF(an) },
                  { chu: ah(aE + "任命大长老"), onBam: aF(ao) },
                  { chu: ah(aE + "任命大师兄"), onBam: aF(ap) },
                  { chu: ah(aE + "任命大师姐"), onBam: aF(aq) },
                  { chu: ah(aE + "任命帮众"), onBam: aF(al) },
                ],
              });
            },
          },
          {
            chu: ah(aE + "更改称号"),
            onBam: () =>
              aD.store.self.rank !== al
                ? aD.panels.title.show(aB)
                : aD.say(ah(aE + "您的权限不足")),
          },
        ],
      });
    }
    ["veDong"](aB, aC) {
      (aC.classList.add("mbh-dong"),
        aC.classList.toggle("mbh-chon", aB.id === this.selected),
        aC.classList.toggle("mbh-roi-mang", !aB.online));
      let aD = "mbh-so mbh-vang-to";
      (B(aC, Pt, 110, [
        [ak(aB.name), "mbh-vang"],
        [String(aB.level), "mbh-so mbh-ngoc"],
        [ar(aB.rank), "mbh-vang"],
        [ak(aB.title), "mbh-vang"],
        [String(y(aB.kungfu)), aD],
        [String(y(aB.jingmai)), aD],
        [String(y(aB.chengjiu)), aD],
        [String(y(aB.shengwang)), aD],
        [String(y(aB.boss)), aD],
      ]),
        (aC.dataset.vlTap = "1"),
        (aC.onclick = (aE) => {
          ((this.selected = aB.id), this.render(), this.openMenu(aB, aE));
        }));
    }
    ["render"]() {
      let aB = this.env.store,
        aC = aB.members;
      (this.gmBots.classList.toggle("hidden", !this.env.gm),
        this.auto.datBat(aC ? !!aC.autoJoin : !1),
        this.auto.datTat(aB.self.rank !== am));
      let aD = this.rows();
      (aD.length > 0 && !aD.some((aE) => aE.id === this.selected) && (this.selected = aD[0].id),
        this.bang.datSort(this.sortKey),
        this.area.datDs(aD, !0),
        this.remove.datTat(aD.length === 0),
        this.pager.dat(this.pageNo, this.pages()));
    }
  },
  O = class {
    constructor(aB) {
      this.env = aB;
      let aC = aB.store;
      ((this.selected = 0), (this.key = ""));
      let aD = n({
        x: 353,
        y: 55,
        w: 536,
        h: 592,
        nen: "nen-xt",
        dong: { x: 845, y: 60 },
        onDong: () => this.reset(),
      });
      this.p = m(aD, { onClose: () => this.reset() });
      let aE = aD.el,
        aF = ac(ab("div", "mbh-tieu-de"), { x: 353, y: 67.5, w: 536, h: 45 });
      (aF.append(ad(ah("查询玩家"), "tieu-de")),
        aE.append(aF),
        e(aE, ah("SearchPlayerPanel#玩家名"), "mbh-nhan", 400, 155.5, 100, 27),
        (this.input = ab("input", "mbh-o-go")),
        (this.input.type = "text"),
        (this.input.maxLength = 12),
        (this.input.autocomplete = "off"),
        this.input.addEventListener("keydown", (aG) => aG.key === "Enter" && this.search(1)),
        s(aE, this.input, 507, 154, 208, 30),
        a6({
          kieu: "nho",
          chu: "Tìm",
          x: 725,
          y: 149,
          w: 96,
          h: 40,
          vao: aE,
          onBam: () => this.search(1),
        }),
        c(aE, "xt-dau-1", 385, 222, 200, 36),
        c(aE, "xt-dau-2", 585, 222, 100, 36),
        c(aE, "xt-dau-3", 685, 222, 173, 36),
        e(aE, ah("名字"), "mbh-ngoc mbh-giua", 395, 226.5, 180, 27),
        e(aE, ah("等级"), "mbh-ngoc mbh-giua", 595, 226.5, 80, 27),
        e(aE, ah("门派"), "mbh-ngoc mbh-giua", 685, 226.5, 173, 27),
        (this.rows = []));
      for (let aG = 0; aG < 5; aG++) {
        let aH = 269 + 48 * aG,
          aI = ab("button", "mbh-xt-dong mbh-i mbh-i-xt-dong");
        ((aI.type = "button"), ac(aI, { x: 385, y: aH, w: 473, h: 43 }));
        let aJ = e(aI, "", "mbh-giua mbh-cat", 0, 8, 200, 27),
          aK = e(aI, "", "mbh-so mbh-giua", 200, 10.5, 100, 22),
          aL = e(aI, "", "mbh-giua mbh-cat", 300, 8, 173, 27);
        (aI.addEventListener("click", () => {
          let aM = this.result();
          aM[aG] && ((this.selected = aM[aG].id), this.render());
        }),
          aE.append(aI),
          this.rows.push({ r: aI, ten: aJ, cap: aK, phai: aL }));
      }
      ((this.pager = u(
        aE,
        549,
        524,
        () => this.search(Math.max(1, this.page() - 1)),
        () => this.search(this.page() + 1),
      )),
        (this.look = a6({
          kieu: "nho",
          chu: ah("AddFriendPanel#查看资料"),
          x: 374,
          y: 599,
          w: 148,
          h: 40,
          khe: { x: 24 },
          vao: aE,
          onBam: () => this.selected && aB.actions.lookPlayer(this.selected),
        })),
        (this.invite = a6({
          kieu: "nho-vang",
          chu: ah("SearchPlayerPanel#邀请入帮"),
          x: 546,
          y: 599,
          w: 149,
          h: 40,
          khe: { x: 24 },
          vao: aE,
          onBam: () => {
            let aM = this.row();
            aM && aB.actions.invite(aM.name);
          },
        })),
        a6({
          kieu: "nho",
          chu: ah("取消"),
          x: 719,
          y: 599,
          w: 149,
          h: 40,
          khe: { x: 24 },
          vao: aE,
          onBam: () => this.p.close(),
        }),
        aC.on("search", (aM) => {
          this.p.visible && aM.name === this.key && this.render();
        }),
        this.render());
    }
    ["result"]() {
      let aB = this.env.store.search;
      return aB && this.key !== "" && aB.name === this.key ? aB.rows : [];
    }
    ["page"]() {
      let aB = this.env.store.search;
      return aB && aB.name === this.key ? aB.page : 1;
    }
    ["row"]() {
      let aB = this.result();
      return aB.find((aC) => aC.id === this.selected) || aB[0] || null;
    }
    ["search"](aB) {
      let aC = this.input.value;
      if (aC === "") {
        this.env.alert.tell(ah("SearchPlayerPanel#请输入名字"));
        return;
      }
      ((this.key = aC.trim()), (this.selected = 0), this.env.store.askSearch(this.key, aB));
    }
    ["reset"]() {
      ((this.key = ""), (this.selected = 0), (this.input.value = ""), this.render());
    }
    ["render"]() {
      let aB = this.result();
      (aB.length > 0 && !aB.some((aC) => aC.id === this.selected) && (this.selected = aB[0].id),
        this.rows.forEach((aC, aD) => {
          let aE = aB[aD];
          (aC.r.classList.toggle("hidden", !aE),
            aC.r.classList.toggle("mbh-i-xt-dong-chon", !!aE && aE.id === this.selected),
            (aC.ten.textContent = aE ? aE.name : ""),
            (aC.cap.textContent = aE ? String(aE.level) : ""),
            (aC.phai.textContent = aE ? aj(aE.party) : ""));
        }),
        this.look.datTat(aB.length === 0),
        this.invite.datTat(aB.length === 0),
        this.pager.dat(this.page(), 1 / 0),
        (this.pager.so.textContent = String(aB.length === 0 && this.key === "" ? 1 : this.page())));
    }
  },
  R = class {
    constructor(aB) {
      ((this.env = aB), (this.id = 0));
      let aC = n({
        x: 413,
        y: 196.6,
        w: 454,
        h: 338,
        nen: "pop-nho",
        tieuDe: ah("更改称号"),
        tieuDeW: 268,
        dong: { x: 822, y: 162 },
      });
      this.p = m(aC);
      let aD = aC.el;
      (a4({ x: 434.7, y: 245, w: 414, h: 182, vao: aD }),
        (this.head = a9({ x: 450.4, y: 278.9 })),
        aD.append(this.head.el));
      let aE = ah("Party_changeChenghaoPanel#昵称等级门派")
        .replace(/<[^>]*>/g, "")
        .match(/\S+[:：]/g) || ["Tên:", "Cấp:", "Phái:"];
      (e(aD, aE[0], "mbh-ngoc", 546.4, 262.4, 40, 27),
        (this.name = e(aD, "", "mbh-xanh mbh-cat", 583.4, 262.4, 250, 27)),
        e(aD, aE[1], "mbh-ngoc", 546.4, 300.9, 40, 27),
        (this.level = e(aD, "", "mbh-xanh", 580.4, 300.9, 30, 27)),
        e(aD, aE[2], "mbh-ngoc", 611.4, 300.9, 49, 27),
        (this.party = e(aD, "", "mbh-xanh mbh-cat", 652, 300.9, 180, 27)),
        e(aD, ah("Party_changeChenghaoPanel#称号更改为").trim(), "mbh-ngoc", 546.4, 340.9, 64, 27),
        (this.input = a7({
          x: 610.4,
          y: 339.4,
          w: 228,
          h: 30,
          toiDa: 12,
          vao: aD,
          onXong: () => this.submit(),
        })),
        e(
          aD,
          ah("Party_changeChenghaoPanel#帮中昵称最多六个字"),
          "mbh-do-tuoi mbh-giua",
          440,
          391,
          400,
          26,
        ),
        a6({
          kieu: "to",
          chu: ah("ApplicationJoinPartyPanel#查看资料"),
          x: 434.6,
          y: 453.5,
          w: 200,
          h: 65,
          khe: { x: 10 },
          vao: aD,
          onBam: () => aB.actions.lookPlayer(this.id),
        }),
        a6({
          kieu: "to",
          chu: ah("Party_changeChenghaoPanel#变更称号"),
          x: 644.6,
          y: 453.5,
          w: 200,
          h: 65,
          khe: { x: 10 },
          vao: aD,
          onBam: () => this.submit(),
        }));
    }
    ["show"](aB) {
      ((this.id = aB.id),
        this.head.datDo({ hinh: az(aB.head) || "" }),
        (this.name.textContent = aB.name),
        (this.level.textContent = String(aB.level)),
        (this.party.textContent = aj(aB.party)),
        this.input.datGiaTri(aB.title || ""),
        this.p.open());
    }
    ["submit"]() {
      (this.env.actions.setTitle(this.id, this.input.giaTri), this.p.close());
    }
  };
function ee(aB) {
  let aC = aB.game && aB.game.guild,
    aD = aC && aC.env;
  if (aD) {
    (aB.addStyle("css/m/bang-hoi.css"), aB.addStyle("css/m/co-bang.css"));
    for (let aE of [
      "info",
      "list",
      "create",
      "members",
      "search",
      "title",
      "kungfu",
      "news",
      "contribute",
      "copper",
      "token",
    ]) {
      let aF = aD.panels[aE];
      aF && aF.p && aF.p.visible && aF.p.close();
    }
    ((aD.alert = p()),
      (aD.panels.info = new M(aD)),
      (aD.panels.list = new K(aD)),
      (aD.panels.create = new N(aD)),
      (aD.panels.members = new A(aD)),
      (aD.panels.search = new O(aD)),
      (aD.panels.title = new R(aD)),
      (aD.panels.kungfu = new _(aD)),
      (aD.panels.news = new E(aD)),
      (aD.panels.contribute = new U(aD)),
      (aD.panels.copper = new a0(aD)),
      (aD.panels.token = new a1(aD)),
      aD.panels.list.render());
  }
}
export { ee as dung };
