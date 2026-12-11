import { c as f, d as h, i as k, k as n, l as o, n as p, p as r } from "./chunk-XUEWC4VW.js";
import { I as s } from "./chunk-IHQ6HGSG.js";
import { i as u } from "./chunk-M2HFZX25.js";
import { C as w } from "./chunk-ZJQM76WU.js";
var X = Object.freeze({
    PhoBanOpen: 50611,
    PhoBanStart: 50613,
    Stop: 50615,
    TrainOpen: 50617,
    TrainStart: 50619,
    VanTieuOpen: 50621,
    VanTieuStart: 50623,
    Save: 50625,
    SettingGet: 50627,
    TrainMark: 50629,
    TruyKichOpen: 50633,
    TruyKichStart: 50635,
    TruyKichTarget: 50637,
    SanLungOpen: 50639,
    SanLungStart: 50641,
    ReportGet: 50643,
    ThuLocClaim: 50647,
    NhatTrinhOpen: 50649,
    NhatTrinhStart: 50651,
    SatTranOpen: 50655,
    SatTranStart: 50657,
    SatTranName: 50659,
    SatTranConfirm: 50661,
    GoiOpen: 50663,
    GoiMua: 50665,
    NhiemVuOpen: 50685,
    NhiemVuStart: 50687,
    AnOanOpen: 50689,
    AnOanAction: 50691,
    HanhTrangOpen: 50693,
    HanhTrangKeep: 50695,
    HoPhapOpen: 50697,
    HoPhapClaim: 50699,
  }),
  Q = Object.freeze({
    PhoBan: 50612,
    Status: 50614,
    Train: 50618,
    VanTieu: 50622,
    Setting: 50626,
    TruyKich: 50634,
    SanLung: 50640,
    Report: 50644,
    Treasure: 50646,
    ThuLoc: 50648,
    NhatTrinh: 50650,
    SatTran: 50656,
    Streak: 50660,
    SatAsk: 50662,
    Goi: 50664,
    NhiemVu: 50686,
    AnOan: 50690,
    Alert: 50692,
    HanhTrang: 50694,
    HoPhap: 50698,
  });
for (let [e, t] of Object.entries(X)) s[t] = "C.TroChien" + e;
for (let [e, t] of Object.entries(Q)) s[t] = "S.TroChien" + e;
var d = Object.freeze({
    NONE: 0,
    PHO_BAN: 1,
    TRAIN: 2,
    VAN_TIEU: 3,
    TRUY_KICH: 4,
    SAN_LUNG: 5,
    HIEN_THI: 6,
    NHAT_TRINH: 7,
    NHIEM_VU: 8,
    AN_OAN: 9,
    HANH_TRANG: 10,
    HO_PHAP: 11,
    SAT_TRAN: 12,
  }),
  ie = 12,
  Z = 1,
  ee = 2;
function q(x) {
  switch (x) {
    case d.PHO_BAN:
      return "Phó bản";
    case d.TRAIN:
      return "Train quái";
    case d.VAN_TIEU:
      return "Vận tiêu";
    case d.TRUY_KICH:
      return "Truy kích";
    case d.SAN_LUNG:
      return "Săn lùng";
    case d.HIEN_THI:
      return "Hiển thị";
    case d.NHAT_TRINH:
      return "Nhật Trình";
    case d.NHIEM_VU:
      return "Nhiệm vụ vòng";
    case d.AN_OAN:
      return "Ân Oán";
    case d.HANH_TRANG:
      return "Hành Trang";
    case d.HO_PHAP:
      return "Hộ Pháp";
    case d.SAT_TRAN:
      return "Sát Trận";
  }
  return "Trợ Chiến";
}
function i(x) {
  return x.str().replace(/\x00+$/, "");
}
function T(x) {
  return {
    isRunning: x.u8() === 1,
    mode: x.u8(),
    state: x.u8(),
    targetID: x.i32(),
    statusText: i(x),
    runsDone: x.i16(),
    runsPlanned: x.i16(),
  };
}
function ae() {
  return {
    isRunning: !1,
    mode: 0,
    state: 0,
    targetID: 0,
    statusText: "",
    runsDone: 0,
    runsPlanned: 0,
  };
}
function se(x) {
  let y = {
      isEnabled: x.u8() === 1,
      isFollower: x.u8() === 1,
      isUseFlower: x.u8() === 1,
      isAutoAcceptTeam: x.u8() === 1,
      phoBans: [],
    },
    B = x.u16();
  for (let C = 0; C < B && !x.bad; C++)
    y.phoBans.push({
      id: x.i32(),
      mapID: x.i32(),
      name: i(x),
      levelLimit: x.i16(),
      enterCount: x.i16(),
      maxCount: x.i16(),
      isOpenToday: x.u8() === 1,
      openDays: i(x),
      order: x.u8(),
    });
  if (((y.status = T(x)), (y.muc = 0), (y.mucs = []), x.left > 0)) {
    y.muc = x.u8();
    for (let H = x.u8(); H > 0 && !x.bad; H--) y.mucs.push({ name: i(x), minLevel: x.u16() });
  }
  return y;
}
function oe(x, y) {
  let B = {
    isEnabled: x.u8() === 1,
    autoMinutes: x.i32(),
    maxSelect: x.u8(),
    switchSeconds: x.i16(),
    selected: [],
    bookmarks: [],
  };
  for (let H = x.u8(); H > 0 && !x.bad; H--)
    B.selected.push({ sceneID: x.i32(), monsterID: x.i32(), x: x.i16(), y: x.i16() });
  let C = x.i32();
  if (x.u8() === 1) {
    let I = [];
    for (let M = x.u16(); M > 0 && !x.bad; M--)
      I.push({ sceneID: x.i32(), name: i(x), levelLimit: x.i16() });
    let K = [];
    for (let N = x.u16(); N > 0 && !x.bad; N--)
      K.push({
        sceneID: x.i32(),
        monsterID: x.i32(),
        monsterName: i(x),
        level: x.i16(),
        count: x.i16(),
        isSuggested: x.u8() === 1,
      });
    ((y.hash = C), (y.maps = I), (y.spots = K));
  }
  ((B.maps = y.maps), (B.spots = y.spots));
  for (let R = x.u8(); R > 0 && !x.bad; R--)
    B.bookmarks.push({ sceneID: x.i32(), x: x.i16(), y: x.i16(), mapName: i(x) });
  return ((B.status = T(x)), B);
}
function ue(x) {
  let y = {
    isEnabled: x.u8() === 1,
    canUse: x.u8() === 1,
    hint: i(x),
    timesLeft: x.i16(),
    copperCost: x.i32(),
    bangGongNeed: x.i32(),
    bangGongNow: x.i32(),
    selectedTransportID: x.i32(),
    selectedSceneID: x.i32(),
    selectedRewardItemID: x.i32(),
    carts: [],
  };
  for (let B = x.u8(); B > 0 && !x.bad; B--) {
    let C = {
      id: x.i32(),
      name: i(x),
      isLearn: x.u8() === 1,
      hp: x.i32(),
      speed: x.i32(),
      destinations: [],
      rewards: [],
    };
    for (let H = x.u8(); H > 0 && !x.bad; H--)
      C.destinations.push({ sceneID: x.i32(), mapName: i(x), levelLimit: x.i16() });
    for (let I = x.u8(); I > 0 && !x.bad; I--)
      C.rewards.push({ itemID: x.i32(), name: i(x), count: x.i16() });
    y.carts.push(C);
  }
  return ((y.status = T(x)), y);
}
function ce(x) {
  let y = {
    isEnabled: x.u8() === 1,
    maxTargets: x.u8(),
    maxWindows: x.u8(),
    priority: x.u8(),
    windows: [],
    targets: [],
  };
  for (let B = x.u8(); B > 0 && !x.bad; B--) y.windows.push({ start: x.i16(), end: x.i16() });
  for (let C = x.u8(); C > 0 && !x.bad; C--)
    y.targets.push({ roleID: x.i32(), name: i(x), isOnline: x.u8() === 1, level: x.i16() });
  return ((y.status = T(x)), y);
}
function le(x) {
  let y = { isEnabled: x.u8() === 1, flags: x.i32() };
  for (let B of ["SocTuongDuong", "SocBanDo", "Boss", "MongCo", "TuLinh"])
    ((y["next" + B] = i(x)), (y["alive" + B] = x.i16()));
  return ((y.status = T(x)), y);
}
function pe(x) {
  let y = {
    isEnabled: x.u8() === 1,
    flags: x.i32(),
    freeSlots: x.i16(),
    bagSize: x.i16(),
    junk: [],
    keep: [],
    equips: [],
  };
  for (let B = x.u8(); B > 0 && !x.bad; B--)
    y.junk.push({ itemID: x.i32(), name: i(x), quality: x.u8(), count: x.i32(), price: x.i32() });
  for (let C = x.u8(); C > 0 && !x.bad; C--)
    y.keep.push({ itemID: x.i32(), name: i(x), quality: x.u8() });
  for (let H = x.u8(); H > 0 && !x.bad; H--)
    y.equips.push({ itemID: x.i32(), name: i(x), quality: x.u8() });
  return (
    (y.isOn = (y.flags & 1) !== 0),
    (y.maxQuality = Math.max(1, Math.min(3, (y.flags >> 8) & 255))),
    (y.freeSlotThreshold = Math.max(1, Math.min(20, (y.flags >> 16) & 255))),
    y
  );
}
function de(x) {
  let y = { isEnabled: x.u8() === 1, flags: x.i32(), maxEntries: x.u8(), entries: [] };
  for (let B = x.u8(); B > 0 && !x.bad; B--)
    y.entries.push({
      roleID: x.i32(),
      name: i(x),
      killedMe: x.i32(),
      revenge: x.i32(),
      lastTime: i(x),
      mapName: i(x),
      isOnline: x.u8() === 1,
      level: x.i16(),
      inTruyKich: x.u8() === 1,
    });
  return y;
}
function fe(x) {
  return { type: x.u8(), roleID: x.i32(), name: i(x), mapName: i(x), count: x.i32() };
}
function z(x) {
  let y = [];
  for (let B = x.u8(); B > 0 && !x.bad; B--)
    y.push({ flag: x.i32(), name: i(x), state: x.u8(), detail: i(x) });
  return y;
}
function me(x) {
  let y = { isManual: x.u8() === 1, flags: x.i32(), claimed: [] };
  for (let B = x.u8(); B > 0 && !x.bad; B--)
    y.claimed.push({ source: i(x), itemID: x.i32(), name: i(x), quality: x.u8(), count: x.i32() });
  return ((y.sources = z(x)), y);
}
function re(x) {
  let y = { isEnabled: x.u8() === 1, flags: x.i32(), steps: [], actives: [], awards: [] };
  for (let B = x.u8(); B > 0 && !x.bad; B--)
    y.steps.push({ flag: x.i32(), name: i(x), state: x.u8(), note: i(x) });
  ((y.score = x.i32()), (y.maxScore = x.i32()));
  for (let C = x.u8(); C > 0 && !x.bad; C--)
    y.actives.push({ name: i(x), current: x.i32(), max: x.i32(), score: x.i32(), coveredBy: i(x) });
  for (let H = x.u8(); H > 0 && !x.bad; H--)
    y.awards.push({ itemID: x.i32(), name: i(x), score: x.i32(), state: x.u8() });
  return ((y.thuLocFlags = x.i32()), (y.thuLocSources = z(x)), (y.status = T(x)), y);
}
function he(x) {
  let y = { isEnabled: x.u8() === 1, flags: x.i32(), tasks: [] };
  for (let B = x.u8(); B > 0 && !x.bad; B--)
    y.tasks.push({
      taskID: x.i32(),
      name: i(x),
      level: x.i16(),
      isAvailable: x.u8() === 1,
      loop: x.i16(),
      maxLoop: x.i16(),
      isGet: x.u8() === 1,
      target: i(x),
      exp: x.i32(),
      copper: x.i32(),
    });
  return ((y.lenhCount = x.i16()), (y.status = T(x)), y);
}
function xe(x) {
  let y = {
    isEnabled: x.u8() === 1,
    openThes: x.u8(),
    flags: x.i32(),
    radius: x.i16(),
    maxRadius: x.i16(),
    leaderName: i(x),
    isLungSatZone: x.u8() === 1,
    zoneText: i(x),
    maxNames: x.u8(),
    names: [],
    tops: [],
  };
  for (let C = x.u8(); C > 0 && !x.bad; C--)
    y.names.push({
      roleID: x.i32(),
      name: i(x),
      type: x.u8(),
      isOnline: x.u8() === 1,
      level: x.i16(),
    });
  ((y.kills = x.i32()),
    (y.deaths = x.i32()),
    (y.assists = x.i32()),
    (y.streak = x.i16()),
    (y.bestStreak = x.i16()),
    (y.weekKills = x.i32()),
    (y.weekRank = x.i16()),
    (y.isTitleOn = x.u8() === 1));
  for (let H = x.u8(); H > 0 && !x.bad; H--) y.tops.push({ name: i(x), value: x.i32() });
  let B = x.u8();
  return (
    (y.runningThe = B === 255 ? -1 : B),
    (y.postText = i(x)),
    (y.confirmSeconds = x.i16()),
    (y.status = T(x)),
    y
  );
}
function ge(x) {
  return { type: x.u8(), name: i(x), streak: x.i16(), best: x.i16(), weekKills: x.i32() };
}
function Te(x) {
  return { seconds: x.i16(), message: i(x) };
}
function be(x) {
  let y = { flags: x.i32(), buffs: [] };
  for (let B = x.u8(); B > 0 && !x.bad; B--) y.buffs.push(x.i32());
  if ((x.left >= 4 && (y.display = x.i32()), x.left >= 8)) {
    y.baoVat = x.i32();
    let C = x.i32();
    ((y.ghepDoi = (C & Z) !== 0), (y.muaHoa = (C & ee) !== 0));
  }
  return (
    x.left >= 3 && ((y.hoPhapLevel = x.u8()), (y.hoPhapTitle = i(x))),
    x.left >= 5 && ((y.isFree = x.u8() === 1), (y.freeEnd = i(x)), (y.freeMessage = i(x))),
    x.left >= 1 && (y.intro = x.u8()),
    y
  );
}
function Se(x) {
  if (x.u8() !== 1) return { hasReport: !1 };
  let y = {
    hasReport: !0,
    isNew: x.u8() === 1,
    mode: x.u8(),
    modeName: i(x),
    startText: i(x),
    durationSec: x.i32(),
    exp: x.f64(),
    copper: x.i32(),
    soldCopper: x.i32(),
    kills: x.i32(),
    eliteKills: x.i32(),
    bossKills: x.i32(),
    playerKills: x.i32(),
    deaths: x.i32(),
    runs: x.i16(),
    stopReason: i(x),
    items: [],
    assists: 0,
    bestStreak: 0,
  };
  for (let C = x.u8(); C > 0 && !x.bad; C--)
    y.items.push({ itemID: x.i32(), name: i(x), quality: x.u8(), count: x.i32() });
  (x.left >= 6 && ((y.assists = x.i32()), (y.bestStreak = x.i16())),
    (y.soldItems = x.left >= 4 ? x.i32() : 0));
  let B = x.left >= 12;
  return (
    (y.repairs = B ? x.i32() : 0),
    (y.repairCost = B ? x.i32() : 0),
    (y.repairPoor = B ? x.i32() : 0),
    y
  );
}
function ye(x) {
  return {
    itemID: x.i32(),
    name: i(x),
    quality: x.u8(),
    count: x.i32(),
    source: i(x),
    mapName: i(x),
  };
}
function Ne(x) {
  let y = {
    isEnabled: x.u8() === 1,
    level: x.u8(),
    title: i(x),
    exp: x.i32(),
    levelExp: x.i32(),
    nextExp: x.i32(),
    minuteExp: x.i32(),
    minuteMax: x.i32(),
    unlocks: [],
    tasks: [],
  };
  for (let B = x.u8(); B > 0 && !x.bad; B--)
    y.unlocks.push({ level: x.u8(), text: i(x), isOpen: x.u8() === 1 });
  for (let C = x.u8(); C > 0 && !x.bad; C--)
    y.tasks.push({
      type: x.u8(),
      title: i(x),
      progress: x.i32(),
      target: x.i32(),
      exp: x.i32(),
      copper: x.i32(),
      isClaimed: x.u8() === 1,
    });
  return (
    (y.allClaimed = x.u8() === 1),
    (y.allExp = x.i32()),
    (y.giftID = x.i32()),
    (y.giftName = i(x)),
    (y.giftCount = x.i32()),
    (y.levelRate =
      y.nextExp > y.levelExp
        ? Math.max(0, Math.min(1, (y.exp - y.levelExp) / (y.nextExp - y.levelExp)))
        : 1),
    y
  );
}
function Le(x) {
  let y = {
    on: x.u8() === 1,
    tier: x.u8(),
    premiumLeft: x.i32(),
    vipLeft: x.i32(),
    usedToday: x.i32(),
    limitToday: x.i32(),
    packs: [],
    features: [],
    at: performance.now(),
  };
  for (let B = x.u8(); B > 0 && !x.bad; B--)
    y.packs.push({
      ma: x.u8(),
      ten: i(x),
      gia: x.i32(),
      giaGach: x.i32(),
      soNgay: x.i16(),
      gioMoiNgay: x.i16(),
    });
  for (let C = x.u8(); C > 0 && !x.bad; C--)
    y.features.push({ ma: i(x), ten: i(x), goi: x.u8(), the: i(x) });
  return ((y.message = i(x)), (y.ok = x.u8() === 1), y);
}
function Ae(x) {
  return String(x || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");
}
function He(x) {
  return String(x || "")
    .split("\x20")
    .map((y) => y && y.charAt(0).toUpperCase() + y.slice(1))
    .join("\x20");
}
function ke(x) {
  let y = Math.round(Math.abs(Number(x) || 0)),
    B = String(y).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (x < 0 ? "-" : "") + B;
}
function we(x) {
  let y = Math.floor(x / 3600),
    B = Math.floor((x % 3600) / 60),
    C = x % 60;
  return y > 0 ? y + " giờ " + B + " phút" : B > 0 ? B + " phút " + C + " giây" : C + " giây";
}
function Ie(x, y, B, C) {
  return y > 0 ? x + "#" + y : x + "@" + B + "," + C;
}
var b = Object.freeze({
  GOLD_LIGHT: "tc-c-gold-light",
  GOLD: "tc-c-gold",
  GOLD_DARK: "tc-c-gold-dark",
  PAPER: "tc-c-paper",
  PAPER_DIM: "tc-c-paper-dim",
  JADE: "tc-c-jade",
  GREY: "tc-c-grey",
  DANGER: "tc-c-danger",
  WARN: "tc-c-warn",
  LOW_LEVEL: "tc-c-low",
});
function L(x, y, B, C = !1, H = {}) {
  let I = f("div", "tc-text tc-fs-" + y + "\x20" + B + (C ? " t-bold" : ""), x);
  return (
    h(I, H.x || 0, H.y || 0),
    H.w !== void 0 &&
      ((I.style.width = H.w + "px"),
      (I.style.textAlign = H.align || "left"),
      I.classList.add("tc-wrap")),
    I
  );
}
function Y(x, y, B) {
  if (((x.textContent = y), B)) {
    for (let C of [...x.classList]) C.startsWith("tc-c-") && x.classList.remove(C);
    x.classList.add(B);
  }
}
var D = 34;
function Me(x, y) {
  let B = f("div", "tc-window hidden " + y.className);
  ((B.style.width = y.w + "px"), (B.style.height = y.h + "px"));
  let C = h(f("div", "tc-window-head"), 0, 0, y.w, D);
  w(C, "title", { mode: "slice" });
  let H = f("div", "t-title tc-window-title", y.title);
  ((H.style.top = "9px"), C.appendChild(H));
  let I = h(f("div", "tc-window-body"), 0, D - 1, y.w, y.h - D + 1);
  (w(I, "canvas", { mode: "slice" }), B.append(I, C));
  let K = {
      root: B,
      body: I,
      head: C,
      get visible() {
        return !B.classList.contains("hidden");
      },
      open() {
        (r(B, !1), u(B));
      },
      close() {
        K.visible && (r(B, !0), y.onClose && y.onClose());
      },
    },
    M = Math.floor((D - 18) / 2),
    N = h(
      o({ skin: "closeButton" }, "Đóng", () => K.close()),
      y.w - 19 - M,
      M,
      19,
      18,
    );
  (N.classList.add("tc-close"), B.appendChild(N));
  let R = null;
  return (
    C.classList.add("tc-drag"),
    C.addEventListener("pointerdown", (W) => {
      if (W.button === 0) {
        let a0 = B.getBoundingClientRect();
        R = { dx: W.clientX - a0.left, dy: W.clientY - a0.top };
      }
    }),
    window.addEventListener("pointermove", (S) => {
      R &&
        ((B.style.left = Math.max(0, Math.min(S.clientX - R.dx, window.innerWidth - 60)) + "px"),
        (B.style.top = Math.max(0, Math.min(S.clientY - R.dy, window.innerHeight - 30)) + "px"));
    }),
    window.addEventListener("pointerup", () => {
      R = null;
    }),
    x.appendChild(B),
    K
  );
}
function Be(x, y, B, C, H) {
  A.desk && y === 72 && (y = A.BH);
  let I = h(f("div", "tc-banner"), 0, 0, x, y);
  w(I, "canvas1", { mode: "slice" });
  let K = A.desk;
  I.append(
    L(B, 22, b.GOLD_LIGHT, !0, K ? { x: 16, y: 5 } : { x: 80, y: Math.round(y / 2 - 25) }),
    L(C, 12, b.PAPER, !1, K ? { x: 18, y: 33 } : { x: 82, y: Math.round(y / 2 + 4) }),
  );
  let M = K
      ? h(f("div", "tc-seal"), x - 78, 6, 60, 26)
      : h(f("div", "tc-seal"), x - 52 - 30, Math.round(y / 2 - 18), 60, 36),
    N = f("div", "tc-seal-main tc-fs-11 t-bold", H ? H[0] : ""),
    R = f("div", "tc-seal-sub tc-fs-9", H ? H[1] : "");
  return (
    M.append(N, R),
    r(M, !H),
    I.appendChild(M),
    {
      root: I,
      setSeal(W, a0) {
        ((N.textContent = W), (R.textContent = a0), r(M, !W));
      },
    }
  );
}
function Pe(x, y, B) {
  let C = f("div", "tc-toggle");
  C.style.width = y + "px";
  let H = p(!1, (K) => B(K)),
    I = f("div", "tc-text tc-fs-12 tc-c-paper tc-toggle-label", x);
  return (
    C.append(H, I),
    I.addEventListener("click", () => {
      H.disabled || H.click();
    }),
    {
      root: C,
      get selected() {
        return H.dataset.on === "1";
      },
      set(K) {
        ((H.dataset.on = K ? "1" : "0"),
          H.classList.toggle("is-on", K),
          H.setAttribute("aria-checked", K ? "true" : "false"));
      },
      set enabled(K) {
        ((H.disabled = !K), C.classList.toggle("is-disabled", !K));
      },
    }
  );
}
var E = 52,
  A = { desk: !1, W: 584, H: 440, BH: 72, AW: 320, SW: 190, BW: 124 };
function Ge(x) {
  Object.assign(
    A,
    x
      ? { desk: x, W: 504, H: 421, BH: 52, AW: 252, SW: 144, BW: 104 }
      : { desk: x, W: 584, H: 440, BH: 72, AW: 320, SW: 190, BW: 124 },
  );
}
var J = new Set(),
  G = "",
  te = new Set();
function Re(x) {
  G = x || "";
  for (let y of J) y.syncFree();
}
function We(B) {
  let C = f("div", "tc-action"),
    { AW: I, SW: K, BW: M } = A;
  ((C.style.width = I + "px"), (C.style.height = E + "px"));
  let R = k("backGroud", 0, 0, K, E),
    W = A.desk,
    a0 = L("", 12, b.GOLD_LIGHT, !0, W ? { x: 9, y: 4 } : { x: 6, y: 2 }),
    a1 = L("", 11, b.PAPER, !1, W ? { x: 9, y: 19, w: K - 18 } : { x: 4, y: 16, w: K - 8 });
  a1.classList.add("tc-clip2");
  let a2 = L("", 11, b.GOLD_LIGHT, !0, {
      x: K - (W ? 92 : 86),
      y: W ? 4 : 2,
      w: 80,
      align: "right",
    }),
    a3 = h(f("div", "tc-progress"), 6, E - 6, K - 12, 4),
    a4 = f("div", "tc-progress-fill");
  a3.appendChild(a4);
  let a5 = n("button", "KHỞI HÀNH", B);
  (a5.classList.add("tc-start", "tc-fs-16", "t-bold"), h(a5, I - M, 0, M, E));
  let a6 = h(f("div", "tc-free-tag tc-fs-9 t-bold"), 0, -8);
  C.append(R, a0, a1, a2, a3, a5, a6);
  let a7 = !1,
    a8 = {
      root: C,
      view: null,
      fire() {
        a5.disabled || B();
      },
      syncFree() {
        ((a6.textContent = G), r(a6, !G || a7), (a6.style.left = ""), (a6.style.right = "4px"));
      },
      apply(a9, aa, ab, ac, ad, af) {
        a7 = a9.isRunning;
        let ag = a9.isRunning && a9.mode === aa;
        ((a8.view = {
          mode: aa,
          title: ab,
          text: ac,
          canStart: !!ad,
          mine: ag,
          running: a7,
          st: a9,
          unit: af,
        }),
          (a5.textContent = a7 ? "DỪNG LẠI" : "KHỞI HÀNH"),
          a5.classList.toggle("is-stop", a7),
          (a5.disabled = !(a7 || ad)));
        let ah, ai;
        (ag
          ? ((ah = "Đang trợ chiến"), (ai = a9.statusText))
          : a7
            ? ((ah = "Đang lo " + q(a9.mode)),
              (ai = a9.statusText || "Dừng việc đang làm rồi mới khởi hành ở đây."))
            : ((ah = ab), (ai = ac)),
          Y(a0, ah, a7 ? b.JADE : b.GOLD_LIGHT),
          Y(a1, ai));
        let aj = ag ? a9.runsDone : 0,
          ak = Math.max(ag ? a9.runsPlanned : 0, aj),
          al = !!af && ak > 0;
        (r(a2, !al),
          r(a3, !al),
          al &&
            ((a2.textContent = aj + "/" + ak + "\x20" + af),
            (a4.style.width = Math.round((K - 12) * Math.min(1, aj / ak)) + "px")),
          a8.syncFree());
      },
    };
  return (J.add(a8), te.add(a8), a8.syncFree(), a8);
}
function Ke(x, y, B, C, H) {
  let I = k("box", x, y, B, C);
  I.classList.add("tc-section");
  let K = L(H, 12, b.GOLD_LIGHT, !0, { x: 21, y: 5 });
  return (I.appendChild(K), { root: I, title: K });
}
function $e(x, y) {
  return k("box", 0, 0, x, y);
}
export {
  X as a,
  Q as b,
  d as c,
  ie as d,
  Z as e,
  ee as f,
  q as g,
  T as h,
  ae as i,
  se as j,
  oe as k,
  ue as l,
  ce as m,
  le as n,
  pe as o,
  de as p,
  fe as q,
  me as r,
  re as s,
  he as t,
  xe as u,
  ge as v,
  Te as w,
  be as x,
  Se as y,
  ye as z,
  Ne as A,
  Le as B,
  Ae as C,
  He as D,
  ke as E,
  we as F,
  Ie as G,
  b as H,
  L as I,
  Y as J,
  D as K,
  Me as L,
  Be as M,
  Pe as N,
  A as O,
  Ge as P,
  te as Q,
  Re as R,
  We as S,
  Ke as T,
  $e as U,
};
