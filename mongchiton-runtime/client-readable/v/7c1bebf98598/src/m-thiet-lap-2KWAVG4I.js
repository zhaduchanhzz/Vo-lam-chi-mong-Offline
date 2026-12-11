import {
  A as c,
  B as d,
  C as e,
  F as f,
  G,
  K as g,
  L as h,
  Q as i,
  p as k,
  q as l,
} from "./chunk-L26IDQ3S.js";
import {
  A as m,
  B as n,
  C as o,
  D as p,
  E as s,
  F as t,
  d as u,
  f as v,
  g as w,
  h as x,
  i as y,
  j as A,
  l as B,
  n as C,
  q as E,
  r as F,
  s as H,
  t as I,
  u as K,
  v as L,
  x as N,
  y as O,
  z as P,
} from "./chunk-XMDNI5A4.js";
import { a as R, b as U, d as W, e as X } from "./chunk-BKTFZTJR.js";
import { A as a0, B as a1, C as a2, H as a3, y as a4 } from "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var qt = 1000,
  Jt = 400,
  Pt = { setup: 0, view: 0, mobile: 1, control: 2, pk: 3, account: 4 };
function ao(a5) {
  let { bus: a6 } = a5,
    a7 = a5.game.settings;
  a5.addStyle("css/m/thiet-lap.css");
  let a8 = null,
    a9 = null,
    aa = null,
    ab = 0,
    ac = [],
    ad = [],
    ae = null,
    af = { state: "idle", clock: "00:00" },
    ag = (aM, aN) => {
      let aO = C[aM];
      aO && a8.notice(aO[aN ? 0 : 1], a3);
    },
    ah = (aM, aN, aO, aP, aQ, aR) => {
      let aS = l(k("div", "mtl-t " + (aO || ""), aN), { x: aP, y: aQ, w: aR });
      return (aM.append(aS), aS);
    };
  function ai(aM, aN, aO, aP, aQ, aR = {}) {
    let aS = aR.store || a7,
      aT = aS.byName.get(aN),
      aU = G({
        chu: aO,
        x: aP,
        y: aQ,
        khe: aR.khe || { y: 30 },
        vao: aM,
        tat: !!aR.tat || !!(aT && aT.locked),
        onDoi: () => {
          (ag(aN, aS.toggle(aN)), aD());
        },
      });
    return (ad.push(() => aU.datBat(aS.on(aN) !== !!aR.invert)), aU);
  }
  let aj = 305,
    ak = 672,
    al = 177,
    am = 42,
    an = { x: 10, y: 10 },
    ap = null,
    aq = (aM, aN, aO, aP, aQ) => ah(aM, aN, "mtl-nhan", aO - 5, aP, aQ),
    ar = (aM) => aM.append(l(k("i", "mtl-i mtl-i-vach"), { x: 639.5, y: 181, w: 1, h: 433.5 }));
  function as(aM, aN, aO, aP, aQ) {
    aN.forEach(([aR, aS], aT) => {
      let [aU, aV] = aO(aT),
        aW = G({
          chu: aS,
          x: aU,
          y: aV,
          khe: an,
          vao: aM,
          onDoi: () => {
            (aQ(aR), aD());
          },
        });
      ad.push(() => aW.datBat(aP() === aR));
    });
  }
  let au = (aM, aN, aO, aP, aQ = (aR) => aR) =>
    as(
      aM,
      aO,
      aP,
      () => aQ(a7.get(aN)),
      (aR) => a7.set(aN, aR),
    );
  function av(aM, aN, aO, aP, aQ, aR) {
    (aq(aM, aN, aO, aP, 330),
      as(
        aM,
        aR,
        (aS) => [aO, aP + 33 + aS * am],
        () => ap.opt(aQ),
        (aS) => ap.setOpt(aQ, aS),
      ));
  }
  function aw(aM, aN, aO, aP, aQ, aR, aS, aT) {
    let aU = 0,
      aV = h({
        x: aN,
        y: aO,
        w: 80,
        min: aQ,
        max: aR,
        buoc: aS,
        vao: aM,
        onDoi: (aW) => {
          (clearTimeout(aU), (aU = setTimeout(() => ap.setOpt(aP, aW), Jt)));
        },
      });
    (aV.el.classList.add("mdk-so-" + aP),
      aM.append(l(k("div", "mtl-t", aT), { x: aN + 185, y: aO + 6, w: 60 })),
      ad.push(() => aV.datGiaTri(ap.opt(aP))));
  }
  function ax(aM, aN, aO, aP, aQ, aR) {
    let aS = () => !!a7.on(aQ) || (aR !== null && !!a7.on(aR)),
      aT = G({
        chu: aN,
        x: aO,
        y: aP,
        khe: an,
        vao: aM,
        onDoi: () => {
          let aU = aS() ? 0 : 1;
          (a7.set(aQ, aU), aR !== null && (a7.set(aR, aU), ag(aR, !!aU)), aD());
        },
      });
    ad.push(() => aT.datBat(!aS()));
  }
  function ay(aM) {
    let aN = [
      ...A.slice(0, 4).map((aS) => [aS.name, aS.lines[0], null]),
      ...n
        .filter((aS) => aS.name !== "guideOff")
        .map((aS) => [aS.name, aS.label, aS.may && a8 ? a8.may : null]),
    ];
    aN.forEach(([aS, aT, aU], aV) => ai(aM, aS, aT, aj, al + aV * am, { store: aU, khe: an }));
    let aO = (a8 && a8.wake) || "none",
      aP = al + aN.length * am;
    (ai(aM, "mobWake", p.wake, aj, aP, { khe: an, tat: aO !== "ok" }),
      ah(aM, p.wakeNote[aO], "mtl-phu", aj + 40, aP + 32, 280));
    let aQ = al;
    o.forEach((aS) => {
      let aT = aQ;
      (aq(aM, aS.label, ak, aT, 330),
        au(
          aM,
          aS.name,
          aS.options,
          (aU) =>
            aS.options.length > 3
              ? [ak + (aU % 2) * 150, aT + 33 + Math.floor(aU / 2) * am]
              : [ak + aU * 100, aT + 33],
          (aU) => (aS.name === "effects" && aU === 1 ? 2 : aU),
        ),
        (aQ += 33 + (aS.options.length > 3 ? Math.ceil(aS.options.length / 2) : 1) * am + 10));
    });
    let aR = f({
      kieu: "nho",
      chu: B,
      x: ak,
      y: aQ + 5,
      w: 130,
      khe: { x: 10, y: 30 },
      vao: aM,
      onBam: () => a8.openSound && a8.openSound(),
    });
    (aR.classList.add("mtl-am-thanh"), a8.openSound || aR.datTat(!0), ar(aM));
  }
  function az(aM) {
    (aq(aM, p.label, aj, al, 330),
      au(aM, "mobText", p.options, (aT) => [
        aj + (aT % 2) * 150,
        al + 33 + Math.floor(aT / 2) * am,
      ]));
    let aN = al + 127;
    aq(aM, p.zoom, aj, aN, 330);
    let aO = (aT) => {
        let aU = R.indexOf(a7.get("mobZoom"));
        (a7.set(
          "mobZoom",
          R[Math.max(0, Math.min(R.length - 1, (aU < 0 ? R.indexOf(U) : aU) + aT))],
        ),
          aD());
      },
      aP = f({
        kieu: "nho",
        chu: p.zoomFar,
        x: aj,
        y: aN + 33,
        w: 110,
        vao: aM,
        onBam: () => aO(-1),
      }),
      aQ = ah(aM, "", "mtl-giua mtl-so", aj + 110, aN + 39, 100),
      aR = f({
        kieu: "nho",
        chu: p.zoomNear,
        x: aj + 210,
        y: aN + 33,
        w: 110,
        vao: aM,
        onBam: () => aO(1),
      });
    (ad.push(() => {
      let aT = a7.get("mobZoom");
      ((aQ.textContent = aT + "%"), aP.datTat(aT <= R[0]), aR.datTat(aT >= R[R.length - 1]));
    }),
      ah(aM, p.hint, "mtl-phu mtl-xuong", aj, aN + 78, 320),
      ai(aM, "guideOff", n.find((aT) => aT.name === "guideOff").label, aj, aN + 135, { khe: an }),
      f({
        kieu: "nho",
        chu: x,
        x: aj,
        y: aN + 187,
        w: 300,
        khe: { x: 10, y: 10 },
        vao: aM,
        onBam: () => {
          (a9.an(), a6.emit("thanh:sap-xep", {}));
        },
      }).classList.add("mtl-sap-xep"),
      aq(aM, p.autoHide, ak, al, 330),
      au(aM, "mobAutoHide", p.autoHideOptions, (aT) => [ak, al + 33 + aT * am]),
      ai(aM, "mobFocus", p.focus[0], ak, aN, { khe: an }),
      ah(aM, p.focus[1], "mtl-phu", ak + 40, aN + 32, 280),
      aq(aM, p.blocks, ak, aN + 76, 330));
    let aS = { mobHideTask: "hideTaskTrack", mobHideTeam: "hideTeamInfo" };
    (t.forEach(([aT, aU], aV) =>
      ax(aM, aU, ak + (aV % 2) * 170, aN + 109 + Math.floor(aV / 2) * am, aT, aS[aT] || null),
    ),
      ar(aM));
  }
  function aA(aM) {
    let aN = ap.TEXT;
    (av(aM, aN.move, aj, al, "padMove", [
      [0, aN.moveFree],
      [1, aN.moveDir8],
    ]),
      av(aM, aN.stick, aj, al + 117, "padStick", [
        [0, aN.stickFloat],
        [1, aN.stickFixed],
      ]),
      aq(aM, aN.jump, aj, al + 234, 330),
      aw(aM, aj, al + 267, "padJump", 6, 20, 1, aN.tiles.trim()),
      av(aM, aN.hold, ak, al, "padHold", [
        [1, aN.holdOn],
        [0, aN.holdOff],
      ]),
      av(aM, aN.hand, ak, al + 117, "padHand", [
        [0, aN.handRight],
        [1, aN.handLeft],
      ]));
    let aO = G({
      chu: "Dùng cần để nhảy ở chế độ nhảy",
      x: ak,
      y: al + 234,
      khe: an,
      vao: aM,
      onDoi: (aP) => X(aP),
    });
    (aO.el.classList.add("mdk-dung-can-nhay"),
      ad.push(() => aO.datBat(W())),
      f({
        kieu: "nho",
        chu: y,
        x: ak,
        y: al + 290,
        w: 200,
        khe: { x: 10, y: 10 },
        vao: aM,
        onBam: () => {
          (a9.an(), ap.openEdit());
        },
      }).classList.add("mdk-sua"),
      ar(aM));
  }
  function aB(aM) {
    let aN = ap.TEXT;
    (aq(aM, aN.pkMode, aj, al, 330),
      as(
        aM,
        ap.PK_MODES.map((aP, aQ) => [aQ, aP]),
        (aP) => [aj + (aP % 2) * 150, al + 33 + Math.floor(aP / 2) * am],
        ap.pkMode,
        (aP) => ap.setPkMode(aP),
      ),
      av(aM, aN.pkLock, aj, al + 159, "padPkLock", [
        [1, aN.pkLockOn],
        [0, aN.pkLockOff],
      ]),
      av(aM, aN.chainBasic, aj, al + 276, "padChainBasic", [
        [1, aN.chainBasicOn],
        [0, aN.chainBasicOff],
      ]));
    let aO = [
      [0, null],
      [1, aN.pkStop],
      [2, aN.pkCounter],
    ];
    (av(
      aM,
      aN.pkAfk,
      ak,
      al,
      "padPkAfk",
      aO.map(([aP, aQ]) => [aP, aQ || aN.pkAfkGo]),
    ),
      av(
        aM,
        aN.pkPath,
        ak,
        al + 159,
        "padPkPath",
        aO.map(([aP, aQ]) => [aP, aQ || aN.pkPathGo]),
      ),
      aq(aM, aN.chain, ak, al + 318, 330).classList.add("mtl-xuong"),
      f({
        kieu: "nho",
        chu: "Hướng dẫn PK",
        x: aj,
        y: 625,
        w: 135,
        khe: { x: 10, y: 30 },
        vao: aM,
        onBam: () => {
          (a9.an(), a6.emit("pk:guide", {}));
        },
      }).classList.add("mdk-huong-dan-pk"),
      f({
        kieu: "nho",
        chu: aN.chainSet,
        x: ak,
        y: al + 378,
        w: 170,
        khe: { y: 30 },
        vao: aM,
        onBam: () => {
          (a9.an(), ap.openChain());
        },
      }).classList.add("mdk-chuoi"),
      ar(aM));
  }
  function aC(aM) {
    (A.slice(6).forEach((aP, aQ) => ai(aM, aP.name, aP.lines[0], aj, al + aQ * am, { khe: an })),
      f({
        kieu: "nho",
        chu: u,
        x: ak,
        y: al,
        w: 130,
        khe: { x: 10, y: 30 },
        vao: aM,
        onBam: () => aI(),
      }).classList.add("mtl-mo-bug"),
      f({
        kieu: "nho",
        chu: s.char,
        x: ak,
        y: al + 62,
        w: 230,
        khe: { x: 10, y: 30 },
        vao: aM,
        onBam: () => a8 && a8.leave("char"),
      }).classList.add("mtl-thoat-char"),
      f({
        kieu: "nho",
        chu: s.logout,
        x: ak,
        y: al + 124,
        w: 170,
        khe: { x: 10, y: 30 },
        vao: aM,
        onBam: () => a8 && a8.leave("logout"),
      }).classList.add("mtl-thoat-logout"));
    let aN = al + 5 * am + 10;
    (aq(aM, "Hiện trên màn hình (bỏ dấu để ẩn)", aj, aN, 330),
      a4.forEach(([aP, aQ], aR) => {
        let aS = aR < 5 ? 0 : 1,
          aT = G({
            chu: aQ,
            x: aS ? ak : aj,
            y: aN + 33 + (aS ? aR - 5 : aR) * 37,
            khe: an,
            vao: aM,
            onDoi: () => {
              (a1(aP, !a0(aP)), aD());
            },
          });
        (aT.el.classList.add("mdk-tb-" + aP), ad.push(() => aT.datBat(!a0(aP))));
      }));
    let aO = aN + 33 + 148;
    (f({
      kieu: "nho",
      chu: "Bật hết",
      x: ak,
      y: aO,
      w: 130,
      khe: { y: 10 },
      vao: aM,
      onBam: () => {
        (a2(!1), aD());
      },
    }).classList.add("mdk-tb-bat-het"),
      f({
        kieu: "nho",
        chu: "Tắt hết",
        x: ak + 150,
        y: aO,
        w: 130,
        khe: { y: 10 },
        vao: aM,
        onBam: () => {
          (a2(!0), aD());
        },
      }).classList.add("mdk-tb-tat-het"),
      ar(aM));
  }
  function aD() {
    a9 && a9.mo && ad.forEach((aM) => aM());
  }
  (a6.on("settings:changed", aD), a6.on("pk:mode", aD));
  function aE() {
    let aM = {};
    (a6.emit("cai-dat:pad", aM),
      (ap = aM.api || null),
      (a9 = c({
        tieuDe: v,
        x: 268,
        y: 75,
        w: 744,
        h: 610,
        tieuDeW: 385,
        onDong: () => a8.sound("ui.close"),
      })),
      a9.el.classList.add("mtl-cua-so"),
      e({ x: 278, y: 162, w: 724, h: 513, vao: a9.el }),
      (aa = d({
        ds: w,
        x: 279,
        y: 117,
        kieu: "ngang",
        buoc: 136,
        vao: a9.el,
        onChon: (aN) => aF(aN),
      })),
      [ay, az, aA, aB, aC].forEach((aN, aO) => {
        let aP = k("div", "mtl-pane hidden");
        (a9.el.append(aP), ac.push(aP), ap || aO < 2 || aO > 3 ? aN(aP) : aa.hien(aO, !1));
      }));
  }
  function aF(aM) {
    ((ab = aM), aa.datChon(aM), ac.forEach((aN, aO) => aN.classList.toggle("hidden", aO !== aM)));
  }
  function aG(aM) {
    a9 || aE();
    let aN = a9.mo;
    (a9.hien(), aF(aM), aD(), aN || a8.sound("ui.open"));
  }
  function aH() {
    let aM = c({
      tieuDe: u,
      x: 419,
      y: 84,
      w: 527,
      h: 575,
      tieuDeW: 300,
      onDong: () => a8.sound("ui.close"),
    });
    (aM.el.classList.add("mtl-bug"),
      aM.them(l(k("i", "mtl-i mtl-i-nen-phan-hoi"), { x: 439, y: 124, w: 487, h: 430 })),
      E.forEach((b3, b4) => ah(aM.el, b3, "mtl-vang", 452, 135 + b4 * 27, 466)));
    let aN = ah(aM.el, "", "mtl-cam", 452, 189, 330);
    (ah(aM.el, F[0], "mtl-nhan", 459, 268, 75), ah(aM.el, F[1], "mtl-nhan", 459, 302, 75));
    let aO = 0,
      aP = !1,
      aQ = 0,
      aR = l(k("div", "mtl-loai mk-cham"), { x: 534, y: 266, w: 370, h: 30 });
    aR.dataset.vlTap = "1";
    let aS = ah(aR, "", "mtl-ngoc", 10, 2, 320);
    (aR.append(l(k("i", "mtl-i mtl-i-mui-chon"), { x: 344, y: 10.5, w: 20, h: 10 })),
      aR.addEventListener("click", () => {
        aP ||
          i({
            neo: aR,
            w: 370,
            chon: aO,
            ds: H.map((b3, b4) => ({
              chu: b3,
              onBam: () => {
                ((aO = b4), b0());
              },
            })),
          });
      }),
      aM.them(aR));
    let aT = g({ x: 534, y: 300, w: 370, h: 30, toiDa: O, khe: { y: 4 }, vao: aM.el });
    aT.el.classList.add("mtl-o-nhap");
    let aU = l(k("textarea", "mtl-noi-dung"), { x: 460, y: 339, w: 444, h: 193 });
    ((aU.maxLength = P), (aU.placeholder = I), aM.them(aU));
    let aV = a8.rec,
      aW = f({
        kieu: "to",
        chu: m.start,
        x: 439,
        y: 574,
        w: 150,
        h: 65,
        khe: { x: 18 },
        vao: aM.el,
        onBam: () => aV && aV.toggle(),
      });
    aW.classList.add("mtl-rec");
    let aX = f({
      kieu: "nho",
      chu: m.save,
      x: 800,
      y: 181,
      w: 100,
      h: 40,
      vao: aM.el,
      onBam: () => aV && aV.download(),
    });
    aX.classList.add("mtl-tai-ve");
    let aY = f({
      kieu: "vang",
      chu: K,
      x: 607.5,
      y: 574,
      w: 150,
      h: 65,
      khe: { x: 18 },
      vao: aM.el,
      onBam: () => {
        let b3 = Date.now(),
          b4 = aT.giaTri.trim(),
          b5 = aU.value.trim();
        aP ||
          b3 - aQ < qt ||
          [...b4].length < N ||
          [...b5].length < N ||
          ((aQ = b3), a8.sendBug(aO, b4, b5) && ((aP = !0), b0()));
      },
    });
    aY.classList.add("mtl-ok");
    let aZ = f({
      kieu: "to",
      chu: L,
      x: 776,
      y: 574,
      w: 150,
      h: 65,
      khe: { x: 18 },
      vao: aM.el,
      onBam: () => b1(),
    });
    aZ.classList.add("mtl-huy");
    function b0() {
      ((aS.textContent = H[aO]), aY.datTat(aP), aZ.datTat(aP));
    }
    function b1() {
      ((aO = 0), aT.datGiaTri(""), (aU.value = ""), (aP = !1), b0());
    }
    function b2(b3) {
      af = b3;
      let b4 = b3.state === "rec",
        b5 = !!(aV && aV.supported);
      (aW.datChu(b4 ? m.stop : m.start),
        aW.datTat(!b5 || (b3.state !== "idle" && b3.state !== "done" && !b4)),
        aX.classList.toggle("hidden", b3.state !== "done"),
        (aN.textContent = b5
          ? b4
            ? m.recording(b3.clock)
            : b3.state === "done"
              ? m.recorded(b3.clock)
              : ""
          : m.unsupported.split(".\x20")[0] + "."));
    }
    return (
      b0(),
      b2(af),
      {
        w: aM,
        ve: b0,
        veRec: b2,
        reset: b1,
        mo: () => {
          (aM.mo || a8.sound("ui.open"), aM.hien());
        },
        unlock: () => {
          ((aP = !1), b0());
        },
      }
    );
  }
  function aI() {
    (a9 && a9.mo && a9.an(), ae || (ae = aH()), ae.mo());
  }
  function aJ() {
    (ae && ae.w.mo && (ae.w.an(), a8.sound("ui.close")),
      a9 && a9.mo && (a9.an(), a8.sound("ui.close")));
  }
  let aK = {
      get el() {
        return a9 ? a9.el : null;
      },
      get open() {
        return !!((a9 && a9.mo) || (ae && ae.w.mo));
      },
      toggle: () => (aK.open ? aJ() : aG(0)),
      openTab(aM) {
        if (aM === "bug") {
          aI();
          return;
        }
        aG(Pt[aM] !== void 0 ? Pt[aM] : 0);
      },
      close: aJ,
      sync: aD,
      bugSent: () => ae && ae.reset(),
      bugUnlock: () => ae && ae.unlock(),
      recSync: (aM) => {
        ((af = aM), ae && ae.veRec(aM));
      },
    },
    aL = { win: aK, opts: null };
  if ((a6.emit("settings:m", aL), (a8 = aL.opts), !a8))
    throw new Error("settings:m: hệ thống cài đặt không trả lời (index.js)");
}
export { ao as dung };
