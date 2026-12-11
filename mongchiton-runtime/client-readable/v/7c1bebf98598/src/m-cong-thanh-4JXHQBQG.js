import {
  A as c,
  C as d,
  F as f,
  G as g,
  ba as h,
  p as i,
  q as k,
  r as l,
  t as m,
  u as n,
  z as p,
} from "./chunk-L26IDQ3S.js";
import { a as s, b as t, c as u } from "./chunk-44USR2QL.js";
import { a as w, f as x } from "./chunk-CGC5VJEE.js";
import "./chunk-TXRBR47T.js";
import "./chunk-HK34K3E6.js";
import "./chunk-R3SUXC4Y.js";
import "./chunk-Y6JUPMT3.js";
import "./chunk-6FNWBOG3.js";
import { d as y } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import { V as A, k as C, l as D } from "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import { i as E } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var mt = [
    { key: "城主", gift: "每日免费领取金锭", n: 6 },
    { key: "副城主", gift: "每日免费领取银锭", n: 2 },
    { key: "兵马元帅", gift: "每日免费领取铁锭", n: 1 },
    { key: "政令大臣", gift: "每日免费领取铁锭", n: 1 },
    { key: "后勤总管", gift: "每日免费领取铁锭", n: 1 },
  ],
  ht = "Quy tắc công thành Tương Dương",
  gt = [
    ["mct-cam", "Báo danh:"],
    ["mct-chu-trang", "Chỉ bang chủ được báo danh"],
    ["mct-chu-trang", "Trong kho phải có 1 [Bang Chủ Lệnh]"],
    ["mct-cam", "Thời gian:"],
    ["mct-chu-trang", "Công Thành Chiến mở vào"],
    ["mct-chu-trang", "20:00-21:00 Chủ Nhật"],
    ["mct-cam", "Địa điểm:"],
    ["mct-chu-trang", "Tìm Ngự Sứ để đến Tàng Long Đàm"],
    ["mct-chu-trang", "Chỉ được vào khi công thành chiến diễn ra"],
    ["", ""],
    ["mct-cam", "Quy tắc phân định thắng bại:"],
    ["mct-xanh", "1,Tại Tàng Long Đàm,rút Du Long Đao từ Chủ Kiếm Đài;"],
    ["mct-xanh", "(Chỉ Bang Chủ đã báo danh mới được rút)"],
    ["mct-xanh", "2,Trong 20 phút Du Long Đao không đổi chủ"],
    ["mct-xanh", "(Phần thắng thuộc về bang có Du Long Đao)"],
    ["mct-xanh", "(Người cầm bị đánh bại,Du Long Đao trở về Chủ Kiếm Đài)"],
    ["mct-xanh", "(Người giữ Đao đổi kênh,bản đồ,rời mạng thì Đao sẽ về Kiếm Đài)"],
    ["mct-xanh", "(Khi Du Long Đao trở về Kiếm Đài,thời gian được tính lại từ đầu)"],
    [
      "mct-xanh",
      "3,Nếu Du Long Đao đổi chủ nhiều lần đúng 16:00 chiến thắng thuộc về ai sở hữ Du Long Đao.Nếu kết thúc mà chưa có người sở hữu,sẽ được tính là không có bên chiến thắng,phe thủ thành xem như thất thủ.",
    ],
    ["", ""],
    ["mct-cam", "Hồi sinh và màu tên của người chơi:"],
    [
      "mct-tim",
      "Bang có Du Long Đao là phe thủ,tên màu xanh đậm.Bang xin công thành là phe công,tên màu đỏ.Bang chưa báo danh và người chưa vào bang là phe Trung Lập,tên màu cam.Nếu bị đánh bại ở Tàng Long Đàm, sẽ được hồi sinh tại điểm hồi sinh Tàng Long Đàm.",
    ],
    [
      "mct-tim",
      "Lưu ý:khi phe công và thủ chuyển đổi,điểm hồi sinh cũng sẽ thay đổi theo.Trong Tàng Long Đàm không thể dùng hoa hồng để hồi sinh.",
    ],
    ["", ""],
    ["mct-cam", "Du Long Đao:"],
    ["mct-chu-trang", "Là vũ khí của thành chủ,duy nhất của máy chủ!"],
    ["mct-chu-trang", "Tự động di chuyển khi đổi thành chủ"],
    ["mct-chu-trang", "Tự về Chú Kiếm Đài khi bắt đầu công thành"],
    ["", ""],
    ["mct-do-nhat", "Phần thưởng:"],
    [
      "mct-lam",
      "Mỗi 10 phút ở Tàng Long Đàm sẽ được điểm danh vọng Số danh vọng +10/20 được dựa theo bang nào có Du Long Đao,Bên thắng được thêm 8,000,000 Kinh Nghiệm Bang đã báo danh được thêm 5,000,000 Kinh Nghiệm Phần thưởng kinh nghiệm được khi kết thúc công thành.",
    ],
    [
      "mct-lam",
      "Lưu ý:Phần thưởng dành cho người chơi trên cấp 60,tích lũy đủ 20 phút tại Tàng Long Đàm trong thời gian công thành.",
    ],
  ],
  U = 475;
function L(I, ...N) {
  let P = String(I)
    .replace(/<br\s*\/?>/gi, "\x0a")
    .replace(/<[^>]*>/g, "");
  return (
    N.forEach((S, T) => {
      P = P.split("$" + (T + 1)).join(String(S));
    }),
    P
  );
}
function r(I, N, P, S, T, a0, a1) {
  let a2 = k(i("div", "mct-t " + (P || ""), N), { x: S, y: T, w: a0, h: a1 });
  return (I.append(a2), a2);
}
function M(I, N, P, S, T, a0) {
  let a1 = k(i("div", "mct-t mct-nhan" + (a0 ? " mct-giua" : "")), { x: P, y: S, w: T, h: 27 });
  return (a1.append(i("span", "", N)), I.append(a1), a1);
}
function j(I, N, P, S, T, a0) {
  let a1 = k(i("div", "mct-i mct-i-" + N), { x: P, y: S, w: T, h: a0 });
  return (I.append(a1), a1);
}
function O(I, N, P, S) {
  return (j(I, "muc", P - 218, S, 436, 27), r(I, N, "mct-vien mct-giua", P - 218, S, 436, 27));
}
function K(I) {
  let N = p({ ten: "mct-pop mct-" + I.ten, an: !0 });
  if ((j(N, I.bg, I.x, I.y, I.w, I.h), I.tb)) {
    let T = i("div", "mk-cs-tieu-de");
    (Object.assign(T.style, {
      left: I.tb.x + I.tb.w / 2 + "px",
      top: I.tb.y - 9 + "px",
      width: I.tb.w + "px",
      padding: "0",
    }),
      T.append(l(I.tieuDe, "tieu-de")),
      N.append(T));
  } else {
    if (I.tt) {
      let a0 = k(i("div", "mk-abs"), I.tt);
      (Object.assign(a0.style, { display: "flex", alignItems: "center", justifyContent: "center" }),
        a0.append(l(I.tieuDe, "tieu-de")),
        N.append(a0));
    }
  }
  let P = m(n(i("button", "mk-close"), 80, 80));
  ((P.type = "button"),
    P.setAttribute("aria-label", "Đóng"),
    Object.assign(P.style, { left: I.dong.x + "px", top: I.dong.y + "px", right: "auto" }),
    N.append(P));
  let S = {
    el: N,
    get mo() {
      return !N.classList.contains("hidden");
    },
    hien() {
      (N.classList.remove("hidden"), E(N));
    },
    an() {
      N.classList.add("hidden");
    },
  };
  return (P.addEventListener("click", () => S.an()), S);
}
function ft(N) {
  let S = N.game && N.game.siege;
  if (!S || !S.lord || !S.actions) return;
  let T = S.actions,
    a0 = S.lord;
  N.addStyle("css/m/cong-thanh.css");
  let a1 = null,
    a2 = null,
    a3 = null,
    a4 = [];
  function a5() {
    a1 = c({
      tieuDe: w["襄阳归属"],
      x: 86,
      y: 41,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mct-chinh",
      onDong: () => D(a2),
    });
    let ac = a1.el;
    j(ac, "nen", 94, 77, 1088, 579);
    let ad = k(i("div", "mct-t mct-giua"), { x: 132, y: 107, w: 373, h: 27 }),
      ae = i("span", "mct-nhan");
    (ae.append(i("span", "", "Vũ khí chủ thành: ")),
      ad.append(ae, i("span", "mct-ngoc", w["MainUI_MiniMapMediator#游龙之刃"])),
      ac.append(ad),
      (a2 = k(i("img", "mk-abs"), { x: 171, y: 162, w: 296, h: 142 })),
      (a2.alt = ""),
      (a2.draggable = !1),
      (a2.dataset.vlTap = "1"),
      y(a2, () => ({ id: u, count: 1 })),
      ac.append(a2),
      M(ac, "Lợi ích chiếm thành", 199, 341, 224, !0));
    let af = k(i("div", "mct-t mct-mota"), { x: 132, y: 388, w: 373 });
    af.style.whiteSpace = "normal";
    for (let ah of L(w["XiangYangGuiShuPanel#帮主特权"]).split("\x0a")) {
      let ai = i("div", "", ah.replace(/^\s+/, ""));
      (/^\s/.test(ah)
        ? (ai.style.paddingLeft = "1.2em")
        : af.childNodes.length > 0 && (ai.style.marginTop = "5px"),
        af.append(ai));
    }
    (ac.append(af),
      (a3 = r(ac, "", "mct-vien mct-giua mct-cat", 736, 97, 220, 27)),
      mt.forEach((aj, ak) => {
        let al = 149 + 84 * ak;
        (ac.append(k(i("div", "mct-dong"), { x: 550, y: al, w: 592, h: 84 })),
          h({ x: 560, y: al + 12, vao: ac }),
          ac.append(k(i("div", "mct-o"), { x: 640, y: al + 10, w: 349, h: 27 })),
          M(ac, w[aj.key], 660, al + 10),
          a4.push(r(ac, "", "mct-cam mct-giua mct-cat", 759, al + 10, 230, 27)),
          r(ac, w[aj.gift] + "*" + aj.n, "mct-xanh", 640, al + 47));
      }));
    let ag = (aj, ak, al, am) =>
      f({ chu: aj, kieu: "nho", x: ak, y: 599, w: al, h: 40, khe: { x: 24 }, onBam: am, vao: ac });
    (ag(w["税率与税收"], 115.6, 163.6, () => a6.open()),
      ag(w["城战声望商店购物"], 303.2, 296, () => T.shop()),
      ag(w["攻城规则查询"], 623.2, 163.6, () => a9.open()),
      ag(w["攻城日程查询"], 810.8, 163.6, () => a8.open()),
      ag(w["提交攻城申请"], 998.4, 163.6, () => a7.open()));
  }
  let a6 = (() => {
      let ac = null,
        ad = 0,
        ae = 0,
        af = null,
        ag = null,
        ah = null,
        ai = null,
        aj = null,
        ak = null,
        al = "RevenuePanel#",
        am = (ao, ap, aq) => {
          let ar = L(w[al + "6"], ap).split("\x0a");
          ((aj.textContent = ""),
            aj.append(i("span", "mct-xanh-dam", L(w[al + "5"], ao)), i("span", "mct-do", ar[0])),
            (ak.textContent = L(w[al + "8"], aq)));
        },
        an = () => {
          ac = K({
            ten: "thue",
            bg: "nho",
            x: 375,
            y: 65,
            w: 503,
            h: 611,
            tieuDe: w["襄阳城税率与税收"],
            tb: { x: 493, y: 51, w: 268 },
            dong: { x: 826, y: 44 },
          });
          let ao = ac.el;
          j(ao, "thue", 389, 99, 479, 234);
          let ap = (as) => L(w[al + as]).replace(/:\s*$/, "");
          (M(ao, ap("0"), 409, 120),
            M(ao, ap("1"), 409, 168),
            M(ao, ap("2"), 409, 229),
            M(ao, ap("3"), 409, 278),
            (af = r(ao, "", "mct-ngoc mct-giua", 543, 120, 311, 27)),
            (af.style.fontWeight = "400"));
          let aq = () => {
            ag.textContent = ad + "%";
          };
          (f({
            kieu: "tru",
            x: 544,
            y: 168,
            khe: { x: 10 },
            vao: ao,
            onBam: () => {
              ad > 0 && (ad--, aq());
            },
          }),
            (ag = r(ao, "0%", "mct-so mct-cam mct-giua", 599, 176.5, 55, 22)),
            f({
              kieu: "cong",
              x: 664,
              y: 168,
              khe: { x: 10 },
              vao: ao,
              onBam: () => {
                ad < ae && (ad++, aq());
              },
            }),
            f({
              chu: w["确定"],
              kieu: "nho",
              x: 724,
              y: 168,
              w: 130,
              h: 40,
              khe: { x: 15 },
              vao: ao,
              onBam: () => T.setTax(ad),
            }),
            (ah = r(ao, "", "mct-ngoc mct-giua", 540, 229, 314, 27)),
            ao.append(k(i("div", "mct-o"), { x: 540, y: 276.5, w: 314, h: 30 })),
            (ai = r(ao, "", "mct-ngoc mct-giua", 540, 278, 314, 27)),
            (ah.style.fontWeight = "400"),
            (ai.style.fontWeight = "400"),
            d({ x: 389, y: 345, w: 477, h: 229, vao: ao }),
            O(ao, ap("4"), 627.5, 357),
            (aj = r(ao, "", "mct-mota mct-giua", 405, 397, 445, 25)),
            r(
              ao,
              L(w[al + "6"], "").split("\x0a")[1] || "",
              "mct-mota mct-chu-trang mct-giua",
              405,
              424,
              445,
              25,
            ));
          let ar = L(w[al + "7"]).split("\x0a");
          (O(ao, ar[0].replace(/:\s*$/, ""), 627.5, 464),
            r(ao, ar[1] || "", "mct-mota mct-chu-trang mct-giua", 405, 506, 445, 25),
            (ak = r(ao, "", "mct-mota mct-xanh-dam mct-giua", 405, 538, 445, 25)),
            am("", "", ""),
            f({
              chu: w[al + "9"],
              kieu: "to",
              x: 389,
              y: 599,
              w: 200,
              h: 65,
              vao: ao,
              onBam: () => {
                (ac.an(), T.takeTax());
              },
            }),
            f({
              chu: w["取消"],
              kieu: "to",
              x: 670,
              y: 599,
              w: 200,
              h: 65,
              vao: ao,
              onBam: () => ac.an(),
            }));
        };
      return {
        open() {
          (ac || an(), ac.hien(), T.askTax());
        },
        close: () => ac && ac.an(),
        set(ao) {
          ac &&
            ((ad = Math.trunc((ao.rate / 10000) * 100)),
            (ae = ao.c),
            (af.textContent = ad + "%"),
            (ag.textContent = ad + "%"),
            (ah.textContent = String(ao.yesterday)),
            (ai.textContent = String(ao.left)),
            am(ao.b, ao.c, ao.a));
        },
      };
    })(),
    a7 = (() => {
      let ac = null,
        ad = null,
        ae = null,
        af = "SumbitGongChengPanel#",
        ag = () => {
          ac = K({
            ten: "dk",
            bg: "nho",
            x: 401,
            y: 84,
            w: 503,
            h: 512,
            tieuDe: w["提交攻城申请"],
            tb: { x: 543, y: 75, w: 220 },
            dong: { x: 852, y: 71 },
          });
          let am = ac.el,
            an = L(w[af + "0"]).split("\x0a");
          O(am, an[0].replace(/:\s*$/, ""), 652.5, 138);
          let ao = an.slice(1).join("\x20"),
            ap = k(i("div", "mct-t mct-mota mct-cam mct-giua"), { x: 431, y: 181, w: 445, h: 50 });
          ap.style.whiteSpace = "normal";
          let aq = ao.lastIndexOf("Đăng Ký");
          (aq >= 0
            ? ap.append(ao.slice(0, aq), i("span", "mct-xanh", "Đăng Ký"), ao.slice(aq + 7))
            : (ap.textContent = ao),
            am.append(ap),
            O(am, L(w[af + "1"]).replace(/:\s*$/, ""), 652.5, 247));
          let ar = L(w[af + "2"]),
            as = ar.indexOf("]");
          (r(am, "", "mct-mota mct-cam mct-giua", 431, 289, 445, 25).append(
            i("span", "mct-ngoc", ar.slice(0, as + 1)),
            ar.slice(as + 1),
          ),
            (ad = r(am, "", "mct-mota mct-xanh-dam mct-giua", 431, 327, 445, 50)),
            am.append(k(i("div", "mct-o"), { x: 420, y: 379, w: 465, h: 95 })),
            (ae = r(am, "", "mct-mota mct-do-nhat mct-giua", 430, 389, 445, 75)),
            (ae.style.whiteSpace = "normal"),
            (ai = g({
              chu: "Tự động đăng ký Công Thành",
              x: 440,
              y: 478,
              vao: am,
              onDoi: (au) => T.setAuto(au),
            })),
            ai.el.classList.add("mct-tudk"),
            al(aj, ak),
            f({
              chu: w[af + "3"],
              kieu: "to",
              x: 553.5,
              y: 514,
              w: 200,
              h: 65,
              vao: am,
              onBam: () => {
                (ac.an(), T.register());
              },
            }));
        },
        ah = (am) => {
          if (!ac) return;
          let an = new Date(am),
            ao = String(x)
              .replace(/\$3/g, String(an.getDate()))
              .replace(/\$2/g, String(an.getMonth() + 1))
              .replace(/\$1/g, String(an.getFullYear())),
            ap = ao.indexOf("</font>");
          ((ad.textContent = L(ao.slice(0, ap))),
            (ae.textContent = L(ao.slice(ap)).replace(/\n+/g, "\x20").trim()));
        },
        ai = null,
        aj = !0,
        ak = !1,
        al = (am, an) => {
          ((aj = am),
            (ak = an),
            ai &&
              (ai.datBat(am),
              ai.datTat(!an),
              (ai.el.title = an
                ? "Bật thì mỗi kỳ công thành máy chủ tự đăng ký cho bang (trừ 1 Bang Chủ Lệnh)."
                : "Chỉ bang chủ hoặc phó bang đổi được.")));
        };
      return {
        open() {
          (ac || ag(), ah(Date.now()), ac.hien(), T.askDate());
        },
        close: () => ac && ac.an(),
        setTime: ah,
        setAuto: al,
      };
    })(),
    a8 = (() => {
      let ac = null,
        ad = null,
        ae = null,
        af = null,
        ag = null,
        ah = null,
        ai = L(w["GongChengToDoPanel#0"])
          .split("\x0a")
          .map((al) => al.trim()),
        aj = () => {
          ac = K({
            ten: "tg",
            bg: "tg",
            x: 356,
            y: 206,
            w: 551.5,
            h: 257,
            tieuDe: w["攻城日程查询"],
            tt: { x: 536, y: 218, w: 192, h: 41 },
            dong: { x: 861, y: 216 },
          });
          let al = ac.el;
          ((ad = r(al, "", "mct-giua", 380, 288, 505, 27)),
            r(al, ai[1].replace(/:$/, ""), "mct-ngoc", 400, 340, 80, 27));
          let am = r(al, "", "mct-ngoc mct-cat", 485, 340, 370, 27);
          ((ae = i("span", "mct-lam")),
            am.append(":\x20", ae),
            r(al, ai[2].replace(/:$/, ""), "mct-ngoc", 400, 372, 80, 27),
            r(al, ":", "mct-ngoc", 485, 372, 10, 27));
          let an = k(i("div", "mk-ds"), { x: 495, y: 372, w: 375, h: 64 }),
            ao = k(i("div", "mct-trang"), { x: 0, y: 0, w: 346, h: 64 });
          ((ah = i("div", "mct-trang-noi")),
            (af = i("div", "mct-t mct-do-nhat")),
            Object.assign(af.style, {
              position: "relative",
              whiteSpace: "normal",
              paddingLeft: "4px",
            }),
            ah.append(af),
            ao.append(ah),
            an.append(ao),
            al.append(an),
            (ag = new A({ parent: an, viewport: ao, content: ah, x: 350, y: 0, height: 64 })));
        },
        ak = (al) => {
          if (!ac) return;
          let am = al[0];
          if (!am) ((ad.textContent = ""), (ae.textContent = ""), (af.textContent = ""));
          else {
            let an = new Date(am.at);
            ((ad.textContent =
              ai[0] +
              "\x20" +
              an.getFullYear() +
              "-" +
              (an.getMonth() + 1) +
              "-" +
              an.getDate() +
              "    20:00-21:00"),
              (ae.textContent = am.defend),
              (af.textContent = am.attack.join(",\x20")));
          }
          ag.update(ah.offsetHeight || 0);
        };
      return {
        open() {
          (ac || aj(), ak([]), ac.hien(), T.askList());
        },
        close: () => ac && ac.an(),
        set: ak,
      };
    })(),
    a9 = (() => {
      let ac = null,
        ad = null,
        ae = null,
        af = null,
        ag = null,
        ah = 0,
        ai = 1,
        aj = () => {
          ((ad.style.transform = "translateY(" + -ah * U + "px)"),
            (ae.textContent = ah + 1 + "/" + ai),
            (af.disabled = ah <= 0),
            (ag.disabled = ah >= ai - 1));
        },
        ak = () => {
          ac = K({
            ten: "qt",
            bg: "nho",
            x: 374,
            y: 35,
            w: 503,
            h: 643,
            tieuDe: w["攻城规则查询"],
            tb: { x: 492, y: 21, w: 268 },
            dong: { x: 826, y: 9 },
          });
          let al = ac.el;
          O(al, ht, 625, 82);
          let am = k(i("div", "mct-trang"), { x: 394, y: 129, w: 463, h: U });
          ((ad = i("div", "mct-trang-noi mct-t mct-mota")), (ad.style.whiteSpace = "normal"));
          for (let [an, ao] of gt) ad.append(i("div", an, ao));
          (am.append(ad),
            al.append(am),
            (af = i("button", "mct-mui mct-mui-trai")),
            (ag = i("button", "mct-mui mct-mui-phai")));
          for (let [ap, aq, ar] of [
            [af, 545, -1],
            [ag, 702.5, 1],
          ])
            ((ap.type = "button"),
              k(ap, { x: aq, y: 623, w: 17.5, h: 35 }),
              n(m(ap), 17.5, 35, { x: 30 }),
              ap.addEventListener("click", () => {
                ((ah = Math.max(0, Math.min(ai - 1, ah + ar))), aj());
              }),
              al.append(ap));
          (al.append(k(i("div", "mct-trang-o"), { x: 592.5, y: 625.5, w: 80, h: 30 })),
            (ae = r(al, "", "mct-so mct-ngoc mct-giua", 592.5, 629, 80, 22)));
        };
      return {
        open() {
          (ac || ak(),
            ac.hien(),
            E(ac.el),
            (ai = Math.max(1, Math.ceil((ad.offsetHeight || 0) / U))),
            (ah = Math.min(ah, ai - 1)),
            aj());
        },
        close: () => ac && ac.an(),
      };
    })(),
    aa = () => C(a2, s, t, { mode: "tick" });
  function ab() {
    a1 && (D(a2), a1.an());
  }
  (Object.assign(a0, {
    open() {
      if (a1 && a1.mo) {
        ab();
        return;
      }
      (a1 || a5(),
        (a3.textContent = ""),
        a4.forEach((ac) => {
          ac.textContent = "";
        }),
        a1.hien(),
        aa(),
        T.askLord());
    },
    close: ab,
    isOpen: () => !!(a1 && a1.mo),
    setLord(ac) {
      a1 &&
        ((a3.textContent = ac.guildName),
        a4.forEach((ad, ae) => {
          ad.textContent = ac.names[ae + 1] || w["无"];
        }));
    },
    refresh() {
      a1 && a1.mo && T.askLord();
    },
    closeAll() {
      (ab(), a6.close(), a7.close(), a8.close(), a9.close());
    },
  }),
    Object.assign(a0.revenue, a6),
    Object.assign(a0.submit, a7),
    Object.assign(a0.todo, a8),
    Object.assign(a0.help, a9));
}
export { ft as dung };
