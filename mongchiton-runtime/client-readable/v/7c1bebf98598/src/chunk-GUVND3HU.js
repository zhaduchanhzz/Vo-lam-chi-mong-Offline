import { a as e } from "./chunk-XG4P5EDJ.js";
import { a as f } from "./chunk-ZSJPWQZ5.js";
import {
  a as h,
  b as i,
  e as l,
  f as n,
  h as o,
  i as r,
  j as s,
  k as t,
  m as u,
  n as x,
  o as a0,
  s as a1,
  u as a2,
  w as a3,
} from "./chunk-PTNL3QRW.js";
import { a as a4, b as a5 } from "./chunk-XMENDNK5.js";
import { c as a6 } from "./chunk-LTSCT4IL.js";
import { g as a7, k as a8, l as a9 } from "./chunk-JDZN5XQZ.js";
import { a as aa, b as ab } from "./chunk-465FAI4E.js";
import { V as ac } from "./chunk-MBGQJ7I7.js";
import { l as ad, p as af, t as ag, v as ah } from "./chunk-ZJQM76WU.js";
var Qt = 351,
  Zt = 352,
  Jt = 353,
  te = 354,
  ee = 355,
  se = 357,
  oe = 360,
  ie = 361,
  ne = 362,
  ae = 363,
  re = 0,
  le = 1,
  he = 2,
  de = 1340,
  ce = 1341,
  pe = 1342,
  ue = 1343,
  fe = 1344,
  xe = 1347,
  me = 1346,
  _e = 1345,
  ge = 1350,
  Te = 1351,
  Ee = 1352,
  be = 1354,
  Se = 1353,
  we = 0,
  Me = 1;
function Le(ai) {
  return { kind: ai.u8(), slots: ai.u8(), itemId: ai.i32(), need: ai.u16() };
}
var Ne = -1,
  dt = 1,
  ct = 2,
  pt = 3,
  ut = 4,
  ft = 5,
  xt = 6,
  mt = 7,
  _t = 9,
  M = 0,
  O = 1,
  A = 2,
  Oe = Object.freeze({
    Aptitude: 1007,
    Bone: 1008,
    AdvanceCharm: 1009,
    Lucky: 1011,
    GodBone: 1220,
    SpiritPill: 1230,
    DragonPill: 2022,
    Premium: 9298,
  }),
  Ae = 10000;
function gt(ai) {
  let aj = ai.u8(),
    ak = [];
  for (let al = ai.u8(); al > 0 && !ai.bad; al--)
    ak.push({
      id: ai.i32(),
      horseId: ai.i32(),
      name: ai.str(),
      avatar: ai.i32(),
      icon: ai.i32(),
      quality: ai.u8(),
      grade: ai.u16(),
      useLevel: ai.u16(),
      speed: ai.i16(),
      attack: ai.i32(),
      defence: ai.i32(),
      crit: ai.i32(),
      dodge: ai.i32(),
      hp: ai.i32(),
      canRelease: ai.u8() === 1,
      end: ai.f64(),
      bank: ai.f64(),
    });
  return { maxSlot: aj, mounts: ak };
}
function Ce(ai) {
  let aj = ai.i32(),
    ak = ai.i32(),
    al = gt(ai),
    am = null,
    an = [],
    ao = null;
  return (
    ai.u8() === 1 && ((am = Tt(ai)), (an = R(ai)), ai.left > 0 && (ao = vt(ai, am && am.id))),
    { ride: aj, fight: ak, maxSlot: al.maxSlot, mounts: al.mounts, info: am, gear: an, more: ao }
  );
}
function Tt(ai) {
  let aj = {
    id: ai.i32(),
    horseId: ai.i32(),
    name: ai.str(),
    avatar: ai.i32(),
    icon: ai.i32(),
    status: ai.u8(),
    ...tt(ai),
  };
  return ((aj.canRelease = ai.u8() === 1), ai.bad ? null : aj);
}
function tt(ai) {
  let aj = {
    quality: ai.u8(),
    grade: ai.u16(),
    savvy: ai.i32(),
    cost: ai.i32(),
    expNow: ai.f64(),
    expMax: ai.f64(),
    fightNow: ai.i32(),
    fightMax: ai.i32(),
    pots: [],
    skills: [],
    adds: [],
    dreams: [],
    dream: 0,
    dreamSavvy: 0,
    dreamSkill: 0,
    dreamPot: 0,
    dreamPills: 0,
    canRelease: !1,
    superType: 0,
    supers: [],
  };
  for (let ak = 0; ak < 4; ak++) aj.pots.push({ now: ai.i32(), max: ai.i32(), extra: ai.i32() });
  for (let al = ai.u8(); al > 0 && !ai.bad; al--) aj.skills.push(ai.i32());
  for (let am = 0; am < 9; am++) aj.adds.push(ai.f64());
  for (let an = 0; an < 9; an++) aj.dreams.push(ai.f64());
  ((aj.dream = ai.i32()),
    (aj.dreamSavvy = ai.i32()),
    (aj.dreamSkill = ai.i32()),
    (aj.dreamPot = ai.i32()),
    (aj.dreamPills = ai.i32()),
    (aj.superType = ai.u8()),
    (aj.supers = []));
  for (let ao = 0; aj.superType > 0 && ao < 9; ao++) aj.supers.push(ai.f64());
  return aj;
}
function ve(ai) {
  let aj = { id: ai.i32(), tab: ai.u8(), ok: ai.u8() === 1, text: "" };
  if (!aj.ok) return ((aj.text = ai.str()), ai.bad ? null : aj);
  if (aj.tab === _t)
    return (
      Object.assign(aj, {
        percent: ai.u8(),
        need: ai.i32(),
        rate: ai.i32(),
        add: ai.u8(),
        made: ai.i32(),
        canCraft: ai.u8() === 1,
      }),
      ai.bad ? null : aj
    );
  switch (((aj.material = ai.i32()), (aj.count = ai.i16()), aj.tab)) {
    case mt:
      Object.assign(aj, {
        nextId: ai.i32(),
        nextName: ai.str(),
        nextAvatar: ai.i32(),
        nextLevel: ai.u16(),
        lucky: ai.i16(),
        luckMax: ai.i16(),
      });
      break;
    case dt:
      ((aj.nextQuality = ai.u8()), (aj.ranges = []));
      for (let ak = 0; ak < 4; ak++) aj.ranges.push([ai.i32(), ai.i32()]);
      break;
    case ct:
      aj.savvyMax = ai.i32();
      break;
    case pt:
    case ut:
      aj.top = ai.f64();
      break;
    case ft:
      (ai.f64(), (aj.top = ai.f64()));
      break;
    case xt:
      ((aj.topHp = ai.f64()), (aj.topMp = ai.f64()), ai.f64());
      break;
    default:
      return null;
  }
  return ((aj.copper = ai.i32()), (aj.rate = ai.i16()), ai.bad ? null : aj);
}
var ye = 1760,
  Be = 1761,
  Re = 1762,
  Ie = 1763,
  qe = 1764,
  $e = 1765,
  Ue = 1770,
  ze = 1771,
  De = 1772,
  ke = 1773,
  Pe = 1774,
  Et = 1,
  bt = 2,
  St = 3,
  wt = 1,
  Mt = 2,
  Lt = 3,
  Nt = 4,
  C = 21,
  v = 22,
  y = 23,
  B = 24,
  et = 21,
  st = 31,
  Ge = Object.freeze({ Skill: 1218, Pot: 1224, Dream: 9120 });
function R(ai) {
  let aj = [];
  for (let ak = ai.u8(); ak > 0 && !ai.bad; ak--) aj.push(a6(ai));
  return aj;
}
function He(ai) {
  let aj = {
    kind: ai.u8(),
    id: ai.i32(),
    horseId: ai.i32(),
    name: ai.str(),
    avatar: ai.i32(),
    status: ai.u8(),
    quality: ai.u8(),
    grade: ai.u16(),
    dream: ai.i32(),
    dreamSavvy: ai.i32(),
    dreamSkill: ai.i32(),
    dreamPot: ai.i32(),
    dreamPills: ai.i32(),
    gear: R(ai),
    skills: [],
    pots: {},
    dreamNow: [],
    dreamNext: [],
  };
  if (aj.kind === Et) {
    for (let ak = ai.u8(); ak > 0 && !ai.bad; ak--) aj.skills.push(ai.i32());
  } else {
    if (aj.kind === bt) {
      for (let al of [wt, Mt, Lt, Nt])
        aj.pots[al] = {
          now: ai.i32(),
          min: ai.i32(),
          max: ai.i32(),
          extra: ai.i32(),
          add: ai.i32(),
        };
    } else {
      if (aj.kind === St) {
        for (let an = 0; an < 9; an++) aj.dreamNow.push(ai.i32());
        let am = ai.i32() > 0;
        for (let ao = 0; ao < 9; ao++) aj.dreamNext.push(ai.i32());
        am || (aj.dreamNext = aj.dreamNow.slice());
      } else return null;
    }
  }
  return ai.bad ? null : aj;
}
var Ve = 2500,
  We = 2510,
  Fe = 2511,
  Ke = 0,
  Xe = 1,
  J = 2,
  Ot = 1,
  ot = 2,
  At = 4;
function Ct(ai) {
  let aj = ai.u8();
  return { flags: aj, god: (aj & ot) !== 0, godAtk: ai.f64(), godDef: ai.f64(), godHp: ai.f64() };
}
function it(ai) {
  let aj = [];
  for (let ak = ai.u8(); ak > 0 && !ai.bad; ak--) aj.push(ai.u8());
  return aj;
}
function vt(ai, aj) {
  let ak = aj === void 0 ? ai.i32() : aj,
    al = ai.u8(),
    am = ai.i16(),
    an = {
      id: ak,
      flags: al,
      god: (al & ot) !== 0,
      used: (al & Ot) !== 0,
      tradable: (al & At) !== 0,
      bless: am,
      godAtk: ai.f64(),
      godDef: ai.f64(),
      godHp: ai.f64(),
      inlay: it(ai),
    };
  return ai.bad ? null : an;
}
function Ye(ai) {
  let aj = ai.u8(),
    ak = ai.i32();
  if (ai.u8() !== 1) {
    if (aj === J) {
      let au = ai.u8() === 1;
      return ai.bad ? null : { where: aj, role: ak, mount: null, online: au };
    }
    return ai.bad ? null : { where: aj, role: ak, mount: null, online: !0 };
  }
  let al = { id: ai.i32(), horseId: ai.i32(), name: ai.str(), avatar: ai.i32(), icon: ai.i32() },
    am = tt(ai),
    an = Ct(ai),
    ao = R(ai),
    ap = it(ai),
    aq = aj === J ? ai.u8() === 1 : !0,
    ar = !ai.bad && ai.left >= 8 ? ai.f64() : 0;
  return ai.bad
    ? null
    : {
        where: aj,
        role: ak,
        mount: { ...al, ...am, ...an, gear: ao, inlay: ap, end: ar },
        online: aq,
      };
}
var je = 2520,
  Qe = 2530,
  Ze = 0,
  Je = 1,
  ts = 2,
  es = 3,
  ss = 4;
function os(ai) {
  let aj = { ride: ai.i32(), fight: ai.i32(), list: [], open: !1 };
  for (let ak = ai.u8(); ak > 0 && !ai.bad; ak--)
    aj.list.push({
      id: ai.i32(),
      mount: ai.i32(),
      name: ai.str(),
      avatar: ai.i32(),
      quality: ai.u8(),
      end: ai.f64(),
      atk: ai.i32(),
      def: ai.i32(),
      dodge: ai.i32(),
      crit: ai.i32(),
    });
  return ((aj.open = ai.u8() === 1), ai.bad ? null : aj);
}
var is = 1790,
  ns = 1791,
  as = 1795,
  rs = 1796,
  ls = 35;
function hs(ai) {
  let aj = { id: ai.i32(), type: ai.u8(), items: [], dream: 0 };
  for (let ak = 0; ak < 4; ak++) aj.items.push({ item: ai.i32(), need: ai.i32() });
  return ((aj.dream = ai.u8()), ai.bad ? null : aj);
}
var nt = Object.freeze({
    base: { [C]: [0, 0], [v]: [0, 46], [y]: [186, 0], [B]: [186, 46] },
    extra: {},
  }),
  xs = Object.freeze({
    base: { [C]: [0, 2], [v]: [0, 47], [y]: [186, 2], [B]: [186, 47] },
    extra: { 25: [94, 45], 26: [47, 45], 27: [140, 45], 28: [47, 5], 29: [140, 5] },
  }),
  yt = 10;
function Bt(ai) {
  return ai >= et && ai <= st;
}
var L = class {
    constructor(ai) {
      ((this.opts = ai),
        (this.root = aa("div", "zq-gear")),
        (this.views = new Map()),
        (this.worn = new Map()),
        (this.badges = new Map()),
        (this.inlay = new Set()));
      for (let aj of Object.keys(ai.layout.base)) this.addView(Number(aj), ai.layout.base[aj]);
      (ai.onUnequip || ai.onEquip) && (this.root.classList.add("is-live"), this.bindZone());
    }
    ["addView"](ai, aj) {
      let ak = a8("zq-gear-slot");
      ((ak.slot = ai), n(ak.root, aj[0], aj[1]));
      let al = aa("div", "zq-gear-lv hidden"),
        am = aa("span", "zq-gear-lv-num");
      return (
        al.appendChild(am),
        ak.root.appendChild(al),
        this.badges.set(ai, { box: al, num: am }),
        this.bindTip(ak),
        this.root.appendChild(ak.root),
        this.views.set(ai, ak),
        ak
      );
    }
    ["bindTip"](ai) {
      let aj = ai.root;
      (aj.addEventListener("pointerenter", (ak) => {
        let al = this.opts.items(),
          am = this.worn.get(ai.slot);
        al &&
          am &&
          (ak.pointerType !== "touch" || !this.live()) &&
          al.tooltip.show(
            am.id,
            () => al.describe(this.worn.get(ai.slot) || am, "other"),
            ak.clientX,
            ak.clientY,
            { anchor: aj },
          );
      }),
        aj.addEventListener("contextmenu", (ak) => {
          let al = this.opts.items(),
            am = this.worn.get(ai.slot);
          al &&
            am &&
            ak.pointerType === "touch" &&
            (ak.preventDefault(),
            al.tooltip.show(
              am.id,
              () => al.describe(this.worn.get(ai.slot) || am, "other"),
              ak.clientX,
              ak.clientY,
              { anchor: aj },
            ));
        }),
        aj.addEventListener("pointermove", (ak) => {
          let al = this.opts.items();
          al && al.tooltip.move(ak.clientX, ak.clientY);
        }),
        aj.addEventListener("pointerleave", () => this.hideTip()),
        aj.addEventListener("dragstart", (ak) => ak.preventDefault()));
    }
    ["live"]() {
      return !!(this.opts.onUnequip || this.opts.onEquip);
    }
    ["hideTip"]() {
      let ai = this.opts.items();
      ai && ai.tooltip.hide();
    }
    ["bindZone"]() {
      let ai = this.root;
      (ai.addEventListener("dragover", (aj) => {
        let ak = this.opts.items();
        ak && ak.drag && ak.drag.from !== 0 && aj.preventDefault();
      }),
        ai.addEventListener("drop", (aj) => {
          aj.preventDefault();
          let ak = this.opts.items(),
            al = ak && ak.drag ? ak.drag.from : 0;
          al !== 0 && ((ak.drag.from = 0), this.opts.onEquip && this.opts.onEquip(al));
        }),
        ai.addEventListener("click", (aj) => {
          let ak = this.opts.items(),
            al = this.slotOf(aj.target);
          if (al !== 0 && this.worn.has(al)) {
            (this.hideTip(), this.opts.onUnequip && this.opts.onUnequip(al));
            return;
          }
          let am = ak && typeof ak.moving == "function" ? ak.moving() : 0;
          am !== 0 && (ak.endMove(), this.opts.onEquip && this.opts.onEquip(am));
        }));
    }
    ["slotOf"](ai) {
      for (let aj = ai; aj && aj !== this.root; aj = aj.parentNode)
        for (let [ak, al] of this.views) if (al.root === aj) return ak;
      return 0;
    }
    ["set"](ai) {
      let aj = this.opts.layout;
      (this.worn.clear(), this.inlay.clear());
      for (let am of ai || []) Bt(am.slot) && this.worn.set(am.slot, am);
      for (let [an, ao] of [...this.views])
        !(an in aj.base) &&
          !this.worn.has(an) &&
          (ao.root.remove(), this.views.delete(an), this.badges.delete(an));
      for (let ap of this.worn.keys())
        this.views.has(ap) || this.addView(ap, aj.extra[ap] || [0, 0]);
      let ak = this.opts.items(),
        al = ak ? ak.store : null;
      for (let [aq, ar] of this.views) {
        let au = this.worn.get(aq) || null,
          av = au && ak ? ak.def(au.id) : void 0;
        (a9(ar, av, av ? { count: 1, quality: au.quality, bind: !1 } : null, {
          unfit: !!(av && al && !a7(av, al.level, al.sex, al.party)),
        }),
          (ar.root.draggable = !1));
        let aw = this.badges.get(aq),
          ax = av && Array.isArray(au.stars) ? au.stars : [];
        aw.box.classList.toggle("hidden", ax.length === 0);
        let ay = ax.filter((az) => az > 0).length >= yt;
        (aw.box.classList.toggle("is-full", ay),
          aw.box.classList.toggle("is-top", ay && this.inlay.has(aq)),
          (aw.num.textContent = ay || ax.length === 0 ? "" : String(ax.length)));
      }
    }
    ["setInlay"](ai) {
      this.inlay = new Set(ai || []);
      for (let [aj, ak] of this.badges)
        ak.box.classList.toggle(
          "is-top",
          ak.box.classList.contains("is-full") && this.inlay.has(aj),
        );
    }
  },
  Rt = 2,
  at = new Map();
function rt(ai) {
  return It(ai).then((aj) => (aj ? aj[0] : null));
}
function It(ai) {
  let aj = at.get(ai);
  return (aj || ((aj = qt(ai).catch(() => null)), at.set(ai, aj)), aj);
}
async function qt(ai) {
  if (!(ai > 0) || typeof fetch != "function") return null;
  let aj = "mid" + ai,
    ak = "res/data/avatar/clothes/" + aj + ".tse",
    [al, am] = await Promise.all([af(ak), import("./tse-decode-RNBD37CC.js")]);
  if (!al.ok) return null;
  let { statuses: an } = await am.decodeTseBuffer(al.data),
    ao = an.find((av) => av.name === "stand"),
    ap = [];
  for (let av = 0; ao && ao.parts && av < ao.frameCount; av++) {
    let aw = ao.parts[Rt * ao.frameCount + av];
    aw && aw.w > 0 && aw.h > 0 && ap.push(aw);
  }
  if (!ap.length) return null;
  if (ad(ak)) {
    let ax = [];
    for (let ay of ap) {
      let az = await f(ao, ay);
      az &&
        ax.push({
          url: az,
          sheetW: ay.w,
          sheetH: ay.h,
          sx: 0,
          sy: 0,
          w: ay.w,
          h: ay.h,
          flip: !!ay.flip,
        });
    }
    return ax.length ? ax : null;
  }
  let aq = aj + ".stand",
    ar = await ah(ak, aq);
  if (!ar) return null;
  let au = ag(ak, aq, { version: ar.version });
  return ap.map((aA) => ({
    url: au,
    sheetW: ar.entry.w,
    sheetH: ar.entry.h,
    sx: aA.sx,
    sy: aA.sy,
    w: aA.w,
    h: aA.h,
    flip: !!aA.flip,
  }));
}
function I(ai, aj, ak) {
  let al = ai.style;
  if (!aj) {
    ((al.backgroundImage = ""), (al.width = "0"), (al.height = "0"));
    return;
  }
  let am = aj.h !== ak.boxH ? ak.boxH / aj.h : 1,
    an = aj.w > ak.boxW ? ak.boxW / aj.w : 1,
    ao = Math.min(am, an),
    ap = aj.w * ao,
    aq = aj.h * ao;
  ((al.width = Math.round(ap) + "px"),
    (al.height = Math.round(aq) + "px"),
    (al.left = Math.round(ak.cx - ap / 2) + "px"),
    (al.top = Math.round(ak.cy - aq / 2) + "px"),
    (al.backgroundImage = 'url("' + aj.url + "\x22)"),
    (al.backgroundRepeat = "no-repeat"),
    (al.backgroundSize = aj.sheetW * ao + "px " + aj.sheetH * ao + "px"),
    (al.backgroundPosition = -aj.sx * ao + "px " + -aj.sy * ao + "px"),
    (al.transform = aj.flip ? "scaleX(-1)" : ""));
}
var $t = 175,
  Ut = 174,
  zt = 222,
  Dt = 4,
  kt = ["", "#普通", "#优良", "#稀有", "#神级", "#传说"];
function Pt(ai, aj = Date.now()) {
  if (!ai || !(ai.end > 0)) return null;
  let ak = ai.end - aj;
  if (ak <= 0) return { expired: !0, text: "Đã hết hạn" };
  let al = Math.floor(ak / 3600000),
    am = new Date(ai.end),
    an = (ao) => String(ao).padStart(2, "0");
  return {
    expired: !1,
    text:
      "Còn " +
      Math.floor(al / 24) +
      " ngày " +
      (al % 24) +
      " giờ (hết hạn lúc " +
      an(am.getDate()) +
      "/" +
      an(am.getMonth() + 1) +
      "\x20" +
      an(am.getHours()) +
      ":" +
      an(am.getMinutes()) +
      ")",
  };
}
function Gt(ai, aj = Date.now()) {
  if (!ai || !(ai.end > 0)) return null;
  let ak = ai.end - aj;
  return ak <= 0
    ? { text: "[Hết hạn]", tone: "zq-tag-gone" }
    : ak >= 86400000
      ? { text: "[" + Math.round(ak / 86400000) + " ngày]", tone: "" }
      : ak >= 3600000
        ? { text: "[còn " + Math.min(Math.round(ak / 3600000), 23) + " giờ]", tone: "zq-tag-soon" }
        : {
            text: "[còn " + Math.min(Math.max(Math.round(ak / 60000), 1), 59) + " phút]",
            tone: "zq-tag-soon",
          };
}
function As(ai, aj = Date.now()) {
  if (!(ai > 0)) return null;
  if (ai <= aj) return { expired: !0, text: "Đã hết hạn" };
  let ak = new Date(ai),
    al = (am) => String(am).padStart(2, "0");
  return {
    expired: !1,
    text:
      "Thú cưỡi có hạn — hết hạn lúc " +
      al(ak.getDate()) +
      "/" +
      al(ak.getMonth() + 1) +
      "\x20" +
      al(ak.getHours()) +
      ":" +
      al(ak.getMinutes()),
  };
}
function Ht(ai, aj, ak) {
  let al = ai;
  for (; al.lastChild;) al = al.lastChild;
  if (al.nodeType !== 3 || !al.data.endsWith(aj)) return;
  let am = aa("span", ak),
    an = al.splitText(al.data.length - aj.length);
  (an.replaceWith(am), am.append(an));
}
function Vt(ai) {
  return l(kt[ai] || "");
}
function Wt(ai, aj = null) {
  let ak = ai ? ai.dream : 1,
    al = ai ? ai.dreamSavvy : 1,
    am = ai ? ai.dreamPot : 1,
    an = ai ? ai.dreamSkill : 1,
    ao = ai ? ai.dreamPills : 1;
  return (
    "<font color='" +
    h.GREEN +
    "\x27>" +
    l("#总梦幻度越高，则坐骑为您加成的额外附加属性就会越高，最大可翻倍加成") +
    "</font><br><font color='" +
    h.YELLOW +
    "\x27>" +
    l("#总梦幻度：") +
    ak +
    "%<br>　　" +
    l("#总梦幻度") +
    "=\x20" +
    l("#悟性梦幻度") +
    "+" +
    l("#四项潜力梦幻度") +
    "+" +
    l("#技能梦幻度") +
    "+" +
    l("#本坐骑使用梦幻丹颗数") +
    "*1%</font><br><font color='" +
    h.BLUE +
    "\x27>" +
    l("#坐骑悟性梦幻度：") +
    al +
    "%<br>　　 " +
    l("#当前悟性") +
    " / " +
    l("#悟性最大值") +
    "  / 10 * 100%</font><br><font color='" +
    h.BLUE +
    "\x27>" +
    l("#四项潜力梦幻度：") +
    am +
    "%<br>　　 " +
    l("#四项潜力当前值之和") +
    " / " +
    l("#四项潜力最大值之和") +
    "  / 3* 100%</font><br><font color='" +
    h.BLUE +
    "\x27>" +
    l("#坐骑技能梦幻度：") +
    an +
    "%<br>　　 " +
    l("#当前技能数量") +
    " / " +
    l("#最大技能数量") +
    "  / 10 *100%</font><br><font color='" +
    h.BLUE +
    "\x27>" +
    l("#梦幻丹追加比例：") +
    ao +
    "%<br>　　" +
    l("#本坐骑使用梦幻丹颗数：") +
    ao +
    "</font><br>" +
    Ft(aj)
  );
}
function Ft(ai) {
  let aj = !!(ai && ai.god),
    ak = aj ? h.GREEN : h.RED,
    al = (am) => String((aj && Number(am)) || 0);
  return (
    "<font color='" +
    ak +
    "\x27>" +
    l(aj ? "#梦幻神丹已激活" : "#梦幻神丹未激活") +
    "</font><br><font color='" +
    ak +
    "'>   " +
    l("#攻击:+") +
    al(ai && ai.godAtk) +
    "\x20" +
    l("#防御:+") +
    al(ai && ai.godDef) +
    "\x20" +
    l("#血量上限:+") +
    al(ai && ai.godHp) +
    "</font>"
  );
}
var lt = { cx: 286, cy: 63, boxW: 148, boxH: 84 },
  Kt = 20,
  Xt = { w: 105, h: 20, line: 20 },
  Yt = 10,
  ht = class extends e {
    constructor(ai, aj) {
      (super(ai, {
        className: "zq-ride-win",
        title: l("#我的坐骑"),
        skin: "panel",
        onClose: aj.onClose,
      }),
        (this.deps = aj),
        (this.mounts = []),
        (this.maxSlot = 0),
        (this.rideId = 0),
        (this.fightId = 0),
        (this.selected = 0),
        (this.info = null),
        (this.more = null),
        (this.avatarSeq = 0));
      let ak = aa("div", "zq-ride");
      ((this.ride = ak),
        ak.appendChild(x("ride-ui", 0, 0)),
        (this.avatar = aa("div", "zq-avatar")),
        ak.appendChild(this.avatar),
        (this.count = r("zq-white zq-noglow", 40, 6, l("#携带数量") + " 0/0")),
        (this.list = n(aa("div", "zq-list"), 5, 28, 142, 112)),
        (this.listBody = aa("div", "zq-list-body")),
        this.list.appendChild(this.listBody),
        ak.append(this.count, this.list),
        (this.scroll = new ac({
          parent: ak,
          viewport: this.list,
          content: this.listBody,
          x: 148,
          y: 28,
          height: 112,
        })),
        (this.intro = n(aa("div", "zq-intro"), 0, 144)),
        this.intro.append(
          x("ride-text-a", 28, 0),
          x("ride-text-b", 36, 103),
          u(r("zq-green zq-lead2", 10, 15, l("Ride#属性加成描述", [h.BLUE]), 138), 138, 180, 2),
        ),
        ak.appendChild(this.intro),
        (this.fightIntro = n(aa("div", "zq-intro hidden"), 0, 144)),
        this.fightIntro.append(
          x("ride-text-c", 36, 11),
          u(r("zq-green zq-lead2", 17, 30, l("Ride#主被动技能描述", [h.BLUE]), 124), 124, 154, 2),
        ),
        ak.appendChild(this.fightIntro));
      let al = l("Ride#增加生命增加内力增加体力增加攻击增加防御增加暴击增加闪避增加", [h.ORANGE]);
      ((this.labelLines = s(al)),
        (this.addLabels = u(r("zq-lead6", 15, 150, al), 80, 165, 6)),
        (this.addValues = u(r("zq-orange zq-lead6", 80, 150), 80, 165, 6)),
        (this.dreamValues = u(r("zq-green zq-lead6", 120, 150), 80, 165, 6)),
        aj.tip.attach(
          this.dreamValues,
          () => "<font color='" + h.WHITE + "\x27>" + l("Ride#绿色属性描述") + "</font>",
        ),
        (this.superValues = u(r("zq-red zq-lead6", 120, 150), 80, 165, 6)),
        (this.superValues.style.pointerEvents = "none"),
        ak.append(this.addLabels, this.addValues, this.dreamValues, this.superValues),
        this.wireAddTips());
      let am = [
        ["#名 称", 180, 130, "", ""],
        ["#等 级", 329, 130, "", "#坐骑的等级越高则将为您带来的属性加成也将越多"],
        ["#品 级", 180, 150, "quality", ""],
        ["#悟 性", 274, 150, "savvy", "#悟性值（1-100之间）越高，则坐骑升级时领悟新技能的几率越大"],
        ["#身 价", 329, 150, "", "#衡量坐骑优劣的综合评价值（与潜力值/悟性/技能数量有关）"],
      ];
      for (let [ap, aq, ar, au, av] of am) {
        let aw = r("zq-blue20", aq, ar, au ? "<u>" + l(ap) + "</u>" : l(ap));
        (au &&
          (aw.classList.add("zq-link"), aw.addEventListener("click", () => this.strengthen(au))),
          av && aj.tip.attach(aw, () => "<font color='" + h.WHITE + "\x27>" + l(av) + "</font>"),
          ak.appendChild(aw));
      }
      if (
        ((this.baseLeft = u(r("zq-white zq-lead5", 218, 130), 110, 92, 5)),
        (this.baseRight = u(r("zq-white zq-lead5", 368, 130), 90, 92, 5)),
        (this.savvy = r("zq-white", 302, 147)),
        ak.append(this.baseLeft, this.baseRight, this.savvy),
        (this.rideBtn = this.smallButton(
          l("#骑 乘"),
          180,
          174,
          "#骑上该坐骑（骑上之后将会得到该坐骑带来的属性加成）",
          () => {
            this.info && this.info.status === O
              ? aj.onBreak(this.selected)
              : aj.onRide(this.selected);
          },
        )),
        (this.feedBtn = this.smallButton(
          l("#驯 养"),
          235,
          174,
          "#通过训练可以让坐骑变得更加强大",
          () => aj.onFeed(),
        )),
        (this.showBtn = this.smallButton(
          l("#出 战"),
          290,
          174,
          "#令该坐骑出战（出战后的坐骑将会与您并肩战斗）",
          () => {
            aj.onFight(this.selected, !(this.info && this.info.status === A));
          },
        )),
        (this.releaseBtn = this.smallButton(
          l("#遣 散"),
          345,
          174,
          "#遣散后，该坐骑将会消失，空出一个槽位",
          () => aj.onRelease(this.selected),
        )),
        (this.timedLine = r("zq-white zq-timed", 180, 110)),
        (this.moveBtn = n(
          ab(
            "it-btn zq-abs zq-move-exp hidden",
            "Chuyển exp",
            "",
            () => aj.onMoveExp && aj.onMoveExp(this.selected),
          ),
          340,
          240,
        )),
        this.deps.tip.attach(
          this.moveBtn,
          () =>
            '<font color="' +
            h.WHITE +
            '">Chuyển exp con thú có hạn đã nhận sang một thú cưỡi thường</font>',
        ),
        ak.append(this.timedLine, this.moveBtn),
        (this.aohoaBtn = ab(
          "it-btn zq-abs zq-row-btn zq-aohoa-open hidden",
          "Ảo hoá",
          "",
          () => aj.onAohoa && aj.onAohoa(),
        )),
        aj.tip.attach(
          this.aohoaBtn,
          () => "<font color='" + h.WHITE + "'>Mở bảng ảo hoá thú cưỡi / thú chiến</font>",
        ),
        ak.appendChild(this.aohoaBtn),
        (this.rowBtns = [this.rideBtn, this.feedBtn, this.showBtn, this.releaseBtn, this.aohoaBtn]),
        (this.rowLabels = [
          [l("#骑 乘"), l("#收 回")],
          [l("#驯 养")],
          [l("#出 战"), l("#隐 藏")],
          [l("#遣 散")],
          ["Ảo hoá"],
        ]),
        aj.readOnly)
      ) {
        for (let ax of [this.rideBtn, this.feedBtn, this.showBtn, this.releaseBtn])
          ax.classList.add("hidden");
      }
      this.layoutRow();
      let an = r("zq-blue20 zq-lead4", 180, 206, l("#经　验") + "<br>" + l("#出战潜力"));
      (aj.tip.attach(
        an,
        () =>
          "<font color='" +
          h.WHITE +
          "\x27>" +
          l("#达到升级所需的经验时，坐骑将会自动提升等级") +
          "<br></font><font color='" +
          h.GREEN +
          "\x27>" +
          l("#在与主人共同打怪战斗的过程中将会获得经验") +
          "</font>",
      ),
        ak.appendChild(an),
        (this.expBar = this.addBar(238, 212)),
        (this.fightBar = this.addBar(238, 227)),
        ak.appendChild(x("ride-value-title", 180, 244)),
        (this.total = n(aa("div", "zq-total"), 270, 246)),
        ak.appendChild(this.total));
      let ao = [
        ["#攻击潜力", "attack", "#攻击潜力越高则每次坐骑升级后给主人带来的攻击加成也会越高"],
        ["#防御潜力", "defence", "#防御潜力越高则每次坐骑升级后给主人带来的防御加成也会越高"],
        ["#轻身潜力", "light", "#轻身潜力越高则每次坐骑升级后给主人带来的闪避，爆击加成也会越高"],
        [
          "#健体潜力",
          "health",
          "#健体潜力越高则每次坐骑升级后给主人带来的生命，内力，体力加成也会越高",
        ],
      ];
      ((this.potBars = []),
        ao.forEach(([ay, az, aA], aB) => {
          let aC = r("zq-green zq-link", 180, 258 + aB * 18, "<u>" + l(ay) + "</u>");
          (aC.addEventListener("click", () => this.strengthen(az)),
            aj.tip.attach(
              aC,
              () =>
                "<font color='" +
                h.WHITE +
                "\x27>" +
                l(aA) +
                "<br></font><font color='" +
                h.GREEN +
                "\x27>" +
                l("#（可通过驯养功能提升本项资质）") +
                "</font>",
            ),
            ak.appendChild(aC),
            this.potBars.push(this.addBar(238, 262 + aB * 15)));
        }),
        (this.dream = aa("div", "zq-dream")),
        (this.dreamFill = aa("div", "zq-dream-fill")),
        this.dream.appendChild(this.dreamFill),
        aj.tip.attach(this.dream, () => this.dreamTip()),
        ak.appendChild(this.dream),
        (this.skills = n(aa("div", "zq-skills"), 13, 325)),
        ak.appendChild(this.skills),
        (this.gear = new L({
          layout: nt,
          items: aj.items || (() => null),
          onUnequip: (ay) => {
            this.selected > 0 && aj.onUnequip && aj.onUnequip(this.selected, ay);
          },
          onEquip: (ay) => {
            this.selected > 0 && aj.onEquip && aj.onEquip(this.selected, ay);
          },
        })),
        ak.appendChild(n(this.gear.root, 175, 23)),
        this.body.appendChild(ak),
        this.setLeft("intro"),
        this.reset(),
        this.renderList());
    }
    ["setAohoa"](ai) {
      (this.aohoaBtn.classList.toggle("hidden", !ai || !!this.deps.readOnly), this.layoutRow());
    }
    ["layoutRow"]() {
      let ai = [];
      this.rowBtns.forEach((am, an) => {
        am.classList.contains("hidden") ||
          ai.push({
            b: am,
            w: Math.ceil(Math.max(...this.rowLabels[an].map((ao) => a4(ao, 12)))) + 2 * Dt,
          });
      });
      let aj = ai.reduce((am, an) => am + an.w, 0),
        ak = ai.length > 1 ? (zt - aj) / (ai.length - 1) : 0,
        al = $t;
      for (let am of ai) (n(am.b, Math.round(al), Ut, am.w), (al += am.w + ak));
    }
    ["smallButton"](ai, aj, ak, al, am) {
      let an = n(ab("it-btn zq-abs zq-row-btn", ai, "", am), aj, ak);
      return (
        this.deps.tip.attach(an, () => "<font color='" + h.WHITE + "\x27>" + l(al) + "</font>"),
        this.ride.appendChild(an),
        an
      );
    }
    ["addBar"](ai, aj) {
      let ak = new a0(146, 5);
      return (n(ak.root, ai, aj), this.ride.appendChild(ak.root), ak);
    }
    ["wireAddTips"]() {
      let ai = [
          "#与坐骑的健体潜力相关，潜力越高则加成越多",
          "#与坐骑的健体潜力相关，潜力越高则加成越多",
          "#与坐骑的健体潜力相关，潜力越高则加成越多",
          "#与坐骑的攻击潜力相关，潜力越高则加成越多",
          "#与坐骑的防御潜力相关，潜力越高则加成越多",
          "#与坐骑的轻身潜力相关，潜力越高则加成越多",
          "#与坐骑的轻身潜力相关，潜力越高则加成越多",
          "#坐骑品阶越高则增加攻击速度越多",
          "#坐骑品阶越高则增加移动速度越多",
        ],
        aj = (al) => {
          let am = this.addLabels.getBoundingClientRect();
          return Math.floor((al.clientY - am.top - 2) / 21);
        },
        ak = (al) => {
          let am = ai[aj(al)];
          am
            ? this.deps.tip.show(
                "<font color='" + h.WHITE + "\x27>" + l(am) + "</font>",
                al.clientX,
                al.clientY,
              )
            : this.deps.tip.hide();
        };
      (this.addLabels.addEventListener("pointermove", ak),
        this.addLabels.addEventListener("pointerleave", () => this.deps.tip.hide()));
    }
    ["strengthen"](ai) {
      this.selected > 0 && !this.deps.readOnly && !this.timed() && this.deps.onStrengthen(ai);
    }
    ["dreamTip"]() {
      return Wt(
        this.info,
        this.info && this.more && this.more.id === this.info.id ? this.more : null,
      );
    }
    ["setList"](ai, aj) {
      ((this.mounts = ai),
        (this.maxSlot = aj),
        this.selected > 0 &&
          !ai.some((ak) => ak.id === this.selected) &&
          ((this.selected = 0), (this.info = null)),
        this.renderList());
    }
    ["setRide"](ai) {
      ((this.rideId = ai), this.renderList());
    }
    ["setFight"](ai) {
      this.fightId !== ai && ((this.fightId = ai), this.renderList());
    }
    ["renderList"]() {
      this.count.textContent = l("#携带数量") + "\x20" + this.mounts.length + "/" + this.maxSlot;
      let ai = this.listBody;
      ai.textContent = "";
      let aj = (ak, al, am, an, ao, ap = null) => {
        let aq = aa("div", "zq-row" + (this.selected === ao && ao !== 0 ? " is-on" : ""));
        an && aq.appendChild(aa("span", "zq-row-state zq-art-ride-state-" + an));
        let ar = ap ? ap.text.split("\x20").join("\u00a0") : "",
          au = a3(aa("span", "zq-row-name"), ap ? ak + "\x20" + ar : ak);
        ap && Ht(au, ar, "zq-row-tag " + ap.tone);
        let av = aa("span", "zq-row-level", al);
        ((au.style.color = am),
          (av.style.color = am),
          aq.append(au, av),
          aq.addEventListener("click", () => this.onRow(ao)),
          ai.appendChild(aq));
      };
      for (let ak of this.mounts)
        aj(
          ak.name,
          String(ak.grade),
          i[ak.quality] || i[0],
          ak.id === this.rideId ? "qi" : ak.id === this.fightId ? "zhan" : "",
          ak.id,
          Gt(ak),
        );
      for (let al = this.mounts.length; al < this.maxSlot; al++)
        aj(l("Mount_MainCharRidePlaneMediator#空闲槽位"), "", h.WHITE, "", -3 - al);
      (this.maxSlot > 0 &&
        this.maxSlot < Yt &&
        !this.deps.readOnly &&
        aj(l("Mount_MainCharRidePlaneMediator#增加槽位"), "", h.ORANGE_RED, "", -2),
        this.scroll.update(ai.childElementCount * Kt, !0));
    }
    ["onRow"](ai) {
      (ai > 0
        ? this.setLeft(ai === this.fightId ? "fight" : "adds")
        : (this.hideButtons(), this.setLeft("intro")),
        this.pick(ai),
        ai === -2 && this.deps.onExtend());
    }
    ["pick"](ai) {
      ((this.selected = ai),
        (this.info = null),
        (this.more = null),
        this.reset(),
        this.renderList(),
        this.deps.onSelect(ai));
    }
    ["select"](ai) {
      this.mounts.some((aj) => aj.id === ai) && this.pick(ai);
    }
    ["selectDefault"]() {
      let ai = (ak) => ak > 0 && this.mounts.some((al) => al.id === ak),
        aj =
          [this.selected, this.rideId, this.fightId].find(ai) ||
          (this.mounts.length > 0 ? this.mounts[0].id : 0);
      aj > 0 ? this.pick(aj) : (this.reset(), this.hideButtons());
    }
    ["setLeft"](ai) {
      (this.intro.classList.toggle("hidden", ai !== "intro"),
        this.fightIntro.classList.toggle("hidden", ai !== "fight"));
      for (let aj of [this.addLabels, this.addValues, this.dreamValues, this.superValues])
        aj.classList.toggle("hidden", ai !== "adds");
    }
    ["setSuper"](ai) {
      let aj = !!ai && ai.superType > 0,
        ak = [this.addLabels, this.addValues, this.dreamValues, this.superValues];
      if (aj) {
        let al = ai.adds.map(String),
          am = ai.dreams.map((ao) => "+" + ao),
          an = ai.supers.map((ao) => "+" + ao);
        (t(ak, [this.labelLines, al, am, an], 3, 162, 3),
          o(this.superValues, "<font color='#ff0000'>" + an.join("<br>") + "</font>"));
        return;
      }
      (ak.forEach((ao, ap) => {
        ((ao.style.left = [15, 80, 120, 120][ap] + "px"),
          (ao.style.width = "80px"),
          ao.style.removeProperty("font-size"));
      }),
        o(this.superValues, ""));
    }
    ["hideButtons"]() {
      for (let ai of [this.rideBtn, this.feedBtn, this.showBtn, this.releaseBtn]) a2(ai, !1);
      this.showTimed(null);
    }
    ["timed"]() {
      return Pt(this.mounts.find((ai) => ai.id === this.selected));
    }
    ["showTimed"](ai) {
      ((this.timedLine.textContent = ai ? ai.text : ""),
        this.timedLine.classList.toggle("zq-red", !!(ai && ai.expired)),
        this.moveBtn.classList.toggle("hidden", !ai || !!this.deps.readOnly));
    }
    ["swapButtons"](ai) {
      let aj = ai === O,
        ak = ai === A;
      ((this.rideBtn.textContent = l(aj ? "#收 回" : "#骑 乘")),
        (this.showBtn.textContent = l(ak ? "#隐 藏" : "#出 战")),
        a2(this.rideBtn, !ak),
        a2(this.feedBtn, !0),
        a2(this.showBtn, !aj),
        a2(this.releaseBtn, ai === M));
      let al = this.timed();
      (this.showTimed(al),
        al &&
          (a2(this.rideBtn, aj || !al.expired),
          a2(this.feedBtn, !1),
          a2(this.showBtn, !1),
          a2(this.releaseBtn, al.expired && ai === M),
          a2(this.moveBtn, ai === M)));
    }
    ["reset"]() {
      let ai = "<font color='" + h.ORANGE + "'>0<br>0<br>0<br>0<br>0<br>0<br>0<br>0<br>0</font>";
      (o(this.addValues, ai),
        o(this.dreamValues, ai),
        this.setSuper(null),
        this.setBaseLead(3),
        o(this.baseLeft, "?<br>?"),
        o(this.baseRight, "?<br>?"),
        (this.savvy.textContent = ""));
      for (let aj of [this.expBar, this.fightBar, ...this.potBars]) aj.setValue(1, 100);
      ((this.skills.textContent = ""),
        (this.total.textContent = ""),
        this.setDream(1),
        this.gear.set([]),
        this.avatarSeq++,
        I(this.avatar, null, lt));
    }
    ["setBaseLead"](ai) {
      for (let aj of [this.baseLeft, this.baseRight])
        (aj.classList.toggle("zq-lead3", ai === 3), aj.classList.toggle("zq-lead5", ai === 5));
    }
    ["setGear"](ai, aj) {
      ai === this.selected && this.gear.set(aj);
    }
    ["setMore"](ai) {
      ai.id === this.selected && ((this.more = ai), this.gear.setInlay(ai.inlay));
    }
    ["setDream"](ai) {
      this.dreamFill.style.width = (66 * Math.min(Math.max(ai, 0), 100)) / 100 + "px";
    }
    ["setTotal"](ai, aj) {
      this.total.textContent = "";
      let ak = (al) => {
        for (let am of String(Math.max(0, Math.trunc(al))))
          this.total.appendChild(aa("span", "zq-digit zq-art-ride-value-" + am));
      };
      (ak(ai),
        aj > 0 &&
          (this.total.appendChild(aa("span", "zq-digit zq-digit-add zq-art-ride-value-add")),
          ak(aj)));
    }
    ["setInfo"](ai) {
      if (ai.id !== this.selected) return;
      ((this.info = ai),
        this.swapButtons(ai.status),
        this.setBaseLead(5),
        (this.baseLeft.textContent = ""),
        this.baseLeft.append(a5(aa("span", ""), ai.name, Xt), "\x0a" + Vt(ai.quality)),
        (this.baseRight.textContent = ""),
        this.baseRight.append(aa("span", "", ai.grade + l("#级") + "\x0a" + ai.cost)),
        (this.savvy.textContent = String(ai.savvy)));
      let aj = Math.min(Math.max(ai.expNow, 0), ai.expMax);
      (this.expBar.setValue(aj, ai.expMax), this.fightBar.setValue(ai.fightNow, ai.fightMax));
      let ak = 0,
        al = 0;
      (ai.pots.forEach((an, ao) => {
        (this.potBars[ao].setValue(an.now, an.max, an.extra), (ak += an.now), (al += an.extra));
      }),
        this.setTotal(ak, al),
        o(this.addValues, ai.adds.join("<br>")),
        o(this.dreamValues, ai.dreams.map((an) => "+" + an).join("<br>")),
        this.setSuper(ai),
        this.setDream(ai.dream),
        (this.skills.textContent = ""),
        ai.skills.forEach((an, ao) => {
          this.skills.appendChild(n(a1(an, this.deps.tip), 49 * ao, 0));
        }));
      let am = ++this.avatarSeq;
      rt(ai.avatar).then((an) => {
        am === this.avatarSeq && I(this.avatar, an, lt);
      });
    }
  };
export {
  Qt as a,
  Zt as b,
  Jt as c,
  te as d,
  ee as e,
  se as f,
  oe as g,
  ie as h,
  ne as i,
  ae as j,
  re as k,
  le as l,
  he as m,
  de as n,
  ce as o,
  pe as p,
  ue as q,
  fe as r,
  xe as s,
  me as t,
  _e as u,
  ge as v,
  Te as w,
  Ee as x,
  be as y,
  Se as z,
  we as A,
  Me as B,
  Le as C,
  Ne as D,
  dt as E,
  ct as F,
  pt as G,
  ut as H,
  ft as I,
  xt as J,
  mt as K,
  _t as L,
  M,
  O as N,
  A as O,
  Oe as P,
  Ae as Q,
  gt as R,
  Ce as S,
  Tt as T,
  ve as U,
  ye as V,
  Be as W,
  Re as X,
  Ie as Y,
  qe as Z,
  $e as _,
  Ue as $,
  ze as aa,
  De as ba,
  ke as ca,
  Pe as da,
  Et as ea,
  bt as fa,
  St as ga,
  wt as ha,
  Mt as ia,
  Lt as ja,
  Nt as ka,
  C as la,
  v as ma,
  y as na,
  B as oa,
  Ge as pa,
  R as qa,
  He as ra,
  Ve as sa,
  We as ta,
  Fe as ua,
  Ke as va,
  Xe as wa,
  J as xa,
  vt as ya,
  Ye as za,
  je as Aa,
  Qe as Ba,
  Ze as Ca,
  Je as Da,
  ts as Ea,
  es as Fa,
  ss as Ga,
  os as Ha,
  is as Ia,
  ns as Ja,
  as as Ka,
  rs as La,
  ls as Ma,
  hs as Na,
  xs as Oa,
  L as Pa,
  rt as Qa,
  It as Ra,
  I as Sa,
  Pt as Ta,
  Gt as Ua,
  As as Va,
  Vt as Wa,
  Wt as Xa,
  ht as Ya,
};
