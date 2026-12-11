import { b as c, c as e, d as f, e as g, q as h, r as i, s as j } from "./chunk-2X5GVYAL.js";
import {
  A as k,
  B as l,
  C as n,
  F as o,
  da as p,
  ea as r,
  p as s,
  q as t,
  r as u,
  u as v,
} from "./chunk-L26IDQ3S.js";
import { a as w } from "./chunk-QKHER6VI.js";
import {
  $a as y,
  Ja as z,
  Ka as A,
  La as B,
  Na as C,
  Oa as D,
  Pa as F,
  Qa as G,
  R as H,
  Ra as J,
  S as K,
  Sa as L,
  Ta as M,
  Ua as N,
  Va as Q,
  Wa as R,
  Xa as S,
  Ya as T,
  Za as Z,
  _a as a0,
  ab as a1,
  bb as a2,
  cb as a3,
  eb as a4,
  fb as a5,
  hb as a6,
  jb as a7,
  kb as a8,
  nb as a9,
  rb as aa,
} from "./chunk-D3YG72IE.js";
import { D as ab, W as ac } from "./chunk-TXRBR47T.js";
import "./chunk-HK34K3E6.js";
import "./chunk-R3SUXC4Y.js";
import { d as ad, e as ae } from "./chunk-Y6JUPMT3.js";
import "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import { l as af } from "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var jn = [
    [445, 163],
    [608, 68],
    [676, 108],
    [784, 50],
    [834, 119],
    [953, 90],
  ],
  en = 16,
  nt = 476.4,
  Qn = 575;
function X(ag, ah, ai, aj, ak, al, am) {
  let an = t(s("div", "mbh-t mcb-slab " + (ai || "")), { x: aj, y: ak, w: al, h: am });
  for (let [ao, ap] of ah) an.append(s("span", ap || "", ao));
  return (ag.append(an), an);
}
function tt(ag, ah, ai, aj, ak, al) {
  let am = s("button", "mcb-vung");
  return (
    (am.type = "button"),
    t(am, { x: ah, y: ai, w: aj, h: ak }),
    am.addEventListener("click", al),
    ag.append(am),
    am
  );
}
function V(ag, ah, ai, aj, ak) {
  let al = s("button", "mbh-mui mbh-i " + (aj ? "mbh-i-mui-phai" : "mbh-i-mui-trai"));
  return (
    (al.type = "button"),
    t(al, { x: ah, y: ai, w: 21, h: 43.5 }),
    v(al, 21, 43.5, { x: 12 }),
    al.addEventListener("click", () => !al.disabled && ak()),
    ag.append(al),
    al
  );
}
function Y(ag, ah, ai, aj, ak) {
  let al = s("img", "mbh-co hidden");
  return (
    t(al, { x: ah, y: ai, w: aj, h: ak }),
    (al.alt = ""),
    (al.draggable = !1),
    ag.append(al),
    al
  );
}
function ot(ag, ah, ai, aj, ak, al, am) {
  let an = t(s("div", "mcb-oy " + (am || ""), al), { x: ah, y: ai, w: aj, h: ak });
  return (ag.append(an), an);
}
function et(ag, ah) {
  let ai = h("nen-tg", 192, 15, 948, 701),
    aj = g({
      x: ai.x,
      y: ai.y,
      w: ai.w,
      h: ai.h,
      nen: "nen-tg",
      dong: { x: 1096, y: 5 },
      ten: "mcb-tro-giup",
      den: !0,
    }),
    ak = aj.el;
  (c(ak, "Đánh BOSS nhận được [Thánh Thú Lệnh]", "mcb-vang-to", 223, 45, 300, 25),
    ab.slice(1).forEach((am, an) => {
      let ao = t(s("div", "mcb-ico"), { x: 238.25 + 70 * an, y: 80, w: 60, h: 60 }),
        ap = ag(),
        aq = ap && ap.env ? ad(ap.env.actions.itemIconOf(am)) : "";
      (aq && (ao.style.backgroundImage = 'url("' + aq + "\x22)"), ak.append(ao));
    }),
    c(ak, "Cống nạp vào kho bang", "mcb-vang-to", 223, 150, 300, 25),
    c(ak, "Tăng lệnh bài và tiền đồng trong kho", "mcb-vang-to", 223, 175, 300, 25),
    i(ak, "lui-y", 222, 225, 300, 29),
    c(ak, "1. Cách thăng cấp Cờ bang?", "mbh-ngoc", 222, 264, 300, 27),
    X(
      ak,
      [
        ["Vào giao diện bang hội, chọn Cờ bang và nhấp "],
        ["“Thăng Cấp”", "mbh-cam"],
        [", nếu trong kho có đủ "],
        ["Lệnh Bài", "mbh-xanh"],
        [" và "],
        ["Tiền Đồng", "mbh-xanh"],
        [" sẽ thăng cấp ngay."],
      ],
      "mcb-trang",
      222,
      296,
      300,
      75,
    ),
    c(ak, "2. Cách cắm Cờ bang?", "mbh-ngoc", 222, 376, 300, 27),
    X(
      ak,
      [
        ["Vào giao diện "],
        ["Bang Hội", "mbh-cam"],
        [", chọn "],
        ["Cờ Bang", "mbh-cam"],
        [" và nhấn "],
        ["“Cắm Cờ”", "mbh-cam"],
        [", chọn vị trí cắm cờ đang trống và tiêu hao 10000000 đồng trong quỹ bang."],
      ],
      "mcb-trang",
      222,
      408,
      300,
      100,
    ),
    c(ak, "3. Thời gian cắm cờ và tấn công Cờ bang?", "mbh-ngoc", 222, 513, 300, 27),
    X(
      ak,
      [
        [
          "Thứ 2,4, 6, 7 từ 19h-21h có thể cắm và tấn công Cờ bang, thành công cắm và bảo vệ sẽ được thêm nhiều lợi ích chân khí và kinh nghiệm. ",
        ],
        ["Lưu ý: Chỉ có thể cắm và tấn công cờ trong thời gian trên.", "mbh-cam"],
      ],
      "mcb-trang",
      222,
      545,
      300,
      150,
    ),
    c(ak, "Tăng cấp Cờ bang", "mcb-pill mbh-giua", 774, 45, 135, 27),
    c(ak, "Cắm Cờ bang", "mcb-pill mbh-giua", 788.5, 348, 105, 27),
    [
      ["+2% tấn công, +2% phòng thủ, +5% HP tối đa", "+60%", "5%", 50],
      ["+4% tấn công, +4% phòng thủ, +7% HP tối đa", "+90%", "10%", 100],
      ["+6% tấn công, +6% phòng thủ, +8% HP tối đa", "+120%", "15%", 150],
    ].forEach(([am, an, ao, ap], aq) => {
      let ar = aq + 1;
      for (let [as, au] of [
        [91, "tren"],
        [394, "duoi"],
      ]) {
        let av = as + 82 * aq,
          aw = t(s("img", "mcb-ico-co"), { x: 574, y: av + 2, w: 56, h: 56 });
        ((aw.src = w(ar * 10 + 1)),
          (aw.alt = ""),
          ak.append(aw),
          au === "tren"
            ? (c(
                ak,
                "[Cờ bang cấp " + ar + "] Tăng thuộc tính cho tất cả thành viên (mọi bản đồ)",
                "mbh-xanh-nhat",
                642,
                av - 9,
                470,
                27,
              ),
              c(ak, "Cộng thêm cho mỗi thành viên:", "mbh-trang", 642, av + 18, 470, 27),
              c(ak, am, "mcb-slab mbh-trang", 642, av + 45, 470, 25))
            : (c(
                ak,
                "[Cờ bang cấp " + ar + "] Tăng hiệu quả luyện cấp và ngồi thiền (bản đồ cắm cờ)",
                "mbh-xanh",
                642,
                av - 9,
                480,
                27,
              ),
              X(
                ak,
                [
                  ["Kinh nghiệm đánh quái " + an, "mbh-do"],
                  [
                    ", tốc độ nhận EXP và chân khí khi ngồi tăng " +
                      ao +
                      "; mỗi giây tự hồi HP " +
                      ap,
                  ],
                ],
                "mcb-trang",
                642,
                av + 18,
                470,
                50,
              )));
      }
    }),
    i(ak, "mui-vang-dai", 540, 94, 28.5, 295));
  let al = e({
    chu: "Bỏ qua giao diện trợ giúp này",
    x: 562,
    y: 659,
    vao: ak,
    onDoi: (am) => {
      let an = ag();
      an && an.actions && an.actions.setFlagHelp(am);
    },
  });
  return (
    o({
      kieu: "nho-vang",
      chu: a3,
      x: 897,
      y: 656,
      w: 223,
      h: 40,
      vao: ak,
      onBam: () => {
        (aj.an(), ah());
      },
    }),
    {
      show() {
        let am = ag(),
          an = am && am.store ? am.store.more.get(am.store.self.id) : null;
        (al.datBat(!!(an && an.skipHelp)), aj.hien());
      },
      close: () => aj.an(),
    }
  );
}
function Zn(ag, ah) {
  let ai = ag.guild ? ag.guild() : null,
    aj = ai && ai.env && ai.env.alert;
  aj && aj.tell ? aj.tell([ah]) : ag.alert([{ text: ah }]);
}
function at(ag, ah) {
  let ai = h("pop-ten", 418, 172, 444, 349),
    aj = g({
      x: ai.x,
      y: ai.y,
      w: ai.w,
      h: ai.h,
      nen: "pop-ten",
      dong: { x: 818, y: 162 },
      modal: !0,
    }),
    ak = aj.el;
  c(ak, J.trim().replace(/:$/, ""), "mbh-nhan mbh-giua", 490, 238, 300, 27);
  let al = s("input", "mbh-o-go mbh-giua mbh-co-ten");
  ((al.type = "text"),
    (al.maxLength = 12),
    (al.placeholder = ac("帮旗名字2-6字")),
    (al.autocomplete = "off"),
    (al.spellcheck = !1),
    al.setAttribute("aria-label", F),
    t(al, { x: 490, y: 270, w: 300, h: 30 }),
    ak.append(al));
  let am = j(ak, [""], "mcb-vang-nhieu", 458, 325, 364, 81),
    an = () => {
      let ao = al.value.normalize("NFC");
      ao === "" ? Zn(ah, M) : [...ao].length < 2 ? Zn(ah, N) : (aj.an(), ag.renameFlag(ao));
    };
  return (
    al.addEventListener("keydown", (ao) => ao.key === "Enter" && an()),
    o({ kieu: "to", chu: H, x: 435, y: 436, w: 200, h: 65, khe: { x: 10 }, vao: ak, onBam: an }),
    o({
      kieu: "to",
      chu: K,
      x: 645,
      y: 436,
      w: 200,
      h: 65,
      khe: { x: 10 },
      vao: ak,
      onBam: () => aj.an(),
    }),
    {
      show() {
        al.value = "";
        let ao = ag.flagInfo;
        am.textContent = "";
        for (let ap of L.replace(
          "10000000",
          String(ao ? Math.round(ao.renameCost) : 10000000),
        ).split("\x0a"))
          am.append(s("div", "", ap));
        aj.hien();
      },
      close: () => aj.an(),
    }
  );
}
function ct(ag) {
  let ah = h("nen-doi", 247, 40, 786, 670),
    ai = 1,
    aj = [1, 1, 1],
    ak = g({
      x: ah.x,
      y: ah.y,
      w: ah.w,
      h: ah.h,
      nen: "nen-doi",
      dong: { x: 989, y: 15 },
      modal: !0,
      den: !0,
      onDong: () => au(),
    }),
    al = ak.el;
  (c(al, "Chọn màu", "mbh-ngoc mbh-giua", 462, 76, 147, 27),
    c(al, "Xem cờ", "mbh-ngoc mbh-giua", 751, 76, 120, 27),
    ["mau-do", "mau-luc", "mau-lam"].forEach((av, aw) => i(al, av, 421, 120 + 67 * aw, 263, 39)));
  for (let [av, aw] of [
    [489, 111],
    [567, 178],
    [448, 245],
  ])
    i(al, "thumb", av, aw, 27, 57);
  let am = Y(al, 721.5, 112.5, 180, 180),
    an = t(s("div", "mbh-t mcb-vang-dong mbh-giua"), { x: 413, y: 322, w: 465, h: 27 });
  al.append(an);
  let ao = [267, 519, 771].map((ax, ay) => {
    let az = i(al, "the-thuong", ax, 359, 242, 281),
      aA = t(s("div", "mcb-the-ten"), { x: ax, y: 370, w: 242, h: 33 }),
      aB = u("Cờ cấp " + (ay + 1), "the");
    (aA.append(aB), al.append(aA));
    let aC = Y(al, ax + 27, 426, 187, 187);
    aC.classList.remove("hidden");
    let aD = c(al, "1/4", "mbh-so mbh-ngoc mbh-giua", ax + 90, 583, 64, 22),
      aE = V(al, ax + 3.25, 497, !1, () => as(ay + 1, -1)),
      aF = V(al, ax + 217.25, 497, !0, () => as(ay + 1, 1));
    return (
      tt(al, ax + 22, 419, 200, 200, () => ar(ay + 1)),
      { nen: az, t: aB, img: aC, chip: aD, prev: aE, next: aF }
    );
  });
  (o({
    kieu: "vang",
    chu: a8,
    x: 415,
    y: 640,
    w: 200,
    h: 65,
    khe: { x: 25 },
    vao: al,
    onBam: () => {
      (ai >= 1 && ai <= 3 && ag.flagInfo && ag.setFlagImage(ai * 10 + aj[ai - 1]), ak.dong());
    },
  }),
    o({
      kieu: "to",
      chu: K,
      x: 665,
      y: 640,
      w: 200,
      h: 65,
      khe: { x: 25 },
      vao: al,
      onBam: () => ak.dong(),
    }));
  function ap(ax) {
    let ay = aj[ax - 1],
      az = ao[ax - 1];
    (ae(az.img, ax * 10 + ay),
      (az.prev.disabled = ay === 1),
      (az.next.disabled = ay === 4),
      (az.chip.textContent = ay + "/4"));
  }
  function aq() {
    ao.forEach((ax, ay) => {
      let az = ay + 1 === ai;
      (ax.nen.classList.toggle("mcb-i-the-chon", az),
        ax.nen.classList.toggle("mcb-i-the-thuong", !az),
        ax.prev.classList.toggle("mcb-mui-v", az),
        ax.next.classList.toggle("mcb-mui-v", az),
        (ax.t.className = "mk-chu mk-chu--the" + (az ? "-chon" : "")));
    });
  }
  function ar(ax) {
    ((ai = ax), aq(), ae(am, ai * 10 + aj[ai - 1]), am.classList.remove("hidden"));
  }
  function as(ax, ay) {
    ((aj[ax - 1] = Math.min(4, Math.max(1, aj[ax - 1] + ay))),
      ap(ax),
      ax === ai && !am.classList.contains("hidden") && ae(am, ai * 10 + aj[ai - 1]));
  }
  function au() {
    for (let ax of [am, ...ao.map((ay) => ay.img)]) af(ax);
  }
  return {
    show() {
      let ax = ag.flagInfo;
      if (!ax) return;
      ((ai = Math.min(3, Math.max(1, ax.level))), aj.fill(1));
      let ay = ax.imageCost > 0 ? String(Math.round(ax.imageCost)) : "20000000";
      ((an.textContent = aa(a9, [ai, ai])
        .split("\x0a")
        .filter((az) => az !== "")
        .join("\x20")
        .replace("20000000", ay)),
        af(am),
        am.classList.add("hidden"),
        am.removeAttribute("src"));
      for (let az = 1; az <= 3; az++) ap(az);
      (aq(), ak.hien());
    },
    close: () => ak.dong(),
  };
}
function it(ag) {
  let ah = h("nen-tc", 194, 132, 892, 460),
    ai = g({
      x: ah.x,
      y: ah.y,
      w: ah.w,
      h: ah.h,
      nen: "nen-tc",
      dong: { x: 1042, y: 107 },
      modal: !0,
      den: !0,
    }),
    aj = ai.el,
    ak = 2,
    al = 1,
    am = 0,
    an = (aA, aB, aC) => {
      let aD = l({ ds: [aA], kieu: "ngang", x: aB, y: 170, vao: aj });
      return (
        (aD.nodes[0].style.width = aC + "px"),
        (aD.nodes[0].style.pointerEvents = "none"),
        n({ x: aB, y: 220, w: aC, h: 267, vao: aj }),
        aD
      );
    },
    ao = an("Cờ cấp 2", 214, 242),
    ap = t(s("div", "mbh-i mbh-i-co-khung"), { x: 236, y: 253, w: 200, h: 200 });
  aj.append(ap);
  let aq = Y(aj, 242.5, 259.5, 187, 187);
  aq.classList.remove("hidden");
  let ar = V(aj, 216.25, 332, !1, () => az(al - 1)),
    as = V(aj, 431.25, 332, !0, () => az(al + 1)),
    au = t(s("div", "mbh-i mbh-i-o-trang"), { x: 304, y: 414, w: 64, h: 30 });
  aj.append(au);
  let av = c(aj, "1/4", "mbh-so mbh-ngoc mbh-giua", 304, 418, 64, 22);
  (i(aj, "nen-mau", 482, 170, 333, 317), an("Yêu cầu", 824, 242));
  let aw = a6
      .split("\x0a")
      .map(
        (aA, aB) => (
          c(aj, aA.replace(/:$/, ""), "mbh-nhan", 835, 229.5 + 35 * aB, 90, 27),
          ot(aj, 921, 228 + 35 * aB, 135, 30, "0", "mcb-yc")
        ),
      ),
    ax = j(aj, [""], "mcb-vang-nhieu mcb-deu", 835, 403, 220, 75),
    ay = (aA) => () => {
      ai.an();
      let aB = ag();
      aB && aB.actions && aB.actions.flagUp(aA());
    };
  (o({
    kieu: "vang",
    chu: a4,
    x: 276,
    y: 507,
    w: 200,
    h: 65,
    khe: { x: 25 },
    vao: aj,
    onBam: ay(() => ak * 10 + al),
  }),
    o({
      kieu: "vang",
      chu: a5,
      x: 526,
      y: 507,
      w: 228,
      h: 65,
      khe: { x: 25 },
      vao: aj,
      onBam: ay(() => am),
    }),
    o({
      kieu: "to",
      chu: K,
      x: 804,
      y: 507,
      w: 200,
      h: 65,
      khe: { x: 25 },
      vao: aj,
      onBam: () => ai.an(),
    }));
  function az(aA) {
    ((al = Math.min(4, Math.max(1, aA))),
      ae(aq, ak * 10 + al),
      (ar.disabled = al === 1),
      (as.disabled = al === 4),
      (av.textContent = al + "/4"));
  }
  return {
    show(aA, aB) {
      ((ak = aA.level + 1),
        (am = aA.img),
        ao.datChu(0, "Cờ cấp " + ak),
        (ax.textContent = ""),
        ax.append(s("div", "", a7.replace("$0", String(ak)))),
        [-1, 2031, 2032, 2033, 2034].forEach((aC, aD) => {
          let aE = aB.find((aF) => aF.item === aC);
          aw[aD].textContent = aE ? String(aE.count) : "0";
        }),
        az(1),
        ai.hien());
    },
    close: () => ai.an(),
  };
}
function ht(ag, ah) {
  let ai = () => (ah.guild ? ah.guild() : null),
    aj = k({
      tieuDe: z,
      x: 175,
      y: 51,
      w: 938,
      h: 633,
      tieuDeW: 385,
      ten: "mcb-cb",
      onDong: () => aH(),
    }),
    ak = f(aj, { onClose: () => aH() }),
    al = aj.el;
  (i(al, "nen-cb", 195, 87, 898, 579),
    i(al, "nen-the-luc", 455, 144, 618, 87),
    i(al, "nen-cot", 215, 149, 220, 450));
  let am = c(al, "Thông tin Bang", "mcb-pill mbh-giua", 264, 107, 121, 27),
    an = s("button", "mcb-vung");
  ((an.type = "button"),
    t(an, { x: 242, y: 100, w: 165, h: 42 }),
    an.addEventListener("click", () => ah.openGuild && ah.openGuild()),
    al.append(an),
    (am.style.pointerEvents = "none"),
    c(al, "Danh sách cắm cờ", "mcb-pill mbh-giua", 695, 241, 137, 27),
    c(al, F + ":", "mbh-nhan", 225, 159, 195, 27));
  let ao = c(al, "", "mcb-slab mbh-xanh", 235, 193.5, 180, 25);
  c(al, G + ":", "mbh-nhan", 225, 226, 195, 27);
  let ap = c(al, "", "mcb-slab mbh-xanh", 235, 260.5, 180, 25),
    aq = Y(al, 235, 304, 180, 180);
  c(al, S, "mbh-nhan", 225, 498, 195, 27);
  let ar = c(al, "", "mcb-slab mbh-xanh", 235, 532.5, 180, 25),
    as = c(al, "", "mbh-cam", 225, 565, 205, 27);
  c(al, "Số cờ", "mbh-nhan", 470, 158.5, 40, 27);
  let au = c(al, "", "mcb-slab mbh-xanh", 519, 159.5, 60, 25),
    av = [
      ["mbh-tim", 627.3],
      ["mbh-xanh", 775],
      ["mbh-lam", 922.7],
    ].map(([aK, aL]) => c(al, "", "mcb-slab mbh-giua " + aK, aL - 24.5, 159.5, 152, 25));
  i(al, "thanh-khung", 475, 198, 578, 11.4);
  let aw = t(s("div", "mcb-thanh"), { x: nt, y: 199.4, w: Qn, h: 8.5 }),
    ax = ["mcb-i-thanh-tim", "mcb-i-thanh-luc", "mcb-i-thanh-lam"].map((aK) => {
      let aL = s("div", "mcb-thanh-doan " + aK);
      return (aw.append(aL), aL);
    });
  al.append(aw);
  let ay = A;
  jn.forEach(([aK, aL], aM) => c(al, ay[aM], "mbh-ngoc mbh-giua mbh-cat", aK, 282.5, aL, 27));
  let az = 0,
    aA = r({
      x: 445,
      y: 316,
      w: 1053 + p - 445,
      rong: 598,
      thanh: { x: 608, y: 3, h: 279 },
      h: 283,
      dongCao: 43,
      khe: 5,
      vao: al,
      veDong: (aK, aL, aM) => {
        (aM.classList.add("mbh-dong"), aM.classList.toggle("mbh-chon", aK.id === az));
        let aN = [
          [aK.sceneName, "mbh-vang"],
          [aK.x + "," + aK.y, "mbh-so mbh-vang"],
          [aK.taken ? aK.flagName : "", "mbh-vang"],
          [aK.taken ? String(aK.level) : "", "mbh-so mbh-vang"],
          [aK.taken ? aK.guildName : "", "mbh-vang"],
          [
            aK.taken
              ? Math.floor(Math.max(0, Math.min(1, aK.maxHp > 0 ? aK.hp / aK.maxHp : 0)) * 100) +
                "%"
              : "",
            "mbh-so mbh-vang",
          ],
        ];
        ((aM.textContent = ""),
          jn.forEach(([aO, aP], aQ) =>
            aM.append(
              t(s("div", "mcb-o " + aN[aQ][1], aN[aQ][0]), { x: aO - 445, y: 0, w: aP, h: 43 }),
            ),
          ),
          (aM.dataset.vlTap = "1"),
          (aM.onclick = () => {
            ((az = aK.id), aI());
          }));
      },
    }),
    aB = (aK, aL, aM) =>
      o({
        kieu: "nho",
        chu: aK,
        x: 215 + 173.6 * aL,
        y: 609,
        w: 163.6,
        h: 40,
        khe: { x: 10 },
        vao: al,
        onBam: aM,
      });
  (aB(Q, 0, () => aG.show()),
    aB(C, 1, () => aD.show()),
    aB(D, 2, () => aE.show()),
    aB(R, 3, () => {
      let aK = ag.flagInfo,
        aL = ai(),
        aM = aL && aL.store.info ? aL.store.info.upgrade : null;
      aK && aK.level < 3 && aM && aM.length > 0 ? aF.show(aK, aM) : ah.notice && ah.notice(a2);
    }));
  let aC = aB(B, 4, () => {
      az > 0 && ag.putFlag(az);
    }),
    aD = at(ag, ah),
    aE = ct(ag),
    aF = it(ai),
    aG = et(ai, () => {
      ak.visible || aJ();
    });
  function aH() {
    (aD.close(), aE.close(), aF.close());
  }
  function aI() {
    let aK = ag.flags,
      aL = ag.flagInfo;
    if (
      (aq.classList.toggle("hidden", !aL),
      (ao.textContent = aL ? aL.name : ""),
      (ap.textContent = aL ? aL.level + a1 : ""),
      aL && ae(aq, aL.img),
      !aK)
    ) {
      aA.datDs([], !0);
      return;
    }
    let aM = aK.points.length;
    ((ar.textContent = aK.mine + Z), (as.textContent = T.replace("$0", String(aM))));
    let [aN, aO] = aK.top,
      aP = en - aN.count - aO.count,
      aQ = (aY, aZ, b0) => (b0 > 0 || aY === 3 ? aZ : a0) + ":\x20" + b0 + Z;
    ((av[0].textContent = aQ(1, aN.name, aN.count)),
      (av[1].textContent = aQ(2, aO.name, aO.count)),
      (av[2].textContent = aQ(3, y, aP)),
      (au.textContent = en + Z));
    let aR = (aY) => (aY === 0 ? 0 : Math.trunc((aY / en) * 100) / 100),
      aS = aR(aN.count),
      aT = aR(aO.count),
      aU = [aN.count === 0 ? 1 : 400 * aS, aO.count === 0 ? 1 : 400 * aT, 400 * (1 - aS - aT)].map(
        (aY) => Math.max(0, Math.round(aY * 100) / 100),
      ),
      aV = 0;
    aU.forEach((aY, aZ) => {
      let b0 = (aY / 400) * Qn,
        b1 = ax[aZ];
      ((b1.style.left = aV + "px"),
        (b1.style.width = b0 + "px"),
        (b1.style.backgroundSize = "100% 100%"),
        b1.classList.toggle("hidden", b0 <= 0),
        (aV += b0));
    });
    let aW = aK.points;
    (aW.some((aY) => aY.id === az) || (az = aW.length > 0 ? aW[0].id : 0), aA.datDs(aW, !0));
    let aX = aW.find((aY) => aY.id === az);
    aC.datTat(!aX || aX.taken);
  }
  function aJ() {
    (ak.open(), ag.needFlags(!0));
    let aK = ai();
    (aK && aK.store && typeof aK.store.ask == "function" && aK.store.ask("info", !0), aI());
  }
  return (
    ag.on("flags", () => ak.visible && aI()),
    ag.on("flagInfo", () => ak.visible && aI()),
    {
      get visible() {
        return ak.visible;
      },
      open: aJ,
      enter() {
        let aK = ai(),
          aL = aK && aK.store ? aK.store.more.get(aK.store.self.id) : null;
        !aK || (aL && aL.skipHelp) ? (ak.visible ? ak.close() : aJ()) : aG.show();
      },
      close() {
        (ak.close(), aG.close());
      },
      closeDialogs() {
        aH();
      },
      render: aI,
    }
  );
}
function pt(ag) {
  let ah = ag.game && ag.game.partytask;
  !ah ||
    typeof ah.thayCo != "function" ||
    (ag.addStyle("css/m/bang-hoi.css"),
    ag.addStyle("css/m/co-bang.css"),
    (ah.mobile = !0),
    ah.thayCo(
      ht(ah.store, { ...ah.flagEnv, openGuild: () => ag.bus && ag.bus.emit("guild:open") }),
    ));
}
export { ht as createMFlagWindow, pt as dung };
