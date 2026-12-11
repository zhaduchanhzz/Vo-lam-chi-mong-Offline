import { d as h } from "./chunk-6R4OMS7L.js";
import { i, s as n, t as o } from "./chunk-M2HFZX25.js";
import { x as r } from "./chunk-DUIZS5LM.js";
var d = "Nhiệm vụ",
  m = "Vận tiêu thường ngày của cá nhân",
  N = "Vận tiêu thường ngày của Bang hội",
  P = "Nâng Tiêu Xa",
  C = "Xin lỗi, chỉ có Bang chủ mới được xem tin và nâng cấp Tiêu Xa",
  I = "Mời chọn Tiêu Xa",
  G = "Chọn điểm vận Tiêu",
  b = "Xem lộ trình Tiêu",
  R = "Nhận điều kiện nhiệm vụ:",
  S = "Phần thưởng hoàn thành nhiệm vụ: ",
  v = "Đến Tiêu Cục",
  O = "Nhận nhiệm vụ vận tiêu",
  f = "Giới thiệu Vận tiêu",
  V = "Thuộc tính Tiêu Xa:",
  F = "Mỗi phút hồi phục: ",
  y = "Tốc độ chạy: ",
  M = "Tiêu Xa bị cướp, phạt:",
  U = "1. Tiêu bị cướp, trừ điểm cống hiến cá nhân vận tiêu:",
  X = " điểm",
  H = "2. Tiêu bị cướp, trừ tiền bảo đảm vận tiêu của người vận tiêu nộp",
  B = "3. Tiêu bị cướp, trừ quỹ cống hiến B.H người vận tiêu 1 Lệnh Bài",
  D = "(Chú ý: Tiêu Xa dưới Đích Lô,cướp không được nhận thưởng)",
  k = "Cấp nhân vật",
  K = "Đồng trong Túi cá nhân: ",
  $ = "Cống hiến cá nhân: ",
  w = "Exp: ",
  W = "Chân khí: ",
  j = " Đồng: ",
  z = "Chọn 1 phần thưởng đạo cụ cửa hàng",
  Y = "Có Võ Lâm Lệnh: quà giao tiêu x2",
  Z = "Võ Lâm Lệnh x2",
  q = "Phần thưởng: ",
  Q = Object.freeze([
    { gold: !0, text: "Vận tiêu cần chú ý: " },
    { text: "Trong lúc vận tiêu xin hãy lưu ý tập kích từ người chơi khác, " },
    { text: "nếu bị tập kích trước khi đến đích cũng xem là vận tiêu thất bại. " },
    { text: "Vận tiêu thất bại sẽ không trả lại phí đã nộp khi nhận tiêu, hãy cẩn thận." },
    { gold: !0, text: "Quy tắc cướp tiêu:" },
    { text: "1. Cấp người chơi từ 50 trở lên mới được cướp tiêu." },
    { text: "2. Chỉ thể cướp Tiêu Xa trên mức Đích Lô mới được nhận thưởng." },
    { text: "3. Mỗi người chơi chỉ được cướp 5 lần Tiêu Xa mỗi ngày." },
  ]),
  J = "Đồng ý",
  nn = "Hủy",
  tn = "Tên Tiêu Xa",
  on = "Đồng ý Sửa",
  cn = "Cấp Tiêu Xa",
  en = "Thuộc tính Tiêu Xa",
  pn = "Nâng cấp tiêu hao",
  rn = "Cấp Tiêu Xa càng cao, phần thưởng vận tiêu càng cao",
  hn = "Nhập tên Tiêu Xa",
  sn = "SL Tiêu Xa",
  xn = "Tốc độ chạy của Tiêu Xa",
  gn = "Tốc độ hồi SL của Tiêu Xa",
  an = "Không để trống tên Tiêu Xa ",
  Tn = "Tên Tiêu Xa ít nhất 2 chữ",
  _n = "Đồng",
  un = "Mời nhiệm vụ vận tiêu bang hội",
  En = "Nhận nhiệm vụ",
  Ln = "Mời Vận tiêu bang hội hằng ngày",
  An = "Bang chủ",
  ln = " đã nhận NV Vận tiêu BH",
  dn = "Mong có thể tham gia n.vụ Vận tiêu Bang",
  mn = "Phần thưởng hoàn thành nhiệm vụ",
  Nn = "Exp",
  Pn = " đồng",
  Cn = "Chân Khí",
  In = "Chọn 1 đạo cụ",
  Gn = "Đếm ngược thời gian nhận nhiệm vụ",
  bn = " giây",
  Rn = "Quá",
  Sn = Object.freeze([
    "Hiện đang trong trạng thái vận tiêu cá nhân",
    "Xác nhận hủy nhiệm vụ vận tiêu cá nhân lần này",
    "Có tham gia nhiệm vụ Vận tiêu bang hội hằng ngày không",
  ]),
  vn = Object.freeze([
    "Hiện đang trong phó bản",
    "Xác nhận rời khỏi phó bản",
    "Có tham gia nhiệm vụ Vận tiêu bang hội hằng ngày lần nầy không",
  ]),
  On = "Truyền tống địa điểm vận tiêu",
  fn = "Phần thưởng vận tiêu",
  Vn = "Xin chọn 1 vật phẩm thưởng",
  Fn = "Thưởng Exp",
  yn = "Cống hiến",
  Mn = "Hoàn thành nhiệm vụ",
  Un = "Ngài đã nhận nhiệm vụ Vận tiêu bang hội, đưa Tiêu Xa đến điểm đến trong 30 phút.",
  Xn = "Nhiệm vụ vận tiêu lần này thất bại, xin hủy nhiệm vụ trước rồi nhận lại.",
  Hn =
    "Trong $0 phút hãy trở về phạm vi $1 ô Tiêu Xa, nếu không sẽ thoát nhiệm vụ Vận tiêuụ<br>Vị trí Tiêu Xa: $2<br>Đếm ngược: $3 giây",
  Bn = "Vận tiêu cá nhân",
  Dn = "Vận tiêu bang hội",
  kn = "Bang hội",
  Kn = "Đồng ý hủy nhiệm vụ Vận tiêu lần này?",
  $n = "Tương Dương Tổng Tiêu Đầu Hàn Nã Sơn nhờ các vị hiệp sĩ hộ tống tiêu xa đến: ",
  wn = "Tương Dương Tổng Tiêu Đầu Hàn Nã Sơn có chuyện cần nhờ, mau đến giúp đỡ",
  Wn = "Cờ bang",
  jn = Object.freeze(["Tên", "Tọa độ", "Tên cờ bang", "Cấp", "Bang hội", "SL (cờ)"]),
  zn = Object.freeze(["Tất cả", "Bổn bang", "Bang", "Trống"]),
  Yn = "Cắm cờ bang",
  Zn = "Cắm cờ bang thành công",
  qn = "Đổi tên cờ",
  Qn = "Đổi cờ",
  Jn = "Tên cờ",
  nt = "Cấp cờ bang",
  tt = "Nhập tên cờ mới: ",
  ot = "Đổi tên cờ bang cần 10000000 đồng\nTên cờ bang từ 2-6 chữ",
  ct = "Tên cờ bang không được để trống",
  et = "Tên cờ bang ít nhất 2 chữ",
  it = "Giúp đỡ",
  pt = "Thăng cấp",
  rt = "Bang đã cắm cờ",
  ht = "Tối đa có thể cắm $0 cờ",
  st = " cờ",
  xt = "Trống",
  gt = "Khác",
  at = "Cấp",
  Tt = "Cấp cờ bang đã đạt tối đa, không thể thăng cấp nữa",
  _t = "Vào giao diện cờ bang",
  ut = "Thăng cấp Bang",
  Et = "Nâng cấp",
  Lt = "Nâng cấp cố định cờ",
  At = "Màu cũ",
  lt = "Tiền đồng:\nThanh Long:\nBạch Hổ:\nChu Tước:\nHuyền Vũ:",
  dt = "Đỏ:\nVàng:\nXanh:",
  mt = "Hãy chọn cờ bang cấp $0, bạn có thể chọn tiếp tục sử dụng cờ ban đầu để nâng cấp.",
  Nt = "Đổi",
  Pt = "R：\nG：\nB：",
  Ct = "Đỏ:\nVàng:\nXanh:",
  It = "Bang hội đạt cấp $0,\ncó thể đổi cờ bang cấp $1.\n\nCần 20000000 đồng để đổi.",
  Gt = "[Bang] $0",
  bt = Object.freeze({
    name: "Tên cờ: [$0]",
    guild: "Thuộc bang: [$0]",
    level: "Cấp cờ: [$0]",
    ownNear: "Gần đây có cờ của bang hội.",
    otherNear: "Gần đây có cờ của bang hội khác.",
    ownExp: "Trong phạm vi cờ bang, kinh nghiệm đánh quái được cộng thêm.",
    otherExp: "Thành viên bang ở gần kinh nghiệm đánh quái sẽ được cộng thêm.",
    dazuo: "Tăng tốc độ nhận kinh nghiệm và chân khí khi ngồi thiền",
  });
function Rt(s) {
  return String(Math.round(Number(s) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function St(s, A) {
  return s.replace(/\$(\d)/g, (a0, a1) => String(A[Number(a1)] ?? ""));
}
function p(s, A = "", a0 = "") {
  let a1 = document.createElement(s);
  return (A && (a1.className = A), a0 !== "" && (a1.textContent = a0), a1);
}
function yt(s, A, a0, a1, a2) {
  return (
    (s.style.left = A + "px"),
    (s.style.top = a0 + "px"),
    a1 !== void 0 && (s.style.width = a1 + "px"),
    a2 !== void 0 && (s.style.height = a2 + "px"),
    s
  );
}
function a(s, A, a0) {
  let a1 = p("button", s, A);
  return (
    (a1.type = "button"),
    a1.addEventListener("click", () => {
      (a1.blur(), a0());
    }),
    a1
  );
}
function g(s, A) {
  s.classList.toggle("hidden", A);
}
function L(s) {
  s.textContent = "";
}
function Mt(s, A) {
  L(s);
  for (let a0 of String(A).split(/<br\s*\/?>|\n/i)) s.append(p("div", "", a0));
}
function Ut(s) {
  let A = p("div", "pt-line");
  for (let [a0, a1] of s) A.append(p("span", a1 || "", String(a0)));
  return A;
}
function Xt(s) {
  let A = p("div", "pt-slot"),
    a0 = p("div", "pt-slot-icon");
  return (
    s.icon > 0 &&
      (a0.style.backgroundImage =
        'url("' + r("/res/data/ico_jpg/icon_" + Math.floor(s.icon) + ".jpg") + "\x22)"),
    A.append(a0),
    s.count > 1 && A.append(p("span", "pt-slot-count", String(s.count))),
    h(A, () => s),
    (A.dataset.item = String(s.id)),
    A
  );
}
function l(s, A) {
  let a0 = !1,
    a1 = 0,
    a2 = 0;
  (s.addEventListener("pointerdown", (a4) => {
    if (a4.button !== 0 || (a4.target && a4.target.tagName === "BUTTON")) return;
    let a5 = A.getBoundingClientRect();
    ((a0 = !0),
      (a1 = a4.clientX - a5.left),
      (a2 = a4.clientY - a5.top),
      s.setPointerCapture(a4.pointerId));
  }),
    s.addEventListener("pointermove", (a4) => {
      if (!a0) return;
      let a5 = A.getBoundingClientRect(),
        a6 = Math.max(0, window.innerWidth - a5.width),
        a7 = Math.max(0, window.innerHeight - 40);
      ((A.style.left = Math.min(Math.max(a4.clientX - a1, 0), a6) + "px"),
        (A.style.top = Math.min(Math.max(a4.clientY - a2, 0), a7) + "px"),
        (A.style.margin = "0"));
    }));
  let a3 = (a4) => {
    a0 && ((a0 = !1), s.releasePointerCapture(a4.pointerId));
  };
  (s.addEventListener("pointerup", a3), s.addEventListener("pointercancel", a3));
}
function Ht(s, A) {
  let a0 = p("div", "pt-panel " + A.cls + " hidden");
  ((a0.style.width = A.width + "px"),
    (a0.style.height = A.height + "px"),
    (a0.style.margin = -Math.round(A.height / 2) + "px 0 0 " + -Math.round(A.width / 2) + "px"));
  let a1 = p("div", "pt-head pt-skin");
  a1.append(p("span", "pt-title-text", A.title));
  let a2 = p("div", "pt-body pt-skin");
  a2.style.height = A.height - 33 + "px";
  let a3 = {
      root: a0,
      body: a2,
      get visible() {
        return !a0.classList.contains("hidden");
      },
      open() {
        (o()
          ? n(a0) && i(a0)
          : ((a0.style.left = ""),
            (a0.style.top = ""),
            (a0.style.margin =
              -Math.round(A.height / 2) + "px 0 0 " + -Math.round(A.width / 2) + "px")),
          a0.classList.remove("hidden"),
          i(a0));
      },
      close() {
        a0.classList.contains("hidden") || (a0.classList.add("hidden"), A.onClose && A.onClose());
      },
    },
    a4 = a("pt-close", "", () => a3.close());
  return (
    a4.setAttribute("aria-label", "Đóng"),
    a1.append(a4),
    a0.append(a1, a2),
    l(a1, a0),
    s.appendChild(a0),
    a3
  );
}
function Bt(s) {
  let A = p("span", "pt-label pt-drop-text", ""),
    a0 = a("pt-drop-btn", "", () => g(a1, !a1.classList.contains("hidden"))),
    a1 = p("div", "pt-drop pt-skin hidden");
  return {
    text: A,
    btn: a0,
    list: a1,
    set(a2, a3) {
      (L(a1),
        a2.forEach((a4, a5) => {
          let a6 = a("pt-drop-item" + (a4.dim ? " is-dim" : ""), a4.label, () => {
            (g(a1, !0), s(a5));
          });
          a1.append(a6);
        }),
        (A.textContent = a2[a3] ? a2[a3].label : ""));
    },
    close() {
      g(a1, !0);
    },
  };
}
export {
  p as a,
  yt as b,
  a as c,
  g as d,
  L as e,
  Mt as f,
  Ut as g,
  Xt as h,
  Ht as i,
  Bt as j,
  d as k,
  m as l,
  N as m,
  P as n,
  C as o,
  I as p,
  G as q,
  b as r,
  R as s,
  S as t,
  v as u,
  O as v,
  f as w,
  V as x,
  F as y,
  y as z,
  M as A,
  U as B,
  X as C,
  H as D,
  B as E,
  D as F,
  k as G,
  K as H,
  $ as I,
  w as J,
  W as K,
  j as L,
  z as M,
  Y as N,
  Z as O,
  q as P,
  Q,
  J as R,
  nn as S,
  tn as T,
  on as U,
  cn as V,
  en as W,
  pn as X,
  rn as Y,
  hn as Z,
  sn as _,
  xn as $,
  gn as aa,
  an as ba,
  Tn as ca,
  _n as da,
  un as ea,
  En as fa,
  Ln as ga,
  An as ha,
  ln as ia,
  dn as ja,
  mn as ka,
  Nn as la,
  Pn as ma,
  Cn as na,
  In as oa,
  Gn as pa,
  bn as qa,
  Rn as ra,
  Sn as sa,
  vn as ta,
  On as ua,
  fn as va,
  Vn as wa,
  Fn as xa,
  yn as ya,
  Mn as za,
  Un as Aa,
  Xn as Ba,
  Hn as Ca,
  Bn as Da,
  Dn as Ea,
  kn as Fa,
  Kn as Ga,
  $n as Ha,
  wn as Ia,
  Wn as Ja,
  jn as Ka,
  Yn as La,
  Zn as Ma,
  qn as Na,
  Qn as Oa,
  Jn as Pa,
  nt as Qa,
  tt as Ra,
  ot as Sa,
  ct as Ta,
  et as Ua,
  it as Va,
  pt as Wa,
  rt as Xa,
  ht as Ya,
  st as Za,
  xt as _a,
  gt as $a,
  at as ab,
  Tt as bb,
  _t as cb,
  ut as db,
  Et as eb,
  Lt as fb,
  At as gb,
  lt as hb,
  dt as ib,
  mt as jb,
  Nt as kb,
  Pt as lb,
  Ct as mb,
  It as nb,
  Gt as ob,
  bt as pb,
  Rt as qb,
  St as rb,
};
