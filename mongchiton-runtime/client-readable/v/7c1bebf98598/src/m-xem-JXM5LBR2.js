import { b as c } from "./chunk-RJU2TUBK.js";
import {
  a as d,
  b as e,
  c as f,
  d as h,
  f as k,
  g as l,
  h as m,
  i as n,
  j as o,
} from "./chunk-W6CMKKEK.js";
import {
  A as p,
  C as q,
  E as r,
  F as s,
  p as t,
  q as u,
  t as v,
  u as x,
} from "./chunk-L26IDQ3S.js";
import "./chunk-EPVNXJQC.js";
import { a as A, b as D } from "./chunk-LFML3SOD.js";
import { b as E } from "./chunk-TKLMSBFT.js";
import "./chunk-RISS3N4M.js";
import "./chunk-SJH4PNTV.js";
import "./chunk-WKYB46DC.js";
import "./chunk-SSHGDYFI.js";
import "./chunk-RMEIXAO2.js";
import "./chunk-MJOOGOQ6.js";
import "./chunk-E7IVD3HZ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-Y6JUPMT3.js";
import { a as G } from "./chunk-QNHFWYD3.js";
import "./chunk-5KNA3AGO.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import { i as L } from "./chunk-M2HFZX25.js";
import { d as M } from "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var tt = {
    ".wp-tabs\x20>\x20button": ".lk-tabs > .lk-tab",
    ".cp-menu\x20>\x20.cp-menu-btn": ".cp-menu:not(.hidden) > .cp-menu-btn",
  },
  ht = [
    { keys: ["mount"], nap: () => import("./m-thu-cuoi-IYJ3OMKX.js") },
    { keys: ["meridian"], nap: () => import("./m-kinh-mach-7AC327YR.js") },
    { keys: ["lianti"], nap: () => import("./m-ren-luyen-D4O5S5ZC.js") },
    { keys: ["jingjie"], nap: () => import("./m-canh-gioi-HDVHUCMW.js") },
    { keys: ["dantian"], nap: () => import("./m-dan-dien-6U423634.js") },
    { keys: ["dugu", "dck", "gl18"], nap: () => import("./m-cong-phap-G32CDZEP.js") },
    { keys: ["anqi", "bow", "xiao"], nap: () => import("./m-binh-khi-OSM3ITLS.js") },
    { keys: ["chienhon"], nap: () => import("./m-chien-hon-6MAF3B54.js") },
  ];
function rt(N, P, V) {
  let X = N[P].bind(N);
  N[P] = (...a0) => {
    let a1 = X(...a0);
    return (V(...a0), a1);
  };
}
function nt(N, P) {
  let V = P.root,
    X = V.querySelectorAll.bind(V),
    a0 = V.querySelector.bind(V);
  ((V.querySelectorAll = (a4) => X(tt[a4] || a4)), (V.querySelector = (a4) => a0(tt[a4] || a4)));
  let a1 = {
      win: P,
      panel: {
        root: V,
        get visible() {
          return P.visible;
        },
        close: () => P.close(),
      },
      view(a4) {
        let a5 = E().find((a6) => a6.key === a4);
        return a5 ? P.tabs.view(a5) : null;
      },
    },
    a2 = new Set(ht),
    a3 = () => {
      for (let a4 of [...a2])
        a4.keys.every((a5) => E().some((a6) => a6.key === a5)) &&
          (a2.delete(a4),
          a4
            .nap()
            .then((a5) => a5.dungXem(N, a1))
            .catch((a5) => M(a5, { where: "m:xem-the:" + a4.keys.join(",") })));
    };
  return (rt(P.tabs, "sync", a3), a3(), a1);
}
var st = 120;
function ft(N) {
  let a0 = {};
  N.bus.emit("look:m-noi", a0);
  let a1 = a0.win;
  if (!a1) return;
  N.addStyle("css/m/thuoc-tinh.css");
  let a2 = a1.act,
    a3 = p({
      tieuDe: G["人物属性"],
      x: 86,
      y: 51,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mnv-xem",
      onDong: () => a1.close(),
    });
  q({ x: 96, y: 132, w: 1088, h: 534, vao: a3.el });
  let { hinhNv: a4, trangBi: a5 } = f(a3.el);
  a4.append(a1.flag.node, a1.figure.node);
  for (let [as, au] of a1.slotViews)
    ((au.root.dataset.slot = String(as)),
      a5.append(au.root.parentNode === a1.page ? au.root : au.root.parentNode));
  let a6 = o(
      a3.el,
      () => [...a1.root.querySelectorAll(".cp-menu:not(.lk-menu) > .cp-menu-btn")],
      () => [...a1.root.querySelectorAll(".lk-tabs > .lk-tab")],
      (av) => av && av.click(),
    ),
    a7 = e(a3.el, "", "mnv-xa", 104, 362, 180, 120),
    a8 = (av) =>
      av.length === 4
        ? "Offline · lần cuối " + av[2] + "\x20" + av[3].slice(0, 5)
        : av.join("\x20"),
    a9 = () =>
      u(a7, {
        y: Math.min(
          636,
          142 + a6.buoc * a3.el.querySelectorAll(".mnv-the > .mk-the--trai").length + 4,
        ),
      });
  d(a3.el, "ten", 699, 149, 466, 46);
  let aa = e(a3.el, "", "mnv-xanh", 712, 158.5, 360, 27),
    ab = e(a3.el, "", "mnv-phai", 1012, 158, 138, 27);
  (r({ chu: "Thông tin", x: 702, y: 197, w: 225, vao: a3.el }),
    r({ chu: "Chỉ số", x: 937, y: 197, w: 225, vao: a3.el }));
  let ac = h(a3.el, 702, [
      { nhan: "Phái" },
      { nhan: G["帮派"], kieu: "nhat" },
      { nhan: G["配偶"], kieu: "nhat" },
      { nhan: "Thành tựu", kieu: "so" },
      { nhan: G["当前经验"], kieu: "thanh" },
      { nhan: G["需要真气"], kieu: "thanh" },
    ]),
    ad = h(a3.el, 937, [
      { nhan: G["攻　　击"], kieu: "so" },
      { nhan: G["防　　御"], kieu: "so" },
      { nhan: G["暴　　击"], kieu: "so" },
      { nhan: G["闪　　避"], kieu: "so" },
      { nhan: G["攻击速度"], kieu: "xanh" },
      { nhan: G["移动速度"], kieu: "xanh" },
      { nhan: "Sinh lực", kieu: "so" },
      { nhan: "Nội lực", kieu: "so" },
      { nhan: "Thể lực", kieu: "so" },
    ]);
  r({ chu: "Thuộc tính", x: 702, y: 456, w: 460, vao: a3.el });
  let ae = [...a1.root.querySelectorAll(".lk-progress-title .lan-line")].map((av) =>
      (av.textContent || "").replace(/[:：]\s*$/, "").trim(),
    ),
    af = h(
      a3.el,
      702,
      ["Võ học", "Kinh mạch", "Thành tựu"].map((av, aw) => ({ nhan: ae[aw] || av, kieu: "thanh" })),
      { y: 488, h: 108, dongCao: 36, thanhX: 105 },
    ),
    ag = a3.el.querySelectorAll(".mnv-dong"),
    ah = ag[ag.length - 1];
  ah &&
    ((ah.dataset.vlTap = "1"),
    (ah.style.cursor = "pointer"),
    ah.addEventListener("click", () => a2.onAchieve()));
  let ai = (av) => {
    let aw = a1.root.querySelector("." + av);
    return aw ? (aw.textContent || "").trim() : "";
  };
  (s({
    kieu: "nho",
    chu: ai("lk-btn-chat"),
    x: 937,
    y: 488,
    w: 109,
    h: 49,
    khe: { x: 8, y: 10 },
    onBam: () => a2.onChat(),
    vao: a3.el,
  }),
    s({
      kieu: "nho",
      chu: ai("lk-btn-trade"),
      x: 1054,
      y: 488,
      w: 108,
      h: 49,
      khe: { x: 8, y: 10 },
      onBam: () => a2.onTrade(),
      vao: a3.el,
    }),
    s({
      kieu: "nho",
      chu: ai("lk-btn-friend"),
      x: 937,
      y: 547,
      w: 109,
      h: 49,
      khe: { x: 8, y: 10 },
      onBam: () => a2.onFriend(),
      vao: a3.el,
    }),
    s({
      kieu: "nho",
      chu: ai("lk-btn-team"),
      x: 1054,
      y: 547,
      w: 108,
      h: 49,
      khe: { x: 8, y: 10 },
      onBam: () => a2.onTeam(),
      vao: a3.el,
    }));
  let aj = (av, aw, ax, ay) => {
    let az = v(x(t("button", "mnv-nut-anh mnv-nut-" + av), 45, 39, { x: 20, y: 24 }));
    ((az.type = "button"),
      az.setAttribute("aria-label", ay),
      u(az, { x: aw, y: 607, w: 45, h: 39 }),
      az.addEventListener("click", ax),
      a3.them(az));
  };
  (aj("thich", 760, () => a2.onLike(), ai("lk-btn-like")),
    aj("ghet", 825, () => a2.onDislike(), ai("lk-btn-dislike")));
  let ak = [0, 0, 0, 0, 0, 0, 0, 0];
  m(a1.detail);
  let al = k({
      onDetail: () => {
        (al.an(), a1.detail.toggle());
      },
    }),
    am = () => al.dat(ak, a1.other.resistTotals, a1.other.prestigeValue);
  s({
    kieu: "nho-vang",
    chu: "Chi tiết",
    x: 1022,
    y: 606,
    w: 140,
    khe: { y: 10 },
    vao: a3.el,
    onBam: () => {
      (am(), al.hien());
    },
  }).classList.add("mnv-nut-khac");
  let an = l(),
    ao = n(a3.el, () => an.hien(a1.star.counts));
  function ap() {
    let av = a1.info;
    if (!av) {
      aa.textContent = "";
      return;
    }
    ((aa.textContent = av.name),
      (ab.textContent = ""),
      ab.append(t("span", "mnv-vang", "Cấp: "), t("span", "mnv-xanh", String(av.level))),
      ac[0].datChu(G[A[av.party]] || "", "chu"),
      ac[1].datChu(av.guild),
      ac[2].datChu(av.spouse),
      ac[3].datChu(String(av.achieve)),
      av.level === st ? ac[4].thanh.datGiaTri(1, 1) : ac[4].thanh.datGiaTri(av.exp, av.expNeed),
      ac[5].thanh.datGiaTri(av.qi, av.qiMax),
      [av.atk, av.def, av.crit, av.dodge, av.attackSpeed, av.moveSpeed].forEach((aw, ax) =>
        ad[ax].datChu(D(aw)),
      ),
      ad[6].datChu(Math.floor(av.hp) + "/" + Math.floor(av.maxHp)),
      ad[7].datChu(Math.floor(av.mp) + "/" + Math.floor(av.mpMax)),
      ad[8].datChu(Math.floor(av.pp) + "/" + Math.floor(av.ppMax)),
      af[0].thanh.datGiaTri(av.kungfu, av.kungfuMax),
      af[1].thanh.datGiaTri(av.meridian, av.meridianMax),
      af[2].thanh.datGiaTri(av.achieve, av.achieveMax),
      (a7.textContent = a1.awayNote.classList.contains("hidden")
        ? ""
        : a8([...a1.awayNote.children].map((aw) => aw.textContent))),
      a9(),
      ao.dat(a1.star.counts),
      al.mo && am());
  }
  (c(a1, "render", ap),
    c(a1.tabs, "setInfo", () => a3.mo && (a6.dung(), a9())),
    c(a1, "clear", ap),
    c(a1.other, "setFight", (av) => {
      ((ak = Array.isArray(av) ? av.slice() : ak), al.mo && am());
    }));
  let aq = () => !a1.page.classList.contains("hidden") && a1.tabs.tab === "char" && !a1.tabs.active;
  function ar() {
    let av = a1.visible && aq();
    (a1.root.classList.toggle("mnv-an", av),
      av && !a3.mo
        ? (a6.dung(), a3.hien(), ap())
        : !av && a3.mo && (a3.an(), al.an(), an.an(), a1.visible && L(a1.root)));
  }
  (new MutationObserver(ar).observe(a1.root, {
    attributes: !0,
    attributeFilter: ["class"],
    subtree: !0,
  }),
    c(a1, "open", ar),
    ar(),
    nt(N, a1));
}
export { ft as dung };
