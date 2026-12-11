import { a as c, b as d, d as e, e as f, f as g } from "./chunk-HTKXDDLM.js";
import { a as j, c as k, e as n } from "./chunk-WMJD3VX7.js";
import { a as o } from "./chunk-GWQED2RM.js";
import { f as p } from "./chunk-4IE4G5P7.js";
import { t as q, u as r } from "./chunk-M2HFZX25.js";
function $(t, w, x, y) {
  if (!Array.isArray(t) || !x || !x.name || (x.id > 0 && x.id === y)) return;
  let z = 0;
  for (; z < t.length && z < 2 && (t[z].label === "Xem tin" || t[z].label === "Mật");) z++;
  t.splice(z, 0, { label: o["加友"], run: () => w.emit("social:add-friend", { name: x.name }) });
}
function ae(t, w) {
  return {
    label: o["双修"],
    run: () => t.emit("dazuo:pair", { kind: "dual", id: w, handled: !1 }),
  };
}
var C = "：",
  ne = 10;
function te(t, w, x, y) {
  if (w.id <= 0 || w.name === "") return;
  let z = [
    { label: o["送花"], run: () => t.bus.emit("social:send-flower", { id: w.id, name: w.name }) },
  ];
  (t.bus.emit("social:name-menu", { id: w.id, name: w.name, items: z }),
    $(z, t.bus, w, t.game.self ? t.game.self.id : 0),
    p(t.ui, x, y, z));
}
function ce(J, K) {
  let Q = K.t,
    U = g(J.ui, "plain", "fe-apply-win", Q("#举办婚宴")),
    Z = [];
  {
    let aq = U.body;
    (aq.append(j("div", "fe-bg fe-bg-apply")),
      aq.append(c(e("fe-glow fe-lead1 fe-c-white", d(Q("MarriageWeddingPanel#婚宴信息"))), 15, 25)),
      aq.append(
        c(e("fe-glow fe-lead1 fe-c-green", d(Q("MarriageWeddingPanel#婚宴信息2"))), 15, 120),
      ),
      aq.append(
        c(e("fe-glow fe-lead1 fe-c-yellow", d(Q("MarriageWeddingPanel#婚宴信息3"))), 15, 233),
      ),
      aq.append(f("fe-glow fe-c-orange", Q("#婚宴举办说明") + C, 15, 327)),
      aq.append(
        c(e("fe-glow fe-lead1 fe-c-white", d(Q("MarriageWeddingPanel#婚宴信息4"))), 15, 345),
      ),
      [75, 185, 300].forEach((ar, as) => {
        let at = c(
          k("tm-btn fe-apply-btn", "secondButton", Q("#申请举办"), () => {
            K.send(1160, (au) => au.u8(as + 1));
          }),
          256,
          ar,
        );
        (Z.push(at), aq.append(at));
      }));
  }
  U.showButtons = (ar) => {
    for (let as of Z) as.classList.toggle("hidden", !ar);
  };
  let a0 = g(J.ui, "btn", "fe-gifts-win", Q("#红包列表")),
    a1 = { page: 1, pages: 1 },
    a2 = j("div", "fe-gift-list"),
    a3 = j("div", "fe-page-count"),
    a4 = k("tm-small", "smallButton", Q("#上一页"), () => ab(-1)),
    a5 = k("tm-small", "smallButton", Q("#下一页"), () => ab(1)),
    a6 = c(j("div", "fe-text fe-center fe-gift-title"), 6, 264),
    a7 = f("fe-glow", "", 92, 289),
    a8 = f("fe-glow", "", 92, 310),
    a9 = f("fe-glow", "", 92, 332);
  {
    let ar = a0.body;
    (ar.append(j("div", "fe-bg fe-bg-gifts")),
      ar.append(
        f("fe-glow fe-c-blue50", Q("#宾客名称"), 35, 8),
        f("fe-glow fe-c-blue50", Q("#等级"), 135, 8),
        f("fe-glow fe-c-blue50", Q("#红包数额"), 196, 8),
      ));
    for (let au = 0; au < ne; au++) ar.append(c(j("div", "fe-copper"), 176, 28 + au * 21));
    let as = j("div", "fe-pager");
    (as.append(a4, a3, a5),
      ar.append(a2, as, a6),
      ar.append(f("fe-glow", Q("#总参与人次") + C, 12, 288), a7),
      ar.append(f("fe-glow", Q("#总红包收益") + C, 12, 310), a8),
      ar.append(f("fe-glow", Q("#剩余未领取") + C, 12, 332), a9),
      ar.append(f("fe-glow fe-c-red", Q("#婚宴结束后结婚双方可各自领走一半红包"), 10, 358)));
    let at = c(
      k("tm-btn fe-mid-btn", "secondButton", Q("#领取"), () => {
        (a0.close(), K.send(1165));
      }),
      0,
      387,
    );
    ((at.style.left = ""), ar.append(at));
  }
  function aa(av) {
    ((a3.textContent = a1.page + "/" + a1.pages),
      n(a4, a1.page > 1),
      n(a5, a1.page < a1.pages),
      (a2.textContent = ""));
    for (let aw of av.rows) {
      let ax = j("div", "fe-gift-row");
      (ax.append(
        j("div", "fe-gift-name " + (aw.online ? "fe-c-white" : "fe-c-gray"), aw.name),
        j("div", "fe-gift-level", String(aw.level)),
        j("div", "fe-gift-copper", String(aw.copper)),
      ),
        ax.addEventListener("click", (ay) => te(J, aw, ay.clientX, ay.clientY)),
        a2.append(ax));
    }
    ((a6.textContent = av.name),
      (a7.textContent = String(av.count)),
      (a8.textContent = String(av.sum)),
      (a9.textContent = String(av.mine)));
  }
  function ab(av) {
    let aw = a1.page + av;
    aw >= 1 && aw <= a1.pages && ((a1.page = aw), K.send(1161, (ax) => ax.u8(aw)));
  }
  ((a0.onOpen = () => {
    ((a1.page = 1),
      (a1.pages = 1),
      aa({ name: "", count: 0, sum: 0, mine: 0, rows: [] }),
      K.send(1161, (av) => av.u8(1)));
  }),
    (a0.update = (av) => {
      !a0.isOpen() || av.page !== a1.page || ((a1.pages = Math.max(av.pages, 1)), aa(av));
    }));
  let ac = g(J.ui, "btn", "fe-give-win", Q("#参加婚宴")),
    ad = c(j("div", "fe-text fe-glow fe-center fe-c-orange fe-panel-title"), 6, 4),
    af = j("input", "fe-gift-input"),
    ag = f("fe-c-orange", "", 93, 230),
    ah = e("fe-tip fe-lead6 hidden", d(Q("MarriageGiveCashGiftPanel#红包信息1"))),
    ai = 0;
  {
    let av = ac.body;
    ((af.type = "text"),
      (af.inputMode = "numeric"),
      (af.maxLength = 10),
      af.addEventListener("input", () => {
        af.value = af.value.replace(/[^0-9]/g, "");
      }),
      av.append(j("div", "fe-bg fe-bg-give"), ad),
      av.append(
        c(e("fe-glow fe-lead2 fe-c-red", d(Q("MarriageGiveCashGiftPanel#赠送红包"))), 10, 100),
      ),
      av.append(f("fe-glow", Q("#请输入您要赠送的红包铜钱数额") + C, 10, 163)),
      av.append(c(j("div", "fe-copper"), 68, 182), af),
      av.append(f("fe-glow", Q("#今日累计赠出红包数") + C, 10, 209), ag),
      av.append(c(j("div", "fe-copper"), 68, 229)));
    let aw = c(
      k("tm-btn fe-mid-btn", "secondButton", Q("#送上红包"), () => {
        let ax = Math.min(Number(af.value) || 0, 900000000);
        ai > 0 && (K.send(1163, (ay) => ay.i32(ai).i32(ax)), K.closeTablePanels());
      }),
      0,
      267,
    );
    ((aw.style.left = ""),
      aw.addEventListener("pointerenter", () => {
        let ax = aw.getBoundingClientRect(),
          ay = J.ui.getBoundingClientRect();
        (c(ah, ax.left - ay.left, ax.bottom - ay.top + 2),
          ah.classList.remove("hidden"),
          r(ah, ax));
      }),
      aw.addEventListener("pointerleave", () => ah.classList.add("hidden")),
      av.append(aw),
      J.ui.append(ah));
  }
  ac.show = (ax) => {
    (K.closeTablePanels(),
      (ai = ax.feastId),
      (ad.textContent = ax.name),
      (ag.textContent = String(ax.gifts)),
      (af.value = String(ax.minCopper)),
      ac.open());
  };
  let aj = ac.close;
  ac.close = () => {
    (ah.classList.add("hidden"), aj());
  };
  let ak = g(J.ui, "btn", "fe-dine-win", Q("#参加婚宴")),
    al = c(j("div", "fe-text fe-glow fe-center fe-c-orange fe-panel-title"), 6, 6),
    am = f("fe-glow", "", 162, 35),
    an = f("fe-c-orange", "", 92, 148),
    ao = f("fe-c-orange", "", 92, 195),
    ap = 0;
  {
    let ax = ak.body;
    (ax.append(j("div", "fe-bg fe-bg-dine"), al),
      ax.append(f("fe-glow", Q("#本餐桌上现在食物人数") + C, 10, 35), am),
      ax.append(
        c(e("fe-glow fe-center fe-lead6 fe-c-red", d(Q("MarriageDinePanel#婚宴信息"))), 10, 60),
      ),
      ax.append(c(e("fe-glow fe-lead6 fe-c-green", d(Q("MarriageDinePanel#婚宴信息2"))), 10, 223)),
      ax.append(
        f("fe-glow", Q("#今日食用婚宴所获得经验"), 10, 127),
        f("fe-glow", Q("#今日食用婚宴所获得真气"), 10, 174),
      ),
      ax.append(c(j("div", "fe-copper"), 68, 147), c(j("div", "fe-copper"), 68, 193), an, ao));
    let ay = c(
      k("tm-btn fe-mid-btn", "secondButton", Q("#食用餐桌上的菜肴"), () => {
        let az = ap;
        (K.closeTablePanels(), K.send(1164, (aA) => aA.i32(az)));
      }),
      0,
      267,
    );
    ((ay.style.left = ""), ax.append(ay));
  }
  return (
    (ak.show = (az) => {
      (K.closeTablePanels(),
        (ap = az.tableId),
        (al.textContent = az.name),
        (am.textContent = String(az.left)),
        (an.textContent = String(az.exp)),
        (ao.textContent = String(az.zhenqi)),
        ak.open());
    }),
    (K.closeTablePanels = () => {
      (ac.close(), ak.close());
    }),
    {
      apply: U,
      gifts: a0,
      give: ac,
      dine: ak,
      openHost() {
        let az = () => {
          ((q() && document.documentElement.classList.contains("vl-mw-compact")) ||
            ((U.win.dataset.place = "pair-left"), (U.win.dataset.placePair = ".fe-gifts-win")),
            U.open(),
            a0.open(),
            U.showButtons(!0));
        };
        U.isOpen() ? (U.close(), queueMicrotask(az)) : az();
      },
      toggleHelp() {
        (delete U.win.dataset.place, delete U.win.dataset.placePair, U.toggle(), U.showButtons(!1));
      },
      closeAll() {
        (U.close(), a0.close(), ac.close(), ak.close());
      },
    }
  );
}
export { ae as a, te as b, ce as c };
