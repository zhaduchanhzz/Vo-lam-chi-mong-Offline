import { d as e } from "./chunk-6R4OMS7L.js";
import { a as g } from "./chunk-PZ4QCT6Y.js";
import { g as i } from "./chunk-JFBACHMP.js";
import { i as l } from "./chunk-M2HFZX25.js";
import { t as m, u as n } from "./chunk-ZJQM76WU.js";
import { x as o } from "./chunk-DUIZS5LM.js";
function h(p, r = "", s = "") {
  let u = document.createElement(p);
  return (r && (u.className = r), s !== "" && (u.textContent = s), u);
}
function d(p, r, s = "") {
  let u = h("div", "kf-abs " + r, s);
  return (p.appendChild(u), u);
}
function y(p, r, s, u) {
  let x = h("button", r, s);
  return (
    (x.type = "button"),
    x.addEventListener("click", () => {
      (x.blur(), x.disabled || u());
    }),
    p.appendChild(x),
    x
  );
}
function f(p, r) {
  p.classList.toggle("hidden", r);
}
function B(p) {
  return o("/res/data/ico_jpg/icon_" + p + ".jpg");
}
function I(p, r) {
  let s = h("div", "kf-slot " + r),
    u = h("img");
  ((u.alt = ""),
    (u.draggable = !1),
    u.addEventListener("error", () => f(u, !0)),
    s.appendChild(u),
    p.appendChild(s));
  let x = -1;
  return {
    node: s,
    noTitle: !1,
    set(C, E, U) {
      (g(s, this.noTitle ? "" : E),
        u.classList.toggle("kf-gray", !!U),
        C !== x && ((x = C), f(u, !(C > 0)), C > 0 && (u.src = B(C))));
    },
  };
}
function O(p, r) {
  let u = h("div", "kf-bar " + r),
    x = h("div", "kf-bar-track"),
    C = h("div", "kf-bar-fill"),
    E = h("div", "kf-bar-num");
  return (
    x.append(C, E),
    u.appendChild(x),
    p.appendChild(u),
    {
      node: u,
      set(U, a0) {
        let a1 = Math.max(0, Math.min(U, a0));
        ((C.style.width = (a0 > 0 ? Math.round((a1 / a0) * 132) : 0) + "px"),
          (E.textContent = a1 + "/" + a0));
      },
    }
  );
}
var W = 30;
function Y(p, u, x, C) {
  let E = [];
  if (u && !u.error && u.live && u.live.ticks > 1) {
    for (let a0 = 0; a0 < u.live.ticks; a0++) E.push(m(p, 0, { tick: a0, version: x }));
    return { urls: E, frameMs: Math.round(1000 / W), live: u.live };
  }
  let U = u && u.frames > 1 ? u.frames : 1;
  for (let a1 = 1; a1 <= U; a1 += C.hold) E.push(m(p, 0, { frame: a1, version: x }));
  return { urls: E, frameMs: Math.round((1000 * C.hold) / C.fps), live: null };
}
function J(p, r, u) {
  let x = u && r ? u.x - (r.x || 0) : 0,
    C = u && r ? u.y - (r.y || 0) : 0,
    E = !!(u && r && (u.w !== r.w || u.h !== r.h));
  ((p.style.marginLeft = x ? x + "px" : ""),
    (p.style.marginTop = C ? C + "px" : ""),
    (p.style.width = E ? u.w + "px" : ""),
    (p.style.height = E ? u.h + "px" : ""));
}
var A = class {
    constructor(p, r, s) {
      ((this.img = h("img", r)),
        (this.img.alt = ""),
        (this.img.draggable = !1),
        this.img.addEventListener("error", () => f(this.img, !0)),
        p.appendChild(this.img),
        (this.timing = s),
        (this.file = ""),
        (this.urls = []),
        (this.pre = []),
        (this.index = 0),
        (this.timer = 0),
        (this.seq = 0));
    }
    ["play"](p) {
      if (this.file === p && this.timer) return;
      (this.stop(), (this.file = p));
      let r = ++this.seq;
      (f(this.img, !1),
        (this.img.src = m(p, 0)),
        n(p)
          .then((u) => {
            if (r !== this.seq) return;
            let x = u.get(0),
              C = Y(p, x, u.version, this.timing);
            ((this.urls = C.urls),
              (this.index = 0),
              J(this.img, x, C.live),
              C.live && (this.img.src = this.urls[0]),
              this.urls.length > 1 &&
                ((this.pre =
                  typeof Image > "u"
                    ? []
                    : this.urls.map((E) => {
                        let U = new Image();
                        return ((U.src = E), U);
                      })),
                (this.timer = setInterval(() => this.step(), C.frameMs))));
          })
          .catch(() => {}));
    }
    ["step"]() {
      let p = (this.index + 1) % this.urls.length;
      (this.pre[p] && !this.pre[p].complete) || ((this.index = p), (this.img.src = this.urls[p]));
    }
    ["stop"]() {
      (this.seq++, this.timer && (clearInterval(this.timer), (this.timer = 0)));
    }
  },
  w = Object.freeze({
    独孤九剑隐藏属性激活: "Kích hoạt thuộc tính ẩn Độc Cô Cửu Kiếm",
    "特殊加成属性全解答:": "Giải đáp hết thuộc tính đặc biệt kèm theo",
    可激活隐藏属性: "Kích hoạt thuộc tính ẩn",
    "独孤九剑领悟第九式方可在此激活隐藏属性。":
      "Lĩnh ngộ tầng 9 Cô Độc Cửu Kiếm có thể kích hoạt thuộc tính ẩn.",
    "激活后，将获得体内潜在属性点（点）属性点将随机进行分配（九剑+九阳）":
      "Kích hoạt xong sẽ nhận được điểm thuộc tính tiềm ẩn 999 điểm.",
    "JiHuoRouShenShuXingPanel#激活": "Kích hoạt",
  }),
  K = "*1000",
  T = {
    title: w["独孤九剑隐藏属性激活"],
    answer: w["特殊加成属性全解答:"],
    canActive: w["可激活隐藏属性"],
    cond: w["独孤九剑领悟第九式方可在此激活隐藏属性。"],
    gain: w["激活后，将获得体内潜在属性点（点）属性点将随机进行分配（九剑+九阳）"],
    active: w["JiHuoRouShenShuXingPanel#激活"],
  },
  R = class {
    constructor(p, r) {
      ((this.actions = r), (this.win = h("div", "kf-jh hidden")));
      let u = h("div", "kf-title kf-skin");
      (u.appendChild(h("span", "kf-title-text", T.title)),
        y(u, "kf-close", "Đóng", () => this.close()));
      let x = h("div", "kf-jh-body kf-skin");
      this.win.append(u, x);
      let C = d(x, "kf-wrap kf-jh-ft1");
      (C.appendChild(h("span", "kf-orange", T.answer)),
        C.appendChild(h("br")),
        (this.goodsText = h("span", "kf-green")),
        C.append(this.goodsText, document.createTextNode("，" + T.canActive)),
        x.appendChild(h("div", "kf-jh-bg")),
        (this.faces = [0, 1].map((E) => this.buildFace(x, E))),
        d(x, "kf-wrap kf-jh-ft").append(
          h("span", "kf-orange", T.cond),
          h("span", "kf-green", T.gain),
        ),
        (this.activeBtn = y(x, "kf-btn kf-btn-second kf-jh-active", T.active, () => {
          (this.actions.onActive(), this.close());
        })),
        p.appendChild(this.win));
    }
    ["buildFace"](p, r) {
      let u = I(p, "kf-jh-slot kf-jh-slot" + (r + 1));
      u.noTitle = !0;
      let x = h("span", "kf-jh-count");
      u.node.appendChild(x);
      let C = { face: u, count: x, good: null, have: 0 };
      return (e(u.node, () => (C.good ? { id: C.good.id, count: Math.max(C.have, 1) } : null)), C);
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["open"](p, r, s, u) {
      (this.setGoods(p, r, s, u), f(this.win, !1), l(this.win));
    }
    ["setGoods"](p, r, s, u) {
      ((this.goodsText.textContent = "" + p.name + K + " + " + r.name + K),
        [
          [p, s],
          [r, u],
        ].forEach(([x, C], E) => {
          let U = this.faces[E];
          ((U.good = x),
            (U.have = Math.max(0, Number(C) || 0)),
            U.face.set(x.icon, x.name, U.have === 0),
            (U.count.textContent = U.have > 0 ? String(U.have) : ""));
        }));
    }
    ["close"]() {
      f(this.win, !0);
    }
  },
  L = Object.freeze({
    DckView: 760,
    DckLearn: 761,
    DuguView: 762,
    DuguLearn: 763,
    DuguHidden: 764,
    DuguAura: 765,
    Gl18View: 766,
    Gl18Learn: 767,
    Gl18Mix: 768,
    Look: 769,
    GM: 775,
  }),
  gt = Object.freeze({ DckState: 770, DuguState: 771, Gl18State: 772, Result: 773, Look: 774 }),
  $ = 1,
  H = 0,
  P = 1,
  V = 2,
  Q = 1,
  Z = 2,
  tt = 1,
  it = 2,
  et = 4,
  X = 4;
function mt(p) {
  let r = p.u8(),
    s = p.i32(),
    u = p.i32(),
    x = p.u8();
  return {
    grade: r,
    lucky: s,
    jiyuan: u,
    bless: (x & Q) !== 0,
    hoatHuyet: (x & Z) !== 0,
    hoatHuyetSeconds: p.i32(),
    have: p.i32(),
  };
}
function kt(p) {
  let r = p.u8(),
    s = p.i32(),
    u = p.u8();
  return {
    grade: r,
    lucky: s,
    hidden: (u & tt) !== 0,
    aura: (u & it) !== 0,
    canAura: (u & et) !== 0,
    have: p.i32(),
    zhenqi: p.i32(),
    ticketUp: p.i32(),
    ticketDown: p.i32(),
  };
}
function xt(p) {
  let u = p.u8(),
    x = p.i32(),
    C = p.u8(),
    E = p.i32(),
    U = [];
  for (let a0 = 0; a0 < X; a0++) U.push(p.i32());
  return {
    grade: u,
    lucky: x,
    unlock: C,
    mainSkill: E,
    mix: U,
    ready: p.u8() === 1,
    have: p.i32(),
  };
}
function yt(p) {
  return { manual: p.u8(), op: p.u8(), status: p.u8(), lucky: p.i32(), jiyuan: p.i32() };
}
function vt(p) {
  let r = {
    manual: p.u8(),
    roleId: p.i32(),
    name: p.str(),
    grade: p.u8(),
    flags: p.u8(),
    mainSkill: p.i32(),
    mix: [],
  };
  for (let s = 0; s < X; s++) r.mix.push(p.i32());
  return r;
}
var k = {
    jiyuan: "Lĩnh ngộ điểm cơ duyên",
    lucky: "Chúc phúc lĩnh ngộ",
    desc: "Miêu tả chiêu thức",
    start: "Bắt đầu",
    auto: "Tự động",
    stop: "Ngừng",
    direct: "Lĩnh ngộ",
    luckyUp: "Chúc phúc +",
    jiyuanUp: "Điểm cơ duyên+",
    autoOn: "Đã bắt đầu tự lĩnh ngộ!",
    autoOff: "Đã ngừng tự lĩnh ngộ!",
    directTip:
      "Khi điểm cơ duyên đạt giới hạn, có thể Lĩnh ngộ chiêu thức hiện tại, đồng thời mất điểm cơ duyên và điểm chúc phúc",
    autoAsk: [
      "Muốn tự động dùng Đạo cụ lĩnh ngộ trong túi để nâng cấp chiêu thức không?",
      "",
      "Hệ thống sẽ tự động dừng khi:",
      "1.Đạo cụ nâng cấp trong túi đã dùng hết",
      "2. Lĩnh ngộ thành công chiêu thức này",
      "3. Nhấp nút Ngừng lĩnh ngộ hoặc đóng giao diện Lĩnh ngộ",
    ],
    directAsk: [
      "Muốn lĩnh ngộ trực tiếp chiêu thức không?",
      "1. Lĩnh ngộ trực tiếp sẽ không tiêu hao bất kỳ đạo cụ, và nhất định thành công.",
      "2. Sau khi thành công sẽ mất điểm cơ duyên và điểm chúc phúc hiện tại.",
    ],
  },
  q = {
    dck: {
      jiyuan: [
        [
          "kf-blue20",
          "Lĩnh ngộ thành công hoặc thất bại, đều sẽ tăng điểm cơ duyên, sau khi tích lũy đến giới hạn, có thể lĩnh ngộ trực tiếp chiêu thức.",
        ],
        ["kf-red", "Sau khi sử dụng lĩnh ngộ trực tiếp chiêu thức, điểm cơ"],
      ],
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm chúc phúc nhất định. Điểm chúc phúc càng cao xác suất nâng cấp thành công càng lớn",
        ],
      ],
    },
    dugu: {
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm chúc phúc nhất định;\nđiểm chúc phúc càng cao xác suất nâng cấp thành công càng lớn",
        ],
      ],
    },
    gl18: {
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm Chúc phúc nhất định;\nđiểm Chúc phúc càng cao xác suất nâng cấp thành công ở lần sau càng cao",
        ],
      ],
    },
  },
  _ = class {
    constructor(p, r, s) {
      ((this.kind = r),
        (this.actions = s),
        (this.auto = !1),
        (this.waiting = !1),
        (this.timer = 0),
        (this.delayMs = r === "dck" ? 300 : 100),
        (this.view = null));
      let u = h("div", "kf-learn kf-learn-" + r + " hidden");
      ((this.root = u),
        y(u, "kf-close", "Đóng", () => this.close()),
        r === "dck"
          ? (d(u, "kf-learn-h kf-h1 kf-orange", k.jiyuan),
            (this.jiyuanBar = O(u, "kf-bar1")),
            this.note(u, "kf-note1", q.dck.jiyuan))
          : (d(u, "kf-learn-h kf-h1 kf-orange", k.desc),
            (this.desc = d(u, "kf-wrap kf-learn-desc kf-yellow"))),
        d(u, "kf-learn-h kf-h2 kf-orange", k.lucky),
        (this.luckyBar = O(u, "kf-bar2")),
        this.note(u, "kf-note2", q[r].lucky),
        (this.itemName = d(u, "kf-learn-item-name kf-orange")),
        (this.item = I(u, "kf-learn-slot")),
        (this.item.noTitle = !0),
        (this.itemCount = h("span", "kf-jh-count")),
        this.item.node.appendChild(this.itemCount),
        e(this.item.node, () =>
          this.view && this.view.itemId > 0
            ? { id: this.view.itemId, count: Math.max(this.view.itemHave || 0, 1) }
            : null,
        ),
        (this.info = d(u, "kf-learn-info kf-blue20")),
        (this.startBtn = y(u, "kf-btn kf-btn-second kf-start", k.start, () => {
          (this.stopAuto(!1), this.send(!1));
        })),
        (this.autoBtn = y(u, "kf-btn kf-btn-second kf-auto", k.auto, () => this.toggleAuto())),
        r === "dck" &&
          ((this.directBtn = y(u, "kf-btn kf-btn-second kf-direct", k.direct, () =>
            this.askDirect(),
          )),
          g(this.directBtn, k.directTip)),
        p.appendChild(u));
    }
    ["note"](p, u, x) {
      let C = d(p, "kf-wrap kf-learn-note " + u);
      C.style.whiteSpace = "pre-line";
      for (let [E, U] of x) C.appendChild(h("span", E, U));
    }
    get ["visible"]() {
      return !this.root.classList.contains("hidden");
    }
    ["open"]() {
      f(this.root, !1);
      let p = this.root.parentNode,
        r = p && p.offsetParent ? p.offsetParent.clientWidth : 0,
        s = p ? p.offsetLeft + this.root.offsetLeft + this.root.offsetWidth : 0;
      r > 0 && s > r && (p.style.left = Math.max(0, p.offsetLeft - (s - r)) + "px");
    }
    ["close"]() {
      this.visible && (this.stopAuto(!0), f(this.root, !0), this.actions.onClose());
    }
    ["show"](p) {
      ((this.view = p),
        this.desc && (this.desc.textContent = p.desc || ""),
        this.jiyuanBar &&
          (this.jiyuanBar.set(p.jiyuan || 0, p.jiyuanMax || 0),
          (this.directBtn.disabled = !(p.jiyuanMax > 0 && p.jiyuan >= p.jiyuanMax))),
        this.luckyBar.set(p.lucky, p.luckyMax),
        (this.itemName.textContent = p.itemName),
        this.item.set(p.itemIcon, p.itemName, !p.itemEnough),
        (this.itemCount.textContent = p.itemHave > 0 ? String(p.itemHave) : ""),
        (this.info.textContent = ""),
        p.lines.forEach((r, u) => {
          u > 0 && this.info.append("\x0a");
          for (let x of r) {
            let C = x.tone === "ok" ? "kf-green" : x.tone === "bad" ? "kf-red" : "";
            this.info.appendChild(h("span", C, x.text));
          }
        }));
    }
    ["float"](p, r) {
      let s = d(this.root, "kf-learn-float kf-yellow", p);
      ((s.style.top = r + "px"),
        requestAnimationFrame(() => s.classList.add("is-up")),
        setTimeout(() => s.remove(), 1000));
    }
    ["send"](p) {
      this.waiting ||
        ((this.waiting = !0),
        clearTimeout(this.timer),
        (this.timer = setTimeout(() => {
          ((this.waiting = !1), this.stopAuto(!1));
        }, 4000)),
        this.actions.learn(p));
    }
    ["onResult"](p) {
      if ((clearTimeout(this.timer), (this.waiting = !1), p.status === H)) {
        let r = this.kind === "dugu" ? 152 : 157;
        (p.lucky > 0 && this.float(k.luckyUp + p.lucky, r),
          p.jiyuan > 0 && this.jiyuanBar && this.float(k.jiyuanUp + p.jiyuan, 35),
          this.auto &&
            this.visible &&
            (this.timer = setTimeout(() => {
              this.auto && this.visible && this.autoSend();
            }, this.delayMs)));
        return;
      }
      this.stopAuto(this.kind === "dugu" && p.status === V);
    }
    ["toggleAuto"]() {
      if (this.auto) {
        this.stopAuto(!0);
        return;
      }
      this.ask(k.autoAsk, (p) => {
        p &&
          this.visible &&
          ((this.auto = !0),
          (this.autoBtn.textContent = k.stop),
          (this.startBtn.disabled = !0),
          this.actions.notice(k.autoOn),
          this.autoSend());
      });
    }
    ["ask"](p, r) {
      i(this.actions.alertRoot, { lines: p, confirm: !0, onClose: r });
    }
    ["autoSend"]() {
      this.send(!1);
    }
    ["stopAuto"](p) {
      this.auto &&
        ((this.auto = !1),
        clearTimeout(this.timer),
        (this.waiting = !1),
        (this.autoBtn.textContent = k.auto),
        (this.startBtn.disabled = !1),
        p && this.actions.notice(k.autoOff));
    }
    ["askDirect"]() {
      (this.stopAuto(!1),
        this.ask(k.directAsk, (p) => {
          p && this.visible && this.send(!0);
        }));
    }
  },
  a = {
    title: "GL 18 Chưởng",
    intro:
      "Giáng Long Thập Bát Chưởng là võ học chấn bang của Cái Bang. Chưởng pháp gồm 18 thức, là võ công cương mãnh nhất trong thiên hạ. Tu luyện tuyệt học này cần ý chí kiên cường, khi luyện thành công tăng khả năng công thủ. Có thể hòa hợp với các võ học khác,",
    propTitle: "    Thuộc tính thêm: ",
    skillTitle: "    Tầng võ học cộng thêm: ",
    learn: "Chiêu thức lĩnh ngộ",
    learned: "Đã ngộ",
    notYet: "Chưa lĩnh ngộ",
    party: "Võ học môn phái",
    gangster: "Võ học giang hồ",
    other: "Võ học khác",
    layer: "Tầng",
    dup: "Kỹ năng này đã có trong ô tổ hợp",
    combo:
      "Tổ hợp kỹ năng:                                   đặt vào phím tắt, khi dùng + thêm uy lực",
    special: "Võ học đặc biệt",
    skip: "Không thể lĩnh ngộ vượt cấp thức này",
    already: "Đã lĩnh ngộ thức này",
    level70: "Nhân vật đạt cấp 70",
    atk: "Công: +",
    def: "Thủ: +",
    hp: "Sinh lực: +",
    mp: "Nội lực: +",
    pp: "Thể lực: +",
    crit: "Bạo Kích: +",
    dodge: "Né Tránh: +",
    cond: "ĐK ngộ: ",
    cost: "Tiêu hao: ",
    unit: " Quyển",
    copper: "Đồng:",
    rate: "Thành công: ",
  },
  nt = { hold: 3, fps: 24 },
  st = [75, 123, 171, 216],
  j = 18,
  z = class {
    constructor(E, U, a0, a1) {
      ((this.data = a0),
        (this.api = a1),
        (this.rows = a0.gl18),
        (this.st = {
          grade: 0,
          lucky: 0,
          unlock: 0,
          mainSkill: 0,
          mix: [0, 0, 0, 0],
          ready: !1,
          have: -1,
        }),
        (this.view = 1),
        (this.follow = !0),
        (this.shown = !1),
        (this.dragFrom = -1),
        (this.dropped = !1));
      let a2 = h("div", "kf-page hidden");
      this.root = a2;
      let a3 = h("div", "kf-box-clear");
      Object.assign(a3.style, { left: "0", top: "1px", width: "403px", height: "366px" });
      let a4 = h("div", "kf-box");
      (Object.assign(a4.style, { left: "3px", top: "302px", width: "398px", height: "64px" }),
        a2.append(h("div", "kf-gl-frame"), a3, a4));
      for (let a9 of [206, 262]) {
        let aa = h("div", "kf-gl-strip");
        ((aa.style.top = a9 + "px"), a2.appendChild(aa));
      }
      ((this.movie = new A(a2, "kf-gl-mc", nt)),
        d(a2, "kf-gl-name-title kf-orange", a.title),
        d(a2, "kf-wrap kf-gl-intro", a.intro),
        (this.level = d(a2, "kf-gl-level")),
        (this.prevBtn = y(a2, "kf-gl-arrow kf-gl-prev", "Thức trước", () => this.turn(-1))),
        (this.nextBtn = y(a2, "kf-gl-arrow kf-gl-next", "Thức sau", () => this.turn(1))),
        (this.learnBtn = y(a2, "kf-btn kf-btn-small kf-gl-learn", a.learn, () => this.openLearn())),
        (d(a2, "kf-gl-prop-title kf-orange", a.propTitle).style.whiteSpace = "pre"),
        (this.prop = d(a2, "kf-gl-prop")),
        (d(a2, "kf-gl-skill-title kf-orange", a.skillTitle).style.whiteSpace = "pre"),
        (this.skillAdd = d(a2, "kf-gl-skill-add")),
        (d(a2, "kf-gl-combo-text kf-orange", a.combo).style.whiteSpace = "pre"));
      let a5 = d(a2, "kf-gl-combo-link", a.special);
      g(a5, a0.special.mixSkills.map((ab) => this.skillInfo(ab).name).join(",\x20"));
      let a6 = h("div", "kf-gl-slots");
      ((this.mainIcon = h("img", "kf-gl-main")),
        (this.mainIcon.alt = ""),
        (this.mainIcon.draggable = !1),
        a6.appendChild(this.mainIcon),
        (this.mixButtons = st.map((ab, ac) => {
          let ad = h("div", "kf-gl-mix");
          (ad.setAttribute("role", "button"),
            (ad.style.left = ab + "px"),
            ad.addEventListener("click", () => this.clickMix(ac)));
          let ae = h("img", "hidden");
          ((ae.alt = ""), (ae.draggable = !1));
          let af = h("span", "skill-lv");
          (ad.append(ae, af), a6.appendChild(ad));
          let ag = { node: ad, img: ae, lv: af };
          return (this.bindMixDrag(ag, ac), ag);
        })),
        a2.appendChild(a6));
      let a7 = a1.readOnly ? { level: 0 } : {},
        a8 = (ab, ac) =>
          !!(
            a1.skillTip &&
            a1.skillTip(ab, () => {
              let ad = ac();
              return ad ? { skill: { id: ad, isLearn: 1, ...a7 } } : null;
            })
          );
      ((this.mainTip = a8(this.mainIcon, () => this.st.mainSkill)),
        (this.mixTip = this.mixButtons.map((ab, ac) =>
          a8(ab.node, () => (ac < this.st.unlock ? this.st.mix[ac] : 0)),
        )),
        (this.pick = h("div", "kf-gl-pick hidden")),
        a2.appendChild(this.pick),
        U.appendChild(a2),
        (this.learn = new _(E, "gl18", {
          learn: () => {
            let ab = this.rows[this.st.grade];
            a1.send(L.Gl18Learn, (ac) => ac.u8(ab ? ab.show : 0));
          },
          notice: a1.notice,
          alertRoot: a1.alertRoot,
          onClose: () => this.render(),
        })));
    }
    ["skillInfo"](p) {
      return this.data.skills.find((r) => r.id === p) || { id: p, name: String(p), icon: 0 };
    }
    ["itemInfo"](p) {
      return this.data.items.find((r) => r.id === p) || { id: p, name: String(p), icon: 0 };
    }
    ["open"]() {
      ((this.shown = !0),
        (this.follow = !0),
        this.api.send(L.Gl18View, (p) => p.u8(0)),
        this.render());
    }
    ["close"]() {
      ((this.shown = !1), this.learn.close(), this.movie.stop(), f(this.pick, !0));
    }
    ["turn"](p) {
      this.api.readOnly ||
        ((this.follow = !1), (this.view = Math.max(1, Math.min(j, this.view + p))), this.render());
    }
    ["openLearn"]() {
      if (this.api.readOnly) return;
      let p = this.st.grade + 1;
      if (this.view > p) {
        this.api.notice(a.skip);
        return;
      }
      if (this.view < p) {
        this.api.notice(a.already);
        return;
      }
      (this.api.send(L.Gl18View, (r) => r.u8(1)), this.learn.open(), this.render());
    }
    ["mixOpen"](p) {
      return p >= 0 && p < this.st.unlock && !this.api.readOnly;
    }
    ["sendMix"](p, r) {
      this.api.send(L.Gl18Mix, (s) => s.u8(p + 1).i32(r));
    }
    ["placeMix"](p, r) {
      if (!(!r || !this.mixOpen(p) || this.st.mix[p] === r)) {
        if (this.st.mix.includes(r)) {
          this.api.notice(a.dup);
          return;
        }
        this.sendMix(p, r);
      }
    }
    ["bindMixDrag"](p, r) {
      let s = p.node;
      (s.addEventListener("dragstart", (u) => {
        let x = this.st.mix[r];
        if (!this.mixOpen(r) || !x) {
          u.preventDefault();
          return;
        }
        ((this.dragFrom = r),
          (this.dropped = !1),
          f(this.pick, !0),
          u.dataTransfer &&
            ((u.dataTransfer.effectAllowed = "move"),
            u.dataTransfer.setData("text/plain", String(x))));
      }),
        s.addEventListener("dragover", (u) => {
          this.mixOpen(r) &&
            (this.dragFrom >= 0 || (this.api.dragSkill && this.api.dragSkill() !== 0)) &&
            u.preventDefault();
        }),
        s.addEventListener("drop", (u) => {
          (u.preventDefault(), this.dropMix(r));
        }),
        s.addEventListener("dragend", () => {
          let u = this.dragFrom,
            x = this.dropped;
          ((this.dragFrom = -1),
            (this.dropped = !1),
            u === r && !x && this.mixOpen(r) && this.st.mix[r] && this.sendMix(r, 0));
        }));
    }
    ["dropMix"](p) {
      let r = this.dragFrom;
      if (r >= 0) {
        if (((this.dropped = !0), r === p || !this.mixOpen(p))) return;
        let x = this.st.mix[r],
          C = this.st.mix[p];
        (this.sendMix(p, x), C && this.sendMix(r, C));
        return;
      }
      let u = this.api.takeDrop ? this.api.takeDrop() : 0;
      u && this.placeMix(p, u);
    }
    ["clickMix"](p) {
      if (!this.mixOpen(p)) return;
      let r = this.armed();
      if (r) {
        (f(this.pick, !0), this.api.clearPick && this.api.clearPick(), this.placeMix(p, r));
        return;
      }
      if (this.st.mix[p]) {
        this.sendMix(p, 0);
        return;
      }
      this.pick.textContent = "";
      for (let s of this.data.special.mixSkills) {
        let u = y(this.pick, "kf-gl-pick-row", this.skillInfo(s).name, () => {
          (f(this.pick, !0), this.placeMix(p, s));
        });
        u.type = "button";
      }
      f(this.pick, !1);
    }
    ["armed"]() {
      return this.api.readOnly || !this.api.picked || !(this.api.touch && this.api.touch())
        ? 0
        : this.api.picked() || 0;
    }
    ["setState"](p) {
      let r = p.grade !== this.st.grade;
      ((this.st = p),
        (this.follow || r) &&
          (this.view = Math.max(1, Math.min(j, p.grade + (this.api.readOnly ? 0 : 1)))),
        this.render());
    }
    ["onResult"](p) {
      p.op === $ &&
        (this.learn.onResult(p), p.status === P && ((this.follow = !0), this.learn.close()));
    }
    ["render"]() {
      let E = this.st,
        U = this.rows.find((a8) => a8.show === this.view);
      if (!U) return;
      (this.shown && this.movie.play("res/data/mc/18zhang/long" + this.view + ".swf"),
        (this.level.textContent = "Thức " + U.show + ":\x20" + U.name));
      let a0 = this.learn.visible,
        a1 = E.grade + 1;
      ((this.prevBtn.disabled = a0 || this.view <= 1),
        (this.nextBtn.disabled = a0 || this.view >= j || !!this.api.readOnly),
        (this.prevBtn.disabled = this.prevBtn.disabled || !!this.api.readOnly));
      let a2 = E.grade >= this.rows[this.rows.length - 1].grade;
      (this.view === a1
        ? ((this.learnBtn.textContent = a.learn), (this.learnBtn.disabled = a0 || a2))
        : this.view < a1
          ? ((this.learnBtn.textContent = a.learned), (this.learnBtn.disabled = !0))
          : ((this.learnBtn.textContent = a.notYet), (this.learnBtn.disabled = !0)),
        f(this.learnBtn, !!this.api.readOnly));
      let a3 = [
        [a.atk, U.attack],
        [a.def, U.defence],
        [a.hp, U.hp],
        [a.mp, U.mp],
        [a.pp, U.sp],
        [a.crit, U.crit],
        [a.dodge, U.dodge],
      ].filter((a8) => a8[1]);
      this.prop.textContent = "";
      let a4 = [h("div", "kf-gl-prop-row"), h("div", "kf-gl-prop-row")];
      (a3.forEach(([a8, a9], aa) => a4[aa >= 4 ? 1 : 0].appendChild(h("span", "", a8 + a9))),
        this.prop.append(...a4),
        (this.skillAdd.textContent = ""));
      for (let a8 of [a.party, a.gangster, a.other])
        this.skillAdd.append(
          h("b", "", a8),
          h("span", "kf-green", "："),
          h("i", "", "+" + U.skillGrade + a.layer + "\x20\x20"),
        );
      let a5 = this.skillInfo(E.mainSkill);
      (a5.icon > 0 ? (this.mainIcon.src = B(a5.icon)) : this.mainIcon.removeAttribute("src"),
        g(this.mainIcon, this.mainTip ? "" : a5.name),
        this.mainIcon.classList.toggle("kf-gray", E.grade < 6));
      let a6 = this.armed() !== 0;
      this.mixButtons.forEach((a9, aa) => {
        let ab = aa >= E.unlock,
          ac = E.mix[aa];
        if (
          (a9.node.classList.toggle("is-locked", ab),
          a9.node.setAttribute("aria-disabled", String(ab)),
          (a9.node.draggable = !ab && !!ac && !this.api.readOnly),
          a9.node.classList.toggle("is-armed", a6 && !ab),
          f(a9.img, ab || !ac),
          (a9.lv.textContent = !ab && ac && this.api.levelText ? this.api.levelText(ac) : ""),
          !ab && ac)
        ) {
          let ad = this.skillInfo(ac);
          ((a9.img.src = B(ad.icon)), g(a9.node, this.mixTip[aa] ? "" : ad.name));
        } else g(a9.node, "");
      });
      let a7 = this.rows[E.grade];
      if (a7 && this.learn.visible) {
        let a9 = this.itemInfo(a7.item),
          aa = E.have >= a7.itemCount,
          ab = a7.grade ? "Thức " + a7.grade + ":\x20" + a7.name : a.level70;
        this.learn.show({
          desc: a7.desc,
          lucky: E.lucky,
          luckyMax: a7.luckyMax,
          itemName: a9.name,
          itemIcon: a9.icon,
          itemEnough: aa,
          itemId: a7.item,
          itemHave: E.have,
          lines: [
            [{ text: a.cond }, { text: ab, tone: "ok" }],
            [{ text: a.cost }, { text: a9.name + a7.itemCount + a.unit, tone: aa ? "ok" : "bad" }],
            [{ text: a.copper + "\x20" + a7.copper + "\x20" + a.rate + a7.rateShow / 100 + "%" }],
          ],
        });
      }
    }
  };
export {
  h as a,
  d as b,
  y as c,
  f as d,
  B as e,
  I as f,
  A as g,
  L as h,
  gt as i,
  P as j,
  Q as k,
  Z as l,
  tt as m,
  it as n,
  mt as o,
  kt as p,
  xt as q,
  yt as r,
  vt as s,
  _ as t,
  T as u,
  R as v,
  a as w,
  z as x,
};
