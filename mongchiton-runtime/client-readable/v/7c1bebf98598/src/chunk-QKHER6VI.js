import {
  $a as c,
  Ja as d,
  Ka as g,
  La as h,
  Na as i,
  Oa as k,
  Pa as l,
  Qa as m,
  R as n,
  Ra as o,
  S as p,
  Sa as r,
  Ta as s,
  Ua as u,
  Va as v,
  Wa as w,
  Xa as x,
  Ya as y,
  Za as z,
  _a as A,
  a as C,
  ab as E,
  b as F,
  bb as G,
  c as H,
  cb as I,
  d as K,
  db as L,
  e as M,
  eb as N,
  f as O,
  fb as P,
  gb as Q,
  hb as R,
  i as S,
  ib as T,
  jb as U,
  kb as W,
  lb as a0,
  mb as a1,
  nb as a2,
  rb as a3,
} from "./chunk-D3YG72IE.js";
import { e as a4 } from "./chunk-Y6JUPMT3.js";
import { a as a5 } from "./chunk-PZ4QCT6Y.js";
import { l as a6 } from "./chunk-MBGQJ7I7.js";
import { x as a7 } from "./chunk-DUIZS5LM.js";
var tt = 16;
function Jt(a8) {
  let a9 = Math.floor(a8 / 10),
    aa = a8 % 10;
  return a7("/art/res/data/mc/flag/lv" + a9 + "flag.swf/ui.party.flag.lv" + a9 + "." + aa + ".png");
}
function te(a8, a9, aa) {
  let ab = S(a8, { cls: "pt-flag", width: 680, height: 378, title: d, onClose: () => az() }),
    ac = ab.body;
  ac.append(F(C("div", "pt-flag-bg"), 10, 2));
  let ad = () => (aa.guild ? aa.guild() : null),
    ae = (aC, aD, aE, aF = "") => F(C("div", "pt-label pt-flag-center " + aF), aC, aD, aE, 20);
  ac.append(F(C("span", "pt-label c-white", l + ":"), 26, 30));
  let af = ae(18, 45, 127, "c-green");
  (ac.append(af), ac.append(F(C("span", "pt-label c-white", m + ":"), 26, 68)));
  let ag = ae(18, 85, 127, "c-green");
  ac.append(ag);
  let ah = F(C("img", "pt-flag-img hidden"), 29, 115);
  ((ah.alt = ""), ac.append(ah), ac.append(F(C("span", "pt-label c-white", x), 25, 243)));
  let ai = ae(18, 256, 127, "c-green");
  ac.append(ai);
  let aj = F(C("span", "pt-label c-white"), 25, 280);
  ac.append(aj);
  let ak = ae(245, 33, 423),
    al = F(C("span", "pt-label c-white"), 194, 57),
    am = ["purple", "green", "blue"].map((aC) => F(C("div", "pt-flag-power is-" + aC), 248, 57));
  ac.append(ak, al, ...am);
  let an = [196, 283, 350, 430, 483, 583];
  g.forEach((aC, aD) => ac.append(F(C("span", "pt-label c-blue50", aC), an[aD], 100)));
  let ao = F(C("div", "pt-flag-list"), 176, 122, 491, 180);
  ac.append(ao);
  let ap = 0,
    aq = F(
      H("pt-btn2", v, () => ay.show()),
      135,
      315,
    ),
    ar = F(
      H("pt-btn2", i, () => av.show()),
      208,
      315,
    ),
    as = F(
      H("pt-btn2", k, () => aw.show()),
      285,
      315,
    ),
    at = F(
      H("pt-btn2", w, () => {
        let aC = a9.flagInfo,
          aD = ad(),
          aE = aD && aD.store.info ? aD.store.info.upgrade : null;
        aC && aC.level < 3 && aE && aE.length > 0 ? ax.show(aC, aE) : aa.notice && aa.notice(G);
      }),
      360,
      315,
    ),
    au = F(
      H("pt-btn2", h, () => {
        ap > 0 && a9.putFlag(ap);
      }),
      438,
      315,
    );
  ac.append(aq, ar, as, at, au);
  let av = Vt(a8, a9, aa),
    aw = Xt(a8, a9),
    ax = Wt(a8, ad),
    ay = Kt(a8, ad, () => {
      ab.visible || aB();
    });
  function az() {
    (av.close(), aw.close(), ax.close());
  }
  function aA() {
    let aC = a9.flags,
      aD = a9.flagInfo;
    if (
      (K(ah, !aD),
      (af.textContent = aD ? aD.name : ""),
      (ag.textContent = aD ? aD.level + E : ""),
      aD && a4(ah, aD.img),
      M(ao),
      !aC)
    )
      return;
    let aE = aC.points.length;
    ((ai.textContent = aC.mine + z), (aj.textContent = y.replace("$0", String(aE))));
    let [aF, aG] = aC.top;
    M(ak);
    let aH = (aQ, aR, aS, aT) =>
        ak.append(C("span", aQ, aR + ":" + (aT > 0 || aR === 3 ? aS : A) + "(" + aT + z + ")")),
      aI = tt - aF.count - aG.count;
    (aH("c-purple", 1, aF.name, aF.count),
      aH("c-green", 2, aG.name, aG.count),
      aH("c-blue", 3, c, aI),
      (al.textContent = tt + z));
    let aJ = (aQ) => (aQ === 0 ? 0 : Math.trunc((aQ / tt) * 100) / 100),
      aK = aJ(aF.count),
      aL = aJ(aG.count),
      aM = [aF.count === 0 ? 1 : 400 * aK, aG.count === 0 ? 1 : 400 * aL, 400 * (1 - aK - aL)],
      aN = 248;
    aM.forEach((aQ, aR) => {
      let aS = Math.max(0, Math.round(aQ * 100) / 100);
      ((am[aR].style.left = aN + "px"), (am[aR].style.width = aS + "px"), (aN += aS));
    });
    let aO = aC.points;
    aO.some((aQ) => aQ.id === ap) || (ap = aO.length > 0 ? aO[0].id : 0);
    for (let aQ of aO) {
      let aR = H("pt-flag-row" + (aQ.id === ap ? " is-on" : ""), "", () => {
        ((ap = aQ.id), aA());
      });
      if (
        (aR.append(
          F(C("span", "pt-cell pt-flag-cell c-green", aQ.sceneName), 0, 2, 90),
          F(C("span", "pt-cell pt-flag-cell c-white", aQ.x + "," + aQ.y), 90, 2, 60),
        ),
        aQ.taken)
      ) {
        (aR.append(
          F(C("span", "pt-cell pt-flag-cell c-white", aQ.flagName), 155, 2, 90),
          F(C("span", "pt-cell pt-flag-cell c-white", String(aQ.level)), 246, 2, 45),
          F(C("span", "pt-cell pt-flag-cell c-white", aQ.guildName), 289, 2, 87),
        ),
          aR.append(F(C("div", "pt-flag-bar-bg"), 377, 5)));
        let aS = F(C("div", "pt-flag-bar"), 381, 8),
          aT = C("div", "pt-flag-bar-fill"),
          aU = Math.max(0, Math.min(1, aQ.maxHp > 0 ? aQ.hp / aQ.maxHp : 0));
        ((aT.style.width = Math.round(aU * 100) + "%"),
          aS.append(aT, C("span", "pt-flag-bar-num", Math.floor(aU * 100) + "%")),
          aR.append(aS),
          a5(aR, aQ.guildName));
      }
      ao.append(aR);
    }
    let aP = aO.find((aV) => aV.id === ap);
    au.disabled = !aP || aP.taken;
  }
  function aB() {
    (ab.open(), a9.needFlags(!0));
    let aC = ad();
    (aC && aC.store && typeof aC.store.ask == "function" && aC.store.ask("info", !0), aA());
  }
  return (
    a9.on("flags", () => ab.visible && aA()),
    a9.on("flagInfo", () => ab.visible && aA()),
    {
      get visible() {
        return ab.visible;
      },
      open: aB,
      enter() {
        let aC = ad(),
          aD = aC && aC.store ? aC.store.more.get(aC.store.self.id) : null;
        !aC || (aD && aD.skipHelp) ? (ab.visible ? ab.close() : aB()) : ay.show();
      },
      close() {
        (ab.close(), ay.close());
      },
      closeDialogs() {
        az();
      },
      render: aA,
    }
  );
}
function Kt(a8, a9, aa) {
  let ab = C("div", "pt-flag-help hidden");
  ab.append(F(C("div", "pt-flag-help-bg"), 3, 3));
  let ac = !1,
    ad = F(
      H("pt-check", "", () => {
        ((ac = !ac), ad.classList.toggle("is-on", ac));
        let af = a9();
        af && af.actions && af.actions.setFlagHelp(ac);
      }),
      13,
      356,
    ),
    ae = H("pt-btn2 pt-flag-help-ok", I, () => {
      (ab.classList.add("hidden"), aa());
    });
  return (
    (ae.style.top = "354px"),
    ab.append(ad, ae),
    a8.appendChild(ab),
    {
      show() {
        let af = a9(),
          ag = af && af.store ? af.store.more.get(af.store.self.id) : null;
        ((ac = !!(ag && ag.skipHelp)),
          ad.classList.toggle("is-on", ac),
          ab.classList.remove("hidden"));
      },
      close: () => ab.classList.add("hidden"),
    }
  );
}
function Wt(a8, a9) {
  let aa = S(a8, { cls: "pt-flag-upgrade", width: 469, height: 264, title: L }),
    ab = aa.body;
  ab.append(F(C("div", "pt-flag-upgrade-bg"), 10, 2));
  let ac = F(C("img", "pt-flag-img"), 10, 28);
  ac.alt = "";
  let ad = F(C("div", "pt-text c-green pt-lead4"), 318, 129, 136),
    ae = F(C("div", "pt-text c-white pt-lead4"), 178, 27);
  O(ae, "R：\nG：\nB：");
  let af = F(C("div", "pt-text c-white pt-lead4"), 180, 88);
  O(af, T);
  let ag = F(C("div", "pt-text pt-flag-up-costs"), 318, 32),
    ah = R.split("\x0a").map((au) => {
      let av = C("span", "c-white", "0");
      return (ag.append(C("span", "c-orange", au), av), av);
    });
  ab.append(ac, ad, ae, af, ag);
  let ai = 2,
    aj = 1,
    ak = 0,
    al = F(
      H("pt-page-btn is-prev", "", () => at(aj - 1)),
      53,
      162,
    ),
    am = F(C("span", "pt-label c-white pt-flag-center"), 73, 164, 36, 20),
    an = F(
      H("pt-page-btn is-next", "", () => at(aj + 1)),
      108,
      162,
    ),
    ao = F(
      H("pt-btn", Q, () => {}),
      197,
      162,
    );
  ao.disabled = !0;
  let ap = (au) => () => {
      aa.close();
      let av = a9();
      av && av.actions && av.actions.flagUp(au());
    },
    aq = F(
      H(
        "pt-btn2",
        N,
        ap(() => ai * 10 + aj),
      ),
      60,
      200,
    ),
    ar = H(
      "pt-btn2 pt-flag-up-keep",
      P,
      ap(() => ak),
    );
  ar.style.top = "200px";
  let as = H("pt-btn2 pt-flag-up-cancel", p, () => aa.close());
  ((as.style.top = "200px"), ab.append(al, am, an, ao, aq, ar, as));
  function at(au) {
    ((aj = Math.min(4, Math.max(1, au))),
      a4(ac, ai * 10 + aj),
      (al.disabled = aj === 1),
      (an.disabled = aj === 4),
      (am.textContent = aj + "/4"));
  }
  return {
    show(au, av) {
      ((ai = au.level + 1),
        (ak = au.img),
        O(ad, U.replace("$0", String(ai))),
        [-1, 2031, 2032, 2033, 2034].forEach((aw, ax) => {
          let ay = av.find((az) => az.item === aw);
          ah[ax].textContent = ay ? String(ay.count) : "0";
        }),
        at(1),
        aa.open());
    },
    close: () => aa.close(),
  };
}
function Vt(a8, a9, aa) {
  let ab = S(a8, { cls: "pt-flag-rename pt-second", width: 210, height: 165, title: i }),
    ac = ab.body;
  (ac.append(F(C("div", "pt-flag-rename-bg"), 6, 2)),
    ac.append(F(C("span", "pt-label c-white", o), 16, 6)),
    ac.append(F(C("div", "pt-input-bg"), 44, 28, 118, 20)));
  let ad = F(C("input", "pt-input"), 46, 28, 114, 20);
  ((ad.type = "text"), (ad.maxLength = 12), ad.setAttribute("aria-label", l), ac.append(ad));
  let ae = F(C("div", "pt-text c-orange pt-lead6"), 16, 60, 180);
  return (
    ac.append(ae),
    ac.append(
      F(
        H("pt-btn2", n, () => {
          let af = ad.value.normalize("NFC");
          af === ""
            ? aa.alert([{ text: s }])
            : [...af].length < 2
              ? aa.alert([{ text: u }])
              : (ab.close(), a9.renameFlag(af));
        }),
        30,
        110,
      ),
    ),
    ac.append(
      F(
        H("pt-btn2", p, () => ab.close()),
        120,
        110,
      ),
    ),
    {
      show() {
        ad.value = "";
        let af = a9.flagInfo;
        (O(ae, r.replace("10000000", String(af ? Math.round(af.renameCost) : 10000000))),
          ab.open());
      },
      close: () => ab.close(),
    }
  );
}
function et(a8, a9) {
  M(a8);
  for (let aa of String(a9).split("\x0a")) a8.append(C("div", "", aa === "" ? "\u00a0" : aa));
}
function Xt(a8, a9) {
  let aa = S(a8, { cls: "pt-flag-change", width: 471, height: 428, title: k, onClose: () => ar() }),
    ab = aa.body;
  ab.append(F(C("div", "pt-flag-change-bg"), 10, 2));
  let ac = F(C("div", "pt-text c-white pt-lead3"), 188, 35);
  et(ac, a0);
  let ad = F(C("div", "pt-text c-white pt-lead8"), 188, 95);
  et(ad, a1);
  let ae = F(C("div", "pt-text c-orange pt-lead8 pt-flag-change-tip"), 325, 54);
  ab.append(ac, ad, ae);
  let af = F(C("img", "pt-flag-img hidden"), 6, 34);
  ((af.alt = ""), ab.append(af));
  let ag = 1,
    ah = [1, 1, 1],
    ai = [15, 164, 313].map((as, at) => {
      let au = F(
        H("pt-flag-level", "", () => ap(at + 1)),
        as,
        194,
      );
      au.dataset.level = String(at + 1);
      let av = F(C("img", "pt-flag-img"), 0, 0);
      return ((av.alt = ""), au.append(av), ab.append(au), { box: au, img: av });
    }),
    aj = [50, 203, 354].map((as, at) => {
      let au = F(
          H("pt-page-btn is-prev", "", () => aq(at + 1, -1)),
          as,
          324,
        ),
        av = F(C("span", "pt-label c-white pt-flag-center"), as + 20, 324, 36, 20),
        aw = F(
          H("pt-page-btn is-next", "", () => aq(at + 1, 1)),
          as + 55,
          324,
        );
      return (ab.append(au, av, aw), { prev: au, page: av, next: aw });
    }),
    ak = F(
      H("pt-btn2", W, () => {
        (ag >= 1 && ag <= 3 && a9.flagInfo && a9.setFlagImage(ag * 10 + ah[ag - 1]), aa.close());
      }),
      100,
      365,
    ),
    al = H("pt-btn2 pt-flag-change-cancel", p, () => aa.close());
  ((al.style.top = "365px"), ab.append(ak, al));
  function am(as) {
    let at = ah[as - 1];
    a4(ai[as - 1].img, as * 10 + at);
    let au = aj[as - 1];
    ((au.prev.disabled = at === 1),
      (au.next.disabled = at === 4),
      (au.page.textContent = at + "/4"));
  }
  function an() {
    ai.forEach((as, at) => as.box.classList.toggle("is-on", at + 1 === ag));
  }
  function ao() {
    (a4(af, ag * 10 + ah[ag - 1]), af.classList.remove("hidden"));
  }
  function ap(as) {
    ((ag = as), an(), ao());
  }
  function aq(as, at) {
    ((ah[as - 1] = Math.min(4, Math.max(1, ah[as - 1] + at))),
      am(as),
      as === ag && !af.classList.contains("hidden") && ao());
  }
  function ar() {
    for (let as of [af, ...ai.map((at) => at.img)]) a6(as);
  }
  return {
    show() {
      let as = a9.flagInfo;
      if (!as) return;
      ((ag = Math.min(3, Math.max(1, as.level))), ah.fill(1));
      let at = as.imageCost > 0 ? String(Math.round(as.imageCost)) : "20000000";
      (et(ae, a3(a2, [ag, ag]).replace("20000000", at)),
        a6(af),
        af.classList.add("hidden"),
        af.removeAttribute("src"));
      for (let au = 1; au <= 3; au++) am(au);
      (an(), aa.open());
    },
    close: () => aa.close(),
  };
}
export { Jt as a, te as b };
