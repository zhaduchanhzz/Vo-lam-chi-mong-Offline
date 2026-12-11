import { a as c, b as d, d as e } from "./chunk-BKTFZTJR.js";
import {
  A as f,
  B as g,
  C as h,
  D as i,
  E as j,
  F as k,
  G as l,
  H as m,
  I as n,
  J as o,
  K as p,
  L as q,
  N as r,
  O as s,
  P as t,
  Q as u,
  a as v,
  b as x,
  c as y,
  d as z,
  e as A,
  f as B,
  g as C,
  h as D,
  i as E,
  j as F,
  k as G,
  l as H,
  m as I,
  n as J,
  o as K,
  p as L,
  q as M,
  r as O,
  s as P,
  t as Q,
  u as R,
  v as S,
  w as T,
  x as U,
  y as V,
  z as W,
} from "./chunk-RDTCHREO.js";
import {
  b as X,
  c as Y,
  d as Z,
  e as a0,
  f as a1,
  g as a2,
  h as a3,
  i as a4,
  j as a5,
  k as a6,
  l as a7,
  m as a8,
  n as a9,
  p as ab,
} from "./chunk-VQU7IAVJ.js";
import { c as ad, d as ae, h as af } from "./chunk-MJOOGOQ6.js";
import { a as ag, b as ah, c as aj, d as ak } from "./chunk-JCWZ3BKM.js";
import { c as am } from "./chunk-QZCL2KT6.js";
import { d as ap } from "./chunk-IBJSLRJ3.js";
import { a as aq } from "./chunk-CUU4BHRS.js";
import { g as as, h as at, i as av } from "./chunk-4R5XLBLK.js";
import { e as aw } from "./chunk-7POM45SP.js";
import { a as ax } from "./chunk-PZ4QCT6Y.js";
import { d as ay, e as az, g as aA } from "./chunk-RT7KKQA7.js";
import { a as aB } from "./chunk-53P25WNB.js";
import {
  A as aC,
  B as aD,
  C as aE,
  D as aF,
  E as aG,
  F as aH,
  G as aI,
  a as aJ,
  b as aK,
  c as aL,
  q as aM,
  r as aN,
  t as aO,
  u as aP,
  v as aQ,
  z as aR,
} from "./chunk-IHQ6HGSG.js";
import { a as aS, b as aT, c as aU, k as aV, m as aW } from "./chunk-MBGQJ7I7.js";
import { a as aX, d as aY, s as aZ, t as b0 } from "./chunk-ZJQM76WU.js";
import { a as b1 } from "./chunk-NP2TEURA.js";
import { b as b2 } from "./chunk-NN7TV2QZ.js";
import { a as b3 } from "./chunk-22EERFU2.js";
import { A as b4, F as b5, d as b6, x as b7 } from "./chunk-DUIZS5LM.js";
var hu = "[Bang hội]",
  fu = Object.freeze([
    {
      mode: 0,
      key: "peace",
      tone: "yellow",
      tipTone: "white",
      line: "[Hòa bình] Bạn không thể PK với bất kỳ ai.",
      tip: ["Loại hiện tại: Hoà Bình", "Không gây sát thương cho bất cứ ai"],
    },
    {
      mode: 1,
      key: "team",
      tone: "blue",
      tipTone: "blue",
      line: "[Tổ đội] Bạn không thể PK với người cùng nhóm.",
      tip: ["Loại hiện tại: Tổ đội", "Không gây sát thương cho thành viên nhóm"],
    },
    {
      mode: 2,
      key: "party",
      tone: "green",
      tipTone: "green",
      line: "[Bang hội] Bạn không thể PK với người cùng bang.",
      tip: ["Loại hiện tại: Bang", "Không gây sát thương cho thành viên bang"],
    },
    {
      mode: 3,
      key: "all",
      tone: "red",
      tipTone: "red",
      line: "[Toàn thể] Bạn có thể PK với tất cả người chơi khác.",
      tip: ["Loại hiện tại: Chung", "Gây sát thương với bất kỳ ai"],
    },
  ]),
  pu = "Nhấp đổi PK",
  du = "[Hướng dẫn PK]",
  gu = Object.freeze([
    {
      tone: "red",
      lines: [
        " Sau khi chọn dạng PK，chuột trái vào mục tiêu để PK",
        " Đưa chiêu thức vào thanh kỹ năng，nhấn SHIFT+1-9 để PK ",
      ],
    },
    {
      tone: "green",
      lines: [
        " SHIFT+chuột trái để nhảy, khi nhảy có thể giúp né đòn ",
        "Sẽ không làm gián đoạn khoá mục tiêu của bạn",
      ],
    },
    {
      tone: "yellow",
      lines: [
        "Đơn giản chỉ cần，không ngừng giữ SHIFT+kĩ năng phát ra công kích，sau khi nhìn thấy quả khí công đối phương",
        "，chú ý nhảy để né tránh, có thể hoàn thành một PK đẹp",
      ],
    },
  ]);
function vo(b8, b9) {
  return b8.team.has(b9.id);
}
function Co(b8, b9) {
  return b8.guildTag !== "" && b8.guildTags !== void 0 && b8.guildTags.get(b9.id) === b8.guildTag;
}
function mu(b8, b9) {
  if (!b9 || b9.kind !== aO || b9.isSelf || b9.dead) return !1;
  switch (b8.mode) {
    case 1:
      return !vo(b8, b9);
    case 2:
      return !Co(b8, b9);
    case 3:
      return !0;
    default:
      return !1;
  }
}
var sl = 80005,
  ol = 80002,
  al = 80003;
function ku(b8, b9) {
  return b8 ? b8.some((bb) => bb.id === sl || (b9 && (bb.id === ol || bb.id === al))) : !1;
}
var yu = "Chưa gia nhập bang, không thể tấn công cờ bang",
  xu = "Bản đồ này cấm PK";
function bu(b8, b9) {
  return !!b8 && b8.permitPvp === !1 && !b9;
}
function Tu(b8, b9, bb) {
  return bb ? av : vo(b8, b9) ? as : Co(b8, b9) ? at : null;
}
function Au(b8, b9) {
  let bb = [
    "Khi bạn bị người khác đánh bại, độ thù hận với người này sẽ +1",
    "Khi bạn đánh bại người khác, thù hận với người chơi này sẽ -1",
  ];
  return (
    b9 < 0
      ? bb.push("Hiện tại đã đánh bại " + b8 + "\x20" + -b9 + " lần")
      : b9 > 0 && bb.push("Bạn bị " + b8 + " đánh bại " + b9 + " lần"),
    bb.join("\x0a")
  );
}
function Lo(b8, b9 = 120) {
  let bb = 0,
    bd = null;
  return {
    them(be) {
      ((bb += be),
        bd === null &&
          (bd = setTimeout(() => {
            let bf = bb;
            ((bb = 0), (bd = null), b8(bf));
          }, b9)));
    },
    xoa() {
      (clearTimeout(bd), (bb = 0), (bd = null));
    },
  };
}
var Io = 1,
  Oo = 2;
function Zn(b8) {
  let b9 = 0;
  for (let bb = b8.length - 1; bb >= 0; bb--)
    if (b8[bb].kind === aM) {
      let bd = b8[bb].avatar;
      (Number.isInteger(bd) && (b9 = bd & (Io | Oo)), b8.splice(bb, 1));
    }
  return b9;
}
function Mu(b8) {
  return ((b8 && typeof b8.langba == "number" ? b8.langba : 0) & (b8.onMount ? Oo : Io)) !== 0;
}
function Jn(b8) {
  let b9 = 0;
  for (let bb = b8.length - 1; bb >= 0; bb--)
    if (b8[bb].kind === aN) {
      let bd = b8[bb].avatar;
      (Number.isInteger(bd) && bd > 0 && (b9 = bd), b8.splice(bb, 1));
    }
  return b9;
}
function vu(b8, b9, bb, bd) {
  b8.sex = bb;
  let be = "mid" + b9,
    bf = b8.body;
  (bf && bf.file === be) || ((b8.body = bd.acquire("clothes", be, 20)), bf && bd.release(bf));
}
var Qn = 120;
function ti(b8, b9, bb, bd, be = !1) {
  let bf = bd - bb,
    bg = be ? -1 : 1;
  b8.i16(b9[bb * 2])
    .i16(b9[bb * 2 + 1])
    .u8(bf);
  let bh = 0;
  for (let bj = 0; bj < bf; bj++) {
    let bk = (bb + bj) * 2,
      bm = aj(bg * (b9[bk + 2] - b9[bk]), bg * (b9[bk + 3] - b9[bk + 1]));
    if (bm < 0) throw new Error("đường đi có bước không kề nhau tại ô thứ " + (bb + bj));
    (bj & 1) === 0 ? (bh = bm << 4) : b8.u8(bh | bm);
  }
  (bf & 1) === 1 && b8.u8(bh);
}
function ei(b8) {
  let b9 = b8.i16(),
    bb = b8.i16(),
    bd = b8.u8(),
    be = new Int16Array((bd + 1) * 2);
  ((be[0] = b9), (be[1] = bb));
  for (let bf = 0; bf < bd; bf += 2) {
    let bg = b8.u8();
    for (let bh = 0; bh < 2 && bf + bh < bd; bh++) {
      let bj = bh === 0 ? (bg >> 4) & 15 : bg & 15;
      if (bj > 7) return null;
      ((b9 += ag[bj]),
        (bb += ah[bj]),
        (be[(bf + bh + 1) * 2] = b9),
        (be[(bf + bh + 1) * 2 + 1] = bb));
    }
  }
  return b8.bad ? null : be;
}
var ll = 0,
  ii = 1,
  rl = 2,
  en = 3,
  cl = 2001,
  ul = 2099,
  hl = 57001,
  fl = 57099,
  pl = 55000,
  dl = 55099;
function Le(b8) {
  return b8 >= cl && b8 <= ul ? ii : b8 >= hl && b8 <= fl ? rl : b8 >= pl && b8 <= dl ? en : ll;
}
var gl = "Né",
  ml = "Mất",
  kl = "Nhảy",
  yl = "Tránh ám khí",
  ni = "Bạo",
  xl = "Chí mạng ",
  bl = "Ám khí",
  tn = "Sát thương thuần",
  No = { kind: "", text: "" };
function Ho(b8, b9) {
  let bb = No;
  return ((bb.kind = b8 ? "hurt" : "hit"), (bb.text = "-" + b9), bb);
}
function Ro(b8, b9, bb, bd, be) {
  let bf = No;
  if (bd & aC)
    return (
      bd & aG
        ? ((bf.kind = "anqiMiss"), (bf.text = ""))
        : bd & aE
          ? ((bf.kind = "miss"), (bf.text = kl))
          : Le(be) === ii
            ? ((bf.kind = "anqiMiss"), (bf.text = yl))
            : b9
              ? ((bf.kind = "miss"), (bf.text = gl))
              : ((bf.kind = "lose"), (bf.text = ml)),
      bf
    );
  let bg = (bd & aR) !== 0,
    bh = !bg && (bd & aF) !== 0;
  return Le(be) === en
    ? (bg
        ? ((bf.kind = "crit"), (bf.text = ni + "\x20-" + bb))
        : bh
          ? ((bf.kind = "pure"), (bf.text = tn + "\x20-" + bb))
          : ((bf.kind = "hitMount"), (bf.text = "-" + bb)),
      bf)
    : (b8
        ? bg
          ? ((bf.kind = "crit"), (bf.text = ni + "\x20-" + bb))
          : Le(be) === ii
            ? ((bf.kind = "anqi"), (bf.text = bl + "\x20-" + bb))
            : bh
              ? ((bf.kind = "pure"), (bf.text = tn + "\x20-" + bb))
              : ((bf.kind = "hit"), (bf.text = "-" + bb))
        : b9
          ? bg
            ? ((bf.kind = "zhiming"), (bf.text = xl + "\x20-" + bb))
            : bh
              ? ((bf.kind = "pure"), (bf.text = tn + "\x20-" + bb))
              : ((bf.kind = "hurt"), (bf.text = "-" + bb))
          : bg
            ? ((bf.kind = "crit"), (bf.text = ni + "\x20-" + bb))
            : bh
              ? ((bf.kind = "pure"), (bf.text = tn + "\x20-" + bb))
              : ((bf.kind = "hit"), (bf.text = "-" + bb)),
      bf);
}
function Kt(b8, b9) {
  let bb = Math.floor(b9);
  return bb > 0 ? b8 + "\x20+" + bb : b8 === "" ? String(bb) : b8 + "\x20" + bb;
}
function Ko(b8, b9, bb, bd) {
  return Math.max(Math.abs(b8 - bb), Math.abs(b9 - bd));
}
function Do(b8, b9, bb, bd = 2) {
  if (!b8) return null;
  let be = null,
    bf = bd + 1;
  for (let bg of b8) {
    if (bg.closed) continue;
    let bh = Ko(b9, bb, bg.x, bg.y);
    bh < bf && ((be = bg), (bf = bh));
  }
  return be;
}
function Bo(b8, b9, bb, bd, be) {
  if (Ko(b9, bb, b8.x, b8.y) <= 1) return !0;
  let bf = b8.x - b9,
    bg = b8.y - bb,
    bh = Math.hypot(bd, be),
    bj = Math.hypot(bf, bg);
  return bh > 0 && bj > 0 && (bd * bf + be * bg) / (bh * bj) >= 0.75;
}
function Xo(b8, b9, bb, bd, be) {
  let bf = Math.hypot(bd, be),
    bg = Math.hypot(b8.ux, b8.uy);
  return bf === 0
    ? !1
    : (bg > 0 ? (bd * b8.ux + be * b8.uy) / (bf * bg) : -1) < Math.SQRT1_2 &&
        (b8.t.x - b9) * bd + (b8.t.y - bb) * be < 0;
}
var Tl = 120000,
  Al = 6,
  Sl = 400,
  El = 3000,
  Fo = 0,
  sn = new Map(),
  on = new Map(),
  an = new Map();
function Du(b8) {
  for (let b9 of Array.isArray(b8) ? b8 : [])
    b9 &&
      Number.isFinite(Number(b9.id)) &&
      typeof b9.pathName == "string" &&
      b9.pathName !== "" &&
      sn.set(Number(b9.id), b9.pathName);
}
function ln(b8, b9) {
  let bb = b8.get(b9);
  return bb && Date.now() - bb.t < Tl ? bb : (b8.delete(b9), null);
}
function Uo(b8, b9, bb) {
  let bd = { p: bb, t: Date.now() };
  (b8.set(b9, bd), b8.size > 32 && b8.delete(b8.keys().next().value));
  let be = () => {
    b8.get(b9) === bd && b8.delete(b9);
  };
  return (
    bb.then((bf) => {
      bf.ok || be();
    }, be),
    bd
  );
}
function nn(b8, b9) {
  return aB("/data/scene/" + b8 + ".json", {
    as: "json",
    retry: !0,
    what: "cấu hình cảnh " + b8,
    priority: b9 ? "low" : "high",
    quiet: b9,
  });
}
function _l(b8, b9) {
  return aB("/data/map/" + b8 + ".vmap", {
    as: "arrayBuffer",
    retry: !0,
    what: "lưới bản đồ " + b8,
    priority: b9 ? "low" : "high",
    quiet: b9,
  });
}
function si(b8, b9) {
  !b8 || ln(an, b8) || Uo(an, b8, _l(b8, b9));
}
function Go(b8) {
  si(sn.get(b8), !1);
  let b9 = ln(on, b8);
  return b9
    ? (on.delete(b8),
      b9.p.then(
        (bb) => (bb.ok ? bb : nn(b8, !1)),
        () => nn(b8, !1),
      ))
    : nn(b8, !1);
}
function Bu(b8) {
  let b9 = ln(an, b8);
  return b9
    ? (an.delete(b8),
      b9.p.then(
        (bb) => (bb.ok ? bb : null),
        () => null,
      ))
    : Promise.resolve(null);
}
async function Ml(b8) {
  let b9 = ln(on, b8);
  (b9 || (b9 = Uo(on, b8, nn(b8, !0))), si(sn.get(b8), !0));
  try {
    let bb = await b9.p;
    bb.ok && bb.data && !sn.has(b8) && si(bb.data.pathName, !0);
  } catch {}
}
function Wo(b8, b9) {
  let bb = ++Fo;
  if (!b8 || b9 > 0 || !Array.isArray(b8.trans) || typeof setTimeout != "function") return;
  let bd = [];
  for (let be of b8.trans)
    be && be.target !== b8.id && !bd.includes(be.target) && bd.length < Al && bd.push(be.target);
  bd.length !== 0 &&
    setTimeout(async () => {
      try {
        for (let bf of bd) {
          if (bb !== Fo) return;
          let bg = typeof navigator < "u" ? navigator.connection : null;
          if (
            (bg && bg.saveData) ||
            (typeof document < "u" && document.visibilityState === "hidden")
          )
            return;
          (await Ml(bf), await new Promise((bh) => setTimeout(bh, Sl)));
        }
      } catch (bh) {
        aX.debug("net", "tải trước cảnh kế bên: " + (bh && bh.message ? bh.message : bh));
      }
    }, El);
}
var Pl = new TextEncoder(),
  wl = new TextDecoder("utf-8"),
  jo = class {
    constructor(b8 = 1024) {
      ((this.buf = new Uint8Array(b8)),
        (this.view = new DataView(this.buf.buffer)),
        (this.len = 0));
    }
    ["reset"]() {
      this.len = 0;
    }
    ["ensure"](b8) {
      if (this.len + b8 <= this.buf.length) return;
      let b9 = new Uint8Array(Math.max(this.buf.length * 2, this.len + b8));
      (b9.set(this.buf.subarray(0, this.len)),
        (this.buf = b9),
        (this.view = new DataView(b9.buffer)));
    }
    ["u8"](b8) {
      return (this.ensure(1), (this.buf[this.len++] = b8 & 255), this);
    }
    ["u16"](b8) {
      return (this.ensure(2), this.view.setUint16(this.len, b8 & 65535), (this.len += 2), this);
    }
    ["i16"](b8) {
      return (this.ensure(2), this.view.setInt16(this.len, b8), (this.len += 2), this);
    }
    ["u32"](b8) {
      return (this.ensure(4), this.view.setUint32(this.len, b8 >>> 0), (this.len += 4), this);
    }
    ["i32"](b8) {
      return (this.ensure(4), this.view.setInt32(this.len, b8), (this.len += 4), this);
    }
    ["f64"](b8) {
      return (this.ensure(8), this.view.setFloat64(this.len, b8), (this.len += 8), this);
    }
    ["str"](b8) {
      let b9 = Pl.encode(String(b8)),
        bb = Math.min(b9.length, 65535);
      return (
        this.u16(bb),
        this.ensure(bb),
        this.buf.set(b9.subarray(0, bb), this.len),
        (this.len += bb),
        this
      );
    }
    ["begin"](b8) {
      let b9 = this.len;
      return (this.u16(0).i32(b8), b9);
    }
    ["end"](b8) {
      let b9 = this.len - b8;
      if (b9 > 65535) throw ((this.len = b8), new Error("gói tin quá lớn (" + b9 + " byte)"));
      this.view.setUint16(b8, b9);
    }
    ["bytes"]() {
      return this.buf.slice(0, this.len);
    }
  },
  rn = class {
    constructor(b8, b9 = 0, bb = b8.byteLength) {
      ((this.view = b8), (this.p = b9), (this.end = bb), (this.bad = !1));
    }
    ["reset"](b8, b9, bb) {
      return ((this.view = b8), (this.p = b9), (this.end = bb), (this.bad = !1), this);
    }
    get ["left"]() {
      return this.end - this.p;
    }
    ["take"](b8) {
      if (this.p + b8 > this.end) return ((this.bad = !0), (this.p = this.end), -1);
      let b9 = this.p;
      return ((this.p += b8), b9);
    }
    ["u8"]() {
      let b8 = this.take(1);
      return b8 < 0 ? 0 : this.view.getUint8(b8);
    }
    ["u16"]() {
      let b8 = this.take(2);
      return b8 < 0 ? 0 : this.view.getUint16(b8);
    }
    ["i16"]() {
      let b8 = this.take(2);
      return b8 < 0 ? 0 : this.view.getInt16(b8);
    }
    ["u32"]() {
      let b8 = this.take(4);
      return b8 < 0 ? 0 : this.view.getUint32(b8);
    }
    ["i32"]() {
      let b8 = this.take(4);
      return b8 < 0 ? 0 : this.view.getInt32(b8);
    }
    ["f64"]() {
      let b8 = this.take(8);
      return b8 < 0 ? 0 : this.view.getFloat64(b8);
    }
    ["str"]() {
      let b8 = this.u16(),
        b9 = this.take(b8);
      return b9 < 0
        ? ""
        : wl.decode(new Uint8Array(this.view.buffer, this.view.byteOffset + b9, b8));
    }
  },
  Ll = 5,
  Il = 16,
  oi = 3,
  Ol = 720,
  Nl = 500,
  cn = 75,
  Hl = 25,
  Rl = "Mục tiêu đã tử vong!",
  Kl = "Bị định thân hoặc nhân vật tử vong không thể di chuyển",
  Dl = "Trạng thái di chuyển mất phương hướng",
  Bl = 1000,
  Yo = "Đang khinh công không thể di chuyển hoặc sử dụng kỹ năng.",
  Ie = 0,
  qo = 1,
  Vo = 2,
  Xl = 10,
  Fl = 400,
  $o = 3,
  Ul = 250,
  un = 15,
  zo = 25,
  Gl = 4,
  Wl = 500,
  jl = 1500,
  Yl = 5000,
  ql = 200,
  Zo = 3,
  Vl = 50,
  $l = 500,
  zl = 0.2,
  Zl = 30,
  ai = 0.25,
  Jl = 0.2,
  Ql = "Exp",
  tr = "Chân Khí",
  er = "Công",
  nr = "Phòng",
  ir = "SL",
  sr = "NL",
  or = "TL";
function Jo(b8) {
  return new Promise((b9) => setTimeout(b9, b8));
}
function me(b8, b9, bb, bd) {
  return Math.max(Math.abs(b8 - bb), Math.abs(b9 - bd));
}
function Qo(b8) {
  let b9 = [];
  for (let bb = b8.u8(); bb > 0 && !b8.bad; bb--) b9.push({ kind: b8.u8(), avatar: b8.i32() });
  return b9;
}
var ta = class {
    constructor(b8, b9, bb) {
      ((this.socket = b8),
        (this.scene = b9),
        (this.avatars = bb),
        (this.nowMs = 0),
        (this.self = null),
        (this.attr = null),
        (this.sceneId = 0),
        (this.loading = !1),
        (this.loadSeq = 0),
        (this.watchHold = null),
        (this.route = null),
        (this.routeSent = 0),
        (this.keyDx = 0),
        (this.keyDy = 0),
        (this.keyWalking = !1),
        (this.tayDi = 0),
        (this.moveChecks = []),
        (this.movePassed = !1),
        (this.steerOn = !1),
        (this.steerX = 0),
        (this.steerY = 0),
        (this.steerUx = 0),
        (this.steerUy = 0),
        (this.steerAt = 0),
        (this.steerPlan = new a7()),
        (this.glide = new a8()),
        (this.stickHeld = !1),
        (this.quietJumpBusy = !1),
        (this.steerStopAt = 0),
        (this.steerWait = !1),
        (this.portalNear = null),
        (this.portalNearD = 0),
        (this.portalPull = null),
        (this.autoAttack = !1),
        (this.pursueId = 0),
        (this.shownTarget = 0),
        (this.blind = !1),
        (this.nextAttackAt = 0),
        (this.shiftDown = !1),
        (this.ctrlDown = !1),
        (this.tabList = []),
        (this.tabClick = !1),
        (this.autoHitAt = 0),
        (this.autoHitId = 0),
        (this.arrive = Ie),
        (this.arriveNpc = 0),
        (this.chaseWalk = !1),
        (this.hitSkill = null),
        (this.tabSkipPlayer = null),
        (this.trochien = null),
        (this.nextRepathAt = 0),
        (this.lastTileX = -1),
        (this.lastTileY = -1),
        (this.corrections = 0),
        (this.onNpcClick = null),
        (this.canHitPlayer = null),
        (this.pkBlockReason = null),
        (this.pkBlockPrelude = null),
        (this.noAutoPick = null),
        (this.pkExempt = null),
        (this.targetHolds = []),
        (this.targetFarSince = 0),
        (this.targetEngagedAt = -1000000000),
        (this.nextFarCheckAt = 0),
        (this.reviveUi = !1),
        (this.controlled = !1),
        (this.inDrink = !1),
        (this.drunkNoticeAt = -1000000000),
        (this.drunkAsked = null),
        (this.routeDrunk = !1),
        (this.sceneShows = []),
        (this.settings = null),
        (this.tipMp = -1),
        (this.tipMpMax = -1),
        (this.tipPp = -1),
        (this.tipPpMax = -1),
        (this.tipZhenqi = -1),
        (this.gopKn = Lo((be) => {
          let bf = this.scene.main;
          bf && this.tip(bf, Kt(Ql, be), "exp", this.nowMs);
        })),
        this.bindPackets(),
        this.bindTips(),
        b3.on("ui:chat", ({ channel: be, text: bf }) => this.sendChat(be, bf)),
        b3.on("ui:goto", ({ tx: be, ty: bf }) => this.moveTo(be, bf)));
      let bd = (be) => {
        let bf = this.scene.target,
          bg = this.self ? this.self.id : 0;
        bf !== null &&
          bg !== 0 &&
          be &&
          ((be.attackerId === bg && be.targetId === bf.id) ||
            (be.attackerId === bf.id && be.targetId === bg)) &&
          (this.targetEngagedAt = this.nowMs);
      };
      (b3.on("combat:swing", bd),
        b3.on("combat:hit", bd),
        b3.on("debug:toggle", ({ key: be, value: bf }) => {
          be === "trace"
            ? (this.socket.trace = !!bf)
            : be in this.scene.debug && (this.scene.debug[be] = !!bf);
        }));
    }
    async ["start"](b8, b9, bb, bd = !1) {
      await this.socket.connect(aU(aT(bb || b5(), await aS())));
      let be = Y(b2());
      (this.socket.send(aJ.Hello, (bf) =>
        bf
          .u16(3)
          .str(b8)
          .i32(b9)
          .u8(be)
          .str(b1())
          .u8(bd ? 1 : 0),
      ),
        this.socket.flush());
    }
    ["bindPackets"]() {
      let b8 = this.socket;
      (b8.on(aL.Welcome, (b9) => {
        ((this.self = {
          id: b9.u32(),
          name: b9.str(),
          sex: b9.u8(),
          body: b9.i32(),
          serverTime: b9.f64(),
        }),
          (this.self.gm = b9.left > 0 && b9.u8() === 1),
          ap(this.self.gm),
          (aW.on = !1),
          aX.info("game", "vào game: " + this.self.name + " (id " + this.self.id + ")"),
          b3.emit("self:info", { id: this.self.id, name: this.self.name, sex: this.self.sex }));
      }),
        b8.on(aL.SelfAttr, (b9) => {
          let bb = {
              level: b9.u16(),
              exp: b9.f64(),
              expNeed: b9.f64(),
              hp: b9.i32(),
              maxHp: b9.i32(),
              atk: b9.i32(),
              def: b9.i32(),
              copper: b9.f64(),
            },
            bd = this.attr;
          this.attr = bb;
          let be = this.scene.main;
          (be &&
            ((be.level = bb.level),
            (be.maxHp = bb.maxHp),
            (be.hp = bb.hp),
            bd && this.attrTips(be, bd, bb)),
            b3.emit("self:attr", bb));
        }),
        b8.on(aL.EnterScene, (b9) => {
          let bb = b9.i32(),
            bd = b9.i16(),
            be = b9.i16(),
            bf = b9.u8();
          this.enterScene(bb, bd, be, bf).catch((bg) => {
            (aX.error("game", "không vào được cảnh " + bb + ":", bg),
              aY(bg, { where: "enterScene", sceneId: bb }, null),
              b3.emit("scene:load-failed", {
                id: bb,
                message: bg && bg.message ? bg.message : String(bg),
              }),
              b3.emit("notice", {
                type: 1,
                text: "Không tải được bản đồ, hãy tải lại trang (F5)",
                gap: !0,
              }));
          });
        }),
        b8.on(aL.EntityEnter, (b9) => {
          if (this.watchHold !== null && this.loading) {
            this.watchHold.push(
              new Uint8Array(b9.view.buffer, b9.view.byteOffset + b9.p, b9.end - b9.p).slice(),
            );
            return;
          }
          for (let bb = b9.u16(); bb > 0 && !b9.bad; bb--) this.readEntity(b9);
        }),
        b8.on(aL.EntityLeave, (b9) => {
          for (let bb = b9.u16(); bb > 0 && !b9.bad; bb--) {
            let bd = b9.u32();
            (!this.self || bd !== this.self.id) && this.scene.remove(bd);
          }
          this.afterTargetChange();
        }),
        b8.on(aL.EntityWalk, (b9) => {
          let bb = b9.u32(),
            bd = b9.u16(),
            be = ei(b9),
            bf = this.scene.chars.get(bb);
          !bf ||
            !be ||
            (bf.walk(be, bd, !0),
            bf.isSelf &&
              (aX.warn("game", "server sửa đường đi (" + (be.length / 2 - 1) + " bước)"),
              this.corrections++,
              (this.routeDrunk = this.inDrink || this.drunkAsked !== null),
              (this.keyWalking =
                this.routeDrunk && (this.keyDx !== 0 || this.keyDy !== 0 || this.steerOn)),
              (this.drunkAsked = null),
              (this.route = bf.path === be ? be : null),
              (this.routeSent = be.length / 2 - 1),
              bf.path === be &&
                typeof this.scene.markClick == "function" &&
                this.scene.markClick(be[be.length - 2], be[be.length - 1], this.nowMs)));
        }),
        b8.on(aL.EntityStop, (b9) => {
          let bb = b9.u32(),
            bd = b9.i16(),
            be = b9.i16(),
            bf = b9.u8(),
            bg = this.scene.chars.get(bb);
          if (bg) {
            if (bg.isSelf) {
              this.selfStop(bg, bd, be, bf);
              return;
            }
            bg.stopAt(bd, be, bf);
          }
        }),
        b8.on(aL.EntityPos, (b9) => {
          let bb = b9.u32(),
            bd = b9.i16(),
            be = b9.i16(),
            bf = b9.u8(),
            bg = this.scene.chars.get(bb);
          bg &&
            (bg.isSelf &&
              (aX.warn("game", "server đặt lại vị trí về (" + bd + "," + be + ")"),
              this.corrections++,
              (this.route = null),
              (this.keyWalking = !1)),
            bg.setTile(bd, be),
            bf < 8 && (bg.dir = bf),
            bg.isSelf && (this.scene.snapCamera(), this.notePortalNear(bd, be)));
        }),
        b8.on(aL.Chat, (b9) => {
          let bb = { channel: b9.u8(), id: b9.u32(), name: b9.str(), text: b9.str() };
          ((bb.gm = b9.left > 0 && b9.u8() === 1),
            (bb.tint = b9.left > 0 ? b9.u8() & 15 : 0),
            b3.emit("chat", bb));
        }),
        b8.on(aL.Swing, (b9) => {
          let bb = b9.u32(),
            bd = b9.u32(),
            be = b9.u16();
          if (b9.bad) return;
          let bf = this.scene.chars.get(bb),
            bg = this.scene.chars.get(bd) || null,
            bh = this.nowMs;
          (b3.emit("combat:swing", { attackerId: bb, targetId: bd, skill: 0, landAt: bh + be }),
            bf &&
              !bf.dead &&
              (bg && bf.face(bg.tx, bg.ty), bf.jumping || bf.setStatus(ad, bh, !0)));
        }),
        b8.on(aL.MonsterSay, (b9) => {
          let bb = b9.u32(),
            bd = b9.u8();
          !b9.bad &&
            typeof this.scene.mobSay == "function" &&
            this.scene.mobSay(bb, bd, this.nowMs);
        }),
        b8.on(aL.Attack, (b9) => {
          let bb = b9.u32(),
            bd = b9.u32(),
            be = b9.i32(),
            bf = b9.i32(),
            bg = b9.u8(),
            bh = b9.i32();
          if (!b9.bad) {
            if (bg & aH) {
              this.landDot(this.scene.chars.get(bd) || null, bf, bh, this.nowMs);
              return;
            }
            this.landHit(bb, bd, this.scene.chars.get(bd) || null, bf, bg, bh, be, this.nowMs);
          }
        }),
        b8.on(aL.EntityHp, (b9) => {
          let bb = this.scene.chars.get(b9.u32()),
            bd = b9.i32(),
            be = b9.i32();
          bb &&
            ((bb.maxHp = be),
            (bb.hp = bd),
            bb.isSelf && this.attr
              ? ((this.attr.hp = bb.hp), (this.attr.maxHp = be), b3.emit("self:attr", this.attr))
              : this.scene.target === bb && this.emitTarget());
        }),
        b8.on(aL.EntityDead, (b9) => {
          let bb = this.scene.chars.get(b9.u32()),
            bd = b9.u32(),
            be = b9.left >= 4 ? { x: b9.i16(), y: b9.i16() } : null;
          !bb ||
            bb.dead ||
            (this.entityDied(bb, bd, this.nowMs),
            be !== null && !b9.bad && this.layCorpse(bb, be.x, be.y, this.nowMs));
        }),
        b8.on(aL.EntityRevive, (b9) => {
          let bb = this.scene.chars.get(b9.u32()),
            bd = b9.i16(),
            be = b9.i16(),
            bf = b9.i32();
          bb &&
            (bb.revive(bd, be, bf, this.nowMs),
            bb.isSelf &&
              ((this.route = null),
              this.scene.snapCamera(),
              this.attr && ((this.attr.hp = bf), b3.emit("self:attr", this.attr)),
              b3.emit("self:revive", { tx: bd, ty: be })));
        }),
        b8.on(aL.EntityLook, (b9) => {
          let bb = b9.u32(),
            bd = Qo(b9),
            be = this.scene.chars.get(bb);
          if (be && !b9.bad) {
            ((be.device = X(bd)), (be.realm = Z(bd)), (be.langba = Zn(bd)), (be.cikeBody = Jn(bd)));
            let bf = aq(bd);
            ((be.gm = be.isSelf ? !!(this.self && this.self.gm) : bf),
              (be.look = bd),
              be.isSelf && this.self && ((this.self.look = bd), (this.self.cike = be.cikeBody)),
              b3.emit("entity:look", { id: bb, look: bd, cike: be.cikeBody }));
          }
        }),
        b8.on(aL.Notice, (b9) => {
          let bb = b9.u8(),
            bd = b9.str(),
            be = b9.left > 0 ? b9.u8() : 0;
          b3.emit("notice", {
            type: bb,
            text: bd,
            gm: (be & 1) !== 0,
            noi: (be & 2) !== 0,
            srv: !0,
          });
        }),
        b8.on(aL.GMQuiet, (b9) => {
          aW.on = b9.u8() !== 0;
        }),
        b8.on(aL.Kick, (b9) => {
          let bb = b9.str(),
            bd = b9.left > 0 && b9.u8() === 1;
          if ((aX.warn("game", "bị ngắt: " + bb + (bd ? " (tự vào lại)" : "")), am(bb, bd))) {
            b3.emit("relog:kick", { reason: bb });
            return;
          }
          b3.emit("kick", { reason: bb });
        }));
    }
    ["readEntity"](b8) {
      let b9 = b8.u32(),
        bb = b8.u8(),
        bd = b8.str(),
        be = b8.i32(),
        bf = b8.i32(),
        bg = b8.u8(),
        bh = b8.u16(),
        bj = b8.i16(),
        bk = b8.i16(),
        bm = b8.u8(),
        bn = b8.i32(),
        bp = b8.i32(),
        bq = b8.u8() === 1,
        br = Qo(b8),
        bt = b8.u16(),
        bv = bt > 0 ? ei(b8) : null;
      if (b8.bad || (this.self && b9 === this.self.id) || !this.scene.grid) return;
      let bw = new ab(b9, bb);
      ((bw.device = X(br)),
        (bw.realm = Z(br)),
        (bw.langba = Zn(br)),
        (bw.cikeBody = Jn(br)),
        (bw.gm = aq(br)),
        (bw.look = br),
        (bw.name = bd),
        (bw.cfgId = be),
        (bw.sex = bg),
        (bw.level = bh),
        (bw.hp = bn),
        (bw.maxHp = bp),
        bw.setTile(bj, bk),
        (bw.dir = bm & 7),
        (bw.pixelHit = bb === aQ && !!this.scene.pixelHitIds && this.scene.pixelHitIds.has(be)),
        bb === aO
          ? (bw.sleepFile = "mid" + bf)
          : (bw.body = this.avatars.acquire("clothes", "mid" + bf, 10)),
        bq ? bw.die(this.nowMs, bb === aQ) : bv && bw.walk(bv, bt, !1));
      let bx = this.scene.target !== null && this.scene.target.id === b9;
      (this.scene.add(bw),
        !bq &&
          (bx
            ? ((this.scene.target = bw), this.emitTarget())
            : b9 === this.pursueId &&
              this.scene.target === null &&
              ((this.scene.target = bw), (this.autoAttack = !0), this.emitTarget())));
    }
    async ["watchScene"](b8, b9, bb) {
      this.watchHold = [];
      let bd = this.loadSeq + 1;
      try {
        await this.enterScene(b8, b9, bb, 0, !0);
      } finally {
        this.watchHold = null;
      }
      return bd === this.loadSeq && !this.loading;
    }
    async ["enterScene"](b8, b9, bb, bd, be = !1) {
      let bf = ++this.loadSeq;
      if (
        ((this.loading = !0),
        (this.sceneId = b8),
        (this.route = null),
        (this.autoAttack = !1),
        (this.pursueId = 0),
        (this.keyWalking = !1),
        b3.emit("target", null),
        this.sceneShows.length > 0 && !(await this.runSceneShows("leave", b8, bf)))
      )
        return;
      b3.emit("scene:loading", { id: b8, name: "", progress: 0.05, stage: "config", per: 0 });
      let bg = await Go(b8);
      if (!bg.ok) throw new Error("cấu hình cảnh trả về HTTP " + bg.status);
      let bh = bg.data;
      if (
        bf === this.loadSeq &&
        (b3.emit("scene:loading", {
          id: b8,
          name: bh.name,
          progress: 0.3,
          stage: "config",
          per: 0.5,
        }),
        await this.scene.open(bh),
        bf === this.loadSeq)
      ) {
        if (
          (b3.emit("scene:loading", {
            id: b8,
            name: bh.name,
            progress: 0.8,
            stage: "config",
            per: 1,
          }),
          be)
        ) {
          ((this.scene.camX = this.scene.clampCamX(b9 * 25 - this.scene.r.width / 2)),
            (this.scene.camY = this.scene.clampCamY(bb * 25 - this.scene.r.height / 2)));
          for (let bj of this.watchHold || []) {
            if (typeof bj == "function") {
              bj();
              continue;
            }
            let bk = new rn(new DataView(bj.buffer));
            for (let bm = bk.u16(); bm > 0 && !bk.bad; bm--) this.readEntity(bk);
          }
          this.watchHold = null;
        }
        if (!be) {
          let bn = this.self,
            bp = new ab(bn.id, aO);
          ((bp.isSelf = !0),
            (bp.gm = !!bn.gm),
            (bp.name = bn.name),
            bp.setTile(b9, bb),
            (bp.dir = bd & 7),
            (bp.body = this.avatars.acquire("clothes", "mid" + bn.body, 1000)),
            bn.look && ((bp.cikeBody = bn.cike || 0), (bp.look = bn.look)),
            this.attr &&
              ((bp.level = this.attr.level), (bp.hp = this.attr.hp), (bp.maxHp = this.attr.maxHp)),
            (bp.onTile = () => this.onMainTile()),
            (bp.onArrive = () => this.onMainArrive()),
            (this.portalPull = null),
            this.notePortalNear(b9, bb),
            (this.glide.on = !1),
            (bp.glide = this.glide),
            this.scene.add(bp),
            (this.scene.main = bp),
            this.scene.snapCamera(),
            (this.lastTileX = -1));
        }
        for (let bq = 0; bq < Zo; bq++) {
          if ((await Jo(Vl), bf !== this.loadSeq)) return;
          b3.emit("scene:loading", {
            id: b8,
            name: bh.name,
            progress: 0.85 + 0.05 * bq,
            stage: "ready",
            per: bq / Zo,
          });
        }
        (await Jo($l),
          bf === this.loadSeq &&
            ((this.sceneShows.length > 0 && !(await this.runSceneShows("arrive", b8, bf))) ||
              (this.socket.send(aJ.SceneReady, (br) => br.i32(b8)),
              (this.loading = !1),
              aX.info(
                "game",
                "vào cảnh " +
                  b8 +
                  "\x20" +
                  bh.name +
                  " tại (" +
                  b9 +
                  "," +
                  bb +
                  "), map " +
                  bh.w +
                  "x" +
                  bh.h,
              ),
              b3.emit("scene:loading", { id: b8, name: bh.name, progress: 1 }),
              b3.emit("scene:enter", {
                id: bh.id,
                name: bh.name,
                pathName: bh.pathName,
                w: bh.w,
                h: bh.h,
                npcs: bh.npcs,
                trans: bh.trans,
              }),
              this.emitPos(),
              Wo(bh, b6))));
      }
    }
    async ["runSceneShows"](b8, b9, bb) {
      for (let bd of this.sceneShows) {
        try {
          let be = bd[b8](b9);
          be && (await be);
        } catch (bf) {
          aX.error("game", "màn diễn lúc vào cảnh " + b9 + "\x20(" + b8 + ") lỗi:", bf);
        }
        if (bb !== this.loadSeq) return !1;
      }
      return !0;
    }
    ["selfStop"](b8, b9, bb, bd) {
      if (b8.dead || b8.jumping) return;
      let be = b8.path,
        bf = be ? be[be.length - 2] : b8.tx,
        bg = be ? be[be.length - 1] : b8.ty;
      if (me(bf, bg, b9, bb) <= 1) return;
      ((this.route = null),
        (this.keyWalking = !1),
        (this.arrive = Ie),
        (this.portalPull = null),
        (this.glide.on = !1),
        (this.scene.clickAt = 0));
      let bh = Math.hypot(b9 * 25 - b8.px, bb * 25 - b8.py);
      (b8.stopAt(b9, bb, bd),
        b8.path === null &&
          bh > 1 &&
          (aX.warn("game", "server dừng nhân vật ở (" + b9 + "," + bb + ")"),
          this.corrections++,
          this.scene.snapCamera(),
          this.notePortalNear(b9, bb)),
        this.emitPos());
    }
    ["emitPos"]() {
      let b8 = this.scene.main;
      b8 &&
        (b8.tx !== this.lastTileX || b8.ty !== this.lastTileY) &&
        ((this.lastTileX = b8.tx),
        (this.lastTileY = b8.ty),
        b3.emit("self:pos", { tx: b8.tx, ty: b8.ty }));
    }
    get ["canAct"]() {
      let b8 = this.scene.main;
      return (
        !this.loading && b8 !== null && !b8.dead && this.scene.grid !== null && !this.controlled
      );
    }
    ["walkOrigin"]() {
      let b8 = this.scene.main,
        b9 = b8.path;
      return b9 && b8.pi * 2 < b9.length && (b8.px !== b8.tx * 25 || b8.py !== b8.ty * 25)
        ? [b9[b8.pi * 2], b9[b8.pi * 2 + 1]]
        : [b8.tx, b8.ty];
    }
    ["findRoute"](b8, b9, bb) {
      let bd = this.scene.grid,
        be = this.scene.main,
        bf = this.walkOrigin(),
        bg = bd.findPath(bf[0], bf[1], b8, b9, bb);
      return (
        (!bg || bg.length < 4) &&
          (bf[0] !== be.tx || bf[1] !== be.ty) &&
          (bg = bd.findPath(be.tx, be.ty, b8, b9, bb)),
        bg
      );
    }
    ["moveTo"](b8, b9, bb = !1) {
      if (!this.canAct) return !1;
      let bd = this.scene.grid,
        be = this.scene.main;
      this.drunkNotice();
      let bf = bd.nearestWalkable(b8, b9);
      if (!bf) return !1;
      let bg = this.findRoute(bf[0], bf[1]);
      return !bg || bg.length < 4
        ? !1
        : (bb || ((this.autoAttack = !1), (this.pursueId = 0)),
          (this.keyWalking = !1),
          this.startRoute(bg),
          !0);
    }
    ["drunkNotice"]() {
      !this.inDrink ||
        !this.scene.main ||
        (this.nowMs - this.drunkNoticeAt >= Bl &&
          ((this.drunkNoticeAt = this.nowMs), b3.emit("notice", { type: 0, text: Dl })));
    }
    ["walkClick"](b8, b9) {
      let bb = this.scene.target;
      bb !== null && bb.kind === aP && this.setTarget(null);
      let bd = this.scene.main;
      return this.canAct
        ? this.moveTo(b8, b9)
          ? ((this.arrive = qo), !0)
          : !1
        : (bd && !this.loading && b3.emit("notice", { type: 5, text: Kl }), !1);
    }
    ["usePortal"](b8) {
      if (!this.canAct) return !1;
      if (this.moveTo(b8.x, b8.y)) return !0;
      let b9 = this.scene.main;
      return (
        b9 &&
          me(b9.tx, b9.ty, b8.x, b8.y) <= 1 &&
          this.socket.send(aJ.Transport, (bb) => bb.i16(b8.x).i16(b8.y)),
        !1
      );
    }
    ["checkPortalPull"]() {
      let b8 = this.scene.main,
        b9 = this.portalNear,
        bb = this.portalNearD,
        bd = this.notePortalNear(b8.tx, b8.ty);
      if (
        bd === null ||
        (bd === b9 && this.portalNearD >= bb) ||
        !this.keyWalking ||
        this.portalPull !== null
      )
        return !1;
      let be = this.steerOn ? this.steerX : this.keyDx,
        bf = this.steerOn ? this.steerY : this.keyDy;
      return Bo(bd, b8.tx, b8.ty, be, bf)
        ? ((this.portalPull = { t: bd, until: this.nowMs + 1500, ux: be, uy: bf }),
          this.moveTo(bd.x, bd.y) ||
            (this.haltHere(), this.socket.send(aJ.Transport, (bg) => bg.i16(bd.x).i16(bd.y))),
          (this.scene.clickAt = 0),
          !0)
        : !1;
    }
    ["haltHere"]() {
      let b8 = this.scene.main,
        b9 = b8.path;
      if (((this.keyWalking = !1), (this.steerStopAt = this.nowMs), !b9 || b9 !== this.route))
        return;
      let bb = Math.max(0, Math.min(b8.pi - 1, b9.length / 2 - 1)),
        bd = b9.slice(0, (bb + 1) * 2),
        be = this.glide,
        bf = be.on && be.path === b9;
      ((this.route = bd),
        (b8.path = bd),
        (this.routeSent = Math.min(this.routeSent, bb)),
        this.socket.send(aJ.Stop, (bg) =>
          bg
            .i16(bd[bb * 2])
            .i16(bd[bb * 2 + 1])
            .u8(b8.dir),
        ),
        bf && a9(b8, be, bd[bb * 2] * 25, bd[bb * 2 + 1] * 25, !0));
    }
    ["notePortalNear"](b8, b9) {
      let bb = this.scene.info,
        bd = Do(bb ? bb.trans : null, b8, b9);
      return (
        (this.portalNear = bd),
        (this.portalNearD = bd !== null ? me(b8, b9, bd.x, bd.y) : 0),
        bd
      );
    }
    ["updatePortalPull"](b8) {
      let b9 = this.portalPull,
        bb = this.scene.main;
      if (this.loading || !bb) {
        this.portalPull = null;
        return;
      }
      let bd = this.steerOn ? this.steerX : this.keyDx,
        be = this.steerOn ? this.steerY : this.keyDy,
        bf = bd !== 0 || be !== 0;
      (b8 < b9.until && !(bf && Xo(b9, bb.tx, bb.ty, bd, be))) ||
        ((this.portalPull = null),
        bf &&
          !this.keyWalking &&
          !this.autoAttack &&
          !this.steerWait &&
          this.canAct &&
          this.stepKeys());
    }
    ["holdMove"](b8) {
      if (this.movePassed) return !1;
      for (let b9 of this.moveChecks) if (b9(b8)) return !0;
      return !1;
    }
    ["passMove"](b8) {
      this.movePassed = !0;
      try {
        b8();
      } finally {
        this.movePassed = !1;
      }
    }
    ["startRoute"](b8) {
      let b9 = this.scene.main;
      if (this.holdMove(() => this.startRoute(b8))) return;
      ((this.arrive = Ie),
        (this.autoHitAt = 0),
        this.chaseWalk || (this.tabList.length = 0),
        (this.route = b8),
        (this.routeSent = 0));
      let bb = this.tayDi > 0 || this.keyWalking;
      if (((this.routeDrunk = !1), this.inDrink)) {
        ((this.drunkAsked = b8),
          b3.emit("self:walk", { tx: b8[b8.length - 2], ty: b8[b8.length - 1], tay: bb }),
          this.sendRouteChunk());
        return;
      }
      (b9.walk(b8, b9.baseSpeed, !1),
        b3.emit("self:walk", { tx: b8[b8.length - 2], ty: b8[b8.length - 1], tay: bb }),
        typeof this.scene.markClick == "function" &&
          this.scene.markClick(b8[b8.length - 2], b8[b8.length - 1], this.nowMs),
        this.sendRouteChunk());
    }
    ["sendRouteChunk"]() {
      let b8 = this.route,
        b9 = b8.length / 2 - 1;
      if (this.routeSent >= b9) return;
      let bb = this.routeSent,
        bd = Math.min(b9, bb + Qn);
      (this.socket.send(aJ.Walk, (be) => {
        (ti(be, b8, bb, bd), be.u8(this.inDrink ? aK : 0));
      }),
        (this.routeSent = bd));
    }
    ["onMainTile"]() {
      let b8 = this.scene.main;
      (this.emitPos(),
        !this.checkPortalPull() &&
          (this.route &&
            b8.path === this.route &&
            b8.pi >= this.routeSent - Xl &&
            this.sendRouteChunk(),
          this.keyWalking && this.extendKeyWalk(),
          this.autoAttack && this.pursueTarget()));
    }
    ["onMainArrive"]() {
      ((this.route = null), this.emitPos());
      let b8 = this.arrive;
      ((this.arrive = Ie),
        b8 === qo ? this.checkAutoAttack() : b8 === Vo && this.npcArrived(),
        this.keyWalking && ((this.keyWalking = !1), this.stepKeys()),
        this.autoAttack && this.pursueTarget());
    }
    ["setKeys"](b8, b9) {
      (b8 === this.keyDx && b9 === this.keyDy) ||
        ((this.keyDx = b8),
        (this.keyDy = b9),
        b8 === 0 && b9 === 0
          ? this.stopKeyWalk()
          : ((this.autoAttack = !1), (this.pursueId = 0), this.stepKeys()));
    }
    ["setSteer"](b8, b9) {
      if (b8 === 0 && b9 === 0) {
        this.steerOn &&
          ((this.steerOn = !1),
          (this.steerX = 0),
          (this.steerY = 0),
          (this.steerWait = !1),
          this.stopKeyWalk());
        return;
      }
      ((this.steerX = b8),
        (this.steerY = b9),
        this.steerOn ||
          ((this.steerOn = !0),
          (this.autoAttack = !1),
          (this.pursueId = 0),
          this.steerStopAt === 0 || this.nowMs - this.steerStopAt >= a5
            ? this.stepKeys()
            : (this.steerWait = !0)));
    }
    ["stepSteer"]() {
      let b8 = this.scene.main,
        b9 = this.glide,
        bb = this.steerPlan,
        bd = this.steerX,
        be = this.steerY;
      b8.glide !== b9 && (b8.glide = b9);
      let bf = b9.on && b8.path !== null && b9.path === b8.path,
        bg = b9.stepping ? b9.vx : b8.px,
        bh = b9.stepping ? b9.vy : b8.py;
      ((this.steerUx = bd), (this.steerUy = be), (this.steerAt = this.nowMs), this.drunkNotice());
      let bj = bb.start(this.scene.grid, b8.tx, b8.ty, bg, bh, bd, be);
      if (bj < 2) {
        b8.moving || (b8.dir = a6(bd, be, b8.dir));
        return;
      }
      let bk = this.route;
      if (
        this.keyWalking &&
        bk !== null &&
        b8.path === bk &&
        !bb.exact &&
        bk[bk.length - 2] === bb.pts[(bj - 1) * 2] &&
        bk[bk.length - 1] === bb.pts[(bj - 1) * 2 + 1]
      )
        return;
      let bm = bb.take();
      ((this.keyWalking = !0),
        this.startRoute(bm),
        b8.path === bm &&
          ((this.scene.clickAt = 0),
          bb.exact
            ? ((b9.dir = a6(bb.tx - bg, bb.ty - bh, b8.dir)), a9(b8, b9, bb.tx, bb.ty, bf))
            : ((b9.dir = b8.dir), a9(b8, b9, bb.tx, bb.ty, bf, !0)),
          (b8.dir = b9.dir)));
    }
    ["extendSteer"](b8, b9) {
      let bb = this.scene.main,
        bd = this.glide,
        be = this.steerPlan;
      if (!bd.on || bd.path !== b8) return;
      let bf = be.exact,
        bg = be.extend(this.scene.grid, b8[b9 * 2], b8[b9 * 2 + 1], this.steerUx, this.steerUy);
      if (bg >= 2) {
        let bh = new Int16Array(b8.length + (bg - 1) * 2);
        (bh.set(b8),
          bh.set(be.pts.subarray(2, bg * 2), b8.length),
          (this.route = bh),
          (bb.path = bh),
          this.sendRouteChunk());
      }
      a9(bb, bd, be.tx, be.ty, !0, !(bf && be.exact));
    }
    ["haltRoute"]() {
      let b8 = this.scene.main,
        b9 = b8 ? b8.path : null;
      if (((this.arrive = Ie), (this.autoHitAt = 0), (this.keyWalking = !1), !b8 || !b9)) return !1;
      let bb = Math.min(b8.pi, b9.length / 2 - 1);
      if (bb < b9.length / 2 - 1) {
        let bd = this.glide,
          be = bd.on && bd.path === b9,
          bf = b9.slice(0, (bb + 1) * 2);
        ((this.route = bf),
          (b8.path = bf),
          (this.routeSent = Math.min(this.routeSent, bb)),
          this.socket.send(aJ.Stop, (bg) =>
            bg
              .i16(bf[bb * 2])
              .i16(bf[bb * 2 + 1])
              .u8(b8.dir),
          ),
          be && a9(b8, bd, bf[bb * 2] * 25, bf[bb * 2 + 1] * 25, !0));
      }
      return !0;
    }
    ["keyPath"](b8, b9) {
      let bb = this.scene.grid,
        bd = [b8, b9],
        be = this.keyDx,
        bf = this.keyDy;
      if ((this.drunkNotice(), this.inDrink)) {
        for (let bg = 1; bg <= $o; bg++) bd.push(b8 + be * bg, b9 + bf * bg);
        return new Int16Array(bd);
      }
      for (let bh = 0; bh < $o; bh++) {
        if (!bb.canStep(b8, b9, b8 + be, b9 + bf)) {
          if (be !== 0 && bf !== 0 && bb.canStep(b8, b9, b8 + be, b9)) bf = 0;
          else {
            if (be !== 0 && bf !== 0 && bb.canStep(b8, b9, b8, b9 + bf)) be = 0;
            else break;
          }
        }
        ((b8 += be), (b9 += bf), bd.push(b8, b9));
      }
      return bd.length >= 4 ? new Int16Array(bd) : null;
    }
    ["stepKeys"]() {
      if (!this.canAct || this.portalPull !== null) return;
      if (this.steerOn) {
        this.stepSteer();
        return;
      }
      if (this.keyDx === 0 && this.keyDy === 0) return;
      let b8 = this.scene.main,
        b9 = this.keyPath(b8.tx, b8.ty);
      if (!b9) {
        b8.dir = ak(this.keyDx, this.keyDy);
        return;
      }
      ((this.keyWalking = !0), this.startRoute(b9));
    }
    ["extendKeyWalk"]() {
      let b8 = this.scene.main,
        b9 = this.route;
      if (!b9 || b8.path !== b9) return;
      let bb = b9.length / 2 - 1;
      if (this.routeDrunk && !this.inDrink) {
        this.stepKeys();
        return;
      }
      if (this.inDrink) {
        bb - b8.pi + 1 <= this.keyAhead(this.steerOn ? a0 : 1) && this.drunkExtend(b9, bb);
        return;
      }
      if (this.steerOn) {
        bb - b8.pi + 1 <= this.keyAhead(a0) && this.extendSteer(b9, bb);
        return;
      }
      if (bb - b8.pi + 1 > this.keyAhead(1)) return;
      let bd = this.keyPath(b9[bb * 2], b9[bb * 2 + 1]);
      if (!bd) return;
      let be = new Int16Array(b9.length + bd.length - 2);
      (be.set(b9),
        be.set(bd.subarray(2), b9.length),
        (this.route = be),
        (b8.path = be),
        this.sendRouteChunk());
    }
    ["drunkExtend"](b8, b9) {
      if (this.drunkAsked === b8) return;
      let bb = b8[b9 * 2],
        bd = b8[b9 * 2 + 1],
        be = null;
      if (this.steerOn) {
        let bg = this.steerPlan;
        be =
          bg.start(this.scene.grid, bb, bd, bb * 25, bd * 25, this.steerUx, this.steerUy) >= 2
            ? bg.take()
            : null;
      } else be = this.keyPath(bb, bd);
      if (!be) return;
      this.drunkAsked = b8;
      let bf = Math.min(be.length / 2 - 1, Qn);
      this.socket.send(aJ.Walk, (bh) => {
        (ti(bh, be, 0, bf), bh.u8(aK));
      });
    }
    ["keyAhead"](b8) {
      return Math.max(b8, Math.ceil((this.scene.main.baseSpeed * Ul) / 1000 / 25));
    }
    ["stopKeyWalk"]() {
      if (!this.keyWalking) return;
      ((this.keyWalking = !1), (this.steerStopAt = this.nowMs));
      let b8 = this.scene.main,
        b9 = b8 ? b8.path : null;
      if (!b9 || b9 !== this.route) return;
      let bb = Math.min(b8.pi, b9.length / 2 - 1),
        bd = b9.slice(0, (bb + 1) * 2),
        be = this.glide,
        bf = be.on && be.path === b9;
      ((this.route = bd),
        (b8.path = bd),
        (this.routeSent = Math.min(this.routeSent, bb)),
        this.socket.send(aJ.Stop, (bg) =>
          bg
            .i16(bd[bb * 2])
            .i16(bd[bb * 2 + 1])
            .u8(b8.dir),
        ),
        bf && a9(b8, be, bd[bb * 2] * 25, bd[bb * 2 + 1] * 25, !0));
    }
    ["setTarget"](b8) {
      (b8 && this.blind && !b8.isSelf && b8.kind !== aP && (b8 = null),
        b8 !== this.scene.target &&
          ((this.targetFarSince = 0), (this.targetEngagedAt = -1000000000)),
        (this.scene.target = b8),
        b8 || ((this.autoAttack = !1), (this.pursueId = 0)),
        this.emitTarget());
    }
    ["emitTarget"]() {
      let b8 = this.scene.target;
      ((this.shownTarget = b8 ? b8.id : 0),
        b3.emit(
          "target",
          b8
            ? {
                id: b8.id,
                name: b8.name,
                level: b8.level,
                hp: b8.hp,
                maxHp: b8.maxHp,
                kind: b8.kind,
                cfgId: b8.cfgId || 0,
                sex: b8.sex || 0,
                mp: b8.mp,
                mpMax: b8.mpMax,
                pp: b8.pp,
                ppMax: b8.ppMax,
                masked: b8.cike === !0,
                object: b8.frameMonster === !0,
              }
            : null,
        ));
    }
    ["afterTargetChange"]() {
      this.scene.target === null &&
        (this.autoAttack || this.shownTarget !== 0) &&
        ((this.autoAttack = !1), this.emitTarget());
    }
    ["keepTarget"](b8, b9) {
      if (
        (this.autoAttack && this.pursueId === b8.id) ||
        this.arriveNpc === b8.id ||
        this.nowMs - this.targetEngagedAt <= Yl
      )
        return !0;
      let bb = this.route;
      if (b9.moving && bb !== null && b9.path === bb && bb.length >= 2) {
        let be = bb[bb.length - 2] - b8.tx,
          bf = bb[bb.length - 1] - b8.ty;
        if (be * be + bf * bf <= un * un) return !0;
      }
      let bd = this.targetHolds;
      for (let bg = 0; bg < bd.length; bg++) if (bd[bg](b8)) return !0;
      return !1;
    }
    ["checkTargetRange"](b8) {
      if (b8 < this.nextFarCheckAt) return;
      this.nextFarCheckAt = b8 + ql;
      let b9 = this.scene.target,
        bb = this.scene.main;
      if (b9 === null || !bb || this.loading) {
        this.targetFarSince = 0;
        return;
      }
      let bd = (b9.px - bb.px) / 25,
        be = (b9.py - bb.py) / 25;
      if (bd * bd + be * be <= zo * zo || this.keepTarget(b9, bb)) {
        this.targetFarSince = 0;
        return;
      }
      if (this.targetFarSince === 0) {
        this.targetFarSince = b8;
        return;
      }
      if (b8 - this.targetFarSince < jl) return;
      let bf = b9.id;
      (this.setTarget(null), b3.emit("target:far", { id: bf }));
    }
    ["noHitReason"](b8) {
      if (!b8 || b8.kind !== aO || b8.isSelf || b8.dead || this.pkBlockReason === null) return "";
      let b9 = this.pkBlockReason(b8) || "";
      return (b9 !== "" && typeof this.pkBlockPrelude == "function" && this.pkBlockPrelude(b8), b9);
    }
    ["canAttack"](b8) {
      return !b8 || b8.dead || b8.isSelf || b8.noPick
        ? !1
        : b8.kind === aQ
          ? !0
          : b8.kind === aO && this.canHitPlayer !== null && this.canHitPlayer(b8);
    }
    ["interact"](b8) {
      let b9 = this.tabClick;
      ((this.tabClick = !1),
        !(!b8 || !this.scene.main || (this.blind && !b8.isSelf && b8.kind !== aP)) &&
          (b8.kind === aO
            ? (this.setTarget(b8),
              this.canAct &&
                (b9 || this.shiftDown || this.ctrlDown) &&
                this.hitOrAutoSkills(b8, b9))
            : b8.kind === aQ
              ? (this.setTarget(b8), this.canAct && this.hitOrAutoSkills(b8, b9))
              : b8.kind === aP
                ? (this.setTarget(b8), this.canAct && this.walkToNpc(b8, b9))
                : this.setTarget(null)));
    }
    ["hitOrAutoSkills"](b8, b9) {
      (b9 && this.trochien && this.trochien.autoSkillsForTabSelect()) || this.hitChar(b8);
    }
    ["hitChar"](b8) {
      let b9 = this.scene.main;
      if (!(!b9 || !this.canAct)) {
        if (b8.dead) {
          b3.emit("notice", { type: 25, text: Rl });
          return;
        }
        if (!this.canAttack(b8)) {
          let bb = this.noHitReason(b8);
          bb && b3.emit("notice", { type: 1, text: bb });
          return;
        }
        if (b9.jumping && !this.inHitReach(b9, b8)) {
          this.quietJumpBusy || b3.emit("notice", { type: 1, text: Yo });
          return;
        }
        (this.stickHeld && !this.inHitReach(b9, b8)) ||
          ((this.autoAttack = !0),
          (this.pursueId = b8.id),
          (this.nextRepathAt = 0),
          this.pursueTarget());
      }
    }
    ["inHitReach"](b8, b9) {
      if (this.hitSkill !== null) {
        let bb = this.hitSkill.reachPx(),
          bd = b9.px - b8.px,
          be = b9.py - b8.py;
        return bd * bd + be * be <= bb * bb;
      }
      return me(b8.tx, b8.ty, b9.tx, b9.ty) <= oi;
    }
    ["routeNear"](b8, b9, bb) {
      let bd = this.scene.grid,
        be = bd.nearestWalkable(b8, b9);
      if (!be) return null;
      let bf = this.findRoute(be[0], be[1], bb);
      if (bf) return bf;
      let bg = this.walkOrigin(),
        bh = bd.reachableNear(bg[0], bg[1], b8, b9);
      return bh && (bh[0] !== be[0] || bh[1] !== be[1]) ? this.findRoute(bh[0], bh[1], bb) : null;
    }
    ["approach"](b8, b9) {
      let bb = this.routeNear(b8.tx, b8.ty, 40000);
      if (!bb) return !1;
      let bd = bb.length / 2 - 1,
        be = !1;
      for (let bf = 0; bf <= bd; bf++)
        if (me(bb[bf * 2], bb[bf * 2 + 1], b8.tx, b8.ty) <= b9) {
          ((bd = bf), (be = !0));
          break;
        }
      return bd < 1 ? be : ((this.keyWalking = !1), this.startRoute(bb.slice(0, (bd + 1) * 2)), !0);
    }
    ["approachPx"](b8, b9, bb) {
      let bd = this.routeNear(b8, b9, 40000);
      if (!bd) return -1;
      let be = bd.length / 2 - 1,
        bf = !1;
      for (let bh = 0; bh <= be; bh++) {
        let bj = (bd[bh * 2] - b8) * 25,
          bk = (bd[bh * 2 + 1] - b9) * 25;
        if (bj * bj + bk * bk <= bb * bb) {
          ((be = bh), (bf = !0));
          break;
        }
      }
      if (be < 1) return bf ? 0 : -1;
      this.keyWalking = !1;
      let bg = bd.slice(0, (be + 1) * 2);
      return (this.startRoute(bg), this.route === bg ? 1 : -1);
    }
    ["pursueTarget"]() {
      let b8 = this.scene.target,
        b9 = this.scene.main;
      if (!this.autoAttack || !b8 || b8.dead || !this.canAct || !this.scene.chars.has(b8.id)) {
        this.autoAttack = !1;
        return;
      }
      let bb = this.hitSkill;
      if (!this.inHitReach(b9, b8)) {
        if (b9.jumping) return;
        if (this.stickHeld) {
          ((this.autoAttack = !1), (this.pursueId = 0));
          return;
        }
        let bd = this.route,
          be = !1;
        if (bd && b9.path === bd) {
          if (bb !== null) {
            let bg = bb.reachPx(),
              bh = (bd[bd.length - 2] - b8.tx) * 25,
              bj = (bd[bd.length - 1] - b8.ty) * 25;
            be = bh * bh + bj * bj <= bg * bg;
          } else be = me(bd[bd.length - 2], bd[bd.length - 1], b8.tx, b8.ty) <= oi;
        }
        if (be || this.nowMs < this.nextRepathAt) return;
        ((this.nextRepathAt = this.nowMs + Fl), (this.chaseWalk = !0));
        let bf =
          bb !== null ? this.approachPx(b8.tx, b8.ty, bb.reachPx()) >= 0 : this.approach(b8, oi);
        ((this.chaseWalk = !1),
          bf ||
            ((this.autoAttack = !1),
            b3.emit("notice", { type: 1, text: "Không tới được mục tiêu" })));
        return;
      }
      if (b9.moving && !b9.jumping) {
        let bk = b9.path,
          bm = Math.min(b9.pi, bk.length / 2 - 1);
        if (bm < bk.length / 2 - 1) {
          let bn = this.glide,
            bp = bn.on && bn.path === bk,
            bq = bk.slice(0, (bm + 1) * 2);
          ((b9.path = bq),
            (this.route = bq),
            (this.routeSent = Math.min(this.routeSent, bm)),
            this.socket.send(aJ.Stop, (br) =>
              br
                .i16(bq[bm * 2])
                .i16(bq[bm * 2 + 1])
                .u8(b9.dir),
            ),
            bp && a9(b9, bn, bq[bm * 2] * 25, bq[bm * 2 + 1] * 25, !0));
        }
        return;
      }
      ((this.autoAttack = !1),
        (this.pursueId = 0),
        b9.jumping || b9.face(b8.tx, b8.ty),
        bb !== null
          ? bb.send(b8)
          : this.nowMs >= this.nextAttackAt &&
            ((this.nextAttackAt = this.nowMs + Ol),
            this.socket.send(aJ.Attack, (br) => br.u32(b8.id).u16(0))));
    }
    ["checkAutoAttack"]() {
      let b8 = this.scene.target;
      (this.shiftDown || this.ctrlDown) &&
        b8 !== null &&
        (b8.kind === aO || b8.kind === aQ) &&
        ((this.autoHitId = b8.id), (this.autoHitAt = this.nowMs + Nl));
    }
    ["clearAutoAttack"]() {
      this.autoHitAt = 0;
    }
    ["walkToNpc"](b8, b9) {
      let bb = this.scene.main;
      if (((this.autoAttack = !1), (this.pursueId = 0), bb.jumping)) {
        b3.emit("notice", { type: 1, text: Yo });
        return;
      }
      let bd = b8.tx * 25 - bb.px,
        be = b8.ty * 25 - bb.py;
      if (((this.arriveNpc = b8.id), bd * bd + be * be <= cn * cn)) {
        this.npcArrived();
        return;
      }
      this.chaseWalk = b9;
      let bf = this.approachPx(b8.tx, b8.ty, cn);
      ((this.chaseWalk = !1), bf === 1 ? (this.arrive = Vo) : this.npcArrived());
    }
    ["npcArrived"]() {
      let b8 = this.scene.main,
        b9 = this.scene.chars.get(this.arriveNpc);
      if (((this.arriveNpc = 0), !b8 || !b9 || this.scene.target !== b9)) return;
      let bb = cn + Hl,
        bd = b9.px - b8.px,
        be = b9.py - b8.py;
      if (!(bd * bd + be * be > bb * bb)) {
        if (this.onNpcClick) this.onNpcClick(b9);
        else {
          if (b9.talk) {
            let bf = this.self && this.self.sex === 1 ? "Cô nương" : "Thiếu hiệp";
            b3.emit("chat", {
              channel: aI,
              id: b9.id,
              name: b9.name,
              text: b9.talk.replace(/\{[^}/]*\/[^}]*\}/g, bf),
            });
          }
        }
      }
    }
    ["inView"](b8) {
      let b9 = this.scene,
        bb = b9.r,
        bd = bb && bb.width > 0 ? bb.width : 0,
        be = bb && bb.height > 0 ? bb.height : 0,
        bf = Math.ceil((bd / 25 - 1) / 2) + 1,
        bg = Math.ceil((be / 25 - 1) / 2) + 1,
        bh = Math.floor((b9.camX + bd / 2) / 25),
        bj = Math.floor((b9.camY + be / 2) / 25);
      return b8.tx > bh - bf && b8.tx < bh + bf && b8.ty > bj - bg && b8.ty < bj + bg;
    }
    ["tabSelect"]() {
      let b8 = this.scene,
        b9 = b8.main;
      if (!b9 || this.loading) return;
      let bb = this.tabList;
      for (; bb.length > 0;) {
        let bf = bb.shift();
        if (b8.chars.get(bf.id) === bf && !bf.dead) {
          this.inView(bf) && ((this.tabClick = !0), this.interact(bf));
          return;
        }
      }
      let bd = [aO, aQ, aP];
      for (let bg = 0; bg < bd.length && bb.length === 0; bg++)
        for (let bh of b8.chars.values())
          bh.kind !== bd[bg] ||
            bh.isSelf ||
            bh.dead ||
            bh.noPick ||
            (bh.kind === aO && this.tabSkipPlayer !== null && this.tabSkipPlayer(bh)) ||
            (this.inView(bh) && bb.push(bh));
      if (bb.length === 0) return;
      let be = (bj) => Math.hypot(bj.px - b9.px, bj.py - b9.py);
      (bb.sort((bj, bk) => be(bj) - be(bk)), (this.tabClick = !0), this.interact(bb.shift()));
    }
    ["sendChat"](b8, b9) {
      ((b9 = String(b9 || "").trim()), b9 && this.socket.send(aJ.Chat, (bb) => bb.u8(b8).str(b9)));
    }
    ["update"](b8, b9) {
      if (
        ((this.nowMs = b8),
        this.scene.update(b8, b9),
        this.loading || this.emitPos(),
        this.updateScreenFx(),
        this.autoHitAt !== 0 && b8 >= this.autoHitAt)
      ) {
        this.autoHitAt = 0;
        let bb = this.scene.target;
        bb !== null &&
          bb.id === this.autoHitId &&
          this.scene.chars.get(bb.id) === bb &&
          this.hitChar(bb);
      }
      if (
        (this.autoAttack && !this.scene.main?.moving && this.pursueTarget(),
        this.portalPull !== null && this.updatePortalPull(b8),
        this.checkTargetRange(b8),
        this.steerWait &&
          b8 - this.steerStopAt >= a5 &&
          ((this.steerWait = !1),
          this.steerOn && !this.keyWalking && !this.autoAttack && this.canAct && this.stepKeys()),
        this.steerOn && this.keyWalking)
      ) {
        let bd = this.steerX * this.steerUx + this.steerY * this.steerUy;
        bd < a1 && b8 - this.steerAt >= (bd < a2 ? a3 : a4) && this.stepKeys();
      }
    }
    ["landHit"](b8, b9, bb, bd, be, bf, bg, bh) {
      let bj = this.scene,
        bk = (be & aC) !== 0;
      if (
        (b3.emit("combat:hit", {
          attackerId: b8,
          targetId: b9,
          dmg: bd,
          flags: be,
          hp: bf,
          skill: bg,
          skillId: bg,
          swung: !0,
        }),
        !bb || bb.dead)
      )
        return;
      let bm = this.self ? this.self.id : 0,
        bn = b8 !== 0 && b8 === bm,
        bp = Ro(bn, bb.isSelf, bd, be, bg);
      (bj.float(bb, bp.text, bp.kind, bh),
        bk ||
          ((bb.hp = be & aD ? 0 : Math.max(0, bf)),
          bn && be & aR && Le(bg) !== en && typeof bj.shake == "function" && bj.shake(zl, Zl, bh),
          !(bb.kind === aQ && (bb.mobType === Ll || bb.mobType === Il)) &&
            !(be & aD) &&
            !bb.moving &&
            !bb.jumping &&
            bb.status !== ad &&
            bb.setStatus(ae, bh, !0)),
        be & aD && this.entityDied(bb, b8, bh),
        bb.isSelf && this.attr
          ? ((this.attr.hp = bb.hp), b3.emit("self:attr", this.attr))
          : bj.target === bb && this.emitTarget());
    }
    ["landDot"](b8, b9, bb, bd) {
      if (!b8 || b8.dead) return;
      let be = Ho(b8.isSelf, b9);
      (this.scene.float(b8, be.text, be.kind, bd),
        (b8.hp = Math.max(0, bb)),
        b8.isSelf && this.attr
          ? ((this.attr.hp = b8.hp), b3.emit("self:attr", this.attr))
          : this.scene.target === b8 && this.emitTarget());
    }
    ["layCorpse"](b8, b9, bb, bd) {
      let be = Math.hypot(b9 * 25 - b8.px, bb * 25 - b8.py);
      if (be < 1) {
        ((b8.tx = b9), (b8.ty = bb));
        return;
      }
      be > Gl * 25 ? b8.setTile(b9, bb) : b8.slideTo(b9, bb, Wl, bd);
    }
    ["entityDied"](b8, b9, bb) {
      if (b8.dead) return;
      let bd = b8.kind === aQ;
      (b8.die(bb, bd, bd),
        b3.emit("combat:death", { targetId: b8.id, killerId: b9 }),
        this.scene.target === b8 && this.setTarget(null),
        b8.isSelf &&
          ((this.route = null),
          (this.autoAttack = !1),
          (this.pursueId = 0),
          (this.keyWalking = !1),
          b3.emit("self:dead", { killerId: b9 }),
          this.reviveUi ||
            b3.emit("notice", {
              type: 1,
              text: "Bạn đã trọng thương, sẽ hồi sinh sau giây lát",
              noi: !0,
            })));
    }
    ["updateScreenFx"]() {
      let b8 = this.scene,
        b9 = this.settings;
      b8.shakeEnabled = b9 !== null && !b9.on("noShake");
      let bb = 0,
        bd = this.attr,
        be = b8.main;
      if (
        b9 !== null &&
        !b9.on("noHeart") &&
        bd !== null &&
        be !== null &&
        !be.dead &&
        bd.maxHp > 0 &&
        bd.hp > 0
      ) {
        let bf = bd.hp / bd.maxHp;
        bf <= ai && (bb = (ai - bf) / ai + Jl);
      }
      bb !== b8.bloodAlpha && typeof b8.setBlood == "function" && b8.setBlood(bb);
    }
    ["tip"](b8, b9, bb, bd, be = 0) {
      let bf = this.scene;
      typeof bf.tip == "function" ? bf.tip(b8, b9, bb, bd, be) : bf.float(b8, b9, bb, bd);
    }
    ["attrTips"](b8, b9, bb) {
      let bd = this.nowMs;
      (bb.atk !== b9.atk && this.tip(b8, Kt(er, bb.atk - b9.atk), "attr", bd),
        bb.def !== b9.def && this.tip(b8, Kt(nr, bb.def - b9.def), "attr", bd),
        bb.maxHp !== b9.maxHp && this.tip(b8, Kt(ir, bb.maxHp - b9.maxHp), "maxHp", bd),
        bb.level === b9.level && bb.exp > b9.exp && this.gopKn.them(bb.exp - b9.exp));
    }
    ["bindTips"]() {
      (b3.on("self:info", () => {
        ((this.tipMp = this.tipMpMax = this.tipPp = this.tipPpMax = this.tipZhenqi = -1),
          this.gopKn.xoa());
      }),
        b3.on("skill:mp", (b8) => {
          let b9 = this.scene.main;
          (b9 &&
            this.tipMp >= 0 &&
            (b8.mpMax !== this.tipMpMax &&
              this.tip(b9, Kt(sr, b8.mpMax - this.tipMpMax), "maxMp", this.nowMs),
            b8.mp !== this.tipMp && this.tip(b9, Kt("", b8.mp - this.tipMp), "mp", this.nowMs)),
            (this.tipMp = b8.mp),
            (this.tipMpMax = b8.mpMax));
        }),
        b3.on("self:pp", (b8) => {
          let b9 = this.scene.main;
          (b9 &&
            this.tipPp >= 0 &&
            (b8.ppMax !== this.tipPpMax &&
              this.tip(b9, Kt(or, b8.ppMax - this.tipPpMax), "attr", this.nowMs),
            b8.pp !== this.tipPp && this.tip(b9, Kt("", b8.pp - this.tipPp), "pp", this.nowMs)),
            (this.tipPp = b8.pp),
            (this.tipPpMax = b8.ppMax));
        }),
        b3.on("zhenqi", (b8) => {
          let b9 = this.scene.main;
          (b9 &&
            this.tipZhenqi >= 0 &&
            b8.now !== this.tipZhenqi &&
            this.tip(b9, Kt(tr, b8.now - this.tipZhenqi), "gp", this.nowMs),
            (this.tipZhenqi = b8.now));
        }));
    }
    ["debugInfo"]() {
      let b8 = this.scene.main;
      return {
        scene: {
          id: this.sceneId,
          name: this.scene.info ? this.scene.info.name : "",
          players: this.scene.counts.players,
          monsters: this.scene.counts.monsters,
          npcs: this.scene.counts.npcs,
        },
        self: b8
          ? { tx: b8.tx, ty: b8.ty, dir: b8.dir, status: b8.status }
          : { tx: 0, ty: 0, dir: 0, status: "" },
      };
    }
  },
  ea = "http://www.w3.org/2000/svg",
  na = {
    grid: [
      ["rect", { x: "3", y: "3", width: "7.5", height: "7.5", rx: "2.2" }],
      ["rect", { x: "13.5", y: "3", width: "7.5", height: "7.5", rx: "2.2" }],
      ["rect", { x: "3", y: "13.5", width: "7.5", height: "7.5", rx: "2.2" }],
      ["rect", { x: "13.5", y: "13.5", width: "7.5", height: "7.5", rx: "2.2" }],
    ],
    chat: [
      [
        "path",
        {
          d: "M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17.5H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5z",
        },
      ],
      ["circle", { cx: "8", cy: "11.5", r: "1.3", fill: "currentColor" }],
      ["circle", { cx: "12", cy: "11.5", r: "1.3", fill: "currentColor" }],
      ["circle", { cx: "16", cy: "11.5", r: "1.3", fill: "currentColor" }],
    ],
    buff: [
      ["path", { d: "M6 12.5l6-6 6 6" }],
      ["path", { d: "M6 18l6-6 6 6" }],
      ["path", { d: "M3.5 21.5h17" }],
    ],
    target: [
      ["circle", { cx: "12", cy: "12", r: "7" }],
      ["path", { d: "M12 2v5M12 17v5M2 12h5M17 12h5" }],
      ["circle", { cx: "12", cy: "12", r: "1.8", fill: "currentColor" }],
    ],
    action: [
      ["circle", { cx: "12", cy: "4.5", r: "2.2" }],
      ["path", { d: "M12 7.5v7M12 14.5l-4 6.5M12 14.5l4 6.5M12 9.5l-6-3M12 9.5l5.5 1.5 2.5-4" }],
    ],
    map: [
      ["path", { d: "M3 6l6-2.5 6 2.5 6-2.5v14.5l-6 2.5-6-2.5-6 2.5z" }],
      ["path", { d: "M9 3.5v14.5M15 6v14.5" }],
    ],
    layout: [
      ["path", { d: "M12 3v18M3 12h18" }],
      ["path", { d: "M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" }],
    ],
    channel: [["path", { d: "M4 8h13l-3-3M20 16H7l3 3" }]],
    rank: [
      ["path", { d: "M7 3.5h10v5a5 5 0 0 1-10 0z" }],
      [
        "path",
        {
          d: "M7 5.5H4v1.5a3 3 0 0 0 3 3M17 5.5h3v1.5a3 3 0 0 1-3 3M12 13.5v4M8 20.5h8M9.5 17.5h5v3h-5z",
        },
      ],
    ],
  },
  mh = Object.freeze(Object.keys(na));
function ia(b8, b9) {
  let bb = na[b9];
  if (!bb || !b8 || typeof b8.createElementNS != "function") return null;
  let bd = b8.createElementNS(ea, "svg");
  (bd.setAttribute("viewBox", "0 0 24 24"),
    bd.setAttribute("class", "vl-ico vl-ico-" + b9),
    bd.setAttribute("aria-hidden", "true"),
    bd.setAttribute("fill", "none"),
    bd.setAttribute("stroke", "currentColor"),
    bd.setAttribute("stroke-width", "1.8"),
    bd.setAttribute("stroke-linecap", "round"),
    bd.setAttribute("stroke-linejoin", "round"));
  for (let [be, bf] of bb) {
    let bg = b8.createElementNS(ea, be);
    for (let [bh, bj] of Object.entries(bf)) bg.setAttribute(bh, bj);
    bd.append(bg);
  }
  return bd;
}
var ar = 26,
  lr = 25,
  rr = new Set([2, 3, 10, 17]);
function sa(b8) {
  return b8.kind === aO ? 0 : rr.has(b8.mobType) ? 1 : 2;
}
function cr(b8) {
  let b9 = b8.hp / b8.maxHp,
    bb = b8.kind === aQ;
  return b9 < 0.3 ? (bb ? 10 : 40) : b9 < 0.6 ? (bb ? 20 : 50) : bb ? 30 : 60;
}
function oa(b8, b9, bb) {
  return (
    bb !== b8.main &&
    (bb.kind === aQ || bb.kind === aO) &&
    b9.canAttack(bb) &&
    !(typeof b9.noAutoPick == "function" && b9.noAutoPick(bb))
  );
}
function ur(b8, b9) {
  let bb = b8.main;
  if (!bb || !b8.chars) return [];
  let bd = [];
  for (let bf of b8.chars.values()) {
    if (!oa(b8, b9, bf)) continue;
    let bg = Math.hypot(bf.tx - bb.tx, bf.ty - bb.ty);
    bg <= ar && bd.push({ c: bf, d: bg, tier: sa(bf) });
  }
  bd.sort((bh, bj) => bh.tier - bj.tier || bh.d - bj.d);
  let be = bd.length > 1 ? bd[0].tier : -1;
  return (be < 0 ? bd : bd.filter((bh) => bh.tier === be)).map((bh) => bh.c);
}
function aa(b8, b9) {
  let bb = ur(b8, b9);
  if (bb.length === 0) return null;
  let bd = b8.target,
    be = bd ? bb.indexOf(bd) : -1;
  return bb[be >= 0 ? (be + 1) % bb.length : 0];
}
function la(b8, b9) {
  let bb = b8.main;
  if (!bb || !b8.chars) return null;
  let bd = [];
  for (let be of b8.chars.values()) {
    if (!oa(b8, b9, be)) continue;
    let bf = Math.hypot(be.px - bb.px, be.py - bb.py);
    bf <= lr * 25 && bd.push({ c: be, d: bf, tier: sa(be), pri: cr(be) });
  }
  return (
    bd.sort((bg, bh) => {
      if (bg.tier !== bh.tier) return bg.tier - bh.tier;
      let bj = Math.round(bg.d - bh.d);
      return Math.abs(bj) > 25 ? bj : bg.pri !== bh.pri ? bg.pri - bh.pri : bj;
    }),
    bd.length > 0 ? bd[0].c : null
  );
}
var hr = 3000,
  ra = 120,
  li = -1,
  ri = 8000,
  fr = 6000,
  pr = 300,
  dr = 3000,
  ca = 64,
  ci = 0,
  Oe = 1,
  gr = 2,
  mr = 4;
function ua(b8) {
  return b8.mode === Oe || (b8.mode === ci && (b8.flags & mr) !== 0);
}
var hn = "Mục tiêu không tồn tại",
  ha = "Thứ lỗi, khoảng cách với đối phương xa";
function fa(b8) {
  let { game: b9, scene: bb, bus: bd } = b8,
    be = { on: !1, slot: 0, targetId: 0, at: 0 },
    bf = { held: !1, nextHoldAt: 0 },
    bg = { id: 0, at: -ri },
    bh = { on: !1, id: 0, lostAt: 0 },
    bj = new Map(),
    bk = new Map(),
    bm = { hitMe: bj, byOther: bk, engageId: 0, now: 0, faceX: 0, faceY: 0, selfId: 0 };
  function bn(bK, bL = 1) {
    bd.emit("notice", { type: bL, text: bK });
  }
  function bp(bK) {
    return bK && typeof b9.noHitReason == "function" ? b9.noHitReason(bK) : "";
  }
  function bq(bK, bL, bM) {
    if (bK.size >= ca && !bK.has(bL)) {
      for (let [bN, bO] of bK) bM - bO > fr && bK.delete(bN);
      bK.size >= ca && bK.clear();
    }
    bK.set(bL, bM);
  }
  (bd.on("combat:hit", (bK) => {
    let bL = b9.self ? b9.self.id : 0;
    if (!bK || bL === 0 || bK.attackerId === 0) return;
    let bM = b9.nowMs || 0;
    if (bK.targetId === bL) bq(bj, bK.attackerId, bM);
    else {
      if (bK.attackerId !== bL) {
        let bN = bb.chars.get(bK.attackerId);
        bN && bN.kind === aO && bq(bk, bK.targetId, bM);
      }
    }
  }),
    bd.on("combat:swing", (bK) => {
      let bL = b9.self ? b9.self.id : 0;
      bK &&
        bL !== 0 &&
        bK.targetId === bL &&
        bK.attackerId !== 0 &&
        bq(bj, bK.attackerId, b9.nowMs || 0);
    }),
    bd.on("target:far", (bK) => {
      bK &&
        (bh.on && bh.id === bK.id && bI(),
        bg.id === bK.id && (bg.id = 0),
        be.on && be.targetId === bK.id && (be.on = !1));
    }),
    bd.on("scene:enter", () => {
      (bj.clear(), bk.clear(), (be.on = !1), (bg.id = 0), (bh.on = !1));
    }));
  let br = b8.entry || ((bK) => (b9.skillBar && b9.skillBar.bar && b9.skillBar.bar[bK]) || null),
    bt = b8.use || ((bK) => b9.skillBar.use(bK)),
    bv = b8.driving || (() => !1);
  function bw(bK) {
    return bK.jumping === !0 || bK.status === ad;
  }
  function bx(bK, bL, bM) {
    let bN = bL.px - bK.px,
      bO = bL.py - bK.py;
    return bN * bN + bO * bO <= bM * bM;
  }
  function by(bK, bL) {
    ((be.on = !0), (be.slot = bK), (be.targetId = bL ? bL.id : 0), (be.at = b9.nowMs || 0));
  }
  function bz(bK) {
    ((bg.id = bK ? bK.id : 0), (bg.at = b9.nowMs || 0));
  }
  function bA(bK, bL) {
    if (bK && b9.canAttack(bK)) return bK;
    let bM = bb.target;
    return bM && b9.canAttack(bM) ? bM : bC(bL);
  }
  function bB(bK, bL) {
    if (bK && b9.canAttack(bK)) return bK;
    let bM = bb.target;
    return bL && bM && b9.canAttack(bM) ? bM : la(bb, b9);
  }
  function bC(bK) {
    let bL = bb.main;
    return (
      (bm.engageId = (b9.nowMs || 0) - bg.at <= ri ? bg.id : 0),
      (bm.now = b9.nowMs || 0),
      (bm.selfId = b9.self ? b9.self.id : 0),
      f(bb, b9, bK, b8.steerX(), b8.steerY(), bm, bL ? bL.dir : 0)
    );
  }
  function bD(bK, bL) {
    let bM = bb.main;
    if (!bM || !b9.canAct) return !1;
    let bN = b9.hitSkill ? b9.hitSkill.reachPx() : 50,
      bO = bA(bK, bN);
    if (!bO) {
      let bP = bb.target;
      if (!bL && bP && !bP.dead && bP.kind === aP && !b8.steering()) return (b9.interact(bP), !0);
      if (!bL) {
        let bQ = bp(bP);
        bn(bQ || hn, bQ ? 1 : 5);
      }
      return !1;
    }
    return (
      bb.target !== bO && b9.setTarget(bO),
      bw(bM)
        ? (bL || (bz(bO), by(li, bO)), !bL)
        : b8.steering() && !b9.inHitReach(bM, bO)
          ? (bL || (bz(bO), bn(ha)), !1)
          : (bz(bO), b8.pause(), b9.hitChar(bO), !0)
    );
  }
  function bE(bK, bL) {
    let bM = bb.main,
      bN = br(bK);
    if (!bM || !bN || !b9.canAct) return !1;
    let bO = bN.known || null;
    return !bO || (bO.def.mode !== ci && bO.def.mode !== Oe)
      ? !bO || bO.def.mode !== gr
        ? (bt(bK), !0)
        : !1
      : bF(bO, bL, bK);
  }
  function bF(bK, bL, bM) {
    let bN = bb.main;
    if (!bN || !bK || !b9.canAct || (bK.def.mode !== ci && bK.def.mode !== Oe)) return !1;
    if ((b9.nowMs || 0) < bK.cdEnd) return (b9.skillBar.cast(bK), !1);
    let bO = null;
    if (ua(bK.def)) {
      let bP = b8.flash ? b8.flash() : null;
      if (((bO = bP ? bB(bL, bP.lock) : bA(bL, bK.def.range * 25)), !bO && bK.def.mode === Oe)) {
        let bQ = bp(bb.target);
        return (bn(bQ || (b9.skillBar.text ? b9.skillBar.text.needTarget : hn), bQ ? 1 : 5), !1);
      }
      bO && (bb.target !== bO && b9.setTarget(bO), bz(bO));
    }
    return bw(bN)
      ? (typeof b9.skillBar.noteAutoPk == "function" && b9.skillBar.noteAutoPk(bO),
        bM < 0 ? !1 : (by(bM, bO), !0))
      : bO && bK.def.mode === Oe && b8.steering() && !bx(bN, bO, bK.def.range * 25)
        ? (bn(ha), !1)
        : (b8.pause(), b9.skillBar.cast(bK), !0);
  }
  function bG(bK, bL) {
    if (bK - be.at > hr || !b9.canAct) {
      be.on = !1;
      return;
    }
    if (bw(bL)) return;
    let bM = be.slot,
      bN = (be.targetId !== 0 && bb.chars.get(be.targetId)) || null;
    if (bM !== li) {
      let bO = br(bM);
      if (bO && bO.known && bK < bO.known.cdEnd) return;
    }
    ((be.on = !1),
      !(be.targetId !== 0 && (!bN || bN.dead)) && (bM === li ? bD(bN, !0) : bE(bM, bN)));
  }
  function bH(bK) {
    let bL = b9.skillBar;
    return (
      !be.on &&
      !b9.autoAttack &&
      !(bL && bL.pending && bL.pending()) &&
      !bw(bK) &&
      (!b9.hitSkill || !b9.hitSkill.cooling || !b9.hitSkill.cooling())
    );
  }
  function bI() {
    ((bh.on = !1), (bh.id = 0), (bh.lostAt = 0));
  }
  function bJ(bK) {
    let bL = bb.main;
    if (!bL) {
      be.on = !1;
      return;
    }
    if ((be.on && bG(bK, bL), !(bK < bf.nextHoldAt))) {
      if (((bf.nextHoldAt = bK + ra), bh.on)) {
        let bM = bb.chars.get(bh.id);
        bM
          ? bM.dead
            ? bI()
            : ((bh.lostAt = 0),
              bb.target !== bM && b9.canAttack(bM) && bH(bL) && b9.setTarget(bM),
              b9.canAttack(bM) && b9.canAct && bH(bL) && !bv() && bD(bM, !0))
          : bh.lostAt === 0
            ? (bh.lostAt = bK)
            : bK - bh.lostAt > dr && bI();
        return;
      }
      bf.held && b8.holdOn() && bH(bL) && !bv() && bD(null, !0);
    }
  }
  return {
    queue: be,
    state: bf,
    engage: bg,
    lock: bh,
    hitMe: bj,
    byOther: bk,
    attack: bD,
    cast: bE,
    castKnown: bF,
    update: bJ,
    busy: bw,
    pick: bC,
    unlock: bI,
    attackDown() {
      return ((bf.held = !0), (bf.nextHoldAt = (b9.nowMs || 0) + ra), bD(null, !1));
    },
    attackUp() {
      bf.held = !1;
    },
    stickReleased() {
      let bK = bb.target,
        bL = bb.main;
      return !bL ||
        !bK ||
        bK.dead ||
        bK.id !== bg.id ||
        (b9.nowMs || 0) - bg.at > ri ||
        bh.on ||
        bK.kind !== aQ ||
        !b9.canAttack(bK) ||
        !b9.canAct ||
        !bx(bL, bK, pr)
        ? !1
        : bD(bK, !0);
    },
    lockOn(bK) {
      ((bh.on = !0), (bh.id = bK.id), (bh.lostAt = 0), (bf.nextHoldAt = 0));
    },
    far(bK) {
      let bL = bb.main,
        bM = bb.target,
        bN = br(bK);
      return !bL || !bM || bM.dead || !bN || !bN.known || !ua(bN.known.def)
        ? !1
        : !bx(bL, bM, bN.known.def.range * 25);
    },
  };
}
var Tr = "Đóng",
  ui = "Thiết lập",
  Ar = "Lưu",
  w = {
    settings: "Cài đặt điều khiển, hiển thị và PK",
    move: "Kiểu đi",
    moveFree: "Tự do theo góc",
    moveDir8: "8 hướng",
    stick: "Cần điều khiển",
    stickFloat: "Hiện ở chỗ chạm",
    stickFixed: "Cố định",
    jump: "Chạm nhanh nút Khinh công",
    tiles: "\x20ô",
    zoom: "Tầm nhìn (chụm / mở hai ngón trên màn chơi cũng được)",
    hold: "Giữ nút Đánh",
    holdOn: "Đánh liên tục",
    holdOff: "Mỗi lần chạm một đòn",
    hand: "Tay thuận",
    handRight: "Tay phải bấm nút",
    handLeft: "Tay trái bấm nút",
    edit: "Sửa bố cục",
    editTitle: "Chỉnh bố cục: kéo nút / khung tới chỗ muốn đặt, chạm để chỉnh cỡ, độ rõ",
    dragOne: "Từng nút",
    dragGroup: "Cả cụm",
    stow: "Cất vào lưới",
    tray: "Bảng lưới",
    preset: "Bộ bố cục",
    none: "chưa chọn nút nào",
    size: "Cỡ nút",
    alpha: "Độ rõ",
    skill: "Chiêu ở ô này",
    empty: "Bỏ trống",
    reset: "Về mặc định",
    done: Ar + " và thoát",
    pageControl: "Điều khiển",
    pageView: "Hiển thị",
    pagePk: "PK",
    text: "Cỡ chữ, giữ sáng màn hình",
    autoHide: "Khi đang giao tranh",
    autoHideOn: "Tự ẩn bớt giao diện",
    autoHideOff: "Giữ nguyên",
    focus: "Chế độ PK (ẩn hết giao diện phụ)",
    on: "Bật",
    off: "Tắt",
    blocks: "Các khối đang hiện (bấm để ẩn / hiện)",
    pkMode: "Chế độ PK",
    pkLock: "Khoá mục tiêu khi PK người",
    pkLockOn: "Tự đánh tiếp và bám theo",
    pkLockOff: "Mỗi lần chạm một đòn",
    pkAfk: "Đang treo máy mà bị người khác đánh",
    pkAfkGo: "Treo máy tiếp",
    pkPath: "Đang tự đi mà bị người khác đánh",
    pkPathGo: "Đi tiếp",
    pkStop: "Dừng và báo",
    pkCounter: "Dừng và phản công",
    chain: "Chuỗi chiêu PK (chạm nút Chuỗi chiêu để bật / tắt, giữ để cài)",
    chainSet: "Cài chuỗi chiêu",
    chainBasic: "Khi mọi chiêu của chuỗi đang hồi",
    chainBasicOn: "Đánh thường",
    chainBasicOff: "Đứng chờ",
  },
  da = [
    ["mobHideTask", "Nhiệm vụ"],
    ["mobHideEvents", "Nút sự kiện"],
    ["mobHideChat", "Chat"],
    ["mobHideMap", "Bản đồ nhỏ"],
    ["mobHideInfo", "Giờ / FPS / ping"],
    ["mobHideTeam", "Đồng đội"],
  ],
  ga = ["Hòa bình", "Tổ đội", "Bang hội", "Toàn thể"],
  Sr = {
    joy: "Cần điều khiển",
    attack: "Nút Tấn Công",
    jump: "Nút Khinh Công",
    tab: "Nút khoá / đổi mục tiêu",
    pk: "Nút PK",
    pick: "Nút Nhặt",
    auto: "Nút Tự Đánh",
    ride: "Nút Ngựa",
    sit: "Nút Ngồi",
    fly: "Nút Khinh Công (cột trái)",
    m0: "Ô chiêu thú 1",
    m1: "Ô chiêu thú 2",
    m2: "Ô chiêu thú 3",
    m3: "Ô chiêu thú 4",
    m4: "Ô chiêu thú 5",
    act: "Nút Hành động",
    eye: "Nút chế độ PK",
    grid: "Nút lưới chức năng",
    chat: "Nút chat nhanh",
    buff: "Nút BUFF",
    pkf: "Nút PK mọi phím tắt",
    bag: "Nút Hành trang",
    chain: "Nút Chuỗi chiêu",
    p0: "Ô thuốc sinh lực",
    p1: "Ô thuốc nội lực",
    pages: "Dải nút đổi trang chiêu",
    mail: "Nút Phi Cáp Truyền Thư",
    tuchoi: "Nút Tự chơi (nhiệm vụ ngày / tuần)",
  },
  hi = {
    self: "Khung nhân vật",
    map: "Bản đồ nhỏ",
    target: "Khung mục tiêu",
    quest: "Dải nhiệm vụ",
    chat: "Khung chat",
  },
  Er = {
    self: [".hud-self"],
    map: [".minimap-panel"],
    target: [".hud-target"],
    quest: [".task-tracker", ".tm-hud"],
    chat: [".chat-log", ".chat-bg", ".chat-tabs", ".chat-input-row"],
  },
  ma = {
    skills: "Cụm chiêu",
    top: "Hàng nút trên",
    left: "Cột trái",
    mount: "Ô chiêu thú",
    joy: "Cần điều khiển",
  },
  _r = (b8) =>
    J(b8.id) >= 0
      ? "Ô chiêu " + (J(b8.id) + 1) + " của trang đang hiện"
      : Sr[b8.id] || (G(b8.id) && b8.el && b8.el.getAttribute("aria-label")) || b8.id,
  Mr = (b8) => b7("/res/data/ico_jpg/icon_" + (b8 | 0) + ".jpg");
function ka(b8) {
  let { doc: b9, ui: bb, layer: bd, game: be } = b8;
  function bf(bX, bY, bZ) {
    let c0 = b9.createElement(bX);
    return ((c0.className = bY), bZ !== void 0 && (c0.textContent = bZ), c0);
  }
  function bg(bX, bY, bZ = "") {
    let c0 = bf("div", "vl-btn " + bZ, bX);
    return (c0.setAttribute("role", "button"), c0.addEventListener("click", bY), c0);
  }
  function bh(bX) {
    let bY = bf("div", "vl-panel-x");
    return (
      bY.setAttribute("role", "button"),
      bY.setAttribute("aria-label", Tr),
      bY.addEventListener("click", (bZ) => {
        (bZ && typeof bZ.stopPropagation == "function" && bZ.stopPropagation(), bX());
      }),
      bY
    );
  }
  function bj(bX) {
    let bY = bf("div", "vl-pp-row");
    return (bY.append(bf("div", "vl-pp-label", bX)), bY);
  }
  function bk(bX, bY, bZ) {
    let c0 = bf("div", "vl-pp-seg"),
      c1 = bY.map((c2) => {
        let c3 = bg(c2.text, () => bZ(c2.value));
        return (c0.append(c3), c3);
      });
    return (
      bX.append(c0),
      (c2) => c1.forEach((c3, c4) => c3.classList.toggle("is-on", bY[c4].value === c2))
    );
  }
  function bm(bX, bY, bZ, c0) {
    let c1 = b9.createElement("input");
    ((c1.className = "vl-pp-range"),
      (c1.type = "range"),
      (c1.min = String(bY)),
      (c1.max = String(bZ)),
      (c1.step = String(c0)));
    let c2 = bf("div", "vl-pp-value");
    bX.append(c1, c2);
    let c3 = () => {
      typeof c1.style.setProperty == "function" &&
        c1.style.setProperty("--vl-pp-fill", String((Number(c1.value) - bY) / (bZ - bY || 1)));
    };
    return (c1.addEventListener("input", c3), { input: c1, out: c2, fill: c3 });
  }
  function bn() {
    (bM(bv), b8.bus.emit("settings:open", { tab: "mobile" }));
  }
  function bp() {
    (bM(bv), b8.bus.emit("pkchain:open", {}));
  }
  let bq = null;
  function br() {
    return {
      TEXT: w,
      TEXT_SETUP: ui,
      BLOCKS: da,
      PK_MODES: ga,
      opt: b8.opt,
      setOpt: b8.setOpt,
      pkMode: () => (be.pk ? be.pk.mode() : 0),
      setPkMode: (bX) => be.pk && be.pk.setMode(bX),
      openEdit: () => bV(),
      openSetup: bn,
      openChain: bp,
    };
  }
  let bv = null;
  b8.bus.on("pk:mode", () => {
    bv !== null && bv.mo && bv.sync();
  });
  function bw() {
    if (bq !== null && bq.caiDat) return bq.caiDat(br());
    let bX = bf("div", "vl-pad-panel vl-pad-settings hidden");
    (bX.append(bf("div", "vl-pp-title", w.settings)), bX.append(bh(() => bM(bv))));
    let bY = [],
      bZ = bf("div", "vl-pp-row vl-pp-tabs"),
      c0 = [
        bf("div", "vl-pp-page"),
        bf("div", "vl-pp-page hidden"),
        bf("div", "vl-pp-page hidden"),
      ],
      c1 = (ck) => {
        (c0.forEach((cm, cp) => cm.classList.toggle("hidden", cp !== ck)), c2(ck));
      },
      c2 = bk(
        bZ,
        [
          { value: 0, text: w.pageControl },
          { value: 1, text: w.pageView },
          { value: 2, text: w.pagePk },
        ],
        c1,
      );
    (c2(0), bX.append(bZ, ...c0));
    let c3 = (ck, cm, cp, cq) => {
      let cs = bj(cm),
        cu = bk(cs, cq, (cv) => b8.setOpt(cp, cv));
      (bY.push(() => cu(b8.opt(cp))), c0[ck].append(cs));
    };
    (c3(0, w.move, "padMove", [
      { value: 0, text: w.moveFree },
      { value: 1, text: w.moveDir8 },
    ]),
      c3(0, w.stick, "padStick", [
        { value: 0, text: w.stickFloat },
        { value: 1, text: w.stickFixed },
      ]));
    let c4 = bj(w.jump),
      c5 = bm(c4, 6, 20, 1);
    (c5.input.addEventListener("input", () => {
      c5.out.textContent = c5.input.value + w.tiles;
    }),
      c5.input.addEventListener("change", () =>
        b8.setOpt("padJump", Math.round(Number(c5.input.value))),
      ),
      bY.push(() => {
        ((c5.input.value = String(b8.opt("padJump"))),
          (c5.out.textContent = b8.opt("padJump") + w.tiles),
          c5.fill());
      }),
      c0[0].append(c4),
      c3(0, w.hold, "padHold", [
        { value: 1, text: w.holdOn },
        { value: 0, text: w.holdOff },
      ]),
      c3(0, w.hand, "padHand", [
        { value: 0, text: w.handRight },
        { value: 1, text: w.handLeft },
      ]));
    let c6 = bj(w.text);
    (c6.append(bg(ui, () => bn())), c0[1].append(c6));
    let c7 = bj(w.zoom),
      c8 = bm(c7, c[0], c[c.length - 1], c[1] - c[0]);
    (c8.input.setAttribute("aria-label", w.zoom),
      c8.input.addEventListener("input", () => {
        c8.out.textContent = c8.input.value + "%";
      }),
      c8.input.addEventListener("change", () =>
        b8.setOpt("mobZoom", Math.round(Number(c8.input.value))),
      ),
      bY.push(() => {
        ((c8.input.value = String(b8.opt("mobZoom"))),
          (c8.out.textContent = b8.opt("mobZoom") + "%"),
          c8.fill());
      }),
      c0[1].append(c7),
      c3(1, w.autoHide, "mobAutoHide", [
        { value: 1, text: w.autoHideOn },
        { value: 0, text: w.autoHideOff },
      ]),
      c3(1, w.focus, "mobFocus", [
        { value: 0, text: w.off },
        { value: 1, text: w.on },
      ]));
    let c9 = bj(w.blocks);
    c9.classList.add("vl-pp-wide");
    let cb = bf("div", "vl-pp-seg");
    for (let [ck, cm] of da) {
      let cp = bg(cm, () => b8.setOpt(ck, b8.opt(ck) === 1 ? 0 : 1));
      (bY.push(() => cp.classList.toggle("is-on", b8.opt(ck) !== 1)), cb.append(cp));
    }
    (c9.append(cb), c0[1].append(c9));
    let cd = bj(w.pkMode);
    cd.classList.add("vl-pp-wide");
    let ce = br(),
      cg = bk(
        cd,
        ga.map((cq, cs) => ({ value: cs, text: cq })),
        ce.setPkMode,
      );
    (bY.push(() => cg(ce.pkMode())),
      c0[2].append(cd),
      c3(2, w.pkLock, "padPkLock", [
        { value: 1, text: w.pkLockOn },
        { value: 0, text: w.pkLockOff },
      ]),
      c3(2, w.pkAfk, "padPkAfk", [
        { value: 0, text: w.pkAfkGo },
        { value: 1, text: w.pkStop },
        { value: 2, text: w.pkCounter },
      ]),
      c3(2, w.pkPath, "padPkPath", [
        { value: 0, text: w.pkPathGo },
        { value: 1, text: w.pkStop },
        { value: 2, text: w.pkCounter },
      ]));
    let ch = bj(w.chain);
    (ch.classList.add("vl-pp-wide"),
      ch.append(bg(w.chainSet, bp)),
      c0[2].append(ch),
      c3(2, w.chainBasic, "padChainBasic", [
        { value: 1, text: w.chainBasicOn },
        { value: 0, text: w.chainBasicOff },
      ]));
    let cj = bf("div", "vl-pp-row vl-pp-foot");
    return (
      cj.append(
        bg(w.edit, () => bV()),
        bg(ui, () => bn()),
      ),
      bX.append(cj),
      bb.append(bX),
      bx(bX, { sync: () => bY.forEach((cq) => cq()), show: c1 })
    );
  }
  function bx(bX, bY) {
    return (
      Object.defineProperty(bY, "mo", { get: () => !bX.classList.contains("hidden") }),
      Object.assign(bY, {
        root: bX,
        hien: () => bX.classList.remove("hidden"),
        an: () => bX.classList.add("hidden"),
      })
    );
  }
  let by = null,
    bz = null,
    bA = "",
    bB = !1,
    bC = {
      c: null,
      block: "",
      id: -1,
      ox: 0,
      oy: 0,
      sx: 0,
      sy: 0,
      bdx: 0,
      bdy: 0,
      members: [],
      centers: [],
    },
    bD = new Map(),
    bE = null,
    bF = {
      TEXT: w,
      PRESETS: 3,
      size: { min: Math.round(0.6 * 100), max: Math.round(1.7 * 100), step: 5 },
      alpha: { min: Math.round(0.25 * 100), max: Math.round(100), step: 5 },
      preset() {
        return b8.opt("padPreset");
      },
      setPreset(bX) {
        (bL(null), b8.setOpt("padPreset", bX));
      },
      setDrag(bX) {
        ((bB = !!bX), by !== null && (by.markDrag(bB), bK()));
      },
      setSize(bX, bY) {
        let bZ = Number(bX) / 100;
        (bz
          ? ((b8.layout()[bz.id].scale = bZ), b8.place(bz))
          : bA &&
            b8.blocks &&
            (x.find((c0) => c0.id === bA) || {}).scale &&
            ((b8.blocks()[bA].scale = Math.min(z, Math.max(y, bZ))), b8.applyBlocks(), bO()),
          bY && b8.save());
      },
      setAlpha(bX, bY) {
        let bZ = Number(bX) / 100;
        (bz
          ? ((b8.layout()[bz.id].alpha = bZ), b8.place(bz))
          : bA && b8.blocks && ((b8.blocks()[bA].alpha = Math.max(A, bZ)), b8.applyBlocks()),
          bY && b8.save());
      },
      save: () => b8.save(),
      stow() {
        bz && b8.hide && b8.hide(bz.id) && bL(null);
      },
      tray: () => b8.bus.emit("pad:tray", { toggle: !0 }),
      reset() {
        (b8.resetPreset(), bL(null), bO());
      },
      done: () => bW(),
    };
  function bG() {
    if (bq !== null && bq.suaBoCuc) return bq.suaBoCuc(bF);
    let bX = bf("div", "vl-pad-panel vl-pad-edit hidden"),
      bY = bf("div", "vl-pp-title");
    (bY.append(bf("span", "vl-pp-tfull", w.editTitle), bf("span", "vl-pp-tshort", w.edit)),
      bX.append(bY));
    let bZ = bj(w.preset),
      c0 = [];
    for (let cg = 0; cg < 3; cg++) c0.push({ value: cg, text: String(cg + 1) });
    let c1 = bk(bZ, c0, bF.setPreset),
      c2 = bf("div", "vl-pp-value vl-pp-name", w.none);
    bZ.append(c2);
    let c3 = bf("div", "vl-pp-row"),
      c4 = bk(
        c3,
        [
          { value: !1, text: w.dragOne },
          { value: !0, text: w.dragGroup },
        ],
        bF.setDrag,
      );
    c4(!1);
    let c5 = bj(w.size),
      c6 = bm(c5, bF.size.min, bF.size.max, bF.size.step),
      c7 = bj(w.alpha),
      c8 = bm(c7, bF.alpha.min, bF.alpha.max, bF.alpha.step);
    (c6.input.addEventListener("input", () => {
      ((c6.out.textContent = c6.input.value + "%"), bF.setSize(c6.input.value, !1));
    }),
      c8.input.addEventListener("input", () => {
        ((c8.out.textContent = c8.input.value + "%"), bF.setAlpha(c8.input.value, !1));
      }),
      c6.input.addEventListener("change", () => b8.save()),
      c8.input.addEventListener("change", () => b8.save()));
    let c9 = bj(w.skill);
    c9.classList.add("vl-pp-pick");
    let cb = bf("div", "vl-pp-skills");
    c9.append(cb);
    let cd = bf("div", "vl-pp-row vl-pp-foot"),
      ce = bg(w.stow, bF.stow);
    return (
      cd.append(ce, bg(w.tray, bF.tray), bg(w.reset, bF.reset), bg(w.done, bF.done)),
      bX.append(bZ, c3, c5, c7, cd, c9),
      bb.append(bX),
      bx(bX, {
        markDrag: c4,
        sync() {
          (c1(b8.opt("padPreset")), bK());
        },
        hienChon(ch) {
          ((c2.textContent = ch.label),
            (c6.input.value = String(ch.size)),
            (c8.input.value = String(ch.alpha)),
            (c6.out.textContent = ch.size + "%"),
            (c8.out.textContent = ch.alpha + "%"),
            c6.fill(),
            c8.fill(),
            (c6.input.disabled = ch.sizeOff),
            ce.classList.toggle("hidden", !ch.stow),
            c9.classList.toggle("hidden", ch.slot < 0));
        },
        veChieu(ch, cj) {
          cb.replaceChildren();
          for (let ck of ch) {
            let cm = b9.createElement("img");
            ((cm.className = "vl-pp-skill"),
              (cm.alt = ck.name),
              (cm.draggable = !1),
              (cm.src = ck.icon),
              cm.classList.toggle("is-on", ck.on),
              cm.addEventListener("click", ck.pick),
              cb.append(cm));
          }
          cj && cb.append(bg(w.empty, cj));
        },
      })
    );
  }
  function bH(bX) {
    let bY = be.skills ? be.skills.model : null,
      bZ = be.skillBar;
    if (!bY || !bZ || typeof bZ.place != "function") {
      by.veChieu([], null);
      return;
    }
    let c0 = K(b8.page ? b8.page() : 0, bX),
      c1 = c0.extra >= 0 ? "padX" + c0.extra : "",
      c2 = c0.bar >= 0 && bZ.bar ? bZ.bar[c0.bar] : null,
      c3 = c1 ? b8.opt(c1) : 0,
      c4 = typeof bZ.coupleList == "function" ? bZ.coupleList() : [],
      c5 = [];
    for (let c6 of u(
      [...bY.known.values(), ...c4].filter((c7) => c7.def.mode !== 2 && c7.def.icon > 0),
    )) {
      let c7 = c6.def.id;
      c5.push({
        id: c7,
        name: c6.def.name,
        icon: Mr(c6.def.icon),
        on: !!(c2 && c2.known === c6) || (c3 > 0 && c3 === c7),
        pick() {
          (t(bZ, b8.opt, b8.setOpt, c0.bar >= 0 ? c0.bar : 10 + c0.extra, c7), bJ(bX));
        },
      });
    }
    by.veChieu(c5, () => {
      (c1 ? b8.setOpt(c1, 0) : bZ.clear(c0.bar + 1), bJ(bX));
    });
  }
  let bI = 0;
  function bJ(bX) {
    (clearTimeout(bI),
      (bI = setTimeout(() => {
        by !== null && bz !== null && J(bz.id) === bX && bH(bX);
      }, 400)));
  }
  function bK() {
    let bX = bz,
      bY = bX ? b8.layout()[bX.id] : null,
      bZ = !bX && bA && b8.blocks ? b8.blocks()[bA] : null,
      c0 = bZ ? x.find((c3) => c3.id === bA) : null,
      c1 = w.none;
    if (bX) {
      let c3 = bB ? v(bX.id) : "";
      c1 = _r(bX) + (c3 && ma[c3] ? "\x20(" + ma[c3] + ")" : "");
    } else bZ && (c1 = hi[bA] || bA);
    let c2 = bX ? J(bX.id) : -1;
    (by.hienChon({
      label: c1,
      slot: c2,
      selected: !!(bX || bZ),
      size: bY ? Math.round(bY.scale * 100) : bZ ? Math.round(bZ.scale * 100) : 100,
      alpha: bY ? Math.round(bY.alpha * 100) : bZ ? Math.round(bZ.alpha * 100) : 100,
      sizeOff: !!c0 && !c0.scale,
      stow: !!(bX && I(bX.id)),
    }),
      c2 >= 0 && bH(c2));
  }
  function bL(bX, bY = "") {
    (bz !== null && bz.el.classList.remove("is-sel"),
      bA && bD.has(bA) && bD.get(bA).classList.remove("is-sel"),
      (bz = bX),
      (bA = bX ? "" : bY),
      bX !== null && bX.el.classList.add("is-sel"),
      bA && bD.has(bA) && bD.get(bA).classList.add("is-sel"),
      by !== null && bK());
  }
  function bM(bX) {
    bX !== null && bX.an();
  }
  function bN(bX) {
    let bY = bb.getBoundingClientRect(),
      bZ = 1 / 0,
      c0 = 1 / 0,
      c1 = -1 / 0,
      c2 = -1 / 0,
      c3 = b9.defaultView || (typeof window < "u" ? window : null);
    for (let c4 of Er[bX].flatMap((c5) => [...bb.querySelectorAll(c5)])) {
      let c5 = c4.getBoundingClientRect(),
        c6 = c3 && typeof c3.getComputedStyle == "function" ? c3.getComputedStyle(c4) : null;
      !(c5.width > 0 && c5.height > 0) ||
        (c6 && c6.visibility === "hidden") ||
        ((bZ = Math.min(bZ, c5.left)),
        (c0 = Math.min(c0, c5.top)),
        (c1 = Math.max(c1, c5.left + c5.width)),
        (c2 = Math.max(c2, c5.top + c5.height)));
    }
    return bZ < c1 && c0 < c2 ? { x: bZ - bY.left, y: c0 - bY.top, w: c1 - bZ, h: c2 - c0 } : null;
  }
  function bO() {
    for (let [bX, bY] of bD) {
      let bZ = bN(bX);
      (bY.classList.toggle("hidden", bZ === null),
        bZ &&
          ((bY.style.left = Math.round(bZ.x) + "px"),
          (bY.style.top = Math.round(bZ.y) + "px"),
          (bY.style.width = Math.round(bZ.w) + "px"),
          (bY.style.height = Math.round(bZ.h) + "px")));
    }
  }
  function bP() {
    if (!(!b8.blocks || bD.size > 0))
      for (let bX of x) {
        let bY = bf("div", "vl-blk hidden vl-raw");
        (bY.setAttribute("role", "button"),
          bY.setAttribute("aria-label", hi[bX.id]),
          bY.append(bf("div", "vl-blk-name", hi[bX.id])),
          bY.addEventListener("pointerdown", (bZ) => {
            bL(null, bX.id);
            let c0 = b8.blocks()[bX.id];
            ((bC.c = null),
              (bC.block = bX.id),
              (bC.id = bZ.pointerId),
              (bC.sx = bZ.clientX),
              (bC.sy = bZ.clientY),
              (bC.bdx = c0.dx),
              (bC.bdy = c0.dy),
              bR(bY, bZ));
          }),
          bY.addEventListener("pointermove", (bZ) => bT(bZ)),
          bY.addEventListener("pointerup", (bZ) => bU(bZ)),
          bY.addEventListener("pointercancel", (bZ) => bU(bZ)),
          bD.set(bX.id, bY),
          bb.append(bY));
      }
  }
  function bQ(bX) {
    for (let bY of bD.values()) bY.classList.toggle("is-edit", bX);
    bX && bO();
  }
  function bR(bX, bY) {
    if (typeof bX.setPointerCapture == "function")
      try {
        bX.setPointerCapture(bY.pointerId);
      } catch {}
    typeof bY.preventDefault == "function" && bY.preventDefault();
  }
  function bS() {
    let bX = b8.fit() > 0 ? b8.fit() : 1;
    return (b8.scale() > 0 ? b8.scale() : 1) / bX;
  }
  function bT(bX) {
    if (bX.pointerId !== bC.id) return;
    if (bC.block) {
      let c3 = b8.scale() > 0 ? b8.scale() : 1,
        c4 = b8.blocks()[bC.block];
      ((c4.dx = Math.round(bC.bdx + (bX.clientX - bC.sx) * c3)),
        (c4.dy = Math.round(bC.bdy + (bX.clientY - bC.sy) * c3)),
        b8.applyBlocks(),
        bO());
      return;
    }
    let bY = bC.c;
    if (bY === null) return;
    let bZ = bS(),
      c0 = bd.getBoundingClientRect(),
      c1 = c0.width * bZ,
      c2 = c0.height * bZ;
    if (bC.members.length > 1) {
      let c5 = U(bC.centers, (bX.clientX - bC.sx) * bZ, (bX.clientY - bC.sy) * bZ, c1, c2);
      for (let c6 = 0; c6 < bC.members.length; c6++) {
        let c7 = bC.members[c6];
        (T(
          b8.layout()[c7.id],
          bC.centers[c6].x + c5.dx,
          bC.centers[c6].y + c5.dy,
          c1,
          c2,
          b8.flip(),
        ),
          b8.place(c7));
      }
      return;
    }
    (T(
      b8.layout()[bY.id],
      (bX.clientX - bC.ox - c0.left) * bZ,
      (bX.clientY - bC.oy - c0.top) * bZ,
      c1,
      c2,
      b8.flip(),
    ),
      b8.place(bY));
  }
  function bU(bX) {
    if (bX.pointerId !== bC.id) return;
    let bY = bC.c,
      bZ = bY !== null && bC.members.length <= 1;
    ((bC.c = null),
      (bC.block = ""),
      (bC.id = -1),
      (bC.members = []),
      (bC.centers = []),
      bZ && bE !== null && bE(bX.clientX, bX.clientY) && b8.hide && b8.hide(bY.id) && bL(null),
      b8.save());
  }
  function bV() {
    (bM(bv),
      !(typeof b8.openPageEditor == "function" && b8.openPageEditor()) &&
        (by === null && (by = bG()),
        bP(),
        b8.setEditing(!0),
        bL(null),
        by.sync(),
        by.hien(),
        bQ(!0)));
  }
  function bW() {
    (bL(null),
      (bC.c = null),
      (bC.block = ""),
      (bC.id = -1),
      b8.save(),
      bM(by),
      bQ(!1),
      b8.setEditing(!1));
  }
  return {
    get editing() {
      return by !== null && by.mo;
    },
    get selected() {
      return bz;
    },
    get selectedBlock() {
      return bA;
    },
    setDragGroup(bX) {
      ((bB = !!bX), by !== null && by.markDrag(bB));
    },
    setTrayHit(bX) {
      bE = typeof bX == "function" ? bX : null;
    },
    openEdit: bV,
    closeEdit: bW,
    select: bL,
    placeFrames: bO,
    settingsApi: br,
    setView(bX) {
      bq = bX || null;
    },
    toggleSettings(bX) {
      if (this.editing) {
        bW();
        return;
      }
      (bv === null && (bv = bw()),
        bX !== void 0 && bv.show(bX),
        bv.sync(),
        bv.mo ? bv.an() : bv.hien());
    },
    sync() {
      (bv !== null && bv.mo && bv.sync(), by !== null && by.mo && (by.sync(), bO()));
    },
    editStart(bX, bY) {
      bL(bX);
      let bZ = bX.el.getBoundingClientRect();
      ((bC.c = bX),
        (bC.block = ""),
        (bC.id = bY.pointerId),
        (bC.ox = bY.clientX - (bZ.left + bZ.width / 2)),
        (bC.oy = bY.clientY - (bZ.top + bZ.height / 2)),
        (bC.sx = bY.clientX),
        (bC.sy = bY.clientY),
        (bC.members = [bX]),
        (bC.centers = []));
      let c0 = bB ? v(bX.id) : "";
      if (c0) {
        let c1 = bS(),
          c2 = bd.getBoundingClientRect(),
          c3 = c2.width * c1,
          c4 = c2.height * c1,
          c5 = b8.layout(),
          c6 = Object.values(b8.ctl).filter(
            (c7) =>
              c7 &&
              c7.el &&
              v(c7.id) === c0 &&
              c5[c7.id] &&
              c5[c7.id].on !== !1 &&
              !c7.el.classList.contains("hidden"),
          );
        ((bC.members = c6.length > 0 ? c6 : [bX]),
          (bC.centers = bC.members.map((c7) => S(c5[c7.id], c3, c4, b8.flip(), { x: 0, y: 0 }))));
      }
      bR(bX.el, bY);
    },
    editMove(bX) {
      bT(bX);
    },
    editEnd(bX) {
      bU(bX);
    },
  };
}
var fi = 8000,
  Pr = 1500,
  wr = 20000,
  vr = " đang tấn công bạn!",
  ya = 16727088,
  Cr = 16757575;
function xa(b8, b9) {
  return b8.hasTeam() && !b8.sameTeam(b9) ? 1 : b8.hasGuild() && !b8.sameGuild(b9) ? 2 : 3;
}
function ba(b8) {
  let { game: b9, scene: bb, bus: bd, combat: be } = b8,
    bf = { id: 0, name: "", at: 0 },
    bg = { id: 0, until: 0 },
    bh = { mode: -1, set: -1, quietAt: 0 },
    bj = { hitMe: be.hitMe, now: 0 },
    bk = !1;
  function bm(bx, by) {
    bd.emit("notice", by ? { type: 1, text: bx, noi: !0 } : { type: 1, text: bx });
  }
  let bn = () => b9.nowMs || 0,
    bp = () => b9.pk || null;
  function bq(bx) {
    (bb.target !== bx && b9.setTarget(bx),
      b8.opt("padPkLock") === 1 && be.lockOn(bx),
      (bh.quietAt = 0),
      be.attack(bx, !1));
  }
  function br(bx) {
    let by = bp();
    if (
      !bx ||
      bx.dead ||
      bx.kind !== aO ||
      bx.isSelf ||
      bx === bb.main ||
      !by ||
      !bb.main ||
      by.sameTeam(bx) ||
      by.sameGuild(bx)
    )
      return !1;
    let bz = typeof by.blockReason == "function" ? by.blockReason(bx) : "";
    if (bz) return (bb.target !== bx && b9.setTarget(bx), bm(bz), !1);
    let bA = b9.auto;
    return (
      bA && bA.state && bA.state.isStart && typeof bA.stop == "function" && bA.stop(),
      typeof b9.canHitPlayer == "function" && !b9.canHitPlayer(bx) && !by.locked()
        ? (bh.mode < 0 && (bh.mode = by.mode()),
          (bh.set = xa(by, bx)),
          by.setMode(bh.set),
          (bg.id = bx.id),
          (bg.until = bn() + Pr),
          bb.target !== bx && b9.setTarget(bx),
          !0)
        : (bq(bx), !0)
    );
  }
  (bd.on("pk:mode", (bx) => {
    if (
      (bh.mode >= 0 && bx && bx.mode !== bh.set && ((bh.mode = -1), (bh.quietAt = 0)), bg.id === 0)
    )
      return;
    let by = bb.chars.get(bg.id),
      bz =
        bn() <= bg.until &&
        by &&
        !by.dead &&
        typeof b9.canHitPlayer == "function" &&
        b9.canHitPlayer(by);
    ((bg.id = 0), bz && bq(by));
  }),
    bd.on("pk:refuse", (bx) => {
      (bx && be.lock.on && be.lock.id === bx.id && be.unlock(),
        bx && bg.id === bx.id && (bg.id = 0));
    }),
    bd.on("scene:enter", () => {
      ((bf.id = 0), (bg.id = 0));
    }));
  function bt(bx) {
    return bx.moving === !0 && !b9.keyWalking && !b9.autoAttack && !b8.steering() && !bx.jumping;
  }
  function bv(bx) {
    let by = bn(),
      bz = bf.id !== bx.id || by - bf.at > fi;
    if (((bf.id = bx.id), (bf.name = bx.name || ""), (bf.at = by), (bh.quietAt = 0), !bz)) return;
    bm(bf.name + vr, !0);
    let bA = bb.main,
      bB = b9.auto;
    if (bB && bB.state && bB.state.isStart) {
      let bC = b8.opt("padPkAfk");
      (bC >= 1 && typeof bB.stop == "function" && bB.stop(), bC === 2 && br(bx));
    } else {
      if (bA && bt(bA)) {
        let bD = b8.opt("padPkPath");
        (bD >= 1 && typeof b9.haltRoute == "function" && b9.haltRoute(), bD === 2 && br(bx));
      }
    }
  }
  function bw(bx) {
    let by = b9.self ? b9.self.id : 0;
    if (!bx || by === 0 || bx.targetId !== by || bx.attackerId === 0 || bx.attackerId === by)
      return;
    let bz = bb.chars.get(bx.attackerId);
    bz && bz.kind === aO && !bz.dead && bv(bz);
  }
  return (
    bd.on("combat:swing", bw),
    bd.on("combat:hit", bw),
    {
      threat: bf,
      pending: bg,
      restore: bh,
      engage: br,
      counterMode: xa,
      get alert() {
        return bk;
      },
      tap() {
        let bx = bn(),
          by = be.lock;
        if (bk && !(by.on && by.id === bf.id)) {
          let bA = bb.chars.get(bf.id);
          if (bA && br(bA)) return !0;
        }
        bj.now = bx;
        let bz = i(bb, b9, b8.steerX(), b8.steerY(), bj, by.on ? by.id : 0);
        return bz ? br(bz) : (by.on || bm(hn), !1);
      },
      aimAt(bx) {
        return g(bb, b9, bx, h / 1.4, aO);
      },
      release() {
        (be.unlock(), (bg.id = 0));
      },
      update(bx) {
        bg.id !== 0 && bx > bg.until && (bg.id = 0);
        let by = !1;
        if (bf.id !== 0) {
          let bz = bb.chars.get(bf.id);
          bz && !bz.dead && bx - bf.at <= fi
            ? (by = !0)
            : ((bz && bz.dead) || bx - bf.at > fi * 2) && (bf.id = 0);
        }
        if ((by !== bk && ((bk = by), b8.onAlert(by)), bh.mode >= 0)) {
          let bA = bp();
          by || be.lock.on || bg.id !== 0
            ? (bh.quietAt = 0)
            : bh.quietAt === 0
              ? (bh.quietAt = bx)
              : bx - bh.quietAt >= wr &&
                (bA && !bA.locked() && bA.mode() !== bh.mode && bA.setMode(bh.mode),
                (bh.mode = -1),
                (bh.quietAt = 0));
        }
      },
      draw(bx) {
        let by = bb.main;
        if (by) {
          if (bk) {
            let bz = bb.chars.get(bf.id);
            bz && (k(bx, bz.px, bz.py, ya), l(bx, by.px, by.py, bz.px, bz.py, ya));
          }
          if (be.lock.on && !(bk && be.lock.id === bf.id)) {
            let bA = bb.chars.get(be.lock.id);
            bA && k(bx, bA.px, bA.py, Cr);
          }
        }
      },
    }
  );
}
var Or = 10,
  Ti = 40,
  di = 351,
  Nr = 8,
  Hr = 10,
  Rr = 400,
  Kr = 220,
  Dr = 14,
  Br = 250,
  Xr = 700,
  Fr = 6000,
  Ur = 9000,
  Gr = 2500,
  Wr = 100,
  jr = 1000,
  gi = 20,
  Yr = 1500,
  qr = 3310,
  Ta = 3317,
  Vr = 3312,
  $r = 3315,
  zr = 3318,
  Zr = 3311,
  Jr = 50001,
  ke = (b8) => b7("/res/data/ico_jpg/icon_" + (b8 | 0) + ".jpg"),
  Qr = b7("/art/program526/skin/ui.tse/ui.main.function.backpack.png"),
  tc = b4("img/brand/thu-up@2x.png"),
  ec = b4("img/brand/tro-chien-up@2x.png"),
  nc = b7("/art/program526/skin/ui.tse/ui.main.map.button.show.up.png"),
  ic = b7("/art/program526/skin/ui.tse/ui.button.pk.all.up.png"),
  sc = b7("/art/program526/skin/ui.tse/ui.button.lock.up.png"),
  oc = b7("/art/program526/skin/ui.tse/ui.main.map.button.jing.up.png"),
  ac = b7("/art/program526/skin/skin.tse/ui.button.page.previous.up.png"),
  lc = b7("/art/program526/skin/ui.tse/ui.main.function.study.png"),
  rc = "Hủy",
  cc = "Chọn nhanh mục tiêu",
  uc = "Nhặt nhanh",
  hc = "Tấn Công",
  mi = "Khinh Công",
  fc = "Tự Đánh",
  pc = "Cưỡi Ngựa",
  dc = "Ngồi Thiền",
  gc = "Không có chỗ đáp",
  ki = "Không có mục tiêu ở phía đó",
  mc = "PK",
  Aa = "Phản công",
  kc = "Chế độ PK: ẩn giao diện",
  yc = "Chiêu thú ",
  xc = "Trang chiêu",
  bc = "Trang ",
  Tc = ["Thuốc sinh lực", "Thuốc nội lực", "Thuốc thể lực"],
  Ac = "Mọi chức năng",
  Sc = "Chat nhanh",
  Ec = "BUFF",
  _c = "Hành động",
  Mc = "Hành trang",
  Pc = "Phi Cáp Truyền Thư",
  wc = "Trợ Chiến",
  vc = "Phi cáp tới",
  Cc = "Đã khoá mục tiêu",
  Lc = "Bỏ khoá mục tiêu",
  Ic = "Khoá mục tiêu: giữ đúng kẻ đang chọn, không tự đổi sang kẻ khác. Chạm lần nữa để bỏ khoá",
  Oc = "Chưa học võ công hỗ trợ nào",
  _a = "Chuỗi chiêu",
  Nc = "PK: tự đánh mọi kỹ năng phím tắt",
  Hc = "Màn hình đã đủ nút, hãy cất bớt vào nút lưới",
  Rc = "Khoá mục tiêu",
  Kc = "Ẩn / hiện ô kỹ năng",
  Sa = "Chuyển trang giao diện",
  Dc = "Quay lại màn chơi",
  yi = {
    fly: "Khinh Công",
    sit: "Ngồi",
    act: "Hành động",
    ride: "Ngựa",
    bag: "Hành trang",
    auto: "Tự đánh",
    buff: "BUFF",
    tc: "Trợ Chiến",
    chain: _a,
  },
  xi = Object.freeze([52006, 52007, 52008, 52009]),
  Bc = 350,
  Xc = 6000,
  Fc = 450,
  Ai = Object.freeze([
    [30100, 30199],
    [30200, 30299],
    [30300, 30399],
  ]),
  bi = [
    ["mobHideTask", "vl-hide-task"],
    ["mobHideEvents", "vl-hide-events"],
    ["mobHideChat", "vl-hide-chat"],
    ["mobHideMap", "vl-hide-map"],
    ["mobHideInfo", "vl-hide-info"],
    ["mobHideTeam", "vl-hide-team"],
  ],
  Ma = [1, 1, 0, -1, -1, -1, 0, 1],
  Pa = [0, 1, 1, 1, 0, -1, -1, -1],
  Si = class {
    constructor(b8 = {}) {
      ((this.setKeys = b8.setKeys || (() => {})),
        (this.setVector = b8.setVector || (() => {})),
        (this.scale = b8.scale || (() => 1)),
        (this.free = !1),
        (this.aimOnly = !1),
        (this.id = -1),
        (this.cx = 0),
        (this.cy = 0),
        (this.vx = 0),
        (this.vy = 0),
        (this.sector = -1),
        (this.dx = 0),
        (this.dy = 0),
        (this.ux = 0),
        (this.uy = 0),
        (this.nudged = !1),
        (this.nx = 0),
        (this.ny = 0),
        (this.pushed = !1),
        (this.bounds = null));
    }
    ["dip"]() {
      let b8 = this.scale();
      return 1 / (b8 > 0 ? b8 : 1);
    }
    get ["active"]() {
      return this.id !== -1;
    }
    get ["steering"]() {
      return this.sector !== -1 && !this.aimOnly;
    }
    ["start"](b8, b9, bb, bd = b9, be = bb, bf = null) {
      return this.id !== -1
        ? !1
        : ((this.id = b8),
          (this.cx = bd),
          (this.cy = be),
          (this.bounds = bf),
          (this.nx = b9),
          (this.ny = bb),
          (this.nudged = !1),
          (this.pushed = !1),
          this.apply(b9, bb),
          !0);
    }
    ["move"](b8, b9, bb) {
      return b8 !== this.id ? !1 : (this.apply(b9, bb), !0);
    }
    ["end"](b8) {
      return b8 !== this.id ? !1 : (this.reset(), !0);
    }
    ["reset"]() {
      ((this.id = -1), (this.vx = 0), (this.vy = 0), (this.nudged = !1), this.setSector(-1, 0, 0));
    }
    ["apply"](b8, b9) {
      let bb = this.dip(),
        bd = b8 - this.cx,
        be = b9 - this.cy,
        bf = Math.hypot(bd, be),
        bg = Ti * bb;
      if (bf > bg) {
        let bn = (bf - bg) / bf,
          bp = this.cx + bd * bn,
          bq = this.cy + be * bn,
          br = this.bounds;
        (br !== null &&
          ((bp = Math.min(Math.max(bp, br.x0), br.x1)),
          (bq = Math.min(Math.max(bq, br.y0), br.y1))),
          (this.cx = bp),
          (this.cy = bq),
          (bd = b8 - bp),
          (be = b9 - bq));
        let bt = Math.hypot(bd, be);
        bt > bg && ((bd *= bg / bt), (be *= bg / bt));
      }
      ((this.vx = bd), (this.vy = be));
      let bh = Or * bb * (this.sector === -1 ? 1 : 0.6),
        bj = -1;
      if (Math.min(bf, bg) >= bh) {
        let bv = (Math.atan2(be, bd) * 180) / Math.PI;
        if (
          ((bj = ((Math.round(bv / 45) % 8) + 8) % 8), this.sector !== -1 && bj !== this.sector)
        ) {
          let bw = Math.abs(bv - this.sector * 45) % 360;
          (bw > 180 && (bw = 360 - bw), bw <= 22.5 + Nr && (bj = this.sector));
        }
      }
      let bk = Hr * bb;
      (b8 - this.nx) * (b8 - this.nx) + (b9 - this.ny) * (b9 - this.ny) >= bk * bk &&
        ((this.nx = b8), (this.ny = b9), (this.nudged = !0));
      let bm = Math.hypot(bd, be);
      this.setSector(
        bj,
        bj === -1 || !(bm > 0) ? 0 : bd / bm,
        bj === -1 || !(bm > 0) ? 0 : be / bm,
      );
    }
    ["setSector"](b8, b9, bb) {
      let bd = b8 !== this.sector;
      if (this.aimOnly) {
        ((this.sector = b8), (this.ux = b9), (this.uy = bb), b8 !== -1 && (this.pushed = !0));
        return;
      }
      (bd &&
        ((this.sector = b8),
        (this.dx = b8 === -1 ? 0 : Ma[b8]),
        (this.dy = b8 === -1 ? 0 : Pa[b8]),
        b8 !== -1 && (this.pushed = !0)),
        this.free
          ? (b9 !== this.ux || bb !== this.uy) &&
            ((this.ux = b9), (this.uy = bb), this.setVector(b9, bb))
          : ((this.ux = b9), (this.uy = bb), bd && this.setKeys(this.dx, this.dy)));
    }
    ["takeNudge"]() {
      let b8 = this.nudged;
      return ((this.nudged = !1), b8);
    }
  };
function Ea(b8, b9 = { x: 0, y: 0 }) {
  let bb = (((b8 & 7) * 45 + 90) * Math.PI) / 180;
  return (
    (b9.x = Math.round(Math.cos(bb) * 1000) / 1000),
    (b9.y = Math.round(Math.sin(bb) * 1000) / 1000),
    b9
  );
}
var Uc = 384,
  Gc = 844;
function Wc(b8, b9) {
  if (!(b8 > 0) || !(b9 > 0)) return 1;
  let bb = Math.max(0.86, Math.min(1, b9 / Uc, b8 / Gc));
  return Math.floor(bb * 1000) / 1000;
}
function jc(b8, b9, bb, bd) {
  let [be, bf] = Ai[b8] || [1, 0],
    bg = new Map();
  for (let bk of b9)
    bk && bk.id >= be && bk.id <= bf && bg.set(bk.id, (bg.get(bk.id) || 0) + bk.count);
  let bh = 0,
    bj = -1;
  for (let [bm, bn] of bg) {
    let bp = bb(bm),
      bq = bp && bp.limitGrade > 0 ? bp.limitGrade : 0;
    bq > bd || ((bq > bj || (bq === bj && bn > bg.get(bh))) && ((bh = bm), (bj = bq)));
  }
  return bh;
}
function Yc(b8) {
  return b8 >= 10 ? String(Math.ceil(b8 / 10)) : "0." + b8;
}
function ef(b8) {
  let { doc: b9, win: bb, ui: bd, game: bf, scene: bg, bus: bh, keys: bj } = b8,
    bk = b8.scale || (() => 1),
    bm = b8.storage || null,
    bp = b9.documentElement,
    bq = (eR, eS, eT) => {
      typeof b8.menu == "function" && b8.menu(eR, eS, eT);
    },
    br = {
      padMove: 0,
      padStick: 0,
      padJump: 14,
      padHold: 1,
      padHand: 0,
      padPreset: 0,
      padPkAfk: 0,
      padPkPath: 1,
      padPkLock: 1,
      mobText: 100,
      mobFocus: 0,
      mobAutoHide: 1,
      mobHideTask: 0,
      mobHideEvents: 1,
      mobHideChat: 0,
      mobHideMap: 0,
      mobHideInfo: 0,
      mobHideTeam: 0,
      padPage: 0,
      padPot0: 0,
      padPot1: 0,
      padPot2: 0,
      mobZoom: d,
    };
  for (let eR = 0; eR < 10; eR++) br["padX" + eR] = 0;
  for (let eS = 0; eS < o; eS++) {
    for (let eT = 0; eT < p; eT++) br[q(eS, eT)] = 0;
    ((br["padCG" + eS] = 0), (br["padCU" + eS] = 4));
  }
  ((br.padCP = 3), (br.padChain = 0), (br.padChainBasic = 1));
  function bv(eU) {
    let eV = bf.settings,
      eW = eV && typeof eV.get == "function" ? eV.get(eU) : void 0;
    return typeof eW == "number" ? eW : br[eU];
  }
  function bw(eU, eV) {
    br[eU] = eV;
    let eW = bf.settings;
    (eW && typeof eW.set == "function" && eW.set(eU, eV)) || e5();
  }
  let bx = "",
    by = 0,
    bz = O(bm, bx, by),
    bA = 1,
    bB = !1,
    bC = null,
    bD = null,
    bE = () => Math.min(bz.presets.length - 1, Math.max(0, bv("padPreset"))),
    bF = () => (bC !== null ? bC.ctl : bz.presets[bE()]),
    bG = () => bz.blocks[bE()],
    bH = () =>
      bC !== null
        ? bD !== null && typeof bD.save == "function"
          ? bD.save() !== !1
          : !1
        : P(bm, bx, bz, by),
    bI = () => bv("padHand") === 1,
    bJ = () => Math.min(3, Math.max(0, bv("padPage") | 0)),
    bK = Array.from({ length: 10 }, (eU, eV) => "padX" + eV),
    bL = bK.map(() => ({ known: null }));
  function bM(eU) {
    let eV = K(bJ(), eU),
      eW = bf.skillBar;
    if (eV.bar >= 0) return (eW && eW.bar && eW.bar[eV.bar]) || null;
    let eX = bv(bK[eV.extra]),
      eY = eX > 0 && eW && typeof eW.known == "function" ? eW.known(eX) : null;
    if (!eY) return null;
    let eZ = bL[eV.extra];
    return ((eZ.known = eY), eZ);
  }
  function bN(eU) {
    let eV = K(bJ(), eU),
      eW = bf.skillBar;
    if (eW) {
      if (eV.bar >= 0) eW.use(eV.bar);
      else {
        let eX = bM(eU);
        eX && eX.known && eW.cast(eX.known);
      }
    }
  }
  function bO(eU, eV) {
    let eW = b9.createElement("div");
    return (
      (eW.className = eU),
      eV && (eW.setAttribute("role", "button"), eW.setAttribute("aria-label", eV)),
      eW
    );
  }
  function bP(eU, eV, eW) {
    typeof eU.style.setProperty == "function" ? eU.style.setProperty(eV, eW) : (eU.style[eV] = eW);
  }
  function bQ(eU, eV) {
    return typeof eU.hasPointerCapture != "function" || eU.hasPointerCapture(eV);
  }
  function bR(eU, eV) {
    if (typeof eU.setPointerCapture == "function")
      try {
        eU.setPointerCapture(eV);
      } catch {}
  }
  function bS(eU) {
    typeof eU.preventDefault == "function" && eU.preventDefault();
  }
  let bT = () => {
    let eU = bk();
    return eU > 0 ? eU : 1;
  };
  function bU(eU, eV) {
    let eW = eU.getBoundingClientRect(),
      eX = Dr / bT();
    return (
      eV.clientX >= eW.left - eX &&
      eV.clientX <= eW.left + eW.width + eX &&
      eV.clientY >= eW.top - eX &&
      eV.clientY <= eW.top + eW.height + eX
    );
  }
  let bV = { kind: "" };
  function bW(eU) {
    ((bV.kind = eU), bh.emit("pad:act", bV));
  }
  function bX(eU, eV = 1) {
    bh.emit("notice", { type: eV, text: eU });
  }
  let bY = bO("vl-pad hidden"),
    bZ = bO("vl-stick hidden " + aw),
    c0 = bO("vl-pad-cancel");
  c0.textContent = rc;
  let c1 = {},
    c2 = [];
  function c3(eU, eV, eW, eX) {
    let eY = bO("vl-ctl " + eV + "\x20" + aw, eW),
      eZ = {
        id: eU,
        el: eY,
        img: null,
        cd: null,
        num: null,
        lbl: null,
        icon: 0,
        step: 0,
        code: 0,
        far: !1,
        queued: !1,
        empty: !1,
        skill: 0,
        item: 0,
        count: -1,
        level: -1,
        pic: eX === void 0 ? 0 : eX,
        tap: null,
        pin: !1,
        dot: null,
        dotOn: !1,
      };
    if (typeof eX == "string" && !eX.includes("/")) {
      let f0 = ia(b9, eX);
      f0 !== null && eY.append(f0);
    } else
      eX !== void 0 &&
        ((eZ.img = b9.createElement("img")),
        (eZ.img.className = "vl-ctl-ico"),
        (eZ.img.alt = ""),
        (eZ.img.draggable = !1),
        typeof eX == "string"
          ? ((eZ.img.src = eX), eZ.img.classList.add("is-art"))
          : eX > 0 && ((eZ.icon = eX), (eZ.img.src = ke(eX))),
        eY.append(eZ.img));
    return (
      yi[eU] && ((eZ.lbl = bO("vl-ctl-lbl")), (eZ.lbl.textContent = yi[eU]), eY.append(eZ.lbl)),
      (c1[eU] = eZ),
      bY.append(eY),
      eZ
    );
  }
  let c4 = c3("joy", "vl-joy"),
    c5 = bO("vl-stick-knob");
  c4.el.append(c5);
  let c6 = 0;
  bh.on("zhenqi", (eU) => {
    let eV = eU ? az(eU.now, eU.max) : 0;
    eV > 0 &&
      eV !== c6 &&
      ((c6 = eV), (c5.style.backgroundImage = 'url("' + b7(ay + "?frame=" + eV) + "\x22)"));
  });
  let c7 = { stopAt: -1000000000, wait: !1, dx: 0, dy: 0 },
    c8 = new Si({
      scale: bk,
      setKeys(eU, eV) {
        if (typeof bf.setKeys != "function") return;
        let eW = bf.nowMs || 0;
        eU === 0 && eV === 0
          ? ((c7.wait = !1), bf.keyWalking === !0 && (c7.stopAt = eW), bf.setKeys(0, 0))
          : eW - c7.stopAt < a5
            ? ((c7.wait = !0), (c7.dx = eU), (c7.dy = eV))
            : ((c7.wait = !1), bf.setKeys(eU, eV));
      },
      setVector(eU, eV) {
        typeof bf.setSteer == "function" && bf.setSteer(eU, eV);
      },
    }),
    c9 = { x: 0, y: 0 },
    cb = 0,
    cd = 0,
    cg = 0,
    ch = 0,
    cj = 0;
  function ck() {
    let eU = c8.active;
    c4.el.classList.toggle("is-active", eU);
    let eV = eU ? Math.round(c8.cx - c9.x) : 0,
      eW = eU ? Math.round(c8.cy - c9.y) : 0,
      eX = eU ? Math.round(c8.vx) : 0,
      eY = eU ? Math.round(c8.vy) : 0;
    ((eV !== ch || eW !== cj) &&
      ((ch = eV),
      (cj = eW),
      (c4.el.style.transform =
        eV === 0 && eW === 0 ? "" : "translate(" + eV + "px, " + eW + "px)")),
      (eX !== cd || eY !== cg) &&
        ((cd = eX),
        (cg = eY),
        (c5.style.transform =
          eX === 0 && eY === 0 ? "" : "translate(" + eX + "px, " + eY + "px)")));
  }
  function cm(eU, eV, eW) {
    return eU < eV ? eV : eU > eW ? eW : eU;
  }
  let cp = () => (bf.jump && typeof bf.jump.jumpToward == "function" ? bf.jump : null),
    cq = () => {
      let eU = cp();
      return eU !== null && eU.state && eU.state.mode === !0;
    },
    cu = () => cq() && e();
  function cv(eU) {
    if (bB) {
      eU.currentTarget === c4.el && eg.editStart(c4, eU);
      return;
    }
    if (
      (c8.active && (eU.pointerId === c8.id || (!bQ(bZ, c8.id) && !bQ(c4.el, c8.id))) && eP(),
      c8.active || (eU.button !== void 0 && eU.button !== 0))
    )
      return;
    (bS(eU), bR(eU.currentTarget || bZ, eU.pointerId), (c4.el.style.transform = ""), (ch = cj = 0));
    let eV = bZ.getBoundingClientRect(),
      eW = c4.el.getBoundingClientRect(),
      eX = eW.width / 2;
    ((c9.x = eW.left + eX), (c9.y = eW.top + eX));
    let eY = bv("padStick") === 0 && eV.width > 0 && eV.height > 0,
      eZ = eY ? cm(eU.clientX, eV.left, eV.left + eV.width) : c9.x,
      f0 = eY ? cm(eU.clientY, eV.top, eV.top + eV.height) : c9.y,
      f1 = eY
        ? { x0: eV.left, y0: eV.top, x1: eV.left + eV.width, y1: eV.top + eV.height }
        : { x0: c9.x, y0: c9.y, x1: c9.x, y1: c9.y };
    (bj.pointer && typeof bj.pointer.release == "function" && bj.pointer.release(),
      (cb = bf.nowMs || 0),
      (c8.aimOnly = bC !== null && cu()),
      (cE.lands = !1),
      c8.start(eU.pointerId, eU.clientX, eU.clientY, eZ, f0, f1),
      (bf.stickHeld = c8.steering),
      (eH = -1),
      ck());
  }
  function cw(eU) {
    if (bB) {
      eg.editMove(eU);
      return;
    }
    c8.move(eU.pointerId, eU.clientX, eU.clientY) &&
      ((bf.stickHeld = c8.steering), ck(), c8.aimOnly && cY());
  }
  let cx = {
    button: 0,
    pointerType: "touch",
    pointerId: 0,
    isPrimary: !0,
    clientX: 0,
    clientY: 0,
    shiftKey: !1,
    ctrlKey: !1,
    target: null,
  };
  function cy(eU, eV) {
    if (bB) {
      eg.editEnd(eU);
      return;
    }
    if (eU.pointerId !== c8.id) return;
    if (c8.aimOnly) {
      let eY = c8.pushed;
      (c8.end(eU.pointerId),
        (c8.aimOnly = !1),
        (bf.stickHeld = !1),
        ck(),
        cD.on && cE.fn === cT && cI(),
        !eV && cu() && cX(eY));
      return;
    }
    let eW = !eV && !c8.pushed && (bf.nowMs || 0) - cb <= Kr,
      eX = c8.pushed;
    if (
      (c8.end(eU.pointerId),
      (bf.stickHeld = !1),
      (eI = -1),
      ck(),
      eX && !eV && cA.stickReleased(),
      eW && bj.pointer && typeof bj.pointer.down == "function")
    ) {
      ((cx.pointerId = eU.pointerId), (cx.clientX = eU.clientX), (cx.clientY = eU.clientY));
      let eZ = bf.jump;
      (eZ && typeof eZ.noteDown == "function" && eZ.noteDown(!1),
        bj.pointer.down(cx),
        bj.pointer.up(cx),
        eZ && typeof eZ.release == "function" && eZ.release());
    }
  }
  for (let eU of [bZ, c4.el])
    (eU.addEventListener("pointerdown", cv),
      eU.addEventListener("pointermove", cw),
      eU.addEventListener("pointerup", (eV) => cy(eV, !1)),
      eU.addEventListener("pointercancel", (eV) => cy(eV, !0)),
      eU.addEventListener("lostpointercapture", (eV) => bB || cy(eV, !0)));
  function cz() {
    c8.steering &&
      bf.keyWalking &&
      ((bf.keyWalking = !1), (eI = bf.nowMs || 0), (eJ = -1), (eK = !1));
  }
  bj.pointer &&
    ((bj.pointer.steering = () => c8.steering && !cu()),
    (bj.pointer.stickHeld = () => c8.active),
    (bj.pointer.beforeInteract = cz));
  let cA = fa({
      game: bf,
      scene: bg,
      bus: bh,
      steering: () => c8.steering,
      steerX: () => (c8.steering ? c8.ux : 0),
      steerY: () => (c8.steering ? c8.uy : 0),
      pause: cz,
      holdOn: () => bv("padHold") === 1,
      entry: bM,
      use: bN,
      driving: () => (cB !== null && cB.state.on) || (cC !== null && cC.state.on),
      flash: () => (bC !== null ? { lock: d7 } : null),
    }),
    cB = null,
    cC = null,
    cD = m(),
    cE = { fn: null, dx: 0, dy: 0, d: 0, tx: 0, ty: 0, lands: !1 },
    cF = { x: 0, y: 0, ok: !1, moved: !1, lands: !1 },
    cG = !1;
  function cH() {
    ((cD.on = !0), (cD.cancel = !1), (cG = !1), c0.classList.add("is-show"), bW("aim"));
  }
  function cI() {
    ((cD.on = !1),
      (cD.cancel = !1),
      (cD.cand = null),
      (cE.fn = null),
      (cG = !1),
      c0.classList.remove("is-show", "is-hot"));
  }
  function cJ(eV) {
    let eW = c0.getBoundingClientRect(),
      eX = eW.width / 2 + 10 / bT();
    return (
      Math.hypot(eV.clientX - (eW.left + eW.width / 2), eV.clientY - (eW.top + eW.height / 2)) <= eX
    );
  }
  let cK = [];
  function cL(eV, eW) {
    ((eV.h = eW), cM(eV.el, eV, eW));
  }
  function cM(eV, eW, eX) {
    let eY = -1,
      eZ = 0,
      f0 = 0,
      f1 = !1,
      f2 = { at: -1, fired: !1, run: () => eX.hold() };
    (eV === eW.el && (eW.tap = eX.tap || null),
      eV.addEventListener("pointerdown", (f4) => {
        if (bB) {
          eg.editStart(eW, f4);
          return;
        }
        if (eY !== -1 || (f4.button !== void 0 && f4.button !== 0)) return;
        ((eY = f4.pointerId), bR(eV, eY), bS(f4));
        let f5 = eV.getBoundingClientRect();
        ((eZ = f5.left + f5.width / 2),
          (f0 = f5.top + f5.height / 2),
          (f1 = !1),
          eV.classList.add("is-down"),
          (f2.fired = !1),
          eX.hold && ((f2.at = bf.nowMs || 0), cK.push(f2)),
          eX.down && eX.down(f4));
      }),
      eV.addEventListener("pointermove", (f4) => {
        if (bB) {
          eg.editMove(f4);
          return;
        }
        if (f4.pointerId !== eY) return;
        let f5 = f4.clientX - eZ,
          f6 = f4.clientY - f0,
          f7 = Math.hypot(f5, f6) * bT();
        if (
          (f2.at >= 0 && f7 > W && (f2.at = -1),
          !!eX.aim && (!f1 && f7 > W && ((f1 = !0), cH()), f1))
        ) {
          let f8 = cJ(f4);
          ((cD.cancel = f8 || (eX.centerCancel === !0 && f7 <= W)),
            f8 !== cG && ((cG = f8), c0.classList.toggle("is-hot", cG)),
            (cE.fn = eX.aim),
            (cE.dx = f5),
            (cE.dy = f6),
            (cE.d = f7),
            eX.aim(f5, f6, f7));
        }
      }));
    let f3 = (f4, f5) => {
      if (bB) {
        eg.editEnd(f4);
        return;
      }
      if (f4.pointerId !== eY) return;
      ((eY = -1), eV.classList.remove("is-down"));
      let f6 = f1,
        f7 = f5 || cD.cancel;
      ((f1 = !1),
        (f2.at = -1),
        eX.up && eX.up(f4),
        f6
          ? (!f7 && eX.release && eX.release(), cI())
          : !f5 && !f2.fired && eX.tap && (eX.aim || bU(eV, f4)) && eX.tap(f4));
    };
    (eV.addEventListener("pointerup", (f4) => f3(f4, !1)),
      eV.addEventListener("pointercancel", (f4) => f3(f4, !0)),
      c2.push(() => {
        ((f2.at = -1),
          eY !== -1 &&
            ((eY = -1),
            eV.classList.remove("is-down"),
            f1 && ((f1 = !1), cI()),
            eX.up && eX.up(null)));
      }));
  }
  cL(c3("attack", "vl-ctl-attack", hc, qr), {
    down() {
      (bW("attack"), cA.attackDown());
    },
    up: () => cA.attackUp(),
  });
  let cN = { x: 0, y: 0 },
    cO = (eV) => {
      bf.tayDi++;
      try {
        eV();
      } finally {
        bf.tayDi--;
      }
    },
    cP = c3("jump", "vl-ctl-jump", mi, Ta),
    cQ = bO("vl-ctl-pp");
  cP.el.append(cQ);
  let cR = () => Math.min(1, (Math.hypot(c8.vx, c8.vy) * bT()) / Ti) * di;
  function cS(eV, eW, eX) {
    let eY = cp();
    eY !== null && cU(eV, eW, j(eX, eY.maxDis), eY.maxDis);
  }
  function cT(eV, eW, eX) {
    cU(eV, eW, Math.min(1, eX / Ti) * di, di);
  }
  function cU(eV, eW, eX, eY) {
    let eZ = cp(),
      f0 = bg.main,
      f1 = Math.hypot(eV, eW);
    eZ === null ||
      !f0 ||
      !(f1 > 0) ||
      ((cE.tx = f0.tx + Math.round(((eV / f1) * eX) / 25)),
      (cE.ty = f0.ty + Math.round(((eW / f1) * eX) / 25)),
      eZ.preview(cE.tx, cE.ty, cF),
      (cE.lands = cF.lands),
      (cD.kind = "jump"),
      (cD.x = cF.x * 25),
      (cD.y = cF.y * 25),
      (cD.ok = cF.ok),
      (cD.moved = cF.moved),
      (cD.max = eY));
  }
  function cV() {
    let eV = cp();
    if (!(eV === null || !bg.main)) {
      if ((bW("jump"), !cE.lands)) {
        bX(gc);
        return;
      }
      cO(() => eV.tryJump(cE.tx, cE.ty));
    }
  }
  function cW(eV) {
    let eW = cp(),
      eX = bg.main;
    if (eW === null || !eX || (eV === !0 && eW.isFlying(eX))) return !1;
    bW("jump");
    let eY = !1;
    return (
      eW.isFlying(eX)
        ? (Ea(eX.dir, cN),
          cO(() => {
            eY = eW.jumpToward(cN.x, cN.y, 75) === !0;
          }))
        : cO(() => {
            eY = eW.tryJump(eX.tx, eX.ty) === !0;
          }),
      eY
    );
  }
  function cX(eV) {
    eV ? cV() : cW();
  }
  function cY() {
    let eV = Math.hypot(c8.vx, c8.vy) * bT();
    if (c8.sector === -1 || !(eV > 0)) {
      cD.on && cE.fn === cT && cI();
      return;
    }
    (cD.on || ((cD.on = !0), (cD.cancel = !1)),
      (cE.fn = cT),
      (cE.dx = c8.vx),
      (cE.dy = c8.vy),
      (cE.d = eV),
      cT(cE.dx, cE.dy, cE.d));
  }
  function cZ() {
    let eV = cp();
    eV !== null &&
      typeof eV.setMode == "function" &&
      (bW("jump-mode"), eV.setMode(!(eV.state && eV.state.mode === !0)));
  }
  (cL(cP, {
    get centerCancel() {
      return bC === null;
    },
    get aim() {
      return bC === null ? cS : null;
    },
    get release() {
      return bC === null ? cV : null;
    },
    down() {
      bC !== null && cZ();
    },
    tap(eV) {
      if (bC !== null) {
        eV && eV.stowed === !0 && cZ();
        return;
      }
      let eW = cp(),
        eX = bg.main;
      if (eW === null || !eX) return;
      bW("jump");
      let eY = bv("padJump") * 25;
      c8.steering
        ? cO(() => eW.jumpToward(c8.ux, c8.uy, eY))
        : (Ea(eX.dir, cN), cO(() => eW.jumpToward(cN.x, cN.y, eY)));
    },
  }),
    bh.on("jump:mode", (eV) => cP.el.classList.toggle("is-on", !!(eV && eV.on))),
    bh.on("jump:mode", (eV) => {
      let eW = !!(eV && eV.on) && e();
      if (!(bC === null || !c8.active || c8.aimOnly === eW)) {
        if (((c8.aimOnly = eW), eW)) {
          (bf.setKeys(0, 0), bf.setSteer(0, 0), (bf.stickHeld = !1), cY());
          return;
        }
        (cD.on && cE.fn === cT && cI(),
          (c8.dx = c8.sector === -1 ? 0 : Ma[c8.sector]),
          (c8.dy = c8.sector === -1 ? 0 : Pa[c8.sector]),
          (bf.stickHeld = c8.steering),
          c8.steering &&
            (c8.free && (c8.ux !== 0 || c8.uy !== 0) ? bf.setSteer(c8.ux, c8.uy) : eL()));
      }
    }));
  function d0(eV) {
    let eW = c3("s" + eV, "vl-ctl-skill is-empty", "Chiêu " + (eV + 1), 0);
    ((eW.empty = !0),
      (eW.cd = bO("vl-ctl-cd")),
      (eW.num = bO("vl-ctl-num is-level")),
      eW.el.append(eW.cd, eW.num));
    function eX(eY, eZ) {
      let f0 = bM(eV),
        f1 = f0 && f0.known ? f0.known.def : null;
      ((cD.kind = "skill"), (cD.range = f1 ? Math.max(f1.range, 1) * 25 : 25));
      let f2 = f1 && (f1.mode === 1 || (f1.mode === 0 && (f1.flags & 4) !== 0));
      cD.cand = f2 ? g(bg, bf, Math.atan2(eZ, eY), f1.range * 25) : null;
    }
    return (
      cL(eW, {
        get aim() {
          return bC === null ? eX : null;
        },
        release() {
          let eY = bM(eV),
            eZ = eY && eY.known ? eY.known.def : null;
          if ((bW("skill"), eZ && eZ.mode === 1 && !cD.cand)) {
            bX(ki);
            return;
          }
          cA.cast(eV, cD.cand);
        },
        tap() {
          (bW("skill"),
            eW.el.classList.remove("is-bam"),
            eW.el.offsetWidth,
            eW.el.classList.add("is-bam"),
            cA.cast(eV, null));
        },
        hold() {
          let eY = bM(eV),
            eZ = bf.skillBar;
          eY && eZ && typeof eZ.showEntryTip == "function" && eZ.showEntryTip(eW.el, eY);
        },
      }),
      eW
    );
  }
  for (let eV = 0; eV < 5; eV++) d0(eV);
  function d1() {
    for (let eW = 5; eW < F; eW++)
      if (!c1["s" + eW]) {
        let eX = d0(eW);
        bY.insertBefore(eX.el, c1.s0.el.nextSibling);
      }
  }
  let d2 = c3("tab", "vl-ctl-tab", cc, "target");
  function d3() {
    if (bC !== null) {
      let f4 = aa(bg, bf);
      f4 && bf.setTarget(f4);
      return;
    }
    let eW = bg.main;
    if (!eW) return;
    let eX = bg.target,
      eY = eX ? Math.hypot(eX.px - eW.px, eX.py - eW.py) : -1,
      eZ = null,
      f0 = 1 / 0,
      f1 = null,
      f2 = 1 / 0;
    for (let f5 of bg.chars.values()) {
      if (f5 === eX || !bf.canAttack(f5)) continue;
      let f6 = Math.hypot(f5.px - eW.px, f5.py - eW.py);
      f6 > Math.min(V, un * 25) ||
        (f6 < f2 && ((f2 = f6), (f1 = f5)), f6 > eY && f6 < f0 && ((f0 = f6), (eZ = f5)));
    }
    let f3 = eZ || f1;
    f3 && bf.setTarget(f3);
  }
  cL(d2, {
    tap() {
      (bW("tab"),
        db.release(),
        bC !== null || c8.steering ? d3() : typeof bf.tabSelect == "function" && bf.tabSelect());
    },
    get hold() {
      return bC === null ? d4 : null;
    },
  });
  function d4() {
    (bW("tab"), d5());
  }
  function d5() {
    if (cA.lock.on) {
      (cA.unlock(), db.release(), bX(Lc));
      return;
    }
    let eW = bg.target;
    eW && !eW.dead && bf.canAttack(eW) ? (cA.lockOn(eW), bX(Cc)) : bX(ki);
  }
  let d6 = c3("lock", "vl-ctl-small vl-ctl-lock", Rc, sc),
    d7 = !1;
  (Array.isArray(bf.targetHolds) &&
    bf.targetHolds.push((eW) => d7 && bC !== null && bg.target === eW),
    cL(d6, {
      tap() {
        if ((bW("lock"), bC === null)) {
          d5();
          return;
        }
        (d7
          ? (d7 = !1)
          : ((!bg.target || bg.target.dead) && d3(), (d7 = !!(bg.target && !bg.target.dead))),
          d6.el.classList.toggle("is-on", d7));
      },
      hold() {
        bX(Ic);
      },
    }));
  let d8 = c3("pk", "vl-ctl-pk", mc);
  d8.pic = ic;
  let d9 = bO("vl-ctl-txt");
  d8.el.append(d9);
  let db = ba({
    game: bf,
    scene: bg,
    bus: bh,
    combat: cA,
    opt: bv,
    steering: () => c8.steering,
    steerX: () => (c8.steering ? c8.ux : 0),
    steerY: () => (c8.steering ? c8.uy : 0),
    onAlert(eW) {
      (d8.el.classList.toggle("is-alert", eW),
        (d9.textContent = eW ? Aa : ""),
        eW && bW("pk-alert"));
    },
  });
  (cL(d8, {
    aim(eW, eX) {
      ((cD.kind = "skill"), (cD.range = h), (cD.cand = db.aimAt(Math.atan2(eX, eW))));
    },
    release() {
      (bW("pk"), cD.cand ? db.engage(cD.cand) : bX(ki));
    },
    tap() {
      (bW("pk"), db.tap());
    },
  }),
    cL(c3("counter", "vl-ctl-small vl-ctl-counter", Aa, oc), {
      tap() {
        (bW("pk"), db.tap());
      },
    }),
    (cB = r({
      game: bf,
      scene: bg,
      bus: bh,
      combat: cA,
      opt: bv,
      setOpt: bw,
      steering: () => c8.steering,
      notice: bX,
    })));
  let dd = c3("chain", "vl-ctl-chain", _a, 0);
  ((dd.num = bO("vl-ctl-num vl-ctl-chain-no")),
    dd.el.append(bO("vl-ctl-ring"), dd.num),
    cL(dd, {
      tap() {
        (bW("chain"), cB.toggle());
      },
      hold() {
        (bW("chain"), bh.emit("pkchain:open", {}));
      },
    }),
    (cC = r({
      game: bf,
      scene: bg,
      bus: bh,
      combat: cA,
      opt: bv,
      setOpt: bw,
      steering: () => c8.steering,
      notice: bX,
      full: !0,
      jump: () => cW(!1),
      askAllies: eE,
    })));
  let df = c3("pkf", "vl-ctl-pkf", Nc);
  (cL(df, {
    tap() {
      (bW("pkf"), cC.toggle());
    },
    hold() {
      (bW("pkf"), bh.emit("pkf:guide", {}));
    },
  }),
    bh.on("pkfull:state", (eW) => {
      (df.el.classList.toggle("is-on", !!(eW && eW.on)), eW && eW.on && cB.state.on && cB.stop());
    }),
    bh.on("pkchain:state", (eW) => {
      eW && eW.on && cC.state.on && cC.stop();
    }),
    (bf.pkFull = {
      state: cC.state,
      toggle: () => cC.toggle(),
      start: () => cC.start(),
      stop: () => cC.stop(),
      learned: () => cC.learned(),
    }),
    (bf.pkChain = {
      state: cB.state,
      ids: cB.ids,
      set: cB.set,
      select: cB.select,
      learned: cB.learned,
      nextSlot: cB.nextSlot,
      toggle: (eW) => cB.toggle(eW),
      start: (eW) => cB.start(eW),
      stop: () => cB.stop(),
      open: (eW) => bh.emit("pkchain:open", { chain: eW }),
      close: () => bh.emit("pkchain:close", {}),
    }));
  let dg = { on: !1, no: -1, icon: -1, next: 0 };
  function dh(eW) {
    let eX = cB.state;
    (eX.on !== dg.on &&
      ((dg.on = eX.on),
      dd.el.classList.toggle("is-on", eX.on),
      dd.el.classList.toggle("is-run", eX.on)),
      eX.chain !== dg.no && ((dg.no = eX.chain), (dd.num.textContent = String(eX.chain + 1))));
    let eY = eX.on ? cB.nextSlot(eW) : -1,
      eZ = eY >= 0 ? bv(q(eX.chain, eY)) : 0,
      f0 = bf.skillBar && typeof bf.skillBar.known == "function" ? bf.skillBar : null,
      f1 = eZ > 0 && f0 ? f0.known(eZ) : null;
    for (let f3 = 0; !f1 && f0 && f3 < p; f3++) {
      let f4 = bv(q(eX.chain, f3));
      f1 = f4 > 0 ? f0.known(f4) : null;
    }
    let f2 = f1 ? f1.def.icon | 0 : 0;
    (f2 !== dg.icon &&
      ((dg.icon = f2),
      (dd.icon = f2),
      dd.el.classList.toggle("is-empty", !(f2 > 0)),
      f2 > 0 ? (dd.img.src = ke(f2)) : dd.img.removeAttribute("src")),
      (dg.next = eZ));
    for (let f5 = 0; f5 < 5; f5++) {
      let f6 = bM(f5);
      c1["s" + f5].el.classList.toggle(
        "is-chain",
        eZ > 0 && !!(f6 && f6.known && f6.known.def.id === eZ),
      );
    }
  }
  bh.on("skill:learned", () => {
    dg.icon = -1;
  });
  let dj = { slot: -1, until: 0 },
    dk = -1000000000;
  bh.on("combat:swing", (eW) => {
    let eX = bf.self ? bf.self.id : 0;
    if (!(!eW || eX === 0 || eW.attackerId !== eX) && ((dk = bf.nowMs || 0), dj.slot >= 0)) {
      let eY = dj.slot;
      dj.slot = -1;
      let eZ = bf.mountFight;
      eZ && typeof eZ.useSlot == "function" && (bf.nowMs || 0) <= dj.until && eZ.useSlot(eY);
    }
  });
  function dm(eW) {
    let eX = bf.mountFight;
    if (!eX || typeof eX.useSlot != "function") return;
    bW("mount");
    let eY = typeof eX.slotSkill == "function" ? eX.slotSkill(eW) : 0,
      eZ = eY !== 0 && typeof eX.isAttack == "function" && eX.isAttack(eY),
      f0 = bf.nowMs || 0,
      f1 = bg.target,
      f2 = f0 - dk < Ur && f1 && !f1.dead && bf.canAttack(f1),
      f3 = eY !== 0 && typeof eX.skillCd == "function" ? eX.skillCd(eY) : null,
      f4 = eZ && f1 && typeof bf.noHitReason == "function" ? bf.noHitReason(f1) : "";
    if (f4) {
      bX(f4);
      return;
    }
    if (!eZ || f2 || (f3 && f3.end > f0) || !bg.main || !bf.canAct) {
      eX.useSlot(eW);
      return;
    }
    cA.attack(null, !1) ? ((dj.slot = eW), (dj.until = f0 + Gr)) : eX.useSlot(eW);
  }
  for (let eW = 0; eW < C; eW++) {
    let eX = c3("m" + eW, "vl-ctl-mount hidden", yc + (eW + 1), 0);
    ((eX.cd = bO("vl-ctl-cd")),
      (eX.num = bO("vl-ctl-num")),
      (eX.num.textContent = String(eW + 1)),
      eX.el.append(eX.cd, eX.num),
      cL(eX, { tap: () => dm(eW) }));
  }
  for (let [eY, eZ, f0, f1] of [
    ["pick", uc, Vr, "Space"],
    ["auto", fc, $r, "KeyZ"],
    ["ride", pc, zr, "KeyW"],
    ["sit", dc, Zr, "KeyX"],
    ["bag", Mc, Qr, "KeyB"],
  ])
    cL(c3(eY, "vl-ctl-small vl-ctl-" + eY, eZ, f0), {
      tap() {
        (bW(eY), bj.press(f1));
      },
    });
  let dp = c3("kc", "vl-ctl-kc", mi, 0);
  cL(dp, {
    tap() {
      let f2 = cp();
      if (
        (dp.el.classList.remove("is-bam"),
        dp.el.offsetWidth,
        dp.el.classList.add("is-bam"),
        f2 !== null && f2.state && f2.state.mode === !0 && typeof f2.setMode == "function")
      ) {
        (bW("jump-mode"), f2.setMode(!1));
        return;
      }
      f2 !== null && c8.steering && bg.main
        ? (bW("jump"), cO(() => f2.jumpToward(c8.ux, c8.uy, cR())))
        : cW(!0);
    },
  });
  function dq() {
    if (dp.icon !== 0 || !dp.img) return;
    let f2 = bf.skills && bf.skills.model,
      f3 = f2 && f2.defs && f2.defs.get(Jr);
    f3 &&
      f3.icon > 0 &&
      ((dp.icon = f3.icon), (dp.img.src = ke(f3.icon)), dp.el.classList.remove("is-empty"));
  }
  let dv = c3("tuchoi", "vl-ctl-small vl-ctl-tuchoi", "Tự chơi");
  (cL(dv, { tap: () => bh.emit("tuchoi:bam", {}) }),
    bh.on("tuchoi:state", (f2) => dv.el.classList.toggle("is-on", !!(f2 && f2.on))));
  let dw = c3("fly", "vl-ctl-small vl-ctl-fly", mi, Ta);
  (cL(dw, {
    tap() {
      let f2 = cp();
      f2 !== null &&
        typeof f2.setMode == "function" &&
        (bW("jump-mode"), f2.setMode(!(f2.state && f2.state.mode === !0)));
    },
  }),
    bh.on("jump:mode", (f2) => dw.el.classList.toggle("is-on", !!(f2 && f2.on))));
  for (let [f2, f3, f4, f5] of [
    ["grid", Ac, "grid", "grid"],
    ["chat", Sc, "chat", "chat"],
    ["act", _c, "action", "action"],
  ]) {
    let f6 = c3(f2, "vl-ctl-small vl-ctl-" + f2, f3, f4);
    cL(f6, {
      tap() {
        (bW(f2), bq(f5, f6.el));
      },
    });
  }
  let dx = c3("tc", "vl-ctl-small vl-ctl-tc", wc, ec);
  cL(dx, {
    tap() {
      (bW("tc"), aA("trochien"));
    },
  });
  let dy = c3("mail", "vl-ctl-small vl-ctl-mail", Pc, tc),
    dz = bO("vl-ctl-note");
  ((dz.textContent = vc),
    dy.el.append(dz),
    cL(dy, {
      tap() {
        (bW("mail"), bj.press("KeyH"));
      },
    }),
    bh.on("mail:attention", (f7) => dy.el.classList.toggle("is-new", !!(f7 && f7.on))));
  let dA = c3("eye", "vl-ctl-small vl-ctl-eye", kc);
  ((dA.pic = nc), cL(dA, { tap: () => bw("mobFocus", bv("mobFocus") === 1 ? 0 : 1) }));
  let dB = { on: !1, until: 0, next: 0, idx: 0 },
    dC = c3("buff", "vl-ctl-small vl-ctl-buff", Ec, "buff");
  cL(dC, {
    tap() {
      bW("buff");
      let f7 = bf.skillBar;
      if (!(f7 && typeof f7.known == "function" && xi.some((f9) => f7.known(f9)))) {
        bX(Oc);
        return;
      }
      let f8 = bf.nowMs || 0;
      ((dB.on = !0), (dB.until = f8 + Xc), (dB.next = f8), (dB.idx = 0));
    },
  });
  function dD(f7) {
    if (!dB.on || f7 < dB.next) return;
    let f8 = bf.skillBar,
      f9 = bg.main;
    if (f7 > dB.until || !f8 || dB.idx >= xi.length) {
      dB.on = !1;
      return;
    }
    if (!f9 || !bf.canAct || cA.busy(f9) || (typeof f8.pending == "function" && f8.pending()))
      return;
    let fb = f8.known(xi[dB.idx]);
    (dB.idx++, fb && f7 >= fb.cdEnd && (cA.castKnown(fb, null, -1), (dB.next = f7 + Bc)));
  }
  for (let f7 = 0; f7 < Ai.length; f7++) {
    let f8 = c3("p" + f7, "vl-ctl-potion is-empty", Tc[f7], 0);
    ((f8.cd = bO("vl-ctl-cd")),
      (f8.num = bO("vl-ctl-num is-count")),
      f8.el.append(f8.cd, f8.num),
      cL(f8, {
        tap() {
          bW("potion");
          let f9 = bf.skillBar;
          f8.item > 0 && f9 && typeof f9.useItem == "function"
            ? f9.useItem(f8.item)
            : bq("potion", f8.el, f7);
        },
        hold() {
          (bW("potion"), bq("potion", f8.el, f7));
        },
      }));
  }
  let dE = c3("pages", "vl-ctl-pages", xc),
    dF = [];
  for (let f9 = 0; f9 < 4; f9++) {
    let fb = bO("vl-ctl-page");
    ((fb.textContent = String(f9 + 1)),
      fb.setAttribute("aria-label", bc + (f9 + 1)),
      dF.push(fb),
      dE.el.append(fb));
  }
  cL(dE, {
    tap(fd) {
      let ff = dE.el.getBoundingClientRect(),
        fg = ff.width > 0 ? Math.floor(((fd.clientX - ff.left) / ff.width) * 4) : -1;
      fg >= 0 && fg < 4 && fg !== bJ() && (bW("page"), (cA.queue.on = !1), bw("padPage", fg));
    },
  });
  let dG = c3("spage", "vl-ctl-small vl-ctl-spage", Kc);
  cL(dG, {
    tap() {
      (bW("page"), (cA.queue.on = !1), bh.emit("pad:chuyen-cum", {}));
    },
  });
  let dH = c3("pgsw", "vl-ctl-small vl-ctl-pgsw", Sa, lc);
  ((dH.lbl = bO("vl-ctl-lbl")),
    dH.el.append(dH.lbl),
    cL(dH, {
      tap() {
        (bW("pgsw"), bD !== null && typeof bD.tap == "function" && bD.tap(dH));
      },
      hold() {
        (bW("pgsw"), bD !== null && typeof bD.hold == "function" && bD.hold(dH));
      },
    }),
    cL(c3("back", "vl-ctl-small vl-ctl-back", Dc, ac), {
      tap() {
        (bW("back"), bD !== null && typeof bD.back == "function" && bD.back());
      },
    }),
    bY.append(c0),
    bd.append(bZ, bY));
  let dI = null,
    dJ = new Map();
  function dK(fd) {
    return dI !== null ? dI.entry(fd.slice("g:".length)) : null;
  }
  function dL(fd) {
    let ff = dJ.get(fd);
    if (ff) return ff;
    let fg = dK(fd),
      fh = fg ? fg.label : fd.slice("g:".length),
      fj = fg ? fg.pic : 0;
    return (
      (ff = c3(
        fd,
        "vl-ctl-small vl-ctl-pin",
        fh,
        typeof fj == "number" || typeof fj == "string" ? fj : 0,
      )),
      (ff.lbl = bO("vl-ctl-lbl")),
      (ff.lbl.textContent = fh),
      ff.el.append(ff.lbl),
      (ff.pin = !0),
      (ff.shown = !0),
      dJ.set(fd, ff),
      cL(ff, {
        tap() {
          bW("pin:" + fd.slice("g:".length));
          let fk = dK(fd);
          fk && fk.run();
        },
      }),
      ff
    );
  }
  function dM(fd, ff) {
    ff !== !!fd.dotOn &&
      ((fd.dotOn = ff),
      fd.dot || ((fd.dot = bO("vl-ctl-dot")), fd.el.append(fd.dot)),
      fd.el.classList.toggle("has-dot", ff));
  }
  function dN() {
    let fd = !1;
    for (let [ff, fg] of dJ) {
      let fh = dK(ff),
        fj = !!fh && (!fh.visible || fh.visible());
      (fj !== fg.shown && ((fg.shown = fj), fg.el.classList.toggle("is-gone", !fj)),
        dM(fg, fj && !!fh.dot && fh.dot()));
    }
    (dI !== null && typeof dI.anyDot == "function" && (fd = dI.anyDot()), dM(c1.grid, fd));
  }
  function dO(fd) {
    let ff = bF()[fd.id];
    (dQ(fd.el, fd.id, ff),
      (bC !== null || fd.lblSet) && dP(fd.el, fd, bC !== null && ff ? ff.label : ""));
  }
  function dP(fd, ff, fg) {
    let fh = fd === ff.el ? ff.lbl : fd.querySelector(".vl-ctl-lbl"),
      fj = fg || (ff.lbl0 !== void 0 ? ff.lbl0 : fh ? fh.textContent : "");
    if ((fd === ff.el && ff.lbl0 === void 0 && (ff.lbl0 = fh ? fh.textContent : ""), !fh)) {
      if (!fj) return;
      ((fh = bO("vl-ctl-lbl")), fd.append(fh), fd === ff.el && (ff.lbl = fh));
    }
    (fh.textContent !== fj && (fh.textContent = fj), fd === ff.el && (ff.lblSet = !!fg));
  }
  function dQ(fd, ff, fg) {
    if (!fg) {
      fd.classList.add("is-off");
      return;
    }
    fd.classList.toggle("is-off", fg.on === !1);
    let fh = R(fg, bI()),
      fj = fg.anchor[0] === "t";
    (fd.classList.toggle("is-l", fh),
      fd.classList.toggle("is-r", !fh),
      fd.classList.toggle("is-t", fj),
      fd.classList.toggle("is-b", !fj),
      bP(fd, "--x", String(fg.x)),
      bP(fd, "--y", String(fg.y)));
    let fk = Q(ff, fg, bA);
    (bP(fd, "--s", String(fk)),
      bP(fd, "--w", String(fk * (B[ff] || 1))),
      bP(fd, "--a", String(fg.alpha)));
  }
  let dR = new Map(),
    dS = typeof globalThis.MutationObserver == "function" ? globalThis.MutationObserver : null,
    dT = {
      attributes: !0,
      attributeFilter: ["class", "src", "style"],
      childList: !0,
      subtree: !0,
      characterData: !0,
    };
  function dU(fd, ff) {
    ff.queued = !1;
    let fg = c1[fd];
    if (!fg || !ff.on) {
      dQ(ff.el, fd, null);
      return;
    }
    let fh = ff.el.classList.contains("is-down");
    (ff.el.replaceChildren(...[...fg.el.childNodes].map((fj) => fj.cloneNode(!0))),
      (ff.el.className = fg.el.className),
      ff.el.classList.add("vl-ctl-dup"),
      ff.el.classList.toggle("is-down", fh),
      dQ(ff.el, fd, ff.pos),
      dP(ff.el, fg, ff.pos.label || ""));
  }
  function dV(fd) {
    let ff = c1[fd],
      fg = bO(ff.el.className + " vl-ctl-dup", ff.el.getAttribute("aria-label") || "");
    bY.insertBefore(fg, c0);
    let fh = { el: fg, pos: null, on: !1, obs: null, queued: !1 };
    return (
      ff.h && cM(fg, ff, ff.h),
      dS !== null &&
        (fh.obs = new dS(() => {
          fh.queued || ((fh.queued = !0), Promise.resolve().then(() => dU(fd, fh)));
        })),
      fh
    );
  }
  function dW(fd) {
    let ff = new Map();
    for (let fg of fd) {
      let fh = c1[fg.id];
      if (!fh || fg.id === "joy") continue;
      let fj = dR.get(fg.id);
      fj || ((fj = []), dR.set(fg.id, fj));
      let fk = ff.get(fg.id) || 0;
      (ff.set(fg.id, fk + 1), fj[fk] || (fj[fk] = dV(fg.id)));
      let fm = fj[fk];
      ((fm.pos = fg.pos),
        !fm.on && fm.obs && fm.obs.observe(fh.el, dT),
        (fm.on = !0),
        dU(fg.id, fm));
    }
    for (let [fn, fp] of dR)
      for (let fq = ff.get(fn) || 0; fq < fp.length; fq++) {
        let fv = fp[fq];
        (fv.on && fv.obs && fv.obs.disconnect(), (fv.on = !1), dQ(fv.el, fn, null));
      }
  }
  function dX() {
    for (let [fd, ff] of dR)
      if (G(fd)) {
        for (let fg of ff) (fg.obs && fg.obs.disconnect(), fg.el.remove());
        dR.delete(fd);
      }
  }
  let dY = -1,
    dZ = new Map();
  function e0() {
    if (bC !== null) return;
    let fd = bG();
    for (let ff of x) {
      let fg = fd[ff.id],
        fh = fg.dx + "," + fg.dy + "," + fg.scale + "," + fg.alpha;
      dZ.get(ff.id) !== fh &&
        (dZ.set(ff.id, fh),
        bP(bp, "--mb-" + ff.id + "-x", String(fg.dx)),
        bP(bp, "--mb-" + ff.id + "-y", String(fg.dy)),
        bP(bp, "--mb-" + ff.id + "-s", String(fg.scale)),
        bP(bp, "--mb-" + ff.id + "-a", String(fg.alpha)));
    }
  }
  function e1() {
    for (let fg of D) dO(c1[fg]);
    for (let fh of E) c1[fh] && dO(c1[fh]);
    dO(c1.p2);
    let fd = bF();
    for (let fj of Object.keys(fd)) G(fj) && fd[fj].on !== !1 && !dJ.has(fj) && dL(fj);
    for (let fk of dJ.values()) dO(fk);
    for (let [fm, fn] of dR) for (let fp of fn) dQ(fp.el, fm, fp.on && bC !== null ? fp.pos : null);
    e0();
    let ff = bJ();
    if (ff !== dY) {
      dY = ff;
      for (let fq = 0; fq < dF.length; fq++) dF[fq].classList.toggle("is-on", fq === ff);
    }
    (bZ.classList.toggle("is-nojoy", bC !== null && !bC.joy),
      bZ.classList.toggle("is-r", bI()),
      c0.classList.toggle("is-l", bI()),
      bp.classList.toggle("vl-pad-lefty", bI()));
  }
  let e2 = 1,
    e3 = 0;
  function e4() {
    let fd = Math.max(0.5, Math.min(1.5, (bv("mobZoom") || d) / 100));
    fd !== e3 && ((e3 = fd), typeof b8.setViewZoom == "function" && b8.setViewZoom(fd));
    for (let fh = 0; fh < bi.length; fh++) bp.classList.toggle(bi[fh][1], bv(bi[fh][0]) === 1);
    let ff = bv("mobFocus") === 1;
    (bp.classList.toggle("vl-focus", ff), dA.el.classList.toggle("is-on", ff));
    let fg = Math.max(1, Math.min(1.5, bv("mobText") / 100));
    fg !== e2 &&
      ((e2 = fg),
      bP(bp, "--vl-text-k", String(fg)),
      typeof b8.setTextScale == "function" && b8.setTextScale(fg));
  }
  function e5() {
    let fd = bv("padMove") === 0;
    (c8.free !== fd && (eQ(), (c8.free = fd)), e1(), e4(), eg.sync());
  }
  function e6(fd, ff) {
    let fg = bY.getBoundingClientRect(),
      fh = (bk() > 0 ? bk() : 1) / (bA > 0 ? bA : 1);
    return { x: (fd - fg.left) * fh, y: (ff - fg.top) * fh, w: fg.width * fh, h: fg.height * fh };
  }
  function e7(fd, ff, fg) {
    let fh = bF(),
      fj = "";
    if (typeof fd == "string" && fd.startsWith("pad:") && D.includes(fd.slice(4))) fj = fd.slice(4);
    else {
      if (((fj = H(fd)), !fj)) return null;
      if (!fh[fj]) {
        if (Object.keys(fh).filter(G).length >= 24) return (bX(Hc), null);
        fh[fj] = { anchor: "tr", x: 220, y: 150, scale: 1, alpha: 0.92, on: !0 };
      }
    }
    let fk = fh[fj];
    if (((fk.on = !0), Number.isFinite(ff) && Number.isFinite(fg))) {
      let fn = e6(ff, fg);
      T(fk, fn.x, fn.y, fn.w, fn.h, bI());
    }
    let fm = G(fj) ? dL(fj) : c1[fj];
    return (dO(fm), bH(), fm);
  }
  function e8(fd) {
    let ff = bF();
    if (!I(fd) || !ff[fd]) return !1;
    if (G(fd)) {
      delete ff[fd];
      let fg = dJ.get(fd);
      fg && fg.el.classList.add("is-off");
    } else ((ff[fd].on = !1), dO(c1[fd]));
    return (bH(), !0);
  }
  function e9() {
    let fd = bF(),
      ff = [];
    for (let fg of D)
      if (
        I(fg) &&
        fd[fg] &&
        fd[fg].on === !1 &&
        !(fg.length === 2 && fg[0] === "m") &&
        !(bC !== null && fg === "pages")
      ) {
        let fh = c1[fg];
        ff.push({ id: fg, label: yi[fg] || fh.el.getAttribute("aria-label") || fg, pic: fh.pic });
      }
    return ff;
  }
  function eb(fd) {
    let ff = c1[fd];
    if (ff && typeof ff.tap == "function") {
      let fg = c1.grid.el.getBoundingClientRect();
      ((ed.clientX = fg.left + fg.width / 2), (ed.clientY = fg.top + fg.height / 2), ff.tap(ed));
    }
  }
  let ed = { clientX: 0, clientY: 0, pointerId: -1, pointerType: "touch", stowed: !0 },
    eg = ka({
      doc: b9,
      ui: bd,
      layer: bY,
      game: bf,
      bus: bh,
      scale: bk,
      openPageEditor: () =>
        bC !== null && bD !== null && typeof bD.edit == "function" ? bD.edit() !== !1 : !1,
      ctl: c1,
      opt: bv,
      setOpt: bw,
      page: bJ,
      layout: () => bF(),
      blocks: () => bG(),
      flip: bI,
      fit: () => bA,
      place: dO,
      applyLayout: e1,
      applyBlocks: e0,
      hide: e8,
      pins: () => [...dJ.values()],
      save: bH,
      resetPreset() {
        if (bC !== null && bD !== null && typeof bD.reset == "function") {
          bD.reset();
          return;
        }
        ((bz.presets[bE()] = L()), (bz.blocks[bE()] = M()), bH());
        for (let fd of dJ.values()) fd.el.classList.add("is-off");
        e1();
      },
      setEditing(fd) {
        fd !== bB &&
          (eQ(),
          (bB = fd),
          bp.classList.toggle("vl-pad-editing", fd),
          bW(fd ? "pad-edit" : "pad-play"),
          bh.emit("pad:editing", { on: fd }));
      },
    });
  function eh(fd) {
    let ff = bf.items,
      fg = ff && typeof ff.def == "function" ? ff.def(fd) : null;
    return fg && fg.icon > 0 ? fg.icon : 0;
  }
  function ej(fd, ff, fg) {
    let fh = ff > 0 && fg > Yr,
      fj = fh ? Math.min(gi, Math.ceil((ff / fg) * gi)) : 0;
    fj !== fd.step &&
      ((fj === 0) != (fd.step === 0) && fd.el.classList.toggle("is-cd", fj !== 0),
      (fd.step = fj),
      bP(fd.cd, "--cd", String((fj * 100) / gi)));
    let fk = fh ? (ff >= 1000 ? Math.ceil(ff / 1000) * 10 : Math.max(1, Math.ceil(ff / 100))) : 0;
    fk !== fd.code && ((fd.code = fk), (fd.cd.textContent = fk === 0 ? "" : Yc(fk)));
  }
  let ek = !1,
    em = 0,
    ep = !1,
    eq = !1,
    eu = 0,
    ev = !1,
    ew = 0;
  function ex(fd) {
    let ff = bf.mountFight,
      fg = !1;
    for (let fm = 0; fm < C; fm++) {
      let fn = c1["m" + fm],
        fp = ff && typeof ff.slotSkill == "function" ? ff.slotSkill(fm) : 0;
      if (fp !== fn.skill) {
        ((fn.skill = fp), fn.el.classList.toggle("hidden", fp === 0));
        let fv = fp !== 0 ? ff.skillIcon(fp) : 0;
        fv > 0 && (fn.img.src = ke(fv));
      }
      if (fp !== 0) {
        fg = !0;
        let fw = ff.skillCd(fp);
        ej(fn, fw ? fw.end - fd : 0, fw ? fw.total : 0);
      }
      let fq = fp !== 0 && typeof ff.mainSkill == "function" && ff.mainSkill() === fp;
      fq !== fn.queued && ((fn.queued = fq), fn.el.classList.toggle("is-on", fq));
    }
    (fg !== ek && ((ek = fg), bp.classList.toggle("vl-mf", fg)),
      fd >= em && ((em = fd + 1000), dN()),
      db.update(fd),
      cA.lock.on !== ep && ((ep = cA.lock.on), d8.el.classList.toggle("is-on", ep)));
    let fh = bv("mobAutoHide") === 1,
      fj = fh && (fd < ew || cA.lock.on || db.alert),
      fk = fh && (fj || fd < eu);
    (fk !== eq && ((eq = fk), bp.classList.toggle("vl-fight", fk)),
      fj !== ev && ((ev = fj), bp.classList.toggle("vl-pk", fj)));
  }
  function ey(fd) {
    let ff = bf.self ? bf.self.id : 0;
    if (fd && ff !== 0 && (fd.attackerId === ff || fd.targetId === ff)) {
      eu = (bf.nowMs || 0) + Fr;
      let fg = bg.chars.get(fd.attackerId === ff ? fd.targetId : fd.attackerId);
      fg && fg.kind === aO && fg !== bg.main && (ew = eu);
    }
  }
  (bh.on("combat:hit", ey), bh.on("combat:swing", ey));
  function ez(fd, ff) {
    ff !== fd.level && ((fd.level = ff), (fd.num.textContent = ff < 0 ? "" : String(ff)));
  }
  function eA(fd) {
    let ff = bf.items,
      fg = ff && ff.store;
    return fg && typeof fg.countOf == "function" ? fg.countOf(fd) : 0;
  }
  function eB(fd) {
    let ff = bf.items && bf.items.store;
    return ff && typeof ff.quickCountOf == "function" ? ff.quickCountOf(fd) : eA(fd);
  }
  function eC(fd) {
    let ff = cA.queue;
    for (let fk = 0; fk < F; fk++) {
      let fm = c1["s" + fk];
      if (fk >= 5 && (!fm || bC === null || !bC.ctl[fm.id] || !bC.ctl[fm.id].on)) continue;
      let fn = bM(fk),
        fp = fn && fn.known ? fn.known : null,
        fq = fp ? fp.def.icon | 0 : fn ? eh(fn.itemId) : 0;
      ((fq !== fm.icon || fm.empty !== !fn) &&
        ((fm.icon = fq),
        (fm.empty = !fn),
        fm.el.classList.toggle("is-empty", !fn),
        fq > 0 && (fm.img.src = ke(fq))),
        ez(fm, fp ? (fp.level > 0 && !fp.couple ? fp.level : -1) : fn ? eB(fn.itemId) : -1));
      let fv = 0,
        fw = 0;
      if (fp) ((fv = fp.cdEnd - fd), (fw = fp.cdTotal));
      else {
        if (fn) {
          let fz = bf.items,
            fA = fz && fz.store && fz.store.cooldowns ? fz.store.cooldowns.get(fn.itemId) : void 0;
          fA && ((fv = fA.until - Date.now()), (fw = fA.total));
        }
      }
      ej(fm, fv, fw);
      let fx = cA.far(fk);
      fx !== fm.far && ((fm.far = fx), fm.el.classList.toggle("is-far", fx));
      let fy = ff.on && ff.slot === fk;
      fy !== fm.queued && ((fm.queued = fy), fm.el.classList.toggle("is-queued", fy));
    }
    let fg = c1.attack,
      fh = ff.on && ff.slot === -1;
    (fh !== fg.queued && ((fg.queued = fh), fg.el.classList.toggle("is-queued", fh)), eD(), dq());
    let fj = cA.lock.on;
    fj !== c1.tab.queued &&
      ((c1.tab.queued = fj),
      c1.tab.el.classList.toggle("is-on", fj),
      bC === null && d6.el.classList.toggle("is-on", fj));
  }
  function eD() {
    let fd = bf.items,
      ff = fd && fd.store,
      fg = bf.attr && bf.attr.level > 0 ? bf.attr.level : 1;
    for (let fh = 0; fh < Ai.length; fh++) {
      let fj = c1["p" + fh],
        fk = bv("padPot" + fh);
      !(fk > 0) && ff && ff.slots && (fk = jc(fh, ff.slots.values(), (fv) => ff.def(fv), fg));
      let fm = fk > 0 ? eA(fk) : 0,
        fn = fk > 0 ? eh(fk) : 0;
      (fk !== fj.item || fn !== fj.icon) &&
        ((fj.item = fk),
        (fj.icon = fn),
        fj.el.classList.toggle("is-empty", !(fn > 0)),
        fn > 0 && (fj.img.src = ke(fn)));
      let fp = fk > 0 && fm === 0;
      (fp !== fj.far && ((fj.far = fp), fj.el.classList.toggle("is-out", fp)),
        ez(fj, fk > 0 ? fm : -1));
      let fq = fk > 0 && ff && ff.cooldowns ? ff.cooldowns.get(fk) : void 0;
      ej(fj, fq ? fq.until - Date.now() : 0, fq ? fq.total : 0);
    }
  }
  function eE() {
    (typeof bf.askFriends == "function" && bf.askFriends(),
      bf.mentor && typeof bf.mentor.askMembers == "function" && bf.mentor.askMembers());
  }
  (bh.on("scene:loading", eQ),
    bh.on("scene:enter", () => {
      (eQ(),
        bZ.classList.remove("hidden"),
        bY.classList.remove("hidden"),
        (eu = 0),
        (ew = 0),
        eE());
      let fd = bf.pk;
      fd && typeof fd.askEnemies == "function" && !eF && ((eF = !0), fd.askEnemies());
    }));
  let eF = !1;
  (bh.on("self:info", () => {
    eF = !1;
  }),
    bh.on("auto:state", (fd) => c1.auto.el.classList.toggle("is-on", !!(fd && fd.on))),
    bh.on("self:pp", (fd) => {
      let ff = fd && fd.ppMax > 0 ? fd.ppMax : 0,
        fg = ff > 0 ? Math.round(Math.max(0, Math.min(1, fd.pp / ff)) * 100) : 0;
      bP(cQ, "--pp", String(fg));
      let fh = cp();
      cP.el.classList.toggle("is-far", fh !== null && !fh.state.free && fd.pp < fh.cost);
    }),
    bh.on("settings:changed", (fd) => {
      fd &&
        typeof fd.key == "string" &&
        (fd.key.startsWith("pad") || fd.key.startsWith("mob")) &&
        ((br[fd.key] = fd.value), e5());
    }));
  function eG() {
    bz = O(bm, bx, by);
    for (let fd of dJ.values()) fd.el.classList.add("is-off");
    (e1(), eg.sync());
  }
  (bh.on("login:account", (fd) => {
    ((bx = (fd && fd.account) || ""), (by = 0), eG());
  }),
    bh.on("self:info", (fd) => {
      let ff = fd && fd.id > 0 ? fd.id : 0;
      ff !== by && ((by = ff), eG());
    }));
  let eH = -1,
    eI = -1,
    eJ = -1,
    eK = !1;
  function eL() {
    ((eH = -1),
      (eI = -1),
      (eJ = -1),
      (eK = !1),
      !(bf.steerWait === !0 || c7.wait) &&
        (c8.free ? bf.stepKeys() : (bf.setKeys(0, 0), bf.setKeys(c8.dx, c8.dy))));
  }
  let eM = 0,
    eN = 0;
  function eO(fd) {
    c7.wait &&
      fd - c7.stopAt >= a5 &&
      ((c7.wait = !1), c8.steering && !c8.free && bf.setKeys(c7.dx, c7.dy));
    let ff = bg.main,
      fg = cp();
    if (fg !== null && fg.state) {
      let fj = bC !== null && e();
      ((fg.state.stickAim = fj), (fg.state.thoatKhiHetPp = bC !== null && !fj));
    }
    let fh = fg !== null && ff ? fg.isFlying(ff) : !1;
    if (c8.steering && ff && bf.canAct && !bf.keyWalking && !fh) {
      let fk = c8.takeNudge();
      eI >= 0
        ? bf.autoAttack ||
          (bf.skillBar && typeof bf.skillBar.pending == "function" && bf.skillBar.pending())
          ? ((eK = !0), (eJ = -1), fd - eI >= Xr && ((bf.autoAttack = !1), (bf.pursueId = 0), eL()))
          : eK
            ? (eJ < 0 && (eJ = fd), fd - eJ >= Br && eL())
            : eL()
        : (ff.moving ? (eH = -1) : eH < 0 && (eH = fd),
          (fk || (eH >= 0 && !bf.autoAttack && fd - eH >= Rr)) && eL());
    } else ((eH = -1), (c8.nudged = !1), bf.keyWalking && (eI = -1));
    (cA.update(fd),
      cB.update(fd),
      cC.update(fd),
      cD.on && cE.fn !== null && cE.fn(cE.dx, cE.dy, cE.d));
    for (let fm = cK.length - 1; fm >= 0; fm--) {
      let fn = cK[fm];
      fn.at < 0
        ? cK.splice(fm, 1)
        : fd - fn.at >= Fc && ((fn.at = -1), (fn.fired = !0), cK.splice(fm, 1), fn.run());
    }
    (dD(fd),
      fd >= eM &&
        ((eM = fd + Wr),
        fd >= eN && ((eN = fd + jr), s(bf.skillBar, bv, bw)),
        eC(fd),
        ex(fd),
        dh(fd)));
  }
  (bg.hooks && Array.isArray(bg.hooks.update) && bg.hooks.update.push(eO),
    bg.hooks &&
      Array.isArray(bg.hooks.drawOver) &&
      bg.hooks.drawOver.push((fd) => {
        (n(fd, cD, bg.main), db.draw(fd));
      }));
  function eP() {
    let fd = c8.id;
    ((c8.active || c8.steering) && (c8.reset(), ck()),
      cD.on && cE.fn === cT && cI(),
      (bf.stickHeld = !1),
      (eI = -1));
    for (let ff of [bZ, c4.el])
      if (fd !== -1 && typeof ff.releasePointerCapture == "function" && bQ(ff, fd))
        try {
          ff.releasePointerCapture(fd);
        } catch {}
  }
  function eQ() {
    eP();
    for (let fd of c2) fd();
  }
  return (
    bb && typeof bb.addEventListener == "function" && bb.addEventListener("blur", eQ),
    b9.addEventListener("visibilitychange", () => {
      b9.visibilityState === "hidden" && eQ();
    }),
    (c8.free = bv("padMove") === 0),
    e1(),
    e4(),
    {
      stick: c8,
      combat: cA,
      pk: db,
      chain: cB,
      aim: cD,
      layer: bY,
      zone: bZ,
      ctl: c1,
      panels: eg,
      update: eO,
      releaseAll: eQ,
      slotEntry: bM,
      page: bJ,
      buff: dB,
      opt: bv,
      setOpt: bw,
      setMenu(fd) {
        b8.menu = fd;
      },
      fit(fd, ff) {
        let fg = Wc(fd, ff);
        return (fg !== bA && ((bA = fg), bP(bp, "--vl-fit", String(fg)), e1()), fg);
      },
      layouts: () => bz,
      role: () => by,
      setCatalog(fd) {
        ((dI = fd || null), dX());
        for (let [ff, fg] of dJ) (fg.el.remove(), delete c1[ff]);
        (dJ.clear(), e1(), dN());
      },
      showAt: e7,
      hide: e8,
      stowed: e9,
      pressStowed: eb,
      layoutPoint: e6,
      refreshPins: dN,
      usePage(fd) {
        (eQ(), (bC = fd && fd.ctl ? fd : null), bC !== null && d1(), bC === null && dZ.clear());
        for (let ff of dJ.values()) ff.el.classList.add("is-off");
        (bp.classList.toggle("vl-pg", bC !== null),
          e1(),
          dW(bC !== null && Array.isArray(fd.dups) ? fd.dups : []),
          dN(),
          eg.sync());
      },
      mirrors(fd) {
        return (dR.get(fd) || []).filter((ff) => ff.on).map((ff) => ff.el);
      },
      setPageHooks(fd) {
        bD = fd || null;
      },
      setPageFace(fd, ff) {
        (dH.lbl.textContent !== fd &&
          ((dH.lbl.textContent = fd), dH.el.setAttribute("aria-label", Sa + ":\x20" + fd)),
          dH.img &&
            ff &&
            dH.pic !== ff &&
            ((dH.pic = ff), (dH.img.src = b7(ff)), dH.img.classList.add("is-art")));
      },
      getCatalog() {
        return dI;
      },
      get pageMode() {
        return bC !== null;
      },
      get editing() {
        return bB;
      },
    }
  );
}
var qc = 45,
  Vc = 300,
  $c = Object.freeze({
    qian: "ui.main.qian.btn",
    jie: "ui.main.jie.btn",
    ji: "ui.main.ji.btn",
    jiang: "ui.main.jiang.btn",
    ci: "ui.main.ci.btn",
    fu: "ui.main.fu.btn",
    shi: "ui.main.shi.btn",
    bang: "ui.main.bang.btn",
  }),
  ye = new WeakMap();
function zc(b8) {
  let b9 = ye.get(b8);
  if (b9 && b9.root.parentNode === b8) return b9;
  let bb = document.createElement("div");
  return (
    (bb.className = "guide-bar"),
    b8.append(bb),
    (b9 = { root: bb, items: [] }),
    ye.set(b8, b9),
    b9
  );
}
var Ei = null;
function rf(b8) {
  Ei = b8;
}
function dn(b8) {
  let b9 = Ei ? Ei(b8.root, b8.items.length) : null;
  b8.items.forEach((bb, bd) => {
    ((bb.box.style.left = (b9 ? b9[bd].x : qc * bd) + "px"),
      b9 &&
        ((bb.box.style.top = b9[bd].y + "px"),
        (bb.box.style.visibility = b9[bd].an ? "hidden" : "")));
  });
}
function cf(b8) {
  let b9 = ye.get(Ne(b8));
  b9 && dn(b9);
}
function Ne(b8) {
  return b8 || document.getElementById("ui") || document.body;
}
function uf(b8, b9, bb) {
  let bd = zc(Ne(bb));
  if (bd.items.some((bh) => bh.key === b8)) return !1;
  let be = document.createElement("div");
  ((be.className = "guide-box"), be.dataset && (be.dataset.guide = b8));
  let bf = document.createElement("button");
  ((bf.type = "button"),
    (bf.className = "guide-btn"),
    (bf.style.backgroundImage = 'url("' + b0(aZ.UI, $c[b9.skin] || b9.skin) + "\x22)"),
    bf.dataset && (bf.dataset.skin = b9.skin),
    bf.setAttribute("aria-label", b9.tip),
    ax(bf, b9.tip));
  let bg = document.createElement("span");
  return (
    (bg.className = "guide-glow"),
    aV(bg, aZ.UI, "ui.main.btn.texiao.mc"),
    bf.addEventListener("click", () => {
      (bf.blur(), Zc(b8, bb), b9.onClick());
    }),
    be.append(bf, bg),
    (be.style.transition = "none"),
    (be.style.left = Vc + "px"),
    bd.root.append(be),
    bd.items.push({ key: b8, box: be }),
    be.offsetWidth,
    (be.style.transition = ""),
    dn(bd),
    !0
  );
}
function Zc(b8, b9) {
  let bb = ye.get(Ne(b9));
  if (!bb) return;
  let bd = bb.items.findIndex((be) => be.key === b8);
  bd < 0 || (bb.items[bd].box.remove(), bb.items.splice(bd, 1), dn(bb));
}
function hf(b8, b9) {
  let bb = ye.get(Ne(b9));
  return !!(bb && bb.items.some((bd) => bd.key === b8));
}
function Jc(b8) {
  let b9 = ye.get(Ne(b8));
  if (b9) {
    for (let bb of b9.items) bb.box.remove();
    ((b9.items.length = 0), dn(b9));
  }
}
b3.on("self:info", () => {
  typeof document < "u" && Jc();
});
var gn = 0,
  nu = 1,
  va = 2,
  Ci = 3,
  Ca = 4;
function gf(b8) {
  let b9 = 0,
    bb = gn,
    bd = 0;
  for (let be = 0; be < b8.length; be++) {
    let bf = b8[be];
    switch (bf.kind) {
      case af:
        b9 = bf.avatar;
        break;
      case 20:
        ((bb = va), (bd = bf.avatar >>> 0));
        break;
      case 21:
        ((bb = Ci), (bd = bf.avatar >>> 0));
        break;
      case 22:
        ((bb = Ca), (bd = bf.avatar >>> 0));
        break;
      default:
        break;
    }
  }
  return b9 <= 0 ? { mode: gn, partner: 0 } : { mode: bb === gn ? nu : bb, partner: bd };
}
var _i = 100001,
  Mi = 100002,
  Pi = 100003,
  wi = 100004;
function wa(b8) {
  return b8 === gn ? 0 : b8 === va ? 2 : 1;
}
function vi(b8) {
  return b8 === Ci || b8 === Ca ? b8 : 0;
}
function mf(b8, b9) {
  let bb = [],
    bd = () => {
      let bf = wa(b9);
      bf !== wa(b8) &&
        (bf === 0
          ? bb.push({ add: !1, id: _i }, { add: !1, id: Mi })
          : bf === 1
            ? bb.push({ add: !0, id: _i }, { add: !1, id: Mi })
            : bb.push({ add: !1, id: _i }, { add: !0, id: Mi }));
    },
    be = () => {
      let bf = vi(b9);
      bf !== vi(b8) &&
        (bf === 0
          ? bb.push({ add: !1, id: Pi }, { add: !1, id: wi })
          : bf === Ci
            ? bb.push({ add: !0, id: Pi }, { add: !1, id: wi })
            : bb.push({ add: !1, id: Pi }, { add: !0, id: wi }));
    };
  return (vi(b9) === 0 ? (be(), bd()) : (bd(), be()), bb);
}
var La = 8,
  iu = 0.003,
  su = 0,
  ou = -La / 2 - 5;
function kf(b8) {
  return La * Math.sin(iu * b8 + su) + ou;
}
function yf(b8) {
  return (b9) => (b8 && b8[b9]) || "";
}
function au(b8, b9 = []) {
  let bb = String(b8 || "").replace(/\\n/g, "<br>"),
    bd = { leading: 0, lines: [[]] },
    be = [],
    bf = /<[^>]*>|[^<]+/g,
    bg;
  for (; (bg = bf.exec(bb));) {
    let bh = bg[0];
    if (bh[0] !== "<") {
      let bk = bh.replace(/\$(\d+)/g, (bm, bn) =>
        b9[Number(bn)] !== void 0 ? String(b9[Number(bn)]) : bm,
      );
      bd.lines[bd.lines.length - 1].push({
        text: bk,
        tone: be.length > 0 ? be[be.length - 1] : "",
      });
      continue;
    }
    let bj = bh.toLowerCase();
    if (/^<br\s*\/?>$/.test(bj)) bd.lines.push([]);
    else {
      if (bj.startsWith("<font")) {
        let bm = /color=['"]\s*\$(\d+)/.exec(bh),
          bn =
            bm && b9[Number(bm[1])] !== void 0
              ? String(b9[Number(bm[1])])
              : be.length > 0
                ? be[be.length - 1]
                : "";
        be.push(bn);
      } else {
        if (bj.startsWith("</font")) be.pop();
        else {
          if (bj.startsWith("<textformat")) {
            let bp = /leading=['"](\d+)/.exec(bh);
            bd.leading = bp ? Number(bp[1]) : 0;
          }
        }
      }
    }
  }
  for (; bd.lines.length > 1 && bd.lines[bd.lines.length - 1].every((bq) => bq.text.trim() === "");)
    bd.lines.pop();
  return bd;
}
function xf(b8, b9 = []) {
  return au(b8, b9)
    .lines.map((bb) => bb.map((bd) => bd.text).join(""))
    .join("\x20")
    .replace(/\s+/g, "\x20")
    .trim();
}
export {
  qc as a,
  rf as b,
  cf as c,
  uf as d,
  Zc as e,
  hf as f,
  Lo as g,
  Mu as h,
  en as i,
  Le as j,
  jo as k,
  rn as l,
  hu as m,
  fu as n,
  pu as o,
  du as p,
  gu as q,
  vo as r,
  Co as s,
  mu as t,
  ku as u,
  yu as v,
  xu as w,
  bu as x,
  Tu as y,
  Au as z,
  gn as A,
  va as B,
  Ci as C,
  Ca as D,
  gf as E,
  mf as F,
  kf as G,
  yf as H,
  au as I,
  xf as J,
  vu as K,
  Du as L,
  Bu as M,
  ta as N,
  Ai as O,
  ef as P,
};
