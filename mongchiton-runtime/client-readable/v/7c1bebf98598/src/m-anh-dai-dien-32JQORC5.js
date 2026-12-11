import { A as e, C as g, F as h, ba as i } from "./chunk-L26IDQ3S.js";
import { a as j } from "./chunk-6NZCS2TH.js";
import { a as m } from "./chunk-QNHFWYD3.js";
import "./chunk-5KNA3AGO.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import { c as n, d } from "./chunk-AW75MBJ3.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
function k(q) {
  let w = {};
  q.bus.emit("attr:m-noi", w);
  let y = w.picker;
  if (!y) return;
  (q.addStyle("css/m/kenh.css"), y.root.classList.add("mad-an"));
  let z = e({
    tieuDe: m["请选择头像"],
    w: 520,
    h: 330,
    tieuDeW: 300,
    ten: "mad-anh",
    onDong: () => y.close(),
  });
  g({ x: z.x + 20, y: z.y + 40, w: z.w - 40, h: 220, vao: z.el });
  let A = [],
    B = 0;
  for (let G = 0; G < 10; G++)
    A.push(
      i({
        x: z.x + 40 + (G % 5) * 90,
        y: z.y + 60 + Math.floor(G / 5) * 100,
        co: 80,
        khe: 10,
        vao: z.el,
        onBam: () => y.pick(B * 10 + G),
      }),
    );
  let C = -1,
    D = () => A.forEach((H, I) => H.datDo({ hinh: j(d(C, B * 10 + I)) })),
    E = h({
      chu: "1 / 2",
      kieu: "nho",
      x: z.x + z.w / 2 - 65,
      y: z.y + 272,
      vao: z.el,
      onBam: () => {
        ((B = 1 - B), E.datChu(B + 1 + " / " + n / 10), D());
      },
    }),
    F = () => {
      y.visible && !z.mo
        ? (y.sex !== C && ((C = y.sex), (B = 0), E.datChu("1 / 2"), D()), z.hien())
        : !y.visible && z.mo && z.an();
    };
  (new MutationObserver(F).observe(y.root, { attributes: !0, attributeFilter: ["class"] }), F());
}
export { k as dung };
