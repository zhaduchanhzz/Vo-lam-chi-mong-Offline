import { e as c, g as d, i as e, j as f, k as h, m as j } from "./chunk-NDEAGGZK.js";
import { a as k } from "./chunk-5CGN6LVN.js";
import { a as l, f as m } from "./chunk-66XOTRMY.js";
import { a as n, b as o, c as p } from "./chunk-RISS3N4M.js";
import { a as s, b as u, c as v, d as x, e as z, f as A, g as B } from "./chunk-WMJD3VX7.js";
import { a as E, b as G, c as H, d as J, e as K, g as L } from "./chunk-TTMNW7ZS.js";
import { a as M, b as N, c as O, d as P, e as Q, f as R } from "./chunk-SSHGDYFI.js";
import { a as S } from "./chunk-TP7LR553.js";
import { a as T } from "./chunk-RMEIXAO2.js";
import { d as U } from "./chunk-E7IVD3HZ.js";
import { a as W } from "./chunk-QNHFWYD3.js";
import { a as Y, c as Z, e as a0, f as a1 } from "./chunk-6FNWBOG3.js";
import { a as a2 } from "./chunk-TQ7FALG4.js";
import { k as a3, l as a4, m as a5 } from "./chunk-JDZN5XQZ.js";
import { I as a6 } from "./chunk-IHQ6HGSG.js";
import { V as a7 } from "./chunk-MBGQJ7I7.js";
import { i as a8, s as a9 } from "./chunk-M2HFZX25.js";
var Pe = Object.freeze({ List: 2280, Use: 2281 }),
  Re = Object.freeze({ List: 2290, State: 2291, Teams: 2292, TeamMp: 2293 });
for (let [i, t] of Object.entries(Pe)) a6[t] = "C.Formation" + i;
for (let [i, t] of Object.entries(Re)) a6[t] = "S.Formation" + i;
var lt = 8,
  bt = [
    "无阵法",
    "两仪阵",
    "三才阵",
    "虎翼阵",
    "太乙阵",
    "锋矢阵",
    "流云阵",
    "天罡北斗阵",
    "伏羲八卦阵",
  ],
  yn = Object.freeze([
    "",
    "liangyi",
    "sancai",
    "huyi",
    "taiyi",
    "fengshi",
    "liuyun",
    "tiangang",
    "bagua",
  ]);
function yt(aa) {
  let ab = bt[aa] || bt[0];
  return k[ab];
}
function wn(aa) {
  return bt[aa] || bt[0];
}
function Ve(aa) {
  let ab = [];
  for (let ac of String(aa).matchAll(/<node\b([\s\S]*?)\/>/g)) {
    let ad = {};
    for (let ag of ac[1].matchAll(/([A-Za-z]+)\s*=\s*'([^']*)'/g)) ad[ag[1]] = ag[2];
    let af = Number(ad.id);
    !Number.isInteger(af) ||
      af < 1 ||
      af > lt ||
      ab.push({
        id: af,
        label: ad.label || yt(af),
        study: ad.study || "",
        open: ad.open || "",
        effect: ad.effect || "",
        other: ad.other || "",
      });
  }
  return ab;
}
var kn = Object.freeze(Ve(k["CombinationSelect#xml赋值阵法"])),
  be = class {
    constructor() {
      this.reset();
    }
    ["reset"]() {
      ((this.learned = new Set()), (this.index = 0));
    }
    ["readList"](aa) {
      let ab = new Set();
      for (let ac = aa.u8(); ac > 0 && !aa.bad; ac--) {
        let ad = aa.u8();
        aa.u8() === 1 && ad > 0 && ad <= lt && ab.add(ad);
      }
      return aa.bad ? !1 : ((this.learned = ab), !0);
    }
    ["readState"](aa) {
      let ab = aa.u8();
      return aa.bad ? !1 : ((this.index = ab > 0 && ab <= lt ? ab : 0), !0);
    }
  };
function En(aa) {
  let ab = new Map();
  for (let ac = aa.u8(); ac > 0 && !aa.bad; ac--) {
    let ad = aa.i32(),
      af = aa.u8();
    ab.set(ad, af <= lt ? af : 0);
  }
  return aa.bad ? null : ab;
}
function Bn(aa) {
  let ab = [];
  for (let ac = aa.u8(); ac > 0 && !aa.bad; ac--)
    ab.push({ id: aa.i32(), mp: aa.i32(), maxMp: aa.i32() });
  return aa.bad ? null : ab;
}
var wt = Object.freeze({
    密聊: "Mật",
    查看: "Xem tin",
    交友: "Kết bạn",
    交易: "Giao dịch",
    帮邀: "Mời",
    看摊: "Xem hàng",
    赠花: "Tặng hoa",
    "OtherPlayer#xml数据":
      '<list>     <node label="Chat mật" id="1"/>     <node label="Xem" id="2"/>     <node label="Kết bạn" id="3"/>     <node label="Giao dịch" id="4"/>     <node label="Tổ đội" id="5"/>     <node label="Mời bang" id="6"/>     <node label="Xem hàng" id="7"/>     <node label="Tặng hoa" id="8"/>     <node label="Cầu hôn" id="9"/>     <node label="Song tu" id="10"/>    </list>',
    "OtherPlayer#未婚": "<font color='$0'>[Chưa cưới]</font>",
  }),
  ye = 18,
  Vt = 14,
  Qe = [
    [1, "密聊"],
    [2, "查看"],
    [3, "交友"],
    [4, "交易"],
    [6, "帮邀"],
    [7, "看摊"],
    [8, "赠花"],
  ],
  Ze = [
    { key: "my", label: "Nhóm" },
    { key: "teams", label: "Nhóm gần" },
    { key: "players", label: "Người chơi gần" },
  ];
function we(aa, ab) {
  let ac = 1,
    ad = 1,
    af = (am) => () => ab(Math.max(1, Math.min(am(), Math.max(ad, 1)))),
    ag = v(
      "tm-small",
      "smallButton",
      "Trang đầu",
      af(() => 1),
    ),
    ah = x(
      "tm-page-btn",
      "previousButton",
      "Trang trước",
      af(() => ac - 1),
    ),
    ai = s("span", "tm-page-count", "0/0"),
    aj = x(
      "tm-page-btn",
      "nextButton",
      "Trang sau",
      af(() => ac + 1),
    ),
    ak = v(
      "tm-small",
      "smallButton",
      "Trang cuối",
      af(() => ad),
    ),
    al = s("div", "tm-pager " + aa);
  return (
    al.append(ag, ah, ai, aj, ak),
    {
      node: al,
      get page() {
        return ac;
      },
      set(am, an) {
        ((ac = am),
          (ad = an),
          (ai.textContent = (an > 0 ? am : 0) + "/" + an),
          z(ag, am > 1),
          z(ah, am > 1),
          z(aj, am < an),
          z(ak, am < an));
      },
    }
  );
}
function Rn(aa, ab, ac) {
  let ad = (bq, br) => aa.socket.send(bq, br),
    { win: af, body: ag } = A("tm-team-win", "Đồng đội và Phu thê", () => bn());
  aa.ui.append(af);
  let ah = {},
    ai = {};
  function aj(bq, br) {
    let bs = (ah[bq] || 0) + 600 - Date.now();
    (clearTimeout(ai[bq]),
      bs <= 0
        ? ((ah[bq] = Date.now()), br())
        : (ai[bq] = setTimeout(() => {
            ((ah[bq] = Date.now()), br());
          }, bs)));
  }
  let ak = s("div", "tm-tabs"),
    al = {},
    am = {},
    an = "my";
  for (let bq of Ze)
    ((am[bq.key] = v("tm-tab", "tabBarButton", bq.label, () => ap(bq.key))),
      ak.append(am[bq.key]),
      (al[bq.key] = s("div", "tm-page tm-page-" + bq.key + " hidden")));
  ag.append(ak, al.my, al.teams, al.players);
  let ao = [];
  function ap(br) {
    (al[br] || (br = "my"), (an = br));
    for (let bs of Object.keys(al))
      (am[bs].classList.toggle("is-active", bs === br),
        am[bs].classList.toggle("is-down", bs === br),
        al[bs].classList.toggle("hidden", bs !== br));
    if (br === "my") (aM(), aN());
    else {
      if (br === "teams") aY(aR.page);
      else {
        if (br === "players") bi(b8.page);
        else {
          let bu = ao.find((bv) => bv.key === br);
          bu && bu.onShow && bu.onShow();
        }
      }
    }
  }
  function aq(br) {
    return (
      al[br.key] ||
        (ao.push(br),
        (am[br.key] = v("tm-tab", "tabBarButton", br.label, () => ap(br.key))),
        ak.append(am[br.key]),
        (al[br.key] = s("div", "tm-page tm-page-" + br.key + " hidden")),
        ag.append(al[br.key])),
      al[br.key]
    );
  }
  let ar = (br) => {
      let bs = s("div", "tm-scroll");
      return (br.append(bs), bs);
    },
    as = ar(al.my);
  (as.append(s("div", "tm-my-note", "[Thêm 1 thành viên, đánh quái +5% EXP]")),
    as.append(s("span", "tm-order-label", k["MyTteam#当前队伍阵法"])));
  let au = s("span", "tm-order-name", yt(0));
  (as.append(au),
    as.append(
      v("tm-btn tm-order-btn", "secondButton", k["MyTteam#阵法"], () =>
        aa.bus.emit("formation:open"),
      ),
    ),
    aa.bus.on("formation:state", ({ name: br }) => {
      au.textContent = br;
    }));
  let av = s("div", "tm-cells");
  as.append(av);
  let aw = 0,
    ax = [
      { kind: 1, key: "autoInvite", label: "Khi không có nhóm, tự động chấp nhận lời mời nhóm" },
      { kind: 2, key: "autoJoin", label: "Khi là đội trưởng, tự động cho phép gia nhập nhóm" },
      { kind: 3, key: "showPanel", label: "Hiện danh sách thành viên trong giao diện chính" },
    ],
    ay = s("div", "tm-checks");
  for (let br of ax)
    ((br.node = u("tm-check", "", () => {
      ad(428, (bs) => bs.u8(br.kind).u8(ab[br.key] ? 0 : 1));
    })),
      br.node.append(s("span", "tm-check-box"), s("span", "tm-check-label", br.label)),
      ay.append(br.node));
  (as.append(ay), as.append(s("span", "tm-declare-label", "Lời nhắn")));
  let az = s("div", "tm-declare-field"),
    aA = s("input", "tm-input tm-declare-input");
  ((aA.type = "text"), (aA.maxLength = ye), (aA.autocomplete = "off"), az.append(aA));
  let aB = v("tm-small tm-modify", "smallButton", "Chỉnh sửa", () => {
    (ad(429, (bs) => bs.str(aA.value.trim().slice(0, ye))), aA.blur());
  });
  (aA.addEventListener("keydown", (bs) => {
    (bs.stopPropagation(), bs.key === "Enter" ? aB.click() : bs.key === "Escape" && aA.blur());
  }),
    as.append(az, aB));
  let aC = v("tm-btn", "secondButton", "Tạo nhóm", () => ad(420)),
    aD = v("tm-btn", "secondButton", "Tự rời nhóm", () => ad(424)),
    aE = v("tm-btn", "secondButton", "Thêm", () => {
      if (ab.full) {
        ac.notice("Nhóm của bạn đã đầy");
        return;
      }
      aK();
    }),
    aF = v("tm-btn", "secondButton", "Nhường đội trưởng", () => {
      aw && aw !== ac.selfId() && ad(426, (bs) => bs.i32(aw));
    }),
    aG = v("tm-btn", "secondButton", "Xin rời nhóm", () => {
      if (aw) {
        if (aw === ab.leader) {
          ac.notice("Không thể khai trừ bản thân");
          return;
        }
        ad(425, (bs) => bs.i32(aw));
      }
    }),
    aH = v("tm-btn", "secondButton", k["MyTteam#查看资料"], () => {
      aw && aa.bus.emit("look:open", { id: aw });
    }),
    aI = s("div", "tm-my-buttons");
  (aI.append(aC, aD, aE, aF, aG, aH), al.my.append(aI));
  let aJ = null;
  function aK() {
    aJ && aJ.close();
    let bs = L(s("div", "tm-field tm-alert-field"), "inputBg"),
      bu = s("input", "tm-input");
    ((bu.type = "text"),
      (bu.maxLength = Vt),
      (bu.placeholder = "Nhập tên người chơi"),
      (bu.autocomplete = "off"),
      bs.append(bu));
    let bv = () => {
      let bw = bu.value.trim();
      bw && ac.inviteName(bw);
    };
    ((aJ = B(
      aa.ui,
      ["Nhập tên người chơi muốn mời"],
      [
        { label: "Mời", run: bv },
        { label: "Hủy", run: () => {} },
      ],
      bs,
    )),
      bu.addEventListener("keydown", (bw) => {
        (bw.stopPropagation(),
          bw.key === "Enter" ? (aJ.close(), bv()) : bw.key === "Escape" && aJ.close());
      }),
      bu.focus());
  }
  function aL(bs, bu) {
    let bv = s("div", "tm-cell");
    ((bv.style.left = (bu % 2) * 276 + "px"),
      (bv.style.top = Math.floor(bu / 2) * 65 + "px"),
      bv.append(
        J("tm-cell-head", bs.head, !0),
        K("tm-cell-party", bs.party),
        s("span", "tm-cell-name", bs.name),
        s("span", "tm-cell-level", "Cấp: " + bs.level),
      ),
      bs.id === ab.leader && bv.append(s("span", "tm-cell-leader", "ĐTrưởng")));
    let bw = s("span", "tm-cell-map", "【" + bs.sceneName + "】\x20" + bs.x + "," + bs.y),
      bx = !bs.sameMap || !bs.online;
    return (
      bw.classList.toggle("is-far", bx),
      bv.append(bw),
      bx &&
        bs.id !== ac.selfId() &&
        bv.append(H("tm-cell-aloof", E.aloof, bs.online ? "Ở xa" : "Rời mạng")),
      bv.classList.toggle("is-selected", bs.id === aw),
      bv.addEventListener("click", () => {
        ((aw = bs.id), aM());
      }),
      bv
    );
  }
  function aM() {
    let bs = ac.selfId(),
      bu = ab.isLeader(bs);
    (ab.member(aw) || (aw = 0), av.replaceChildren(...ab.members.map(aL)));
    for (let bv of ax) bv.node.classList.toggle("is-on", !!ab[bv.key]);
    (document.activeElement !== aA && (aA.value = ab.declare),
      aC.classList.toggle("hidden", ab.inTeam));
    for (let bw of [aD, aE, aF, aG, aH]) bw.classList.toggle("hidden", !ab.inTeam);
    (z(aH, aw !== 0 && aw !== bs),
      z(aB, bu),
      z(aE, bu),
      z(aF, bu && aw !== 0 && aw !== bs),
      z(aG, bu && aw !== 0));
  }
  function aN() {
    aj("info", () => ad(430));
  }
  let aO = ar(al.teams);
  for (let [bs, bu] of [
    ["tm-h-declare", "Tuyên ngôn"],
    ["tm-h-leader", "Đội trưởng"],
    ["tm-h-level", "Cấp TB"],
    ["tm-h-count", "SL"],
    ["tm-h-order", "Trận pháp"],
    ["tm-h-member", "Thành viên"],
    ["tm-h-mlevel", "Cấp"],
    ["tm-h-mparty", "Phái"],
  ])
    aO.append(s("span", "tm-head " + bs, bu));
  let aP = s("div", "tm-list tm-team-list"),
    aQ = s("div", "tm-list tm-view-list"),
    aR = we("tm-team-pager", (bv) => aY(bv)),
    aS = v("tm-btn tm-teams-refresh", "secondButton", "Cập nhật", () => aY(aR.page)),
    aT = v("tm-btn tm-teams-apply", "secondButton", "Xin vào", () => {
      aU && ad(423, (bv) => bv.i32(aU));
    });
  (aO.append(aP, aQ), al.teams.append(aR.node, aS, aT));
  let aU = 0,
    aV = [],
    aW = ab.maxSlot,
    aX = new Map();
  aa.bus.on("formation:teams", ({ teams: bv }) => {
    ((aX = bv), b0());
  });
  function aY(bv) {
    aj("teams", () => ad(431, (bw) => bw.u16(bv)));
  }
  function aZ(bv) {
    ((aU = bv), aQ.replaceChildren(), b0(), bv && aj("view", () => ad(433, (bw) => bw.i32(bv))));
  }
  function b0() {
    (aP.replaceChildren(
      ...aV.map((bv) => {
        let bw = s("div", "tm-row");
        return (
          bw.append(
            s("span", "tm-col tm-c-declare", bv.declare),
            s("span", "tm-col tm-c-leader", bv.leaderName),
            s("span", "tm-col tm-c-level", String(bv.level)),
            s("span", "tm-col tm-c-count", bv.count + "/" + aW),
            s("span", "tm-col tm-c-order", yt(aX.get(bv.id) || 0)),
          ),
          bw.classList.toggle("is-selected", bv.id === aU),
          bw.addEventListener("click", () => aZ(bv.id)),
          bw
        );
      }),
    ),
      z(aT, aU !== 0));
  }
  function b1(bv) {
    ((aV = bv.teams),
      (aW = bv.maxSlot),
      (aX = new Map()),
      aR.set(bv.page, bv.pages),
      aZ(aV.length > 0 ? aV[0].id : 0));
  }
  function b2(bv) {
    bv.teamId === aU &&
      aQ.replaceChildren(
        ...bv.members.map((bw) => {
          let bx = s("div", "tm-row tm-row-plain");
          return (
            bx.append(
              s("span", "tm-col tm-c-mname", bw.name),
              s("span", "tm-col tm-c-mlevel", String(bw.level)),
              s("span", "tm-col tm-c-mparty", G(bw.party)),
            ),
            bx
          );
        }),
      );
  }
  let b3 = ar(al.players);
  b3.append(s("span", "tm-search-label", "Tìm người chơi chưa có nhóm cùng bản đồ: "));
  let b4 = s("div", "tm-search-field"),
    b5 = s("input", "tm-input");
  ((b5.type = "text"), (b5.maxLength = Vt), (b5.autocomplete = "off"), b4.append(b5));
  let b6 = x("tm-search-btn", "searchButton", "Tìm", () => bi(1));
  b5.addEventListener("keydown", (bv) => {
    (bv.stopPropagation(), bv.key === "Enter" ? bi(1) : bv.key === "Escape" && b5.blur());
  });
  for (let [bv, bw] of [
    ["tm-h-pname", "Tên người chơi"],
    ["tm-h-plevel", "Đẳng cấp"],
    ["tm-h-pparty", "Môn phái"],
    ["tm-h-pguild", "Bang hội"],
    ["tm-h-pmate", "Phối ngẫu"],
  ])
    b3.append(s("span", "tm-head " + bv, bw));
  let b7 = s("div", "tm-list tm-player-list"),
    b8 = we("tm-player-pager", (bx) => bi(bx)),
    b9 = v("tm-btn tm-players-refresh", "secondButton", "Cập nhật", () => bi(b8.page)),
    ba = v("tm-btn tm-players-invite", "secondButton", "Mời nhóm", () => {
      bb && ac.invite(bb);
    });
  (b3.append(b4, b6, b7), al.players.append(b8.node, b9, ba));
  let bb = 0,
    bc = [],
    bd = null;
  function bf(bx, by) {
    return {
      1: () => aa.bus.emit("social:whisper", { name: by }),
      2: () => aa.bus.emit("look:open", { id: bx }),
      3: () => aa.bus.emit("social:add-friend", { id: bx, name: by }),
      4: () => aa.bus.emit("trade:request", { id: bx }),
      5: () => ac.invite(bx),
      6: () => aa.bus.emit("guild:invite-player", { id: bx, name: by }),
      7: () => aa.bus.emit("stall:view", { id: bx }),
      8: () => aa.bus.emit("social:send-flower", { id: bx, name: by }),
      9: () => aa.bus.emit("wedding:propose", { id: bx }),
    };
  }
  function bg(bx, by) {
    let bz = bf(bx.id, bx.name),
      bA = [...wt["OtherPlayer#xml数据"].matchAll(/label="([^"]*)" id="(\d+)"/g)].map(
        ([, bB, bC]) => ({ label: bB, action: bz[bC] || (() => {}) }),
      );
    ((bd = bd || new a2(aa.ui)), bd.show(by.clientX || 0, by.clientY || 0, bA));
  }
  function bh(bx, by) {
    let bz = bf(bx.id, bx.name),
      bA = Qe.map(([bB, bC]) => ({ label: wt[bC], action: bz[bB] }));
    ((bd = bd || new a2(aa.ui)), bd.show(by.clientX || 0, by.clientY || 0, bA));
  }
  function bi(bx) {
    aj("players", () => ad(432, (by) => by.u16(bx).str(b5.value.trim().slice(0, Vt))));
  }
  function bj() {
    (b7.replaceChildren(
      ...bc.map((bx) => {
        let by = s("div", "tm-row"),
          bz = s("span", "tm-col tm-c-pmate", bx.mate);
        if (!bx.mate) {
          let [bA] = a0(wt["OtherPlayer#未婚"]).lines[0];
          ((bz.textContent = bA.t), (bz.style.color = bA.c));
        }
        return (
          bz.classList.toggle("is-offline", bx.mate !== "" && !bx.mateOnline),
          by.append(
            s("span", "tm-col tm-c-pname", bx.name),
            s("span", "tm-col tm-c-plevel", String(bx.level)),
            s("span", "tm-col tm-c-pparty", G(bx.party)),
            s("span", "tm-col tm-c-pguild", bx.guild),
            bz,
          ),
          by.classList.toggle("is-selected", bx.id === bb),
          by.addEventListener("click", (bB) => {
            ((bb = bx.id),
              bj(),
              bB.target !== bz || !bx.mate
                ? bg(bx, bB)
                : bx.mateOnline && bg({ id: bx.mateId, name: bx.mate }, bB));
          }),
          by
        );
      }),
    ),
      z(ba, bb !== 0));
  }
  function bk(bx) {
    ((bc = bx.players), bc.some((by) => by.id === bb) || (bb = 0), b8.set(bx.page, bx.pages), bj());
  }
  function bl() {
    return !af.classList.contains("hidden");
  }
  function bm(bx, by) {
    bx && (aw = bx);
    let bz = !bl();
    (af.classList.remove("hidden"), a8(af), ap(bx ? "my" : by || (bz ? "my" : an)));
  }
  function bn() {
    (af.classList.add("hidden"), aJ && aJ.close());
    for (let bx of Object.keys(ai)) clearTimeout(ai[bx]);
  }
  function bo() {
    bl() && a9(af) ? a8(af) : bl() ? bn() : bm();
  }
  function bp() {
    bl() && an === "my" && aM();
  }
  return (
    aR.set(1, 0),
    b8.set(1, 0),
    b0(),
    bj(),
    {
      open: bm,
      close: bn,
      toggle: bo,
      isOpen: bl,
      render: bp,
      setNearTeams: b1,
      setTeamView: b2,
      setNearPlayers: bk,
      addTab: aq,
      memberMenu: bh,
      currentTab: () => an,
    }
  );
}
var tn = 120,
  en = ["无", "少林派", "全真教", "古墓派", "桃花岛", "白驼山", "明教"];
function nn(aa) {
  return aa > 99999999 ? Math.trunc(aa / 100000000) + "TT" : String(Math.trunc(aa));
}
function F(aa, ab, ac, ad) {
  let af = j(s("div", "cp-tf " + ab), ac, ad);
  return (aa.append(af), af);
}
var kt = class {
  constructor(aa, ab) {
    ((this.pane = aa), (this.env = ab), (this.tip = new l(ab.ui)), (this.worn = new Map()));
    let ac = ab.t;
    ((this.flag = new n(aa)),
      (this.figure = new T()),
      aa.append(this.figure.node),
      aa.append(j(s("div", "cp-fight-title"), 233, 58)),
      this.buildHeader(aa, ac),
      this.buildEquip(aa),
      this.buildBars(aa, ac),
      this.buildCombat(aa),
      this.buildProgress(aa, ac),
      this.buildPoints(aa),
      (this.star = new U(ab.ui)),
      this.star.node.classList.add("cp-star"),
      j(this.star.node, 137, 70),
      aa.append(this.star.node),
      (this.other = new p(aa, this.tip, { onShop: () => ab.onShop() })),
      (this.otherButton = j(
        this.other.makeButton(
          "wd-sp-other-btn",
          () => o,
          (ad) => ab.onNotice && ab.onNotice(ad),
        ),
        305,
        58,
      )),
      aa.append(this.otherButton),
      this.other.root.querySelector(".cp-other-detail").remove(),
      j(this.other.clip, 384, 3),
      this.clear());
  }
  ["buildHeader"](aa, ab) {
    let ac = a0(ab("MyConsort#配偶详细标题"), Y.BLUE20).lines.map((an) =>
        an
          .map((ao) => ao.t)
          .join("")
          .split(/\s{2,}/)
          .map((ao) => ao.trim())
          .filter(Boolean),
      ),
      ad = F(aa, "lk-head wd-sp-head", 3, 4),
      af = (an, ao) => s("span", "lk-hl " + ao, an || ""),
      ag = (an) => s("span", "lk-hv " + an),
      ah = (an) => {
        let ao = s("div", "lk-hrow"),
          ap = s("div", "lk-hab"),
          aq = s("div", "lk-hc lk-hc-a"),
          ar = s("div", "lk-hc lk-hc-b"),
          as = [ag("lk-hv1"), ag("lk-hv2"), ag("lk-hv3")];
        return (
          aq.append(af(an[0], "lk-hl1"), as[0], af(an[1], "lk-hl2")),
          ar.append(as[1], af(an[2], "lk-hl3")),
          ap.append(aq, ar),
          ao.append(ap, as[2]),
          ad.append(ao),
          as
        );
      },
      [ai, aj, ak] = [ac[0] || [], ac[1] || [], ac[2] || []];
    (([this.nameValue, this.levelValue, this.partyValue] = ah(ai)),
      ([this.guildValue, this.spouseValue, this.achieveValue] = ah(aj)),
      this.nameValue.classList.add("cp-name"));
    let al = s("div", "lk-hrow lk-hrow-bar"),
      am = (an) => {
        let ao = s("div", "lk-hbar");
        return (ao.append(s("div", "cp-bar-bg"), an.root), ao);
      };
    ((this.expBar = new R(Q, 99, 5, {
      percent: !0,
      curTip: ab("MyConsort#当前经验"),
      maxTip: ab("MyConsort#本级经验"),
      tip: Z(ab("MyConsort#经验获得途径"), [Y.YELLOW, Y.GREEN]),
    })),
      (this.qiBar = new R(Q, 99, 5, {
        percent: !0,
        curTip: ab("MyConsort#当前真气"),
        maxTip: ab("MyConsort#修炼上限"),
        tip: Z(W["Attribute#真气获得途径"], [Y.YELLOW, Y.GREEN]),
      })),
      this.tip.attach(this.expBar.root, "bar", () => this.expBar.tipText()),
      this.tip.attach(this.qiBar.root, "bar", () => this.qiBar.tipText()),
      al.append(
        af(ak[0], "lk-hl1 lk-hc-exp"),
        am(this.expBar),
        af(ak[1], "lk-hl3 lk-hc-qi"),
        am(this.qiBar),
      ),
      ad.append(al));
  }
  ["buildEquip"](aa) {
    let ab = j(s("div", "wd-sp-equip"), 4, 62);
    this.slotViews = new Map();
    for (let ad of Object.keys(S)) {
      let af = Number(ad),
        ag = a3("it-eslot wd-sp-eslot");
      ((ag.slot = af),
        j(ag.root, S[af][0], S[af][1]),
        this.bindTip(ag),
        ab.append(ag.root),
        this.slotViews.set(af, ag));
    }
    aa.append(ab);
    let ac = a3("it-eslot wd-sp-eslot wd-sp-jade");
    ((ac.slot = m),
      j(ac.root, 125, 267),
      this.bindTip(ac),
      aa.append(ac.root),
      this.slotViews.set(m, ac));
  }
  ["bindTip"](aa) {
    let ab = aa.root;
    (ab.addEventListener("pointerenter", (ac) => {
      let ad = this.env.items(),
        af = this.worn.get(aa.slot);
      ad &&
        af &&
        ad.tooltip.show(
          af.id,
          () => ad.describe(this.worn.get(aa.slot) || af, "other", this.info ? this.info.name : ""),
          ac.clientX,
          ac.clientY,
          { anchor: ab },
        );
    }),
      ab.addEventListener("pointermove", (ac) => {
        let ad = this.env.items();
        ad && ad.tooltip.move(ac.clientX, ac.clientY);
      }),
      ab.addEventListener("pointerleave", () => {
        let ac = this.env.items();
        ac && ac.tooltip.anchor === ab && ac.tooltip.hide();
      }),
      ab.addEventListener("dragstart", (ac) => ac.preventDefault()));
  }
  ["buildBars"](aa, ab) {
    let ac = j(s("div", "cp-bars wd-sp-bars"), 40, 315);
    for (let ad = 0; ad < 3; ad++) ac.append(s("div", "cp-bar-bg cp-bar-bg-wide cp-bar-bg" + ad));
    ((this.hpBar = new R(M, 156, 7)),
      (this.mpBar = new R(N, 156, 7)),
      (this.ppBar = new R(P, 156, 7)),
      [this.hpBar, this.mpBar, this.ppBar].forEach((af, ag) => {
        (j(af.root, 6, 3 + 15 * ag), ac.append(af.root));
      }),
      a1(F(ac, "cp-hp-title", -30, -5), a0(ab("MyConsort#生命"), Y.BLUE20)),
      aa.append(ac));
  }
  ["buildCombat"](aa) {
    let ab =
      "<textformat leading='5'>" +
      ["攻　　击", "防　　御", "暴　　击", "闪　　避"].map((ac) => W[ac]).join("<br>") +
      "<br><font color='" +
      Y.GREEN +
      "\x27>" +
      W["攻击速度"] +
      "<br>" +
      W["移动速度"] +
      "</font></textformat>";
    (a1(F(aa, "wd-sp-skill-title", 239, 79), a0(ab, Y.ORANGE)),
      (this.skillValue = F(aa, "cp-skill-value wd-sp-skill-value", 309, 79)));
  }
  ["buildProgress"](aa, ab) {
    (a1(F(aa, "wd-sp-progress", 213, 223), a0(ab("MyConsort#武功境界"), Y.ORANGE)),
      (this.kungfuBar = new R(Q, 99, 5)),
      (this.meridianBar = new R(Q, 99, 5)),
      (this.achieveBar = new R(Q, 99, 5)),
      [
        [this.kungfuBar, 227],
        [this.meridianBar, 249],
        [this.achieveBar, 271],
      ].forEach(([ac, ad]) => {
        (j(ac.root, 273, ad), aa.append(ac.root));
      }));
  }
  ["buildPoints"](aa) {
    let ab = (ac, ad) => "<textformat leading='7'>" + W[ac] + "<br>" + W[ad] + "<br></textformat>";
    (a1(F(aa, "wd-sp-point", 216, 315), a0(ab("进攻型", "防御型"), Y.ORANGE)),
      a1(F(aa, "wd-sp-point", 306, 315), a0(ab("轻身型", "健体型"), Y.ORANGE)),
      (this.point1 = F(aa, "wd-sp-point-value", 261, 315)),
      (this.point2 = F(aa, "wd-sp-point-value", 351, 315)));
  }
  ["clear"]() {
    ((this.info = null), this.worn.clear());
    for (let aa of [
      this.nameValue,
      this.guildValue,
      this.levelValue,
      this.spouseValue,
      this.partyValue,
      this.achieveValue,
      this.skillValue,
      this.point1,
      this.point2,
    ])
      aa.textContent = "";
    for (let ab of [
      this.expBar,
      this.qiBar,
      this.hpBar,
      this.mpBar,
      this.ppBar,
      this.kungfuBar,
      this.meridianBar,
      this.achieveBar,
    ])
      ab.setValue(0, 0);
    (this.expBar.setType(Q),
      this.figure.clear(),
      this.flag.set(0),
      this.star.set([]),
      this.renderEquip(),
      this.other.hideNow(),
      this.other.setDetail([]),
      this.other.setValues(0),
      this.other.setFight([0, 0, 0, 0, 0, 0, 0, 0]));
  }
  ["setInfo"](aa, ab) {
    ((this.info = aa), this.worn.clear());
    for (let ad of aa.items) this.worn.set(ad.slot, ad);
    ((this.nameValue.textContent = aa.name),
      (this.guildValue.textContent = aa.guild),
      (this.levelValue.textContent = String(aa.level)),
      (this.spouseValue.textContent = aa.spouse),
      (this.partyValue.textContent = W[en[aa.party]] || ""),
      (this.achieveValue.textContent = String(aa.achieve)),
      this.flag.set(aa.flag),
      aa.level >= tn
        ? (this.expBar.setType(O), this.expBar.setValue(0, 0))
        : (this.expBar.setType(Q), this.expBar.setValue(aa.exp, aa.expNeed)),
      this.qiBar.setValue(aa.qi, aa.qiMax),
      this.hpBar.setValue(Math.floor(aa.hp), Math.floor(aa.maxHp)),
      this.mpBar.setValue(Math.floor(aa.mp), Math.floor(aa.mpMax)),
      this.ppBar.setValue(Math.floor(aa.pp), Math.floor(aa.ppMax)));
    let ac = [aa.atk, aa.def, aa.crit, aa.dodge, aa.attackSpeed, aa.moveSpeed];
    (a1(this.skillValue, {
      lines: ac.map((af, ag) => [{ t: nn(af), c: ag >= 4 ? Y.GREEN : Y.WHITE }]),
      leading: 5,
    }),
      this.kungfuBar.setValue(aa.kungfu, aa.kungfuMax),
      this.meridianBar.setValue(aa.meridian, aa.meridianMax),
      this.achieveBar.setValue(aa.achieve, aa.achieveMax),
      this.setPoints(ab),
      this.other.setValues(aa.prestige),
      this.star.set(aa.sets || []),
      this.renderEquip(),
      this.figure.set("mid" + aa.body, aa.look));
  }
  ["setPoints"](aa) {
    let ab = Array.isArray(aa) ? aa : [],
      ac = (ad, af) =>
        ab.length >= 4
          ? a0("<textformat leading='7'>" + ad + "<br>" + af + "<br></textformat>")
          : { lines: [], leading: 7 };
    (a1(this.point1, ac(Math.trunc(ab[0]), Math.trunc(ab[1]))),
      a1(this.point2, ac(Math.trunc(ab[2]), Math.trunc(ab[3]))));
  }
  ["setFight"](aa) {
    this.other.setFight(aa);
  }
  ["setDetail"](aa) {
    this.other.setDetail(aa);
  }
  ["renderEquip"]() {
    let aa = this.env.items();
    for (let [ab, ac] of this.slotViews) {
      let ad = this.worn.get(ab) || null,
        af = ad && aa ? aa.def(ad.id) : void 0;
      (a4(ac, af, ad, { mark: !1, broken: ab !== m }),
        a5(ac, ad),
        (ac.root.draggable = !1),
        ab === m && ac.root.classList.toggle("hidden", !ad));
    }
  }
  ["hide"]() {
    (this.tip.hide(), this.other.hideNow());
  }
};
function Be(aa, ab, ac) {
  let ad = aa.game.skills;
  ad && typeof ad.useSongPhi == "function" ? ad.useSongPhi(ac) : ab.send(897, (af) => af.i32(ac));
}
var cn = 5,
  dn = 6,
  Te = [0, 63, 103];
function pn(aa) {
  let ab = new Date(aa),
    ac = ab.getMinutes() < 10 ? "0" + ab.getMinutes() : String(ab.getMinutes());
  return (
    ab.getDate() +
    "-" +
    (ab.getMonth() + 1) +
    "-" +
    ab.getFullYear() +
    "\x20\x20" +
    ab.getHours() +
    ":" +
    ac
  );
}
var mn = "❤";
function hn(aa) {
  let ab = null;
  for (let ac of [...aa.children]) {
    let ad = ac.textContent || "";
    ab !== null && !ad.trimStart().startsWith(mn)
      ? ((ab.textContent = ab.textContent.trimEnd() + "\x20" + ad.trim()), ac.remove())
      : ((ab = ac), ac.classList.add("wd-item"));
  }
  return aa;
}
function no(aa, ab, ac, ad) {
  let af = ab.t;
  ad.classList.add("wd-consort");
  let ag = s("div", "wd-pane wd-pane-single"),
    ah = j(s("div", "wd-single-view"), 0, 20),
    ai = s("div", "wd-single-inner");
  (ai.append(
    d(
      af("MyConsort#选择一个您心仪的另一半"),
      [c.purple, c.purple, c.purple, c.purple, c.purple, c.orange, c.orange],
      c.white,
    ),
    hn(
      d(
        af("MyConsort#和合双修"),
        [
          c.green,
          c.green,
          c.green,
          c.green,
          c.orange,
          c.orange,
          c.orange,
          c.orange,
          c.orange,
          c.blue,
          c.blue,
          c.blue,
        ],
        c.white,
      ),
    ),
  ),
    ah.append(ai),
    ag.append(ah));
  let aj = new a7({ parent: ag, viewport: ah, content: ai, x: 366, y: 20, height: 338 });
  function ak() {
    aj.update(ai.offsetHeight || 0, !0);
  }
  let al = s("div", "wd-pane wd-pane-detail"),
    am = new kt(al, {
      t: af,
      ui: aa.ui,
      items: () => aa.game.items || null,
      onNotice: (aG) => aa.bus.emit("notice", { type: 1, text: aG }),
      onShop: () => {
        let aG = { sale: 1, handled: !1 };
        aa.bus.emit("prestige:open", aG);
      },
    }),
    an = 0;
  (aa.bus.on("attr:fight", ({ id: aG, values: aH }) => {
    an > 0 && aG === an && Array.isArray(aH) && am.setFight(aH);
  }),
    aa.bus.on("look:detail", ({ id: aG, lines: aH }) => {
      an > 0 && aG === an && am.setDetail(aH);
    }));
  let ao = s("div", "wd-pane wd-pane-side"),
    ap = j(s("div", "wd-skills"), 7, 26),
    aq = j(
      v("tm-small", "smallButton", af("MyConsort#新增轻语"), () => {
        ab.send(891, (aG) => aG.u8(0));
      }),
      115,
      70,
    ),
    ar = j(s("div", "wd-whispers"), 5, 95),
    as = j(s("div", "wd-jade-fun"), 19, 243),
    at = j(
      v("tm-btn wd-w70", "secondButton", af("MyConsort#更换玉佩"), () => ac.swap.show()),
      10,
      290,
    ),
    au = j(
      v("tm-btn wd-w75", "secondButton", af("MyConsort#一纸休书"), () => ac.divorce.open()),
      90,
      290,
    ),
    av = j(
      v("tm-btn", "secondButton", af("#TA的资料"), () => {
        let aG = ab.state.info && ab.state.info.spouse;
        aG && aa.game.look && aa.game.look.open(aG.id);
      }),
      10,
      313,
    ),
    aw = j(
      v("tm-btn", "secondButton", af("MyConsort#举办婚宴"), () => aa.bus.emit("feast:open")),
      90,
      313,
    ),
    ax = j(
      v("tm-btn", "secondButton", af("MyConsort#TA的武功"), () => {}),
      10,
      336,
    );
  (ao.append(ap, aq, ar, as, at, au, av, aw, ax), ad.append(al, ag, ao, am.other.clip));
  let ay = 0;
  function az() {
    let aG = Date.now();
    aG - ay >= 350 && ((ay = aG), ab.send(889));
  }
  function aA(aG, aH) {
    let aI = aa.game.skillBar;
    !aI ||
      typeof aI.beginDrag != "function" ||
      ((aG.draggable = !0),
      aG.addEventListener("dragstart", (aJ) => aI.beginDrag(aJ, aH)),
      aG.addEventListener("dragend", () => aI.endDrag && aI.endDrag()));
  }
  function aB() {
    ((ap.textContent = ""),
      ab.state.self.skills
        .filter((aG) => {
          let aH = ab.skill(aG);
          return !aH || aH.wugongType === cn;
        })
        .forEach((aG, aH) => {
          let aI = ab.skill(aG),
            aJ = h(aI, !1);
          ((aJ.style.left = aH * 40 + "px"),
            (aJ.style.top = "0px"),
            aI && aI.useway === 1 && aI.wugongType === 6
              ? (aJ.classList.add("is-usable"),
                aJ.addEventListener("dblclick", () => Be(aa, ab, aG)),
                aA(aJ, aG))
              : aa.game.coupleSkill &&
                aa.game.coupleSkill.has(aG) &&
                (aJ.classList.add("is-usable"),
                aJ.addEventListener("dblclick", () => aa.game.coupleSkill.cast(aG)),
                aA(aJ, aG)),
            ap.append(aJ));
        }));
  }
  function aC(aG) {
    if (((as.textContent = ""), !aG)) return;
    let aH = ab.state.self;
    e([aH.jade]);
    let aI = [{ node: h(ab.item(aH.jade), !0, f(aH)) }];
    for (let aJ of [...aH.skills].sort((aK, aL) => aL - aK)) {
      let aK = ab.skill(aJ);
      if (aK && aK.wugongType === dn && aI.length < Te.length) {
        let aL = h(aK, !1);
        (aK.useway === 1 &&
          (aL.classList.add("is-usable"),
          aL.addEventListener("dblclick", () => Be(aa, ab, aJ)),
          aA(aL, aJ)),
          aI.push({ node: aL }));
      }
    }
    aI.forEach(({ node: aM }, aN) => {
      ((aM.style.left = Te[aN] + "px"), as.append(aM));
    });
  }
  function aD() {
    let aG = ab.state.info,
      aH = aG && aG.tag === 2 ? aG.spouse : null;
    if (!aH) {
      ((an = 0), am.clear());
      return;
    }
    (an !== aH.id && am.clear(),
      (an = aH.id),
      am.setPoints(aH.points),
      aa.game.look &&
        aa.game.look.fetch &&
        aa.game.look.fetch(aH.id, (aI) => {
          let aJ = ab.state.info;
          an === aI.id &&
            aJ &&
            aJ.spouse &&
            aJ.spouse.id === aI.id &&
            am.setInfo(aI, aJ.spouse.points);
        }));
  }
  function aE() {
    ar.textContent = "";
    for (let aG of ab.state.whispers) {
      let aH = s("div", "wd-whisper"),
        aI = aG.who === 1 ? af("XinzengqingyuListRender#您说") : af("XinzengqingyuListRender#TA说");
      aH.append(
        s("div", "wd-whisper-head " + (aG.who === 1 ? c.green : c.yellow), aI + "\x20" + pn(aG.at)),
        s("div", "wd-whisper-text wd-c-white", aG.text),
      );
      let aJ = (aK) => {
        (aK.preventDefault(),
          B(
            aa.ui,
            [
              d(af("WeddingTeam_Mediator#您希望删除轻语"), [c.red]).textContent,
              aG.text.slice(0, 30),
            ],
            [
              { label: af("#确定"), run: () => ab.send(891, (aL) => aL.u8(2).i32(aG.id)) },
              { label: af("#取消"), run: () => {} },
            ],
          ));
      };
      (aH.addEventListener("click", aJ), aH.addEventListener("contextmenu", aJ), ar.append(aH));
    }
    ar.scrollTop = ar.scrollHeight;
  }
  function aF() {
    let aG = ab.state.self,
      aH = ab.state.info,
      aI = aG.spouseId !== 0,
      aJ = aI && aH && aH.tag === 2 && aH.spouse;
    (ag.classList.toggle("hidden", aI),
      aI || ak(),
      al.classList.toggle("hidden", !aI),
      aI || am.hide());
    for (let aK of [aq, at, au]) z(aK, aI);
    (z(av, !!aJ && !!aa.game.look), z(ax, !1), z(aw, aI && !!aa.game.feast), aC(aI), aB(), aE());
  }
  return { request: az, render: aF, renderWhispers: aE, onInfo: aD, sheet: am };
}
export {
  Pe as a,
  Re as b,
  yn as c,
  yt as d,
  wn as e,
  kn as f,
  be as g,
  En as h,
  Bn as i,
  wt as j,
  Qe as k,
  Rn as l,
  pn as m,
  hn as n,
  no as o,
};
