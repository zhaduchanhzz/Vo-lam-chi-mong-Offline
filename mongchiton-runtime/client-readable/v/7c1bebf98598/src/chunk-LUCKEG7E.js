import {
  Da as e,
  Ea as f,
  Fa as g,
  Ga as h,
  Oa as i,
  Pa as p,
  Qa as q,
  Ra as s,
  Sa as t,
  Xa as u,
  ea as E,
  fa as F,
  ga as H,
  ha as M,
  ia as O,
  ja as R,
  ka as T,
  pa as a0,
} from "./chunk-GUVND3HU.js";
import { a as a1 } from "./chunk-XG4P5EDJ.js";
import {
  a as a2,
  b as a3,
  d as a4,
  e as a5,
  f as a6,
  h as a7,
  i as a8,
  n as a9,
  o as aa,
  q as ab,
  r as ac,
  s as ad,
  t as ae,
  u as af,
  v as ag,
  x as ah,
  y as ai,
} from "./chunk-PTNL3QRW.js";
import { b as aj } from "./chunk-XMENDNK5.js";
import { a as ak, b as al } from "./chunk-465FAI4E.js";
import { a as am } from "./chunk-5WUPSKXB.js";
import { V as an } from "./chunk-MBGQJ7I7.js";
import { a as ao, b as ap, f as aq } from "./chunk-QNC2KIPX.js";
import { i as ar, v as as } from "./chunk-M2HFZX25.js";
import { x as au } from "./chunk-DUIZS5LM.js";
var Nt = 423,
  Z = 20,
  j = 63,
  Dt = [200612, 200613],
  S = class extends a1 {
    constructor(av, aw, ax) {
      (super(av, {
        className: "zq-dan-win " + ax.cls,
        title: ax.title,
        skin: "panel",
        onClose: () => this.closed(),
      }),
        (this.deps = aw),
        (this.kind = ax.kind),
        (this.afterClose = ax.onClose || null),
        (this.selected = 0),
        (this.data = null),
        (this.avatarSeq = 0),
        (this.avatarBox = { cx: 296, cy: ax.avatarCy, boxW: 148, boxH: 84 }));
      let ay = ak("div", "zq-dan");
      ((this.pane = ay),
        ay.appendChild(a9(ax.bg, 10, 22)),
        (this.avatar = ak("div", "zq-avatar")),
        ay.appendChild(this.avatar),
        (this.count = a8("zq-white", 50, 28)),
        (this.listView = a6(ak("div", "zq-dan-list"), 15, 50, 142, 112)),
        (this.listBody = ak("div", "zq-dan-list-body")),
        this.listView.appendChild(this.listBody),
        ay.append(this.count, this.listView),
        (this.scroll = new an({
          parent: ay,
          viewport: this.listView,
          content: this.listBody,
          x: 158,
          y: 50,
          height: 112,
        })),
        (this.gear = new p({ layout: i, items: aw.items })),
        ay.appendChild(a6(this.gear.root, 185, 45)),
        (this.dream = ak("div", "zq-dream")),
        (this.dreamFill = ak("div", "zq-dream-fill")),
        this.dream.appendChild(this.dreamFill),
        aw.tip.attach(this.dream, () => u(this.data)),
        ay.appendChild(this.dream),
        ay.append(a8("zq-blue50", 198, 152, a5("#名称")), a8("zq-blue50", 338, 152, a5("#等级"))),
        (this.rideName = a8("zq-white", 230, 152)),
        (this.rideName.style.width = "108px"),
        (this.level = a8("zq-white", 368, 152)),
        ay.append(this.rideName, this.level),
        this.body.appendChild(ay),
        this.setDream(1));
    }
    ["label"](av, aw, ax, ay) {
      let az = a8(av, aw, ax, ay);
      return (this.pane.appendChild(az), az);
    }
    ["closed"]() {
      (this.deps.tip.hide(), this.gear.hideTip(), this.afterClose && this.afterClose());
    }
    ["setDream"](av) {
      this.dreamFill.style.width = (66 * Math.min(Math.max(av, 0), 100)) / 100 + "px";
    }
    ["countText"](av) {
      return av;
    }
    ["defaultPick"](av) {
      return av.length > 0 ? av[0].id : 0;
    }
    ["show"]() {
      let av = !this.visible;
      (this.open(), av && ((this.selected = 0), this.added()));
    }
    ["added"]() {
      this.loadList();
    }
    ["loadList"]() {
      let { list: av, maxSlot: aw } = this.deps.mounts();
      (this.reset(), (this.count.textContent = this.countText(av.length + "/" + aw)));
      let ax = this.defaultPick(av);
      ((this.selected = 0),
        this.renderList(),
        this.scroll.update(av.length * Z),
        ax > 0 && this.pick(ax, !1));
    }
    ["renderList"]() {
      let { list: av, rideId: aw } = this.deps.mounts();
      this.listBody.textContent = "";
      for (let ax of av)
        this.listBody.appendChild(
          ah(ax, {
            riding: ax.id === aw,
            on: ax.id === this.selected,
            onClick: () => this.pick(ax.id, !0),
          }),
        );
      this.listBody.style.height = av.length * Z + "px";
    }
    ["pick"](av, aw) {
      (aw && this.reset(),
        (this.selected = av),
        (this.data = null),
        this.renderList(),
        this.deps.show(this.kind, av));
    }
    ["mountsChanged"]() {
      if (!this.visible) return;
      let { list: av, maxSlot: aw } = this.deps.mounts();
      if (
        ((this.count.textContent = this.countText(av.length + "/" + aw)),
        this.selected > 0 && !av.some((ax) => ax.id === this.selected))
      ) {
        this.loadList();
        return;
      }
      (this.renderList(), this.scroll.update(av.length * Z, !0));
    }
    ["reselect"](av) {
      let { list: aw } = this.deps.mounts();
      aw.some((ax) => ax.id === av) && ((this.selected = av), this.renderList());
    }
    ["reset"]() {
      (this.gear.set([]),
        (this.rideName.textContent = ""),
        (this.level.textContent = ""),
        (this.data = null));
    }
    ["onDan"](av) {
      if (!this.visible || av.kind !== this.kind || av.id !== this.selected) return !1;
      ((this.data = av),
        aj(this.rideName, av.name, { w: 103, h: 20 }),
        (this.level.textContent = String(av.grade)),
        this.gear.set(av.gear),
        this.setDream(av.dream));
      let aw = ++this.avatarSeq;
      return (
        t(this.avatar, null, this.avatarBox),
        q(av.avatar).then((ax) => {
          aw === this.avatarSeq && t(this.avatar, ax, this.avatarBox);
        }),
        !0
      );
    }
  },
  X = class extends a1 {
    constructor(av, aw, ax) {
      (super(av, {
        className: "zq-dan-win zq-skill-list-win",
        title: a5("#坐骑技能大全"),
        skin: "panel",
        onClose: () => aw.hide(),
      }),
        (this.tip = aw),
        (this.onPick = ax),
        (this.host = av),
        this.body.appendChild(a6(ak("div", "zq-box"), 10, 2, 402, 385)),
        (this.view = a6(ak("div", "zq-skill-list"), 13, 4, 400, 380)),
        (this.rows = ak("div", "zq-skill-list-body")),
        this.view.appendChild(this.rows),
        this.body.appendChild(this.view),
        (this.scroll = new an({
          parent: this.body,
          viewport: this.view,
          content: this.rows,
          x: 398,
          y: 4,
          height: 380,
        })));
    }
    ["showSkills"](av) {
      ((this.rows.textContent = ""),
        av.forEach((ax, ay) => {
          let az = a6(ak("div", "zq-skill-row"), 3, j * ay),
            aA = a6(ad(ax.id, this.tip), 15, 13),
            aB = "";
          ax.tuijian === 1
            ? (aB = "<font color='" + a2.GREEN + "'>【" + a5("#推荐骑乘坐骑学习") + "】</font>")
            : ax.tuijian === 2 &&
              (aB = "<font color='" + a2.YELLOW + "'>【" + a5("#推荐出战坐骑学习") + "】</font>");
          let aC = a5(ax.useway === 1 ? "#主动技能" : "#被动技能"),
            aD = a8(
              "zq-white zq-lead2",
              64,
              5,
              "<font color='" +
                a2.BLUE +
                "'>【" +
                ax.name +
                "】</font>【" +
                aC +
                "】" +
                aB +
                "<br>" +
                ax.desc,
              260,
            ),
            aE = a6(
              al("it-btn zq-abs", a5("#选择"), "", () => this.onPick(ax.id)),
              340,
              20,
            );
          (az.append(a9("slot", 13, 11), aA, aD, aE, a6(ak("div", "zq-line"), 0, 61, 380)),
            this.rows.appendChild(az));
        }),
        (this.rows.style.height = av.length * j + "px"),
        this.scroll.update(av.length * j));
      let aw =
        this.host && this.host.clientWidth > 0
          ? this.host.clientWidth
          : typeof window < "u"
            ? window.innerWidth
            : 0;
      ((this.root.style.left = Math.max(0, Math.round((aw - Nt) / 2)) + "px"),
        (this.root.style.top = "0px"),
        this.open());
    }
  },
  J = class extends S {
    constructor(av, aw) {
      (super(av, aw, {
        kind: E,
        cls: "zq-dan-skill",
        title: a5("#坐骑技能重置"),
        bg: "ride-skill-reset",
        avatarCy: 85,
        onClose: () => this.list.close(),
      }),
        (this.skill = 0),
        (this.newSkill = 0),
        (this.itemId = a0.Skill),
        (this.count.textContent = a5("#携带数量 0/0")),
        this.label("zq-orange", 20, 4, a5("RideSkillResetPanel#0")),
        this.label("zq-orange", 20, 176, a5("RideSkillResetPanel#1")),
        this.label("zq-orange", 20, 254, a5("RideSkillResetPanel#2")),
        this.label("zq-green", 20, 363, a5("RideSkillResetPanel#技能丹仅限【麒麟】以上坐骑使用")),
        (this.skills = a6(ak("div", "zq-skills"), 23, 205)),
        (this.newFace = a6(ak("div", "zq-skills"), 22, 280)),
        (this.desc = a8("zq-white zq-lead8", 78, 286, "", 323)),
        this.pane.append(
          this.skills,
          this.newFace,
          this.desc,
          a6(
            al("it-btn zq-abs", a5("RideSkillResetPanel#查阅"), "", () => this.lookUp()),
            21,
            322,
          ),
          a6(
            al("it-btn2 zq-abs", a5("RideSkillResetPanel#确定重置"), "", () => this.confirm()),
            324,
            359,
          ),
        ),
        (this.list = new X(av, aw.tip, (ax) => this.setNewSkill(ax))));
    }
    ["setItem"](av) {
      this.itemId = av;
    }
    ["itemName"]() {
      let av = this.deps.items(),
        aw = av ? av.def(this.itemId) : void 0;
      return aw ? aw.name : "";
    }
    ["reset"]() {
      (super.reset(), (this.skills.textContent = ""), (this.skill = 0), this.setNewSkill(0));
    }
    ["onDan"](av) {
      return super.onDan(av)
        ? (ae(
            this.skills,
            av.skills.map((aw) => {
              let ax = ad(aw, this.deps.tip);
              return (
                ax.classList.add("zq-skill-pick"),
                ax.addEventListener("click", () => this.selectSkill(aw, ax)),
                am(ax),
                ax
              );
            }),
            { cols: 8, dx: 49, dy: 40, rows: 1 },
          ),
          !0)
        : !1;
    }
    ["selectSkill"](av, aw) {
      this.skill = av;
      for (let ax of this.skills.children) ax.classList.toggle("is-on", ax === aw);
    }
    ["lookUp"]() {
      this.list.showSkills(ag().filter((av) => !Dt.includes(av.id)));
    }
    ["setNewSkill"](av) {
      let aw = av > 0 ? a4(av) : void 0;
      if (((this.newSkill = aw ? av : 0), (this.newFace.textContent = ""), !aw)) {
        this.desc.textContent = "";
        return;
      }
      (this.newFace.appendChild(ad(av, this.deps.tip)),
        a7(
          this.desc,
          "【" +
            aw.name +
            "】  【" +
            a5(aw.useway === 1 ? "#主动技能" : "#被动技能") +
            "】<br>" +
            aw.desc,
        ));
    }
    ["confirm"]() {
      let av = a4(this.skill),
        aw = a4(this.newSkill);
      if (!av || !aw || this.selected <= 0) return;
      let ax = this.selected,
        ay = a5("RideSkillResetPanel#KyNangDon", [
          this.rideName.textContent,
          av.name,
          aw.name,
          this.itemName(),
        ]);
      this.deps.dialogs.alert(ay, () => this.deps.resetSkill(ax, av.id, aw.id, this.itemId), {
        ok: a5("RideSkillResetPanel#确定重置"),
        cancel: a5("RideSkillResetPanel#我再想想"),
        lead: 6,
      });
    }
  },
  It = [
    [M, "RideQianNengDanPanel#进攻潜力", 213],
    [O, "RideQianNengDanPanel#防御潜力", 231],
    [T, "RideQianNengDanPanel#轻身潜力", 250],
    [R, "RideQianNengDanPanel#健体潜力", 268],
  ],
  Pt = { [M]: "#进攻", [O]: "#防御", [R]: "#健体", [T]: "#轻身" },
  tt = class extends S {
    constructor(av, aw) {
      (super(av, aw, {
        kind: F,
        cls: "zq-dan-pot",
        title: a5("#坐骑潜能丹"),
        bg: "ride-qianneng",
        avatarCy: 80,
      }),
        (this.type = M),
        (this.valueTotal = 0),
        (this.count.textContent = a5("RideQianNengDanPanel#0")),
        this.pane.append(a9("ride-value-title", 29, 194), a9("ride-value-title", 29, 311)),
        this.label("zq-orange", 20, 4, a5("RideQianNengDanPanel#1")),
        this.label("zq-orange", 20, 176, a5("RideQianNengDanPanel#2")),
        this.label("zq-orange", 20, 292, a5("RideQianNengDanPanel#3")),
        this.label("zq-green", 20, 363, a5("RideQianNengDanPanel#4")),
        (this.bars = {}),
        (this.radios = {}));
      for (let [ax, ay, az] of It) {
        let aA = new ai(a5(ay), () => this.check(ax));
        (this.pane.appendChild(a6(aA.root, 29, az)), (this.radios[ax] = aA));
        let aB = new aa(156, 5);
        (this.pane.appendChild(a6(aB.root, 108, az + 6 - (ax === T || ax === R ? 1 : 0))),
          (this.bars[ax] = aB));
      }
      ((this.preview = new aa(156, 5)),
        this.pane.appendChild(a6(this.preview.root, 108, 335)),
        (this.addTitle = this.label("zq-green", 48, 328, a5("RideQianNengDanPanel#攻击潜力"))),
        (this.total = a6(ak("div", "zq-total"), 122, 196)),
        (this.totalNext = a6(ak("div", "zq-total"), 122, 314)),
        this.pane.append(
          this.total,
          this.totalNext,
          a6(
            al("it-btn2 zq-abs", a5("RideQianNengDanPanel#增加潜能"), "", () => this.confirm()),
            328,
            360,
          ),
        ),
        this.setRadio(M));
    }
    ["countText"](av) {
      return a5("RideQianNengDanPanel#携带数量 ") + av;
    }
    ["setRadio"](av) {
      this.type = av;
      for (let [aw, ax] of Object.entries(this.radios)) ax.set(Number(aw) === av);
      this.addTitle.textContent = this.radios[av].text;
    }
    ["reset"]() {
      (super.reset(),
        this.radios && this.setRadio(M),
        this.avatarSeq++,
        t(this.avatar, null, this.avatarBox));
    }
    ["digits"](av, aw, ax) {
      av.textContent = "";
      let ay = (az) => {
        for (let aA of String(Math.max(0, Math.trunc(az))))
          av.appendChild(ak("span", "zq-digit zq-art-ride-value-" + aA));
      };
      (ay(aw),
        ax !== null &&
          (av.appendChild(ak("span", "zq-digit zq-digit-add zq-art-ride-value-add")), ay(ax)));
    }
    ["onDan"](av) {
      if (!super.onDan(av)) return !1;
      let aw = 0,
        ax = 0;
      for (let ay of [M, O, T, R]) {
        let az = av.pots[ay];
        (this.bars[ay].setValue(az.now, az.max, az.extra), (aw += az.now), (ax += az.extra));
      }
      return (
        (this.valueTotal = aw),
        this.digits(this.total, aw, ax !== 0 ? ax : null),
        this.digits(this.totalNext, aw, ax !== 0 ? ax : null),
        this.check(this.type),
        !0
      );
    }
    ["check"](av) {
      this.setRadio(av);
      let aw = this.data;
      if (!aw) return;
      let ax = aw.pots[av],
        ay = 0;
      for (let aA of Object.keys(aw.pots)) ay += aw.pots[aA].extra;
      let az = ax.add + ax.extra;
      (this.preview.setValue(ax.now, ax.max, az),
        az !== 0 && this.digits(this.totalNext, this.valueTotal, ax.add + ay));
    }
    ["confirm"]() {
      let av = this.data;
      if (this.selected <= 0 || !av) return;
      let aw = this.selected,
        ax = this.type,
        ay = av.pots[ax].add,
        az = this.deps.items(),
        aA = az ? az.def(a0.Pot) : void 0,
        { list: aB } = this.deps.mounts(),
        aC = aB.find((aE) => aE.id === aw),
        aD = a5("Mount_MainCharRideQiannengdanPanelMediator#您确认要将坐骑", [
          aC ? aC.name : av.name,
          a5(Pt[ax]),
          ay,
          ay,
          aA ? aA.name : "",
        ]);
      this.deps.dialogs.alert(aD, () => this.deps.potPill(aw, a0.Pot, ax));
    }
  },
  et = class extends S {
    constructor(av, aw) {
      (super(av, aw, {
        kind: H,
        cls: "zq-dan-dream",
        title: a5("#坐骑梦幻丹"),
        bg: "ride-menghuandan",
        avatarCy: 80,
      }),
        this.label("zq-orange", 20, 4, a5("#1.请选择您需要增加梦幻度的坐骑")),
        (this.twoTip = this.label("zq-white", 20, 176, "")),
        (this.threeTip = this.label("zq-white", 20, 270, "")),
        this.label("zq-green", 20, 348, a5("#坐骑梦幻丹仅限【狮子】以上坐骑使用")),
        this.label("zq-green", 20, 363, a5("#坐骑进阶后使用梦幻丹提升的梦幻度保留")),
        this.pane.appendChild(
          a6(
            al("it-btn2 zq-abs", a5("#增加梦幻度"), "", () => {
              this.selected > 0 && aw.dreamPill(this.selected);
            }),
            283,
            359,
          ),
        ));
    }
    ["countText"](av) {
      return a5("#携带数量") + "\x20" + av;
    }
    ["statLines"](av) {
      return (
        a5("#生命") +
        "+" +
        av[0] +
        "，" +
        a5("#内力") +
        "+" +
        av[1] +
        "，" +
        a5("#体力") +
        "+" +
        av[2] +
        "，" +
        a5("#攻击") +
        "+" +
        av[3] +
        "，" +
        a5("#防御") +
        "+" +
        av[4] +
        "<br>" +
        a5("#暴击") +
        "+" +
        av[5] +
        "，" +
        a5("#闪避") +
        "+" +
        av[6] +
        "，" +
        a5("#攻速") +
        "+" +
        av[7] +
        "，" +
        a5("#移速") +
        "+" +
        av[8]
      );
    }
    ["onDan"](av) {
      return super.onDan(av)
        ? (a7(
            this.twoTip,
            "<font color='" +
              a2.ORANGE +
              "\x27>" +
              a5("#2：当前选中坐骑：") +
              "<font color='" +
              a2.YELLOW +
              "\x27>" +
              av.name +
              "(" +
              av.grade +
              a5("#级") +
              ")</font>        " +
              a5("#梦幻度：") +
              "<font color='" +
              a2.YELLOW +
              "'> " +
              av.dream +
              "</font><br>" +
              a5("#当前梦幻度为您带来加成：") +
              "<br></font>" +
              this.statLines(av.dreamNow),
          ),
          a7(
            this.threeTip,
            "<font color='" +
              a2.ORANGE +
              "\x27>" +
              a5("#3：使用一颗梦幻丹后，将为您额外带来加成：") +
              "<br></font>" +
              this.statLines(av.dreamNext),
          ),
          !0)
        : !1;
    }
  },
  Ct = class {
    constructor(av, aw) {
      ((this.skill = new J(av, aw)),
        (this.pot = new tt(av, aw)),
        (this.dream = new et(av, aw)),
        (this.byKind = { [E]: this.skill, [F]: this.pot, [H]: this.dream }));
    }
    ["all"]() {
      return [this.skill, this.pot, this.dream];
    }
    ["openFor"](av) {
      return av === a0.Skill
        ? (this.skill.visible ? this.skill.raise() : (this.skill.setItem(av), this.skill.show()),
          !0)
        : av === a0.Pot
          ? (this.pot.visible && this.pot.close(), this.pot.show(), !0)
          : av === a0.Dream
            ? (this.dream.visible ? this.dream.raise() : this.dream.show(), !0)
            : !1;
    }
    ["onDan"](av) {
      let aw = this.byKind[av.kind];
      aw &&
        (aw.visible &&
          av.id !== aw.selected &&
          !aw.deps.mounts().list.some((ax) => ax.id === aw.selected) &&
          aw.reselect(av.id),
        aw.onDan(av));
    }
    ["onDone"](av, aw) {
      let ax = this.byKind[av];
      !ax ||
        !ax.visible ||
        (aw !== ax.selected && ax.reselect(aw), ax.selected > 0 && ax.deps.show(av, ax.selected));
    }
    ["mountsChanged"]() {
      for (let av of this.all()) av.mountsChanged();
    }
    ["closeAll"]() {
      for (let av of this.all()) av.visible && av.close();
    }
  },
  _t = 25,
  Bt = 34,
  w = class {
    constructor(av, aw) {
      if (
        ((this.shade = ak("div", "zq-shade hidden")),
        (this.root = ak("div", "zq-dialog zq-dialog-" + aw.kind + "\x20" + aw.cls)),
        (this.root.style.width = aw.w + "px"),
        (this.root.style.height = aw.h + "px"),
        (this.root.style.marginLeft = -Math.round(aw.w / 2) + "px"),
        (this.root.style.marginTop = -Math.round(aw.h / 2) + "px"),
        (this.onClose = null),
        aw.kind === "menu")
      )
        ((this.body = ak("div", "zq-dialog-body zq-dialog-menu-body")),
          this.root.appendChild(this.body));
      else {
        let ax = aw.kind === "second",
          ay = ak("div", ax ? "it-prompt-head it-skin" : "it-head it-skin");
        (ay.appendChild(ak("span", ax ? "it-prompt-title" : "it-title-text", aw.title || "")),
          ay.appendChild(al("it-close", "Đóng", "", () => this.close())),
          (this.body = ak("div", "zq-dialog-body it-skin")),
          (this.body.style.top = (ax ? _t : Bt) - 1 + "px"),
          this.root.append(ay, this.body));
      }
      (this.shade.appendChild(this.root), av.appendChild(this.shade));
    }
    ["open"]() {
      (this.shade.classList.remove("hidden"), ar(this.shade), as(this.root));
    }
    ["close"]() {
      if (this.shade.classList.contains("hidden")) return;
      this.shade.classList.add("hidden");
      let av = this.onClose;
      ((this.onClose = null), av && av());
    }
    get ["visible"]() {
      return !this.shade.classList.contains("hidden");
    }
  },
  Rt = class {
    constructor(av) {
      ((this.root = av), (this.made = {}), (this.alertBox = null));
    }
    ["closeAll"]() {
      this.alertBox && (this.alertBox.close(), (this.alertBox = null));
      for (let av of Object.values(this.made)) ((av.onClose = null), av.close());
    }
    ["alert"](av, aw, ax = {}) {
      this.alertBox && this.alertBox.close();
      let ay = ak("div", "zq-alert-rich" + (ax.lead ? " zq-lead" + ax.lead : ""));
      (a7(ay, av),
        (this.alertBox = aq({
          root: this.root,
          cls: "zq-alert",
          text: ay,
          buttons: [{ label: ax.ok || ao, run: aw }, { label: ax.cancel || ap }],
        })));
    }
    ["pickMount"](av, aw) {
      this.alertBox && this.alertBox.close();
      let ax = ak("div", "zq-alert-rich zq-pick");
      ax.append(ak("div", "zq-pick-head", "Chọn thú cưỡi nhận exp:"));
      for (let ay of av) {
        let az = ak("div", "zq-row zq-pick-row", ay.name + " (cấp " + ay.grade + ")");
        (az.addEventListener("click", () => {
          (this.alertBox && (this.alertBox.close(), (this.alertBox = null)), aw(ay.id));
        }),
          ax.appendChild(az));
      }
      this.alertBox = aq({ root: this.root, cls: "zq-alert", text: ax, buttons: [{ label: ap }] });
    }
    ["release"](av, aw) {
      let ax = this.made.release;
      (ax ||
        ((ax = new w(this.root, {
          cls: "zq-release",
          title: a5("#坐骑放生"),
          w: 254,
          h: 236,
          kind: "second",
        })),
        (ax.ask = a8("zq-white", 12, 8, "", 230)),
        (ax.warn = a8("zq-orange zq-lead3", 12, 35, a5("ReleaseRidePanel#放生后"), 230)),
        ax.body.append(a9("ride-release", 6, 2), ax.ask, ax.warn),
        (ax.ok = a6(
          al("it-btn2 zq-abs", a5("#确定"), "", () => {
            let ay = ax.run;
            (ax.close(), ay && ay());
          }),
          36,
          183,
        )),
        ax.body.append(
          ax.ok,
          a6(
            al("it-btn2 zq-abs", a5("#取消"), "", () => ax.close()),
            158,
            183,
          ),
        ),
        (this.made.release = ax)),
        (ax.run = av),
        a7(
          ax.ask,
          a5("#您希望将该坐骑放生吗？") + (aw ? "<br>" + aw.name + " - cấp " + aw.grade : ""),
        ),
        (ax.warn.style.top = aw ? "52px" : "35px"),
        ax.open());
    }
    ["skillStudy"](av, aw, ax) {
      let ay = this.made.study;
      (ay ||
        ((ay = new w(this.root, {
          cls: "zq-study",
          title: a5("RideSkillStudyPanel#学习坐骑技能"),
          w: 254,
          h: 210,
          kind: "second",
        })),
        (ay.face = new ab("zq-study-face", av)),
        a6(ay.face.root, 18, 42),
        ay.body.append(
          a9("ride-skill-study", 6, 33),
          a8("zq-white", 15, 15, a5("RideSkillStudyPanel#坐骑学习技能")),
          a8("zq-green", 60, 44, a5("RideSkillStudyPanel#确定坐骑学习技能")),
          a8("zq-orange zq-lead2", 10, 88, a5("RideSkillStudyPanel#坐骑技能学习面板注意1")),
          ay.face.root,
          a6(
            al("it-btn2 zq-abs", a5("#确定"), "", () => {
              let az = ay.run;
              (ay.close(), az && az());
            }),
            30,
            156,
          ),
          al("it-btn2 zq-abs zq-study-cancel", a5("#取消"), "", () => ay.close()),
        ),
        (this.made.study = ay)),
        ay.face.set(aw, 1, !1),
        (ay.run = ax),
        ay.open());
    }
    ["levelLess"](av, aw, ax) {
      let ay = this.made.levelLess;
      (ay ||
        ((ay = new w(this.root, {
          cls: "zq-levelless",
          title: a5("#等级不足"),
          w: 228,
          h: 160,
          kind: "second",
        })),
        (ay.name = a8("zq-white", 16, 10)),
        (ay.note = a8("", 16, 40, "", 200)),
        ay.body.append(
          a9("level-deficiency", 6, 2),
          ay.name,
          ay.note,
          a6(
            al("it-btn2 zq-abs", a5("#继续进阶"), "", () => {
              let az = ay.run;
              (ay.close(), az && az());
            }),
            30,
            105,
          ),
          al("it-btn2 zq-abs zq-levelless-cancel", a5("#取消"), "", () => ay.close()),
        ),
        (this.made.levelLess = ay)),
        (ay.name.textContent = a5("#成功进阶后的新坐骑：") + av),
        a7(
          ay.note,
          "<font color='" +
            a2.GREEN +
            "\x27>" +
            a5("UpgradeLevelLessPanel#坐骑进阶提醒", [aw, a2.GREEN]),
        ),
        (ay.run = ax),
        ay.open());
    }
    ["noCharm"](av) {
      let aw = this.made.noCharm;
      if (!aw) {
        ((aw = new w(this.root, { cls: "zq-nocharm", w: 0, h: 0, kind: "menu" })),
          (aw.root.style.width = ""),
          (aw.root.style.height = ""),
          (aw.root.style.marginLeft = ""),
          (aw.root.style.marginTop = ""));
        let ax = a8(
          "zq-lead6 zq-nocharm-text",
          5,
          15,
          "<font color='" +
            a2.YELLOW +
            "\x27>" +
            a5("#您的坐骑在炼骨进阶时将承受着极大的痛苦：") +
            "</font><br><font color='" +
            a2.RED +
            "\x27>" +
            a5("#如果您没有放入进阶符的话，坐骑的悟性，技能，品级均会重新生成。") +
            "</font><br><font color='" +
            a2.GREEN +
            "\x27>" +
            a5("#如果您放入了进阶符，则坐骑的悟性，技能，品级均保持不变进阶。") +
            "</font><br><br><font color='" +
            a2.RED +
            "\x27>" +
            a5("#您当前选择没有使用进阶符，您确认这样操作吗？") +
            "</font><br>",
        );
        aw.check = new ac("zq-nocharm-check", () => {});
        let ay = (aB) => {
            let aC = aw.run;
            ((aw.run = null), aw.close(), aC && aC(aB, aw.check.on));
          },
          az = ak("div", "zq-nocharm-buttons");
        az.append(
          al("it-btn2", a5("#确定"), "", () => ay(!0)),
          al("it-btn2 zq-dialog-close", a5("#取消"), "", () => ay(!1)),
        );
        let aA = ak("div", "zq-nocharm-checkrow");
        (aA.append(aw.check.root, ak("span", "zq-white", a5("#下次不弹出本提示"))),
          aw.body.append(ax, az, aA),
          (this.made.noCharm = aw));
      }
      (aw.check.set(!1), (aw.run = av), aw.open());
    }
    ["feedTip"](av) {
      let aw = this.made.feedTip;
      (aw ||
        ((aw = new w(this.root, {
          cls: "zq-feedtip",
          title: a5("#坐骑驯养"),
          w: 314,
          h: 285,
          kind: "panel-btn",
        })),
        aw.body.append(
          a8("zq-white", 20, 10, a5("RideFeedTipPanel#炼骨进阶提示")),
          a6(ak("div", "zq-line"), 10, 79, 295),
          a8("zq-green", 20, 89, a5("RideFeedTipPanel#祝福值提示")),
          a6(ak("div", "zq-line"), 10, 143, 295),
          a8("zq-red", 60, 153, a5("RideFeedTipPanel#特别公告1")),
          a9("ride-exclamation", 22, 170),
          a6(
            al("it-btn2 zq-abs", a5("#我明白了"), "", () => aw.close()),
            30,
            220,
          ),
          al("it-btn2 zq-abs zq-feedtip-go", a5("#继续进阶"), "", () => {
            let ax = aw.run;
            ((aw.run = null), aw.close(), ax && ax());
          }),
        ),
        (this.made.feedTip = aw)),
        (aw.run = av || null),
        aw.open());
    }
    ["godBone"](av) {
      let aw = this.made.godBone;
      (aw ||
        ((aw = new w(this.root, {
          cls: "zq-godbone",
          title: a5("#神奇炼骨丹"),
          w: 363,
          h: 411,
          kind: "panel",
        })),
        aw.body.append(
          a8(
            "zq-white zq-lead5",
            15,
            10,
            a5("ShenQiLianGuDanPanel#神奇炼骨丹活动说明1", [
              a2.GREEN,
              a2.RED,
              a2.YELLOW,
              a2.WHITE,
              a2.RED,
              a2.RED,
            ]),
          ),
          a6(ak("div", "zq-line"), 10, 205, 342),
          a9("ride-exclamation", 23, 252),
          a6(ak("div", "zq-line"), 10, 325, 342),
          a6(
            al("it-btn2 zq-abs", a5("#立即使用"), "", () => {
              let ax = aw.run;
              ((aw.run = null), aw.close(), ax && ax());
            }),
            50,
            335,
          ),
          al("it-btn2 zq-abs zq-godbone-later", a5("#稍后使用"), "", () => aw.close()),
        ),
        (this.made.godBone = aw)),
        (aw.run = av),
        aw.open());
    }
    ["shenQiZiZhi"](av) {
      let aw = this.made.shenQiZiZhi;
      (aw ||
        ((aw = new w(this.root, { cls: "zq-shenqizizhi", w: 365, h: 360, kind: "panel" })),
        aw.body.append(
          a8(
            "zq-white zq-lead5",
            15,
            10,
            a5("ShenQiZiZhiDan#神奇资质丹活动说明", [
              a2.GREEN,
              a2.RED,
              a2.YELLOW,
              a2.ORANGE,
              "#9933fa",
              a2.WHITE,
              a2.RED,
            ]),
          ),
          ...[48, 176, 207, 256].map((ax) => a6(ak("div", "zq-line"), 10, ax, 344)),
          a6(
            al("it-btn2 zq-abs", a5("#立即使用"), "", () => {
              let ax = aw.run;
              ((aw.run = null), aw.close(), ax && ax());
            }),
            50,
            290,
          ),
          al("it-btn2 zq-abs zq-shenqizizhi-later", a5("#稍后使用"), "", () => aw.close()),
        ),
        (this.made.shenQiZiZhi = aw)),
        (aw.run = av),
        aw.open());
    }
  },
  At = ["#青龙", "#白虎", "#朱雀", "#玄武"],
  Ot = ["#兑换青龙", "#兑换白虎", "#兑换朱雀", "#兑换玄武"],
  Ft = ["#青龙(圣兽)", "#白虎(圣兽)", "#朱雀(圣兽)", "#玄武(圣兽)"],
  Mt = 100,
  Ht = 8888,
  it = 36,
  Wt = 108;
function Gt(av) {
  return a5(Ft[av - 1]);
}
function Kt(av) {
  return au("/res/ui/sishenshou/" + av + ".png");
}
function Qt(av, aw) {
  return [0, 1, 2, 3].map((ax) => {
    let ay = av && av.items[ax];
    if (!ay || !(ay.item > 0)) return { item: 0, need: 0, have: 0, ok: !1 };
    let az = aw(ay.item);
    return { item: ay.item, need: ay.need, have: az, ok: az >= ay.need };
  });
}
function Vt(av) {
  let aw = av && av.items[0] ? av.items[0].need : Ht,
    ax = av ? av.dream : Mt;
  return a5("RideJiaohuanShenshouPanel#选择坐骑框内的，该坐骑的总梦幻度达到%，", [
    a5("#龙鳞圣兽（传说）"),
    ax,
    aw,
    a5("#圣兽"),
  ]);
}
var st = class {
    constructor(av) {
      ((this.deps = av),
        (this.mounts = []),
        (this.selected = 0),
        (this.info = null),
        (this.view = 1));
    }
    ["countOf"](av) {
      let aw = this.deps.items();
      return aw && aw.store ? aw.store.countOf(av) : 0;
    }
    ["slots"]() {
      return Qt(this.info && this.info.id === this.selected ? this.info : null, (av) =>
        this.countOf(av),
      );
    }
    ["setList"](av, aw) {
      ((this.mounts = av || []),
        aw &&
          (this.mounts.some((ax) => ax.id === this.selected)
            ? this.drawList()
            : this.select(this.mounts.length ? this.mounts[0].id : 0)));
    }
    ["select"](av) {
      ((this.selected = av),
        (this.info = null),
        this.drawList(),
        this.drawInfo(),
        av > 0 && this.deps.info(av));
    }
    ["setInfo"](av) {
      av && av.id === this.selected && ((this.info = av), this.drawInfo());
    }
    ["done"](av, aw) {
      aw && this.mounts.some((ax) => ax.id === av) && this.select(av);
    }
    ["show"](av) {
      av !== this.view && ((this.view = av), this.drawAvatar());
    }
    ["change"](av) {
      let aw = this.slots()[av - 1];
      this.selected > 0 && aw && aw.ok && this.deps.change(this.selected, av);
    }
    ["reset"]() {
      ((this.selected = 0), (this.info = null));
    }
    ["drawList"]() {}
    ["drawInfo"]() {}
    ["drawAvatar"]() {}
  },
  Et = class extends a1 {
    constructor(av, aw) {
      (super(av, {
        className: "zq-super-win",
        title: a5("#坐骑驯养"),
        skin: "panel",
        onClose: () => this.closed(),
      }),
        (this.deps = aw));
      let ax = new st(aw);
      ((ax.drawList = () => this.drawList()),
        (ax.drawInfo = () => this.drawInfo()),
        (ax.drawAvatar = () => this.drawAvatar()),
        (this.core = ax));
      let ay = ak("div", "zq-super");
      (ay.appendChild(a9("super-ui", 10, 2)),
        (this.pic = a6(ak("img", "zq-super-pic"), 160, 0, 206, 130)),
        (this.pic.alt = ""),
        (this.pic.draggable = !1),
        (this.name = a8("zq-orange zq-13 zq-super-name", 148, 5)),
        (this.list = a6(ak("div", "zq-list zq-super-list"), 11, 4, 105, Wt)),
        (this.listBody = ak("div", "zq-list-body zq-super-body")),
        this.list.appendChild(this.listBody),
        (this.guide = a8("zq-orange zq-super-guide", 14, 120, "", 118)),
        ay.append(this.pic, this.name, this.list, this.guide),
        (this.scroll = new an({
          parent: ay,
          viewport: this.list,
          content: this.listBody,
          x: 117,
          y: 3,
          height: 110,
        })));
      let az = a6(ak("div", "zq-super-c1"), 142, 129),
        aA = [10, 72, 130, 193],
        aB = [0, 61, 121, 182],
        aC = [12, 74, 135, 196];
      ((this.faces = []), (this.changes = []));
      for (let aD = 1; aD <= 4; aD++) {
        let aE = al("it-btn2 zq-abs zq-super-namebtn", a5(At[aD - 1]), "", () => ax.show(aD));
        ((aE.dataset.n = String(aD)),
          az.appendChild(a6(aE, aA[aD - 1], 6)),
          az.appendChild(a9("slot", 15 + aB[aD - 1], 33)));
        let aF = new ab("zq-super-face", aw.items);
        (a6(aF.root, 15 + aB[aD - 1] + 2, 35), az.appendChild(aF.root), this.faces.push(aF));
        let aG = al("it-btn zq-abs zq-super-change", a5(Ot[aD - 1]), "", () => ax.change(aD));
        ((aG.dataset.n = String(aD)),
          af(aG, !1),
          az.appendChild(a6(aG, aC[aD - 1], 75)),
          this.changes.push(aG));
      }
      (ay.appendChild(az), this.body.appendChild(ay), this.drawAvatar(), this.drawInfo());
    }
    ["toggle"](av) {
      if (this.visible) {
        this.close();
        return;
      }
      (this.open(), this.deps.sound && this.deps.sound(!0), this.core.setList(av, !0));
    }
    ["setList"](av) {
      this.core.setList(av, this.visible);
    }
    ["closed"]() {
      (this.core.reset(), this.deps.sound && this.deps.sound(!1));
    }
    ["drawList"]() {
      let av = this.core;
      this.listBody.textContent = "";
      for (let aw of av.mounts) {
        let ax = ak("div", "zq-row zq-super-row" + (aw.id === av.selected ? " is-on" : ""));
        ax.dataset.id = String(aw.id);
        let ay = a3[aw.quality] || a2.WHITE,
          az = aj(ak("span", "zq-super-rname"), aw.name, { w: 82, h: it - 4, line: it }),
          aA = ak("span", "zq-super-rlv", String(aw.grade));
        ((az.style.color = ay),
          (aA.style.color = ay),
          ax.append(az, aA),
          ax.addEventListener("click", () => av.select(aw.id)),
          this.listBody.appendChild(ax));
      }
      this.scroll.update(av.mounts.length * it, !0);
    }
    ["drawInfo"]() {
      (this.core.slots().forEach((av, aw) => {
        (this.faces[aw].set(av.item, av.have, !1), af(this.changes[aw], av.ok));
      }),
        a7(this.guide, Vt(this.core.info)));
    }
    ["drawAvatar"]() {
      let av = this.core.view;
      (a7(this.name, Gt(av)), (this.pic.src = Kt(av)));
    }
    ["refresh"]() {
      this.visible && this.drawInfo();
    }
  },
  N = 92,
  Tt = N * 3,
  $t = 40,
  Lt = { cx: 62, cy: 46, boxW: 124, boxH: 84 },
  Yt = 120,
  Ut = 60000,
  Zt = "Chưa có thú ảo hoá. Dùng vật phẩm Ảo Hoá Vạn Thánh Lộc để mở.";
function jt(av, aw = Date.now()) {
  if (!(av > 0)) return "Vĩnh viễn";
  let ax = av - aw;
  if (ax <= 0) return "Đã hết hạn";
  let ay = Math.floor(ax / 60000),
    az = Math.floor(ay / 60);
  return az >= 24
    ? "Còn " + Math.floor(az / 24) + " ngày " + (az % 24) + " giờ"
    : "Còn " + az + " giờ " + (ay % 60) + " phút";
}
function Xt(av) {
  return av > 0 ? a2.RED : a2.GREEN;
}
function Jt(av) {
  let aw = (ax) => {
    let ay = av && ax ? av.list.find((az) => az.id === ax) : null;
    return ay ? ay.name : "Hình thật";
  };
  return { ride: aw(av && av.ride), fight: aw(av && av.fight) };
}
function te(av) {
  return [
    "Tấn công +" + av.atk + ", Phòng thủ +" + av.def,
    "Né tránh +" + av.dodge + ", Bạo kích +" + av.crit,
  ];
}
var St = class extends a1 {
  constructor(av, aw) {
    (super(av, {
      className: "zq-aohoa-win",
      title: "Ảo hoá thú",
      skin: "panel",
      onClose: () => this.stop(),
    }),
      (this.deps = aw),
      (this.state = null),
      (this.anims = []),
      (this.frameTimer = 0),
      (this.tickTimer = 0));
    let ax = ak("div", "zq-aohoa");
    ((this.box = ax),
      (this.sum = a8("zq-aohoa-sum", 4, 2)),
      (this.hint = a8("zq-blue20", 4, 20, "Cưỡi thú hoặc cho thú xuất chiến rồi chọn ảo hoá.")),
      (this.list = a6(ak("div", "zq-aohoa-list"), 0, $t, 362, Tt)),
      (this.listBody = ak("div", "zq-aohoa-body")),
      this.list.appendChild(this.listBody),
      (this.empty = a8("zq-white zq-aohoa-empty hidden", 10, 60, Zt, 340)),
      ax.append(this.sum, this.hint, this.list, this.empty),
      (this.scroll = new an({
        parent: ax,
        viewport: this.list,
        content: this.listBody,
        x: 364,
        y: $t,
        height: Tt,
      })),
      this.body.appendChild(ax));
  }
  ["setState"](av) {
    ((this.state = av), this.visible && this.render(!0));
  }
  ["open"]() {
    let av = this.visible;
    (super.open(),
      av || (this.render(!1), (this.tickTimer = setInterval(() => this.render(!0), Ut))));
  }
  ["stop"]() {
    (clearInterval(this.frameTimer),
      clearInterval(this.tickTimer),
      (this.frameTimer = 0),
      (this.tickTimer = 0),
      this.deps.onClose && this.deps.onClose());
  }
  ["render"](av) {
    let aw = this.state,
      ax = aw ? aw.list : [];
    ((this.listBody.textContent = ""),
      (this.anims = []),
      this.empty.classList.toggle("hidden", ax.length > 0));
    let ay = Jt(aw);
    this.sum.textContent = "";
    for (let [aA, aB] of [
      ["Thú cưỡi: ", "zq-blue20"],
      [ay.ride, "zq-orange"],
      ["  ·  Thú chiến: ", "zq-blue20"],
      [ay.fight, "zq-orange"],
    ])
      this.sum.appendChild(ak("span", aB, aA));
    let az = Date.now();
    (ax.forEach((aC, aD) => this.listBody.appendChild(this.cell(aC, aD, aw, az))),
      (this.listBody.style.height = ax.length * N + "px"),
      this.scroll.update(ax.length * N, av),
      clearInterval(this.frameTimer),
      (this.frameTimer = ax.length ? setInterval(() => this.step(), Yt) : 0));
  }
  ["cell"](av, aw, ax, ay) {
    let az = a6(ak("div", "zq-aohoa-cell"), 0, aw * N, 362, N);
    az.dataset.id = String(av.id);
    let aA = a6(ak("div", "zq-aohoa-frame"), 4, 4, 124, 84),
      aB = ak("div", "zq-aohoa-pic");
    aA.appendChild(aB);
    let aC = { node: aB, frames: null, k: 0 };
    (this.anims.push(aC),
      s(av.avatar).then((aO) => {
        ((aC.frames = aO), t(aB, aO ? aO[0] : null, Lt));
      }));
    let aD = a8("zq-aohoa-name", 134, 4, "", 224);
    ((aD.textContent = av.name), (aD.style.color = a3[av.quality] || a2.WHITE));
    let [aE, aF] = te(av),
      aG = a8("zq-green zq-aohoa-stats", 134, 20, "", 224);
    aG.textContent = aE + "\x0a" + aF;
    let aH = a8("zq-aohoa-left", 134, 50, "", 106);
    ((aH.textContent = jt(av.end, ay)), (aH.style.color = Xt(av.end)));
    let aI = ax.ride === av.id,
      aJ = ax.fight === av.id,
      aK = a8("zq-yellow zq-aohoa-mark", 244, 50, "", 116);
    aK.textContent = aI ? "Đang khoác: thú cưỡi" : aJ ? "Đang khoác: thú chiến" : "";
    let aL = this.deps.send,
      aM = al("it-btn zq-abs zq-aohoa-btn", aI ? "Bỏ ảo hoá" : "Ảo hoá cho thú cưỡi", "", () =>
        aL(aI ? g : e, av.id),
      ),
      aN = al("it-btn zq-abs zq-aohoa-btn", aJ ? "Bỏ ảo hoá" : "Ảo hoá cho thú chiến", "", () =>
        aL(aJ ? h : f, av.id),
      );
    return (
      (aM.dataset.op = aI ? "off-ride" : "ride"),
      (aN.dataset.op = aJ ? "off-fight" : "fight"),
      this.deps.tip.attach(
        aM,
        () =>
          "<font color='" +
          a2.WHITE +
          "\x27>" +
          (aI
            ? "Trả thú cưỡi về hình thật"
            : "Thú đang cưỡi mang hình này, cộng chỉ số khi đang cưỡi") +
          "</font>",
      ),
      this.deps.tip.attach(
        aN,
        () =>
          "<font color='" +
          a2.WHITE +
          "\x27>" +
          (aJ
            ? "Trả thú chiến về hình thật"
            : "Thú đang xuất chiến mang hình này, cộng chỉ số khi đang xuất chiến") +
          "</font>",
      ),
      az.append(aA, aD, aG, aH, aK, a6(aM, 134, 68), a6(aN, 244, 68)),
      az
    );
  }
  ["step"]() {
    for (let av of this.anims)
      av.frames &&
        av.frames.length > 1 &&
        ((av.k = (av.k + 1) % av.frames.length), t(av.node, av.frames[av.k], Lt));
  }
};
export {
  Ct as a,
  Rt as b,
  At as c,
  Ot as d,
  Gt as e,
  Kt as f,
  Vt as g,
  st as h,
  Et as i,
  Zt as j,
  jt as k,
  Xt as l,
  Jt as m,
  St as n,
};
