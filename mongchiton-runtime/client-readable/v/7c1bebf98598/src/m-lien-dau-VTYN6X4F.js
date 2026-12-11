import { c as e } from "./chunk-EWN7VH5J.js";
import {
  A as f,
  B as h,
  C as i,
  D as l,
  E as m,
  F as o,
  ea as p,
  p as r,
  q as s,
  r as t,
  t as u,
  u as v,
  z as w,
} from "./chunk-L26IDQ3S.js";
import {
  B as x,
  g as y,
  i as C,
  j as E,
  k as L,
  l as T,
  m as a0,
  w as a1,
} from "./chunk-YGQD45YV.js";
import "./chunk-VQU7IAVJ.js";
import "./chunk-ORW3IGBX.js";
import { a as a2, b as a3, c as a4, f as a5 } from "./chunk-L56EC6FA.js";
import { e as a6, h as a7 } from "./chunk-G7CSBPVZ.js";
import "./chunk-7PIQG7SR.js";
import { a as a8 } from "./chunk-I3AV5POT.js";
import "./chunk-D2HUG73V.js";
import "./chunk-TP7LR553.js";
import "./chunk-RMEIXAO2.js";
import "./chunk-MJOOGOQ6.js";
import "./chunk-E7IVD3HZ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-JCWZ3BKM.js";
import "./chunk-R7R6YKHH.js";
import "./chunk-JPJB2LUO.js";
import "./chunk-G7DFYPEP.js";
import "./chunk-5KNA3AGO.js";
import "./chunk-YONW573M.js";
import "./chunk-LTSCT4IL.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-CUU4BHRS.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-RT7KKQA7.js";
import "./chunk-53P25WNB.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-DIDV7LM4.js";
import { e as a9 } from "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import { s as aa, t as ab } from "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var O = {
  vang: "#f4ed8a",
  cam: "#ffba2f",
  ngoc: "#73eebb",
  xanh: "#38ff26",
  lam: "#5ca8ff",
  do: "#ff3a3a",
  trang: "#ffffff",
};
function k(ac, ad, ae, af, ag, ah) {
  let ai = s(r("div", "mld-i mld-i-" + ad), { x: ae, y: af, w: ag, h: ah });
  return (ac.append(ai), ai);
}
function c(ac, ad, ae, af, ag, ah, ai) {
  let aj = s(r("div", "mld-t " + (ae || ""), ad), { x: af, y: ag, w: ah, h: ai });
  return (ac.append(aj), aj);
}
var D = (ac) =>
  String(ac || "")
    .replace(/[\s　]+/g, "\x20")
    .trim();
function pt(ac, ad, ae, af) {
  let ag = u(v(r("button", "mk-close"), 80, 80));
  return (
    (ag.type = "button"),
    ag.setAttribute("aria-label", "Đóng"),
    s(ag, { x: ad, y: ae, w: 80, h: 80 }),
    ag.addEventListener("click", af),
    ac.append(ag),
    ag
  );
}
function rt(ac, ad) {
  let ae = f({
    ...ac,
    onDong: () => {
      (ae.el.classList.remove("hidden"), ad.close());
    },
  });
  return ae;
}
var gt = (() => {
    let ac = {};
    for (let ad = 0; ad < 6; ad++)
      ((ac[1 + ad] = [115, 154 + 72 * ad]), (ac[7 + ad] = [440, 154 + 72 * ad]));
    return ((ac[13] = [278, 514]), (ac[14] = [206, 514]), (ac[16] = [350, 514]), ac);
  })(),
  $ = class extends a5 {
    constructor(ac, ad, ae) {
      (super(ac, ad, ae), (this.pcWin = this.win));
      let af = (this.w = rt(
        { tieuDe: ad("#征服"), x: 86, y: 51, w: 1108, h: 625, tieuDeW: 385, ten: "mld-cq" },
        this,
      )).el;
      ((this.the = h({
        ds: [ad("#跨服论剑天下第一"), ad("#3V3跨服竞技场")],
        x: 459,
        y: 84,
        chon: 1,
        vao: af,
        onChon: (as) => {
          as === 0 && (this.the.datChon(1), this.showTab(0));
        },
      })),
        i({ x: 96, y: 132, w: 1088, h: 500, vao: af }),
        (this.watchTabM = a2({
          bus: ae.bus,
          kind: () => 1,
          onBam: () => ae.watch && ae.watch(1),
          mobile: "ld",
        })),
        af.append(this.watchTabM.el),
        c(af, ad("#LienDauGio"), "mld-cam mld-cq-gio", 832, 84, 310),
        k(af, "cq-nen", 104, 142, 1068, 514));
      let ag = new a8(() => ae.items()),
        [ah, ai, aj] = ag.nodes;
      (ah.classList.add("mld-cq-hinh"), ai.classList.add("mld-cq-tb"));
      for (let [as, au] of ag.views) {
        let av = gt[as];
        av &&
          (au.root.classList.add("mld-o"),
          (au.root.style.left = av[0] + "px"),
          (au.root.style.top = av[1] + "px"));
      }
      (aj.classList.add("mld-o"), ai.append(aj), (this.frame = ag));
      let ak = (this.titleImg = s(r("img", "mld-cq-danh-hieu hidden"), {
        x: 207,
        y: 170,
        w: 200,
        h: 35,
      }));
      ((ak.alt = ""),
        (ak.draggable = !1),
        (ak.src = ab(aa.SCENE, a3)),
        (this.offline = c(af, ad("#玩家不在线"), "mld-giua hidden", 182, 300, 250, 27)));
      let [al, am] = String(ad("#被崇拜次数:　　　被鄙视次数:")).split(/　+/),
        an = c(af, "", "mld-cam mld-giua", 166, 579, 141, 27),
        ao = c(af, "", "mld-cam mld-giua", 312, 579, 130, 27);
      ((this.likeText = r("span", "mld-vang", "0")),
        (this.dislikeText = r("span", "mld-vang", "0")),
        an.append(D(al) + "\x20", this.likeText),
        ao.append(D(am) + "\x20", this.dislikeText),
        af.append(ah, ai, ak),
        o({
          chu: D(ad("#崇拜一下")),
          kieu: "nho",
          x: 172,
          y: 611,
          w: 130,
          h: 40,
          khe: { x: 10 },
          onBam: () => this.vote(1),
          vao: af,
        }),
        o({
          chu: D(ad("#鄙视一下")),
          kieu: "nho",
          x: 312,
          y: 611,
          w: 130,
          h: 40,
          khe: { x: 10 },
          onBam: () => this.vote(0),
          vao: af,
        }),
        c(af, ad("#排名"), "mld-ngoc mld-giua", 547, 156.5, 96, 27),
        c(af, ad("#姓名"), "mld-ngoc mld-giua", 663, 156.5, 270, 27),
        c(af, ad("#本周曾获论剑声望本周曾获论剑声望"), "mld-ngoc mld-giua", 943, 156.5, 211, 27),
        (this.rows = []),
        (this.ds = p({
          x: 537,
          y: 190,
          w: 650,
          h: 235,
          dongCao: 43,
          khe: 5,
          kieu: "tron",
          vao: af,
          veDong: (aw, ax, ay) => {
            (ay.classList.add("mld-cq-dong"),
              c(ay, String(aw.rank), "mld-so mld-giua", 16, 10.5, 100, 22),
              c(ay, a6(aw.name), "mld-giua mld-cat", 116, 8, 290, 27),
              c(ay, String(aw.score), "mld-giua", 406, 8, 200, 27));
          },
          onChon: (aw) => this.pick(aw.id),
        })));
      let ap = (aw, ax, ay, az) => {
        let aA = v(u(r("button", "mld-i mld-i-" + aw + " mld-nut-trang")), 17.5, 35, { x: 15 });
        ((aA.type = "button"),
          aA.setAttribute("aria-label", ay),
          s(aA, { x: ax, y: 445, w: 17.5, h: 35 }),
          aA.addEventListener("click", () => this.go(this.page + az)),
          af.append(aA));
      };
      (ap("trang-truoc", 775, "Trang trước", -1),
        af.append(s(r("div", "mld-o-trang"), { x: 807.5, y: 447.5, w: 80, h: 30 })),
        (this.pageLabel = c(af, "1/1", "mld-so mld-ngoc mld-giua", 807.5, 451.5, 80, 22)),
        ap("trang-sau", 902.5, "Trang sau", 1));
      let aq = s(r("div", "mld-cq-loi"), { x: 553, y: 488, w: 589, h: 112 }),
        ar = r("div", "");
      (a7(ar, ad("JingjiChangPanel#论剑声望可用于声望商城购物，每周一7:00清空，请勿囤积")),
        (this.rule2 = r("div", "")),
        aq.append(ar, this.rule2, r("div", "mld-do", ad("#Reset6h"))),
        af.append(aq),
        this.setMyRank(!1, 0),
        o({
          chu: ad("#声望商店购物"),
          kieu: "nho",
          x: 537,
          y: 611,
          w: 209,
          h: 40,
          khe: { x: 16 },
          onBam: () => ae.shop(),
          vao: af,
        }),
        o({
          chu: ad("#跨服包裹与收益取回"),
          kieu: "nho",
          x: 762,
          y: 611,
          w: 222,
          h: 40,
          khe: { x: 16 },
          onBam: () => ae.bag(),
          vao: af,
        }),
        o({
          chu: ad("#开始竞技"),
          kieu: "nho-vang",
          x: 1000,
          y: 611,
          w: 149,
          h: 40,
          khe: { x: 16 },
          onBam: () => ae.start(),
          vao: af,
        }));
    }
    get ["visible"]() {
      return !!(this.w && this.w.mo) || !this.win.classList.contains("hidden");
    }
    ["open"]() {
      (this.pcWin.classList.add("hidden"),
        this.w.hien(),
        this.the.datChon(1),
        super.showTab(1, !0));
    }
    ["showTab"](ac, ad = !1) {
      if (ac === 1 && this.w && !this.pcWin.classList.contains("hidden")) {
        this.open();
        return;
      }
      super.showTab(ac, ad);
    }
    ["close"]() {
      (super.close(), this.w && (this.frame.hideTip(), this.w.an()));
    }
    ["toggle"]() {
      this.visible ? this.close() : this.open();
    }
    ["setRank"](ac) {
      if (
        ((this.pages = Math.max(1, ac.pages)),
        (this.rows = ac.rows),
        this.ds.datDs(ac.rows),
        (this.pageLabel.textContent = this.page + "/" + this.pages),
        ac.rows.length === 0)
      ) {
        (this.api.notice(this.t("#暂无数据")), this.clearDetail(!1), (this.picked = 0));
        return;
      }
      this.pick(ac.rows[0].id);
    }
    ["pick"](ac) {
      this.picked = ac;
      let ad = this.rows.findIndex((ae) => ae.id === ac);
      (this.ds.datChon(ad), this.clearDetail(!1), this.api.player(ac));
    }
    ["setMyRank"](ac, ad) {
      if (!this.w) {
        super.setMyRank(ac, ad);
        return;
      }
      let ae = this.t(ac ? "#【已上榜】" : "#【未上榜】");
      a7(this.rule2, a4, [O.vang, O.cam, ae, O.cam, ad]);
    }
  },
  mt = { 1: "Thiếu Lâm", 2: "Toàn Chân", 3: "Cổ Mộ", 4: "Đào Hoa" },
  P = class {
    constructor(ac, ad, ae) {
      ((this.t = ad), (this.reply = ae), (this.timer = 0), (this.left = 0));
      let af = (this.win = w({ ten: "mld-bd", an: !0 }));
      k(af, "bd-nen", 396, 143, 450, 379);
      let ag = s(r("div", "mld-tieu-de"), { x: 513, y: 141, w: 220, h: 41 });
      (ag.append(t(ad("#竞技场报名"), "tieu-de")),
        af.append(ag),
        pt(af, 803, 128, () => {
          (this.reply(!1), this.close());
        }),
        k(af, "bd-khung", 419, 190, 406, 78),
        k(af, "bd-o", 429, 198, 60, 60),
        (this.head = s(r("div", "mld-bd-mat"), { x: 431, y: 200, w: 56, h: 56 })),
        af.append(this.head));
      let ah = (ak, al, am, an) => {
        let ao = c(af, "", "mld-cam mld-cat", al, am, an, 27),
          ap = r("span", "mld-vang");
        return (ao.append(ak + ":\x20", ap), ap);
      };
      ((this.leader = ah(ad("#队长"), 500.5, 196, 190)),
        (this.level = ah(ad("#等级"), 697, 196, 137)),
        (this.guild = ah(ad("#帮派"), 500.5, 233, 190)),
        (this.party = ah(ad("#门派"), 697, 233, 137)));
      let ai = e({ x: 427, y: 279, w: 400, h: 112, vao: af });
      (ai.noi.classList.add("mld-bd-loi"),
        ai.noi.append(
          r("div", "mld-cam", ad("#邀请您与他一起参与跨服竞技场")),
          r("div", "", ad("#报名后您将会随机遇到来自于其他区服玩家的战斗")),
          r(
            "div",
            "",
            ad("#在竞技场中您将获得声望与人物经验。声望可用于兑换声望商店中的装备与商城道具."),
          ),
          r(
            "div",
            "mld-do",
            ad(
              "#建议您打开“征服”面板，将需要进入竞技场的药品拖入跨服背包中，否则进入跨服后将无药可用.",
            ),
          ),
        ),
        (this.cuon = ai),
        c(af, ad("#请问您是否同意传送"), "mld-cam mld-giua", 434.5, 397, 196, 27));
      let aj = c(af, ad("#倒计时") + ":\x20", "mld-cam mld-giua", 640.5, 397, 167, 27);
      ((this.count = r("span", "mld-do mld-bd-dem", "15")),
        aj.append(this.count),
        o({
          chu: ad("#同意"),
          kieu: "vang",
          x: 416,
          y: 434,
          w: 200,
          h: 65,
          khe: { x: 10 },
          onBam: () => this.reply(!0),
          vao: af,
        }),
        o({
          chu: ad("#拒绝"),
          kieu: "to",
          x: 626,
          y: 434,
          w: 200,
          h: 65,
          khe: { x: 10 },
          onBam: () => this.reply(!1),
          vao: af,
        }),
        l({ x: 862, y: 190, w: 330, h: 230, kieu: "toi", vao: af }),
        m({ chu: ad("#队员列表"), x: 872, y: 198, w: 310, vao: af }),
        (this.list = s(r("div", "mld-bd-ds"), { x: 874, y: 232, w: 306, h: 180 })),
        af.append(this.list));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["show"](ac) {
      (this.win.classList.remove("hidden"),
        this.timer || this.startTimer(),
        (this.head.style.backgroundImage = ac.head
          ? 'url("' +
            (a9(ac.head) ||
              ab(aa.LOGIN, "ui.login.head.head_" + String(ac.head).split("").join("_"))) +
            "\x22)"
          : ""),
        (this.leader.textContent = a6(ac.leader)),
        (this.level.textContent = String(ac.level)),
        (this.guild.textContent = ac.guild),
        (this.party.textContent = mt[ac.party] || ""),
        this.list.replaceChildren());
      for (let ad of ac.members) {
        let ae =
            ad.state === E
              ? ["mld-xanh", this.t("#同意")]
              : ad.state === L
                ? ["mld-do", this.t("#拒绝")]
                : ["", this.t("ProcessionListRender#1")],
          af = r("div", "mld-bd-dong");
        (af.append(
          r("span", "mld-cat", a6(ad.name)),
          r("span", "", ad.level + "\x20" + this.t("#级")),
          r("span", "", mt[ad.party] || ""),
          r("span", ae[0], ae[1]),
        ),
          this.list.append(af));
      }
      this.cuon.capNhat(!0);
    }
    ["startTimer"]() {
      ((this.left = 15),
        (this.count.textContent = String(this.left)),
        (this.timer = window.setInterval(() => {
          (this.left--,
            (this.count.textContent = String(this.left)),
            this.left <= 0 && this.stopTimer());
        }, 1000)));
    }
    ["stopTimer"]() {
      this.timer && (window.clearInterval(this.timer), (this.timer = 0));
    }
    ["close"]() {
      (this.stopTimer(), this.win.classList.add("hidden"));
    }
  },
  dt = [
    [111, 96],
    [207, 172],
    [379, 173],
    [552, 173],
    [725, 174],
    [899, 140],
    [1039, 127],
  ],
  ft = 4,
  j = class {
    constructor(ac, ad, ae) {
      ((this.t = ad), (this.runs = [0, 0]));
      let af = f({
        tieuDe: ad("#竞技结果"),
        x: 86,
        y: 51,
        w: 1107,
        h: 659,
        tieuDeW: 385,
        dong: !1,
        ten: "mld-kq",
      });
      ((this.w = af), (this.win = af.el));
      let ag = af.el;
      (k(ag, "kq-nen", 104, 96, 1068, 598),
        (this.heads = dt.map(([ah, ai]) => c(ag, "", "mld-ngoc mld-giua", ah, 108.5, ai, 27))),
        (this.list = s(r("div", "mk-abs"), { x: 0, y: 0, w: 0, h: 0 })),
        ag.append(this.list),
        (this.yellow = c(ag, "", "mld-kq-doi mld-cam mld-giua", 110, 400, 342, 33)),
        (this.blue = c(ag, "", "mld-kq-doi mld-lam mld-giua", 827, 400, 342, 33)),
        (this.text = s(r("div", "mld-kq-loi"), { x: 124, y: 461, w: 1029, h: 150 })),
        ag.append(this.text),
        o({
          chu: ad("#退出竞技"),
          kieu: "nho",
          x: 575,
          y: 645,
          w: 130,
          h: 40,
          vao: ag,
          onBam: () => {
            (ae(), this.close());
          },
        }));
    }
    get ["visible"]() {
      return this.w.mo;
    }
    ["show"](ac) {
      let ad = this.t;
      ([
        "#排名",
        "#角色名",
        "#所属队伍",
        ac.flagMap ? "#曾占领旗帜数" : "#胜负状态",
        "#胜率",
        "#击败玩家数",
        "#被击败次数",
      ].forEach((ak, al) => {
        this.heads[al].textContent = ad(ak);
      }),
        this.list.replaceChildren(),
        ac.rows.forEach((ak, al) => {
          let am = 2;
          ac.flagMap
            ? ac.yellow !== ac.blue && (am = (ak.team === C) == ac.yellow > ac.blue ? 1 : 0)
            : ac.winner > 0 && (am = ak.team === ac.winner ? 1 : 0);
          let an = ac.flagMap
              ? String(ak.flags)
              : ad(am === 1 ? "#战胜" : am === 0 ? "#战败" : "#战平"),
            ao = 145 + 41 * al;
          (k(this.list, "kq-dong", 110, ao, 1056, 36),
            [
              String(al + 1),
              a6(ak.name),
              ad(ak.team === C ? "#黄队" : "#蓝队"),
              an,
              Math.floor(ak.rate / 100) + "%",
              String(ak.kills),
              String(ak.deaths),
            ].forEach((ap, aq) => {
              let [ar, as] = dt[aq];
              c(
                this.list,
                ap,
                "mld-giua mld-cat" +
                  (aq === 4 ? " mld-xanh" : "") +
                  (aq === 0 || aq === 2 ? " mld-so" : ""),
                ar,
                ao + 4.5,
                as,
                27,
              );
            }));
        }),
        this.dem(0, this.yellow, ad(ac.flagMap ? "#黄队最终占旗数" : "#黄队击败对手数"), ac.yellow),
        this.dem(1, this.blue, ad(ac.flagMap ? "#蓝队最终占旗数" : "#蓝队击败对手数"), ac.blue));
      let ae = ac.reward,
        af,
        ag;
      ac.mine === a0
        ? ([af, ag] = [ad("JingjiResultPanel#恭喜，您所在队伍本次竞技胜利"), "mld-xanh"])
        : ac.mine === T
          ? ([af, ag] = [
              ad("JingjiResultPanel#很遗憾，您所在队伍本次竞技失败") + ad("#您额外获得安慰奖："),
              "mld-do",
            ])
          : ([af, ag] = [ad("JingjiResultPanel#您所在队伍本次竞技战平"), "mld-trang"]);
      let [ah, ...ai] = String(af).split(/<br\s*\/?>/i);
      (this.text.replaceChildren(),
        this.text.append(r("div", "mld-kq-tieu " + ag, ah)),
        ai.length > 0 && this.text.append(r("div", "", ai.join("\x20"))));
      let aj = (ak, al, am, an) => {
        let ao = r("div", "");
        (ao.append(
          ad(ak),
          r("span", "mld-xanh", String(al)),
          "(" + ad("#本场") + ")/ ",
          r("span", "mld-ngoc", String(am)),
          "(" + ad("#今日") + ")/ ",
          r("span", "mld-ngoc", String(an)),
          "(" + ad("#今日上限") + ")",
        ),
          this.text.append(ao));
      };
      (aj("#经验：", ae.exp, ae.expDay, ae.expMax),
        aj("#真气：", ae.zq, ae.zqDay, ae.zqMax),
        aj("#论剑声望：", ae.sw, ae.swDay, ae.swMax),
        this.text.append(r("div", "", ad("#竞技收益已全部进入跨服包裹，返回原服后可领"))),
        this.w.hien());
    }
    ["dem"](ac, ad, ae, af) {
      this.runs[ac] && (window.cancelAnimationFrame(this.runs[ac]), (this.runs[ac] = 0));
      let ag = (ak) => {
        ad.textContent = ae + "\x20" + ak;
      };
      if (!(af > 0)) {
        ag(0);
        return;
      }
      let ah = (af / ft) * 1000,
        ai = performance.now(),
        aj = (ak) => {
          let al = Math.min(Math.max((ak - ai) / ah, 0), 1);
          (ag(al >= 1 ? af : Math.floor(af * Math.sqrt(1 - (al - 1) * (al - 1)))),
            (this.runs[ac] = al < 1 ? window.requestAnimationFrame(aj) : 0));
        };
      aj(ai);
    }
    ["close"]() {
      for (let ac = 0; ac < 2; ac++)
        this.runs[ac] && (window.cancelAnimationFrame(this.runs[ac]), (this.runs[ac] = 0));
      this.w.an();
    }
  },
  z = class extends x {
    constructor(ac, ad, ae) {
      (super(ac, ad, ae), this.win.remove());
      let af = (this.w = rt(
        { tieuDe: ad("#跨服包裹"), x: 156, y: 65, w: 411, h: 640, tieuDeW: 270, ten: "mld-tui" },
        this,
      ));
      this.win = af.el;
      let ag = af.el;
      (k(ag, "tui-nen", 171, 104, 381, 538),
        (this.info = s(r("div", "mld-tui-tin"), { x: 182, y: 112, w: 346, h: 105 })),
        ag.append(this.info));
      let ah = s(r("div", "mk-abs"), { x: 0, y: 0, w: 0, h: 0 });
      for (let aj of this.views) {
        let ak = aj.slot - y;
        (aj.root.classList.add("mld-o"),
          (aj.root.style.left = 177 + 62 * (ak % 6) + "px"),
          (aj.root.style.top = 236 + 62 * Math.floor(ak / 6) + "px"),
          ah.append(aj.root));
      }
      ag.append(ah);
      let ai = s(r("div", "mld-t mld-xanh mld-tui-loi"), { x: 182, y: 591, w: 346, h: 42 });
      (a7(ai, ad("KuafuLunjianBackpack#本包裹将与跨服战场连通1")),
        ag.append(ai),
        (this.batchBtn = o({
          chu: ad("#批量存取"),
          kieu: "nho",
          x: 207,
          y: 652,
          w: 150,
          h: 40,
          khe: { x: 10 },
          onBam: () => ae.batch(),
          vao: ag,
        })),
        (this.claimBtn = o({
          chu: ad("#领取收益"),
          kieu: "nho-vang",
          x: 367,
          y: 652,
          w: 150,
          h: 40,
          khe: { x: 10 },
          onBam: () => ae.claim(),
          vao: ag,
        })),
        this.syncButtons(),
        this.set({ line: 1, exp: 0, prestige: 0, copper: 0, zhenqi: 0, items: [] }));
    }
    ["setArena"](ac) {
      (super.setArena(ac), delete this.win.dataset.place);
    }
    ["set"](ac) {
      if ((super.set(ac), !this.info)) return;
      let ad = this.t;
      this.info.replaceChildren(r("div", "", ad("#跨服战场：") + ad("#战场") + ac.line));
      let ae = [
        [ad("#所获经验："), ac.exp, "mld-xanh"],
        [ad("#所获声望："), ac.prestige, "mld-xanh"],
        [ad("#所获铜币："), ac.copper, "mld-xanh"],
        [ad("#所获真气："), ac.zhenqi, "mld-lam"],
      ];
      for (let [af, ag, ah] of ae)
        if (ag > 0) {
          let ai = r("div", "", af);
          (ai.append(r("span", ah, String(ag))), this.info.append(ai));
        }
    }
  },
  F = class extends a1 {
    constructor(ac, ad, ae) {
      (super(ac, ad, ae), this.node.remove());
      let af = (this.node = w({ ten: "mld-ht", full: !0, an: !0, z: 20 }));
      af.dataset.stack = "none";
      let ag = v(u(r("button", "mld-i mld-i-ht-the mld-ht-the")), 100, 45);
      ((ag.type = "button"),
        ag.setAttribute("aria-label", "Thu gọn"),
        s(ag, { x: 200, y: 87, w: 100, h: 45 }),
        ag.addEventListener("click", () => {
          let ai = af.classList.toggle("is-folded");
          ag.setAttribute("aria-label", ai ? "Mở" : "Thu gọn");
        }));
      let ah = s(r("div", "mld-ht-than"), { x: 0, y: 0, w: 0, h: 0 });
      (k(ah, "ht-nen", 100, 129, 300, 292),
        (this.cuon = e({ x: 112, y: 140, w: 280, h: 229, vao: ah })),
        (this.text = this.cuon.noi),
        this.text.classList.add("mld-ht-chu"),
        o({
          chu: ad("#打开跨服包裹"),
          kieu: "nho",
          x: 173,
          y: 376,
          w: 154,
          h: 40,
          onBam: ae,
          vao: ah,
        }),
        af.append(ag, ah));
    }
    ["set"](ac) {
      (super.set(ac), this.cuon.capNhat(!0));
    }
  },
  ct = { ConquerWindow: $, ConfirmPanel: P, ResultPanel: j, BagWindow: z, BattleHud: F };
function Mt(ac) {
  (ac.addStyle("css/m/lien-dau.css"),
    ac.bus.on("arena:m-lop", (ad) => {
      ((ad.da = !0), ad.ok(ct));
    }),
    ac.bus.emit("arena:m-san", ct));
}
export { z as MBag, P as MConfirm, $ as MConquer, F as MHud, j as MResult, Mt as dung };
