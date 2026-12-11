import { d as f } from "./chunk-OYULOURX.js";
import {
  A as h,
  B as i,
  C as k,
  E as n,
  F as o,
  G as p,
  H as q,
  S as r,
  ba as s,
  p as t,
  q as u,
  r as x,
} from "./chunk-L26IDQ3S.js";
import { a as z } from "./chunk-VBLOGMJZ.js";
import { i as B, n as C, p as E } from "./chunk-R36NKMCD.js";
import { E as I, a as L } from "./chunk-3LTENEVM.js";
import "./chunk-E5IESI6W.js";
import { o as M } from "./chunk-XUEWC4VW.js";
import "./chunk-6FNWBOG3.js";
import { d as N } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import { i as O } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var A = (P) => String(P).replace(/[:\s]+$/, ""),
  nt = (P, Q, R, S) => {
    let T = t("div", "mbq-t");
    return (T.append(x(P, Q)), u(T, { x: R, y: S }));
  },
  D = (P, Q, R, S, T, a0) => u(t("div", "mbq-t mbq-giua " + Q, P), { x: R, y: S, w: T, h: a0 }),
  ot = (P, Q, R, S, T) => {
    let a0 = q({ x: P, y: Q, w: R, h: S, giua: !0, mau: "#ffba2f" });
    return (a0.el.classList.add(T ? "mbq-o-vien" : "mbq-o-chu"), a0);
  },
  m = (P, Q, R) => {
    let S = t("div", P, R);
    return (Q.append(S), S);
  },
  at = (P, Q) => {
    let [R, S, T] = String(Q).split(/(\[?Bùa Bế Quan\]?)/);
    (P.replaceChildren(R || ""), S != null && P.append(t("span", "mbq-xanh", S), T || ""));
  },
  et = {
    x1: [
      "Bạn muốn nhận kinh nghiệm?",
      "Nếu trong túi có 1 [Bùa Bế Quan], có thể nhận phần thưởng bế quan nhân đôi.",
    ],
    x2: [
      "Tiêu hao 1 Bùa Bế Quan nhận kinh nghiệm nhân đôi?",
      "Nếu trong túi có 1 [Bùa Bế Quan], có thể nhận kinh nghiệm nhân đôi.",
    ],
  };
function kt(R) {
  let a0 = {};
  R.bus.emit("meridian:m-noi", a0);
  let a1 = a0.biguan;
  if (!a1) return;
  let a2 = a1.confirm;
  R.addStyle("css/m/bi-quan.css");
  let a3 = () => a0.cx.buyItem(z),
    a4 = h({
      tieuDe: "Treo máy",
      x: 560,
      y: 26,
      w: 680,
      h: 688,
      tieuDeW: 385,
      ten: "mbq-chinh mbq-nua mk-full",
      onDong: () => a1.close(),
    }),
    a5 = m("mbq-noi", a4.cs),
    a6 = i({
      ds: ["Bế quan", "Treo máy"],
      x: 0,
      y: 0,
      buoc: 190,
      vao: m("mbq-hang-the", a5),
      chon: 0,
      onChon: (az) => {
        (a6.datChon(0),
          az && (a1.close(), R.bus.emit("hud:button", { name: "afk-panel", handled: !1 })));
      },
    }),
    a7 = m("mk-bang mbq-than", a5),
    a8 = (az, aA) => {
      let aB = q({ w: 90, h: 50, giua: !0, mau: "#ffba2f", vao: az });
      return (aB.el.classList.add("mbq-so2", ...(aA ? [aA] : [])), aB);
    },
    a9 = m("mbq-hang", a7);
  m("mbq-t2 mbq-vang-nhat mbq-gian", a9, A(I.time));
  let aa = a8(a9);
  m("mbq-t2", a9, I.hour);
  let ab = a8(a9);
  m("mbq-t2", a9, I.minute);
  let ac = m("mbq-t2 mbq-cam mbq-dong-chu", a7);
  m("mbq-t2 mbq-ngoc", a7, A(I.gain));
  let ad = m("mbq-hang", a7);
  m("mbq-t2", ad, A(I.exp));
  let ae = a8(ad, "mbq-gian");
  m("mbq-t2", ad, I.zhenqi);
  let af = a8(ad, "mbq-so-cq"),
    ag = m("mbq-t2 mbq-cam mbq-dong-chu", a7);
  (at(ag, I.tip),
    p({ chu: I.autoOpen, bat: !0, tat: !0, vao: a7 }).el.addEventListener("click", () =>
      r(I.autoLocked, { giu: !0 }),
    ),
    m("mbq-t2 mbq-xanh-la mbq-dong-chu", a7, I.autoNote.replace(/\.$/, "")));
  let ah = m("mbq-hang-nut", a5),
    ai = o({ chu: I.claim, kieu: "to", w: 200, h: 80, vao: ah, onBam: () => a1.ask(!1) }),
    aj = o({ chu: I.claimDouble, kieu: "vang", w: 200, h: 80, vao: ah, onBam: () => a1.ask(!0) });
  o({ chu: I.buy, kieu: "vang", w: 200, h: 80, vao: ah, onBam: a3 });
  let ak = () => {
    let az = a1.st;
    if (!a1.visible || !az) return;
    (aa.datChu(String(Math.floor(az.sec / 3600))),
      ab.datChu(String(Math.floor((az.sec % 3600) / 60))),
      ae.datChu(M(az.exp)),
      af.datChu(M(az.zhenqi)));
    let aA = az.sec >= E;
    ((ac.textContent = (aA ? I.full : I.note).replace(/\n/g, "\x20")),
      ac.classList.toggle("mbq-do", aA),
      ai.datTat(a1.claim.disabled),
      aj.datTat(a1.claim2.disabled));
  };
  f(a1, "render", ak);
  let al = h({
      tieuDe: L["AffirmancePanel#闭关设定与收益"],
      x: 415,
      y: 177,
      w: 450,
      h: 434,
      tieuDeW: 293,
      ten: "mbq-xn",
      onDong: () => a2.close(),
    }),
    am = al.el;
  am.prepend(t("div", "mbq-mo"));
  let an = D("", "mbq-vang-nhat mbq-vien-toi", 435.5, 211, 409, 27),
    ao = D("", "mbq-cam mbq-xuong", 435.5, 258, 409, 54),
    ap = u(t("div", "mbq-vach-ngang"), { x: 435.5, y: 247.5, w: 409, h: 1 });
  k({ x: 435.5, y: 322, w: 123, h: 184, vao: am });
  let aq = s({ x: 467, y: 376, vao: am });
  (N(aq.el, () => ({ id: z })),
    o({
      chu: L["AffirmancePanel#购买"],
      kieu: "nho",
      x: 446.5,
      y: 456,
      w: 100,
      h: 40,
      onBam: a3,
      vao: am,
    }));
  let ar = n({ chu: "", x: 568.5, y: 322, w: 276, vao: am }),
    as = ot(588.5, 386, 236, 27, !0),
    au = ot(588.5, 450, 236, 27, !0),
    av = !1,
    aw = o({
      chu: "",
      kieu: "to",
      x: 430,
      y: 526,
      w: 200,
      h: 65,
      vao: am,
      khe: { x: 10 },
      onBam: () => {
        av || ((av = !0), aw.datTat(!0), a2.confirm());
      },
    });
  (o({
    chu: L["AffirmancePanel#我再想想"],
    kieu: "to",
    x: 650,
    y: 526,
    w: 200,
    h: 65,
    vao: am,
    khe: { x: 10 },
    onBam: () => a2.close(),
  }),
    am.append(
      an,
      ao,
      ap,
      D("Bùa Bế Quan", "mbq-cam", 456.5, 338, 80, 27),
      nt(A(L["AffirmancePanel#人物经验值"]), "mbq-ngoc", 588.5, 354),
      nt(L["AffirmancePanel#人物真气储量"], "mbq-ngoc", 588.5, 418),
      as.el,
      au.el,
    ));
  let ax = () => {
    if (!a2.visible) return;
    let az = a2.double ? et.x2 : et.x1;
    ((an.textContent = az[0]),
      at(ao, az[1]),
      ar.datChu(a2.tip1.textContent),
      as.datChu(a2.exp.textContent),
      au.datChu(a2.zhenqi.textContent),
      aw.datChu(a2.ok.textContent));
    let aA = a2.slot.root.querySelector("img");
    aq.datDo({
      hinh: (aA && aA.getAttribute("src")) || "",
      tat: a2.slot.root.classList.contains("mr-gray"),
    });
  };
  (f(a2, "show", () => {
    ((av = !1), aw.datTat(!1));
  }),
    f(a2, "show", ax),
    f(a1, "onResult", (az) => {
      az &&
        az.status === B.OK &&
        (a2.show(az.act === C.ClaimDouble, 0, 0),
        (av = !0),
        aw.datTat(!0),
        setTimeout(() => {
          ((av = !1), aw.datTat(!1));
        }, 800));
    }),
    f(a2, "paintCharm", ax));
  let ay = (az, aA, aB) => {
    let aC = () => {
      let aE = az.visible;
      (az.root.classList.toggle("mbq-an", aE), aE && !aA.mo ? aA.hien() : aE || aA.an(), aB());
    };
    new MutationObserver(aC).observe(az.root, { attributes: !0, attributeFilter: ["class"] });
    let aD = az.open.bind(az);
    ((az.open = () => {
      (aD(), aA.mo && O(aA.el));
    }),
      aC());
  };
  (ay(a1.win, a4, ak), ay(a2.win, al, ax));
}
export { kt as dung };
