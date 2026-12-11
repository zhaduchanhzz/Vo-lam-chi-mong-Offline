import { a as d, b as e, c as g, d as h, e as i, f as k } from "./chunk-P3CRZCGB.js";
import { a as l } from "./chunk-5MABBOYB.js";
import { g as n } from "./chunk-WMJD3VX7.js";
import { a as p } from "./chunk-RMEIXAO2.js";
import { a as r } from "./chunk-PZ4QCT6Y.js";
import { t as s } from "./chunk-IHQ6HGSG.js";
import { m as t } from "./chunk-MBGQJ7I7.js";
import { a as u } from "./chunk-R5MHLD4X.js";
import { a as x, b as A, i as B, s as I } from "./chunk-M2HFZX25.js";
import { s as M, t as N } from "./chunk-ZJQM76WU.js";
var D = Object.freeze({
    Catalog: 570,
    Info: 571,
    UseTitle: 572,
    Claim: 573,
    Search: 574,
    Compare: 575,
    TitleList: 576,
    TitleToggle: 577,
    TitleToggleAll: 578,
  }),
  E = Object.freeze({
    Catalog: 580,
    Info: 581,
    Done: 582,
    Claim: 583,
    Search: 584,
    Compare: 585,
    TitleList: 586,
    HeadTitles: 587,
  }),
  Kt = 1,
  $t = 2,
  At = 1,
  Ft = 2,
  Gt = 1;
function xt(O) {
  let Q = O.u32(),
    R = O.u8(),
    T = { hash: Q, same: (R & Kt) !== 0, last: (R & $t) !== 0, achieves: [], titles: [] };
  if (T.same) return T;
  for (let a0 = O.u16(); a0 > 0 && !O.bad; a0--)
    T.achieves.push({
      id: O.i32(),
      kind: O.u8(),
      count: O.i32(),
      point: O.i32(),
      ico: O.i32(),
      goodId: O.i32(),
      name: O.str(),
      title: O.str(),
      desc: O.str(),
      note: O.str(),
      goodName: O.str(),
    });
  for (let a1 = O.u16(); a1 > 0 && !O.bad; a1--)
    T.titles.push({
      id: O.i32(),
      name: O.str(),
      valid: O.i32(),
      atk: O.i32(),
      def: O.i32(),
      crit: O.i32(),
      eva: O.i32(),
      moveSpeed: O.i32(),
      atkSpeed: O.i32(),
    });
  return T;
}
function Ct(O) {
  let Q = {
    points: O.i32(),
    max: O.i32(),
    title: O.i32(),
    owed: O.f64(),
    done: new Map(),
    prog: new Map(),
  };
  for (let R = O.u16(); R > 0 && !O.bad; R--) {
    let T = O.i32();
    Q.done.set(T, (O.u8() & At) !== 0);
  }
  for (let a0 = O.u16(); a0 > 0 && !O.bad; a0--) {
    let a1 = O.i32();
    Q.prog.set(a1, O.f64());
  }
  return Q;
}
function yt(O) {
  let Q = O.i32(),
    R = O.u8();
  return { id: Q, pending: (R & At) !== 0, mailed: (R & Ft) !== 0, points: O.i32() };
}
function kt(O) {
  return { id: O.i32(), ok: O.u8() === 1 };
}
function Pt(O) {
  let Q = { page: O.u16(), rows: [] };
  for (let R = O.u8(); R > 0 && !O.bad; R--)
    Q.rows.push({ id: O.i32(), name: O.str(), level: O.u16(), party: O.u8() });
  return Q;
}
function St(O) {
  let Q = { id: O.i32(), name: O.str(), points: O.i32(), done: new Set(), prog: new Map() };
  for (let R = O.u16(); R > 0 && !O.bad; R--) Q.done.add(O.i32());
  for (let T = O.u16(); T > 0 && !O.bad; T--) {
    let a0 = O.i32();
    Q.prog.set(a0, O.f64());
  }
  return Q;
}
function Lt(O) {
  let Q = { showAll: O.u8() === 1, rows: [] };
  for (let R = O.u16(); R > 0 && !O.bad; R--)
    Q.rows.push({ id: O.i32(), owned: O.u8() === Gt, show: O.u8() === 1, days: O.i32() });
  return Q;
}
function Dt(O) {
  let Q = [];
  for (let R = O.u16(); R > 0 && !O.bad; R--) {
    let T = { id: O.u32(), achieve: O.i32(), text: O.str(), titles: [] };
    for (let a0 = O.u8(); a0 > 0 && !O.bad; a0--) T.titles.push(O.i32());
    Q.push(T);
  }
  return Q;
}
var Et = "vlcm.achieve.catalog.v1",
  Ut = 1200,
  jt = 5000,
  Xt = 400,
  Bt = 1200,
  tt = Object.freeze([
    { id: 0, name: "Chăm Chỉ" },
    { id: 1, name: "Kinh Nghiệm" },
    { id: 2, name: "Cao Thủ" },
    { id: 3, name: "Thần Binh" },
    { id: 4, name: "Chiến Công" },
  ]);
function Yt() {
  try {
    let O = globalThis.localStorage ? globalThis.localStorage.getItem(Et) : null,
      Q = O ? JSON.parse(O) : null;
    if (Q && typeof Q.hash == "number" && Array.isArray(Q.achieves) && Array.isArray(Q.titles))
      return Q;
  } catch {}
  return null;
}
function Wt(O) {
  try {
    globalThis.localStorage && globalThis.localStorage.setItem(Et, JSON.stringify(O));
  } catch {}
}
var F = class {
    constructor(O, Q = () => Date.now()) {
      ((this.send = O),
        (this.now = Q),
        (this.achieves = new Map()),
        (this.byKind = []),
        (this.titles = new Map()),
        (this.titleList = []),
        (this.hash = 0),
        (this.catalogReady = !1),
        (this.pendingParts = null),
        (this.catalogAskedAt = -1 / 0),
        (this.infoReady = !1),
        (this.points = 0),
        (this.maxPoints = 0),
        (this.title = 0),
        (this.owed = 0),
        (this.done = new Map()),
        (this.mailed = new Set()),
        (this.prog = new Map()),
        (this.infoAskedAt = -1 / 0),
        (this.showAll = !0),
        (this.owned = new Map()),
        (this.titlesReady = !1),
        (this.titlesAskedAt = -1 / 0),
        (this.searchAskedAt = -1 / 0),
        (this.heads = new Map()),
        (this.selfId = 0),
        (this.onCatalog = () => {}),
        (this.onInfo = () => {}),
        (this.onDone = () => {}),
        (this.onClaim = () => {}),
        (this.onTitles = () => {}),
        (this.onSelfHead = () => {}),
        (this.onSearch = () => {}),
        (this.onCompare = () => {}));
      let R = Yt();
      R && (this.setCatalog(R.hash, R.achieves, R.titles, !1), (this.catalogReady = !1));
    }
    ["reset"]() {
      ((this.infoReady = !1),
        (this.points = this.title = this.owed = 0),
        this.done.clear(),
        this.mailed.clear(),
        this.prog.clear(),
        this.owned.clear(),
        (this.titlesReady = !1),
        (this.showAll = !0),
        this.heads.clear(),
        (this.catalogReady = !1),
        (this.pendingParts = null),
        (this.catalogAskedAt =
          this.infoAskedAt =
          this.titlesAskedAt =
          this.searchAskedAt =
            -1 / 0));
    }
    ["setCatalog"](O, Q, R, T) {
      ((this.hash = O), this.achieves.clear(), (this.byKind = []));
      for (let a0 of Q)
        (this.achieves.set(a0.id, a0),
          (this.byKind[a0.kind] = this.byKind[a0.kind] || []).push(a0));
      for (let a1 of this.byKind) a1 && a1.sort((a2, a3) => a2.id - a3.id);
      (this.titles.clear(), (this.titleList = R.slice().sort((a2, a3) => a2.id - a3.id)));
      for (let a2 of this.titleList) this.titles.set(a2.id, a2);
      ((this.catalogReady = !0), T && Wt({ hash: O, achieves: Q, titles: R }));
    }
    ["askCatalog"]() {
      if (this.catalogReady) return !0;
      let O = this.now();
      if (O - this.catalogAskedAt >= jt) {
        ((this.catalogAskedAt = O), (this.pendingParts = null));
        let Q = this.hash;
        this.send(D.Catalog, (R) => R.u32(Q));
      }
      return !1;
    }
    ["handleCatalog"](O) {
      let Q = xt(O);
      if (!O.bad) {
        if (Q.same) {
          ((this.catalogReady = this.achieves.size > 0),
            this.catalogReady ? this.onCatalog() : (this.hash = 0));
          return;
        }
        if (
          ((!this.pendingParts || this.pendingParts.hash !== Q.hash) &&
            (this.pendingParts = { hash: Q.hash, achieves: [], titles: [] }),
          this.pendingParts.achieves.push(...Q.achieves),
          this.pendingParts.titles.push(...Q.titles),
          Q.last)
        ) {
          let R = this.pendingParts;
          ((this.pendingParts = null),
            this.setCatalog(R.hash, R.achieves, R.titles, !0),
            this.onCatalog());
        }
      }
    }
    ["askInfo"](O) {
      if (this.infoReady && !O) return;
      let Q = this.now();
      Q - this.infoAskedAt >= Ut && ((this.infoAskedAt = Q), this.send(D.Info));
    }
    ["handleInfo"](O) {
      let Q = Ct(O);
      O.bad ||
        ((this.infoReady = !0),
        (this.points = Q.points),
        (this.maxPoints = Q.max),
        (this.title = Q.title),
        (this.owed = Q.owed),
        (this.done = Q.done),
        (this.prog = Q.prog),
        this.onInfo());
    }
    ["handleDone"](O) {
      let Q = yt(O);
      O.bad ||
        ((this.points = Q.points),
        this.done.set(Q.id, Q.pending),
        Q.mailed ? this.mailed.add(Q.id) : this.mailed.delete(Q.id),
        this.prog.delete(Q.id),
        this.onDone(Q));
    }
    ["handleClaim"](O) {
      let Q = kt(O);
      O.bad || (Q.ok && this.done.has(Q.id) && this.done.set(Q.id, !1), this.onClaim(Q));
    }
    ["claim"](O) {
      this.send(D.Claim, (Q) => Q.i32(O));
    }
    ["useTitle"](O) {
      this.send(D.UseTitle, (Q) => Q.i32(O));
    }
    ["progressOf"](O) {
      return this.done.has(O.id) ? O.count : Math.min(this.prog.get(O.id) || 0, O.count);
    }
    ["ownedAchieveTitles"]() {
      let O = [];
      for (let Q of this.done.keys()) {
        let R = this.achieves.get(Q);
        R && R.title && O.push(R);
      }
      return O.sort((T, a0) => T.id - a0.id);
    }
    ["askTitles"](O) {
      if (this.titlesReady && !O) return;
      let Q = this.now();
      Q - this.titlesAskedAt >= Xt && ((this.titlesAskedAt = Q), this.send(D.TitleList));
    }
    ["handleTitleList"](O) {
      let Q = Lt(O);
      if (!O.bad) {
        ((this.showAll = Q.showAll), this.owned.clear());
        for (let R of Q.rows) this.owned.set(R.id, { owned: R.owned, show: R.show, days: R.days });
        ((this.titlesReady = !0), this.onTitles());
      }
    }
    ["toggleTitle"](O, Q) {
      this.send(D.TitleToggle, (R) => R.i32(O).u8(Q ? 1 : 0));
    }
    ["toggleAllTitles"](O) {
      this.send(D.TitleToggleAll, (Q) => Q.u8(O ? 1 : 0));
    }
    ["handleHeadTitles"](O) {
      let Q = Dt(O);
      if (O.bad) return;
      let R = !1;
      for (let T of Q)
        (T.achieve === 0 && T.titles.length === 0
          ? this.heads.delete(T.id)
          : this.heads.set(T.id, { achieve: T.achieve, text: T.text, titles: T.titles }),
          T.id === this.selfId && ((R = !0), (this.title = T.achieve)));
      R && this.onSelfHead();
    }
    ["search"](O, Q) {
      let R = this.now();
      return R - this.searchAskedAt < Bt
        ? !1
        : ((this.searchAskedAt = R), this.send(D.Search, (T) => T.u16(O).str(Q)), !0);
    }
    ["compare"](O) {
      let Q = this.now();
      return Q - this.searchAskedAt < Bt
        ? !1
        : ((this.searchAskedAt = Q), this.send(D.Compare, (R) => R.i32(O)), !0);
    }
    ["handleSearch"](O) {
      let Q = Pt(O);
      O.bad || this.onSearch(Q);
    }
    ["handleCompare"](O) {
      let Q = St(O);
      O.bad || this.onCompare(Q);
    }
  },
  o = Object.freeze({
    成就与称号: "Thành tựu và danh hiệu",
    启用: "Dùng",
    隐藏: "Ẩn",
    成就比比看: "So sánh",
    天道酬勤: "Chăm Chỉ      ",
    江湖历练: "Kinh Nghiệm",
    强者之路: "Cao Thủ        ",
    神兵神骑: "Thần Binh     ",
    浴血沙场: "Chiến Công   ",
    每页: "Hiện",
    显示: "Hiện",
    "3项": "3",
    "6项": "6",
    "9项": "9",
    "12项": "12",
    所有: "Tất cả",
    已达成: "Đạt",
    未达成: "Chưa đạt",
    刷新: "Mới",
    上一页: "Trước",
    下一页: "Sau",
    领取: "Nhận",
    达成新成就: "Đạt được thành tựu mới",
    启用称号: "Sử dụng",
    个人称号: "Cá nhân",
    普通称号: "Thường",
    专属称号: "Sự kiện",
    称号隐藏: "Ẩn",
    称号显示: "Hiện",
    天: "ngày",
    勾选显示称号: "Hiện danh hiệu",
    "专属称号玩家只能选择显示一个。普通称号类型和专属称号类型玩家可同时显示。":
      "Danh hiệu chuyên dùng chỉ hiển thị 1. Danh hiệu thường và danh hiệu chuyên dùng có thể cùng hiển thị.",
    "AccomplishmentPanel#当前称号": "     Hiện tại: ",
    "AccomplishmentPanel#已获称号": "     Đã nhận: ",
    "AccomplishmentPanel#获得称号个数": "Danh hiệu đã nhận:",
    "AccomplishmentPanel#累计成就点数": "Điểm thành tựu: ",
    "AccomplishmentPanel#每点成就=1点血量": "1 thành tựu=1 điểm SL",
    "AccomplishmentPanel#成就系统已加成血量": "SL được cộng thêm:",
    "AccomplishmentPanel#每点成就=1个礼金": "1 thành tựu=1 tpoint khóa",
    "AccomplishmentPanel#成就系统已奖励礼金": "Tpoint khóa được thưởng",
    "AccomplishmentPanel#成就激活自动获得": "[Tự động nhận]",
    "AccomplishmentListRender#成就目标": "Mục tiêu",
    "AccomplishmentListRender#成就点数": "Thành tựu",
    "AccomplishmentListRender#奖励称号": "Danh hiệu",
    "AccomplishmentListRender#特殊奖励": "Thưởng",
    "AchieveAccomplishmentPanel#成就目标": "Mục tiêu: ",
    "AchieveAccomplishmentPanel#成就点数": "Điểm: ",
    "AchieveAccomplishmentPanel#奖励称号": "Danh hiệu: ",
    "AchieveAccomplishmentPanel#特殊奖励": "Phần thưởng: ",
    "AccomplishmentContrastPanel#比较对象": "So sánh với:",
    "AccomplishmentContrastPanel#更换": "Chọn",
    "AccomplishmentContrastPanel#成就点数": "Điểm t.tựu",
    "AccomplishmentContrastPanel#称号个数": "Danh hiệu",
    "AccomplishmentContrastSearchPlayerPanel#查询玩家": "Xem tin",
    "AccomplishmentContrastSearchPlayerPanel#玩家名": "Tên",
    "AccomplishmentContrastSearchPlayerPanel#查找结果": "Kết quả",
    "AccomplishmentContrastSearchPlayerPanel#名字": "Tên",
    "AccomplishmentContrastSearchPlayerPanel#等级": "Cấp",
    "AccomplishmentContrastSearchPlayerPanel#门派": "Phái",
    "AccomplishmentContrastSearchPlayerPanel#本处支持模糊玩家名搜索": "Hỗ trợ tìm tên người chơi",
    "AccomplishmentContrastSearchPlayerPanel#查看资料": "Thông tin",
    "AccomplishmentContrastSearchPlayerPanel#开始成就比较": "So Sánh",
    "AccomplishmentContrastSearchPlayerPanel#取消": "Hủy",
    "AccomplishmentContrastSearchPlayerPanel#请输入名字": "Hãy nhập tên vào",
    "成就点数：": "Điểm thành tựu: ",
    "加成血量：": "Sinh lực: ",
    "奖励礼金：": "Tpoint khoá",
    "成就状态：": "Trạng thái: ",
    "【已达成】": "(đã đạt)",
    确定: "Đồng ý",
  });
function a(O, Q = "", R = "") {
  let T = document.createElement(O);
  return (Q && (T.className = Q), R !== "" && (T.textContent = R), T);
}
function w(O, Q, R) {
  let T = a("button", O, Q);
  return (
    (T.type = "button"),
    T.addEventListener("click", () => {
      (T.blur(), T.disabled || R());
    }),
    T
  );
}
function C(O, Q, R) {
  let T = w("ach-btn2 " + O, Q, R);
  return (k(T, "second"), T);
}
function G(O, Q, R) {
  let T = w("ach-btn-small " + O, Q, R);
  return (k(T, "small"), T);
}
function U(O, Q) {
  O.classList.toggle("hidden", Q);
}
var P = class {
    constructor(O, Q, R, T = "panel") {
      ((this.open = !1), (this.onToggle = null));
      let a0 = T === "second" || T === "second-btn";
      ((this.win = a("div", "ach-win " + (a0 ? "ach-win2 " : "") + Q + " hidden")),
        (this.head = a("div", "ach-head")),
        this.head.append(a("span", "ach-head-text", R)));
      let a1 = w("ach-close", "Đóng", () => this.setOpen(!1));
      (this.head.append(a1),
        (this.body = a("div", "ach-body")),
        i(this.head, a0 ? "title2" : "title").then((a2) =>
          this.head.classList.toggle("ach-plain", !a2),
        ),
        i(this.body, T === "second-btn" ? "body2btn" : a0 ? "body2" : "body").then((a2) =>
          this.body.classList.toggle("ach-plain", !a2),
        ),
        k(a1, "close", !0),
        this.enableDrag(),
        this.win.append(this.head, this.body),
        O.append(this.win));
    }
    ["enableDrag"]() {
      let O = null,
        Q = this.head;
      (Q.addEventListener("pointerdown", (T) => {
        T.button !== 0 ||
          (T.target && T.target.tagName === "BUTTON") ||
          ((O = { x: T.clientX - this.win.offsetLeft, y: T.clientY - this.win.offsetTop }),
          Q.setPointerCapture(T.pointerId));
      }),
        Q.addEventListener("pointermove", (T) => {
          O &&
            ((this.win.style.left = Math.max(0, T.clientX - O.x) + "px"),
            (this.win.style.top = Math.max(0, T.clientY - O.y) + "px"),
            (this.win.style.transform = A(x(this.win))));
        }));
      let R = () => {
        O = null;
      };
      (Q.addEventListener("pointerup", R), Q.addEventListener("pointercancel", R));
    }
    ["setOpen"](O) {
      if (this.open === O) {
        O && B(this.win);
        return;
      }
      ((this.open = O), U(this.win, !O), this.onToggle && this.onToggle(O));
    }
    ["toggle"]() {
      if (this.open && I(this.win)) {
        B(this.win);
        return;
      }
      this.setOpen(!this.open);
    }
  },
  S = Object.freeze({
    title: o["个人称号"],
    tabNormal: o["普通称号"],
    tabEvent: o["专属称号"],
    hideAll: o["称号隐藏"],
    showAll: o["称号显示"],
    day: o["天"],
    checkTip: o["勾选显示称号"],
    note: o["专属称号玩家只能选择显示一个。普通称号类型和专属称号类型玩家可同时显示。"],
    noEvent: "Không có danh hiệu dành riêng!",
  }),
  Zt = { centerX: 325, middleY: 200 },
  Jt = [
    ["atk", "Tấn công"],
    ["def", "Phòng thủ"],
    ["crit", "Bạo kích"],
    ["eva", "Né tránh"],
    ["moveSpeed", "Tốc độ chạy"],
    ["atkSpeed", "Tốc độ đánh"],
  ];
function Qt(O) {
  let Q = [];
  for (let [R, T] of Jt) O[R] > 0 && Q.push(T + "\x20+" + O[R]);
  return Q;
}
var j = class extends P {
    constructor(O, Q, R) {
      (super(O, "ach-titles", S.title),
        (this.store = Q),
        (this.env = R),
        (this.picked = 0),
        this.build(),
        (this.onToggle = (T) => {
          T &&
            (this.store.askCatalog(), this.store.askTitles(!0), this.render(), this.updateFigure());
        }));
    }
    ["build"]() {
      let O = this.body,
        Q = a("div", "ach-tabs");
      ((this.tabNormal = w("ach-tab is-down", S.tabNormal, () => {
        (this.store.askTitles(!0), this.updateFigure());
      })),
        (this.tabEvent = w("ach-tab", S.tabEvent, () => {
          (this.env.notice(S.noEvent), this.updateFigure());
        })),
        k(this.tabNormal, "tab"),
        k(this.tabEvent, "tab"),
        Q.append(this.tabNormal, this.tabEvent),
        O.append(Q, a("div", "ach-titles-bg")),
        (this.list = a("div", "ach-title-list")),
        O.append(this.list),
        (this.preview = a("img", "ach-title-preview hidden")),
        (this.preview.alt = ""),
        (this.preview.draggable = !1),
        (this.previewText = a("div", "ach-title-preview-text hidden")),
        (this.preview.dataset.optional = ""),
        (this.previewBad = new Set()),
        this.preview.addEventListener("error", () => {
          (this.previewBad.add(this.preview.getAttribute("src")), this.renderPreview());
        }),
        (this.bonus = a("div", "ach-title-bonus")),
        (this.figure = new p({ ...Zt, className: "ach-title-figure" })),
        O.append(this.preview, this.previewText, this.figure.node, this.bonus),
        (this.allBtn = w("ach-title-all", S.hideAll, () =>
          this.store.toggleAllTitles(!this.store.showAll),
        )),
        k(this.allBtn, "titleToggle"),
        O.append(this.allBtn, a("div", "ach-title-note", S.note)));
    }
    ["render"]() {
      if (!this.open) return;
      let O = this.store;
      ((this.allBtn.textContent = O.showAll ? S.hideAll : S.showAll),
        this.list.replaceChildren(),
        O.titles.has(this.picked) ||
          (this.picked = O.titleList.length > 0 ? O.titleList[0].id : 0));
      for (let Q of O.titleList) this.list.append(this.row(Q));
      this.renderPreview();
    }
    ["row"](O) {
      let Q = this.store.owned.get(O.id),
        R = !!Q && Q.owned,
        T = a("div", "ach-title-row" + (O.id === this.picked ? " is-picked" : ""));
      T.dataset.id = String(O.id);
      let a0 = w("ach-title-face", "", () => {
        ((this.picked = O.id), this.render());
      });
      k(a0, "titleRow");
      let a1 = a("span", "ach-title-name", O.name);
      if (
        (R && Q.days > 0 && a1.append(a("span", "ach-title-days", "(" + Q.days + S.day + ")")),
        T.append(a0, a1),
        R)
      ) {
        let a2 = w("ach-check" + (Q.show ? " is-on" : ""), "", () =>
          this.store.toggleTitle(O.id, !Q.show),
        );
        (r(a2, S.checkTip), T.append(a2, a("div", "ach-title-owned")));
      }
      return T;
    }
    ["updateFigure"]() {
      let O = this.open && this.env.self ? this.env.self() : null;
      O && O.body && this.figure.set(O.body, O.look || [], !0, O.cike || 0);
    }
    ["renderPreview"]() {
      let O = this.store.titles.get(this.picked),
        Q = O ? e(O.id) : "",
        R = this.previewBad.has(Q);
      if (
        (U(this.preview, !O || R), U(this.previewText, !O || !R), this.bonus.replaceChildren(), !!O)
      ) {
        ((this.preview.alt = O.name),
          (this.previewText.textContent = O.name),
          !R && this.preview.getAttribute("src") !== Q && (this.preview.src = Q));
        for (let T of Qt(O)) this.bonus.append(a("div", "ach-title-bonus-line", T));
        O.valid > 0 &&
          this.bonus.append(
            a(
              "div",
              "ach-title-bonus-line",
              "Hạn dùng: " + Math.round(O.valid / 1440) + "\x20" + S.day,
            ),
          );
      }
    }
  },
  m = Object.freeze({
    title: o["成就与称号"],
    current: o["AccomplishmentPanel#当前称号"],
    owned: o["AccomplishmentPanel#已获称号"],
    use: o["启用"],
    hide: o["隐藏"],
    compare: o["成就比比看"],
    personal: o["个人称号"],
    titleCount: o["AccomplishmentPanel#获得称号个数"],
    pointTotal: o["AccomplishmentPanel#累计成就点数"],
    hpRule: o["AccomplishmentPanel#每点成就=1点血量"],
    hpGiven: o["AccomplishmentPanel#成就系统已加成血量"],
    goldRule: o["AccomplishmentPanel#每点成就=1个礼金"],
    goldGiven: o["AccomplishmentPanel#成就系统已奖励礼金"],
    auto: o["AccomplishmentPanel#成就激活自动获得"],
    perPage: o["每页"],
    show: o["显示"],
    all: o["所有"],
    reached: o["已达成"],
    notReached: o["未达成"],
    refresh: o["刷新"],
    prev: o["上一页"],
    next: o["下一页"],
    goal: o["AccomplishmentListRender#成就目标"],
    point: o["AccomplishmentListRender#成就点数"],
    reward: o["AccomplishmentListRender#奖励称号"],
    special: o["AccomplishmentListRender#特殊奖励"],
    claim: o["领取"],
  }),
  Vt = Object.freeze([o["天道酬勤"], o["江湖历练"], o["强者之路"], o["神兵神骑"], o["浴血沙场"]]),
  It = [3, 6, 9, 12],
  Mt = [o["3项"], o["6项"], o["9项"], o["12项"]],
  Rt = 1,
  Ot = 2,
  Nt = 3,
  qt = [
    { id: Rt, label: m.all },
    { id: Ot, label: m.reached },
    { id: Nt, label: m.notReached },
  ];
function et(O) {
  let Q = O.goodName ? "[Thưởng: " + O.goodName + "]" : "";
  return (O.point > 0 && (Q += "Tpoint khóa: " + O.point + "; Sinh lực: " + O.point), Q);
}
function _(O) {
  let Q = a("div", "ach-bar " + O),
    R = a("div", "ach-bar-fill"),
    T = a("span", "ach-bar-text", "0/0");
  return (
    Q.append(R, T),
    {
      root: Q,
      set(a0, a1) {
        let a2 = a1 > 0 ? Math.max(0, Math.min(1, a0 / a1)) : 1;
        ((R.style.width = Math.round(a2 * 100) + "%"),
          (T.textContent = Math.round(a0) + "/" + Math.round(a1)));
      },
    }
  );
}
var K = class {
    constructor(O, Q) {
      ((this.onPick = Q), (this.root = a("div", "ach-drop hidden " + O)), i(this.root, "menu"));
    }
    ["setItems"](O) {
      this.root.replaceChildren();
      for (let Q of O)
        this.root.append(
          w("ach-drop-item", Q.label, () => {
            (this.close(), this.onPick(Q));
          }),
        );
    }
    ["toggle"]() {
      this.root.classList.toggle("hidden");
    }
    ["close"]() {
      this.root.classList.add("hidden");
    }
  },
  X = class extends P {
    constructor(O, Q, R) {
      (super(O, "ach-achieve", m.title),
        (this.store = Q),
        (this.env = R),
        (this.kind = 0),
        (this.page = 1),
        (this.pages = 1),
        (this.pageSize = It[0]),
        (this.filter = Rt),
        (this.picked = 0),
        (this.onList = null),
        this.build(),
        (this.onToggle = (T) => {
          T
            ? ((this.kind = 0),
              (this.page = 1),
              (this.picked = 0),
              this.store.askCatalog(),
              this.store.askInfo(!0),
              this.render())
            : this.closeDrops();
        }));
    }
    ["build"]() {
      let O = this.body;
      (O.append(a("div", "ach-bg")), O.append(a("span", "ach-lb ach-cur-label", m.current)));
      let Q = a("div", "ach-input ach-cur-box");
      (i(Q, "input"),
        (this.curText = a("span", "ach-input-text")),
        Q.append(this.curText),
        O.append(Q, a("span", "ach-lb ach-own-label", m.owned)));
      let R = a("div", "ach-input ach-own-box");
      (i(R, "input"),
        (this.ownText = a("span", "ach-input-text")),
        R.append(this.ownText),
        (this.ownDrop = new K("ach-drop-titles", (a2) => {
          ((this.picked = a2.value),
            (this.ownText.textContent = a2.label),
            (this.useBtn.disabled = !1));
        })));
      let T = w("ach-drop-btn ach-own-btn", "v", () => this.toggleDrop(this.ownDrop));
      (k(T, "drop", !0),
        (this.useBtn = C("ach-use", m.use, () => {
          this.picked > 0 && this.store.useTitle(this.picked);
        })),
        (this.useBtn.disabled = !0),
        (this.hideBtn = C("ach-hide", m.hide, () => this.store.useTitle(0))),
        O.append(R, T, this.useBtn, this.hideBtn),
        O.append(C("ach-compare", m.compare, () => this.env.openCompare())),
        (this.kindBtns = tt.map((a2, a3) => {
          let a4 = C("ach-kind ach-kind" + a3, Vt[a3] || a2.name, () => this.setKind(a2.id));
          return (O.append(a4), a4);
        })),
        O.append(a("span", "ach-lb ach-orange ach-count-label", m.titleCount)),
        (this.countDigits = this.digits("ach-count-digits")),
        O.append(
          this.countDigits.root,
          a("span", "ach-lb ach-orange ach-point-label", m.pointTotal),
        ),
        (this.pointDigits = this.digits("ach-point-digits")),
        O.append(this.pointDigits.root),
        O.append(
          a("span", "ach-lb ach-red ach-hp-rule", m.hpRule),
          a("span", "ach-lb ach-red ach-hp-given", m.hpGiven),
        ),
        O.append(a("div", "ach-bar-bg ach-hp-bg")),
        (this.hpBar = _("ach-green ach-hp-bar")),
        O.append(this.hpBar.root),
        O.append(
          a("span", "ach-lb ach-red ach-gold-rule", m.goldRule),
          a("span", "ach-lb ach-red ach-gold-given", m.goldGiven),
        ),
        O.append(a("div", "ach-bar-bg ach-gold-bg")),
        (this.goldBar = _("ach-green ach-gold-bar")),
        O.append(this.goldBar.root, a("span", "ach-lb ach-blue50 ach-auto", m.auto)),
        (this.list = a("div", "ach-list")),
        O.append(this.list),
        O.append(a("span", "ach-lb ach-size-label", m.perPage)),
        (this.sizeText = a("span", "ach-pick ach-size-text", Mt[0])),
        (this.sizeDrop = new K("ach-drop-size", (a2) => {
          ((this.pageSize = a2.value), (this.sizeText.textContent = a2.label), this.renderList());
        })),
        this.sizeDrop.setItems(It.map((a2, a3) => ({ label: Mt[a3], value: a2 }))));
      let a0 = w("ach-drop-btn ach-size-btn", "v", () => this.toggleDrop(this.sizeDrop));
      (k(a0, "drop", !0),
        O.append(this.sizeText, a0, a("span", "ach-lb ach-filter-label", m.show)),
        (this.filterText = a("span", "ach-pick ach-filter-text", m.all)),
        (this.filterDrop = new K("ach-drop-filter", (a2) => {
          ((this.filter = a2.value), (this.filterText.textContent = a2.label), this.renderList());
        })),
        this.filterDrop.setItems(qt.map((a2) => ({ label: a2.label, value: a2.id }))));
      let a1 = w("ach-drop-btn ach-filter-btn", "v", () => this.toggleDrop(this.filterDrop));
      (k(a1, "drop", !0),
        O.append(this.filterText, a1),
        O.append(
          C("ach-refresh", m.refresh, () => {
            (this.store.askInfo(!0), this.renderList(), this.env.refresh && this.env.refresh());
          }),
        ),
        (this.prevBtn = C("ach-prev", m.prev, () => this.setPage(this.page - 1))),
        (this.pageText = a("span", "ach-pick ach-page-text", "1/1")),
        (this.nextBtn = C("ach-next", m.next, () => this.setPage(this.page + 1))),
        O.append(this.prevBtn, this.pageText, this.nextBtn),
        O.append(this.ownDrop.root, this.sizeDrop.root, this.filterDrop.root));
    }
    ["digits"](O) {
      let Q = a("div", "ach-digits " + O),
        R = [];
      for (let a0 = 0; a0 < 5; a0++) {
        let a1 = a("img", "ach-digit");
        ((a1.alt = ""), (a1.draggable = !1), R.push(a1), Q.append(a1));
      }
      let T = -1;
      return {
        root: Q,
        set(a2) {
          let a3 = Math.max(0, Math.min(99999, Math.floor(a2)));
          if (a3 === T) return;
          T = a3;
          let a4 = String(a3).padStart(5, "0");
          for (let a5 = 0; a5 < 5; a5++)
            ((R[a5].src = h(a4.charCodeAt(a5) - 48)), (R[a5].alt = a4[a5]));
        },
      };
    }
    ["toggleDrop"](O) {
      for (let Q of [this.ownDrop, this.sizeDrop, this.filterDrop]) Q !== O && Q.close();
      O.toggle();
    }
    ["closeDrops"]() {
      (this.ownDrop.close(), this.sizeDrop.close(), this.filterDrop.close());
    }
    ["setKind"](O) {
      ((this.kind = O),
        (this.page = 1),
        this.closeDrops(),
        this.store.askInfo(!0),
        this.renderList());
    }
    ["setPage"](O) {
      ((this.page = O), this.renderList());
    }
    ["render"]() {
      this.open && (this.renderHeader(), this.renderList());
    }
    ["renderHeader"]() {
      let O = this.store,
        Q = O.achieves.get(O.title);
      ((this.curText.textContent = Q ? Q.title : ""), (this.hideBtn.disabled = !Q));
      let R = O.ownedAchieveTitles();
      (this.ownDrop.setItems(R.map((T) => ({ label: T.title, value: T.id }))),
        R.some((T) => T.id === this.picked) ||
          ((this.picked = 0), (this.ownText.textContent = ""), (this.useBtn.disabled = !0)),
        this.countDigits.set(R.length),
        this.pointDigits.set(O.points),
        this.hpBar.set(O.points, O.maxPoints),
        this.goldBar.set(O.points, O.maxPoints));
    }
    ["rows"]() {
      let O = this.store,
        Q = O.byKind[this.kind] || [];
      return this.filter === Ot
        ? Q.filter((R) => O.done.has(R.id))
        : this.filter === Nt
          ? Q.filter((R) => !O.done.has(R.id))
          : Q;
    }
    ["renderList"]() {
      if (!this.open) return;
      for (let Q = 0; Q < this.kindBtns.length; Q++)
        this.kindBtns[Q].classList.toggle("is-down", tt[Q].id === this.kind);
      let O = this.rows();
      ((this.pages = Math.max(1, Math.ceil(O.length / this.pageSize))),
        (this.page = Math.max(1, Math.min(this.page, this.pages))),
        (this.pageText.textContent = this.page + "/" + this.pages),
        (this.prevBtn.disabled = this.page <= 1),
        (this.nextBtn.disabled = this.page >= this.pages),
        this.list.replaceChildren(),
        (this.list.scrollTop = 0));
      for (let R of this.pageRows(O)) this.list.append(this.item(R));
      this.onList && this.onList();
    }
    ["pageRows"](O = this.rows()) {
      let Q = Math.max(1, Math.ceil(O.length / this.pageSize)),
        R = (Math.max(1, Math.min(this.page, Q)) - 1) * this.pageSize;
      return O.slice(R, R + this.pageSize);
    }
    ["item"](O) {
      let Q = this.store,
        R = Q.done.has(O.id),
        T = a("div", "ach-item" + (R ? " is-done" : ""));
      ((T.dataset.id = String(O.id)),
        i(T, "box"),
        T.append(
          a("div", "ach-item-bar"),
          a("div", "ach-bar-bg ach-item-bar-bg"),
          a("span", "ach-item-name", O.name),
        ));
      let a0 = _((R ? "ach-green" : "ach-red") + " ach-item-progress");
      a0.set(Q.progressOf(O), O.count);
      let a1 = a("img", "ach-item-ico");
      return (
        (a1.alt = ""),
        (a1.draggable = !1),
        (a1.src = g(O.ico)),
        T.append(a0.root, a("div", "ach-item-slot"), a1),
        T.append(
          a("span", "ach-item-lb ach-item-goal-lb", m.goal),
          a("span", "ach-item-val ach-item-goal", O.desc),
        ),
        T.append(
          a("span", "ach-item-lb ach-item-point-lb", m.point),
          a("span", "ach-item-val ach-item-point", String(O.point)),
        ),
        T.append(
          a("span", "ach-item-lb ach-item-title-lb", m.reward),
          a("span", "ach-item-val ach-item-title", O.title),
        ),
        T.append(
          a("span", "ach-item-lb ach-item-reward-lb", m.special),
          a("span", "ach-item-val ach-item-reward", et(O)),
        ),
        R &&
          (T.append(a("div", "ach-item-stamp")),
          Q.done.get(O.id) && T.append(G("ach-item-claim", m.claim, () => Q.claim(O.id)))),
        T
      );
    }
  },
  Y = "AccomplishmentContrastPanel#",
  L = "AccomplishmentContrastSearchPlayerPanel#",
  f = Object.freeze({
    title: o["成就与称号"],
    target: o[Y + "比较对象"],
    change: o[Y + "更换"],
    points: o[Y + "成就点数"],
    titles: o[Y + "称号个数"],
    rowPoint: o["成就点数："],
    rowHp: o["加成血量："],
    rowGold: o["奖励礼金："],
    rowState: o["成就状态："],
    rowDone: o["【已达成】"],
    search: o[L + "查询玩家"],
    name: o[L + "玩家名"],
    result: o[L + "查找结果"],
    colName: o[L + "名字"],
    colLevel: o[L + "等级"],
    colParty: o[L + "门派"],
    fuzzy: o[L + "本处支持模糊玩家名搜索"],
    look: o[L + "查看资料"],
    start: o[L + "开始成就比较"],
    cancel: o[L + "取消"],
    askName: o[L + "请输入名字"],
    ok: o["确定"],
  }),
  te = 12,
  ee = Object.freeze(["Thiếu Lâm", "Toàn Chân", "Cổ Mộ", "Đào Hoa"]);
function ie(O, Q) {
  let R = Q.done.has(O.id),
    T = R ? O.count : Math.min(Q.prog.get(O.id) || 0, O.count);
  return { def: O, done: R, now: T, max: O.count };
}
function se(O, Q) {
  let R = 0;
  for (let T of Q) {
    let a0 = O.get(T);
    a0 && a0.title && R++;
  }
  return R;
}
var W = class extends P {
    constructor(O, Q, R) {
      (super(O, "ach-cmp", f.title), (this.store = Q), (this.env = R), (this.target = null));
      let T = this.body;
      (T.append(a("div", "ach-cmp-bg"), a("span", "ach-lb ach-cmp-target-lb", f.target)),
        (this.nameText = a("span", "ach-lb ach-cmp-name")),
        T.append(
          this.nameText,
          C("ach-cmp-change", f.change, () => R.openSearch()),
        ),
        (this.list = a("div", "ach-cmp-list")),
        T.append(this.list),
        (this.pointText = a("span", "ach-lb ach-cmp-point", "0")),
        (this.titleText = a("span", "ach-lb ach-cmp-titles", "0")),
        T.append(a("span", "ach-lb ach-orange ach-cmp-point-lb", f.points), this.pointText),
        T.append(a("span", "ach-lb ach-orange ach-cmp-titles-lb", f.titles), this.titleText),
        (this.onToggle = (a0) => {
          a0 ? (this.follow(), this.render()) : (this.target = null);
        }));
    }
    ["follow"]() {
      let O = this.env.anchor(),
        Q = typeof document < "u" ? document.documentElement : null;
      if (!O || !O.parentElement || (Q && Q.classList.contains("vl-mw"))) return;
      let R = O.parentElement.clientWidth || 0,
        T = O.offsetLeft + O.offsetWidth + this.win.offsetWidth - R;
      (R > 0 && T > 0 && (O.style.left = Math.max(0, O.offsetLeft - T) + "px"),
        (this.win.style.transform = "none"),
        (this.win.style.margin = "0"),
        (this.win.style.left = O.offsetLeft + O.offsetWidth + "px"),
        (this.win.style.top = O.offsetTop + "px"));
    }
    ["setTarget"](O) {
      ((this.target = O), this.setOpen(!0), this.render());
    }
    ["render"]() {
      if (!this.open) return;
      let O = this.target;
      if (
        ((this.nameText.textContent = O ? O.name : ""),
        (this.pointText.textContent = String(O ? O.points : 0)),
        (this.titleText.textContent = String(O ? se(this.store.achieves, O.done) : 0)),
        this.list.replaceChildren(),
        (this.list.scrollTop = 0),
        !!O)
      ) {
        for (let Q of this.env.pageRows()) this.list.append(this.item(ie(Q, O)));
      }
    }
    ["item"](O) {
      let { def: Q, done: R } = O,
        T = a("div", "ach-cmp-item" + (R ? " is-done" : ""));
      ((T.dataset.id = String(Q.id)),
        T.append(
          a("div", "ach-cmp-item-bar"),
          a("span", "ach-cmp-item-name", Q.name),
          a("div", "ach-item-slot"),
        ));
      let a0 = a("img", "ach-item-ico");
      ((a0.alt = ""), (a0.draggable = !1), (a0.src = g(Q.ico)), T.append(a0));
      let a1 = [f.rowPoint, f.rowHp, f.rowGold],
        a2 = [String(Q.point), String(Q.point), String(Q.point)];
      R && (a1.push(f.rowState), a2.push(f.rowDone));
      let a3 = a("div", "ach-cmp-item-lb"),
        a4 = a("div", "ach-cmp-item-val");
      for (let a5 = 0; a5 < a1.length; a5++)
        (a3.append(a("div", "ach-cmp-line", a1[a5])), a4.append(a("div", "ach-cmp-line", a2[a5])));
      if ((T.append(a3, a4), !R)) {
        T.append(a("div", "ach-bar-bg ach-cmp-item-bar-bg"));
        let a6 = a("div", "ach-bar ach-red ach-cmp-item-progress"),
          a7 = a("div", "ach-bar-fill");
        ((a7.style.width =
          (O.max > 0 ? Math.round(Math.max(0, Math.min(1, O.now / O.max)) * 100) : 100) + "%"),
          a6.append(a7, a("span", "ach-bar-text", Math.round(O.now) + "/" + Math.round(O.max))),
          T.append(a6));
      }
      return T;
    }
  },
  Z = class extends P {
    constructor(O, Q, R) {
      (super(O, "ach-search", f.search, "second-btn"),
        (this.store = Q),
        (this.env = R),
        (this.page = 1),
        (this.name = ""),
        (this.rows = []),
        (this.selected = -1));
      let T = this.body;
      T.append(a("div", "ach-search-bg"), a("span", "ach-lb ach-search-name-lb", f.name));
      let a0 = a("div", "ach-input ach-search-box");
      (i(a0, "input"),
        (this.input = a("input", "ach-search-input")),
        (this.input.type = "text"),
        (this.input.maxLength = te),
        (this.input.autocomplete = "off"),
        this.input.addEventListener("keydown", (a4) => {
          (a4.stopPropagation(), a4.key === "Enter" && this.search());
        }),
        a0.append(this.input));
      let a1 = w("ach-search-find", "Tìm", () => this.search());
      (k(a1, "search", !0),
        T.append(a0, a1, a("span", "ach-lb ach-search-result-lb", f.result)),
        T.append(
          a("span", "ach-lb ach-search-col-name", f.colName),
          a("span", "ach-lb ach-search-col-level", f.colLevel),
        ),
        T.append(a("span", "ach-lb ach-search-col-party", f.colParty)),
        (this.list = a("div", "ach-search-list")),
        T.append(this.list, a("span", "ach-lb ach-orange ach-search-fuzzy", f.fuzzy)));
      let a2 = w("ach-search-prev", "<", () => this.turn(-1));
      (k(a2, "prev", !0), (this.count = a("span", "ach-lb ach-search-count", "1/1")));
      let a3 = w("ach-search-next", ">", () => this.turn(1));
      (k(a3, "next", !0),
        T.append(a2, this.count, a3),
        (this.lookBtn = C("ach-search-look", f.look, () => {
          let a4 = this.rows[this.selected];
          a4 && R.look(a4.id);
        })),
        (this.startBtn = C("ach-search-start", f.start, () => {
          let a4 = this.rows[this.selected];
          a4 && R.compare(a4.id);
        })),
        T.append(
          this.lookBtn,
          this.startBtn,
          C("ach-search-cancel", f.cancel, () => this.setOpen(!1)),
        ),
        this.setList(0, []),
        (this.onToggle = (a4) => {
          a4 || (this.setList(0, []), (this.input.value = ""), (this.name = ""), (this.page = 1));
        }));
    }
    ["search"]() {
      let O = this.input.value.trim();
      if (O === "") {
        this.env.alert(f.askName);
        return;
      }
      ((this.name = O), (this.page = 1), this.store.search(this.page, this.name));
    }
    ["turn"](O) {
      (O < 0 && this.page <= 1 ? (this.page = 1) : (this.page += O),
        this.store.search(this.page, this.name));
    }
    ["onResult"](O) {
      if (this.open && ((this.page = O.page), !(O.page === 1 && O.rows.length === 0))) {
        if (O.rows.length === 0) {
          this.page = Math.max(1, O.page - 1);
          return;
        }
        this.setList(this.page, O.rows);
      }
    }
    ["setList"](O, Q) {
      ((this.rows = Q),
        this.list.replaceChildren(),
        Q.forEach((R, T) => {
          let a0 = w("ach-search-row", "", () => this.select(T));
          (a0.append(
            a("span", "ach-search-cell ach-search-cell-name", R.name),
            a("span", "ach-search-cell ach-search-cell-level", String(R.level)),
          ),
            a0.append(a("span", "ach-search-cell ach-search-cell-party", ee[R.party - 1] || "")),
            this.list.append(a0));
        }),
        (this.lookBtn.disabled = this.startBtn.disabled = Q.length === 0),
        this.select(Q.length > 0 ? 0 : -1),
        (this.count.textContent = String(O)));
    }
    ["select"](O) {
      this.selected = O;
      for (let Q = 0; Q < this.list.children.length; Q++)
        this.list.children[Q].classList.toggle("is-selected", Q === O);
    }
  },
  st = Object.freeze({ size: 12, color: "#3df0f7", stroke: "#300b00", bold: !1 }),
  nt = 6,
  ne = 3,
  Ht = 2,
  ae = 0,
  zt = 1,
  at = 2;
function _t(O, Q) {
  let { scene: R, labels: T, renderer: a0 } = O,
    a1 = Q.heads,
    a2 = new Map(),
    a3 = 0;
  function a4(a5) {
    let a6 = a2.get(a5);
    if (a6 === void 0) {
      ((a6 = { state: ae, tex: null, w: 0, h: 0 }), a2.set(a5, a6));
      let a7 = new Image(),
        a8 = a6;
      ((a7.onload = () => {
        try {
          ((a8.tex = a0.createTexture(a7, { premultiplied: !1 })),
            (a8.w = a8.tex.width),
            (a8.h = a8.tex.height),
            (a8.state = zt));
        } catch {
          a8.state = at;
        }
      }),
        (a7.onerror = () => {
          a8.state = at;
        }),
        (a7.src = e(a5)));
    }
    return a6;
  }
  return (
    a0 && a0.onRestored && a0.onRestored(() => a2.clear()),
    R.hooks.drawOver.push(function (a5) {
      if (a1.size === 0) return;
      a3 === 0 && (a3 = T.get("Ag", st).h || 23);
      let a6 = R.visible,
        a7 = R.guildTags,
        a8 = R.hideMask;
      for (let a9 = 0; a9 < a6.length; a9++) {
        let aa = a6[a9];
        if (aa.kind !== s || aa.dead || aa.alpha < 1 || aa.cike || (a8 && (a8(aa) & 2) !== 0))
          continue;
        let ab = a1.get(aa.id);
        if (ab === void 0) continue;
        let ac = Math.round(aa.px),
          ad = aa.nameTop,
          af = aa.headTop;
        if ((a7 !== void 0 && a7.has(aa.id) && (ad -= a3 - nt), ab.text !== "")) {
          let ai = T.get(ab.text, st);
          ai &&
            ai.w &&
            ((ad -= ai.h - nt),
            a5.draw(
              ai.tex,
              ai.sx,
              ai.sy,
              ai.w,
              ai.h,
              ac - (ai.w >> 1),
              ad,
              ai.w,
              ai.h,
              1,
              !1,
              0,
              16777215,
            ),
            (af = ad));
        }
        let ag = ad + ne - Ht,
          ah = ab.titles;
        for (let aj = ah.length - 1; aj >= 0; aj--) {
          let ak = a4(ah[aj]);
          if (ak.state === zt)
            ((ag -= ak.h),
              a5.draw(
                ak.tex,
                0,
                0,
                ak.w,
                ak.h,
                ac - (ak.w >> 1),
                ag,
                ak.w,
                ak.h,
                1,
                !1,
                0,
                16777215,
              ),
              (af = Math.min(af, ag)),
              (ag -= Ht));
          else {
            if (ak.state === at) {
              let al = Q.titles.get(ah[aj]),
                am = al ? T.get(al.name, st) : null;
              am &&
                am.w &&
                ((ag -= am.h - nt),
                a5.draw(
                  am.tex,
                  am.sx,
                  am.sy,
                  am.w,
                  am.h,
                  ac - (am.w >> 1),
                  ag,
                  am.w,
                  am.h,
                  1,
                  !1,
                  0,
                  16777215,
                ),
                (af = Math.min(af, ag)));
            }
          }
        }
        aa.headTop = Math.min(aa.headTop, af);
      }
    }),
    { images: a2 }
  );
}
var z = Object.freeze({
  title: o["达成新成就"],
  goal: o["AchieveAccomplishmentPanel#成就目标"],
  point: o["AchieveAccomplishmentPanel#成就点数"],
  reward: o["AchieveAccomplishmentPanel#奖励称号"],
  special: o["AchieveAccomplishmentPanel#特殊奖励"],
  use: o["启用称号"],
});
function ot(O) {
  return (
    "Bạn đạt đến " +
    O.name +
    " nhận điểm thành tựu: " +
    O.point +
    ", danh hiệu: " +
    O.title +
    ", tpoint khóa: " +
    O.point +
    ", sinh lực: " +
    O.point +
    "\x20"
  );
}
var J = class extends P {
    constructor(O, Q) {
      (super(O, "ach-toast", z.title, "second"), (this.id = 0));
      let R = this.body,
        T = a("div", "ach-toast-box");
      (i(T, "box"),
        R.append(
          T,
          a("div", "ach-item-bar ach-toast-bar"),
          a("div", "ach-bar-bg ach-toast-bar-bg"),
        ),
        (this.name = a("span", "ach-item-name ach-toast-name")),
        (this.bar = _("ach-green ach-toast-progress")),
        (this.ico = a("img", "ach-item-ico ach-toast-ico")),
        (this.ico.alt = ""),
        (this.ico.draggable = !1),
        R.append(this.name, this.bar.root, a("div", "ach-item-slot ach-toast-slot"), this.ico),
        (this.goal = a("span", "ach-toast-val ach-toast-goal")),
        (this.point = a("span", "ach-toast-val ach-toast-point")),
        (this.reward = a("span", "ach-toast-val ach-toast-reward")),
        (this.special = a("span", "ach-toast-val ach-toast-special")),
        R.append(a("span", "ach-toast-lb ach-toast-goal-lb", z.goal), this.goal),
        R.append(a("span", "ach-toast-lb ach-toast-point-lb", z.point), this.point),
        R.append(a("span", "ach-toast-lb ach-toast-reward-lb", z.reward), this.reward),
        R.append(a("span", "ach-toast-lb ach-toast-special-lb", z.special), this.special),
        (this.useBtn = G("ach-toast-use", z.use, () => {
          ((this.useBtn.disabled = !0), Q(this.id), this.setOpen(!1));
        })),
        R.append(this.useBtn, a("div", "ach-item-stamp ach-toast-stamp")));
    }
    ["show"](O) {
      ((this.id = O.id),
        (this.name.textContent = O.name),
        this.bar.set(O.count, O.count),
        (this.ico.src = g(O.ico)),
        (this.goal.textContent = O.desc),
        (this.point.textContent = String(O.point)),
        (this.reward.textContent = O.title),
        (this.special.textContent = et(O)),
        (this.useBtn.disabled = !1),
        this.setOpen(!0));
    }
  },
  oe = { store: null },
  he = "Thành Tựu";
l({
  name: "achieve",
  init(Q) {
    Q.addStyle("css/achieve.css");
    let { socket: T, bus: a0 } = Q,
      a1 = (ag, ah = 0) => a0.emit("notice", { type: ah, text: ag }),
      a2 = new F((ag, ah) => T.send(ag, ah));
    if (
      (T.on(E.Catalog, (ag) => a2.handleCatalog(ag)),
      T.on(E.Info, (ag) => a2.handleInfo(ag)),
      T.on(E.Done, (ag) => a2.handleDone(ag)),
      T.on(E.Claim, (ag) => a2.handleClaim(ag)),
      T.on(E.Search, (ag) => a2.handleSearch(ag)),
      T.on(E.Compare, (ag) => a2.handleCompare(ag)),
      T.on(E.TitleList, (ag) => a2.handleTitleList(ag)),
      T.on(E.HeadTitles, (ag) => a2.handleHeadTitles(ag)),
      _t(Q, a2),
      a0.on("scene:loading", ({ progress: ag }) => {
        ag < 0.1 && a2.heads.clear();
      }),
      u())
    ) {
      le(Q, a2, a1);
      return;
    }
    let a3 = () => {
        let ag = Q.game ? Q.game.self : null,
          ah = Q.scene ? Q.scene.main : null;
        return ag
          ? {
              body: "mid" + ag.body,
              look: ah && ah.look ? ah.look : [],
              cike: ah ? ah.cikeBody : 0,
            }
          : null;
      },
      a4 = new j(Q.ui, a2, { notice: (ag) => a1(ag, 1), self: a3 });
    (a0.on("entity:look", (ag) => {
      ag && Q.game && Q.game.self && ag.id === Q.game.self.id && a4.updateFigure();
    }),
      a0.on("self:info", () => a4.figure.clear()));
    let a5 = null,
      a6 = new X(Q.ui, a2, {
        openTitles: () => a4.setOpen(!0),
        openCompare: () => a5.setOpen(!0),
        refresh: () => {
          a5.open && a5.target && a2.compare(a5.target.id);
        },
      }),
      a7 = new Z(Q.ui, a2, {
        alert: (ag) => n(Q.ui, [ag], [{ label: f.ok, run() {} }]),
        look: (ag) => a0.emit("look:open", { id: ag }),
        compare: (ag) => a8(ag),
      });
    ((a5 = new W(Q.ui, a2, {
      pageRows: () => a6.pageRows(),
      anchor: () => a6.win,
      openSearch: () => a7.setOpen(!0),
    })),
      (a6.onList = () => a5.render()));
    function a8(ag) {
      return !(ag > 0) || ag === a2.selfId ? !1 : (a6.setOpen(!0), a2.compare(ag), !0);
    }
    ((a2.onSearch = (ag) => a7.onResult(ag)),
      (a2.onCompare = (ag) => {
        a6.open && a5.setTarget(ag);
      }),
      a0.on("achieve:compare", (ag) => {
        ag && a8(Number(ag.id)) && (ag.handled = !0);
      }));
    let a9 = new J(Q.ui, (ag) => a2.useTitle(ag)),
      aa = [];
    function ab(ag) {
      ag.title && (a1(ot(ag)), a9.show(ag));
    }
    ((a2.onCatalog = () => {
      for (let ag of aa.splice(0)) {
        let ah = a2.achieves.get(ag);
        ah && ab(ah);
      }
      (a6.render(), a4.render());
    }),
      (a2.onInfo = () => a6.render()),
      (a2.onDone = (ag) => {
        let ah = a2.achieves.get(ag.id);
        (t.on || (ah ? ab(ah) : (aa.push(ag.id), a2.askCatalog())), a6.render());
      }),
      (a2.onClaim = () => a6.renderList()),
      (a2.onSelfHead = () => {
        a6.open && a6.renderHeader();
      }),
      (a2.onTitles = () => a4.render()));
    let ac = Q.ui.querySelector(".tt-head"),
      ad = null;
    if (ac) {
      ((ad = document.createElement("button")),
        (ad.type = "button"),
        (ad.className = "ach-track-btn"),
        (ad.textContent = he),
        ad.addEventListener("click", () => {
          (ad.blur(), a6.toggle());
        }),
        ac.append(ad));
      let ag = new Image();
      ((ag.onload = () => ad.classList.add("has-art")), (ag.src = N(M.UI, d.trackUp)));
    }
    let af = a6.onToggle;
    ((a6.onToggle = (ah) => {
      (af(ah), ah || (a5.setOpen(!1), a7.setOpen(!1)), ad && ad.classList.toggle("is-down", ah));
    }),
      a0.on("achieve:open", () => a6.setOpen(!0)),
      Q.onKey("KeyD", () => a6.toggle()),
      a0.on("title:open", () => a4.setOpen(!0)),
      Q.onKey("Escape", () => {
        a4.open
          ? a4.setOpen(!1)
          : a7.open
            ? a7.setOpen(!1)
            : a5.open
              ? a5.setOpen(!1)
              : a6.open && a6.setOpen(!1);
      }),
      a0.on("self:info", ({ id: ah }) => {
        (a6.setOpen(!1),
          a4.setOpen(!1),
          a9.setOpen(!1),
          (aa.length = 0),
          a2.reset(),
          (a2.selfId = ah));
      }),
      a0.on("net:state", ({ state: ah }) => {
        ah === "closed" && (a6.setOpen(!1), a4.setOpen(!1), a9.setOpen(!1), a2.reset());
      }));
  },
});
function le(O, Q, R) {
  let { bus: T } = O;
  oe.store = Q;
  let a0 = (a3, a4) => T.emit("achieve:data", { what: a3, data: a4 }),
    a1 = [],
    a2 = (a3) => {
      a3.title && (R(ot(a3)), a0("toast", a3));
    };
  ((Q.onCatalog = () => {
    for (let a3 of a1.splice(0)) {
      let a4 = Q.achieves.get(a3);
      a4 && a2(a4);
    }
    a0("catalog");
  }),
    (Q.onInfo = () => a0("info")),
    (Q.onDone = (a3) => {
      let a4 = Q.achieves.get(a3.id);
      (t.on || (a4 ? a2(a4) : (a1.push(a3.id), Q.askCatalog())), a0("info"));
    }),
    (Q.onClaim = () => a0("info")),
    (Q.onSelfHead = () => a0("head")),
    (Q.onTitles = () => a0("titles")),
    (Q.onSearch = (a3) => a0("search", a3)),
    (Q.onCompare = (a3) => a0("compare", a3)),
    O.onKey("KeyD", () => T.emit("achieve:open")),
    T.on("self:info", ({ id: a3 }) => {
      ((a1.length = 0), Q.reset(), (Q.selfId = a3), a0("reset"));
    }),
    T.on("net:state", ({ state: a3 }) => {
      a3 === "closed" && (Q.reset(), a0("reset"));
    }));
}
export { tt as a, o as b, S as c, Qt as d, m as e, Vt as f, f as g, ie as h, se as i, oe as j };
