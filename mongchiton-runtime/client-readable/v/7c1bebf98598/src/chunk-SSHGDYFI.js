import { a as g } from "./chunk-5KNA3AGO.js";
import { a as h, e as i } from "./chunk-6FNWBOG3.js";
var d = 1,
  x = 2,
  m = 3,
  R = 4,
  b = 5,
  l = { 1: "red", 2: "blue", 3: "purple", 4: "yellow", 5: "green", 6: "orange" },
  c = 16,
  n = class {
    constructor(j, k, q, u = {}) {
      ((this.w = k),
        (this.percent = !!u.percent),
        (this.opts = u),
        (this.cur = 0),
        (this.max = 0),
        (this.root = g("div", "cp-cbar")),
        (this.root.style.width = k + "px"),
        (this.root.style.height = q + "px"),
        (this.fill = g("div", "cp-cbar-fill")),
        (this.num = g("div", "cp-cbar-num", "0/0")),
        (this.num.style.top = (q - c) / 2 - 1 + "px"),
        this.root.appendChild(this.fill),
        this.root.appendChild(this.num),
        (this.type = 0),
        this.setType(j));
    }
    ["setType"](j) {
      j !== this.type &&
        ((this.type = j), (this.fill.className = "cp-cbar-fill cp-cbar-" + (l[j] || "red")));
    }
    ["setValue"](j, k) {
      if (((this.cur = j), (this.max = k), this.percent)) {
        let q = Math.trunc((j / k) * 100);
        this.num.textContent = (Number.isFinite(q) ? q : 0) + "%";
      } else this.num.textContent = j + "/" + k;
      let o = !(j <= k && k !== 0) ? this.w : Math.max(0, (j / k) * this.w);
      this.fill.style.width = o + "px";
    }
    ["tipText"]() {
      if (!this.opts.tip) return null;
      let j =
        "<font color='" +
        h.WHITE +
        "\x27>" +
        this.opts.curTip +
        ":" +
        this.cur +
        "    " +
        this.opts.maxTip +
        ":" +
        this.max +
        "</font><br>";
      return i(j + this.opts.tip);
    }
  };
export { d as a, x as b, m as c, R as d, b as e, n as f };
