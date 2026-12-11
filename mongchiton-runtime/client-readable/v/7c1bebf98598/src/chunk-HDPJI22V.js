import {
  A as c,
  C as d,
  F as f,
  J as g,
  Q as i,
  W as j,
  X as l,
  Y as m,
  Z as n,
  ea as p,
  n as q,
  p as r,
  q as s,
  t,
} from "./chunk-L26IDQ3S.js";
import { b as u, c as w } from "./chunk-VN7XARSE.js";
import {
  a as x,
  b as y,
  c as z,
  f as B,
  i as D,
  k as E,
  m as F,
  o as H,
  p as J,
  q as L,
  r as M,
  v as O,
  w as Q,
} from "./chunk-QOWQA7Q5.js";
import { e as R, g as S, h as U, i as V } from "./chunk-3OOPEHBK.js";
import { c as W, d as X } from "./chunk-6R4OMS7L.js";
import { x as Y } from "./chunk-DUIZS5LM.js";
var C = {
    [S]: "/art/program526/skin/ui.tse/ui.ico.money.silver.png",
    [U]: "/art/program526/skin/ui.tse/ui.ico.money.lijin.png",
  },
  Pn = 1000,
  An = [8, 347, 686],
  $n = { x: 89, y: 43, w: 1102, h: 646, tieuDeW: 385 },
  Kn = { x: 109, y: 124, w: 1062, h: 500 };
function jn(Z) {
  let a0 = c({ ...$n, tieuDe: Z.tieuDe, ten: Z.ten, onDong: Z.onDong });
  d({ ...Kn, vao: a0.el });
  let a1 = p({
    x: 111,
    y: 134,
    w: 1050,
    h: 431,
    dongCao: 137,
    khe: 10,
    kieu: "tron",
    ds: [],
    vao: a0.el,
    veDong: Z.veDong,
  });
  return (a0.them(s(r("div", "mnb-ke"), { x: 116, y: 574.5, w: 1048, h: 1 })), { w: a0, ds: a1 });
}
function Wn(Z) {
  let a0 = s(r("div", "mnb-the"), { x: An[Z.j], y: 0, w: 329, h: 137 });
  if (
    ((a0.dataset.row = String(Z.id)),
    a0.append(s(r("div", "mnb-ten", Z.ten), { x: 20, y: 9, w: Z.gioiHan ? 150 : 289, h: 30 })),
    Z.gioiHan)
  ) {
    let a4 = Z.gioiHan.length > 2,
      a5 = s(r("div", a4 ? "mnb-gioi-han mnb-ba-dong" : "mnb-gioi-han"), {
        x: 170,
        y: a4 ? 3 : 9,
        w: 147,
        h: a4 ? 36 : 30,
      });
    (a5.append(
      ...Z.gioiHan.map((a6, a7) =>
        r("div", ["mnb-da-mua", "mnb-lam-moi", "mnb-moi-nguoi"][a7] || "", a6),
      ),
    ),
      a0.append(a5));
  }
  let a1 = s(r("div", "mnb-hinh"), { x: 10, y: 47, w: 80, h: 80 });
  (Z.iconBig > 0 &&
    (a1.style.backgroundImage =
      'url("' + Y("/res/data/ico_big/ico" + Math.floor(Z.iconBig) + ".png") + "\x22)"),
    X(a1, Z.tip),
    a0.append(a1),
    Z.xiangou && a0.append(s(r("div", "mnb-xiangou"), { x: 0, y: 39, w: 73, h: 47 })),
    Z.hot &&
      a0.append(s(r("div", "mnb-nhan mnb-hot"), { x: -8, y: Z.giam ? 80 : 107, w: 100, h: 27 })),
    Z.giam && a0.append(s(r("div", "mnb-nhan mnb-giam"), { x: -8, y: 107, w: 100, h: 27 })));
  let a2 = s(r("div", "mnb-gia"), { x: 110, y: 47, w: 209, h: 30 });
  a2.append(r("span", "mhl-nhan-tien mnb-gia-nhan", D), r("i", "mnb-xu"));
  let a3 = a2.lastChild;
  return (
    (a3.style.backgroundImage = 'url("' + Y(C[Z.tien] || C[S]) + "\x22)"),
    Z.giam && a2.append(r("span", "mnb-so mnb-so-goc", String(Z.goc))),
    a2.append(r("span", "mnb-so", String(Z.gia))),
    a0.append(a2),
    a0.append(
      f({
        kieu: Z.vang ? "nho-vang" : "nho",
        chu: Z.chuMua,
        x: 100,
        y: 87,
        w: 219,
        h: 40,
        tat: Z.tat,
        onBam: Z.onMua,
      }),
    ),
    a0
  );
}
function Xn(Z) {
  let a0 = Z.game && Z.game.mall;
  if (!a0 || !a0.win || !a0.store) return;
  (Z.addStyle("css/m/hanh-ly.css"), Z.addStyle("css/m/nguyen-bao.css"));
  let { store: a1, win: a2 } = a0,
    { bus: a3 } = Z,
    a4 = y[0].tab,
    a5 = 1,
    a6 = B[0],
    a7 = j({
      tieuDe: x,
      ten: "mnb-cua-hang mnb-kd",
      the: y.map((aE) => aE.label),
      onChon: (aE) => az(y[aE].tab),
      onDong: () => aD(),
    }),
    a8 = m("mk-kd-bang mnb-vi", "", a7.duoiTrai),
    a9 = m("mk-kd-nhan", F, a8),
    aa = m("mk-kd-hang mnb-vi-so", "", a8),
    ab = r("i", "mnb-xu"),
    ac = m("mk-kd-so", "0", aa);
  aa.prepend(ab);
  let ad = n({
      kieu: "vang",
      chu: O,
      rong: !0,
      vao: a7.duoiTrai,
      onBam: () => a3.emit("topup:open", {}),
    }),
    ae = m("mk-kd-hang mk-kd-giua mnb-dau", "", a7.than),
    af = m("mk-kd-nhan mk-kd-mot", "", ae),
    ag = m("mk-kd-cam mk-kd-mot mnb-lam-moi-chung", "", ae),
    ah = l({ vao: a7.than, ten: "mnb-luoi" }),
    ai = m("mk-kd-hang mk-kd-giua mnb-day", "", a7.than),
    aj = m("mk-kd-hang mk-kd-giua mk-kd-gian mnb-trang", "", ai),
    ak = m("mk-kd-hang", "", aj);
  m("mk-kd-nhan", z, ak);
  let al = t(r("button", "mk-dien mk-kd-tha mnb-moi-kd"));
  ((al.type = "button"), al.setAttribute("aria-label", z));
  let am = r("span", "", "");
  (al.append(am), ak.append(al));
  let ao = m("mnb-ghi-kd", H, aj);
  al.addEventListener("click", () =>
    i({
      neo: al,
      w: Math.round((80 * q().hit) / 40),
      to: !0,
      chon: B.indexOf(a6),
      ds: B.map((aE) => ({
        chu: String(aE),
        onBam: () => {
          ((a6 = aE), (a5 = 1), ay());
        },
      })),
    }),
  );
  let ap = m("mk-kd-hang", "", aj),
    aq = (aE, aF, aG) => {
      let aH = t(r("button", "mk-kd-mui " + aE));
      return (
        (aH.type = "button"),
        aH.setAttribute("aria-label", aG),
        aH.addEventListener("click", () => {
          ((a5 += aF), ay());
        }),
        aH
      );
    },
    ar = aq("is-trai", -1, "Trang trước"),
    as = aq("is-phai", 1, "Trang sau"),
    at = m("mk-dien is-giua mnb-so-trang", "", ap);
  (ap.prepend(ar), ap.append(as));
  function au(aE, aF) {
    let aG = a1.limitOf(a4, aE.id),
      aH = !!aG && aG.left <= 0,
      aI = m("mk-kd-bang mnb-the-kd", "");
    aI.dataset.row = String(aE.id);
    let aJ = m("mk-o mk-kd-o-to mnb-hinh-kd", "", aI),
      aK = m("mk-o-hinh", "", aJ);
    (aE.iconBig > 0 &&
      (aK.style.backgroundImage =
        'url("' + Y("/res/data/ico_big/ico" + Math.floor(aE.iconBig) + ".png") + "\x22)"),
      X(aJ, () => (aE.itemId > 0 ? { id: aE.itemId } : null)),
      aG && m("mnb-xiangou", "", aJ),
      aE.hot ? m("mnb-nhan mnb-hot", "", aJ) : aE.off && m("mnb-nhan mnb-giam", "", aJ));
    let aL = m("mk-kd-cot mnb-the-cot", "", aI),
      aM = m("mk-kd-ten", aE.name, aI);
    (aI.prepend(aM), (aM.title = aE.name));
    let aN = m("mk-kd-hang mnb-gia-kd", "", aL),
      aO = r("i", "mnb-xu");
    return (
      (aO.style.backgroundImage = 'url("' + Y(C[aF] || C[S]) + "\x22)"),
      aN.append(aO),
      aE.off && m("mk-kd-so mnb-so-goc", String(aE.origin), aN),
      m("mk-kd-so", String(aE.price), aN),
      aG && m("mk-kd-cam mnb-da-mua-kd", J(aG.bought, aG.limit), aI),
      n({
        kieu: aE.hot || aE.off ? "vang" : "to",
        chu: aH ? M : E,
        tat: aH,
        rong: !0,
        vao: aI,
        onBam: () => av(aE),
      }).classList.add("mnb-mua"),
      aI
    );
  }
  function av(aE) {
    let aF = a1.limitOf(a4, aE.id);
    a0.buyPanel.show({
      rowId: aE.id,
      itemId: aE.itemId,
      name: aE.name,
      iconBig: aE.iconBig,
      price: aE.price,
      effect: aE.effect,
      money: V(a4),
      left: aF ? aF.left : -1,
    });
  }
  function aw() {
    let aE = a4 === R;
    (ao.classList.toggle("hidden", !aE),
      ad.classList.toggle("hidden", aE),
      (a9.textContent = aE ? Q[U] : F),
      (ab.style.backgroundImage = 'url("' + Y(C[aE ? U : S]) + "\x22)"),
      (ac.textContent = g(aE ? a1.wallet.locked : a1.wallet.gold)));
  }
  function ax() {
    let aE = -1;
    for (let aF of a1.rows(a4)) {
      let aG = a1.limitOf(a4, aF.id);
      aG && (aE < 0 || aG.resetIn < aE) && (aE = aG.resetIn);
    }
    return ((ag.textContent = aE >= 0 ? L(aE) : ""), aE);
  }
  function ay(aE = !1) {
    if (!a7.mo) return;
    let aF = y.findIndex((aL) => aL.tab === a4);
    (a7.the.datChon(aF), (af.textContent = y[aF].label));
    let aG = u(a1.rows(a4), a5, a6);
    a5 = aG.page;
    let aH = aG.rows;
    at.textContent = aG.page + "/" + aG.total;
    let aI = w(aG.page, aG.total);
    ((ar.disabled = !aI.prev), (as.disabled = !aI.next), (am.textContent = String(a6)));
    let aJ = V(a4),
      aK = m("mnb-luoi-noi", "");
    (aK.append(...aH.map((aL) => au(aL, aJ))),
      ah.noi.replaceChildren(aK),
      ah.capNhat(aE),
      W(aH.map((aL) => aL.itemId)),
      ax(),
      aw());
  }
  function az(aE) {
    y.some((aF) => aF.tab === aE) && (aE !== a4 && ((a4 = aE), (a5 = 1)), a1.requestList(a4), ay());
  }
  let aA = 0;
  function aB() {
    ax() === 0 && a1.requestList(a4);
  }
  function aC() {
    a7.mo ||
      ((a6 = B[0]),
      (a5 = 1),
      (a4 = y[0].tab),
      a7.hien(),
      (aA = setInterval(aB, Pn)),
      az(a4),
      a3.emit("audio:play", { id: "ui.open" }));
  }
  function aD() {
    (clearInterval(aA),
      (aA = 0),
      ah.noi.replaceChildren(),
      a3.emit("audio:play", { id: "ui.close" }));
  }
  ((a2.open = aC),
    (a2.close = () => a7.dong()),
    (a2.toggle = () => (a7.mo ? a7.dong() : aC())),
    (a2.selectTab = (aE) => {
      a7.mo && y.some((aF) => aF.tab === aE) && az(aE);
    }),
    (a2.root = a7.el),
    Object.defineProperty(a2, "visible", { get: () => a7.mo, configurable: !0 }),
    Object.defineProperty(a2, "tab", { get: () => a4, configurable: !0 }),
    a1.onChange((aE, aF) => {
      a7.mo &&
        ((aE === "list" || aE === "limits") && aF === a4
          ? ay(aE === "limits")
          : aE === "wallet"
            ? aw()
            : aE === "reset" && a7.dong());
    }));
}
export { $n as a, Kn as b, jn as c, Wn as d, Xn as e };
