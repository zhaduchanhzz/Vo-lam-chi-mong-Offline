import { p as e } from "./chunk-VQU7IAVJ.js";
import { a as f, b as h, c as i, d, e as l, f as m, h as n, i as o } from "./chunk-G7CSBPVZ.js";
import { a as s, b as t, e as u } from "./chunk-YONW573M.js";
import { k as C, l as F } from "./chunk-JDZN5XQZ.js";
import { o as a0 } from "./chunk-QG56HPWB.js";
import { f as a1, g as a2, i as a3, j as a4 } from "./chunk-4R5XLBLK.js";
import { f as a5, g as a6 } from "./chunk-RT7KKQA7.js";
import { i as a7 } from "./chunk-HROAJWRT.js";
import { t as a8, u as a9 } from "./chunk-IHQ6HGSG.js";
import { e as aa } from "./chunk-AW75MBJ3.js";
import { a as ab } from "./chunk-R5MHLD4X.js";
import { i as ac, t as ad, v as ae } from "./chunk-M2HFZX25.js";
import { r as af, s as ag, t as ah } from "./chunk-ZJQM76WU.js";
import { a as aj } from "./chunk-22EERFU2.js";
import { A as ak, x as al } from "./chunk-DUIZS5LM.js";
var Yi = Object.freeze({
    Register: 900,
    Reply: 901,
    Capture: 902,
    Charm: 903,
    Exit: 904,
    Rank: 905,
    MyRank: 906,
    Top10: 907,
    Bag: 908,
    Claim: 909,
    BagMove: 910,
  }),
  qi = Object.freeze({
    Confirm: 920,
    Status: 921,
    CaptureBar: 922,
    CaptureResult: 923,
    InfoFlag: 924,
    ResultFlag: 925,
    Flags: 926,
    InfoPk: 927,
    ResultPk: 928,
    Team: 929,
    Charm: 930,
    CharmGone: 931,
    Rank: 932,
    MyRank: 933,
    Bag: 934,
    Prestige: 936,
    Countdown: 937,
  }),
  $t = 2,
  ct = 6,
  B = 400,
  dt = 429;
function ut(am) {
  return am >= B && am <= dt;
}
var M = 1,
  j = 2,
  Pt = 1,
  Ft = 2,
  Ht = 0,
  jt = 1,
  Li = 2,
  Dt = 20222,
  Yt = 20215;
function Xi(am) {
  let an = {
    kind: am.u8(),
    leader: am.str(),
    level: am.i32(),
    guild: am.str(),
    party: am.u8(),
    head: am.u8(),
    members: [],
  };
  for (let ao = am.u8(); ao > 0 && !am.bad; ao--)
    an.members.push({ name: am.str(), level: am.i32(), party: am.u8(), state: am.u8() });
  return an;
}
function Ot(am, an) {
  let ao = { score: am.i32(), objective: am.u8(), members: [] };
  for (let ap = am.u8(); ap > 0 && !am.bad; ap--)
    ao.members.push({
      name: am.str(),
      kills: am.i32(),
      deaths: am.i32(),
      flags: an ? am.i32() : 0,
      online: am.u8() === 1,
    });
  return ao;
}
function Ui(am, an) {
  let ao = Ot(am, an),
    ap = Ot(am, an);
  return {
    flagMap: an,
    yellow: ao,
    blue: ap,
    remain: am.i16(),
    expPerMin: am.i32(),
    zqPerMin: am.i32(),
  };
}
function Wi(am, an) {
  let ao = { flagMap: an, rows: [], yellow: 0, blue: 0, winner: -1, mine: Li, reward: null };
  for (let ap = am.u8(); ap > 0 && !am.bad; ap--) {
    let aq = {
      name: am.str(),
      team: am.u8(),
      flags: an ? am.i32() : 0,
      rate: am.i32(),
      kills: am.i32(),
      deaths: am.i32(),
    };
    (am.u8(), ao.rows.push(aq));
  }
  return (
    (ao.yellow = am.i32()),
    (ao.blue = am.i32()),
    an || (ao.winner = am.u8()),
    (ao.mine = am.u8()),
    (ao.reward = {
      exp: am.f64(),
      expDay: am.f64(),
      expMax: am.f64(),
      zq: am.i32(),
      zqDay: am.i32(),
      zqMax: am.i32(),
      sw: am.i32(),
      swDay: am.i32(),
      swMax: am.i32(),
    }),
    ao
  );
}
function Gi(am) {
  let an = [];
  for (let ao = am.u8(); ao > 0 && !am.bad; ao--)
    an.push({
      id: am.u32(),
      monsterId: am.i32(),
      owner: am.u8(),
      x: am.i16(),
      y: am.i16(),
      name: am.str(),
      model: am.i32(),
    });
  return an;
}
function Ki(am) {
  return {
    id: am.u32(),
    monsterId: am.i32(),
    x: am.i16(),
    y: am.i16(),
    name: am.str(),
    model: am.i32(),
  };
}
function Ji(am) {
  let an = { pages: am.u8(), mine: am.u8(), rows: [] };
  for (let ao = am.u8(); ao > 0 && !am.bad; ao--)
    an.rows.push({ id: am.i32(), name: am.str(), score: am.i32(), rank: am.i16() });
  return an;
}
function Zi(am, an) {
  let ao = {
    line: am.u8(),
    exp: am.f64(),
    prestige: am.i32(),
    copper: am.i32(),
    zhenqi: am.i16(),
    items: [],
  };
  for (let ap = am.u16(); ap > 0 && !am.bad; ap--) {
    let aq = an(am);
    !am.bad && ut(aq.slot) && ao.items.push(aq);
  }
  return ao;
}
var Mi = new Set([
  "BossFubenDashengguan",
  "BossFubenGumu",
  "BossFubenHuashan",
  "BossFubenJueqingdidong",
  "BossFubenJueqinggu",
  "BossFubenJueqingshenjian",
  "BossFubenNiujiacun",
  "BossFubenShendiaogu",
  "BossFubenTaohuadao",
  "BossFubenXiangyangzhanchang",
  "BossFubenZhongnanhoushan",
  "BossFubenZhongnanshan",
  "BossFubenZhongnanshanxia",
  "aojian2-niujiacun",
  "babaililianying2",
  "baihutang",
  "baituoshan",
  "baituoshanxia",
  "bangpaijindi",
  "bangpaizhudi",
  "bingqifang",
  "biwudao",
  "biwuleitai01",
  "biwuleitai02",
  "biwuleitai03",
  "biwuzhaoqin",
  "cangbaoge",
  "cangjinggeshangceng",
  "chongyanggongdadian",
  "dafo",
  "dashengguan",
  "digongerceng",
  "digongercengwaijia",
  "digongsanceng",
  "digongyiceng",
  "diwangbaoku",
  "donghaibuyu",
  "dongxue02",
  "fuzi",
  "gumu",
  "haidixunbao",
  "huangtubayemidao",
  "huashan",
  "huashanzhidian",
  "hushuitiaoyue",
  "jueqingdidong",
  "jueqinggu",
  "jueqinggudadian",
  "jueqingshenjian",
  "kuafuleitai",
  "kuafulunjiantai",
  "kunlun",
  "liangyizhen",
  "lianyu",
  "lianzhan",
  "lujiazhuangdatang",
  "lunjiantai",
  "lvseban-gumu",
  "lvseban-niujiacun",
  "lvseban-xiangyangcheng",
  "lvseban-xiangyangzhanchang",
  "lvseban-xinshoucun",
  "lvseban-xuyuanfuben",
  "machang",
  "machang02",
  "migong",
  "minzhaikefang",
  "minzhaixiangfang",
  "minzhaizhengting",
  "moxuezhanchang",
  "niujiacun",
  "shandong",
  "shendiaogu",
  "shizizhen",
  "shouweishendiaofeng",
  "shouweishendiaofeng-heitian",
  "songmengzhanchang",
  "taohuadao",
  "tianguan",
  "tiaoyue",
  "wangzhezhibang",
  "wanshoushanzhuang",
  "wohucanglong",
  "xiangyangcheng",
  "xiangyangfu",
  "xiangyangfukefang",
  "xiangyangjiuguan",
  "xiangyangqingrenjie",
  "xiangyangzhanchang",
  "xinshoucun02",
  "xuanmei",
  "xuanyatiaoshu",
  "xuesechengbao",
  "yitiandatu",
  "yiyu",
  "yuanyueshanzhuangdierceng",
  "yuanyueshanzhuangdisanceng",
  "yuanyueshanzhuangdiyiceng",
  "yucun",
  "yuntaizhen",
  "zhanchang",
  "zhizhanzhishang",
  "zhizhanzhishangmidao",
  "zhongnanhoushan",
  "zhongnanshan",
  "zhongnanshanxia",
  "zhuxianjianzhen",
  "zunrongwanbaoge",
]);
function qt(am) {
  return Mi.has(am);
}
function Xt(am) {
  return "smallMap/hd/" + am + ".jpg";
}
var W = al("/art/program526/skin/ui.tse/"),
  E = 142,
  A = 124,
  p = 25,
  Ut = 0.1,
  gt = 8,
  _i = W + "ui.map.cutline.0.png",
  Si = W + "ui.map.cutline.1.png",
  Ei = W + "ui.map.cutline.2.png",
  Ai = W + "ui.map.cutline.4.png",
  Ci = W + "ui.map.cutline.11.png",
  D,
  ft,
  mt,
  g,
  b = null,
  k = null,
  Jt = !1,
  V = 1,
  Zt = null,
  Vt = null,
  X = null,
  Qt = null,
  ti = null,
  U = null,
  ii = 0,
  pt = !1,
  Q = [],
  Y = null,
  $ = 0,
  P = 0,
  S = -1,
  O = -1,
  ei = 0,
  bt = 1,
  xt = 1,
  x = { scaleX: 0, scaleY: 0, cx: 0, cy: 0, offX: 0, offY: 0 },
  ni = [],
  si = [];
function v(am, an) {
  let ao = document.createElement(am);
  return ((ao.className = an), ao);
}
function wt(am, an, ao, ap, aq, ar) {
  let as = am / (ao * p),
    au = an / (ap * p),
    av = (Math.max(aq, 0) + 0.5) * p * as,
    aw = (Math.max(ar, 0) + 0.5) * p * au,
    ax = Math.max(0, Math.min(am - E, av - E / 2)),
    ay = Math.max(0, Math.min(an - A, aw - A / 2));
  return { scaleX: as, scaleY: au, cx: av, cy: aw, offX: ax, offY: ay };
}
function re() {
  return k && x.scaleX > 0
    ? { scaleX: x.scaleX, scaleY: x.scaleY, offX: x.offX, offY: x.offY }
    : null;
}
function Ri(am, an, ao, ap, aq) {
  if (!(am.scaleX > 0) || !(am.scaleY > 0)) return null;
  let ar = Math.floor((an + am.offX) / am.scaleX / p),
    as = Math.floor((ao + am.offY) / am.scaleY / p);
  return ar < 0 || as < 0 || ar >= ap || as >= aq ? null : { tx: ar, ty: as };
}
function Ti(am) {
  let an = Math.max(0.25, Math.min(4, am > 0 ? am : 1));
  return { w: Math.max(1, Math.round(E * an)), h: Math.max(1, Math.round(A * an)) };
}
function Wt(am, an) {
  !g ||
    !(am > 0 && an > 0) ||
    (g.width === am && g.height === an) ||
    ((g.width = am), (g.height = an), (bt = am / E), (xt = an / A), I());
}
function Ii() {
  let am = () => {
    let an = Ti((typeof window < "u" && window.devicePixelRatio) || 1);
    Wt(an.w, an.h);
  };
  if ((am(), typeof ResizeObserver == "function"))
    try {
      new ResizeObserver((an) => {
        let ao = an[0].devicePixelContentBoxSize;
        ao && ao[0] && ao[0].inlineSize > 0 ? Wt(ao[0].inlineSize, ao[0].blockSize) : am();
      }).observe(g, { box: "device-pixel-content-box" });
      return;
    } catch {}
  typeof window < "u" &&
    typeof window.addEventListener == "function" &&
    window.addEventListener("resize", am);
}
function Gt(am, an, ao, ap) {
  let aq = v("button", am);
  return (
    (aq.type = "button"),
    aq.setAttribute("aria-label", an),
    aq.addEventListener("click", () => {
      (aq.blur(), ap());
    }),
    a5(aq, ao, "is-white"),
    aq
  );
}
function q(am) {
  if (typeof Image != "function") return null;
  let an = new Image();
  return ((an.onload = () => I()), (an.src = am), an);
}
function yt(am) {
  return am !== null && am.complete && am.naturalWidth > 0;
}
function le(am) {
  ((D = v("div", "minimap-panel hidden")),
    (mt = v("div", "minimap-pos")),
    (ft = v("div", "minimap-scene-name")),
    (g = v("canvas", "minimap-canvas")),
    (g.width = E),
    (g.height = A),
    (b = typeof g.getContext == "function" ? g.getContext("2d") : null));
  let an = v("div", "minimap-body"),
    ao = Gt(
      "minimap-zhengfu",
      "Thông tin BOSS",
      () => 'Xem tin "Chiến trường và Lôi đài liên server"',
      () => {
        a7() || aj.emit("daily:open", { panel: "boss" });
      },
    ),
    ap = Gt(
      "minimap-players",
      "Ẩn / hiện người chơi khác",
      () => [
        {
          text: 'Nhấp "ẩn" hoặc "hiện" tên và nhân vật\nKhi máy tính bị chậm, hãy ẩn hình ảnh để máy chạy nhanh hơn\n',
          tone: "is-green",
        },
        {
          text: 'Muốn "ẩn/hiện" hình ảnh người khác dùng phím E\nMuốn "ẩn/hiện" tên người khác dùng phím I',
          tone: "is-yellow",
        },
      ],
      () => aj.emit("ui:players", { hide: !ap.classList.contains("is-hide") }),
    );
  (aj.on("settings:changed", ({ key: ay, value: az }) => {
    ay === "hidePlayers" && ap.classList.toggle("is-hide", !!az);
  }),
    an.append(g, v("div", "minimap-frame"), ao, ap));
  let aq = v("button", "minimap-line hidden");
  ((aq.type = "button"),
    aq.addEventListener("click", () => {
      (aq.blur(), a6("line"));
    }),
    a5(
      aq,
      () => [
        { text: "Nhấp chuyển kênh\n" },
        {
          text: "Kênh xếp theo số người online\nKênh xếp càng về cuối càng đông\nBạn nên vào kênh vắng người",
          tone: "is-green",
        },
      ],
      "is-white",
    ));
  let ar = (ay) => {
    ((aq.textContent = ay), aq.classList.toggle("hidden", ay === ""));
  };
  (aj.on("ui:enter", (ay) =>
    ar(ay && ay.channel && ay.channel.name ? String(ay.channel.name) : ""),
  ),
    aj.on("self:channel", (ay) => ar(ay && ay.name ? String(ay.name) : "")));
  let as = v("button", "minimap-hide");
  ((as.type = "button"),
    as.setAttribute("aria-label", "Thu/Phóng bản đồ"),
    as.addEventListener("click", () => {
      (as.blur(), D.classList.toggle("is-collapsed"));
    }),
    a5(as, () => "Thu/Phóng bản đồ", "is-white"));
  let au = v("div", "minimap-maintip hidden");
  ((au.textContent = "Bảo trì · IP được vào"),
    aj.on("self:maintip", (ay) => au.classList.toggle("hidden", !(ay && ay.on))));
  let av = v("div", "minimap-count hidden");
  (a5(av, () => "Số người đang ở bản đồ này (kênh đang chơi)", "is-white"),
    aj.on("map:count", (ay) => {
      let az = ay && Number.isFinite(ay.count) ? Math.max(0, Math.floor(ay.count)) : -1;
      az < 0 ||
        ((av.textContent = az + " người"),
        av.classList.remove("hidden"),
        av.classList.toggle("minimap-count-yellow", az >= 50 && az <= 80),
        av.classList.toggle("minimap-count-red", az > 80));
    }),
    aj.on("scene:enter", () => av.classList.add("hidden")),
    an.append(av),
    D.append(v("div", "minimap-bar"), an, mt, ft, as, aq, au),
    am.appendChild(D),
    Ii(),
    (Zt = q(_i)),
    (Vt = q(Si)),
    (X = q(Ei)),
    (Qt = q(Ai)),
    (ti = q(Ci)));
  let aw = (ay) => {
      let az = g.getBoundingClientRect();
      return {
        px: ((ay.clientX - az.left) / az.width) * E,
        py: ((ay.clientY - az.top) / az.height) * A,
      };
    },
    ax = (ay) => {
      let { px: az, py: aA } = aw(ay);
      Y = Kt(Q, x, az, aA);
      let aB = ai();
      pt =
        !!aB &&
        x.scaleX > 0 &&
        Math.hypot(aB.x * p * x.scaleX - x.offX - az, aB.y * p * x.scaleY - x.offY - aA) <= gt;
    };
  (g.addEventListener("mouseenter", ax),
    g.addEventListener("mousemove", ax),
    g.addEventListener("mouseleave", () => {
      ((Y = null), (pt = !1));
    }),
    a5(g, () => (Y ? Y.name + " - thành viên đội" : pt ? "Du Long Đao" : ""), "is-white"),
    aj.on("siege:wuqi", (ay) => {
      ((U = ay), I());
    }),
    aj.on("team:dots", ({ dots: ay }) => {
      ((Q = ay), (Y = null), I());
    }),
    g.addEventListener("click", (ay) => {
      if (!$ || !P) return;
      if (ab()) {
        let { px: aD, py: aE } = aw(ay);
        if (Kt(Q, x, aD, aE)) return;
        let aF = document.querySelector(".wm-open-btn");
        aF && aF.click();
        return;
      }
      let az = g.getBoundingClientRect(),
        aA = ((ay.clientX - az.left) / az.width) * E,
        aB = ((ay.clientY - az.top) / az.height) * A,
        aC = Ri(x, aA, aB, $, P);
      aC && aj.emit("ui:goto", aC);
    }),
    aj.on("scene:enter", (ay) => {
      if (
        ((ii = ay.id),
        (U = null),
        ($ = ay.w),
        (P = ay.h),
        (ni = ay.trans || []),
        (si = ay.npcs || []),
        (S = -1),
        (O = -1),
        (ft.textContent = "[" + ay.name + "]"),
        ab())
      ) {
        let az = ak("img/brand/m-bd-" + ay.pathName + ".webp");
        qt(ay.pathName) ? tt(Xt(ay.pathName), !1, 4, az) : tt(az, !0);
      } else tt("smallMap/" + ay.pathName + ".jpg", !1);
      D.classList.remove("hidden");
    }),
    aj.on("self:pos", ({ tx: ay, ty: az }) => {
      (S >= 0 &&
        (ay !== S || az !== O) &&
        Math.abs(ay - S) <= 1 &&
        Math.abs(az - O) <= 1 &&
        (ei = Math.atan2(ay - S, O - az)),
        (S = ay),
        (O = az),
        (mt.textContent = ay + ":" + az),
        I());
    }));
}
function tt(am, an, ao = 1, ap = "") {
  if (
    ((Jt = an),
    (V = ao),
    (x = { scaleX: 0, scaleY: 0, cx: 0, cy: 0, offX: 0, offY: 0 }),
    typeof Image != "function")
  ) {
    k = null;
    return;
  }
  let aq = new Image();
  ((k = aq),
    (aq.onload = () => {
      k === aq && I();
    }),
    (aq.onerror = () => {
      if (k === aq) {
        if (ap) {
          tt(ap, !0);
          return;
        }
        ((k = null), I());
      }
    }),
    an ? (aq.src = am) : af(aq, am));
}
function Kt(am, an, ao, ap) {
  if (!(an.scaleX > 0)) return null;
  let aq = null,
    ar = gt * gt;
  for (let as of am) {
    let au = (as.tx + 0.5) * p * an.scaleX - an.offX - ao,
      av = (as.ty + 0.5) * p * an.scaleY - an.offY - ap,
      aw = au * au + av * av;
    aw <= ar && ((ar = aw), (aq = as));
  }
  return aq;
}
function ai() {
  return U && U.scene === ii ? U : null;
}
function Z(am, an, ao) {
  yt(am) &&
    b.drawImage(am, Math.round(an - am.naturalWidth / 2), Math.round(ao - am.naturalHeight / 2));
}
function I() {
  if (
    !b ||
    (typeof b.setTransform == "function" && b.setTransform(bt, 0, 0, xt, 0, 0),
    (b.imageSmoothingEnabled = bt < 1 || xt < 1),
    (b.fillStyle = "#000"),
    b.fillRect(0, 0, E, A),
    !$ || !P || !yt(k))
  )
    return;
  let am = Jt,
    an = am ? $ * p * Ut : k.naturalWidth / V,
    ao = am ? P * p * Ut : k.naturalHeight / V;
  x = wt(an, ao, $, P, S, O);
  let { scaleX: ap, scaleY: aq, cx: ar, cy: as, offX: au, offY: av } = x;
  am || V > 1
    ? ((b.imageSmoothingEnabled = !0), b.drawImage(k, -Math.round(au), -Math.round(av), an, ao))
    : b.drawImage(k, -Math.round(au), -Math.round(av));
  for (let ax of ni) Z(Zt, (ax.x + 0.5) * p * ap - au, (ax.y + 0.5) * p * aq - av);
  for (let ay of si) Z(Vt, (ay.x + 0.5) * p * ap - au, (ay.y + 0.5) * p * aq - av);
  for (let az of Q) Z(Qt, (az.tx + 0.5) * p * ap - au, (az.ty + 0.5) * p * aq - av);
  let aw = ai();
  (aw && Z(ti, aw.x * p * ap - au, aw.y * p * aq - av),
    S >= 0 &&
      yt(X) &&
      (b.save(),
      b.translate(Math.round(ar - au), Math.round(as - av)),
      b.rotate(ei),
      b.drawImage(X, -X.naturalWidth / 2, -X.naturalHeight / 2),
      b.restore()));
}
var oi = { 1: "Thiếu Lâm", 2: "Toàn Chân", 3: "Cổ Mộ", 4: "Đào Hoa" };
function Ni(am) {
  return "ui.login.head.head_" + String(am).split("").join("_");
}
function G(am, an, ao) {
  am.replaceChildren();
  for (let ap of String(Math.max(0, Math.floor(ao)))) {
    let aq = f("img", "ar-digit");
    ((aq.alt = ap),
      (aq.draggable = !1),
      (aq.src = ah(ag.UI, "ui.jingjichang." + an + "." + ap)),
      am.append(aq));
  }
}
var ri = class {
    constructor(am, an, ao) {
      ((this.t = an), (this.reply = ao), (this.timer = 0), (this.left = 0));
      let { win: ap, body: aq } = m("second-btn", "ar-confirm", an("#竞技场报名"), () => {
        (this.reply(!1), this.close());
      });
      ((this.win = ap),
        (this.head = d(f("div", "ar-cf-head"), 23, 13)),
        (this.leader = d(f("div", "ar-label ar-green"), 124, 16)),
        (this.level = d(f("div", "ar-label"), 243, 16)),
        (this.guild = d(f("div", "ar-label ar-blue"), 124, 43)),
        (this.party = d(f("div", "ar-label"), 243, 43)),
        (this.count = d(f("div", "ar-label ar-yellow", "15"), 265, 180)));
      let ar = d(f("div", "ar-label ar-cf-tips"), 15, 101);
      (n(
        ar,
        "<font color='" +
          o.ORANGE +
          "\x27>" +
          an("#报名后您将会随机遇到来自于其他区服玩家的战斗") +
          "</font><br><font color='" +
          o.BLUE50 +
          "\x27>" +
          an("#在竞技场中您将获得声望与人物经验。声望可用于兑换声望商店中的装备与商城道具.") +
          "</font><br><font color='" +
          o.RED +
          "\x27>" +
          an(
            "#建议您打开“征服”面板，将需要进入竞技场的药品拖入跨服背包中，否则进入跨服后将无药可用.",
          ) +
          "</font>",
      ),
        (this.agree = d(
          h("ar-btn", an("#同意"), () => this.reply(!0)),
          70,
          209,
        )),
        (this.refuse = d(
          h("ar-btn", an("#拒绝"), () => this.reply(!1)),
          190,
          209,
        )),
        aq.append(
          d(f("div", "ar-cf-bg"), 10, 2),
          this.head,
          d(f("div", "ar-label", an("#队长") + "："), 70, 16),
          this.leader,
          d(f("div", "ar-label", an("#等级") + "："), 206, 16),
          this.level,
          d(f("div", "ar-label", an("#帮派") + "："), 70, 43),
          this.guild,
          d(f("div", "ar-label", an("#门派") + "："), 206, 43),
          this.party,
          d(f("div", "ar-label ar-red", an("#邀请您与他一起参与跨服竞技场")), 12, 81),
          ar,
          d(f("div", "ar-label ar-green", an("#请问您是否同意传送")), 20, 180),
          d(f("div", "ar-label ar-yellow", an("#倒计时") + "："), 200, 180),
          this.count,
          this.agree,
          this.refuse,
        ));
      let as = m("second", "ar-cf-side", an("#队员列表"), null, { drag: !1 });
      (as.win.classList.remove("hidden"),
        (this.list = f("div", "ar-cf-list")),
        as.body.append(
          d(f("div", "ar-cf-list-bg"), 6, 2),
          d(
            f(
              "div",
              "ar-label ar-blue50 ar-cf-list-head",
              an("InstancePortalProcessionListPanel#0"),
            ),
            14,
            10,
          ),
          this.list,
        ),
        ap.append(as.win),
        am.append(ap));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["show"](am) {
      (this.visible || this.win.classList.remove("hidden"),
        ac(this.win),
        this.timer || this.startTimer(),
        (this.head.style.backgroundImage = am.head
          ? 'url("' + (aa(am.head) || ah(ag.LOGIN, Ni(am.head))) + "\x22)"
          : ""),
        (this.leader.textContent = l(am.leader)),
        (this.level.textContent = String(am.level)),
        (this.guild.textContent = am.guild),
        (this.party.textContent = oi[am.party] || ""),
        this.list.replaceChildren());
      for (let an of am.members) {
        let ao = f("div", "ar-cf-row"),
          ap =
            an.state === Pt
              ? ["ar-green", this.t("#同意")]
              : an.state === Ft
                ? ["ar-red", this.t("#拒绝")]
                : ["", this.t("ProcessionListRender#1")];
        (ao.append(
          f("span", "ar-cf-c1", l(an.name)),
          f("span", "ar-cf-c2", an.level + this.t("#级")),
          f("span", "ar-cf-c3", oi[an.party] || ""),
          f("span", "ar-cf-c4 " + ap[0], ap[1]),
        ),
          this.list.append(ao));
      }
      this.fit();
    }
    ["fit"]() {
      if (!ad()) return;
      ae(this.win);
      let am = Number.parseFloat(this.win.style.scale) || 1,
        an = this.win.querySelector(".ar-cf-side"),
        ao = an ? (an.offsetWidth * am) / 2 : 0,
        ap = Number.parseFloat(this.win.style.left) || 0;
      this.win.style.left = Math.round(Math.max(4, ap - ao)) + "px";
    }
    ["startTimer"]() {
      ((this.left = 15),
        (this.count.textContent = String(this.left)),
        (this.timer = window.setInterval(() => {
          (this.left--,
            (this.count.textContent = String(this.left)),
            this.left <= 0 && this.stopTimer());
        }, 1000)));
    }
    ["stopTimer"]() {
      this.timer && (window.clearInterval(this.timer), (this.timer = 0));
    }
    ["close"]() {
      (this.stopTimer(), this.win.classList.add("hidden"));
    }
  },
  li = class {
    constructor(am, an, ao) {
      this.t = an;
      let { win: ap, body: aq } = m("second-btn", "ar-result", an("#竞技结果"), null);
      ((this.win = ap),
        (this.col4 = d(f("div", "ar-label", an("#曾占领旗帜数")), 204, 5)),
        (this.list = f("div", "ar-rs-list")),
        (this.yellowLabel = d(f("div", "ar-label ar-orange", an("#黄队最终占旗数")), 17, 129)),
        (this.blueLabel = d(f("div", "ar-label ar-orange", an("#蓝队最终占旗数")), 17, 172)),
        (this.yellowNum = d(f("div", "ar-digits"), 44, 150)),
        (this.blueNum = d(f("div", "ar-digits"), 44, 194)),
        (this.text = d(f("div", "ar-label ar-rs-text"), 122, 128)),
        aq.append(
          d(f("div", "ar-rs-bg"), 7.5, 2),
          d(f("div", "ar-label", an("#排名")), 16, 5),
          d(f("div", "ar-label", an("#角色名")), 72, 5),
          d(f("div", "ar-label", an("#所属队伍")), 139, 5),
          this.col4,
          d(f("div", "ar-label", an("#胜率")), 292, 5),
          d(f("div", "ar-label", an("#击败玩家数")), 340, 5),
          d(f("div", "ar-label", an("#被击败次数")), 418, 5),
          this.list,
          this.yellowLabel,
          this.blueLabel,
          this.yellowNum,
          this.blueNum,
          this.text,
          h("ar-btn ar-rs-exit", an("#退出竞技"), () => {
            (ao(), this.close());
          }),
        ),
        am.append(ap));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["show"](am) {
      let an = this.t;
      ((this.col4.textContent = an(am.flagMap ? "#曾占领旗帜数" : "#胜负状态")),
        (this.yellowLabel.textContent = an(am.flagMap ? "#黄队最终占旗数" : "#黄队击败对手数")),
        (this.blueLabel.textContent = an(am.flagMap ? "#蓝队最终占旗数" : "#蓝队击败对手数")),
        this.list.replaceChildren(),
        am.rows.forEach((as, au) => {
          let av = 2;
          am.flagMap
            ? am.yellow !== am.blue && (av = (as.team === M) == am.yellow > am.blue ? 1 : 0)
            : am.winner > 0 && (av = as.team === am.winner ? 1 : 0);
          let aw = am.flagMap
              ? String(as.flags)
              : an(av === 1 ? "#战胜" : av === 0 ? "#战败" : "#战平"),
            ax = f("div", "ar-rs-row " + (as.team === M ? "ar-yellow" : "ar-blue"));
          (ax.append(
            f("span", "ar-rs-c1", String(au + 1)),
            f("span", "ar-rs-c2", l(as.name)),
            f("span", "ar-rs-c3", an(as.team === M ? "#黄队" : "#蓝队")),
            f("span", "ar-rs-c4", aw),
            f("span", "ar-rs-c5", Math.floor(as.rate / 100) + "%"),
            f("span", "ar-rs-c6", String(as.kills)),
            f("span", "ar-rs-c7", String(as.deaths)),
          ),
            this.list.append(ax));
        }),
        this.tween("huang", this.yellowNum, am.yellow),
        this.tween("lan", this.blueNum, am.blue));
      let ao = am.reward,
        ap = (as, au, av, aw) =>
          "" +
          an(as) +
          au +
          "(" +
          an("#本场") +
          ")/" +
          av +
          "(" +
          an("#今日") +
          ")/" +
          aw +
          "(" +
          an("#今日上限") +
          ")<br>",
        aq =
          ap("#经验：", ao.exp, ao.expDay, ao.expMax) +
          ap("#真气：", ao.zq, ao.zqDay, ao.zqMax) +
          ap("#论剑声望：", ao.sw, ao.swDay, ao.swMax) +
          an("#竞技收益已全部进入跨服包裹，返回原服后可领"),
        ar;
      (am.mine === jt
        ? (ar =
            "<font color='" +
            o.GREEN +
            "\x27>" +
            an("JingjiResultPanel#恭喜，您所在队伍本次竞技胜利") +
            "<br>" +
            aq +
            "</font>")
        : am.mine === Ht
          ? (ar =
              "<font color='" +
              o.ORANGE +
              "\x27>" +
              an("JingjiResultPanel#很遗憾，您所在队伍本次竞技失败") +
              an("#您额外获得安慰奖：") +
              "<br>" +
              aq +
              "</font>")
          : (ar =
              "<font color='" +
              o.WHITE +
              "\x27>" +
              an("JingjiResultPanel#您所在队伍本次竞技战平") +
              "<br>" +
              aq +
              "</font>"),
        n(this.text, ar),
        this.win.classList.remove("hidden"),
        ac(this.win),
        ae(this.win));
    }
    ["tween"](am, an, ao) {
      let ap = am === "huang" ? "yellowRun" : "blueRun";
      if ((this[ap] && (window.cancelAnimationFrame(this[ap]), (this[ap] = 0)), !(ao > 0))) {
        G(an, am, 0);
        return;
      }
      let aq = (ao / zi) * 1000,
        ar = performance.now(),
        as = -1,
        au = (av) => {
          let aw = Math.min(Math.max((av - ar) / aq, 0), 1),
            ax = aw >= 1 ? ao : Math.floor(ao * Math.sqrt(1 - (aw - 1) * (aw - 1)));
          (ax !== as && ((as = ax), G(an, am, ax)),
            (this[ap] = aw < 1 ? window.requestAnimationFrame(au) : 0));
        };
      au(ar);
    }
    ["close"]() {
      for (let am of ["yellowRun", "blueRun"])
        this[am] && (window.cancelAnimationFrame(this[am]), (this[am] = 0));
      this.win.classList.add("hidden");
    }
  },
  zi = 4,
  hi = class {
    constructor(am, an, ao) {
      ((this.t = an),
        (this.node = f("div", "ar-hud hidden")),
        (this.box = f("div", "ar-hud-box")),
        (this.text = f("div", "ar-hud-text")),
        this.box.append(this.text, h("ar-btn ar-hud-bag", an("#打开跨服包裹"), ao)),
        (this.toggle = h("ar-hud-toggle", "", () => {
          let ap = this.node.classList.toggle("is-folded");
          this.toggle.setAttribute("aria-label", ap ? "Mở" : "Thu gọn");
        })),
        this.toggle.setAttribute("aria-label", "Thu gọn"),
        this.node.append(this.box, this.toggle),
        am.append(this.node));
    }
    get ["visible"]() {
      return !this.node.classList.contains("hidden");
    }
    ["hide"]() {
      this.node.classList.add("hidden");
    }
    ["set"](am) {
      let an = this.t,
        ao = am.flagMap;
      this.text.replaceChildren();
      let ap = (au, av) => this.text.append(f("div", au, av)),
        aq = (au, av, aw) => {
          let ax = f("div", au);
          (n(ax, an(av), [aw.score, aw.objective]), this.text.append(ax));
          for (let ay of aw.members) {
            let az =
              "\x20\x20" +
              ay.name +
              "\x20\x20" +
              an("#胜：") +
              ay.kills +
              "\x20\x20" +
              an("#败：") +
              ay.deaths;
            (ao && (az += "\x20\x20" + an("#占：") + ay.flags), ap(ay.online ? au : "ar-gray", az));
          }
        };
      (aq(
        "ar-yellow",
        ao ? "KuaFuLunJian3v3GuiZheCanvas#黄队占旗" : "KuaFuLunJian3v3GuiZheCanvas#黄队杀人",
        am.yellow,
      ),
        aq(
          "ar-blue",
          ao ? "KuaFuLunJian3v3GuiZheCanvas#蓝队占旗" : "KuaFuLunJian3v3GuiZheCanvas#蓝队杀人",
          am.blue,
        ));
      let ar = f("div", "ar-red");
      (n(ar, an("KuaFuLunJian3v3GuiZheCanvas#竞技场剩余时间倒计时"), [
        Math.floor(am.remain / 60),
        am.remain % 60,
      ]),
        this.text.append(ar),
        ap(
          "ar-green",
          an(
            ao
              ? "#剩余时间结束时占旗数高的一方胜出获得胜利奖"
              : "#剩余时间结束时击败对手数高的一方胜出获得胜利奖",
          ),
        ),
        ap(
          "ar-green",
          an(
            ao
              ? "#占旗数低的一方获得安慰奖；战平则双方均获安慰奖"
              : "#击败对手数低的一方获得安慰奖；战平则双方均获安慰奖",
          ),
        ),
        ap("ar-purple", an("#分出胜负前强制退出者未来1小时内将无法再次进场")));
      let as = f("div", "ar-purple");
      (n(as, an("KuaFuLunJian3v3GuiZheCanvas#在竞技场中您将每分钟获得经验"), [
        am.expPerMin,
        am.zqPerMin,
      ]),
        this.text.append(as),
        this.node.classList.remove("hidden"));
    }
  },
  ci = class {
    constructor(am) {
      ((this.node = f("div", "ar-vs hidden")),
        (this.yellow = d(f("div", "ar-digits"), 15, 33)),
        (this.blue = d(f("div", "ar-digits"), 125, 33)),
        this.node.append(this.yellow, this.blue),
        am.append(this.node));
    }
    get ["visible"]() {
      return !this.node.classList.contains("hidden");
    }
    ["set"](am, an) {
      (G(this.yellow, "huang", am), G(this.blue, "lan", an), this.node.classList.remove("hidden"));
    }
    ["hide"]() {
      this.node.classList.add("hidden");
    }
  },
  Bi = ah(ag.UI, 2113),
  Oi = ah(ag.UI, 2117),
  di = class {
    constructor(am) {
      ((this.node = f("div", "ar-cast hidden")), (this.label = f("div", "ar-cast-text")));
      let an = f("div", "ar-cast-bar"),
        ao = f("img", "ar-cast-bg");
      ((ao.alt = ""), (ao.src = Bi), (this.clip = f("div", "ar-cast-clip")));
      let ap = f("img", "ar-cast-fill");
      ((ap.alt = ""),
        (ap.src = Oi),
        this.clip.append(ap),
        an.append(ao, this.clip),
        this.node.append(this.label, an),
        am.append(this.node),
        (this.timer = 0));
    }
    get ["visible"]() {
      return !this.node.classList.contains("hidden");
    }
    ["show"](am, an) {
      (this.hide(),
        (this.label.textContent = am),
        (this.clip.style.animationDuration = an + "ms"),
        this.node.classList.remove("hidden"),
        (this.timer = window.setTimeout(() => this.hide(), an)));
    }
    ["hide"]() {
      (this.timer && (window.clearTimeout(this.timer), (this.timer = 0)),
        this.node.classList.add("hidden"));
    }
  },
  ui = class {
    constructor(am, an, ao) {
      ((this.t = an),
        (this.seconds = 0),
        (this.timer = 0),
        (this.btn = h("ar-jing hidden", "", ao)),
        this.btn.setAttribute("aria-label", "Liên Đấu 3vs3"),
        (this.tip = f("div", "ar-tip ar-jing-tip hidden")),
        this.btn.addEventListener("pointerenter", () => {
          (this.drawTip(), this.tip.classList.remove("hidden"));
        }),
        this.btn.addEventListener("pointerleave", () => this.tip.classList.add("hidden")),
        am.append(this.btn, this.tip));
    }
    get ["visible"]() {
      return !this.btn.classList.contains("hidden");
    }
    ["drawTip"]() {
      n(
        this.tip,
        this.t(
          "SmallMap#本队伍参与跨服擂台的竞技中您是参战人员请注意若您退出队伍将会清除整支队伍的参战报名",
        ),
        [o.PURPLE50, o.RED, this.seconds, o.YELLOW, o.GREEN, o.SKY_BLUE],
      );
    }
    ["show"](am) {
      (this.hide(),
        (this.seconds = Math.max(0, am)),
        this.btn.classList.remove("hidden"),
        (this.timer = window.setInterval(() => {
          if (this.seconds <= 0) {
            (window.clearInterval(this.timer), (this.timer = 0));
            return;
          }
          (this.seconds--, this.tip.classList.contains("hidden") || this.drawTip());
        }, 1000)));
    }
    ["hide"]() {
      (this.timer && (window.clearInterval(this.timer), (this.timer = 0)),
        this.btn.classList.add("hidden"),
        this.tip.classList.add("hidden"));
    }
  },
  fi = 3,
  mi = 5,
  $i = 20000,
  pi = 25,
  Pi = 142,
  Fi = 124;
function Hi(am) {
  return "ui.map.cutline." + (am === M ? 17 : am === j ? 18 : 16);
}
function ji(am) {
  return am === M ? a1 : am === j ? a2 : a3;
}
function Di(am, an) {
  return an ? a3 : am === M ? a1 : a2;
}
var gi = class {
    constructor(am, an) {
      ((this.ctx = am),
        (this.api = an),
        (this.items = new Map()),
        (this.team = 0),
        (this.mates = new Set()),
        (this.roster = new Map()),
        (this.pending = null),
        (this.sceneInfo = null),
        (this.mapSize = null),
        (this.loadingPath = ""),
        (this.clickHook = null));
      let { scene: ao, bus: ap } = am;
      this.marks = f("div", "ar-marks");
      let aq = am.ui.querySelector(".minimap-panel");
      (aq && aq.append(this.marks),
        ap.on("team:state", ({ members: ar }) => {
          this.mates = new Set(ar || []);
        }),
        ap.on("scene:enter", (ar) => {
          (this.items.clear(),
            this.marks.replaceChildren(),
            (this.pending = null),
            (this.sceneInfo = ar),
            (this.mapSize = null));
        }),
        ap.on("self:pos", () => this.drawMarks()),
        this.hookClicks(),
        ao.hooks.update.unshift(() => this.update()));
    }
    ["hookClicks"]() {
      let am = this.ctx.game;
      if (this.clickHook !== null && am.onNpcClick === this.clickHook) return;
      let an = am.onNpcClick;
      ((this.clickHook = (ao) => {
        let ap = this.items.get(ao.id);
        ap ? this.act(ap) : an && an(ao);
      }),
        (am.onNpcClick = this.clickHook));
    }
    ["inArena"]() {
      let am = this.ctx.scene.info;
      return this.team !== 0 && !!am && (am.id === Dt || am.id === Yt);
    }
    ["setTeam"](am) {
      if (((this.team = am), this.roster.clear(), am !== 0)) {
        this.hookClicks();
        return;
      }
      this.clear();
      for (let an of this.ctx.scene.chars.values()) an.kind === a8 && (an.nameStyle = null);
    }
    ["setRoster"](am, an) {
      this.roster.clear();
      for (let ao of am) this.roster.set(ao.name, M);
      for (let ap of an) this.roster.set(ap.name, j);
    }
    ["clear"]() {
      for (let am of [...this.items.keys()]) this.remove(am);
      this.pending = null;
    }
    ["add"](am, an, ao) {
      let { scene: ap, avatars: aq } = this.ctx,
        ar = this.items.get(an.id);
      if (!ar || !ap.chars.has(an.id)) {
        ar && ar.mark && ar.mark.remove();
        let as = new e(an.id, a9);
        ((as.name = an.name),
          (as.cfgId = an.monsterId),
          (as.frameMonster = !0),
          as.setTile(an.x, an.y),
          (as.body = aq.acquire("clothes", "mid" + an.model, 5)),
          ap.add(as));
        let au = null;
        (am === "flag" &&
          ((au = f("img", "ar-mark hidden")),
          (au.alt = ""),
          (au.draggable = !1),
          this.marks.append(au)),
          (ar = { kind: am, c: as, owner: -1, x: an.x, y: an.y, mark: au }),
          this.items.set(an.id, ar));
      }
      ar.owner !== ao &&
        ((ar.owner = ao),
        (ar.c.nameStyle = am === "flag" ? ji(ao) : a4),
        ar.mark && (ar.mark.src = ah(ag.UI, Hi(ao))));
    }
    ["remove"](am) {
      let an = this.items.get(am);
      (an && (this.items.delete(am), an.mark && an.mark.remove(), this.ctx.scene.remove(am)),
        this.pending && this.pending.id === am && (this.pending = null));
    }
    ["setFlags"](am) {
      let an = new Set(am.map((ao) => ao.id));
      for (let [ao, ap] of [...this.items]) ap.kind === "flag" && !an.has(ao) && this.remove(ao);
      for (let aq of am) this.add("flag", aq, aq.owner);
      this.drawMarks();
    }
    ["addCharm"](am) {
      this.add("charm", am, 0);
    }
    ["act"](am) {
      let { game: an, scene: ao } = this.ctx,
        ap = ao.main;
      if (!ap || ap.dead) return;
      this.pending = { id: am.c.id, until: performance.now() + $i };
      let aq = am.kind === "flag" ? fi : mi;
      !ap.moving && Math.hypot(ap.tx - am.x, ap.ty - am.y) > aq && an.approach(am.c, 2);
    }
    ["update"]() {
      (this.walkToPending(), this.paintNames());
    }
    ["walkToPending"]() {
      let am = this.pending;
      if (!am) return;
      let an = this.items.get(am.id),
        ao = this.ctx.scene.main;
      if (!an || !ao || ao.dead || performance.now() > am.until) {
        this.pending = null;
        return;
      }
      let ap = this.ctx.game.jump;
      if (ao.moving || (ap && ap.isFlying(ao))) return;
      this.pending = null;
      let aq = an.kind === "flag" ? fi : mi;
      Math.hypot(ao.tx - an.x, ao.ty - an.y) > aq ||
        (an.kind === "flag" ? this.api.capture(am.id) : this.api.charm(am.id));
    }
    ["teamOf"](am) {
      let an = this.roster.get(am.name);
      if (an) return an;
      let ao = this.team === M ? j : M;
      return am.isSelf || this.mates.has(am.id) ? this.team : ao;
    }
    ["paintNames"]() {
      if (!this.inArena()) return;
      let am = this.ctx.scene,
        an = am.target,
        ao = am.visible;
      for (let ap = 0; ap < ao.length; ap++) {
        let aq = ao[ap];
        aq.kind === a8 && (aq.nameStyle = Di(this.teamOf(aq), !aq.isSelf && aq === an));
      }
    }
    ["drawMarks"]() {
      let am = !1;
      for (let ap of this.items.values())
        if (ap.mark) {
          am = !0;
          break;
        }
      if (!am || !this.sceneInfo) return;
      if (!this.mapSize) {
        this.loadMapSize();
        return;
      }
      let an = this.ctx.scene.main,
        ao = wt(
          this.mapSize.w,
          this.mapSize.h,
          this.sceneInfo.w,
          this.sceneInfo.h,
          an ? an.tx : 0,
          an ? an.ty : 0,
        );
      for (let aq of this.items.values()) {
        if (!aq.mark) continue;
        let ar = (aq.x + 0.5) * pi * ao.scaleX - ao.offX,
          as = (aq.y + 0.5) * pi * ao.scaleY - ao.offY,
          au = ar >= 0 && as >= 0 && ar <= Pi && as <= Fi;
        (aq.mark.classList.toggle("hidden", !au), au && d(aq.mark, Math.round(ar), Math.round(as)));
      }
    }
    ["loadMapSize"]() {
      let am = this.sceneInfo.pathName;
      if (this.loadingPath === am || typeof Image != "function") return;
      this.loadingPath = am;
      let an = new Image();
      ((an.onload = () => {
        this.sceneInfo &&
          this.sceneInfo.pathName === am &&
          ((this.mapSize = { w: an.naturalWidth, h: an.naturalHeight }), this.drawMarks());
      }),
        (an.onerror = () => {
          this.loadingPath === am && (this.loadingPath = "");
        }),
        af(an, "smallMap/" + am + ".jpg"));
    }
  },
  bi = 6,
  xi = 38,
  yi = class {
    constructor(am, an, ao) {
      ((this.t = an),
        (this.api = ao),
        (this.slots = new Map()),
        (this.inArena = !1),
        (this.dragging = 0),
        (this.dcUntil = 0),
        (this.hooked = !1));
      let { win: ap, body: aq } = m("panel-btn", "ar-bag", an("#跨服包裹"), () => this.close());
      ((this.win = ap),
        (this.left = d(f("div", "ar-label ar-orange ar-bag-col"), 14, 4)),
        (this.right = d(f("div", "ar-label ar-orange ar-bag-col"), 138, 22)),
        (this.grid = d(f("div", "ar-bag-slots"), 15, 100)),
        (this.views = []));
      for (let as = B; as <= dt; as++) {
        let au = C("ar-bag-slot"),
          av = as - B;
        ((au.slot = as),
          (au.root.style.left = (av % bi) * xi + "px"),
          (au.root.style.top = Math.floor(av / bi) * xi + "px"),
          this.bind(au),
          this.grid.append(au.root),
          this.views.push(au));
      }
      ((this.batchBtn = d(
        h("ar-btn", an("#批量存取"), () => ao.batch()),
        36,
        340,
      )),
        (this.claimBtn = d(
          h("ar-btn", an("#领取收益"), () => ao.claim()),
          135,
          340,
        )));
      let ar = d(f("div", "ar-label ar-green ar-bag-note"), 14, 294);
      (n(ar, an("KuafuLunjianBackpack#本包裹将与跨服战场连通1")),
        aq.append(
          d(f("div", "ar-bag-bg"), 10, 2),
          this.left,
          this.right,
          this.grid,
          this.batchBtn,
          this.claimBtn,
          ar,
        ),
        am.append(ap),
        this.set({ line: 1, exp: 0, prestige: 0, copper: 0, zhenqi: 0, items: [] }));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["open"]() {
      (this.hookStore(),
        this.syncButtons(),
        this.win.classList.remove("hidden"),
        ac(this.win),
        this.api.refresh(),
        this.inArena || this.api.bagOpen(),
        this.render());
    }
    ["close"]() {
      (this.win.classList.add("hidden"), this.tipHide(), this.menuHide());
    }
    ["hookStore"]() {
      let am = this.api.items();
      this.hooked ||
        !am ||
        typeof am.onChange != "function" ||
        ((this.hooked = !0),
        am.onChange((an) => {
          this.visible &&
            (an === "defs" ||
              an === "cooldown" ||
              (this.inArena && (an === "bag" || an === "self"))) &&
            this.render();
        }));
    }
    ["kuafu"]() {
      return this.inArena || !!(this.api.inCross && this.api.inCross());
    }
    ["syncButtons"]() {
      let am = !this.kuafu();
      (i(this.batchBtn, am), i(this.claimBtn, am));
    }
    ["menuHide"]() {
      let am = this.api.items();
      am && am.menu && am.menu.hide();
    }
    ["instAt"](am) {
      if (this.inArena) {
        let an = this.api.items(),
          ao = an && an.store;
        return (ao && ao.slots.get(a0 + am - B)) || null;
      }
      return this.slots.get(am) || null;
    }
    ["use"](am) {
      let an = this.api.items(),
        ao = this.instAt(am);
      if (!(!ao || !an)) {
        if (this.inArena) {
          an.actions && an.actions.useOne(a0 + am - B);
          return;
        }
        this.api.useCross(ao.id, am);
      }
    }
    ["destroy"](am) {
      let an = this.api.items(),
        ao = this.instAt(am),
        ap = ao && an ? an.def(ao.id) : void 0;
      ao && ap && an.actions && an.actions.askDestroy(am, { it: ao, def: ap });
    }
    ["press"](am, an, ao) {
      let ap = this.api.items(),
        aq = this.instAt(am);
      if (!ap || !aq) return;
      this.tipHide();
      let ar = Date.now();
      if (ar < this.dcUntil) {
        (this.menuHide(), this.use(am));
        return;
      }
      this.dcUntil = ar + u;
      let as = [];
      (s.includes(aq.id) || as.push({ label: t.USE, key: "USE", action: () => this.use(am) }),
        as.push({ label: t.DESTROY, key: "DESTROY", action: () => this.destroy(am) }),
        ap.menu && ap.menu.show(an, ao, as));
    }
    ["tipHide"]() {
      let am = this.api.items();
      am && am.tooltip && am.tooltip.hide();
    }
    ["setArena"](am) {
      let an = this.inArena;
      ((this.inArena = !!am), an && !this.inArena && this.visible && this.close());
      let ao = this.api.items();
      (ao &&
        ao.store &&
        typeof ao.store.setCrossInBag == "function" &&
        (an && !this.inArena && ao.store.setCross([]), ao.store.setCrossInBag(this.inArena)),
        this.hookStore(),
        this.syncButtons(),
        this.win.classList.toggle("is-arena", this.inArena),
        this.inArena ? (this.win.dataset.place = "center") : delete this.win.dataset.place,
        this.render());
    }
    ["set"](am) {
      let an = this.t;
      (this.left.replaceChildren(f("div", "", an("#跨服战场：") + an("#战场") + am.line)),
        this.right.replaceChildren());
      let ao = [
          [an("#所获经验："), am.exp],
          [an("#所获声望："), am.prestige],
          [an("#所获铜币："), am.copper],
          [an("#所获真气："), am.zhenqi],
        ],
        ap = 0;
      for (let [ar, as] of ao)
        as > 0 && ((ap % 2 === 0 ? this.left : this.right).append(f("div", "", ar + as)), ap++);
      this.slots.clear();
      for (let au of am.items || []) this.slots.set(au.slot, au);
      let aq = this.api.items();
      (aq && aq.store && typeof aq.store.setCross == "function" && aq.store.setCross(am.items),
        this.dragging !== 0 && !this.slots.has(this.dragging) && (this.dragging = 0),
        this.render());
    }
    ["render"]() {
      let am = this.api.items(),
        an = am && am.store && am.store.cooldowns ? am.store : null,
        ao = Date.now();
      for (let ap of this.views) {
        let aq = this.instAt(ap.slot),
          ar = aq && am ? am.def(aq.id) : void 0,
          as = ar && an ? an.cooldowns.get(aq.id) : void 0;
        (F(
          ap,
          ar,
          ar
            ? {
                count: aq.count,
                quality: aq.quality,
                bind: aq.bind,
                dur: aq.dur,
                durMax: aq.durMax,
              }
            : null,
          {
            cooldownLeft: ar && an ? an.cooldownLeft(aq.id, ao) : 0,
            cooldownTotal: as ? as.total : 0,
          },
        ),
          (ap.root.draggable = !!ar && !this.kuafu()));
      }
    }
    ["dropOn"](am, an) {
      if (this.kuafu() || am === an) return;
      let ao = this.api.items();
      ut(am)
        ? this.slots.has(am) && this.api.move(am, ct, an)
        : am >= 100 && ao && ao.store && ao.store.slots.has(am) && this.api.move(am, ct, an);
    }
    ["fetch"](am, an) {
      !this.kuafu() && this.slots.has(am) && this.api.move(am, $t, an);
    }
    ["bind"](am) {
      let an = am.root,
        ao = () => this.api.items(),
        ap = (aq) => {
          let ar = ao(),
            as = this.instAt(am.slot);
          ar &&
            ar.tooltip &&
            as &&
            ar.tooltip.show(
              as.id,
              () => ar.describe(this.instAt(am.slot) || as, "bag"),
              aq.clientX,
              aq.clientY,
              { anchor: an },
            );
        };
      (an.addEventListener("click", (aq) => {
        let ar = ao();
        if (!this.kuafu()) {
          let as = ar && typeof ar.moving == "function" ? ar.moving() : 0;
          if (as !== 0) {
            (ar.endMove(), this.tipHide(), this.dropOn(as, am.slot));
            return;
          }
          if (this.api.batchOn()) {
            this.slots.has(am.slot) && (this.tipHide(), this.fetch(am.slot, 0));
            return;
          }
        }
        this.instAt(am.slot) && this.press(am.slot, aq.clientX, aq.clientY);
      }),
        an.addEventListener("pointerenter", (aq) => {
          let ar = ao();
          aq.pointerType !== "touch" && (!ar || !ar.drag || ar.drag.from === 0) && ap(aq);
        }),
        an.addEventListener("pointermove", (aq) => {
          let ar = ao();
          ar && ar.tooltip && ar.tooltip.move(aq.clientX, aq.clientY);
        }),
        an.addEventListener("pointerleave", () => this.tipHide()),
        an.addEventListener("contextmenu", (aq) => {
          (aq.preventDefault(), aq.pointerType === "touch" && ap(aq));
        }),
        an.addEventListener("dragstart", (aq) => {
          let ar = ao();
          if (this.kuafu() || !this.slots.has(am.slot) || !ar || !ar.drag) {
            aq.preventDefault();
            return;
          }
          ((ar.drag.from = am.slot),
            (this.dragging = am.slot),
            this.tipHide(),
            aq.dataTransfer &&
              ((aq.dataTransfer.effectAllowed = "move"),
              aq.dataTransfer.setData("text/plain", "vlcm-item:" + am.slot)));
        }),
        an.addEventListener("dragend", () => {
          let aq = ao();
          (aq && aq.drag && (aq.drag.from = 0), (this.dragging = 0));
        }),
        an.addEventListener("dragover", (aq) => {
          let ar = ao();
          !this.kuafu() && ar && ar.drag && ar.drag.from !== 0 && aq.preventDefault();
        }),
        an.addEventListener("drop", (aq) => {
          aq.preventDefault();
          let ar = ao(),
            as = ar && ar.drag ? ar.drag.from : 0;
          (ar && ar.drag && (ar.drag.from = 0),
            (this.dragging = 0),
            as !== 0 && this.dropOn(as, am.slot));
        }));
    }
  };
export {
  wt as a,
  re as b,
  le as c,
  Yi as d,
  qi as e,
  ct as f,
  B as g,
  ut as h,
  M as i,
  Pt as j,
  Ft as k,
  Ht as l,
  jt as m,
  Xi as n,
  Ui as o,
  Wi as p,
  Gi as q,
  Ki as r,
  Ji as s,
  Zi as t,
  ri as u,
  li as v,
  hi as w,
  ci as x,
  di as y,
  ui as z,
  gi as A,
  yi as B,
};
