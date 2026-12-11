import { a as d, c as f, d as g } from "./chunk-ZXMTYWOV.js";
import {
  c as h,
  d as i,
  e as j,
  f as k,
  i as l,
  j as m,
  k as n,
  o,
  p,
  q,
} from "./chunk-YYDHWSAG.js";
import { b as r } from "./chunk-TTMNW7ZS.js";
import { a as s, b as u, c as v, d as w, f as x } from "./chunk-G7CSBPVZ.js";
import { a as y } from "./chunk-7PIQG7SR.js";
import { K as z } from "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import { i as A } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var M = (B) => String(B || "").replace(/^\s*\[[^\]]*\]\s*/, ""),
  fe = 6;
function be(B, C) {
  let D = s("i", "wt-pha" + (C ? " is-b" : ""));
  return (g[B] && ((D.style.backgroundImage = 'url("' + z(g[B]) + "\x22)"), (D.title = r(B))), D);
}
function ve() {
  let B = s("span", "wt-tip");
  B.tabIndex = 0;
  let C = s("span", "wt-pop");
  return (
    C.append(s("b", "", y.title), document.createTextNode(" — " + y.note3v3)),
    B.append(s("span", "wt-ic", "i"), C),
    B
  );
}
function Se(B, C, N) {
  B.addStyle("css/watch.css");
  let S = B.ui,
    { win: a0, body: a1 } = x("panel-btn", "wt-list", y.title, () => a0.classList.add("hidden")),
    a2 = s("div", "ar-tabs wt-tabs"),
    a3 = u("ar-tab", y.tab3v3, () => N.tab(h)),
    a4 = u("ar-tab", y.tabHslk, () => N.tab(i));
  a2.append(a3, a4);
  let a5 = w(s("div", "wt-frame"), 10, 24),
    a6 = s("div", "wt-hd"),
    a7 = s("div", "wt-rows"),
    a8 = s("div", "wt-empty hidden"),
    a9 = s("div", "wt-empty-art");
  a9.innerHTML = d;
  let aa = s("div", "wt-empty-t"),
    ab = s("div", "wt-empty-s"),
    ac = s("div", "wt-empty-h", y.emptyHint);
  (a8.append(a9, aa, ab, ac), a5.append(a6, a7, a8));
  let ad = w(s("div", "wt-foot"), 12, 374),
    af = s("div", "wt-note");
  af.append(ve(), s("span", "wt-note-t", y.noteShort));
  let ag = s("span", "wt-count-list"),
    ah = u("ar-page-prev", "", () => as(ap - 1)),
    ai = s("span", "wt-page"),
    aj = u("ar-page-next", "", () => as(ap + 1));
  (ah.setAttribute("aria-label", y.prev), aj.setAttribute("aria-label", y.next));
  let ak = s("div", "wt-pager");
  ak.append(ah, ai, aj);
  let al = u("ar-btn wt-refresh", y.refresh, () => N.refresh()),
    am = s("span", "wt-clock"),
    an = s("span", "wt-ring"),
    ao = s("b", "");
  (am.append(an, document.createTextNode(y.autoIn + "\x20"), ao, document.createTextNode("\x20s")),
    ad.append(af, ag, ak, al, am),
    a1.append(a2, a5, ad),
    S.append(a0));
  let ap = 1,
    aq = [],
    ar = 0;
  function as(bk) {
    ((ap = bk), az());
  }
  let au = () => (C.list ? Math.floor((Date.now() - C.list.at) / 1000) : 0),
    av = (bk) => (bk.left >= 0 ? q(bk.left - au()) : "—");
  function aw() {
    let bk = Math.max(0, C.refreshAt - Date.now());
    ((ao.textContent = String(Math.ceil(bk / 1000))), (an.innerHTML = f(bk / C.refreshMs)));
    for (let bl of aq) bl.left.textContent = av(bl.row);
    !a8.classList.contains("hidden") &&
      C.list &&
      (ab.textContent = m(C.listKind === h ? y.tab3v3 : y.tabHslk, C.list.sched, au()));
  }
  function ax(bk, bl) {
    return s("div", bk, bl);
  }
  function ay(bk, bl, bm, bn) {
    let bo = l(bk, bl),
      bp = s("div", "wt-c wt-team" + (bn ? " is-b" : "")),
      bq = s("div", "wt-t");
    return (
      bq.append(s("b", bn ? "wt-blue" : "ar-yellow", M(bo.name))),
      bo.mates > 0 && bq.append(s("small", "", y.mates(bo.mates))),
      bp.append(be(bm, bn), bq),
      bp
    );
  }
  function az() {
    let bk = C.listKind,
      bl = bk === h;
    (a3.classList.toggle("is-active", bl),
      a4.classList.toggle("is-active", !bl),
      a5.classList.toggle("is-hs", !bl),
      a6.replaceChildren(
        ...(bl
          ? [y.colNo, y.colYellow, y.colScore, y.colBlue, y.colLeft, y.colViewers, ""]
          : [y.colNo, y.colLine, y.colFighters, y.colSword, y.colLeft, y.colViewers, ""]
        ).map((bo) => ax("wt-c", bo)),
      ));
    let bm = C.list ? C.list.rows : [],
      bn = n(bm, ap, fe);
    if (
      ((ap = bn.page),
      (ai.textContent = bn.page + " / " + bn.pages),
      v(ah, bn.page > 1),
      v(aj, bn.page < bn.pages),
      (ag.textContent = bm.length > 0 ? y.count(bm.length) : ""),
      (aq = []),
      a8.classList.toggle("hidden", bm.length > 0),
      bm.length === 0)
    ) {
      (a7.replaceChildren(),
        (aa.textContent = C.list ? y.empty : y.loading),
        (ab.textContent = ""),
        ac.classList.toggle("hidden", !C.list),
        aw());
      return;
    }
    (a7.replaceChildren(
      ...bn.rows.map((bo, bp) => {
        let bq = bo.cap > 0 && bo.viewers >= bo.cap,
          br = u(bq ? "ar-btn wt-go is-full" : "ar-btn wt-go", bq ? y.full : y.watch, () =>
            N.go(bk, bo.id),
          );
        v(br, !bq);
        let bs = s("div", "wt-c wt-no");
        bs.append(s("b", "", String(bn.from + bp + 1)), s("span", "wt-live", y.live));
        let bu = s("div", "wt-c wt-kg"),
          bv = s("div", "wt-vien" + (bq ? " is-full" : "")),
          bw = s("i");
        ((bw.style.width = (bo.cap > 0 ? Math.min(100, (bo.viewers * 100) / bo.cap) : 0) + "%"),
          bv.append(bw),
          bu.append(s("span", bq ? "ar-red" : "", y.viewersOf(bo.viewers, bo.cap)), bv));
        let bx = ax("wt-c wt-left", av(bo));
        aq.push({ row: bo, left: bx });
        let by = s("div", "wt-dg" + (bp % 2 ? " is-alt" : "") + (bq ? " is-full" : ""));
        if (bl) {
          let [bz, bA] = o(bo.name),
            bB = s("div", "wt-c wt-score");
          (bB.append(
            s("span", "ar-yellow", String(bo.yellow)),
            document.createTextNode(" : "),
            s("span", "wt-blue", String(bo.blue)),
          ),
            by.append(
              bs,
              ay(bz, bo.nY, bo.partyY, !1),
              bB,
              ay(bA, bo.nB, bo.partyB, !0),
              bx,
              bu,
              s("div", "wt-c wt-act"),
            ));
        } else
          by.append(
            bs,
            ax("wt-c wt-line ar-yellow", bo.name),
            ax("wt-c wt-n", y.people(bo.fighters)),
            ax("wt-c wt-sword" + (bo.sword ? "" : " is-none"), bo.sword || y.noSword),
            bx,
            bu,
            s("div", "wt-c wt-act"),
          );
        return (by.lastChild.append(br), by);
      }),
    ),
      aw());
  }
  let aA = s("div", "wt-hud hidden"),
    aB = s("div", "wt-top"),
    aC = s("div", "wt-box wt-sb"),
    aD = s("div", "wt-sb-side"),
    aE = s("div", "wt-sb-mid"),
    aF = s("div", "wt-sb-side is-b"),
    aG = s("div", "wt-top1");
  (aE.append(s("div", "wt-live", y.live), aG), aC.append(aD, aE, aF));
  let aH = u("ar-btn wt-mine-btn wt-top2", "", () => aI.classList.toggle("hidden")),
    aI = s("div", "wt-box wt-mine-list wt-view-list hidden");
  aB.append(aC, aH, aI);
  let aJ = s("div", "wt-team-col wt-y"),
    aK = s("div", "wt-team-col wt-b"),
    aL = s("div", "wt-box wt-hs"),
    aM = s("div", "wt-hs-list"),
    aN = s("input", "wt-input wt-find");
  ((aN.placeholder = y.findHint), (aN.maxLength = 20));
  let aO = u("ar-btn wt-find-btn", y.find, () => {
    N.follow(0, aN.value) && (aN.value = "");
  });
  aN.addEventListener("keydown", (bk) => {
    (bk.stopPropagation(), bk.key === "Enter" && aO.click());
  });
  let aP = s("div", "wt-find-row");
  (aP.append(aN, aO), aL.append(s("div", "ar-label ar-orange wt-hs-title", y.players), aM, aP));
  let aQ = s("div", "wt-box wt-bar"),
    aR = s("div", "wt-who"),
    aS = s("div", "ar-label ar-blue20", y.watching),
    aT = s("span", "wt-who-name ar-yellow"),
    aU = s("span", "wt-who-sub"),
    aV = s("div", "wt-who-line");
  (aV.append(aT, aU), aR.append(aS, aV));
  let aW = u("ar-btn wt-step", "◀", () => N.follow(p(C.choices, C.follow, -1))),
    aX = u("ar-btn wt-step", "▶", () => N.follow(p(C.choices, C.follow, 1)));
  (aW.setAttribute("aria-label", y.prev),
    aX.setAttribute("aria-label", y.next),
    aQ.append(aW, aR, aX));
  let aY = u("ar-btn wt-leave", y.leave, () => N.leave()),
    aZ = s("div", "wt-box wt-chat"),
    b0 = s("div", "wt-chat-log"),
    b1 = s("input", "wt-input wt-say");
  ((b1.placeholder = y.chatHint), (b1.maxLength = 90));
  let b2 = u("ar-btn", y.chatSend, () => {
    (N.say(b1.value), (b1.value = ""));
  });
  b1.addEventListener("keydown", (bk) => {
    (bk.stopPropagation(), bk.key === "Enter" && b2.click());
  });
  let b3 = s("div", "wt-find-row wt-say-row");
  (b3.append(b1, b2), aZ.append(b0, b3));
  let b4 = u("ar-btn wt-chat-btn", y.chat, () => {
    (aZ.classList.toggle("is-open"), aZ.classList.contains("is-open") && b1.focus());
  });
  (aA.append(aB, aJ, aK, aL, aZ, b4, aQ, aY), S.append(aA));
  let b5 = x("second", "wt-end", y.title, null, { drag: !1 });
  b5.win.dataset.stack = "modal";
  let b6 = s("div", "ar-label ar-yellow wt-end-text"),
    b7 = s("div", "ar-label ar-blue20 wt-end-left"),
    b8 = u("ar-btn wt-end-btn", y.endBack, () => N.leave());
  (b5.body.append(b6, b7, b8), S.append(b5.win));
  let b9 = s("div", "wt-mine hidden"),
    ba = u("ar-btn wt-mine-btn", "", () => bb.classList.toggle("hidden")),
    bb = s("div", "wt-box wt-mine-list hidden");
  (b9.append(ba, bb), S.append(b9));
  function bc(bk) {
    let bl = C.ent(bk.id),
      bm = u("wt-mem" + (bk.id === C.follow ? " is-on" : ""), "", () => N.follow(bk.id)),
      bn = s("div", "wt-mem-name " + (bk.team === k ? "wt-blue" : "ar-yellow"), M(bk.name));
    bn.title = bk.name;
    let bo = s("div", "wt-hp");
    bm.classList.add(bk.team === k ? "is-b" : "is-y");
    let bp = s("i"),
      bq =
        bl && bl.maxHp > 0 ? Math.max(0, Math.min(100, Math.round((bl.hp * 100) / bl.maxHp))) : 0;
    ((bp.style.width = bq + "%"), bo.append(bp));
    let br = bd(bk.name),
      bs = s("div", "wt-mem-row");
    return (
      bs.append(bn),
      br && bs.append(s("div", "wt-mem-kd", y.kd(br.kills, br.deaths))),
      bm.append(bs, bo),
      bl && bl.dead && bm.classList.add("is-dead"),
      bm
    );
  }
  function bd(bk) {
    let bl = C.info;
    if (!bl) return null;
    let bm = (bn) => String(bn || "").replace(/\s+/g, "");
    for (let bn of [...bl.yellow.members, ...bl.blue.members])
      if (bm(bn.name) === bm(bk)) return bn;
    return null;
  }
  function bf() {
    let bk = C.kind === h,
      bl = C.choices.find((bq) => bq.id === C.follow),
      bm = C.choices.filter((bq) => bq.team === j),
      bn = C.choices.filter((bq) => bq.team !== j);
    aC.classList.toggle("is-hs", !bk);
    let bo = (bq, br, bs, bu, bv) => {
      let bw = s("div", "wt-sb-t");
      (bw.append(
        s("b", "wt-sb-name " + br, bs),
        s("small", "", bu.map((bx) => M(bx.name)).join(" · ")),
      ),
        bq.replaceChildren(s("b", "wt-sb-n " + br, bv), bw));
    };
    (bk
      ? ((aG.textContent = C.info ? q(C.info.remain) : ""),
        bo(aD, "ar-yellow", y.yellow, bm, C.info ? String(C.info.yellow.objective) : "–"),
        bo(aF, "wt-blue", y.blue, bn, C.info ? String(C.info.blue.objective) : "–"),
        aJ.replaceChildren(...bm.map(bc)),
        aK.replaceChildren(...bn.map(bc)))
      : ((aG.textContent = C.title),
        aD.replaceChildren(),
        aF.replaceChildren(),
        aM.replaceChildren(
          ...C.choices.map((bq) =>
            u("wt-hs-row" + (bq.id === C.follow ? " is-on" : ""), M(bq.name), () =>
              N.follow(bq.id),
            ),
          ),
        )),
      aJ.classList.toggle("hidden", !bk),
      aK.classList.toggle("hidden", !bk),
      aL.classList.toggle("hidden", bk),
      (aH.textContent = y.viewers(y.viewersOf(C.viewers.total, C.cap))),
      bj(aI, C.viewers),
      (aT.textContent = bl ? M(bl.name) : ""),
      (aU.textContent = bk && bl ? "·\x20" + (bl.team === j ? y.yellow : y.blue) : ""));
    let bp = C.choices.length < 2;
    (v(aW, !bp), v(aX, !bp));
  }
  function bg() {
    b0.replaceChildren(
      ...C.chat.map((bk) => {
        let bl = s("div", "wt-chat-line");
        return (
          bk.name && bl.append(s("span", "ar-yellow", bk.name + ":\x20")),
          bl.append(document.createTextNode(bk.text)),
          bl
        );
      }),
    );
  }
  function bh() {
    if (!C.end) {
      b5.win.classList.add("hidden");
      return;
    }
    ((b6.textContent = C.end.text),
      (b7.textContent = y.endAuto(C.end.left)),
      b5.win.classList.contains("hidden") && (b5.win.classList.remove("hidden"), A(b5.win)));
  }
  function bi() {
    let bk = C.mine;
    (b9.classList.toggle("hidden", !(bk.total > 0)),
      (ba.textContent = y.viewers(bk.total)),
      bj(bb, bk));
  }
  function bj(bk, bl) {
    let bm = bl.total + "|" + bl.names.join("|");
    if (bk.dataset.key === bm) return;
    bk.dataset.key = bm;
    let bn = bl.total - bl.names.length;
    bk.replaceChildren(
      s("div", "ar-label ar-orange", y.viewerList),
      ...bl.names.map((bo) => s("div", "wt-mine-name", bo)),
      ...(bn > 0 ? [s("div", "ar-label ar-blue20", y.viewerMore(bn))] : []),
    );
  }
  return {
    listOpen: () => !a0.classList.contains("hidden"),
    render(bk) {
      switch (bk) {
        case "list-open":
          ((ap = 1),
            a0.classList.remove("hidden"),
            A(a0),
            az(),
            window.clearInterval(ar),
            (ar = window.setInterval(() => {
              a0.classList.contains("hidden") ? window.clearInterval(ar) : aw();
            }, 1000)));
          break;
        case "list":
          az();
          break;
        case "start":
          (a0.classList.add("hidden"),
            aA.classList.remove("hidden"),
            aZ.classList.remove("is-open"),
            bf(),
            bg(),
            bh());
          break;
        case "chat":
          bg();
          break;
        case "end":
          bh();
          break;
        case "mine":
          bi();
          break;
        case "stop":
          (aA.classList.add("hidden"), bh());
          break;
        default:
          C.on && bf();
      }
    },
  };
}
export { fe as LIST_PAGE, Se as makeView };
