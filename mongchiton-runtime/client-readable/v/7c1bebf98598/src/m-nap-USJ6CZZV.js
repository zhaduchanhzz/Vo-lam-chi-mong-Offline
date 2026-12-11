import { A as e, F as j, p as k, q as m } from "./chunk-L26IDQ3S.js";
import { a as n, b as q, c as t, d as u, e as v, f, g as x } from "./chunk-PDHAXXNK.js";
import "./chunk-MBGQJ7I7.js";
import { e as z } from "./chunk-FNXCZQBV.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { A } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
function S(B) {
  B.addStyle("css/m/nap.css");
  let C = null;
  function D() {
    let E = e({ tieuDe: n, x: 210, y: 110, w: 860, h: 500, tieuDeW: 202 });
    return (
      E.el.classList.add("nap-m"),
      f.forEach((F, G) => {
        let H = 245 + G * 420,
          I = m(k("div", "mk-abs nap-m-the"), { x: H, y: 190, w: 370, h: 300 }),
          J = k("img", "nap-m-ico");
        ((J.src = A("img/brand/nap-the.webp")),
          (J.alt = ""),
          I.append(J, k("b", "nap-m-ten", F.name), k("span", "nap-m-host", F.host)),
          E.el.append(I),
          j({
            kieu: "nho-vang",
            chu: t,
            x: H + 20,
            y: 435,
            w: 150,
            vao: E.el,
            onBam: () => x(F.url),
          }));
        let K = j({
          kieu: "nho",
          chu: u,
          x: H + 190,
          y: 435,
          w: 160,
          vao: E.el,
          onBam: () => z(window, document, F.url, () => K.datChu(v), E.el),
        });
      }),
      E.el.append(m(k("p", "mk-abs nap-m-note", q), { x: 210, y: 506, w: 860, h: 40 })),
      E
    );
  }
  B.bus.on("nap:m", (E) => {
    ((C = C || D()), E.toggle && C.mo ? C.dong() : C.hien(), (E.done = !0));
  });
}
export { S as dung };
