import {
  A as e,
  D as f,
  F as h,
  G as i,
  ba as l,
  da as n,
  e as r,
  ea as s,
  g as t,
  n as u,
  p as v,
  q as x,
  r as A,
  s as Q,
  t as a0,
  u as a1,
  w as a2,
  x as a3,
  z as a4,
} from "./chunk-L26IDQ3S.js";
import {
  D as a5,
  F as a6,
  W as a7,
  X as a8,
  Z as a9,
  _ as aa,
  t as ab,
  ua as ac,
  v as ad,
  w as ae,
  x as af,
} from "./chunk-TXRBR47T.js";
import { b as ag, d as ah, e as ai } from "./chunk-Y6JUPMT3.js";
import { d as aj } from "./chunk-6R4OMS7L.js";
import { U as ak, V as al } from "./chunk-MBGQJ7I7.js";
import { i as am } from "./chunk-M2HFZX25.js";
function y(an, ao, ap, aq, ar, as) {
  let au = x(v("div", "mbh-i mbh-i-" + ao), { x: ap, y: aq, w: ar, h: as });
  return (an.append(au), au);
}
function b(an, ao, ap, aq, ar, as, au) {
  let av = x(v("div", "mbh-t " + (ap || ""), ao), { x: aq, y: ar, w: as, h: au });
  return (an.append(av), av);
}
function dt(an) {
  let ao = i(an);
  return (
    ao.el.classList.add("mbh-tick"),
    an.phai && ao.el.classList.add("mbh-tick--phai"),
    ao.el.lastChild.classList.add("mbh-nhan"),
    ao
  );
}
function w(an, ao = {}) {
  let ap = {
    root: an.el,
    get visible() {
      return an.mo;
    },
    open() {
      let aq = an.mo;
      (an.hien(), !aq && ao.onOpen && ao.onOpen());
    },
    close() {
      an.mo && (an.an(), ao.onClose && ao.onClose());
    },
    toggle() {
      an.mo ? ap.close() : ap.open();
    },
  };
  return ap;
}
function G(an) {
  let ao = a4({ an: !0 });
  (an.modal && ((ao.dataset.stack = "modal"), (ao.style.zIndex = "54")),
    (an.modal || an.den) && ao.append(v("div", an.den ? "mk-che mbh-den" : "mk-che")));
  let ap = x(v("div", "mk-cs"), { x: an.x, y: an.y, w: an.w, h: an.h });
  y(ap, an.nen, 0, 0, an.w, an.h);
  let aq = null;
  if (an.tieuDe != null) {
    let au = v("div", "mk-cs-tieu-de");
    ((aq = A(an.tieuDe, "tieu-de")),
      au.append(aq),
      an.tieuDeW && ((au.style.width = an.tieuDeW + "px"), (au.style.padding = "0")),
      ap.append(au));
  } else ap.append(v("div", "mk-cs-keo"));
  let ar = {
      el: ao,
      cs: ap,
      get mo() {
        return !ao.classList.contains("hidden");
      },
      hien() {
        (ar.mo || a2(ao), ao.classList.remove("hidden"), am(ao));
      },
      an() {
        ao.classList.add("hidden");
      },
      dong() {
        ar.mo && (ar.an(), an.onDong && an.onDong());
      },
      tieuDe(av) {
        aq && Q(aq, av);
      },
    },
    as = a0(a1(v("button", "mk-close"), 80, 80));
  return (
    (as.type = "button"),
    as.setAttribute("aria-label", "Đóng"),
    as.addEventListener("click", () => ar.dong()),
    an.dong && ((as.style.right = "auto"), x(as, { x: an.dong.x - an.x, y: an.dong.y - an.y })),
    ap.append(as),
    ao.append(ap),
    a3(ao, ap),
    ar
  );
}
function St(an) {
  let ao = an.getBoundingClientRect(),
    ap = u(),
    aq = r(ap, ao.left, ao.top);
  return { x: aq.x, y: aq.y, w: ao.width / ap.k, h: ao.height / ap.k };
}
function Y(an) {
  let ao = a4({ ten: "mbh-lop-menu", z: 58 });
  ao.dataset.stack = "none";
  let ap = an.w || 128,
    aq = v("div", "mbh-menu"),
    ar = () => ao.remove();
  an.ds.forEach((ax, ay) => {
    let az = v("button", "mbh-menu-muc" + (ay === an.chon ? " is-chon" : ""), ax.chu);
    ((az.type = "button"),
      az.addEventListener("click", () => {
        (ar(), ax.onBam());
      }),
      aq.append(az));
  });
  let as = v("div", "mk-che");
  (as.addEventListener("pointerdown", (ax) => {
    (ax.preventDefault(), ar());
  }),
    ao.append(as, aq));
  let au = typeof an.neo.getBoundingClientRect == "function" ? St(an.neo) : an.neo,
    av = an.ds.length * 37,
    aw = u();
  if (an.duoi) {
    let ax = au.y + au.h + av > 720 + aw.ey ? au.y - av : au.y + au.h;
    x(aq, { x: au.x, y: ax, w: ap });
  } else (x(aq, t(au, { w: ap, h: av }, { ex: aw.ex, ey: aw.ey })), (aq.style.width = ap + "px"));
  return ((aq.style.height = ""), { el: ao, an: ar });
}
function qt() {
  let an = null,
    ao = null,
    ap = G({
      x: 395,
      y: 243,
      w: 450,
      h: 264,
      nen: "pop-hoi",
      modal: !0,
      dong: { x: 805, y: 213 },
      onDong: () => au(!1),
    }),
    aq = v("div", "mbh-hoi-loi");
  x(aq, { x: 425, y: 273, w: 390, h: 140 });
  let ar = h({
      kieu: "to",
      chu: "",
      x: 415,
      y: 422,
      w: 200,
      h: 65,
      khe: { x: 10 },
      onBam: () => au(!0),
    }),
    as = h({
      kieu: "to",
      chu: "",
      x: 625,
      y: 422,
      w: 200,
      h: 65,
      khe: { x: 10 },
      onBam: () => au(!1),
    });
  ap.el.append(aq, ar, as);
  function au(aw) {
    let ax = aw ? an : ao;
    ((an = ao = null), ap.an(), ax && ax());
  }
  function av(aw) {
    aq.textContent = "";
    for (let ax of Array.isArray(aw) ? aw : String(aw).split("\x0a")) {
      let ay = v(
        "div",
        typeof ax == "string" ? "" : ax.cls === "c-red" ? "mbh-do" : "",
        typeof ax == "string" ? ax : ax.text,
      );
      aq.append(ay);
    }
  }
  return {
    get visible() {
      return ap.mo;
    },
    ask(aw, ax, ay = "Đồng ý", az = "Hủy", aA = void 0) {
      (av(aw),
        (an = ax || null),
        (ao = aA || null),
        ar.datChu(ay),
        as.datChu(az),
        (ar.style.left = "415px"),
        as.classList.remove("hidden"),
        ap.hien());
    },
    tell(aw, ax = "Đồng ý") {
      (av(aw),
        (an = ao = null),
        ar.datChu(ax),
        (ar.style.left = "520px"),
        as.classList.add("hidden"),
        ap.hien());
    },
    close() {
      ((an = ao = null), ap.an());
    },
  };
}
function Wt(an) {
  let ao = x(v("div", an.thanh ? "mk-ds" : "mk-ds mbh-vuot"), {
      x: an.x,
      y: an.y,
      w: an.w,
      h: an.h,
    }),
    ap = x(v("div", "mk-abs"), { x: 0, y: 0, w: an.w, h: an.h });
  ap.style.overflow = "hidden";
  let aq = v("div", "mbh-cuon-noi");
  (ap.append(aq), ao.append(ap));
  let ar = new al({
      parent: ao,
      viewport: ap,
      content: aq,
      x: an.w - 25,
      y: an.thanhY || 0,
      height: an.thanhH || an.h,
    }),
    as = ar.update.bind(ar);
  return (
    (ar.update = (au, av) => {
      as(au, av);
      let aw = an.thanhH || ar.height;
      ((ar.node.style.height = aw + "px"), ak(ar, aw));
    }),
    an.vao && an.vao.append(ao),
    {
      el: ao,
      noi: aq,
      capNhat(au = !1) {
        ar.update(aq.offsetHeight || aq.scrollHeight || 0, au);
      },
    }
  );
}
function O(an, ao, ap, aq, ar, as) {
  let au = a1(x(v("label", "mk-abs mbh-bao"), { x: ap, y: aq, w: ar, h: as }), ar, as);
  return (au.append(ao), an.append(au), ao);
}
function D(an) {
  let ao = an.chon,
    ap = v("button", "mbh-tha");
  ((ap.type = "button"), x(ap, { x: an.x, y: an.y, w: an.w, h: 30 }));
  let aq = v("span", "mbh-tha-chu");
  (ap.append(aq, v("i", "mbh-i mbh-i-xuong mbh-tha-mui")),
    a1(ap, an.w, 30),
    ap.classList.toggle("mbh-tha-loc", !!an.loc),
    (ap.dataset.vlTap = "1"));
  let ar = () => {
    let as = an.ds.find((au) => au.id === ao);
    aq.textContent = as ? as.text : "";
  };
  return (
    ap.addEventListener("click", () =>
      Y({
        neo: ap,
        duoi: !0,
        w: an.w,
        chon: an.ds.findIndex((as) => as.id === ao),
        ds: an.ds.map((as) => ({
          chu: as.text,
          onBam: () => {
            ((ao = as.id), ar(), an.onChon(as.id));
          },
        })),
      }),
    ),
    ar(),
    an.vao.append(ap),
    { el: ap }
  );
}
function H(an, ao, ap, aq, ar, as = 127.5, au = !1) {
  let av = v("button", "mbh-mui mbh-i mbh-i-mui-trai"),
    aw = v("button", "mbh-mui mbh-i mbh-i-mui-phai");
  for (let [ay, az, aA] of [
    [av, ao, aq],
    [aw, ao + as, ar],
  ])
    ((ay.type = "button"),
      x(ay, { x: az - 1.75, y: ap - 4, w: 21, h: 43.5 }),
      a1(ay, 21, 43.5),
      ay.classList.toggle("mbh-mui-thap", au),
      ay.addEventListener("click", () => !ay.disabled && aA()),
      an.append(ay));
  let ax = b(an, "1/1", "mbh-so mbh-ngoc mbh-giua", ao + (as + 17.5) / 2 - 40, ap + 6.5, 80, 22);
  return {
    so: ax,
    dat(aB, aC) {
      ((ax.textContent = aB + "/" + aC), (av.disabled = aB <= 1), (aw.disabled = aB >= aC));
    },
  };
}
var bt = "Tạo bang nhanh",
  Nt = "Thêm 10 bot",
  ft = [
    ["帮会名称", 109, 140, "name", !1],
    ["现任帮主", 249, 140, "leader", !1],
    ["门派", 389, 140, "leaderPartyId", !0],
    ["帮中人数", 529, 140, "members", !0],
    ["等级总和", 669, 140, "totalLevel", !0],
    ["帮旗等级", 809, 140, "level", !0],
    ["本周击杀BOSS数", 949, 217, "bossWeek", !0],
  ];
function Et(an) {
  let { vao: ao, cols: ap } = an,
    aq = [];
  for (let [ar, as, au, av, aw] of ap) {
    let ax = x(v(aw ? "button" : "div", "mbh-dau-cot"), { x: as, y: 102, w: au, h: 36 }),
      ay = v("span", "mbh-dau-chu", a7(ar));
    if ((ax.append(ay), aw)) {
      ax.type = "button";
      let az = v("i", "mbh-i mbh-i-xuong mbh-dau-mui");
      (ax.append(az),
        aq.push({ field: av, mui: az }),
        ax.addEventListener("click", () => an.onSort(av)));
    }
    ao.append(ax);
  }
  return {
    w: ap[ap.length - 1][1] + ap[ap.length - 1][2] - an.x0 + n + 4,
    datSort(aA) {
      aq.forEach((aB) => aB.mui.classList.toggle("mbh-i-len", aB.field === aA));
    },
  };
}
function U(an, ao, ap, aq) {
  ((an.textContent = ""),
    ao.forEach((ar, as) =>
      an.append(
        x(v("div", "mbh-o mbh-cat " + aq[as][1], aq[as][0]), {
          x: ar[1] - ap,
          y: 0,
          w: ar[2],
          h: 36,
        }),
      ),
    ));
}
function Mt(an) {
  let ao = r(u(), an.clientX, an.clientY);
  return { x: ao.x, y: ao.y, w: 1, h: 1 };
}
var xt = class {
    constructor(an) {
      this.env = an;
      let ao = an.store;
      ((this.selected = 0), (this.sortKey = ""), (this.per = 10), (this.filter = ad));
      let ap = e({
        tieuDe: a7("帮会"),
        x: 86,
        y: 51,
        w: 1108,
        h: 625,
        tieuDeW: 385,
        ten: "mbh-ds",
        onDong: () => an.watch(),
      });
      this.p = w(ap, {
        onOpen: () => {
          (this.query(1), an.watch(), this.render());
        },
        onClose: () => an.watch(),
      });
      let aq = ap.el;
      (y(aq, "nen-ds", 94, 87, 1088, 579),
        (this.bang = Et({
          vao: aq,
          cols: ft,
          x0: 109,
          onSort: (ar) => {
            ((this.sortKey = ar), (this.selected = 0), this.render());
          },
        })),
        (this.area = s({
          x: 109,
          y: 143,
          w: this.bang.w,
          h: 405,
          dongCao: 36,
          khe: 5,
          vao: aq,
          veDong: (ar, as, au) => this.veDong(ar, au),
        })),
        this.area.el.classList.add("mbh-vuot"),
        b(aq, a7("每页"), "mbh-nhan", 113, 571.5, 40, 27),
        D({
          vao: aq,
          x: 155,
          y: 570,
          w: 90,
          ds: ac().map((ar) => ({ id: ar.id, text: String(ar.id) })),
          chon: 10,
          onChon: (ar) => {
            ((this.per = ar), this.query(1));
          },
        }),
        b(aq, a7("显示"), "mbh-nhan", 306, 571.5, 40, 27),
        D({
          vao: aq,
          x: 348,
          y: 570,
          w: 128,
          chon: ad,
          loc: !0,
          ds: [
            { id: ad, text: a7("所有帮会") },
            { id: ae, text: a7("自动招人帮会") },
            { id: af, text: a7("招人验证帮会") },
          ],
          onChon: (ar) => {
            ((this.filter = ar), this.query(1));
          },
        }),
        (this.auto = dt({
          chu: a7("自动同意任意帮主向本人发出的入帮邀请"),
          x: 957,
          y: 569,
          vao: aq,
          onDoi: (ar) => an.actions.setAutoInvite(ar),
        })),
        h({
          kieu: "nho-vang",
          chu: a7("创建帮会"),
          x: 113,
          y: 611,
          w: 122,
          h: 40,
          vao: aq,
          onBam: () =>
            ao.self.id
              ? an.say(a7("Banghui_BanghuiListPanelMediator#您已经在帮会内"))
              : an.toggle("create"),
        }),
        (this.pager = H(
          aq,
          294,
          613.5,
          () => this.query(Math.max(1, this.page() - 1)),
          () => this.query(Math.min(this.pages(), this.page() + 1)),
          127.5,
          !0,
        )),
        (this.gmBtn = h({
          kieu: "nho",
          chu: bt,
          x: 498,
          y: 611,
          w: 122,
          h: 40,
          vao: aq,
          onBam: () => an.actions.gm(ao.self.id ? "guild bot 10" : "guild tao"),
        })),
        (this.apply = h({
          kieu: "nho",
          chu: a7("申请入帮"),
          x: 860,
          y: 611,
          w: 122,
          h: 40,
          vao: aq,
          onBam: () => {
            let ar = this.row();
            ar && this.applyTo(ar.id);
          },
        })),
        h({
          kieu: "nho",
          chu: a7("襄阳归属"),
          x: 1041,
          y: 611,
          w: 122,
          h: 40,
          vao: aq,
          onBam: () => an.actions.openPanel("xiangyang"),
        }),
        ao.on("list", () => this.p.visible && this.render()),
        ao.on("self", () => this.p.visible && this.render()));
    }
    get ["needs"]() {
      return ["list"];
    }
    ["page"]() {
      return this.env.store.list ? this.env.store.list.page : 1;
    }
    ["pages"]() {
      return this.env.store.list ? Math.max(1, this.env.store.list.pages) : 1;
    }
    ["query"](an) {
      ((this.selected = 0), this.env.store.queryList(this.filter, this.per, an));
    }
    ["rows"]() {
      let an = this.env.store.list,
        ao = an ? an.rows.slice() : [];
      if (this.sortKey) {
        let ap = this.sortKey;
        ao.sort((aq, ar) => (Number(ar[ap]) || 0) - (Number(aq[ap]) || 0));
      }
      return ao;
    }
    ["row"]() {
      let an = this.rows();
      return an.find((ao) => ao.id === this.selected) || an[0] || null;
    }
    ["applyTo"](an) {
      this.env.store.self.id
        ? this.env.say(a7("Banghui_BanghuiListPanelMediator#不能申请入帮"))
        : this.env.actions.apply(an);
    }
    ["openMenu"](an, ao) {
      let ap = this.env,
        aq = "Banghui_BanghuiListPanelMediator#";
      Y({
        neo: Mt(ao),
        w: 128,
        ds: [
          { chu: a7(aq + "查看帮主"), onBam: () => ap.actions.lookPlayer(an.leaderId) },
          { chu: a7(aq + "查看帮会"), onBam: () => ap.actions.lookGuild(an.id) },
          { chu: a7(aq + "加为好友"), onBam: () => ap.actions.addFriend(an.leader) },
          { chu: a7(aq + "申请入帮"), onBam: () => this.applyTo(an.id) },
        ],
      });
    }
    ["veDong"](an, ao) {
      (ao.classList.add("mbh-dong"), ao.classList.toggle("mbh-chon", an.id === this.selected));
      let ap = [
        [a9(an.name), "mbh-vang"],
        [a9(an.leader), an.leaderOnline ? "mbh-vang" : "mbh-xam"],
        [an.leaderParty || "", "mbh-vang"],
        [an.members + "/" + an.max, "mbh-so mbh-vang-to"],
        [String(an.totalLevel), "mbh-so mbh-vang-to"],
        [("" + an.level + a7("级") + "\x20" + (an.flagName || "")).trim(), "mbh-so mbh-ngoc"],
        [String(an.bossWeek || 0), "mbh-so mbh-vang-to"],
      ];
      (U(ao, ft, 109, ap),
        (ao.dataset.vlTap = "1"),
        (ao.onclick = (aq) => {
          ((this.selected = an.id), this.render(), this.openMenu(an, aq));
        }));
    }
    ["render"]() {
      let an = this.env.store;
      (this.auto.datBat(!!an.self.autoInvite),
        this.gmBtn.classList.toggle("hidden", !this.env.gm),
        this.gmBtn.datChu(an.self.id ? Nt : bt));
      let ao = this.rows();
      (ao.length > 0 && !ao.some((ap) => ap.id === this.selected) && (this.selected = ao[0].id),
        this.bang.datSort(this.sortKey),
        this.area.datDs(ao, !0),
        this.apply.datTat(ao.length === 0),
        this.pager.dat(this.page(), this.pages()));
    }
  },
  vt = class {
    constructor(an) {
      ((this.env = an), (this.flagId = 1));
      let ao = e({
        tieuDe: a7("帮会创建"),
        x: 161,
        y: 25,
        w: 939,
        h: 680,
        tieuDeW: 385,
        ten: "mbh-tao",
      });
      this.p = w(ao);
      let ap = ao.el;
      y(ap, "nen-tao", 181, 65, 899, 620);
      let aq = (as, au, av, aw, ax, ay, az, aA) => {
        let aB = v(aA ? "textarea" : "input", "mbh-o-go " + as);
        return (
          (aB.maxLength = ay),
          (aB.placeholder = az),
          aA ||
            ((aB.type = "text"),
            aB.addEventListener("keydown", (aC) => aC.key === "Enter" && this.submit())),
          (aB.autocomplete = "off"),
          (aB.spellcheck = !1),
          aA
            ? (x(aB, { x: au, y: av, w: aw, h: ax }), ap.append(aB), aB)
            : O(ap, aB, au, av, aw, ax)
        );
      };
      (b(ap, a7("输入帮会名称"), "mbh-reu", 204, 93, 140, 27),
        (this.name = aq("mbh-giua", 351, 91.5, 525, 30, 12, a7("帮会名称2-6个字"))),
        h({
          kieu: "nho",
          chu: "Kiểm tra",
          x: 932,
          y: 86,
          w: 126,
          h: 40,
          vao: ap,
          onBam: () => {
            let as = this.name.value;
            as.length < 2 ? an.alert.tell(a7("帮会名字最少两个字")) : an.actions.checkName(as);
          },
        }),
        b(ap, a7("输入帮会公告"), "mbh-vang", 211, 161, 585, 27),
        (this.notice = aq("mbh-tb", 213, 200, 839, 118, 400, a7("在此输入公告"), !0)),
        b(ap, "Mô tả", "mbh-reu mbh-giua", 284, 352, 100, 27),
        b(ap, "Chọn hình", "mbh-reu mbh-giua", 580, 352, 100, 27),
        b(ap, "Chọn màu", "mbh-reu mbh-giua", 860.5, 352, 127, 27),
        b(ap, a7("输入帮旗名称"), "mbh-nhan mbh-giua", 202, 399, 264, 27),
        (this.flagName = aq("mbh-giua mbh-co-ten", 202, 446, 264, 32, 12, a7("帮旗名字2-6字"))));
      let ar = x(v("div", "mbh-co-loi"), { x: 200, y: 498, w: 268, h: 79 });
      (ar.append(
        v("span", "", a7("初始帮旗为一级") + "\x20"),
        v("span", "mbh-xanh", "【" + a7("可不断升级") + "】"),
        v("span", "", "\x20" + a7("Party_createPanel#帮旗加成").replace(/\n/g, "\x20")),
      ),
        ap.append(ar),
        y(ap, "co-khung", 530, 399, 200, 200),
        (this.flag = v("img", "mbh-co")),
        x(this.flag, { x: 540, y: 409, w: 180, h: 140 }),
        (this.flag.alt = ""),
        (this.flag.draggable = !1),
        ap.append(this.flag),
        y(ap, "o-trang", 599, 557, 64, 30),
        (this.pageText = b(ap, "1/4", "mbh-so mbh-ngoc mbh-giua", 599, 561, 64, 22)),
        (this.prev = v("button", "mbh-mui mbh-i mbh-i-mui-trai")),
        (this.next = v("button", "mbh-mui mbh-i mbh-i-mui-phai")));
      for (let [as, au, av] of [
        [this.prev, 505.75, -1],
        [this.next, 733.25, 1],
      ])
        ((as.type = "button"),
          x(as, { x: au, y: 477.25, w: 21, h: 43.5 }),
          a1(as, 21, 43.5),
          as.addEventListener("click", () => !as.disabled && this.pickFlag(this.flagId + av)),
          ap.append(as));
      (h({ kieu: "nho", chu: a7("颜色还原"), x: 859, y: 470, w: 130, h: 40, tat: !0, vao: ap }),
        b(ap, a7("Party_createPanel#建立帮会条件"), "mbh-phi", 191, 642.5, 740, 25),
        h({
          kieu: "nho",
          chu: a7("创建"),
          x: 946,
          y: 635,
          w: 122,
          h: 40,
          vao: ap,
          onBam: () => this.submit(),
        }),
        this.pickFlag(1),
        an.store.on("nameok", (aw) => {
          this.p.visible &&
            aw.ok &&
            an.say(a7("Banghui_BanghuiCreatPanelMediator#帮会名可以使用", aw.name), 0);
        }));
    }
    ["pickFlag"](an) {
      ((this.flagId = Math.min(4, Math.max(1, an))),
        ai(this.flag, 10 + this.flagId),
        (this.prev.disabled = this.flagId === 1),
        (this.next.disabled = this.flagId === 4),
        (this.pageText.textContent = this.flagId + "/4"));
    }
    ["submit"]() {
      let an = this.env,
        ao = this.name.value,
        ap = this.notice.value,
        aq = this.flagName.value;
      if (ao.length > 6 || ao.length < 2) {
        an.alert.tell(a7("帮会名字不符合"));
        return;
      }
      if (ap.length === 0) {
        an.alert.tell(a7("请输入公告"));
        return;
      }
      if (aq.length > 6 || aq.length < 2) {
        an.alert.tell(a7("帮旗名字不符合"));
        return;
      }
      an.actions.create(ao, ap, aq, this.flagId);
    }
    ["done"]() {
      ((this.name.value = ""),
        (this.notice.value = ""),
        (this.flagName.value = ""),
        this.pickFlag(1),
        this.p.close());
    }
  },
  _t = {
    "pop-dong": [457.5, 437.5],
    "pop-lenh": [451.5, 350.5],
    "pop-sl": [451.5, 289.5],
    "pop-ten": [445, 365],
    "nen-tc": [928.5, 491],
    "nen-doi": [787, 701],
    "nen-tg": [955.5, 712.5],
  };
function V(an, ao, ap, aq, ar) {
  let [as, au] = _t[an];
  return { x: ao - (as - aq) / 2, y: ap + ar - au, w: as, h: au };
}
function K(an, ao, ap, aq, ar, as) {
  let au = x(v("div", "mcb-i mcb-i-" + ao), { x: ap, y: aq, w: ar, h: as });
  return (an.append(au), au);
}
function It(an) {
  return [].concat(an).map((ao) => (typeof ao == "string" ? ao : ao.text));
}
function Tt(an, ao, ap, aq, ar, as, au) {
  let av = x(v("div", "mbh-t mcb-nhieu " + (ap || "")), { x: aq, y: ar, w: as, h: au });
  for (let aw of It(ao)) av.append(v("div", "", aw === "" ? "\u00a0" : aw));
  return (an.append(av), av);
}
function Z(an) {
  let ao = G(an),
    ap = ao.cs.querySelector(".mk-cs-tieu-de");
  return (ap && (ap.style.top = "-12.5px"), ao);
}
function Dt(an, ao, ap, aq, ar, as, au) {
  let av = v("input", "mbh-o-go mbh-giua mcb-so-go");
  return (
    (av.type = "text"),
    (av.inputMode = "numeric"),
    (av.maxLength = 15),
    (av.autocomplete = "off"),
    av.addEventListener("input", () => {
      let aw = av.value.replace(/\D/g, "");
      ((av.value = aw !== "" && Number(aw) > as() ? String(Math.floor(as())) : aw), au && au());
    }),
    O(an, av, ao, ap, aq, ar)
  );
}
var S = ["Bang Chủ Lệnh", "Thanh Long Lệnh", "Bạch Hổ Lệnh", "Chu Tước Lệnh", "Huyền Vũ Lệnh"],
  kt = [
    ["玩家名字", 109, 127, "name", !1, 119, 107],
    ["等级", 236, 50, "level", !0, 249, 25],
    ["帮中职务", 286, 120, "rank", !1, 321.5, 51],
    [S[0], 406, 100, "t0", !0, 417.5, 49, 476.5],
    [S[1], 506, 100, "t1", !0, 517, 55, 577],
    [S[2], 606, 100, "t2", !0, 613.5, 57, 680.5],
    [S[3], 706, 100, "t3", !0, 708.5, 72, 785.5],
    [S[4], 806, 100, "t4", !0, 818, 48, 876],
    ["铜钱", 906, 130, "copper", !0, 915, 84, 1009],
    ["本帮贡献", 1036, 130, "contrib", !0, 1052.5, 72, 1134.5],
  ],
  Pt = 275,
  yt = 79,
  wt = 6;
function Ot(an) {
  let ao = aa(an)[0],
    ap = [...ao.matchAll(/(\d+) ([^,\d]+?Lệnh)/g)].map((au) => [au[2], au[1]]),
    aq = ao.match(/([\d.]+) đồng/);
  aq && ap.push(["Tiền", aq[1]]);
  let ar = a4({ ten: "mcb-lop", z: 58 });
  ar.dataset.stack = "none";
  let as = v("div", "mk-che");
  return (
    as.addEventListener("pointerdown", (au) => {
      (au.preventDefault(), ar.remove());
    }),
    ar.append(as),
    f({ x: 861, y: 225, w: 278, h: 215, kieu: "toi", vao: ar }),
    b(ar, ao.split(/\s\d/)[0], "mcb-bua-tieu", 881, 245, 238, 25),
    ap.forEach(([au, av], aw) => {
      let ax = 270 + aw * 25;
      (ar.append(x(v("div", "mcb-bua-dong"), { x: 881, y: ax, w: 238, h: 25 })),
        b(ar, au, "mcb-bua-ten", 881, ax, 170, 25),
        b(ar, av, "mbh-so mbh-trang mcb-bua-so", 1051, ax + 1.5, au === "Tiền" ? 57 : 55, 22));
    }),
    ar
  );
}
var Lt = class {
    constructor(an) {
      ((this.env = an),
        (this.sortKey = ""),
        (this.per = 10),
        (this.pageNo = 1),
        (this.selected = -1));
      let ao = e({
        tieuDe: a7("帮会贡献"),
        x: 86,
        y: 51,
        w: 1108,
        h: 625,
        tieuDeW: 385,
        ten: "mcb-ch",
        onDong: () => an.watch(),
      });
      this.p = w(ao, {
        onOpen: () => {
          ((this.pageNo = 1),
            (this.sortKey = ""),
            an.bus.emit("audio:play", { id: "ui.open" }),
            an.watch(),
            this.render());
        },
        onClose: () => {
          (an.bus.emit("audio:play", { id: "ui.close" }), an.watch());
        },
      });
      let ap = ao.el;
      (K(ap, "nen-ch", 94, 87, 1088, 579),
        b(ap, "Quỹ cống hiến", "mbh-ngoc mbh-giua", 560, 98, 156, 27),
        b(ap, "Chi tiết cống hiến", "mbh-ngoc mbh-giua", 553, 243, 170, 27),
        (this.tokens = [131, 236, 306, 376, 446].map((ar) => {
          let as = l({ x: ar, y: 152, co: 60 });
          return (ap.append(as.el), as);
        })),
        b(ap, a7("帮贡铜钱存量"), "mbh-nhan mbh-giua", 520, 146, 170, 27),
        (this.coin = x(v("div", "mcb-coin"), { x: 669, y: 152.5, w: 20, h: 14 })),
        ap.append(this.coin),
        (this.copper = b(ap, "", "mbh-ngoc", 694, 146, 110, 27)),
        h({
          kieu: "nho",
          chu: a7("贡献铜钱"),
          x: 554,
          y: 182,
          w: 130,
          h: 40,
          khe: { x: 32 },
          vao: ap,
          onBam: () => an.panels.copper.show(),
        }),
        h({
          kieu: "nho",
          chu: a7("贡献令牌"),
          x: 716,
          y: 182,
          w: 130,
          h: 40,
          khe: { x: 32 },
          vao: ap,
          onBam: () => an.panels.token.show(),
        }),
        h({
          kieu: "nho",
          chu: a7("兑换帮派扩展符"),
          x: 937,
          y: 182.5,
          w: 200,
          h: 39,
          vao: ap,
          onBam: () => an.alert.ask(aa(an.store.info, !0), () => an.actions.charm()),
        }).addEventListener("contextmenu", (ar) => {
          (ar.preventDefault(), Ot(an.store.info));
        }),
        (this.sorts = []));
      for (let [ar, as, au, av, aw, ax, ay, az] of kt) {
        let aA = x(v(aw ? "button" : "div", "mcb-dau"), { x: as, y: Pt, w: au, h: yt }),
          aB = x(v("span", "mcb-dau-chu", ar.length > 8 || /Lệnh$/.test(ar) ? ar : a7(ar)), {
            x: ax - as,
            y: 0,
            w: ay,
            h: yt,
          });
        if (
          (aA.append(aB),
          aw &&
            ((aA.type = "button"),
            aA.addEventListener("click", () => {
              ((this.sortKey = av), this.render());
            }),
            az != null))
        ) {
          let aC = x(v("i", "mbh-i mbh-i-xuong mcb-dau-mui"), { x: az - as, y: 35, w: 20, h: 10 });
          (aA.append(aC), this.sorts.push({ field: av, mui: aC }));
        }
        ap.append(aA);
      }
      ((this.area = s({
        x: 109,
        y: 360,
        w: 1057 + n + 4,
        h: 200,
        dongCao: 36,
        khe: 5,
        vao: ap,
        veDong: (aD, aE, aF) => this.veDong(aD, aE, aF),
      })),
        this.area.el.classList.add("mbh-vuot"),
        b(ap, a7("每页"), "mbh-nhan", 1035, 573, 40, 27),
        D({
          vao: ap,
          x: 1077,
          y: 573,
          w: 90,
          ds: ac().map((aD) => ({ id: aD.id, text: String(aD.id) })),
          chon: 10,
          onChon: (aD) => {
            ((this.per = aD), (this.pageNo = 1), (this.sortKey = ""), this.render());
          },
        }),
        (this.pager = H(
          ap,
          568,
          574.5,
          () => this.turn(-1),
          () => this.turn(1),
          157.5,
        )),
        b(ap, a7("个人当前剩余帮贡值") + ":", "mbh-ngoc", 119, 618, 175, 27),
        (this.gong = b(ap, "", "mbh-so mbh-cam mbh-giua", 301, 620.5, 168, 22)),
        (b(
          ap,
          "【" + a7("个人帮贡可用于学习帮会武学") + "】",
          "mbh-xanh mbh-giua",
          633,
          618,
          400,
          27,
        ).style.fontWeight = "400"));
      let aq = an.store;
      (aq.on("info", () => this.p.visible && this.render()),
        aq.on("members", () => {
          ((this.sortKey = ""), this.p.visible && this.render());
        }),
        aq.on("self", () => this.p.visible && this.render()));
    }
    get ["needs"]() {
      return ["info", "members"];
    }
    ["all"]() {
      let an = this.env.store.members;
      if (!an) return [];
      let ao = a5.map((ap) => an.tokens.indexOf(ap));
      return an.list.map((ap) => {
        let aq = {
          id: ap.id,
          name: ap.name,
          level: ap.level,
          rank: ap.rank,
          copper: ap.copper,
          contrib: ap.contrib,
        };
        return (
          ao.forEach((ar, as) => {
            aq["t" + as] = ar >= 0 ? ap.tokens[ar] : 0;
          }),
          aq
        );
      });
    }
    ["pages"]() {
      return Math.max(1, Math.ceil(this.all().length / this.per));
    }
    ["turn"](an) {
      ((this.pageNo = Math.min(this.pages(), Math.max(1, this.pageNo + an))),
        (this.sortKey = ""),
        this.render());
    }
    ["veDong"](an, ao, ap) {
      (ap.classList.add("mbh-dong"),
        ap.classList.toggle("mbh-chon", an.id === this.selected),
        U(ap, kt, 109, [
          [a9(an.name), "mbh-vang"],
          [String(an.level), "mbh-so mbh-ngoc"],
          [ab(an.rank), "mbh-vang"],
          ...[0, 1, 2, 3, 4].map((aq) => [String(an["t" + aq]), "mbh-so mbh-vang"]),
          [String(an.copper), "mbh-so mbh-vang-to"],
          [String(an.contrib), "mbh-so mbh-vang-to"],
        ]),
        (ap.dataset.vlTap = "1"),
        (ap.onclick = () => {
          ((this.selected = an.id),
            this.area.rows.forEach((aq) => aq.classList.toggle("mbh-chon", aq === ap)));
        }));
    }
    ["render"]() {
      let an = this.env.store,
        ao = an.info,
        ap = new Map((ao && ao.stock ? ao.stock : []).map((as) => [as.item, as])),
        aq = ap.get(a6);
      ((this.coin.style.backgroundImage = 'url("' + ag + "\x22)"),
        (this.copper.textContent = String(aq ? aq.count : 0)),
        a5.forEach((as, au) => {
          let av = ap.get(as),
            aw = av ? av.count : 0,
            ax = this.tokens[au];
          (ax.datDo({
            hinh: ah(this.env.actions.itemIconOf(as)),
            so: aw === 0 ? "" : aw,
            tat: aw === 0,
          }),
            aj(ax.el, () => ({ id: as, count: Math.max(aw, 1) })));
        }),
        (this.gong.textContent = String(an.self.gong)),
        (this.pageNo = Math.min(this.pages(), Math.max(1, this.pageNo))));
      let ar = this.all().slice((this.pageNo - 1) * this.per, this.pageNo * this.per);
      if (this.sortKey) {
        let as = this.sortKey;
        ar.sort((au, av) => (Number(av[as]) || 0) - (Number(au[as]) || 0));
      }
      (this.sorts.forEach((au) => au.mui.classList.toggle("mbh-i-len", au.field === this.sortKey)),
        this.area.datDs(ar, !0),
        this.pager.dat(this.pageNo, this.pages()));
    }
  },
  Bt = class {
    constructor(an) {
      ((this.env = an), (this.have = 0));
      let ao = V("pop-dong", 440, 165, 450, 426),
        ap = Z({
          x: ao.x,
          y: ao.y,
          w: ao.w,
          h: ao.h,
          nen: "pop-dong",
          tieuDe: a7("帮贡"),
          tieuDeW: 268,
          dong: { x: 850, y: 129 },
          modal: !0,
        });
      this.p = w(ap);
      let aq = ap.el;
      (K(aq, "nen-dong", 460, 212, 410, 195),
        b(
          aq,
          a7("Party_contribute_copperPanel#您的背包中拥有铜币").trim(),
          "mbh-vang mbh-giua",
          565,
          217,
          199,
          27,
        ));
      let ar = x(v("div", "mcb-tien"), { x: 629, y: 253, w: 185, h: 30 });
      ((this.coin = v("div", "mcb-coin")),
        (this.copper = v("span", "mbh-so mbh-trang", "0")),
        ar.append(this.coin, this.copper),
        aq.append(ar),
        b(
          aq,
          a7("Party_contribute_copperPanel#您希望贡献多少到帮贡仓库"),
          "mbh-vang mbh-giua",
          535,
          293,
          259,
          27,
        ),
        (this.sub = h({
          kieu: "tru",
          x: 474,
          y: 348,
          w: 45,
          h: 39,
          khe: { x: 24 },
          vao: aq,
          onBam: () => this.stepDown(),
        })),
        (this.amount = Dt(aq, 529, 348, 132, 39, () => this.have)),
        this.amount.addEventListener("keydown", (as) => as.key === "Enter" && this.submit()),
        (this.sum = h({
          kieu: "cong",
          x: 671,
          y: 348,
          w: 45,
          h: 39,
          khe: { x: 24 },
          vao: aq,
          onBam: () => this.stepUp(),
        })),
        (this.max = h({
          kieu: "nho",
          chu: "MAX",
          x: 726,
          y: 348,
          w: 130,
          h: 40,
          khe: { x: 10 },
          vao: aq,
          onBam: () => {
            this.amount.value = String(Math.floor(this.have));
          },
        })),
        Tt(
          aq,
          a8("Party_contribute_copperPanel#每捐献30万铜币增加贡献值1"),
          "mcb-goi-y",
          486,
          418,
          380,
          77,
        ),
        (this.ok = h({
          kieu: "to",
          chu: a7("确定"),
          x: 460,
          y: 506,
          w: 200,
          h: 65,
          khe: { x: 10 },
          vao: aq,
          onBam: () => this.submit(),
        })),
        h({
          kieu: "to",
          chu: a7("取消"),
          x: 670,
          y: 506,
          w: 200,
          h: 65,
          khe: { x: 10 },
          vao: aq,
          onBam: () => this.p.close(),
        }));
    }
    ["value"]() {
      let an = Number(this.amount.value);
      return Number.isFinite(an) ? an : 0;
    }
    ["stepDown"]() {
      let an = this.value();
      an > 10000 && (this.amount.value = String(an - 10000));
    }
    ["stepUp"]() {
      let an = this.value();
      an + 10000 < this.have && (this.amount.value = String(an + 10000));
    }
    ["setHave"](an) {
      ((this.have = Math.max(0, Number(an) || 0)),
        (this.copper.textContent = String(Math.floor(this.have))),
        (this.coin.style.backgroundImage = 'url("' + ag + "\x22)"));
      let ao = this.have < 10000;
      (this.sub.datTat(ao),
        this.max.datTat(ao),
        this.ok.datTat(ao),
        this.sum.datTat(this.have < 20000));
    }
    ["show"]() {
      let an = this.env.game.attr;
      (this.setHave(an ? an.copper : 0), (this.amount.value = "10000"), this.p.open());
    }
    ["submit"]() {
      if (this.ok.disabled) return;
      let an = this.value();
      (this.p.close(), this.env.actions.donate(an));
    }
  },
  z = null;
function Ht(an) {
  if (!z) {
    let ao = V("pop-sl", 398, 215, 444, 278),
      ap = { max: 1, xong: null, kq: null },
      aq = Z({
        x: ao.x,
        y: ao.y,
        w: ao.w,
        h: ao.h,
        nen: "pop-sl",
        tieuDe: "Số lượng",
        tieuDeW: 268,
        dong: { x: 801, y: 185 },
        modal: !0,
        onDong: () => {
          let aw = ap.xong;
          ((ap.xong = null), aw && aw(ap.kq));
        },
      }),
      ar = aq.el;
    (K(ar, "nen-sl", 414, 269, 410, 119),
      b(ar, "Nhập số lượng vật phẩm muốn đặt", "mcb-goi-y mcb-giua", 424, 293, 390, 25));
    let as = Dt(ar, 483, 338, 132, 39, () => ap.max),
      au = (aw) => {
        as.value = String(Math.min(ap.max, Math.max(1, aw)));
      },
      av = () => Number(as.value) || 1;
    (h({
      kieu: "tru",
      x: 428,
      y: 338,
      w: 45,
      h: 39,
      khe: { x: 24 },
      vao: ar,
      onBam: () => au(av() - 1),
    }),
      h({
        kieu: "cong",
        x: 625,
        y: 338,
        w: 45,
        h: 39,
        khe: { x: 24 },
        vao: ar,
        onBam: () => au(av() + 1),
      }),
      h({
        kieu: "nho",
        chu: "MAX",
        x: 680,
        y: 338,
        w: 130,
        h: 40,
        khe: { x: 10 },
        vao: ar,
        onBam: () => au(ap.max),
      }),
      h({
        kieu: "to",
        chu: a7("确定贡献"),
        x: 414,
        y: 408,
        w: 200,
        h: 65,
        khe: { x: 10 },
        vao: ar,
        onBam: () => {
          let aw = av();
          aw >= 1 && aw <= ap.max && ((ap.kq = aw), aq.dong());
        },
      }),
      h({
        kieu: "to",
        chu: a7("取消"),
        x: 624,
        y: 408,
        w: 200,
        h: 65,
        khe: { x: 10 },
        vao: ar,
        onBam: () => aq.dong(),
      }),
      (z = { st: ap, win: aq, o: as }));
  }
  return new Promise((aw) => {
    let { st: ax, win: ay, o: az } = z;
    ((ax.max = Math.max(1, an)),
      (ax.kq = null),
      (ax.xong = aw),
      (az.value = String(ax.max)),
      ay.hien());
  });
}
var Ct = class {
  constructor(an) {
    ((this.env = an), (this.stacks = []), (this.picking = !1));
    let ao = V("pop-lenh", 399, 149, 444, 339),
      ap = Z({
        x: ao.x,
        y: ao.y,
        w: ao.w,
        h: ao.h,
        nen: "pop-lenh",
        tieuDe: a7("帮贡"),
        tieuDeW: 250,
        dong: { x: 800, y: 113 },
        onDong: () => this.onClose(),
      });
    ((this.win = ap), (this.p = w(ap, { onClose: () => this.onClose() })));
    let aq = ap.el;
    (Tt(
      aq,
      a8("Party_contribute_tokenPanel#请放入您希望贡献到帮贡仓库中的令牌"),
      "mcb-goi-y mcb-giua",
      418,
      193,
      405,
      77,
    ),
      K(aq, "dai-lenh", 418.5, 290, 404, 83),
      (this.slots = [0, 1, 2, 3, 4, 5].map((ar) => {
        let as = l({ x: 428.8 + 65.1 * ar, y: 302.7, co: 60, onBam: () => this.remove(ar) });
        return (aq.append(as.el), as);
      })),
      h({
        kieu: "to",
        chu: a7("放入令牌"),
        x: 415.5,
        y: 403,
        w: 200,
        h: 65,
        khe: { x: 10 },
        vao: aq,
        onBam: () => this.startPick(),
      }),
      (this.ok = h({
        kieu: "to",
        chu: a7("确定贡献"),
        x: 625.5,
        y: 403,
        w: 200,
        h: 65,
        khe: { x: 10 },
        vao: aq,
        onBam: () => this.submit(),
      })),
      (this.pickOwner = "guild-token"),
      (this.pickBag = (ar) => (this.picking && this.p.visible ? this.put(ar) : !1)),
      this.render());
  }
  ["onClose"]() {
    (this.stopPick(), (this.stacks = []), this.render());
  }
  ["show"]() {
    (this.openBag(), this.p.open());
  }
  ["openBag"]() {
    let an = this.env.game.items;
    an && an.bag && typeof an.bag.open == "function" && an.bag.open();
  }
  ["startPick"]() {
    let an = this.env.game.items;
    !an ||
      !an.picker ||
      (this.openBag(),
      !this.picking &&
        ((this.picking = !0),
        an.picker.acquire(this.pickOwner, this.pickBag, () => this.losePick()),
        this.env.ui.classList.add("gd-pick-token")));
  }
  ["losePick"]() {
    ((this.picking = !1), this.env.ui.classList.remove("gd-pick-token"));
  }
  ["stopPick"]() {
    let an = this.env.game.items;
    (an && an.picker && an.picker.release(this.pickOwner),
      (this.picking = !1),
      this.env.ui.classList.remove("gd-pick-token"));
  }
  ["put"](an) {
    let ao = this.env,
      ap = ao.game.items.store.slots.get(an);
    return (
      ap &&
        (this.stacks.length >= wt
          ? ao.say(a7("Banghui_BangqiBanggongPanelMediator#同时最多贡献6组令牌"))
          : a5.includes(ap.id)
            ? this.stacks.some((aq) => aq.slot === an) ||
              Ht(ap.count).then((aq) => {
                (aq &&
                  this.p.visible &&
                  this.stacks.length < wt &&
                  !this.stacks.some((ar) => ar.slot === an) &&
                  (this.stacks.push({ slot: an, id: ap.id, count: aq }), this.render()),
                  this.p.visible && this.p.open());
              })
            : ao.say("Không phải lệnh bài, không thể cống hiến")),
      !0
    );
  }
  ["remove"](an) {
    this.stacks[an] && (this.stacks.splice(an, 1), this.render());
  }
  ["render"]() {
    (this.slots.forEach((an, ao) => {
      let ap = this.stacks[ao];
      (an.datDo(ap ? { hinh: ah(this.env.actions.itemIconOf(ap.id)), so: ap.count } : {}),
        ap && aj(an.el, () => ({ id: ap.id, count: ap.count })));
    }),
      this.ok.datTat(this.stacks.length === 0));
  }
  ["submit"]() {
    if (this.stacks.length === 0) return;
    let an = new Map();
    for (let ao of this.stacks) an.set(ao.id, (an.get(ao.id) || 0) + ao.count);
    (this.env.actions.donateTokens([...an.entries()].map(([ap, aq]) => ({ item: ap, count: aq }))),
      this.p.close());
  }
};
export {
  y as a,
  b,
  dt as c,
  w as d,
  G as e,
  Y as f,
  qt as g,
  Wt as h,
  O as i,
  D as j,
  H as k,
  Et as l,
  U as m,
  Mt as n,
  xt as o,
  vt as p,
  V as q,
  K as r,
  Tt as s,
  Lt as t,
  Bt as u,
  Ct as v,
};
