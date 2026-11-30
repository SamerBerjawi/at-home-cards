import { bN as it, dk as rt, r as m, dl as lt, dm as ot, a_ as ct, dn as dt, dp as ut, b5 as R, dq as ft, b3 as mt, b4 as C, dr as Ie, ds as bt, dt as xt, aZ as gt, du as pt, bP as ht, bW as $, dv as yt, dw as vt, bS as oe, dx as kt, dy as $t, b$ as ce, c0 as jt, bV as U, bX as O, dz as Nt, dA as St, bY as Pe, dB as wt, dC as xe, dD as Ke, dE as Ct, dF as _t, bQ as It, dG as Pt, dH as Kt, j as s, c2 as G, c3 as Me, c4 as E, dI as Mt, dJ as Tt, dK as Et, dL as Lt, dM as At, dN as Dt, dO as Ot, dP as Rt, dQ as zt, dR as Ft, dS as Ht, dT as Vt, dU as Bt, dV as ge, dW as Wt, b as se, ah as Ut, dX as Gt, dY as qt, H as Xt, cC as Te, cK as F, cJ as Jt, bB as Qt, A as q, bA as Ee, b9 as X, bx as Yt, dZ as Le, d_ as J, J as Q, aE as Ae, y as Zt, a as k, bw as Y, c as j, cM as ne, d$ as ea, a5 as N, c9 as ta, K as De, t as Oe, e0 as aa, cr as sa, a3 as na, aG as Re, by as ia, cG as ra, N as la, cy as oa, cA as ca, cz as da, e1 as ua, bD as fa, cF as ze, dj as A, cm as ma, d1 as ba, b8 as te, bv as xa } from "./cards-uD8TN-5a.js";
import { u as ga } from "./useMinuteTick-BgP8ZpJm.js";
import { a as pa, u as ha, P as ya } from "./useSecurityActivity-DvKHmsBQ.js";
import { P as va } from "./PackageIcon-BI2ehaJ5.js";
import { C as ka } from "./chosenTiles-DLQ0siKj.js";
import { M as ie } from "./Megaphone01Icon-BrGdZ0iP.js";
import { C as $a } from "./Clock01Icon-C3kZ5xpy.js";
import { S as ja } from "./index-CIdYfrGy.js";
import { F as Na } from "./FullScreenIcon-DXhf76Cw.js";
import { S as P, L as Sa, A as D, R as wa } from "./Refresh01Icon-C62dr1gI.js";
const Ca = it({
  defaultVariants: {
    align: "center",
    variant: "primary"
  },
  slots: {
    base: "tabs",
    scrollNext: "tabs__list-container__scroll-next",
    scrollPrev: "tabs__list-container__scroll-prev",
    scroller: "tabs__list-container__scroller",
    separator: "tabs__separator",
    tab: "tabs__tab",
    tabIndicator: "tabs__indicator",
    tabList: "tabs__list",
    tabListContainer: "tabs__list-container",
    tabPanel: "tabs__panel"
  },
  variants: {
    align: {
      center: {},
      // No class as the base already centers tab content
      end: {
        base: "tabs--align-end"
      },
      start: {
        base: "tabs--align-start"
      }
    },
    variant: {
      primary: {},
      secondary: {
        base: "tabs--secondary"
      }
    }
  }
});
class pe {
  constructor(a) {
    this.keyMap = /* @__PURE__ */ new Map(), this.firstKey = null, this.lastKey = null, this.iterable = a;
    let t = (r) => {
      if (this.keyMap.set(r.key, r), r.childNodes && r.type === "section") for (let c of r.childNodes) t(c);
    };
    for (let r of a) t(r);
    let n = null, i = 0, l = 0;
    for (let [r, c] of this.keyMap)
      n ? (n.nextKey = r, c.prevKey = n.key) : (this.firstKey = r, c.prevKey = void 0), c.type === "item" && (c.index = i++), (c.type === "section" || c.type === "item") && l++, n = c, n.nextKey = void 0;
    this._size = l, this.lastKey = (n == null ? void 0 : n.key) ?? null;
  }
  *[Symbol.iterator]() {
    yield* this.iterable;
  }
  get size() {
    return this._size;
  }
  getKeys() {
    return this.keyMap.keys();
  }
  getKeyBefore(a) {
    let t = this.keyMap.get(a);
    return t ? t.prevKey ?? null : null;
  }
  getKeyAfter(a) {
    let t = this.keyMap.get(a);
    return t ? t.nextKey ?? null : null;
  }
  getFirstKey() {
    return this.firstKey;
  }
  getLastKey() {
    return this.lastKey;
  }
  getItem(a) {
    return this.keyMap.get(a) ?? null;
  }
  at(a) {
    const t = [
      ...this.getKeys()
    ];
    return this.getItem(t[a]);
  }
  getChildren(a) {
    let t = this.keyMap.get(a);
    return (t == null ? void 0 : t.childNodes) || [];
  }
}
function _a(e) {
  let { filter: a, layoutDelegate: t } = e, n = rt(e), i = m.useMemo(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [
    e.disabledKeys
  ]), l = m.useCallback((u) => a ? new pe(a(u)) : new pe(u), [
    a
  ]), r = m.useMemo(() => ({
    suppressTextValueWarning: e.suppressTextValueWarning
  }), [
    e.suppressTextValueWarning
  ]), c = lt(e, l, r), o = m.useMemo(() => new ot(c, n, {
    layoutDelegate: t
  }), [
    c,
    n,
    t
  ]);
  return Ia(c, o), {
    collection: c,
    disabledKeys: i,
    selectionManager: o
  };
}
function Ia(e, a) {
  const t = m.useRef(null);
  m.useEffect(() => {
    if (a.focusedKey != null && !e.getItem(a.focusedKey) && t.current) {
      let n = t.current.getKeyAfter(a.focusedKey), i = null;
      for (; n != null; ) {
        let l = e.getItem(n);
        if (l && l.type === "item" && !a.isDisabled(n)) {
          i = n;
          break;
        }
        n = t.current.getKeyAfter(n);
      }
      if (i == null)
        for (n = t.current.getKeyBefore(a.focusedKey); n != null; ) {
          let l = e.getItem(n);
          if (l && l.type === "item" && !a.isDisabled(n)) {
            i = n;
            break;
          }
          n = t.current.getKeyBefore(n);
        }
      a.setFocusedKey(i);
    }
    t.current = e;
  }, [
    e,
    a
  ]);
}
function Pa(e, a) {
  let t = a == null ? void 0 : a.isDisabled, [n, i] = m.useState(!1);
  return ct(() => {
    if (e != null && e.current && !t) {
      let l = () => {
        if (e.current) {
          let c = dt(e.current, {
            tabbable: !0
          });
          i(!!c.nextNode());
        }
      };
      l();
      let r = new MutationObserver(l);
      return r.observe(e.current, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeFilter: [
          "tabIndex",
          "disabled"
        ]
      }), () => {
        r.disconnect();
      };
    }
  }), t ? !1 : n;
}
const Fe = /* @__PURE__ */ new WeakMap();
function H(e, a, t) {
  return e ? (typeof a == "string" && (a = a.replace(/\s+/g, "")), `${Fe.get(e)}-${t}-${a}`) : "";
}
function Ka(e, a, t) {
  let { key: n, isDisabled: i, shouldSelectOnPressUp: l } = e, { selectionManager: r, selectedKey: c } = a, o = n === c, u = i || a.isDisabled || a.selectionManager.isDisabled(n), f = a.collection.getItem(n), { itemProps: g, isPressed: b } = ut({
    selectionManager: r,
    key: n,
    ref: t,
    isDisabled: u,
    // Link tabs should behave like native anchors (navigate on press up)
    // This avoids reopening beforeunload dialogs when browsers replay
    // queued pointer enter/leave events after cancellation.
    shouldSelectOnPressUp: l ?? (f == null ? void 0 : f.props.href) != null,
    linkBehavior: "selection"
  }), h = H(a, n, "tab"), d = H(a, n, "tabpanel"), { tabIndex: p } = g, x = R(f == null ? void 0 : f.props, {
    labelable: !0
  });
  delete x.id;
  let y = ft(f == null ? void 0 : f.props), { focusableProps: S } = mt({
    ...f == null ? void 0 : f.props,
    isDisabled: u
  }, t);
  return {
    tabProps: C(x, S, y, g, {
      id: h,
      "aria-selected": o,
      "aria-disabled": u || void 0,
      "aria-controls": o ? d : void 0,
      tabIndex: u ? void 0 : p,
      role: "tab"
    }),
    isSelected: o,
    isDisabled: u,
    isPressed: b
  };
}
function Ma(e, a, t) {
  let n = Pa(t) ? void 0 : 0;
  const i = H(a, e.id ?? (a == null ? void 0 : a.selectedKey), "tabpanel"), l = Ie({
    ...e,
    id: i,
    "aria-labelledby": H(a, a == null ? void 0 : a.selectedKey, "tab")
  });
  return {
    tabPanelProps: C(l, {
      tabIndex: n,
      role: "tabpanel",
      "aria-describedby": e["aria-describedby"],
      "aria-details": e["aria-details"]
    })
  };
}
class Ta {
  constructor(a, t, n, i = /* @__PURE__ */ new Set()) {
    this.collection = a, this.flipDirection = t === "rtl", this.disabledKeys = i, this.tabDirection = n === "horizontal";
  }
  getKeyLeftOf(a) {
    return this.flipDirection ? this.getNextKey(a) : this.getPreviousKey(a);
  }
  getKeyRightOf(a) {
    return this.flipDirection ? this.getPreviousKey(a) : this.getNextKey(a);
  }
  isDisabled(a) {
    var t, n;
    return this.disabledKeys.has(a) || !!((n = (t = this.collection.getItem(a)) == null ? void 0 : t.props) != null && n.isDisabled);
  }
  getFirstKey() {
    let a = this.collection.getFirstKey();
    return a != null && this.isDisabled(a) && (a = this.getNextKey(a)), a;
  }
  getLastKey() {
    let a = this.collection.getLastKey();
    return a != null && this.isDisabled(a) && (a = this.getPreviousKey(a)), a;
  }
  getKeyAbove(a) {
    return this.tabDirection ? null : this.getPreviousKey(a);
  }
  getKeyBelow(a) {
    return this.tabDirection ? null : this.getNextKey(a);
  }
  getNextKey(a) {
    let t = a;
    do
      t = this.collection.getKeyAfter(t), t == null && (t = this.collection.getFirstKey());
    while (t != null && this.isDisabled(t) && t !== a);
    return t;
  }
  getPreviousKey(a) {
    let t = a;
    do
      t = this.collection.getKeyBefore(t), t == null && (t = this.collection.getLastKey());
    while (t != null && this.isDisabled(t) && t !== a);
    return t;
  }
}
function Ea(e, a, t) {
  let { orientation: n = "horizontal", keyboardActivation: i = "automatic" } = e, { collection: l, selectionManager: r, disabledKeys: c } = a, { direction: o } = bt(), u = m.useMemo(() => new Ta(l, o, n, c), [
    l,
    c,
    n,
    o
  ]), { collectionProps: f } = xt({
    ref: t,
    selectionManager: r,
    keyboardDelegate: u,
    selectOnFocus: i === "automatic",
    disallowEmptySelection: !0,
    scrollRef: t,
    linkBehavior: "selection"
  }), g = gt();
  Fe.set(a, g);
  let b = Ie({
    ...e,
    id: g
  });
  return {
    tabListProps: {
      ...C(f, b),
      role: "tablist",
      "aria-orientation": n,
      tabIndex: void 0
    }
  };
}
function La(e) {
  let [a, t] = pt(e.selectedKey, e.defaultSelectedKey ?? null, e.onSelectionChange), n = m.useMemo(() => a != null ? [
    a
  ] : [], [
    a
  ]), { collection: i, disabledKeys: l, selectionManager: r } = _a({
    ...e,
    selectionMode: "single",
    disallowEmptySelection: !0,
    allowDuplicateSelectionEvents: !0,
    selectedKeys: n,
    onSelectionChange: (o) => {
      if (o === "all") return;
      let u = o.values().next().value ?? null;
      u === a && e.onSelectionChange && e.onSelectionChange(u), t(u);
    }
  }), c = a != null ? i.getItem(a) : null;
  return {
    collection: i,
    disabledKeys: l,
    selectionManager: r,
    selectedKey: a,
    setSelectedKey: t,
    selectedItem: c
  };
}
function Aa(e) {
  let a = La({
    ...e,
    onSelectionChange: e.onSelectionChange ? (r) => {
      var c;
      r != null && ((c = e.onSelectionChange) == null || c.call(e, r));
    } : void 0,
    suppressTextValueWarning: !0,
    defaultSelectedKey: e.defaultSelectedKey ?? he(e.collection, e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set()) ?? void 0
  }), { selectionManager: t, collection: n, selectedKey: i } = a, l = m.useRef(i);
  return m.useEffect(() => {
    let r = i;
    e.selectedKey == null && (t.isEmpty || r == null || !n.getItem(r)) && (r = he(n, a.disabledKeys), r != null && t.setSelectedKeys([
      r
    ])), (r != null && t.focusedKey == null || !t.isFocused && r !== l.current) && t.setFocusedKey(r), l.current = r;
  }), {
    ...a,
    isDisabled: e.isDisabled || !1
  };
}
function he(e, a) {
  var n, i, l, r;
  let t = null;
  if (e) {
    for (t = e.getFirstKey(); t != null && (a.has(t) || (i = (n = e.getItem(t)) == null ? void 0 : n.props) != null && i.isDisabled) && t !== e.getLastKey(); ) t = e.getKeyAfter(t);
    t != null && (a.has(t) || (r = (l = e.getItem(t)) == null ? void 0 : l.props) != null && r.isDisabled) && t === e.getLastKey() && (t = e.getFirstKey());
  }
  return t;
}
const Z = /* @__PURE__ */ m.createContext(null), _ = /* @__PURE__ */ m.createContext(null), Da = /* @__PURE__ */ m.forwardRef(function(a, t) {
  [a, t] = ht(a, t, Z);
  let { children: n, orientation: i = "horizontal" } = a;
  return n = m.useMemo(() => typeof n == "function" ? n({
    orientation: i,
    defaultChildren: null
  }) : n, [
    n,
    i
  ]), /* @__PURE__ */ $.createElement(yt, {
    content: n
  }, (l) => /* @__PURE__ */ $.createElement(Oa, {
    props: a,
    collection: l,
    tabsRef: t
  }));
});
function Oa({ props: e, tabsRef: a, collection: t }) {
  let { orientation: n = "horizontal" } = e, i = Aa({
    ...e,
    collection: t,
    children: void 0
  }), { focusProps: l, isFocused: r, isFocusVisible: c } = ce({
    within: !0
  }), o = m.useMemo(() => ({
    orientation: n,
    isFocusWithin: r,
    isFocusVisible: c
  }), [
    n,
    r,
    c
  ]), u = U({
    ...e,
    defaultClassName: "react-aria-Tabs",
    values: o
  }), f = R(e, {
    global: !0
  });
  return /* @__PURE__ */ $.createElement(O.div, {
    ...C(f, u, l),
    ref: a,
    slot: e.slot || void 0,
    "data-focused": r || void 0,
    "data-orientation": n,
    "data-focus-visible": c || void 0,
    "data-disabled": i.isDisabled || void 0
  }, /* @__PURE__ */ $.createElement(Pe, {
    values: [
      [
        Z,
        e
      ],
      [
        _,
        i
      ]
    ]
  }, u.children));
}
const ye = /* @__PURE__ */ m.forwardRef(function(a, t) {
  return m.useContext(_) ? /* @__PURE__ */ $.createElement(Ra, {
    props: a,
    forwardedRef: t
  }) : /* @__PURE__ */ $.createElement(St, a);
});
function Ra({ props: e, forwardedRef: a }) {
  let t = m.useContext(_), { CollectionRoot: n } = m.useContext(Ke), { orientation: i = "horizontal", keyboardActivation: l = "automatic" } = It(Z), r = oe(a), { tabListProps: c } = Ea({
    ...e,
    orientation: i,
    keyboardActivation: l
  }, t, r), o = U({
    ...e,
    children: null,
    defaultClassName: "react-aria-TabList",
    values: {
      orientation: i,
      state: t
    }
  }), u = R(e, {
    global: !0
  });
  return delete u.id, /* @__PURE__ */ $.createElement(O.div, {
    ...C(u, o, c),
    ref: r,
    "data-orientation": i || void 0
  }, /* @__PURE__ */ $.createElement(Pt, null, /* @__PURE__ */ $.createElement(n, {
    collection: t.collection,
    persistedKeys: Kt(t.selectionManager.focusedKey)
  })));
}
const fe = class fe extends _t {
};
fe.type = "item";
let re = fe;
const za = /* @__PURE__ */ $t(re, (e, a, t) => {
  let n = m.useContext(_), i = oe(a), { tabProps: l, isSelected: r, isDisabled: c, isPressed: o } = Ka({
    key: t.key,
    ...e
  }, n, i), { focusProps: u, isFocused: f, isFocusVisible: g } = ce(), { hoverProps: b, isHovered: h } = jt({
    isDisabled: c,
    onHoverStart: e.onHoverStart,
    onHoverEnd: e.onHoverEnd,
    onHoverChange: e.onHoverChange
  }), d = U({
    ...e,
    id: void 0,
    children: t.rendered,
    defaultClassName: "react-aria-Tab",
    values: {
      isSelected: r,
      isDisabled: c,
      isFocused: f,
      isFocusVisible: g,
      isPressed: o,
      isHovered: h
    }
  }), p = t.props.href ? O.a : O.div, x = R(e, {
    global: !0
  });
  return delete x.id, delete x.onClick, /* @__PURE__ */ $.createElement(p, {
    ...C(x, d, l, u, b),
    ref: i,
    "data-selected": r || void 0,
    "data-disabled": c || void 0,
    "data-focused": f || void 0,
    "data-focus-visible": g || void 0,
    "data-pressed": o || void 0,
    "data-hovered": h || void 0
  }, /* @__PURE__ */ $.createElement(Nt.Provider, {
    value: {
      isSelected: r
    }
  }, d.children));
}), Fa = /* @__PURE__ */ vt(function(a, t) {
  const n = m.useContext(_);
  let i = oe(t), l = n.selectedKey === a.id, [r, c] = m.useState(n.selectedKey != null ? l : null);
  r == null && n.selectedKey != null ? c(l) : !l && r && c(!1);
  let o = kt(i, l);
  return !l && !a.shouldForceMount && !o ? null : /* @__PURE__ */ $.createElement(Ha, {
    ...a,
    tabPanelRef: i,
    isInitiallySelected: r || !1,
    isExiting: o
  });
});
function Ha(e) {
  let a = m.useContext(_), { id: t, tabPanelRef: n, isInitiallySelected: i, isExiting: l, ...r } = e, { tabPanelProps: c } = Ma(e, a, n), { focusProps: o, isFocused: u, isFocusVisible: f } = ce(), g = a.selectedKey === e.id, b = wt(n) && !i, h = U({
    ...e,
    defaultClassName: "react-aria-TabPanel",
    values: {
      isFocused: u,
      isFocusVisible: f,
      // @ts-ignore - compatibility with React < 19
      isInert: xe(!g),
      isEntering: b,
      isExiting: l,
      state: a
    }
  }), d = R(r, {
    global: !0
  });
  delete d.id;
  let p = g ? C(d, c, o, h) : C(d, h);
  return /* @__PURE__ */ $.createElement(O.div, {
    ...p,
    ref: n,
    "data-focused": u || void 0,
    "data-focus-visible": f || void 0,
    // @ts-ignore
    inert: xe(!g || e.inert),
    "data-inert": g ? void 0 : "true",
    "data-entering": b || void 0,
    "data-exiting": l || void 0
  }, /* @__PURE__ */ $.createElement(Pe, {
    values: [
      [
        Z,
        null
      ],
      [
        _,
        null
      ]
    ]
  }, /* @__PURE__ */ $.createElement(Ke.Provider, {
    value: Ct
  }, h.children)));
}
const T = {
  blue: "\x1B[34m",
  green: "\x1B[32m",
  magenta: "\x1B[35m",
  red: "\x1B[31m",
  reset: "\x1B[0m",
  yellow: "\x1B[33m"
}, Va = {
  debug: T.magenta,
  error: T.red,
  info: T.blue,
  success: T.green,
  warn: T.yellow
}, Ba = {
  debug: "🔍",
  error: "❌",
  info: "ℹ️",
  success: "✅",
  warn: "⚠️"
};
class Wa {
  constructor(a = {}) {
    this.enabled = a.enabled ?? !0, this.prefix = a.prefix ?? "HeroUI";
  }
  formatMessage(a, t) {
    const n = Va[a], i = Ba[a];
    return `${n}[${this.prefix}]${T.reset} ${i}  ${t}`;
  }
  log(a, t, ...n) {
    if (!this.enabled) return;
    const i = this.formatMessage(a, t);
    switch (a) {
      case "error":
        console.error(i, ...n);
        break;
      case "warn":
        console.warn(i, ...n);
        break;
      default:
        console.log(i, ...n);
    }
  }
  info(a, ...t) {
    this.log("info", a, ...t);
  }
  success(a, ...t) {
    this.log("success", a, ...t);
  }
  warn(a, ...t) {
    this.log("warn", a, ...t);
  }
  error(a, ...t) {
    this.log("error", a, ...t);
  }
  debug(a, ...t) {
    this.log("debug", a, ...t);
  }
  divider(a = "=", t = 80) {
    this.enabled && console.log(a.repeat(t));
  }
  newline() {
    this.enabled && console.log();
  }
}
const Ua = new Wa({
  prefix: "HeroUI"
});
let ae;
var _e;
const Ga = typeof process < "u" && ((_e = process.env) == null ? void 0 : _e.NODE_ENV) !== "production", qa = (e) => {
  Ga && (ae ?? (ae = /* @__PURE__ */ new Set()), ae.has(e) && Ua.warn(`Duplicate collection slot "${e}". Use a unique, namespaced name (e.g. "tabs.listContainer", "menu.popover").`), ae.add(e));
  const a = `$$heroui.collection.${e}`, t = /* @__PURE__ */ m.createContext(void 0), n = (o, u) => m.Children.map(o, (f) => /* @__PURE__ */ m.isValidElement(f) ? /* @__PURE__ */ $.cloneElement(f, {
    [a]: u
  }) : f), i = (o) => {
    const {
      [a]: u,
      ...f
    } = o;
    return [u, f];
  }, l = (o) => {
    const [u, f] = i(o), g = m.useContext(t);
    return [u ?? g, f];
  }, r = ({
    children: o,
    ...u
  }) => /* @__PURE__ */ s.jsx(t.Provider, {
    value: u,
    children: n(o, u)
  });
  return r.displayName = `HeroUI.CollectionSlot(${e})`, {
    key: a,
    inject: n,
    consume: i,
    useSlot: l,
    Injector: r,
    withSlot: (o, u) => {
      const f = /* @__PURE__ */ m.forwardRef(function(b, h) {
        const [d, p] = l(b), {
          children: x,
          ...y
        } = p;
        if (!d)
          return /* @__PURE__ */ s.jsx(o, {
            ...y,
            ref: h,
            children: x
          });
        if (u)
          return u({
            ...y,
            children: x
          }, d, h);
        const {
          className: S,
          render: w,
          ...v
        } = d;
        return /* @__PURE__ */ s.jsx(o, {
          ...y,
          ref: h,
          children: w ? w({
            children: x,
            className: S,
            ...v
          }) : /* @__PURE__ */ s.jsx("div", {
            className: S,
            "data-slot": `${e}-container`,
            ...v,
            children: x
          })
        });
      });
      return f.displayName = `HeroUI.withCollectionSlot(${o.displayName || o.name || e})`, f;
    },
    Context: t
  };
}, L = /* @__PURE__ */ m.createContext({}), He = qa("tabs.listContainer"), le = ({
  align: e,
  children: a,
  className: t,
  orientation: n = "horizontal",
  variant: i,
  ...l
}) => {
  const [r, c] = $.useState(!1);
  $.useEffect(() => {
    const f = requestAnimationFrame(() => c(!0));
    return () => cancelAnimationFrame(f);
  }, []);
  const o = $.useMemo(() => Ca({
    align: e,
    variant: i
  }), [e, i]), u = $.useMemo(() => ({
    isIndicatorReady: r,
    orientation: n,
    slots: o
  }), [r, n, o]);
  return /* @__PURE__ */ s.jsx(L, {
    value: u,
    children: /* @__PURE__ */ s.jsx(Da, {
      ...l,
      className: G(t, o.base()),
      "data-slot": "tabs",
      orientation: n,
      children: a
    })
  });
};
le.displayName = "HeroUI.Tabs";
const Ve = ({
  children: e,
  className: a,
  render: t,
  ...n
}) => /* @__PURE__ */ s.jsx(He.Injector, {
  ...n,
  className: a,
  render: t,
  children: e
});
Ve.displayName = "HeroUI.Tabs.ListContainer";
const Be = ({
  children: e,
  className: a,
  ...t
}) => {
  const {
    orientation: n = "horizontal",
    slots: i
  } = m.use(L), l = m.useRef(null), r = n === "vertical", [c, o] = He.useSlot(t), u = G(a, i == null ? void 0 : i.tabList()), f = m.useCallback((d) => {
    const p = l.current;
    if (!p) return;
    const x = r ? p.clientHeight : p.clientWidth, y = r ? p.scrollHeight : p.scrollWidth, S = Math.max(0, y - x), w = !r && getComputedStyle(p).direction === "rtl", v = d * x * 0.8 * (w ? -1 : 1), me = r ? p.scrollTop : p.scrollLeft, be = Math.min(w ? 0 : S, Math.max(w ? -S : 0, me + v));
    be !== me && p.scrollTo({
      behavior: "smooth",
      [r ? "top" : "left"]: be
    });
  }, [r]);
  if (!c)
    return /* @__PURE__ */ s.jsx(ye, {
      ...o,
      className: u,
      "data-slot": "tabs-list",
      children: e
    });
  const {
    className: g,
    render: b,
    ...h
  } = c;
  return /* @__PURE__ */ s.jsx(ye, {
    ...o,
    className: u,
    "data-slot": "tabs-list",
    render: (d) => {
      const {
        children: p,
        className: x,
        ref: y,
        ...S
      } = d;
      return /* @__PURE__ */ s.jsxs(Me.div, {
        className: E(i == null ? void 0 : i.tabListContainer, g),
        "data-slot": "tabs-list-container",
        render: b,
        ...h,
        children: [/* @__PURE__ */ s.jsx(ja, {
          ref: l,
          hideScrollBar: !0,
          className: E(i == null ? void 0 : i.scroller),
          orientation: n,
          size: 64,
          children: /* @__PURE__ */ s.jsx("div", {
            ...S,
            ref: y,
            className: x,
            children: p
          })
        }), /* @__PURE__ */ s.jsx("button", {
          "aria-label": r ? "Scroll tabs up" : "Scroll tabs left",
          className: E(i == null ? void 0 : i.scrollPrev),
          tabIndex: -1,
          type: "button",
          onClick: () => f(-1),
          children: r ? /* @__PURE__ */ s.jsx(Tt, {}) : /* @__PURE__ */ s.jsx(Et, {})
        }), /* @__PURE__ */ s.jsx("button", {
          "aria-label": r ? "Scroll tabs down" : "Scroll tabs right",
          className: E(i == null ? void 0 : i.scrollNext),
          tabIndex: -1,
          type: "button",
          onClick: () => f(1),
          children: r ? /* @__PURE__ */ s.jsx(Lt, {}) : /* @__PURE__ */ s.jsx(At, {})
        })]
      });
    },
    children: e
  });
};
Be.displayName = "HeroUI.Tabs.List";
const We = ({
  children: e,
  className: a,
  ...t
}) => {
  const {
    slots: n
  } = m.use(L);
  return /* @__PURE__ */ s.jsx(za, {
    ...t,
    className: G(a, n == null ? void 0 : n.tab()),
    "data-slot": "tabs-tab",
    children: e
  });
};
We.displayName = "HeroUI.Tabs.Tab";
const Ue = ({
  className: e,
  ...a
}) => {
  const {
    isIndicatorReady: t = !1,
    slots: n
  } = m.use(L);
  return /* @__PURE__ */ s.jsx(Mt, {
    className: E(n == null ? void 0 : n.tabIndicator, e),
    "data-animation-ready": t,
    "data-slot": "tabs-indicator",
    ...a
  });
};
Ue.displayName = "HeroUI.Tabs.Indicator";
const Ge = ({
  children: e,
  className: a,
  ...t
}) => {
  const {
    slots: n
  } = m.use(L);
  return /* @__PURE__ */ s.jsx(Fa, {
    ...t,
    className: G(a, n == null ? void 0 : n.tabPanel()),
    "data-slot": "tabs-panel",
    children: e
  });
};
Ge.displayName = "HeroUI.Tabs.Panel";
const qe = ({
  className: e,
  ...a
}) => {
  const {
    slots: t
  } = m.use(L);
  return /* @__PURE__ */ s.jsx(Me.span, {
    "aria-hidden": "true",
    className: E(t == null ? void 0 : t.separator, e),
    "data-slot": "tabs-separator",
    ...a
  });
};
qe.displayName = "HeroUI.Tabs.Separator";
const K = Object.assign(le, {
  Root: le,
  ListContainer: Ve,
  List: Be,
  Tab: We,
  Indicator: Ue,
  Separator: qe,
  Panel: Ge
}), Xa = [
  ["path", { d: "M4.5 4.5L18 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], de = [
  ["path", { d: "M22 22L2 2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17 10C17.6296 10.7667 18 11.7054 18 12.7195C18 13.1635 17.929 13.593 17.7963 14", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M20 8C21.2508 9.22951 22 10.7952 22 12.5C22 13.9164 21.4829 15.2367 20.5906 16.348", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M14 14C14 17.1452 14 19.5313 13.074 19.9227C12.1481 20.3141 11.0583 19.2021 8.8787 16.9781C7.7499 15.8264 7.106 15.5713 5.5 15.5713C4.3879 15.5713 3.02749 15.7187 2.33706 14.6643C2 14.1496 2 13.4331 2 12C2 10.5669 2 9.85038 2.33706 9.33566C3.02749 8.28131 4.3879 8.42869 5.5 8.42869C6.60725 8.42869 7.3569 8.43869 7.96 7.96M14 9.5C14 6.3548 14.026 4.46866 13.1 4.0773C12.3292 3.75147 11.5323 4.46765 10 6", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], Ja = [
  { kind: "person", label: "Person", regex: /\b(person|human|face)\b|_person\b/i },
  { kind: "vehicle", label: "Vehicle", regex: /\b(vehicle|car|truck)\b|_vehicle\b|_car\b/i },
  { kind: "package", label: "Package", regex: /\b(package|parcel|delivery)\b|_package\b/i },
  { kind: "animal", label: "Animal", regex: /\b(animal|pet|dog|cat)\b|_animal\b|_pet\b/i }
], Qa = /\b(pet|dog|cat)\b|_pet\b/i, Ya = /_(hd_stream|sd_stream|main_stream|sub_stream|live_view|fluent|clear|high|low|main|sub)$/;
function Za(e) {
  return e.entity_id.replace(/^camera\./, "").toLowerCase().replace(Ya, "");
}
function es(e, a, t) {
  if (!!(e.device_id && a.device_id === e.device_id)) return !0;
  const i = a.entity_id.replace(/^binary_sensor\./, "").toLowerCase();
  return t.length >= 3 && i.startsWith(t);
}
function ts(e) {
  var n;
  const a = `${e.entity_id} ${e.name ?? ""} ${String(((n = e.attributes) == null ? void 0 : n.friendly_name) ?? "")}`, t = [];
  for (const i of Ja)
    if (i.regex.test(a)) {
      const l = i.kind === "animal" && Qa.test(a) ? "Pet" : i.label;
      t.push({ kind: i.kind, label: l });
    }
  return t;
}
function as(e, a) {
  const t = Za(e), n = /* @__PURE__ */ new Map();
  for (const i of a)
    if (!(i.state !== "on" || i.disabled_by) && es(e, i, t))
      for (const l of ts(i))
        n.has(l.kind) || n.set(l.kind, {
          kind: l.kind,
          label: l.label,
          entityId: i.entity_id
        });
  return [...n.values()];
}
function ss(e) {
  var h, d, p;
  const { alarm: a, hazards: t, openings: n, events: i, cameras: l, entityById: r } = e, c = a.state;
  if (c !== "triggered" && c !== "pending") return null;
  const o = a.attributes;
  let u = null, f = null;
  const g = o == null ? void 0 : o.open_sensors;
  if (Array.isArray(g) && g.length > 0) {
    const x = String(g[0]), y = r == null ? void 0 : r.get(x);
    u = (y == null ? void 0 : y.name) || ((h = y == null ? void 0 : y.attributes) == null ? void 0 : h.friendly_name) || x, f = (y == null ? void 0 : y.area_id) ?? null;
  } else if (t.length > 0) {
    const x = t[0];
    u = x.name || ((d = x.attributes) == null ? void 0 : d.friendly_name) || x.entity_id, f = x.area_id ?? null;
  } else if (n.length > 0) {
    const x = n[0];
    u = x.name || ((p = x.attributes) == null ? void 0 : p.friendly_name) || x.entity_id, f = x.area_id ?? null;
  } else {
    const x = i.find((y) => y.kind !== "alarm" && (y.tone === "danger" || y.tone === "warning"));
    if (x) {
      const y = r == null ? void 0 : r.get(x.entityId);
      u = x.text, f = (y == null ? void 0 : y.area_id) ?? null;
    } else typeof (o == null ? void 0 : o.changed_by) == "string" && o.changed_by && (u = o.changed_by);
  }
  const b = (f ? l.find((x) => x.area_id === f) : void 0) ?? l[0] ?? null;
  return !u && !b ? null : {
    summary: u ? c === "triggered" ? `Triggered by ${u}` : `Entry sensor: ${u}` : c === "triggered" ? "Alarm triggered" : "Entry delay active",
    areaId: f,
    cameraId: (b == null ? void 0 : b.entity_id) ?? null
  };
}
const V = [
  { id: "disarmed", label: "Off" },
  { id: "armed_home", label: "Home" },
  { id: "armed_night", label: "Night" },
  { id: "armed_away", label: "Away" }
], ns = 20, B = (e) => e.kind === "lock", is = (e) => e.kind === "cover", W = (e) => e.kind === "siren";
function z(e) {
  const a = [];
  e.alarm.state === "triggered" && a.push({ id: "alarm", tone: "danger", text: e.alarm.siren ? "Siren is sounding" : "Alarm triggered", area: "", fix: e.alarm.siren ? { label: "Silence", action: { type: "silence" } } : null });
  for (const t of e.devices)
    t.kind === "safety" && t.available && t.isOn && a.push({ id: t.entityId, tone: "danger", text: t.deviceClass === "moisture" ? `Water detected · ${t.name}` : `Smoke detected · ${t.name}`, area: t.area, fix: null });
  if (e.alarm.state !== "triggered")
    for (const t of e.devices)
      W(t) && t.available && t.isOn && a.push({ id: t.entityId, tone: "danger", text: `${t.name} is sounding`, area: t.area, fix: { label: "Silence", action: { type: "device", id: t.entityId, action: { type: "toggle" } } } });
  for (const t of e.devices)
    B(t) && t.state === "jammed" && a.push({ id: t.entityId, tone: "danger", text: `${t.name} is jammed`, area: t.area, fix: null });
  for (const t of e.devices)
    B(t) && t.available && (t.state === "unlocked" || t.state === "open") && a.push({ id: t.entityId, tone: "warning", text: `${t.name} is unlocked`, area: t.area, fix: { label: "Lock", action: { type: "device", id: t.entityId, action: { type: "lock", cmd: "lock" } } } });
  for (const t of e.devices)
    is(t) && t.available && t.isOn && a.push({ id: t.entityId, tone: "warning", text: `${t.name} is open`, area: t.area, fix: { label: "Close", action: { type: "device", id: t.entityId, action: { type: "cover", cmd: "close" } } } });
  for (const t of e.devices)
    t.kind === "opening" && t.available && t.isOn && a.push({ id: t.entityId, tone: "warning", text: `${t.name} is open`, area: t.area, fix: null });
  for (const t of [...e.devices, ...e.cameras])
    t.available || a.push({ id: `${t.entityId}:offline`, tone: "warning", text: `${t.name}${t.kind === "camera" ? " camera" : ""} is offline`, area: t.area, fix: null });
  for (const t of e.devices)
    t.available && "battery" in t && t.battery !== null && t.battery < ns && a.push({ id: `${t.entityId}:battery`, tone: "warning", text: `${t.name} battery at ${t.battery}%`, area: t.area, fix: null });
  return a;
}
const rs = {
  disarmed: "Alarm off",
  armed_home: "Armed home",
  armed_night: "Armed night",
  armed_away: "Armed away",
  arming: "Arming",
  pending: "Entry delay",
  triggered: "Alarm triggered"
};
function Xe(e, a = z(e)) {
  const t = e.people.filter((c) => c.home).length, n = t === 0 ? "Nobody home" : t === e.people.length && t > 1 ? "Everyone home" : `${t} home`, l = [e.alarm.entityId !== null ? rs[e.alarm.state] : null, e.people.length ? n : null].filter(Boolean).join(" · "), r = a.filter((c) => c.tone === "danger");
  return e.alarm.state === "triggered" ? { tone: "danger", title: "Alarm triggered", detail: [e.alarm.cause, e.alarm.siren ? "Siren on" : null, e.people.length ? n : null].filter(Boolean).join(" · ") } : r.length ? { tone: "danger", title: r.length === 1 ? r[0].text : `${r.length} alerts`, detail: l } : a.length === 1 ? { tone: "warning", title: a[0].text, detail: l } : a.length ? { tone: "warning", title: `${a.length} things need you`, detail: l } : { tone: "calm", title: e.alarm.state === "disarmed" ? "All locked and closed" : "Home is secure", detail: l };
}
const Je = (e) => e.devices.some((a) => B(a) && a.available && (a.state === "unlocked" || a.state === "open")), Qe = (e) => e !== "disarmed" && e !== "arming";
function ls(e, a) {
  return a === "armed_away" || a === "armed_night" || a === "disarmed" && Qe(e.alarm.state);
}
const os = (e, a) => a === "disarmed" ? Qe(e.alarm.state) && e.alarm.codeToDisarm : e.alarm.codeToArm, cs = /\b(outdoor|outside|garden|yard|drive|driveway|porch|front|back|entrance|gate|street|patio|door ?bell)\b/i, ve = (e) => {
  const a = typeof e == "string" ? Date.parse(e) : NaN;
  return Number.isFinite(a) ? a : null;
};
function ds(e) {
  return e === "armed_home" || e === "armed_night" || e === "armed_away" || e === "triggered" || e === "pending" ? e : e === "armed_vacation" || e === "armed_custom_bypass" ? "armed_away" : e === "arming" || e === "disarming" ? "arming" : "disarmed";
}
const us = {
  alarm: "alarm",
  siren: "alarm",
  lock: "lock",
  garage: "opening",
  door: "opening",
  window: "opening",
  motion: "motion",
  leak: "safety",
  smoke: "safety"
}, fs = { default: "calm", success: "calm", warning: "warning", danger: "danger" };
function ms(e) {
  return { id: e.id, at: e.when, kind: e.kind === "motion" && e.detection ? "camera" : us[e.kind], text: e.text, tone: fs[e.tone] };
}
function bs(e) {
  var h;
  const { now: a, alarm: t, batteries: n } = e, i = () => ({ room: "", now: a, siblings: [], picture: e.picture }), l = (d) => {
    var p;
    return ((p = d.area) == null ? void 0 : p.name) ?? "";
  }, r = (d) => ({ ...d, battery: n[d.entityId] ?? d.battery }), c = e.sirens.map((d) => {
    const p = { kind: "siren", entityId: d.entity_id, name: ke(d), available: d.state !== "unavailable", isOn: d.state === "on", lastChanged: ve(d.last_changed), battery: null };
    return { ...r(p), area: l(d) };
  }), o = e.garages.map((d) => ({ ...Dt(d, i()), deviceClass: "garage", area: l(d) })), u = [
    ...e.locks.map((d) => ({ ...r(Ot(d, i())), area: l(d) })),
    ...o,
    ...[...e.doorSensors, ...e.windowSensors].map((d) => ({ ...r(Rt(d, i())), area: l(d) })),
    ...[...e.smokeSensors, ...e.leakSensors].map((d) => ({ ...r(zt(d, i())), area: l(d) })),
    ...c,
    ...e.motionSensors.map((d) => ({ ...r(Ft(d, i())), area: l(d) }))
  ], f = e.cameras.map((d) => {
    var S;
    const p = Ht(d, i()), y = ((S = as(d, e.binarySensors)[0]) == null ? void 0 : S.kind) ?? null;
    return { ...p, lastMotion: y ? a : p.lastMotion, area: l(d), outdoor: cs.test(`${d.entity_id} ${p.name} ${l(d)}`), detection: y };
  }), g = t ? V.map((d) => d.id).filter((d) => Vt(t).some((p) => p.id === d)) : [], b = t ? ss({
    alarm: t,
    hazards: [...e.smokeSensors, ...e.leakSensors].filter((d) => d.state === "on"),
    openings: [...e.doorSensors, ...e.windowSensors].filter((d) => d.state === "on"),
    events: e.events,
    cameras: e.cameras
  }) : null;
  return {
    alarm: {
      entityId: t && t.state !== "unavailable" ? t.entity_id : null,
      state: t ? ds(t.state) : "disarmed",
      modes: g,
      changedBy: typeof ((h = t == null ? void 0 : t.attributes) == null ? void 0 : h.changed_by) == "string" && t.attributes.changed_by ? t.attributes.changed_by : null,
      changedAt: ve(t == null ? void 0 : t.last_changed) ?? a,
      cause: (b == null ? void 0 : b.summary) ?? null,
      siren: c.some((d) => d.available && d.isOn),
      codeToDisarm: t ? ge(t, "disarmed") : !1,
      codeToArm: t ? ge(t, "armed_away") : !1,
      codeNumeric: t ? Bt(t) : !0
    },
    people: e.people.map((d) => ({ name: ke(d), home: d.state === "home" })),
    cameras: f,
    devices: u,
    events: e.events.map(ms)
  };
}
function ke(e) {
  var n;
  const a = e.name && e.name !== e.entity_id ? e.name : typeof ((n = e.attributes) == null ? void 0 : n.friendly_name) == "string" ? e.attributes.friendly_name : null;
  if (a) return a;
  const t = e.entity_id.split(".").pop().replace(/_/g, " ");
  return t.charAt(0).toUpperCase() + t.slice(1);
}
const xs = { disarmed: "alarm_disarm", armed_home: "alarm_arm_home", armed_night: "alarm_arm_night", armed_away: "alarm_arm_away" };
function gs(e, a) {
  switch (a.type) {
    case "arm": {
      const t = e.alarm.entityId;
      return !t || !e.alarm.modes.includes(a.mode) ? [] : [{ domain: "alarm_control_panel", service: xs[a.mode], data: a.code ? { code: a.code } : {}, entityId: t }];
    }
    case "lockAll":
      return e.devices.filter((t) => B(t) && t.available && (t.state === "unlocked" || t.state === "open")).map((t) => ({ domain: "lock", service: "lock", data: {}, entityId: t.entityId, optimistic: { state: "locked" } }));
    case "silence":
      return e.devices.filter((t) => W(t) && t.available && t.isOn).map((t) => ({ domain: "siren", service: "turn_off", data: {}, entityId: t.entityId, optimistic: { state: "off" } }));
    case "device": {
      const t = e.devices.find((n) => n.entityId === a.id);
      return !t || !t.available ? [] : W(t) ? a.action.type === "toggle" ? [{ domain: "siren", service: t.isOn ? "turn_off" : "turn_on", data: {}, entityId: t.entityId, optimistic: { state: t.isOn ? "off" : "on" } }] : [] : Wt(t, a.action).calls;
    }
  }
}
const ps = [];
function hs() {
  const e = pa(), a = se((b) => b.domainGroups.binary_sensor ?? ps), t = se((b) => b.connectionStatus), n = ga(), i = m.useMemo(
    () => ({ locks: e.locks, garages: e.garages, sirens: e.sirens, doorSensors: e.doorSensors, windowSensors: e.windowSensors, motionSensors: e.motionSensors, leakSensors: e.leakSensors, smokeSensors: e.smokeSensors }),
    [e.locks, e.garages, e.sirens, e.doorSensors, e.windowSensors, e.motionSensors, e.leakSensors, e.smokeSensors]
  ), l = ha(i, e.alarms, e.people), r = m.useMemo(
    () => bs({
      now: Date.now(),
      alarm: e.activeAlarm,
      locks: e.locks,
      garages: e.garages,
      sirens: e.sirens,
      doorSensors: e.doorSensors,
      windowSensors: e.windowSensors,
      motionSensors: e.motionSensors,
      leakSensors: e.leakSensors,
      smokeSensors: e.smokeSensors,
      cameras: e.cameras,
      people: e.people,
      binarySensors: a,
      batteries: e.deviceBatteryByEntityId,
      events: l.events
    }),
    // `tick` refreshes the "2m ago" lines on an idle page.
    [e, i, a, l.events, n]
  ), c = m.useMemo(() => Object.fromEntries(e.cameras.map((b) => [b.entity_id, b])), [e.cameras]), { call: o, setOptimistic: u } = Ut(), f = m.useRef(r);
  f.current = r;
  const g = m.useCallback(
    (b) => {
      for (const h of gs(f.current, b))
        h.optimistic && u(h.entityId, h.optimistic.state, h.optimistic.attributes), o(h.domain, h.service, h.data, h.entityId);
    },
    [o, u]
  );
  return { home: r, act: g, camerasById: c, isLoading: e.isLoading, isEmpty: e.total === 0, offline: t === "disconnected" };
}
const I = { calm: Te, warning: Jt, danger: F }, ys = (e) => e === "calm" ? Qt : q, $e = { disarmed: Xa, armed_home: Xt, armed_night: qt, armed_away: Gt }, vs = {
  alarm: Ae,
  lock: Q,
  opening: J,
  motion: Le,
  camera: Yt,
  safety: X,
  person: Ee
}, ks = {
  alarm: "var(--accent)",
  lock: "hsl(168 62% 38%)",
  opening: "hsl(24 85% 54%)",
  motion: "hsl(205 85% 52%)",
  camera: "hsl(325 68% 56%)",
  safety: "hsl(4 82% 54%)",
  person: "hsl(145 52% 40%)"
}, $s = (e) => e.tone === "calm" ? ks[e.kind] : I[e.tone], Ye = {
  person: { icon: Ee, label: "Person" },
  vehicle: { icon: Zt, label: "Car" },
  package: { icon: va, label: "Package" },
  animal: { icon: ya, label: "Animal" }
}, je = (e) => ne(e), ue = (e, a = 10) => !!e.lastMotion && Date.now() - e.lastMotion < a * 6e4;
function js({ c: e, className: a, fill: t, radius: n = "rounded-2xl" }) {
  return /* @__PURE__ */ s.jsxs("div", { className: j("relative isolate overflow-hidden bg-black", n, t ? "h-full w-full" : "aspect-video w-full", a), children: [
    e.available ? /* @__PURE__ */ s.jsx("div", { "aria-hidden": !0, className: "absolute inset-0", style: { background: e.picture ?? void 0 } }) : /* @__PURE__ */ s.jsx("div", { className: "grid h-full w-full place-items-center bg-[color-mix(in_oklab,var(--foreground)_8%,var(--surface))] text-muted", children: /* @__PURE__ */ s.jsx(k, { icon: Y, size: 22 }) }),
    e.available && e.live ? /* @__PURE__ */ s.jsx("span", { "aria-label": "Live", className: "absolute right-2.5 top-2.5 size-2 rounded-full ring-2 ring-black/30", style: { background: ue(e, 2) ? F : Te } }) : null
  ] });
}
function Ns(e) {
  return e.available ? e.detection ? `${Ye[e.detection].label} · ${je(e.lastMotion).toLowerCase()}` : e.lastMotion ? `Motion ${je(e.lastMotion).toLowerCase()}` : "No motion" : "Offline";
}
const Ze = (e) => new Date(e).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), et = (e) => {
  var a;
  return ((a = V.find((t) => t.id === e)) == null ? void 0 : a.label) ?? e;
}, Ss = (e) => e === "disarmed" ? "Turn off" : `Arm ${et(e)}`;
function ws(e, a) {
  const [t, n] = m.useState(null), i = (r) => {
    os(e, r) ? n(r) : a({ type: "arm", mode: r });
  }, l = /* @__PURE__ */ s.jsx(
    ea,
    {
      isOpen: t !== null,
      actionLabel: t === "disarmed" ? "turn the alarm off" : `arm ${t ? et(t) : ""}`,
      numeric: e.alarm.codeNumeric,
      onCancel: () => n(null),
      onSubmit: (r) => {
        t && a({ type: "arm", mode: t, code: r }), n(null);
      }
    }
  );
  return { arm: i, sheet: l };
}
function Cs(e) {
  return `radial-gradient(120% 140% at 0% 0%, color-mix(in oklab, ${e} 30%, transparent), transparent 60%), radial-gradient(80% 120% at 100% 100%, color-mix(in oklab, var(--accent) 18%, transparent), transparent 70%), var(--surface)`;
}
function _s({ v: e, size: a = 64 }) {
  const t = I[e.tone];
  return /* @__PURE__ */ s.jsx("span", { className: "grid shrink-0 place-items-center shadow-[0_10px_30px_-10px_currentColor]", style: { width: a, height: a, borderRadius: Math.round(a * 0.34), background: t, color: t }, children: /* @__PURE__ */ s.jsx(k, { icon: ys(e.tone), size: Math.round(a * 0.47), className: "text-white" }) });
}
function Is({ v: e, width: a, className: t }) {
  return /* @__PURE__ */ s.jsxs("div", { className: j("min-w-0", t), children: [
    /* @__PURE__ */ s.jsx("h2", { className: j("font-light tracking-tight", a < 500 ? "text-[22px] leading-7" : "text-[30px] leading-9"), children: e.title }),
    /* @__PURE__ */ s.jsx("p", { className: j("mt-0.5 text-muted", a < 500 ? "text-[13px]" : "text-sm"), children: e.detail })
  ] });
}
function Ps({ home: e, act: a }) {
  var n;
  const t = z(e);
  return t.length > 1 || (n = t[0]) != null && n.fix ? /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap gap-2", children: [
    t.map(
      (i) => i.id === "alarm" && i.fix ? /* @__PURE__ */ s.jsxs(N, { variant: "danger", className: "h-10 gap-1.5 rounded-full", onPress: () => i.fix && a(i.fix.action), children: [
        /* @__PURE__ */ s.jsx(k, { icon: de, size: 16 }),
        "Silence siren"
      ] }, i.id) : /* @__PURE__ */ s.jsxs("span", { className: "inline-flex min-h-10 items-center gap-2 rounded-full bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] py-1 pl-3.5 pr-1.5 text-sm", children: [
        /* @__PURE__ */ s.jsx("span", { "aria-hidden": !0, className: "size-2 rounded-full", style: { background: I[i.tone] } }),
        i.text,
        i.fix ? /* @__PURE__ */ s.jsx(N, { size: "sm", variant: "primary", className: "ml-1 h-8 rounded-full px-3", onPress: () => i.fix && a(i.fix.action), children: i.fix.label }) : /* @__PURE__ */ s.jsx("span", { className: "w-1.5" })
      ] }, i.id)
    ),
    t.filter((i) => {
      var l;
      return ((l = i.fix) == null ? void 0 : l.action.type) === "device";
    }).length > 1 && Je(e) ? /* @__PURE__ */ s.jsxs(N, { variant: "secondary", className: "h-10 gap-1.5 rounded-full", onPress: () => a({ type: "lockAll" }), children: [
      /* @__PURE__ */ s.jsx(k, { icon: Q, size: 16 }),
      "Lock all"
    ] }) : null
  ] }) : null;
}
function Ks({ home: e, children: a, className: t }) {
  const n = Xe(e);
  return /* @__PURE__ */ s.jsx("section", { "aria-label": "Security status", className: j("relative isolate overflow-hidden rounded-[28px] p-4 sm:p-6", t), style: { background: Cs(I[n.tone]) }, children: a });
}
const Ms = (e) => z(e).filter((a) => a.id !== "alarm"), Ts = (e) => e.filter((a) => {
  var t;
  return ((t = a.fix) == null ? void 0 : t.action.type) === "device";
});
function Ne({ home: e, act: a }) {
  const t = z(e).find((i) => i.id === "alarm" && i.fix);
  if (!(t != null && t.fix)) return null;
  const n = t.fix;
  return /* @__PURE__ */ s.jsxs(N, { variant: "danger", className: "h-11 gap-1.5 rounded-full", onPress: () => a(n.action), children: [
    /* @__PURE__ */ s.jsx(k, { icon: de, size: 16 }),
    "Silence siren"
  ] });
}
function Es({ home: e, act: a, list: t, className: n }) {
  return Ts(t).length < 2 || !Je(e) ? null : /* @__PURE__ */ s.jsxs(N, { size: "sm", variant: "primary", className: j("h-9 gap-1.5 rounded-full", n), onPress: () => a({ type: "lockAll" }), children: [
    /* @__PURE__ */ s.jsx(k, { icon: Q, size: 15 }),
    "Lock all"
  ] });
}
const Ls = (e) => e.text.endsWith("unlocked") || e.text.endsWith("jammed") ? De : e.text.endsWith(" open") ? J : e.text.includes("offline") ? Y : e.text.includes("battery") ? Oe : e.tone === "danger" ? X : q;
function As(e) {
  const a = (t) => e.filter(t).length;
  return [
    { n: a((t) => t.tone === "danger"), word: "alert", icon: X },
    { n: a((t) => t.text.endsWith("unlocked")), word: "unlocked", icon: De },
    { n: a((t) => t.text.endsWith(" open")), word: "open", icon: J },
    { n: a((t) => t.text.includes("offline")), word: "offline", icon: Y },
    { n: a((t) => t.text.includes("battery")), word: "low battery", icon: Oe }
  ].filter((t) => t.n > 0);
}
function Ds({ home: e, act: a }) {
  const t = Ms(e), [n, i] = m.useState(!1);
  if (!t.length) return /* @__PURE__ */ s.jsx(Ne, { home: e, act: a });
  const l = t.length === 1 ? t[0] : null;
  return /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ s.jsx(Ne, { home: e, act: a }),
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ s.jsxs(N, { variant: "ghost", "aria-expanded": n, onPress: () => i(!n), className: "-ml-2 h-9 min-w-0 shrink justify-start gap-2.5 overflow-hidden px-2 text-sm", children: [
        As(t).map((r) => /* @__PURE__ */ s.jsxs("span", { className: "inline-flex shrink-0 items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(k, { icon: r.icon, size: 15, className: "text-muted" }),
          /* @__PURE__ */ s.jsx("span", { className: "font-semibold tabular-nums", children: r.n }),
          /* @__PURE__ */ s.jsx("span", { className: "text-muted", children: r.word })
        ] }, r.word)),
        /* @__PURE__ */ s.jsx(k, { icon: ta, size: 14, className: j("shrink-0 text-muted transition-transform", n && "rotate-180") })
      ] }),
      l != null && l.fix ? /* @__PURE__ */ s.jsx(N, { size: "sm", variant: "primary", className: "ml-auto h-9 shrink-0 rounded-full", onPress: () => l.fix && a(l.fix.action), children: l.fix.label }) : /* @__PURE__ */ s.jsx(Es, { home: e, act: a, list: t, className: "ml-auto shrink-0" })
    ] }),
    n ? /* @__PURE__ */ s.jsx("ul", { "aria-label": "Needs you", className: "flex flex-col", children: t.map((r) => /* @__PURE__ */ s.jsxs("li", { className: "flex min-h-10 items-center gap-2.5", children: [
      /* @__PURE__ */ s.jsx(k, { icon: Ls(r), size: 15, style: { color: I[r.tone] } }),
      /* @__PURE__ */ s.jsx("span", { className: "min-w-0 flex-1 truncate text-sm", children: r.text }),
      r.fix ? /* @__PURE__ */ s.jsx(N, { size: "sm", variant: "ghost", className: "h-8 px-2 text-sm font-semibold text-[var(--accent)]", onPress: () => r.fix && a(r.fix.action), children: r.fix.label }) : null
    ] }, r.id)) }) : null
  ] });
}
const M = 44;
function Os({ home: e, width: a, act: t, Needs: n = Ds }) {
  const i = Xe(e), l = a >= 900, r = a < 500, { arm: c, sheet: o } = ws(e, t), [u, f] = m.useState(null), g = (u == null ? void 0 : u.for) === e.alarm.state ? u.mode : null, b = V.some((v) => v.id === e.alarm.state) ? e.alarm.state : null, h = m.useRef(null), d = aa({
    onConfirm: () => {
      g && c(g);
    },
    travel: () => {
      var v;
      return (((v = h.current) == null ? void 0 : v.clientWidth) ?? 0) - M - 8;
    },
    dir: 1
  }), p = g === "disarmed" ? I.calm : "var(--accent)", x = g ? Ss(g).toLowerCase() : "", y = e.alarm.entityId !== null && e.alarm.modes.length > 1, S = g ?? b, w = (v) => {
    if (!v || v === b) return f(null);
    if (ls(e, v)) return f({ for: e.alarm.state, mode: v });
    f(null), c(v);
  };
  return /* @__PURE__ */ s.jsxs(Ks, { home: e, children: [
    /* @__PURE__ */ s.jsxs("div", { className: j("grid", r ? "gap-4" : "gap-5", l && y && "grid-cols-[minmax(0,1fr)_400px] items-center gap-8"), children: [
      /* @__PURE__ */ s.jsxs("div", { className: j("flex items-center", r ? "gap-3" : "gap-4"), children: [
        /* @__PURE__ */ s.jsx(_s, { v: i, size: r ? 44 : 52 }),
        /* @__PURE__ */ s.jsx(Is, { v: i, width: a })
      ] }),
      y ? /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ s.jsx(
          sa,
          {
            "aria-label": "Alarm mode",
            size: "sm",
            selectionMode: "single",
            className: "w-full",
            selectedKeys: S ? /* @__PURE__ */ new Set([S]) : /* @__PURE__ */ new Set(),
            onSelectionChange: (v) => w([...v][0]),
            children: V.filter((v) => e.alarm.modes.includes(v.id)).map((v) => /* @__PURE__ */ s.jsxs(na, { id: v.id, "aria-label": v.id === b ? `${v.label} (now)` : v.label, className: "min-w-0 flex-1 gap-1.5 px-1", children: [
              /* @__PURE__ */ s.jsx(k, { icon: $e[v.id], size: 15, className: "shrink-0" }),
              /* @__PURE__ */ s.jsx("span", { className: "truncate", children: v.label })
            ] }, v.id))
          }
        ),
        g ? /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ s.jsxs("div", { ref: h, className: "relative h-[52px] min-w-0 flex-1 select-none rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", children: [
            /* @__PURE__ */ s.jsx("span", { "aria-hidden": !0, className: "absolute inset-y-0 left-0 rounded-full", style: { width: `calc(${d.progress} * (100% - ${M + 8}px) + ${M + 8}px)`, background: `color-mix(in oklab, ${p} 22%, transparent)` } }),
            /* @__PURE__ */ s.jsxs("span", { className: "pointer-events-none absolute inset-0 grid place-items-center pl-10 text-sm font-medium text-muted", style: { opacity: 1 - d.progress }, children: [
              "Slide to ",
              x
            ] }),
            /* @__PURE__ */ s.jsx(
              "span",
              {
                role: "slider",
                tabIndex: 0,
                "aria-label": `Slide to ${x}`,
                "aria-orientation": "horizontal",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": Math.round(d.progress * 100),
                ...d.moveProps,
                className: "absolute top-1 grid cursor-grab touch-none place-items-center rounded-full text-white shadow-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] active:cursor-grabbing",
                style: { width: M, height: M, left: `calc(${d.progress} * (100% - ${M + 8}px) + 4px)`, background: p },
                children: /* @__PURE__ */ s.jsx(k, { icon: d.armed ? $e[g] : Re, size: 18 })
              }
            )
          ] }),
          /* @__PURE__ */ s.jsx(N, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Cancel", onPress: () => f(null), className: "size-10 shrink-0 rounded-full", children: /* @__PURE__ */ s.jsx(k, { icon: ia, size: 18 }) })
        ] }) : null
      ] }) : null
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: j("empty:hidden", r ? "mt-3" : "mt-4"), children: n ? /* @__PURE__ */ s.jsx(n, { home: e, act: t, width: a }) : /* @__PURE__ */ s.jsx(Ps, { home: e, act: t }) }),
    o
  ] });
}
function Rs({ e, size: a, onToggle: t }) {
  const n = e.isOn ? F : ra, i = e.isOn ? /* @__PURE__ */ s.jsxs(N, { size: "sm", variant: "danger", className: "h-9 w-full gap-1.5 rounded-full", onPress: t, children: [
    /* @__PURE__ */ s.jsx(k, { icon: de, size: 15 }),
    "Silence"
  ] }) : /* @__PURE__ */ s.jsx(la, { icon: ie, label: "Test", ariaLabel: `Test ${e.name}`, onConfirm: t, isDisabled: !e.available, className: "h-9 w-full rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", fillClassName: "bg-[color-mix(in_oklab,var(--danger)_30%,transparent)]" });
  return /* @__PURE__ */ s.jsx(
    oa,
    {
      size: a,
      label: e.name,
      name: e.name,
      className: j(!e.available && "pro-surface opacity-60", e.available && "shadow-[0_1px_2px_rgba(0,0,0,0.06)]"),
      style: e.available ? { background: `linear-gradient(160deg, color-mix(in srgb, ${n} ${e.isOn ? 22 : 6}%, var(--surface)), var(--surface) 70%)` } : void 0,
      state: /* @__PURE__ */ s.jsx("span", { className: j("font-semibold", a === "s" ? "text-[22px]" : "text-[24px]", e.isOn && "animate-pulse"), style: { color: e.isOn ? F : void 0 }, children: e.available ? e.isOn ? "Sounding" : "Quiet" : "Offline" }),
      detail: /* @__PURE__ */ s.jsxs("span", { className: "flex flex-wrap items-center gap-x-2", children: [
        e.isOn ? `Since ${ne(e.lastChanged).toLowerCase()}` : "Tested " + ne(e.lastChanged).toLowerCase(),
        /* @__PURE__ */ s.jsx(da, { battery: e.battery })
      ] }),
      visual: (l) => a === "xs" || a === "w" ? null : /* @__PURE__ */ s.jsx(ca, { icon: ie, hue: n, px: a === "s" ? 34 : Math.round(l * 0.45), solid: e.isOn }),
      aside: a === "xs" || a === "w" ? i : void 0,
      strip: a === "s" || a === "t" || a === "l" ? i : void 0
    }
  );
}
const zs = 12, Fs = 148;
function Se(e) {
  return e.available ? e.kind === "lock" ? e.state !== "locked" : e.kind === "opening" || e.kind === "safety" || e.kind === "cover" || e.kind === "siren" ? e.isOn : !1 : !0;
}
function Hs({ d: e, size: a, act: t }) {
  return W(e) ? /* @__PURE__ */ s.jsx(Rs, { e, size: a, onToggle: () => t({ type: "device", id: e.entityId, action: { type: "toggle" } }) }) : /* @__PURE__ */ s.jsx(ka, { e, size: a, act: (n) => t({ type: "device", id: e.entityId, action: n }) });
}
const Vs = (e) => e.kind === "opening" && e.isOn ? "w" : "s";
function we({ list: e, width: a, act: t, label: n }) {
  const i = a < 600 ? 2 : a < 1e3 ? 4 : 6;
  return /* @__PURE__ */ s.jsx("div", { role: "list", "aria-label": n, className: "grid", style: { gridTemplateColumns: `repeat(${i}, minmax(0, 1fr))`, gridAutoRows: Fs, gap: zs, gridAutoFlow: "dense" }, children: e.map((l) => {
    const r = Vs(l);
    return /* @__PURE__ */ s.jsx("div", { role: "listitem", className: j(r === "w" && "col-span-2"), children: /* @__PURE__ */ s.jsx(Hs, { d: l, size: r, act: t }) }, l.entityId);
  }) });
}
function Bs({ icon: e, title: a, note: t, warn: n }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "flex items-baseline gap-2.5 px-1", children: [
    /* @__PURE__ */ s.jsx(k, { icon: e, size: 17, className: "shrink-0 translate-y-0.5 text-muted" }),
    /* @__PURE__ */ s.jsx("h3", { className: "text-lg font-light", children: a }),
    /* @__PURE__ */ s.jsx("span", { className: "text-sm", style: { color: n ? I.warning : "var(--muted)" }, children: t })
  ] });
}
const tt = (e, a) => a >= 900 && e.cameras.length > 0;
function at({ home: e, limit: a = 7, bare: t, fill: n }) {
  const i = e.events.slice(0, a), l = i.length ? /* @__PURE__ */ s.jsx("ol", { className: "relative flex flex-col gap-4 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-[color-mix(in_oklab,var(--foreground)_10%,transparent)]", children: i.map((r) => {
    const c = $s(r);
    return /* @__PURE__ */ s.jsxs("li", { className: "relative flex items-start gap-3", children: [
      /* @__PURE__ */ s.jsx("span", { className: "z-10 grid size-8 shrink-0 place-items-center rounded-full", style: { color: c, background: `color-mix(in oklab, ${c} 16%, var(--surface))` }, children: /* @__PURE__ */ s.jsx(k, { icon: vs[r.kind], size: 15 }) }),
      /* @__PURE__ */ s.jsxs("div", { className: "min-w-0 pt-1", children: [
        /* @__PURE__ */ s.jsx("p", { className: "text-sm leading-5", children: r.text }),
        /* @__PURE__ */ s.jsx("p", { className: "text-xs text-muted tabular-nums", children: Ze(r.at) })
      ] })
    ] }, r.id);
  }) }) : /* @__PURE__ */ s.jsx("p", { className: "text-sm text-muted", children: "Nothing has happened yet today." });
  return t ? l : /* @__PURE__ */ s.jsxs("section", { "aria-label": "Today", className: j("pro-surface flex flex-col gap-1 rounded-[26px] p-5", n && "h-full min-h-0 pr-2"), children: [
    /* @__PURE__ */ s.jsx("h3", { className: "mb-2 text-lg font-light", children: "Today" }),
    n ? /* @__PURE__ */ s.jsx("div", { className: "-mr-1 min-h-0 flex-1 overflow-y-auto pr-3 [scrollbar-width:thin]", children: l }) : l
  ] });
}
const Ws = [
  { kind: "lock", title: "Locks", icon: Q },
  { kind: "opening", title: "Doors & windows", icon: J },
  { kind: "cover", title: "Garages & gates", icon: fa },
  { kind: "safety", title: "Smoke & water", icon: X },
  { kind: "siren", title: "Sirens", icon: ie },
  { kind: "motion", title: "Motion", icon: Le }
];
function Us({ home: e, width: a, act: t }) {
  const n = e.devices.filter(Se), [i, l] = m.useState("all"), r = [
    { id: "all", title: "All", icon: ua, list: e.devices },
    ...Ws.map((o) => ({ id: o.kind, title: o.kind === "opening" ? "Openings" : o.kind === "safety" ? "Safety" : o.kind === "cover" ? "Garages" : o.title, icon: o.icon, list: e.devices.filter((u) => u.kind === o.kind) })).filter((o) => o.list.length),
    ...tt(e, a) ? [] : [{ id: "today", title: "Today", icon: $a, list: null }]
  ], c = z(e).length;
  return /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-6", children: [
    n.length ? /* @__PURE__ */ s.jsxs("section", { "aria-label": "Needs a look", className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ s.jsx(Bs, { icon: q, title: "Needs a look", note: `${n.length} device${n.length > 1 ? "s" : ""}`, warn: c > 0 }),
      /* @__PURE__ */ s.jsx(we, { list: n, width: a, act: t, label: "Needs a look" })
    ] }) : null,
    /* @__PURE__ */ s.jsxs(K, { selectedKey: i, onSelectionChange: (o) => l(String(o)), children: [
      /* @__PURE__ */ s.jsx(K.ListContainer, { className: "-mx-1 overflow-x-auto px-1 [scrollbar-width:none]", children: /* @__PURE__ */ s.jsx(K.List, { "aria-label": "Devices and activity", className: "w-max", children: r.map((o) => /* @__PURE__ */ s.jsxs(K.Tab, { id: o.id, className: "gap-1.5 whitespace-nowrap px-3", children: [
        /* @__PURE__ */ s.jsx(k, { icon: o.icon, size: 15 }),
        o.title,
        /* @__PURE__ */ s.jsx(K.Indicator, {})
      ] }, o.id)) }) }),
      r.map((o) => /* @__PURE__ */ s.jsx(K.Panel, { id: o.id, className: "px-0 pt-4", children: o.list ? /* @__PURE__ */ s.jsx(we, { list: o.list.filter((u) => !Se(u)), width: a, act: t, label: o.title }) : /* @__PURE__ */ s.jsx(at, { home: e, limit: 20 }) }, o.id))
    ] })
  ] });
}
function ee({ c: e, radius: a, className: t }) {
  return /* @__PURE__ */ s.jsx(js, { c: e, radius: a, className: t });
}
function Gs(e) {
  return [...e.cameras].sort((a, t) => Number(t.available) - Number(a.available) || (t.lastMotion ?? 0) - (a.lastMotion ?? 0));
}
function st({ c: e, className: a }) {
  if (!e.available)
    return /* @__PURE__ */ s.jsxs("span", { className: j("inline-flex items-center gap-1.5 text-sm text-muted", a), children: [
      /* @__PURE__ */ s.jsx(k, { icon: Y, size: 15 }),
      "Offline"
    ] });
  const t = e.detection ? Ye[e.detection] : null;
  return /* @__PURE__ */ s.jsxs("span", { className: j("inline-flex min-w-0 items-center gap-1.5 text-sm text-muted", a), children: [
    t ? /* @__PURE__ */ s.jsx(k, { icon: t.icon, size: 15, style: { color: ue(e) ? ze : void 0 } }) : null,
    /* @__PURE__ */ s.jsx("span", { className: "truncate", children: Ns(e) })
  ] });
}
function qs({ onPress: e, name: a }) {
  return /* @__PURE__ */ s.jsx(N, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Full screen: ${a}`, onPress: e, className: "shrink-0", children: /* @__PURE__ */ s.jsx(k, { icon: Na, size: 18 }) });
}
function Xs({ list: e, index: a, onIndex: t, View: n = ee }) {
  const i = a === null ? null : e[a], l = (r) => a !== null && t((a + r + e.length) % e.length);
  return /* @__PURE__ */ s.jsx(A.Backdrop, { isOpen: i !== null, onOpenChange: (r) => !r && t(null), children: /* @__PURE__ */ s.jsx(A.Container, { size: "full", children: /* @__PURE__ */ s.jsxs(A.Dialog, { "aria-label": i ? i.name : "Camera", className: "pro dark bg-black text-white", "data-page": "security", children: [
    /* @__PURE__ */ s.jsx(A.CloseTrigger, {}),
    i ? /* @__PURE__ */ s.jsxs(A.Body, { className: "flex h-full flex-col justify-center gap-4 p-4", children: [
      /* @__PURE__ */ s.jsx(n, { c: i, live: !0, radius: "rounded-xl", className: "max-h-[78vh]" }),
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ s.jsx(N, { isIconOnly: !0, variant: "ghost", "aria-label": "Previous camera", onPress: () => l(-1), children: /* @__PURE__ */ s.jsx(k, { icon: ma, size: 20 }) }),
        /* @__PURE__ */ s.jsxs("div", { className: "min-w-0 flex-1 text-center", children: [
          /* @__PURE__ */ s.jsx("p", { className: "truncate text-base font-semibold", children: i.name }),
          /* @__PURE__ */ s.jsx(st, { c: i, className: "justify-center" })
        ] }),
        /* @__PURE__ */ s.jsx(N, { isIconOnly: !0, variant: "ghost", "aria-label": "Next camera", onPress: () => l(1), children: /* @__PURE__ */ s.jsx(k, { icon: Re, size: 20 }) })
      ] })
    ] }) : null
  ] }) }) });
}
function Js({ home: e, width: a, View: t = ee }) {
  if (!tt(e, a)) return /* @__PURE__ */ s.jsx(Ce, { home: e, width: a, View: t });
  const n = 24;
  return /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)]", style: { gap: n }, children: [
    /* @__PURE__ */ s.jsx(Ce, { home: e, width: (a - n) * 2 / 3, View: t }),
    /* @__PURE__ */ s.jsx("div", { className: "relative min-h-0", children: /* @__PURE__ */ s.jsx("div", { className: "absolute inset-0", children: /* @__PURE__ */ s.jsx(at, { home: e, limit: 100, fill: !0 }) }) })
  ] });
}
function Ce({ home: e, width: a, View: t = ee }) {
  const n = Gs(e), [i, l] = m.useState(null), [r, c] = m.useState(null), o = n.find((f) => f.entityId === i) ?? n[0], u = a >= 600 ? 140 : 112;
  return /* @__PURE__ */ s.jsxs("section", { "aria-label": "Cameras", className: "flex min-w-0 flex-col gap-3", children: [
    /* @__PURE__ */ s.jsx(t, { c: o, live: r === null, radius: "rounded-[26px]" }),
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-3 px-1", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ s.jsx("p", { className: "truncate text-base font-semibold", children: o.name }),
        /* @__PURE__ */ s.jsx(st, { c: o })
      ] }),
      /* @__PURE__ */ s.jsx(qs, { name: o.name, onPress: () => c(n.indexOf(o)) })
    ] }),
    /* @__PURE__ */ s.jsx("div", { role: "list", "aria-label": "Choose a camera", className: "-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]", children: n.map((f) => /* @__PURE__ */ s.jsx("div", { role: "listitem", className: "shrink-0", style: { width: u }, children: /* @__PURE__ */ s.jsxs(N, { variant: "ghost", "aria-label": `Show ${f.name}`, "aria-pressed": f === o, onPress: () => l(f.entityId), className: "h-auto w-full min-w-0 flex-col items-stretch gap-1 p-0 data-[hovered=true]:bg-transparent", children: [
      /* @__PURE__ */ s.jsx("span", { className: j("block rounded-2xl ring-2 ring-offset-2 ring-offset-[var(--background)]", f === o ? "ring-[var(--accent)]" : "ring-transparent"), children: /* @__PURE__ */ s.jsx(t, { c: f, live: !1, radius: "rounded-2xl" }) }),
      /* @__PURE__ */ s.jsxs("span", { className: "flex items-center gap-1 truncate px-0.5 text-left text-xs font-medium", children: [
        ue(f) ? /* @__PURE__ */ s.jsx("span", { "aria-label": "Motion now", className: "size-1.5 shrink-0 rounded-full", style: { background: ze } }) : null,
        f.name
      ] })
    ] }) }, f.entityId)) }),
    /* @__PURE__ */ s.jsx(Xs, { list: n, index: r, onIndex: c, View: t })
  ] });
}
function Qs({ width: e }) {
  const a = e < 600 ? 2 : e < 1e3 ? 4 : 6, t = e >= 900 ? 5 : 3;
  return /* @__PURE__ */ s.jsxs("div", { "aria-busy": "true", "aria-label": "Loading security", className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ s.jsx(P, { className: "h-44 rounded-[32px]" }),
    /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ s.jsx(P, { className: "aspect-video w-full rounded-[26px]" }),
      /* @__PURE__ */ s.jsx(P, { className: "h-5 w-40 rounded-lg" }),
      /* @__PURE__ */ s.jsx("div", { className: "flex gap-2", children: Array.from({ length: t }, (n, i) => /* @__PURE__ */ s.jsx(P, { className: "aspect-video flex-1 rounded-2xl" }, i)) })
    ] }),
    /* @__PURE__ */ s.jsx(P, { className: "h-10 w-full max-w-md rounded-full" }),
    /* @__PURE__ */ s.jsx("div", { className: "grid gap-3", style: { gridTemplateColumns: `repeat(${a}, minmax(0, 1fr))` }, children: Array.from({ length: a }, (n, i) => /* @__PURE__ */ s.jsx(P, { className: "h-[148px] rounded-[26px]" }, i)) })
  ] });
}
function Ys({ haUrl: e }) {
  return /* @__PURE__ */ s.jsxs("section", { "aria-label": "No security devices", className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ s.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ s.jsx(k, { icon: Ae, size: 30 }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "max-w-sm", children: [
      /* @__PURE__ */ s.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: "No security devices yet" }),
      /* @__PURE__ */ s.jsx("p", { className: "mt-2 text-[15px] text-muted", children: "Locks, door and window sensors, cameras, sirens and alarm panels you add in Home Assistant appear here." })
    ] }),
    e ? /* @__PURE__ */ s.jsxs(N, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(e, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ s.jsx(k, { icon: Sa, size: 16 }),
      "Open Home Assistant"
    ] }) : null
  ] });
}
function Zs({ lastSeen: e, onRetry: a, children: t }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ s.jsxs(D, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ s.jsx(D.Indicator, { children: /* @__PURE__ */ s.jsx(k, { icon: q, size: 18 }) }),
      /* @__PURE__ */ s.jsxs(D.Content, { children: [
        /* @__PURE__ */ s.jsx(D.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ s.jsxs(D.Description, { children: [
          "Showing the last known state from ",
          Ze(e),
          ". Controls are paused until it’s back."
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs(N, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: a, children: [
        /* @__PURE__ */ s.jsx(k, { icon: wa, size: 15 }),
        "Retry"
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: t })
  ] });
}
const nt = m.createContext({}), en = 25e3;
function tn({ c: e, live: a, radius: t, className: n }) {
  const i = m.useContext(nt)[e.entityId];
  return i ? /* @__PURE__ */ s.jsx(xa, { camera: i, live: a && e.available, refreshIntervalMs: a ? void 0 : en, className: j("aspect-video w-full", t, n) }) : /* @__PURE__ */ s.jsx(ee, { c: e, live: a, radius: t, className: n });
}
function mn() {
  const { home: e, act: a, camerasById: t, isLoading: n, isEmpty: i, offline: l } = hs(), r = ba({ width: 375, height: 0 }), c = r.width, o = se((b) => b.serverUrl), u = m.useRef(Date.now());
  m.useEffect(() => {
    l || (u.current = Date.now());
  });
  const f = () => {
    const b = te.getCurrentUrl(), h = te.getCurrentToken();
    b && h && te.connect(b, h, !0);
  }, g = /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ s.jsx(Os, { home: e, width: c, act: a }),
    e.cameras.length ? /* @__PURE__ */ s.jsx(Js, { home: e, width: c, View: tn }) : null,
    e.devices.length ? /* @__PURE__ */ s.jsx(Us, { home: e, width: c, act: a }) : null
  ] });
  return /* @__PURE__ */ s.jsx(nt.Provider, { value: t, children: /* @__PURE__ */ s.jsx("div", { ref: r.ref, className: "min-w-0", children: n ? /* @__PURE__ */ s.jsx(Qs, { width: c }) : i ? /* @__PURE__ */ s.jsx(Ys, { haUrl: o }) : l ? /* @__PURE__ */ s.jsx(Zs, { lastSeen: u.current, onRetry: f, children: g }) : g }) });
}
export {
  mn as default
};
