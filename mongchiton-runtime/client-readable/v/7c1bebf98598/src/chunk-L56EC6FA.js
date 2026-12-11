import { a as f, b as g, d as h, e as i, f as j, h as k, i as l } from "./chunk-G7CSBPVZ.js";
import { a as m } from "./chunk-7PIQG7SR.js";
import { a as n } from "./chunk-I3AV5POT.js";
import { V as o } from "./chunk-MBGQJ7I7.js";
import { i as p, s as r, v as s } from "./chunk-M2HFZX25.js";
import { s as t, t as u } from "./chunk-ZJQM76WU.js";
import { x as w } from "./chunk-DUIZS5LM.js";
var P = 15000,
  A = 38,
  J = 46,
  X = 56,
  D = { 1: 0, 2: 0 },
  V = new Set(),
  K = 0,
  G = !1,
  Q = 0.4,
  Z = 0.75,
  L = 3;
function tt(x) {
  let S = x.el,
    a0 = S.parentElement,
    a1 = a0 && a0.offsetWidth ? a0.getBoundingClientRect().width / a0.offsetWidth : 0;
  if (!a1) return;
  let a2 = document.documentElement.clientHeight,
    a3 = () => (
      (S.style.transform = ""),
      (S.style.left = ""),
      (S.style.top = ""),
      S.getBoundingClientRect()
    ),
    a4 = (af) => {
      let ag = -1 / 0;
      for (let ah of a0.querySelectorAll("button, .mk-nut, .mk-the")) {
        let ai = ah.getBoundingClientRect();
        ai.width > 4 &&
          !S.contains(ah) &&
          ah !== S &&
          ai.left < af.right &&
          ai.right > af.left &&
          ai.bottom <= af.bottom - 4 &&
          (ag = Math.max(ag, ai.bottom));
      }
      return ag;
    },
    a5 = a3();
  (S.classList.remove("is-tiny"), (a5 = a3()));
  let a6 = (a2 - L - a5.top) / a5.height;
  a6 < Z && (S.classList.add("is-tiny"), (a5 = a3()), (a6 = (a2 - L - a5.top) / a5.height));
  let a7 = -1 / 0,
    a8 = 1 / 0,
    a9 = [];
  for (let af of document.querySelectorAll(".mkh-nut")) {
    let ag = af.getBoundingClientRect();
    ag.width &&
      !a0.contains(af) &&
      ag.top < a5.bottom &&
      ag.bottom > a5.top &&
      (a9.push(ag), ag.right <= a5.left + 1 && (a7 = Math.max(a7, ag.right)));
  }
  for (let ah of a9) ah.left >= a7 && ah.left < a8 && ah.right > a5.left && (a8 = ah.left);
  let aa = Math.min(1, a6),
    ab = 0;
  if (a8 < 1 / 0 && a5.right > a8 - L) {
    let ai = (a8 - L - Math.max(a7, 0) - L) / a5.width;
    ai >= 0.7 && ((aa = Math.min(aa, ai)), (ab = (a8 - L - a5.width * aa - a5.left) / a1));
  }
  aa = Math.max(aa, Q);
  let ac = parseFloat(getComputedStyle(S).transform.split("(")[1]) || 1,
    ad = a5.top;
  ((S.style.transform = "scale(" + ac * aa + ")"),
    ab && (S.style.left = "calc(" + getComputedStyle(S).left + " + " + ab + "px)"));
  let ae = ad + a5.height * aa - (a2 - L);
  if (ae > 0) {
    let aj = Math.min(ae, Math.max(0, ad - (a4(a5) + 1)));
    S.style.top = "calc(" + getComputedStyle(S).top + " - " + aj / a1 + "px)";
  }
}
function $(x) {
  if (!x.el.isConnected) return;
  if (!x.win) {
    tt(x);
    return;
  }
  let y = x.win.getBoundingClientRect(),
    S = x.win.offsetHeight ? y.height / x.win.offsetHeight : 1,
    a0 = document.documentElement.clientHeight,
    a1 = y.bottom + A * S <= a0 - X * S,
    a2 = y.top - J * S >= 0;
  (x.el.classList.toggle("is-top", !a1 && a2),
    (x.el.style.top =
      !a1 && !a2
        ? Math.max(0, x.win.offsetHeight - A - 8 - (y.bottom + A * S - a0) / S) + "px"
        : ""));
}
function it(x, y) {
  if ((window.clearInterval(x.timer), (x.timer = 0), !y)) return;
  let S = () => {
    ($(x), x.draw());
    let a0 = Date.now();
    a0 - K >= P / 3 && ((K = a0), x.bus.emit("watch:ask-counts"));
  };
  (S(), x.win || window.setTimeout(() => $(x), 700), (x.timer = window.setInterval(S, P)));
}
var W =
    typeof IntersectionObserver == "function"
      ? new IntersectionObserver((x) => {
          for (let y of x) {
            let S = U.get(y.target);
            S && it(S, y.isIntersecting);
          }
        })
      : null,
  U = new Map();
function Y(x) {
  let y = (a7, a8, a9) => {
      let aa = document.createElement(a7);
      return ((aa.className = a8), a9 && (aa.textContent = a9), aa);
    },
    S = y("button", "wt-tab " + (x.mobile ? "is-m is-m-" + x.mobile : "is-pc"));
  S.type = "button";
  let a0 = y("u", "", "0"),
    a1 = y("span", "wt-on");
  a1.append(y("em", "wt-dot"), a0, "\x20" + m.countLabel);
  let a2 = y("i", "");
  a2.append(a1, y("span", "wt-offt", m.tabNone));
  let a3 = y("span", "wt-tx");
  a3.append(y("b", "", m.open), a2);
  let a4 = y("span", "wt-in");
  a4.append(y("span", "wt-ic"), a3, y("span", "wt-ch", "»"));
  let a5 = y("span", "wt-ring");
  (a5.append(a4), S.append(a5), S.addEventListener("click", () => x.onBam()));
  let a6 = {
    el: S,
    win: x.win,
    bus: x.bus,
    timer: 0,
    draw() {
      let a7 = D[x.kind()] || 0;
      (S.classList.toggle("is-off", a7 <= 0),
        (a0.textContent = String(a7)),
        S.setAttribute(
          "aria-label",
          a7 > 0 ? m.open + ":\x20" + m.count(a7) : m.open + ":\x20" + m.tabNone,
        ));
    },
  };
  if (
    (a6.draw(),
    x.bus &&
      (V.add(a6),
      x.bus.on("watch:counts", (a7) => {
        (Object.assign(D, a7), a6.draw());
      }),
      W && (U.set(S, a6), W.observe(S)),
      !G))
  ) {
    G = !0;
    let a7 = () => window.requestAnimationFrame(() => V.forEach($));
    (document.addEventListener("pointerup", a7, !0), window.addEventListener("resize", a7));
  }
  return a6;
}
var st = 0,
  et = 1,
  nt = "/res/ui/kuaFuHelpBg.jpg",
  at = "ui.paihang.ph11",
  ht =
    "<font color='$0'>Top 10 nhận 2 Thông Tím mỗi ngày, gửi qua thư khi chốt bảng.<br>Hạng hiện tại: <font color = '$1'>$2 </font>Thông Tím mỗi ngày:<font color = '$3'>[$4 quả]</font>",
  ot =
    "Khi hoạt động kết thúc, ai đang giữ Hiên Viên Thần Kiếm sẽ thành Thiên Hạ Đệ Nhất của chiến trường, nhận ngay danh hiệu Đệ Nhất tới hết phiên sau. Bảng xếp hạng chốt ngay khi phiên kết thúc; người có hạng nhận Lệnh Bài Vinh Dự theo hạng, gửi qua thư lúc 00:00 mỗi ngày.",
  rt = "Lệnh Bài Vinh Dự mỗi ngày (gửi qua thư):",
  z = class {
    constructor(x, S, a0) {
      ((this.t = S),
        (this.api = a0),
        (this.page = 1),
        (this.pages = 1),
        (this.picked = 0),
        (this.tab = 1));
      let { win: a1, body: a2 } = j("panel-btn", "ar-conquer", S("#征服"), () => this.close());
      this.win = a1;
      let a3 = f("div", "ar-tabs");
      ((this.tabHoaSon = g("ar-tab", S("#跨服论剑天下第一"), () => this.showTab(0))),
        (this.tab3v3 = g("ar-tab is-active", S("#3V3跨服竞技场"), () => this.showTab(1, !0))),
        a3.append(this.tabHoaSon, this.tab3v3));
      let a4 = (this.jj = f("div", "ar-jj"));
      ((this.list = f("div", "ar-jj-list")),
        (this.pageLabel = h(f("div", "ar-label ar-plain", "1/1"), 392, 241)),
        (this.rule2 = h(f("div", "ar-label ar-jj-rule2"), 227, 305)));
      let a5 = h(f("div", "ar-label ar-jj-rule1"), 227, 269);
      (k(a5, S("JingjiChangPanel#论剑声望可用于声望商城购物，每周一7:00清空，请勿囤积")),
        (this.frame = new n(() => a0.items())),
        (this.titleImg = h(f("img", "ar-jj-title hidden"), 55, 22)),
        (this.titleImg.alt = ""),
        (this.titleImg.draggable = !1),
        (this.titleImg.src = u(t.SCENE, at)),
        (this.offline = h(f("div", "ar-label ar-jj-off hidden", S("#玩家不在线")), 68, 55)),
        (this.likeText = h(f("div", "ar-label ar-plain ar-jj-count", "0"), 99, 275)),
        (this.dislikeText = h(f("div", "ar-label ar-plain ar-jj-count", "0"), 181, 275)),
        a4.append(
          ...this.frame.nodes,
          this.titleImg,
          this.offline,
          h(
            f("div", "ar-label ar-orange ar-jj-likes", S("#被崇拜次数:　　　被鄙视次数:")),
            19,
            275,
          ),
          this.likeText,
          this.dislikeText,
          h(
            g("ar-btn", S("#崇拜一下"), () => this.vote(et)),
            23,
            306,
          ),
          h(
            g("ar-btn", S("#鄙视一下"), () => this.vote(st)),
            126,
            306,
          ),
          h(f("div", "ar-label", S("#排名")), 250, 6),
          h(f("div", "ar-label ar-jj-h2", S("#姓名")), 326, 6),
          h(f("div", "ar-label", S("#本周曾获论剑声望本周曾获论剑声望")), 466, 6),
          this.list,
          h(
            g("ar-small", S("#首页"), () => this.go(1)),
            328,
            241,
          ),
          h(
            g("ar-page-prev", "", () => this.go(this.page - 1)),
            370,
            241,
          ),
          this.pageLabel,
          h(
            g("ar-page-next", "", () => this.go(this.page + 1)),
            429,
            241,
          ),
          h(
            g("ar-small", S("#尾页"), () => this.go(this.pages)),
            456,
            241,
          ),
          a5,
          this.rule2,
        ));
      let a6 = (this.hs = f("div", "ar-hs hidden")),
        a7 = (this.hsInfo = h(f("div", "ar-label ar-hs-info"), 5, 223));
      k(a7, S("KuafuLunjianCanvas#所属区服角色名"));
      let a8 = h(f("div", "ar-label ar-green ar-hs-award"), 150, 269);
      k(a8, ot);
      let a9 = h(f("img", "ar-hs-first"), 15, 17);
      ((a9.alt = ""),
        (a9.draggable = !1),
        (a9.src = u(t.SCENE, "ui.paihang.ph13")),
        (this.hsFrame = new n(() => a0.items())),
        (this.hsFigure = this.hsFrame.nodes[0]),
        this.hsFigure.classList.add("ar-hs-figure"),
        (this.hsOffline = h(f("div", "ar-label ar-hs-off hidden", S("#玩家不在线")), 27, 55)),
        (this.hsPicked = 0));
      let aa = h(f("div", "ar-hs-list"), 150, 27),
        ab = f("div", "ar-hs-rows");
      (aa.append(ab),
        (this.hsRows = ab),
        (this.hsStatus = h(f("div", "ar-label ar-purple50 ar-hs-status"), 150, 319)),
        a6.append(
          this.hsFigure,
          this.hsOffline,
          a9,
          h(f("div", "ar-label ar-blue50 ar-hs-head", S("KuafuLunjianCanvas#战场")), 153, 5),
          aa,
          a7,
          h(f("div", "ar-label ar-green", S("#胜率每周一0:00准时清空")), 5, 317),
          a8,
          this.hsStatus,
        ),
        (this.hsScroll = new o({
          parent: a6,
          viewport: aa,
          content: ab,
          x: 565,
          y: 27,
          height: 240,
        })));
      let ac = (ae, af, ag) => (ae.classList.add("ar-cq-foot"), h(ae, af + 10, ag + 22)),
        ad = h(
          f(
            "div",
            "ar-label ar-orange ar-hs-top hidden",
            S("#等级级以上，每周一：分可参与跨服论剑活动"),
          ),
          283,
          -1,
        );
      ((this.footHs = [
        ad,
        ac(
          g("ar-btn hidden", S("#跨服论剑规则查询"), () => this.rules.open()),
          10,
          353,
        ),
        ac(
          g("ar-btn hidden", S("#传入跨服论剑台"), () => a0.lunjian()),
          206,
          353,
        ),
        ac(
          g("ar-btn hidden", S("#跨服包裹与收益取回"), () => a0.bag()),
          331,
          353,
        ),
        ac(
          g("ar-btn hidden", S("#声望商店购物"), () => a0.shop()),
          466,
          353,
        ),
      ]),
        (this.foot3v3 = [
          h(f("div", "ar-label ar-orange ar-jj-gio", S("#LienDauGio")), 283, -1),
          ac(f("div", "ar-label ar-red", S("#Reset6h")), 0, 356),
          ac(
            g("ar-btn", S("#开始竞技"), () => a0.start()),
            253,
            353,
          ),
          ac(
            g("ar-btn", S("#跨服包裹与收益取回"), () => a0.bag()),
            325,
            353,
          ),
          ac(
            g("ar-btn", S("#声望商店购物"), () => a0.shop()),
            467,
            353,
          ),
        ]),
        a2.append(a3, a4, a6, ...this.footHs, ...this.foot3v3),
        x.append(a1),
        (this.watchTab = Y({
          bus: a0.bus,
          kind: () => (this.tab === 0 ? 2 : 1),
          onBam: () => a0.watch && a0.watch(this.tab === 0 ? 2 : 1),
          win: a1,
        })),
        a1.append(this.watchTab.el),
        (this.rules = new B(x)),
        this.setMyRank(!1, 0));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["open"]() {
      (this.win.classList.remove("hidden"), p(this.win), this.showTab(1, !0));
    }
    ["showTab"](x, y = !1) {
      ((this.tab = x), this.watchTab && this.watchTab.draw());
      let S = x === 0;
      (this.tabHoaSon.classList.toggle("is-active", S),
        this.tab3v3.classList.toggle("is-active", !S),
        this.jj.classList.toggle("hidden", S),
        this.hs.classList.toggle("hidden", !S));
      for (let a0 of this.footHs) a0.classList.toggle("hidden", !S);
      for (let a1 of this.foot3v3) a1.classList.toggle("hidden", S);
      S ? (this.frame.hideTip(), this.api.hsShow && this.api.hsShow()) : y && this.refresh();
    }
    ["refresh"]() {
      ((this.page = 1), (this.picked = 0), this.api.page(1), this.api.open());
    }
    ["close"]() {
      (this.win.classList.add("hidden"), this.frame.hideTip(), this.rules.close());
    }
    ["toggle"]() {
      this.visible && !r(this.win) ? this.close() : this.open();
    }
    ["go"](x) {
      ((this.page = Math.max(1, Math.min(x, this.pages))), this.api.page(this.page));
    }
    ["setRank"](x) {
      ((this.pages = Math.max(1, x.pages)), this.list.replaceChildren(), (this.rows = []));
      for (let y of x.rows) {
        let S = y.rank === 1 ? " ar-green" : y.rank === 2 || y.rank === 3 ? " ar-blue" : "",
          a0 = f("div", "ar-jj-row" + S);
        (a0.append(
          f("span", "ar-jj-c1", String(y.rank)),
          f("span", "ar-jj-c2", i(y.name)),
          f("span", "ar-jj-c3", String(y.score)),
        ),
          a0.addEventListener("click", () => this.pick(y.id)),
          (a0.dataset.id = String(y.id)),
          this.list.append(a0));
      }
      if (((this.pageLabel.textContent = this.page + "/" + this.pages), x.rows.length === 0)) {
        (this.api.notice(this.t("#暂无数据")), this.clearDetail(!1), (this.picked = 0));
        return;
      }
      this.pick(x.rows[0].id);
    }
    ["pick"](x) {
      this.picked = x;
      for (let y of this.list.children) y.classList.toggle("is-picked", y.dataset.id === String(x));
      (this.clearDetail(!1), this.api.player(x));
    }
    ["clearDetail"](x) {
      (this.frame.clear(),
        this.titleImg.classList.add("hidden"),
        (this.likeText.textContent = "0"),
        (this.dislikeText.textContent = "0"),
        this.offline.classList.toggle("hidden", !x));
    }
    ["onPlayer"](x) {
      if (this.tab === 0 && this.visible && x.id === this.hsPicked) {
        (this.hsFrame.clear(), this.hsOffline.classList.toggle("hidden", !!x.online));
        return;
      }
      x.id !== this.picked ||
        !this.visible ||
        (this.frame.clear(),
        this.titleImg.classList.add("hidden"),
        this.offline.classList.toggle("hidden", !!x.online),
        (this.likeText.textContent = String(x.like)),
        (this.dislikeText.textContent = String(x.dislike)));
    }
    ["onEquip"](x) {
      if (this.tab === 0 && this.visible && x.id === this.hsPicked) {
        this.hsFrame.set(x);
        return;
      }
      x.id === this.picked &&
        this.visible &&
        (this.frame.set(x), this.titleImg.classList.toggle("hidden", this.page !== 1));
    }
    ["onVote"](x) {
      x.id === this.picked &&
        ((this.likeText.textContent = String(x.like)),
        (this.dislikeText.textContent = String(x.dislike)));
    }
    ["vote"](x) {
      this.picked !== 0 && this.api.vote(this.picked, x);
    }
    ["setHsRank"](x) {
      let y = this.t;
      (this.hsRows.replaceChildren(),
        (this.hsPicked = 0),
        this.hsFrame.clear(),
        this.hsOffline.classList.add("hidden"));
      for (let S of x.rows) {
        let a0 = f("div", "ar-hs-row");
        (a0.append(
          f("span", "ar-hs-c1", String(S.line)),
          f("span", "ar-hs-c2", i(S.name)),
          f("span", "ar-hs-c3", S.server),
          f("span", "ar-hs-c4", String(S.level)),
          f("span", "ar-hs-c5", S.rate),
          f("span", "ar-hs-c6", String(S.score)),
        ),
          a0.addEventListener("click", () => {
            for (let a2 of this.hsRows.children) a2.classList.toggle("is-picked", a2 === a0);
            ((this.hsPicked = S.id),
              this.hsFrame.clear(),
              this.hsOffline.classList.add("hidden"),
              this.api.player(S.id),
              this.hsInfo.replaceChildren());
            let a1 = (a3, a4) => {
              this.hsInfo.append(f("span", "", y(a3)), f("span", "ar-blue50", a4));
            };
            (a1("#所属区服：", S.server),
              this.hsInfo.append(
                f("br"),
                f("span", "", y("#角色名：")),
                f("br"),
                f("span", "ar-blue50", i(S.name)),
                f("br"),
              ),
              a1("#角色等级：", String(S.level)),
              this.hsInfo.append(f("br")),
              a1("#胜率：", S.rate));
          }),
          this.hsRows.append(a0));
      }
      (k(this.hsInfo, y("KuafuLunjianCanvas#所属区服角色名")),
        this.hsScroll.update(x.rows.length * 20, !1));
    }
    ["setHsStatus"](x) {
      let y = this.t;
      this.hsStatus.replaceChildren(
        f("span", "", y("#您的上榜状态：")),
        f("span", x.onRank ? "ar-green" : "ar-red", y(x.onRank ? "#【已上榜】" : "#【未上榜】")),
        f("span", "", rt),
        f("span", x.count > 0 ? "ar-green" : "ar-red", "[" + x.count + "]"),
      );
    }
    ["openHoaSon"]() {
      (this.win.classList.remove("hidden"), p(this.win), this.showTab(0));
    }
    ["setMyRank"](x, y) {
      let S = this.t(x ? "#【已上榜】" : "#【未上榜】");
      k(this.rule2, ht, [l.GREEN, l.PURPLE50, S, l.PURPLE50, y]);
    }
  },
  B = class {
    constructor(x) {
      this.win = f("div", "ar-hs-rules hidden");
      let y = h(f("img", "ar-hs-rules-img"), 9, 12);
      ((y.alt = ""), (y.draggable = !1), (this.img = y));
      let S = g("ar-close ar-hs-rules-close", "", () => this.close());
      (S.setAttribute("aria-label", "Đóng"), this.win.append(y, S), x.append(this.win));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["open"]() {
      (this.img.getAttribute("src") || (this.img.src = w(nt)),
        this.win.classList.remove("hidden"),
        p(this.win),
        s(this.win));
    }
    ["close"]() {
      this.win.classList.add("hidden");
    }
  };
export { Y as a, at as b, ht as c, ot as d, rt as e, z as f };
