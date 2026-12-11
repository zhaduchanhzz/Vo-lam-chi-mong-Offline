import {
  A as e,
  B as f,
  C as h,
  D as i,
  E as n,
  P as o,
  S as s,
  a as t,
  b as a0,
  c as a1,
  d as a2,
  e as a3,
  f as a4,
  g as a5,
  h as a6,
  i as a7,
  k as a8,
  l as a9,
  m as aa,
  n as ab,
  o as ac,
  p as ad,
  s as ae,
  t as af,
  v as ag,
  w as ah,
  x as ai,
  y as aj,
  z as ak,
} from "./chunk-QG56HPWB.js";
import { I as al } from "./chunk-IHQ6HGSG.js";
var Q = 5,
  W = 22,
  X = 25,
  $ = 21,
  j = 31,
  z = 3000,
  J = 3000;
function Z(am) {
  let an = {
    id: am.i32(),
    kind: am.u8(),
    limitGrade: am.u16(),
    name: am.str(),
    party: am.u8(),
    position: am.i32(),
    attack: am.f64(),
    defence: am.f64(),
    crit: am.f64(),
    dodge: am.f64(),
    attackSpeed: am.i32(),
    moveSpeed: am.i32(),
    hp: am.f64(),
    mp: am.f64(),
    sp: am.i32(),
    icon: am.i32(),
    iconBig: am.i32(),
    model: am.i32(),
    coolingTime: am.i32(),
    publicType: am.u8(),
    publicTime: am.i32(),
    stack: am.i32(),
    buyPrice: am.i32(),
    salePrice: am.i32(),
    flags: am.u8(),
    durability: am.i32(),
    drugType: am.u16(),
    drugValue: am.i32(),
    optMax: [],
  };
  for (let ao = 0; ao < 7; ao++) an.optMax.push(am.i32());
  return an;
}
function dt(am, an, ao) {
  if (am.left <= 0) return;
  let ap = { husband: am.str(), wife: am.str(), at: am.f64() },
    aq = an.find((ar) => ar.slot === ao);
  aq && !am.bad && ap.husband !== "" && (aq.couple = ap);
}
function T(am, an) {
  if (!(am.bad || am.left <= 0))
    for (let ao = am.u16(); ao > 0 && !am.bad; ao--) {
      let ap = am.i16(),
        aq = { husband: am.str(), wife: am.str(), at: am.f64() },
        ar = an(ap);
      ar && !am.bad && (ar.couple = aq);
    }
}
function I(am) {
  let an = am.i16(),
    ao = am.i32(),
    ap = am.i32(),
    aq = am.u8(),
    ar = am.u8(),
    as = {
      slot: an,
      id: ao,
      count: ap,
      quality: aq,
      bind: (ar & 1) !== 0,
      dur: am.i32(),
      innate: am.u8(),
      stars: [],
      opts: [],
    };
  ar & h && (as.gemTop = !0);
  for (let av = am.u8(); av > 0 && !am.bad; av--) as.stars.push(am.u8());
  for (let aw = am.u8(); aw > 0 && !am.bad; aw--) as.opts.push({ type: am.u8(), val: am.i32() });
  ((as.durMax = am.i32()), (as.gems = []));
  for (let ax = am.u8(); ax > 0 && !am.bad; ax--)
    as.gems.push({ id: am.i32(), type: am.u8(), val: am.i32() });
  let au = am.u8();
  if (
    ((as.cvType = au & ~(i | n)),
    au & i && (as.chienhon = !0),
    au & n && (as.gemLock = !0),
    (as.cvVal = am.u8()),
    (as.ascend = am.u8()),
    ar & ag)
  ) {
    as.amulet = { skill: am.i32(), level: am.u8(), relics: [] };
    for (let ay = am.u8(); ay > 0 && !am.bad; ay--)
      as.amulet.relics.push({ id: am.i32(), skill: am.i32(), level: am.u8() });
  }
  if (
    (ar & ah &&
      ((as.hammer = am.u8()),
      (as.hammerMult = am.u8()),
      (as.hammerMax = am.u8()),
      (as.star11 = am.u8() === 1)),
    ar & ai && (as.orange = { type: am.u8(), val: am.i32() }),
    ar & aj)
  ) {
    ((as.skillAppend = am.u8()), (as.hidden = []));
    for (let az = am.u8(); az > 0 && !am.bad; az--)
      as.hidden.push({ type: am.u8(), val: am.i32(), on: am.u8() === 1 });
  }
  return (
    ar & ak && ((as.holes = am.u8()), (as.holeMax = am.u8())),
    ar & e && ((as.timed = !0), (as.expire = am.f64())),
    as
  );
}
var ut = "Tháo Xá Lợi trước khi huỷ",
  at = "Tháo Xá Lợi trước khi bán",
  tt = "Trang bị đã khảm Chiến Hồn,<br>hãy tháo ra rồi mới thao tác.",
  et = "Trang bị đã khảm bảo thạch và Chiến Hồn,<br>hãy tháo ra rồi mới thao tác.";
function A(am) {
  return !!am.amulet && Array.isArray(am.amulet.relics) && am.amulet.relics.length > 0;
}
function E(am) {
  return Array.isArray(am.gems) && am.gems.length > 0 && am.gemLock !== !0;
}
function st(am) {
  return E(am) || am.chienhon === !0 || A(am);
}
var it = 2500;
function ft(am) {
  return f(am) ? am.chienhon === !0 || A(am) : st(am);
}
function lt(am) {
  return f(am) && E(am);
}
function pt(am, an) {
  if (A(am)) return an;
  if (am.chienhon === !0) return E(am) ? et : tt;
}
function l(am) {
  return (am >= a6 && am <= a7) || am === a8 || am === a9 || am === aa;
}
function ot(am) {
  return am.kind === af && am.position >= $ && am.position <= j;
}
var V = class {
  constructor(am, an) {
    ((this.socket = am),
      (this.bus = an),
      (this.defs = new Map()),
      (this.descs = new Map()),
      (this.descAsked = new Map()),
      (this.defAsked = new Map()),
      (this.defQueue = []),
      (this.defTimer = 0),
      (this.defSentAt = -1000000000),
      (this.slots = new Map()),
      (this.touched = new Map()),
      (this.pages = 1),
      (this.expandCosts = new Map()),
      (this.copper = 0),
      (this.level = 1),
      (this.sex = 0),
      (this.party = 0),
      (this.cooldowns = new Map()),
      (this.shop = null),
      (this.weaponLook = 0),
      (this.cross = new Map()),
      (this.crossInBag = !1),
      (this.listeners = []));
    for (let [ao, ap] of Object.entries(a0)) al[ap] = "S.Item" + ao;
    for (let [aq, ar] of Object.entries(a1)) al[ar] = "C.Item" + aq;
    (this.bindPackets(),
      an.on("self:attr", (as) => {
        let au = Number(as.copper) || 0,
          av = as.level || 1;
        (au !== this.copper || av !== this.level) &&
          ((this.copper = au), (this.level = av), this.emit("self"));
      }),
      an.on("self:info", (as) => {
        ((this.sex = as.sex), (this.party = 0), this.emit("self"));
      }),
      an.on("attr:info", (as) => {
        as && this.party !== as.party && ((this.party = as.party), this.emit("self"));
      }),
      an.on("net:state", ({ state: as }) => {
        as === "closed" && this.shop && ((this.shop = null), this.emit("shop"));
      }));
  }
  ["onChange"](am) {
    this.listeners.push(am);
  }
  ["emit"](am, an) {
    for (let ao of this.listeners) ao(am, an);
  }
  ["resetSession"]() {
    (this.slots.clear(),
      this.cooldowns.clear(),
      this.descAsked.clear(),
      this.defAsked.clear(),
      (this.pages = 1),
      (this.weaponLook = 0),
      (this.shop = null),
      this.emit("shop"),
      this.emit("bag"),
      this.emit("body"));
  }
  ["bindPackets"]() {
    let am = this.socket;
    (am.on(a0.Defs, (an) => {
      for (let ao = an.u16(); ao > 0 && !an.bad; ao--) {
        let ap = Z(an);
        an.bad || this.defs.set(ap.id, ap);
      }
      this.emit("defs");
    }),
      am.on(a0.List, (an) => {
        let ao = an.u8(),
          ap = an.u8(),
          aq = ao === a4,
          ar = new Map();
        for (let as of [...this.slots.keys()])
          l(as) === aq && (ar.set(as, this.slots.get(as)), this.slots.delete(as));
        for (let au = an.u16(); au > 0 && !an.bad; au--) {
          let av = I(an);
          an.bad || (this.noteReplaced(ar.get(av.slot), av), this.slots.set(av.slot, av));
        }
        (T(an, (aw) => this.slots.get(aw)),
          ao === a5 ? ((this.pages = Math.max(1, ap)), this.emit("bag")) : this.emit("body"));
      }),
      am.on(a0.Update, (an) => {
        let ao = !1,
          ap = !1,
          aq = [];
        for (let ar = an.u16(); ar > 0 && !an.bad; ar--) {
          let as = I(an);
          if (an.bad) break;
          let au = this.slots.get(as.slot);
          if (
            (!l(as.slot) && !this.slots.has(as.slot) && aq.push(as),
            this.noteReplaced(au, as),
            this.slots.set(as.slot, as),
            this.bus && au && au.id === as.id && au.dur > 0 && as.dur === 0 && as.durMax > 0)
          ) {
            let av = t["Item_MsgReceivedProxy#耐久度为0"].replace("$0", () => this.nameOf(as.id));
            (this.bus.emit("notice", { type: W, text: av }),
              this.bus.emit("notice", { type: Q, text: av }));
          }
          l(as.slot) ? (ap = !0) : (ao = !0);
        }
        (T(an, (aw) => this.slots.get(aw)),
          this.emitSlots(ao, ap),
          aq.length > 0 && this.emit("added", aq));
      }),
      am.on(a0.WeaponLook, (an) => {
        let ao = an.i32();
        !an.bad && ao !== this.weaponLook && ((this.weaponLook = ao), this.emit("body"));
      }),
      am.on(a0.Remove, (an) => {
        let ao = !1,
          ap = !1,
          aq = [];
        for (let ar = an.u16(); ar > 0 && !an.bad; ar--) {
          let as = an.i16(),
            au = this.slots.get(as);
          (au && aq.push(au), this.slots.delete(as), l(as) ? (ap = !0) : (ao = !0));
        }
        (this.emitSlots(ao, ap), aq.length > 0 && this.emit("removed", aq));
      }),
      am.on(a0.Gain, (an) => {
        let ao = { id: an.i32(), count: an.i32(), source: an.u8() };
        if (
          (this.emit("gain", ao),
          this.bus.emit("item:gain", {
            id: ao.id,
            count: ao.count,
            source: ao.source,
            name: ao.id === ae ? "Đồng" : this.nameOf(ao.id),
          }),
          ao.id !== ae && ao.count > 0 && ao.source !== s && this.bus)
        ) {
          let ap = t["Item_MsgReceivedProxy#获得新物品"]
            .replace("$0", () => String(ao.count))
            .replace("$1", () => this.nameOf(ao.id));
          this.bus.emit("notice", { type: Q, text: ap });
        }
      }),
      am.on(a0.Cooldown, (an) => {
        let ao = Date.now();
        for (let ap = an.u8(); ap > 0 && !an.bad; ap--) {
          let aq = an.i32(),
            ar = an.i32();
          ar > 0 && this.cooldowns.set(aq, { until: ao + ar, total: ar });
        }
        this.emit("cooldown");
      }),
      am.on(a0.ShopList, (an) => {
        let ao = { npcId: an.i32(), shopType: an.u8(), items: [] };
        for (let ap = an.u16(); ap > 0 && !an.bad; ap--)
          ao.items.push({ id: an.i32(), price: an.i32() });
        ((this.shop = ao), this.emit("shop"));
      }),
      am.on(a0.ShopDone, (an) => {
        let ao = { op: an.u8(), id: an.i32(), count: an.i32(), copper: an.f64() };
        if (an.bad) return;
        this.emit("shopDone", ao);
        let ap =
          ao.op === 1
            ? "Item_MsgReceivedProxy#购买物品"
            : ao.op === 2
              ? "Item_MsgReceivedProxy#出售物品"
              : "";
        if (ap && this.bus) {
          let aq = [this.nameOf(ao.id), String(ao.count), String(Math.round(ao.copper))],
            ar = t[ap].replace(/\$(\d)/g, (as, au) => aq[Number(au)] ?? as);
          this.bus.emit("notice", { type: X, text: ar });
        }
      }),
      am.on(a0.BagPages, (an) => {
        ((this.pages = Math.max(1, an.u8())), this.emit("bag"));
      }),
      am.on(a0.DefMore, (an) => {
        let ao = !1,
          ap = [];
        for (let aq = an.u16(); aq > 0 && !an.bad; aq--) {
          let ar = an.i32(),
            as = an.u16(),
            au = this.defs.get(ar);
          (ap.push(au), au && !an.bad && ((au.grade = as), (ao = !0)));
        }
        if (!an.bad && an.left >= ap.length)
          for (let av of ap) {
            let aw = an.u8();
            av && (av.quality = aw);
          }
        for (let ax of ap) {
          if (an.bad || an.left === 0) break;
          let ay = [];
          for (let aB = an.u8(); aB > 0 && !an.bad; aB--) ay.push(an.u8());
          let az = [];
          for (let aC = an.u8(); aC > 0 && !an.bad; aC--) az.push({ type: an.u8(), val: an.i32() });
          let aA = [];
          for (let aD = an.u8(); aD > 0 && !an.bad; aD--)
            aA.push({ type: an.u8(), val: an.i32(), on: !1 });
          ax && !an.bad && ((ax.presetStars = ay), (ax.presetOpts = az), (ax.presetHidden = aA));
        }
        ao && this.emit("defs");
      }),
      am.on(a0.DefMenu, (an) => {
        let ao = !1;
        for (let ap = an.u16(); ap > 0 && !an.bad; ap--) {
          let aq = an.i32(),
            ar = an.u16(),
            as = this.defs.get(aq);
          as && !an.bad && ((as.menu = ar), (ao = !0));
        }
        ao && this.emit("defs");
      }),
      am.on(a0.Peek, (an) => {
        let ao = an.u32(),
          ap = an.i16(),
          aq = an.i32(),
          ar = an.u8() === 1,
          as = ar ? an.str() : "",
          au = ar ? I(an) : null,
          av = ar && an.left > 0 && an.u8() === 1;
        (T(an, () => au),
          an.bad ||
            this.emit("peek", { role: ao, slot: ap, id: aq, inst: au, owner: as, copied: av }));
      }),
      am.on(a0.ExpandCosts, (an) => {
        let ao = new Map();
        for (let ap = an.u8(); ap > 0 && !an.bad; ap--) {
          let aq = an.u8();
          ao.set(aq, { itemId: an.i32(), count: an.i32() });
        }
        an.bad || ((this.expandCosts = ao), this.emit("expand"));
      }),
      am.on(a0.Desc, (an) => {
        let ao = an.i32();
        (this.descs.set(ao, an.str()), this.emit("desc", ao));
      }));
  }
  ["emitSlots"](am, an) {
    (am && this.emit("bag"), an && this.emit("body"));
  }
  ["def"](am) {
    return this.defs.get(am);
  }
  ["nameOf"](am) {
    let an = this.defs.get(am);
    return an ? an.name : "Vật phẩm " + am;
  }
  ["iconOf"](am) {
    let an = this.defs.get(am);
    return an ? an.icon : 0;
  }
  ["pageStart"](am) {
    return ac + am * ad;
  }
  ["freeSlots"]() {
    let am = 0;
    for (let an of this.slots.keys()) l(an) || am++;
    return this.pages * ad - am;
  }
  ["countOf"](am) {
    let an = 0;
    for (let ao of this.slots.values()) ao.id === am && !l(ao.slot) && (an += ao.count);
    return an;
  }
  ["setCross"](am) {
    let an = new Map();
    for (let ap of am || []) an.set(ap.id, (an.get(ap.id) || 0) + ap.count);
    let ao = an.size === this.cross.size && [...an].every(([aq, ar]) => this.cross.get(aq) === ar);
    ((this.cross = an), ao || this.emit("cross"));
  }
  ["setCrossInBag"](am) {
    this.crossInBag !== !!am && ((this.crossInBag = !!am), this.emit("cross"));
  }
  ["quickCountOf"](am) {
    return this.countOf(am) + (this.crossInBag ? 0 : this.cross.get(am) || 0);
  }
  ["cooldownLeft"](am, an = Date.now()) {
    let ao = this.cooldowns.get(am);
    return ao ? (ao.until <= an ? (this.cooldowns.delete(am), 0) : ao.until - an) : 0;
  }
  ["desc"](am) {
    let an = this.defs.get(am);
    if (!an || !(an.flags & o)) return "";
    let ao = this.descs.get(am);
    if (ao !== void 0) return ao;
    let ap = Date.now(),
      aq = this.descAsked.get(am);
    return (
      (aq === void 0 || ap - aq > z) &&
        (this.descAsked.set(am, ap), this.socket.send(a1.Desc, (ar) => ar.i32(am))),
      null
    );
  }
  ["activate"](am) {
    let an = this.slots.get(am);
    if (!an || l(am)) return;
    let ao = this.defs.get(an.id);
    ao && ao.kind === af ? (ot(ao) ? this.equipMount(am) : this.equip(am)) : this.use(am, 1);
  }
  ["equipMount"](am) {
    let an = this.slots.get(am),
      ao = an ? this.defs.get(an.id) : void 0;
    if (!an || !ao) return;
    let ap = { slot: am, inst: an, def: ao, handled: !1 };
    (this.bus && typeof this.bus.emit == "function" && this.bus.emit("item:mount-equip", ap),
      ap.handled || this.equip(am));
  }
  ["use"](am, an = 1) {
    let ao = this.slots.get(am);
    ao && this.socket.send(a1.Use, (ap) => ap.i32(ao.id).i16(am).i32(an));
  }
  ["equip"](am) {
    this.socket.send(a1.Move, (an) => an.i16(am).u8(a4).i16(0));
  }
  ["unequip"](am, an = 0) {
    this.socket.send(a1.Move, (ao) => ao.i16(am).u8(a5).i16(an));
  }
  ["noteReplaced"](am, an) {
    am && am.id !== an.id && !l(an.slot) && this.touch(an.slot);
  }
  ["touch"](am, an = Date.now()) {
    this.touched.set(am, an);
  }
  ["touchedRecently"](am, an = Date.now()) {
    let ao = this.touched.get(am);
    return ao !== void 0 && an - ao < it;
  }
  ["move"](am, an) {
    am !== an &&
      (this.touch(am),
      this.touch(an),
      this.socket.send(a1.Move, (ao) => ao.i16(am).u8(a5).i16(an)));
  }
  ["weaponLookId"]() {
    return this.weaponLook || 0;
  }
  ["weaponLookSlots"]() {
    return ab.filter((am) => this.slots.has(am));
  }
  ["shownWeaponSlot"]() {
    let am = this.weaponLookSlots(),
      an = this.weaponLookId();
    return am.find((ao) => this.slots.get(ao).id === an) || am[0] || 0;
  }
  ["selectWeaponLook"](am) {
    this.socket.send(a1.WeaponLook, (an) => an.i32(am));
  }
  ["destroy"](am) {
    this.socket.send(a1.Destroy, (an) => an.i16(am));
  }
  ["peek"](am, an, ao) {
    this.socket.send(a1.Peek, (ap) => ap.u32(am).i16(an).i32(ao));
  }
  ["askDefs"](am) {
    let an = Date.now();
    for (let ao of am) {
      let ap = Math.trunc(Number(ao));
      if (!ap || ap > 2147483647 || ap < -2147483648 || this.defs.has(ap)) continue;
      let aq = this.defAsked.get(ap);
      (aq !== void 0 && an - aq < J) || (this.defAsked.set(ap, an), this.defQueue.push(ap));
    }
    this.scheduleDefAsk();
  }
  ["scheduleDefAsk"]() {
    if (this.defTimer || this.defQueue.length === 0) return;
    let am = Math.max(0, this.defSentAt + a3 - Date.now());
    this.defTimer = setTimeout(() => {
      this.defTimer = 0;
      let an = this.defQueue.splice(0, a2).filter((ao) => !this.defs.has(ao));
      (an.length > 0 &&
        ((this.defSentAt = Date.now()),
        this.socket.send(a1.DefAsk, (ao) => {
          ao.u8(an.length);
          for (let ap of an) ao.i32(ap);
        })),
        this.scheduleDefAsk());
    }, am);
  }
  ["split"](am, an) {
    this.socket.send(a1.Split, (ao) => ao.i16(am).i32(an));
  }
  ["sort"]() {
    this.socket.send(a1.BagSort);
  }
  ["expand"]() {
    this.socket.send(a1.BagExpand);
  }
  ["openShop"](am) {
    this.socket.send(a1.ShopOpen, (an) => an.i32(am));
  }
  ["closeShop"]() {
    this.shop && ((this.shop = null), this.emit("shop"));
  }
  ["buy"](am, an) {
    if (this.shop) {
      let ao = this.shop.npcId;
      this.socket.send(a1.ShopBuy, (ap) => ap.i32(ao).i32(am).i32(an));
    }
  }
  ["sell"](am, an) {
    let ao = this.slots.get(am);
    if (this.shop && ao) {
      let ap = this.shop.npcId;
      this.socket.send(a1.ShopSell, (aq) => aq.i32(ap).i32(ao.id).i32(an).i16(am));
    }
  }
};
export {
  dt as a,
  T as b,
  I as c,
  ut as d,
  at as e,
  tt as f,
  A as g,
  st as h,
  ft as i,
  lt as j,
  pt as k,
  l,
  V as m,
};
