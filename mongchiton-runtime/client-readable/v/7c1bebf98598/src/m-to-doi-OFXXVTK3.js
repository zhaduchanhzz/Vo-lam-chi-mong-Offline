import { b as c } from "./chunk-RJU2TUBK.js";
import { b as d } from "./chunk-OMLPMDBO.js";
import { g as e } from "./chunk-W6CMKKEK.js";
import "./chunk-EWN7VH5J.js";
import {
  A as f,
  F as g,
  G as h,
  K as i,
  M as j,
  U as k,
  W as l,
  X as m,
  Y as n,
  Z as q,
  _ as r,
  ba as s,
  e as t,
  g as u,
  n as v,
  p,
  q as w,
  t as x,
  u as y,
  z,
} from "./chunk-L26IDQ3S.js";
import { d as A, f as B, j as C, k as E, m as F, n as G } from "./chunk-JZXHKH7C.js";
import { g as H, i as I, j as J, k as L } from "./chunk-NDEAGGZK.js";
import { a as N } from "./chunk-5CGN6LVN.js";
import "./chunk-EPVNXJQC.js";
import "./chunk-HTKXDDLM.js";
import { b as O } from "./chunk-LFML3SOD.js";
import "./chunk-66XOTRMY.js";
import "./chunk-RISS3N4M.js";
import "./chunk-SJH4PNTV.js";
import { g as P } from "./chunk-WMJD3VX7.js";
import { a as Q, b as R, c as S, d as U, e as V } from "./chunk-TTMNW7ZS.js";
import "./chunk-WKYB46DC.js";
import "./chunk-SSHGDYFI.js";
import "./chunk-TP7LR553.js";
import "./chunk-RMEIXAO2.js";
import "./chunk-MJOOGOQ6.js";
import { b as W } from "./chunk-E7IVD3HZ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-R7R6YKHH.js";
import "./chunk-JPJB2LUO.js";
import "./chunk-G7DFYPEP.js";
import "./chunk-R3SUXC4Y.js";
import "./chunk-Y6JUPMT3.js";
import { a as X } from "./chunk-QNHFWYD3.js";
import "./chunk-5KNA3AGO.js";
import { a as Y, e as Z } from "./chunk-6FNWBOG3.js";
import "./chunk-TQ7FALG4.js";
import "./chunk-ZGMMHQJC.js";
import "./chunk-LTSCT4IL.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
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
import { x as a0 } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var yn = 1.6,
  Se = (() => {
    let a1 = {};
    for (let a2 = 0; a2 < 6; a2++)
      ((a1[1 + a2] = [305.7, 100.2 + 72 * a2]), (a1[7 + a2] = [598.2, 100.2 + 72 * a2]));
    return ((a1[13] = [452.2, 460.2]), (a1[16] = [524.2, 460.2]), (a1[14] = [344.2, 532.2]), a1);
  })(),
  Ne = 481,
  we = 440,
  xe = 5,
  ie = 6,
  Le = 450,
  Me = {
    purple: "hn-c-tim",
    orange: "hn-c-vang",
    green: "hn-c-xanh",
    blue: "hn-c-lam",
    yellow: "hn-c-vang",
    white: "",
    red: "hn-c-do",
  };
function se(a1, a2, a3) {
  (a1.addStyle("css/m/thuoc-tinh.css"), a1.addStyle("css/m/hon-nhan.css"));
  let a4 = a1.game.weddingM,
    a5 = a4.api,
    a6 = a5.t,
    a7 = (b3) =>
      String(b3 || "")
        .replace(/\s+/g, "\x20")
        .trim(),
    a8 = v().hit / 40,
    a9 = m({ vao: a2, ten: "mtd-kd-cuon" });
  ((a2.vs = a9.vs), (a2.capNhat = () => a9.capNhat(!0)));
  let aa = n("hn-kd-luoi", "", a9.noi);
  typeof ResizeObserver == "function" && new ResizeObserver(() => a9.capNhat(!0)).observe(aa);
  let ab = (b3, b4) => n("mk-kd-tieu hn-kd-tieu", b3, b4),
    ac = p("div", "mtd-trang-pc hn-trai-pc hidden");
  (ac.append(a3), a2.append(ac));
  let ad = n("hn-huong", "", aa),
    ae = (...b3) => b3.map((b4) => Me[b4]),
    af = (b3, b4) => {
      let b5 = n("mk-kd-cot hn-kd-cot", "", ad);
      ab(b3, b5);
      let b6 = n("hn-slab", "", b5);
      return (b6.append(b4), b6);
    };
  (af(
    "Hướng dẫn kết hôn",
    H(
      a6("MyConsort#选择一个您心仪的另一半"),
      ae("purple", "purple", "purple", "purple", "purple", "orange", "orange"),
      "",
    ),
  ),
    af(
      "Lợi ích nhận được",
      G(
        H(
          a6("MyConsort#和合双修"),
          ae(
            "green",
            "green",
            "green",
            "green",
            "orange",
            "orange",
            "orange",
            "orange",
            "orange",
            "blue",
            "blue",
            "blue",
          ),
          "",
        ),
      ),
    ));
  let ag = n("hn-ban-doi hidden", "", aa),
    ah = n("mk-kd-cot hn-kd-cot hn-kd-phai", "", aa),
    ai = (b3) => s({ co: 46 * a8, vao: b3 });
  ab("Võ học Phu Thê", ah);
  let aj = n("hn-kd-o", "", ah),
    ak = [0, 1, 2, 3].map(() => ai(aj)),
    al = n("mk-kd-hang", "", ah);
  n("mk-kd-tieu hn-kd-tieu mk-kd-gian", "Lời thì thầm", al);
  let am = q({
      chu: a7(a6("MyConsort#新增轻语")),
      vao: al,
      onBam: () => a5.send(891, (b3) => b3.u8(0)),
    }),
    ao = { noi: n("hn-tham-ds", "", ah) },
    ap = n("mk-kd-hang hn-kd-ngoc", "", ah),
    aq = n("mk-kd-cot", "", ap);
  ab("Ngọc bội", aq);
  let ar = [ai(n("hn-kd-o", "", aq))],
    as = n("mk-kd-cot", "", ap);
  ab("Năng lực", as);
  let at = n("hn-kd-o", "", as);
  (ar.push(ai(at), ai(at), ai(at)), ar[1].el.classList.add("hn-o-an"));
  let au = n("hn-kd-nut", "", ah),
    av = (b3, b4) => q({ chu: b3, vao: au, onBam: b4 }),
    aw = av(a7(a6("MyConsort#更换玉佩")), () => a4.panels.swap.show()),
    ax = av(a7(a6("MyConsort#一纸休书")), () => a4.panels.divorce.open()),
    ay = av(a7(a6("#TA的资料")), () => {
      let b3 = a5.state.info && a5.state.info.spouse;
      b3 && a1.game.look && a1.game.look.open(b3.id);
    }),
    az = av(a7(a6("MyConsort#举办婚宴")), () => a1.bus.emit("feast:open")),
    aA = av(a7(a6("MyConsort#TA的武功")), () => {}),
    aB = av("Hồng bao", () => {
      let b3 = a1.game.feast && a1.game.feast.panels();
      b3 && b3.gifts.toggle();
    }),
    aC = { node: null, at: 0 };
  function aD(b3, b4) {
    b3.addEventListener("click", () => {
      let b5 = performance.now();
      aC.node === b3 && b5 - aC.at < Le
        ? ((aC = { node: null, at: 0 }), b4())
        : (aC = { node: b3, at: b5 });
    });
  }
  function aE(b3) {
    let b4 = a1.game.skills;
    b4 && typeof b4.useSongPhi == "function" ? b4.useSongPhi(b3) : a5.send(897, (b5) => b5.i32(b3));
  }
  function aF(b3, b4, b5, b6 = null) {
    let b7 = L(b4, b5, b6);
    return (
      b7.classList.add("hn-slot"),
      b3.el.querySelectorAll(".hn-slot").forEach((b8) => b8.remove()),
      b3.datDo({}),
      b3.el.append(b7),
      b7
    );
  }
  function aG() {
    let b3 = a5.state.self.skills.filter((b4) => {
      let b5 = a5.skill(b4);
      return !b5 || b5.wugongType === xe;
    });
    ak.forEach((b4, b5) => {
      b4.el.querySelectorAll(".hn-slot").forEach((b9) => b9.remove());
      let b6 = b3[b5];
      if (b6 === void 0) return;
      let b7 = a5.skill(b6),
        b8 = aF(b4, b7, !1);
      b7 && b7.useway === 1 && b7.wugongType === ie
        ? aD(b8, () => aE(b6))
        : a1.game.coupleSkill &&
          a1.game.coupleSkill.has(b6) &&
          aD(b8, () => a1.game.coupleSkill.cast(b6));
    });
  }
  function aH(b3) {
    if ((ar.forEach((b5) => b5.el.querySelectorAll(".hn-slot").forEach((b6) => b6.remove())), !b3))
      return;
    let b4 = a5.state.self;
    (I([b4.jade]),
      aF(ar[0], a5.item(b4.jade), !0, J(b4)),
      [...b4.skills]
        .sort((b5, b6) => b6 - b5)
        .map((b5) => a5.skill(b5))
        .filter((b5) => b5 && b5.wugongType === ie)
        .slice(0, 2)
        .forEach((b5, b6) => {
          let b7 = aF(ar[2 + b6], b5, !1);
          b5.useway === 1 && aD(b7, () => aE(b5.id));
        }));
  }
  function aI() {
    ao.noi.textContent = "";
    for (let b3 of a5.state.whispers) {
      let b4 = p("div", "hn-tham"),
        b5 = b3.who === 1 ? a6("XinzengqingyuListRender#您说") : a6("XinzengqingyuListRender#TA说"),
        b6 = p("div", "hn-tham-dau");
      (b6.append(
        p("span", "hn-c-lam", "[" + F(b3.at) + "]\x20"),
        p("span", "hn-c-vang", a7(b5) + ":"),
      ),
        b4.append(b6, p("div", "hn-tham-chu hn-c-lam", b3.text)));
      let b7 = p("button", "hn-tham-xoa", "+");
      ((b7.type = "button"),
        b7.setAttribute("aria-label", "Xóa"),
        b7.addEventListener("click", (b8) => {
          (b8.stopPropagation(),
            P(
              a1.ui,
              [
                H(a6("WeddingTeam_Mediator#您希望删除轻语"), ["wd-c-red"]).textContent,
                b3.text.slice(0, 30),
              ],
              [
                { label: a6("#确定"), run: () => a5.send(891, (b9) => b9.u8(2).i32(b3.id)) },
                { label: a6("#取消"), run: () => {} },
              ],
            ));
        }),
        b4.append(b7),
        ao.noi.append(b4));
    }
    a9.capNhat(!0);
  }
  let aJ = null,
    aK = (b3) =>
      Z(a6(b3), Y.BLUE20).lines.map((b4) =>
        b4
          .map((b5) => b5.t)
          .join("")
          .split(/\s{2,}/)
          .map((b5) => b5.trim().replace(/[:：]\s*$/, ""))
          .filter(Boolean),
      ),
    aL = aK("MyConsort#配偶详细标题"),
    aM = aK("MyConsort#武功境界").flat(),
    aN = n("hn-nv-khung", "", ag),
    aO = n("mk-kd-cot hn-kd-cot", "", ag),
    aP = n("hn-nv-goc", "", aN);
  aP.append(w(p("div", "hn-i hn-i-pn-nv"), { x: 301, y: 97, w: 360, h: 495 }));
  let aQ = w(p("div", "mnv-hinh"), { x: Ne - 115 * yn, y: we - 260 * yn, w: 0, h: 0 });
  aQ.style.transform = "scale(" + yn + ")";
  let aR = w(p("div", "hn-trang-bi"), { x: 0, y: 0, w: 0, h: 0 });
  aP.append(aQ, aR);
  let aS = () => {
    let b3 = Math.min(aN.clientWidth / 360, 1.15);
    b3 > 0 &&
      ((aN.style.height = 495 * b3 + "px"),
      (aP.style.transform = "scale(" + b3 + ") translate(-301px, -97px)"));
  };
  typeof ResizeObserver == "function" && new ResizeObserver(aS).observe(aN);
  let aT = e(),
    aU = k({ x: 534, y: 151, cap: 1, vao: aP });
  ((aU.el.dataset.vlTap = "1"),
    y(aU.el, 58, 57, { y: 6 }),
    aU.el.addEventListener("click", () => aJ && aT.hien(aJ.star.counts)));
  let aV = (b3, b4, b5, b6 = !0) => {
      let b7 = n("hn-kd-dong" + (b6 ? " mnv-dong" : ""), "", b3);
      if ((n("mk-kd-nhan mnv-ngoc hn-kd-nhan", b4, b7), !b5)) {
        let ba = n("mk-kd-so hn-kd-gt", "", b7);
        return {
          datChu: (bb) => {
            ba.textContent = bb;
          },
        };
      }
      let b8 = r({ vao: b7 }),
        b9 = n("mk-kd-so hn-kd-gt", "", b7);
      return {
        thanh: {
          datGiaTri: (bb, bc) => {
            (b8.datGiaTri(bb, bc), (b9.textContent = bc > 0 ? O(bb) + "/" + O(bc) : ""));
          },
        },
        el: b8.el,
        datChu: () => {},
      };
    },
    aW = (b3, b4) => (ab(b3, aO).classList.add("mk-muc-chu"), b4.map(([b5, b6]) => aV(aO, b5, b6))),
    aX = aW("Thông tin", [
      [(aL[0] || [])[2] || "Phái"],
      [X["帮派"]],
      [(aL[1] || [])[1] || X["配偶"]],
      [(aL[1] || [])[2] || "Thành tựu"],
      [X["当前经验"], 1],
      [X["需要真气"], 1],
    ]),
    aY = aW("Chỉ số", [
      [X["攻　　击"]],
      [X["防　　御"]],
      [X["暴　　击"]],
      [X["闪　　避"]],
      [X["攻击速度"]],
      [X["移动速度"]],
      [aM[0] || "Võ học", 1],
      [aM[1] || "Kinh mạch", 1],
      [aM[2] || "Cảnh giới", 1],
    ]),
    aZ = ["hn-sl", "hn-nl", "hn-tl"].map((b3, b4) => {
      let b5 = aV(aO, ["Sinh lực", "Nội lực", "Thể lực"][b4], 1, !1);
      return (b5.el.classList.add(b3), b5.thanh);
    });
  function b0() {
    let b3 = aJ && aJ.info;
    (aX[0].datChu(b3 ? aJ.partyValue.textContent : "", "chu"),
      aX[1].datChu(b3 ? b3.guild : ""),
      aX[2].datChu(b3 ? b3.spouse : ""),
      aX[3].datChu(b3 ? String(b3.achieve) : ""),
      b3 && b3.level >= 120
        ? aX[4].thanh.datGiaTri(1, 1)
        : aX[4].thanh.datGiaTri(b3 ? b3.exp : 0, b3 ? b3.expNeed : 0),
      aX[5].thanh.datGiaTri(b3 ? b3.qi : 0, b3 ? b3.qiMax : 0),
      [
        b3 && b3.atk,
        b3 && b3.def,
        b3 && b3.crit,
        b3 && b3.dodge,
        b3 && b3.attackSpeed,
        b3 && b3.moveSpeed,
      ].forEach((b4, b5) => aY[b5].datChu(b3 ? O(b4) : "")),
      aY[6].thanh.datGiaTri(b3 ? b3.kungfu : 0, b3 ? b3.kungfuMax : 0),
      aY[7].thanh.datGiaTri(b3 ? b3.meridian : 0, b3 ? b3.meridianMax : 0),
      aY[8].thanh.datGiaTri(b3 ? b3.achieve : 0, b3 ? b3.achieveMax : 0),
      [
        ["hp", "maxHp"],
        ["mp", "mpMax"],
        ["pp", "ppMax"],
      ].forEach(([b4, b5], b6) =>
        aZ[b6].datGiaTri(b3 ? Math.floor(b3[b4]) : 0, b3 ? Math.floor(b3[b5]) : 0),
      ),
      aU.datCap(W(aJ ? aJ.star.counts : []) + 1));
  }
  function b1() {
    let b3 = a4.consort && a4.consort.sheet;
    if (!(aJ || !b3)) {
      ((aJ = b3), aQ.append(b3.flag.node, b3.figure.node));
      for (let [b4, b5] of b3.slotViews) {
        let b6 = Se[b4];
        b6 &&
          ((b5.root.style.left = b6[0] + "px"),
          (b5.root.style.top = b6[1] + "px"),
          aR.append(b5.root));
      }
      (c(b3, "setInfo", b0), c(b3, "clear", b0), c(b3.star, "set", b0));
    }
  }
  function b2() {
    let b3 = a5.state.self,
      b4 = a5.state.info,
      b5 = b3.spouseId !== 0,
      b6 = b5 && b4 && b4.tag === 2 && b4.spouse;
    (ad.classList.toggle("hidden", b5), ag.classList.toggle("hidden", !b5), b1(), b0());
    for (let b7 of [am, aw, ax]) b7.datTat(!b5);
    (ay.datTat(!(b6 && a1.game.look)),
      aA.datTat(!0),
      az.datTat(!(b5 && a1.game.feast)),
      aB.datTat(!(b5 && a1.game.feast)),
      aG(),
      aH(b5),
      aI(),
      a9.capNhat(!0));
  }
  return ((a4.thePhoiNgau = { render: b2, renderWhispers: aI }), b2(), { render: b2 });
}
var de = 18,
  Tn = 14,
  me = 11,
  ce = 7,
  re = [2.2, 1.6, 1, 0.8, 1.4],
  he = [2, 1, 1.2],
  le = [1.8, 1, 1.1, 1.4, 1.3],
  Cn = (a1) => String(a1 || "").trim();
function uo(a1) {
  let a2 = a1.game && a1.game.teamM;
  if (!a2) return;
  a1.addStyle("css/m/to-doi.css");
  let { state: a3, actions: a4 } = a2,
    { bus: a5 } = a1,
    a6 = (bC, bD) => a1.socket.send(bC, bD),
    a7 = {},
    a8 = {};
  function a9(bC, bD) {
    let bE = (a7[bC] || 0) + 600 - Date.now();
    (clearTimeout(a8[bC]),
      bE <= 0
        ? ((a7[bC] = Date.now()), bD())
        : (a8[bC] = setTimeout(() => {
            ((a7[bC] = Date.now()), bD());
          }, bE)));
  }
  let aa = ["my", "teams", "players"],
    ab = l({
      tieuDe: "Đồng đội và Phu thê",
      ten: "mtd-win mtd-kd",
      the: ["Nhóm", "Nhóm gần", "Người chơi gần"],
      phai: !0,
      chamLai: !0,
      onChon: (bC) => bz(bC < aa.length ? aa[bC] : (bv[bC - aa.length] || {}).key),
      onDong: () => bB(),
    }),
    ac = (bC) => {
      let bD = n("mk-kd-cot mk-kd-gian mtd-pane hidden " + (bC || ""), "", ab.than),
        bE = n("mk-kd-cot mk-kd-gian mtd-nut-phai hidden", "", ab.phai);
      return ((bD.nutPhai = bE), bD);
    };
  function ad(bC, bD, bE, bF, bG) {
    let bH = n("mtd-dong-kd" + (bF ? " is-chon" : "") + (bG ? "\x20" + bG : ""), "");
    return (
      (bH.style.gridTemplateColumns = bD.map((bI) => "minmax(0, " + bI + "fr)").join("\x20")),
      bE.forEach((bI, bJ) => {
        let bK = n("mtd-o-kd mk-kd-mot" + (bJ < bD.length - 1 ? " mtd-o-ke" : ""), "", bH);
        bI instanceof Node ? bK.append(bI) : (bK.textContent = bI);
      }),
      bC.append(bH),
      bH
    );
  }
  let ae = ac("mtd-kd-nhom"),
    af = n("mk-kd-hang mtd-kd-dau", "", ae);
  n("mk-kd-xanh mk-kd-mot mk-kd-gian", "[Thêm 1 thành viên, đánh quái +5% EXP]", af);
  let ag = n("mk-kd-nhan mk-kd-mot", "", af);
  ag.append(p("span", "mk-kd-cam", Cn(N["MyTteam#当前队伍阵法"]) + "\x20"));
  let ah = p("span", "mk-kd-trang", A(0));
  (ag.append(ah),
    a5.on("formation:state", ({ name: bC }) => {
      ah.textContent = bC;
    }),
    q({ chu: N["MyTteam#阵法"], kieu: "vang", vao: af, onBam: () => a5.emit("formation:open") }));
  let ai = m({ vao: ae, ten: "mtd-kd-cuon" }),
    aj = n("mtd-pane-kd mtd-kd-luoi", "", ai.noi),
    ak = 0,
    al = n("mk-kd-bang mk-kd-cot mtd-kd-tick", "", ai.noi),
    am = [
      { kind: 3, key: "showPanel", label: "Hiện danh sách thành viên trong giao diện chính" },
      { kind: 2, key: "autoJoin", label: "Khi là đội trưởng, tự động cho phép gia nhập nhóm" },
      { kind: 1, key: "autoInvite", label: "Khi không có nhóm, tự động chấp nhận lời mời nhóm" },
    ];
  am.forEach((bC) => {
    ((bC.tick = h({
      chu: bC.label,
      x: null,
      y: null,
      vao: al,
      onDoi: () => {
        (bC.tick.datBat(!!a3[bC.key]), a6(428, (bD) => bD.u8(bC.kind).u8(a3[bC.key] ? 0 : 1)));
      },
    })),
      bC.tick.el.classList.add("mtd-tick"),
      bC.tick.el.querySelector(".mk-tick-chu").classList.add("mtd-bam"));
  });
  let ao = n("mk-kd-hang mtd-kd-loi-nhan", "", ae);
  n("mk-kd-nhan", "Lời nhắn", ao);
  let ap = i({ x: null, y: null, w: null, h: null, toiDa: de, vao: ao, onXong: () => aq() });
  (ap.el.classList.add("mk-kd-gian"),
    ap.el.style.removeProperty("width"),
    ap.el.style.removeProperty("height"),
    ap.input.addEventListener("keydown", (bC) => bC.stopPropagation()));
  function aq() {
    ar.disabled || (a6(429, (bC) => bC.str(ap.input.value.trim().slice(0, de))), ap.input.blur());
  }
  let ar = q({ chu: "Chỉnh sửa", vao: ao, onBam: () => aq() }),
    as = ae.nutPhai,
    au = q({ chu: "Tạo nhóm", kieu: "vang", rong: !0, vao: as, onBam: () => a6(420) }),
    av = q({
      chu: "Thêm",
      kieu: "vang",
      rong: !0,
      vao: as,
      onBam: () => {
        if (a3.full) {
          a4.notice("Nhóm của bạn đã đầy");
          return;
        }
        aD();
      },
    }),
    aw = q({
      chu: "Nhường đội trưởng",
      rong: !0,
      vao: as,
      onBam: () => {
        ak && ak !== a4.selfId() && a6(426, (bC) => bC.i32(ak));
      },
    });
  aw.classList.add("mtd-kd-nut-dai");
  let ax = q({
      chu: "Xin rời nhóm",
      rong: !0,
      vao: as,
      onBam: () => {
        if (ak) {
          if (ak === a3.leader) {
            a4.notice("Không thể khai trừ bản thân");
            return;
          }
          a6(425, (bC) => bC.i32(ak));
        }
      },
    }),
    ay = q({
      chu: N["MyTteam#查看资料"],
      rong: !0,
      vao: as,
      onBam: () => {
        ak && a5.emit("look:open", { id: ak });
      },
    });
  n("mk-kd-gian", "", as);
  let az = q({ chu: "Tự rời nhóm", rong: !0, vao: as, onBam: () => a6(424) });
  function aA(bC, bD) {
    let bE = bC && bC.id === ak,
      bF = n("mtd-the mk-kd-hang" + (bE ? " is-chon" : "") + (bC ? "" : " is-trong"), "");
    if (((bF.dataset.slot = String(bD)), !bC)) return bF;
    ((bF.dataset.vlTap = "1"), n("mk-o mtd-kd-o", "", bF).append(U("mtd-dau", bC.head, !1)));
    let bG = n("mk-kd-cot mk-kd-gian mtd-kd-tv", "", bF);
    n("mk-kd-ten mk-kd-mot mtd-ten" + (bE ? " mtd-vang" : " mtd-ngoc"), bC.name, bG);
    let bH = n("mk-kd-hang", "", bG);
    (n("mk-kd-cam mk-kd-mot", "Cấp: ", bH).append(p("span", "mk-kd-trang", String(bC.level))),
      bC.id === a3.leader && n("mk-kd-xanh mtd-kd-nhan-dt", "ĐTrưởng", bH));
    let bI = !bC.sameMap || !bC.online;
    return (
      bI &&
        bC.id !== a4.selfId() &&
        bH.append(S("mtd-xa", Q.aloof, bC.online ? "Ở xa" : "Rời mạng")),
      n(
        "mk-kd-cam mk-kd-mot mtd-ten" + (bI ? " is-xa" : ""),
        "【" + bC.sceneName + "】",
        bG,
      ).append(p("span", bI ? "" : "mk-kd-trang", "\x20" + bC.x + "," + bC.y)),
      n("mtd-kd-phai-o", "", bF).append(V("mtd-phai", bC.party)),
      bF.addEventListener("click", () => {
        ((ak = bC.id), aB());
      }),
      bF
    );
  }
  function aB() {
    let bC = a4.selfId(),
      bD = a3.isLeader(bC);
    a3.member(ak) || (ak = 0);
    let bE = [];
    for (let bF = 0; bF < ce; bF++) bE.push(aA(a3.members[bF], bF));
    (aj.replaceChildren(...bE), ai.capNhat(!0));
    for (let bG of am) bG.tick.datBat(!!a3[bG.key]);
    (document.activeElement !== ap.input && ap.datGiaTri(a3.declare),
      au.classList.toggle("hidden", a3.inTeam));
    for (let bH of [az, av, aw, ax, ay]) bH.classList.toggle("hidden", !a3.inTeam);
    (ay.datTat(!(ak !== 0 && ak !== bC)),
      ar.datTat(!bD),
      av.datTat(!bD),
      aw.datTat(!(bD && ak !== 0 && ak !== bC)),
      ax.datTat(!(bD && ak !== 0)));
  }
  let aC = null;
  function aD() {
    aC && aC.huy();
    let bC = 385,
      bD = f({
        tieuDe: "Thông báo",
        w: bC,
        h: 283,
        tieuDeW: 202,
        hoaVan: !1,
        ten: "mk-hop-hoi",
        onDong: () => bI(!1),
      });
    ((aC = bD),
      (bD.el.dataset.stack = "modal"),
      (bD.el.style.zIndex = "54"),
      bD.el.insertBefore(p("div", "mk-che"), bD.el.firstChild));
    let bE = w(p("div", "mk-bang"), { x: bD.x + 20, y: bD.y + 39, w: bC - 40, h: 149 });
    bE.append(
      w(p("div", "mtd-t mtd-vang mtd-giua", "Nhập tên người chơi muốn mời"), {
        x: 0,
        y: 25,
        w: bC - 40,
        h: 27,
      }),
    );
    let bF = i({
      x: 20,
      y: 70,
      w: bC - 80,
      h: 46,
      toiDa: Tn,
      goiY: "Nhập tên người chơi",
      vao: bE,
      onXong: () => bI(!0),
    });
    (bF.input.addEventListener("keydown", (bJ) => bJ.stopPropagation()), bD.them(bE));
    let bG = bD.y + 198;
    (bD.them(g({ kieu: "to", chu: "Mời", x: bD.x + 20.5, y: bG, w: 150, onBam: () => bI(!0) })),
      bD.them(
        g({
          kieu: "to",
          chu: "Hủy",
          x: bD.x + bC - 20.5 - 150,
          y: bG,
          w: 150,
          onBam: () => bI(!1),
        }),
      ));
    let bH = !1;
    function bI(bJ) {
      if (bH) return;
      ((bH = !0), bD.huy(), (aC = null));
      let bK = bF.input.value.trim();
      bJ && bK && a4.inviteName(bK);
    }
    (bD.hien(), bF.input.focus());
  }
  function aE(bC, bD) {
    let bE = 1,
      bF = 1,
      bG = n("mk-kd-hang mtd-kd-trang", "", bC),
      bH = (bO) => () => bD(Math.max(1, Math.min(bO(), Math.max(bF, 1)))),
      bI = (bO, bP, bQ) => {
        let bR = x(p("button", "mk-kd-mui " + bO));
        return (
          (bR.type = "button"),
          bR.setAttribute("aria-label", bQ),
          bR.addEventListener("click", bP),
          bG.append(bR),
          bR
        );
      },
      bJ = q({ chu: "Đầu", vao: bG, onBam: bH(() => 1) }),
      bK = bI(
        "is-trai",
        bH(() => bE - 1),
        "Trang trước",
      ),
      bL = n("mk-kd-so mtd-kd-so-trang", "0/0", bG),
      bM = bI(
        "is-phai",
        bH(() => bE + 1),
        "Trang sau",
      ),
      bN = q({ chu: "Cuối", vao: bG, onBam: bH(() => bF) });
    return {
      get page() {
        return bE;
      },
      set(bO, bP) {
        ((bE = bO),
          (bF = bP),
          (bL.textContent = (bP > 0 ? bO : 0) + "/" + bP),
          bJ.datTat(!(bO > 1)),
          (bK.disabled = !(bO > 1)),
          (bM.disabled = !(bO < bP)),
          bN.datTat(!(bO < bP)));
      },
    };
  }
  let aF = ac("mtd-kd-gan"),
    aG = m({ vao: aF, ten: "mtd-kd-cuon" });
  (n("mk-kd-tieu mtd-kd-tieu", "Danh sách nhóm cùng bản đồ", aG.noi),
    ad(aG.noi, re, ["Tuyên ngôn", "Đội trưởng", "Cấp TB", "SL", "Trận pháp"], !1, "mtd-dong-dau"));
  let aH = n("mk-kd-cot mtd-kd-ds", "", aG.noi);
  (n("mk-kd-tieu mtd-kd-tieu", "Danh sách thành viên", aG.noi),
    ad(aG.noi, he, ["Thành viên", "Cấp", "Phái"], !1, "mtd-dong-dau"));
  let aI = n("mk-kd-cot mtd-kd-ds", "", aG.noi),
    aJ = aE(aF, (bC) => aP(bC));
  q({ chu: "Cập nhật", rong: !0, vao: aF.nutPhai, onBam: () => aP(aJ.page) });
  let aK = q({
      chu: "Xin vào",
      kieu: "vang",
      rong: !0,
      to: !0,
      vao: aF.nutPhai,
      onBam: () => {
        aL && a6(423, (bC) => bC.i32(aL));
      },
    }),
    aL = 0,
    aM = [],
    aN = a3.maxSlot,
    aO = new Map();
  a5.on("formation:teams", ({ teams: bC }) => {
    ((aO = bC), aR());
  });
  function aP(bC) {
    a9("teams", () => a6(431, (bD) => bD.u16(bC)));
  }
  function aQ(bC) {
    ((aL = bC), aI.replaceChildren(), aR(), bC && a9("view", () => a6(433, (bD) => bD.i32(bC))));
  }
  function aR() {
    (aH.replaceChildren(),
      aM.slice(0, me).forEach((bC) => {
        let bD = ad(
          aH,
          re,
          [bC.declare, bC.leaderName, String(bC.level), bC.count + "/" + aN, A(aO.get(bC.id) || 0)],
          bC.id === aL,
          "mtd-dong-nhom",
        );
        ((bD.dataset.vlTap = "1"), bD.addEventListener("click", () => aQ(bC.id)));
      }),
      aK.datTat(aL === 0),
      aG.capNhat(!0));
  }
  function aS(bC) {
    ((aM = bC.teams),
      (aN = bC.maxSlot),
      (aO = new Map()),
      aJ.set(bC.page, bC.pages),
      aQ(aM.length > 0 ? aM[0].id : 0));
  }
  function aT(bC) {
    bC.teamId === aL &&
      (aI.replaceChildren(),
      bC.members.slice(0, ce).forEach((bD) => {
        ad(aI, he, [bD.name, String(bD.level), R(bD.party)], !1, "mtd-dong-tv");
      }),
      aG.capNhat(!0));
  }
  let aU = ac("mtd-kd-nguoi"),
    aV = n("mk-kd-hang", "", aU);
  n("mk-kd-nhan mk-kd-mot", "Tìm người chơi chưa có nhóm cùng bản đồ:", aV);
  let aW = i({ x: null, y: null, w: null, h: null, toiDa: Tn, vao: aV, onXong: () => b7(1) });
  (aW.el.classList.add("mk-kd-gian", "mtd-kd-tim"),
    aW.el.style.removeProperty("width"),
    aW.el.style.removeProperty("height"),
    aW.input.addEventListener("keydown", (bC) => bC.stopPropagation()));
  let aX = m({ vao: aU, ten: "mtd-kd-cuon" });
  ad(
    aX.noi,
    le,
    ["Tên người chơi", "Đẳng cấp", "Môn phái", "Bang hội", "Phối ngẫu"],
    !1,
    "mtd-dong-dau mtd-dong-ng",
  );
  let aY = n("mk-kd-cot mtd-kd-ds", "", aX.noi),
    aZ = aE(aU, (bC) => b7(bC));
  (q({ chu: "Tìm", rong: !0, vao: aU.nutPhai, onBam: () => b7(1) }),
    q({ chu: "Cập nhật", rong: !0, vao: aU.nutPhai, onBam: () => b7(aZ.page) }));
  let b0 = q({
      chu: "Mời nhóm",
      kieu: "vang",
      rong: !0,
      to: !0,
      vao: aU.nutPhai,
      onBam: () => {
        b1 && a4.invite(b1);
      },
    }),
    b1 = 0,
    b2 = [];
  function b3(bC, bD) {
    return {
      1: () => a5.emit("social:whisper", { name: bD }),
      2: () => a5.emit("look:open", { id: bC }),
      3: () => a5.emit("social:add-friend", { id: bC, name: bD }),
      4: () => a5.emit("trade:request", { id: bC }),
      5: () => a4.invite(bC),
      6: () => a5.emit("guild:invite-player", { id: bC, name: bD }),
      7: () => a5.emit("stall:view", { id: bC }),
      8: () => a5.emit("social:send-flower", { id: bC, name: bD }),
      9: () => a5.emit("wedding:propose", { id: bC }),
    };
  }
  function b4(bC, bD) {
    let bE = b3(bC.id, bC.name),
      bF = Object.fromEntries(
        [...C["OtherPlayer#xml数据"].matchAll(/label="([^"]*)" id="(\d+)"/g)].map(([, bH, bI]) => [
          bI,
          bH,
        ]),
      ),
      bG = [
        [2, 4, 3, 5, 1],
        [6, 8, 9, 7, 10],
      ].map((bH) =>
        bH.filter((bI) => bF[bI]).map((bI) => ({ chu: bF[bI], onBam: bE[bI] || (() => {}) })),
      );
    b6(bD, bG);
  }
  function b5(bC, bD) {
    let bE = b3(bC.id, bC.name),
      bF = Object.fromEntries(E),
      bG = [
        [1, 2, 3, 4],
        [6, 7, 8],
      ].map((bH) => bH.map((bI) => ({ chu: C[bF[bI]], onBam: bE[bI] })));
    b6({ x: bD.clientX, y: bD.clientY }, bG);
  }
  function b6(bC, bD) {
    let bE = v().hit / 40,
      bF = 112 * bE,
      bG = 8 * bE,
      bH = 40 * bE,
      bI = 6 * bE,
      bJ = 3.4,
      bK = z({ ten: "mk-lop-thuc-don", z: 58 });
    bK.dataset.stack = "none";
    let bL = () => bK.remove(),
      bM = p("div", "mk-che");
    (bM.addEventListener("pointerdown", (bW) => {
      (bW.preventDefault(), bL());
    }),
      bK.append(bM));
    let bN = (bW) => 2 * bI + bW * bH,
      bO = Math.max(...bD.map((bW) => bN(bW.length))),
      bP = v(),
      bQ = bC && bC.x ? { ...t(bP, bC.x, bC.y), w: 0, h: 0 } : { x: 640, y: 360, w: 0, h: 0 },
      bR = u(bQ, { w: 2 * bF + bG + 2 * bJ, h: bO + 2 * bJ }, { ex: bP.ex, ey: bP.ey }),
      bS = t(bP, 0, 0),
      bT = t(bP, window.innerWidth, window.innerHeight),
      bU = (bW, bX, bY) => Math.max(bX, Math.min(bY, bW)),
      bV = {
        x: bU(bR.x + bJ, bS.x + bJ, bT.x - bJ - (2 * bF + bG)),
        y: bU(bR.y + bJ, bS.y + bJ, bT.y - bJ - bO),
      };
    bD.forEach((bW, bX) => {
      let bY = w(p("div", "mk-hop-sang mtd-tdon"), {
        x: bV.x + bX * (bF + bG),
        y: bV.y,
        w: bF,
        h: bN(bW.length),
      });
      (bW.forEach((bZ, c0) => {
        let c1 = p("button", "mtd-tdon-muc");
        ((c1.type = "button"),
          c1.append(p("span", "", bZ.chu)),
          w(c1, { x: bI, y: bI + c0 * bH, w: bF - 2 * bI, h: bH }),
          x(c1),
          c1.addEventListener("click", () => {
            (bL(), bZ.onBam());
          }),
          bY.append(c1));
      }),
        bK.append(bY));
    });
  }
  function b7(bC) {
    a9("players", () => a6(432, (bD) => bD.u16(bC).str(aW.input.value.trim().slice(0, Tn))));
  }
  function b8() {
    (aY.replaceChildren(),
      b2.slice(0, me).forEach((bC) => {
        let bD = p("span", bC.mate !== "" && !bC.mateOnline ? "mtd-roi-mang" : "", bC.mate);
        if (!bC.mate) {
          let [bF] = Z(C["OtherPlayer#未婚"]).lines[0];
          bD.textContent = bF.t;
        }
        let bE = ad(
          aY,
          le,
          [bC.name, String(bC.level), R(bC.party), bC.guild, bD],
          bC.id === b1,
          "mtd-dong-ng",
        );
        ((bE.dataset.vlTap = "1"),
          bE.addEventListener("click", (bG) => {
            ((b1 = bC.id),
              b8(),
              !(
                bD.contains(bG.target) ||
                (bG.target instanceof Element && bG.target === bD.parentElement)
              ) || !bC.mate
                ? b4(bC, { x: bG.clientX, y: bG.clientY })
                : bC.mateOnline &&
                  b4({ id: bC.mateId, name: bC.mate }, { x: bG.clientX, y: bG.clientY }));
          }));
      }),
      b0.datTat(b1 === 0),
      aX.capNhat(!0));
  }
  function b9(bC) {
    ((b2 = bC.players), b2.some((bD) => bD.id === b1) || (b1 = 0), aZ.set(bC.page, bC.pages), b8());
  }
  let ba = ac("mtd-kd-tp"),
    bb = n("mk-kd-hang mk-kd-gian mtd-kd-tp-hang", "", ba),
    bc = m({ vao: bb, ten: "mtd-kd-tp-ds" }),
    bd = new Set(),
    be = B.length > 0 ? B[0].id : 0,
    bf = null,
    bg = B.map((bC) => {
      let bD = x(p("button", "mtd-tp"));
      return (
        (bD.type = "button"),
        bD.addEventListener("click", () => {
          ((be = bC.id), br());
        }),
        bc.noi.append(bD),
        bD
      );
    }),
    bh = m({ vao: bb, ten: "mtd-kd-tp-phai" }),
    bi = n("mk-kd-hang", "", bh.noi);
  n("mk-kd-nhan", Cn(N["CombinationSelect#阵法名称"]), bi);
  let bj = n("mk-kd-tieu mk-kd-mot mk-kd-gian", "", bi),
    bk = q({
      chu: N["CombinationSelect#开启此阵"],
      kieu: "vang",
      vao: bi,
      onBam: () => {
        bd.has(be) && bf && bf(be);
      },
    });
  bk.addEventListener("contextmenu", (bC) => {
    bC.preventDefault();
    let [bD] = Z(N["CombinationSelect#开启此阵1"].replace("$0", "#38ff26")).lines;
    j({
      neo: bk,
      w: 320,
      dong: [{ chu: bD.map((bE) => bE.t).join("\x20"), mau: "rgb(56, 255, 38)" }],
    });
  });
  let bl = (bC, bD) => {
      let bE = n("mtd-kd-tp-dong", "", bh.noi);
      return (n("mk-kd-cam", Cn(bC), bE), n(bD, "", bE));
    },
    bm = bl(N["CombinationSelect#阵法学习条件"], "mk-kd-nhan"),
    bn = bl(N["CombinationSelect#阵法开启限制"], "mtd-vang-to"),
    bo = bl(N["CombinationSelect#阵法开启后效果"], "mk-kd-xanh"),
    bp = bl(N["CombinationSelect#其他说明"], "mk-kd-trang"),
    bq = p("img", "mtd-anh-tp mtd-kd-anh");
  ((bq.alt = ""),
    (bq.draggable = !1),
    bh.noi.append(bq),
    bq.addEventListener("load", () => bh.capNhat(!0)));
  function br() {
    (B.forEach((bE, bF) => {
      let bG = bd.has(bE.id);
      ((bg[bF].textContent =
        bE.label + "(" + (bG ? N["OrderListRender#已学"] : N["OrderListRender#未学"]) + ")"),
        bg[bF].classList.toggle("is-chon", bE.id === be));
    }),
      bc.capNhat(!0));
    let bC = B.find((bE) => bE.id === be);
    if (!bC) return;
    ((bj.textContent = bC.label),
      (bm.textContent = bC.study),
      (bn.textContent = bC.open),
      (bo.textContent = bC.effect),
      (bp.textContent = bC.other),
      bk.datTat(!bd.has(bC.id)));
    let bD = a0("/res/ui/" + bC.id + ".jpg");
    (bq.getAttribute("src") !== bD && (bq.src = bD), bh.capNhat());
  }
  let bs = () => a1.game.formation && a1.game.formation.select;
  (a5.on("formation:m-show", ({ learned: bC, use: bD, fresh: bE }) => {
    ((bd = bC),
      (bf = bD),
      bE ? ((be = B.length > 0 ? B[0].id : 0), ab.mo || ab.hien(), bz("fm")) : br());
  }),
    a5.on("formation:m-close", () => {
      by === "fm" && ab.mo && bz("my");
    }));
  let bu = {},
    bv = [];
  function bw(bC, bD) {
    if (bu[bC.key]) return;
    let bE = ac("mtd-kd-ngoai");
    if (bC.key === "consort" && a1.game.weddingM) se(a1, bE, bD);
    else {
      if (bC.key === "feast" && a1.game.feastM) d(a1, bE, { dongKd: ad });
      else {
        let bF = n("mtd-kd-ngoai-vung", "", bE),
          bG = n("mtd-pane mtd-kd-ngoai-goc", "", bF);
        bG.append(w(p("div", "mtd-i mtd-i-nen-nhom"), { x: 286, y: 107, w: 890, h: 583 }));
        let bH = w(p("div", "mtd-trang-pc"), { x: 304, y: 125, w: 556, h: 370 });
        (bH.append(bD), bG.append(bH), bD.classList.remove("hidden"));
        let bI = () => {
          let bJ = Math.min(bF.clientWidth / 890, bF.clientHeight / 583);
          bJ > 0 && (bG.style.transform = "scale(" + bJ + ") translate(-286px, -107px)");
        };
        typeof ResizeObserver == "function" && new ResizeObserver(bI).observe(bF);
      }
    }
    ((bu[bC.key] = bE), bv.push(bC), ab.the.them(bC.label));
  }
  let bx = { my: ae, teams: aF, players: aU, fm: ba },
    by = "my";
  function bz(bC) {
    (!bx[bC] && !bu[bC] && (bC = "my"), (by = bC));
    for (let [bG, bH] of Object.entries({ ...bx, ...bu }))
      (bH.classList.toggle("hidden", bG !== bC), bH.nutPhai.classList.toggle("hidden", bG !== bC));
    let bD = bC === "fm" ? "my" : bC,
      bE = aa.indexOf(bD);
    (ab.the.datChon(bE >= 0 ? bE : aa.length + bv.findIndex((bI) => bI.key === bD)),
      ab.phai.classList.toggle("hidden", !["my", "teams", "players"].includes(bC)));
    let bF = bs();
    if ((bF && (bF.visible = bC === "fm"), bC === "my")) (aB(), a9("info", () => a6(430)));
    else {
      if (bC === "teams") aP(aJ.page);
      else {
        if (bC === "players") b7(aZ.page);
        else {
          if (bC === "fm") br();
          else {
            let bI = bv.find((bJ) => bJ.key === bC);
            (bu[bC] && bu[bC].capNhat && bu[bC].capNhat(), bI && bI.onShow && bI.onShow());
          }
        }
      }
    }
  }
  function bA(bC, bD) {
    bC && (ak = bC);
    let bE = !ab.mo;
    (ab.hien(), bz(bC ? "my" : bD || (bE ? "my" : by)));
  }
  function bB() {
    (ab.an(), aC && (aC.huy(), (aC = null)));
    for (let bD of Object.keys(a8)) clearTimeout(a8[bD]);
    let bC = bs();
    bC && (bC.visible = !1);
  }
  (aJ.set(1, 0),
    aZ.set(1, 0),
    aR(),
    b8(),
    a2.gan({
      open: bA,
      close: () => ab.mo && bB(),
      toggle: () => (ab.mo ? bB() : bA()),
      isOpen: () => ab.mo,
      render: () => {
        ab.mo && by === "my" && aB();
      },
      setNearTeams: aS,
      setTeamView: aT,
      setNearPlayers: b9,
      addTab: bw,
      memberMenu: b5,
      currentTab: () => (by === "fm" ? "my" : by),
    }));
  for (let bC of a2.tabs) bw(bC.tab, bC.page);
}
export { uo as dung };
