import { A as d, C as e, G as f, L as g, p as i, q as j } from "./chunk-L26IDQ3S.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var b = 350;
function A(k) {
  let l = {};
  (k.bus.emit("audio:m", l), l.settings && l.dat && l.dat(B(k.addStyle, l.settings, l.on)));
}
function B(k, l, p) {
  k("css/m/am-luong.css");
  let q = d({
    tieuDe: "Âm Thanh",
    x: 340,
    y: 100,
    w: 600,
    h: 420,
    tieuDeW: 300,
    ten: "mal-am-luong",
    onDong: () => p.closed(),
  });
  e({ x: 350, y: 166, w: 580, h: 324, vao: q.el });
  let t = (H, I, J, K, M) => q.el.append(j(i("div", "mal-t " + M, H), { x: I, y: J, w: K })),
    u = (H, I, J, K, M, N) => {
      t(I, 385, H + 6, 180, "mal-nhan");
      let O = 0,
        P = g({
          x: 570,
          y: H,
          w: 90,
          min: 0,
          max: 100,
          buoc: 1,
          giaTri: K(),
          vao: q.el,
          onDoi: (Q) => {
            (M(Q / 100), G(), p.change(), clearTimeout(O), (O = setTimeout(N, b)));
          },
        });
      return (P.el.classList.add("mal-so-" + J), t("%", 770, H + 6, 40, "mal-nhan"), P);
    },
    v = u(
      186,
      "Nhạc nền",
      "music",
      () => Math.round(l.music * 100),
      (H) => {
        l.music = H;
      },
      () => {
        l.music > 0 && ((l.musicRestore = l.music), p.change());
      },
    ),
    z = u(
      246,
      "Tiếng động tác",
      "sfx",
      () => Math.round(l.sfx * 100),
      (H) => {
        l.sfx = H;
      },
      () => p.preview(),
    ),
    C = f({
      chu: "Tắt nhạc nền và âm thanh",
      x: 385,
      y: 316,
      khe: { y: 10 },
      vao: q.el,
      onDoi: (H) => {
        ((l.mute = H), G(), p.change());
      },
    });
  C.el.classList.add("mal-tat-tieng");
  let E = f({
    chu: "Tiếng tim đập khi sinh lực thấp",
    x: 385,
    y: 362,
    khe: { y: 10 },
    vao: q.el,
    onDoi: (H) => {
      ((l.heart = H), p.change());
    },
  });
  E.el.classList.add("mal-tim");
  let F = j(i("div", "mal-t mal-trang-thai hidden"), { x: 385, y: 420, w: 520 });
  q.el.append(F);
  function G() {
    (v.datGiaTri(Math.round(l.music * 100)),
      z.datGiaTri(Math.round(l.sfx * 100)),
      C.datBat(l.mute),
      q.el.classList.toggle("mal-dang-tat", !!l.mute),
      E.datBat(l.heart));
  }
  return (
    G(),
    {
      win: q,
      sync: G,
      toggle() {
        if (q.mo) {
          q.dong();
          return;
        }
        (G(), q.hien(), p.opened());
      },
      setStatus(H) {
        ((F.textContent = H), F.classList.toggle("hidden", !H));
      },
    }
  );
}
export { A as dung };
