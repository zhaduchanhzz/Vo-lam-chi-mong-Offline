import {
  A as c,
  B as d,
  C as e,
  D as f,
  F as g,
  I as h,
  L as i,
  R as j,
  ba as k,
  ca as l,
  p as m,
  q as n,
  u as o,
} from "./chunk-L26IDQ3S.js";
import { a as p, b as q, c as r } from "./chunk-YEEUHTDB.js";
import { b as s } from "./chunk-TQ7FALG4.js";
import { e as t } from "./chunk-PTNL3QRW.js";
import { e as u } from "./chunk-YONW573M.js";
import { l as v } from "./chunk-LTSCT4IL.js";
import { n as w } from "./chunk-JDZN5XQZ.js";
import { B as y, a as z, p as A, q as C, t as D } from "./chunk-QG56HPWB.js";
import { a as F } from "./chunk-NR7G7JTR.js";
import { d as G } from "./chunk-6R4OMS7L.js";
import { i as H } from "./chunk-HROAJWRT.js";
import { c as J, g as L } from "./chunk-QNC2KIPX.js";
import { j as M } from "./chunk-M2HFZX25.js";
import { x as O } from "./chunk-DUIZS5LM.js";
var Gt = [
  { chu: "Đồng", x: 673, y: 473, hinh: "/art/program526/skin/ui.tse/ui.ico.money.copper.png" },
  {
    chu: "TPoint",
    key: "gold",
    x: 868,
    y: 473,
    hinh: "/art/program526/skin/ui.tse/ui.ico.money.silver.png",
  },
  {
    chu: "TPoint khóa",
    key: "locked",
    x: 673,
    y: 533,
    hinh: "/art/program526/skin/ui.tse/ui.ico.money.lijin.png",
  },
];
function ae(P, Q, R) {
  let S = P.el.querySelector(":scope > .mk-che");
  if (!S) return;
  let V = () => {
      if (!S.isConnected) {
        W.disconnect();
        return;
      }
      let X = S.getBoundingClientRect(),
        Z = S.offsetWidth / (X.width || 1),
        a0 = "M0 0H" + S.offsetWidth + "V" + S.offsetHeight + "H0Z";
      for (let a1 of [Q.root, Q.root2]) {
        let a2 = a1.getBoundingClientRect();
        !a1.classList.contains("hidden") &&
          a2.width > 0 &&
          (a0 +=
            "M" +
            (a2.left - X.left) * Z +
            "\x20" +
            (a2.top - X.top) * Z +
            "h" +
            a2.width * Z +
            "v" +
            a2.height * Z +
            "h" +
            -a2.width * Z +
            "Z");
      }
      if (R && Date.now() < R.het) {
        let a3 = R.el.getBoundingClientRect();
        a3.width > 0 &&
          (a0 +=
            "M" +
            (a3.left - X.left) * Z +
            "\x20" +
            (a3.top - X.top) * Z +
            "h" +
            a3.width * Z +
            "v" +
            a3.height * Z +
            "h" +
            -a3.width * Z +
            "Z");
      }
      S.style.clipPath = "path(evenodd, '" + a0 + "\x27)";
    },
    W = new MutationObserver(V);
  for (let X of [Q.root, Q.root2])
    W.observe(X, { attributes: !0, attributeFilter: ["style", "class"], childList: !0 });
  (V(), R && setTimeout(V, Math.max(0, R.het - Date.now()) + 5));
}
function B(P, Q, R, S, V, W, X) {
  let Z = n(m("div", "mhl-chu " + (R || ""), Q), { x: S, y: V, w: W, h: X });
  return (P.them(Z), Z);
}
function Et(P) {
  P.cs.insertBefore(f({ x: 0, y: 46, w: P.w, h: P.h - 46, kieu: "toi" }), P.cs.children[1]);
}
function Xt() {
  let P = null,
    Q = () => {
      P && (P.huy(), (P = null));
    };
  function R(S) {
    Q();
    let V = c({
      ...S,
      hoaVan: !1,
      ten: S.ten || "mhl-hop",
      onDong: () => {
        (Q(), S.onDong && S.onDong());
      },
    });
    return (
      (V.el.dataset.stack = "modal"),
      (V.el.style.zIndex = "54"),
      V.el.insertBefore(m("div", "mk-che"), V.el.firstChild),
      (P = V),
      V
    );
  }
  return { cuaSoHoi: R, dongHop: Q };
}
function Kt(P) {
  let Q = P.dx || 0,
    R = P.dy || 0,
    S = c({
      tieuDe: "",
      x: P.x != null ? P.x : 684,
      y: P.y != null ? P.y : 184,
      w: 450,
      h: P.h || 424,
      tieuDeW: 250,
      hoaVan: !1,
      ten: P.ten || "mhl-mo-rong",
    });
  P.nenToi && Et(S);
  let V = (a7, a8, a9, aa, ab, ac) => B(S, a7, a8, a9 + Q, aa + R, ab, ac),
    W = V("", "mhl-chu-vien", 704, 208, 410, 27);
  e({ x: 725.5 + Q, y: 245 + R, w: 123, h: 184, vao: S.el });
  let X = V("", "mhl-chu-cam", 729.5, 245, 115, 54),
    Z = k({ x: 757 + Q, y: 299 + R, vao: S.el }),
    a0 = V("", "mhl-dem", 742, 362, 90, 15),
    a1 = { itemId: 0, have: 0 };
  G(Z.el, () => (a1.itemId > 0 ? { id: a1.itemId, count: Math.max(a1.have, 1) } : null));
  let a2 = g({
    kieu: "nho",
    chu: P.text.buy,
    x: 736.5 + Q,
    y: 379 + R,
    w: 100,
    vao: S.el,
    onBam: () => P.onMua(a1.itemId),
  });
  V(P.text.how, "mhl-chu-cam", 858.5, 245, 234, 27);
  let a3 = V("", "mhl-chu-ngoc mhl-trai", 858.5, 277, 234, 108);
  S.them(n(m("div", "mhl-ke"), { x: 704 + Q, y: 438.5 + R, w: 410, h: 1 }));
  let a4 = V("", "mhl-chu-cam", 704, 449, 410, 27),
    a5 = V("", "mhl-chu-xanh", 704, 476, 410, 27),
    a6 = g({
      kieu: "to",
      chu: P.text.ok,
      x: 704 + Q,
      y: 523 + R,
      w: 200,
      vao: S.el,
      onBam: () => P.onDongY(),
    });
  return (
    g({
      kieu: "to",
      chu: P.text.cancel,
      x: 914 + Q,
      y: 523 + R,
      w: 200,
      vao: S.el,
      onBam: () => P.onHuy(),
    }),
    {
      w: S,
      ve(a7) {
        ((a1 = a7),
          S.tieuDe(a7.title),
          (W.textContent = a7.need),
          W.classList.toggle("is-thieu", !a7.enough),
          (X.textContent = a7.name),
          Z.datDo({ hinh: a7.def ? F(a7.def.icon) : "", tat: !a7.enough, nhan: a7.name }),
          (a0.textContent = a7.have + "/" + a7.needN),
          a2.classList.toggle("hidden", a7.hideMua),
          (a3.textContent = a7.ways.join("\x0a")),
          (a4.textContent = a7.ask),
          (a5.textContent = a7.gain),
          a6.datTat(!a7.enough));
      },
    }
  );
}
function le(a0) {
  let a1 = a0.game && a0.game.items;
  if (!a1 || !a1.bag || !a1.store || !a1.actions) return;
  a0.addStyle("css/m/hanh-ly.css");
  let { bus: a2 } = a0,
    a3 = a1.bag,
    a4 = a1.store,
    a5 = a1.actions,
    a6 = a1.tooltip,
    a7 = a1.prompt,
    a8 = a3.ui.expand,
    a9 = { gold: 0, locked: 0 };
  a2.on("wallet:state", (aR) => {
    ((a9.gold = Number(aR && aR.gold) || 0), (a9.locked = Number(aR && aR.locked) || 0), aB());
  });
  let aa = 0,
    ab = null,
    ac = null,
    ad = { slot: 0, el: null },
    af = (aR) => a4.pageStart(Math.floor(aR / A)) + (aR % A),
    ag = () => !!(a1.picking && a1.picking());
  function ah(aR) {
    let aS = a4.slots.get(af(aR)),
      aT = aS ? a4.def(aS.id) : void 0;
    if (!aS || !aT) return {};
    let aU = a5.unfit(aT);
    return {
      hinh: F(aT.icon),
      so: aS.count,
      pc: aS.quality >= 2 ? aS.quality : "",
      khoa: !!aS.bind && !aU,
      nhan: aT.name,
      hetHan: y(aS),
    };
  }
  function ai(aR) {
    let aS = Date.now();
    aR.cells.forEach((aT, aU) => {
      let aV = af(aR.trang * A + aU),
        aW = a4.slots.get(aV),
        aX = aW ? a4.def(aW.id) : void 0;
      ((aT.el.dataset.slot = aW ? String(aV) : ""),
        aT.el.classList.toggle("mhl-unfit", !!aX && a5.unfit(aX)),
        aT.el.classList.toggle(
          "mhl-hong",
          !!(aX && aX.kind === D && aW.durMax > 0 && aW.dur <= 0),
        ));
      let aY = aT.el.querySelector(".mhl-cd"),
        aZ = aW ? a4.cooldownLeft(aW.id, aS) : 0;
      if ((aY && aY.anim && (aY.anim.cancel(), (aY.anim = null)), aZ > 0)) {
        aY || ((aY = m("div", "mhl-cd")), aT.el.append(aY));
        let b0 = Math.max((a4.cooldowns.get(aW.id) || {}).total || aZ, aZ);
        typeof aY.animate == "function" &&
          (aY.anim = aY.animate(w((1 - aZ / b0) * 360), { duration: aZ, easing: "linear" }));
      }
    });
  }
  function aj(aR, aS, aT) {
    let aU = af(aR);
    ad = { slot: aU, el: aT };
    let aV = a3.bagViews[0];
    ((aV.slot = aU),
      aV.root.dispatchEvent(
        new MouseEvent("click", {
          bubbles: !0,
          cancelable: !0,
          clientX: aS.clientX,
          clientY: aS.clientY,
        }),
      ),
      aG(),
      aF());
  }
  function ak(aR, aS) {
    let aT = a4.slots.get(aR);
    aT &&
      a6.show(aT.id, () => a5.describe(aR), 0, 0, {
        anchor: aS,
        compare: () => a5.describeWorn(aR),
      });
  }
  let al = (aR, aS) => (!v(aR) && a3.visible && ab && ab.mo ? ab.cs : aS),
    am = a5.press.bind(a5);
  a5.press = (aR, aS, aT, aU = null) => {
    if (a5.now() < a5.dcUntil) {
      am(aR, aS, aT, aU);
      return;
    }
    a5.dcUntil = a5.now() + u;
    let aV = ad.slot === aR && ad.el ? ad.el : aU;
    ad = { slot: 0, el: null };
    let aW = a5.at(aR);
    aW &&
      a6.show(aW.it.id, () => a5.describe(aR), 0, 0, {
        anchor: al(aR, aV),
        compare: () => a5.describeWorn(aR),
        actions: a5.menuEntries(aR),
      });
  };
  let an = null,
    ao = -1,
    ap = null,
    aq = null,
    ar = null,
    as = [];
  function au() {
    ((ab = c({
      tieuDe: "Hành lý",
      x: 653,
      y: 87,
      w: 537,
      h: 569,
      tieuDeW: 327,
      ten: "mhl-hanh-ly",
      onDong: () => a3.close(),
    })),
      e({ x: 673, y: 128, w: 380, h: 342, vao: ab.el }),
      (ap = az(678, 133, { x: 672, y: 443 }, ab.el)));
    for (let aT of Gt) {
      let aU = n(m("div", "mhl-nhan-tien", aT.chu), { x: aT.x, y: aT.y, w: 185, h: 27 });
      (ab.them(aU),
        as.push(h({ x: aT.x, y: aT.y + 27, w: 184, h: 30, hinh: O(aT.hinh), so: 0, vao: ab.el })));
    }
    ((ar = g({
      kieu: "nho",
      chu: aw(".mall-bag-withdraw", "Rút Tpoint"),
      x: 868,
      y: 540,
      w: 185,
      khe: { y: 11 },
      vao: ab.el,
      onBam: () => a2.emit("mall:m-rut"),
    })),
      ar.classList.add("mhl-rut-nut"));
    let aR = 91.25;
    ([
      ["Sắp xếp", (aV) => ax(aV)],
      ["Khóa", () => a2.emit("bagpass:m", { what: "mo" })],
      ["Bán hàng", () => ay()],
      ["Tách", () => a1.pickOnce((aV) => a5.askSplit(aV))],
    ].forEach(([aV, aW], aX) => {
      let aY = g({
        kieu: "nho",
        chu: aV,
        x: 673 + aX * 96.25,
        y: 596,
        w: aR,
        khe: { x: 5, y: 11, lap: [aX === 0 ? 0 : 2.5, aX === 3 ? 5 : 2.5] },
        vao: ab.el,
        onBam: () => aW(aY),
      });
      aY.classList.add("mhl-nut-hang");
    }),
      (aq = g({
        kieu: "nho",
        chu: "Mở rộng",
        x: 1063,
        y: 596,
        w: 107,
        khe: { x: 10, y: 10, lap: [5, 0] },
        vao: ab.el,
        onBam: () => a8.show(),
      })),
      aq.classList.add("mhl-nut-hang"));
    let aS = a0.game.withdraw;
    (aS && typeof aS.onChange == "function" && aS.onChange(() => av()), av());
  }
  function av() {
    if (ar) {
      let aR = a0.game.withdraw;
      ar.classList.toggle("hidden", !(aR && aR.state && aR.state.available));
    }
  }
  function aw(aR, aS) {
    let aT = a3.body.querySelector(aR);
    return aT && aT.textContent ? aT.textContent : aS;
  }
  function ax(aR) {
    (a4.sort(), aR.datTat(!0), setTimeout(() => aR.datTat(!1), 5000));
  }
  function ay() {
    let aR = a3.body.querySelector(".st-bag-mine");
    aR && !aR.classList.contains("hidden") && aR.click();
  }
  function az(aR, aS, aT, aU) {
    let aV = l({
      x: aR,
      y: aS,
      cot: 6,
      hang: 5,
      buocX: 62,
      buocY: 62,
      tong: a4.pages * A,
      dem: aT,
      layDo: ah,
      vao: aU,
      onBam: (aW, aX) => aj(aW, aX, aV.cells[aW % A].el),
      onGiu: (aW) => ak(af(aW), al(af(aW), aV.cells[aW % A].el)),
      keo: {
        loai: "tui",
        slotOf: af,
        duocKeo: () =>
          !ag() &&
          !a5.ui.sellMode() &&
          !(a5.ui.move && a5.ui.move.from() !== 0) &&
          !document.querySelector(".mk-frame.mdq-kham:not(.hidden)"),
        batDau: () => {
          a6.hideNow();
        },
        nhan: (aW, aX, aY) => {
          aW === "tui"
            ? a5.dropOn(aX, aY)
            : aW === "kho" &&
              a0.game.depot &&
              a0.game.depot.store.slots.has(aX) &&
              a0.game.depot.store.fetch(aX, aY);
        },
      },
      onTrang: (aW) => {
        ((aa = aW), aF());
      },
    });
    return aV;
  }
  function aA() {
    let aR = a4.pages;
    (aR !== ao &&
      ((ao = aR),
      an && an.nodes.forEach((aS) => aS.remove()),
      (an = d({
        ds: Array.from({ length: aR }, (aS, aT) => String(aT + 1)),
        x: 1063,
        y: 128,
        kieu: "trang",
        vao: ab.el,
        onChon: (aS) => {
          ((aa = aS), aF());
        },
      })),
      aq.classList.toggle("hidden", aR >= C),
      an.nodes[0].classList.add("mhl-the-dau")),
      an.datChon(aa));
  }
  function aB() {
    as.length !== 0 && (as[0].datSo(a4.copper), as[1].datSo(a9.gold), as[2].datSo(a9.locked));
  }
  let aC = null,
    aD = null;
  function aE() {
    ((ac = c({
      tieuDe: "Chọn vật phẩm",
      x: 448,
      y: 139,
      w: 420,
      h: 439,
      tieuDeW: 327,
      ten: "mhl-chon",
      onDong: () => {
        (a1.pickOnce(null), a3.close());
      },
    })),
      e({ x: 468, y: 180, w: 380, h: 318, vao: ac.el }),
      (aC = az(473, 185, null, ac.el)));
    let aR = g({
      kieu: "nho",
      chu: "Sắp xếp",
      x: 468,
      y: 518,
      w: 97.5,
      vao: ac.el,
      onBam: () => ax(aR),
    });
    g({
      kieu: "nho",
      chu: "Tách",
      x: 750.5,
      y: 518,
      w: 97.5,
      vao: ac.el,
      onBam: () => a1.pickOnce((aT) => a5.askSplit(aT)),
    });
    let aS = (aT, aU, aV) => {
      let aW = n(m("button", "mhl-mui " + aT), { x: aU, y: 520.5, w: 17.5, h: 35 });
      ((aW.type = "button"),
        aW.setAttribute("aria-label", aV < 0 ? "Trang trước" : "Trang sau"),
        o(aW, 17.5, 35, { x: 15 }),
        aW.addEventListener("click", () => {
          ((aa = Math.max(0, Math.min(a4.pages - 1, aa + aV))), aF());
        }),
        ac.them(aW));
    };
    (aS("mhl-mui-trai", 585.5, -1),
      aS("mhl-mui-phai", 713, 1),
      (aD = n(m("div", "mhl-trang-o"), { x: 618, y: 523, w: 80, h: 30 })),
      ac.them(aD));
  }
  function aF() {
    if (a3.visible) {
      aa = Math.max(0, Math.min(a4.pages - 1, aa));
      for (let aR of [ap, aC]) aR && (aR.datTong(a4.pages * A), aR.sangTrang(aa), ai(aR));
      if (ab && ab.mo) {
        aA();
        let aS = 0,
          aT = a4.pageStart(aa);
        for (let aU = 0; aU < A; aU++) aS += a4.slots.has(aT + aU) ? 1 : 0;
        (ap.datDem(aS, A), aB());
      }
      aD && (aD.textContent = aa + 1 + "/" + a4.pages);
    }
  }
  function aG() {
    a3.visible &&
      (ag() ? (ac || aE(), ab && ab.an(), ac.hien()) : (ab || au(), ac && ac.an(), ab.hien()));
  }
  ((a3.open = () => {
    (!a3.visible && H()) || (a3.visible || (aa = 0), (a3.visible = !0), aG(), aF());
  }),
    (a3.close = () => {
      a3.visible && ((a3.visible = !1), ab && ab.an(), ac && ac.an(), a3.afterClose());
    }),
    (a3.toggle = () => {
      let aR = ag() ? ac : ab;
      a3.visible && aR && aR.mo && !M(aR.el) ? a3.close() : a3.open();
    }));
  let aH = a1.pickOnce;
  ((a1.pickOnce = (aR) => {
    (aH(aR), aG(), aF());
  }),
    a4.onChange((aR) => {
      (aR === "bag" || aR === "defs" || aR === "cooldown" || aR === "self" || aR === "expand") &&
        aF();
    }));
  let { cuaSoHoi: aI, dongHop: aJ } = Xt(),
    aK = a7.hide.bind(a7);
  ((a7.hide = () => {
    (aJ(), aK());
  }),
    (a7.ask = (aR) => {
      let aS = Math.max(1, Math.floor(aR.max)),
        aT = Math.min(aS, Math.max(1, Math.floor(aR.value || 1)));
      if (aR.stepMax != null) {
        let aW = aI({ tieuDe: aR.title, x: 660, y: 268, w: 450, h: 228, tieuDeW: 220 });
        B(aW, aR.text, "mhl-chu-ngoc", 690, 315, 394, 27);
        let aX = i({ x: 777, y: 352, w: 110, khe: 10, min: 1, max: aS, giaTri: aT, vao: aW.el });
        (o(aX.el.children[1], 110, 39, { x: 10, y: 40 }),
          g({
            kieu: "to",
            chu: "Đồng Ý",
            x: 682,
            y: 411,
            w: 200,
            khe: { x: 10, lap: [0, 5] },
            vao: aW.el,
            onBam: () => {
              let aY = aX.giaTri;
              (aJ(), aR.onOk(aY));
            },
          }),
          g({
            kieu: "to",
            chu: "Hủy",
            x: 892,
            y: 411,
            w: 200,
            khe: { x: 10, lap: [5, 0] },
            vao: aW.el,
            onBam: () => aJ(),
          }),
          aW.hien());
        return;
      }
      let aU = aI({ tieuDe: aR.title, x: 450, y: 263, w: 450, h: 256, tieuDeW: 300 });
      (e({ x: 470, y: 302, w: 410, h: 111, vao: aU.el }),
        B(aU, aR.text, "mhl-chu-vang", 478, 305, 394, 44));
      let aV = i({ x: 565, y: 351, w: 110, khe: 10, min: 1, max: aS, giaTri: aT, vao: aU.el });
      (o(aV.el.children[1], 110, 39, { x: 10, y: 40 }),
        g({
          kieu: "vang",
          chu: "Đồng ý",
          x: 505.5,
          y: 434,
          w: 150,
          vao: aU.el,
          onBam: () => {
            let aY = aV.giaTri;
            (aJ(), aR.onOk(aY));
          },
        }),
        g({ kieu: "to", chu: "Hủy", x: 695.5, y: 434, w: 150, vao: aU.el, onBam: () => aJ() }),
        aU.hien());
    }),
    (a7.confirm = (aR) => {
      let aS = aI({ tieuDe: aR.title, x: 404, y: 210, w: 473, h: 300, tieuDeW: 309 });
      if (
        (Et(aS),
        e({ x: 424, y: 254, w: 433, h: 151, vao: aS.el }),
        B(aS, aR.text, "mhl-chu-vang", 434, 262, 413, 40),
        aR.item)
      ) {
        let aV = B(aS, aR.item.name, "", 434, 306, 413, 27);
        aV.style.color = aR.item.color || "";
      }
      aR.info && B(aS, aR.info, "mhl-chu-xanh", 434, 340, 413, 54);
      let aT = !1,
        aU = () => {
          aT || ((aT = !0), aJ(), aR.onOk());
        };
      if (
        (aR.swap
          ? (g({ kieu: "to", chu: "Hủy", x: 431, y: 425, w: 200, vao: aS.el, onBam: () => aJ() }),
            g({ kieu: "vang", chu: "Đồng ý", x: 650, y: 425, w: 200, vao: aS.el, onBam: aU }))
          : g({ kieu: "vang", chu: "Đồng ý", x: 541, y: 425, w: 200, vao: aS.el, onBam: aU }),
        aS.hien(),
        aR.enterKey)
      ) {
        let aW = (aX) => {
          if (!aS.el.isConnected) {
            window.removeEventListener("keydown", aW, !0);
            return;
          }
          let aY = aX.target;
          !(aX.code === "Enter" || aX.code === "NumpadEnter" || aX.key === "Enter") ||
            L() > 0 ||
            (aY &&
              (aY.tagName === "INPUT" ||
                aY.tagName === "TEXTAREA" ||
                aY.isContentEditable === !0)) ||
            (aX.preventDefault(), aX.stopImmediatePropagation(), aX.repeat || (J(aX.key), aU()));
        };
        window.addEventListener("keydown", aW, !0);
      }
    }));
  let aL = a5.ui.destroyTip,
    aM = null;
  aL.show = (aR = s) => {
    if ((aL.setText(aR), (aL.visible = !0), aM)) return;
    let aS = j({
      tieuDe: "【" + z["温馨提示"] + "】",
      chu: aR.split("<br>").join("\x0a"),
      huy: null,
      nenToi: !0,
    });
    ((aM = aS),
      aS.then(() => {
        aM === aS && ((aM = null), (aL.visible = !1));
      }));
  };
  let aN = aL.hide.bind(aL);
  aL.hide = () => {
    let aR = aM;
    ((aM = null), aR && aR.dong(), aN());
  };
  let aO = null;
  a8.show = () => {
    (aO || (aO = aQ()), aO.ve(), aO.w.hien());
  };
  let aP = a8.hide.bind(a8);
  ((a8.hide = () => {
    (aO && aO.w.an(), aP());
  }),
    a4.onChange((aR) => {
      aO && aO.w.mo && (aR === "bag" || aR === "defs" || aR === "expand") && aO.ve();
    }));
  function aQ() {
    let aR = r(a4),
      aS = Kt({
        text: { buy: aR.text.buy, how: aR.text.how, ok: aR.text.ok, cancel: aR.text.cancel },
        onMua: (aT) => a2.emit("mall:quote", { itemId: aT }),
        onDongY: () => {
          r(a4).enough && (a8.hide(), a4.expand());
        },
        onHuy: () => a8.hide(),
      });
    return {
      w: aS.w,
      ve() {
        let aT = r(a4),
          aU = aT.def ? aT.def.name : "";
        aS.ve({
          title: aT.text.title,
          need: q(aT.text.need, [aT.page, aT.need, aU]),
          name: aU,
          def: aT.def,
          itemId: aT.itemId,
          have: aT.have,
          needN: aT.need,
          enough: aT.enough,
          hideMua: aT.itemId === p,
          ways: [aT.text.way1, aT.text.way2].concat(aT.normal ? [aT.text.way3] : []),
          ask: q(aT.text.ask, [aT.page]),
          gain: aT.text.gain,
        });
      },
    };
  }
  (a2.on("mount:m-hoc", (aR) => {
    if (!aR || typeof aR.run != "function") return;
    let aS = aI({
      tieuDe: t("RideSkillStudyPanel#学习坐骑技能"),
      x: 83,
      y: 159,
      w: 444,
      h: 348,
      tieuDeW: 250,
    });
    (B(aS, t("RideSkillStudyPanel#坐骑学习技能"), "mhl-chu-ngoc", 108, 193, 394, 27),
      e({ x: 103, y: 230, w: 404, h: 83, vao: aS.el }));
    let aT = a4.def(aR.id),
      aU = k({ x: 112.8, y: 240, hinh: aT ? F(aT.icon) : "", nhan: aT ? aT.name : "", vao: aS.el });
    (G(aU.el, () => ({ id: aR.id, count: 1 })),
      B(
        aS,
        t("RideSkillStudyPanel#确定坐骑学习技能"),
        "mhl-chu-xanh mhl-trai",
        182.8,
        256.5,
        314.5,
        27,
      ),
      B(
        aS,
        t("RideSkillStudyPanel#坐骑技能学习面板注意1"),
        "mhl-chu-cam mhl-trai",
        108,
        323,
        394,
        81,
      ),
      g({
        kieu: "to",
        chu: t("#确定"),
        x: 100,
        y: 424,
        w: 200,
        vao: aS.el,
        onBam: () => {
          (aJ(), aR.run());
        },
      }),
      g({ kieu: "to", chu: t("#取消"), x: 310, y: 424, w: 200, vao: aS.el, onBam: () => aJ() }),
      aS.hien());
  }),
    a2.on("self:info", () => {
      ad = { slot: 0, el: null };
    }));
}
export { ae as a, B as b, Et as c, Xt as d, Kt as e, le as f };
