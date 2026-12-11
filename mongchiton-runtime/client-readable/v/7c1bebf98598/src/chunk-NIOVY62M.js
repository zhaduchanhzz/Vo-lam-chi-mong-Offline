import {
  $ as c,
  A as d,
  Aa as e,
  B as f,
  Ba as g,
  C as h,
  Ca as i,
  D as k,
  Da as l,
  E as m,
  F as n,
  G as p,
  H as r,
  I as t,
  J as u,
  K as v,
  L as w,
  M as C,
  N as D,
  O as E,
  Q as H,
  R as I,
  S as O,
  T as P,
  U as R,
  V as T,
  W as U,
  X as V,
  Y,
  Z as a0,
  _ as a1,
  a as a2,
  aa as a3,
  b as a4,
  ba as a5,
  c as a6,
  ca as a7,
  d as a8,
  da as a9,
  e as aa,
  ea as ab,
  fa as ac,
  g as ad,
  ga as af,
  h as ag,
  ha as ah,
  i as ai,
  ia as aj,
  j as ak,
  ja as al,
  k as am,
  ka as ao,
  l as ap,
  la as aq,
  m as ar,
  ma as as,
  n as au,
  na as av,
  o as aw,
  oa as ax,
  p as ay,
  pa as az,
  q as aA,
  qa as aB,
  qb as aC,
  r as aD,
  ra as aE,
  rb as aF,
  s as aG,
  sa as aH,
  t as aI,
  ta as aJ,
  u as aK,
  v as aL,
  va as aM,
  w as aN,
  wa as aO,
  x as aP,
  xa as aQ,
  y as aR,
  ya as aS,
  z as aT,
  za as aU,
} from "./chunk-D3YG72IE.js";
import { L as aV } from "./chunk-MBGQJ7I7.js";
import { f as aW } from "./chunk-QNC2KIPX.js";
import { u as aX } from "./chunk-ZJQM76WU.js";
import { x as aY } from "./chunk-DUIZS5LM.js";
var Gt = aY("/res/ui/world.jpg"),
  G = 3;
function x(aZ, b0, b1, b2, b3, b4, b5, b6, b7) {
  return {
    id: aZ,
    skin: b0,
    art: b1,
    x: b2 - G,
    y: b3 - G,
    w: b4,
    h: b5,
    markX: b6 - G,
    markY: b7 - G,
  };
}
var Pt = [
    x(20015, "huashan", "huashan", 224, 50, 87, 56, 258, 57),
    x(20014, "gumu", "gumu", 105, 58, 87, 56, 156, 87),
    x(20011, "shendiaogu", "shendiaogu", 196, 102, 87, 56, 212, 102),
    x(20013, "zhongnanhoushan", "zhongnanhoushan", 30, 115, 87, 56, 93, 124),
    x(20012, "zhongnanshan", "zhongnanshan", 140, 135, 87, 56, 134, 166),
    x(20010, "xiangyangzhanchang", "xiangyangzhanchang", 211, 138, 87, 56, 260, 167),
    x(20006, "yuchun", "yuchun", 342, 133, 87, 56, 356, 180),
    x(20009, "taohuadao", "taohuadao", 426, 121, 87, 60, 474, 147),
    x(20002, "xiangyangcheng", "xiangyangcheng", 265, 194, 87, 56, 298, 219),
    x(20001, "zhongnanshanxia", "zhongnanshanxia", 165, 226, 87, 56, 206, 238),
    x(20003, "dashengguan", "dashengguan", 378, 245, 87, 56, 378, 268),
    x(20004, "niujiachun", "nuijiachun", 331, 306, 87, 56, 330, 324),
    x(20007, "jueqingshenjian", "queqingshenjian", 95, 297, 87, 69, 177, 334),
    x(20005, "jueqinggu", "queqinggu", 222, 348, 87, 56, 251, 339),
    x(20212, "yuanyueshanzhuang", "yuanyueshanzhuang", 355, 50, 87, 56, 393, 100),
    x(20250, "diwangbaoku", "diwangbaoku", 433, 194, 76, 53, 439, 220),
    x(20280, "baituoshanxia", "baituoshanxia", 30, 200, 87, 56, 113, 215),
  ],
  Vt = [
    { to: 20212, sceneId: 20002, npcId: 1656 },
    { to: 20002, sceneId: 20212, npcId: 1775 },
  ],
  kt = Object.freeze({
    Carts: 1040,
    Accept: 1041,
    InviteAnswer: 1042,
    Switch: 1043,
    Reward: 1044,
    Deliver: 1045,
    Cancel: 1046,
    UpgradeInfo: 1047,
    Rename: 1048,
    Upgrade: 1049,
    FlagList: 1050,
    FlagPut: 1051,
    FlagRename: 1052,
    FlagImage: 1053,
  }),
  zt = Object.freeze({
    Carts: 1060,
    Invite: 1061,
    Confirm: 1062,
    State: 1063,
    Teleport: 1064,
    Reward: 1065,
    Bar: 1066,
    UpgradeInfo: 1067,
    Cart: 1068,
    Result: 1069,
    FlagList: 1070,
    FlagInfo: 1071,
    FlagTags: 1072,
    FlagFight: 1073,
    FlagHour: 1074,
  }),
  Ht = 0,
  ie = 1,
  Rt = 2,
  Bt = 0,
  jt = 10,
  qt = 13,
  ce = 0,
  vt = 1,
  K = 2,
  Ct = 1,
  Wt = 1,
  Kt = 2,
  Xt = 3,
  Qt = 4,
  Zt = 5,
  Yt = 6,
  Jt = 7,
  en = 8,
  tn = 1643,
  nn = 20002;
function X(aZ) {
  let b0 = aZ.u8(),
    b1 = [];
  for (let b2 = 0; b2 < b0; b2++)
    b1.push({ id: aZ.i32(), count: aZ.i32(), name: aZ.str(), icon: aZ.i32() });
  return b1;
}
var Ot = (aZ) => !aZ.bad && aZ.left > 0 && aZ.u8() === 1;
function an(aZ) {
  let b0 = aZ.u8(),
    b1 = aZ.u8(),
    b2 = [];
  for (let b3 = 0; b3 < b1; b3++) {
    let b4 = {
        enable: aZ.u8() === 1,
        id: aZ.i32(),
        name: aZ.str(),
        hp: aZ.i32(),
        recover: aZ.i32(),
        speed: aZ.i32(),
        punish: aZ.i32(),
        line: [],
      },
      b5 = aZ.u8();
    for (let b6 = 0; b6 < b5; b6++)
      b4.line.push({ scene: aZ.i32(), level: aZ.u16(), name: aZ.str() });
    ((b4.needLevel = aZ.u16()),
      (b4.deposit = aZ.f64()),
      (b4.needGong = aZ.i32()),
      (b4.rewardGong = aZ.i32()),
      (b4.rewardExp = aZ.f64()),
      (b4.rewardQi = aZ.i32()),
      (b4.rewardCopper = aZ.f64()),
      (b4.goods = X(aZ)),
      b2.push(b4));
  }
  return { kind: b0, carts: b2, times: aZ.u8(), vll: Ot(aZ) };
}
function on(aZ) {
  return {
    leader: aZ.str(),
    dest: aZ.i32(),
    exp: aZ.f64(),
    qi: aZ.i32(),
    copper: aZ.f64(),
    goods: X(aZ),
    seconds: aZ.u16(),
  };
}
function Nt(aZ) {
  return {
    id: aZ.i32(),
    name: aZ.str(),
    sceneId: aZ.i32(),
    sceneName: aZ.str(),
    x: aZ.i16(),
    y: aZ.i16(),
  };
}
var At = Object.freeze({ id: 0, name: "", sceneId: 0, sceneName: "", x: 0, y: 0 });
function sn(aZ) {
  let b0 = {
    type: aZ.u8(),
    status: aZ.u8(),
    endNpc: aZ.i32(),
    dest: aZ.i32(),
    left: aZ.i32(),
    canSelf: aZ.u8() === 1,
    canGuild: aZ.u8() === 1,
    cartId: aZ.i32(),
    canReceive: aZ.u8() === 1,
    owner: aZ.u8() === 1,
    endRef: At,
    acceptRef: At,
  };
  return (!aZ.bad && aZ.left > 0 && ((b0.endRef = Nt(aZ)), (b0.acceptRef = Nt(aZ))), b0);
}
function pn(aZ) {
  return {
    gong: aZ.i32(),
    exp: aZ.f64(),
    qi: aZ.i32(),
    copper: aZ.f64(),
    goods: X(aZ),
    vll: Ot(aZ),
  };
}
function cn(aZ) {
  let b0 = aZ.u8();
  return b0 !== ce
    ? { state: b0, minutes: 0, range: 0, x: 0, y: 0, scene: 0, seconds: 0 }
    : {
        state: b0,
        minutes: aZ.u16(),
        range: aZ.u16(),
        x: aZ.i16(),
        y: aZ.i16(),
        scene: aZ.i32(),
        seconds: aZ.i32(),
      };
}
function rn(aZ) {
  let b0 = aZ.u8(),
    b1 = [];
  for (let b2 = 0; b2 < b0; b2++)
    b1.push({
      enable: aZ.u8() === 1,
      id: aZ.i32(),
      nick: aZ.str(),
      name: aZ.str(),
      hp: aZ.i32(),
      recover: aZ.i32(),
      speed: aZ.i32(),
      copper: aZ.f64(),
      items: X(aZ),
    });
  return b1;
}
function ln(aZ) {
  return aZ.u8() !== 1
    ? null
    : {
        entity: aZ.u32(),
        scene: aZ.i32(),
        name: aZ.str(),
        owner: aZ.str(),
        x: aZ.i16(),
        y: aZ.i16(),
      };
}
function dn(aZ) {
  return { op: aZ.u8(), ok: aZ.u8() === 1 };
}
function un(aZ) {
  let b0 = { open: aZ.u8() === 1, seconds: aZ.i32(), points: [], mine: 0, top: [] },
    b1 = aZ.u16();
  for (let b2 = 0; b2 < b1; b2++) {
    let b3 = {
      id: aZ.i32(),
      scene: aZ.i32(),
      sceneName: aZ.str(),
      x: aZ.i16(),
      y: aZ.i16(),
      taken: aZ.u8() === 1,
    };
    (b3.taken &&
      ((b3.level = aZ.u8()),
      (b3.flagName = aZ.str()),
      (b3.img = aZ.u8()),
      (b3.guildName = aZ.str()),
      (b3.hp = aZ.i32()),
      (b3.maxHp = aZ.i32()),
      (b3.own = aZ.u8() === 1)),
      b0.points.push(b3));
  }
  b0.mine = aZ.i32();
  for (let b4 = 0; b4 < 2; b4++) b0.top.push({ name: aZ.str(), count: aZ.i32() });
  return b0;
}
function gn(aZ) {
  return {
    level: aZ.u8(),
    name: aZ.str(),
    img: aZ.u8(),
    putCost: aZ.f64(),
    renameCost: aZ.f64(),
    imageCost: aZ.f64(),
    leader: aZ.u8() === 1,
  };
}
function Tn(aZ) {
  let b0 = aZ.u16(),
    b1 = [];
  for (let b2 = 0; b2 < b0; b2++) b1.push({ entity: aZ.u32(), guild: aZ.str(), level: aZ.u8() });
  return b1;
}
var Z = Object.freeze([
    { scene: 20005, art: "ui.party.task.jueqinggu.1", x: 233, y: 226 },
    { scene: 20013, art: "ui.party.task.zhongnanshan.1", x: 57, y: 79 },
    { scene: 20015, art: "ui.party.task.huashan.1", x: 216, y: 41 },
  ]),
  $t = 30,
  yt = 83,
  Q = { 10: { dir: "longlan", frames: 25 } };
function Lt(aZ) {
  let b0 = a2("img", "pt-cart-anim");
  ((b0.alt = ""), (b0.draggable = !1));
  let b1 = 0,
    b2 = 1,
    b3 = $t,
    b4 = 0,
    b5 = () => "res/data/mc/biaoche/" + aZ + "/" + b1 + ".swf",
    b6 = () =>
      Q[b1]
        ? aY("/res/data/h5/biaoche/" + Q[b1].dir + "/" + b2 + ".webp")
        : aY("/art/" + b5() + "/0.png?frame=" + b2);
  return {
    img: b0,
    set(b7) {
      if (b7 !== b1) {
        if (((b1 = b7), (b2 = 1), (b3 = $t), (b0.src = b6()), Q[b1])) {
          b3 = Q[b1].frames;
          return;
        }
        let b8 = b1;
        aX(b5()).then(
          (b9) => {
            let ba = b9.get(0) && b9.get(0).frames;
            b8 === b1 && ba > 0 && (b3 = ba);
          },
          () => {},
        );
      }
    },
    play(b7) {
      (clearInterval(b4),
        (b4 = 0),
        b7 &&
          b1 > 0 &&
          (b4 = setInterval(() => {
            ((b2 = (b2 % b3) + 1), (b0.src = b6()));
          }, yt)));
    },
  };
}
function bn(aZ, b0, b1) {
  let b2 = ai(aZ, { cls: "pt-window", width: 680, height: 378, title: am, onClose: () => bf() }),
    b3 = b2.body,
    b4 = "self",
    b5 = a2("div", "pt-tabs"),
    b6 = [
      { key: "self", label: ap },
      { key: "guild", label: ar, leader: !0 },
      { key: "upgrade", label: au, leader: !0 },
    ],
    b7 = b6.map((bh) => {
      let bi = a6("pt-tab", bh.label, () => bg(bh.key));
      return (b5.append(bi), bi);
    });
  b3.append(b5);
  let b8 = bc(ie),
    b9 = bc(Rt),
    ba = bd();
  b3.append(b8.root, b9.root, ba.root);
  let bb = Ft(aZ);
  function bc(bh) {
    let bi = a2("div", "pt-pane pt-pane-escort hidden"),
      bj = Lt("yunbiao");
    (bi.append(a4(bj.img, 3, 0)), bi.append(a4(a2("span", "pt-label c-green", D), 10, 144)));
    let bk = a4(a2("div", "pt-text pt-cart-attr"), 3, 163, 350, 135);
    bi.append(bk);
    let bl = 0,
      bm = 0;
    bi.append(a4(a2("span", "pt-label c-orange", ay + "："), 289, 7));
    let bo = ak((by) => {
      ((bl = by), (bm = 0), bx());
    });
    (bi.append(a4(bo.text, 422, 6), a4(bo.btn, 526, 6)),
      bi.append(a4(a2("span", "pt-label c-orange", aA + "："), 289, 31)));
    let bp = ak((by) => {
      ((bm = by), bx());
    });
    (bi.append(a4(bp.text, 422, 30), a4(bp.btn, 526, 30)),
      bi.append(
        a4(
          a6("pt-btn2", aD, () => {
            let by = bw();
            by && by.line[bm] && bb.show(by.line[bm].scene);
          }),
          551,
          29,
        ),
      ),
      bi.append(a4(a2("span", "pt-label c-orange", aG), 319, 58)));
    let bq = a4(a2("div", "pt-text c-blue20"), 348, 73, 300, 65);
    (bi.append(bq), bi.append(a4(a2("span", "pt-label c-orange", aI), 319, 122)));
    let br = a4(a2("span", "pt-label c-green hidden", E), 505, 122);
    bi.append(br);
    let bs = a4(a2("div", "pt-text c-blue20"), 348, 131, 300, 60);
    bi.append(bs);
    let bu = a4(a2("div", "pt-goods"), 340, 188);
    (bi.append(bu),
      bi.append(
        a4(
          a6("pt-btn2", aK, () => {
            (b2.close(), b1.goNpc());
          }),
          160,
          288,
        ),
      ));
    let bv = a4(
      a6("pt-btn2", aL, () => {
        let by = bw();
        by && by.line[bm] && b0.accept(bh, by.id, by.line[bm].scene);
      }),
      296,
      288,
    );
    (bi.append(bv),
      bi.append(
        a4(
          a6("pt-btn2", aN, () => b1.alert(H)),
          450,
          288,
        ),
      ),
      bi.append(a4(bo.list, 420, 23), a4(bp.list, 420, 47)));
    function bw() {
      let by = b0.carts[bh];
      return by ? by.carts[bl] : null;
    }
    function bx() {
      let by = b0.carts[bh];
      if ((bo.close(), bp.close(), !by || by.carts.length === 0)) return;
      bl = Math.min(bl, by.carts.length - 1);
      let bz = by.carts[bl];
      (bo.set(
        by.carts.map((bA) => ({ label: bA.name, dim: !bA.enable })),
        bl,
      ),
        (bm = Math.min(bm, Math.max(0, bz.line.length - 1))),
        bp.set(
          bz.line.map((bA) => ({ label: bA.name, dim: bA.level > b1.level() })),
          bm,
        ),
        bj.set(bz.id),
        aa(bk),
        bk.append(
          ad([[aP, "c-yellow"]]),
          ad([
            [
              "SL:" + bz.hp + "\x20\x20" + aR + bz.recover + "\x20\x20" + aT + bz.speed + "\x20",
              "c-orange",
            ],
          ]),
          ad([[d, "c-yellow"]]),
          ad([["" + f + bz.punish + h, "c-orange"]]),
          ad([[k, "c-orange"]]),
          ad([[m, "c-orange"]]),
          ad([[n, "c-red"]]),
        ),
        aa(bq),
        bq.append(
          a2("div", "", "" + p + bz.needLevel),
          a2("div", "", "" + r + aC(bz.deposit)),
          a2("div", "", "" + t + bz.needGong),
        ),
        a8(br, !by.vll),
        aa(bs),
        bs.append(
          a2("div", "", "" + t + bz.rewardGong),
          a2(
            "div",
            "",
            "" +
              u +
              aC(bz.rewardExp) +
              "\x20\x20" +
              v +
              bz.rewardQi +
              "\x20\x20" +
              w +
              aC(bz.rewardCopper),
          ),
          a2("div", "", C),
        ),
        aa(bu),
        bz.goods.forEach((bA, bB) =>
          bu.append(a4(ag(bA), (bB % 6) * 47 + 2, Math.floor(bB / 6) * 45 + 2)),
        ),
        (bv.disabled = !bz.enable));
    }
    return {
      root: bi,
      render: bx,
      anim: bj,
      show(by) {
        (a8(bi, !by), bj.play(by), by && (b0.needCarts(bh), bx()));
      },
    };
  }
  function bd() {
    let bh = a2("div", "pt-pane pt-pane-upgrade hidden"),
      bi = Lt("shengji");
    bh.append(a4(bi.img, 25, 60));
    let bj = 0;
    (bh.append(a4(a2("span", "pt-label c-orange", P + "："), 338, 20)),
      bh.append(a4(a2("div", "pt-input-bg"), 408, 19, 126, 20)));
    let bk = a4(a2("input", "pt-input"), 410, 19, 122, 20);
    ((bk.type = "text"),
      (bk.maxLength = 12),
      (bk.placeholder = a0),
      bk.setAttribute("aria-label", P),
      bh.append(bk),
      bh.append(
        a4(
          a6("pt-btn2", R, () => {
            let bq = b0.upgrade ? b0.upgrade.rows : [],
              br = bk.value.trim().normalize("NFC");
            bq[bj] &&
              (br === ""
                ? b1.alert([{ text: a5 }])
                : [...br].length < 2
                  ? b1.alert([{ text: a7 }])
                  : b0.rename(bq[bj].id, br));
          }),
          540,
          20,
        ),
      ),
      bh.append(a4(a2("span", "pt-label c-orange", T + "："), 338, 48)));
    let bl = ak((bq) => {
      ((bj = bq), (bk.value = ""), bp());
    });
    (bh.append(a4(bl.text, 412, 47), a4(bl.btn, 512, 48)),
      bh.append(
        a4(
          a6("pt-btn2", au, () => b0.upgradeCart()),
          540,
          46,
        ),
      ),
      bh.append(a4(a2("span", "pt-label c-orange", U + "："), 338, 70)));
    let bm = a4(a2("div", "pt-text"), 360, 105, 250);
    (bh.append(bm), bh.append(a4(a2("span", "pt-label c-orange", V + "："), 338, 155)));
    let bo = a4(a2("div", "pt-text"), 360, 181, 250);
    (bh.append(bo),
      bh.append(a4(a2("span", "pt-label c-orangered", Y), 215, 245)),
      bh.append(a4(bl.list, 408, 65)));
    function bp() {
      let bq = b0.upgrade ? b0.upgrade.rows : [];
      if ((bl.close(), bq.length === 0)) return;
      bj = Math.min(bj, bq.length - 1);
      let br = bq[bj];
      (bl.set(
        bq.map((bs) => ({ label: bs.name, dim: !bs.enable })),
        bj,
      ),
        bi.set(br.id),
        document.activeElement !== bk && bk.value === "" && (bk.placeholder = br.nick || a0),
        aa(bm),
        bm.append(
          a2("div", "", a1 + "\x20" + br.hp + "\x20\x20" + c + "\x20" + br.speed),
          a2("div", "", a3 + "\x20" + br.recover),
        ),
        aa(bo),
        (br.copper > 0 || br.items.length > 0) &&
          (bo.append(a2("div", "", a9 + ":\x20" + aC(br.copper))),
          bo.append(
            a2("div", "", br.items.map((bs) => bs.name + "\x20x" + bs.count).join("\x20\x20")),
          )));
    }
    return {
      root: bh,
      render: bp,
      anim: bi,
      focusNext() {
        let bq = b0.upgrade ? b0.upgrade.rows : [],
          br = bq.findIndex((bs) => !bs.enable);
        bj = br > 0 ? br - 1 : bq.length - 1;
      },
      show(bq) {
        (a8(bh, !bq), bi.play(bq), bq && (b0.needUpgrade(), bp()));
      },
    };
  }
  function bf() {
    (b8.anim.play(!1), b9.anim.play(!1), ba.anim.play(!1), bb.close());
  }
  function bg(bh) {
    let bi = b1.leader();
    (!bi && bh !== "self" && (b1.notice(aw, aV), (bh = b4 === "self" || bi ? b4 : "self")),
      (b4 = bh),
      b6.forEach((bj, bk) => {
        b7[bk].classList.toggle("is-down", bj.key === bh);
      }),
      b8.show(bh === "self"),
      b9.show(bh === "guild"),
      ba.show(bh === "upgrade"));
  }
  return (
    b0.on("carts", (bh) => {
      b2.visible && (bh === ie ? b8 : b9).render();
    }),
    b0.on("upgrade", () => {
      b2.visible && (ba.focusNext(), ba.render());
    }),
    {
      get visible() {
        return b2.visible;
      },
      open(bh = "self") {
        (b2.open(), bg(bh));
      },
      close() {
        b2.close();
      },
      refresh() {
        b2.visible && bg(b1.leader() ? b4 : "self");
      },
    }
  );
}
function Ft(aZ) {
  let b0 = ai(aZ, { cls: "pt-path pt-plain", width: 590, height: 451, title: aD });
  b0.body.append(a4(a2("div", "pt-path-map"), 10, 3, 569, 403));
  for (let b2 of Pt.slice(0, 14)) {
    let b3 = a4(a2("div", "pt-path-place"), b2.x + G, b2.y + G, b2.w, b2.h);
    for (let b4 of ["up", "over", "down"])
      b3.style.setProperty(
        "--" + b4,
        'url("' +
          aY("/art/program526/skin/ui.tse/ui.mpa.world.button." + b2.art + "." + b4 + ".png") +
          "\x22)",
      );
    b0.body.append(b3);
  }
  let b1 = Z.map((b5) => {
    let b6 = a4(a2("img", "pt-path-route"), b5.x, b5.y);
    return (
      (b6.alt = ""),
      (b6.draggable = !1),
      (b6.src = aY("/art/program526/skin/ui.tse/" + b5.art + ".png")),
      b0.body.append(b6),
      b6
    );
  });
  return {
    show(b5) {
      let b6 = Z.findIndex((b7) => b7.scene === b5);
      (b6 >= 0 && b1.forEach((b7, b8) => b7.classList.toggle("is-gray", b8 !== b6)), b0.open());
    },
    close: () => b0.close(),
  };
}
var Ut = Object.freeze([2, 1, 3]);
function $n(aZ) {
  let b0 = null,
    b1 = () => {
      b0 && (b0.close(), (b0 = null));
    },
    b2 = (b3) => ({ text: b3.text, cls: b3.gold ? "c-gold" : "" });
  return {
    get visible() {
      return b0 !== null && b0.isOpen;
    },
    show(b3) {
      (b1(),
        (b0 = aW({
          root: aZ,
          cls: "pt-alert",
          text: b3.map(b2),
          buttons: [{ label: I, cls: "pt-alert-ok" }],
        })));
    },
    ask(b3, b4, b5) {
      (b1(),
        (b0 = aW({
          root: aZ,
          cls: "pt-alert",
          text: b3.map(b2),
          buttons: [
            { label: I, cls: "pt-alert-ok", run: b4 || void 0 },
            { label: O, cls: "pt-alert-cancel", run: b5 || void 0 },
          ],
        })));
    },
    close: b1,
  };
}
function Ln(aZ, b0) {
  let b1 = ai(aZ, { cls: "pt-invite", width: 583, height: 300, title: ab, onClose: () => bb(!1) }),
    b2 = b1.body;
  b2.append(a4(a2("div", "pt-invite-bg"), 9, 3));
  let b3 = a4(a2("img", "pt-invite-path"), 12, 6);
  ((b3.alt = ""), (b3.draggable = !1), b2.append(b3));
  let b4 = a4(a2("div", "pt-text c-blue20"), 315, 5, 260);
  (b2.append(b4), b2.append(a4(a2("div", "pt-text c-green", ao + "："), 318, 60, 260)));
  let b5 = a4(a2("div", "pt-text c-green"), 348, 75, 230);
  b2.append(b5);
  let b6 = a4(a2("div", "pt-goods"), 315, 117);
  b2.append(b6);
  let b7 = a4(a2("div", "pt-text c-orange"), 318, 205, 260, 20);
  (b2.append(b7),
    b2.append(
      a4(
        a6("pt-btn2", ac, () => bc(!0)),
        150,
        235,
      ),
    ),
    b2.append(
      a4(
        a6("pt-btn2", O, () => bc(!1)),
        371,
        235,
      ),
    ));
  let b8 = 0,
    b9 = 0,
    ba = !0;
  function bb(bd) {
    (clearInterval(b8), (b8 = 0), bd && !ba && ((ba = !0), b0.answerInvite(!1)));
  }
  function bc(bd) {
    (ba || ((ba = !0), b0.answerInvite(bd)), clearInterval(b8), (b8 = 0), b1.close());
  }
  return {
    get visible() {
      return b1.visible;
    },
    show(bd) {
      (aa(b4),
        b4.append(
          a2("div", "", af + "："),
          a2("div", "", ah + "\x20" + String(bd.leader).trim() + aj + "，"),
          a2("div", "", al + "。"),
        ),
        aa(b5),
        b5.append(
          a2("div", "", aq + "\x20" + aC(bd.exp) + "   " + as + "\x20" + aC(bd.copper) + "\x20"),
          a2("div", "", av + "\x20" + bd.qi + "\x20\x20" + ax),
        ),
        aa(b6),
        bd.goods.forEach((bh, bi) =>
          b6.append(a4(ag(bh), (bi % 6) * 43 + 2, Math.floor(bi / 6) * 42 + 2)),
        ));
      let bf = Z.findIndex((bh) => bh.scene === bd.dest);
      (a8(b3, bf < 0),
        bf >= 0 &&
          (b3.src = aY("/art/program526/skin/ui.tse/ui.party.task.yaoqing." + Ut[bf] + ".png")),
        (ba = !1),
        (b9 = bd.seconds));
      let bg = () => {
        if (b9 <= 0) {
          ((b7.textContent = aE), clearInterval(b8), (b8 = 0));
          return;
        }
        ((b7.textContent = az + ":" + b9 + aB), (b9 -= 1));
      };
      (clearInterval(b8), bg(), (b8 = setInterval(bg, 1000)), b1.open());
    },
    dismiss() {
      ((ba = !0), clearInterval(b8), (b8 = 0), b1.close());
    },
    close() {
      b1.close();
    },
  };
}
function wn(aZ, b0) {
  let b1 = ai(aZ, { cls: "pt-prize", width: 326, height: 236, title: aM }),
    b2 = b1.body;
  (b2.append(a4(a2("div", "pt-prize-bg"), 11, 20)),
    b2.append(a4(a2("div", "pt-text c-orange", aO + "："), 12, 3, 200, 20)));
  let b3 = a4(a2("div", "pt-goods"), 20, 28);
  b2.append(b3);
  let b4 = a4(a2("div", "pt-text c-green"), 12, 127, 142, 38),
    b5 = a4(a2("div", "pt-text c-green"), 155, 127, 142, 38);
  b2.append(b4, b5);
  let b6 = a4(a2("span", "pt-label c-green", E), 229, 128);
  b2.append(b6);
  let b7 = 0,
    b8 = a4(
      a6("pt-btn2", aU, () => {
        b7 > 0 && b0.deliver(b7);
      }),
      60,
      170,
    );
  return (
    b2.append(
      b8,
      a4(
        a6("pt-btn2", O, () => b1.close()),
        197,
        170,
      ),
    ),
    {
      get visible() {
        return b1.visible;
      },
      show(b9) {
        ((b7 = 0),
          (b8.disabled = !0),
          aa(b3),
          b9.goods.forEach((ba, bb) => {
            let bc = a4(ag(ba), (bb % 6) * 49 + 2, Math.floor(bb / 6) * 49 + 2);
            (bc.classList.add("is-pick"),
              bc.addEventListener("click", () => {
                for (let bd of b3.children) bd.classList.remove("is-on");
                (bc.classList.add("is-on"), (b7 = ba.id), (b8.disabled = !1));
              }),
              b3.append(bc));
          }),
          a8(b6, !b9.vll),
          aa(b4),
          b4.append(
            a2("div", "", aQ + "：" + aC(b9.exp)),
            a2("div", "", a9 + "：" + aC(b9.copper)),
          ),
          aa(b5),
          b5.append(a2("div", "", aS + "：" + b9.gong), a2("div", "", av + "：" + b9.qi)),
          b1.open());
      },
      close() {
        b1.close();
      },
    }
  );
}
function Sn(aZ, b0) {
  let b1 = a6("pt-bar hidden", "", () => {
    b2 === K && b0.onCancel();
  });
  b1.setAttribute("aria-label", l);
  let b2 = -1,
    b3 = "";
  return (
    b0.tip(b1, () => b3),
    aZ.appendChild(b1),
    {
      el: b1,
      tipText: () => b3,
      hide() {
        ((b2 = -1), a8(b1, !0));
      },
      set(b4) {
        ((b2 = b4.state),
          a8(b1, !1),
          (b1.dataset.state = String(b4.state)),
          b1.classList.toggle("is-failed", b4.state === K),
          b4.state === vt
            ? (b3 = e)
            : b4.state === K
              ? (b3 = g)
              : b4.state === ce &&
                (b3 = aF(i, [
                  b4.minutes,
                  b4.range,
                  "" + b0.sceneName(b4.scene) + b4.x + "," + b4.y,
                  b4.seconds,
                ]).replace(/<br>/g, "\x0a")));
      },
    }
  );
}
function yn(aZ) {
  let b0 = aZ === Ct ? aH : aJ;
  return [{ text: b0[0] + "，" }, { text: b0[1] + "，" }, { text: b0[2] + "？" }];
}
export {
  Gt as a,
  G as b,
  Pt as c,
  Vt as d,
  kt as e,
  zt as f,
  Ht as g,
  ie as h,
  Rt as i,
  Bt as j,
  jt as k,
  qt as l,
  ce as m,
  K as n,
  Wt as o,
  Kt as p,
  Xt as q,
  Qt as r,
  Zt as s,
  Yt as t,
  Jt as u,
  en as v,
  tn as w,
  nn as x,
  an as y,
  on as z,
  sn as A,
  pn as B,
  cn as C,
  rn as D,
  ln as E,
  dn as F,
  un as G,
  gn as H,
  Tn as I,
  Z as J,
  Lt as K,
  bn as L,
  Ut as M,
  $n as N,
  Ln as O,
  wn as P,
  Sn as Q,
  yn as R,
};
