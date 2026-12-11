import {
  A as e,
  B as f,
  C as h,
  F as i,
  G as j,
  ea as k,
  p as l,
  q as m,
  r as n,
  s as o,
  u as p,
} from "./chunk-L26IDQ3S.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { A as r } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var D = { x: 304, y: 179, w: 592, h: 497 },
  q = { x: 228, y: 129, w: 824, h: 547 },
  g = { x: 916, y: 189, w: 260, h: 427, row: 43, gap: 5 },
  bt = 376,
  ft = 62,
  yt = { mob: "Điểm đánh quái" };
function gt(s) {
  return new Promise((t) => {
    let v = document.createElement("link");
    ((v.rel = "stylesheet"),
      (v.href = r(s)),
      (v.onload = () => t(!0)),
      (v.onerror = () => t(!1)),
      document.head.appendChild(v));
  });
}
function K(t, v, x, y) {
  let z = n(t, "nhan");
  return (
    m(z, { x: v, y: x, w: y }),
    (z.style.position = "absolute"),
    (z.style.textAlign = "center"),
    z
  );
}
function S(t, v, x, y) {
  let z = n(t, "the-chon");
  return (
    m(z, { x: v, y: x, w: y }),
    (z.style.position = "absolute"),
    (z.style.textAlign = "center"),
    z
  );
}
async function xt(I) {
  let W = I.ui.querySelector(".wm-window");
  if (!W) return;
  (await gt("css/m/bando.css"), (W.style.display = "none"));
  let a0 = (aJ) => W.querySelector(aJ),
    a1 = a0(".wm-close"),
    a2 = [...W.querySelectorAll(".wm-tab")],
    a3 = a0(".wm-map-box"),
    a4 = a0(".wm-art-view"),
    a5 = a0(".wm-art"),
    a6 = [...W.querySelectorAll(".wm-goto-input")],
    a7 = a0(".wm-goto .wm-btn"),
    a8 = a0(".wm-npc-list"),
    a9 = [...W.querySelectorAll(".wm-check")],
    aa = a0(".wm-scene-name"),
    ab = a0(".wm-tag"),
    ac = I.game;
  function ad(aJ) {
    ac.banDoDi = (ac.banDoDi || 0) + 1;
    try {
      return aJ();
    } finally {
      ac.banDoDi--;
    }
  }
  let ae = e({
      tieuDe: "Bản đồ",
      x: 64,
      y: 38,
      w: 1152,
      h: 668,
      tieuDeW: 385,
      ten: "bdm",
      onDong: () => a1.click(),
    }),
    af = ae.el,
    ag = h({ x: 84, y: 119, w: 1112, h: 567, vao: af }),
    ah = l("div", "bdm-nen bdm-nen-hien"),
    ai = l("div", "bdm-nen bdm-nen-gioi");
  af.append(ah, ai);
  let aj = 0,
    ak = f({
      ds: ["Hiện tại", "Thế giới"],
      x: 459.5,
      y: 71,
      kieu: "ngang",
      vao: af,
      chon: 0,
      onChon: (aJ) => {
        (ak.datChon(aJ), a2[aJ].click(), aF());
      },
    }),
    al = l("div", "bdm-hien");
  (af.append(al),
    al.append(
      S("Tìm tọa độ", 151, 137, 86),
      S("Hiển thị bộ lọc", 137, 315, 115),
      S("Hiện tại", 332, 137, 65),
      S("NPC ở khu vực hiện tại", 957, 137, 178),
      K("X", 116, 199, 10),
      K("Y", 201, 199, 10),
    ));
  let am = S("", 450, 140, 300),
    an = l("div", "bdm-trang-thai");
  (m(an, { x: 758, y: 143, w: 118 }), al.append(am, an));
  let ao = [136, 221].map((aJ) => {
    let aK = l("input", "bdm-nhap");
    return (
      (aK.type = "text"),
      (aK.inputMode = "numeric"),
      (aK.maxLength = 4),
      aK.addEventListener("input", () => {
        aK.value = aK.value.replace(/[^0-9]/g, "");
      }),
      (aK.autocomplete = "off"),
      m(aK, { x: aJ, y: 198, w: 50, h: 30 }),
      p(aK, 50, 30, { x: 35 }),
      al.append(aK),
      aK
    );
  });
  for (let aJ of ao)
    aJ.addEventListener("keydown", (aK) => {
      (aK.stopPropagation(), aK.key === "Enter" && (aJ.blur(), ap()));
    });
  function ap() {
    ao[0].value === "" ||
      ao[1].value === "" ||
      ((a6[0].value = ao[0].value), (a6[1].value = ao[1].value), ad(() => a7.click()));
  }
  i({
    chu: "Đến vị trí này",
    kieu: "nho",
    x: 114,
    y: 246,
    w: 160,
    h: 40,
    onBam: ap,
    vao: al,
    khe: { y: 20 },
  });
  let aq = a9.filter((aK) => aK.dataset.filter !== "player"),
    ar = aq.map((aK, aL) => {
      let aM = bt + aL * ft,
        aN = yt[aK.dataset.filter] || aK.querySelector(".wm-check-label").textContent,
        aO = j({
          chu: "",
          x: 114,
          y: aM,
          bat: aK.classList.contains("is-on"),
          khe: { y: 20 },
          onDoi: () => aK.click(),
        }),
        aP = K(aN, 149, aM + 2.5, 200);
      return (
        (aP.style.textAlign = "left"),
        aP.addEventListener("click", () => aO.el.click()),
        al.append(aO.el, aP),
        aO
      );
    }),
    as = l("div", "bdm-map");
  (m(as, D), a3.classList.add("bdm-mapbox"), as.append(a3), al.append(as));
  let au = a3.querySelector("canvas"),
    av = a3.querySelector(".wm-tip");
  (as.addEventListener(
    "click",
    () => {
      ac.banDoDi = (ac.banDoDi || 0) + 1;
    },
    !0,
  ),
    as.addEventListener("click", () => {
      ac.banDoDi--;
    }));
  let aw = () => {
    let aK = Number.parseFloat(au.style.width) || au.width || 1,
      aL = Number.parseFloat(au.style.height) || au.height || 1;
    ((a3.style.width = aK + "px"),
      (a3.style.height = aL + "px"),
      (a3.style.left = "0px"),
      (a3.style.top = "0px"),
      (a3.style.transform = "scale(" + D.w / aK + ",\x20" + D.h / aL + ")"),
      (av.style.transformOrigin = "0 0"),
      (av.style.transform = "scaleX(" + D.h / aL / (D.w / aK) + ")"));
  };
  (new MutationObserver(aw).observe(au, {
    attributes: !0,
    attributeFilter: ["style", "width", "height"],
  }),
    aw());
  let ax = 0,
    ay = [],
    az = (aK, aL) => {
      let aM = ay.find((aN) => aN.id === aK);
      aM && aM.pc.dispatchEvent(new MouseEvent(aL ? "mouseenter" : "mouseleave"));
    },
    aA = k({
      x: g.x,
      y: g.y,
      w: g.w,
      h: g.h,
      dongCao: g.row,
      khe: g.gap,
      kieu: "tron",
      vao: al,
      veDong(aK, aL, aM) {
        (aM.classList.add("bdm-dong"),
          (aM.dataset.id = String(aK.id)),
          aM.append(l("span", "bdm-dong-trai", aK.sub), l("span", "bdm-dong-phai", aK.name)));
      },
      onChon(aK) {
        (az(ax, !1), (ax = aK.id), az(ax, !0), aB.datTat(!1));
      },
    });
  aA.el.classList.add("bdm-ds");
  let aB = i({
      chu: "Tự động đến chỗ này",
      kieu: "nho-vang",
      x: 916,
      y: 626,
      w: 260,
      h: 40,
      tat: !0,
      vao: al,
      onBam: () => {
        let aK = ay.find((aL) => aL.id === ax);
        aK && ad(() => aK.pc.click());
      },
    }),
    aC = () => {
      ay = [...a8.querySelectorAll(".wm-npc-row")]
        .filter((aL) => !aL.classList.contains("hidden"))
        .map((aL) => ({
          id: Number(aL.dataset.npc),
          name: aL.querySelector(".wm-row-name").textContent,
          sub: (aL.querySelector(".wm-row-sub") || { textContent: "" }).textContent,
          pc: aL,
        }));
      let aK = ay.findIndex((aL) => aL.id === ax);
      (aK < 0 &&
        (az(ax, !1),
        (aK = ay.length > 0 ? 0 : -1),
        (ax = aK === 0 ? ay[0].id : 0),
        aB.datTat(aK < 0)),
        aA.datDs(ay, !0),
        aA.datChon(aK));
    },
    aD = l("div", "bdm-gioi");
  (m(aD, q), aD.append(a4), af.append(aD));
  let aE = () => {
    let aK = Math.min(q.w / a5.offsetWidth, q.h / a5.offsetHeight);
    ((a5.style.transform = "scale(" + aK + ")"),
      (a5.style.transformOrigin = "0 0"),
      (a5.style.position = "absolute"),
      (a5.style.left = (q.w - a5.offsetWidth * aK) / 2 + "px"),
      (a5.style.top = (q.h - a5.offsetHeight * aK) / 2 + "px"));
  };
  ((a4.style.display = "block"), (a4.style.position = "absolute"), (a4.style.inset = "0"), aE());
  function aF() {
    ((aj = a2[1].classList.contains("is-active") ? 1 : 0),
      ak.datChon(aj),
      al.classList.toggle("hidden", aj !== 0),
      aD.classList.toggle("hidden", aj !== 1),
      ah.classList.toggle("hidden", aj !== 0),
      ai.classList.toggle("hidden", aj !== 1),
      ag.classList.toggle("hidden", aj !== 0),
      aj === 0 ? aw() : aE());
  }
  function aG() {
    (o(am, aa.textContent || ""),
      (an.textContent = (ab.textContent || "").replace(/[【】]/g, "")),
      an.classList.toggle("is-war", ab.classList.contains("is-war")));
  }
  function aH() {
    (aq.forEach((aK, aL) => ar[aL].datBat(aK.classList.contains("is-on"))), aC());
  }
  let aI = (aK, aL, aM) => {
    let aN = !1;
    new MutationObserver(() => {
      aN ||
        ((aN = !0),
        queueMicrotask(() => {
          ((aN = !1), aM());
        }));
    }).observe(aK, aL);
  };
  aI(a8, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["class"] }, aC);
  for (let aK of a9) aI(aK, { attributes: !0, attributeFilter: ["class"] }, aH);
  for (let aL of a2) aI(aL, { attributes: !0, attributeFilter: ["class"] }, aF);
  (aI(aa, { childList: !0, characterData: !0, subtree: !0 }, aG),
    aI(
      ab,
      { childList: !0, characterData: !0, subtree: !0, attributes: !0, attributeFilter: ["class"] },
      aG,
    ),
    aI(W, { attributes: !0, attributeFilter: ["class"] }, () => {
      let aM = !W.classList.contains("hidden");
      aM !== ae.mo &&
        (aM ? (az(ax, !1), (ax = 0), aF(), aG(), aH(), ae.hien(), aw(), aE()) : ae.an());
    }),
    aF(),
    aG(),
    aH(),
    W.classList.contains("hidden") || ae.hien());
}
export { xt as dung };
