import { a as c, e, g as f, h as g, i } from "./chunk-CGC5VJEE.js";
import { $ as l, ba as m, ca as o, da as p, e as r, f as t, ga as u } from "./chunk-TXRBR47T.js";
import { a as v, e as x, f as y } from "./chunk-6FNWBOG3.js";
import { d as B } from "./chunk-6R4OMS7L.js";
import { V as D, k as E, l as G } from "./chunk-MBGQJ7I7.js";
import { i as H } from "./chunk-M2HFZX25.js";
import { A as K, x as N } from "./chunk-DUIZS5LM.js";
var at = N("/art/program526/skin/ui.tse/"),
  lt = "res/data/mc/youlongziren.swf",
  it = 0,
  ct = 115101,
  pt = N("/res/data/ico_jpg/icon_3982.jpg");
function I(O, P, R, S) {
  return t(r("div", "gd-abs gd-l gd-center gd-clip " + S), O, P, R);
}
function M(O, P, R, S = v.WHITE, T) {
  let U = t(r("div", "gd-abs gd-l sg-html"), O, P, T);
  return (y(U, x(R, S), void 0, T !== void 0), U);
}
function yt(O, T) {
  let a0 = l(O, {
      title: c["襄阳归属"],
      width: 680,
      height: 380,
      kind: "big",
      cls: "sg-lord",
      onClose: () => ag(),
    }),
    a1 = a0.canvas,
    a2 = t(r("div", "gd-abs sg-lord-bg"), 10, 2, 659, 301);
  a1.appendChild(a2);
  let a3 = t(r("img", "gd-abs sg-lord-mc"), 13, 24);
  ((a3.alt = ""), (a3.draggable = !1), a1.appendChild(a3));
  let a4 = t(r("div", "gd-abs sg-item"), 270, 127);
  B(a4, () => ({ id: ct, count: 1 }));
  let a5 = r("img", "sg-item-icon");
  ((a5.alt = ""),
    (a5.draggable = !1),
    (a5.src = pt),
    a4.appendChild(a5),
    a1.appendChild(a4),
    a1.appendChild(
      M(
        20,
        200,
        "<textformat leading='5'>" + c["XiangYangGuiShuPanel#帮主特权"] + "</textformat>",
        v.ORANGE,
      ),
    ));
  let a6 = I(314, 30, 353, "c-yellow");
  ((a6.textContent = c["帮会名字"]), a1.appendChild(a6));
  let a7 = [
      { key: "城主", x: 392, y: 74, gift: "每日免费领取金锭", n: 6 },
      { key: "副城主", x: 392, y: 119, gift: "每日免费领取银锭", n: 2 },
      { key: "兵马元帅", x: 387, y: 165, gift: "每日免费领取铁锭", n: 1 },
      { key: "政令大臣", x: 387, y: 212, gift: "每日免费领取铁锭", n: 1 },
      { key: "后勤总管", x: 387, y: 257, gift: "每日免费领取铁锭", n: 1 },
    ],
    a8 = [];
  a7.forEach((ak) => {
    a1.appendChild(p(c[ak.key], ak.x, ak.y, "c-green"));
    let al = I(456, ak.y, 119, "");
    (a8.push(al),
      a1.appendChild(al),
      a1.appendChild(p(c[ak.gift] + "*" + ak.n, 454, ak.y + 20, "c-blue")));
  });
  let a9 = t(r("div", "gd-abs sg-row"), 64, 314);
  a9.append(
    m(c["税率与税收"], () => ab.open()),
    m(c["城战声望商店购物"], () => T.shop()),
  );
  let aa = t(r("div", "gd-abs sg-row"), 310, 314);
  (aa.append(
    m(c["攻城规则查询"], () => ae.open()),
    m(c["攻城日程查询"], () => ad.open()),
    m(c["提交攻城申请"], () => ac.open()),
  ),
    a1.append(a9, aa));
  let ab = (() => {
      let ak = l(O, {
          title: c["襄阳城税率与税收"],
          width: 284,
          height: 264,
          kind: "small",
          cls: "sg-revenue",
        }),
        al = ak.canvas;
      al.appendChild(t(r("div", "gd-abs sg-revenue-bg"), 6, 2, 272, 199));
      let am = "RevenuePanel#";
      al.appendChild(p(c[am + "0"], 14, 10, "c-blue50"));
      let an = I(137, 10, 75, "c-orange");
      (al.appendChild(an), al.appendChild(p(c[am + "1"], 14, 32, "c-blue50")));
      let ao = I(137, 32, 75, "c-orange");
      al.appendChild(ao);
      let ap = 0,
        aq = 0,
        ar = () => {
          ao.textContent = ap + "%";
        },
        as = t(r("button", "gd-abs gd-step gd-sub", "-"), 115, 31, 19, 18),
        au = t(r("button", "gd-abs gd-step gd-sum", "+"), 214, 31, 19, 18);
      ((as.type = "button"),
        (au.type = "button"),
        as.addEventListener("click", () => {
          ap > 0 && (ap--, ar());
        }),
        au.addEventListener("click", () => {
          ap < aq && (ap++, ar());
        }),
        al.append(as, au),
        al.appendChild(
          t(
            o(c["确定"], () => T.setTax(ap)),
            233,
            31,
          ),
        ),
        al.appendChild(p(c[am + "2"], 14, 60, "c-blue50")));
      let av = p("", 118, 60, "c-orange");
      (al.appendChild(av), al.appendChild(p(c[am + "3"], 14, 82, "c-blue50")));
      let aw = p("", 118, 82, "c-orange");
      al.appendChild(aw);
      let ax = t(r("div", "gd-abs gd-l sg-html"), 14, 105);
      return (
        al.appendChild(ax),
        al.appendChild(
          t(
            m(c[am + "9"], () => {
              (ak.close(), T.takeTax());
            }),
            52,
            211,
          ),
        ),
        al.appendChild(
          t(
            m(c["取消"], () => ak.close()),
            174,
            211,
          ),
        ),
        {
          root: ak.root,
          open() {
            (y(ax, x(i())), ak.open(), T.askTax());
          },
          close: () => ak.close(),
          set(ay) {
            ((ap = Math.trunc((ay.rate / 10000) * 100)),
              (aq = ay.c),
              (an.textContent = ap + "%"),
              ar(),
              (av.textContent = String(ay.yesterday)),
              (aw.textContent = String(ay.left)),
              y(ax, x(g(ay.a, ay.b, ay.c))));
          },
        }
      );
    })(),
    ac = (() => {
      let ak = l(O, {
          title: c["提交攻城申请"],
          width: 284,
          height: 264,
          kind: "small",
          cls: "sg-submit",
        }),
        al = ak.canvas;
      al.appendChild(t(r("div", "gd-abs sg-submit-bg"), 6, 2, 272, 199));
      let am = "SumbitGongChengPanel#";
      (al.appendChild(
        M(
          13,
          4,
          "<textformat leading='0.1'>" + c[am + "0"].replace("$0", v.ORANGE) + "</textformat>",
        ),
      ),
        al.appendChild(
          M(16, 64, c[am + "1"].replace("$0", v.ORANGE) + c[am + "2"].replace("$0", v.WHITE)),
        ));
      let an = t(r("div", "gd-abs gd-l sg-html gd-wrap"), 10, 107, 270);
      al.appendChild(an);
      let ao = m(c[am + "3"], () => {
        (ak.close(), T.register());
      });
      (ao.classList.add("sg-submit-ok"), al.appendChild(t(ao, 0, 212)));
      let ap = u((au) => T.setAuto(au));
      ap.root.classList.add("sg-tudk");
      let aq = p("Tự động đăng ký Công Thành", 37, 217, "c-orange sg-tudk-chu");
      (al.append(t(ap.root, 12, 216), aq), ao.classList.add("sg-submit-ok-phai"));
      let ar = (au, av) => {
        (ap.set(au),
          ap.enable(av),
          aq.classList.toggle("is-off", !av),
          (ap.root.title = aq.title =
            av
              ? "Bật thì mỗi kỳ công thành máy chủ tự đăng ký cho bang (trừ 1 Bang Chủ Lệnh)."
              : "Chỉ bang chủ hoặc phó bang đổi được."));
      };
      ar(!0, !1);
      let as = (au) => y(an, x(f(au)), void 0, !0);
      return {
        root: ak.root,
        open() {
          (as(Date.now()), ak.open(), T.askDate());
        },
        close: () => ak.close(),
        setTime: as,
        setAuto: ar,
      };
    })(),
    ad = (() => {
      let ak = l(O, {
          title: c["攻城日程查询"],
          width: 284,
          height: 264,
          kind: "small",
          cls: "sg-todo sg-plain",
        }),
        al = t(r("div", "gd-abs sg-todo-view"), 6, 2, 252, 230),
        am = r("div", "sg-todo-content");
      (al.appendChild(am), ak.canvas.appendChild(al));
      let an = new D({ parent: ak.canvas, viewport: al, content: am, x: 258, y: 2, height: 230 }),
        ao = (ap) => {
          am.textContent = "";
          let aq = 5;
          for (let ar of ap) {
            let as = t(r("div", "gd-abs gd-l sg-html"), 15, aq);
            y(as, x(c["GongChengToDoPanel#0"], v.ORANGE));
            let au = t(r("div", "gd-abs gd-l sg-html"), 84, aq),
              av = x(e(ar));
            (y(au, av), am.append(as, au));
            let aw = av.lines.length * (15 + av.leading) + 4,
              ax = t(r("div", "gd-abs sg-line"), 0, aq + aw + 5, 252, 2);
            (am.appendChild(ax), (aq += aw + 10));
          }
          ((am.style.height = aq + "px"), an.update(aq));
        };
      return {
        root: ak.root,
        open() {
          (ao([]), ak.open(), T.askList());
        },
        close: () => ak.close(),
        set: ao,
      };
    })(),
    ae = (() => {
      let ak = r("div", "sg-help hidden"),
        al = r("img", "sg-help-bg");
      ((al.alt = ""), (al.draggable = !1));
      let am = r("button", "sg-help-close", "Đóng");
      return (
        (am.type = "button"),
        am.addEventListener("click", () => ak.classList.add("hidden")),
        ak.append(al, am),
        O.appendChild(ak),
        {
          root: ak,
          open() {
            ((al.src = K("img/brand/gongchengHelpBg.png")), ak.classList.remove("hidden"), H(ak));
          },
          close: () => ak.classList.add("hidden"),
        }
      );
    })(),
    af = () => E(a3, lt, it, { mode: "tick" }),
    ag = () => G(a3);
  function ah() {
    a6.textContent = "";
    for (let ak of a8) ak.textContent = "";
  }
  function ai() {
    if (a0.visible) {
      aj();
      return;
    }
    (ah(),
      (a2.style.backgroundImage = 'url("' + at + 'ui.xiangyang.adscription.ui.png")'),
      a0.open(),
      af(),
      T.askLord());
  }
  function aj() {
    (ag(), a0.close());
  }
  return {
    root: a0.root,
    open: ai,
    close: aj,
    isOpen: () => a0.visible,
    setLord(ak) {
      ((a6.textContent = ak.guildName),
        a8.forEach((al, am) => {
          al.textContent = ak.names[am + 1] || c["无"];
        }));
    },
    refresh() {
      a0.visible && T.askLord();
    },
    revenue: ab,
    submit: ac,
    todo: ad,
    help: ae,
    closeAll() {
      (aj(), ab.close(), ac.close(), ad.close(), ae.close());
    },
  };
}
export { lt as a, it as b, ct as c, yt as d };
