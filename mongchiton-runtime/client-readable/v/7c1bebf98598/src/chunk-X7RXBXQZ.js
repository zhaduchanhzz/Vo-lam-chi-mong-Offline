import { a as e } from "./chunk-ZGMMHQJC.js";
import { d as i } from "./chunk-6R4OMS7L.js";
import { k as l, l as n, x as o } from "./chunk-MBGQJ7I7.js";
import { f as q } from "./chunk-QNC2KIPX.js";
import { i as r, s, u as t } from "./chunk-M2HFZX25.js";
import { s as x, t as D, u as E } from "./chunk-ZJQM76WU.js";
import { x as F } from "./chunk-DUIZS5LM.js";
var Ut = 24,
  Gt = 30;
function K(I) {
  return "res/data/mc/anqi/" + I + ".swf";
}
function V(I) {
  return "res/data/mc/gongjian/gongjian" + I + ".swf";
}
function j(I) {
  return "res/data/mc/dongxiao/" + I + ".swf";
}
function yt(I) {
  return I > 0 ? F("/res/data/ico_jpg/icon_" + I + ".jpg") : "";
}
function Ot(I, N) {
  return F("/res/ui/jianhu/" + (N ? "youjian" : "wujian") + I + ".png");
}
function Dt(I, N) {
  let P = N.get(0);
  if (!P || P.error) return null;
  let R = { version: N.version },
    T = P.live;
  if (T && T.ticks > 1) {
    let a1 = [];
    for (let a2 = 0; a2 < T.ticks; a2++) a1.push(D(I, 0, { tick: a2, version: N.version }));
    return { urls: a1, frameMs: Math.round(1000 / Gt), x: T.x, y: T.y, w: T.w, h: T.h };
  }
  let Y = N.images.filter((a3) => a3.kind === "bitmap" && !a3.error),
    a0 = P.frames || 1;
  return a0 > 1 && !P.partial && Y.length > 1 && a0 % Y.length === 0
    ? {
        urls: Y.map((a3) => D(I, a3.id, R)),
        frameMs: Math.round(((1000 / Ut) * a0) / Y.length),
        x: P.x || 0,
        y: P.y || 0,
        w: P.w,
        h: P.h,
      }
    : { urls: [D(I, 0, R)], frameMs: 0, x: P.x || 0, y: P.y || 0, w: P.w, h: P.h };
}
var O = class {
    constructor(I) {
      ((this.root = document.createElement("div")),
        (this.root.className = "wp-mc " + I),
        (this.img = document.createElement("img")),
        (this.img.alt = ""),
        (this.img.draggable = !1),
        (this.img.className = "hidden"),
        this.root.append(this.img),
        (this.file = ""),
        (this.plan = null),
        (this.index = 0),
        (this.timer = 0),
        (this.playing = !1));
    }
    ["show"](I) {
      I !== this.file &&
        ((this.file = I),
        (this.plan = null),
        (this.index = 0),
        this.img.classList.add("hidden"),
        this.sync(),
        I &&
          E(I)
            .then((N) => {
              if (this.file !== I) return;
              let P = Dt(I, N);
              if (P) {
                ((this.plan = P),
                  (this.img.style.left = P.x + "px"),
                  (this.img.style.top = P.y + "px"),
                  (this.img.src = P.urls[0]));
                for (let R of P.urls.slice(1)) new Image().src = R;
                (this.img.classList.remove("hidden"), this.sync());
              }
            })
            .catch(() => {}));
    }
    ["play"]() {
      ((this.playing = !0), this.sync());
    }
    ["stop"]() {
      ((this.playing = !1), this.sync());
    }
    ["sync"]() {
      let I = this.playing && !!this.plan && this.plan.urls.length > 1;
      I && !this.timer
        ? (this.timer = setInterval(() => this.step(), this.plan.frameMs))
        : !I && this.timer && (clearInterval(this.timer), (this.timer = 0));
    }
    ["step"]() {
      let I = this.plan;
      I && ((this.index = (this.index + 1) % I.urls.length), (this.img.src = I.urls[this.index]));
    }
  },
  A = Object.freeze({ hiddenStone: 9105, advanced: 9298, godTendon: 9393, xiaoStone: 9141 });
function M(I) {
  let N = new Map();
  for (let P of I || []) N.set(P.id, P);
  return N;
}
var Bt = class {
  constructor(I) {
    let N = I || {};
    ((this.props = N.props || {}),
      (this.hidden = N.hidden || []),
      (this.hiddenById = M(this.hidden)),
      (this.hiddenGrades = []));
    for (let P of this.hidden) {
      let R = this.hiddenGrades[this.hiddenGrades.length - 1];
      (!R || R.name !== P.name) && this.hiddenGrades.push(P);
    }
    ((this.bow = N.bow || []),
      (this.bowById = M(this.bow)),
      (this.arrows = M(N.arrows)),
      (this.bowSkills = (N.bowSkills || []).slice().sort((T, Y) => T.id - Y.id)),
      (this.bowSkillById = M(this.bowSkills)),
      (this.dongxiao = N.dongxiao || []),
      (this.xiaoById = M(this.dongxiao)),
      (this.xiaoSkillById = M(N.xiaoSkills)),
      (this.buffById = M(N.buffs)),
      (this.itemById = M(N.items)));
  }
  get ["ready"]() {
    return this.hidden.length > 0 && this.bow.length > 0 && this.dongxiao.length > 0;
  }
  ["itemName"](I) {
    let N = this.itemById.get(I) || this.arrows.get(I);
    if (N) return N.name;
    let P = this.bowSkillById.get(I);
    return P ? P.bookName : "";
  }
  ["itemIcon"](I) {
    let N = this.itemById.get(I) || this.arrows.get(I);
    if (N) return N.icon;
    let P = this.bowSkillById.get(I);
    return P ? P.bookIcon : 0;
  }
  ["hiddenNext"](I) {
    let N = this.hiddenById.get(I);
    return (N && this.hiddenGrades.find((P) => P.grade === N.grade + 1)) || null;
  }
  ["bowSkillsOf"](I) {
    let N = this.bowById.get(I);
    return N ? this.bowSkills.slice(0, N.maxSkill) : [];
  }
};
function At(I, N) {
  return Math.round((I * N) / 10000) + "(" + N / 100 + "% lực tấn công của nhân vật)";
}
function St(I) {
  let N = [],
    P = (R, T, Y = "") => {
      R > 0 && N.push(T + R + Y);
    };
  return (
    P(I.atk, "Tăng tấn công  "),
    P(I.def, "Tăng phòng thủ  "),
    P(I.crit, "Tăng bạo kích    "),
    P(I.hp, "Tăng sinh lực  "),
    P(I.atkSpeed, "Tăng tốc độ tấn công  "),
    P(I.atkScale, "Tăng tấn công tổng thể  ", "%"),
    P(I.defScale, "Tỷ lệ bỏ qua phòng thủ  ", "%"),
    N
  );
}
function It(I) {
  let N = [],
    P = (R, T) => {
      R && N.push(T + R);
    };
  return (
    P(I.atk, "Tăng tấn công                "),
    P(I.def, "Tăng phòng thủ             "),
    P(I.hp, "Tăng sinh lực                 "),
    P(I.mp, "Tăng nội lực                   "),
    P(I.sp, "Tăng thể lực                   "),
    N
  );
}
function dt(I) {
  let N = I % 4;
  return N !== 0 ? N : 4;
}
function h(I, N = "", P = "") {
  let R = document.createElement(I);
  return (N && (R.className = N), P !== "" && (R.textContent = P), R);
}
function g(I, N) {
  I.classList.toggle("hidden", N);
}
function p(I, N, P, R, T) {
  return (
    (I.style.left = N + "px"),
    (I.style.top = P + "px"),
    R !== void 0 && (I.style.width = R + "px"),
    T !== void 0 && (I.style.height = T + "px"),
    I
  );
}
var z = 2;
function a(I, N, P, R, T = "", Y) {
  let a0 = h("div", "wp-t " + R, T);
  return (
    Y !== void 0
      ? p(a0, N + z, P + z, Y - 2 * z)
      : (p(a0, N + z, P + z), a0.classList.add("wp-nowrap")),
    I.append(a0),
    a0
  );
}
function k(I, N) {
  let P = [];
  for (let R of N) {
    let T = Array.isArray(R) ? R[0] : "",
      Y = Array.isArray(R) ? R[1] : R;
    String(Y)
      .split("\x0a")
      .forEach((a0, a1) => {
        (a1 > 0 && P.push(document.createElement("br")), a0 !== "" && P.push(h("span", T, a0)));
      });
  }
  I.replaceChildren(...P);
}
function S(I, N, P) {
  let R = h("button", I, N);
  return (
    (R.type = "button"),
    R.addEventListener("click", () => {
      (o(R), R.disabled || P());
    }),
    R
  );
}
function U(I, N, P, R, T) {
  let Y = p(S("wp-btn wp-btn-s", R, T), N, P);
  return (I.append(Y), Y);
}
function y(I, N, P, R, T) {
  let Y = p(S("wp-btn wp-btn2", R, T), N, P);
  return (I.append(Y), Y);
}
function W(I, N, P, R, T, Y) {
  let a0 = p(S("wp-page-btn " + (R ? "wp-next" : "wp-prev"), T, Y), N, P);
  return (I.append(a0), a0);
}
function G(I, N, P, R, T, Y, a0) {
  let a1 = {
      on: !1,
      box: null,
      label: null,
      set(a3) {
        ((a1.on = !!a3), a1.box.classList.toggle("is-on", a1.on));
      },
      setEnabled(a3) {
        a1.box.disabled = !a3;
      },
    },
    a2 = () => {
      (a1.set(!a1.on), a0(a1.on));
    };
  return (
    (a1.box = p(S("wp-check", Y, a2), N, P)),
    (a1.label = a(I, R, T, "wp-c-green wp-click", Y)),
    a1.label.addEventListener("click", () => {
      a1.box.disabled || a2();
    }),
    I.append(a1.box),
    a1
  );
}
function _(I, N, P, R, T, Y = {}) {
  let a0 = p(h("div", "wp-bar"), N, P, R, T),
    a1 = h("div", "wp-bar-fill wp-fill-" + (Y.color || "red")),
    a2 = h("span", "wp-bar-num", "0/0");
  return (
    (a2.style.lineHeight = T + "px"),
    g(a2, Y.number === !1),
    a0.append(a1, a2),
    I.append(a0),
    {
      root: a0,
      set(a3, a4) {
        let a5 = a4 > 0 ? Math.max(0, Math.min(1, a3 / a4)) : 1;
        ((a1.style.width = (a5 * 100).toFixed(2) + "%"),
          (a2.textContent = Y.percent
            ? (a4 > 0 ? Math.floor((a3 / a4) * 100) : 0) + "%"
            : a3 + "/" + a4));
      },
      setColor(a3) {
        a1.className = "wp-bar-fill wp-fill-" + a3;
      },
      showNumber(a3) {
        g(a2, !a3);
      },
    }
  );
}
function B(I, N = {}) {
  let P = h("div", "wp-item"),
    R = document.createElement("img");
  if (
    ((R.alt = ""),
    (R.draggable = !1),
    I > 0 && (R.src = yt(I)),
    P.append(R),
    N.count !== void 0 && P.append(h("span", "wp-item-count", String(N.count))),
    P.classList.toggle("is-gray", !!N.gray),
    N.itemId > 0)
  ) {
    let T = N.itemId;
    i(P, () => ({ id: T, count: N.count > 0 ? N.count : 1 }));
  }
  return P;
}
var _t = class {
    constructor(I) {
      ((this.root = h("div", "wp-tip hidden")), (this.owner = null), I.append(this.root));
    }
    ["attach"](I, N) {
      (I.addEventListener("pointerenter", (P) => {
        let R = N();
        if (!R) return;
        (k(this.root, R), (this.owner = I), e(this.root, () => this.hide()), g(this.root, !1));
        let T = this.root.offsetWidth,
          Y = this.root.offsetHeight,
          a0 = P.clientX + 15,
          a1 = P.clientY + 25;
        (T > 0 && a0 + T > window.innerWidth && (a0 = Math.max(0, P.clientX - T)),
          Y > 0 && a1 + Y > window.innerHeight && (a1 = Math.max(0, P.clientY - Y)),
          p(this.root, a0, a1),
          t(this.root, I.getBoundingClientRect()));
      }),
        I.addEventListener("pointerleave", () => this.hide(I)));
    }
    ["hide"](I) {
      (!I || this.owner === I) && ((this.owner = null), g(this.root, !0));
    }
    ["hideIfDetached"]() {
      this.owner && this.owner.isConnected === !1 && this.hide();
    }
  },
  L = class {
    constructor(I, N, P, R, T, Y = !1) {
      ((this.open = !1),
        (this.onClose = null),
        (this.win = h("div", "wp-win " + N + " hidden")),
        (this.win.style.width = R + "px"),
        (this.win.style.height = T + "px"),
        (this.head = h("div", "wp-head wp-skin")),
        this.head.append(h("span", "wp-head-text", P)),
        this.head.append(S("wp-close", "Đóng", () => this.setOpen(!1))),
        (this.body = h("div", "wp-body wp-skin" + (Y ? " wp-body-btn" : ""))),
        this.win.append(this.head, this.body),
        this.enableDrag(),
        I.append(this.win));
    }
    ["enableDrag"]() {
      let I = null,
        N = this.head;
      (N.addEventListener("pointerdown", (R) => {
        R.button !== 0 ||
          (R.target && R.target.tagName === "BUTTON") ||
          ((I = { x: R.clientX - this.win.offsetLeft, y: R.clientY - this.win.offsetTop }),
          N.setPointerCapture(R.pointerId));
      }),
        N.addEventListener("pointermove", (R) => {
          I && p(this.win, Math.max(0, R.clientX - I.x), Math.max(0, R.clientY - I.y));
        }));
      let P = () => {
        I = null;
      };
      (N.addEventListener("pointerup", P), N.addEventListener("pointercancel", P));
    }
    ["setOpen"](I) {
      if (this.open === I) {
        I && r(this.win);
        return;
      }
      ((this.open = I), g(this.win, !I), I && r(this.win), !I && this.onClose && this.onClose());
    }
  },
  Ct = class {
    constructor(I) {
      ((this.root = I), (this.box = null));
    }
    get ["visible"]() {
      return this.box !== null && this.box.isOpen;
    }
    get ["message"]() {
      return this.visible ? this.box.node.querySelector(".wp-alert-text") : null;
    }
    get ["okButton"]() {
      return this.visible ? this.box.node.querySelectorAll(".wp-alert-btn")[0] : null;
    }
    get ["cancelButton"]() {
      return this.visible ? this.box.node.querySelectorAll(".wp-alert-btn")[1] : null;
    }
    ["ask"](I, N, P = {}) {
      this.answer(!1);
      let R = h("div", "wp-alert-rich");
      (k(R, I),
        (this.box = q({
          root: this.root,
          cls: "wp-alert",
          title: P.title || "",
          text: R,
          buttons: [{ label: P.okLabel || "Đồng ý", run: N }, { label: P.cancelLabel || "Hủy" }],
        })));
    }
    ["answer"](I) {
      let N = this.box;
      ((this.box = null), N && N.answer(I ? 0 : 1));
    }
  },
  me = {
    780: "C.HiddenWeapon",
    781: "S.HiddenWeaponInfo",
    782: "S.HiddenWeaponResult",
    783: "S.HiddenWeaponView",
    784: "C.Bow",
    785: "S.BowInfo",
    786: "S.BowResult",
    787: "S.BowView",
    788: "C.DongXiao",
    789: "S.DongXiaoInfo",
    790: "S.DongXiaoResult",
    791: "S.DongXiaoView",
    794: "S.WeaponBag",
    795: "S.WeaponFeatures",
    792: "S.HiddenWeaponFire",
    793: "S.BowFire",
  };
function xe(I) {
  return {
    have: I.u8() === 1,
    id: I.i32(),
    progress: I.i32(),
    level: I.i32(),
    levelMax: I.i32(),
    luck: I.i32(),
    use: I.u8() === 1,
    attr: I.u8() === 1,
    unsealed: I.u8() === 1,
    nowKf: I.u8() === 1,
    skill: I.i32(),
    needUpgrade: I.u8() === 1,
  };
}
function be(I) {
  return { op: I.u8(), status: I.u8(), next: I.u8(), value: I.i32() };
}
function ve(I) {
  return {
    roleId: I.u32(),
    name: I.str(),
    id: I.i32(),
    progress: I.i32(),
    level: I.i32(),
    levelMax: I.i32(),
    use: I.u8() === 1,
    attr: I.u8() === 1,
    unsealed: I.u8() === 1,
    atk: I.i32(),
  };
}
function Nt(I) {
  let N = [];
  for (let P = I.u8(); P > 0 && !I.bad; P--) N.push(I.i32());
  return N;
}
function Et(I) {
  return [
    { item: I.i32(), count: I.i32() },
    { item: I.i32(), count: I.i32() },
  ];
}
function Te(I) {
  let N = {
    id: I.i32(),
    use: I.u8() === 1,
    visible: I.u8() === 1,
    lucky: I.i32(),
    books: [],
    slots: [],
  };
  return ((N.books = Nt(I)), (N.slots = Et(I)), N);
}
function ke(I) {
  return { op: I.u8(), status: I.u8(), value: I.i32() };
}
function ye(I) {
  let N = { roleId: I.u32(), name: I.str(), id: I.i32(), use: I.u8() === 1, books: [], slots: [] };
  return ((N.books = Nt(I)), (N.slots = Et(I)), N);
}
function Oe(I) {
  return {
    id: I.u8(),
    progress: I.i32(),
    luck: I.i32(),
    use: I.u8() === 1,
    visible: I.u8() === 1,
    state: I.u8(),
    next: I.u8(),
  };
}
function Be(I) {
  return { roleId: I.u32(), name: I.str(), id: I.u8(), progress: I.i32(), use: I.u8() === 1 };
}
function Ae(I) {
  let N = { level: I.i32(), owner: I.u32(), targets: [] };
  for (let P = I.u8(); P > 0 && !I.bad; P--) N.targets.push(I.u32());
  return N;
}
function Se(I) {
  let N = { kind: I.u8(), skill: I.i32(), owner: I.u32(), x: 0, y: 0, target: 0 };
  return (N.kind === 3 ? (N.target = I.u32()) : ((N.x = I.i16()), (N.y = I.i16())), N);
}
function Ie(I) {
  return { anqi: I.u8() === 1, bow: I.u8() === 1, xiao: I.u8() === 1 };
}
function _e(I) {
  let N = new Map();
  for (let P = I.u8(); P > 0 && !I.bad; P--) {
    let R = I.i32();
    N.set(R, I.i32());
  }
  return N;
}
var $t = 500,
  Ft = Object.freeze({
    trainTitle: "Tăng tốc tu luyện",
    trainLabels: "Tên: \nCấp: \nĐộ luyện: ",
    trainHint: "Tăng 50 điểm độ luyện, tiêu hao 1 Đá Ám Khí",
    train: "Tăng tốc",
    useAll: "Dùng tất cả",
    cancel: "Hủy",
    useAllAsk: "Bạn muốn dùng hết Đá Tăng Tốc trong túi không?",
    notice: "Chú ý",
    gradeUnit: "Cấp",
    upTitle: "Nâng cấp",
    name: "Tên:",
    grade: "Cấp:",
    level: "Cấp: ",
    full: "Đã nâng cấp",
    failHint:
      "Nếu nâng cấp thất bại sẽ tăng điểm may mắn, giúp tăng\ntỷ lệ thành công cho lần nâng cấp sau.",
    costTitle: "Lần này tiêu hao:",
    costLabels: "Đồng: \nC.Khí: \nV.Phẩm: ",
    rateTitle: "Tỷ lệ thành công lần này: ",
    luckTitle: "Điểm may mắn: ",
    after: "Sau khi nâng cấp nhận được:",
    start: "Nâng cấp",
    auto: "Tự động",
    stop: "Dừng",
    autoOk: "Mở tự nâng cấp",
    autoOn: "Đã bắt đầu tự động",
    autoOff: "Đã đừng tự động",
    autoOffRight: "Đã ngừng tự động thăng cấp!",
    upOk: "Thăng cấp Ám Khí thành công",
    autoAsk: "Bạn muốn tự động dùng Bia Ám Khí trong túi để thăng cấp Ám Khí?",
    autoRules:
      "\nHệ thống sẽ dừng quá trình tự động thăng cấp trong những trường hợp sau: \n1. Đạo cụ thăng cấp còn trong Túi đã dùng hết\n2. Đồng dùng để thăng cấp t",
    luckKept: "Điểm may mắn tích lũy lần này: $0 điểm",
  }),
  u = Ft;
function Lt(I) {
  let N = I.store.hidden;
  return (N && N.have && I.data.hiddenById.get(N.id)) || null;
}
var tt = class {
    constructor(I) {
      ((this.env = I), (this.panel = new L(I.ui, "wp-anqi-train", u.trainTitle, 320, 170, !0)));
      let N = this.panel.body;
      (N.append(p(h("div", "wp-art wp-anqi-tisu-bg"), 10, 2)),
        a(N, 90, 11, "wp-c-blue20 wp-lead-6", u.trainLabels),
        (this.values = a(N, 152, 8, "wp-lead-7")),
        (this.itemHost = p(h("div", "wp-item-host"), 32, 32)),
        N.append(this.itemHost),
        a(N, 82, 76, "wp-c-green", u.trainHint),
        y(N, 32, 105, u.train, () => {
          (I.store.hiddenTrain(1), this.panel.setOpen(!1));
        }),
        y(N, 140, 105, u.useAll, () => {
          I.confirm.ask(
            [u.useAllAsk],
            () => {
              (I.store.hiddenTrain(2), this.panel.setOpen(!1));
            },
            { title: u.notice },
          );
        }),
        y(N, 245, 105, u.cancel, () => this.panel.setOpen(!1)));
    }
    ["show"]() {
      (this.panel.setOpen(!0), this.render());
    }
    ["render"]() {
      if (!this.panel.open) return;
      let I = Lt(this.env);
      if (!I) {
        this.panel.setOpen(!1);
        return;
      }
      let { store: N, data: P } = this.env,
        R = N.hidden;
      k(this.values, [I.name, "\x0a", I.grade + u.gradeUnit, "\x0a", R.level + "/" + R.levelMax]);
      let T = N.count(A.hiddenStone);
      this.itemHost.replaceChildren(
        B(P.itemIcon(A.hiddenStone), { count: T, gray: T <= 0, itemId: A.hiddenStone }),
      );
    }
  },
  et = class {
    constructor(I) {
      ((this.env = I),
        (this.auto = !1),
        (this.timer = 0),
        (this.panel = new L(I.ui, "wp-anqi-up", u.upTitle, 450, 365, !0)),
        (this.panel.onClose = () => this.closed()));
      let N = this.panel.body;
      (N.append(p(h("div", "wp-art wp-anqi-tupo-bg"), 10, 2)),
        (this.mcNow = new O("")),
        (this.mcNext = new O("")),
        N.append(p(this.mcNow.root, 17, 13), p(this.mcNext.root, 17, 156)),
        N.append(
          p(h("div", "wp-art wp-anqi-kuang"), 14, 7),
          p(h("div", "wp-art wp-anqi-kuang"), 14, 150),
        ),
        N.append(p(h("div", "wp-art wp-anqi-arrow"), 65, 127)),
        a(N, 153, 15, "wp-c-blue20", u.name),
        (this.name = a(N, 206, 13, "wp-center", "", 90)),
        a(N, 331, 15, "wp-c-blue20", u.grade),
        (this.grade = a(N, 362, 13, "wp-center", "", 65)),
        a(N, 153, 37, "wp-c-blue20", u.level),
        (this.levelBar = _(N, 230, 40, 95, 12, { number: !1 })),
        a(N, 227, 37, "wp-center", u.full, 95),
        a(N, 153, 65, "wp-c-orange", u.failHint, 290),
        a(N, 153, 150, "wp-c-orange", u.costTitle),
        a(N, 153, 167, "wp-lead-4", u.costLabels),
        (this.costs = a(N, 195, 167, "wp-lead-4")),
        a(N, 305, 150, "wp-c-orange", u.rateTitle),
        (this.rateBar = _(N, 311, 174, 113, 5, { percent: !0 })),
        a(N, 305, 198, "wp-c-orange", u.luckTitle),
        (this.luckBar = _(N, 311, 222, 113, 5)),
        a(N, 153, 242, "wp-c-green", u.after),
        a(N, 153, 264, "wp-c-green", u.name),
        (this.nextName = a(N, 207, 262, "wp-center", "", 90)),
        a(N, 331, 264, "wp-c-green", u.grade),
        (this.nextGrade = a(N, 350, 262, "wp-center", "", 61)),
        (this.startBtn = y(N, 130, 298, u.start, () => {
          (this.stopAuto(), I.store.hiddenUpgrade());
        })),
        (this.autoBtn = y(N, 225, 298, u.auto, () => this.toggleAuto())));
    }
    ["show"]() {
      (this.panel.setOpen(!0), this.mcNow.play(), this.mcNext.play(), this.render());
    }
    ["closed"]() {
      (this.stopAuto(), this.mcNow.stop(), this.mcNext.stop());
      let I = this.env.store.hidden;
      I && I.needUpgrade && I.luck > 0 && this.env.notice(u.luckKept.replace("$0", String(I.luck)));
    }
    ["render"]() {
      if (!this.panel.open) return;
      let { store: I, data: N } = this.env,
        P = I.hidden,
        R = Lt(this.env),
        T = R ? N.hiddenNext(R.id) : null;
      if (!R || !T || !P.needUpgrade) {
        this.panel.setOpen(!1);
        return;
      }
      ((this.name.textContent = R.name),
        (this.grade.textContent = String(R.grade)),
        this.levelBar.set(P.progress, R.mastery));
      let Y = I.count(R.upGoodsId) + I.count(A.advanced),
        a0 = (a2) => (a2 ? "wp-c-green" : "wp-c-red");
      (k(this.costs, [
        [a0(I.attr.copper >= R.upCopper), String(R.upCopper)],
        "\x0a",
        [a0(I.zhenqi < 0 || I.zhenqi >= R.upZhenqi), String(R.upZhenqi)],
        "\x0a",
        [a0(Y >= R.upGoodsCount), N.itemName(R.upGoodsId) + "×" + R.upGoodsCount],
      ]),
        this.rateBar.set(R.upRate, 10000));
      let a1 = R.upMaxCnt * 5;
      (this.luckBar.set(Math.min(P.luck, a1), a1),
        (this.nextName.textContent = T.name),
        (this.nextGrade.textContent = String(T.grade)),
        this.mcNow.show(K(R.grade)),
        this.mcNext.show(K(T.grade)));
    }
    ["toggleAuto"]() {
      if (this.auto) {
        this.stopAuto();
        return;
      }
      this.env.confirm.ask(
        [
          ["wp-c-red", u.autoAsk],
          ["wp-c-blue", u.autoRules],
        ],
        () => {
          this.panel.open &&
            ((this.auto = !0),
            (this.autoBtn.textContent = u.stop),
            this.env.notice(u.autoOn),
            this.env.store.hiddenUpgrade());
        },
        { okLabel: u.autoOk },
      );
    }
    ["stopAuto"](I = !1) {
      (clearTimeout(this.timer),
        (this.timer = 0),
        this.auto &&
          ((this.auto = !1),
          (this.autoBtn.textContent = u.auto),
          I || (this.env.notice(u.autoOff, 22), this.env.notice(u.autoOffRight, 5))));
    }
    ["onResult"](I) {
      if (I.op === 4) {
        if (I.status === 1) {
          (this.env.notice(u.upOk), this.stopAuto(!0));
          return;
        }
        this.auto &&
          (I.next === 2 && this.panel.open
            ? (clearTimeout(this.timer),
              (this.timer = setTimeout(() => {
                ((this.timer = 0), this.auto && this.panel.open && this.env.store.hiddenUpgrade());
              }, $t)))
            : this.stopAuto());
      }
    }
  },
  Xt = Object.freeze({
    intro0: "Ám khí sẽ tự động thi triển.",
    intro1: " Mỗi lần phát ra ám khí, độ luyện sẽ tăng 1 điểm.",
    intro2: " Khi độ luyện đầy cần phải nâng lên cảnh giới cao hơn.",
    topLabels: "Ám khí hiện tại: \nTiến độ luyện:\nCấp luyện:\nTỷ lệ phát ra:",
    none: "Chưa có ám khí",
    levelUnit: " (cấp)",
    use: "Sử dụng ám khí",
    prev: "Trước",
    next: "Sau",
    bottomLabels:
      "Tên:\nTiến độ: \nCấp luyện:\nCách nhận:\nSức tấn công:\nCự ly:\nTỷ lệ phát ra:\nĐặc thù:",
    grade: "Cấp:",
    gradeUnit: "cấp",
    targets: "Số mục tiêu:",
    tile: "ô",
    quest: "Nhiệm vụ tại NPC [Trưởng Lão].",
    train: "Tăng tốc",
    upgrade: "Nâng cấp",
    untrained: "Chưa luyện",
    full: "Đã nâng cấp",
    done: "Đạt",
    attrOk: "Ám khí đã kích hoạt thành công thuộc tính tấn công ẩn +1000",
    grant: "Thử nghiệm",
  }),
  m = Xt,
  nt = class {
    constructor(I) {
      ((this.env = I),
        (this.active = !1),
        (this.shown = -1),
        (this.lastGrade = 0),
        (this.root = h("div", "wp-page wp-anqi hidden")));
      let N = this.root;
      ((this.mc = new O("")),
        N.append(p(this.mc.root, 16, 186), p(h("div", "wp-art wp-anqi-kuang"), 13, 180)),
        k(a(N, 11, 10, "wp-c-blue20 wp-lead-4", "", 180), [
          m.intro0,
          ["wp-c-green", m.intro1],
          ["wp-c-red", m.intro2],
        ]),
        a(N, 197, 12, "wp-c-orange wp-lead-8", m.topLabels),
        (this.topValues = a(N, 307, 11, "wp-center wp-lead-8", "", 88)),
        (this.topProgress = a(N, 307, 36, "wp-center", "", 88)),
        (this.useCheck = G(N, 205, 106, 230, 108, m.use, (P) => I.store.hiddenUse(P))),
        (this.prev = W(N, 204, 135, !1, m.prev, () => this.turn(-1))),
        (this.pageText = p(h("div", "wp-page-num"), 225, 135, 34, 16)),
        N.append(this.pageText),
        (this.next = W(N, 262, 135, !0, m.next, () => this.turn(1))),
        (this.grantBtn = U(N, 330, 133, m.grant, () => I.store.hiddenGrant())),
        g(this.grantBtn, !0),
        a(N, 145, 172, "wp-c-blue wp-lead-6h", m.bottomLabels),
        (this.info = a(N, 213, 170, "wp-lead-7h")),
        (this.info2 = a(N, 213, 260, "wp-lead-5")),
        (this.progress = a(N, 213, 193, "")),
        a(N, 316, 172, "wp-c-blue", m.grade),
        (this.gradeText = a(N, 342, 170, "")),
        (this.targetLabel = a(N, 260, 292, "wp-c-blue", m.targets)),
        (this.targetText = a(N, 342, 292, "")),
        (this.special = a(N, 213, 320, "")),
        (this.slots = p(h("div", "wp-slots"), 214, 322)),
        N.append(this.slots),
        (this.bar = _(N, 223, 221, 93, 12)),
        (this.barText = a(N, 223, 218, "wp-center", "", 93)),
        (this.trainBtn = U(N, 341, 194, m.train, () => this.train.show())),
        (this.upBtn = U(N, 341, 218, m.upgrade, () => this.upgrade.show())),
        (this.train = new tt(I)),
        (this.upgrade = new et(I)));
    }
    ["setActive"](I) {
      this.active !== I &&
        ((this.active = I),
        g(this.root, !I),
        I
          ? ((this.shown = -1), this.mc.play(), this.env.store.requestHidden(), this.render())
          : (this.mc.stop(), this.train.panel.setOpen(!1), this.upgrade.panel.setOpen(!1)));
    }
    ["turn"](I) {
      let N = this.env.data.hiddenGrades.length;
      ((this.shown = Math.max(0, Math.min(N - 1, this.shown + I))), this.render());
    }
    ["onStore"](I, N) {
      if ((I === "reset" && ((this.lastGrade = 0), (this.shown = -1)), I === "hiddenResult")) {
        (N.op === 5 && N.status === 1 && this.env.notice(m.attrOk), this.upgrade.onResult(N));
        return;
      }
      if (I === "hidden") {
        let P = N.have ? this.env.data.hiddenById.get(N.id) : null;
        P && this.lastGrade !== P.grade && ((this.lastGrade = P.grade), (this.shown = -1));
      }
      ((I === "hidden" || I === "bag" || I === "attr" || I === "reset") && this.render(),
        I === "reset" && ((this.lastGrade = 0), (this.shown = -1)));
    }
    ["render"]() {
      let { store: I, data: N } = this.env;
      if (!this.active || !N.ready) return;
      let P = I.hidden,
        R = !!(P && P.have),
        T = (R && N.hiddenById.get(P.id)) || null,
        Y = N.hiddenGrades;
      ((this.shown < 0 || this.shown >= Y.length) && (this.shown = T ? T.grade - 1 : 0),
        T
          ? (k(this.topValues, [
              ["wp-c-green", T.name],
              "\x0a\x0a",
              Math.min(P.level, P.levelMax) + "/" + P.levelMax + m.levelUnit,
              "\x0a",
              T.tribLv / 100 + "%",
            ]),
            (this.topProgress.textContent = P.progress + "/" + T.mastery))
          : (k(this.topValues, [m.none]), (this.topProgress.textContent = "")));
      let a0 = !!this.env.readOnly;
      (this.useCheck.set(R && P.use),
        this.useCheck.setEnabled(R && !a0),
        g(this.grantBtn, R || !this.env.gm || a0));
      let a1 = Y[this.shown],
        a2;
      if (
        (T && a1.grade === T.grade
          ? ((a1 = T), (a2 = [P.progress, T.mastery, P.level, P.levelMax, !0]))
          : T && T.grade > a1.grade
            ? (a2 = [a1.mastery, a1.mastery, 2, 1, !0])
            : (a2 = [0, a1.mastery, 0, 0, !1]),
        (this.pageText.textContent = this.shown + 1 + "/" + Y.length),
        (this.prev.disabled = !R || a0 || this.shown === 0),
        (this.next.disabled = !R || a0 || this.shown === Y.length - 1),
        this.mc.show(K(this.shown + 1)),
        R)
      )
        (k(this.info, [a1.name, "\n\n\n", ["wp-c-green", a1.method]]),
          k(this.info2, [
            At(I.attr.atk, a1.coef),
            "\x0a",
            a1.attackDis + m.tile,
            "\x0a",
            a1.tribLv / 100 + "%",
          ]),
          (this.progress.textContent = a2[0] + "/" + a2[1]),
          (this.gradeText.textContent = a1.grade + m.gradeUnit),
          (this.targetText.textContent = String(a1.attackTargets)),
          (this.special.textContent = a1.spcialDesc || ""));
      else {
        k(this.info, ["\n\n\n", ["wp-c-green", m.quest]]);
        for (let a3 of [this.info2, this.progress, this.gradeText, this.targetText, this.special])
          a3.textContent = "";
      }
      (this.renderSlots(R ? a1.buffs : []),
        this.renderLevel(R, a2),
        this.train.render(),
        this.upgrade.render(),
        this.env.tip.hideIfDetached());
    }
    ["renderLevel"](I, N) {
      let [P, R, T, Y, a0] = N;
      (g(this.bar.root, !I),
        (this.trainBtn.textContent = m.train),
        (this.upBtn.textContent = m.upgrade),
        (this.trainBtn.disabled = !(P < R)),
        (this.upBtn.disabled = !0),
        (this.barText.textContent = ""),
        this.bar.setColor("red"),
        this.bar.showNumber(!0),
        T < Y
          ? this.bar.set(T, Y)
          : T === Y
            ? (this.bar.set(T, Y),
              P === R &&
                (this.bar.showNumber(!1),
                (this.barText.textContent = m.full),
                (this.upBtn.disabled = T >= this.env.data.hidden.length)))
            : (this.bar.setColor("green"),
              this.bar.showNumber(!1),
              this.bar.set(Y, Y),
              (this.barText.textContent = m.done)),
        (!I || !a0) &&
          ((this.trainBtn.disabled = !0),
          (this.upBtn.disabled = !0),
          (this.trainBtn.textContent = m.untrained),
          (this.upBtn.textContent = m.untrained)),
        g(this.trainBtn, !!this.env.readOnly),
        g(this.upBtn, !!this.env.readOnly));
    }
    ["renderSlots"](I) {
      let N = [];
      (I.forEach((P, R) => {
        let T = this.env.data.buffById.get(P),
          Y = p(h("div", "wp-slot"), 40 * R, 0),
          a0 = B(T ? T.icon : 0);
        Y.append(a0);
        let a1 = this.env.skills ? this.env.skills() : null;
        (a1 && a1.bindTip
          ? a1.bindTip(Y, () => ({ skill: { id: P, isLearn: 1, isAnqiSkill: 1 } }))
          : T && this.env.tip.attach(Y, () => [["wp-c-orange", T.name], "\x0a", T.des]),
          N.push(Y));
      }),
        this.slots.replaceChildren(...N));
    }
  },
  Vt = 500,
  jt = 7,
  zt = Object.freeze({
    title: "Thăng cấp cung tiễn",
    current: "Cung hiện tại: ",
    next: "Thăng cấp thành: ",
    material: "Nâng cấp nguyên liệu",
    labels: "Điểm may mắn: \nTích lũy may mắn:\nĐồng: \nNguyên liệu: ",
    rateLabel: "\nTỷ lệ thành công: ",
    sure: "May mắn đạt 2500 sẽ thành công",
    noAdvanced: "Không được dùng N.liệu cao cấp khi tăng cấp",
    start: "Thăng cấp",
    auto: "Tự thăng cấp",
    stop: "Dừng",
    god: "Cần LTC Thần Kỳ",
    note0:
      "Mỗi lần thăng cấp có tỷ lệ tăng điểm may mắn\nMay mắn càng cao tỷ lệ thành công thăng cấp lần sau sẽ cao\n",
    note1: "Điểm chúc phúc được giữ qua ngày",
    autoAsk: "Muốn tự động dùng Long Thú Cân trong túi ghép thành cung cao cấp không?",
    autoRules:
      "\nHệ thống sẽ tự động dừng khi: \n1. Đạo cụ thăng cấp trong túi đã dùng hết\n2. Số đồng trong túi không đủ\n3. Cấp cung ghép thành công cao hơn",
    autoOk: "Bắt đầu tự động nâng cấp",
    autoOn: "Đã bắt đầu tự động",
    autoOff: "Đã đừng tự động",
    autoOffRight: "Đã ngừng tự động thăng cấp!",
    upOk: "Thăng cấp cung tiễn thành công!",
    godAsk:
      "Long Thú Cân Thần Kỳ: Có thể thay Long Thú Cân chế tạo Cung miễn phí 1 lần, có cơ hội chế tạo thành công.\nChỉ có Long Thú Cân không khóa không giới hạn thời gian mới đổi được Long Thú Cân Thần Kỳ, không giới hạn số lần đổi",
  }),
  b = zt,
  it = "ui.char.archery.movie",
  st = class {
    constructor(I) {
      ((this.env = I),
        (this.auto = !1),
        (this.timer = 0),
        (this.godAsked = !1),
        (this.panel = new L(I.ui, "wp-bow-up", b.title, 427, 436, !1)),
        (this.panel.onClose = () => this.closed()));
      let N = this.panel.body;
      (N.append(p(h("div", "wp-art wp-bow-up-bg"), 10, 2)),
        (this.mcNow = new O("")),
        (this.mcNext = new O("")),
        N.append(p(this.mcNow.root, 45, 21), p(this.mcNext.root, 252, 21)),
        N.append(
          p(h("div", "wp-art wp-bow-slot"), 43, 14),
          p(h("div", "wp-art wp-bow-slot"), 250, 14),
        ),
        a(N, 40, 194, "wp-c-sky", b.current),
        (this.name = a(N, 118, 192, "")),
        a(N, 226, 194, "wp-c-sky", b.next),
        (this.nextName = a(N, 316, 192, "")),
        a(N, 57, 212, "wp-c-yellow", b.material),
        (this.itemHost = p(h("div", "wp-item-host"), 65, 239)),
        N.append(this.itemHost),
        (this.labels = a(N, 115, 228, "wp-c-yellow wp-lead-1", "")),
        (this.values = a(N, 223, 228, "wp-lead-1", "")),
        (this.luck = p(h("div", "wp-art wp-bow-luck"), 196, 224)),
        N.append(this.luck),
        (this.sure = a(N, 65, 295, "wp-c-yellow", b.sure)),
        (this.noAdvanced = a(N, 65, 311, "wp-c-yellow", b.noAdvanced)),
        (this.startBtn = y(N, 318, 223, b.start, () => {
          (this.stopAuto(), this.send(0));
        })),
        (this.autoBtn = y(N, 318, 253, b.auto, () => this.toggleAuto())),
        (this.godBtn = y(N, 300, 301, b.god, () => this.useGod())),
        N.append(p(h("div", "wp-art wp-exclamation"), 30, 342)),
        k(a(N, 80, 327, ""), [
          ["wp-c-green", b.note0],
          ["wp-c-red", b.note1],
        ]),
        (this.lastGain = 0));
    }
    ["show"]() {
      ((this.lastGain = 0),
        this.panel.setOpen(!0),
        this.mcNow.play(),
        this.mcNext.play(),
        this.env.store.requestBow(),
        this.render());
    }
    ["closed"]() {
      (this.stopAuto(),
        n(this.luck, { file: x.UI, name: it, frame: 1 }),
        this.mcNow.stop(),
        this.mcNext.stop());
    }
    ["send"](I) {
      (l(this.luck, x.UI, it), this.env.store.bowUpgrade(I));
    }
    ["render"]() {
      if (!this.panel.open) return;
      let { store: I, data: N } = this.env,
        P = I.bow,
        R = P ? N.bowById.get(P.id) : null,
        T = R ? N.bowById.get(R.id + 1) : null;
      if (!R || !T) {
        this.panel.setOpen(!1);
        return;
      }
      ((this.name.textContent = R.name),
        (this.nextName.textContent = T.name),
        this.mcNow.show(V(R.id)),
        this.mcNext.show(V(T.id)));
      let Y = R.id >= jt,
        a0 = I.count(R.goodsId) + (Y ? 0 : I.count(A.advanced)) >= R.goodsCount;
      this.itemHost.replaceChildren(
        B(N.itemIcon(R.goodsId), { count: I.count(R.goodsId), gray: !a0, itemId: R.goodsId }),
      );
      let a1 = (a3) => (a3 ? "wp-c-green" : "wp-c-red");
      this.labels.textContent = b.labels + (Y ? "" : b.rateLabel);
      let a2 = [
        "\x0a",
        ["wp-c-yellow", String(P.lucky)],
        "\x0a",
        [a1(I.attr.copper >= R.copper), String(R.copper)],
        "\x0a",
        [a1(a0), (N.itemName(R.goodsId) || R.goodsName) + "×" + R.goodsCount],
      ];
      (Y || a2.push("\x0a", ["wp-c-orange", Math.floor(R.rate / 100) + "%"]),
        k(this.values, a2),
        g(this.sure, !Y),
        g(this.noAdvanced, !Y),
        (this.startBtn.disabled = this.auto));
    }
    ["toggleAuto"]() {
      if (this.auto) {
        this.stopAuto();
        return;
      }
      this.env.confirm.ask(
        [
          ["wp-c-red", b.autoAsk],
          ["wp-c-blue", b.autoRules],
        ],
        () => {
          this.panel.open &&
            ((this.auto = !0),
            (this.autoBtn.textContent = b.stop),
            (this.startBtn.disabled = !0),
            this.env.notice(b.autoOn),
            this.send(0));
        },
        { okLabel: b.autoOk },
      );
    }
    ["stopAuto"](I = !1) {
      (clearTimeout(this.timer),
        (this.timer = 0),
        this.auto &&
          ((this.auto = !1),
          (this.autoBtn.textContent = b.auto),
          (this.startBtn.disabled = !1),
          I || (this.env.notice(b.autoOff, 22), this.env.notice(b.autoOffRight, 5))));
    }
    ["useGod"]() {
      if ((this.stopAuto(), this.godAsked)) {
        this.send(2);
        return;
      }
      this.env.confirm.ask([b.godAsk], () => {
        ((this.godAsked = !0), this.send(2));
      });
    }
    ["floatGain"](I) {
      let N = a(this.panel.body, 196, 234, "wp-c-yellow wp-bow-luck-gain", "+" + I, 80);
      N.addEventListener("animationend", () => N.remove());
    }
    ["onResult"](I) {
      I.op === 2 &&
        ((this.lastGain = I.status === 0 ? I.value : 0),
        I.status === 1 && (this.env.notice(b.upOk), this.stopAuto(!0)),
        this.lastGain > 0
          ? (n(this.luck, { file: x.UI, name: it, frame: Math.min(10, this.lastGain) }),
            this.floatGain(this.lastGain))
          : n(this.luck, { file: x.UI, name: it, frame: 1 }),
        this.auto &&
          (I.status === 0 && this.panel.open
            ? (clearTimeout(this.timer),
              (this.timer = setTimeout(() => {
                ((this.timer = 0), this.auto && this.panel.open && this.send(0));
              }, Vt)))
            : this.stopAuto()),
        this.render());
    }
  },
  Qt = Object.freeze({
    name: "Tên",
    step: "Cấp: ",
    stepUnit: "Cấp",
    bonus: "Sử dụng tăng T.tính nhân vật",
    history: "Xuất xứ",
    arrows: "Tiễn",
    show: "Hiển thị  ngoài",
    use: "Sử dụng cung",
    upgrade: "Nâng cấp",
    skills: "Tiễn thuật ($0/$1)",
    prev: "Trước",
    next: "Sau",
    tip0: "Sau khi nhận cung, không những thuộc tính được cộng thêm, đồng thời tự động phát huy tiễn thuật; ",
    tip1: "Khi chưa có tên, tiễn thuật sẽ phát huy theo xác suất mặc định, đồng thời tiêu hao lượng NL nhất định; ",
    tip2: "Khi đã có tên, tiễn thuật tương ứng sẽ được tăng vô số, ",
    tip3: "Đồng thời không tiêu hao lượng NL bất kỳ",
    tip4: "Sau khi nhận được tên, mở túi kéo vào cung.",
    notArrow: "Vật phẩm này không phải cung tiễn",
    noBook: "Không thể học bí kíp tiễn thuật",
    noArrow: "Vật phẩm không tồn tại.",
    learn0:
      "Muốn kích hoạt Tiễn Thuật $3 trên cung hiện tại không?\nCung của bạn chưa đạt cấp cao nhất",
    learn1:
      "\nSau khi học Tiễn Thuật của Cung cấp thấp, không thể dùng khi nâng lên Cung cấp cao\nSau khi nâng cấp thành Cung cao cấp, Tiễn Thuật cần được kích hoạt lại",
    learn2:
      "\n\nHãy ghép lên cung cấp cao trước rồi mới sử dụng 《Bí kíp Tiễn Thuật》 để kích hoạt khả năng đặc biệt của cung\nNhư vậy sẽ giúp bạn tiết kiệm 《Bí kíp Tiễn Thuật》",
    learnOk: "Bắt đầu học",
    learnLater: "Khoan học",
    grant: "Thử nghiệm",
  }),
  w = Qt,
  ot = class {
    constructor(I) {
      ((this.env = I),
        (this.active = !1),
        (this.page = 0),
        (this.lastId = -1),
        (this.picking = 0),
        (this.root = h("div", "wp-page wp-bow hidden")));
      let N = this.root;
      ((this.mc = new O("")),
        N.append(p(this.mc.root, 22, 12), p(h("div", "wp-art wp-bow-slot"), 21, 7)),
        (this.stamp = p(h("div", "wp-art wp-bow-stamp hidden"), 30, 30)),
        N.append(this.stamp),
        (this.showCheck = G(N, 55, 155, 72, 157, w.show, (a0) => I.store.show(a0 ? 1 : 0))));
      let P = a(N, 15, 180, "wp-c-orange", w.arrows);
      (I.tip.attach(P, () => [
        ["wp-c-orange", w.tip0],
        "\x0a",
        ["wp-c-green", w.tip1],
        "\x0a",
        ["wp-c-purple", w.tip2],
        "\x0a",
        ["wp-c-purple", w.tip3],
        "\x0a",
        ["wp-c-sky", w.tip4],
      ]),
        (this.quiver = document.createElement("img")),
        (this.quiver.alt = ""),
        (this.quiver.draggable = !1),
        (this.quiver.className = "wp-quiver"),
        N.append(this.quiver),
        (this.arrowBox = p(h("div", "wp-arrow-box"), 122, 193, 39, 78)),
        (this.arrowSlots = [1, 2].map((a0) => {
          let a1 = p(
            S("wp-arrow-slot", "", () => this.clickArrow(a0)),
            0,
            (a0 - 1) * 40,
          );
          return (
            a1.addEventListener("dragover", (a2) => {
              this.draggedItem() !== 0 && a2.preventDefault();
            }),
            a1.addEventListener("drop", (a2) => {
              (a2.preventDefault(), this.dropArrow(a0));
            }),
            this.bindArrowTip(a1),
            this.arrowBox.append(a1),
            a1
          );
        })),
        N.append(this.arrowBox),
        (this.picker = p(h("div", "wp-picker hidden"), 163, 193)),
        N.append(this.picker),
        (this.prev = W(N, 19, 280, !1, w.prev, () => this.turn(-1))),
        (this.pageText = p(h("div", "wp-page-num"), 40, 280, 34, 16)),
        N.append(this.pageText),
        (this.next = W(N, 77, 280, !0, w.next, () => this.turn(1))),
        (this.upBtn = y(N, 100, 277, w.upgrade, () => {
          this.env.readOnly || this.upgrade.show();
        })));
      let R = p(h("div", "wp-bow-list"), 185, 25, 184),
        T = h("div", "wp-bow-row");
      (T.append(h("span", "wp-c-orange wp-bow-key", w.name)),
        (this.nameText = h("span", "", "")),
        T.append(this.nameText));
      let Y = h("div", "wp-bow-row");
      (Y.append(h("span", "wp-c-orange wp-bow-key", w.step)),
        (this.stepText = h("span", "", "")),
        Y.append(this.stepText),
        (this.attrText = h("div", "wp-c-orange wp-bow-attrs")),
        (this.historyText = h("div", "wp-bow-history")),
        R.append(
          T,
          Y,
          h("div", "wp-c-blue50 wp-bow-row", w.bonus),
          this.attrText,
          h("div", "wp-c-orange wp-bow-row wp-bow-history-title", w.history),
          this.historyText,
        ),
        N.append(R),
        (this.useCheck = G(N, 226, 284, 245, 285, w.use, (a0) => I.store.bowUse(a0))),
        (this.grantBtn = U(N, 320, 255, w.grant, () => I.store.bowGrant())),
        g(this.grantBtn, !0),
        (this.skillLabel = a(N, 5, 305, "wp-c-orange", "")),
        (this.skills = p(h("div", "wp-slots"), 39, 324)),
        N.append(this.skills),
        (this.upgrade = new st(I)));
    }
    ["setActive"](I) {
      this.active !== I &&
        ((this.active = I),
        g(this.root, !I),
        I
          ? ((this.page = 0), this.mc.play(), this.env.store.requestBow(), this.render())
          : (this.mc.stop(), this.closePicker(), this.upgrade.panel.setOpen(!1)));
    }
    ["turn"](I) {
      if (this.env.readOnly) return;
      let N = this.env.data.bow.length;
      ((this.page = Math.max(1, Math.min(N, this.page + I))), this.closePicker(), this.render());
    }
    ["onStore"](I, N) {
      if ((I === "reset" && (this.lastId = -1), I === "bowResult")) {
        this.upgrade.onResult(N);
        return;
      }
      (I === "bow" && N.id !== this.lastId && ((this.lastId = N.id), (this.page = 0)),
        (I === "bow" || I === "bag" || I === "attr" || I === "reset") && this.render(),
        I === "reset" && ((this.lastId = -1), (this.page = 0)));
    }
    ["render"]() {
      let { store: I, data: N } = this.env;
      if (!this.active || !N.ready) return;
      let R = I.bow,
        T = R ? R.id : 0,
        Y = N.bow.length;
      (this.page < 1 || this.page > Y) && (this.page = T > 0 ? T : 1);
      let a0 = this.page,
        a1 = N.bowById.get(a0),
        a2 = T > 0 && a0 === T;
      this.mc.show(V(a0));
      let a3 = T <= 0 ? (a0 > 1 ? 2 : 1) : a0 > T ? 2 : 0;
      (g(this.stamp, a3 === 0),
        this.stamp.classList.toggle("wp-bow-stamp-2", a3 === 2),
        (this.pageText.textContent = a0 + "/" + Y),
        (this.prev.disabled = a0 === 1 || !!this.env.readOnly),
        (this.next.disabled = a0 === Y || !!this.env.readOnly),
        (this.upBtn.disabled = !(T > 0 && a0 < Y && T !== Y) || !!this.env.readOnly),
        (this.nameText.textContent = a1.name),
        (this.stepText.textContent = a1.step + w.stepUnit),
        (this.attrText.textContent = St(a1).join("\x0a")),
        (this.historyText.textContent = a1.history || ""));
      let a4 = !!this.env.readOnly;
      (g(this.upBtn, a4),
        this.showCheck.set(!!R && R.visible),
        this.showCheck.setEnabled(T > 0 && !a4),
        this.useCheck.set(!!R && R.use),
        this.useCheck.setEnabled(T > 0 && !a4),
        g(this.grantBtn, T > 0 || !this.env.gm || a4));
      let a5 = R ? R.slots : [],
        a6 = a5.some((ab) => ab.item > 0);
      ((this.quiver.src = Ot(a0, a6)),
        p(this.quiver, 45, a6 ? 190 : 185),
        this.arrowSlots.forEach((ab, ac) => {
          let ad = a5[ac],
            ae = !!ad && ad.item > 0;
          (ab.replaceChildren(...(ae ? [B(N.itemIcon(ad.item), { count: ad.count })] : [])),
            (ab.disabled = !a2 || a4),
            (ab.dataset.item = ae ? String(ad.item) : ""),
            (ab.dataset.count = ae ? String(ad.count) : ""));
        }));
      let a7 = N.bowSkillsOf(a0),
        a8 = R ? R.books : [],
        a9 = a7.filter((ab) => a8.includes(ab.id)).length;
      this.skillLabel.textContent = w.skills
        .replace("$0", String(a9))
        .replace("$1", String(a7.length));
      let aa = a7.map((ab, ac) => {
        let ad = a8.includes(ab.id),
          ae = B(ab.icon, { gray: !ad });
        (ae.classList.add("wp-skill"), p(ae, 51 * ac - 7 + (ac > 2 ? 1 : 0), -2));
        let af = this.env.skills ? this.env.skills() : null;
        return (
          af && af.bindTip
            ? af.bindTip(ae, () => ({
                skill: { id: ab.id, isLearn: ad ? 1 : 0, level: 1, isGongJian: 1 },
              }))
            : this.env.tip.attach(ae, () => [["wp-c-orange", ab.name], "\x0a", ab.des]),
          !ad &&
            a2 &&
            !a4 &&
            (ae.classList.add("wp-click"), ae.addEventListener("click", () => this.learn(ab))),
          ae
        );
      });
      (this.skills.replaceChildren(...aa),
        this.picking && this.renderPicker(),
        this.upgrade.render(),
        this.env.tip.hideIfDetached());
    }
    ["clickArrow"](I) {
      let { store: N } = this.env,
        P = N.bow;
      if (!P || P.id <= 0 || this.page !== P.id) return;
      let R = P.slots[I - 1];
      if (R && R.item > 0) {
        (this.closePicker(), N.bowUninstall(I));
        return;
      }
      if (this.picking === I) {
        this.closePicker();
        return;
      }
      ((this.picking = I),
        this.renderPicker() || (this.closePicker(), this.env.notice(w.noArrow, 1)));
    }
    ["bindArrowTip"](I) {
      i(
        I,
        () => {
          let N = Number(I.dataset.item || 0);
          return N > 0 ? { id: N, count: Number(I.dataset.count || 1) } : null;
        },
        () => (this.env.items ? this.env.items() : null),
      );
    }
    ["draggedItem"]() {
      let I = this.env.items ? this.env.items() : null,
        N = I && I.drag ? I.drag.from : 0,
        P = N && I.store && I.store.slots ? I.store.slots.get(N) : null;
      return P ? P.id : 0;
    }
    ["dropArrow"](I) {
      let N = this.draggedItem(),
        P = this.env.items ? this.env.items() : null;
      P && P.drag && (P.drag.from = 0);
      let R = this.env.store.bow;
      if (!(N === 0 || !R || R.id <= 0 || this.page !== R.id)) {
        if (!this.env.data.arrows.has(N)) {
          this.env.notice(w.notArrow, 1);
          return;
        }
        (this.closePicker(), this.env.store.bowInstall(I, N));
      }
    }
    ["renderPicker"]() {
      let { store: I, data: N } = this.env,
        P = [];
      for (let R of N.arrows.values()) {
        let T = I.count(R.id);
        if (T <= 0) continue;
        let Y = S("wp-picker-row", "", () => {
          let a0 = this.picking;
          (this.closePicker(), I.bowInstall(a0, R.id));
        });
        (Y.append(B(R.icon, { itemId: R.id }), h("span", "", R.name + "\x20×" + T)), P.push(Y));
      }
      return (this.picker.replaceChildren(...P), g(this.picker, P.length === 0), P.length > 0);
    }
    ["closePicker"]() {
      ((this.picking = 0), g(this.picker, !0));
    }
    ["useBook"](I) {
      let { store: N, data: P } = this.env,
        R = N.bow;
      return R
        ? R.id <= 0
          ? (this.env.notice(w.noBook), !0)
          : (this.learn({ id: I, bookName: P.itemName(I) }), !0)
        : !1;
    }
    ["learn"](I) {
      let { store: N, data: P } = this.env,
        R = N.bow;
      if (!(!R || R.id <= 0)) {
        if (R.id >= P.bow.length) {
          N.bowLearn(I.id);
          return;
        }
        this.env.confirm.ask(
          [
            ["wp-c-red", w.learn0.replace("$3", I.bookName || I.name)],
            ["wp-c-blue", w.learn1],
            ["wp-c-green", w.learn2],
          ],
          () => N.bowLearn(I.id),
          { okLabel: w.learnOk, cancelLabel: w.learnLater },
        );
      }
    }
  },
  Zt = 300,
  Jt = Object.freeze({
    trainTitle: "Tăng tốc tu luyện",
    trainLabels: "Tiêu: \nCấp Ống Tiêu:\nĐộ tu luyện: ",
    stone: "Đá TT",
    trainHint: "50 độ luyện cần 1 Đá tăng tốc Tiêu",
    train: "Tăng tốc",
    useAll: "Dùng tất cả",
    cancel: "Hủy",
    duan: " đoạn",
    upTitle: "Nâng cấp",
    name: "Tiêu: ",
    grade: "Cấp Tiêu:",
    level: "Tu luyện: ",
    full: "Đã nâng cấp",
    failHint:
      "Khi nâng cấp thất bại, sẽ tăng xác suất chúc phúc thành công cho lần nâng cấp tiếp theo",
    costTitle: "Lần này tiêu hao:",
    copper: "Đồng: ",
    rateTitle: "Tỷ lệ thành công lần này: ",
    luckTitle: "Chúc phúc: ",
    after: "Sau khi nâng cấp nhận được:",
    start: "Nâng cấp",
    auto: "Tự động",
    stop: "Dừng",
    autoOn: "Đã bắt đầu tự động nâng cấp",
    autoOff: "Đã ngưng Tự động",
    autoAsk: "Ngài muốn tự động sử dụng đạo cụ trong Túi để tăng cảnh giới Ống Tiêu không?",
    autoRules:
      "\nKhi gặp tình huống sau, hệ thống sẽ ngưng quá trình tự động: \n1 Đạo cụ để tăng còn lại trong Túi đã sử dụng hết\n2 Cảnh giới đã tăng lê",
  }),
  f = Jt;
function Wt(I) {
  let N = I.store.xiao;
  return (N && N.id > 0 && I.data.xiaoById.get(N.id)) || null;
}
var rt = class {
    constructor(I) {
      ((this.env = I), (this.panel = new L(I.ui, "wp-xiao-train", f.trainTitle, 320, 170, !0)));
      let N = this.panel.body;
      (N.append(p(h("div", "wp-art wp-xiao-tisu-bg"), 10, 2)),
        a(N, 20, 12, "wp-c-orange", f.stone),
        a(N, 70, 9, "wp-c-blue20 wp-lead-7", f.trainLabels),
        (this.values = a(N, 155, 9, "wp-lead-7")),
        (this.itemHost = p(h("div", "wp-item-host"), 32, 32)),
        N.append(this.itemHost),
        a(N, 82, 76, "wp-c-green", f.trainHint),
        y(N, 32, 105, f.train, () => this.send(1)),
        y(N, 140, 105, f.useAll, () => this.send(Math.max(1, I.store.count(A.xiaoStone)))),
        y(N, 245, 105, f.cancel, () => this.panel.setOpen(!1)));
    }
    ["send"](I) {
      (this.panel.setOpen(!1), this.env.store.xiaoTrain(I));
    }
    ["show"]() {
      (this.panel.setOpen(!0), this.render());
    }
    ["render"]() {
      if (!this.panel.open) return;
      let I = Wt(this.env);
      if (!I) {
        this.panel.setOpen(!1);
        return;
      }
      let { store: N, data: P } = this.env;
      k(this.values, [I.name, "\x0a", I.grade + f.duan, "\x0a", N.xiao.progress + "/" + I.mastery]);
      let R = N.count(A.xiaoStone);
      this.itemHost.replaceChildren(
        B(P.itemIcon(A.xiaoStone), { count: R, gray: R <= 0, itemId: A.xiaoStone }),
      );
    }
  },
  at = class {
    constructor(I) {
      ((this.env = I),
        (this.auto = !1),
        (this.timer = 0),
        (this.panel = new L(I.ui, "wp-xiao-up", f.upTitle, 450, 365, !0)),
        (this.panel.onClose = () => this.closed()));
      let N = this.panel.body;
      (N.append(p(h("div", "wp-art wp-xiao-tupo-bg"), 10, 2)),
        (this.mcNow = new O("")),
        (this.mcNext = new O("")),
        N.append(p(this.mcNow.root, 12, 7), p(this.mcNext.root, 12, 150)),
        N.append(
          p(h("div", "wp-art wp-xiao-kuang"), 11, 3),
          p(h("div", "wp-art wp-xiao-kuang"), 11, 144),
        ),
        N.append(p(h("div", "wp-art wp-anqi-arrow"), 65, 127)),
        a(N, 153, 13, "wp-c-blue20", f.name),
        (this.name = a(N, 214, 13, "")),
        a(N, 293, 13, "wp-c-blue20", f.grade),
        (this.grade = a(N, 362, 13, "wp-center", "", 65)),
        a(N, 153, 35, "wp-c-blue20", f.level),
        (this.levelBar = _(N, 230, 40, 95, 12, { number: !1 })),
        a(N, 227, 36, "wp-center", f.full, 95),
        a(N, 153, 63, "wp-c-blue", f.failHint, 280),
        a(N, 153, 172, "wp-c-orange", f.costTitle),
        (this.costs = a(N, 153, 194, "wp-lead-4")),
        a(N, 305, 150, "wp-c-orange", f.rateTitle),
        (this.rateBar = _(N, 311, 174, 113, 5, { percent: !0 })),
        a(N, 341, 198, "wp-c-orange", f.luckTitle),
        (this.luckBar = _(N, 311, 222, 113, 5)),
        a(N, 153, 242, "wp-c-green", f.after),
        a(N, 153, 262, "wp-c-green", f.name),
        (this.nextName = a(N, 217, 262, "")),
        a(N, 288, 262, "wp-c-green", f.grade),
        (this.nextGrade = a(N, 365, 262, "wp-center", "", 61)),
        (this.startBtn = y(N, 216, 298, f.start, () => {
          (this.stopAuto(), I.store.xiaoUpgrade());
        })),
        (this.autoBtn = y(N, 307, 298, f.auto, () => this.toggleAuto())));
    }
    ["show"]() {
      (this.panel.setOpen(!0), this.mcNow.play(), this.mcNext.play(), this.render());
    }
    ["closed"]() {
      (this.stopAuto(), this.mcNow.stop(), this.mcNext.stop());
    }
    ["render"]() {
      if (!this.panel.open) return;
      let { store: I, data: N } = this.env,
        P = I.xiao,
        R = Wt(this.env),
        T = R ? N.xiaoById.get(R.id + 1) : null;
      if (!R || !T || P.state !== 2) {
        this.panel.setOpen(!1);
        return;
      }
      ((this.name.textContent = R.name),
        (this.grade.textContent = String(R.grade)),
        this.levelBar.set(P.progress, R.mastery));
      let Y = I.count(R.goodsId) + I.count(A.advanced) >= R.goodsCount;
      (k(this.costs, [
        [
          Y ? "wp-c-green" : "wp-c-red",
          f.copper +
            "\x20" +
            R.copper +
            "\x0a" +
            (N.itemName(R.goodsId) || R.goodsName) +
            "×" +
            R.goodsCount,
        ],
      ]),
        this.rateBar.set(R.successRate * 100, 10000),
        this.luckBar.set(Math.min(P.luck, R.maxLucky), R.maxLucky),
        (this.nextName.textContent = T.name),
        (this.nextGrade.textContent = String(R.grade + 1)),
        this.mcNow.show(j(R.grade)),
        this.mcNext.show(j(T.grade)));
    }
    ["toggleAuto"]() {
      if (this.auto) {
        this.stopAuto();
        return;
      }
      this.env.confirm.ask(
        [
          ["wp-c-red", f.autoAsk],
          ["wp-c-yellow", f.autoRules],
        ],
        () => {
          this.panel.open &&
            ((this.auto = !0),
            (this.autoBtn.textContent = f.stop),
            this.env.notice(f.autoOn, 22),
            this.env.store.xiaoUpgrade());
        },
      );
    }
    ["stopAuto"]() {
      (clearTimeout(this.timer),
        (this.timer = 0),
        this.auto &&
          ((this.auto = !1), (this.autoBtn.textContent = f.auto), this.env.notice(f.autoOff, 22)));
    }
    ["onInfo"](I) {
      this.auto &&
        (I.state === 2 && I.next === 2 && this.panel.open
          ? (clearTimeout(this.timer),
            (this.timer = setTimeout(() => {
              ((this.timer = 0), this.auto && this.panel.open && this.env.store.xiaoUpgrade());
            }, Zt)))
          : this.stopAuto());
    }
  },
  ee = Object.freeze({
    introTitle: "Tiếng Sáo Phiêu Bồng ",
    intro:
      "Tiêu là loại vũ khí mang đầy tính lãng mạn\nthần bí. Loại vũ khí này chia thành bảy đẳng,\nmỗi đẳng đều có vũ khí tương ứng. Mỗi đẳng\nlại chia thành 4 đẳng cấp. Theo sự tăng trưởng\ncủa đẳng cấp, sức công thủ cũng tăng tương\nứng. Sau khi luyện thành công có thể tự do\nphiêu bạt giang hồ. Tu luyện vũ khí này cần\nphải có nhẫn nại và nghị lực hơn người.",
    use: "Sử dụng Tiêu",
    show: "Hiển thị  ngoài",
    prev: "Trước",
    next: "Sau",
    name: "Tiêu: ",
    grade: "Cấp bậc: ",
    level: "Cấp: ",
    duan: " đoạn",
    levelUnit: "cấp",
    bonus: "Sử dụng tăng T.tính nhân vật",
    progress: "Tiến độ",
    train: "Tăng tốc",
    upgrade: "Nâng cấp",
    done: "Đạt",
    notYet: "Chưa đạt",
    skills: "Kỹ năng Ống Tiêu",
  }),
  v = ee,
  ne = 4,
  ht = class {
    constructor(I) {
      ((this.env = I),
        (this.active = !1),
        (this.shown = 0),
        (this.lastId = -1),
        (this.root = h("div", "wp-page wp-xiao hidden")));
      let N = this.root;
      ((this.mc = new O("")),
        N.append(p(this.mc.root, 8, 12), p(h("div", "wp-art wp-xiao-kuang"), 8, 8)),
        (this.showCheck = G(N, 48, 127, 65, 129, v.show, (R) => I.store.show(R ? 2 : 0))),
        (this.info = a(N, 10, 156, "wp-c-orange wp-lead-1")));
      let P = a(N, 170, 15, "", "", 230);
      (k(P, [["wp-c-orange wp-xiao-title", v.introTitle], "\x0a", ["wp-c-sky", v.intro]]),
        (this.useCheck = G(N, 170, 168, 195, 170, v.use, (R) => I.store.xiaoUse(R))),
        (this.prev = W(N, 273, 169, !1, v.prev, () => this.turn(-1))),
        (this.pageText = p(h("div", "wp-page-num"), 294, 169, 64, 16)),
        N.append(this.pageText),
        (this.next = W(N, 361, 169, !0, v.next, () => this.turn(1))),
        a(N, 170, 192, "wp-c-green", v.progress),
        N.append(p(h("div", "wp-xiao-bar-bg"), 225, 191, 105, 17)),
        (this.bar = _(N, 238, 194, 80, 11)),
        (this.actBtn = U(N, 331, 191, v.train, () => this.act())),
        (this.desc = a(N, 170, 210, "wp-c-orange", "", 230)),
        a(N, 10, 305, "wp-c-orange", v.skills),
        (this.skills = p(h("div", "wp-slots"), 23, 323)),
        N.append(this.skills),
        (this.train = new rt(I)),
        (this.upgrade = new at(I)));
    }
    ["setActive"](I) {
      this.active !== I &&
        ((this.active = I),
        g(this.root, !I),
        I
          ? ((this.shown = 0), this.mc.play(), this.env.store.requestXiao(), this.render())
          : (this.mc.stop(), this.train.panel.setOpen(!1), this.upgrade.panel.setOpen(!1)));
    }
    ["turn"](I) {
      let N = this.env.data.dongxiao.length;
      ((this.shown = Math.max(1, Math.min(N, this.shown + I))), this.render());
    }
    ["act"]() {
      let I = this.env.store.xiao;
      !I || I.id <= 0 || (I.state === 2 ? this.upgrade.show() : I.state === 1 && this.train.show());
    }
    ["onStore"](I, N) {
      (I === "reset" && (this.lastId = -1),
        I === "xiao" &&
          (N.id !== this.lastId && ((this.lastId = N.id), (this.shown = 0)),
          this.upgrade.onInfo(N)),
        (I === "xiao" || I === "bag" || I === "attr" || I === "reset") && this.render(),
        I === "reset" && ((this.lastId = -1), (this.shown = 0)));
    }
    ["render"]() {
      let { store: I, data: N } = this.env;
      if (!this.active || !N.ready) return;
      let R = I.xiao,
        T = R && R.id > 0 ? R.id : 0,
        Y = N.dongxiao.length;
      (this.shown < 1 || this.shown > Y) && (this.shown = T > 0 ? T : 1);
      let a0 = N.xiaoById.get(this.shown),
        a1 = T > 0 && this.shown === T;
      this.mc.show(j(a0.grade));
      let a2 = [
        v.name,
        ["wp-c-green", a0.name],
        "\x0a",
        v.grade,
        ["wp-c-green", a0.grade + v.duan],
        "\x0a",
        v.level,
        ["wp-c-green", dt(a0.id) + v.levelUnit],
        "\x0a",
        v.bonus,
      ];
      for (let a8 of It(a0)) a2.push("\x0a", a8);
      (k(this.info, a2),
        (this.pageText.textContent = "" + a0.grade + v.duan + "(" + dt(a0.id) + "/" + ne + ")"),
        (this.prev.disabled = T <= 0 || this.shown <= 1),
        (this.next.disabled = T <= 0 || this.shown >= Y),
        (this.desc.textContent = String(a0.des || "").replace(/<br\s*\/?>/gi, "\x0a")));
      let a3 = !!this.env.readOnly;
      (this.showCheck.set(!!R && R.visible),
        this.showCheck.setEnabled(T > 0 && !a3),
        this.useCheck.set(!!R && R.use),
        this.useCheck.setEnabled(T > 0 && !a3),
        g(this.actBtn, a3 && !T));
      let a4 = 0,
        a5 = !1;
      (a1
        ? ((a4 = R.progress), (a5 = a4 === a0.mastery ? R.state === 2 : R.state === 1))
        : T > this.shown && (a4 = a0.mastery),
        this.bar.set(a4, a0.mastery));
      let a6 = a4 === a0.mastery;
      ((this.actBtn.textContent = a6 ? (a5 ? v.upgrade : v.done) : v.train),
        (this.actBtn.disabled = !a5),
        a3 &&
          T > 0 &&
          ((this.actBtn.textContent = T < this.shown ? v.notYet : a6 ? v.done : v.train),
          this.actBtn.classList.toggle("wp-c-red", T < this.shown)));
      let a7 = a0.skills.map((a9, aa) => {
        let ab = N.xiaoSkillById.get(a9),
          ac = B(ab ? ab.icon : 0, { gray: T < this.shown });
        (ac.classList.add("wp-skill"), p(ac, 51 * aa, 0));
        let ad = this.env.skills ? this.env.skills() : null,
          ae = T >= this.shown;
        return (
          ad && ad.bindTip
            ? ad.bindTip(ac, () => ({ skill: { id: a9, isLearn: ae ? 1 : 0 } }))
            : ab && this.env.tip.attach(ac, () => [["wp-c-orange", ab.name], "\x0a", ab.des]),
          ac
        );
      });
      (this.skills.replaceChildren(...a7),
        this.train.render(),
        this.upgrade.render(),
        this.env.tip.hideIfDetached());
    }
  },
  ie = Object.freeze({
    char: "Nhân vật",
    weapon: "Binh khí",
    anqi: "Ám Khí",
    bow: "Cung tiễn",
    xiao: "Ống Tiêu",
    anqiTip: "Hoàn thành nhiệm vụ phụ tuyến cấp 14 có thể nhận được Ám khí",
    bowTip: "Hoàn thành nhiệm vụ phụ tuyến cấp 60 có thể nhận được Cung tên",
    xiaoTip: "Nhân vật đạt cấp 68, được tu luyện chức năng này",
    closed: "Ám Khí tạm chưa mở.",
    notOpen: "Tính năng hiện chưa mở",
    xiaoLow: "Cấp ngài chưa đủ 68, không thể dùng chức năng này",
    viewNone: "Đối phương chưa hoàn thành nhiệm vụ phụ tuyến cấp 14, không thể xem",
    close: "Đóng",
  }),
  C = ie,
  H = Object.freeze(["anqi", "bow", "xiao"]),
  se = Object.freeze({ anqi: 14, bow: 60 }),
  Mt = class {
    constructor(I, N = {}) {
      ((this.env = I),
        (this.hooks = N),
        (this.tab = !1),
        (this.lit = !1),
        (this.current = H[0]),
        (this.pages = { anqi: new nt(I), bow: new ot(I), xiao: new ht(I) }),
        (this.host = h("div", "wp-host hidden")),
        this.host.append(h("div", "wp-menu-bar")));
      let P = h("div", "wp-menu");
      this.menuButtons = {};
      for (let R of H) {
        let T = S("wp-menu-btn", C[R], () => this.select(R));
        (I.tip.attach(T, () => [C[R + "Tip"]]), (this.menuButtons[R] = T), P.append(T));
      }
      this.host.append(P);
      for (let Y of H) this.host.append(this.pages[Y].root);
      (this.mount(), this.select(this.current, !0), this.syncMenu());
    }
    ["mount"]() {
      let I = this.env.ui,
        N = I.querySelector(".cp-char"),
        P = N ? N.querySelector(".cp-body") : null;
      if (((this.shared = !!P), P)) {
        this.frame = N;
        let Y = h("div", "wp-tabs");
        ((this.charTab = S("wp-tab is-down", C.char, () => this.setTab(!1))),
          (this.weaponTab = S("wp-tab", C.weapon, () => this.enter())),
          Y.append(this.charTab, this.weaponTab),
          P.append(Y, this.host),
          typeof MutationObserver == "function" &&
            new MutationObserver(() => this.sync()).observe(N, {
              attributes: !0,
              attributeFilter: ["class"],
            }));
        return;
      }
      this.frame = h("div", "wp-window hidden");
      let R = h("div", "wp-head wp-skin");
      R.append(
        h("span", "wp-head-text", C.weapon),
        S("wp-close", C.close, () => this.close()),
      );
      let T = h("div", "wp-body wp-skin");
      (T.append(this.host),
        this.frame.append(R, T),
        I.append(this.frame),
        (this.tab = !0),
        g(this.host, !1));
    }
    get ["visible"]() {
      return this.tab && !this.frame.classList.contains("hidden");
    }
    ["isOpen"](I) {
      return this.env.store.features[I] !== !1;
    }
    ["levelOf"](I) {
      return I === "xiao" ? this.env.data.props.xiaoLevel || 68 : se[I];
    }
    ["shown"](I) {
      return this.isOpen(I) && this.env.store.attr.level >= this.levelOf(I);
    }
    ["syncMenu"]() {
      for (let I of H) g(this.menuButtons[I], !this.shown(I));
    }
    ["applyFeatures"]() {
      this.syncMenu();
      let I = H.find((N) => this.isOpen(N));
      I ? this.isOpen(this.current) || this.select(I, !0) : this.setTab(!1);
    }
    ["setTab"](I) {
      this.shared &&
        ((this.lit = !1),
        (this.tab = I),
        this.frame.classList.toggle("wp-on", I),
        g(this.host, !I),
        this.charTab.classList.toggle("is-down", !I),
        this.weaponTab.classList.toggle("is-down", I),
        this.sync());
    }
    ["enter"](I) {
      let N = H.filter((T) => this.isOpen(T));
      if (N.length === 0) return (this.env.notice(C.notOpen, 0), this.light(), !1);
      let P = I && N.includes(I) ? I : N[0],
        R = this.block(P);
      return R ? (this.refuse(R), !1) : (this.select(P, !0), this.setTab(!0), !0);
    }
    ["block"](I) {
      let N = this.env.store;
      return I === "anqi"
        ? N.hidden && N.hidden.have
          ? this.shown("anqi")
            ? null
            : { text: C.closed, recover: !0 }
          : { text: C.anqiTip }
        : I === "bow"
          ? N.bow && N.bow.id > 0
            ? null
            : { text: C.bowTip }
          : N.attr.level >= this.levelOf("xiao")
            ? null
            : { text: C.xiaoLow };
    }
    ["refuse"](I) {
      (this.env.notice(I.text, 0), !I.recover && !this.tab && this.light());
    }
    ["light"]() {
      if (this.shared) {
        this.lit = !0;
        for (let I of this.weaponTab.parentNode.children)
          I.classList.toggle("is-down", I === this.weaponTab);
        r(this.frame);
      }
    }
    ["unlight"]() {
      ((this.lit = !1),
        this.weaponTab.classList.remove("is-down"),
        [...this.weaponTab.parentNode.children].some((I) => I.classList.contains("is-down")) ||
          (this.tab ? this.weaponTab : this.charTab).classList.add("is-down"));
    }
    ["select"](I, N = !1) {
      if (!(!H.includes(I) || !this.isOpen(I))) {
        if (!N) {
          let P = this.block(I);
          if (P) {
            this.refuse(P);
            return;
          }
        }
        this.current = I;
        for (let R of H) this.menuButtons[R].classList.toggle("is-down", R === I);
        this.sync();
      }
    }
    ["sync"]() {
      this.lit && this.frame.classList.contains("hidden") && this.unlight();
      let I = this.visible;
      for (let N of H) this.pages[N].setActive(I && N === this.current);
      I || (this.env.tip.hide(), this.env.confirm.visible && this.env.confirm.answer(!1));
    }
    ["open"](I) {
      if (this.shared)
        (this.frame.classList.contains("hidden") && this.hooks.openChar && this.hooks.openChar(),
          this.enter(I));
      else {
        let N = H.filter((T) => this.isOpen(T)),
          P = I && N.includes(I) ? I : N[0],
          R = P ? this.block(P) : { text: C.notOpen };
        if (R) {
          this.env.notice(R.text, 0);
          return;
        }
        (this.select(P, !0), g(this.frame, !1));
      }
      (s(this.frame) && r(this.frame), this.sync());
    }
    ["close"]() {
      (this.shared || g(this.frame, !0), this.sync());
    }
    ["escape"]() {
      if (this.env.confirm.visible) {
        this.env.confirm.answer(!1);
        return;
      }
      !this.shared && this.visible && this.close();
    }
    ["onStore"](I, N) {
      if (I === "features") {
        this.applyFeatures();
        return;
      }
      ((I.startsWith("hidden") || I === "reset" || I === "bag" || I === "attr") &&
        this.pages.anqi.onStore(I, N),
        (I.startsWith("bow") || I === "reset" || I === "bag" || I === "attr") &&
          this.pages.bow.onStore(I, N),
        (I.startsWith("xiao") || I === "reset" || I === "bag" || I === "attr") &&
          this.pages.xiao.onStore(I, N),
        (I === "attr" || I === "reset") && this.syncMenu());
    }
    ["render"]() {
      this.visible && this.pages[this.current].render();
    }
  };
export {
  K as a,
  V as b,
  j as c,
  yt as d,
  Ot as e,
  O as f,
  A as g,
  Bt as h,
  At as i,
  St as j,
  It as k,
  dt as l,
  k as m,
  _t as n,
  Ct as o,
  me as p,
  xe as q,
  be as r,
  ve as s,
  Te as t,
  ke as u,
  ye as v,
  Oe as w,
  Be as x,
  Ae as y,
  Se as z,
  Ie as A,
  _e as B,
  Ft as C,
  Xt as D,
  nt as E,
  zt as F,
  Qt as G,
  ot as H,
  Jt as I,
  ee as J,
  ht as K,
  ie as L,
  H as M,
  Mt as N,
};
