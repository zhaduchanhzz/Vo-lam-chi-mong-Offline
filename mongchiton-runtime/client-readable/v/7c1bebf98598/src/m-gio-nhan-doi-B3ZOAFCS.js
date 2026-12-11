import { P as c } from "./chunk-L26IDQ3S.js";
import { a as d } from "./chunk-ZGNVUAGO.js";
import "./chunk-JPJB2LUO.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
function r(e) {
  let f = null,
    g = null;
  g = d(e, {
    hien(h) {
      if (f) {
        f.noiDung.textContent = h;
        return;
      }
      let j = c({
        x: 340,
        y: 6,
        w: 600,
        chu: h,
        mau: "var(--mk-vang)",
        onDong: () => {
          f === j && ((f = null), g.tat());
        },
      });
      f = j;
    },
    an() {
      if (f) {
        let h = f;
        ((f = null), h.dong());
      }
    },
  });
}
export { r as dung };
