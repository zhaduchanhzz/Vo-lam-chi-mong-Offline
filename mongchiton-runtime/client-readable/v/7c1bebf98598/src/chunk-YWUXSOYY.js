import {
  E as c,
  H as d,
  I as e,
  J as f,
  K as h,
  L as i,
  M as j,
  O as k,
  P as m,
  U as n,
  c as o,
  g as p,
} from "./chunk-5CCUKVRP.js";
import { c as q, d as r, i as s, k as t, l as u, p as v } from "./chunk-XUEWC4VW.js";
import { a as w } from "./chunk-PZ4QCT6Y.js";
import { V as A } from "./chunk-MBGQJ7I7.js";
import { b as C, f as D } from "./chunk-QNC2KIPX.js";
function Ut(G) {
  let I = G ? k.W : 584,
    J = G ? 4 : 6,
    K = G ? 168 : 186,
    L = J + K + 4,
    O = G ? 98 : 120,
    Q = 3,
    R = L + 3 * O + 2 * Q - J;
  return {
    W: I,
    NAME_X: J,
    NAME_W: K,
    CARD_X: L,
    CARD_W: O,
    CARD_GAP: Q,
    LIST_W: R,
    H: G ? k.H : 440,
    HEAD_H: 56,
    TOP: 62,
    CARD_HEAD: G ? 164 : 146,
    BTN_H: 28,
    fs: { ten: 16, gia: 16, n: 14, sale: 12, side: 15 },
    now: { x: G ? 12 : 82, y: 32, w: G ? 300 : 330 },
    gold: { x: I - 206, y: 8, w: 194 },
    note: { x: I - 206, y: 32, w: 194 },
    side: { tier: 26, today: 46, bar: G ? 112 : 86, w: K - 16 },
    card: { ten: 4, old: 24, oldW: O - 44, sale: [O - 40, 25], price: 41, days: 61, left: 95 },
  };
}
var Wt = 8000,
  Dt = ["Miễn phí", "Premium", "VIP"];
function mt(F) {
  let G = Math.max(0, Math.floor(F)),
    H = Math.floor(G / 86400),
    I = Math.floor((G % 86400) / 3600),
    J = Math.floor((G % 3600) / 60);
  return H > 0
    ? I > 0
      ? H + " ngày " + I + " giờ"
      : H + " ngày"
    : I > 0
      ? J > 0
        ? I + " giờ " + J + " phút"
        : I + " giờ"
      : Math.max(J, G > 0 ? 1 : 0) + " phút";
}
function _t(F) {
  let G = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour12: !1,
    })
      .formatToParts(new Date(F))
      .map((H) => [H.type, H.value]),
  );
  return G.hour + ":" + G.minute + "\x20" + G.day + "/" + G.month + "/" + G.year;
}
function bt(G, I) {
  let J = (performance.now() - G.at) / 1000,
    K = Math.max(0, G.premiumLeft - J),
    L = Math.max(0, G.vipLeft - J),
    O = L > 0 ? 2 : K > 0 ? 1 : 0,
    Q = O === G.tier ? G.limitToday : O === 0 ? B(G, 0).gioMoiNgay * 3600 : 0,
    R = Math.min(Q > 0 ? Q : 1 / 0, G.usedToday + (I && O === 0 ? J : 0));
  return { tier: O, premiumLeft: K, vipLeft: L, limit: Q, used: R, left: O === 2 ? L : K };
}
function B(F, G) {
  return (
    (F && F.packs.find((H) => H.ma === G)) || {
      ma: G,
      ten: Dt[G] || "",
      gia: 0,
      giaGach: 0,
      soNgay: 0,
      gioMoiNgay: 0,
    }
  );
}
function Et(F, G) {
  let H = bt(F, G),
    I = B(F, H.tier).ten;
  return H.tier > 0
    ? "Gói " + I + " · còn " + mt(H.left)
    : H.limit > 0
      ? I + " · hôm nay còn " + mt(H.limit - H.used)
      : I;
}
function dt() {
  return q("i", "tc-lock");
}
function $t(F) {
  let G = q("div", "tc-goi-nhac hidden"),
    H = q("div", "tc-goi-nhac-ten t-bold"),
    I = q(
      "div",
      "tc-goi-nhac-loi",
      k.desk
        ? "Xem thử được; chạy / nhận thưởng thì mua gói."
        : "Đang xem thử: thiết lập xem được, muốn chạy / nhận thưởng thì mua gói.",
    ),
    J = t("button", "XEM GÓI", F);
  J.classList.add("tc-goi-nhac-nut", "t-bold");
  let K = q("div", "tc-goi-nhac-chu");
  return (
    K.append(H, I),
    G.append(dt(), K, J),
    {
      root: G,
      set(L) {
        ((H.textContent = L), v(G, !L));
      },
    }
  );
}
function ie(K) {
  let T = Ut(k.desk),
    {
      W: V,
      H: a0,
      HEAD_H: a1,
      TOP: a2,
      CARD_HEAD: a3,
      BTN_H: a4,
      fs: a5,
      NAME_X: a6,
      NAME_W: a7,
      CARD_X: a8,
      CARD_W: a9,
      CARD_GAP: aa,
      LIST_W: ab,
    } = T,
    ac = a2 + a3,
    ad = a0 - ac - 6,
    ae = r(q("div", "tc-tab tc-goi"), 0, 0, V, a0);
  (ae.style.setProperty("--tc-goi-name", a7 + "px"),
    ae.style.setProperty("--tc-goi-cell", a9 + "px"),
    ae.appendChild(n(V, a0)));
  let af = j(V, a1, "GÓI TRỢ CHIẾN", "", null),
    ag = e("", a5.n, d.PAPER, !1, { ...T.now });
  ag.classList.add("tc-nowrap");
  let ah = e("", a5.n, d.GOLD_LIGHT, !0, { ...T.gold, align: "right" }),
    ai = e("Gói không tự gia hạn.", a5.n, d.PAPER, !1, { ...T.note, align: "right" });
  (af.root.append(ag, ah, ai), ae.appendChild(af.root));
  let aj = ae,
    ak = a2,
    al = s("backGroud", a6, ak, a7, a3 - 2),
    am = e("So sánh các gói", a5.side, d.GOLD_LIGHT, !0, { x: 8, y: 5 }),
    an = e("", a5.n, d.PAPER, !1, { x: 8, y: T.side.tier, w: T.side.w }),
    ao = e("", a5.n, d.PAPER, !1, { x: 8, y: T.side.today, w: T.side.w }),
    ap = r(q("div", "tc-progress"), 8, T.side.bar, a7 - 16, 6),
    aq = q("div", "tc-progress-fill");
  ap.appendChild(aq);
  let ar = q("div", "tc-text tc-fs-" + a5.n + " tc-c-paper tc-goi-legend");
  (r(ar, 8, a3 - 30),
    ar.append(
      q("span", "tc-goi-tick", "✓"),
      document.createTextNode(" có   "),
      dt(),
      document.createTextNode(" cần gói cao hơn"),
    ),
    al.append(am, an, ao, ap, ar),
    aj.appendChild(al));
  let as = [0, 1, 2].map((aI) => {
      let aJ = a8 + aI * (a9 + aa),
        aK = s("backGroud", aJ, ak, a9, a0 - a2 - 4);
      aK.classList.add("tc-goi-card", "tc-goi-card-" + aI);
      let aL = T.card,
        aM = e(Dt[aI], a5.ten, aI === 2 ? d.GOLD_LIGHT : d.PAPER, !0, {
          x: 0,
          y: aL.ten,
          w: a9,
          align: "center",
        }),
        aN = q("div", "tc-goi-sale tc-fs-" + a5.sale + " t-bold");
      r(aN, aL.sale[0], aL.sale[1]);
      let aO = e("", a5.n, d.PAPER_DIM, !1, { x: 0, y: aL.old, w: aL.oldW, align: "right" });
      aO.classList.add("tc-goi-old");
      let aP = e("", a5.gia, d.GOLD_LIGHT, !0, { x: 0, y: aL.price, w: a9, align: "center" }),
        aQ = e("", a5.n, d.PAPER, !1, { x: 2, y: aL.days, w: a9 - 4, align: "center" }),
        aR = e("", a5.n, d.JADE, !0, { x: 0, y: aL.left, w: a9, align: "center" }),
        aS = t("button", "MUA", () => aH(aI));
      return (
        aS.classList.add("tc-goi-mua", "tc-fs-" + a5.n, "t-bold"),
        r(aS, 8, a3 - a4 - 4, a9 - 16, a4),
        v(aS, aI === 0),
        aK.append(aM, aN, aO, aP, aQ, aR, aS),
        aK.addEventListener("click", (aT) => {
          (aT.target instanceof Element &&
            aT.target.closest(".tc-goi-mua") === aS &&
            !aS.disabled) ||
            aG(aI);
        }),
        aj.appendChild(aK),
        { card: aK, ten: aM, sale: aN, old: aO, price: aP, days: aQ, left: aR, button: aS }
      );
    }),
    au = r(q("div", "tc-view tc-goi-bang"), a6, ak + a3, ab, ad),
    av = r(q("div", "tc-scroll tc-goi-list"), 0, 0, ab);
  (au.appendChild(av), aj.appendChild(au));
  let aw = new A({
      parent: ae,
      viewport: au,
      content: av,
      x: k.desk ? V - 24 : V - 19,
      y: ac,
      height: ad,
    }),
    ax = 0,
    ay = null,
    az = !1,
    aA = 0,
    aB = (Date.now() % 1000000000) | 0,
    aC = "";
  function aD() {
    let aI = JSON.stringify([ay.features, ay.packs]);
    if (aI !== aC) {
      if (((aC = aI), K.mobile)) {
        (aE(), (ax = 0));
        return;
      }
      (av.replaceChildren(
        ...ay.features.map((aJ) => {
          let aK = q("div", "tc-goi-tr"),
            aL = q("div", "tc-text tc-fs-15 tc-c-paper tc-goi-row", aJ.ten.split(":")[0]);
          return (
            w(aL, aJ.ten),
            aK.appendChild(aL),
            [0, 1, 2].forEach((aM) => {
              let aN = q("div", "tc-goi-cell tc-goi-cell-" + aM);
              (aN.appendChild(aJ.goi <= aM ? q("span", "tc-goi-tick", "✓") : dt()),
                aN.addEventListener("click", () => aG(aM)),
                aK.appendChild(aN));
            }),
            aK
          );
        }),
      ),
        (ax = 0));
    }
  }
  function aE() {
    let aI = [];
    ([0, 1, 2].forEach((aJ) => {
      let aK = ay.features.filter((aL) => aL.goi === aJ);
      if (aK.length) {
        let aL = B(ay, aJ).ten;
        aI.push(q("div", "tc-text mtc-hd-ten", aJ === 0 ? "Mọi gói (" + aL + ")" : "Thêm ở " + aL));
      }
      for (let aM of aK) {
        let aN = q("div", "tc-goi-tr"),
          aO = q("div", "tc-text tc-goi-row", aM.ten.split(":")[0]);
        (w(aO, aM.ten),
          aN.append(aO, q("span", "tc-goi-tick", "✓")),
          aN.addEventListener("click", () => aG(aJ)),
          aI.push(aN));
      }
    }),
      av.replaceChildren(...aI));
  }
  function aF() {
    if (!ay) return;
    aD();
    let aI = av.offsetHeight;
    aI > 0 && aI !== ax && (aw.update(aI, ax > 0), (ax = aI));
    let aJ = K.running(),
      aK = bt(ay, aJ),
      aL = B(ay, aK.tier);
    (f(ag, "Đang dùng: " + Et(ay, aJ), aK.tier > 0 ? d.JADE : d.PAPER),
      (ah.textContent = "Tpoint đang có: " + c(K.gold())),
      f(
        an,
        aK.tier > 0
          ? "Gói " + aL.ten + " tới " + _t(Date.now() + aK.left * 1000)
          : "Đang dùng gói Miễn phí",
      ));
    let aM = aK.tier === 0 && aK.limit > 0;
    (v(ao, !aM),
      v(ap, !aM),
      aM &&
        ((ao.textContent =
          "Hôm nay đã chạy " + mt(aK.used) + " / " + mt(aK.limit) + ", 0:00 tính lại."),
        (aq.style.width = Math.round((a7 - 16) * Math.min(1, aK.used / aK.limit)) + "px")),
      as.forEach((aN, aO) => {
        let aP = B(ay, aO);
        aN.ten.textContent = aP.ten;
        let aQ =
          aP.giaGach > aP.gia && aP.gia > 0 ? Math.round((1 - aP.gia / aP.giaGach) * 100) : 0;
        ((aN.sale.textContent = aQ > 0 ? "-" + aQ + "%" : ""),
          v(aN.sale, aQ <= 0),
          (aN.old.textContent = aP.giaGach > aP.gia ? c(aP.giaGach) : ""),
          (aN.price.textContent = aP.gia > 0 ? c(aP.gia) + " Tpoint" : "0 Tpoint"),
          (aN.days.textContent =
            aO === 0
              ? aP.gioMoiNgay > 0
                ? aP.gioMoiNgay + " giờ mỗi ngày"
                : "Không giới hạn giờ"
              : aP.soNgay + " ngày · không giới hạn giờ"));
        let aR = aO === 1 ? aK.premiumLeft : aO === 2 ? aK.vipLeft : 0;
        ((aN.left.textContent =
          aO === 0 ? (aK.tier === 0 ? "ĐANG DÙNG" : "") : aR > 0 ? "Còn " + mt(aR) : ""),
          aN.card.classList.toggle("is-current", aO === aK.tier));
        let aS = aR > 0 ? "GIA HẠN" : "MUA",
          aT = ay.on && !az;
        (aO === 1 && aK.vipLeft > 0 && ((aS = "ĐÃ CÓ VIP"), (aT = !1)),
          (aN.button.textContent = aS),
          (aN.button.disabled = !aT));
      }));
  }
  function aG(aI) {
    if (!ay) return;
    let aJ = B(ay, aI),
      aK = bt(ay, K.running()),
      aL = "";
    if (
      (aI === 0
        ? (aL =
            "Gói " +
            aJ.ten +
            " có sẵn, không cần mua" +
            (aJ.gioMoiNgay > 0
              ? ": Trợ Chiến chạy " + aJ.gioMoiNgay + " giờ mỗi ngày, 0:00 tính lại"
              : "") +
            "." +
            (aK.tier > 0
              ? " Đang dùng gói " + B(ay, aK.tier).ten + ", hết hạn thì về gói " + aJ.ten + "."
              : ""))
        : ay.on
          ? az
            ? (aL = "Đang chờ máy chủ trả lời lần mua trước, đại hiệp đợi giây lát.")
            : aI === 1 &&
              aK.vipLeft > 0 &&
              (aL =
                "Đại hiệp đang dùng gói " +
                B(ay, 2).ten +
                " (đã gồm mọi chức năng của " +
                aJ.ten +
                ") tới " +
                _t(Date.now() + aK.vipLeft * 1000) +
                ", chưa cần mua " +
                aJ.ten +
                ".")
          : (aL = "Gói Trợ Chiến chưa mở bán."),
      aL)
    ) {
      D({ cls: "tc-goi-hop", title: "Gói " + aJ.ten, text: aL });
      return;
    }
    aH(aI);
  }
  function aH(aI) {
    if (!ay || az) return;
    let aJ = B(ay, aI),
      aK = bt(ay, K.running()),
      aL = aI === 1 ? aK.premiumLeft : aK.vipLeft,
      aM = K.gold();
    if (aM < aJ.gia) {
      D({
        cls: "tc-goi-hop",
        title: "Chưa đủ Tpoint",
        text:
          "Gói " +
          aJ.ten +
          "\x20" +
          aJ.soNgay +
          " ngày cần " +
          c(aJ.gia) +
          " Tpoint, đại hiệp đang có " +
          c(aM) +
          " Tpoint.",
      });
      return;
    }
    let aN = aL > 0,
      aO = _t(Date.now() + (aL + aJ.soNgay * 86400) * 1000),
      aP =
        aI === 2 && aK.premiumLeft > aK.vipLeft
          ? "Gói Premium còn hạn được giữ lại: tạm dừng trong lúc dùng VIP, VIP hết thì Premium chạy tiếp (hạn Premium dời tới " +
            _t(Date.now() + (aK.premiumLeft + aJ.soNgay * 86400) * 1000) +
            ")."
          : "";
    D({
      cls: "tc-goi-hop",
      title: aN ? "Gia hạn gói" : "Mua gói",
      text: [
        (aN ? "Gia hạn" : "Mua") +
          " gói " +
          aJ.ten +
          " thêm " +
          aJ.soNgay +
          " ngày với giá " +
          c(aJ.gia) +
          " Tpoint?",
        "Hạn dùng mới: tới " + aO + ".",
        "Tpoint còn lại sau khi mua: " + c(aM - aJ.gia) + ".",
        aP,
        "Gói không tự gia hạn khi hết hạn.",
      ].filter(Boolean),
      buttons: [
        {
          label: "Đồng ý",
          cls: "tc-goi-dongy",
          run: () => {
            ((az = !0), (aB = (aB + 1) | 0), K.buy(aI, aJ.gia, aB));
            let aQ = aB;
            (clearTimeout(aA),
              (aA = setTimeout(() => {
                az &&
                  aB === aQ &&
                  ((az = !1),
                  aF(),
                  D({
                    cls: "tc-goi-hop",
                    title: "Chưa mua được",
                    text: "Máy chủ chưa trả lời lần mua này. Đại hiệp xem lại Tpoint và hạn gói rồi thử lại sau.",
                  }));
              }, Wt)),
              aF());
          },
        },
        { label: C, cancel: !0 },
      ],
    });
  }
  return {
    root: ae,
    setInfo(aI) {
      ((ay = aI),
        (az = !1),
        clearTimeout(aA),
        aI.message &&
          D({
            cls: "tc-goi-hop",
            title: aI.ok ? "Mua gói thành công" : "Chưa mua được",
            text: aI.message,
          }),
        aF());
    },
    tick: aF,
    onShow: aF,
    setFree() {},
  };
}
var Vt = 790,
  Kt = 640,
  Yt = 469,
  Xt = 116,
  Ft = 80,
  Qt = 22,
  vt = 22,
  Ct = 6,
  St = 8,
  Jt = 25,
  Bt = 38,
  qt = 44,
  jt = 48,
  y = Object.freeze({
    HO_PHAP: "Hộ Pháp",
    TONG_QUAT: "Tổng quát",
    NHAT_TRINH: "Nhật Trình",
    PHO_BAN: "Phó bản",
    TRAIN: "Train quái",
    VAN_TIEU: "Vận tiêu",
    NHIEM_VU: "Nhiệm vụ",
    SAT_TRAN: "Sát Trận",
    TRUY_KICH: "Truy kích",
    AN_OAN: "Ân Oán",
    SAN_LUNG: "Săn lùng",
    HANH_TRANG: "Hành Trang",
    HIEN_THI: "Hiển thị",
    GOI: "Gói Trợ Chiến",
  }),
  M = [
    { label: y.HO_PHAP, sub: "Cấp của Trợ Chiến", mode: o.HO_PHAP, hero: !0 },
    { label: y.GOI, sub: "Miễn phí · Premium · VIP", mode: o.NONE, goi: !0 },
    { label: y.TONG_QUAT, sub: "Thiết lập chung", mode: o.NONE },
    { label: y.NHAT_TRINH, sub: "Một nút cả ngày", mode: o.NHAT_TRINH },
    { label: y.PHO_BAN, sub: "Tự vượt các phó bản", mode: o.PHO_BAN },
    { label: y.TRAIN, sub: "Treo máy nhiều bãi", mode: o.TRAIN },
    { label: y.VAN_TIEU, sub: "Áp tiêu cá nhân", mode: o.VAN_TIEU },
    { label: y.NHIEM_VU, sub: "Ngày · tuần · chính · phụ", mode: o.NHIEM_VU },
    { label: y.SAT_TRAN, sub: "Auto PK · liên trảm", mode: o.SAT_TRAN },
    { label: y.TRUY_KICH, sub: "Dí đánh kẻ thù", mode: o.TRUY_KICH },
    { label: y.AN_OAN, sub: "Sổ thù · đánh trả", mode: o.AN_OAN },
    { label: y.SAN_LUNG, sub: "Sóc · Boss · Mông Cổ", mode: o.SAN_LUNG },
    { label: y.HANH_TRANG, sub: "Dọn túi tự động", mode: o.HANH_TRANG },
    { label: y.HIEN_THI, sub: "Zoom · giảm lag", mode: o.HIEN_THI },
    { label: "Bí kíp mới", sub: "Sắp ra mắt", mode: o.NONE, locked: !0 },
  ];
function Zt(F) {
  let G = new Map();
  if (F && F.on) {
    for (let H of F.features) H.the && G.set(H.the, Math.max(G.get(H.the) || 0, H.goi));
  }
  return (I) => G.get(I.label) || 0;
}
function It(F, G, H) {
  let I = Zt(F)(H);
  return I > G ? "Cần gói " + B(F, I).ten : "";
}
function ge(F) {
  let G = F !== o.NONE ? M.find((H) => H.mode === F && !H.locked) : null;
  return G ? G.label : y.PHO_BAN;
}
function he(I, K) {
  let T = !document.documentElement.classList.contains("vl-mw");
  m(T);
  let V = T ? Xt : 178,
    a0 = T ? Ft : 88,
    a1 = a0 + 8,
    a2 = T ? k.H : 440,
    a3 = T ? St + V + 6 : 196,
    a4 = i(I, {
      title: "Trợ Chiến",
      w: T ? Kt : Vt,
      h: T ? Yt : 34 + Ct + a2 + 10,
      className: T ? "tc-main tc-nb" : "tc-main",
      onClose: K.onClose,
    }),
    a5 = a4.body,
    a6 = q("div", "tc-free-chip tc-free-badge tc-fs-11 t-bold"),
    a7 = Math.floor((h - 18) / 2);
  ((a6.style.right = 19 + a7 + 12 + "px"),
    (a6.style.top = Math.round((h - 1 - 20) / 2) + "px"),
    v(a6, !0),
    a4.root.appendChild(a6));
  let a8 = q("div", "tc-free-chip tc-free-badge tc-goi-badge tc-fs-11 t-bold");
  ((a8.style.right = a6.style.right),
    (a8.style.top = a6.style.top),
    v(a8, !0),
    a8.addEventListener("click", () => aA.showTab(y.GOI)),
    a4.root.appendChild(a8));
  let a9 = u({ skin: "helpBtn" }, "Xem lại giới thiệu Trợ Chiến", () => {
    K.onHelp && K.onHelp();
  });
  (a9.classList.add("tc-help"),
    r(a9, 10, Math.floor((h - 25) / 2), 25, 25),
    a4.root.appendChild(a9));
  let aa = s("box", St, Ct, V, a2);
  (aa.classList.add("tc-sidebar"), a5.appendChild(aa));
  let ab = s("canvas1", 3, 3, V - 6, a0 - 6);
  ab.classList.add("tc-hero");
  let ac = T ? 10 : 77,
    ad = e("HỘ PHÁP", 10, d.GOLD, !0, { x: ac, y: 7 }),
    ae = e("Hộ Vệ Tập Sự", 12, d.GOLD_LIGHT, !0, { x: ac, y: T ? 19 : 21 }),
    af = e("Cấp 1", 10, d.PAPER, !0, { x: ac, y: T ? 33 : 38 }),
    ag = T ? V - 6 - 2 * ac - 2 : V - 92,
    ah = r(q("div", "tc-progress"), ac, T ? 48 : 55, ag, 6),
    ai = q("div", "tc-progress-fill");
  ah.appendChild(ai);
  let aj = e("Đang nghỉ ngơi", 10, d.PAPER_DIM, !1, {
    x: 1,
    y: a0 - (T ? 20 : 18) - 3,
    w: V - 8,
    align: "center",
  });
  (ab.append(ad, ae, af, ah, aj), aa.appendChild(ab));
  let ak = r(q("div", "tc-hero-line"), 16, a0 + 2, V - 32, 1);
  aa.appendChild(ak);
  let al = [],
    am = -1,
    an = o.NONE,
    ao = null,
    ap = 0,
    aq = () => !!(ao && ao.on),
    ar = M.findIndex((aB) => aB.goi),
    as = dt();
  (r(as, T ? V - 26 : 10, 10), v(as, !0), ab.appendChild(as));
  let au = (aB) => az(aB, !0);
  M.forEach((aB, aC) => {
    if (aB.hero) {
      (ab.classList.add("tc-clickable"), ab.addEventListener("click", () => au(aC)), al.push(null));
      return;
    }
    let aD = q("div", "tc-item" + (aB.locked ? " is-locked" : "") + (aB.goi ? " tc-goi-item" : ""));
    ((aD.style.left = T ? "9px" : "6px"), (aD.style.width = V - (T ? 18 : 12) + "px"));
    let aE = e(aB.label, 12, aB.locked ? d.GREY : d.PAPER, !0, { x: T ? 18 : 33, y: 4 }),
      aF = e(aB.sub, 10, d.PAPER_DIM, !1, { x: 45, y: 21 }),
      aG = dt();
    aG.style.left = T ? "5px" : "14px";
    let aH = e("", 10, d.GOLD, !0, { x: V - 12 - 66, y: 6, w: 62, align: "right" });
    (T && (aH.style.display = "none"),
      aH.classList.add("tc-nowrap"),
      aD.append(aE, aF, aG, aH),
      aB.locked || aD.addEventListener("click", () => au(aC)),
      aa.appendChild(aD),
      al.push({ row: aD, name: aE, sub: aF, lock: aG, need: aH, feature: aB }));
  });
  function av() {
    let aB = a1,
      aC = document.documentElement.classList.contains("vl-mw-compact"),
      aD = aC ? qt : T ? Qt : Jt,
      aE = aC ? jt : T ? vt : Bt,
      aF = (aE - (T ? vt : Bt)) / 2;
    (al.forEach((aI, aJ) => {
      if (!aI) return;
      let aK = aI.feature;
      if ((v(aI.row, !!aK.goi && !aq()), aK.goi && !aq())) return;
      let aL = It(ao, ap, aK),
        aM = aJ === am ? aE : aD;
      (v(aI.lock, !aL),
        (aI.lock.style.top = Math.round((aM - 10) / 2) + "px"),
        (aI.need.textContent = aL.replace("Cần gói ", "")),
        (aI.need.style.top = Math.round((aM - 14) / 2) + "px"),
        w(aI.row, aL ? aL + ". Bấm để xem thử thẻ này." : ""),
        aI.row.classList.toggle("is-need", !!aL));
      let aN = aJ === am,
        aO = aN ? aE : aD;
      ((aI.row.style.top = aB + "px"),
        (aI.row.style.height = aO + "px"),
        aI.row.classList.toggle("is-selected", aN),
        (aI.name.style.left = T ? "18px" : (aN ? 44 : 33) + "px"),
        (aI.name.style.top = (aN && !T ? 3 + aF : Math.round((aO - 18) / 2)) + "px"),
        (aI.sub.style.top = 21 + aF + "px"),
        v(aI.sub, !aN || T));
      let aP = !aK.locked && aK.mode > 0 && aK.mode === an,
        aQ = d.PAPER;
      (aK.locked
        ? (aQ = d.GREY)
        : aL
          ? (aQ = d.PAPER_DIM)
          : aN
            ? (aQ = d.GOLD_LIGHT)
            : aP && (aQ = d.JADE),
        f(aI.name, aK.label, aQ),
        (aB += aO));
    }),
      ab.classList.toggle("is-selected", am === 0));
    let aG = It(ao, ap, M[0]);
    (v(as, !aG),
      w(ab, aG ? aG + ". Bấm để xem thử thẻ này." : ""),
      an === o.NONE && f(aj, aG || "Đang nghỉ ngơi", aG ? d.GOLD : d.PAPER_DIM));
    let aH = am >= 0 ? It(ao, ap, M[am]) : "";
    (ax.set(aH), aw.classList.toggle("is-goi-khoa", !!aH));
  }
  let aw = r(q("div", "tc-content"), a3, Ct, k.W, a2);
  a5.appendChild(aw);
  let ax = $t(() => aA.showTab(y.GOI));
  (r(ax.root, 0, 0, k.W, k.BH), aw.appendChild(ax.root));
  let ay = new Map();
  function az(aB, aC) {
    if (aB < 0 || aB >= M.length || M[aB].locked || (M[aB].goi && !aq()) || (aC && aB === am))
      return;
    ((am = aB), av());
    let aD = M[aB].label;
    for (let [aF, aG] of ay) v(aG.root, aF !== aD);
    let aE = ay.get(aD);
    (aE && aE.onShow && aE.onShow(), aD !== y.TONG_QUAT && K.onTabOpen(aD));
  }
  let aA = {
    win: a4,
    get visible() {
      return a4.visible;
    },
    open() {
      a4.open();
    },
    close() {
      a4.close();
    },
    addTab(aB, aC) {
      (ay.set(aB, aC), v(aC.root, !0), aw.appendChild(aC.root));
    },
    showTab(aB) {
      let aC = M.findIndex((aD) => aD.label === aB && !aD.locked);
      az(aC >= 0 ? aC : M.findIndex((aD) => aD.label === y.TONG_QUAT), !1);
    },
    rowOf(aB) {
      let aC = M.findIndex((aD) => aD.label === aB);
      return aC < 0 ? null : M[aC].hero ? ab : al[aC] ? al[aC].row : null;
    },
    helpButton: a9,
    get currentTab() {
      return am >= 0 ? M[am].label : y.TONG_QUAT;
    },
    setStatus(aB) {
      ((an = aB.isRunning ? aB.mode : o.NONE),
        f(
          aj,
          aB.isRunning ? "Đang lo " + p(aB.mode) : "Đang nghỉ ngơi",
          aB.isRunning ? d.JADE : d.PAPER_DIM,
        ),
        av(),
        aA.tickGoi());
      for (let aC of ay.values()) aC.setStatus && aC.setStatus(aB);
    },
    setFree(aB, aC, aD) {
      ((a6.textContent = aC ? "MIỄN PHÍ ĐẾN " + aC : "TẠM MIỄN PHÍ"),
        w(
          a6,
          aD || "Trợ Chiến đang trong thời gian miễn phí thử nghiệm. Hết thời hạn sẽ tính phí.",
        ),
        v(a6, !aB));
    },
    setGoi(aB, aC) {
      ((ao = aB), (ap = aC), av(), aA.tickGoi(), !aq() && am === ar && aA.showTab(y.TONG_QUAT));
    },
    get goiTier() {
      return ap;
    },
    tickGoi() {
      (v(a8, !aq()),
        aq() &&
          ((a8.textContent = Et(ao, an !== o.NONE).toUpperCase()),
          a8.classList.toggle("is-vip", ap === 2)));
    },
    setHoPhap(aB, aC, aD) {
      ((ae.textContent = aC),
        (af.textContent = "Cấp " + aB),
        aD !== void 0 && (ai.style.width = Math.round(ag * Math.max(0, Math.min(1, aD))) + "px"));
    },
  };
  return aA;
}
export { bt as a, B as b, Et as c, $t as d, ie as e, y as f, M as g, It as h, ge as i, he as j };
