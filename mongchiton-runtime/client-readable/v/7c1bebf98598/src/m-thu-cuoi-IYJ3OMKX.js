import { e } from "./chunk-YPO2W6AR.js";
import {
  A as f,
  B as h,
  C as i,
  D as n,
  E as o,
  F as r,
  G as s,
  H as t,
  L as u,
  M as v,
  T as w,
  ea as x,
  p as C,
  q as M,
  r as O,
  s as T,
  u as U,
} from "./chunk-L26IDQ3S.js";
import {
  a as W,
  b as a0,
  c as a1,
  d as a2,
  e as a3,
  f as a4,
  g as a5,
  h as a6,
  j as a7,
  k as a8,
  l as a9,
  m as aa,
} from "./chunk-LUCKEG7E.js";
import { a as ab } from "./chunk-CFPO2GHV.js";
import { a as ac, c as ad } from "./chunk-CVAU5Z2M.js";
import {
  D as ae,
  Da as af,
  E as ag,
  Ea as ah,
  F as aj,
  Fa as ak,
  G,
  Ga as al,
  H as am,
  I as an,
  J as ao,
  K as ap,
  L as aq,
  M as ar,
  N as au,
  O as av,
  P as aw,
  Pa as ax,
  Q as ay,
  Qa as az,
  Ra as aA,
  Sa as aB,
  Ta as aC,
  Ua as aD,
  Wa as aE,
  ea as aF,
  fa as aG,
  ga as aH,
  ha as aI,
  ia as aJ,
  ja as aK,
  ka as aL,
  la as aM,
  ma as aN,
  na as aO,
  oa as aP,
  pa as aQ,
} from "./chunk-GUVND3HU.js";
import "./chunk-XG4P5EDJ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-YEEUHTDB.js";
import "./chunk-TQ7FALG4.js";
import { b as aR, d as aS, e as aT, g as aU, l as aV, q as aW, v as aX } from "./chunk-PTNL3QRW.js";
import "./chunk-XMENDNK5.js";
import "./chunk-ZGMMHQJC.js";
import "./chunk-YONW573M.js";
import "./chunk-LTSCT4IL.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import { a as aY, b as aZ } from "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { x as b0 } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var ns = Object.freeze({ grenze: '"MK Grenze"', slab: '"MK Roboto Slab"' }),
  Rt = null;
function si(b1, b2, b3) {
  Rt = Rt || document.createElement("canvas").getContext("2d");
  let b4 = ns[b3];
  return ((Rt.font = "500 " + b2 + "px " + b4), Rt.measureText(b1).width);
}
function os(b1, b2, b3, b4) {
  let b5 = 1,
    b6 = "";
  for (let b7 of b1.match(/[^ ]* |[^ ]+/g) || [""])
    b6 && si((b6 + b7).trimEnd(), b2, b4) > b3 ? (b5++, (b6 = b7)) : (b6 += b7);
  return b5;
}
function j(b1, b2, b3) {
  let { w: b4, h: b5, base: b6 = 18, min: b7 = 11, tren: b8 = 0 } = b3,
    b9 = b2.match(/[^ ]* |[^ ]+/g) || [""],
    ba = null;
  for (let bb = b6; bb >= b7 && !ba; bb--)
    if (si(b2.trimEnd(), bb, "grenze") <= b4) ba = { size: bb, lines: [b2] };
    else {
      if (b5 >= bb * 2 && b9.length > 1) {
        let bc = null;
        for (let bd = 1; bd < b9.length; bd++) {
          let be = [b9.slice(0, bd).join(""), b9.slice(bd).join("")],
            bf = Math.max(...be.map((bh) => si(bh.trimEnd(), bb, "grenze"))),
            bg = [bf > b4 ? 2 : b9[bd].startsWith("(") ? 0 : 1, bf];
          bf <= b4 &&
            (!bc || bg[0] < bc.score[0] || (bg[0] === bc.score[0] && bg[1] < bc.score[1])) &&
            (bc = { size: bb, lines: be, score: bg });
        }
        ba = bc;
      }
    }
  return (
    (ba = ba || { size: b7, lines: [b2] }),
    (b1.textContent = ""),
    ba.lines.forEach((bh, bj) => {
      (bj > 0 && b1.append(document.createElement("br")), b1.append(bh.trimEnd()));
    }),
    (b1.style.fontSize = ba.size + "px"),
    ba.lines.length > 1 &&
      ((b1.style.lineHeight = Math.floor(b5 / ba.lines.length) + "px"),
      (b1.style.height = b5 + "px"),
      (b1.style.marginTop = -b8 + "px"),
      (b1.style.overflow = "visible")),
    ba
  );
}
function H(b1, b2) {
  let { w: b3, h: b4, base: b5 = 15, min: b6 = 10, lh: b7 = 1.35, fam: b8 = "slab" } = b2,
    b9 = b1.textContent.split("\x0a"),
    ba = b5;
  for (
    ;
    ba > b6 && !(b9.reduce((bb, bc) => bb + os(bc, ba, b3, b8), 0) * ba * b7 <= b4);
    ba -= 0.5
  );
  return (
    (b1.style.fontSize = ba + "px"),
    (b1.style.lineHeight = Math.round(ba * b7 * 10) / 10 + "px"),
    ba
  );
}
var p = Object.freeze({
  VANG: "#f4ed8a",
  NGOC: "#73eebb",
  CAM: "#ffba2f",
  XANH: "#38ff26",
  DO: "#ff3a3a",
  TRANG: "#ffffff",
});
function Tt() {
  return aU(aT("Ride#增加生命增加内力增加体力增加攻击增加防御增加暴击增加闪避增加", [""]))
    .map((b1) => b1.text)
    .join("")
    .split("\x0a")
    .map((b1) => b1.trim())
    .filter(Boolean);
}
function y(b1, b2, b3, b4, b5, b6) {
  let b7 = M(C("div", "mtc-i mtc-i-" + b2), { x: b3, y: b4, w: b5, h: b6 });
  return (b1.append(b7), b7);
}
function m(b1, b2, b3, b4, b5, b6, b7) {
  let b8 = M(C("div", "mtc-t " + (b3 || ""), b2), { x: b4, y: b5, w: b6, h: b7 });
  return (b1.append(b8), b8);
}
function D(b1, b2, b3, b4, b5) {
  let b6 = M(C("div", "mtc-tieu"), { x: b3, y: b4, w: b5, h: 33 }),
    b7 = O(b2, "the-chon");
  return (b6.append(b7), b1.append(b6), { el: b6, dat: (b8) => T(b7, b8) });
}
function A(b1, b2 = !1) {
  let b3 = C("div", "mtc-nhom" + (b2 ? " hidden" : ""));
  return (b1.append(b3), b3);
}
function L(b1, b2) {
  b1.textContent = "";
  for (let b3 of aU(b2)) {
    let b4 = C("span", "", b3.text);
    (b3.color && (b4.style.color = b3.color),
      b3.underline && (b4.style.textDecoration = "underline"),
      b1.append(b4));
  }
  b1.style.whiteSpace = "pre-line";
}
function _(b1) {
  return b1 > 0 ? b0("/res/data/ico_jpg/icon_" + b1 + ".jpg") : "";
}
function S(b1, b2, b3, b4 = {}) {
  (b1.classList.add("mtc-nc"),
    b1.style.setProperty("--nc-w", b2 + "px"),
    b1.style.setProperty("--nc-h", b3 + "px"));
  for (let b5 of ["t", "b", "l", "r"]) b1.style.setProperty("--nc-" + b5, (b4[b5] || 0) + "px");
  return b1;
}
function wt(b1, b2 = {}) {
  return (b1.el.classList.remove("mk-cham"), S(b1.el, 40, 33, b2), b1);
}
function R(b1, b2) {
  b1.addEventListener("contextmenu", (b3) => {
    (b3.preventDefault(), b2(b3));
  });
}
function b(b1, b2, b3 = 350) {
  let b4 = v({ neo: b1, w: b3 });
  if (typeof b2 == "string") {
    let b5 = C("div", "mtc-giai");
    (L(b5, b2), b4.noiDung.append(b5));
  } else b4.noiDung.append(...b2);
  return (b4.datCho(), b4);
}
function Z(b1) {
  let b2 = !1,
    b3 = f({
      tieuDe: b1.tieuDe,
      x: b1.x,
      y: b1.y,
      w: b1.w,
      h: b1.h,
      tieuDeW: b1.tieuDeW || 300,
      hoaVan: !1,
      ten: "mtc-hop",
      onDong: () => b4(null),
    });
  ((b3.el.dataset.stack = "modal"), b3.el.insertBefore(C("div", "mk-che"), b3.el.firstChild));
  function b4(ba) {
    b2 || ((b2 = !0), b3.huy(), ba ? ba() : b1.onHuy && b1.onHuy());
  }
  b3.them(n({ kieu: "toi", x: b3.x + 1, y: b3.y + 36, w: b3.w - 2, h: b3.h - 36 - 1 }));
  let b5 = M(C("div", "mtc-hop-chu" + (b1.trai ? " is-trai" : "")), {
    x: b3.x + 30,
    y: b3.y + (b1.loiY != null ? b1.loiY : 45),
    w: b3.w - 60,
    h: b1.loiH,
  });
  (L(b5, b1.loi), b3.them(b5));
  let b6 = b1.nut.map((ba) => ba.w || 200),
    b7 = 10,
    b8 = b6.reduce((ba, bb) => ba + bb, 0) + b7 * (b6.length - 1),
    b9 = b3.x + (b3.w - b8) / 2;
  return (
    b1.nut.forEach((ba, bb) => {
      (b3.them(
        r({
          chu: ba.chu,
          kieu: ba.kieu || "to",
          x: b9,
          y: b3.y + (b1.nutY != null ? b1.nutY : b3.h - 65 - 25),
          w: b6[bb],
          khe: { x: b7 },
          onBam: () => b4(ba.chay || (() => {})),
        }),
      ),
        (b9 += b6[bb] + b7));
    }),
    b1.them && b1.them(b3),
    b3.hien(),
    { win: b3, dong: () => b4(() => {}) }
  );
}
var nt = Object.freeze({
  base: { [aM]: [0, 0], [aO]: [448, 0], [aN]: [0, 92], [aP]: [448, 92] },
  extra: {},
});
function ot(b1, b2) {
  let b3 = !!(b2 && b2.god),
    b4 = (b7) => (b1 ? b1[b7] : 1),
    b5 = (b7) => String((b3 && Number(b7)) || 0),
    b6 = b3 ? p.XANH : p.DO;
  return (
    "<font color='" +
    b6 +
    "\x27>" +
    aT(b3 ? "#梦幻神丹已激活" : "#梦幻神丹未激活") +
    "</font><br><font color='" +
    p.CAM +
    "\x27>" +
    aT("#总梦幻度越高，则坐骑为您加成的额外附加属性就会越高，最大可翻倍加成") +
    "</font><br><font color='" +
    p.VANG +
    "\x27>" +
    aT("#总梦幻度：") +
    b4("dream") +
    "%<br>" +
    aT("#总梦幻度") +
    "=\x20" +
    aT("#悟性梦幻度") +
    "+" +
    aT("#四项潜力梦幻度") +
    "+" +
    aT("#技能梦幻度") +
    "+" +
    aT("#本坐骑使用梦幻丹颗数") +
    "*1%</font><br><font color='" +
    p.NGOC +
    "\x27>" +
    aT("#坐骑悟性梦幻度：") +
    b4("dreamSavvy") +
    "% (" +
    aT("#当前悟性") +
    " / " +
    aT("#悟性最大值") +
    " / 10 * 100%)<br>" +
    aT("#四项潜力梦幻度：") +
    b4("dreamPot") +
    "% (" +
    aT("#四项潜力当前值之和") +
    " / " +
    aT("#四项潜力最大值之和") +
    " / 3 * 100%)<br>" +
    aT("#坐骑技能梦幻度：") +
    b4("dreamSkill") +
    "% (" +
    aT("#当前技能数量") +
    " / " +
    aT("#最大技能数量") +
    " / 10 * 100%)<br>" +
    aT("#梦幻丹追加比例：") +
    b4("dreamPills") +
    "%<br>" +
    aT("#本坐骑使用梦幻丹颗数：") +
    b4("dreamPills") +
    "</font><br><font color='" +
    b6 +
    "\x27>" +
    aT("#攻击:+") +
    b5(b2 && b2.godAtk) +
    "   " +
    aT("#防御:+") +
    b5(b2 && b2.godDef) +
    "   " +
    aT("#血量上限:+") +
    b5(b2 && b2.godHp) +
    "</font>"
  );
}
var as = [200612, 200613],
  at = Object.freeze({
    chonThu: "Chọn một thú cưỡi",
    chonKyNang: "Chọn kỹ năng muốn tái tạo",
    taiTaoThanh: "Tái tạo kỹ năng đã chọn thành",
    truongThanh: "Trưởng thành",
    potGioiHan: "Tiềm năng Đơn thú cưỡi chỉ giới hạn dùng cho [Sư Tử] trở lên",
  }),
  ei = (b1) => b1.replace(/^\s*\d+\s*[:：.]\s*/, "").trim(),
  Ht = class {
    constructor(b1, b2) {
      ((this.deps = b1),
        (this.kind = b2.kind),
        (this.selected = 0),
        (this.data = null),
        (this.avatarSeq = 0));
      let b3 = (this.win = f({
          tieuDe: b2.tieuDe,
          x: b2.x,
          y: b2.y,
          w: b2.w,
          h: b2.h,
          tieuDeW: b2.tieuDeW,
          ten: "mtc-frame",
          onDong: () => this.dong(),
        })),
        b4 = (this.f = b3.el),
        { sx: b5, sy: b6 } = b2;
      (y(b4, "dan-tab", b5 - 223, b6 - 2, 214, 222.5),
        (this.dem = D(b4, "", b5 - 222, b6 + 4, 212)),
        (this.ds = M(C("div", "mtc-ds"), { x: b5 - 211, y: b6 + 53, w: 190, h: 166 })),
        b4.append(this.ds),
        y(b4, "dan-stat", b5, b6, 530, 219),
        (this.avatar = C("div", "mtc-avatar")),
        b4.append(this.avatar),
        (this.avatarBox = { cx: b5 + 265, cy: b6 + 116, boxW: 300, boxH: 130 }),
        (this.gear = new ax({ layout: nt, items: b1.items })),
        this.gear.root.classList.add("mtc-gear"),
        M(this.gear.root, { x: b5 + 10, y: b6 + 55 }),
        b4.append(this.gear.root),
        (this.ten = D(b4, at.chonThu, b5 + 75, b6 + 3, 380)),
        (this.cap = m(b4, "", "mtc-giua", b5 + 425, b6 + 8, 94)));
      let b7 = y(b4, "thanh-mh", b5 + 153, b6 + b2.mhDy, 223.5, 22.6);
      (b7.classList.add("mtc-mh"),
        S(b7, 223.5, 22.6, { t: 30, b: 5 }),
        (b7.dataset.vlTap = "1"),
        b7.addEventListener("click", () => this.data && b(b7, this.mhLoi(), 653)),
        (this.mhDay = M(C("div", "mtc-mh-day"), { x: b5 + 172, y: b6 + b2.mhDy + 7, w: 0 })),
        b4.append(this.mhDay));
    }
    ["mhLoi"]() {
      return ot(this.data, null);
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["show"]() {
      let b1 = !this.visible;
      (this.win.hien(), b1 && ((this.selected = 0), this.loadList()));
    }
    ["raise"]() {
      this.win.hien();
    }
    ["close"]() {
      this.win.dong();
    }
    ["dong"]() {
      this.gear.hideTip();
    }
    ["loadList"]() {
      let { list: b1 } = this.deps.mounts();
      (this.reset(), (this.selected = 0), this.renderList());
      let b2 = b1.length > 0 ? b1[0].id : 0;
      b2 > 0 && this.pick(b2, !1);
    }
    ["renderList"]() {
      let { list: b1, maxSlot: b2, rideId: b3 } = this.deps.mounts();
      (this.dem.dat(aT("#携带数量") + "\x20" + b1.length + "/" + b2),
        (this.ds.textContent = ""),
        b1.forEach((b4, b5) => {
          let b6 = M(
              C(
                "div",
                "mtc-dong mk-dong mk-dong--ds" + (b4.id === this.selected ? " is-chon" : ""),
              ),
              { x: 0, y: 51.1 * b5 },
            ),
            b7 = C("div", "mtc-o40 is-thu"),
            b8 = C("div", "mtc-icon"),
            b9 = _(b4.icon);
          (b9 && (b8.style.backgroundImage = 'url("' + b9 + "\x22)"),
            b7.append(b8),
            b4.id === b3 && b7.append(C("div", "mtc-trang-thai zq-art-ride-state-qi")));
          let ba = C("div", "mtc-t mtc-ten"),
            bb = C("span");
          (j(bb, b4.name, { w: 134, h: 26, tren: 3 }),
            ba.append(bb, C("span", "mtc-mong", b4.grade + "\x20" + aT("#级"))),
            b6.append(b7, ba),
            (b6.dataset.vlTap = "1"),
            b6.addEventListener("click", () => this.pick(b4.id, !0)),
            this.ds.append(b6));
        }));
    }
    ["pick"](b1, b2) {
      (b2 && this.reset(),
        (this.selected = b1),
        (this.data = null),
        this.renderList(),
        this.deps.show(this.kind, b1));
    }
    ["mountsChanged"]() {
      if (!this.visible) return;
      let { list: b1 } = this.deps.mounts();
      if (this.selected > 0 && !b1.some((b2) => b2.id === this.selected)) {
        this.loadList();
        return;
      }
      this.renderList();
    }
    ["reselect"](b1) {
      let { list: b2 } = this.deps.mounts();
      b2.some((b3) => b3.id === b1) && ((this.selected = b1), this.renderList());
    }
    ["reset"]() {
      (this.gear.set([]),
        this.ten.dat(at.chonThu),
        (this.cap.textContent = ""),
        (this.mhDay.style.width = "0"),
        this.avatarSeq++,
        aB(this.avatar, null, this.avatarBox),
        (this.data = null));
    }
    ["onDan"](b1) {
      if (!this.visible || b1.kind !== this.kind || b1.id !== this.selected) return !1;
      ((this.data = b1),
        this.ten.dat(b1.name),
        (this.cap.textContent = aT("#等级") + "\x20" + b1.grade),
        (this.mhDay.style.width = (186 * Math.min(Math.max(b1.dream, 0), 100)) / 100 + "px"),
        this.gear.set(b1.gear));
      let b2 = ++this.avatarSeq;
      return (
        aB(this.avatar, null, this.avatarBox),
        az(b1.avatar).then((b3) => {
          b2 === this.avatarSeq && aB(this.avatar, b3, this.avatarBox);
        }),
        !0
      );
    }
  };
function oi(b1, b2, b3, b4) {
  let b5 = M(C("div", "mtc-ky"), { x: b2, y: b3 });
  S(b5, 60, 60, { t: 8, b: 8, l: 4, r: 4 });
  let b6 = C("div", "mtc-ky-icon");
  return (
    b5.append(b6),
    b4 && ((b5.dataset.vlTap = "1"), b5.addEventListener("click", b4)),
    b1.append(b5),
    {
      o: b5,
      datId(b7) {
        let b8 = b7 ? aS(b7) : null,
          b9 = b8 ? _(b8.icon) : "";
        b6.style.backgroundImage = b9 ? 'url("' + b9 + "\x22)" : "";
      },
    }
  );
}
function hs(b1) {
  let b2 = aT(b1.useway === 1 ? "#主动技能" : "#被动技能"),
    b3 = "";
  return (
    b1.tuijian === 1
      ? (b3 = "<font color='" + p.XANH + "'>【" + aT("#推荐骑乘坐骑学习") + "】</font>")
      : b1.tuijian === 2 &&
        (b3 = "<font color='" + p.VANG + "'>【" + aT("#推荐出战坐骑学习") + "】</font>"),
    "<font color='" +
      p.XANH +
      "'>【" +
      b1.name +
      "】</font><font color='" +
      p.TRANG +
      "'>【" +
      b2 +
      "】</font>" +
      b3
  );
}
var ai = class {
    constructor(b1) {
      this.onPick = b1;
      let b2 = (this.win = f({
        tieuDe: aT("#坐骑技能大全"),
        x: 320,
        y: 25,
        w: 641,
        h: 695,
        tieuDeW: 288,
        hoaVan: !1,
        ten: "mtc-frame",
        onDong: () => this.dong(),
      }));
      this.ds = x({
        x: 350,
        y: 89,
        w: 586,
        rong: 557,
        h: 596,
        dongCao: 147,
        khe: 10,
        kieu: "tron",
        thanh: { x: 561, y: 2, h: 596 },
        vao: b2.el,
        veDong: (b3, b4, b5) => this.veDong(b3, b5),
      });
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["veDong"](b1, b2) {
      (y(b2, "sk-dong", 0, 0, 557, 147),
        y(b2, "sk-o", 18.5, 40, 63, 63),
        oi(b2, 20, 41.5, null).datId(b1.id));
      let b3 = m(b2, "", "mtc-slab", 100, 16.5, 321, 25);
      (L(b3, hs(b1)), (b3.style.whiteSpace = "nowrap"));
      let b4 = m(b2, "", "mtc-slab mtc-ngoc", 100, 51.5, 321, 75);
      (L(b4, b1.desc.replace(/^(\[[^\]]*\])/, "<font color='" + p.CAM + "'>$1</font>")),
        (b4.style.whiteSpace = "normal"),
        H(b4, { w: 321, h: 75 }),
        r({
          chu: aT("#选择"),
          kieu: "nho",
          x: 441,
          y: 51.5,
          w: 96,
          h: 40,
          vao: b2,
          onBam: () => this.onPick(b1.id),
        }));
    }
    ["hien"](b1) {
      (this.win.hien(), this.ds.datDs(b1));
    }
    ["dong"]() {
      this.win.dong();
    }
  },
  _t = class extends Ht {
    constructor(b1) {
      (super(b1, {
        kind: aF,
        tieuDe: aT("#坐骑技能重置"),
        x: 240,
        y: 76,
        w: 792,
        h: 618,
        tieuDeW: 312,
        sx: 482,
        sy: 115,
        mhDy: 186,
      }),
        (this.skill = 0),
        (this.newSkill = 0),
        (this.itemId = aQ.Skill));
      let b2 = this.f;
      (y(b2, "sk-trai", 258, 342, 374, 228),
        y(b2, "sk-phai", 639, 342, 375, 228),
        o({ chu: at.chonKyNang, x: 280, y: 353, w: 346, vao: b2 }),
        o({ chu: at.taiTaoThanh, x: 654, y: 353, w: 346, vao: b2 }),
        y(b2, "sk-8o", 280.5, 398.5, 333, 152.5),
        (this.o8 = []));
      for (let b3 = 0; b3 < 8; b3++) {
        let b4 = oi(b2, 282 + 90 * (b3 % 4), 400 + 90 * Math.floor(b3 / 4), () =>
          this.chonKyNang(b3),
        );
        this.o8.push(b4);
      }
      ((this.ids = []),
        y(b2, "sk-o", 795.5, 413.5, 63, 63),
        (this.oMoi = oi(b2, 797, 415, () => this.giaiMoi())),
        (this.moTa = m(b2, "", "mtc-slab mtc-ngoc mtc-giua", 661, 480, 340, 40)),
        (this.moTa.style.whiteSpace = "normal"),
        r({
          chu: aT("RideSkillResetPanel#查阅"),
          kieu: "nho",
          x: 761,
          y: 525,
          w: 130,
          h: 39,
          vao: b2,
          onBam: () => this.traCuu(),
        }),
        y(b2, "dan-info", 259, 590, 552, 61),
        m(
          b2,
          aT("RideSkillResetPanel#技能丹仅限【麒麟】以上坐骑使用"),
          "mtc-xanh mtc-giua",
          259,
          607,
          552,
        ),
        r({
          chu: aT("RideSkillResetPanel#确定重置"),
          kieu: "vang",
          x: 820,
          y: 590,
          w: 194,
          h: 59,
          vao: b2,
          onBam: () => this.xacNhan(),
        }),
        (this.list = new ai((b5) => {
          (this.datMoi(b5), this.list.dong());
        })));
    }
    ["setItem"](b1) {
      this.itemId = b1;
    }
    ["itemName"]() {
      let b1 = this.deps.items(),
        b2 = b1 ? b1.def(this.itemId) : void 0;
      return b2 ? b2.name : "";
    }
    ["dong"]() {
      (super.dong(), this.list.dong());
    }
    ["close"]() {
      (this.list.dong(), super.close());
    }
    ["reset"]() {
      (super.reset(),
        this.o8 &&
          ((this.ids = []),
          this.o8.forEach((b1) => {
            (b1.datId(0), b1.o.classList.remove("is-chon"));
          }),
          (this.skill = 0),
          this.datMoi(0)));
    }
    ["onDan"](b1) {
      return super.onDan(b1)
        ? ((this.ids = b1.skills.slice(0, 8)),
          this.o8.forEach((b2, b3) => {
            (b2.datId(this.ids[b3] || 0), b2.o.classList.remove("is-chon"));
          }),
          !0)
        : !1;
    }
    ["chonKyNang"](b1) {
      let b2 = this.ids[b1];
      if (!b2) return;
      ((this.skill = b2), this.o8.forEach((b4, b5) => b4.o.classList.toggle("is-chon", b5 === b1)));
      let b3 = aS(b2);
      b3 &&
        b(
          this.o8[b1].o,
          "<font color='" +
            p.VANG +
            "\x27>" +
            b3.name +
            "</font><br><font color='" +
            p.TRANG +
            "\x27>" +
            b3.desc +
            "</font>",
          330,
        );
    }
    ["traCuu"]() {
      this.list.hien(aX().filter((b1) => !as.includes(b1.id)));
    }
    ["datMoi"](b1) {
      let b2 = b1 > 0 ? aS(b1) : void 0;
      ((this.newSkill = b2 ? b1 : 0),
        this.oMoi.datId(this.newSkill),
        (this.moTa.textContent = b2
          ? "【" +
            b2.name +
            "】 【" +
            aT(b2.useway === 1 ? "#主动技能" : "#被动技能") +
            "】\x20" +
            b2.desc
          : ""),
        b2 && H(this.moTa, { w: 340, h: 44, base: 15, min: 10 }));
    }
    ["giaiMoi"]() {
      let b1 = aS(this.newSkill);
      b1 &&
        b(
          this.oMoi.o,
          "<font color='" +
            p.VANG +
            "\x27>" +
            b1.name +
            "</font><br><font color='" +
            p.TRANG +
            "\x27>" +
            b1.desc +
            "</font>",
          330,
        );
    }
    ["xacNhan"]() {
      let b1 = aS(this.skill),
        b2 = aS(this.newSkill);
      if (!b1 || !b2 || this.selected <= 0) return;
      let b3 = this.selected,
        b4 = this.data ? this.data.name : "",
        b5 = aT("RideSkillResetPanel#KyNangDon", [b4, b1.name, b2.name, this.itemName()]);
      this.deps.dialogs.alert(b5, () => this.deps.resetSkill(b3, b1.id, b2.id, this.itemId), {
        ok: aT("RideSkillResetPanel#确定重置"),
        cancel: aT("RideSkillResetPanel#我再想想"),
        lead: 6,
      });
    }
  },
  ni = [
    [aI, "#攻击潜力"],
    [aJ, "#防御潜力"],
    [aL, "#轻身潜力"],
    [aK, "#健体潜力"],
  ],
  cs = { [aI]: "#进攻", [aJ]: "#防御", [aK]: "#健体", [aL]: "#轻身" };
function Pi(b1, b2, b3) {
  y(b1, "pot-bar", b2 - 4.25, b3 - 4.25, 223, 26.5);
  let b4 = M(C("div", "mtc-day"), { x: b2 + 3.2, y: b3 + 4.5, w: 0 }),
    b5 = M(C("div", "mtc-chu-thanh"), { x: b2 + 43, y: b3 + 1, w: 128 });
  return (
    b1.append(b4, b5),
    {
      dat(b6, b7, b8) {
        let b9 = !(b6 <= b7 && b7 !== 0);
        b4.style.width = (b9 ? 205.9 : Math.max(0, (b6 / b7) * 205.9)) + "px";
        let ba = b8 > 0 ? "+" + b8 : "";
        b5.textContent = b6 + ba + "/" + b7 + ba;
      },
      xoa() {
        ((b4.style.width = "0"), (b5.textContent = ""));
      },
    }
  );
}
var It = class extends Ht {
    constructor(b1) {
      (super(b1, {
        kind: aG,
        tieuDe: aT("#坐骑潜能丹"),
        x: 224,
        y: 31,
        w: 792,
        h: 665,
        tieuDeW: 388,
        sx: 466,
        sy: 117,
        mhDy: 184,
      }),
        (this.type = aI),
        (this.tong = 0));
      let b2 = this.f;
      (y(b2, "dan-dau", 244, 70, 752, 40.5),
        D(b2, ei(aT("RideQianNengDanPanel#1")), 244, 73, 752),
        y(b2, "pot-trai", 242, 341, 374, 269),
        y(b2, "pot-trai-dau", 243, 342, 372, 69));
      let [b3, b4] = ei(aT("RideQianNengDanPanel#2")).split(/\s*(?=\()/);
      (D(b2, b3, 243, 345, 372),
        b4 && D(b2, b4, 243, 372, 372),
        y(b2, "pot-phai", 622, 341, 375, 269),
        D(b2, ei(aT("RideQianNengDanPanel#3")), 623, 358, 374),
        (this.trai = m(b2, "", "mtc-ngoc", 258, 412, 291)),
        (this.phai = m(b2, "", "mtc-ngoc", 641, 412, 291)),
        (this.ticks = []),
        (this.bars = {}),
        ni.forEach(([b5, b6], b7) => {
          let b8 = 443 + 42 * b7,
            b9 = wt(s({ chu: "", x: 255, y: b8, vao: b2, onDoi: () => this.chon(b5) }), {
              t: 4.5,
              b: 4.5,
              l: 25,
            }),
            ba = m(b2, aT(b6), "mtc-nhan mtc-bam", 295, b8 + 2, 80);
          ((ba.dataset.vlTap = "1"),
            ba.addEventListener("click", () => this.chon(b5)),
            S(ba, 80, 27, { t: 7.5, b: 7.5 }),
            this.ticks.push({ type: b5, tick: b9 }),
            (this.bars[b5] = Pi(b2, 385, b8 + 6)));
        }),
        (this.tickXem = s({ chu: "", x: 638, y: 443, bat: !0, vao: b2 })),
        (this.tickXem.el.style.pointerEvents = "none"),
        (this.tenXem = m(b2, "", "mtc-nhan", 678, 445, 80)),
        (this.barXem = Pi(b2, 766, 449)),
        y(b2, "dan-info", 240, 620, 552, 61),
        m(b2, at.potGioiHan, "mtc-ngoc mtc-giua", 329, 637, 391),
        r({
          chu: aT("RideQianNengDanPanel#增加潜能"),
          kieu: "vang",
          x: 802,
          y: 620,
          w: 194,
          h: 59,
          vao: b2,
          onBam: () => this.xacNhan(),
        }),
        this.chon(aI));
    }
    ["chon"](b1) {
      this.type = b1;
      for (let b6 of this.ticks) b6.tick.datBat(b6.type === b1);
      this.tenXem.textContent = aT(ni.find((b7) => b7[0] === b1)[1]);
      let b2 = this.data;
      if (!b2) {
        (this.barXem.xoa(), (this.phai.textContent = ""));
        return;
      }
      let b3 = b2.pots[b1],
        b4 = 0;
      for (let b7 of Object.keys(b2.pots)) b4 += b2.pots[b7].extra;
      let b5 = b3.add + b3.extra;
      (this.barXem.dat(b3.now, b3.max, b5),
        (this.phai.textContent =
          at.truongThanh + "\x20" + this.tong + (b5 !== 0 ? "\x20+" + (b3.add + b4) : "")));
    }
    ["reset"]() {
      (super.reset(),
        this.bars &&
          ((this.tong = 0),
          (this.trai.textContent = ""),
          (this.phai.textContent = ""),
          this.barXem.xoa(),
          Object.values(this.bars).forEach((b1) => b1.xoa())));
    }
    ["onDan"](b1) {
      if (!super.onDan(b1)) return !1;
      let b2 = 0,
        b3 = 0;
      for (let [b4] of ni) {
        let b5 = b1.pots[b4];
        (this.bars[b4].dat(b5.now, b5.max, b5.extra), (b2 += b5.now), (b3 += b5.extra));
      }
      return (
        (this.tong = b2),
        (this.trai.textContent = at.truongThanh + "\x20" + b2 + (b3 !== 0 ? "\x20+" + b3 : "")),
        this.chon(this.type),
        !0
      );
    }
    ["xacNhan"]() {
      let b1 = this.data;
      if (this.selected <= 0 || !b1) return;
      let b2 = this.selected,
        b3 = this.type,
        b4 = b1.pots[b3].add,
        b5 = this.deps.items(),
        b6 = b5 ? b5.def(aQ.Pot) : void 0,
        { list: b7 } = this.deps.mounts(),
        b8 = b7.find((ba) => ba.id === b2),
        b9 = aT("Mount_MainCharRideQiannengdanPanelMediator#您确认要将坐骑", [
          b8 ? b8.name : b1.name,
          aT(cs[b3]),
          b4,
          b4,
          b6 ? b6.name : "",
        ]);
      this.deps.dialogs.alert(b9, () => this.deps.potPill(b2, aQ.Pot, b3));
    }
  },
  kt = null,
  Ki = 0;
function Ct(b1, b2, b3) {
  (kt && kt.remove(), clearTimeout(Ki));
  let b4 = b2.split(/<br>|\n/).length > 2 || b2.length > 60,
    b5 = b4 ? 195 : 100,
    b6 = M(C("div", "mtc-an"), { x: 440, y: 360 - b5 / 2, w: 400, h: b5 });
  ((b6.dataset.stack = "none"), y(b6, b4 ? "kq-cao" : "kq", 0, 0, 400, b5));
  let b7 = M(C("div", "mtc-kq"), { x: 0, y: 0, w: 400, h: b5 });
  ((b7.style.color = b3 === null ? p.VANG : b3 ? p.XANH : p.DO),
    L(b7, b2),
    b6.append(b7),
    b1.append(b6),
    (kt = b6),
    (Ki = setTimeout(() => {
      (b6.remove(), kt === b6 && (kt = null));
    }, 2500)));
}
var Ot = class {
  constructor(b1) {
    ((this.pc = new a0(b1)), (this.mo = []));
  }
  ["giu"](b1) {
    return (this.mo.push(b1), b1);
  }
  ["closeAll"]() {
    for (let b1 of this.mo.splice(0)) b1.dong();
    this.pc.closeAll();
  }
  ["alert"](b1, b2, b3 = {}) {
    this.giu(
      Z({
        tieuDe: "Thông báo",
        w: 448,
        h: 283,
        loi: b1,
        loiH: 150,
        loiY: 50,
        nut: [{ chu: b3.ok || aY, kieu: "vang", chay: b2 }, { chu: b3.cancel || aZ }],
      }),
    );
  }
  ["release"](b1, b2) {
    this.giu(
      Z({
        tieuDe: aT("#坐骑放生"),
        w: 448,
        h: 283,
        loiY: 50,
        loiH: 150,
        loi:
          "" +
          aT("#您希望将该坐骑放生吗？") +
          (b2 ? "<br>" + b2.name + " - cấp " + b2.grade : "") +
          "<br><font color='" +
          p.CAM +
          "\x27>" +
          aT("ReleaseRidePanel#放生后") +
          "</font>",
        nut: [{ chu: aT("#确定"), kieu: "vang", chay: b1 }, { chu: aT("#取消") }],
      }),
    );
  }
  ["pickMount"](b1, b2) {
    this.giu(ds(b1, b2));
  }
  ["moViTri"](b1) {
    (this.hopVT ||
      ((this.hopVT = e({
        ten: "mtc-mo-vi-tri",
        x: 674,
        y: 188,
        h: 434,
        dx: -10,
        dy: 14,
        nenToi: !0,
        text: { buy: ac["购买"], how: ac["获得途径"], ok: ac["确定"], cancel: ac["取消"] },
        onMua: (b3) => this.curVT && this.curVT.onBuy(b3),
        onDongY: () => {
          let b3 = this.curVT;
          b3 && b3.have >= b3.need && (this.dongViTri(), b3.onOk());
        },
        onHuy: () => this.dongViTri(),
      })),
      this.giu({ dong: () => this.dongViTri() })),
      (this.curVT = b1));
    let b2 = ad({
      ride: !0,
      slot: !0,
      index: b1.index,
      def: b1.def,
      itemId: b1.itemId,
      need: b1.need,
    });
    (this.hopVT.ve({
      title: ac["格数扩展"],
      need: b2.need,
      name: b2.itemName,
      def: b1.def,
      itemId: b1.itemId,
      have: b1.have,
      needN: b1.need,
      enough: b1.have >= b1.need,
      hideMua: !1,
      ways: b2.ways,
      ask: b2.ask,
      gain: b2.note,
    }),
      this.hopVT.w.hien());
  }
  ["dongViTri"]() {
    ((this.curVT = null), this.hopVT && this.hopVT.w.an());
  }
  ["skillStudy"](b1, b2, b3) {
    this.pc.skillStudy(b1, b2, b3);
  }
  ["levelLess"](b1, b2, b3) {
    this.giu(
      Z({
        tieuDe: aT("#等级不足"),
        w: 448,
        h: 300,
        loiY: 45,
        loiH: 165,
        loi:
          "" +
          aT("#成功进阶后的新坐骑：") +
          b1 +
          "<br><font color='" +
          p.XANH +
          "\x27>" +
          aT("UpgradeLevelLessPanel#坐骑进阶提醒", [b2, p.XANH]),
        nut: [{ chu: aT("#继续进阶"), kieu: "vang", chay: b3 }, { chu: aT("#取消") }],
      }),
    );
  }
  ["noCharm"](b1) {
    let b2 = null,
      b3 = !1,
      b4 = Z({
        tieuDe: "Thông báo",
        x: 684,
        y: 87,
        w: 448,
        h: 372,
        loiY: 40,
        loiH: 190,
        loi:
          aT("#您的坐骑在炼骨进阶时将承受着极大的痛苦：") +
          "<br><font color='" +
          p.CAM +
          "\x27>" +
          aT("#如果您没有放入进阶符的话，坐骑的悟性，技能，品级均会重新生成。") +
          "</font><br><font color='" +
          p.XANH +
          "\x27>" +
          aT("#如果您放入了进阶符，则坐骑的悟性，技能，品级均保持不变进阶。") +
          "</font><br><font color='" +
          p.DO +
          "\x27>" +
          aT("#您当前选择没有使用进阶符，您确认这样操作吗？") +
          "</font>",
        nut: [
          {
            chu: aT("#确定"),
            kieu: "vang",
            chay: () => {
              ((b3 = !0), b1(!0, !!(b2 && b2.bat)));
            },
          },
        ],
        them: (b5) => {
          b2 = s({ chu: aT("#下次不弹出本提示"), x: b5.x + 40, y: b5.y + 232, vao: b5.el });
        },
        onHuy: () => {
          b3 || b1(!1, !!(b2 && b2.bat));
        },
      });
    this.giu(b4);
  }
  ["feedTip"](b1) {
    this.giu(
      Z({
        tieuDe: aT("#坐骑驯养"),
        w: 520,
        h: 420,
        loiY: 40,
        loiH: 280,
        trai: !0,
        loi:
          aT("RideFeedTipPanel#炼骨进阶提示") +
          "<br><font color='" +
          p.XANH +
          "\x27>" +
          aT("RideFeedTipPanel#祝福值提示") +
          "</font><br><font color='" +
          p.DO +
          "\x27>" +
          aT("RideFeedTipPanel#特别公告1") +
          "</font>",
        nut: [
          { chu: aT("#我明白了") },
          { chu: aT("#继续进阶"), kieu: "vang", chay: b1 || (() => {}) },
        ],
      }),
    );
  }
  ["shenQiZiZhi"](b1) {
    this.giu(
      Z({
        tieuDe: "Thông báo",
        x: 429,
        y: 145,
        w: 444,
        h: 386,
        tieuDeW: 253,
        loiY: 45,
        loiH: 230,
        nutY: 274,
        loi: aT("ShenQiZiZhiDan#神奇资质丹活动说明", [p.XANH, p.DO])
          .replace(/<\/?textfor[a-z]*[^>]*>/g, "")
          .replace(/<br>(?!<br>)/g, "\x20"),
        nut: [{ chu: aT("#立即使用"), chay: b1 }, { chu: aT("#稍后使用") }],
      }),
    );
  }
  ["godBone"](b1) {
    this.giu(
      Z({
        tieuDe: aT("#神奇炼骨丹"),
        x: 429,
        y: 145,
        w: 444,
        h: 474,
        tieuDeW: 297,
        loiY: 45,
        loiH: 330,
        loi: aT("ShenQiLianGuDanPanel#神奇炼骨丹活动说明1", [
          p.CAM,
          p.XANH,
          p.DO,
          p.VANG,
          p.DO,
          p.DO,
        ])
          .replace(/<\/?textfor[a-z]*[^>]*>/g, "")
          .replace(/<br>(?!<br>)/g, "\x20"),
        nut: [{ chu: aT("#立即使用"), chay: b1 }, { chu: aT("#稍后使用") }],
      }),
    );
  }
};
function rs(b1, b2, b3) {
  let b4 = M(C("div", "mtc-thanh-xt"), { x: b2, y: b3 }),
    b5 = M(C("div", "mtc-thanh-xt-day"), { x: 1, y: 1, w: 0 });
  b4.append(b5);
  let b6 = M(C("div", "mtc-chu-thanh"), { x: b2 + 11, y: b3 + 1.3, w: 108 });
  return (
    b1.append(b4, b6),
    {
      dat(b7, b8, b9 = 0) {
        let ba = b8 > 0 ? Math.min(1, Math.max(0, b7 / b8)) : 0;
        b5.style.width = 128 * ba + "px";
        let bb = b9 > 0 ? "+" + b9 : "";
        b6.textContent = b7 + bb + "/" + b8 + bb;
      },
    }
  );
}
var qt = class {
    constructor(b1, b2) {
      ((this.deps = b2),
        (this.want = { where: -1, role: 0, id: 0 }),
        (this.v = null),
        (this.avatarSeq = 0));
      let b3 = (this.win = f({
        tieuDe: aT("#坐骑属性"),
        x: 49,
        y: 36,
        w: 590,
        h: 678,
        tieuDeW: 288,
        ten: "mtc-frame",
        onDong: () => this.chiTiet.an(),
      })).el;
      (y(b3, "nen-xt", 68, 74, 552, 621),
        (this.ten = D(b3, "", 124, 88, 390)),
        (this.cap = m(b3, "", "mtc-giua", 504, 91.5, 95)),
        (this.avatar = C("div", "mtc-avatar")),
        b3.append(this.avatar),
        (this.gear = new ax({ layout: nt, items: b2.items })),
        this.gear.root.classList.add("mtc-gear"),
        M(this.gear.root, { x: 89, y: 140 }),
        b3.append(this.gear.root));
      let b4 = M(C("div", "mtc-mh"), { x: 241, y: 271, w: 206, h: 24 });
      (S(b4, 206, 24, { t: 28, b: 16 }),
        (b4.dataset.vlTap = "1"),
        b4.addEventListener(
          "click",
          () => this.v && this.v.mount && b(b4, ot(this.v.mount, this.v.mount), 653),
        ),
        (this.mhDay = M(C("div", "mtc-mh-day"), { x: 251, y: 279, w: 0 })),
        b3.append(this.mhDay, b4),
        m(b3, aT("#悟 性"), "mtc-nhan", 89, 314, 60),
        m(b3, aT("#身 价"), "mtc-nhan", 406, 314, 40),
        (this.ngo = m(b3, "", "mtc-so mtc-giua", 166, 318, 140)),
        (this.gia = m(b3, "", "mtc-so mtc-giua", 449, 318, 140)),
        (this.kyNang = []));
      for (let b8 = 0; b8 < 8; b8++) {
        let b9 = M(C("div", "mtc-ky"), {
          x: 86.4 + 64 * (b8 % 4),
          y: 360.3 + 64 * Math.floor(b8 / 4),
        });
        S(b9, 60, 60, b8 < 4 ? { t: 19, b: 2, l: 4, r: 4 } : { t: 2, b: 11, l: 4, r: 4 });
        let ba = C("div", "mtc-ky-icon");
        (b9.append(ba),
          (b9.dataset.vlTap = "1"),
          b9.addEventListener("click", () => {
            let bb = this.v && this.v.mount ? this.v.mount.skills[b8] : 0,
              bc = bb ? aS(bb) : null;
            bc &&
              b(
                b9,
                "<font color='" +
                  p.VANG +
                  "\x27>" +
                  bc.name +
                  "</font><br><font color='" +
                  p.TRANG +
                  "\x27>" +
                  bc.desc +
                  "</font>",
                330,
              );
          }),
          b3.append(b9),
          this.kyNang.push(ba));
      }
      let b5 = Tt();
      ((this.giaTri = []), (this.mong = []));
      for (let bb = 0; bb < 5; bb++)
        (m(b3, b5[bb] || "", "mtc-ngoc", 89, 496 + 31 * bb, 90),
          this.giaTri.push(m(b3, "", "mtc-so mtc-giua", 184, 498.5 + 31 * bb, 91)),
          this.mong.push(m(b3, "", "mtc-so mtc-giua mtc-xanh", 280, 498.5 + 31 * bb, 54)));
      r({
        chu: "Chi tiết",
        kieu: "nho",
        x: 79,
        y: 654,
        w: 265,
        h: 30,
        onBam: () => this.moChiTiet(),
        vao: b3,
      });
      let b6 = [
        aT("#经　验"),
        aT("#出战潜力"),
        "Trưởng thành",
        ...aT("RideAttributePanel#3").split(/<br>/),
      ];
      ((this.thanh = []),
        b6.forEach((bc, bd) => {
          let be = 368.4 + 45.7 * bd;
          (m(b3, bc, "", 374, be, 95),
            bd === 2
              ? (this.tong = m(b3, "", "mtc-so mtc-giua", 479, 462.3, 110))
              : this.thanh.push(rs(b3, 469, be + 4.6)));
        }));
      let b7 = (this.chiTiet = f({
        tieuDe: "Chỉ số thú cưỡi",
        x: 687,
        y: 170,
        w: 370,
        h: 420,
        tieuDeW: 250,
        hoaVan: !1,
        ten: "mtc-frame",
      }));
      (y(b7.el, "bang-cs", 707, 210, 330, 360),
        (this.csGiaTri = []),
        (this.csMong = []),
        (this.csThanh = []),
        b5.forEach((bc, bd) => {
          (m(b7.el, bc, "mtc-ngoc", 727, 216.5 + 40 * bd, 90),
            this.csGiaTri.push(m(b7.el, "", "mtc-so mtc-giua", 822, 219 + 40 * bd, 110)),
            this.csMong.push(m(b7.el, "", "mtc-so mtc-giua mtc-xanh", 937, 219 + 40 * bd, 80)),
            this.csThanh.push(m(b7.el, "", "mtc-so mtc-giua mtc-do", 962, 219 + 40 * bd, 70)));
        }),
        this.clear());
    }
    ["setThanh"](b1) {
      let b2 = !!b1 && b1.superType > 0;
      this.csGiaTri.forEach((b3, b4) => {
        let b5 = b2 ? "+" + Math.floor(b1.supers[b4] || 0) : "",
          b6 = b2
            ? aV(
                [
                  this.csGiaTri.map((b8) => b8.textContent),
                  this.csMong.map((b8) => b8.textContent),
                  b1.supers.map((b8) => "+" + Math.floor(b8 || 0)),
                ],
                812,
                220,
              )
            : null,
          b7 = [b3, this.csMong[b4], this.csThanh[b4]];
        (b2
          ? b7.forEach((b8, b9) => {
              (M(b8, { x: b6[b9].x, w: b6[b9].w }), (b8.style.fontSize = b6[b9].size + "px"));
            })
          : (M(b3, { x: 822, w: 110 }),
            M(this.csMong[b4], { x: 937, w: 80 }),
            b7.forEach((b8) => {
              b8.style.removeProperty("font-size");
            })),
          (this.csThanh[b4].style.display = b2 ? "" : "none"),
          (this.csThanh[b4].textContent = b5));
      });
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["open"]() {
      this.win.hien();
    }
    ["close"]() {
      this.win.dong();
    }
    ["moChiTiet"]() {
      this.v && this.v.mount && this.chiTiet.hien();
    }
    ["expect"](b1, b2, b3) {
      ((this.want = { where: b1, role: b2, id: b3 }), this.open());
    }
    ["clear"]() {
      ((this.v = null),
        this.gear.set([]),
        this.ten.dat(""),
        (this.cap.textContent = ""),
        (this.ngo.textContent = ""),
        (this.gia.textContent = ""),
        (this.mhDay.style.width = "0"),
        (this.tong.textContent = ""));
      for (let b1 of this.thanh) b1.dat(0, 0);
      this.setThanh(null);
      for (let b2 of [
        ...this.giaTri,
        ...this.mong,
        ...this.csGiaTri,
        ...this.csMong,
        ...this.csThanh,
      ])
        b2.textContent = "";
      for (let b3 of this.kyNang) b3.style.backgroundImage = "";
      (this.avatarSeq++, aB(this.avatar, null, { cx: 344, cy: 200, boxW: 300, boxH: 130 }));
    }
    ["onView"](b1) {
      if (!this.visible || b1.where !== this.want.where || b1.role !== this.want.role) return;
      let b2 = b1.mount;
      if (!b2) {
        this.clear();
        return;
      }
      ((this.v = b1),
        this.ten.dat(b2.name),
        (this.cap.textContent = aT("#等 级") + "\x20" + b2.grade),
        (this.ngo.textContent = String(b2.savvy)),
        (this.gia.textContent = String(b2.cost)),
        (this.mhDay.style.width = (186 * Math.min(Math.max(b2.dream, 0), 100)) / 100 + "px"),
        this.thanh[0].dat(
          Math.floor(Math.min(Math.max(b2.expNow, 0), b2.expMax)),
          Math.floor(b2.expMax),
        ),
        this.thanh[1].dat(b2.fightNow, b2.fightMax));
      let b3 = 0,
        b4 = 0;
      (b2.pots.forEach((b6, b7) => {
        (this.thanh[2 + b7].dat(b6.now, b6.max, b6.extra), (b3 += b6.now), (b4 += b6.extra));
      }),
        (this.tong.textContent =
          String(Math.max(0, Math.trunc(b3))) + (b4 > 0 ? "\x20+" + b4 : "")),
        b2.adds.forEach((b6, b7) => {
          let b8 = String(Math.floor(b6)),
            b9 = "+" + Math.floor(b2.dreams[b7] || 0);
          (b7 < 5 && ((this.giaTri[b7].textContent = b8), (this.mong[b7].textContent = b9)),
            this.csGiaTri[b7] &&
              ((this.csGiaTri[b7].textContent = b8), (this.csMong[b7].textContent = b9)));
        }),
        this.setThanh(b2),
        this.gear.set(b2.gear),
        this.gear.setInlay(b2.inlay),
        this.kyNang.forEach((b6, b7) => {
          let b8 = b2.skills[b7] ? aS(b2.skills[b7]) : null,
            b9 = b8 ? _(b8.icon) : "";
          b6.style.backgroundImage = b9 ? 'url("' + b9 + "\x22)" : "";
        }));
      let b5 = ++this.avatarSeq;
      az(b2.avatar).then((b6) => {
        b5 === this.avatarSeq && aB(this.avatar, b6, { cx: 344, cy: 200, boxW: 300, boxH: 130 });
      });
    }
  },
  Pt = class {
    constructor(b1) {
      ((this.deps = b1),
        (this.kind = aH),
        (this.selected = 0),
        (this.data = null),
        (this.avatarSeq = 0));
      let b2 = (this.win = f({
        tieuDe: aT("#坐骑梦幻丹"),
        x: 253,
        y: 25,
        w: 792,
        h: 678,
        tieuDeW: 385,
        ten: "mtc-frame",
      })).el;
      (y(b2, "nen-mh", 273, 63, 752, 621),
        y(b2, "tab-mh", 274, 106, 210, 176),
        (this.dem = D(b2, "", 274, 68, 210)),
        (this.ten = D(b2, "", 520, 66, 420)),
        (this.cap = m(b2, "", "mtc-giua", 920, 71, 95)),
        (this.ds = M(C("div", "mtc-ds"), { x: 284, y: 116, w: 190, h: 156 })),
        b2.append(this.ds),
        (this.avatar = C("div", "mtc-avatar")),
        b2.append(this.avatar),
        (this.gear = new ax({ layout: nt, items: b1.items })),
        this.gear.root.classList.add("mtc-gear"),
        M(this.gear.root, { x: 505, y: 118 }),
        b2.append(this.gear.root));
      let b3 = M(C("div", "mtc-mh"), { x: 657, y: 250, w: 206, h: 24 });
      (S(b3, 206, 24, { t: 28, b: 16 }),
        (b3.dataset.vlTap = "1"),
        b3.addEventListener("click", () => this.data && b(b3, ot(this.data, null), 653)),
        (this.mhDay = M(C("div", "mtc-mh-day"), { x: 667, y: 258, w: 0 })),
        b2.append(this.mhDay, b3),
        m(
          b2,
          aT("#2：当前选中坐骑：").replace(/^\s*\d+\s*[:：]\s*/, ""),
          "mtc-ngoc",
          284,
          302,
          135,
        ),
        (this.tenDong = m(b2, "", "mtc-cat", 425, 302, 439)),
        (this.mhSo = m(b2, "", "mtc-cam mtc-phai", 864, 302, 151)),
        m(b2, aT("#当前梦幻度为您带来加成："), "mtc-cam", 284, 335, 731),
        m(
          b2,
          aT("#3：使用一颗梦幻丹后，将为您额外带来加成：").replace(/^\s*\d+\s*[:：]\s*/, ""),
          "mtc-cam",
          284,
          485,
          580,
        ));
      let b4 = Tt(),
        b5 = (b7) =>
          b4.map((b8, b9) => {
            let ba = [294, 538, 781][b9 % 3],
              bb = b7 + 30 * Math.floor(b9 / 3);
            return (
              m(b2, b8, "", ba, bb, 90),
              m(b2, "", "mtc-so mtc-giua mtc-xanh", ba + 95, bb + 3.5, 129)
            );
          });
      ((this.nay = b5(366.5)), (this.sau = b5(516.5)));
      let b6 = m(b2, "", "mtc-slab mtc-cam mtc-giua", 348, 631.5, 323, 50);
      ((b6.textContent =
        aT("#坐骑梦幻丹仅限【狮子】以上坐骑使用") +
        "\x0a" +
        aT("#坐骑进阶后使用梦幻丹提升的梦幻度保留")),
        (b6.style.whiteSpace = "pre-line"),
        H(b6, { w: 323, h: 50 }),
        r({
          chu: aT("#增加梦幻度"),
          kieu: "vang",
          x: 755,
          y: 625,
          w: 270,
          h: 65,
          vao: b2,
          onBam: () => {
            this.selected > 0 && b1.dreamPill(this.selected);
          },
        }));
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["show"]() {
      let b1 = !this.visible;
      (this.win.hien(), b1 && ((this.selected = 0), this.loadList()));
    }
    ["raise"]() {
      this.win.hien();
    }
    ["close"]() {
      this.win.dong();
    }
    ["loadList"]() {
      let { list: b1 } = this.deps.mounts();
      (this.reset(), (this.selected = 0), this.renderList());
      let b2 = b1.length > 0 ? b1[0].id : 0;
      b2 > 0 && this.pick(b2, !1);
    }
    ["renderList"]() {
      let { list: b1, maxSlot: b2, rideId: b3 } = this.deps.mounts();
      (this.dem.dat(aT("#携带数量") + "\x20" + b1.length + "/" + b2),
        (this.ds.textContent = ""),
        b1.forEach((b4, b5) => {
          let b6 = M(
              C(
                "div",
                "mtc-dong mk-dong mk-dong--ds" + (b4.id === this.selected ? " is-chon" : ""),
              ),
              { x: 0, y: 51.1 * b5 },
            ),
            b7 = C("div", "mtc-o40 is-thu"),
            b8 = C("div", "mtc-icon"),
            b9 = _(b4.icon);
          (b9 && (b8.style.backgroundImage = 'url("' + b9 + "\x22)"),
            b7.append(b8),
            b4.id === b3 && b7.append(C("div", "mtc-trang-thai zq-art-ride-state-qi")));
          let ba = C("div", "mtc-t mtc-ten"),
            bb = C("span");
          (j(bb, b4.name, { w: 134, h: 26, tren: 3 }),
            ba.append(bb, C("span", "mtc-mong", b4.grade + "\x20" + aT("#级"))),
            b6.append(b7, ba),
            (b6.dataset.vlTap = "1"),
            b6.addEventListener("click", () => this.pick(b4.id, !0)),
            this.ds.append(b6));
        }));
    }
    ["pick"](b1, b2) {
      (b2 && this.reset(),
        (this.selected = b1),
        (this.data = null),
        this.renderList(),
        this.deps.show(this.kind, b1));
    }
    ["mountsChanged"]() {
      if (!this.visible) return;
      let { list: b1 } = this.deps.mounts();
      if (this.selected > 0 && !b1.some((b2) => b2.id === this.selected)) {
        this.loadList();
        return;
      }
      this.renderList();
    }
    ["reselect"](b1) {
      let { list: b2 } = this.deps.mounts();
      b2.some((b3) => b3.id === b1) && ((this.selected = b1), this.renderList());
    }
    ["reset"]() {
      (this.gear.set([]),
        this.ten.dat(""),
        (this.cap.textContent = ""),
        (this.tenDong.textContent = ""),
        (this.mhSo.textContent = ""),
        (this.mhDay.style.width = "0"));
      for (let b1 of [...this.nay, ...this.sau]) b1.textContent = "";
      this.data = null;
    }
    ["onDan"](b1) {
      if (!this.visible || b1.kind !== this.kind || b1.id !== this.selected) return !1;
      ((this.data = b1),
        this.ten.dat(b1.name),
        (this.cap.textContent = aT("#等 级") + "\x20" + b1.grade),
        (this.tenDong.textContent = b1.name + "\x20(" + b1.grade + "\x20" + aT("#级") + ")"),
        (this.mhSo.textContent = aT("#梦幻度：").trim() + "\x20" + b1.dream),
        (this.mhDay.style.width = (186 * Math.min(Math.max(b1.dream, 0), 100)) / 100 + "px"),
        this.gear.set(b1.gear),
        (b1.dreamNow || []).forEach((b4, b5) => {
          this.nay[b5] && (this.nay[b5].textContent = "+" + b4);
        }),
        (b1.dreamNext || []).forEach((b4, b5) => {
          this.sau[b5] && (this.sau[b5].textContent = "+" + b4);
        }));
      let b2 = ++this.avatarSeq,
        b3 = { cx: 729, cy: 192, boxW: 300, boxH: 130 };
      return (
        aB(this.avatar, null, b3),
        az(b1.avatar).then((b4) => {
          b2 === this.avatarSeq && aB(this.avatar, b4, b3);
        }),
        !0
      );
    }
  };
function ds(b1, b2) {
  let b3 = f({
      tieuDe: "Thông báo",
      x: 430,
      y: 215,
      w: 420,
      h: 315,
      tieuDeW: 288,
      hoaVan: !1,
      ten: "mtc-frame mtc-chon-exp",
      onDong: () => b3.huy(),
    }),
    b4 = b3.el;
  (y(b4, "nen-nop", 450, 257, 380, 193),
    m(b4, "Chọn thú cưỡi nhận exp:", "mtc-giua", 450, 267, 380));
  let b5 = M(C("div", "mtc-ds"), { x: 460, y: 304, w: 360, h: 136 });
  return (
    b4.append(b5),
    b1.forEach((b6, b7) => {
      let b8 = M(C("div", "mtc-dong-nop"), { x: 0, y: 47 * b7 });
      (j(m(b8, "", "mtc-cat", 20, 7.5, 240), b6.name, { w: 240, h: 27 }),
        m(b8, b6.grade + "\x20" + aT("#级"), "mtc-giua", 260, 7.5, 100),
        (b8.dataset.vlTap = "1"),
        b8.addEventListener("click", () => {
          (b3.huy(), b2(b6.id));
        }),
        b5.append(b8));
    }),
    r({ chu: aZ, kieu: "nho", x: 580, y: 470, w: 120, h: 40, vao: b4, onBam: () => b3.huy() }),
    b3.hien(),
    b3
  );
}
function Xi(b1, b2, b3) {
  let b4 = b1.length > 0 ? b1[0].id : 0,
    b5 = f({
      tieuDe: ab["SubmitRidePopWindow#任务坐骑提交"],
      x: 430,
      y: 215,
      w: 420,
      h: 315,
      tieuDeW: 288,
      hoaVan: !1,
      ten: "mtc-frame",
      onDong: () => b5.huy(),
    }),
    b6 = b5.el;
  (y(b6, "nen-nop", 450, 257, 380, 193),
    m(b6, ab["SubmitRidePopWindow#0"] + ":", "", 450, 267, 380).classList.add("mtc-giua"));
  let b7 = M(C("div", "mtc-ds"), { x: 460, y: 304, w: 360, h: 136 });
  b6.append(b7);
  let b8 = b1.map((ba, bb) => {
      let bc = M(C("div", "mtc-dong-nop" + (ba.id === b4 ? " is-chon" : "")), { x: 0, y: 47 * bb });
      return (
        j(m(bc, "", "mtc-cat", 20, 7.5, 240), ba.name, { w: 240, h: 27 }),
        m(bc, ba.grade + "\x20" + ab["级"], "mtc-giua", 260, 7.5, 100),
        (bc.dataset.vlTap = "1"),
        bc.addEventListener("click", () => {
          ((b4 = ba.id), b8.forEach((bd, be) => bd.classList.toggle("is-chon", be === bb)));
        }),
        b7.append(bc),
        bc
      );
    }),
    b9 = A(b6);
  return (
    r({
      chu: ab["提交"],
      kieu: "nho-vang",
      x: 450,
      y: 470,
      w: 120,
      h: 40,
      khe: { x: 10 },
      tat: b4 === 0,
      vao: b9,
      onBam: () => {
        let ba = b4;
        (b5.huy(), ba > 0 && b2(ba));
      },
    }),
    r({
      chu: ab["查看"],
      kieu: "nho",
      x: 580,
      y: 470,
      w: 120,
      h: 40,
      khe: { x: 10 },
      tat: b4 === 0,
      vao: b9,
      onBam: () => b4 > 0 && b3(b4),
    }),
    r({
      chu: ab["取消"],
      kieu: "nho",
      x: 710,
      y: 470,
      w: 120,
      h: 40,
      khe: { x: 10 },
      vao: b9,
      onBam: () => b5.huy(),
    }),
    b5.hien(),
    b5
  );
}
var I = 110,
  q = 33,
  ms = 92,
  ls = 8,
  us = { cx: 38, cy: 46, boxW: 64, boxH: 80 },
  Fi = { cx: 337, cy: 150, boxW: 320, boxH: 180 },
  gs = 120,
  fs = 60000,
  Kt = class {
    constructor(b1, b2) {
      ((this.deps = b2),
        (this.state = null),
        (this.sel = 0),
        (this.frames = null),
        (this.k = 0),
        (this.seq = 0),
        (this.frameTimer = 0),
        (this.tickTimer = 0));
      let b3 = f({
        tieuDe: "Ảo hoá thú",
        x: I,
        y: q,
        w: 1070,
        h: 678,
        tieuDeW: 385,
        ten: "mtc-frame mao-frame",
        onDong: () => this.stop(),
      });
      ((this.win = b3), (this.root = b3.el));
      let b4 = b3.el;
      (b3.cs.insertBefore(
        M(C("div", "mao-nen"), { x: 12, y: 30, w: 1046, h: 636 }),
        b3.cs.querySelector(".mk-cs-hoa, .mk-cs-tieu-de"),
      ),
        i({ x: I + 25, y: q + 40, w: 330, h: 610, vao: b4 }),
        (this.ds = x({
          x: I + 29,
          y: q + 46,
          w: 322,
          h: 598,
          dongCao: ms,
          khe: ls,
          kieu: "ds",
          vao: b4,
          veDong: (b6, b7, b8) => this.veDong(b6, b8),
          onChon: (b6) => {
            ((this.sel = b6.id), this.veXem());
          },
        })),
        (this.xem = n({ x: I + 370, y: q + 40, w: 675, h: 300, kieu: "toi", vao: b4 })),
        this.xem.classList.add("mao-xem"));
      let b5 = i({ x: I + 370, y: q + 350, w: 675, h: 130, vao: b4 });
      (o({ chu: "Chỉ số cộng khi khoác", x: 20, y: 6, w: 635, vao: b5 }),
        (this.chiSo = M(C("div", "mao-chi-so"), { x: 20, y: 42, w: 635 })),
        b5.append(this.chiSo),
        (this.nutCuoi = this.nut(I + 380, "ride")),
        (this.nutChien = this.nut(I + 715, "fight")),
        (this.nhac = M(C("div", "mao-nhac", "Cưỡi thú hoặc cho thú xuất chiến rồi chọn ảo hoá."), {
          x: I + 370,
          y: q + 572,
          w: 675,
        })),
        b4.append(this.nhac),
        (this.tom = C("div", "mao-tom-tat")),
        (this.tomCuoi = M(C("div", "mk-dien mao-o-tom"), {
          x: I + 370,
          y: q + 604,
          w: 318,
          h: 42,
        })),
        (this.tomChien = M(C("div", "mk-dien mao-o-tom"), {
          x: I + 698,
          y: q + 604,
          w: 318,
          h: 42,
        })),
        this.tom.append(this.tomCuoi, this.tomChien),
        b4.append(this.tom),
        (this.rong = M(C("div", "mao-rong hidden", a7), { x: I + 390, y: q + 170, w: 640 })),
        b4.append(this.rong));
    }
    ["nut"](b1, b2) {
      let b3 = r({
        chu: "",
        kieu: "to",
        x: b1,
        y: q + 492,
        w: 320,
        h: 65,
        khe: { x: 15 },
        vao: this.root,
        onBam: () => this.bam(b2),
      });
      return (
        b3.classList.add("mao-nut"),
        R(b3, () => b(b3, "<font color='" + p.TRANG + "\x27>" + this.loiGiai(b2) + "</font>")),
        b3
      );
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["setState"](b1) {
      ((this.state = b1), this.visible && this.render(!0));
    }
    ["open"]() {
      let b1 = this.visible;
      (this.win.hien(),
        b1 || (this.render(!1), (this.tickTimer = setInterval(() => this.render(!0), fs))));
    }
    ["close"]() {
      this.win.dong();
    }
    ["stop"]() {
      (clearInterval(this.frameTimer),
        clearInterval(this.tickTimer),
        (this.frameTimer = 0),
        (this.tickTimer = 0),
        this.deps.onClose && this.deps.onClose());
    }
    ["cur"]() {
      return (this.state ? this.state.list : []).find((b1) => b1.id === this.sel) || null;
    }
    ["render"](b1) {
      let b2 = this.state,
        b3 = b2 ? b2.list : [];
      if (!b3.some((b5) => b5.id === this.sel)) {
        let b5 = [b2 && b2.ride, b2 && b2.fight].find((b6) => b6 && b3.some((b7) => b7.id === b6));
        this.sel = b5 || (b3[0] ? b3[0].id : 0);
      }
      ((this.now = Date.now()), this.ds.datDs(b3, b1));
      let b4 = aa(b2);
      (this.tomCuoi.replaceChildren(
        C("span", "mao-nhan", "Thú cưỡi:"),
        C("span", "mao-ten-tom", b4.ride),
      ),
        this.tomChien.replaceChildren(
          C("span", "mao-nhan", "Thú chiến:"),
          C("span", "mao-ten-tom", b4.fight),
        ),
        this.veXem());
    }
    ["veDong"](b1, b2) {
      let b3 = this.state;
      b2.classList.add("mao-dong");
      let b4 = C("div", "mao-dau");
      aA(b1.avatar).then((b8) => aB(b4, b8 ? b8[0] : null, us));
      let b5 = C("div", "mao-ten", b1.name);
      b5.style.color = aR[b1.quality] || p.TRANG;
      let b6 = C("div", "mao-han", a8(b1.end, this.now));
      b6.style.color = a9(b1.end);
      let b7 = C("div", "mao-the");
      (b3.ride === b1.id && b7.append(C("span", "", "Đang cưỡi")),
        b3.fight === b1.id && b7.append(C("span", "is-chien", "Đang chiến")),
        b2.append(b4, b5, b6, b7));
    }
    ["veXem"]() {
      let b1 = this.state,
        b2 = this.cur();
      this.rong.classList.toggle("hidden", !!b2);
      for (let bc of [this.nutCuoi, this.nutChien]) bc.classList.toggle("hidden", !b2);
      ((this.xem.textContent = ""),
        (this.chiSo.textContent = ""),
        clearInterval(this.frameTimer),
        (this.frameTimer = 0),
        (this.frames = null));
      let b3 = b1 ? b1.list : [];
      if ((this.ds.datChon(b3.findIndex((bd) => bd.id === this.sel)), !b2)) return;
      let b4 = b1.ride === b2.id,
        b5 = b1.fight === b2.id,
        b6 = M(C("div", "mao-ten-to", b2.name), { x: 0, y: 12, w: 675 });
      ((b6.style.color = aR[b2.quality] || p.TRANG),
        (b4 || b5) && this.xem.append(C("div", "mao-hao-quang")));
      let b7 = C("div", "mao-hinh"),
        b8 = M(C("div", "mao-han mao-han-to", a8(b2.end, this.now)), { x: 0, y: 252, w: 675 });
      b8.style.color = a9(b2.end);
      let b9 = C("div", "mao-dau-khoac");
      (b4 && b9.append(C("span", "", "Đang cưỡi")),
        b5 && b9.append(C("span", "is-chien", "Đang chiến")),
        this.xem.append(b6, b7, b8, b9));
      let ba = ++this.seq;
      aA(b2.avatar).then((bd) => {
        ba === this.seq &&
          ((this.frames = bd),
          (this.k = 0),
          aB(b7, bd ? bd[0] : null, Fi),
          bd &&
            bd.length > 1 &&
            this.visible &&
            (this.frameTimer = setInterval(() => {
              ((this.k = (this.k + 1) % bd.length), aB(b7, bd[this.k], Fi));
            }, gs)));
      });
      let bb = (bd, be) => {
        let bf = C("div");
        return (
          bf.append(
            bd[0],
            C("b", "", "\x20+" + bd[1]),
            "  ·  ",
            be[0],
            C("b", "", "\x20+" + be[1]),
          ),
          bf
        );
      };
      (this.chiSo.append(
        bb(["Tấn công", b2.atk], ["Phòng thủ", b2.def]),
        bb(["Né tránh", b2.dodge], ["Bạo kích", b2.crit]),
      ),
        this.datNut(this.nutCuoi, b4, b4 ? "off-ride" : "ride", "Ảo hoá cho thú cưỡi"),
        this.datNut(this.nutChien, b5, b5 ? "off-fight" : "fight", "Ảo hoá cho thú chiến"));
    }
    ["datNut"](b1, b2, b3, b4) {
      (b1.datChu(b2 ? "Bỏ ảo hoá" : b4),
        (b1.dataset.op = b3),
        b1.classList.toggle("mk-nut--to", !b2),
        b1.classList.toggle("mk-nut--vang", b2));
    }
    ["loiGiai"](b1) {
      let b2 = this.cur(),
        b3 = this.state;
      return b1 === "ride"
        ? b2 && b3.ride === b2.id
          ? "Trả thú cưỡi về hình thật"
          : "Thú đang cưỡi mang hình này, cộng chỉ số khi đang cưỡi"
        : b2 && b3.fight === b2.id
          ? "Trả thú chiến về hình thật"
          : "Thú đang xuất chiến mang hình này, cộng chỉ số khi đang xuất chiến";
    }
    ["bam"](b1) {
      let b2 = this.cur();
      if (!b2) return;
      let b3 = this.state;
      b1 === "ride"
        ? this.deps.send(b3.ride === b2.id ? ak : af, b2.id)
        : this.deps.send(b3.fight === b2.id ? al : ah, b2.id);
    }
  },
  ht = 190,
  V = 60,
  Vi = 900,
  Ui = 600,
  ps = 46,
  xs = 342,
  vs = 133,
  Xt = class {
    constructor(b1, b2) {
      this.deps = b2;
      let b3 = new a6(b2);
      ((b3.drawList = () => this.drawList()),
        (b3.drawInfo = () => this.drawInfo()),
        (b3.drawAvatar = () => this.drawAvatar()),
        (this.core = b3));
      let b4 = f({
        tieuDe: aT("#坐骑驯养"),
        x: ht,
        y: V,
        w: Vi,
        h: Ui,
        tieuDeW: 385,
        ten: "mtc-frame mtt-frame",
        onDong: () => this.closed(),
      });
      ((this.win = b4), (this.root = b4.el));
      let b5 = b4.el;
      (b4.cs.insertBefore(
        M(C("div", "mao-nen"), { x: 12, y: 30, w: Vi - 24, h: Ui - 54 }),
        b4.cs.querySelector(".mk-cs-hoa, .mk-cs-tieu-de"),
      ),
        i({ x: ht + 25, y: V + 40, w: 290, h: 300, vao: b5 }),
        (this.ds = x({
          x: ht + 29,
          y: V + 46,
          w: 282,
          h: 288,
          dongCao: ps,
          khe: 4,
          kieu: "tron",
          vao: b5,
          veDong: (b6, b7, b8) => this.veDong(b6, b8),
          onChon: (b6) => b3.select(b6.id),
        })),
        (this.guide = M(C("div", "mtt-guide"), { x: ht + 29, y: V + 352, w: 282, h: 222 })),
        b5.append(this.guide),
        (this.xem = n({ x: ht + 330, y: V + 40, w: 545, h: 290, kieu: "toi", vao: b5 })),
        this.xem.classList.add("mtt-xem"),
        (this.pic = M(C("img", "mtt-pic"), { x: 66, y: 15, w: 412, h: 260 })),
        (this.pic.alt = ""),
        (this.pic.draggable = !1),
        (this.name = M(C("div", "mtt-ten"), { x: 18, y: 12 })),
        this.xem.append(this.pic, this.name),
        i({ x: ht + 330, y: V + 340, w: 545, h: 236, vao: b5 }),
        (this.faces = []),
        (this.changes = []));
      for (let b6 = 1; b6 <= 4; b6++) {
        let b7 = ht + xs + (b6 - 1) * vs,
          b8 = r({
            chu: aT(a1[b6 - 1]),
            kieu: "nho",
            x: b7,
            y: V + 356,
            w: 120,
            h: 40,
            vao: b5,
            onBam: () => b3.show(b6),
          });
        (b8.classList.add("mtt-namebtn"), (b8.dataset.n = String(b6)));
        let b9 = new aW("mtc-face-o", b2.items),
          ba = M(C("div", "mtc-face"), { x: b7 + 30, y: V + 418 });
        (ba.append(b9.root), b5.append(ba), this.faces.push(b9));
        let bb = r({
          chu: aT(a2[b6 - 1]),
          kieu: "nho-vang",
          x: b7,
          y: V + 500,
          w: 120,
          h: 40,
          vao: b5,
          onBam: () => b3.change(b6),
        });
        (bb.classList.add("mtt-change"),
          (bb.dataset.n = String(b6)),
          bb.datTat(!0),
          this.changes.push(bb));
      }
      (this.drawAvatar(), this.drawInfo());
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["toggle"](b1) {
      if (this.visible) {
        this.win.dong();
        return;
      }
      (this.win.hien(), this.deps.sound && this.deps.sound(!0), this.core.setList(b1, !0));
    }
    ["setList"](b1) {
      this.core.setList(b1, this.visible);
    }
    ["close"]() {
      this.win.dong();
    }
    ["closed"]() {
      (this.core.reset(), this.deps.sound && this.deps.sound(!1));
    }
    ["refresh"]() {
      this.visible && this.drawInfo();
    }
    ["veDong"](b1, b2) {
      (b2.classList.add("mtt-dong"), (b2.dataset.id = String(b1.id)));
      let b3 = aR[b1.quality] || p.TRANG,
        b4 = C("div", "mtt-rten", b1.name),
        b5 = C("div", "mtt-rlv", String(b1.grade));
      ((b4.style.color = b3), (b5.style.color = b3), b2.append(b4, b5));
    }
    ["drawList"]() {
      let b1 = this.core;
      (this.ds.datDs(b1.mounts, !0),
        this.ds.datChon(b1.mounts.findIndex((b2) => b2.id === b1.selected)));
    }
    ["drawInfo"]() {
      (this.core.slots().forEach((b1, b2) => {
        (this.faces[b2].set(b1.item, b1.have, !1), this.changes[b2].datTat(!b1.ok));
      }),
        L(this.guide, a5(this.core.info)));
    }
    ["drawAvatar"]() {
      let b1 = this.core.view;
      (L(this.name, a3(b1)), (this.pic.src = a4(b1)));
    }
  },
  ys = 107,
  Ts = 3,
  ws = 500,
  Wi = 9,
  Qi = [
    [ag, "#品 级", 376, 206, 416, 80],
    [aj, "#悟 性", 771, 206, 811, 80],
    [G, "#攻击潜力", 376, 248, 416, 80],
    [am, "#防御潜力", 376, 290, 416, 80],
    [an, "#轻身潜力", 376, 332, 416, 80],
    [ao, "#健体潜力", 376, 374, 416, 80],
  ],
  ks = {
    [G]: { tieu: "#提升攻击潜力", tip: "EnergyAccatkCanvas#提升提示" },
    [am]: { tieu: "#提升防御潜力", tip: "EnergyRecoveryCanvas#提升提示" },
    [an]: { tieu: "#提升轻身潜力", tip: "EnergyLightCanvas#提升提示" },
    [ao]: { tieu: "#提升健体潜力", tip: "EnergyHealthCanvas#提升提示" },
  };
function ut(b1) {
  return b1
    .replace(/<\/?textformat[^>]*>/g, "")
    .split(/<br>|\n/)
    .map((b2) => b2.replace(/<[^>]+>/g, "").trim())
    .filter(Boolean);
}
function bt(b1) {
  let b2 = b1.search(/[:：]/);
  return b2 < 0 ? [b1, ""] : [b1.slice(0, b2).trim(), b1.slice(b2 + 1).trim()];
}
var Ft = class {
    constructor(b1, b2, b3) {
      ((this.feed = b1),
        (this.deps = b1.deps),
        (this.p = b2),
        (this.nen = b3),
        (this.tab = 0),
        (this.luck = 0),
        (this.money = 0),
        (this.rate = 0),
        (this.lastClick = 0),
        (this.enough = !1),
        (this.skillsBefore = []),
        (this.god = !1),
        this.dungTong(),
        this.dungQ(),
        this.dungN(),
        this.dungS(),
        this.dungDuoi(),
        this.veTong());
    }
    ["dungTong"]() {
      let b1 = (this.gTong = A(this.p));
      (y(b1, "nen-tt-2", 356, 426, 790, 253),
        m(b1, aT("#请选择要强化的属性"), "mtc-giua", 672, 426, 158),
        ut(aT("EnergyCanvas#属性性强化功能", [""]))
          .slice(1, 7)
          .forEach((b2, b3) => {
            let [b4, ...b5] = b2.split(":");
            (m(b1, b4.trim(), "mtc-ngoc", 526, 467.5 + 36 * b3, 88),
              m(b1, b5.join(":").trim(), "mtc-cat", 619, 467.5 + 36 * b3, 357));
          }));
    }
    ["dungQ"]() {
      let b1 = (this.gQ = A(this.p, !0));
      this.qNen = y(b1, "tt-q", 356, 426, 790, 263);
      let [, , b2] = ut(aT("EnergyQualityCanvas#提升品质提示", ["", ""]));
      this.qTieu = m(b1, b2 || "", "mtc-giua", 707, 426, 338);
      let b3 = (b6, b7) => {
          let b8 = m(b1, b6, "mtc-ngoc mtc-giua", b7, 438, 78, 54);
          return ((b8.style.whiteSpace = "normal"), (b8.style.lineHeight = "27px"), b8);
        },
        [b4, b5] = ut(aT("EnergyQualityCanvas#提升品质提示", ["", ""])).map((b6) => bt(b6)[0]);
      (b3(b4 || "", 381.5),
        b3(b5 || "", 522.5),
        (this.qHienTai = m(b1, "", "mtc-giua mtc-mong", 371, 502, 97.5)),
        (this.qSau = m(b1, "", "mtc-giua mtc-mong", 513.5, 502, 97.5)),
        (this.qHien = []),
        (this.qKhoang = []));
      for (let b6 = 0; b6 < 4; b6++) {
        let b7 = (b6 % 2) * 117,
          b8 = 466 + 33 * Math.floor(b6 / 2);
        (this.qHien.push(m(b1, "", "", 636 + b7, b8, 113)),
          this.qKhoang.push(m(b1, "", "", 896 + b7, b8, 113)));
      }
    }
    ["dungN"]() {
      let b1 = (this.gN = A(this.p, !0));
      (y(b1, "tt-n", 356, 426, 790, 113),
        (this.nTieu = m(b1, "", "mtc-giua", 568, 426, 366)),
        m(b1, aT("#当前悟性"), "mtc-ngoc", 578, 466, 120),
        (this.nToiDaNhan = m(b1, "", "mtc-cam", 578, 499, 120)),
        (this.nHienTai = m(b1, "", "mtc-so mtc-giua", 703, 468.5, 222)),
        (this.nToiDa = m(b1, "", "mtc-so mtc-giua mtc-cam", 703, 501.5, 222)));
    }
    ["dungS"]() {
      let b1 = (this.gS = A(this.p, !0));
      (y(b1, "tt-s", 356, 426, 790, 113),
        (this.sTrai = m(b1, "", "mtc-giua", 441, 430, 235)),
        m(b1, aT("#提升效果预览"), "mtc-giua", 836, 430, 215),
        (this.sTraiNhan = [
          m(b1, "", "mtc-ngoc", 385, 468, 120),
          m(b1, "", "mtc-cam", 567.5, 468, 125),
        ]),
        (this.sTraiSo = [
          m(b1, "", "mtc-so mtc-giua", 510, 470.5, 50),
          m(b1, "", "mtc-so mtc-giua mtc-cam", 692.5, 470.5, 50),
        ]),
        (this.sPhaiNhan = [
          m(b1, "", "mtc-ngoc", 770, 468, 120),
          m(b1, "", "mtc-cam", 952.5, 468, 125),
        ]),
        (this.sPhaiSo = [
          m(b1, "", "mtc-so mtc-giua", 895, 470.5, 50),
          m(b1, "", "mtc-so mtc-giua mtc-cam", 1077.5, 470.5, 50),
        ]),
        (this.sPhaiNhan2 = [
          m(b1, "", "mtc-ngoc", 770, 499, 120),
          m(b1, "", "mtc-cam", 952.5, 499, 125),
        ]),
        (this.sPhaiSo2 = [
          m(b1, "", "mtc-so mtc-giua", 895, 501.5, 50),
          m(b1, "", "mtc-so mtc-giua mtc-cam", 1077.5, 501.5, 50),
        ]),
        (this.sGhiTrai = m(b1, "", "mtc-xanh mtc-giua", 429, 506, 260)),
        (this.sGhiPhai = m(
          b1,
          aT("#坐骑等级越高，则加成的效果将会越发明显"),
          "mtc-xanh mtc-giua",
          795,
          506,
          299,
        )));
    }
    ["dungDuoi"]() {
      let b1 = (this.gDuoi = A(this.p, !0));
      ((this.itemTen = m(b1, "", "mtc-nhan mtc-giua mtc-cat", 0, 568, 82)),
        (this.item = this.feed.face(b1, 0, 595)),
        (this.luckTen = m(b1, "", "mtc-nhan mtc-giua mtc-cat", 473, 568, 86)),
        (this.luckFace = this.feed.face(b1, 486, 595)),
        (this.rateNhan = m(b1, aT("#本次操作成功几率"), "mtc-ngoc", 588, 0, 114)),
        (this.rateBar = w({ x: 704, y: 0, w: 204, h: 8, vao: b1 })),
        (this.moneyNhan = m(b1, aT("#本次操作消耗铜钱"), "mtc-ngoc", 588, 0, 114)),
        (this.moneyBox = t({ x: 704, y: 0, w: 204, h: 30, chu: "0", giua: !0, vao: b1 })),
        (this.luckNhan = m(b1, "", "mtc-ngoc", 588, 640, 114)),
        (this.luckSo = u({
          x: 707,
          y: 634,
          w: 91,
          khe: 10,
          min: 0,
          max: Wi,
          giaTri: 0,
          vao: b1,
          onDoi: (b2) => this.doiLuck(b2),
        })),
        (this.nutNang = r({
          chu: aT("#开始提升"),
          kieu: "vang",
          x: 939,
          y: 581,
          w: 200,
          h: 65,
          vao: b1,
          onBam: () => this.nangCap(),
        })),
        (this.nutGod = r({
          chu: "TCD Thần",
          kieu: "to",
          x: 939,
          y: 616,
          w: 200,
          h: 65,
          vao: b1,
          onBam: () => this.dungGod(),
        })));
    }
    ["datNen"](b1) {
      this.nen.className = "mtc-i mtc-i-" + b1;
    }
    ["veTong"]() {
      ((this.tab = 0), this.datNen("nen-tt"));
      for (let b1 of [this.gQ, this.gN, this.gS, this.gDuoi]) b1.classList.add("hidden");
      (this.gTong.classList.remove("hidden"), (this.ticks || []).forEach((b2) => b2.datBat(!1)));
    }
    ["chon"](b1) {
      let b2 = this.deps.mount();
      !b2 ||
        !Qi.some((b3) => b3[0] === b1) ||
        (this.ticks.forEach((b3, b4) => b3.datBat(Qi[b4][0] === b1)),
        b1 !== this.tab && ((this.luck = 0), this.luckSo.datGiaTri(0)),
        (this.tab = b1),
        (this.feed.planeType = b1),
        this.deps.show(b2.id, b1));
    }
    ["gan"](b1) {
      this.ticks = b1;
    }
    ["hienTrang"](b1) {
      let b2 = this.deps.mount();
      if (!b2) return;
      let b3 = this.deps.features();
      this.god = !!(b3 && b3.get(ys));
      let b4 = this.deps.items();
      this.skillsBefore = b2.skills.slice();
      let b5 = b1.tab === G || b1.tab === am || b1.tab === an || b1.tab === ao;
      this.gTong.classList.add("hidden");
      for (let b6 of [this.gQ, this.gN, this.gS]) b6.classList.add("hidden");
      (b1.tab === ag ? this.veQ(b2, b1) : b1.tab === aj ? this.veN(b2, b1) : this.veS(b2, b1),
        this.bocDuoi(b5, b1, b4));
    }
    ["veQ"](b1, b2) {
      (this.datNen(this.god ? "nen-tt-g" : "nen-tt"),
        (this.qNen.className = "mtc-i mtc-i-" + (this.god ? "tt-q-g" : "tt-q")),
        (this.qHienTai.textContent = aE(b1.quality)),
        (this.qSau.textContent = aE(b2.nextQuality)),
        [aT("#攻击潜力"), aT("#防御潜力"), aT("#轻身潜力"), aT("#健体潜力")].forEach((b3, b4) => {
          (L(
            this.qHien[b4],
            "<font color='" +
              p.NGOC +
              "\x27>" +
              b3 +
              "</font> <font color='" +
              p.VANG +
              "\x27>" +
              b1.pots[b4].now +
              "</font>",
          ),
            L(
              this.qKhoang[b4],
              "<font color='" +
                p.NGOC +
                "\x27>" +
                b3 +
                "</font> <font color='" +
                p.XANH +
                "\x27>" +
                b2.ranges[b4][0] +
                "-" +
                b2.ranges[b4][1] +
                "</font>",
            ),
            H(this.qHien[b4], { w: 113, h: 27, base: 16, min: 11 }),
            H(this.qKhoang[b4], { w: 113, h: 27, base: 16, min: 11 }));
        }),
        this.gQ.classList.remove("hidden"));
    }
    ["veN"](b1, b2) {
      this.datNen("nen-tt-n");
      let b3 = ut(aT("EnergySavvyCanvas#提升提示", [b1.savvy, b2.savvyMax]));
      ((this.nTieu.textContent = b3[2] || ""),
        (this.nToiDaNhan.textContent = bt(b3[1] || "")[0]),
        (this.nHienTai.textContent = String(b1.savvy)),
        (this.nToiDa.textContent = String(b2.savvyMax)),
        this.gN.classList.remove("hidden"));
    }
    ["veS"](b1, b2) {
      this.datNen("nen-tt-s");
      let b3 = ks[b2.tab],
        b4 = { [G]: 0, [am]: 1, [an]: 2, [ao]: 3 }[b2.tab],
        b5 = ut(aT(b3.tip, [b1.pots[b4].now, b1.pots[b4].max]));
      this.sTrai.textContent = aT(b3.tieu);
      let [b6, b7] = bt(b5[0] || ""),
        [b8, b9] = bt(b5[1] || ""),
        ba = (be, bf, bg, bh, bj, bk) => {
          ((be[0].textContent = bg),
            (be[1].textContent = bh),
            (bf[0].textContent = bj),
            (bf[1].textContent = bk));
          for (let bl of be) H(bl, { w: 125, h: 27, base: 18, min: 12 });
        };
      (ba(this.sTraiNhan, this.sTraiSo, b6, b8, b7, b9), (this.sGhiTrai.textContent = b5[2] || ""));
      let bb = aT("#提升到最大后加成"),
        bc,
        bd = ["", "", "", ""];
      if (b2.tab === G || b2.tab === am) {
        let be =
            b2.tab === G
              ? "EnergyAccatkCanvas#设置坐骑当前潜力加成值"
              : "EnergyRecoveryCanvas#设置坐骑当前潜力加成值",
          [bf, bg] = ut(aT(be, [b1.adds[b2.tab === G ? 3 : 4], b2.top])).map(bt);
        bc = [bf[0], bf[1], bg[0], bg[1]];
      } else
        b2.tab === an
          ? (bc = [aT("#闪避"), b1.adds[6], bb, b2.top])
          : ((bc = [aT("#生命"), b1.adds[0], bb, b2.topHp]),
            (bd = [aT("#内力"), b1.adds[1], bb, b2.topMp]));
      (ba(this.sPhaiNhan, this.sPhaiSo, bc[0], bc[2], bc[1], bc[3]),
        ba(this.sPhaiNhan2, this.sPhaiSo2, bd[0], bd[2], bd[1], bd[3]),
        this.gS.classList.remove("hidden"));
    }
    ["bocDuoi"](b1, b2, b3) {
      let b4 = this.gDuoi,
        b5 = (bb) => {
          let bc = b3 && typeof b3.def == "function" ? b3.def(bb) : null;
          return bc ? bc.name : "";
        },
        b6 = (bb, bc, bd) => M(bb, { x: bc, y: bd }),
        b7 = b1 ? 371 : 421.5;
      (b6(this.itemTen, b7, 568), b6(this.item.root.parentElement, b7 + 11, 595));
      let b8 = b1 ? 552.5 : 574.5;
      (M(this.rateNhan, { x: 588, y: b8 }),
        M(this.rateBar.el, { x: 704, y: b8 + 9.5 }),
        M(this.moneyNhan, { x: 588, y: b8 + 42 }),
        M(this.moneyBox.el, { x: 704, y: b8 + 40.5 }),
        this.luckTen.classList.toggle("hidden", !b1),
        this.luckFace.root.parentElement.classList.toggle("hidden", !b1),
        this.luckNhan.classList.toggle("hidden", !b1),
        this.luckSo.el.classList.toggle("hidden", !b1));
      let b9 = b3 && b3.store ? b3.store.countOf(aw.Lucky) : 0;
      (b1
        ? ((this.luckTen.textContent = b5(aw.Lucky)),
          (this.luckNhan.textContent = b5(aw.Lucky)),
          this.luckFace.set(aw.Lucky, 0, b9 === 0),
          this.luckSo.datMax(Math.min(Wi, b9)),
          this.luck > b9 &&
            ((this.luck = Math.min(this.luck, b9)), this.luckSo.datGiaTri(this.luck)))
        : (this.luck = 0),
        (this.itemTen.textContent = b5(b2.material) || aT("#资质丹") || "Tư Chất Đơn"));
      let ba = b3 && b3.store ? b3.store.countOf(b2.material) : 0;
      ((this.enough = ba >= b2.count),
        this.item.set(b2.material, b2.count, !this.enough),
        (this.money = b2.copper),
        (this.rate = (b2.rate / ay) * 100),
        this.moneyBox.datChu(this.money),
        this.veTiLe(),
        this.nutNang.datTat(!this.enough),
        M(this.nutNang, { x: 939, y: this.god ? 547 : 581, w: 200, h: 65 }),
        this.nutGod.classList.toggle("hidden", !this.god),
        b4.classList.remove("hidden"));
    }
    ["veTiLe"]() {
      this.rateBar.datGiaTri(
        Math.min(100, Math.round((this.rate + this.luck * Ts) * 100) / 100),
        100,
      );
    }
    ["doiLuck"](b1) {
      ((this.luck = b1), this.veTiLe());
    }
    ["nangCap"]() {
      let b1 = Date.now();
      if (b1 - this.lastClick < ws) return;
      this.lastClick = b1;
      let b2 = this.deps.mount();
      b2 &&
        this.tab > 0 &&
        ((this.skillsBefore = b2.skills.slice()),
        this.deps.begin(b2.id, this.tab, this.tab >= G ? this.luck : 0));
    }
    ["dungGod"]() {
      let b1 = this.deps.mount(),
        b2 = this.tab;
      b1 &&
        b2 >= ag &&
        b2 <= ao &&
        ((this.skillsBefore = b1.skills.slice()),
        this.deps.dialogs.shenQiZiZhi(() => this.deps.beginGodApt(b1.id, b2)));
    }
    ["kyNangMoi"](b1) {
      let b2 = new Set(this.skillsBefore);
      return b1 ? b1.skills.filter((b3) => !b2.has(b3) && aS(b3)) : [];
    }
    ["ketQua"](b1, b2, b3, b4) {
      let b5 = b3 !== 1 || /thất bại/i.test(b4),
        b6 = b5 && b3 === 0 && /tối đa/i.test(b4);
      if (b2 === aj && !b5) {
        setTimeout(() => {
          let b7 = this.deps.mount(),
            b8 = this.kyNangMoi(b7);
          b7 && b8.length > 0 ? Cs(b1, b4, this.skillsBefore, b7.skills) : Ct(b1, b4, !0);
        }, 350);
        return;
      }
      Ct(b1, b4, b6 ? null : !b5);
    }
  },
  St = null,
  Yi = 0;
function Cs(b1, b2, b3, b4) {
  (St && St.remove(), clearTimeout(Yi));
  let b5 = M(C("div", "mtc-an"), { x: 354, y: 150, w: 571, h: 411 });
  ((b5.dataset.stack = "none"), y(b5, "kq-nt", 0, 0, 571, 411));
  let b6 = m(b5, b2, "mtc-xanh mtc-giua", 28, 20, 515, 54);
  ((b6.style.whiteSpace = "normal"),
    m(b5, "Kỹ năng thú cưỡi ban đầu", "mtc-giua mtc-pill", 202, 104, 166),
    m(b5, "Kỹ năng thú cưỡi mới", "mtc-giua mtc-pill", 216, 284, 138));
  let b7 = (b8, b9) => {
    for (let ba = 0; ba < 8; ba++) {
      let bb = M(C("div", "mtc-ky"), { x: 31.5 + 64.3 * ba, y: b9 });
      S(bb, 60, 60, { t: 4, b: 4, l: 5, r: 5 });
      let bc = b8[ba] ? aS(b8[ba]) : null,
        bd = C("div", "mtc-ky-icon"),
        be = bc ? _(bc.icon) : "";
      (be &&
        ((bd.style.backgroundImage = 'url("' + be + "\x22)"),
        (bb.dataset.vlTap = "1"),
        bb.addEventListener("click", (bf) => {
          (bf.stopPropagation(),
            b(
              bb,
              "<font color='" +
                p.VANG +
                "\x27>" +
                bc.name +
                "</font><br><font color='" +
                p.TRANG +
                "\x27>" +
                bc.desc +
                "</font>",
              330,
            ));
        })),
        bb.append(bd),
        b5.append(bb));
    }
  };
  (b7(b3, 141),
    b7(b4, 321.5),
    (b5.dataset.vlTap = "1"),
    b5.addEventListener("click", () => {
      b5.remove();
    }),
    b1.append(b5),
    (St = b5),
    (Yi = setTimeout(() => {
      (b5.remove(), St === b5 && (St = null));
    }, 6000)));
}
var zi = 51.1,
  ji = 10,
  bs = 10,
  Zi = { cx: 621, cy: 238, boxW: 300, boxH: 130 },
  Ji = { cx: 621, cy: 254, boxW: 420, boxH: 150 },
  Ss = [3, 6, 4, 5, 7],
  Ls = [0, 1, 2, 8],
  Ns = [
    "#与坐骑的健体潜力相关，潜力越高则加成越多",
    "#与坐骑的健体潜力相关，潜力越高则加成越多",
    "#与坐骑的健体潜力相关，潜力越高则加成越多",
    "#与坐骑的攻击潜力相关，潜力越高则加成越多",
    "#与坐骑的防御潜力相关，潜力越高则加成越多",
    "#与坐骑的轻身潜力相关，潜力越高则加成越多",
    "#与坐骑的轻身潜力相关，潜力越高则加成越多",
    "#坐骑品阶越高则增加攻击速度越多",
    "#坐骑品阶越高则增加移动速度越多",
  ],
  is = [
    ["#攻击潜力", "attack", "#攻击潜力越高则每次坐骑升级后给主人带来的攻击加成也会越高"],
    ["#防御潜力", "defence", "#防御潜力越高则每次坐骑升级后给主人带来的防御加成也会越高"],
    ["#轻身潜力", "light", "#轻身潜力越高则每次坐骑升级后给主人带来的闪避，爆击加成也会越高"],
    [
      "#健体潜力",
      "health",
      "#健体潜力越高则每次坐骑升级后给主人带来的生命，内力，体力加成也会越高",
    ],
  ],
  Ds = 500,
  $s = 105,
  As = { quality: ag, savvy: aj, attack: G, defence: am, light: an, health: ao },
  Es = 147,
  ts = ["", "", "#1e90ff", "#00ff00", "#9933fa", "#ff9912", "#ff9912"],
  ss = new WeakMap();
function hi(b1, b2, b3, b4) {
  let b5 = w({ x: b2, y: b3, w: b4, h: 8, chu: "khong", vao: b1 });
  b5.el.style.pointerEvents = "none";
  let b6 = b5.el.querySelector(".mk-thanh-chu");
  return {
    el: b5.el,
    dat(b7, b8, b9 = 0) {
      b5.datGiaTri(Math.min(b7, b8), b8);
      let ba = b9 > 0 ? "+" + b9 : "";
      b6 && (b6.textContent = b7 + ba + "/" + b8 + ba);
    },
  };
}
var ci = class {
    constructor(b1, b2) {
      ((this.deps = b2),
        (this.mounts = []),
        (this.maxSlot = 0),
        (this.rideId = 0),
        (this.fightId = 0),
        (this.selected = 0),
        (this.info = null),
        (this.more = null),
        (this.avatarSeq = 0),
        (this.left = "intro"));
      let b3 = f({
        tieuDe: aT("#我的坐骑"),
        x: 110,
        y: 33,
        w: 1070,
        h: 678,
        tieuDeW: 385,
        ten: "mtc-frame",
        onDong: () => b2.onClose(),
      });
      ((this.win = b3), (this.root = b3.el), ss.set(this.root, this));
      let b4 = b3.el,
        b5 = (this.chinh = A(b4));
      ((this.nen = y(b5, "nen", 125, 64, 1031, 625)),
        (this.nenCs = y(b5, "nen-cs", 125, 64, 1031, 625)),
        this.nenCs.classList.add("hidden"),
        (this.trang = A(b4)),
        y(b5, "khung-thu", 356, 167, 530, 174),
        (this.avatar = C("div", "mtc-avatar")),
        b5.append(this.avatar),
        (this.ten = D(b5, "?", 431, 125, 380)),
        (this.cap = m(b5, "", "mtc-giua", 781, 128, 94)),
        (this.gear = new ax({
          layout: nt,
          items: b2.items || (() => null),
          onUnequip: b2.readOnly
            ? void 0
            : (bf) => {
                this.selected > 0 && b2.onUnequip && b2.onUnequip(this.selected, bf);
              },
          onEquip: b2.readOnly
            ? void 0
            : (bf) => {
                this.selected > 0 && b2.onEquip && b2.onEquip(this.selected, bf);
              },
        })),
        this.gear.root.classList.add("mtc-gear"),
        M(this.gear.root, { x: 366, y: 177 }),
        b5.append(this.gear.root),
        (this.mh = y(b5, "thanh-mh", 509, 309, 223.5, 22.6)),
        this.mh.classList.add("mtc-mh"),
        (this.mhDay = M(C("div", "mtc-mh-day"), { x: 528, y: 316, w: 0 })),
        b5.append(this.mhDay),
        (this.mh.dataset.vlTap = "1"),
        this.mh.addEventListener("click", () => this.giaiMongHuyen(this.mh)),
        R(this.mh, () => this.giaiMongHuyen(this.mh)),
        S(this.mh, 223.5, 22.6, { t: 60, b: 0 }));
      let b6 = m(b5, aT("#悟 性"), "mtc-nhan mtc-bam", 366, 351, 60);
      ((b6.dataset.vlTap = "1"),
        b6.addEventListener("click", () => this.strengthen("savvy")),
        R(b6, () => b(b6, aT("#悟性值（1-100之间）越高，则坐骑升级时领悟新技能的几率越大"))),
        S(b6, 60, 27, { t: 19.4, b: 0, l: 9, r: 15 }));
      let b7 = m(b5, aT("#身 价"), "mtc-nhan mtc-bam", 683, 351, 40);
      ((b7.dataset.vlTap = "1"),
        b7.addEventListener("click", () =>
          b(b7, aT("#衡量坐骑优劣的综合评价值（与潜力值/悟性/技能数量有关）")),
        ),
        R(b7, () => b(b7, aT("#衡量坐骑优劣的综合评价值（与潜力值/悟性/技能数量有关）"))),
        S(b7, 40, 27, { t: 19.4, b: 0, l: 30, r: 40 }),
        (this.ngo = m(b5, "", "mtc-so mtc-giua", 443, 355, 140)),
        (this.gia = m(b5, "", "mtc-so mtc-giua", 726, 355, 140)));
      let b8 = (bf, bg, bh) =>
        r({
          chu: bg,
          kieu: "nho",
          x: bf,
          y: 396,
          w: 170,
          h: 40,
          khe: { x: 10 },
          onBam: bh,
          vao: b5,
        });
      ((this.rideBtn = b8(356, aT("#骑 乘"), () => {
        this.info && this.info.status === au ? b2.onBreak(this.selected) : b2.onRide(this.selected);
      })),
        (this.showBtn = b8(536, aT("#出 战"), () =>
          b2.onFight(this.selected, !(this.info && this.info.status === av)),
        )),
        (this.releaseBtn = b8(716, aT("#遣 散"), () => b2.onRelease(this.selected))),
        (this.moveBtn = b8(0, "Chuyển exp", () => b2.onMoveExp && b2.onMoveExp(this.selected))),
        this.moveBtn.classList.add("hidden"),
        R(this.moveBtn, () =>
          b(
            this.moveBtn,
            "<font color='" +
              p.TRANG +
              "'>Chuyển exp con thú có hạn đã nhận sang một thú cưỡi thường</font>",
          ),
        ),
        (this.aohoaBtn = b8(0, "Ảo hoá", () => b2.onAohoa && b2.onAohoa())),
        this.aohoaBtn.classList.add("hidden"),
        R(this.aohoaBtn, () =>
          b(
            this.aohoaBtn,
            "<font color='" + p.TRANG + "'>Mở bảng ảo hoá thú cưỡi / thú chiến</font>",
          ),
        ),
        (this.hanDong = m(b5, "", "mtc-han mtc-giua", 356, Es, 530)),
        this.xepNut());
      for (let [bf, bg] of [
        [this.rideBtn, "#骑上该坐骑（骑上之后将会得到该坐骑带来的属性加成）"],
        [this.showBtn, "#令该坐骑出战（出战后的坐骑将会与您并肩战斗）"],
        [this.releaseBtn, "#遣散后，该坐骑将会消失，空出一个槽位"],
      ])
        R(bf, () => b(bf, aT(bg)));
      let b9 = (this.hq = A(b5));
      (y(b9, "hq-1", 356, 446, 260, 153),
        y(b9, "hq-2", 625, 446, 260, 153),
        m(b9, "Hiệu quả thú cưỡi", "mtc-ngoc mtc-giua", 356, 446, 260),
        m(b9, "Hiệu quả thú chiến", "mtc-ngoc mtc-giua", 625, 446, 260),
        (this.hq1 = m(b9, "", "mtc-slab mtc-deu", 366, 474, 240, 125)),
        (this.hq2 = m(b9, "", "mtc-slab mtc-deu", 635, 474, 240, 125)));
      let ba = (this.cs = A(b5, !0)),
        bb = Tt();
      ((this.csGiaTri = []), (this.csMong = []), (this.csThanh = []), (this.csCho = []));
      let bc = (bh, bj, bk, bl, bm, bn) => {
        let bo = m(ba, bb[bh] || "", "mtc-ngoc mtc-bam", bj, bk, 90);
        ((bo.dataset.vlTap = "1"),
          bo.addEventListener("click", () => b(bo, aT(Ns[bh]))),
          S(bo, 90, 27, { t: 1.5, b: 1.5, r: 20 }),
          (this.csGiaTri[bh] = m(ba, "0", "mtc-so mtc-giua", bl, bm, 91)),
          (this.csMong[bh] = m(ba, "+0", "mtc-so mtc-giua mtc-xanh mtc-bam", bl + 96, bm, 49)),
          (this.csMong[bh].dataset.vlTap = "1"),
          this.csMong[bh].addEventListener("click", (bp) =>
            b(bp.currentTarget, aT("Ride#绿色属性描述")),
          ),
          S(this.csMong[bh], 49, 27, { t: 1.5, b: 1.5, l: 20, r: 6 }),
          (this.csThanh[bh] = m(ba, "", "mtc-so mtc-giua mtc-do", bl + 96, bm, 49)),
          (this.csThanh[bh].style.display = "none"),
          (this.csCho[bh] = { vx: bl, x0: bj + (bn > 700 ? 65 : 75), het: bn }));
      };
      (Ss.forEach((bh, bj) => bc(bh, 366, 447.8 + 30.6 * bj, 461, 450.3 + 30.6 * bj, 612)),
        Ls.forEach((bh, bj) => bc(bh, 636, 446.9 + 30.2 * bj, 731, 449.4 + 30.2 * bj, 880)),
        (this.kyNang = []));
      for (let bh = 0; bh < 8; bh++) {
        let bj = M(C("div", "mtc-ky"), { x: 365.7 + 64.3 * bh, y: 611 }),
          bk = C("div", "mtc-ky-icon");
        (bj.append(bk),
          (bj.dataset.vlTap = "1"),
          bj.addEventListener("click", () => this.giaiKyNang(bj, bh)),
          R(bj, () => this.giaiKyNang(bj, bh)),
          S(bj, 60, 60, { t: 8, b: 18, l: 5, r: 5 }),
          b5.append(bj),
          this.kyNang.push({ o: bj, icon: bk }));
      }
      let bd = m(b5, aT("#经　验"), "mtc-giua mtc-bam", 906, 172, 230);
      ((bd.dataset.vlTap = "1"),
        bd.addEventListener("click", () =>
          b(
            bd,
            "<font color='" +
              p.TRANG +
              "\x27>" +
              aT("#达到升级所需的经验时，坐骑将会自动提升等级") +
              "</font><br><font color='" +
              p.XANH +
              "\x27>" +
              aT("#在与主人共同打怪战斗的过程中将会获得经验") +
              "</font>",
          ),
        ),
        R(bd, () =>
          b(
            bd,
            "<font color='" +
              p.TRANG +
              "\x27>" +
              aT("#达到升级所需的经验时，坐骑将会自动提升等级") +
              "</font><br><font color='" +
              p.XANH +
              "\x27>" +
              aT("#在与主人共同打怪战斗的过程中将会获得经验") +
              "</font>",
          ),
        ),
        S(bd, 230, 27, { t: 40, b: 5 }),
        m(b5, aT("#出战潜力"), "mtc-giua", 906, 242, 230),
        m(b5, "Trưởng thành", "mtc-giua", 906, 315, 230),
        (this.expBar = hi(b5, 906, 204.5, 230)),
        (this.fightBar = hi(b5, 906, 274.5, 230)),
        (this.tong = m(b5, "", "mtc-so mtc-giua", 916, 351, 210)),
        (this.potBars = is.map(([bl, bm, bn], bo) => {
          let bp = 409 + 70 * bo,
            bq = m(b5, aT(bl), "mtc-giua mtc-bam", 906, bp, 230);
          return (
            (bq.dataset.vlTap = "1"),
            bq.addEventListener("click", () => this.strengthen(bm)),
            S(bq, 230, 27, { t: 21.5, b: 21.5 }),
            R(bq, () =>
              b(
                bq,
                "<font color='" +
                  p.TRANG +
                  "\x27>" +
                  aT(bn) +
                  "</font><br><font color='" +
                  p.XANH +
                  "\x27>" +
                  aT("#（可通过驯养功能提升本项资质）") +
                  "</font>",
              ),
            ),
            hi(b5, 906, bp + 32.5, 230)
          );
        })));
      let be = A(b4);
      if (
        (y(be, "tab-trai", 125, 64, 212, 625),
        (this.dem = D(be, "", 125, 74, 212)),
        (this.ds = M(C("div", "mtc-ds"), { x: 136, y: 122, w: 190, h: zi * ji - 5 })),
        be.append(this.ds),
        (this.moRong = r({
          chu: "Mở rộng",
          kieu: "nho",
          x: 136,
          y: 632.9,
          w: 190,
          h: 46.1,
          khe: { y: 5 },
          onBam: () => this.onRow(-2),
          vao: be,
        })),
        this.moRong.classList.remove("mk-cham"),
        S(this.moRong, 190, 46.1, { t: 4.5, b: 19 }),
        (this.the = h({
          ds: [aT("RideFeedPanel#炼骨进阶"), aT("RideFeedPanel#属性强化"), aT("#通灵天赋")],
          x: 481.3,
          y: 64,
          kieu: "ngang",
          buoc: 175.5,
          chon: -1,
          vao: b4,
          onChon: (bl) => {
            this.feed && this.feed.chonThe(bl);
          },
        })),
        this.the.nodes.forEach((bl, bm) => {
          let bn = -1;
          (bl.addEventListener(
            "click",
            () => {
              bn = this.the.chon;
            },
            !0,
          ),
            bl.addEventListener("click", () => {
              this.feed && bn === bm && this.feed.dangThe === bm && this.feed.close();
            }));
        }),
        (this.feed = null),
        b2.readOnly)
      ) {
        for (let bl of [this.rideBtn, this.showBtn, this.releaseBtn, this.moveBtn, this.aohoaBtn])
          bl.classList.add("hidden");
        this.the.nodes.forEach((bm) => bm.classList.add("hidden"));
      }
      (this.setLeft("intro"), this.reset(), this.renderList());
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["open"]() {
      this.win.hien();
    }
    ["close"]() {
      this.win.dong();
    }
    ["timed"]() {
      return aC(this.mounts.find((b1) => b1.id === this.selected));
    }
    ["showTimed"](b1) {
      ((this.hanDong.textContent = b1 ? b1.text : ""),
        this.hanDong.classList.toggle("mtc-do", !!(b1 && b1.expired)));
      let b2 = !!b1 && !this.deps.readOnly;
      (this.moveBtn.classList.toggle("hidden", !b2),
        this.xepNut(),
        this.the.nodes.forEach((b3) => {
          b3.disabled = !!b1;
        }));
    }
    ["xepNut"]() {
      let b1 = [this.rideBtn, this.showBtn, this.releaseBtn, this.moveBtn, this.aohoaBtn].filter(
          (b5) => !b5.classList.contains("hidden"),
        ),
        b2 = b1.length >= 5,
        b3 = b2 ? 9.6 : 10,
        b4 = (530 - b3 * (b1.length - 1)) / b1.length;
      b1.forEach((b5, b6) => {
        (M(b5, { x: 356 + (b4 + b3) * b6, w: b4 }),
          U(b5, b4, 40, { x: b3 }),
          b5.classList.toggle("mtc-nut-hep", b2));
      });
    }
    ["setAohoa"](b1) {
      (this.aohoaBtn.classList.toggle("hidden", !b1 || !!this.deps.readOnly), this.xepNut());
    }
    ["strengthen"](b1) {
      this.selected > 0 && !this.deps.readOnly && !this.timed() && this.deps.onStrengthen(b1);
    }
    ["giaiMongHuyen"](b1) {
      let b2 = this.info,
        b3 = b2 && this.more && this.more.id === b2.id ? this.more : null;
      b(b1, ot(b2, b3), 653);
    }
    ["giaiKyNang"](b1, b2) {
      let b3 = this.info ? this.info.skills[b2] : 0,
        b4 = b3 ? aS(b3) : null;
      b4 &&
        b(
          b1,
          "<font color='" +
            p.VANG +
            "\x27>" +
            b4.name +
            "</font><br><font color='" +
            p.TRANG +
            "\x27>" +
            b4.desc +
            "</font>",
          330,
        );
    }
    ["setList"](b1, b2) {
      ((this.mounts = b1),
        (this.maxSlot = b2),
        this.selected > 0 &&
          !b1.some((b3) => b3.id === this.selected) &&
          ((this.selected = 0), (this.info = null)),
        this.renderList());
    }
    ["setRide"](b1) {
      ((this.rideId = b1), this.renderList());
    }
    ["setFight"](b1) {
      this.fightId !== b1 && ((this.fightId = b1), this.renderList());
    }
    ["renderList"]() {
      this.dem.dat(aT("#携带数量") + "\x20" + this.mounts.length + "/" + this.maxSlot);
      let b1 = this.ds,
        b2 = b1.scrollTop;
      b1.textContent = "";
      let b3 = 0,
        b4 = (b5, b6) => {
          let b7 = M(C("div", "mtc-dong " + b6), { x: 0, y: zi * b3 });
          return (
            b3++,
            b1.append(b7),
            b5 !== null &&
              (b7.classList.toggle("is-chon", this.selected === b5 && b5 !== 0),
              (b7.dataset.vlTap = "1"),
              b7.addEventListener("click", () => this.onRow(b5)),
              U(b7, 190, 46.1, { y: 5 })),
            b7
          );
        };
      for (let b5 of this.mounts) {
        let b6 = b4(b5.id, "mk-dong mk-dong--ds"),
          b7 = C("div", "mtc-o40 is-thu"),
          b8 = C("div", "mtc-icon"),
          b9 = _(b5.icon);
        (b9 && (b8.style.backgroundImage = 'url("' + b9 + "\x22)"), b7.append(b8));
        let ba = b5.id === this.rideId ? "qi" : b5.id === this.fightId ? "zhan" : "";
        ba && b7.append(C("div", "mtc-trang-thai zq-art-ride-state-" + ba));
        let bb = C("div", "mtc-t mtc-ten"),
          bc = C("span");
        (j(bc, b5.name, { w: 134, h: 26, tren: 3 }),
          ts[b5.quality] && (bc.style.color = ts[b5.quality]));
        let bd = C("span", "mtc-mong", b5.grade + "\x20" + aT("#级")),
          be = aD(b5);
        (be && bd.append("\x20", C("span", "mtc-han-tag " + be.tone, be.text)),
          bb.append(bc, bd),
          b6.append(b7, bb));
      }
      for (let bf = this.mounts.length; bf < this.maxSlot; bf++) {
        let bg = b4(-3 - bf, "mk-dong mk-dong--ds"),
          bh = C(
            "div",
            "mtc-t mtc-ten is-mot " + (this.selected === -3 - bf ? "" : "mtc-mo"),
            aT("Mount_MainCharRidePlaneMediator#空闲槽位"),
          );
        bg.append(C("div", "mtc-o40 is-trong"), bh);
      }
      for (let bj = Math.max(this.maxSlot, this.mounts.length); bj < ji; bj++) {
        let bk = b4(null, "mtc-i mtc-i-dong-khoa is-khoa");
        ((bk.style.width = "190px"), (bk.style.height = "46.1px"));
      }
      ((b1.scrollTop = b2),
        this.moRong.datTat(!(this.maxSlot > 0 && this.maxSlot < bs && !this.deps.readOnly)));
    }
    ["onRow"](b1) {
      if (
        (b1 !== -2 && this.feed && this.feed.dangThe >= 0 && this.feed.close(),
        b1 > 0
          ? this.setLeft(b1 === this.fightId ? "fight" : "adds")
          : (this.hideButtons(), this.setLeft("intro")),
        b1 === -2)
      ) {
        this.deps.onExtend();
        return;
      }
      this.pick(b1);
    }
    ["pick"](b1) {
      ((this.selected = b1),
        (this.info = null),
        (this.more = null),
        this.reset(),
        this.renderList(),
        this.deps.onSelect(b1));
    }
    ["select"](b1) {
      this.mounts.some((b2) => b2.id === b1) && this.pick(b1);
    }
    ["selectDefault"]() {
      let b1 = (b3) => b3 > 0 && this.mounts.some((b4) => b4.id === b3),
        b2 =
          [this.selected, this.rideId, this.fightId].find(b1) ||
          (this.mounts.length > 0 ? this.mounts[0].id : 0);
      b2 > 0 ? this.pick(b2) : (this.reset(), this.hideButtons());
    }
    ["setLeft"](b1) {
      this.left = b1;
      let b2 = b1 === "adds";
      (this.hq.classList.toggle("hidden", b2),
        this.cs.classList.toggle("hidden", !b2),
        this.nen.classList.toggle("hidden", b2),
        this.nenCs.classList.toggle("hidden", !b2));
      let [b3, b4] = aT("Ride#属性加成描述", [""]).split(/<br>\s*<br>/);
      (L(this.hq1, b3 || ""),
        L(this.hq2, b1 === "fight" ? aT("Ride#主被动技能描述", [p.XANH]) : b4 || ""));
    }
    ["hideButtons"]() {
      for (let b1 of [this.rideBtn, this.showBtn, this.releaseBtn]) b1.datTat(!0);
      (this.showTimed(null),
        this.the.nodes.forEach((b2) => {
          b2.disabled = !0;
        }));
    }
    ["swapButtons"](b1) {
      let b2 = b1 === au,
        b3 = b1 === av;
      (this.rideBtn.datChu(aT(b2 ? "#收 回" : "#骑 乘")),
        this.showBtn.datChu(aT(b3 ? "#隐 藏" : "#出 战")),
        this.rideBtn.datTat(b3),
        this.showBtn.datTat(b2),
        this.releaseBtn.datTat(b1 !== ar));
      let b4 = this.timed();
      (this.showTimed(b4),
        b4 &&
          (this.rideBtn.datTat(!(b2 || !b4.expired)),
          this.showBtn.datTat(!0),
          this.releaseBtn.datTat(!(b4.expired && b1 === ar)),
          this.moveBtn.datTat(b1 !== ar)));
    }
    ["reset"]() {
      (this.ten.dat("?"),
        (this.cap.textContent = ""),
        (this.ngo.textContent = ""),
        (this.gia.textContent = ""));
      for (let b1 of [this.expBar, this.fightBar, ...this.potBars]) b1.dat(0, 0);
      this.tong.textContent = "";
      for (let b2 = 0; b2 < 9; b2++)
        ((this.csGiaTri[b2].textContent = "0"), (this.csMong[b2].textContent = "+0"));
      this.setThanh(null);
      for (let b3 of this.kyNang) b3.icon.style.backgroundImage = "";
      (this.setDream(0), this.gear.set([]), this.avatarSeq++, aB(this.avatar, null, Zi));
    }
    ["setGear"](b1, b2) {
      b1 === this.selected && this.gear.set(b2);
    }
    ["setMore"](b1) {
      b1.id === this.selected && ((this.more = b1), this.gear.setInlay(b1.inlay));
    }
    ["setThanh"](b1) {
      let b2 = !!b1 && b1.superType > 0,
        b3 = b2
          ? [
              this.csGiaTri.map((b5) => b5.textContent),
              this.csMong.map((b5) => b5.textContent),
              this.csThanh.map((b5, b6) => "+" + (b1.supers[b6] || 0)),
            ]
          : null,
        b4 = new Map();
      this.csCho.forEach((b5, b6) => {
        let b7 = [this.csGiaTri[b6], this.csMong[b6], this.csThanh[b6]],
          b8 = b5.x0 + "|" + b5.het;
        b2 && !b4.has(b8) && b4.set(b8, aV(b3, b5.x0, b5.het - b5.x0));
        let b9 = b2 ? b4.get(b8) : null;
        (b7.forEach((ba, bb) => {
          (M(ba, b2 ? { x: b9[bb].x, w: b9[bb].w } : { x: b5.vx + 96 * bb, w: bb ? 49 : 91 }),
            ba.classList.toggle("mtc-so-nho", b2),
            (ba.style.fontSize = b2 ? b9[bb].size + "px" : ""));
        }),
          (b7[2].style.display = b2 ? "" : "none"),
          (b7[2].textContent = b2 ? b3[2][b6] : ""));
      });
    }
    ["setDream"](b1) {
      this.mhDay.style.width = (186 * Math.min(Math.max(b1, 0), 100)) / 100 + "px";
    }
    ["setInfo"](b1) {
      if (b1.id !== this.selected) return;
      ((this.info = b1),
        this.swapButtons(b1.status),
        this.ten.dat(b1.name),
        (this.cap.textContent = aT("#等 级") + "\x20" + b1.grade),
        (this.ngo.textContent = String(b1.savvy)),
        (this.gia.textContent = String(b1.cost)),
        this.expBar.dat(Math.min(Math.max(b1.expNow, 0), b1.expMax), b1.expMax),
        this.fightBar.dat(b1.fightNow, b1.fightMax));
      let b2 = 0,
        b3 = 0;
      (b1.pots.forEach((b5, b6) => {
        (this.potBars[b6].dat(b5.now, b5.max, b5.extra), (b2 += b5.now), (b3 += b5.extra));
      }),
        (this.tong.textContent =
          String(Math.max(0, Math.trunc(b2))) + (b3 > 0 ? "\x20+" + b3 : "")));
      for (let b5 = 0; b5 < 9; b5++)
        ((this.csGiaTri[b5].textContent = String(b1.adds[b5] != null ? b1.adds[b5] : 0)),
          (this.csMong[b5].textContent = "+" + (b1.dreams[b5] != null ? b1.dreams[b5] : 0)));
      (this.setThanh(b1),
        this.setDream(b1.dream),
        this.kyNang.forEach((b6, b7) => {
          let b8 = b1.skills[b7] ? aS(b1.skills[b7]) : null,
            b9 = b8 ? _(b8.icon) : "";
          b6.icon.style.backgroundImage = b9 ? 'url("' + b9 + "\x22)" : "";
        }));
      let b4 = ++this.avatarSeq;
      az(b1.avatar).then((b6) => {
        b4 === this.avatarSeq && aB(this.avatar, b6, Zi);
      });
    }
  },
  ri = class {
    constructor(b1, b2) {
      ((this.deps = b2),
        (this.ride = ss.get(b1)),
        (this.ride.feed = this),
        (this.root = C("div", "hidden")),
        (this.visible = !1),
        (this.planeType = null),
        (this.dangThe = -1),
        (this.luck = 0),
        (this.money = 0),
        (this.rate = 0),
        (this.warnNoCharm = !0),
        (this.lastClick = 0),
        (this.upgrade = null),
        (this.avatarSeq = 0));
      let b3 = this.ride.trang;
      ((this.lc = A(b3, !0)),
        (this.tt = A(b3, !0)),
        (this.tl = A(b3, !0)),
        this.dungLuyenCot(this.lc),
        this.dungThuocTinh(this.tt),
        this.dungThongLinh(this.tl));
    }
    ["dungLuyenCot"](b1) {
      (y(b1, "nen-lc", 125, 64, 1031, 625),
        (this.upTitle = m(b1, "", "mtc-cam mtc-mong mtc-giua mtc-cat", 366, 126, 770)),
        (this.upAvatar = C("div", "mtc-avatar")),
        b1.append(this.upAvatar),
        D(b1, aT("#进阶流程"), 896, 175, 250));
      let b2 = m(b1, "", "mtc-dong-nhieu", 911, 238, 230, 81);
      (L(b2, aT("GradeUpgradeCanvas#进阶流程内容")),
        m(b1, aT("GradeUpgradeCanvas#进阶提示"), "mtc-cat", 366, 371, 771));
      let [b3, b4] = aT("GradeUpgradeCanvas#进阶成功几率祝福值").split(/<br>/);
      (D(b1, (b3 || "").replace(/[:：]\s*$/, ""), 636, 410, 230),
        m(b1, b4 || "", "mtc-xanh mtc-mong mtc-giua", 548, 497, 407),
        r({
          chu: aT("#提示"),
          kieu: "nho",
          x: 1006,
          y: 406,
          w: 130,
          h: 40,
          onBam: () => this.deps.dialogs.feedTip(),
          vao: b1,
        }),
        (this.upBar = M(C("div", "mtc-day"), { x: 388, y: 465, w: 0 })),
        (this.upBarChu = M(C("div", "mtc-chu-thanh"), { x: 385, y: 462, w: 730 })),
        b1.append(this.upBar, this.upBarChu),
        (this.upItemTen = m(b1, "", "mtc-nhan mtc-giua mtc-cat", 356, 568, 106)),
        (this.upCharmTen = m(b1, "", "mtc-nhan mtc-giua mtc-cat", 466, 568, 109)),
        (this.upItem = this.face(b1, 379, 595)),
        (this.upCharm = this.face(b1, 490.5, 595)),
        m(b1, aT("#本次操作成功几率"), "mtc-ngoc", 588, 555.5, 114),
        (this.upRate = w({ x: 704, y: 565, w: 204, h: 8, vao: b1 })),
        m(b1, aT("#本次操作消耗铜钱"), "mtc-ngoc", 588, 597.5, 114),
        (this.upMoney = t({ x: 704, y: 596, w: 204, h: 30, chu: "0", giua: !0, vao: b1 })),
        (this.upCheck = wt(
          s({ chu: "", x: 588, y: 637, onDoi: (b5) => this.onLuck(b5 ? 1 : 0), vao: b1 }),
          { t: 5, b: 30, l: 28 },
        )),
        m(b1, aT("#本次操作使用进阶符"), "mtc-nhan", 623, 639.5, 260),
        (this.upStart = r({
          chu: aT("#开始提升"),
          kieu: "vang",
          x: 939,
          y: 581,
          w: 200,
          h: 65,
          onBam: () => this.onStart(!1),
          vao: b1,
        })),
        (this.upGod = r({
          chu: aT("#使用神奇炼骨丹进阶"),
          kieu: "to",
          x: 939,
          y: 616,
          w: 200,
          h: 65,
          onBam: () => this.deps.dialogs.godBone(() => this.onStart(!0)),
          vao: b1,
        })),
        (this.upHint = m(
          b1,
          aT("GradeUpgradeCanvas#祝福值每日6点重置为0"),
          "mtc-slab mtc-do mtc-giua",
          919,
          650,
          240,
          25,
        )),
        H(this.upHint, { w: 240, h: 25 }));
    }
    ["face"](b1, b2, b3) {
      let b4 = new aW("mtc-face-o", this.deps.items),
        b5 = M(C("div", "mtc-face"), { x: b2, y: b3 });
      return (b5.append(b4.root), b1.append(b5), b4);
    }
    ["showUpgrade"](b1) {
      let b2 = this.deps.mount(),
        b3 = this.deps.items();
      ((this.upgrade = b1),
        (this.upTitle.textContent = aT("GradeUpgradeCanvas#设置进阶前后的品级名称", [
          b2 ? b2.name : "",
          b1.nextName,
        ])));
      let b4 = b1.luckMax > 0 ? Math.min(1, Math.max(0, b1.lucky / b1.luckMax)) : 0;
      ((this.upBar.style.width = 726 * b4 + "px"),
        (this.upBarChu.textContent = b1.lucky + "/" + b1.luckMax));
      let b5 = b3
        ? b3.store.countOf(b1.material) +
          (b1.material === aw.Premium ? 0 : b3.store.countOf(aw.Premium))
        : 0;
      this.upItem.set(b1.material, b1.count, b5 < b1.count);
      let b6 = b3 ? b3.store.countOf(aw.AdvanceCharm) : 0;
      this.upCharm.set(aw.AdvanceCharm, 0, b6 === 0);
      let b7 = (bb) => {
        let bc = b3 && typeof b3.def == "function" ? b3.def(bb) : null;
        return bc ? bc.name : "";
      };
      ((this.upItemTen.textContent = b7(b1.material)),
        (this.upCharmTen.textContent = b7(aw.AdvanceCharm)),
        this.upCheck.datTat(b6 === 0),
        b6 === 0 && this.upCheck.datBat(!1),
        (this.money = b1.copper),
        (this.rate = (b1.rate / ay) * 100),
        this.onLuck(this.upCheck.bat ? 1 : 0));
      let b8 = this.deps.features(),
        b9 = !!(b8 && b8.get($s));
      (this.upGod.classList.toggle("hidden", !b9),
        M(this.upStart, { x: 939, y: b9 ? 547 : 581, w: 200, h: 65 }),
        M(this.upHint, { x: 919, y: b9 ? 520 : 650, w: 240, h: 25 }),
        this.hienTrang(this.lc, 0));
      let ba = ++this.avatarSeq;
      (aB(this.upAvatar, null, Ji),
        az(b1.nextAvatar).then((bb) => {
          ba === this.avatarSeq && aB(this.upAvatar, bb, Ji);
        }));
    }
    ["onLuck"](b1) {
      ((this.luck = b1),
        this.upMoney.datChu(this.money),
        this.upRate.datGiaTri(Math.round(this.rate * 100) / 100, 100));
    }
    ["dungThuocTinh"](b1) {
      let b2 = y(b1, "nen-tt", 125, 64, 1031, 625),
        b3 = aT("EnergyCanvas#属性性强化功能", [""])
          .replace(/<\/?textformat[^>]*>/g, "")
          .split(/<br>/)
          .map((b7) => b7.replace(/<[^>]+>/g, "").trim())
          .filter(Boolean),
        b4 = m(b1, "", "mtc-cam mtc-giua mtc-dong-nhieu", 376, 127, 750, 54);
      ((b4.textContent = (b3[0] || "") + "\x0a" + aT("EnergyCanvas#坐骑强化说明")),
        (b4.style.whiteSpace = "pre-line"),
        (b4.style.lineHeight = "27px"));
      let b5 = [],
        b6 = (b7, b8, b9, ba, bb, bc) => {
          let bd = wt(s({ chu: "", x: b9, y: ba, vao: b1, onDoi: () => this.ch.chon(b7) }), {
              t: 4.5,
              b: 4.5,
              l: 25,
            }),
            be = m(b1, b8, "mtc-nhan mtc-bam", b9 + 40, ba + 2.5, bb - b9 - 45);
          if (
            ((be.dataset.vlTap = "1"),
            be.addEventListener("click", () => this.ch.chon(b7)),
            S(be, bb - b9 - 45, 27, { t: 7.5, b: 7.5 }),
            b5.push(bd),
            bc)
          )
            return t({
              x: bb,
              y: ba - 1,
              w: bc,
              h: 36,
              chu: "",
              giua: !0,
              mau: "var(--mk-cam)",
              vao: b1,
            });
          let bf = M(C("div", "mtc-day"), { x: bb, y: ba + 11.5, w: 0 }),
            bg = M(C("div", "mtc-chu-thanh"), { x: bb, y: ba + 8.8, w: 610 });
          return (b1.append(bf, bg), { b: bf, so: bg });
        };
      ((this.ttQuality = b6(ag, aT("#品 级"), 376, 206, 503, 350)),
        (this.ttSavvy = b6(aj, aT("#悟 性"), 771, 206, 901, 223)),
        (this.ttPots = [G, am, an, ao].map((b7, b8) =>
          b6(b7, aT(is[b8][0]), 376, 248 + 42 * b8, 510.5, 0),
        )),
        (this.ch = new Ft(this, b1, b2)),
        this.ch.gan(b5));
    }
    ["showOverview"]() {
      let b1 = this.deps.mount();
      ((this.planeType = ae),
        b1 &&
          (this.ttQuality.datChu(aE(b1.quality)),
          this.ttSavvy.datChu(b1.savvy),
          b1.pots.forEach((b2, b3) => {
            let b4 = b2.max > 0 ? Math.min(1, Math.max(0, b2.now / b2.max)) : 0;
            ((this.ttPots[b3].b.style.width = 610 * b4 + "px"),
              (this.ttPots[b3].so.textContent = b2.now + "/" + b2.max));
          })),
        this.ch.veTong(),
        this.hienTrang(this.tt, 1));
    }
    ["moCuongHoa"](b1) {
      this.deps.mount() && ((this.visible = !0), this.showOverview(), this.ch.chon(b1));
    }
    ["dungThongLinh"](b1) {
      (y(b1, "nen-tl", 125, 69, 1032, 621),
        y(b1, "tl-sub", 356, 122, 790, 68),
        m(
          b1,
          aT(
            "#在您的坐骑进阶到龙鳞圣兽以上后，将拥有通灵能力，使用龙兽通灵丹，可激活圣兽的通灵天赋",
          ),
          "mtc-slab mtc-cam",
          366,
          131,
          758,
          50,
        ),
        y(b1, "tl-tieu", 356, 200, 790, 40),
        D(b1, aT("#圣兽通灵操作"), 356, 203, 790),
        y(b1, "tl-tieu", 356, 433, 790, 40),
        D(b1, aT("#圣兽通灵天赋"), 356, 436, 790),
        m(b1, aT("#通灵天赋激活进度：").trim(), "", 512, 265, 78),
        (this.spBar = M(C("div", "mtc-day"), { x: 622, y: 274.3, w: 0 })),
        (this.spBarChu = M(C("div", "mtc-chu-thanh"), { x: 622, y: 271.3, w: 490 })),
        b1.append(this.spBar, this.spBarChu),
        (this.spTip = m(b1, "", "mtc-dong-nhieu", 512, 302, 400, 111)),
        (this.spTip.style.lineHeight = "37px"),
        (this.spPill = this.face(b1, 409.6, 302.7)),
        (this.spDragon = this.face(b1, 409.6, 519.7)),
        (this.spStart = r({
          chu: aT("#开始通灵"),
          kieu: "vang",
          x: 936,
          y: 338,
          w: 200,
          h: 65,
          onBam: () => this.onSpirit(0),
          vao: b1,
        })));
      let b2 = m(b1, "", "mtc-dong-nhieu", 512, 498, 400, 111);
      ((b2.style.lineHeight = "37px"),
        L(b2, aT("TongLingTianFuCanvas#凝气为丹")),
        (this.spCraft = r({
          chu: aT("#点此制造"),
          kieu: "vang",
          x: 936,
          y: 534,
          w: 200,
          h: 65,
          onBam: () => this.onSpirit(1),
          vao: b1,
        })),
        (this.spMade = m(b1, "", "mtc-giua", 356, 641, 790)),
        this.writeSpirit({ percent: 0, need: 1, rate: 100, add: 5, made: 0, canCraft: !1 }, 0));
    }
    ["writeSpirit"](b1, b2) {
      let b3 = b2 >= b1.need;
      (L(
        this.spTip,
        aT("TongLingTianFuCanvas#每次操作消耗：", [
          b3 ? p.XANH : p.DO,
          b1.need,
          p.XANH,
          b1.rate,
          p.XANH,
          b1.add,
        ]),
      ),
        (this.spTip.style.lineHeight = "37px"));
      let b4 = Math.min(100, Math.max(0, b1.percent));
      ((this.spBar.style.width = (490 * b4) / 100 + "px"),
        (this.spBarChu.textContent = Math.trunc(b4) + "%"));
      let b5 = b1.percent >= 100;
      (this.spStart.datChu(aT(b5 ? "#已通灵" : "#开始通灵")),
        this.spStart.datTat(b5 || !b3),
        L(this.spMade, aT("TongLingTianFuCanvas#您当前的圣兽已经累计为您制造", [p.XANH, b1.made])),
        this.spCraft.datTat(!b1.canCraft));
    }
    ["showSpirit"](b1) {
      let b2 = this.deps.items(),
        b3 = b2 ? b2.store.countOf(aw.SpiritPill) : 0,
        b4 = b2 ? b2.store.countOf(aw.DragonPill) : 0;
      (this.spPill.set(aw.SpiritPill, b3, b3 < b1.need),
        this.spDragon.set(aw.DragonPill, b4, !1),
        this.writeSpirit(b1, b3),
        this.hienTrang(this.tl, 2));
    }
    ["onSpirit"](b1) {
      let b2 = this.deps.mount();
      b2 && this.deps.begin(b2.id, aq, b1);
    }
    ["hienTrang"](b1, b2) {
      for (let b3 of [this.lc, this.tt, this.tl]) b3.classList.toggle("hidden", b3 !== b1);
      (this.ride.chinh.classList.toggle("hidden", !!b1),
        b2 >= 0 && ((this.dangThe = b2), this.ride.the.datChon(b2)));
    }
    ["open"]() {
      this.visible = !0;
    }
    ["openFirst"]() {}
    ["close"]() {
      ((this.visible = !1), this.reset());
    }
    ["reset"]() {
      ((this.planeType = null),
        (this.dangThe = -1),
        this.hienTrang(null, -1),
        this.ride.the.datChon(-1));
    }
    ["chonThe"](b1) {
      ((this.visible = !0), this.showTab([ap, ae, aq][b1]));
    }
    ["showTab"](b1) {
      let b2 = this.deps.mount();
      if (
        (b1 !== this.planeType && ((this.luck = 0), (this.money = 0), (this.rate = 0)),
        this.ride.the.datChon([ap, ae, aq].indexOf(b1)),
        !!b2)
      ) {
        if (b1 === ae) {
          this.showOverview();
          return;
        }
        if (b1 === aq) this.hienTrang(this.tl, 2);
        else {
          if (b1 !== ap) {
            this.moCuongHoa(b1);
            return;
          }
        }
        ((this.planeType = b1), this.deps.show(b2.id, b1));
      }
    }
    ["showStrengthenByName"](b1) {
      let b2 = As[b1];
      b2 && this.moCuongHoa(b2);
    }
    ["refresh"]() {
      let b1 = this.deps.mount();
      !b1 ||
        this.planeType === null ||
        (this.planeType === ae ? this.showOverview() : this.deps.show(b1.id, this.planeType));
    }
    ["onPractice"](b1) {
      let b2 = this.deps.mount();
      if (!(!b2 || b1.id !== b2.id)) {
        if (!b1.ok) {
          (b1.tab !== ap && this.deps.notice(b1.text), b1.tab !== aq && this.showTab(ae));
          return;
        }
        b1.tab === this.planeType &&
          (b1.tab === ap
            ? this.showUpgrade(b1)
            : b1.tab === aq
              ? this.showSpirit(b1)
              : this.ch.hienTrang(b1));
      }
    }
    ["onResult"](b1, b2, b3) {
      !this.ride.visible ||
        !b3 ||
        (b1 === ap || b1 === aq
          ? Ct(this.ride.root, b3, b2 === 1)
          : this.ch.ketQua(this.ride.root, b1, b2, b3));
    }
    ["onStart"](b1) {
      let b2 = Date.now();
      if (b2 - this.lastClick < Ds) return;
      this.lastClick = b2;
      let b3 = this.deps.mount();
      if (!b3) return;
      let b4 = () => {
        b1
          ? this.deps.beginGod(b3.id)
          : this.planeType === ap && this.luck <= 0 && this.warnNoCharm
            ? this.deps.dialogs.noCharm((b5, b6) => {
                (b6 && (this.warnNoCharm = !1),
                  b5 && this.deps.begin(b3.id, this.planeType, this.luck));
              })
            : this.deps.begin(b3.id, this.planeType, this.luck);
      };
      this.planeType === ap && this.upgrade && this.deps.level() < this.upgrade.nextLevel
        ? this.deps.dialogs.levelLess(this.upgrade.nextName, this.upgrade.nextLevel, b4)
        : b4();
    }
  },
  di = class extends W {
    constructor(b1, b2) {
      (super(b1, b2),
        (this.skill = new _t(b2)),
        (this.pot = new It(b2)),
        (this.dream = new Pt(b2)),
        (this.byKind = { [aF]: this.skill, [aG]: this.pot, [aH]: this.dream }));
    }
  };
function De(b1, b2) {
  let b3 = b2.view("mount");
  if (!b3 || !b3.m) return !1;
  let { ride: b4 } = b3.m,
    b5 = b2.win.tabs;
  (b3.m.datDong(() => b5.select(null)),
    b4.win.tieuDe((b5.items.get("mount").button.textContent || "").trim() || "Thú cưỡi"));
  let b6 = b2.win.root,
    b7 = () => {
      let b8 = b2.win.visible && !!b5.active && b5.active.key === "mount";
      (b6.classList.toggle("mtc-xem-an", b8),
        b8 && !b4.visible ? b4.win.hien() : !b8 && b4.visible && b4.win.an());
    };
  return (
    new MutationObserver(b7).observe(b6, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    b7(),
    !0
  );
}
function $e(b1) {
  (b1.addStyle("css/m/thu-cuoi.css"),
    b1.bus.on("mount:m-nop", (b2) => {
      b2 && Xi(b2.list || [], b2.onSubmit, b2.onInfo);
    }),
    b1.bus.emit("mount:m-lop", {
      RideWindow: ci,
      FeedPanel: ri,
      MountDialogs: Ot,
      RideAttrWindow: qt,
      DanPanels: di,
      AohoaWindow: Kt,
      SuperPanel: Xt,
    }));
}
export { di as DanPanelsM, ri as FeedPanelM, ci as RideWindowM, $e as dung, De as dungXem };
