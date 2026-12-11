import { b as d } from "./chunk-RJU2TUBK.js";
import { a as e, b as g } from "./chunk-W6CMKKEK.js";
import { A as i, F as j, G as m, H as n, K as o, R as q } from "./chunk-L26IDQ3S.js";
import "./chunk-EPVNXJQC.js";
import { a as r, b as t } from "./chunk-767BQWYX.js";
import "./chunk-LFML3SOD.js";
import "./chunk-RISS3N4M.js";
import "./chunk-SJH4PNTV.js";
import "./chunk-WKYB46DC.js";
import "./chunk-SSHGDYFI.js";
import "./chunk-RMEIXAO2.js";
import "./chunk-MJOOGOQ6.js";
import "./chunk-E7IVD3HZ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-Y6JUPMT3.js";
import "./chunk-QNHFWYD3.js";
import "./chunk-5KNA3AGO.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
function S(u) {
  let v = {};
  if ((u.bus.emit("bagpass:m-noi", v), !(!v.rename && !v.guildRename))) {
    u.addStyle("css/m/thuoc-tinh.css");
    for (let [z, A] of [
      [v.rename, "mnv-doi-ten"],
      [v.guildRename, "mnv-doi-ten-bang"],
    ])
      z && w(z, A);
  }
}
function w(z, A) {
  let B = (L) => String(L || "").replace(/[:：]\s*$/, ""),
    C = z.keepBox ? 86 : 0,
    D = i({
      tieuDe: z.titleText.textContent,
      x: 418,
      y: 164 - C / 2,
      w: 444,
      h: 371 + C,
      tieuDeW: 327,
      ten: A,
      onDong: () => z.close(),
    }),
    E = -C / 2;
  e(D.el, "doi-ten", 436, 207.75 + E, 408, 223.5);
  let F = g(
    D.el,
    z.note.textContent + (z.keepNote ? "\x0a" + z.keepNote.textContent : ""),
    "mnv-vang",
    458,
    214 + E,
    364,
    102,
  );
  ((F.style.whiteSpace = z.keepNote ? "pre-line" : "normal"),
    (F.style.textAlign = "justify"),
    g(D.el, B(t["当前名称："]), "mnv-ngoc", 490, 351.5 + E, 85, 27));
  let G = n({ x: 575, y: 350 + E, w: 215, h: 30, giua: !0, vao: D.el });
  (G.el.classList.add("mnv-ten-hien"),
    g(D.el, B(t["新名称："]), "mnv-ngoc", 490, 391.5 + E, 85, 27));
  let H = o({ x: 575, y: 390 + E, w: 215, h: 30, khe: { y: 36 }, vao: D.el });
  (H.el.classList.add("mnv-ten-o"),
    H.input.addEventListener("keydown", (L) => L.stopPropagation()));
  let I = z.keepBox
    ? m({ chu: r.tick, x: 470, y: 462 + E, khe: { y: 50 }, vao: D.el, onDoi: (L) => z.setKeep(L) })
    : null;
  (I && I.el.classList.add("mnv-giu-ten"),
    j({
      kieu: "to",
      chu: t["确定"],
      x: 435,
      y: 450 + C + E,
      vao: D.el,
      onBam: () => {
        if (H.giaTri === "") {
          q({ tieuDe: t["提示"], chu: t["新名称不可为空！"], huy: null });
          return;
        }
        ((z.input.value = H.giaTri), z.submit());
      },
    }),
    j({ kieu: "to", chu: t["取消"], x: 645, y: 450 + C + E, vao: D.el, onBam: () => z.close() }));
  let J = () => G.datChu(z.current.textContent || "");
  d(z, "setName", J);
  function K() {
    let L = z.visible;
    (z.root.classList.toggle("mnv-an", L),
      L && !D.mo
        ? (H.datGiaTri(z.input.value), I && I.datBat(z.keep), J(), D.hien())
        : !L && D.mo && ((z.input.value = H.giaTri), D.an()));
  }
  (new MutationObserver(K).observe(z.root, { attributes: !0, attributeFilter: ["class"] }), K());
}
export { S as dung };
