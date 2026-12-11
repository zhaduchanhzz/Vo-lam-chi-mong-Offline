import { g as c, h as d } from "./chunk-RT7KKQA7.js";
import "./chunk-53P25WNB.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
function i(e) {
  let { bus: f } = e,
    g = d({
      key: "m-thu",
      order: 998,
      className: "ev-m-thu",
      label: "Thư",
      cross: !0,
      onClick() {
        (f.emit("ui:function", { name: "mail", key: "KeyH" }), f.emit("mail:open"));
      },
    }),
    h = d({
      key: "m-tro-chien",
      order: 999,
      className: "ev-m-tro-chien",
      label: "Trợ Chiến",
      cross: !0,
      onClick: () => c("trochien"),
    });
  (g.show(!0), h.show(!0));
  let j = (k) => {
    (g.dot(!!k && (k.unread > 0 || k.gifts > 0)),
      document.documentElement.classList.toggle("mkh-co-thu", !!k && k.unread > 0));
  };
  (f.on("mail:counts", j), j(e.game && e.game.mail && e.game.mail.counts()));
}
export { i as dung };
