import { c, d } from "./chunk-YPO2W6AR.js";
import {
  A as e,
  B as f,
  C as g,
  F as h,
  H as i,
  L as k,
  ba as n,
  ea as q,
  p as r,
  q as s,
} from "./chunk-L26IDQ3S.js";
import { e as t, h as u, i as w, j as x, k as y } from "./chunk-BKKQ4JUS.js";
import { a as A } from "./chunk-AU4XV7PM.js";
import "./chunk-TQLU2S5M.js";
import "./chunk-WMJD3VX7.js";
import "./chunk-TTMNW7ZS.js";
import "./chunk-HK34K3E6.js";
import "./chunk-R3SUXC4Y.js";
import "./chunk-YEEUHTDB.js";
import "./chunk-TQ7FALG4.js";
import "./chunk-PTNL3QRW.js";
import "./chunk-XMENDNK5.js";
import "./chunk-ZGMMHQJC.js";
import "./chunk-YONW573M.js";
import "./chunk-LTSCT4IL.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import { d as B } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { x as D } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var ot = A["请勿囤积声望，声望会在每周一0点定时清空"].replace(
    "Đứng tích điểmDanh",
    "Đừng tích điểm Danh",
  ),
  Q = (L) => (L > 0 ? D("/res/data/ico_big/ico" + Math.floor(L) + ".png") : ""),
  v = (L) => String(L).replace(/[\s:：]+$/, "");
function lt(L) {
  let S = L.game && L.game.prestige,
    T = S && S.shop;
  if (!T || !T.frame || typeof T.rows != "function") return;
  (L.addStyle("css/m/hanh-ly.css"),
    L.addStyle("css/m/thu-khoa.css"),
    L.addStyle("css/m/cua-hang.css"));
  let a0 = T.view,
    { cuaSoHoi: a1, dongHop: a2 } = d(),
    a3 = T.frame,
    a4 = e({
      tieuDe: u[a0.sale].title,
      x: 86,
      y: 34,
      w: 1108,
      h: 675,
      tieuDeW: 385,
      ten: "mdv-cua-hang",
      onDong: () => T.close(),
    }),
    a5 = f({
      ds: w.map((ah) => ah.label),
      x: 369,
      y: 67,
      vao: a4.el,
      onChon: (ah) => {
        let ai = T.win.querySelectorAll(".tm-tab")[ah];
        (ai && ai.click(), a6.datDs([]), a6.vs.setOffset(0));
      },
    });
  g({ x: 106, y: 115, w: 1068, h: 534, vao: a4.el });
  let a6 = q({
    x: 116,
    y: 125,
    w: 1048,
    h: 487,
    dongCao: 130,
    khe: 10,
    kieu: "tron",
    vao: a4.el,
    veDong: (ah, ai, aj) => ab(ah, aj),
  });
  a4.them(s(r("div", "mdv-luu"), { x: 391, y: 617, w: 550, h: 27 }));
  let a7 = s(r("div", "mdv-luu-chu", ot), { x: 401, y: 617, w: 530, h: 27 });
  a4.them(a7);
  let a8 = s(r("div", "mhl-nhan-tien mdv-nhan", ""), { x: 106, y: 660.5, w: 152, h: 27 });
  a4.them(a8);
  let a9 = i({ x: 268, y: 659, w: 154, h: 30, chu: "0", vao: a4.el });
  a9.el.classList.add("mdv-so", "mdv-so-co");
  let aa = s(r("div", "mdv-goi-y", ""), { x: 615, y: 659, w: 559, h: 27 });
  a4.them(aa);
  function ab(ah, ai) {
    let aj = u[a0.sale];
    ai.append(
      s(r("div", "mdv-hang-nen"), { x: 0, y: 0, w: 1013, h: 130 }),
      s(r("div", "mdv-ke"), { x: 753, y: 10, w: 1, h: 104 }),
    );
    let ak = n({
      x: 10,
      y: 10,
      hinh: Q(ah.iconBig),
      pc: ah.ware && ah.ware.quality >= 2 ? ah.ware.quality : "",
      nhan: ah.name,
      vao: ai,
    });
    B(ak.el, () => (ah.item > 0 ? y(ah, L.game.items) : null));
    let al = (an, ao, ap, aq, ar, as) =>
      ai.append(s(r("div", an, ao), { x: ap, y: aq, w: ar, h: as }));
    (al("mdv-ten", ah.name, 80, 10, 673, 27),
      al("mdv-dung", ah.useDesc, 80, 37, 673, 27),
      al("mdv-mota", ah.desc, 80, 64, 673, 50),
      al("mhl-nhan-tien mdv-nhan", v(A["声望类型："]), 763, 11.5, 106, 27),
      ai.append(i({ x: 879, y: 10, w: 124, h: 30, chu: aj.name }).el),
      al("mhl-nhan-tien mdv-nhan", v(A["所需声望："]), 763, 46.5, 106, 27));
    let am = i({ x: 879, y: 45, w: 124, h: 30, chu: String(ah.price) }).el;
    (am.classList.add("mdv-so"),
      ai.append(am),
      ai.append(h({ kieu: "nho", chu: A["购买"], x: 879, y: 80, w: 124, onBam: () => ag(ah) })));
  }
  function ac() {
    if (!a4.mo) return;
    let ah = u[a0.sale];
    (a4.tieuDe(ah.title),
      (a8.textContent = v(ah.have)),
      a9.datChu(String(a0.balance)),
      (aa.textContent = ah.hint));
    let ai = w.findIndex((aj) => aj.goods === a0.goods);
    (a5.datChon(ai < 0 ? 0 : ai), a6.datDs(T.rows(), !0), af());
  }
  ((a3.isOpen = () => a4.mo),
    (a3.open = () => a4.hien()),
    (a3.onClose = () => {
      (a4.an(), a2(), (ae = null));
    }));
  for (let ah of ["setList", "setBalance", "bought"]) {
    let ai = T[ah].bind(T);
    T[ah] = (...aj) => {
      (ai(...aj), ah === "setList" && a6.vs.setOffset(0), ac());
    };
  }
  let ad = T.closeAll.bind(T);
  T.closeAll = () => (a2(), (ae = null), ad());
  let ae = null,
    af = () => {};
  function ag(aj) {
    let ak = u[a0.sale];
    ae = aj;
    let al = a1({
      tieuDe: A["购买道具"],
      x: 403,
      y: 77,
      w: 454,
      h: 534,
      tieuDeW: 268,
      ten: "mdv-mua",
      onDong: () => {
        ae = null;
      },
    });
    (c(al),
      al.el.firstChild.classList.add("mdv-che"),
      al.them(s(r("div", "mdv-mua-nen"), { x: 423, y: 128, w: 414, h: 351 })));
    let am = n({
      x: 435,
      y: 140,
      hinh: Q(aj.iconBig),
      pc: aj.ware && aj.ware.quality >= 2 ? aj.ware.quality : "",
      nhan: aj.name,
      vao: al.el,
    });
    B(am.el, () => (ae && ae.item > 0 ? y(ae, L.game.items) : null));
    let an = (av, aw, ax, ay, az) => al.them(s(r("div", az, av), { x: aw, y: ax, w: ay, h: 27 })),
      ao = (av, aw, ax, ay, az) => al.them(s(r("div", az, av), { x: aw, y: ax, w: ay, h: 27 }));
    (an("Tên vật phẩm", 503, 138, 110, "mch-hop-nhan"),
      ao(aj.name, 624, 138, 195, "mdv-gt"),
      an(v(A["声望类型："]), 503, 179, 110, "mch-hop-nhan"),
      ao(ak.name, 624, 179, 195, "mdv-gt"),
      an(v(A["所需声望："]), 503, 220, 110, "mch-hop-nhan"),
      ao(String(aj.price), 629, 222, 190, "mdv-gt mdv-gt-so"),
      al.them(
        s(r("div", "mdv-mota mdv-mua-mota", aj.useDesc), { x: 433, y: 267.5, w: 394, h: 54 }),
      ),
      an(v(A["购买数量："]), 433, 347.5, 181, "mhl-nhan mdv-nhan-phai"));
    let ap = k({
      x: 624,
      y: 341.5,
      w: 93,
      khe: 10,
      min: 0,
      max: t,
      giaTri: 1,
      vao: al.el,
      onDoi: () => af(),
    });
    (an(v(ak.total), 433, 391.5, 181, "mhl-nhan mdv-nhan-phai"),
      an(v(ak.left), 433, 430.5, 181, "mhl-nhan mdv-nhan-phai"));
    let aq = s(r("div", "mdv-gt mdv-gt-so"), { x: 629, y: 393, w: 190, h: 27 }),
      ar = s(r("div", "mdv-gt mdv-gt-so"), { x: 629, y: 432, w: 190, h: 27 }),
      as = s(r("div", "mdv-thieu", A["很抱歉，您的"] + ak.name + A["不足"]), {
        x: 503,
        y: 489,
        w: 275,
        h: 27,
      });
    al.them(aq, ar, as);
    let au = h({
      kieu: "to",
      chu: A["购买"],
      x: 530,
      y: 526,
      w: 200,
      vao: al.el,
      onBam: () => {
        let av = ap.giaTri,
          aw = ae;
        ((ae = null), a2(), aw && av > 0 && T.send(aw.id, av));
      },
    });
    ((af = () => {
      if (!ae) return;
      let av = x(ae.price, ap.giaTri, a0.balance);
      ((aq.textContent = String(av.total)),
        (ar.textContent = String(a0.balance)),
        as.classList.toggle("hidden", !av.lack),
        au.datTat(av.lack));
    }),
      af(),
      al.hien());
  }
  L.bus.on("net:state", ({ state: aj }) => {
    aj === "closed" && (a2(), (ae = null));
  });
}
export { lt as dung };
