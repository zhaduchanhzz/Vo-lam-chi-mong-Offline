import { e } from "./chunk-HESLJQPC.js";
import { a as i } from "./chunk-XG4P5EDJ.js";
import { l as j } from "./chunk-LTSCT4IL.js";
import { a as l, c as m, j as n, k as o, l as p } from "./chunk-JDZN5XQZ.js";
import { a as q, b as r, d as s } from "./chunk-465FAI4E.js";
import { c as t, d as u } from "./chunk-7POM45SP.js";
var E = 2,
  P = [1, 2, 3, 4],
  _ = { 1: "Vũ khí", 3: "Trang sức", 4: "Thuốc", 5: "Tạp hóa" },
  B = 2,
  v = 105,
  A = 44,
  H = 800,
  k = class extends i {
    constructor(w, z, D, F) {
      (super(w, {
        className: "it-shop",
        title: "Giao dịch",
        skin: "panel-btn",
        onClose: () => this.afterClose(),
      }),
        (this.store = z),
        (this.actions = D),
        (this.ui = F),
        (this.party = 1),
        (this.list = []),
        (this.cells = []),
        (this.tabs = q("div", "it-tabs it-shop-tabs")),
        this.body.appendChild(this.tabs));
      let G = q("div", "it-shop-box it-skin");
      ((this.listBox = q("div", "it-shop-list")),
        G.appendChild(this.listBox),
        this.body.appendChild(G),
        this.body.appendChild(
          r("it-btn2 it-shop-buy", "Mua", "Bấm vào một món hàng để mua", () => F.setMode("buy")),
        ),
        this.body.appendChild(
          r("it-btn2 it-shop-sell", "Bán", "Bấm vào vật phẩm trong hành lý để bán", () =>
            F.setMode("sell"),
          ),
        ),
        F.repair &&
          this.body.appendChild(
            r("it-btn2 it-shop-repair", "Sửa", "Sửa trang bị đang mặc", () => F.repair()),
          ),
        this.root.addEventListener("dragover", (I) => {
          F.drag.from !== 0 && I.preventDefault();
        }),
        this.root.addEventListener("drop", (I) => {
          I.preventDefault();
          let J = F.drag.from;
          if (((F.drag.from = 0), J !== 0)) {
            if (j(J)) {
              F.notice("Hãy tháo trang bị xuống hành lý rồi mới bán");
              return;
            }
            F.sell(J);
          }
        }),
        z.onChange((I) => {
          I === "shop"
            ? this.onShop()
            : this.visible && (I === "self" || I === "defs") && this.render();
        }));
    }
    ["onShop"]() {
      if (!this.store.shop) {
        super.close();
        return;
      }
      ((this.party = this.store.sex === 1 ? 3 : 1), this.buildTabs(), this.open(), this.render());
    }
    ["afterClose"]() {
      (this.ui.tooltip.hide(), this.ui.setMode(""), this.store.closeShop());
    }
    ["buildTabs"]() {
      let w = this.store.shop;
      if ((s(this.tabs), !!w)) {
        if (w.shopType === E) {
          for (let z of P)
            this.tabs.appendChild(
              r("it-tab" + (z === this.party ? " is-down" : ""), m[z], "", () => {
                ((this.party = z), this.buildTabs(), this.render(), (this.listBox.scrollTop = 0));
              }),
            );
        } else
          _[w.shopType] && this.tabs.appendChild(r("it-tab is-down", _[w.shopType], "", () => {}));
      }
    }
    ["buildList"]() {
      let w = this.store,
        z = w.shop,
        D = [];
      if (!z) return D;
      for (let F of z.items) {
        let G = w.def(F.id);
        G && ((z.shopType === E && G.party !== this.party) || D.push(F));
      }
      return (
        D.sort((I, J) => {
          let K = w.def(I.id),
            N = w.def(J.id);
          return (
            K.limitGrade - N.limitGrade ||
            K.position - N.position ||
            K.party - N.party ||
            I.id - J.id
          );
        }),
        D
      );
    }
    ["makeCell"](w) {
      let z = o("it-sslot");
      z.slot = w;
      let D = q("div", "it-shop-cell");
      ((D.style.left = (w % B) * v + "px"),
        (D.style.top = Math.floor(w / B) * A + "px"),
        D.appendChild(q("div", "it-shop-slot")),
        D.appendChild(z.root));
      let F = q("span", "it-shop-name");
      (D.appendChild(F),
        D.appendChild(q("span", "it-shop-price-bg it-skin")),
        D.appendChild(q("span", "it-shop-coin")));
      let G = q("span", "it-shop-price");
      D.appendChild(G);
      let I = { ...z, cell: D, name: F, price: G };
      return (this.bindCell(I), this.listBox.appendChild(D), I);
    }
    ["render"]() {
      let w = this.store;
      for (this.list = this.buildList(); this.cells.length < this.list.length;)
        this.cells.push(this.makeCell(this.cells.length));
      for (let z = 0; z < this.cells.length; z++) {
        let D = this.cells[z],
          F = this.list[z],
          G = F ? w.def(F.id) : void 0;
        (D.cell.classList.toggle("hidden", !G),
          p(D, G, null, { unfit: !!G && this.actions.unfit(G) }),
          (D.root.draggable = !1),
          (D.name.textContent = G ? G.name : ""),
          (D.price.textContent = F ? String(F.price) : ""));
      }
    }
    ["buy"](w) {
      let z = this.store,
        D = z.def(w.id);
      if (!D) return;
      let F = (J) => J * w.price + e(J * w.price);
      if (z.copper < F(1)) {
        this.ui.notice("Bạn không đủ tiền đồng!");
        return;
      }
      let G = Math.min(Math.floor(z.copper / w.price), 9999);
      for (; G > 1 && F(G) > z.copper;) G--;
      let I = Math.max(1, z.freeSlots()) * D.stack;
      this.ui.prompt.trade({
        title: "Mua hàng",
        name: D.name,
        color: l[1],
        def: D,
        price: w.price,
        total: (J) => J * w.price,
        tax: (J) => e(J * w.price),
        max: Math.max(1, Math.min(G, I, 9999)),
        value: 1,
        onOk: (J) => z.buy(w.id, J),
      });
    }
    ["bindCell"](w) {
      let z = this.ui,
        D = () => this.list[w.slot],
        F = (K, N, Q) => {
          let R = this.store.shop,
            U = {
              slot: R ? R.items.indexOf(K) : -1,
              id: K.id,
              count: 1,
              quality: 1,
              dur: 0,
              innate: 0,
              stars: [],
              opts: [],
              typeTip: 0,
            };
          z.tooltip.show(
            K.id,
            () => {
              let V = this.store,
                W = V.def(K.id);
              return !W || !V.shop
                ? null
                : n(W, U, {
                    level: V.level,
                    sex: V.sex,
                    party: V.party,
                    desc: V.desc(K.id),
                    where: "bag",
                  });
            },
            N.clientX,
            N.clientY,
            { anchor: w.root, actions: Q, compare: z.compareFor ? z.compareFor(U) : null },
          );
        },
        G = () => {
          let K = D();
          K &&
            (z.tooltip.hide(),
            this.buy(K),
            this.store.bus &&
              typeof this.store.bus.emit == "function" &&
              this.store.bus.emit("shop:item", { id: K.id }));
        },
        I = null,
        J = -1000000000;
      (w.cell.addEventListener("pointerdown", (K) => {
        I =
          K.pointerType === "touch"
            ? { id: K.pointerId, x: K.clientX, y: K.clientY, t: K.timeStamp, long: !1 }
            : null;
      }),
        w.cell.addEventListener("pointermove", (K) => {
          I &&
            K.pointerId === I.id &&
            Math.hypot(K.clientX - I.x, K.clientY - I.y) > u &&
            (I = null);
        }),
        w.cell.addEventListener("pointercancel", () => {
          I = null;
        }),
        w.cell.addEventListener("pointerup", (K) => {
          let N = I;
          ((I = null),
            N &&
              K.pointerId === N.id &&
              !N.long &&
              K.timeStamp - N.t < t &&
              Math.hypot(K.clientX - N.x, K.clientY - N.y) <= u &&
              ((J = performance.now()), G()));
        }),
        w.cell.addEventListener("click", () => {
          performance.now() - J < H || G();
        }),
        w.cell.addEventListener("contextmenu", (K) => {
          if (K.pointerType !== "touch") return;
          (K.preventDefault(), I && (I.long = !0));
          let N = D();
          N && F(N, K, [{ label: "Mua", action: () => this.buy(N) }]);
        }),
        w.root.addEventListener("pointerenter", (K) => {
          let N = D();
          N && z.drag.from === 0 && K.pointerType !== "touch" && F(N, K, null);
        }),
        w.root.addEventListener("pointermove", (K) => z.tooltip.move(K.clientX, K.clientY)),
        w.root.addEventListener("pointerleave", () => z.tooltip.hide()));
    }
  };
export { E as a, P as b, _ as c, k as d };
