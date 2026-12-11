import {
  B as c,
  F as d,
  G,
  H as e,
  I as f,
  J as g,
  K as h,
  L as i,
  N as l,
  a as m,
  t as n,
  u as o,
} from "./chunk-QG56HPWB.js";
import { a as s } from "./chunk-NR7G7JTR.js";
import { a as t, e as x } from "./chunk-465FAI4E.js";
import { n as A } from "./chunk-KBIIUWAQ.js";
import { W as C } from "./chunk-MBGQJ7I7.js";
var I = ["#ffffff", "#ffffff", "#1e90ff", "#00ff00", "#9933fa", "#ffd700", "#ffd700"],
  Wt = [
    "",
    "Vũ Khí",
    "Kỳ Binh",
    "Y Phục",
    "Bao Tay",
    "Dây Lưng",
    "Giày",
    "Trang Sức",
    "Dây Chuyền",
    "Nhẫn",
    "Thủ Trạc",
    "Ngọc Bội",
    "Phi Phong",
    "Đặc Thù",
    "Thần Khí",
  ],
  Kt = ["", "Thiếu Lâm", "Toàn Chân", "Cổ Mộ", "Đào Hoa", "Bạch Thoát Sơn", "Minh Giáo"],
  rt = [
    { attr: d, key: "attack", label: "Công", optIndex: 0 },
    { attr: G, key: "defence", label: "Phòng", optIndex: 1 },
    { attr: e, key: "crit", label: "Bạo", optIndex: 2 },
    { attr: f, key: "dodge", label: "Né", optIndex: 3 },
    { attr: g, key: "hp", label: "Sinh lực", optIndex: 4 },
    { attr: h, key: "mp", label: "Nội lực", optIndex: 5 },
    { attr: i, key: "sp", label: "Thể lực", optIndex: 6 },
  ],
  ut = [],
  tt = { nameOf: null, iconOf: null },
  ft = 5,
  pt = { [d]: "攻击", [G]: "防御", [e]: "暴击", [f]: "闪避", [g]: "生命值上限", [ft]: "攻击速度" },
  ht = [
    null,
    { name: "Thanh Long Chiến", attr: "Tăng lực tấn công", max: 5 },
    { name: "Chu Tước Chiến", attr: "Phản đòn", max: 4 },
    { name: "Bạch Hổ Chiến", attr: "Bỏ qua phòng thủ", max: 5 },
    { name: "Huyền Vũ Chiến", attr: "Giảm sát thương", max: 4 },
  ],
  mt = { 1: "攻击", 2: "防御", 5: "血量", 6: "体力", 7: "内力" },
  gt = {
    1: "攻击",
    2: "防御",
    3: "暴击",
    4: "闪避",
    5: "生命值上限",
    6: "体力值上限",
    7: "内力上限",
    8: "攻击速度",
    9: "移动速度",
  },
  dt = 100,
  Et = 5,
  Tt = 12,
  xt = new Intl.NumberFormat("vi-VN");
function Yt(D) {
  return xt.format(Math.floor(D));
}
function at(D) {
  return D === 1 || D === 2 || D === 6 || D === 7 || D === 8;
}
function Ut(D, E, F, K = 0) {
  return D.limitGrade > E
    ? !1
    : D.party > 0
      ? K > 0
        ? D.party === K
        : at(D.party) === (F !== 1)
      : !0;
}
function qt(D, E, F) {
  return D.flags & l ? Math.floor(F * D.salePrice * (E ? 0.5 : 1)) : 0;
}
function At(D) {
  let E = 0;
  for (let F of D.stars) F > 0 && E++;
  return E;
}
function $t(D, E) {
  let F = [],
    K = E ? At(E) + (E.star11 ? 1 : 0) : 0,
    L = E ? E.innate : 0;
  for (let M of rt) {
    let N = D[M.key];
    if (!(N > 0)) continue;
    let O = Math.trunc(N * K * 0.291),
      R = Math.ceil((N * L) / 100);
    F.push({ key: M.key, label: M.label, base: N, strengthen: O, innate: R, total: N + O + R });
  }
  return F;
}
function St(D, E) {
  return D.map((F) => {
    let K = m[pt[F.type]];
    return K ? E(F.id) + "   " + K + "+" + Math.trunc(F.val) : E(F.id);
  });
}
function _t(D) {
  return (D >= 1 && D <= 12) || D === 14 || (D >= 21 && D <= 24);
}
var Nt = ["", "dugu_qinglong", "dugu_zhuque", "dugu_baihu", "dugu_xuanwu"];
function yt(D) {
  return /\(loại 7\)/i.test(D);
}
function Lt(D) {
  let E = [],
    F = [],
    K = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    L = 0,
    M = (N) => {
      if (N === "") return;
      let O = N.replace(/&nbsp;/g, "\x20")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
      E.push({ text: O, color: F.length > 0 ? F[F.length - 1] : null });
    };
  for (let N = K.exec(D); N !== null; N = K.exec(D)) {
    (M(D.slice(L, N.index)), (L = N.index + N[0].length));
    let O = N[2].toLowerCase();
    if (O === "br") M("\x0a");
    else {
      if (O === "font") {
        if (N[1] === "/") F.pop();
        else {
          let R = /color\s*=\s*["']?\s*(#[0-9a-fA-F]{6})/i.exec(N[3]);
          F.push(R ? R[1].toLowerCase() : F.length > 0 ? F[F.length - 1] : null);
        }
      }
    }
  }
  return (M(D.slice(L)), E);
}
function Rt(D) {
  let E = new Date(D),
    F = (K) => String(K).padStart(2, "0");
  return (
    F(E.getHours()) +
    ":" +
    F(E.getMinutes()) +
    ":" +
    F(E.getSeconds()) +
    " - " +
    F(E.getDate()) +
    "/" +
    F(E.getMonth() + 1) +
    "/" +
    E.getFullYear()
  );
}
var r = Object.freeze({
    WHITE: "#ffffff",
    RED: "#ff0000",
    GREEN: "#00ff00",
    FULL: "#08ff19",
    HEAD: "#FF9A18",
    STAR: "#FF9A16",
    INNATE: "#ff9a16",
    HAMMER: "#ff9912",
    STRENGTHEN: "#3df0f7",
    BIND: "#8ea8d8",
    WORN: "#828282",
    YELLOW: "#ffff00",
    GREEN_STRONG: "#00c957",
    HOLES_NONE: "#00ffff",
    ENGRAVER: "#87ceeb",
  }),
  et = [
    "",
    "武器",
    "骑战武器",
    "衣服",
    "护手",
    "护腰",
    "靴子",
    "头饰",
    "项链",
    "戒指",
    "手镯",
    "腰坠",
    "披风",
    "特殊",
    "神器",
    "玉佩",
    "玉佩",
    "游龙之刃",
    "轩辕剑",
    "弓",
    "",
    "鞍具",
    "缰绳",
    "蹬具",
    "蹄铁",
  ];
function Dt(D) {
  let E = "";
  return (
    D >= 0 && D < et.length
      ? (E = et[D])
      : D === 50
        ? (E = "徽章")
        : D >= 51 && D <= 60
          ? (E = "神器")
          : D === 61 || (D >= 65 && D <= 99)
            ? (E = "勋章")
            : D >= 2500 && D <= 2504
              ? (E = "战旗")
              : D === 2703 && (E = "神印"),
    (E && m[E]) || ""
  );
}
var It = ["无", "少林派", "全真教", "古墓派", "桃花岛", "白驼山", "明教"],
  ot = {
    attack: "攻击",
    defence: "防御",
    crit: "暴击",
    dodge: "闪避",
    hp: "生命值上限",
    sp: "体力值上限",
    mp: "内力上限",
  },
  Mt = {
    1: "增加攻击力",
    2: "增加防御力",
    3: "增加暴击",
    4: "增加闪避",
    5: "增加攻击速度",
    6: "增加移动速度",
    7: "增加生命上限值",
    8: "增加内力上限值",
    9: "增加体力上限值",
    10: "增加潜能点个数",
    11: "增加等级",
    12: "增加经验",
    13: "增加坐骑经验",
    14: "增加真气储量",
    15: "增加战场声望",
    16: "恢复生命值",
    17: "恢复内力值",
    18: "恢复体力值",
    19: "恢复坐骑活力",
    20: "解除全部负面状态",
    21: "双倍经验获得",
    22: "双倍真气储量获得",
    23: "双倍坐骑经验获得",
  },
  u = (D) => (D === "天生" ? bt : m["ItemTipData#" + D]),
  bt = "Thiên Sinh";
function y(D, E) {
  return String(D).replace("$0", () => String(E));
}
function Ht(D, E, F = "") {
  let K = Mt[D];
  return K ? m[K] + "       " + (E >= 0 ? String(E) : -E + "%") : F;
}
function Vt(a0, a1, a2) {
  let a3 = !!a1 && a1.durMax === void 0,
    a4 = a1 ? (a3 && !(a1.quality > 1) ? a0.quality || 1 : a1.quality) : 1,
    a5 = a3 ? (a1.typeTip ?? -1) : null,
    a6 = a3 && a5 !== 0 ? a0.presetStars || [] : [],
    a7 = a5 === 1 ? a6 : a1 ? a1.stars : [],
    a8 = a5 === 1 ? a0.presetOpts || [] : a1 ? a1.opts : [],
    a9 = a5 === -1 ? a0.presetHidden || [] : (a1 && a1.hidden) || [],
    aa = [],
    ab = (ag, ah = r.WHITE, ai = "") => {
      let aj = { text: ag, tone: ai, color: ah };
      return (aa.push(aj), aj);
    },
    ac = a0.kind === n,
    ad = at(a0.party);
  ac &&
    (ab(u("佩戴部位") + "   " + Dt(a0.position)),
    a0.grade !== void 0 && ab(y(u("装备阶数"), a0.grade)));
  let ae = a2.level < a0.limitGrade;
  if (
    (ab(y(u("使用等级"), a0.limitGrade) + "\x20" + m["级"], ae ? r.RED : r.WHITE, ae ? "bad" : ""),
    ac || a0.kind === Et)
  ) {
    let ag = a2.party > 0 ? a2.party === a0.party : ad === (a2.sex !== 1),
      ah = a0.party > 0 && !ag;
    ab(y(u("门派限制"), m[It[a0.party]] || ""), ah ? r.RED : r.WHITE, ah ? "bad" : "");
  }
  if ((aa.push({ text: "", tone: "desc", rule: !0 }), ac && a1)) {
    let ai = a0.durability > 0 ? (a3 ? a0.durability : a1.durMax) : 0;
    if (!(ai > 0)) ab(u("耐久度1"), r.FULL, "full");
    else {
      let aq = a3 ? ai : a1.dur,
        ar = aq / ai <= 0.1;
      ab(
        u("耐久度2") + "   " + aq + "/" + ai,
        aq === ai ? r.FULL : ar ? r.RED : r.WHITE,
        aq === ai ? "full" : ar ? "bad" : "stat",
      );
    }
    Number.isInteger(a1.holes) &&
      a1.holes >= 0 &&
      ab(
        m["已打孔数："] + a1.holes,
        a1.holes === 0 ? r.HOLES_NONE : r.FULL,
        a1.holes === 0 ? "stat" : "full",
      );
    let aj = a7.length,
      ak = aj > 0 && a7.every((as) => as > 0),
      al = aj === 0 ? r.WHITE : r.STAR;
    if (ak && aj === 10) {
      let as = ab(y(u("强化等级1"), aj), al, "star");
      ((as.diamond = !0),
        a1.star11 &&
          ((as.parts = [
            { text: as.text, color: al },
            { text: m["千锤百炼额外加一星"], color: r.HAMMER },
          ]),
          (as.text += "\x20\x20" + m["千锤百炼额外加一星"])));
    } else
      a0.position !== 13 &&
        a0.position !== 18 &&
        (ab(y(u("强化等级2"), aj), al, "star").diamond = !1);
    aj > 0 && aa.push({ text: "", tone: "stars", stars: a7.slice(), star11: !!a1.star11 });
    let am = $t(a0, a3 ? { stars: a6, innate: 0 } : a1);
    if (am.length > 0 || a0.attackSpeed > 0 || a0.moveSpeed > 0) {
      let au = ab(u("基本属性"), r.HEAD, "head");
      for (let av of am) {
        let aw = [{ text: "\x20\x20" + m[ot[av.key]] + "  +" + av.base, color: r.WHITE }];
        if (av.innate > 0) {
          aw.push({ text: "\x20\x20" + u("天生") + "  +" + av.innate, color: r.INNATE });
          let ax = (av.innate / av.base) * 100;
          ax === 100
            ? (au.text += "(" + u("满天生") + ")")
            : (ax > 0 && ax < 1 && (ax = 1),
              (au.text += "(" + u("天生") + Math.floor(ax) + "% +" + av.innate + ")"));
        }
        (av.strengthen > 0 &&
          aw.push({ text: "\x20\x20" + u("强化") + av.strengthen, color: r.STRENGTHEN }),
          aa.push({ text: aw.map((ay) => ay.text).join(""), tone: "stat", parts: aw }));
      }
      (a0.attackSpeed > 0 &&
        ab("\x20\x20" + m["攻击速度"] + "  +" + a0.attackSpeed, r.WHITE, "stat"),
        a0.moveSpeed > 0 && ab("\x20\x20" + m["移动速度"] + "  +" + a0.moveSpeed, r.WHITE, "stat"));
    }
    let an = a8
      .map((ay) => ({ opt: ay, row: rt.find((az) => az.attr === ay.type) }))
      .filter((ay) => ay.row);
    if (an.length > 0) {
      let ay = a1.hammer > 0 ? a1.hammer : 0,
        az = ab(u("附加属性") + (ay > 0 ? y(u("千锤百炼额外追加"), ay) : ""), r.HEAD, "head"),
        aA = !0;
      for (let { opt: aB, row: aC } of an) {
        let aD = a0.optMax[aC.optIndex],
          aE = !a3 && aD > 0 && aB.val >= aD;
        aA = aA && aE;
        let aF = I[a4] || I[1],
          aG = [
            { text: "\x20\x20" + m[ot[aC.key]] + "  +" + aB.val, color: aF },
            { text: "    ", color: aF },
          ],
          aH =
            ay > 0 && aB.val > 0
              ? Math.ceil((aB.val * (a1.hammerMult || 5) * ay) / (a1.hammerMax || 100))
              : 0;
        (aH > 0 &&
          ((aG[1].text = "\x20\x20"),
          aG.push({ text: "" + m["追+"] + aH, color: r.YELLOW }, { text: "\x20\x20", color: aF })),
          aG.push({ text: aE ? nt(u) : "   " + u("最大可提升至") + aD, color: r.GREEN_STRONG }),
          aa.push({
            text: aG.map((aI) => aI.text).join(""),
            tone: "option",
            parts: aG,
            tight: !0,
          }));
      }
      aA && (az.text += "(" + m["满附加"] + ")");
    }
    a1.orange &&
      a1.orange.val > 0 &&
      (ab(m["传说属性"], r.HEAD, "head"),
      ab(
        "\x20\x20" + (m[mt[a1.orange.type]] || "") + "  +" + Math.floor(a1.orange.val),
        I[5],
        "option",
      ));
    let ao = a1.cvType > 0 ? ht[a1.cvType] : null;
    if (ao && a1.cvVal > 0) {
      let aI = String(a2.owner || "").replace(/^\[[^\]]*\]/, ""),
        aJ = ab(u("图腾属性") + (aI ? "\x20" : ""), r.HEAD, "gem");
      (aI &&
        ((aJ.parts = [
          { text: aJ.text, color: r.HEAD },
          { text: "(" + aI + u("纹刻") + ")", color: r.ENGRAVER },
        ]),
        (aJ.text += aJ.parts[1].text)),
        ab(
          "\x20\x20" +
            ao.name +
            "\x20" +
            ao.attr +
            a1.cvVal +
            "%" +
            (a1.cvVal >= ao.max ? nt(u) : "\x20(" + u("最大") + ao.max + "%)"),
          r.YELLOW,
          "totem",
        ),
        aa.push({
          text: "",
          tone: "zhanwen",
          zhanwen: Nt[a1.cvType],
          pct: Math.min(1, a1.cvVal / ao.max),
        }));
    }
    let ap = a1.gems || [];
    if ((a1.chienhon === !0 && ab("  Đã khảm Chiến Hồn", r.HEAD, "gem"), _t(a0.position))) {
      if (ap.length > 0) {
        let aK = tt.nameOf || a2.nameOf || ((aO) => "Bảo thạch " + aO),
          aL = tt.iconOf || a2.iconOf,
          aM = ab(u("镶嵌属性") + (a1.gemTop ? "(" + m["满镶嵌"] + ")" : ""), r.HEAD, "gem");
        ((aM.goldDiamond = !0),
          (aM.goldOn = !!a1.gemTop),
          St(ap, aK).forEach((aO, aP) => {
            let aQ = ab("           " + aO, r.HEAD, "gem");
            aQ.gemIcon = aL ? aL(ap[aP].id) : 0;
          }));
        let aN = ap.filter((aO) => yt(aK(aO.id))).length;
        aN > 0 && ab("  Tổng đá khảm: sinh lực +" + aN * dt, r.HEAD, "gem");
      }
      aa.push({ text: "", tone: "gap", gap: !0 });
    }
    if (a9.length > 0) {
      ab(m["隐藏属性"], r.HEAD, "head");
      for (let aO of a9) {
        let aP =
          "\x20\x20" +
          (m[gt[aO.type]] || "") +
          "  +" +
          aO.val +
          "\x20\x20" +
          (aO.on ? "" : m["(未激活)"]);
        ab(aP, aO.on ? r.FULL : r.WORN, aO.on ? "full" : "dim");
      }
    }
  } else
    a0.kind === o &&
      (ab("            " + u("使用效果")), ab(Ht(a0.drugType, a0.drugValue), r.WHITE, "stat"));
  for (let aQ of ut)
    aQ(a0, a1, a2, (aR, aS = "", aT = {}) => aa.push({ text: aR, tone: aS, ...aT }));
  if (a1 && a1.bind != null) {
    if (a2.shopOpen) {
      let aR = a1.count === 0 ? 1 : a1.count;
      ab(
        "            " +
          u("出售总价") +
          "    " +
          (a1.bind ? Math.floor(a0.salePrice * aR * 0.5) : a0.salePrice * aR),
        r.GREEN,
        "price",
      );
    }
    ab("                    [" + (a1.bind ? u("已绑定") : u("未绑定")) + "]", r.BIND, "bind");
  }
  a1 &&
    a1.expire > (a2.now ?? Date.now()) &&
    ab(u("过期失效时间") + "：" + Rt(a1.expire), r.RED, "bad");
  let af = a0.kind === Tt;
  return (
    a1 && af && a1.expire > (a2.now ?? Date.now())
      ? ab("Mở ra thú cưỡi có hạn tới lúc trên")
      : a1 && !(a1.expire > 0) && a1.hours > 0 && ab(A(a1.hours, af), r.RED, "bad"),
    {
      name: a0.name,
      nameColor: I[a4] || I[1],
      worn: a2.where === "body",
      icon: a0.icon,
      iconBig: a0.iconBig,
      expired: c(a1, a2.now ?? Date.now()),
      stars: a7,
      lines: aa,
      foot: [],
      desc: a2.desc ? Lt(a2.desc) : null,
      descPending: a2.desc === null,
    }
  );
}
function nt(D) {
  return "【" + D("梦幻满值").replace(/^\s*\[(.*)\]\s*$/, "$1") + "】";
}
function Jt(D) {
  let E = t("div", "it-slot " + D),
    F = t("div", "it-icon"),
    K = t("span", "it-count"),
    L = t("div", "it-cd"),
    M = t("div", "it-light");
  return (
    E.appendChild(F),
    E.appendChild(M),
    E.appendChild(K),
    E.appendChild(t("div", "it-redmask")),
    E.appendChild(t("div", "it-mark")),
    E.appendChild(L),
    { root: E, icon: F, light: M, count: K, cd: L, cdAnim: null, slot: 0 }
  );
}
function te(D, E, F, K = {}) {
  let L = D.root,
    M = !!E;
  L.classList.toggle("it-filled", M);
  let N = M && F ? F.quality : 0;
  for (let U = 2; U <= 6; U++) L.classList.toggle("it-q" + U, N === U);
  C(D.light, N);
  let O = K.mark !== !1,
    R = O && M && !!K.unfit;
  (L.classList.toggle("it-unfit", R),
    L.classList.toggle("it-bound", !!(O && M && F && F.bind && !R)),
    L.classList.toggle(
      "it-broken",
      !!((K.broken ?? O) && M && F && E.kind === n && F.durMax > 0 && F.dur <= 0),
    ),
    L.classList.toggle("it-expired", M && c(F)),
    (L.draggable = M && !!F),
    x(D.icon, M ? s(E.icon) : ""),
    (D.count.textContent = M && F && F.count > 1 ? String(F.count) : ""));
  let S = (M && K.cooldownLeft) || 0;
  if (
    (D.cdAnim && (D.cdAnim.cancel(), (D.cdAnim = null)), S > 0 && typeof D.cd.animate == "function")
  ) {
    let W = Math.max(K.cooldownTotal || S, S);
    D.cdAnim = D.cd.animate(Ct((1 - S / W) * 360), { duration: S, easing: "linear" });
  }
}
var kt = 10;
function ee(D, E) {
  let F = E && Array.isArray(E.stars) ? E.stars : [],
    K = D.lv;
  if (!K) {
    if (F.length === 0) return;
    let N = t("div", "it-lv"),
      O = t("span", "it-lv-num");
    (N.appendChild(O), D.root.insertBefore(N, D.cd), (K = D.lv = { box: N, num: O }));
  }
  let L = E && E.star11 ? 1 : 0;
  for (let R of F) R > 0 && L++;
  let M = L >= kt;
  (K.box.classList.toggle("hidden", F.length === 0),
    K.box.classList.toggle("is-full", M),
    K.box.classList.toggle("is-top", M && !!(E && E.gemTop)),
    (K.num.textContent = M || F.length === 0 ? "" : String(F.length)));
}
var Ot = 6;
function lt(D) {
  let E = Math.min(Math.max(D, 0), 360),
    F = Math.tan((E * Math.PI) / 180),
    K,
    L;
  E < 45 || E >= 315
    ? ((K = 50 + 50 * F), (L = 0))
    : E < 135
      ? ((K = 100), (L = 50 - 50 / F))
      : E < 225
        ? ((K = 50 - 50 * F), (L = 100))
        : ((K = 0), (L = 50 + 50 / F));
  let M = ct(K) + "%\x20" + ct(L) + "%",
    N = (O, R, S) => (E < O ? R + "%\x20" + S + "%" : M);
  return (
    "polygon(50% 50%, " +
    M +
    ",\x20" +
    N(45, 100, 0) +
    ",\x20" +
    N(135, 100, 100) +
    ",\x20" +
    N(225, 0, 100) +
    ",\x20" +
    N(315, 0, 0) +
    ", 50% 0%)"
  );
}
function ct(D) {
  return Math.round(D * 100) / 100;
}
function Ct(D) {
  let E = Math.min(Math.max(D, 0), 359),
    F = [];
  for (let K = E; K < 360; K += Ot) F.push({ clipPath: lt(K), offset: (K - E) / (360 - E) });
  return (F.push({ clipPath: lt(360), offset: 1 }), F);
}
export {
  I as a,
  Wt as b,
  Kt as c,
  ut as d,
  tt as e,
  Yt as f,
  Ut as g,
  qt as h,
  St as i,
  Vt as j,
  Jt as k,
  te as l,
  ee as m,
  Ct as n,
};
