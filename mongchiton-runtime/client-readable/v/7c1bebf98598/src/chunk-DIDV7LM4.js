import { c as t, d as C, e as L } from "./chunk-AW75MBJ3.js";
import { s as O, t as a0 } from "./chunk-ZJQM76WU.js";
import { A as a1, x as a2 } from "./chunk-DUIZS5LM.js";
var v = "program526/game/TGameLoader.swf",
  A = v + "/LoadingUi_LoadingUI_dataClass";
function o(a3, a4) {
  return a0(O.LOGIN, a3, a4);
}
function e(a3) {
  return a0(O.SKIN, a3);
}
function a(a3) {
  return { up: o(a3 + ".up"), over: o(a3 + ".over"), down: o(a3 + ".down") };
}
var S = 1000,
  R = 580,
  d = a2("/res/ui/login/bgdwjs.jpg"),
  h = 2519,
  p = 650,
  X = 30,
  G = 1500,
  T = o("ui.login.bg.tile"),
  N = a1("img/brand/pc-tai-nen.webp"),
  P = a1("img/brand/logo-vlcm-origin-400.webp"),
  _ = {
    tile: a0(v, "assetLoading.LoadingUi_BG"),
    bg: { url: a0(A, 10), x: -885.5, y: -428.9, w: 1764.7, h: 882.35 },
    bar: { x: -380, y: 190 },
    text: { x: -380, y: 287, w: 760, h: 22 },
  },
  M = "Đang tải giao diện game",
  H = {
    x: 120,
    y: 416,
    w: 760,
    h: 91,
    win: [99, 23, 574, 40],
    khung: {
      1280: a1("img/brand/pc-thanh-tai-khung-1280.webp"),
      1920: a1("img/brand/pc-thanh-tai-khung-1920.webp"),
    },
    day: {
      1280: a1("img/brand/pc-thanh-tai-day-1280.webp"),
      1920: a1("img/brand/pc-thanh-tai-day-1920.webp"),
    },
  };
function I(a3) {
  let a4 = typeof window < "u" && window.devicePixelRatio ? window.devicePixelRatio : 1;
  return a3 * a4 > 1.2 ? 1920 : 1280;
}
var D = { x: 300, y: 514, w: 400 },
  B = { url: e("ui.alert.bg"), slice: [47, 49, 61, 42] },
  x = {
    up: e("ui.button.up"),
    over: e("ui.button.over"),
    down: e("ui.button.down"),
    slice: [9, 16, 13, 12],
  },
  U = {
    up: e("ui.button.secondButton.up"),
    over: e("ui.button.secondButton.over"),
    down: e("ui.button.secondButton.down"),
    slice: [9, 15, 11, 16],
  },
  j = {
    w: 304,
    h: 210,
    title: { url: e("ui.panel.title.bg"), h: 34, slice: [10, 85, 21, 85] },
    canvas: { url: e("ui.panel.canvas.bg"), slice: [31, 59, 66, 55] },
    input: { x: 100, y: 34, w: 160, h: 20 },
    ok: { x: 50, y: 145 },
  },
  F = {
    width: 15,
    track: { url: e("ui.vscroll.bg"), slice: [2, 4, 2, 2] },
    button: { w: 19, h: 18 },
    up: {
      up: e("ui.vscroll.upBtn.up"),
      over: e("ui.vscroll.upBtn.over"),
      down: e("ui.vscroll.upBtn.down"),
      alt: "",
    },
    down: {
      up: e("ui.vscroll.downBtn.up"),
      over: e("ui.vscroll.downBtn.over"),
      down: e("ui.vscroll.downBtn.down"),
      alt: "",
    },
    slip: {
      up: e("ui.vscroll.slip.up"),
      over: e("ui.vscroll.slip.over"),
      down: e("ui.vscroll.slip.down"),
      w: 15,
      h: 18,
      slice: [6, 3, 6, 3],
    },
  },
  l = {
    panel: {
      url: o("ui.login.xuanzheXianlu.kuang.bg"),
      x: 314,
      y: 93,
      w: 332,
      h: 421,
      slice: [40, 282, 381, 50],
    },
    seal: { url: o("ui.login.seal"), x: 900, y: 430, w: 64, h: 64 },
    ok: {
      ...a("ui.login.xuanzheJiaose.jinru"),
      x: 397,
      y: 464,
      w: 155,
      h: 47,
      alt: "Xuất Chiến Giang Hồ",
    },
    list: {
      x: 367,
      y: 140,
      w: 220,
      h: 295,
      rowH: 42,
      rowImgW: 224,
      rowImgH: 50,
      slice: [10, 214, 40, 10],
      scrollX: 570,
    },
    row: {
      tile: o("ui.login.xuanzheXianlu.up"),
      over: o("ui.login.xuanzheXianlu.over"),
      select: o("ui.login.xuanzheXianlu.down"),
    },
    tip: {
      url: o("ui.login.tips.bg"),
      slice: [12, 14, 14, 12],
      dx: 15,
      dy: 25,
      pad: 12,
      color: "#00ff00",
      lines: [
        "Kênh sắp xếp theo số người lên mạng",
        "kênh xếp hạng càng ở sau thì càng đông người",
        "Bạn hãy vào kênh có ít người",
      ],
    },
  },
  V = {
    1: { text: "Nhanh", color: "#00ff00" },
    2: { text: "Khá", color: "#ffff00" },
    3: { text: "Đông", color: "#ff0000" },
    4: { text: "Đầy", color: "#ff0000", full: !0 },
  },
  f = [
    { id: 1, key: "shaolin", name: "Thiếu Lâm", headSet: 1, effect: 8, wenzi: { x: 464, y: 340 } },
    {
      id: 2,
      key: "quanzhen",
      name: "Toàn Chân",
      headSet: 1,
      effect: 15,
      wenzi: { x: 464, y: 340 },
    },
    { id: 3, key: "gumu", name: "Cổ Mộ", headSet: 3, effect: 15, wenzi: { x: 304, y: 100 } },
    { id: 4, key: "taohua", name: "Đào Hoa", headSet: 3, effect: 15, wenzi: { x: 304, y: 100 } },
  ];
function $(a3) {
  return f.find((a4) => a4.id === a3) || f[0];
}
function E(a3) {
  return a("ui.login.role." + a3);
}
var q = t;
function k(a3, a4) {
  return C(a3 === 3 ? 1 : 0, a4);
}
function J(a3, a4) {
  return a4 < 10 ? o("ui.login.head.head_" + a3 + "_" + a4 + "_40") : L(k(a3, a4));
}
var z = {
  body: { x: 94, y: -10, w: 550, h: 550 },
  wenzi: { w: 35, h: 90 },
  stand: { url: a2("/res/ui/login/stand.png"), x: 223, y: 440, w: 346, h: 109 },
  standMc: { x: 201, y: 265, w: 400, h: 300, frames: 10 },
  frameMs: 100,
};
function K(a3) {
  return a2("/res/ui/xingxiang_" + a3 + ".png");
}
function W(a3) {
  return a2("/res/ui/wenzi_" + a3 + ".png");
}
function Y(a3, a4) {
  return a0("res/data/mc/denglu2/" + a3 + ".swf", a4 * 2 + 1);
}
function Q(a3) {
  return a0("res/data/mc/login/stand.swf", a3 * 2 + 1);
}
var g = {
    title: {
      url: o("ui.login.role.select.pls"),
      x: 700,
      y: 25,
      w: 193,
      h: 42,
      alt: "Xin Mời Chọn Nhân Vật",
    },
    list: { x: 700, y: 69, rowH: 71, w: 260, h: 66, slots: 4, textX: 20, textY: 7 },
    selected: { url: o("ui.login.somebutton.selected"), x: -2, y: -3, w: 262, h: 66 },
    recover: {
      ...a("ui.login.select.button.huifu"),
      x: 197,
      y: 512,
      w: 144,
      h: 48,
      alt: "Phục Hồi Nhân Vật",
    },
    enter: {
      ...a("ui.login.xuanzheJiaose.jinru"),
      x: 327,
      y: 516,
      w: 155,
      h: 47,
      alt: "Xuất Chiến Giang Hồ",
    },
    remove: {
      ...a("ui.login.xuanzheJiaose.shanchu"),
      x: 469,
      y: 512,
      w: 144,
      h: 48,
      alt: "Xóa Bỏ Nhân Vật",
    },
    doubleClickMs: 500,
    doubleClickPx: 5,
  },
  Z = {
    title: {
      url: o("ui.login.chuangjian.xuanzheMenpai"),
      x: 700,
      y: -5,
      w: 193,
      h: 42,
      alt: "Xin Mời Chọn Môn Phái",
    },
    list: { x: 700, y: 39, rowH: 70, w: 260, h: 66 },
    headTitle: {
      url: o("ui.login.chuangjian.xuanze.touxiang.txt"),
      x: 700,
      y: 390,
      w: 193,
      h: 41,
      alt: "Xin Mời Chọn Ảnh Đại Diện",
    },
    heads: { x: 708, y: 432, pad: 2, step: 40, size: 36, cols: 7 },
    headFrame: {
      url: o("ui.login.chuangjian.xuanzhong.smallhead.bg"),
      w: 40,
      h: 40,
      slice: [6, 37, 38, 7],
      startX: 708,
      startY: 432,
      clickDy: 1,
    },
    nameBg: { url: o("ui.login.chuangjian.shuru.bg"), x: 228, y: 547, w: 281, h: 53 },
    name: { x: 265, y: 563, w: 210, maxChars: 12 },
    random: {
      up: o("ui.login.create.button.random"),
      over: o("ui.login.create.button.random", { state: "over" }),
      down: o("ui.login.create.button.random", { state: "down" }),
      x: 433,
      y: 550,
      w: 43,
      h: 33,
      alt: "Tên ngẫu nhiên",
    },
    ok: {
      ...a("ui.login.chuangjian.queding.btn"),
      x: 483,
      y: 551,
      w: 114,
      h: 41,
      alt: "Chấp Nhận",
    },
    back: { ...a("ui.login.chuangjian.fanhui"), x: 700, y: 540, w: 177, h: 39, alt: "Quay Lại" },
  },
  nn = {
    w: 240,
    h: 330,
    title: { url: e("ui.secondPanel.title.bg"), h: 25, slice: [10, 74, 13, 74] },
    canvas: { url: e("ui.secondPanel.canvas.noBtn.bg"), slice: [38, 59, 43, 54] },
    close: {
      up: e("ui.button.close.up"),
      over: e("ui.button.close.over"),
      down: e("ui.button.close.down"),
      w: 19,
      h: 18,
      alt: "Đóng",
    },
    box: { url: e("ui.box.Bg"), slice: [7, 8, 7, 6] },
    row: {
      tile: e("ui.list.tile.bg"),
      over: e("ui.list.over.bg"),
      select: e("ui.list.select.bg"),
      slice: [6, 8, 7, 7],
      h: 24,
    },
    list: { x: 10, y: 22, w: 205, h: 200, scrollX: 216 },
  },
  en = {
    title: { url: e("ui.panel.title.bg"), h: 34, slice: [10, 85, 21, 85] },
    canvas: { url: e("ui.panel.canvas.bg"), slice: [31, 59, 66, 55] },
    row: {
      tile: o("ui.login.xuanzheXianlu.up"),
      over: o("ui.login.xuanzheXianlu.over"),
      select: o("ui.login.xuanzheXianlu.down"),
      slice: [10, 214, 40, 10],
      w: 228,
      h: 54,
    },
    enter: { ...a("ui.login.xuanzheJiaose.jinru"), w: 155, h: 47, alt: "Xuất Chiến Giang Hồ" },
    small: { w: 80, h: 30 },
    status: { closed: "#999999", soon: "#ffd700", bypass: "#1e90ff" },
    input: { url: a0(O.UI, "ui.input.backgroud"), slice: [8, 6, 8, 6] },
    check: { on: e("ui.checkBox.select"), off: e("ui.checkBox.unSelect"), w: 19, h: 18 },
    section: { url: e("ui.list.tile.bg"), slice: [6, 8, 7, 7], h: 22 },
    notice: { url: e("ui.box.Bg"), slice: [7, 8, 7, 6] },
    rowH: 50,
    rowGap: 4,
    icon: { w: 36, h: 40 },
    badge: { last: "#87ceeb", recommended: "#ff9912", new: "#00ff00" },
  };
function on(a3) {
  return o("ui.login.select.char.ico." + a3);
}
var w = {
  worlds: {
    temple: {
      url: a2("/res/ui/login/bgwzgl.jpg"),
      w: 2000,
      h: 1200,
      crop: [120, 70, 1880, 1110],
      sun: { x: 1010, y: 340 },
      focus: { x: 0.5, y: 0 },
      focusTall: { x: 0.8, y: 0 },
      notice: { x: 366, y: 84, w: 400, h: 82 },
      erase: { url: a1("img/brand/erase-temple.png"), x: 366, y: 84, w: 400, h: 82, blend: 4 },
      lite: { url: a2("/res/ui/login/bgwzgl%20-%20Copy.jpg") },
    },
    snow: {
      url: d,
      w: h,
      h: p,
      crop: [0, 0, h, p],
      wrap: !0,
      sun: { x: 1430, y: 150 },
      fire: { x: 1424, y: 318 },
      beam: { x: 1430, y: 120 },
      gate: { x: 735, y: 430 },
      focus: { x: 0.5, y: 0.5 },
      focusTall: { x: 0.5, y: 0.5 },
    },
    river: {
      url: _.bg.url,
      w: 2000,
      h: 1000,
      crop: [0, 0, 2000, 1000],
      sun: { x: 480, y: 400 },
      water: { y: 640 },
      boat: { x0: 630, x1: 1010, y0: 740 },
      notice: { x: 160, y: 10, w: 318, h: 62 },
      erase: { url: a1("img/brand/erase-river.png"), x: 156, y: 6, w: 328, h: 69, blend: 1 },
      focus: { x: 0.5, y: 0.5 },
      focusTall: { x: 0.36, y: 0.55 },
    },
  },
  panorama: {
    url: d,
    w: h,
    h: p,
    fire: { x: 1424, y: 318 },
    beam: { x: 1430, y: 120 },
    gate: { x: 735, y: 430 },
  },
  plate: {
    up: o("ui.login.xuanzheXianlu.up"),
    down: o("ui.login.xuanzheXianlu.down"),
    w: 228,
    h: 54,
  },
  figure: { w: 550, h: 550, feet: 0.86 },
  stand: { url: a2("/res/ui/login/stand.png"), w: 550, h: 550, top: 0.85, width: 0.6 },
  flags: {
    file: "res/data/mc/flag/lv3flag.swf",
    names: ["ui.party.flag.lv3.1"],
    frames: 45,
    every: 3,
    w: 107,
    h: 120,
    fps: 30,
  },
};
function tn(a3, a4) {
  return a0(w.flags.file, w.flags.names[a3 % w.flags.names.length], { frame: a4 });
}
var rn = {
    logo: {
      w: 1999,
      h: 1541,
      alt: "VLCM Origin",
      set: [
        [a1("img/brand/logo-vlcm-origin-400.webp"), 400],
        [a1("img/brand/logo-vlcm-origin-800.webp"), 800],
        [a1("img/brand/logo-vlcm-origin.webp"), 1999],
      ],
    },
    age: {
      w: 460,
      h: 110,
      alt: "Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khoẻ",
      set: [[a1("img/brand/logo-18plus.svg"), 460]],
    },
  },
  un = ["gumu", "quanzhen", "taohua", "shaolin"];
function ln() {
  let a3 = [
    T,
    l.panel.url,
    l.seal.url,
    l.ok.up,
    l.ok.over,
    l.ok.down,
    l.row.tile,
    l.row.over,
    l.row.select,
    g.title.url,
    g.selected.url,
    B.url,
    x.up,
    x.over,
    x.down,
  ];
  for (let a4 of [g.recover, g.remove]) a3.push(a4.up, a4.over, a4.down);
  for (let a5 of ["create", ...f.map((a6) => a6.key)]) {
    let a6 = E(a5);
    a3.push(a6.up, a6.over, a6.down);
  }
  return a3;
}
function an() {
  return [d, z.stand.url];
}
export {
  S as a,
  R as b,
  d as c,
  h as d,
  p as e,
  X as f,
  G as g,
  T as h,
  N as i,
  P as j,
  _ as k,
  M as l,
  H as m,
  I as n,
  D as o,
  x as p,
  U as q,
  j as r,
  F as s,
  l as t,
  V as u,
  f as v,
  $ as w,
  E as x,
  q as y,
  k as z,
  J as A,
  z as B,
  K as C,
  W as D,
  Y as E,
  Q as F,
  g as G,
  Z as H,
  nn as I,
  en as J,
  on as K,
  w as L,
  tn as M,
  rn as N,
  un as O,
  ln as P,
  an as Q,
};
