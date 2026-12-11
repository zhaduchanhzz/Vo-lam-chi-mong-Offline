import { a as r, b as s } from "./chunk-767BQWYX.js";
import { a as u } from "./chunk-XG4P5EDJ.js";
import { a as I, b as J } from "./chunk-465FAI4E.js";
import { I as Q } from "./chunk-IHQ6HGSG.js";
import { f as R } from "./chunk-QNC2KIPX.js";
import { C as W } from "./chunk-ZJQM76WU.js";
var A = [
    ["data-lpignore", "true"],
    ["data-1p-ignore", "true"],
    ["data-bwignore", "true"],
    ["data-form-type", "other"],
  ],
  O = ".lg-portal-form, .pt-form, .lg-account";
function _() {
  try {
    return (
      typeof CSS < "u" &&
      typeof CSS.supports == "function" &&
      CSS.supports("-webkit-text-security", "disc")
    );
  } catch {
    return !1;
  }
}
function k(Y) {
  if (!Y || !Y.setAttribute) return Y;
  Y.setAttribute("autocomplete", "off");
  for (let [Z, a0] of A) Y.setAttribute(Z, a0);
  return Y;
}
function y(Y) {
  if ((k(Y), _()))
    return (
      (Y.type = "text"),
      Y.classList.add("vl-masked"),
      Y.setAttribute("autocapitalize", "none"),
      Y.setAttribute("autocorrect", "off"),
      (Y.spellcheck = !1),
      Y
    );
  Y.type = "password";
  let Z = document.createElement("form");
  return (
    (Z.className = "vl-masked-form"),
    Z.setAttribute("autocomplete", "off"),
    (Z.noValidate = !0),
    Z.addEventListener("submit", (a0) => a0.preventDefault()),
    Z.appendChild(Y),
    Z
  );
}
function G(Y) {
  if (!Y || typeof MutationObserver > "u") return null;
  let Z = (a1) => {
    if (!a1 || a1.nodeType !== 1) return;
    let a2 = a1.matches && a1.matches("input, textarea") ? [a1] : [];
    a1.querySelectorAll && a2.push(...a1.querySelectorAll("input, textarea"));
    for (let a3 of a2) {
      let a4 = (a3.type || "").toLowerCase();
      a4 === "range" ||
        a4 === "checkbox" ||
        a4 === "radio" ||
        a4 === "button" ||
        a4 === "submit" ||
        a4 === "file" ||
        (a3.closest && a3.closest(O)) ||
        ((a3.getAttribute("autocomplete") !== "off" || !a3.hasAttribute("data-lpignore")) && k(a3));
    }
  };
  Z(Y);
  let a0 = new MutationObserver((a1) => {
    for (let a2 of a1) for (let a3 of a2.addedNodes) Z(a3);
  });
  return (a0.observe(Y, { childList: !0, subtree: !0 }), a0);
}
var L = Object.freeze({
    Set: 2240,
    Change: 2241,
    Open: 2242,
    Lock: 2243,
    Forget: 2244,
    Rename: 2245,
  }),
  T = Object.freeze({ State: 2260, Forget: 2261, EntityName: 2262 });
for (let [e, t] of Object.entries(L)) Q[t] = "C.BagPass" + e;
for (let [e, t] of Object.entries(T)) Q[t] = "S.BagPass" + e;
var B = 0,
  K = 1,
  j = 2,
  z = 1,
  X = 2,
  q = 3,
  U = 4,
  g = 4,
  N = 10,
  V = 1007;
function H(Y) {
  let Z = { has: Y.u8() === 1, unlocked: Y.u8() === 1, done: Y.u8() };
  return Y.bad ? null : Z;
}
function D(Y, Z) {
  return String(Y).replace(/\$(\d)/g, (a0, a1) =>
    Z[Number(a1)] !== void 0 ? String(Z[Number(a1)]) : a0,
  );
}
function M(Y) {
  let Z = Math.max(0, Math.floor(Y));
  return D(s["TaskTracker#天时分秒"], [
    Math.floor(Z / 86400),
    Math.floor((Z % 86400) / 3600),
    Math.floor((Z % 3600) / 60),
    Z % 60,
  ]);
}
function b(Y, Z, a0) {
  let a1 = a0 && a0.length ? a0 : [{ label: s["确定"] }];
  return { close: R({ root: Y, cls: "bp-alert", text: Z, buttons: a1 }).close };
}
function h(Y) {
  return String(Y.tagName).toUpperCase() === "INPUT" ? Y : Y.firstChild;
}
function l(Y, Z) {
  let a0 = I("input", "bp-input " + Y);
  return (
    (a0.maxLength = 32),
    a0.addEventListener("keydown", (a1) => {
      (a1.stopPropagation(), a1.key === "Enter" && Z());
    }),
    y(a0)
  );
}
var d = (Y) => Y.length < g || Y.length > N;
function w(Y, Z) {
  return Y === "" || Z === ""
    ? s["密码不得为空！请重新输入"]
    : d(Y) || d(Z)
      ? s["密码长度不得少于4或大于10！请重新输入"]
      : Y !== Z
        ? s["两次密码不一致，请重新输入"]
        : "";
}
function F(Y) {
  return Y === ""
    ? s["密码不得为空！请重新输入"]
    : d(Y)
      ? s["密码长度不得少于4或大于10！请重新输入"]
      : "";
}
function P(Y, Z, a0) {
  if (Y === "") return s["老密码不得为空！请重新输入"];
  if (Z !== "" || a0 !== "") {
    if (d(Z) || d(a0)) return s["更改密码长度不得少于4或大于10！请重新输入"];
    if (Z !== a0) return s["两次密码不一致，请重新输入"];
  }
  return "";
}
var E = class extends u {
    constructor(Y, Z) {
      (super(Y, {
        className: "bp-safe",
        title: s["宝箱锁"],
        skin: "panel-btn",
        onClose: () => this.reset(),
      }),
        (this.ui = Y),
        (this.ops = Z),
        (this.kind = 1),
        (this.desc = this.body.appendChild(I("div", "bp-tf bp-safe-desc"))),
        (this.label1 = this.body.appendChild(I("div", "bp-tf bp-safe-l1", s["请输入密码："]))),
        (this.label2 = this.body.appendChild(I("div", "bp-tf bp-safe-l2", s["请再次输入密码："]))),
        (this.input1 = h(this.body.appendChild(l("bp-safe-i1", () => this.submit())))),
        (this.input2 = h(this.body.appendChild(l("bp-safe-i2", () => this.submit())))),
        this.body.appendChild(J("bp-btn bp-safe-ok", s["确定"], "", () => this.submit())),
        this.body.appendChild(J("bp-btn bp-safe-cancel", s["取消"], "", () => this.close())));
    }
    ["show"](Y) {
      ((this.kind = Y),
        this.root.classList.toggle("bp-safe-one", Y !== 1),
        (this.desc.textContent =
          Y === 1
            ? s["请您填上正确密码设置宝箱锁。"]
            : s["为了保证您的账号安全，请先输入您的密码用以解锁您的宝箱锁。"]),
        this.reset(),
        this.open(),
        this.input1.focus());
    }
    ["reset"]() {
      ((this.input1.value = ""), (this.input2.value = ""));
    }
    ["submit"]() {
      let Y = this.input1.value,
        Z = this.input2.value,
        a0 = this.kind === 1 ? w(Y, Z) : F(Y);
      a0 ? b(this.ui, a0) : this.kind === 1 ? this.ops.onSet(Y, Z) : this.ops.onOpen(Y);
    }
  },
  v = class extends u {
    constructor(Y, Z) {
      (super(Y, {
        className: "bp-update",
        title: s["宝箱锁"],
        skin: "panel-btn",
        onClose: () => this.reset(),
      }),
        (this.ui = Y),
        (this.ops = Z),
        this.body.appendChild(
          I(
            "div",
            "bp-tf bp-update-desc",
            s["经常更改密码，为了保护您的账号安全，建议您一个月更改一次。"],
          ),
        ),
        this.body.appendChild(I("div", "bp-tf bp-update-l0", s["老密码："])),
        this.body.appendChild(I("div", "bp-tf bp-update-l1", s["更改密码："])),
        this.body.appendChild(I("div", "bp-tf bp-update-l2", s["确认密码："])),
        (this.input0 = h(this.body.appendChild(l("bp-update-i0", () => this.submit())))),
        (this.input1 = h(this.body.appendChild(l("bp-update-i1", () => this.submit())))),
        (this.input2 = h(this.body.appendChild(l("bp-update-i2", () => this.submit())))),
        this.body.appendChild(J("bp-btn bp-update-forget", s["破锁"], "", () => Z.onForgetAsk())),
        this.body.appendChild(J("bp-btn bp-update-ok", s["确定"], "", () => this.submit())),
        this.body.appendChild(J("bp-btn bp-update-cancel", s["消灭"], "", () => this.close())));
    }
    ["show"]() {
      (this.reset(), this.open(), this.input0.focus());
    }
    ["reset"]() {
      ((this.input0.value = ""), (this.input1.value = ""), (this.input2.value = ""));
    }
    ["submit"]() {
      let Y = this.input0.value,
        Z = this.input1.value,
        a0 = this.input2.value,
        a1 = P(Y, Z, a0);
      if (a1) {
        b(this.ui, a1);
        return;
      }
      this.ops.onChange(Y, Z, a0);
    }
    ["forget"](Y) {
      if (Y < 0) {
        b(this.ui, s["确定破除安全锁，会在三天之后对安全锁进行重置。"], [
          { label: s["请求破锁"], run: () => this.ops.onForgetStart() },
          { label: s["取消返回"] },
        ]);
        return;
      }
      b(this.ui, s["破锁所需剩余时间："] + M(Y), [
        { label: s["继续破锁"] },
        { label: s["取消破锁"], run: () => this.ops.onForgetCancel() },
      ]);
    }
  },
  S = class extends u {
    constructor(Y, Z) {
      (super(Y, {
        className:
          "bp-rename" +
          (Z.keepOld ? " bp-rename-keep" : "") +
          (Z.className ? "\x20" + Z.className : ""),
        title: Z.title || s["更名卡"],
        onClose: () => Z.sound && Z.sound(!1),
      }),
        (this.ui = Y),
        (this.ops = Z),
        this.body.appendChild(I("div", "bp-tf bp-rename-l0", s["当前名称："])),
        this.body.appendChild(I("div", "bp-tf bp-rename-l1", s["新名称："])),
        (this.current = this.body.appendChild(I("div", "bp-tf bp-rename-current"))),
        (this.input = this.body.appendChild(I("input", "bp-input bp-rename-input"))),
        (this.input.type = "text"),
        (this.input.autocomplete = "off"),
        this.input.addEventListener("keydown", (a1) => a1.stopPropagation()),
        this.body.appendChild(J("it-btn2 bp-rename-ok", s["确定"], "", () => this.submit())),
        this.body.appendChild(J("it-btn2 bp-rename-cancel", s["取消"], "", () => this.close())));
      let a0 = this.body.appendChild(I("div", "bp-rename-box"));
      if (
        (W(a0, "box").then((a1) => a0.classList.toggle("has-art", a1)),
        (this.note = this.body.appendChild(
          I(
            "div",
            "bp-tf bp-rename-note",
            Z.note || s["备注：玩家换名成功后，在想换名，要过24小时后才能继续换。"],
          ),
        )),
        (this.keep = !1),
        (this.keepBox = null),
        (this.keepNote = null),
        Z.keepOld)
      ) {
        let a1 = this.body.appendChild(I("label", "bp-rename-keeprow"));
        ((this.keepBox = a1.appendChild(I("span", "bp-check"))),
          a1.appendChild(I("span", "bp-tf bp-rename-keeplbl", r.tick)),
          a1.addEventListener("click", (a2) => {
            (a2.preventDefault(), this.setKeep(!this.keep));
          }),
          (this.keepNote = this.body.appendChild(
            I("div", "bp-tf bp-rename-note bp-rename-keepnote", r.chuY),
          )));
      }
    }
    ["setKeep"](Y) {
      ((this.keep = !!Y), this.keepBox && this.keepBox.classList.toggle("is-on", this.keep));
    }
    ["show"](Y) {
      (this.visible || (this.setKeep(!1), this.open(), this.ops.sound && this.ops.sound(!0)),
        this.setName(Y));
    }
    ["setName"](Y) {
      this.current.textContent = Y;
    }
    ["submit"]() {
      let Y = this.input.value;
      if (Y === "") {
        R({ root: this.ui, cls: "bp-alert", title: s["提示"], text: s["新名称不可为空！"] });
        return;
      }
      this.ops.onRename(Y, this.keep);
    }
  };
export {
  y as a,
  G as b,
  L as c,
  T as d,
  B as e,
  K as f,
  j as g,
  z as h,
  X as i,
  q as j,
  U as k,
  V as l,
  H as m,
  M as n,
  b as o,
  w as p,
  F as q,
  P as r,
  E as s,
  v as t,
  S as u,
};
