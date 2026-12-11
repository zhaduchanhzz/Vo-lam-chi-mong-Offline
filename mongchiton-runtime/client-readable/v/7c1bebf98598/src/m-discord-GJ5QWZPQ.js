import { P as d } from "./chunk-L26IDQ3S.js";
import "./chunk-MBGQJ7I7.js";
import { a as f, b as g, e as h } from "./chunk-FNXCZQBV.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
function m(j) {
  j.bus.on("discord:m", (k) => {
    k.doc.querySelector(".ev-discord-note")?.remove();
    let l = d({
      x: 420,
      y: 270,
      w: 470,
      chu: f,
      nut: {
        chu: g,
        onBam: () =>
          h(k.win, k.doc, k.link, () => l.el.querySelector(".mk-nut--nho").datChu("Đã sao chép")),
      },
    });
    ((l.noiDung.style.fontSize = "24px"),
      (l.noiDung.style.lineHeight = "32px"),
      l.el.classList.add("ev-discord-note"),
      (k.done = !0));
  });
}
export { m as dung };
