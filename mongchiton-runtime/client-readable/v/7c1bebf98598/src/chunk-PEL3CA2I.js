import { b as f } from "./chunk-P3CRZCGB.js";
import { a as g } from "./chunk-XG4P5EDJ.js";
import { a as i } from "./chunk-I3AV5POT.js";
import {
  a as k,
  d as l,
  e as m,
  f as n,
  g as o,
  h as s,
  i as t,
  j as L,
  k as a0,
  l as a1,
  m as a2,
  n as a3,
  o as a4,
  p as a5,
  q as a6,
  r as a7,
  s as a8,
  t as a9,
  u as aa,
} from "./chunk-D2HUG73V.js";
import { b as ab } from "./chunk-XMENDNK5.js";
import { k as ac, l as ad } from "./chunk-JDZN5XQZ.js";
import { a, b as ae } from "./chunk-465FAI4E.js";
import { a as af } from "./chunk-PZ4QCT6Y.js";
import { V as ag, i as ah, l as ai } from "./chunk-MBGQJ7I7.js";
import { i as aj, s as ak } from "./chunk-M2HFZX25.js";
import { B as al, s as am, t as an } from "./chunk-ZJQM76WU.js";
var Ht = Object.freeze({
    left: "ui.ranklist.ui",
    list: "ui.ranklist.player.ui",
    ride: "ui.ranklist.ride.ui",
    total: "ui.rankinglist.total.bg",
    rideValue: "ui.ride.value.title",
    dream: "ui.ride.dreamBar.bg",
  }),
  ft = Object.freeze({
    small: "smallButton",
    second: "secondButton",
    tab: "tabBarButton",
    list: "list",
    prev: "previousButton",
    next: "nextButton",
    input: "inputBg",
    tip: "backGroud",
  });
function qt(ao, ap) {
  return al(ao, ft[ap]);
}
var kt = Object.freeze({
    4: 15,
    6: 1,
    7: 2,
    9: 3,
    11: 4,
    13: 5,
    15: 7,
    17: 8,
    18: 9,
    20: 10,
    22: 11,
    24: 12,
  }),
  at = Object.freeze({ 30: 6, 60: 990702, 27: 37, 28: 38 });
function ht(ao) {
  let ap = kt[ao];
  return ap ? an(am.SCENE, "ui.paihang.ph" + ap) : at[ao] ? f(at[ao]) : "";
}
var rt = Object.freeze({
  4: "Vang Danh",
  6: "Cao Thủ",
  7: "Hào Phú",
  9: "Thần Thú",
  11: "Sát Thần",
  13: "Hiệp Sĩ",
  15: "Tôn Sư",
  17: "Kinh Mạch",
  18: "Tài Hoa",
  20: "Sát Thủ",
  22: "Bá Vương",
  24: "Vương Giả",
  30: "Ma Đầu",
  60: "Thích Khách",
  27: "Top Nạp",
  28: "Top Tiêu",
});
function ot(ao) {
  return rt[ao] ? "Lọt Top 20 nhận danh hiệu " + rt[ao] : "";
}
var r = Object.freeze({
    查看: "Xem tin",
    私聊: "Mật",
    加友: "Thêm bạn",
    帮邀: "Mời",
    看摊: "Xem hàng",
    送花: "Tặng hoa",
    成就对比: "Thành tựu",
    查看战斗力: "Xem lực chiến",
    排行榜: "Xếp hạng",
    排名: "Hạng",
    搜: "Tìm",
    "RankingListPanel#0": "(06:00 mỗi ngày cập nhật bảng xếp hạng)",
    "RankingListPanel#支持模糊搜索": "Hỗ trợ tìm kiếm",
    "RankingListPanel#江湖榜": "Giang hồ",
    "RankingListPanel#同级榜": "Cùng cấp",
    "RankingListPanel#统计": "Tổng",
    "PlayerRankingListCanvas#姓名": "Tên",
    "PlayerRankingListCanvas#等级": "Cấp",
    "PlayerRankingListCanvas#您的当前排名": "Hạng hiện tại",
    "PlayerRankingListCanvas#首页": "Đầu",
    "PlayerRankingListCanvas#尾页": "Cuối",
    "PlayerRankingListCanvas#玩家不在线": "Không trên mạng",
    "PlayerRankingListCanvas#崇拜鄙视次数": "Thích:                                     G",
    "PlayerRankingListCanvas#崇拜一下": "Thích",
    "PlayerRankingListCanvas#鄙视一下": "Ghét",
    每日凌晨6点更新排行数据: "(Sáng 6h mỗi ngày cập nhật bảng xếp hạng)",
    "跨服服务器中，禁用此功能": "Không dùng chức năng này trong server liên server",
    江湖榜: "Giang Hồ",
    同级榜: "Cùng cấp",
    支持模糊搜索: "Hỗ trợ tìm",
    "RankingListPanel#同类榜": "Cùng loại",
    "Rank_RankMediator#坐骑主人": "Chủ nhân thú cưỡi",
    "Rank_RankMediator#请您先骑乘坐骑方可查看排行榜":
      "<font color='$0'>Cưỡi ngựa mới có thể xem xếp hạng</font>",
    "InstanceTimeRankingPanel#xml赋值副本排行榜名称韩3":
      '<list><node label="Đua tốc liên trảm" id="1"/><node label="Đua tốc Thiên Quan" id="2"/></list>',
    "Rank_FBRankMediator#暂无数据": "Hiện chưa có dữ liệu này!",
    "Rank_FBRankMediator#暂时没有包含该关键字的角色名上榜":
      "Hiện chưa bao gồm từ khóa này trên danh sách tên nhân vật",
    "Rank_MsgReceivedProxy#分": " phút ",
    "Rank_MsgReceivedProxy#秒": " giây",
    神圣战斗力: "Lực chiến thần thánh",
    "您的当前排名：": "Hạng hiện tại: ",
    未上榜: "Chưa có",
    "RankingListTotalCanvas#全部排行榜名称":
      "Đẳng cấp\nTài phú\nThú cưỡi\nLiên trảm\nĐánh BOSS\nCảnh giới\nKinh mạch\nThành tựu\nÁm khí",
    "RankingListTotalCanvas#全部排行榜名称2":
      "Liên Trảm\nThiên Quan\nDoanh Trại\nThành Chiến\nLực Chiến\nTop Nạp\nTop Tiêu",
    "RankingListTotalCanvas#江湖榜": "Xếp hạng",
    "RankingListTotalCanvas#同级榜": "Đồng cấp",
    "RankingListTotalCanvas#名次": "Hạng $0\n",
    "RideRankingListCanvas#名称悟性": "Tên: 　　　　　　　Ngộ tính: ",
    "RideRankingListCanvas#攻击潜力": "Công",
    "RideRankingListCanvas#防御潜力": "Thủ",
    "RideRankingListCanvas#轻身潜力": "Thân",
    "RideRankingListCanvas#健体潜力": "Sức",
    "Rank_RankMediator#暂无数据": "Tạm chưa có dữ liệu",
    "Rank_RankMediator#暂时没有包含该关键字的角色名上榜":
      "Tạm chưa bao gồm từ khóa trên danh sách tên nhân vật",
    "RankingListPanel#请输入搜索内容": "Nhập nội dung!",
    战斗力排行榜: "Xếp hạng lực chiến",
    等级排行榜: "Đẳng cấp",
    财富排行榜: "Tài phú",
    坐骑身价榜: "Thú cưỡi",
    连斩次数榜: "Liên trảm",
    BOSS击杀榜: "Đánh BOSS",
    武功境界榜: "Cảnh giới",
    经脉进度榜: "Kinh mạch",
    成就进度榜: "Thành tựu",
    暗器修炼榜: "Ám Khí",
    城战排行榜: "Thành chiến",
    论剑声望榜: "Luận Kiếm",
    查看排行榜信息: "Xem xếp hạng",
  }),
  wt = 4;
function Gt(ao, ap, aq, ar, as = !1, au = !0) {
  let av = ao.id,
    aw = String(ao.name || ""),
    ax = [
      { label: r["查看"], run: () => ar("look:open", { id: av, rank: !0 }) },
      { label: r["私聊"], run: () => ar("social:whisper", { name: aw }) },
      { label: r["加友"], run: () => ar("social:add-friend", { id: av, name: aw }) },
      { label: r["帮邀"], run: () => ar("guild:invite-player", { id: av, name: aw }) },
      { label: r["看摊"], run: () => ar("stall:view", { id: av }) },
      { label: r["送花"], run: () => ar("social:send-flower", { id: av, name: aw }) },
      { label: r["成就对比"], run: () => ar("achieve:compare", { id: av, name: aw }) },
      { label: r["查看战斗力"], run: () => ar("power:open", { id: av, rank: !0 }) },
    ];
  return au
    ? as
      ? av === aq
        ? []
        : ax.slice(0, ax.length - 1)
      : av === aq && ap === wt
        ? [ax[ax.length - 1]]
        : ax
    : [ax[0]];
}
var x = 5000,
  bt = 250,
  B = 400,
  vt = 1100,
  lt = 1500,
  R = class {
    constructor(ao, ap, aq) {
      ((this.gapMs = ao),
        (this.now = ap),
        (this.timer = aq),
        (this.nextAt = -1 / 0),
        (this.pending = new Map()),
        (this.armed = !1));
    }
    ["run"](ao, ap = "") {
      if (this.now() >= this.nextAt && !this.armed) {
        ((this.nextAt = this.now() + this.gapMs), ao());
        return;
      }
      (this.pending.delete(ap), this.pending.set(ap, ao), this.arm());
    }
    ["arm"]() {
      this.armed ||
        this.pending.size === 0 ||
        ((this.armed = !0),
        this.timer(
          () => {
            this.armed = !1;
            let [ao, ap] = this.pending.entries().next().value;
            (this.pending.delete(ao), (this.nextAt = this.now() + this.gapMs), ap(), this.arm());
          },
          Math.max(this.nextAt - this.now(), 0),
        ));
    }
  },
  dt = class d {
    constructor(ao, ap = () => Date.now(), aq = (ar, as) => setTimeout(ar, as)) {
      ((this.send = ao),
        (this.now = ap),
        (this.timer = aq),
        (this.boards = []),
        (this.hash = 0),
        (this.version = 0),
        (this.gm = !1),
        (this.hour = 6),
        (this.catalogAt = -1 / 0),
        (this.pages = new Map()),
        (this.sent = null),
        (this.seq = 0),
        (this.stats = null),
        (this.statsAt = -1 / 0),
        (this.awardHash = 0),
        (this.awardRows = []),
        (this.awardStatus = []),
        (this.listGate = new R(bt, ap, aq)),
        (this.infoGate = new R(B, ap, aq)),
        (this.playerGate = new R(B, ap, aq)),
        (this.voteGate = new R(B, ap, aq)),
        (this.awardGate = new R(vt, ap, aq)),
        (this.onCatalog = () => {}),
        (this.onPage = (ar) => {}),
        (this.onStats = (ar) => {}),
        (this.onPlayer = (ar) => {}),
        (this.onEquip = (ar) => {}),
        (this.onVote = (ar) => {}),
        (this.onAward = () => {}));
    }
    ["reset"]() {
      (this.pages.clear(),
        (this.sent = null),
        (this.stats = null),
        (this.statsAt = -1 / 0),
        (this.catalogAt = -1 / 0),
        (this.awardStatus = []));
    }
    ["board"](ao) {
      return this.boards.find((ap) => ap.id === ao) || null;
    }
    static ["key"](ao, ap, aq, ar) {
      return ao + "|" + ap + "|" + aq + "|" + ar;
    }
    ["requestCatalog"](ao = !1) {
      (!ao && this.now() - this.catalogAt < x) ||
        ((this.catalogAt = this.now()),
        this.infoGate.run(() => this.send(k.Catalog, (ap) => ap.u32(this.hash)), "catalog"));
    }
    ["handleCatalog"](ao) {
      let ap = a3(ao);
      ao.bad ||
        (ap.boards && (this.boards = ap.boards),
        (this.hash = ap.hash),
        (this.gm = ap.gm),
        (this.hour = ap.hour),
        (this.catalogAt = this.now()),
        this.setVersion(ap.version),
        this.onCatalog());
    }
    ["setVersion"](ao) {
      ao !== this.version &&
        ((this.version = ao), this.pages.clear(), (this.stats = null), (this.statsAt = -1 / 0));
    }
    ["want"](ao, ap, aq, ar, as) {
      let au = d.key(ao, ap, ar, as),
        av = this.pages.get(au) || null;
      return (
        av &&
          ap === m &&
          aq !== null &&
          av.page.level !== aq &&
          (this.pages.delete(au), (av = null)),
        (!av || this.now() - av.at >= x) &&
          this.listGate.run(() => {
            let aw = this.pages.get(au),
              ax = aw ? aw.page.version : 0;
            this.seq = (this.seq + 1) & 255;
            let ay = {
              type: ao,
              scope: ap,
              page: ar,
              search: as,
              seq: this.seq,
              tries: this.sent && this.sent.key === au ? this.sent.tries + 1 : 0,
              key: au,
            };
            ((this.sent = ay),
              this.send(k.List, (az) => aa(az, ao, ap, ar, ay.seq, ax, as)),
              this.timer(() => {
                this.sent === ay && ay.tries < 2 && this.want(ao, ap, aq, ar, as);
              }, lt));
          }),
        av
      );
    }
    ["handleList"](ao) {
      let ap = a4(ao),
        aq = this.sent;
      if (ao.bad || !aq || aq.seq !== ap.seq || aq.type !== ap.type || aq.scope !== ap.scope)
        return;
      ((this.sent = null), this.setVersion(ap.version));
      let ar = d.key(aq.type, aq.scope, aq.page, aq.search),
        as = this.pages.get(ar);
      if (ap.same) {
        if (!as) return;
        as.at = this.now();
      } else ((as = { page: ap, search: aq.search, at: this.now() }), this.pages.set(ar, as));
      this.onPage(as);
    }
    ["requestStats"](ao = 0) {
      if (this.stats && this.now() - this.statsAt < x) {
        this.onStats(this.stats);
        return;
      }
      this.infoGate.run(() => {
        let ap = this.statsAt;
        (this.send(k.Stats),
          this.timer(() => {
            this.statsAt === ap && ao < 2 && this.requestStats(ao + 1);
          }, lt));
      }, "stats");
    }
    ["handleStats"](ao) {
      let ap = a5(ao);
      ao.bad || ((this.stats = ap), (this.statsAt = this.now()), this.onStats(ap));
    }
    ["requestPlayer"](ao) {
      this.playerGate.run(() => this.send(k.Player, (ap) => ap.i32(ao)), "player");
    }
    ["handlePlayer"](ao) {
      let ap = a6(ao);
      ao.bad || this.onPlayer(ap);
    }
    ["handleEquip"](ao) {
      let ap = a7(ao);
      ao.bad || this.onEquip(ap);
    }
    ["vote"](ao, ap) {
      this.voteGate.run(() => this.send(k.Vote, (aq) => aq.i32(ao).u8(ap)));
    }
    ["handleVote"](ao) {
      let ap = a8(ao);
      ao.bad || this.onVote(ap);
    }
    ["requestAward"]() {
      this.infoGate.run(() => this.send(k.AwardInfo, (ao) => ao.u32(this.awardHash)), "award");
    }
    ["claimAward"](ao) {
      this.awardGate.run(() => this.send(k.AwardClaim, (ap) => ap.u8(ao)));
    }
    ["handleAward"](ao) {
      let ap = a9(ao);
      ao.bad ||
        (ap.rows && (this.awardRows = ap.rows),
        (this.awardHash = ap.hash),
        (this.awardStatus = ap.status),
        this.onAward());
    }
    ["refreshNow"]() {
      this.awardGate.run(() => this.send(k.Refresh));
    }
  };
function Tt(ao) {
  let ap = Math.max(0, Math.floor(Number(ao) || 0)),
    aq = (ar) => (ar < 10 ? "0" : "") + ar;
  return (
    aq(Math.floor(ap / 60)) +
    r["Rank_MsgReceivedProxy#分"] +
    aq(ap % 60) +
    r["Rank_MsgReceivedProxy#秒"]
  );
}
function Rt(ao) {
  let ap = new Map();
  for (let aq of String(ao || "").matchAll(/<node\s+label="([^"]*)"\s+id="(\d+)"\s*\/>/g))
    ap.set(Number(aq[2]), aq[1]);
  return ap;
}
function Lt(ao) {
  return String(ao || "").replace(/<[^>]*>/g, "");
}
function xt(ao) {
  let ap = String(ao);
  return ap.charAt(0) === "[" && ap.indexOf("]") !== -1 ? ap.split("]")[1] : ap;
}
var yt = Object.freeze([6, 7, 9, 11, 13, 15, 17, 18, 20, 0]),
  ct = Object.freeze([1, 2, 3, 24, 4, 27, 28]);
function pt(ao, ap) {
  let aq = (au) => (au === L ? "\x0a" : r["RankingListTotalCanvas#名次"].replace("$0", String(au))),
    ar = "",
    as = "";
  for (let au of ao) {
    if (au === 0) {
      ((ar += "\x0a"), (as += "\x0a"));
      continue;
    }
    let av = ap.find((aw) => aw.type === au) || { all: 0, same: 0 };
    ((ar += aq(av.all)), (as += aq(av.same)));
  }
  return [ar, as];
}
var Ct = Object.freeze([
    [4, r["战斗力排行榜"]],
    [6, r["等级排行榜"]],
    [7, r["财富排行榜"]],
    [9, r["坐骑身价榜"]],
    [11, r["连斩次数榜"]],
    [13, r["BOSS击杀榜"]],
    [15, r["武功境界榜"]],
    [17, r["经脉进度榜"]],
    [18, r["成就进度榜"]],
    [20, r["暗器修炼榜"]],
    [24, r["城战排行榜"]],
    [22, r["论剑声望榜"]],
    [1, "Liên Trảm"],
    [3, "Doanh Trại"],
    [2, "Thiên quan"],
    [27, "Top Nạp"],
    [28, "Top Tiêu"],
  ]),
  p = (() => {
    let ao = Math.floor(96.96),
      ap = ao + 8,
      aq = 412 - ap,
      ar = aq - 1 - 71 - 12;
    return {
      top: 50,
      leftColW: ao,
      rightColX: ap,
      rightColInnerW: aq,
      viewH: 218,
      rowH: 28,
      cellW: ar / 6,
      fullW: aq - 1 - 12,
    };
  })(),
  St = "Phần thưởng sẽ được gửi qua thư khi chốt bảng lúc 06:00 mỗi ngày, không cần bấm nhận.",
  ut = 34,
  At = Rt(r["InstanceTimeRankingPanel#xml赋值副本排行榜名称韩3"]),
  Bt = Lt(r["Rank_RankMediator#请您先骑乘坐骑方可查看排行榜"]),
  gt = r["未上榜"],
  Mt = r["Rank_RankMediator#暂无数据"],
  Pt = r["Rank_RankMediator#暂时没有包含该关键字的角色名上榜"],
  _t = r["Rank_FBRankMediator#暂无数据"],
  Et = r["Rank_FBRankMediator#暂时没有包含该关键字的角色名上榜"],
  Nt = r["RankingListPanel#请输入搜索内容"],
  It = r["PlayerRankingListCanvas#玩家不在线"],
  v = (ao) => r["PlayerRankingListCanvas#" + ao],
  y = (ao) => r["RideRankingListCanvas#" + ao];
function h(ao, ap, aq, ar, as) {
  return (
    (ao.style.left = ap + "px"),
    (ao.style.top = aq + "px"),
    ar !== void 0 && (ao.style.width = ar + "px"),
    as !== void 0 && (ao.style.height = as + "px"),
    ao
  );
}
function u(ao, ap, aq) {
  return ae(ao, ap, "", aq);
}
var mt = class {
  constructor(ao, ap, aq, ar = {}) {
    ((this.store = ap),
      (this.env = aq),
      (this.instance = ar.panel === "instance"),
      (this.muc = 0),
      (this.warned = null),
      (this.open = !1),
      (this.type = 0),
      (this.scope = l),
      (this.page = 1),
      (this.pages = 1),
      (this.search = ""),
      (this.picked = 0),
      (this.pickedName = ""),
      (this.pickedOnline = null),
      (this.menuWait = null),
      (this.awardType = 0),
      (this.totalOpen = !1),
      (this.awardOpen = !1),
      this.build(ao));
  }
  ["build"](ao) {
    let ap = (this.window = new g(ao, {
      className: "rk-window" + (this.instance ? " rk-instance" : ""),
      title: r["排行榜"],
      onClose: () => this.closed(),
    }));
    this.win = ap.root;
    let aq = (this.body = ap.body);
    ((this.tabs = h(a("div", "it-tabs rk-tabs"), 135, 2)),
      (this.tabAll = u(
        "it-tab rk-tab",
        this.instance ? r["江湖榜"] : r["RankingListPanel#江湖榜"],
        () => this.setScope(l),
      )),
      (this.tabSame = u("it-tab rk-tab", this.sameLabel(null), () => this.setScope(m))),
      this.tabs.append(this.tabAll, this.tabSame));
    let ar = h(a("div", "rk-left"), 10, 0);
    this.note = h(a("div", "rk-note"), 356, 4);
    let as = h(a("div", "rk-boards-view"), 13, 23, 100, 146);
    ((this.boardList = a("div", "rk-boards")),
      as.append(this.boardList),
      (this.rule = h(a("div", "rk-rule"), 22, 210, 100, 94)));
    let au = h(a("div", "rk-search-bg"), 12, 306, 88, 20);
    ((this.searchInput = h(a("input", "rk-search"), 16, 306)),
      (this.searchInput.type = "text"),
      (this.searchInput.maxLength = 14),
      (this.searchInput.placeholder = this.instance
        ? r["支持模糊搜索"]
        : r["RankingListPanel#支持模糊搜索"]),
      this.searchInput.addEventListener("keydown", (az) => az.stopPropagation()));
    let av = h(
        u("it-btn rk-search-btn", r["搜"], () => this.submitSearch()),
        104,
        306,
      ),
      aw = this.buildMain(ao),
      ax = this.buildSlide(),
      ay = h(
        u(
          "it-btn rk-total-btn" + (this.instance ? " hidden" : ""),
          r["RankingListPanel#统计"],
          () => this.toggleTotal(),
        ),
        136,
        306,
      );
    ((this.gmBtn = h(
      u("it-btn rk-gm-btn hidden", "Xếp lại", () => this.store.refreshNow()),
      470,
      -27,
    )),
      af(this.gmBtn, "Lệnh thử nghiệm: xếp lại bảng ngay, không chờ tới giờ chốt"),
      aq.append(this.tabs, ar, this.note, as),
      this.instance &&
        ((this.mucBtns = n.map((az, aA) => {
          let aB = h(
            u("it-btn rk-muc-btn", az, () => this.setMuc(aA)),
            13 + (aA % 2) * 51,
            172 + Math.floor(aA / 2) * 19,
            50,
            18,
          );
          return (aq.append(aB), aB);
        })),
        this.syncMuc()),
      (this.boardScroll = new ag({
        parent: aq,
        viewport: as,
        content: this.boardList,
        x: 113,
        y: 23,
        height: 146,
      })),
      aq.append(this.rule, au, this.searchInput, av, aw, ax, ay, this.gmBtn),
      (this.buffer = a("div", "rk-buffer hidden")),
      (this.bufferIcon = a("div", "rk-buffer-icon")),
      this.buffer.append(this.bufferIcon),
      aq.append(this.buffer));
  }
  ["showBuffer"]() {
    (this.buffer.classList.remove("hidden"), ah(this.bufferIcon));
  }
  ["hideBuffer"]() {
    (this.buffer.classList.add("hidden"), ai(this.bufferIcon));
  }
  ["buildMain"](ao) {
    let ap = (this.main = h(a("div", "rk-main"), 135, 22)),
      aq = a("div", "rk-detail");
    ((this.frame = new i(() => (this.env.items ? this.env.items() : null), ao)),
      aq.append(...this.frame.nodes),
      (this.colRank = h(a("span", "rk-col-head rk-col-rank", r["排名"]), 15, 6)),
      (this.colName = h(a("span", "rk-col-head rk-col-name", v("姓名")), 54, 6, 80, 20)),
      (this.colValue = h(a("span", "rk-col-head rk-col-value"), 136, 6, 84, 20)),
      (this.rowsBox = h(a("div", "rk-rows"), 3, 29, 218)),
      (this.rows = []));
    for (let au = 0; au < a2; au++) {
      let av = { node: null, cells: [], row: null };
      ((av.node = u("rk-row hidden", "", () => {})),
        av.node.addEventListener("click", (aw) => this.rowClick(av.row, aw)),
        av.node.addEventListener("contextmenu", (aw) => aw.preventDefault()),
        av.node.addEventListener("pointerenter", (aw) => {
          av.row &&
            aw.pointerType !== "touch" &&
            ((this.nameTip.textContent = av.row.name),
            (this.nameTip.style.top = 29 + au * 22 + "px"),
            this.nameTip.classList.remove("hidden"));
        }),
        av.node.addEventListener("pointerleave", () => this.nameTip.classList.add("hidden")));
      for (let aw of ["rk-cell-rank", "rk-cell-name", "rk-cell-value"]) {
        let ax = a("span", "rk-cell " + aw);
        (av.cells.push(ax), av.node.append(ax));
      }
      (this.rows.push(av), this.rowsBox.append(av.node));
    }
    ((this.nameTip = a("div", "rk-name-tip hidden")),
      (this.mineLabel = a("span", "rk-mine-label", v("您的当前排名") + "：")),
      (this.mineValue = a("span", "rk-mine-value", gt)),
      (this.firstBtn = h(
        u("it-btn rk-first", v("首页"), () => this.setPage(1)),
        38,
        284,
      )),
      (this.prevBtn = h(
        u("rk-page-btn rk-prev", "Trước", () => this.setPage(this.page - 1)),
        80,
        284,
      )),
      (this.pageText = h(a("span", "rk-page", "1/1"), 100, 284)),
      (this.nextBtn = h(
        u("rk-page-btn rk-next", "Sau", () => this.setPage(this.page + 1)),
        129,
        284,
      )),
      (this.lastBtn = u("it-btn rk-last", v("尾页"), () => this.setPage(this.pages))),
      (this.awardBtn = u("it-btn rk-award-btn hidden", "Thưởng", () => this.toggleAward())),
      (this.detailTitle = h(a("div", "rk-detail-title"), 278, 14, 96, 40)),
      (this.detailState = h(a("div", "rk-detail-state hidden", It), 278, 100, 96, 40)),
      (this.likeText = h(a("div", "rk-detail-count rk-detail-like"), 260, 255)),
      (this.dislikeText = h(a("div", "rk-detail-count rk-detail-dislike"), 383, 255)),
      (this.likeBtn = h(
        u("it-btn2 rk-like-btn", v("崇拜一下"), () => this.vote(a1)),
        264,
        278,
      )),
      (this.dislikeBtn = h(
        u("it-btn2 rk-dislike-btn", v("鄙视一下"), () => this.vote(a0)),
        342,
        278,
      )),
      aq.append(
        this.detailTitle,
        this.detailState,
        h(a("div", "rk-detail-label", v("崇拜鄙视次数")), 222, 255),
        this.likeText,
        this.dislikeText,
        this.likeBtn,
        this.dislikeBtn,
        this.frame.star,
      ));
    let ar = (this.rideDetail = a("div", "rk-ride"));
    ((this.rideName = h(a("div", "rk-ride-name"), 254, 121)),
      (this.rideSavvy = h(a("div", "rk-ride-savvy"), 380, 121)),
      ar.append(
        h(a("div", "rk-ride-title"), 225, 6, 204, 20),
        h(a("div", "rk-ride-dream"), 290, 104),
        h(a("div", "rk-ride-label", y("名称悟性")), 227, 121),
        this.rideName,
        this.rideSavvy,
        h(a("div", "rk-ride-value-title"), 227, 145),
        h(a("div", "rk-ride-label", y("攻击潜力")), 227, 167),
        h(a("div", "rk-ride-label", y("防御潜力")), 227, 180),
        h(a("div", "rk-ride-label", y("轻身潜力")), 227, 193),
        h(a("div", "rk-ride-label", y("健体潜力")), 227, 206),
      ));
    let as = a("div", "rk-pager");
    return (
      as.append(
        this.firstBtn,
        this.prevBtn,
        this.pageText,
        this.nextBtn,
        this.lastBtn,
        this.awardBtn,
      ),
      (this.titleImg = h(a("div", "rk-title-img hidden"), 266, 16, 120, 21)),
      (this.titleNote = h(a("div", "rk-title-note hidden"), 3, 274, 218, 10)),
      ap.append(
        aq,
        ar,
        this.titleImg,
        this.titleNote,
        this.colRank,
        this.colName,
        this.colValue,
        this.rowsBox,
        this.mineLabel,
        this.mineValue,
        as,
        this.nameTip,
      ),
      ap
    );
  }
  ["buildSlide"]() {
    let ao = h(a("div", "rk-slide"), 135, 17, 434, 278),
      ap = (this.total = a("div", "rk-overlay rk-total")),
      aq = r["RankingListTotalCanvas#全部排行榜名称"] + "\x0a" + r["神圣战斗力"],
      ar = r["RankingListTotalCanvas#全部排行榜名称2"]
        .split("\x0a")
        .slice(0, ct.length)
        .join("\x0a"),
      as = (ax, ay) => h(a("div", "rk-total-head", r["RankingListTotalCanvas#" + ay]), ax, 26);
    ((this.totalCols = [86, 160, 298, 370].map((ax) => h(a("div", "rk-total-col"), ax, 54))),
      ap.append(
        h(a("div", "rk-total-names", aq), 10, 54),
        as(86, "江湖榜"),
        this.totalCols[0],
        as(160, "同级榜"),
        this.totalCols[1],
        h(a("div", "rk-total-names", ar), 222, 54),
        as(298, "江湖榜"),
        this.totalCols[2],
        as(370, "同级榜"),
        this.totalCols[3],
      ));
    let au = (this.award = a("div", "rk-overlay rk-award")),
      av = h(a("div", "rk-award-view"), 10, p.top, p.leftColW, p.viewH);
    ((this.awardBoards = a("div", "rk-award-boards")),
      (this.awardBoards.style.width = p.leftColW - 15 + "px"),
      av.append(this.awardBoards));
    let aw = h(a("div", "rk-award-view"), 10 + p.rightColX, p.top, p.rightColInnerW, p.viewH);
    return (
      (this.awardBody = a("div", "rk-award-body")),
      (this.awardBody.style.width = p.rightColInnerW + "px"),
      aw.append(this.awardBody),
      au.append(av, aw),
      (this.awardLeftScroll = new ag({
        parent: au,
        viewport: av,
        content: this.awardBoards,
        x: 10 + p.leftColW - 8,
        y: p.top,
        height: p.viewH,
      })),
      (this.awardRightScroll = new ag({
        parent: au,
        viewport: aw,
        content: this.awardBody,
        x: 10 + p.rightColX + p.rightColInnerW - 8,
        y: p.top,
        height: p.viewH,
      })),
      (this.awardSlots = []),
      ao.append(ap, au),
      ao
    );
  }
  ["setOpen"](ao) {
    if (ao) {
      let ap = this.open;
      (this.window.open(),
        (this.open = !0),
        !ap && this.env.sound && this.env.sound(!0),
        this.store.requestCatalog(),
        this.store.requestAward(),
        this.renderCatalog());
    } else this.window.close();
  }
  ["closed"]() {
    (this.open && this.env.sound && this.env.sound(!1),
      (this.open = !1),
      this.hideBuffer(),
      this.rideFrame && this.rideFrame.hide(),
      this.slideTotal(!1, !0),
      this.slideAward(!1, !0),
      this.nameTip.classList.add("hidden"),
      this.frame.hideTip(),
      this.hideAwardTip(),
      (this.search = ""),
      (this.searchInput.value = ""),
      this.instance ||
        ((this.type = 0), (this.scope = l), (this.page = 1), (this.pages = 1), (this.picked = 0)));
  }
  ["toggle"]() {
    if (this.open && ak(this.win)) {
      aj(this.win);
      return;
    }
    this.setOpen(!this.open);
  }
  ["boards"]() {
    return this.store.boards.filter((ao) =>
      this.instance ? ao.instance && o(ao.id) === this.muc : !ao.hidden,
    );
  }
  ["boardName"](ao) {
    return (
      (this.instance && At.get(s(ao.id))) ||
      (this.instance && o(ao.id) ? ao.name.replace(/ \([^)]*\)$/, "") : ao.name)
    );
  }
  ["setMuc"](ao) {
    if (!this.instance || ao === this.muc) return;
    let ap = t(s(this.type), ao);
    ((this.muc = ao), this.syncMuc());
    let aq = this.boards();
    ((this.type = aq.some((ar) => ar.id === ap) ? ap : aq.length > 0 ? aq[0].id : 0),
      (this.page = 1),
      (this.pages = 1),
      (this.search = ""),
      this.renderCatalog());
  }
  ["syncMuc"]() {
    for (let [ao, ap] of (this.mucBtns || []).entries())
      ap.classList.toggle("is-selected", ao === this.muc);
  }
  ["sameLabel"](ao) {
    return ao && ao.sameKind
      ? r["RankingListPanel#同类榜"]
      : this.instance
        ? r["同级榜"]
        : r["RankingListPanel#同级榜"];
  }
  ["renderCatalog"]() {
    let ao = this.boards();
    (ao.some((aq) => aq.id === this.type) ||
      ((this.type = ao.length > 0 ? ao[0].id : 0), (this.scope = l), (this.page = 1)),
      this.boardList.replaceChildren());
    for (let aq of ao) {
      let ar = u("rk-board" + (aq.id === this.type ? " is-selected" : ""), "", () =>
        this.setBoard(aq.id),
      );
      (ar.append(a("span", "rk-board-text", this.boardName(aq))), this.boardList.append(ar));
    }
    this.boardScroll.update(ao.length * 20, !0);
    let ap = this.store.hour;
    ((this.note.textContent = this.instance
      ? r["每日凌晨6点更新排行数据"].replace("6h", ap + "h")
      : r["RankingListPanel#0"].replace("06:00", String(ap).padStart(2, "0") + ":00")),
      this.gmBtn.classList.toggle("hidden", !this.store.gm),
      this.renderBoard());
  }
  ["setBoard"](ao) {
    if (ao === this.type) return;
    this.type = ao;
    let ap = this.store.board(ao);
    ((!ap || !ap.sameLevel || ap.sameKind) && (this.scope = l),
      (this.page = 1),
      (this.pages = 1),
      (this.search = ""),
      this.slideTotal(!1),
      this.slideAward(!1));
    for (let [aq, ar] of this.boards().entries())
      this.boardList.children[aq].classList.toggle("is-selected", ar.id === ao);
    this.renderBoard();
  }
  ["setScope"](ao) {
    let ap = this.store.board(this.type);
    !ap ||
      ao === this.scope ||
      (ao === m && !ap.sameLevel) ||
      ((this.scope = ao),
      (this.page = 1),
      (this.pages = 1),
      this.slideTotal(!1),
      this.slideAward(!1),
      this.renderBoard());
  }
  ["setPage"](ao) {
    ((ao = Math.max(1, Math.min(this.pages, ao))),
      ao !== this.page && ((this.page = ao), this.showPage(!0)));
  }
  ["submitSearch"]() {
    let ao = this.searchInput.value.trim();
    if ((this.searchInput.blur(), ao === "")) {
      (this.env.alert || this.env.notice)(Nt);
      return;
    }
    ao !== this.search && ((this.search = ao), (this.page = 1), (this.pages = 1), this.showPage());
  }
  ["isRide"](ao) {
    return !!(ao && ao.sameKind);
  }
  ["renderBoard"]() {
    let ao = this.store.board(this.type),
      ap = this.isRide(ao);
    (this.tabSame.classList.toggle("hidden", !ao || !ao.sameLevel),
      this.tabAll.classList.toggle("is-down", this.scope === l),
      this.tabSame.classList.toggle("is-down", this.scope === m),
      (this.tabSame.textContent = this.sameLabel(ao)),
      (this.rule.textContent = ao ? (this.scope === m ? ao.ruleSame : ao.rule) : ""));
    let aq = !this.instance && this.scope === l ? ot(this.type) : "";
    ((this.titleNote.textContent = aq),
      this.titleNote.classList.toggle("hidden", !aq),
      (this.colValue.textContent = ao ? ao.column : ""),
      (this.colName.textContent = ap ? r["Rank_RankMediator#坐骑主人"] : v("姓名")),
      this.main.classList.toggle("is-ride", ap),
      (this.mineLabel.textContent = ap ? r["您的当前排名："] : v("您的当前排名") + "："),
      h(this.lastBtn, ap ? 154 : 156, 284),
      h(this.titleImg, 266, ap ? 4 : 16),
      h(this.awardBtn, ap ? 187 : 189, 284),
      (this.picked = 0),
      this.clearDetail(),
      this.showPage(!0));
  }
  ["showPage"](ao = !1) {
    if (!this.open || this.type === 0) return;
    let ap = this.env.self(),
      aq = this.store.board(this.type),
      ar = this.store.want(
        this.type,
        this.scope,
        aq && aq.sameKind ? null : ap.level,
        this.page,
        this.search,
      );
    (this.renderPage(ar), ao && (!ar || this.store.now() - ar.at >= x) && this.showBuffer());
  }
  ["onPage"](ao) {
    let ap = ao.page;
    this.open &&
      ap.type === this.type &&
      ap.scope === this.scope &&
      ap.page === this.page &&
      ao.search === this.search &&
      this.renderPage(ao);
  }
  ["renderPage"](ao) {
    let ap = this.store.board(this.type),
      aq = ao ? ao.page.rows : [];
    (ao && this.hideBuffer(), ao && (this.pages = Math.max(1, ao.page.pages)));
    for (let [ar, as] of this.rows.entries()) {
      let au = aq[ar] || null;
      ((as.row = au),
        as.node.classList.toggle("hidden", !au),
        au &&
          ((as.cells[0].textContent = String(au.rank)),
          (as.cells[1].textContent = xt(au.name)),
          (as.cells[2].textContent = ap && ap.time ? Tt(au.value) : String(au.value)),
          (as.node.className =
            "rk-row" +
            (au.rank === 1 ? " is-top1" : au.rank <= 3 ? " is-top3" : "") +
            (au.id === this.picked ? " is-picked" : ""))));
    }
    if (
      ((this.mineValue.textContent = ao && ao.page.mine > 0 ? String(ao.page.mine) : gt),
      (this.pageText.textContent = this.page + "/" + this.pages),
      (this.firstBtn.disabled = this.prevBtn.disabled = this.page <= 1),
      (this.lastBtn.disabled = this.nextBtn.disabled = this.page >= this.pages),
      ao && aq.length === 0)
    ) {
      ((this.picked = 0),
        this.clearDetail(),
        this.warned !== ao &&
          ((this.warned = ao),
          ap && ap.sameKind && this.scope === m && this.search === ""
            ? (this.env.alert || this.env.notice)(Bt)
            : this.env.notice(
                this.search !== "" ? (this.instance ? Et : Pt) : this.instance ? _t : Mt,
              )));
      return;
    }
    aq.length > 0 && !aq.some((av) => av.id === this.picked) && this.pick(aq[0]);
  }
  ["clearDetail"]() {
    (this.frame.clear(),
      this.titleImg.classList.add("hidden"),
      this.rideFrame && this.rideFrame.set(null),
      (this.likeText.textContent = "0"),
      (this.dislikeText.textContent = "0"),
      this.detailState.classList.add("hidden"),
      (this.rideName.textContent = ""),
      (this.rideSavvy.textContent = ""));
  }
  ["rowClick"](ao, ap) {
    if (!ao) return;
    let aq = {
      id: ao.id,
      row: ao,
      type: this.type,
      instance: this.instance,
      clientX: ap.clientX || 0,
      clientY: ap.clientY || 0,
    };
    if (ao.id === this.picked && this.pickedOnline !== null) {
      ((this.menuWait = null), this.showRowMenu(aq, this.pickedOnline));
      return;
    }
    (this.pick(ao), (this.menuWait = aq));
  }
  ["showRowMenu"](ao, ap) {
    this.open && this.env.rowMenu && this.env.rowMenu(ao.row, { ...ao, online: ap });
  }
  ["answered"](ao, ap) {
    this.pickedOnline = ap;
    let aq = this.menuWait;
    aq && aq.id === ao && ((this.menuWait = null), this.showRowMenu(aq, ap));
  }
  ["pick"](ao) {
    if (ao) {
      (ao.id !== this.picked && (this.pickedOnline = null),
        (this.menuWait = null),
        (this.picked = ao.id),
        (this.pickedName = ao.name));
      for (let ap of this.rows)
        ap.node.classList.toggle("is-picked", !!ap.row && ap.row.id === ao.id);
      this.isRide(this.store.board(this.type))
        ? this.env.viewMount && (this.ensureRideFrame(), this.env.viewMount(ao.id))
        : this.store.requestPlayer(ao.id);
    }
  }
  ["ensureRideFrame"]() {
    return (
      !this.rideFrame &&
        this.env.rideFrame &&
        (this.rideFrame = this.env.rideFrame(this.rideDetail)),
      this.rideFrame
    );
  }
  ["onRideView"](ao) {
    if (!this.open || ao.role !== this.picked || !this.isRide(this.store.board(this.type))) return;
    let ap = ao.mount;
    (ab(this.rideName, ap ? ap.name : "", { w: 79, h: 20 }),
      (this.rideSavvy.textContent = ap ? String(ap.savvy) : ""));
    let aq = this.ensureRideFrame();
    (aq && aq.set(ap), this.showTitle(!0), this.answered(ao.role, ao.online !== !1));
  }
  ["onPlayer"](ao) {
    ao.id !== this.picked ||
      !this.open ||
      (this.frame.clear(),
      this.titleImg.classList.add("hidden"),
      this.detailState.classList.toggle("hidden", !!ao.online),
      (this.likeText.textContent = String(ao.like)),
      (this.dislikeText.textContent = String(ao.dislike)),
      this.answered(ao.id, !!ao.online));
  }
  ["onEquip"](ao) {
    if (ao.id === this.picked && this.open) {
      let ap = ao.id;
      ((this.frame.ownerName = this.pickedName),
        Promise.resolve(this.frame.set(ao)).then(() => {
          ap === this.picked &&
            this.open &&
            this.showTitle(this.frame.figure.node.childElementCount > 0);
        }));
    }
  }
  ["showTitle"](ao) {
    let ap = !this.instance && this.scope === l && this.page === 1 ? ht(this.type) : "";
    (ap && (this.titleImg.style.backgroundImage = 'url("' + ap + "\x22)"),
      this.titleImg.classList.toggle("hidden", !ap || !ao));
  }
  ["onVote"](ao) {
    ao.id === this.picked &&
      ((this.likeText.textContent = String(ao.like)),
      (this.dislikeText.textContent = String(ao.dislike)));
  }
  ["vote"](ao) {
    this.picked !== 0 && this.store.vote(this.picked, ao);
  }
  ["slideTotal"](ao, ap = !1) {
    ((this.totalOpen = ao),
      this.total.classList.toggle("no-slide", ap),
      this.total.classList.toggle("is-open", ao));
  }
  ["slideAward"](ao, ap = !1) {
    ((this.awardOpen = ao),
      this.award.classList.toggle("no-slide", ap),
      this.award.classList.toggle("is-open", ao),
      ao || this.hideAwardTip());
  }
  ["toggleTotal"]() {
    (this.slideAward(!1),
      this.slideTotal(!this.totalOpen),
      this.totalOpen && (this.renderTotal(this.store.stats || []), this.store.requestStats()));
  }
  ["renderTotal"](ao) {
    let [ap, aq] = pt(yt, ao),
      [ar, as] = pt(ct, ao);
    [ap, aq, ar, as].forEach((au, av) => {
      this.totalCols[av].textContent = au;
    });
  }
  ["onStats"](ao) {
    this.totalOpen && this.renderTotal(ao);
  }
  ["onAward"]() {
    (this.awardBtn.classList.toggle("hidden", this.store.awardRows.length === 0),
      this.awardOpen && this.renderAward());
  }
  ["toggleAward"]() {
    (this.slideTotal(!1),
      this.slideAward(!this.awardOpen),
      this.awardOpen && (this.renderAward(), this.store.requestAward()));
  }
  ["awardBoardList"]() {
    let ao = new Set(this.store.awardRows.map((ap) => ap.type));
    return Ct.filter(([ap]) => ao.has(ap));
  }
  ["renderAward"]() {
    let ao = this.awardBoardList();
    (ao.some(([ap]) => ap === this.awardType) || (this.awardType = ao.length > 0 ? ao[0][0] : 0),
      this.awardBoards.replaceChildren());
    for (let [ap, aq] of ao) {
      let ar = u(
        "rk-board rk-award-board" + (ap === this.awardType ? " is-selected" : ""),
        "",
        () => {
          ((this.awardType = ap), this.renderAward());
        },
      );
      (ar.append(a("span", "rk-board-text", aq)), this.awardBoards.append(ar));
    }
    (this.awardLeftScroll.update(Math.max(1, ao.length * p.rowH), !0), this.renderAwardDetail());
  }
  ["renderAwardDetail"]() {
    (this.hideAwardTip(), this.awardBody.replaceChildren(), (this.awardSlots = []));
    let ao = this.env.items ? this.env.items() : null;
    this.awardBody.append(h(a("div", "rk-award-note", St), 0, 0, p.fullW, ut));
    let ap = ut + 6,
      aq = !0;
    for (let ar = 1; ar <= 10; ar++) {
      let as = this.store.awardRows.filter((av) => av.type === this.awardType && av.top === ar);
      if (as.length === 0) continue;
      (aq || (ap += 10),
        (aq = !1),
        this.awardBody.append(
          h(a("div", "rk-award-title", "Hạng " + ar), 0, ap, p.rightColInnerW - 4),
        ),
        (ap += 23));
      let au = Math.ceil(as.length / 6);
      for (let av = 0; av < au; av++) {
        let aw = as.slice(av * 6, av * 6 + 6),
          ax = p.fullW - aw.length * p.cellW;
        for (let [ay, az] of aw.entries()) {
          let aA = ac("rk-award-slot");
          ((aA.root.style.left = 1 + ax + ay * p.cellW + "px"),
            (aA.root.style.top = ap + av * p.cellW + "px"),
            (aA.root.style.transform = "scale(" + p.cellW / 39 + ")"));
          let aB = ao && ao.def ? ao.def(az.item) : void 0;
          (ad(aA, aB, aB ? { count: az.count, quality: 1, bind: !0 } : null),
            (aA.root.draggable = !1),
            this.bindAwardTip(aA, az),
            this.awardSlots.push({ view: aA, item: az.item, count: az.count }),
            this.awardBody.append(aA.root));
        }
      }
      ap += au * p.cellW + 6;
    }
    ((this.awardBody.style.height = Math.max(1, ap) + "px"),
      this.awardRightScroll.update(Math.max(1, ap)));
  }
  ["bindAwardTip"](ao, ap) {
    let aq = () => (this.env.items ? this.env.items() : null);
    (ao.root.addEventListener("pointerenter", (ar) => {
      let as = aq();
      if (!as || !as.tooltip || !as.def || !as.def(ap.item)) return;
      let au = {
        slot: 0,
        id: ap.item,
        count: Math.max(ap.count, 1),
        quality: 1,
        bind: !0,
        dur: 0,
        innate: 0,
        stars: [],
        opts: [],
      };
      as.tooltip.show(ap.item, () => as.describe(au, "bag"), ar.clientX, ar.clientY, {
        anchor: ao.root,
        compare: as.compareFor ? as.compareFor(au) : null,
      });
    }),
      ao.root.addEventListener("pointermove", (ar) => {
        let as = aq();
        as && as.tooltip && as.tooltip.move(ar.clientX, ar.clientY);
      }),
      ao.root.addEventListener("pointerleave", () => this.hideAwardTip()));
  }
  ["hideAwardTip"]() {
    this.awardSlots && this.awardSlots.length > 0 && this.frame.hideTip();
  }
};
export { qt as a, ot as b, r as c, Gt as d, dt as e, Lt as f, yt as g, ct as h, pt as i, mt as j };
