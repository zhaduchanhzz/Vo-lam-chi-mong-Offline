import { a as d } from "./chunk-2FIECZBC.js";
import { a as f, b as g, c as h, d as i, e as n, f as o } from "./chunk-JFBACHMP.js";
import {
  A as r,
  B as s,
  C as t,
  D as u,
  E as v,
  F as w,
  G as x,
  H as L,
  I as a0,
  a as a1,
  p as a2,
  q as a3,
  r as a4,
  t as a5,
  u as a6,
  v as a7,
  w as a8,
  x as a9,
  y as aa,
  z as ab,
} from "./chunk-DIDV7LM4.js";
import { a as ac } from "./chunk-R5MHLD4X.js";
var A = class {
  constructor(ad, ae) {
    ((this.stand = g(
      h(s.stand.url, "lg-fig lg-fig-stand", ad),
      s.stand.x,
      s.stand.y,
      s.stand.w,
      s.stand.h,
    )),
      (this.standMc = g(
        h(w(0), "lg-fig lg-fig-standmc", ad),
        s.standMc.x,
        s.standMc.y,
        s.standMc.w,
        s.standMc.h,
      )),
      (this.body = g(
        f("img", "lg-fig lg-fig-body hidden", ad),
        s.body.x,
        s.body.y,
        s.body.w,
        s.body.h,
      )),
      (this.wenzi = f("img", "lg-fig lg-fig-wenzi hidden", ae)),
      (this.effect = g(
        f("img", "lg-fig lg-fig-effect hidden", ae),
        s.body.x,
        s.body.y,
        s.body.w,
        s.body.h,
      )));
    for (let af of [this.body, this.wenzi, this.effect]) ((af.alt = ""), (af.draggable = !1));
    ((this.party = null), (this.timer = 0), (this.tick = 0));
  }
  ["show"](ad) {
    let ae = a8(ad);
    ((this.party = ae),
      (this.body.src = t(ae.key)),
      (this.body.alt = ae.name),
      this.body.classList.remove("hidden"),
      (this.wenzi.src = u(ae.key)),
      g(this.wenzi, ae.wenzi.x, ae.wenzi.y, s.wenzi.w, s.wenzi.h),
      this.wenzi.classList.remove("hidden"),
      (this.tick = 0),
      (this.effect.src = v(ae.key, 0)),
      this.effect.classList.remove("hidden"),
      this.play());
  }
  ["play"]() {
    this.timer ||
      typeof setInterval != "function" ||
      (this.timer = setInterval(() => this.step(), s.frameMs));
  }
  ["step"]() {
    (this.tick++,
      (this.standMc.src = w(this.tick % s.standMc.frames)),
      this.party && (this.effect.src = v(this.party.key, this.tick % this.party.effect)));
  }
  ["stop"]() {
    this.timer && (clearInterval(this.timer), (this.timer = 0));
  }
};
function tt(ad) {
  return ad.full === !0 || !!(a6[ad.status] || {}).full;
}
var et = " (dành cho điện thoại)",
  ft = (ad, ae = "") =>
    ad + " chỉ dành cho người chơi trên điện thoại" + (ae ? "\x20(" + ae + ")" : "");
function st(ad) {
  let ae = a6[ad.status] || a6[1];
  return "" + ad.name + (ad.mobile ? et : "") + "（" + ae.text + "）";
}
function it(ad, ae) {
  return ad.mobile === !0 && ae === !1;
}
var ot = /^[a-zA-Z0-9_]{2,24}$/,
  Z = class {
    constructor(ad, ae, af) {
      ((this.node = f("div", "lg-abs lg-account", ad)),
        (this.node.style.width = a4.w + "px"),
        (this.node.style.height = a4.h + "px"));
      let ag = f("div", "lg-account-title", this.node);
      ((ag.style.height = a4.title.h + "px"), i(ag, a4.title.url, a4.title.slice));
      let ah = f("div", "lg-account-canvas", this.node);
      ((ah.style.top = a4.title.h - 1 + "px"),
        (ah.style.height = a4.h - a4.title.h + "px"),
        i(ah, a4.canvas.url, a4.canvas.slice));
      let ai = f("div", "lg-account-body", this.node);
      ((ai.style.top = a4.title.h - 1 + "px"),
        (g(f("label", "lg-abs lg-account-label", ai), 30, a4.input.y + 2).textContent =
          "Tài khoản"),
        (this.input = g(
          f("input", "lg-abs lg-account-input", ai),
          a4.input.x,
          a4.input.y,
          a4.input.w,
          a4.input.h,
        )),
        (this.input.type = "text"),
        (this.input.maxLength = 24),
        (this.input.autocomplete = "username"),
        (this.input.value = ae || ""),
        (g(f("div", "lg-abs lg-account-note", ai), 30, 64, 244).textContent =
          "Đăng nhập thử nghiệm (bản phát triển, chưa nối cổng đăng nhập)"),
        (this.error = g(f("div", "lg-abs lg-account-error", ai), 30, 104, 244)));
      let aj = () => {
          let al = this.input.value.trim();
          al === ""
            ? this.setError("Tên người chơi không thể để trống")
            : ot.test(al)
              ? (this.setError(""), af(al))
              : this.setError("Tên tài khoản gồm 2 đến 24 chữ cái, chữ số hoặc gạch dưới");
        },
        ak = g(f("div", "lg-abs lg-account-actions", ai), 0, a4.ok.y, a4.w);
      ((this.button = o("Đồng ý", a2, ak, aj)),
        this.input.addEventListener("keydown", (al) => {
          al.key === "Enter" && aj();
        }));
    }
    ["setError"](ad) {
      this.error.textContent = ad;
    }
    ["setBusy"](ad) {
      this.button.disabled = ad;
    }
    ["focus"]() {
      this.input.focus();
    }
    ["destroy"]() {
      this.node.remove();
    }
  },
  lt = 800,
  j = class {
    constructor(ad, ae, af, ag = {}) {
      let ah = ag.phoneOK !== !1,
        ai = typeof ag.onBlocked == "function" ? ag.onBlocked : () => {};
      this.node = f("div", "lg-panel lg-channel", ad);
      let aj = a5.panel,
        ak = g(f("div", "lg-abs lg-channel-frame", this.node), aj.x, aj.y, aj.w, aj.h);
      (i(ak, aj.url, aj.slice),
        ak.setAttribute("aria-label", "Mời Chọn Kênh"),
        g(h(a5.seal.url, "lg-abs", this.node), a5.seal.x, a5.seal.y, a5.seal.w, a5.seal.h));
      let al = a5.list;
      ((this.viewport = g(f("div", "lg-channel-list", this.node), al.x, al.y, al.w, al.h)),
        (this.list = f("div", "lg-scroll-content", this.viewport)),
        (this.rows = []),
        (this.selected = null));
      for (let ao of ae) {
        let ap = f("div", "lg-channel-row", this.list);
        ap.style.height = al.rowH + "px";
        let aq = f("div", "lg-channel-row-bg", ap);
        ((aq.style.width = al.rowImgW + "px"),
          (aq.style.height = al.rowImgH + "px"),
          i(aq, a5.row.tile, al.slice));
        let ar = f("div", "lg-channel-row-text", ap);
        ((ar.textContent = st(ao)), (ar.style.color = (a6[ao.status] || a6[1]).color));
        let as = { ch: ao, row: ap, bg: aq, hover: !1, full: tt(ao), blocked: it(ao, ah) };
        (as.full && ap.classList.add("full"),
          ao.mobile && ap.classList.add("mobile"),
          as.blocked && ap.classList.add("mobile-only"),
          this.rows.push(as),
          ap.addEventListener("mouseenter", () => {
            ((as.hover = !as.full && !as.blocked && !this.touchMouse()), this.paint(as));
          }),
          ap.addEventListener("mouseleave", () => {
            ((as.hover = !1), this.paint(as));
          }),
          ap.addEventListener("click", () => {
            if (!(as.full || this.scroll.dragged())) {
              if (as.blocked) {
                ai(as.ch);
                return;
              }
              (this.select(as), af(as.ch));
            }
          }));
      }
      ((this.ok = n(a5.ok, "lg-abs", this.node, () => {
        this.selected && this.selected.blocked
          ? ai(this.selected.ch)
          : this.selected && !this.selected.full && af(this.selected.ch);
      })),
        this.rows.length > 0 &&
          this.select(
            this.rows.find((at) => !at.full && !at.blocked) ||
              this.rows.find((at) => !at.blocked) ||
              this.rows[0],
          ));
      let am = a5.tip;
      ((this.tip = f("div", "lg-abs lg-channel-tip hidden", this.node)),
        i(f("div", "lg-channel-tip-bg", this.tip), am.url, am.slice));
      let an = f("div", "lg-channel-tip-text", this.tip);
      ((an.style.margin = am.pad + "px"), (an.style.color = am.color));
      for (let at of am.lines) f("div", "", an).textContent = at;
      ((this.touchAt = -1000000000),
        this.viewport.addEventListener("pointerdown", (au) => {
          au.pointerType &&
            au.pointerType !== "mouse" &&
            ((this.touchAt = Date.now()), this.tip.classList.add("hidden"));
        }),
        this.list.addEventListener("mousemove", (au) => {
          if (this.touchMouse(au)) return;
          let av = this.node.getBoundingClientRect(),
            aw = av.width / a1 || 1;
          (g(
            this.tip,
            ((au.clientX || 0) - av.left) / aw + am.dx,
            ((au.clientY || 0) - av.top) / aw + am.dy,
          ),
            this.node.lastChild !== this.tip && this.node.appendChild(this.tip),
            this.tip.classList.remove("hidden"));
        }),
        this.list.addEventListener("mouseleave", () => this.tip.classList.add("hidden")),
        (this.scroll = new d(this.node, this.viewport, this.list, {
          x: al.scrollX,
          y: al.y,
          height: al.h,
        })),
        this.scroll.update(
          this.rows.length > 0 ? (this.rows.length - 1) * al.rowH + al.rowImgH : 0,
        ),
        this.scroll.enableDrag(this.viewport));
    }
    ["touchMouse"](ad) {
      let ae = ad && ad.sourceCapabilities;
      return !!(ae && ae.firesTouchEvents) || Date.now() - this.touchAt < lt;
    }
    ["select"](ad) {
      let ae = this.selected;
      ((this.selected = ad), ae && this.paint(ae), this.paint(ad));
    }
    ["paint"](ad) {
      let ae = ad === this.selected ? a5.row.select : ad.hover ? a5.row.over : a5.row.tile;
      ((ad.bg.style.borderImageSource = 'url("' + ae + "\x22)"),
        ad.row.classList.toggle("selected", ad === this.selected));
    }
    ["destroy"]() {
      (this.scroll.destroy(), this.node.remove());
    }
  };
function _(ad, ae, af, ag, ah, ai) {
  let aj = g(f("div", "lg-role-row", ad), ah.x, ag, ah.w, ah.h),
    ak = g(
      h(x.selected.url, "lg-abs lg-role-glow hidden", aj),
      x.selected.x,
      x.selected.y,
      x.selected.w,
      x.selected.h,
    ),
    al = a9(ae),
    am = n({ ...al, alt: af }, "lg-role-btn", aj, ai);
  return {
    node: aj,
    setSelected(an) {
      (ak.classList.toggle("hidden", !an),
        am.setArt(an ? { up: al.down, over: al.down, down: al.down } : al),
        aj.classList.toggle("selected", an));
    },
  };
}
var q = class {
    constructor(ad, ae, af) {
      ((this.handlers = af),
        (this.now = af.now || (() => Date.now())),
        (this.node = f("div", "lg-panel lg-select", ad)),
        (this.node.tabIndex = -1));
      let ag = f("div", "lg-layer", this.node),
        ah = f("div", "lg-layer", this.node),
        ai = f("div", "lg-layer lg-layer-pass", this.node),
        aj = f("div", "lg-layer lg-layer-pass", this.node);
      this.figure = new A(ag, ai);
      let ak = x.title;
      (g(h(ak.url, "lg-abs", ah, ak.alt), ak.x, ak.y, ak.w, ak.h),
        (this.rows = []),
        (this.selected = null),
        (this.lastClick = { time: 0, x: 0, y: 0 }));
      let al = x.list;
      for (let am = 0; am < al.slots; am++) {
        let an = ae[am],
          ao = al.y + am * al.rowH;
        if (!an) {
          this.rows.push({
            role: null,
            ..._(ah, "create", "Tạo Nhân Vật", ao, al, () => af.onCreate()),
          });
          continue;
        }
        let ap = a8(an.party),
          aq = { role: an, ..._(ah, ap.key, ap.name, ao, al, () => {}) },
          ar = g(f("div", "lg-role-text", aq.node), al.textX, al.textY);
        ((ar.textContent = "Lv" + an.level + "   " + an.name),
          aq.node.addEventListener("click", (as) => this.onRowClick(aq, as)),
          this.rows.push(aq));
      }
      ((this.recoverBtn = n(x.recover, "lg-abs lg-layer-hit", aj, () => af.onRecover())),
        (this.enterBtn = n(x.enter, "lg-abs lg-layer-hit", aj, () => this.enter())),
        (this.removeBtn = n(x.remove, "lg-abs lg-layer-hit", aj, () => {
          this.selected && af.onDelete(this.selected.role);
        })),
        this.node.addEventListener("keyup", (as) => {
          as.key === "Enter" && this.enter();
        }),
        this.select(this.rows[0]));
    }
    ["onRowClick"](ad, ae) {
      let af = ae.clientX || 0,
        ag = ae.clientY || 0,
        ah = this.now(),
        ai = this.lastClick;
      if (
        this.selected === ad &&
        ah - ai.time < x.doubleClickMs &&
        Math.abs(ai.x - af) < x.doubleClickPx &&
        Math.abs(ai.y - ag) < x.doubleClickPx
      ) {
        this.enter();
        return;
      }
      ((this.lastClick = { time: ah, x: af, y: ag }), this.select(ad));
    }
    ["select"](ad) {
      if (!(!ad || !ad.role)) {
        this.selected = ad;
        for (let ae of this.rows) ae.setSelected(ae === ad);
        this.figure.show(ad.role.party);
      }
    }
    ["enter"]() {
      this.selected && this.handlers.onEnter(this.selected.role);
    }
    ["focus"]() {
      this.node.focus();
    }
    ["destroy"]() {
      (this.figure.stop(), this.node.remove());
    }
  },
  J = class {
    constructor(ad, ae) {
      ((this.handlers = ae), (this.node = f("div", "lg-panel lg-create", ad)));
      let af = f("div", "lg-layer", this.node),
        ag = f("div", "lg-layer", this.node),
        ah = f("div", "lg-layer lg-layer-pass", this.node);
      ((this.figure = new A(af, ah)),
        g(h(L.title.url, "lg-abs", ag, L.title.alt), L.title.x, L.title.y, L.title.w, L.title.h),
        (this.rows = a7.map((al, am) => {
          let an = _(ag, al.key, al.name, L.list.y + am * L.list.rowH, L.list, () =>
            this.pickParty(al),
          );
          return { party: al, ...an };
        })));
      let ai = L.headTitle;
      (g(h(ai.url, "lg-abs", ag, ai.alt), ai.x, ai.y, ai.w, ai.h),
        (this.headBox = f("div", "lg-layer", ag)));
      let aj = L.headFrame;
      ((this.headFrame = f("div", "lg-abs lg-head-frame", ag)),
        i(this.headFrame, aj.url, aj.slice),
        (this.headImgs = []));
      for (let al = 0; al < aa; al++) {
        let am = L.heads,
          an = al % am.cols,
          ao = Math.floor(al / am.cols),
          ap = g(
            f("img", "lg-abs lg-head", this.headBox),
            am.x + am.pad + an * am.step,
            am.y + am.pad + ao * am.step,
            am.size,
            am.size,
          );
        ((ap.alt = ""),
          (ap.draggable = !1),
          ap.addEventListener("click", () => this.pickHead(al, !0)),
          this.headImgs.push(ap));
      }
      let ak = L.nameBg;
      (g(h(ak.url, "lg-abs", ag, "Tên nhân vật"), ak.x, ak.y, ak.w, ak.h).classList.add(
        "lg-name-bg",
      ),
        (this.nameInput = g(f("input", "lg-abs lg-name-input", ag), L.name.x, L.name.y, L.name.w)),
        (this.nameInput.type = "text"),
        (this.nameInput.maxLength = L.name.maxChars),
        (this.nameInput.autocomplete = "off"),
        (this.nameInput.spellcheck = !1),
        this.nameInput.addEventListener("keyup", (aq) => {
          aq.key === "Enter" && this.submit();
        }),
        n(L.random, "lg-abs", ag, () => ae.onRandomName()),
        n(L.ok, "lg-abs", ag, () => this.submit()),
        (this.backBtn = n(L.back, "lg-abs", ag, () => ae.onBack())),
        this.backBtn.classList.toggle("hidden", !ae.canReturn),
        (this.party = null),
        (this.headIndex = 0),
        this.pickParty(a7[0]));
    }
    ["pickParty"](ad) {
      if (this.party !== ad) {
        this.party = ad;
        for (let ae of this.rows) ae.setSelected(ae.party === ad);
        (this.headImgs.forEach((af, ag) => {
          af.src = r(ad.headSet, ag);
        }),
          this.pickHead(0, !1),
          this.figure.show(ad.id));
      }
    }
    ["pickHead"](ad, ae) {
      this.headIndex = ad;
      let af = L.heads,
        ag = L.headFrame,
        ah = ag.startX + (ad % af.cols) * af.step,
        ai = ag.startY + Math.floor(ad / af.cols) * af.step + (ae ? ag.clickDy : 0);
      (g(this.headFrame, ah, ai, ag.w, ag.h),
        this.headImgs.forEach((aj, ak) => aj.classList.toggle("selected", ak === ad)));
    }
    ["setName"](ad) {
      this.nameInput.value = ad;
    }
    ["submit"]() {
      let ad = this.nameInput.value.normalize("NFC").trim();
      if (ad === "") {
        this.handlers.onAlert("Hãy nhập tên nhân vật!");
        return;
      }
      this.handlers.onCreate({
        name: ad,
        party: this.party.id,
        head: ab(this.party.headSet, this.headIndex),
      });
    }
    ["focus"]() {
      this.nameInput.focus();
    }
    ["destroy"]() {
      (this.figure.stop(), this.node.remove());
    }
  };
function nt(ad) {
  let ae = new Date(ad);
  return ae.getFullYear() + "-" + (ae.getMonth() + 1) + "-" + ae.getDate();
}
var Q = class {
    constructor(ad, ae, af) {
      ((this.node = f("div", "lg-recover", ad)),
        (this.node.style.width = a0.w + "px"),
        (this.node.style.height = a0.h + "px"));
      let ag = f("div", "lg-recover-title", this.node);
      (i(ag, a0.title.url, a0.title.slice),
        (f("span", "lg-recover-title-text", ag).textContent = "Phục hồi nhân vật"));
      let ah = a0.close,
        ai = n(ah, "lg-recover-close", this.node, () => af.onClose());
      ((ai.style.width = ah.w + "px"), (ai.style.height = ah.h + "px"));
      let aj = f("div", "lg-recover-canvas", this.node);
      i(aj, a0.canvas.url, a0.canvas.slice);
      let ak = f("div", "lg-recover-body", this.node);
      (i(g(f("div", "lg-abs lg-box", ak), 6, 2, 228, 222), a0.box.url, a0.box.slice),
        i(g(f("div", "lg-abs lg-box", ak), 6, 223, 228, 75), a0.box.url, a0.box.slice));
      for (let [ao, ap] of [
        ["Tên người chơi", 22],
        ["Cấp", 103],
        ["Xóa thời gian", 160],
      ])
        g(f("div", "lg-abs lg-recover-head", ak), ap, 5).textContent = ao;
      let al = a0.list;
      ((this.viewport = g(f("div", "lg-abs lg-recover-list", ak), al.x, al.y, al.w, al.h)),
        (this.list = f("div", "lg-scroll-content", this.viewport)),
        (this.rows = []),
        (this.selected = null));
      for (let aq of ae) {
        let ar = f("div", "lg-recover-row", this.list);
        ar.style.height = a0.row.h + "px";
        let as = f("div", "lg-recover-row-bg", ar);
        (i(as, a0.row.tile, a0.row.slice),
          (g(f("div", "lg-abs lg-recover-name", ar), 2, 5).textContent = aq.name),
          (g(f("div", "lg-abs lg-recover-cell", ar), 95, 5).textContent = String(aq.level)),
          (g(f("div", "lg-abs lg-recover-cell", ar), 145, 5).textContent = nt(aq.deletedAt)));
        let at = { role: aq, row: ar, bg: as, hover: !1 };
        (this.rows.push(at),
          ar.addEventListener("mouseenter", () => {
            ((at.hover = !0), this.paint(at));
          }),
          ar.addEventListener("mouseleave", () => {
            ((at.hover = !1), this.paint(at));
          }),
          ar.addEventListener("click", () => {
            this.scroll.dragged() || this.select(at);
          }));
      }
      let am = g(f("div", "lg-abs lg-recover-note", ak), 10, 225, 222);
      ((f("div", "", am).textContent = "Thông báo: "),
        (f("div", "", am).textContent =
          "Người chơi có thể khôi phục nhân vật bị xóa trong 30 ngày."));
      let an = o("Xác định phục hồi", a3, ak, () => {
        this.selected && af.onRestore(this.selected.role);
      });
      (an.classList.add("lg-abs", "lg-recover-ok"),
        g(an, 82, 273),
        (this.okBtn = an),
        (this.scroll = new d(ak, this.viewport, this.list, {
          x: al.scrollX,
          y: al.y,
          height: al.h,
        })),
        this.scroll.update(this.rows.length * a0.row.h),
        this.scroll.enableDrag(this.viewport));
    }
    ["select"](ad) {
      let ae = this.selected;
      ((this.selected = ad), ae && this.paint(ae), this.paint(ad));
    }
    ["paint"](ad) {
      let ae = ad === this.selected ? a0.row.select : ad.hover ? a0.row.over : a0.row.tile;
      ((ad.bg.style.borderImageSource = 'url("' + ae + "\x22)"),
        ad.row.classList.toggle("selected", ad === this.selected));
    }
    ["destroy"]() {
      (this.scroll.destroy(), this.node.remove());
    }
  },
  ht = 30000,
  M = {},
  S = [],
  wt = {
    dat(ad, ae) {
      ((M[ad] = ae), (S = S.filter((af) => af.ten !== ad || (af.xong(), !1))));
    },
    get hoi() {
      return M.hoi || null;
    },
    lay(ad, ae) {
      return M[ad] || typeof document > "u" || !document.documentElement || !ac()
        ? M[ad] || ae
        : new Promise((af) => {
            let ag = { ten: ad, xong: () => af(M[ad] || ae) };
            (S.push(ag),
              setTimeout(() => {
                ((S = S.filter((ah) => ah !== ag)), af(M[ad] || ae));
              }, ht));
          });
    },
  };
export {
  A as a,
  tt as b,
  ft as c,
  it as d,
  Z as e,
  j as f,
  q as g,
  J as h,
  nt as i,
  Q as j,
  wt as k,
};
