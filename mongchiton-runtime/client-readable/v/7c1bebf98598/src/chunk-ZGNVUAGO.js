import { b as d } from "./chunk-JPJB2LUO.js";
var x = 1;
function g(e) {
  let f = { state: e.u8(), secs: e.i32(), from: e.u8(), to: e.u8() };
  return e.bad ? null : f;
}
var i = (e) => String(e).padStart(2, "0") + ":00",
  $ = (e) =>
    e >= 3600
      ? Math.floor(e / 3600) + " giờ " + Math.floor((e % 3600) / 60) + " phút"
      : Math.max(1, Math.ceil(e / 60)) + " phút";
function b(e, f) {
  return f <= 0
    ? ""
    : e.state === x
      ? "Giờ nhân đôi kinh nghiệm đang diễn ra (" +
        i(e.from) +
        " - " +
        i(e.to) +
        "), còn " +
        $(f) +
        "."
      : "Giờ nhân đôi kinh nghiệm bắt đầu lúc " + i(e.from) + ", còn " + $(f) + ".";
}
function M(j, k) {
  let { socket: o, bus: q } = j,
    r = null,
    v = 0,
    w = !1,
    y = "",
    z = 0,
    A = () => r.state + ":" + r.from,
    B = () => {
      if (!r) return;
      let D = b(r, Math.ceil((v - performance.now()) / 1000));
      D ? !w && y !== A() && k.hien(D) : ((r = null), k.an());
    },
    C = () => {
      (clearInterval(z), (z = r ? setInterval(B, 20000) : 0));
    };
  return (
    o.on(d.X2, (D) => {
      let E = g(D);
      E &&
        (k.an(), (r = E.state === 0 ? null : E), (v = performance.now() + E.secs * 1000), C(), B());
    }),
    q.on("daily:auto", (D) => {
      ((w = !!(D && D.busy)), w ? k.an() : B());
    }),
    q.on("net:state", (D) => {
      D && D.state === "closed" && ((r = null), C(), k.an());
    }),
    {
      tat: () => {
        (r && (y = A()), k.an());
      },
    }
  );
}
export { M as a };
