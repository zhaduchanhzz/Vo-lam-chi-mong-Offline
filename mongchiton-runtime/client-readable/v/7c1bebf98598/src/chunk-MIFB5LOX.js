import {
  $ as d,
  W as e,
  X as h,
  Z as i,
  aa as k,
  ba as l,
  ca as m,
  da as s,
  e as t,
  ea as v,
  f as C,
  fa as D,
  g as L,
  ha as O,
  i as S,
  j as T,
  k as X,
  ma as Z,
  na as a0,
  o as a1,
  ra as a2,
  sa as a3,
  t as a4,
} from "./chunk-TXRBR47T.js";
import { a as a5 } from "./chunk-HK34K3E6.js";
import { d as a6, e as a7, g as a8 } from "./chunk-Y6JUPMT3.js";
import { c as a9, d as aa } from "./chunk-6R4OMS7L.js";
import { l as ab } from "./chunk-PLARAXIY.js";
import { q as ac } from "./chunk-MBGQJ7I7.js";
var it = 4;
function et(ad) {
  let ae = new Date(ad);
  if (!Number.isFinite(ae.getTime())) return "";
  let af = (ag) => String(ag).padStart(2, "0");
  return af(ae.getDate()) + "/" + af(ae.getMonth() + 1) + "/" + ae.getFullYear();
}
var K = class {
    constructor(ad) {
      this.env = ad;
      let ae = ad.store;
      ((this.lookId = 0), (this.editing = !1));
      let af = d(ad.ui, {
        title: e("帮会"),
        width: 680,
        height: 378,
        cls: "gd-info",
        onOpen: () => this.refresh(),
        onClose: () => {
          ((this.editing = !1), ad.watch());
        },
      });
      this.p = af;
      let ag = af.canvas;
      (k(ag, "gd-bg-home", 10, 2, 660, 301),
        (this.flag = C(t("img", "gd-abs gd-flag hidden"), 29, 29)),
        (this.flag.alt = ""),
        (this.flag.draggable = !1),
        ag.appendChild(this.flag),
        ag.appendChild(s(e("帮旗名称") + "：", 55, 6)),
        (this.flagName = v("", 144, 6, 74, 20, "gd-center c-green")),
        ag.appendChild(this.flagName),
        ag.appendChild(s(e("帮旗等级") + "：", 155, 46)),
        (this.flagLv = s("", 168, 64)),
        ag.appendChild(this.flagLv),
        ag.appendChild(s(e("加成属性") + "：", 155, 92)),
        (this.buff = C(t("div", "gd-abs gd-item hidden"), 166, 116)),
        Z(this.buff, () => {
          let aj = this.more();
          return aj && aj.buffName
            ? [{ text: aj.buffName, cls: "c-yellow" }, ...String(aj.buffDesc || "").split("\x0a")]
            : [];
        }),
        ag.appendChild(this.buff),
        (this.noticeArea = a2(ag, "", 233, 30, 410, 106, 643)),
        (this.notice = t("div", "gd-notice")),
        this.noticeArea.content.appendChild(this.notice),
        (this.editor = O({ multiline: !0, maxLength: 800, onEscape: () => this.stopEdit(!1) })),
        this.editor.root.classList.add("gd-bare"),
        C(this.editor.root, 233, 30, 410, 106),
        ag.appendChild(this.editor.root),
        (this.modify = m(e("修改"), () => {
          this.editing
            ? this.stopEdit(!0)
            : ((this.editing = !0),
              (this.editor.input.value = this.notice.textContent),
              this.render(),
              this.editor.input.focus(),
              typeof this.editor.input.select == "function" && this.editor.input.select());
        })),
        Z(this.modify, () => e("只有帮主有权限修改公告")),
        ag.appendChild(C(this.modify, 635, 140)),
        ag.appendChild(D(h("PartyPanel#帮会信息"), 22, 192, "gd-facts")),
        (this.facts = C(t("div", "gd-abs gd-l gd-facts"), 88, 192)),
        ag.appendChild(this.facts));
      for (let [aj, ak] of [
        ["角色名", 256],
        ["等级", 339],
        ["帮中职务", 388],
        ["帮中称号", 473],
        ["本帮贡献", 570],
      ])
        ag.appendChild(s(e(aj), ak, 193, "c-blue20"));
      ((this.officers = C(t("div", "gd-abs gd-list"), 227, 214, 430, 88)),
        ag.appendChild(this.officers));
      let ah = (al, am) => () => {
          this.isOwn() ? am() : ad.say(al);
        },
        ai = [
          ["帮会列表", 40, () => ad.toggle("list")],
          [
            "帮会旗帜",
            116,
            ah(e("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的旗帜信息"), () =>
              ad.actions.openFlag(),
            ),
          ],
          [
            "帮会武学",
            192,
            ah(e("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的帮会武学"), () =>
              ad.toggle("kungfu"),
            ),
          ],
          [
            "帮会任务",
            268,
            ah(e("您不能查看其他帮会的帮会任务"), () => ad.actions.openPanel("task")),
          ],
          [
            "帮会贡献",
            344,
            ah(e("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的帮会贡献"), () =>
              ad.toggle("contribute"),
            ),
          ],
          ["襄阳归属", 420, () => ad.actions.openPanel("xiangyang")],
          [
            "帮会见闻",
            496,
            ah(e("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的帮会见闻"), () =>
              ad.toggle("news"),
            ),
          ],
          [
            "成员信息",
            572,
            ah(e("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的成员信息"), () =>
              ad.toggle("members"),
            ),
          ],
        ];
      for (let [al, am, an] of ai) {
        let ao = l(e(al), an);
        ((ao.dataset.nav = al),
          al === "帮会任务" &&
            Z(ao, () => [
              { text: e("本帮派成员可以每日完成的特殊任务"), cls: "c-green" },
              {
                text: e("帮旗等级越高，则可以完成的任务种类就越丰富，完成后的任务奖励也越高"),
                cls: "c-yellow",
              },
            ]),
          ag.appendChild(C(ao, am, 315)));
      }
      ((this.rongyu = l(e("帮派荣誉"), () => ad.actions.openPanel("rongyu"))),
        ag.appendChild(C(this.rongyu, 128, 275)),
        ae.on("info", () => this.visible && this.render()),
        ae.on("peek", () => this.visible && this.render()),
        ae.on("self", () => this.visible && this.render()));
    }
    get ["visible"]() {
      return this.p.visible;
    }
    get ["needs"]() {
      return this.isOwn() ? ["info"] : [];
    }
    ["isOwn"]() {
      let ad = this.env.store.self;
      return ad.id !== 0 && (this.lookId === 0 || this.lookId === ad.id);
    }
    ["data"]() {
      let ad = this.env.store;
      return this.isOwn()
        ? ad.info
        : ad.peek && ad.peek.found && ad.peek.id === this.lookId
          ? ad.peek
          : null;
    }
    ["more"]() {
      let ad = this.env.store;
      return ad.more.get(this.isOwn() ? ad.self.id : this.lookId) || null;
    }
    ["look"](ad) {
      ((this.lookId = ad), (this.editing = !1), this.p.visible && this.refresh(), this.p.open());
    }
    ["close"]() {
      this.p.close();
    }
    ["refresh"]() {
      let ad = this.env.store;
      if (this.isOwn()) ((this.lookId = ad.self.id), this.env.watch());
      else {
        ad.askPeek(this.lookId);
        let ae = this.lookId;
        setTimeout(() => {
          this.p.visible && this.lookId === ae && !this.data() && ad.askPeek(ae);
        }, 700);
      }
      this.render();
    }
    ["stopEdit"](ad) {
      ((this.editing = !1),
        ad &&
          (this.isOwn()
            ? this.env.actions.setNotice(this.editor.input.value)
            : this.env.say(e("Banghui_BanghuiInfoPanelMediator#您不能修改其他公会的公告"))),
        this.render());
    }
    ["render"]() {
      let ad = this.env.store,
        ae = this.data(),
        af = this.more(),
        ag = this.isOwn(),
        ah = ae ? ae.level : 0;
      ((this.flagName.textContent = af ? af.flagName : ae ? ae.name : ""),
        (this.flagLv.textContent = ae ? ah + e("等级") : ""),
        T(this.flag, !(af && af.flagImg > 0)),
        af && af.flagImg > 0 && a7(this.flag, af.flagImg),
        T(this.buff, !(af && af.buffIcon > 0)),
        af && af.buffIcon > 0 && a8(this.buff, a6(af.buffIcon)),
        (this.modify.disabled = !(ag && ad.self.rank === a1)),
        (this.modify.textContent = this.editing ? e("确定") : e("修改")),
        T(this.editor.root, !this.editing),
        T(this.noticeArea.view, this.editing),
        (this.notice.textContent =
          ae && ae.notice ? ae.notice : e("帮主很懒，什么话都没写，大家一起鄙视他")),
        this.noticeArea.fit(),
        X(this.facts));
      let ai = ae
        ? [
            ae.name,
            et(ae.createdAt),
            ae.leader,
            String(ah),
            String(ae.members),
            String(ae.totalLevel),
            String(af ? af.bossWeek : 0),
          ]
        : [];
      for (let aj of ai) this.facts.appendChild(t("div", "gd-fact", aj));
      X(this.officers);
      for (let ak of ae ? ae.officers : []) {
        let al = t("div", "gd-row gd-row-17");
        (a3(al, i(ak.name), 0, 98, "c-green"),
          a3(al, String(ak.level), 98, 53),
          a3(al, a4(ak.rank), 150, 70),
          a3(al, ak.title, 220, 95),
          a3(al, String(ak.contrib), 316, 110),
          a0(al, ak.name),
          a5(al),
          this.officers.appendChild(al));
      }
      T(this.rongyu, ag || !ae);
    }
  },
  Q = class {
    constructor(ad) {
      this.env = ad;
      let ae = ad.store;
      this.tab = "log";
      let af = d(ad.ui, {
        title: e("帮会见闻"),
        width: 680,
        height: 378,
        cls: "gd-news-win",
        onOpen: () => {
          ((this.tab = "log"), ad.watch(), this.render(!0));
        },
        onClose: () => ad.watch(),
      });
      this.p = af;
      let ag = af.canvas,
        ah = C(t("div", "gd-abs gd-tabs"), 10, 2);
      (ag.appendChild(ah),
        (this.tabLog = L("gd-tab gd-skin", e("帮会见闻"), () => this.pick("log"))),
        (this.tabChat = L("gd-tab gd-skin", e("帮聊查询"), () => this.pick("chat"))),
        ah.appendChild(this.tabLog),
        ah.appendChild(this.tabChat));
      let ai = C(t("div", "gd-abs gd-box gd-skin"), 10, 22, 660, 280);
      (ag.appendChild(ai),
        (this.area = a2(ai, "", 6, 4, 640, 274, 643)),
        (this.content = t("div", "gd-news")),
        this.area.content.appendChild(this.content),
        ae.on("log", () => this.p.visible && this.render(!1)),
        ae.on("chat", () => this.p.visible && this.render(!1)));
    }
    get ["needs"]() {
      return ["log"];
    }
    ["pick"](ad) {
      ((this.tab = ad), this.render(!0));
    }
    ["render"]() {
      let ad = this.env.store;
      if (
        (S(this.tabLog, "is-active", this.tab === "log"),
        S(this.tabChat, "is-active", this.tab === "chat"),
        X(this.content),
        this.tab === "log")
      ) {
        let ae = ad.log ? [...ad.log.lines].reverse() : [];
        for (let af of ae) {
          let ag = new Date(af.at),
            ah = t("div", "gd-news-line");
          (ah.appendChild(
            t(
              "span",
              "c-green",
              ag.getHours() + ":" + ag.getMinutes() + ":" + ag.getSeconds() + "\x20\x20",
            ),
          ),
            ah.appendChild(t("span", "", af.text)),
            this.content.appendChild(ah));
        }
      } else
        for (let ai of ad.chat) {
          let aj = t("div", "gd-news-line");
          aj.appendChild(t("span", "c-blue20", ai.name));
          let ak = t("span", "");
          (ac(ak, e("说：") + ai.text, [ab()]), aj.appendChild(ak), this.content.appendChild(aj));
        }
      this.area.fit();
    }
  },
  V = class {
    constructor(ad) {
      this.env = ad;
      let ae = d(ad.ui, {
        title: e("帮会武学"),
        width: 678,
        height: 348,
        kind: "plain",
        cls: "gd-kungfu",
        onOpen: () => this.render(),
      });
      this.p = ae;
      let af = ae.canvas;
      (k(af, "gd-bg-kungfu", 10, 2, 660, 300),
        (this.area = a2(af, "", 13, 24, 635, 278, 648)),
        ad.store.on("self", () => this.p.visible && this.render()),
        ad.bus.on("skill:learned", () => this.p.visible && this.render()));
    }
    ["skills"]() {
      let ad = this.env.game.skills;
      return !ad || !ad.model
        ? []
        : [...ad.model.defs.values()].filter((ae) => ae.tab === it).sort((ae, af) => ae.id - af.id);
    }
    ["render"]() {
      let ad = this.env,
        ae = ad.game.skills ? ad.game.skills.model : null,
        af = ad.game.items,
        ag = ad.game.attr ? ad.game.attr.level : 1,
        ah = this.skills();
      (a9(ah.map((ai) => ai.book)),
        X(this.area.content),
        ah.forEach((ai, aj) => {
          let ak = t("div", "gd-kf-row");
          ((ak.style.top = aj * 60 + "px"), ak.appendChild(t("div", "gd-kf-line")));
          let al = !!(ae && ae.known.has(ai.id));
          ak.appendChild(C(t("div", "gd-abs gd-item-slot"), 15, 6));
          let am = C(t("div", "gd-abs gd-item"), 17, 8);
          (a8(am, a6(ai.icon)), S(am, "is-dark", !al), ak.appendChild(am));
          let an = C(t("div", "gd-abs gd-l gd-kf-text"), 66, 5, 310, 50);
          if (
            (an.appendChild(t("div", "c-green", "【" + ai.name + "】")),
            an.appendChild(t("div", "", e("效果说明") + "：" + (ai.desc || ""))),
            ak.appendChild(an),
            al)
          )
            (ak.appendChild(t("div", "gd-kf-ok")),
              ak.appendChild(s(e("可在主操作栏的武功面板中提升或使用"), 400, 20, "c-yellow")));
          else {
            let ao = af && af.store ? af.store.countOf(ai.book) : 0,
              ap =
                af && af.store && typeof af.store.def == "function" ? af.store.def(ai.book) : null,
              aq = C(t("div", "gd-abs gd-l gd-lead1 c-orange"), 370, 5),
              ar = (at, au, av) => {
                let aw = t("div", "gd-line", e(at) + "：");
                (aw.appendChild(t("span", av ? "c-green" : "c-red", String(au))),
                  aq.appendChild(aw));
              };
            (ar("需要等级", ai.needLevel, ag >= ai.needLevel),
              ar("需要秘籍", ap ? ap.name : "", ao > 0),
              ar("需要帮贡", ai.bangGong, ai.bangGong <= ad.store.self.gong),
              ak.appendChild(aq),
              ak.appendChild(C(t("div", "gd-abs gd-item-slot"), 550, 6)));
            let as = C(t("div", "gd-abs gd-item"), 552, 8);
            (a8(as, a6(ai.bookIcon || (ap ? ap.icon : 0))),
              S(as, "is-dark", ao === 0),
              aa(as, () => (ai.book > 0 ? { id: ai.book, count: Math.max(ao, 1) } : null)),
              ak.appendChild(as),
              ak.appendChild(
                C(
                  m(e("学习"), () => ad.actions.learnSkill(ai)),
                  597,
                  26,
                ),
              ));
          }
          this.area.content.appendChild(ak);
        }),
        this.area.fit(ah.length * 60));
    }
  };
export { et as a, K as b, Q as c, V as d };
