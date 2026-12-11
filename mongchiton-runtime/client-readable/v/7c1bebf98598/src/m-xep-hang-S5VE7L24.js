import { g as f } from "./chunk-W6CMKKEK.js";
import { c as g } from "./chunk-EWN7VH5J.js";
import {
  A as h,
  B as i,
  D as k,
  F as n,
  K as o,
  M as r,
  R as s,
  T as t,
  ba as u,
  ea as x,
  p as a0,
  q as a1,
  r as a2,
  t as a3,
  u as a4,
  z as a5,
} from "./chunk-L26IDQ3S.js";
import {
  b as a6,
  c,
  d as a7,
  f as a8,
  g as a9,
  h as aa,
  i as ab,
  j as ac,
} from "./chunk-PEL3CA2I.js";
import "./chunk-P3CRZCGB.js";
import "./chunk-SJH4PNTV.js";
import { Xa as ad, la as ae, ma as af, na as ag, oa as ah } from "./chunk-GUVND3HU.js";
import "./chunk-XG4P5EDJ.js";
import "./chunk-I3AV5POT.js";
import { c as ai, d as aj, e as ak, f as al, k as am, l as an, m as ao } from "./chunk-D2HUG73V.js";
import "./chunk-TP7LR553.js";
import { a as ap } from "./chunk-RMEIXAO2.js";
import "./chunk-MJOOGOQ6.js";
import "./chunk-E7IVD3HZ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-R7R6YKHH.js";
import "./chunk-JPJB2LUO.js";
import "./chunk-G7DFYPEP.js";
import "./chunk-QNHFWYD3.js";
import "./chunk-5KNA3AGO.js";
import { d as aq } from "./chunk-PTNL3QRW.js";
import "./chunk-XMENDNK5.js";
import "./chunk-ZGMMHQJC.js";
import "./chunk-LTSCT4IL.js";
import { g as ar, k as as, l as au, m as av } from "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import { a as aw } from "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import { d as ax } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import { j as ay } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var b = (az) => c["PlayerRankingListCanvas#" + az],
  B = (az) => c["RideRankingListCanvas#" + az],
  ft = B("名称悟性")
    .split(/[:：]/)
    .map((az) => az.trim())
    .filter(Boolean),
  vt = 163,
  bt = 41.8,
  yt = 38,
  wt = {
    1: [782.5, 159],
    2: [782.5, 231],
    3: [782.5, 303],
    4: [782.5, 375],
    5: [782.5, 447],
    6: [782.5, 519],
    7: [1107.5, 159],
    8: [1107.5, 231],
    9: [1107.5, 303],
    10: [1107.5, 375],
    11: [1107.5, 447],
    12: [1107.5, 519],
    14: [873, 519],
    13: [945, 519],
  },
  Lt = [1017, 519],
  Tt = { [ae]: [792, 169], [af]: [792, 261], [ag]: [1098, 169], [ah]: [1098, 261] };
function v(az, aA, aB, aC, aD, aE) {
  let aF = a1(a0("div", "mxh-i mxh-i-" + aA), { x: aB, y: aC, w: aD, h: aE });
  return (az.append(aF), aF);
}
function p(az, aA, aB, aC, aD, aE, aF) {
  let aG = a1(a0("div", "mxh-t " + (aB || ""), aA), { x: aC, y: aD, w: aE, h: aF });
  return (az.append(aG), aG);
}
function y(az) {
  let aA = a0("div", "mxh-nhom");
  return (az.append(aA), aA);
}
function w(az, aA, aB, aC, aD, aE, aF, aG, aH) {
  let aI = a3(a4(a0("button", "mxh-nut mxh-i-" + aA, aB), aE, aF));
  return (
    (aI.type = "button"),
    a1(aI, { x: aC, y: aD, w: aE, h: aF }),
    aH &&
      (aI.classList.add("mxh-nut-trang"),
      aI.style.setProperty("--mxh-hl", aH[0]),
      aI.style.setProperty("--mxh-hr", aH[1])),
    aI.addEventListener("click", () => aG()),
    az.append(aI),
    aI
  );
}
function Bt(az) {
  return String(az || "")
    .split(/<br\s*\/?>/i)
    .map((aA) =>
      aA
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;/g, "\x20")
        .trim(),
    )
    .filter(Boolean);
}
var O = class {
    constructor(az, aA, aB, aC) {
      ((this.items = az),
        (this.worn = new Map()),
        (this.figure = new ap()),
        (this.figureBox = a1(a0("div", "mxh-hinh-nv"), { x: 976 - 115 * 1.6, y: 505 - 260 * 1.6 })),
        this.figureBox.append(this.figure.node),
        aB.append(this.figureBox),
        (this.cells = new Map()));
      let aD = { ...wt, [ai]: Lt };
      for (let [aF, [aG, aH]] of Object.entries(aD)) {
        let aI = Number(aF);
        aI !== ai && v(aB, "o-" + aI, aG, aH, 62, 62);
        let aJ = as("mxh-o hidden");
        ((aJ.root.style.left = aG + 1 + "px"),
          (aJ.root.style.top = aH + 1 + "px"),
          aB.append(aJ.root));
        let aK = { view: aJ, it: null };
        (ax(aJ.root, () => (aK.it ? { id: aK.it.id, inst: aK.it } : null)), this.cells.set(aI, aK));
      }
      ((this.counts = []), (this.bo = f()));
      let aE = a4(a0("button", "mxh-nut mxh-i-sao"), 58, 57);
      ((aE.type = "button"),
        a1(aE, { x: 1038, y: 159, w: 58, h: 57 }),
        aE.addEventListener("click", () => aC(this.bo, this.counts)),
        aB.append(aE),
        (this.star = aE));
    }
    ["hideTip"]() {
      this.bo.an();
      let az = this.items();
      az && az.tooltip && az.tooltip.hide();
    }
    ["clear"]() {
      (this.worn.clear(), this.figure.clear(), this.hideTip(), (this.counts = []), this.render());
    }
    ["set"](az) {
      this.worn.clear();
      for (let aA of az.items) this.worn.set(aA.slot, aA);
      return (
        (this.counts = Array.isArray(az.sets) ? az.sets : []),
        this.render(),
        this.figure.set("mid" + az.body, az.look)
      );
    }
    ["render"]() {
      let az = this.items();
      for (let [aA, aB] of this.cells) {
        let aC = this.worn.get(aA) || null,
          aD = aC && az ? az.def(aC.id) : void 0;
        ((aB.it = aD ? aC : null), aB.view.root.classList.toggle("hidden", !aD));
        let aE = az ? az.store : null,
          aF = !!(aD && aA !== ai && aE && !ar(aD, aE.level, aE.sex, aE.party));
        (au(
          aB.view,
          aD,
          aD ? { count: 1, quality: aC.quality, bind: !1, dur: aC.dur, durMax: aC.durMax } : null,
          { unfit: aF },
        ),
          av(aB.view, aD && aA !== ai ? aC : null));
      }
    }
  },
  _ = class {
    constructor(az, aA) {
      ((this.items = az), (this.mount = null), (this.gear = new Map()));
      for (let [aC, [aD, aE]] of Object.entries(Tt)) {
        v(aA, "tc-" + aC, aD, aE, 62, 62);
        let aF = as("mxh-o hidden");
        ((aF.root.style.left = aD + 1 + "px"), (aF.root.style.top = aE + 1 + "px"));
        let aG = a0("div", "zq-gear-lv hidden"),
          aH = a0("span", "zq-gear-lv-num");
        (aG.append(aH), aF.root.append(aG), aA.append(aF.root));
        let aI = { view: aF, box: aG, num: aH, it: null };
        (ax(aF.root, () => (aI.it ? { id: aI.it.id, inst: aI.it } : null)),
          this.gear.set(Number(aC), aI));
      }
      this.dreamFill = a1(a0("div", "mxh-mong"), { x: 883, y: 307, w: 0, h: 8 });
      let aB = a4(a0("button", "mxh-nut"), 197, 23);
      ((aB.type = "button"),
        a1(aB, { x: 877, y: 300, w: 197, h: 23 }),
        aB.addEventListener("click", () => {
          let aJ = this.mount ? Bt(ad(this.mount, this.mount)) : [];
          aJ.length > 0 &&
            r({
              neo: aB,
              w: 560,
              dong: aJ.map((aK, aL) => ({ chu: aK, mau: aL === 0 ? "var(--mk-cam)" : void 0 })),
            });
        }),
        aA.append(this.dreamFill, aB),
        (this.bars = [
          [877, 408.5],
          [1071, 408.5],
          [877, 455],
          [1071, 455],
        ].map(([aJ, aK]) => t({ x: aJ, y: aK, w: 89, giaTri: 0, toiDa: 100, vao: aA }))),
        (this.skillBox = y(aA)));
    }
    ["set"](az) {
      this.mount = az;
      let aA = this.items(),
        aB = new Map((az ? az.gear : []).map((aD) => [aD.slot, aD]));
      for (let [aD, aE] of this.gear) {
        let aF = aB.get(aD) || null,
          aG = aF && aA ? aA.def(aF.id) : void 0;
        ((aE.it = aG ? aF : null), aE.view.root.classList.toggle("hidden", !aG));
        let aH = aA ? aA.store : null;
        au(aE.view, aG, aG ? { count: 1, quality: aF.quality, bind: !1 } : null, {
          unfit: !!(aG && aH && !ar(aG, aH.level, aH.sex, aH.party)),
        });
        let aI = aG && Array.isArray(aF.stars) ? aF.stars : [],
          aJ = aI.filter((aK) => aK > 0).length >= 10;
        (aE.box.classList.toggle("hidden", aI.length === 0),
          aE.box.classList.toggle("is-full", aJ),
          aE.box.classList.toggle("is-top", aJ && !!(az && az.inlay && az.inlay.includes(aD))),
          (aE.num.textContent = aJ || aI.length === 0 ? "" : String(aI.length)));
      }
      let aC = az ? Math.min(Math.max(az.dream, 0), 100) : 0;
      ((this.dreamFill.style.width = (186 * aC) / 100 + "px"),
        this.bars.forEach((aK, aL) => {
          let aM = az ? az.pots[aL] : null;
          aK.datGiaTri(aM ? aM.now : 0, aM && aM.max > 0 ? aM.max : 100);
        }),
        (this.skillBox.textContent = ""),
        (az ? az.skills : []).slice(0, 10).forEach((aK, aL) => {
          let aM = aq(aK),
            aN = u({
              x: 792 + 77 * (aL % 5),
              y: 538 + 70 * Math.floor(aL / 5),
              co: 60,
              vao: this.skillBox,
              hinh: aM && aM.icon > 0 ? aw(aM.icon) : "",
              onBam: () =>
                aM &&
                r({
                  neo: aN.el,
                  w: 380,
                  dong: [
                    { chu: aM.name, mau: "var(--mk-cam)" },
                    { kieu: "mo-ta", chu: a8(aM.desc) },
                  ],
                }),
            });
        }));
    }
    ["hide"]() {}
  },
  S = class d extends ac {
    constructor(az, aA, aB, aC = {}) {
      let aD = {
          ...aB,
          alert: (aF) => s({ chu: aF, huy: null, dongY: "Xác nhận" }),
          notice: (aF) => {
            aE && ((aE.loiTrong = { entry: aE.pageEntry, text: aF }), (aE.note.textContent = aF));
          },
        },
        aE = null;
      ((d.ctx = az), super(az.ui, aA, aD, aC), (aE = this));
    }
    ["build"](az) {
      ((this.ctxM = d.ctx), (this.ui = az));
      let aA = (this.mk = h({
        tieuDe: c["排行榜"],
        x: 80,
        y: 34,
        w: 1120,
        h: 674,
        tieuDeW: 385,
        ten: "mxh-cua-so" + (this.instance ? " mxh-dua-toc" : ""),
        onDong: () => this.closed(),
      })).el;
      ((this.bgNguoi = y(aA)),
        v(this.bgNguoi, "trai", 103, 81, 256, 412),
        (this.bgQuyTac = v(this.bgNguoi, "quy-tac", 100, 506, 262, 132)),
        v(this.bgNguoi, "bang", 372, 115, 808, 573),
        (this.bgDs = v(this.bgNguoi, "ds", 382, 125, 380, 553)),
        (this.bgPhai = v(this.bgNguoi, "phai", 772, 122, 398, 556)),
        (this.bgTc = y(aA)),
        v(this.bgTc, "nen-tc", 100, 67, 1080, 621));
      let aB = [this.instance ? c["江湖榜"] : c["RankingListPanel#江湖榜"], this.sameLabel(null)];
      (this.instance || aB.push(c["RankingListPanel#统计"]),
        (this.tabBar = i({
          ds: aB,
          x: 372,
          y: 67,
          kieu: "ngang",
          vao: aA,
          onChon: (aE) => {
            if (aE === 2) {
              this.toggleTotal();
              return;
            }
            (this.totalOpen && this.slideTotal(!1),
              this.setScope(aE === 1 ? ak : aj),
              this.syncTabs());
          },
        })),
        (this.tabAll = this.tabBar.nodes[0]),
        (this.tabSame = this.tabBar.nodes[1]),
        this.instance &&
          ((this.mucBtns = al.map((aE, aF) => {
            let aG = n({
              chu: aE,
              kieu: "nho",
              x: 100 + aF * 68,
              y: 89,
              w: 58,
              h: 34,
              khe: { x: 10 },
              vao: aA,
              onBam: () => this.setMuc(aF),
            });
            return (aG.classList.add("mxh-muc-nut"), aG);
          })),
          this.syncMuc()),
        (this.dsBang = x({
          x: 116,
          y: this.instance ? 131 : 89,
          w: 238,
          h: this.instance ? 353 : 395,
          dongCao: 30,
          khe: 10,
          kieu: "tron",
          vao: aA,
          veDong: (aE, aF, aG) => {
            (aG.classList.add("mxh-bang-dong"),
              aG.append(a0("div", "mxh-i mxh-i-ink mxh-ink"), a0("span", "mxh-bang-chu", aE.name)),
              aG.classList.toggle("is-selected", aE.chon),
              (aG.dataset.vlTap = "1"),
              aG.addEventListener("click", () => aE.onBam()));
          },
        })),
        (this.boardList = this.dsBang.el.querySelector(".mk-ds-noi")),
        (this.boardScroll = { update() {} }),
        (this.trai = y(aA)));
      let aC = a1(a0("div", "mxh-t mxh-ngoc mxh-giua"), { x: 176.5, y: 516, w: 109, h: 27 });
      ((aC.textContent = "Quy tắc"),
        this.trai.append(aC),
        (this.ruleBox = g({ x: 110, y: 553, w: 238, h: 78, vao: this.trai, khongThanh: !0 })),
        this.ruleBox.el.classList.add("mxh-khong-thanh"),
        (this.rule = a0("div", "mxh-quy-tac")),
        this.ruleBox.noi.append(this.rule));
      let aD = o({
        x: 100,
        y: 648,
        w: 157,
        h: 40,
        toiDa: 14,
        khe: { x: 5, y: 30 },
        goiY: this.instance ? c["支持模糊搜索"] : c["RankingListPanel#支持模糊搜索"],
      });
      ((this.searchInput = aD.input),
        this.searchInput.addEventListener("keydown", (aE) => aE.stopPropagation()),
        this.trai.append(
          aD.el,
          n({
            chu: c["搜"],
            kieu: "nho",
            x: 262,
            y: 648,
            w: 100,
            h: 40,
            khe: { x: 5, y: 30 },
            onBam: () => this.submitSearch(),
          }),
        ),
        (this.note = p(aA, "", "mxh-nhac mxh-giua", 783, 123, 387, 25)),
        (this.gmBtn = n({
          chu: "Xếp lại",
          kieu: "nho",
          x: 860,
          y: 24,
          w: 110,
          h: 40,
          onBam: () => this.store.refreshNow(),
        })),
        this.gmBtn.classList.add("hidden"),
        aA.append(this.gmBtn),
        this.buildList(aA),
        this.buildPlayer(aA, az),
        this.buildRide(aA),
        this.buildTotal(aA),
        (this.buffer = a1(a0("div", "mxh-cho hidden"), { x: 80, y: 90, w: 1120, h: 618 })),
        (this.bufferIcon = a0("div", "rk-buffer-icon")),
        this.buffer.append(this.bufferIcon),
        aA.append(this.buffer),
        (this.nameTip = a0("div", "hidden")),
        this.ve());
    }
    ["buildList"](az) {
      let aA = (this.gList = y(az));
      (p(aA, c["排名"], "mxh-ngoc mxh-giua", 382, 129.5, 80, 27),
        (this.colName = p(aA, b("姓名"), "mxh-ngoc mxh-giua", 462, 129.5, 135, 27)),
        (this.colValue = p(aA, "", "mxh-ngoc mxh-giua", 597, 129.5, 165, 27)),
        (this.colRank = this.colName),
        (this.rows = []));
      for (let aD = 0; aD < ao; aD++) {
        let aE = { node: null, cells: [], row: null },
          aF = a1(a0("div", "mxh-dong hidden"), { x: 382, y: vt + aD * bt, w: 380, h: yt });
        ((aF.dataset.vlTap = "1"), aF.addEventListener("click", (aG) => this.rowClick(aE.row, aG)));
        for (let [aG, aH, aI] of [
          [0, 80, "mxh-so"],
          [80, 135, ""],
          [215, 165, "mxh-so"],
        ]) {
          let aJ = a1(a0("span", "mxh-o " + aI), { x: aG, y: 0, w: aH, h: yt });
          (aE.cells.push(aJ), aF.append(aJ));
        }
        ((aE.node = aF), this.rows.push(aE), aA.append(aF));
      }
      let aB = a1(a0("div", "mxh-t mxh-giua"), { x: 382, y: 593.5, w: 380, h: 27 });
      ((this.titleNote = a1(a0("div", "mxh-t mxh-cam mxh-giua mxh-ghi-danh-hieu hidden"), {
        x: 382,
        y: 607,
        w: 380,
        h: 18,
      })),
        (this.titleNote.style.cssText += "font-size:14px;line-height:18px;"),
        (this.mineBox = aB),
        aA.append(this.titleNote),
        (this.mineLabel = a0("span", "mxh-ngoc", b("您的当前排名") + "：")),
        (this.mineValue = a0("span", "mxh-vang", c["未上榜"])),
        aB.append(this.mineLabel, this.mineValue),
        aA.append(aB));
      let aC = "calc(var(--mk-hit, 40px) * .9)";
      ((this.firstBtn = w(aA, "vuong", b("首页"), 444, 639, 45, 39, () => this.setPage(1), [
        "calc(48px - " + aC + ")",
        "-3px",
      ])),
        (this.prevBtn = w(aA, "lui", "", 499, 641, 17.5, 35, () => this.setPage(this.page - 1), [
          "-7px",
          "calc(24.5px - " + aC + ")",
        ])),
        aA.append(a1(a0("div", "mxh-trang-o"), { x: 531.5, y: 643.5, w: 80, h: 30 })),
        (this.pageText = p(aA, "1/1", "mxh-so mxh-vang mxh-giua", 531.5, 647.5, 80, 22)),
        (this.nextBtn = w(aA, "toi", "", 626.5, 641, 17.5, 35, () => this.setPage(this.page + 1), [
          "calc(23.5px - " + aC + ")",
          "-6px",
        ])),
        (this.lastBtn = w(
          aA,
          "vuong",
          b("尾页"),
          655,
          639,
          45,
          39,
          () => this.setPage(this.pages),
          ["-5px", "calc(50px - " + aC + ")"],
        )));
    }
    ["buildPlayer"](az, aA) {
      let aB = (this.gNguoi = y(az));
      (v(aB, "nv-nen", 816, 161, 321, 321).classList.add("mxh-mo3"),
        v(aB, "buc", 849.5, 443.7, 253.4, 99.2),
        (this.frame = new O(
          () => (this.env.items ? this.env.items() : null),
          aA,
          aB,
          (aD, aE) => aD.hien(aE),
        )),
        (this.titleImg = a1(a0("div", "mxh-danh-hieu hidden"), { x: 920, y: 186, w: 112, h: 20 })),
        aB.append(this.titleImg),
        (this.detailState = a0("div", "hidden")));
      let aC = a1(a0("div", "mxh-off"), { x: 864, y: 314, w: 220, h: 37 });
      (aC.append(
        a1(a0("div", "mxh-t mxh-vang mxh-giua", c["PlayerRankingListCanvas#玩家不在线"]), {
          x: 0,
          y: 5,
          w: 220,
          h: 27,
        }),
      ),
        (this.detailState = aC),
        aC.classList.add("hidden"),
        aB.append(aC),
        (this.strip = this.dongNguoi(aB, 793, 592.5, 1160)),
        (this.likeBtn = w(aB, "thich", "", 783, 639, 45, 39, () => this.vote(an))),
        this.likeBtn.setAttribute("aria-label", b("崇拜一下")),
        (this.likeText = p(aB, "0", "mxh-so mxh-cam mxh-giua", 828, 647.5, 81, 22)),
        (this.dislikeBtn = w(aB, "ghet", "", 918.5, 639, 45, 39, () => this.vote(am))),
        this.dislikeBtn.setAttribute("aria-label", b("鄙视一下")),
        (this.dislikeText = p(aB, "0", "mxh-so mxh-cam mxh-giua", 963.5, 647.5, 81, 22)));
    }
    ["dongNguoi"](az, aA, aB, aC) {
      let aD = a1(a0("div", "mxh-t"), { x: aA, y: aB, h: 27 }),
        aE = a0("span", "mxh-xanh mxh-nho"),
        aF = a0("span", "mxh-so mxh-vang");
      aD.append(aE, aF);
      let aG = a1(a0("div", "mxh-t mxh-phai"), { x: aC - 200, y: aB, w: 200, h: 27 }),
        aH = a0("span", "mxh-xanh mxh-nho"),
        aI = a0("span", "mxh-so mxh-vang");
      return (
        aG.append(aH, aI),
        az.append(aD, aG),
        {
          dat: (aJ, aK, aL) => {
            ((aE.textContent = aJ ? aJ + ":\x20" : ""),
              (aF.textContent = aJ ? String(aK) : ""),
              (aH.textContent = aL ? c["排名"] + ":\x20" : ""),
              (aI.textContent = aL ? String(aL) : ""));
          },
        }
      );
    }
    ["buildRide"](az) {
      let aA = (this.gTc = y(az));
      ((this.rideDetail = aA),
        (this.rideFrameM = new _(() => (this.env.items ? this.env.items() : null), aA)));
      let aB = v(aA, "tc-off", 863, 224, 220, 37);
      (aB.append(
        a1(a0("div", "mxh-t mxh-vang mxh-giua", c["PlayerRankingListCanvas#玩家不在线"]), {
          x: 0,
          y: 5,
          w: 220,
          h: 27,
        }),
      ),
        (this.rideOff = aB),
        p(aA, ft[0] || "", "mxh-ngoc", 792, 352.5, 80, 27),
        (this.rideName = p(aA, "", "mxh-vang mxh-nho mxh-giua mxh-cat", 877, 352.5, 109, 27)),
        p(aA, ft[1] || "", "mxh-ngoc", 986, 352.5, 91, 27),
        (this.rideSavvy = p(aA, "", "mxh-so mxh-vang mxh-giua", 1082, 355, 78, 22)),
        [
          [B("攻击潜力"), 792, 399],
          [B("防御潜力"), 986, 399],
          [B("轻身潜力"), 792, 445.5],
          [B("健体潜力"), 986, 445.5],
        ].forEach(([aC, aD, aE]) => p(aA, aC, "mxh-ngoc", aD, aE, 80, 27)),
        (this.rideColLabel = p(aA, "", "mxh-ngoc mxh-cat", 792, 491.5, 85, 27)),
        (this.rideValue = p(aA, "", "mxh-so mxh-vang mxh-giua", 877, 494, 89, 22)),
        p(aA, c["排名"], "mxh-ngoc", 986, 491.5, 80, 27),
        (this.rideRank = p(aA, "", "mxh-so mxh-vang mxh-giua", 1071, 494, 89, 22)));
    }
    ["buildTotal"](az) {
      let aA = (this.gTong = y(az));
      v(aA, "tong", 382, 125, 788, 553);
      let aB = a1(a0("div", "mxh-giua mk-abs"), { x: 564, y: 144, w: 433, h: 33 });
      (aB.append(a2(c["RankingListPanel#统计"], "the-chon")), aA.append(aB));
      let aC = (c["RankingListTotalCanvas#全部排行榜名称"] + "\x0a" + c["神圣战斗力"]).split(
          "\x0a",
        ),
        aD = c["RankingListTotalCanvas#全部排行榜名称2"].split("\x0a");
      this.totalSides = [];
      for (let [aE, aF, aG] of [
        [382, a9, aC],
        [786, aa, aD],
      ]) {
        (p(aA, "Hạng mục", "mxh-ngoc mxh-giua", aE + 10, 217.5, 108, 27),
          p(aA, c["RankingListTotalCanvas#江湖榜"], "mxh-ngoc mxh-giua", aE + 138, 217.5, 108, 27),
          p(aA, c["RankingListTotalCanvas#同级榜"], "mxh-ngoc mxh-giua", aE + 266, 217.5, 108, 27));
        let aH = { types: [], cells: [] },
          aI = 0;
        (aF.forEach((aJ, aK) => {
          if (aJ === 0) return;
          let aL = 274.4 + 45.9 * aI++;
          (p(aA, (aG[aK] || "").trim(), "mxh-cam mxh-giua", aE, aL, 124.7, 27),
            aH.types.push(aJ),
            aH.cells.push([
              p(aA, "", "mxh-so mxh-trang mxh-giua", aE + 138, aL + 2.5, 108, 22),
              p(aA, "", "mxh-so mxh-trang mxh-giua", aE + 266, aL + 2.5, 108, 22),
            ]));
        }),
          this.totalSides.push(aH));
      }
      this.total = aA;
    }
    ["setOpen"](az) {
      if (az) {
        let aA = this.open;
        (this.mk.hien(),
          (this.open = !0),
          !aA && this.env.sound && this.env.sound(!0),
          this.store.requestCatalog(),
          this.renderCatalog());
      } else this.open && (this.mk.an(), this.closed());
    }
    ["toggle"]() {
      if (this.open && ay(this.mk.el)) {
        this.mk.hien();
        return;
      }
      this.setOpen(!this.open);
    }
    ["ve"]() {
      let az = !!this.totalOpen,
        aA = !az && this.isRide(this.store.board(this.type)),
        aB = (aC, aD) => aC.classList.toggle("hidden", !aD);
      (aB(this.bgNguoi, !aA),
        aB(this.bgPhai, !az),
        aB(this.bgDs, !az),
        this.dsBang.el.classList.toggle("mxh-khong-chon", az),
        aB(this.bgTc, aA),
        aB(this.trai, !0),
        aB(this.note, !az),
        aB(this.gList, !az),
        aB(this.gNguoi, !az && !aA),
        aB(this.gTc, aA),
        aB(this.gTong, az),
        this.syncTabs());
    }
    ["syncMuc"]() {
      for (let [az, aA] of (this.mucBtns || []).entries())
        (aA.classList.toggle("mk-nut--nho-vang", az === this.muc),
          aA.classList.toggle("mk-nut--nho", az !== this.muc));
    }
    ["syncTabs"]() {
      this.tabBar.datChon(this.totalOpen ? 2 : this.scope === ak ? 1 : 0);
    }
    ["veDsBang"]() {
      (this.dsBang.datDs(
        this.boards().map((az) => ({
          name: this.boardName(az),
          chon: az.id === this.type,
          onBam: () => this.setBoard(az.id),
        })),
        !0,
      ),
        (this.boardList = this.dsBang.el.querySelector(".mk-ds-noi")));
    }
    ["renderCatalog"]() {
      let az = this.boards();
      (az.some((aA) => aA.id === this.type) ||
        ((this.type = az.length > 0 ? az[0].id : 0), (this.scope = aj), (this.page = 1)),
        this.veDsBang(),
        this.nhacGio(),
        this.gmBtn.classList.toggle("hidden", !this.store.gm),
        this.renderBoard());
    }
    ["nhacGio"]() {
      let az = this.store.hour;
      this.note.textContent = this.instance
        ? c["每日凌晨6点更新排行数据"].replace("6h", az + "h")
        : c["RankingListPanel#0"].replace("06:00", String(az).padStart(2, "0") + ":00");
    }
    ["renderBoard"]() {
      let az = this.store.board(this.type),
        aA = this.isRide(az);
      (this.tabBar.hien(1, !!az && az.sameLevel),
        this.tabBar.datChu(1, this.sameLabel(az)),
        (this.rule.textContent = az ? (this.scope === ak ? az.ruleSame : az.rule) : ""),
        this.ruleBox.capNhat());
      let aB = !this.instance && this.scope === aj ? a6(this.type) : "";
      ((this.titleNote.textContent = aB),
        this.titleNote.classList.toggle("hidden", !aB),
        (this.mineBox.style.top = (aB ? 588 : 593.5) + "px"),
        (this.mineBox.style.lineHeight = aB ? "20px" : ""),
        (this.colValue.textContent = az ? az.column : ""),
        (this.colName.textContent = aA ? c["Rank_RankMediator#坐骑主人"] : b("姓名")),
        (this.rideColLabel.textContent = az ? az.column : ""),
        (this.mineLabel.textContent = aA ? c["您的当前排名："] : b("您的当前排名") + "："),
        (this.picked = 0),
        (this.pickedRow = null),
        this.clearDetail(),
        this.ve(),
        this.showPage(!0));
    }
    ["renderPage"](az) {
      ((this.pageEntry = az),
        super.renderPage(az),
        !!az && this.rows.every((aA) => aA.node.classList.contains("hidden"))
          ? this.loiTrong &&
            this.loiTrong.entry === az &&
            (this.note.textContent = this.loiTrong.text)
          : this.nhacGio());
      for (let aA of this.rows)
        aA.node.className = aA.node.className.replace(/\brk-row\b/, "mxh-dong");
    }
    ["pick"](az) {
      (super.pick(az), az && ((this.pickedRow = az), this.veNguoi()));
    }
    ["clearDetail"]() {
      (super.clearDetail(),
        this.rideOff.classList.add("hidden"),
        this.rideFrameM.set(null),
        this.veNguoi());
    }
    ["veNguoi"]() {
      let az = this.picked !== 0 ? this.pickedRow : null,
        aA = this.store.board(this.type),
        aB = az ? this.rows.find((aD) => aD.row === az) : null,
        aC = aB ? aB.cells[2].textContent : "";
      (this.strip.dat(az && aA ? aA.column : "", aC, az ? az.rank : 0),
        (this.rideValue.textContent = aC),
        (this.rideRank.textContent = az ? String(az.rank) : ""));
    }
    ["ensureRideFrame"]() {
      return ((this.rideFrame = this.rideFrameM), this.rideFrame);
    }
    ["onRideView"](az) {
      if (!this.open || az.role !== this.picked || !this.isRide(this.store.board(this.type)))
        return;
      let aA = az.mount;
      ((this.rideName.textContent = aA ? aA.name : ""),
        (this.rideSavvy.textContent = aA ? String(aA.savvy) : ""),
        this.ensureRideFrame().set(aA),
        this.rideOff.classList.toggle("hidden", !!aA),
        this.showTitle(!0),
        this.answered(az.role, az.online !== !1));
    }
    ["showRowMenu"](az, aA) {
      if (!this.open) return;
      let aB = this.ctxM.bus,
        aC = a7(az.row, az.type, this.env.self().id, (aL, aM) => aB.emit(aL, aM), az.instance, aA);
      if (aC.length === 0) return;
      let aD = a5({ ten: "mxh-thuc-don", z: 58 });
      aD.dataset.stack = "none";
      let aE = a1(a0("div", "mxh-che"), { x: -400, y: -400, w: 2080, h: 1520 });
      (aE.addEventListener("click", () => aD.remove()), aD.append(aE));
      let aF = this.rows.findIndex((aL) => aL.row === az.row),
        aG = 45 + 50 * Math.min(aC.length, 4),
        aH = Math.min(Math.max(vt + Math.max(aF, 0) * bt + 1, 100), 720 - aG - 12),
        aI = a1(a0("div", "mxh-menu"), { x: 768, y: aH, w: 150, h: aG }),
        aJ = a1(a0("div", "mxh-menu-dau"), { x: 0, y: 0, w: 150, h: 35 });
      (aJ.append(a1(a0("div", "mxh-t mxh-ngoc mxh-dam", "Khác"), { x: 56, y: 1, h: 33 })),
        aC.length > 4 &&
          aJ.append(a1(a0("div", "mxh-i mxh-i-menu-mui"), { x: 131, y: 7, w: 10.8, h: 21.5 })),
        aI.append(aJ),
        aD.append(aI));
      let aK = (aL, aM, aN) =>
        n({
          chu: aL.label,
          kieu: "nho",
          x: aM,
          y: aN,
          w: 130,
          h: 40,
          khe: { y: 10 },
          vao: aD,
          onBam: () => {
            (aD.remove(), aL.run());
          },
        });
      (aC.slice(0, 4).forEach((aL, aM) => aK(aL, 778, aH + 45 + 50 * aM)),
        aC.length > 4 &&
          (k({ x: 923, y: aH + 34, w: 150, h: 50 * (aC.length - 4) + 10, kieu: "toi", vao: aD }),
          aC.slice(4).forEach((aL, aM) => aK(aL, 933, aH + 44 + 50 * aM))));
    }
    ["slideTotal"](az, aA = !1) {
      (super.slideTotal(az, aA), this.mk && this.ve());
    }
    ["slideAward"]() {}
    ["onAward"]() {}
    ["toggleAward"]() {}
    ["renderTotal"](az) {
      for (let aA of this.totalSides) {
        let [aB, aC] = ab(aA.types, az).map((aD) => aD.split("\x0a"));
        aA.cells.forEach(([aD, aE], aF) => {
          ((aD.textContent = aB[aF] || ""), (aE.textContent = aC[aF] || ""));
        });
      }
    }
    ["hideAwardTip"]() {
      this.frame && this.frame.hideTip();
    }
  };
function Vt(az) {
  let aA = az.game && az.game.rank;
  if (!aA) return;
  az.addStyle("css/m/xep-hang.css");
  let aB = new S(az, aA.store, aA.env),
    aC = new S(az, aA.store, aA.env, { panel: "instance" });
  aA.gan(aB, aC);
}
export { S as MRankWindow, Vt as dung };
