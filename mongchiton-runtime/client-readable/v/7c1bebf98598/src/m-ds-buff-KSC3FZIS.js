import { b as d } from "./chunk-HPGYQGJC.js";
import "./chunk-56EPH2IP.js";
import { A as e, C as f, ba as g, ea as h, p as i } from "./chunk-L26IDQ3S.js";
import { b as j, c as k, d as l, e as n, f as o } from "./chunk-FYVAJ226.js";
import "./chunk-RULH24N7.js";
import "./chunk-7CPKDRQF.js";
import "./chunk-3LTENEVM.js";
import "./chunk-BKTFZTJR.js";
import "./chunk-RDTCHREO.js";
import "./chunk-VQU7IAVJ.js";
import "./chunk-ORW3IGBX.js";
import "./chunk-MJOOGOQ6.js";
import "./chunk-JCWZ3BKM.js";
import "./chunk-QZCL2KT6.js";
import "./chunk-IBJSLRJ3.js";
import "./chunk-CUU4BHRS.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-RT7KKQA7.js";
import "./chunk-53P25WNB.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MVYY4DDK.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NP2TEURA.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var H = j["ItemTipData#剩余时间"];
function U(q) {
  q.addStyle("css/m/ds-buff.css");
  let s = e({ tieuDe: k, x: 260, y: 90, w: 760, h: 560, tieuDeW: 385, ten: "mdb" });
  f({ x: 280, y: 135, w: 720, h: 495, vao: s.el });
  let t = h({
      x: 290,
      y: 145,
      w: 700,
      h: 475,
      dongCao: 80,
      khe: 6,
      ds: [],
      vao: s.el,
      veDong(M, N, O) {
        (O.classList.add("mdb-dong"),
          (O.style.height = "auto"),
          (O.dataset.id = String(M.id)),
          g({ x: 10, y: 10, co: 60, hinh: M.icon > 0 ? o(M.icon) : "", vao: O }).el.classList.add(
            "mdb-o",
          ));
        let P = i("div", "mdb-chu");
        (M.rows.forEach((Q, V) => {
          let W = i("div", V === 0 ? "mdb-ten" : "mdb-dong-chu", Q.text);
          ((W.style.color = Q.color), P.append(W));
        }),
          O.append(P, i("div", "mdb-gio", M.gio)));
      },
    }),
    z = -1,
    B = -1,
    C = () => q.game.buffBar,
    F = () => performance.now(),
    G = (M, N) => (M.span > 0 && M.endAt > N ? d(M.endAt - N) : ""),
    I = () => (C() ? C().store.bar.filter((M) => (M.flags & 4) !== 0) : []);
  function J() {
    let M = C().store;
    ((z = M.selfRev), (B = M.textRev));
    let N = F(),
      O = I().map((Q) => {
        let V = M.texts.get(Q.id);
        V || M.ask(Q.id);
        let W = n(Q.id, l(Q, V, N, Date.now())).filter((X) => !X.text.startsWith(H));
        return { id: Q.id, icon: Q.icon || (V ? V.icon : 0), rows: W, b: Q, gio: G(Q, N) };
      });
    t.datDs(O, !0);
    let P = t.rows.length > 0 ? t.rows[0].parentNode : null;
    return (P && t.vs.update(P.offsetHeight, !0), O);
  }
  let K = [];
  (setInterval(() => {
    if (!s.mo || !C()) return;
    let M = C().store;
    if ((M.selfRev !== z || M.textRev !== B) && ((K = J()), K.length === 0)) {
      s.an();
      return;
    }
    let N = F();
    K.forEach((O, P) => {
      let Q = t.rows[P] && t.rows[P].querySelector(".mdb-gio"),
        V = G(O.b, N);
      Q && Q.textContent !== V && (Q.textContent = V);
    });
  }, 500),
    q.bus.on("buff:m-ds", () => {
      C() && (s.hien(), (K = J()), K.length === 0 && s.an());
    }));
}
export { U as dung };
