import {
  A as e,
  F as f,
  S as g,
  p as h,
  q as i,
  t as m,
  u as n,
  z as o,
} from "./chunk-L26IDQ3S.js";
import { a as s, i as t, k as u } from "./chunk-RHQ63NIH.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-2FIECZBC.js";
import "./chunk-JFBACHMP.js";
import {
  A as a0,
  B as a1,
  E as a2,
  F as a3,
  G as a4,
  H as a5,
  v as a6,
  w,
  y as a7,
  z as a8,
} from "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { A as a9 } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var Z = ["shaolin", "quanzhen", "taohua", "gumu"],
  tt = 500,
  Q = 5,
  G = "#ff3a3a",
  D = 0;
function nt(aa) {
  return new Promise((ab) => {
    let ac = document.createElement("link");
    ((ac.rel = "stylesheet"),
      (ac.href = a9(aa)),
      (ac.onload = () => ab(!0)),
      (ac.onerror = () => ab(!1)),
      document.head.appendChild(ac));
  });
}
function W(aa) {
  let ab = aa && aa.parentNode;
  return ab && ab.classList && ab.classList.contains("lg-screen")
    ? ab
    : document.querySelector(".lg-screen");
}
function X(aa, ab) {
  aa.insertBefore(ab, aa.querySelector(":scope > .lg-alerts"));
}
function V(aa) {
  ((D = Math.max(0, D + (aa ? 1 : -1))),
    document.documentElement.classList.toggle("mv-bat", D > 0));
}
var P = { x: 410, y: 164, w: 460 };
function l(aa, ab, ac, ad, ae, af) {
  let ag = i(h("div", "mv-o " + aa), { x: ab, y: ac, w: ad, h: ae });
  return (af && af.append(ag), ag);
}
function S(aa, ab, ac, ad, ae, af) {
  let ag = l("mv-chu " + aa, ac, ad, ae, 27, af);
  return ((ag.textContent = ab), ag);
}
var k = null;
function Y(aa) {
  return ((!k || !k.isConnected) && ((k = h("div", "mv-noi")), X(aa, k)), k);
}
var b = class {
  constructor(aa, ab, ac) {
    ((this.screen = W(aa)),
      (this.node = h("div", "mv-nen")),
      (this.khung = o({ ten: "mv-khung " + ab })),
      (this.khung.style.zIndex = "0"),
      this.node.append(this.khung),
      X(this.screen, this.node),
      V(!0));
    let ad = this.khung;
    (l("mv-18", 415, 4, 229, 62, ad), l("mv-be", 461, 515, 358, 178, ad));
    let ae = P.w / a1.body.w;
    ((this.cho = i(h("div", "mv-fig"), {
      x: P.x - a1.body.x * ae,
      y: P.y - a1.body.y * ae,
      w: 1000,
      h: 580,
    })),
      (this.cho.style.transform = "scale(" + ae + ")"),
      (this.hinh = new s(this.cho, this.cho)),
      this.hinh.stand.remove(),
      ad.append(this.cho),
      ac &&
        ad.append(
          f({
            chu: "Quay lại",
            kieu: "nho",
            x: 30,
            y: 30,
            w: 130,
            h: 40,
            onBam: ac,
            nhan: "Quay lại",
          }),
        ));
  }
  ["hienPhai"](aa) {
    this.hinh.show(aa);
    for (let ac = 0; ac < a1.standMc.frames; ac++) new Image().src = a3(ac);
    let ab = w(aa);
    for (let ad = 0; ad < ab.effect; ad++) new Image().src = a2(ab.key, ad);
  }
  ["focus"]() {}
  ["destroy"]() {
    this.xong || ((this.xong = !0), this.hinh.stop(), this.node.remove(), V(!1));
  }
};
function R(aa, ab, ac, ad, ae) {
  let af = l("mv-phai mv-phai--" + aa, ab, ac, 260, 66, ad);
  return (af.classList.toggle("is-chon", !!ae), n(af, 260, 66));
}
function J(aa, ab, ac) {
  let ad = a4.selected,
    ae = i(h("img", "mv-vang hidden"), { x: aa + ad.x, y: ab + ad.y, w: ad.w, h: ad.h });
  return ((ae.src = ad.url), (ae.alt = ""), (ae.draggable = !1), ac.append(ae), ae);
}
function K(aa, ab, ac, ad) {
  let ae = l("mv-thanh", ab, ac, 256, 27, ad),
    af = h("span", "mv-cap");
  af.append("Cấp ", Object.assign(h("span", "mv-so"), { textContent: String(aa.level) }));
  let ag = h("span", "mv-ten");
  return ((ag.textContent = aa.name), ae.append(af, ag), ae);
}
var B = class extends b {
    constructor(aa, ab, ac) {
      (super(aa, "mv-chon", ac.onBack),
        (this.h = ac),
        (this.now = ac.now || (() => Date.now())),
        (this.rows = []),
        (this.selected = null),
        (this.lastClick = { time: 0, x: 0, y: 0 }));
      let ad = this.khung;
      l("mv-tieu-nv", 928.5, 77, 251, 40, ad);
      let ae = 127;
      for (let af = 0; af < 4; af++) {
        let ag = ab[af];
        if (!ag) {
          let al = n(l("mv-tao", 924, ae, 260, 66, ad), 260, 66);
          (al.setAttribute("role", "button"),
            al.setAttribute("aria-label", "Tạo Nhân Vật"),
            al.addEventListener("click", () => ac.onCreate()),
            (ae += 76));
          continue;
        }
        let ah = w(ag.party).key,
          ai = J(924, ae, ad),
          aj = R(ah, 924, ae, ad, !1),
          ak = { role: ag, e: aj, g: ai, thanh: K(ag, 924, ae + 62, ad), key: ah };
        (aj.addEventListener("click", (am) => this.bamDong(ak, am)),
          this.rows.push(ak),
          (ae += 104));
      }
      (ad.append(
        f({
          chu: "Phục hồi nhân vật",
          kieu: "nho",
          x: 290,
          y: 640,
          w: 200,
          h: 40,
          onBam: () => ac.onRecover(),
          khe: { x: 20 },
        }),
        f({
          chu: "Xuất chiến giang hồ",
          kieu: "vang",
          x: 510,
          y: 627,
          w: 260,
          h: 65,
          onBam: () => this.enter(),
          khe: { x: 20 },
        }),
        f({
          chu: "Xóa bỏ nhân vật",
          kieu: "nho",
          x: 790,
          y: 640,
          w: 200,
          h: 40,
          onBam: () => this.selected && ac.onDelete(this.selected.role),
          khe: { x: 20 },
        }),
      ),
        this.select(this.rows[0]));
    }
    ["bamDong"](aa, ab) {
      let ac = ab.clientX || 0,
        ad = ab.clientY || 0,
        ae = this.now(),
        af = this.lastClick;
      if (
        this.selected === aa &&
        ae - af.time < tt &&
        Math.abs(af.x - ac) < Q &&
        Math.abs(af.y - ad) < Q
      ) {
        this.enter();
        return;
      }
      ((this.lastClick = { time: ae, x: ac, y: ad }), this.select(aa));
    }
    ["select"](aa) {
      if (aa) {
        this.selected = aa;
        for (let ab of this.rows)
          (ab.e.classList.toggle("is-chon", ab === aa), ab.g.classList.toggle("hidden", ab !== aa));
        this.hienPhai(aa.role.party);
      }
    }
    ["enter"]() {
      this.selected && this.h.onEnter(this.selected.role);
    }
  },
  I = class extends b {
    constructor(aa, ab) {
      (super(aa, "mv-tao-man", ab.canReturn ? ab.onBack : ab.onLeave), (this.h = ab));
      let ac = this.khung;
      (l("mv-tieu-phai", 928.5, 77, 251, 40, ac),
        (this.dong = Z.map((af, ag) => {
          let ah = a6.find((ak) => ak.key === af),
            ai = J(924, 127 + ag * 76, ac),
            aj = R(af, 924, 127 + ag * 76, ac, !1);
          return (
            aj.setAttribute("role", "button"),
            aj.setAttribute("aria-label", ah.name),
            aj.addEventListener("click", () => this.chonPhai(ah)),
            { phai: ah, e: aj, g: ai }
          );
        })),
        l("mv-tieu-anh", 868, 442, 372, 40, ac),
        (this.khungAnh = l("mv-anh-chon", 884, 492, 48, 48, ac)),
        (this.anh = []));
      for (let af = 0; af < a7; af++) {
        let ag = i(h("img", "mv-anh"), {
          x: 884 + (af % 7) * 53,
          y: 492 + Math.floor(af / 7) * 53,
          w: 48,
          h: 48,
        });
        ((ag.alt = ""),
          (ag.draggable = !1),
          n(ag, 48, 48, { x: 5, y: 5 }),
          ag.addEventListener("click", () => this.chonAnh(af)),
          ac.append(ag),
          this.anh.push(ag));
      }
      l("mv-o-ten", 399, 588, 365, 30, ac);
      let ad = i(h("input", "mv-nhap"), { x: 520, y: 588, w: 244, h: 30 });
      ((ad.type = "text"),
        (ad.maxLength = a5.name.maxChars),
        (ad.placeholder = "Nhập tên"),
        (ad.autocomplete = "off"),
        (ad.spellcheck = !1),
        ad.addEventListener("keyup", (ah) => {
          ah.key === "Enter" && this.submit();
        }),
        ac.append(ad),
        (this.input = ad));
      let ae = i(h("button", "mv-xuc-xac"), { x: 770, y: 587, w: 43, h: 33 });
      ((ae.type = "button"),
        ae.setAttribute("aria-label", "Tên ngẫu nhiên"),
        (ae.style.backgroundImage = 'url("' + a5.random.up + "\x22)"),
        n(m(ae), 43, 33),
        ae.addEventListener("click", () => ab.onRandomName()),
        ac.append(
          ae,
          f({
            chu: "Chấp nhận",
            kieu: "vang",
            x: 540,
            y: 638,
            w: 200,
            h: 65,
            onBam: () => this.submit(),
          }),
        ),
        (this.phai = null),
        (this.anhChon = 0),
        this.chonPhai(a6[0]));
    }
    ["chonPhai"](aa) {
      if (this.phai !== aa) {
        this.phai = aa;
        for (let ab of this.dong)
          (ab.e.classList.toggle("is-chon", ab.phai === aa),
            ab.g.classList.toggle("hidden", ab.phai !== aa));
        (this.anh.forEach((ac, ad) => {
          ac.src = a0(aa.headSet, ad);
        }),
          this.chonAnh(0),
          this.hienPhai(aa.id));
      }
    }
    ["chonAnh"](aa) {
      ((this.anhChon = aa),
        i(this.khungAnh, { x: 884 + (aa % 7) * 53, y: 492 + Math.floor(aa / 7) * 53 }),
        this.anh.forEach((ab, ac) => ab.classList.toggle("is-chon", ac === aa)));
    }
    ["setName"](aa) {
      this.input.value = aa;
    }
    ["submit"]() {
      let aa = this.input.value.normalize("NFC").trim();
      if (aa === "") {
        this.h.onAlert("Hãy nhập tên nhân vật!");
        return;
      }
      this.h.onCreate({ name: aa, party: this.phai.id, head: a8(this.phai.headSet, this.anhChon) });
    }
  },
  N = class {
    constructor(aa, ab, ac) {
      let ad = W(aa);
      ((this.w = e({
        tieuDe: "Phục hồi nhân vật",
        x: 380,
        y: 94,
        w: 510,
        h: 503,
        tieuDeW: 385,
        hoaVan: !1,
        onDong: () => ac.onClose(),
      })),
        Y(ad).append(this.w.el));
      let ae = this.w.el;
      l("mv-bang", 398, 137, 474, 358, ae);
      for (let [af, ag, ah] of [
        ["Tên người chơi", 410, 200],
        ["Cấp", 610, 100],
        ["Xóa thời gian", 710, 150],
      ])
        S("mv-dau", af, ag, 153.5, ah, ae);
      ((this.ds = i(h("div", "mv-ds"), { x: 410, y: 187, w: 450, h: 240 })),
        ae.append(this.ds),
        (this.rows = []),
        (this.selected = null),
        ab.forEach((ai, aj) => {
          let ak = i(h("div", "mv-dong"), { y: aj * 48, w: 450, h: 43 }),
            al = i(h("span", "mv-d-ten"), { x: 0, w: 200 });
          al.textContent = ai.name;
          let am = i(h("span", "mv-d-cap"), { x: 200, w: 100 });
          am.textContent = String(ai.level);
          let an = i(h("span", "mv-d-ngay"), { x: 300, w: 150 });
          ((an.textContent = t(ai.deletedAt)),
            ak.append(al, am, an),
            ak.addEventListener("click", () => this.chon(ak, ai)),
            this.ds.append(ak),
            this.rows.push(ak));
        }),
        S(
          "mv-ghi-chu",
          "Người chơi có thể khôi phục nhân vật bị xóa trong 30 ngày.",
          400,
          455,
          470,
          ae,
        ).setAttribute("role", "note"),
        ae.append(
          f({
            chu: "Xác định phục hồi",
            kieu: "to",
            x: 540,
            y: 512,
            w: 200,
            h: 65,
            onBam: () => this.selected && ac.onRestore(this.selected),
          }),
        ),
        this.w.hien());
    }
    ["chon"](aa, ab) {
      this.selected = ab;
      for (let ac of this.rows) ac.classList.toggle("is-chon", ac === aa);
    }
    ["destroy"]() {
      this.w.huy();
    }
  };
function et(aa, ab) {
  let ac = document.querySelector(".lg-screen"),
    ad = o({ ten: "mv-hop" });
  ((ad.dataset.stack = "none"), Y(ac).append(ad), ad.append(h("div", "mk-che")));
  let ae = (ai) => {
    (ad.remove(), ab.onClose && ab.onClose(ai));
  };
  l("mv-hop-nen", 427.25, 201, 457.5, 278, ad);
  let af = ab.role,
    ag = S("mv-hoi", aa, 491, af ? 227 : 299, 331, ad);
  (ab.color && (ag.style.color = G),
    af && (R(w(af.party).key, 526, 274, ad, !0), K(af, 526, 336, ad)),
    ad.append(
      f({
        chu: "Xác nhận",
        kieu: "to",
        x: 451,
        y: 388,
        w: 200,
        h: 65,
        onBam: () => ae(!0),
        khe: { x: 10 },
      }),
      f({
        chu: "Hủy",
        kieu: "to",
        x: 661,
        y: 388,
        w: 200,
        h: 65,
        onBam: () => ae(!1),
        khe: { x: 10 },
      }),
    ));
  let ah = m(n(h("button", "mk-close"), 80, 80));
  ((ah.type = "button"),
    ah.setAttribute("aria-label", "Đóng"),
    (ah.style.right = "auto"),
    i(ah, { x: 841, y: 177 }),
    ah.addEventListener("click", () => ae(!1)),
    ad.append(ah));
}
function st(aa, ab = {}) {
  let ac = Array.isArray(aa) ? aa : [aa];
  if (ab.confirm) {
    et(ac[0], ab);
    return;
  }
  let ad = g(ac.join("\x20"), { mau: ab.color ? G : void 0, giu: !0 });
  ((ad.style.zIndex = "1"),
    X(document.querySelector(".lg-screen"), ad),
    ab.onClose && ab.onClose(!0));
}
async function lt() {
  (await nt("css/m/nhan-vat.css"),
    u.dat("chon", B),
    u.dat("tao", I),
    u.dat("phucHoi", N),
    u.dat("hoi", st));
}
export { lt as dung };
