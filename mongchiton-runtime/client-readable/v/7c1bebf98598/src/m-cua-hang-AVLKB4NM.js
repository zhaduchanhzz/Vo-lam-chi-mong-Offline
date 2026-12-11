import { b as d, c as e, d as f } from "./chunk-YPO2W6AR.js";
import {
  A as g,
  B as h,
  C as i,
  F as l,
  L as m,
  ba as n,
  ea as o,
  p,
  q as s,
  u as t,
} from "./chunk-L26IDQ3S.js";
import { a as v, b, c as w } from "./chunk-ZA7VZY6M.js";
import "./chunk-HESLJQPC.js";
import "./chunk-XG4P5EDJ.js";
import "./chunk-7OQ5SQ62.js";
import "./chunk-YEEUHTDB.js";
import "./chunk-TQ7FALG4.js";
import "./chunk-PTNL3QRW.js";
import "./chunk-XMENDNK5.js";
import "./chunk-ZGMMHQJC.js";
import "./chunk-YONW573M.js";
import "./chunk-LTSCT4IL.js";
import { a as A, c as B, j as E } from "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import { a as G } from "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import { d as H } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { x as L } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var uo = L("/art/program526/skin/ui.tse/ui.ico.money.copper.png"),
  $ = 267,
  z = 70,
  lo = [0, 277],
  po = 70,
  J = 10,
  V = (O) => {
    let S = Math.floor(O),
      T = String(S).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return O > S ? T + ",5" : T;
  };
function wo(O) {
  let S = O.game && O.game.items,
    T = S && S.shop;
  if (!S || !T || !S.prompt) return;
  (O.addStyle("css/m/hanh-ly.css"),
    O.addStyle("css/m/thu-khoa.css"),
    O.addStyle("css/m/cua-hang.css"));
  let a0 = S.store,
    a1 = S.prompt,
    { cuaSoHoi: a2, dongHop: a3 } = f(),
    a4 = g({
      tieuDe: "Giao dịch",
      x: 12,
      y: 29,
      w: 628,
      h: 679,
      tieuDeW: 300,
      ten: "mch-cua-hang",
      onDong: () => T.close(),
    }),
    a5 = null,
    a6 = "";
  i({ x: 32, y: 111, w: 588, h: 517, vao: a4.el });
  let a7 = o({
      x: 42,
      y: 121,
      w: 573,
      h: 497,
      dongCao: po,
      khe: J,
      kieu: "tron",
      vao: a4.el,
      veDong: (al, am, an) => al.forEach((ap, aq) => an.append(ac(ap, aq))),
    }),
    a8 = l({ kieu: "nho", chu: "Bán", x: 66, y: 648, w: 150, vao: a4.el, onBam: () => aa("sell") }),
    a9 = l({
      kieu: "nho-vang",
      chu: "Mua",
      x: 256,
      y: 648,
      w: 150,
      vao: a4.el,
      onBam: () => aa("buy"),
    });
  l({
    kieu: "nho",
    chu: "Sửa đồ",
    x: 446,
    y: 648,
    w: 150,
    vao: a4.el,
    onBam: () => T.ui.repair && T.ui.repair(),
  });
  function aa(al) {
    let am = O.ui.classList.contains("it-mode-" + al);
    (T.ui.setMode(am ? "" : al), ab());
  }
  function ab() {
    (a9.classList.toggle("is-an", O.ui.classList.contains("it-mode-buy")),
      a8.classList.toggle("is-an", O.ui.classList.contains("it-mode-sell")));
  }
  typeof MutationObserver == "function" &&
    new MutationObserver(ab).observe(O.ui, { attributes: !0, attributeFilter: ["class"] });
  function ac(al, am) {
    let an = a0.def(al.id),
      ap = s(p("div", "mch-o"), { x: lo[am], y: 0, w: $, h: z });
    ((ap.dataset.vlTap = "1"), t(ap, $, z, { x: 0, y: J }));
    let aq = !!an && T.actions.unfit(an);
    (n({
      x: 5,
      y: 5,
      hinh: an ? G(an.icon) : "",
      nhan: an ? an.name : "",
      vao: ap,
    }).el.classList.toggle("mhl-unfit", aq),
      ap.append(
        s(p("div", "mch-ten", an ? an.name : ""), { x: 85, y: 5, w: 177, h: 27 }),
        s(p("div", "mhl-nhan-tien", "Đồng"), { x: 85, y: 36.5, w: 45, h: 27 }),
      ));
    let ar = s(p("span", "mch-xu"), { x: 135, y: 43, w: 20, h: 14 });
    return (
      (ar.style.backgroundImage = 'url("' + uo + "\x22)"),
      ap.append(ar, s(p("div", "mch-gia", String(al.price)), { x: 160, y: 39, w: 100, h: 22 })),
      ap.addEventListener("click", () => ad(al)),
      ap.addEventListener("contextmenu", (as) => {
        (as.preventDefault(), ae(al, ap));
      }),
      ap
    );
  }
  function ad(al) {
    (S.tooltip.hide(),
      T.buy(al),
      a0.bus && typeof a0.bus.emit == "function" && a0.bus.emit("shop:item", { id: al.id }));
  }
  function ae(al, am) {
    let an = {
      slot: a0.shop ? a0.shop.items.indexOf(al) : -1,
      id: al.id,
      count: 1,
      quality: 1,
      dur: 0,
      innate: 0,
      stars: [],
      opts: [],
      typeTip: 0,
    };
    S.tooltip.show(
      al.id,
      () => {
        let ap = a0.def(al.id);
        return !ap || !a0.shop
          ? null
          : E(ap, an, {
              level: a0.level,
              sex: a0.sex,
              party: a0.party,
              desc: a0.desc(al.id),
              where: "bag",
            });
      },
      0,
      0,
      {
        anchor: am,
        actions: [{ label: "Mua", action: () => T.buy(al) }],
        compare: S.compareFor ? S.compareFor(an) : null,
      },
    );
  }
  function af() {
    let al = a0.shop,
      am = al
        ? al.shopType === v
          ? b.map((aq) => B[aq])
          : w[al.shopType]
            ? [w[al.shopType]]
            : []
        : [],
      an = al && al.shopType === v ? Math.max(0, b.indexOf(T.party)) : 0,
      ap = am.join("|");
    (ap !== a6 &&
      ((a6 = ap),
      a5 && a5.nodes.forEach((aq) => aq.remove()),
      (a5 = h({
        ds: am,
        x: 32,
        y: 61,
        buoc: 147.3,
        vao: a4.el,
        chon: an,
        onChon: (aq) => {
          a0.shop && a0.shop.shopType === v && ((T.party = b[aq]), T.render(), a7.vs.setOffset(0));
        },
      })),
      a5.nodes.forEach((aq) => {
        aq.style.width = "146.3px";
      })),
      a5 && a5.datChon(an));
  }
  function ag() {
    if (!a4.mo) return;
    af();
    let al = T.buildList(),
      am = [];
    for (let an = 0; an < al.length; an += 2) am.push(al.slice(an, an + 2));
    a7.datDs(am, !0);
  }
  T.open = () => {
    ((T.visible = !0), a4.hien(), a7.vs.setOffset(0));
  };
  let ah = T.afterClose.bind(T);
  T.afterClose = () => {
    (a4.an(), a3(), ah());
  };
  let ai = T.render.bind(T);
  ((T.render = () => {
    (ai(), ag());
  }),
    a0.onChange((al) => {
      al === "shop" && !a0.shop && a3();
    }));
  let aj = a1.hide.bind(a1);
  a1.hide = () => {
    (a3(), aj());
  };
  let ak = a1.trade.bind(a1);
  ((a1.trade = (al) => {
    if (!al || !al.def) {
      ak(al);
      return;
    }
    let am = a2({ tieuDe: al.title, x: 409, y: 226, w: 444, h: 320, tieuDeW: 268, ten: "mch-hop" });
    (e(am), am.them(s(p("div", "mch-hop-nen"), { x: 439, y: 280, w: 394, h: 151 })));
    let an = n({ x: 439, y: 312, hinh: G(al.def.icon), nhan: al.name, vao: am.el });
    H(an.el, () => ({ id: al.def.id }));
    let ap = d(am, al.name, "mhl-trai mch-hop-ten", 449, 280, 374, 27);
    ap.style.color = al.color && al.color !== A[1] ? al.color : "";
    for (let [ax, ay] of [
      ["Giá", 313.5],
      ["Tổng", 353.5],
      ["Số lượng", 398],
    ])
      am.them(s(p("div", "mch-hop-nhan", ax), { x: 509, y: ay, w: 70, h: 27 }));
    let aq = (az) => {
        let aA = s(p("div", "mch-hop-so"), { x: 589, y: az, w: 233, h: 22 });
        return (am.them(aA), aA);
      },
      ar = (az, aA, aB) => {
        if (((az.textContent = V(aA)), aB > 0)) {
          let aC = p("span", "mch-hop-thue", " + " + V(aB));
          az.append(aC);
        }
      },
      as = aq(316),
      at = aq(356);
    ar(as, al.price, al.tax ? al.tax(1) : 0);
    let au = Math.max(1, Math.floor(al.max)),
      av = (az) => ar(at, al.total(az), al.tax ? al.tax(az) : 0),
      aw = m({
        x: 579,
        y: 392,
        w: 132,
        khe: 10,
        min: 1,
        max: au,
        giaTri: Math.min(au, Math.max(1, Math.floor(al.value || 1))),
        vao: am.el,
        onDoi: av,
      });
    (t(aw.el.children[1], 132, 39, { x: 10, y: 40 }),
      av(aw.giaTri),
      l({
        kieu: "to",
        chu: "Đồng ý",
        x: 425,
        y: 461,
        w: 200,
        vao: am.el,
        onBam: () => {
          let az = aw.giaTri;
          (a3(), al.onOk(az));
        },
      }),
      l({ kieu: "to", chu: "Hủy", x: 635, y: 461, w: 200, vao: am.el, onBam: () => a3() }),
      am.hien());
  }),
    a0.onChange((al) => {
      (al === "defs" || al === "self") && ag();
    }));
}
export { wo as dung };
