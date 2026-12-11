import { x as e } from "./chunk-DUIZS5LM.js";
function ct(I, J) {
  let a0 = I.i32(),
    a1 = I.i32(),
    a2 = I.i32(),
    a3 = I.u8(),
    a4 = I.u8(),
    a5 = I.u8(),
    a6 = I.f64(),
    a7 = I.f64(),
    a8 = I.f64(),
    a9 = (a3 & 8) !== 0,
    aa = a9 ? 0 : a8,
    ab = a9 ? a8 : 0,
    ac = a6 > 0 ? a6 : 0;
  return {
    id: a0,
    icon: a1,
    effect: a2,
    flags: a3,
    status: a4,
    group: a5,
    at: J,
    span: ac,
    endAt: ac > 0 ? J + ac : 0,
    total: a7,
    value: aa,
    stacks: ab,
  };
}
var f = Object.freeze({
    天: "ngày",
    时: " giờ",
    分: "Phút",
    秒: " giây",
    "佩戴部位\x20\x20\x20武器": "Vị trí   Vũ khí",
    "装备阶数\x20\x20\x20唯一": "Cấp trang bị   Duy nhất",
    "使用等级\x20\x20\x20不限": "Cấp sử dụng   không ",
    "门派限制\x20\x20\x20不限": "Giới hạn phái   Không",
    游龙之刃描述:
      "Người đời chỉ biết Du Long Đao có từ thượng cổ, được luyện từ huyền thiết và nội đơn của thần thú, không ai biết rõ lai lịch thực sự của nó. Truyền thuyết đồn rằng: Du long xuất thế, thiên địa vạn biến, tranh đoạt vương giả.",
    "耐久度\x20\x20\x20\x20\x20永不磨损": "Độ bền     Vĩnh viễn",
    "强化等级\x20\x20\x20无法锻造": "Cấp cường hóa   Không thể rèn",
    基本属性: "Thuộc tính cơ bản",
    攻击: "Công",
    防御: "Phòng",
    暴击: "Bạo",
    闪避: "Né",
    特殊属性: "Thuộc tính đặc biệt",
    "【王威】：战斗时有额外5%的几率打出3倍暴击伤害":
      "[Vương Uy]: Tăng 5% sát thương bạo kích x3 khi chiến đấu",
    "【臣服】：战斗时有额外5%的几率将对手从坐骑上击落":
      "[Thần Phục]: Khi chiến đấu có xác suất 5% khiến đối thủ rơi khỏi thú cưỡi",
    游龙之刃冷却: "[Hồi chiêu]:   30 giây",
    "ItemTipData#剩余时间": "Thời gian chờ: ",
    "ItemTipData#剩余加成时间": "Thời gian thêm còn",
    "ItemTipData#剩余储量": "Còn lại: ",
    "ItemTipData#失效时间": "Có hiệu lực đến: ",
  }),
  O = "Hiện BUFF",
  U = "Mở dòng BUFF",
  B = "Ẩn BUFF",
  D = "Đã nhận trạng thái tăng thêm",
  L = "Trạng thái chưa nhận",
  k = f["ItemTipData#剩余时间"],
  P = f["ItemTipData#剩余储量"],
  H = f["ItemTipData#失效时间"],
  W = f["天"],
  X = f["时"],
  G = f["分"],
  K = f["秒"],
  V = "#ffe21d",
  _ = "#ffffff",
  b = "#ff0000",
  Y = "#9933fa",
  S = "#ff9912",
  $ = 3,
  j = 4200;
function z(i) {
  let l = Math.max(0, Math.floor(i)),
    p = Math.floor(l / 86400),
    r = Math.floor((l % 86400) / 3600),
    u = Math.floor(((l % 86400) % 3600) / 60),
    w = Math.floor(((l % 86400) % 3600) % 60),
    F = "";
  return (
    p > 0 && (F += p + W),
    r > 0 && (F += r + X),
    u > 0 && (F += u + G),
    w > 0 && (F += w + K),
    F
  );
}
function q(h) {
  let i = h.getMinutes();
  return (
    h.getDate() +
    "-" +
    (h.getMonth() + 1) +
    "-" +
    h.getFullYear() +
    "\x20\x20" +
    h.getHours() +
    ":" +
    (i < 10 ? "0" + i : i)
  );
}
function m(i, l, p, r) {
  let u = [];
  if ((l && u.push({ text: l.desc || "", color: _ }), i)) {
    i.note && u.push({ text: i.note, color: b });
    let w = i.endAt > 0 ? i.endAt - p : 0,
      F = i.group === $;
    (!F && (i.flags & 1) !== 0 && w >= 1000 && u.push({ text: k + z(w / 1000), color: _ }),
      i.value > 0 && u.push({ text: P + i.value, color: _ }),
      F && w > 0 && u.push({ text: H + q(new Date(r + w)), color: b }));
  }
  return { name: l ? l.name : "", lines: u };
}
function N(h, i) {
  return h === j && i.name ? Z(i.name) : [{ text: i.name, color: V }, ...i.lines];
}
function Z(h) {
  let i = _;
  return [
    { text: h, color: Y, kind: "title" },
    { text: "", color: i, kind: "gap" },
    { text: f["佩戴部位   武器"], color: i },
    { text: f["装备阶数   唯一"], color: i },
    { text: f["使用等级   不限"], color: i },
    { text: f["门派限制   不限"], color: i },
    { text: f["游龙之刃描述"], color: i, kind: "desc" },
    { text: f["耐久度     永不磨损"], color: i },
    { text: f["强化等级   无法锻造"], color: i },
    { text: f["基本属性"], color: S },
    { text: "\x20\x20" + f["攻击"] + "+500", color: i },
    { text: "\x20\x20" + f["防御"] + "+250", color: i },
    { text: "\x20\x20" + f["暴击"] + "+100", color: i },
    { text: "\x20\x20" + f["闪避"] + "+100", color: i },
    { text: f["特殊属性"], color: S },
    { text: "\x20\x20" + f["【王威】：战斗时有额外5%的几率打出3倍暴击伤害"], color: i },
    { text: "\x20\x20" + f["【臣服】：战斗时有额外5%的几率将对手从坐骑上击落"], color: i },
    { text: "\x20\x20" + f["游龙之刃冷却"], color: i },
  ];
}
var T = 5,
  C = 37,
  x = 40,
  Q = 3,
  v = 35,
  tt = 5,
  ot = 120,
  et = 103,
  M = [6001, 6003, 4100, 3001, 4200],
  st = [3001, 3002, 3003, 3101, 3102, 3103],
  g = "icons",
  E = "list",
  R = "none";
function d(h, i, l) {
  let n = document.createElement(h);
  return ((n.className = i), l !== void 0 && (n.textContent = l), n);
}
function it(h) {
  return e("/res/data/ico_jpg/icon_" + h + ".jpg");
}
function nt(h, i, l) {
  typeof h.style.setProperty == "function" ? h.style.setProperty(i, l) : (h.style[i] = l);
}
var A = class {
  constructor(h, i) {
    ((this.store = i),
      (this.mode = g),
      (this.rev = -1),
      (this.textRev = -1),
      (this.faces = []),
      (this.hover = null),
      (this.root = d("div", "buff-root")));
    let l = d("div", "buff-mask");
    ((this.icons = d("div", "buff-icons")),
      (this.list = d("div", "buff-list")),
      (this.listBody = d("div", "buff-list-body")),
      this.list.append(this.listBody),
      l.append(this.icons, this.list),
      (this.toggle = d("button", "buff-toggle")),
      (this.toggle.type = "button"),
      this.toggle.setAttribute("aria-label", "BUFF"),
      (this.menu = d("div", "buff-menu hidden")));
    let p = (u, w) => {
      let F = d("button", "buff-btn2", u);
      ((F.type = "button"),
        F.addEventListener("click", () => {
          (F.blur(), this.menu.classList.add("hidden"), this.setMode(w));
        }),
        this.menu.append(F));
    };
    (p(O, g),
      p(U, E),
      p(B, R),
      this.toggle.addEventListener("click", () => {
        (this.toggle.blur(), this.menu.classList.toggle("hidden"));
      }),
      (this.tip = d("div", "buff-tip hidden")),
      this.root.append(l, this.toggle, this.menu));
    let r = h.querySelector(".minimap-panel");
    (r
      ? r.appendChild(this.root)
      : (this.root.classList.add("buff-root-float"), h.appendChild(this.root)),
      h.appendChild(this.tip),
      this.setMode(g));
  }
  ["setMode"](h) {
    if (
      ((this.mode = h),
      this.root.classList.toggle("is-list", h === E),
      this.root.classList.toggle("is-none", h === R),
      h === E)
    ) {
      for (let i of M) this.store.ask(i);
    }
    this.hideTip();
  }
  ["sync"]() {
    let r = this.store;
    if (this.rev === r.selfRev && this.textRev === r.textRev) return;
    ((this.rev = r.selfRev), (this.textRev = r.textRev));
    let u = this.hover ? this.hover.id : 0,
      w = this.hover ? this.hover.entry !== null : !1;
    ((this.faces.length = 0),
      (this.hover = null),
      (this.icons.textContent = ""),
      (this.listBody.textContent = ""));
    let F = r.bar.filter((a2) => (a2.flags & 4) !== 0);
    F.forEach((a2, a3) => {
      let a4 = this.face(a2, a2.id, a2.icon, !1);
      ((a4.node.style.left = (a3 % T) * C + "px"),
        (a4.node.style.top = Math.floor(a3 / T) * C + "px"),
        this.icons.append(a4.node));
    });
    let I = Math.ceil(F.length / T);
    this.listBody.append(this.title(D, 5));
    for (let a2 = 0; a2 < I * T; a2++)
      this.listBody.append(this.slot((a2 % T) * x + 5, Math.floor(a2 / T) * x + 25));
    F.forEach((a3, a4) => {
      let a5 = this.face(a3, a3.id, a3.icon, !1);
      ((a5.node.style.left = (a4 % T) * x + 7 + "px"),
        (a5.node.style.top = Math.floor(a4 / T) * x + 27 + "px"),
        this.listBody.append(a5.node));
    });
    let J = 25 + (I > 0 ? (I - 1) * x + 39 : 0);
    this.listBody.append(this.title(L, J));
    let a0 = r.own.some((a3) => st.includes(a3.id)),
      a1 = M.filter((a3) => (a3 === 3001 ? !a0 : !r.own.some((a4) => a4.id === a3)));
    for (let a3 = 0; a3 < T; a3++) this.listBody.append(this.slot(a3 * x + 5, J + 25));
    if (
      (a1.forEach((a4, a5) => {
        let a6 = r.texts.get(a4),
          a7 = this.face(null, a4, a6 ? a6.icon : 0, !0);
        ((a7.node.style.left = a5 * x + 7 + "px"),
          (a7.node.style.top = J + 27 + "px"),
          this.listBody.append(a7.node));
      }),
      (this.list.style.height = J + 75 + "px"),
      u !== 0)
    ) {
      let a4 = this.faces.find((a5) => a5.id === u && (a5.entry !== null) === w && this.shown(a5));
      a4 ? ((this.hover = a4), this.fillTip(performance.now())) : this.hideTip();
    }
  }
  ["shown"](h) {
    let i = h.node.parentNode === this.listBody;
    return this.mode === E ? i : this.mode === g && !i;
  }
  ["title"](h, i) {
    let l = d("div", "buff-title", h);
    return ((l.style.top = i + "px"), l);
  }
  ["slot"](h, i) {
    let l = d("div", "buff-slot");
    return ((l.style.left = h + "px"), (l.style.top = i + "px"), l);
  }
  ["face"](i, r, u, w) {
    let F = d("div", w ? "buff-face is-gray" : "buff-face");
    if (u > 0) {
      let a0 = d("img", "buff-face-img");
      ((a0.alt = ""), (a0.draggable = !1), (a0.src = it(u)), F.append(a0));
    }
    let I = d("div", "buff-cd");
    (F.append(I), i && i.stacks > 0 && F.append(d("div", "buff-stack", String(i.stacks))));
    let J = { node: F, cd: I, entry: i, id: r };
    return (
      this.faces.push(J),
      F.addEventListener("mouseenter", () => this.showTip(J)),
      F.addEventListener("mouseleave", () => {
        this.hover === J && this.hideTip();
      }),
      J
    );
  }
  ["tick"](h) {
    this.sync();
    for (let i of this.faces) {
      let l = i.entry,
        p = 0;
      l &&
        l.span > 0 &&
        l.endAt > h &&
        (l.flags & 1) !== 0 &&
        l.group !== Q &&
        (p = Math.min(1, (l.endAt - h) / l.span));
      let r = p > 0 ? p.toFixed(3) : "0";
      i.cdText !== r && ((i.cdText = r), nt(i.cd, "--cd", r));
    }
  }
  ["describe"](h, i) {
    return m(h.entry, this.store.texts.get(h.id), i, Date.now());
  }
  ["showTip"](h) {
    ((this.hover = h), this.fillTip(performance.now()));
  }
  ["hideTip"]() {
    ((this.hover = null), (this.tipKey = ""), this.tip.classList.add("hidden"));
  }
  ["fillTip"](i) {
    let p = this.hover,
      r = this.store.texts.get(p.id),
      u = m(p.entry, r, i, Date.now());
    if (!u.name) {
      this.tip.classList.add("hidden");
      return;
    }
    let w = N(p.id, u),
      F = p.id + "\x0a" + w.map((I) => I.text).join("\x0a");
    if (F !== this.tipKey) {
      ((this.tipKey = F), (this.tip.textContent = ""));
      let I = this.tip;
      (w.findIndex((J) => J.kind === "desc") > 0 &&
        ((I = d("div", "buff-tip-top")), (I.style.minHeight = et + "px"), this.tip.append(I)),
        w.forEach((J, a0) => {
          let a1 = a0 === 0 ? "buff-tip-row buff-tip-name" : "buff-tip-row buff-tip-line",
            a2 = d("div", J.kind === "title" ? a1 + " buff-tip-title" : a1, J.text);
          if (((a2.style.color = J.color), J.kind === "desc")) {
            ((I = this.tip), I.append(a2, d("div", "buff-tip-rule")));
            return;
          }
          I.append(a2);
        }));
    }
    (this.tip.classList.remove("hidden"), this.placeTip(p.node));
  }
  ["placeTip"](u) {
    let w = this.tip.offsetWidth || 0,
      F = this.tip.offsetHeight || 0,
      I = typeof window < "u" ? window.innerWidth : 0,
      J = typeof window < "u" ? window.innerHeight : 0,
      a0 =
        typeof u.getBoundingClientRect == "function"
          ? u.getBoundingClientRect()
          : { left: 0, top: 0 },
      a1 = Math.round(a0.left),
      a2 = Math.round(a0.top),
      a3 = I > 0 && w > I - a1 - v ? a1 - w : a1 + v,
      a4 = J > 0 && F > J - a2 - v ? a2 - F : a2 + tt;
    (a4 < 0 && (a4 = ot),
      J > 0 && a4 + F > J && (a4 = Math.max(0, J - F)),
      (this.tip.style.left = a3 + "px"),
      (this.tip.style.top = a4 + "px"));
  }
};
export { ct as a, f as b, D as c, m as d, N as e, it as f, A as g };
