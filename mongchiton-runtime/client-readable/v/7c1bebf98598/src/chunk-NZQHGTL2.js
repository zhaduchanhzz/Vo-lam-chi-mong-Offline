import { i as h, m as i } from "./chunk-R36NKMCD.js";
import { D as o, a as q } from "./chunk-3LTENEVM.js";
import { a as r } from "./chunk-E5IESI6W.js";
import {
  b as s,
  c as t,
  d as w,
  e as F,
  f as K,
  g as Q,
  h as V,
  i as X,
  k as Y,
  l as Z,
  m as a0,
  n as a1,
  p as a2,
  r as a3,
} from "./chunk-XUEWC4VW.js";
import { a as a4, c as a5, d as a6, e as a7, f as a8 } from "./chunk-6FNWBOG3.js";
import { f as a9 } from "./chunk-RT7KKQA7.js";
import { f as aa } from "./chunk-QNC2KIPX.js";
import { x as ab } from "./chunk-DUIZS5LM.js";
var M = 400,
  J = 1000,
  E = class {
    constructor(ac) {
      ((this.opts = ac),
        (this.auto = !1),
        (this.busy = !1),
        (this.timer = 0),
        (this.busyTimer = 0),
        (this.root = w(t("div", "mr-drawer hidden"), ac.left ?? -10, ac.top ?? 273, 425, 107)),
        this.root.append(X("backGroud", 0, 0, 425, 107), X("canvas1", 0, 0, 425, 107)));
      let ad = ac.layout || {},
        ae = (aj, ak, al) => ad[aj] || [ak, al];
      ((this.itemName = F(...ae("name", 17, 15), "mr-c-orange")),
        (this.slot = a3()),
        w(this.slot.root, 17, 32));
      let af = w(t("div", "mr-drawer-zhufu"), ...ae("zhufu", 65, 19)),
        ag = t("span", "t-label mr-c-orange", ac.labels.zhufu);
      (ad.zhufuPre && (ag.style.whiteSpace = "pre"),
        af.appendChild(ag),
        (this.bar = a0("ui.kungfu.exp.bg", 120, 110, 4, 3)),
        af.appendChild(this.bar.root),
        (this.tip = F(...ae("tip", 63, 31), "mr-c-red mr-lead-1", "", 205)),
        (this.need = F(...ae("need", 270, 30), "mr-c-white mr-lead-6", "", 150)));
      let ah = ad.skin || "smallButton";
      ((this.startBtn = w(
        Y(ah, ac.labels.start, () => this.start(!1)),
        ...ae("start", 310, 70),
      )),
        (this.autoBtn = w(
          Y(ah, ac.labels.auto, () => this.toggleAuto()),
          ...ae("auto", 365, 70),
        )));
      let ai = w(
        Z({ skin: "closeButton" }, "Đóng", () =>
          ac.closeAsk ? ac.closeAsk(() => this.close()) : this.close(),
        ),
        404,
        2,
        19,
        18,
      );
      (this.root.append(
        this.itemName,
        this.slot.root,
        af,
        this.tip,
        this.need,
        this.startBtn,
        this.autoBtn,
        ai,
      ),
        ac.labels.check &&
          ((this.check = w(
            a1(!1, (aj) => {
              (this.stopAuto(), ac.onCheck && ac.onCheck(aj));
            }),
            270,
            10,
          )),
          (this.checkLabel = F(291, 9, "mr-c-yellow", ac.labels.check)),
          this.root.append(this.check, this.checkLabel)));
    }
    get ["visible"]() {
      return !this.root.classList.contains("hidden");
    }
    ["open"]() {
      (this.setBusy(!1), a2(this.root, !1));
    }
    ["close"]() {
      (this.stopAuto(), this.setBusy(!1), this.stopAuto(), a2(this.root, !0));
    }
    ["setChecked"](ac) {
      this.check &&
        ((this.check.dataset.on = ac ? "1" : "0"),
        this.check.classList.toggle("is-on", ac),
        this.check.setAttribute("aria-checked", ac ? "true" : "false"));
    }
    ["showCheck"](ac) {
      this.check && (a2(this.check, !ac), a2(this.checkLabel, !ac));
    }
    ["setItem"](ac, ad) {
      ((this.itemName.textContent = ad || (ac ? ac.name : "")), this.slot.set(ac));
    }
    ["setZhufu"](ac, ad) {
      this.bar.set(ac, ad);
    }
    ["setTip"](ac) {
      K(this.tip, ac);
    }
    ["setNeed"](ac) {
      K(this.need, ac);
    }
    ["setBusy"](ac) {
      ((this.busy = ac),
        (this.startBtn.disabled = ac || this.auto),
        clearTimeout(this.busyTimer),
        (this.busyTimer = ac ? setTimeout(() => this.afterResult(!0), J) : 0));
    }
    ["setEnabled"](ac) {
      ((this.enabled = ac),
        (this.startBtn.disabled = !ac || this.busy || this.auto),
        (this.autoBtn.disabled = !ac),
        ac || this.stopAuto());
    }
    ["start"](ac) {
      if (!ac) {
        this.auto || this.opts.onStart();
        return;
      }
      this.busy || (this.setBusy(!0), this.opts.onStart() === !1 && this.afterResult(!0));
    }
    ["say"](ac) {
      this.opts.notify && ac && this.opts.notify(0, ac);
    }
    ["toggleAuto"]() {
      if (this.auto) {
        (this.stopAuto(),
          this.opts.sayOnStop || this.say(this.opts.autoText && this.opts.autoText.stop));
        return;
      }
      if (!(this.opts.beforeAuto && !this.opts.beforeAuto())) {
        if (this.opts.askAuto) {
          this.opts.askAuto(() => {
            !this.auto && this.visible && this.enabled !== !1 && this.beginAuto();
          });
          return;
        }
        this.beginAuto();
      }
    }
    ["beginAuto"]() {
      (this.say(this.opts.autoText && this.opts.autoText.start),
        (this.auto = !0),
        (this.autoBtn.textContent = this.opts.labels.stop),
        (this.startBtn.disabled = !0),
        this.start(!0));
    }
    ["stopAuto"]() {
      (clearTimeout(this.timer),
        (this.timer = 0),
        this.auto &&
          ((this.auto = !1),
          (this.autoBtn.textContent = this.opts.labels.auto),
          this.opts.sayOnStop && this.say(this.opts.autoText && this.opts.autoText.stop)),
        (this.startBtn.disabled = this.busy || this.enabled === !1));
    }
    ["afterResult"](ac) {
      if ((this.setBusy(!1), clearTimeout(this.timer), !!this.auto)) {
        if (!ac || !this.visible) {
          this.stopAuto();
          return;
        }
        this.timer = setTimeout(() => {
          this.auto && this.visible && this.start(!0);
        }, M);
      }
    }
  },
  W = [115, 35, 100, 28, 110, 63, 115, 33, 65, 76],
  P = [305, 270, 225, 195, 165, 135, 102, 78, 46, 2],
  u = (ac, ad) => "<font color='" + ac + "\x27>" + ad + "</font>";
function U() {
  let ac = q["JingJieshuoming#朝廷积弱铁骑犯境大侠郭靖为救百姓于水火邀天下英雄于少林寺商讨"]
    .normalize("NFC")
    .replace(/Tàng Kinh (Bí|Mật) Quyển/g, "Tàng Kinh Quyển");
  return "<textformat leading='3'>" + a6(a5(ac, [a4.ORANGE, a4.WHITE])) + "</textformat>";
}
var H = class {
  constructor(ac) {
    ((this.cx = ac),
      (this.cfg = null),
      (this.st = null),
      (this.view = 0),
      (this.levelBtns = []),
      (this.helpWin = null));
    let ad = (this.root = t("div", "mr-page mr-jingjie hidden"));
    (ad.append(
      X("box_transparence", 0, 0, 184, 365),
      X("box_transparence", 183, 0, 221, 365),
      Q("ui.char.jingjie.bg1", 1, 2),
      Q("ui.char.jingjie.bg2", 184, 2),
    ),
      (this.btns = w(t("div", "mr-layer"), 0, 0)),
      (this.picture = V(ab("/res/ui/jingjie/1.png"), 205, 10)),
      (this.helpBtn = w(
        Y("smallButton", q["境界说明"], () => this.openHelp()),
        105,
        8,
      )),
      (this.actBtn = w(
        Y("smallButton", q["开始领悟"], () => this.openDrawer()),
        310,
        222,
      )),
      (this.attrMain = F(205, 280, "")),
      (this.attrSkill = F(300, 280, "")),
      (this.weilie = F(228, 7, "mr-c-red", q["境界-位列仙班已激活"], 170)),
      a9(this.weilie, () =>
        s(
          "<textformat leading='6'>" +
            u(
              a4.WHITE,
              q["境界-位列仙班已激活"] +
                "<br>" +
                o.weilieGain +
                "<br>" +
                q[
                  "境界-位列仙班特技:10%的几率触发无敌状态效果3秒；人物防御属性提升20%、生命属性提升50%"
                ],
            ) +
            "</textformat>",
          a4.WHITE,
        ),
      ),
      ad.append(
        this.btns,
        this.picture,
        this.helpBtn,
        this.actBtn,
        F(205, 260, "mr-c-green", q["本境界获得属性提升："]),
        this.attrMain,
        this.attrSkill,
        this.weilie,
      ),
      (this.drawer = new E({
        labels: {
          zhufu: q["突破祝福值："],
          start: q["开始突破"],
          auto: q["自动突破"],
          stop: q["停止突破"],
        },
        onStart: () => ac.send.jingjie(i.Upgrade, this.st ? this.st.level + 1 : 1),
        left: -15,
        top: 266,
        layout: {
          name: [12, 3],
          zhufu: [63, 18],
          zhufuPre: !0,
          tip: [63, 33],
          need: [265, 34],
          skin: "secondButton",
          start: [270, 70],
          auto: [343, 70],
        },
        notify: (af, ag) => ac.notify(af, ag),
        autoText: { start: q["已开始自动领悟！"], stop: q["已停止自动领悟！"] },
        sayOnStop: !0,
        askAuto: (af) => this.askAuto(af),
        closeAsk: (af) => this.askClose(af),
      })),
      a8(
        this.drawer.tip,
        a7(
          a5(
            a6(q["JingJieTuPoCanvas#突破失败将会增加一定幅度的祝福值祝福值越高则下次突破成功几率"]),
            [a4.RED],
          ),
        ),
        0,
        !0,
      ),
      (this.drawer.need.style.width = ""),
      (this.drawer.need.style.whiteSpace = "nowrap"),
      ad.appendChild(this.drawer.root));
    let ae = ac.bag ? ac.bag() : null;
    ae &&
      ae.onChange &&
      ae.onChange((af) => {
        af === "bag" && this.drawer.visible && this.renderDrawer();
      });
  }
  ["setConfig"](ac) {
    ((this.cfg = ac), this.render());
  }
  ["setState"](ac) {
    let ad = this.st && ac.level !== this.st.level;
    ((this.st = ac), ad && (this.view = 0), this.render());
  }
  ["onResult"](ac) {
    ac.act === i.Upgrade &&
      (this.drawer.afterResult(ac.status === h.Fail),
      ac.status === h.OK && (this.drawer.close(), this.render()));
  }
  ["closePanels"]() {
    (this.drawer.close(), this.helpWin && this.helpWin.close());
  }
  ["viewLevel"]() {
    if (this.view) return this.view;
    let ac = this.cfg ? this.cfg.top : 10;
    return Math.min((this.st ? this.st.level : 0) + 1, ac);
  }
  ["setView"](ac) {
    this.cx.readOnly || ((this.view = ac), this.drawer.close(), this.render());
  }
  ["openDrawer"]() {
    this.actBtn.disabled ||
      this.drawer.visible ||
      (this.drawer.open(), this.renderDrawer(), this.render());
  }
  ["askAuto"](ac) {
    aa({
      root: this.cx.ui,
      cls: "mr-alert mr-jj-auto",
      text: a8(
        t("div"),
        a7(
          a5(q["Dugujiujian_LingwuPanelMediator#您希望自动使用背包中的领悟道具领悟本阶招式1"], [
            a4.RED,
            a4.GREEN,
          ]),
        ),
        void 0,
        !0,
      ),
      buttons: [{ label: q["开始自动领悟"], run: ac }, { label: q["取消"] }],
    });
  }
  ["askClose"](ac) {
    let ad = () => {
        (ac(), this.render());
      },
      ae = this.st ? this.st.zhufu : 0;
    if (ae <= 0) {
      ad();
      return;
    }
    let af =
      a5(q["JingJieTuPoCanvas#境界突破祝福值重要提示境界突破失败将会增加一定幅度的祝福值祝"], [
        a4.RED,
        a4.GREEN,
        a4.GREEN,
        a4.RED,
        ae,
      ]).replace(/<s*$/, "") + "</textformat>";
    aa({
      root: this.cx.ui,
      cls: "mr-alert mr-jj-close",
      text: a8(t("div"), a7(af), void 0, !0),
      buttons: [{ label: q["关闭面板"], run: ad }, { label: q["继续提升"] }],
    });
  }
  ["openHelp"]() {
    if (!this.helpWin) {
      let ac = (this.helpWin = r(this.cx.ui, {
          kind: "panel_btn",
          title: q["境界说明"],
          w: 530,
          h: 257,
          className: "mr-jj-help",
        })),
        ad = F(20, 15, "");
      (a8(ad, a7(U())),
        ac.body.append(
          ad,
          w(
            Y("secondButton", q["关闭"], () => ac.close()),
            227,
            189,
          ),
        ));
    }
    this.helpWin.open();
  }
  ["levelTip"](ac) {
    let ad = this.cfg && this.cfg.levels[ac],
      ae = this.st;
    if (!ad || !ae) return "";
    let af = ae.level,
      ag = ae.floor,
      ah = "" + q["境界名称："] + u(a4.GREEN, ad.name) + "<br>" + q["境界状态："];
    return (
      (ah +=
        ac < af
          ? u(a4.GREEN, q["已突破"])
          : ac < ag
            ? u(a4.YELLOW, q["尚未突破"])
            : u(a4.RED, q["不可突破"])),
      (ah +=
        "<br>" +
        q["突破前提（副本）："] +
        (ac < ag
          ? u(a4.GREEN, q["已达成"])
          : u(a4.RED, "" + q["通过藏经阁第"] + (ac + 1) + q["层"]))),
      (ah +=
        "<br>" +
        q["突破前提（境界）："] +
        (ac < af + 1 || ac === 0 ? u(a4.GREEN, q["已达成"]) : u(a4.RED, q["领悟上一境界"]))),
      (ah += "<br>" + u(a4.BLUE50, q["突破方法："] + ad.desc)),
      ah
    );
  }
  ["actState"](ac) {
    let ad = this.st,
      ae = ad.floor,
      af = ad.level + 1;
    return ae >= ac && (ae >= af || af - ae === 1)
      ? af > ac
        ? { label: q["已领悟"], enabled: !1 }
        : { label: q["开始领悟"], enabled: af === ac }
      : { label: q["未领悟"], enabled: !1 };
  }
  ["render"]() {
    let ac = this.cfg,
      ad = this.st;
    if (!ac || !ad) return;
    let ae = this.viewLevel(),
      af = ac.levels[ae - 1];
    if (!af) return;
    let ag = !!this.cx.readOnly;
    (this.btns.replaceChildren(), (this.levelBtns = []));
    for (let ai = 0; ai < ac.top && ai < W.length; ai++) {
      let aj = ad.floor >= ai + 1 ? (ai < ad.level ? "a" : "b") : "c",
        ak = w(
          Z({ button: "ui.char.jingjie.btn." + aj }, "", () => this.setView(ai + 1)),
          W[ai],
          P[ai],
        );
      ((ak.dataset.level = String(ai + 1)),
        (ak.dataset.kind = aj),
        ag ? (ak.style.pointerEvents = "none") : a9(ak, () => s(this.levelTip(ai), a4.WHITE)),
        this.btns.appendChild(ak),
        this.levelBtns.push(ak));
    }
    ((this.picture.src = ab("/res/ui/jingjie/" + ae + ".png")),
      this.renderAttrs(af),
      a2(this.weilie, !ad.weilie));
    let ah = ag ? { label: q["开始领悟"], enabled: !1 } : this.actState(ae);
    ((this.actBtn.textContent = ah.label),
      (this.actBtn.disabled = !(ad.open && ah.enabled) || this.drawer.visible),
      this.drawer.visible &&
        (ad.open && ah.enabled
          ? this.renderDrawer()
          : (this.drawer.close(), (this.actBtn.disabled = !0))));
  }
  ["renderAttrs"](ac) {
    let ad = (af) => "<textformat leading='1'><font color='#00ffff'>" + af + "</font></textformat>";
    a8(
      this.attrMain,
      a7(
        ad(
          [
            q["攻击："] + "+" + ac.atk,
            q["防御："] + "+" + ac.def,
            q["生命："] + "+" + ac.hp,
            q["内力："] + "+" + ac.mp,
            q["体力："] + "+" + ac.sp,
          ]
            .map((af) => af + "<br>")
            .join(""),
        ),
      ),
    );
    let ae = [
      [q["门派绝学："], ac.attPhai],
      [q["江湖绝学："], ac.attGiangHo],
      [q["其他绝学："], ac.attOther],
    ]
      .filter(([, af]) => af !== 0)
      .map(([af, ag]) => af + "+" + ag + q["层"] + "<br>")
      .join("");
    a8(this.attrSkill, a7(ad(ae)));
  }
  ["itemOf"](ac) {
    let ad = this.cfg && this.cfg.items && this.cfg.items.get(ac);
    if (ad) return ad;
    let ae = this.cx.bag ? this.cx.bag() : null,
      af = ae && ae.def ? ae.def(ac) : null;
    return af ? { id: ac, name: af.name, icon: af.icon } : void 0;
  }
  ["countOf"](ac) {
    let ad = this.cx.bag ? this.cx.bag() : null;
    return ad && ad.store ? ad.store.countOf(ac) : this.cx.countItem(ac);
  }
  ["renderDrawer"]() {
    let ac = this.cfg,
      ad = this.st;
    if (!ac || !ad) return;
    let ae = ac.levels[ad.level];
    if (!ae) {
      this.drawer.setEnabled(!1);
      return;
    }
    let af = this.itemOf(ae.itemId),
      ag = af ? af.name : "",
      ah = this.countOf(ae.itemId),
      ai = ah >= 0 && ah < ae.itemCount;
    (this.drawer.setItem(af, ag),
      this.drawer.slot.root.classList.toggle("mr-gray", ai),
      this.drawer.setZhufu(ad.zhufu, ae.zhufuMax),
      a8(
        this.drawer.need,
        a7(
          "<textformat leading='3'>" +
            u(a4.WHITE, q["本次提升需要："] + "\x20") +
            u(ai ? a4.RED : a4.GREEN, ag + "\x20" + ae.itemCount + q["本"]) +
            "<br>" +
            u(a4.WHITE, "" + q["本次提升成功率："] + ae.prob / 100 + "%") +
            "</textformat>",
        ),
      ),
      this.drawer.setEnabled(!0));
  }
};
export { E as a, U as b, H as c };
