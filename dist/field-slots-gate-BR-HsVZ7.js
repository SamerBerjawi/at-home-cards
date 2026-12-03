import { r as c, cr as d, bN as B, eD as de, eE as fe, bF as Q, eF as ue, bM as K, eG as j, eH as be, eI as $e, eJ as ge, dA as X, eK as G, eL as ye, eM as xe, eN as he, eO as ve, dn as Y, eP as Pe, eQ as pe, eR as me, eS as De, eT as Ke, eU as Me, eV as Ee, eW as O, eX as we, dz as Ce, du as L, eY as Fe, dv as S, dw as Z, eZ as Se, e_ as Be, e$ as Ie, f0 as Le, f1 as Te, f2 as q, f3 as Ve, cD as A, f4 as ke, f5 as Ue, dx as H, f6 as Oe, f7 as Ne, f8 as ze, f9 as Re, fa as We, j as _e } from "./cards-DgYK5OvA.js";
const V = /* @__PURE__ */ c.createContext({}), ee = /* @__PURE__ */ c.createContext(null), je = /* @__PURE__ */ c.forwardRef(function(e, a) {
  let { render: t } = c.useContext(ee);
  return /* @__PURE__ */ d.createElement(d.Fragment, null, t(e, a));
});
function te(l, e) {
  var r;
  let a = l == null ? void 0 : l.renderDropIndicator, t = (r = l == null ? void 0 : l.isVirtualDragging) == null ? void 0 : r.call(l), i = c.useCallback(
    (n) => {
      if (t || e != null && e.isDropTarget(n)) return a ? a(n) : /* @__PURE__ */ d.createElement(je, {
        target: n
      });
    },
    // We invalidate whenever the target changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      e == null ? void 0 : e.target,
      t,
      a
    ]
  );
  return l != null && l.useDropIndicator ? i : void 0;
}
function Ge(l, e, a) {
  var r, n, o;
  let t = l.focusedKey, i = null;
  if ((r = e == null ? void 0 : e.isVirtualDragging) != null && r.call(e) && ((n = a == null ? void 0 : a.target) == null ? void 0 : n.type) === "item" && (i = a.target.key, a.target.dropPosition === "after")) {
    let s = a.collection.getKeyAfter(i), f = null;
    if (s != null) {
      let g = ((o = a.collection.getItem(i)) == null ? void 0 : o.level) ?? 0;
      for (; s != null; ) {
        let u = a.collection.getItem(s);
        if (!u) break;
        if (u.type !== "item") {
          s = a.collection.getKeyAfter(s);
          continue;
        }
        if ((u.level ?? 0) <= g) break;
        f = s, s = a.collection.getKeyAfter(s);
      }
    }
    i = s ?? f ?? i;
  }
  return c.useMemo(() => new Set([
    t,
    i
  ].filter((s) => s != null)), [
    t,
    i
  ]);
}
const N = /* @__PURE__ */ new WeakMap();
function Je(l) {
  return typeof l == "string" ? l.replace(/\s*/g, "") : "" + l;
}
function Qe(l, e) {
  let a = N.get(l);
  if (!a) throw new Error("Unknown list");
  return `${a.id}-option-${Je(e)}`;
}
function Xe(l, e, a) {
  let t = B(l, {
    labelable: !0
  }), i = l.selectionBehavior || "toggle", r = l.orientation || "vertical", n = l.linkBehavior || (i === "replace" ? "action" : "override");
  i === "toggle" && n === "action" && (n = "override");
  let { listProps: o } = de({
    ...l,
    ref: a,
    selectionManager: e.selectionManager,
    collection: e.collection,
    disabledKeys: e.disabledKeys,
    linkBehavior: n
  }), { focusWithinProps: s } = fe({
    onFocusWithin: l.onFocus,
    onBlurWithin: l.onBlur,
    onFocusWithinChange: l.onFocusChange
  }), f = Q(l.id);
  N.set(e, {
    id: f,
    shouldUseVirtualFocus: l.shouldUseVirtualFocus,
    shouldSelectOnPressUp: l.shouldSelectOnPressUp,
    shouldFocusOnHover: l.shouldFocusOnHover,
    isVirtualized: l.isVirtualized,
    onAction: l.onAction,
    linkBehavior: n,
    // @ts-ignore
    UNSTABLE_itemBehavior: l.UNSTABLE_itemBehavior
  });
  let { labelProps: g, fieldProps: u } = ue({
    ...l,
    id: f,
    // listbox is not an HTML input element so it
    // shouldn't be labeled by a <label> element.
    labelElementType: "span"
  });
  return {
    labelProps: g,
    listBoxProps: K(t, s, e.selectionManager.selectionMode === "multiple" ? {
      "aria-multiselectable": "true"
    } : {}, {
      role: "listbox",
      "aria-orientation": r,
      ...K(u, o)
    })
  };
}
function Ye(l, e, a) {
  var F, I;
  let { key: t } = l, i = N.get(e), r = l.isDisabled ?? e.selectionManager.isDisabled(t), n = l.isSelected ?? e.selectionManager.isSelected(t), o = l.shouldSelectOnPressUp ?? (i == null ? void 0 : i.shouldSelectOnPressUp), s = l.shouldFocusOnHover ?? (i == null ? void 0 : i.shouldFocusOnHover), f = l.shouldUseVirtualFocus ?? (i == null ? void 0 : i.shouldUseVirtualFocus), g = l.isVirtualized ?? (i == null ? void 0 : i.isVirtualized), u = j(), h = j(), b = {
    role: "option",
    "aria-disabled": r || void 0,
    "aria-selected": e.selectionManager.selectionMode !== "none" ? n : void 0,
    "aria-label": l["aria-label"],
    "aria-labelledby": u,
    "aria-describedby": h
  }, $ = e.collection.getItem(t);
  if (g) {
    let p = Number($ == null ? void 0 : $.index);
    b["aria-posinset"] = Number.isNaN(p) ? void 0 : p + 1, b["aria-setsize"] = be(e.collection);
  }
  let v = i != null && i.onAction ? () => {
    var p;
    return (p = i == null ? void 0 : i.onAction) == null ? void 0 : p.call(i, t);
  } : void 0, M = Qe(e, t), { itemProps: E, isPressed: P, isFocused: y, hasAction: m, allowsSelection: w } = $e({
    selectionManager: e.selectionManager,
    key: t,
    ref: a,
    shouldSelectOnPressUp: o,
    allowsDifferentPressOrigin: o && s,
    isVirtualized: g,
    shouldUseVirtualFocus: f,
    isDisabled: r,
    onAction: v || (F = $ == null ? void 0 : $.props) != null && F.onAction ? ge((I = $ == null ? void 0 : $.props) == null ? void 0 : I.onAction, v) : void 0,
    linkBehavior: i == null ? void 0 : i.linkBehavior,
    // @ts-ignore
    UNSTABLE_itemBehavior: i == null ? void 0 : i.UNSTABLE_itemBehavior,
    id: M
  }), { hoverProps: D } = X({
    isDisabled: r || !s,
    onHoverStart() {
      G() || (e.selectionManager.setFocused(!0), e.selectionManager.setFocusedKey(t));
    }
  }), x = B($ == null ? void 0 : $.props);
  delete x.id;
  let C = ye($ == null ? void 0 : $.props);
  return {
    optionProps: {
      ...b,
      ...K(x, E, D, C),
      id: M
    },
    labelProps: {
      id: u
    },
    descriptionProps: {
      id: h
    },
    isFocused: y,
    isFocusVisible: y && e.selectionManager.isFocused && G(),
    isSelected: n,
    isDisabled: r,
    isPressed: P,
    allowsSelection: w,
    hasAction: m
  };
}
function Ze(l) {
  let { heading: e, "aria-label": a } = l, t = Q();
  return {
    itemProps: {
      role: "presentation"
    },
    headingProps: e ? {
      // Technically, listbox cannot contain headings according to ARIA.
      // We hide the heading from assistive technology, using role="presentation",
      // and only use it as a visual label for the nested group.
      id: t,
      role: "presentation",
      onMouseDown: (i) => {
        i.preventDefault();
      }
    } : {},
    groupProps: {
      role: "group",
      "aria-label": a,
      "aria-labelledby": e ? t : void 0
    }
  };
}
class J {
  constructor(e) {
    this.keyMap = /* @__PURE__ */ new Map(), this.firstKey = null, this.lastKey = null, this.iterable = e;
    let a = (n) => {
      if (this.keyMap.set(n.key, n), n.childNodes && n.type === "section") for (let o of n.childNodes) a(o);
    };
    for (let n of e) a(n);
    let t = null, i = 0, r = 0;
    for (let [n, o] of this.keyMap)
      t ? (t.nextKey = n, o.prevKey = t.key) : (this.firstKey = n, o.prevKey = void 0), o.type === "item" && (o.index = i++), (o.type === "section" || o.type === "item") && r++, t = o, t.nextKey = void 0;
    this._size = r, this.lastKey = (t == null ? void 0 : t.key) ?? null;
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
  getKeyBefore(e) {
    let a = this.keyMap.get(e);
    return a ? a.prevKey ?? null : null;
  }
  getKeyAfter(e) {
    let a = this.keyMap.get(e);
    return a ? a.nextKey ?? null : null;
  }
  getFirstKey() {
    return this.firstKey;
  }
  getLastKey() {
    return this.lastKey;
  }
  getItem(e) {
    return this.keyMap.get(e) ?? null;
  }
  at(e) {
    const a = [
      ...this.getKeys()
    ];
    return this.getItem(a[e]);
  }
  getChildren(e) {
    let a = this.keyMap.get(e);
    return (a == null ? void 0 : a.childNodes) || [];
  }
}
function qe(l) {
  let { filter: e, layoutDelegate: a } = l, t = xe(l), i = c.useMemo(() => l.disabledKeys ? new Set(l.disabledKeys) : /* @__PURE__ */ new Set(), [
    l.disabledKeys
  ]), r = c.useCallback((f) => e ? new J(e(f)) : new J(f), [
    e
  ]), n = c.useMemo(() => ({
    suppressTextValueWarning: l.suppressTextValueWarning
  }), [
    l.suppressTextValueWarning
  ]), o = he(l, r, n), s = c.useMemo(() => new ve(o, t, {
    layoutDelegate: a
  }), [
    o,
    t,
    a
  ]);
  return le(o, s), {
    collection: o,
    disabledKeys: i,
    selectionManager: s
  };
}
function Ae(l, e) {
  let a = c.useMemo(() => e ? l.collection.filter(e) : l.collection, [
    l.collection,
    e
  ]), t = l.selectionManager.withCollection(a);
  return le(a, t), {
    collection: a,
    selectionManager: t,
    disabledKeys: l.disabledKeys
  };
}
function le(l, e) {
  const a = c.useRef(null);
  c.useEffect(() => {
    if (e.focusedKey != null && !l.getItem(e.focusedKey) && a.current) {
      let t = a.current.getKeyAfter(e.focusedKey), i = null;
      for (; t != null; ) {
        let r = l.getItem(t);
        if (r && r.type === "item" && !e.isDisabled(t)) {
          i = t;
          break;
        }
        t = a.current.getKeyAfter(t);
      }
      if (i == null)
        for (t = a.current.getKeyBefore(e.focusedKey); t != null; ) {
          let r = l.getItem(t);
          if (r && r.type === "item" && !e.isDisabled(t)) {
            i = t;
            break;
          }
          t = a.current.getKeyBefore(t);
        }
      e.setFocusedKey(i);
    }
    a.current = l;
  }, [
    l,
    e
  ]);
}
const ae = /* @__PURE__ */ c.createContext(null), T = /* @__PURE__ */ c.createContext(null), it = /* @__PURE__ */ c.forwardRef(function(e, a) {
  [e, a] = Y(e, a, ae);
  let t = c.useContext(T);
  return t ? /* @__PURE__ */ d.createElement(ie, {
    state: t,
    props: e,
    listBoxRef: a
  }) : /* @__PURE__ */ d.createElement(Pe, {
    content: /* @__PURE__ */ d.createElement(pe, e)
  }, (i) => /* @__PURE__ */ d.createElement(He, {
    props: e,
    listBoxRef: a,
    collection: i
  }));
});
function He({ props: l, listBoxRef: e, collection: a }) {
  l = {
    ...l,
    collection: a,
    children: null,
    items: null
  };
  let { layoutDelegate: t } = c.useContext(O), i = qe({
    ...l,
    layoutDelegate: t
  });
  return /* @__PURE__ */ d.createElement(ie, {
    state: i,
    props: l,
    listBoxRef: e
  });
}
function ie({ state: l, props: e, listBoxRef: a }) {
  [e, a] = Y(e, a, Ke);
  let { dragAndDropHooks: t, layout: i = "stack", orientation: r = "vertical", filter: n } = e, o = Ae(l, n), { collection: s, selectionManager: f } = o, g = !!(t != null && t.useDraggableCollectionState), u = !!(t != null && t.useDroppableCollectionState), { direction: h } = Me(), { disabledBehavior: b, disabledKeys: $ } = f, v = Ee({
    usage: "search",
    sensitivity: "base"
  }), { isVirtualized: M, layoutDelegate: E, dropTargetDelegate: P, CollectionRoot: y } = c.useContext(O), m = c.useMemo(
    // oxlint-disable-next-line react/react-compiler
    () => e.keyboardDelegate || new we({
      collection: s,
      collator: v,
      ref: a,
      disabledKeys: $,
      disabledBehavior: b,
      layout: i,
      orientation: r,
      direction: h,
      layoutDelegate: E
    }),
    [
      s,
      v,
      a,
      b,
      $,
      r,
      h,
      e.keyboardDelegate,
      i,
      E
    ]
  ), { listBoxProps: w } = Xe({
    ...e,
    shouldSelectOnPressUp: g || e.shouldSelectOnPressUp,
    keyboardDelegate: m,
    isVirtualized: M
  }, o, a);
  c.useRef(g), c.useRef(u), c.useEffect(() => {
  }, [
    g,
    u
  ]);
  let D, x, C, F = !1, I = null, p = c.useRef(null);
  if (g && t) {
    D = t.useDraggableCollectionState({
      collection: s,
      selectionManager: f,
      preview: t.renderDragPreview ? p : void 0
    }), t.useDraggableCollection({}, D, a);
    let U = t.DragPreview;
    I = t.renderDragPreview ? /* @__PURE__ */ d.createElement(U, {
      ref: p
    }, t.renderDragPreview) : null;
  }
  if (u && t) {
    x = t.useDroppableCollectionState({
      collection: s,
      selectionManager: f
    });
    let U = t.dropTargetDelegate || P || new t.ListDropTargetDelegate(s, a, {
      orientation: r,
      layout: i,
      direction: h
    });
    C = t.useDroppableCollection({
      keyboardDelegate: m,
      dropTargetDelegate: U
    }, x, a), F = x.isDropTarget({
      type: "root"
    });
  }
  let { focusProps: ne, isFocused: z, isFocusVisible: R } = Ce(), k = o.collection.size === 0, W = {
    isDropTarget: F,
    isEmpty: k,
    isFocused: z,
    isFocusVisible: R,
    layout: e.layout || "stack",
    orientation: r,
    state: o
  }, ce = L({
    ...e,
    children: void 0,
    defaultClassName: "react-aria-ListBox",
    values: W
  }), _ = null;
  k && e.renderEmptyState && (_ = /* @__PURE__ */ d.createElement("div", {
    // eslint-disable-next-line
    role: "option",
    style: {
      display: "contents"
    }
  }, e.renderEmptyState(W)));
  let se = B(e, {
    global: !0
  });
  return /* @__PURE__ */ d.createElement(Fe, null, /* @__PURE__ */ d.createElement(S.div, {
    ...K(se, ce, w, ne, C == null ? void 0 : C.collectionProps),
    ref: a,
    slot: e.slot || void 0,
    onScroll: e.onScroll,
    "data-drop-target": F || void 0,
    "data-empty": k || void 0,
    "data-focused": z || void 0,
    "data-focus-visible": R || void 0,
    "data-layout": e.layout || "stack",
    "data-orientation": r
  }, /* @__PURE__ */ d.createElement(Z, {
    values: [
      [
        ae,
        e
      ],
      [
        T,
        o
      ],
      [
        V,
        {
          dragAndDropHooks: t,
          dragState: D,
          dropState: x
        }
      ],
      [
        Se,
        {
          elementType: "div"
        }
      ],
      [
        ee,
        {
          render: et
        }
      ],
      [
        Be,
        {
          name: "ListBoxSection",
          render: re
        }
      ]
    ]
  }, /* @__PURE__ */ d.createElement(Ie, null, /* @__PURE__ */ d.createElement(y, {
    collection: s,
    scrollRef: a,
    persistedKeys: Ge(f, t, x),
    renderDropIndicator: te(t, x)
  }))), _, I));
}
function re(l, e, a, t = "react-aria-ListBoxSection") {
  let i = c.useContext(T), { dragAndDropHooks: r, dropState: n } = c.useContext(V), { CollectionBranch: o } = c.useContext(O), [s, f] = Le(), { headingProps: g, groupProps: u } = Ze({
    heading: f,
    "aria-label": l["aria-label"] ?? void 0
  }), h = L({
    ...l,
    id: void 0,
    children: void 0,
    defaultClassName: t,
    values: void 0
  }), b = B(l, {
    global: !0
  });
  return delete b.id, /* @__PURE__ */ d.createElement(S.section, {
    ...K(b, h, u),
    ref: e
  }, /* @__PURE__ */ d.createElement(Te.Provider, {
    value: {
      ...g,
      ref: s
    }
  }, /* @__PURE__ */ d.createElement(o, {
    collection: i.collection,
    parent: a,
    renderDropIndicator: te(r, n)
  })));
}
const rt = /* @__PURE__ */ me(De, re), ot = /* @__PURE__ */ q(Ve, function(e, a, t) {
  let i = A(a), r = c.useContext(T), { dragAndDropHooks: n, dragState: o, dropState: s } = c.useContext(V), f = o && !(o.isDisabled || o.selectionManager.isDisabled(t.key)), { optionProps: g, labelProps: u, descriptionProps: h, ...b } = Ye({
    key: t.key,
    "aria-label": e == null ? void 0 : e["aria-label"]
  }, r, i), { hoverProps: $, isHovered: v } = X({
    isDisabled: !b.allowsSelection && !b.hasAction && !f,
    onHoverStart: t.props.onHoverStart,
    onHoverChange: t.props.onHoverChange,
    onHoverEnd: t.props.onHoverEnd
  }), { keyboardProps: M } = ke(e), { focusProps: E } = Ue(e), P = null;
  o && n && (P = n.useDraggableItem({
    key: t.key,
    hasAction: b.hasAction
  }, o));
  let y = null;
  s && n && (y = n.useDroppableItem({
    target: {
      type: "item",
      key: t.key,
      dropPosition: "on"
    }
  }, s, i));
  let m = o && o.isDragging(t.key), w = L({
    ...e,
    id: void 0,
    children: e.children,
    defaultClassName: "react-aria-ListBoxItem",
    values: {
      ...b,
      isHovered: v,
      selectionMode: r.selectionManager.selectionMode,
      selectionBehavior: r.selectionManager.selectionBehavior,
      allowsDragging: !!o,
      isDragging: m,
      isDropTarget: y == null ? void 0 : y.isDropTarget
    }
  });
  c.useEffect(() => {
    t.textValue;
  }, [
    t.textValue
  ]);
  let D = e.href ? S.a : S.div, x = B(e, {
    global: !0
  });
  return delete x.id, delete x.onClick, e.href && g.tabIndex == null && (g.tabIndex = -1), /* @__PURE__ */ d.createElement(D, {
    ...K(x, w, g, $, M, E, P == null ? void 0 : P.dragProps, y == null ? void 0 : y.dropProps),
    ref: i,
    "data-allows-dragging": !!o || void 0,
    "data-selected": b.isSelected || void 0,
    "data-disabled": b.isDisabled || void 0,
    "data-hovered": v || void 0,
    "data-focused": b.isFocused || void 0,
    "data-focus-visible": b.isFocusVisible || void 0,
    "data-pressed": b.isPressed || void 0,
    "data-dragging": m || void 0,
    "data-drop-target": (y == null ? void 0 : y.isDropTarget) || void 0,
    "data-selection-mode": r.selectionManager.selectionMode === "none" ? void 0 : r.selectionManager.selectionMode
  }, /* @__PURE__ */ d.createElement(Z, {
    values: [
      [
        H,
        {
          slots: {
            [Ne]: u,
            label: u,
            description: h
          }
        }
      ],
      [
        Oe,
        {
          isSelected: b.isSelected
        }
      ]
    ]
  }, w.children));
});
function et(l, e) {
  e = A(e);
  let { dragAndDropHooks: a, dropState: t } = c.useContext(V), { dropIndicatorProps: i, isHidden: r, isDropTarget: n } = a.useDropIndicator(l, t, e);
  return r ? null : /* @__PURE__ */ d.createElement(lt, {
    ...l,
    dropIndicatorProps: i,
    isDropTarget: n,
    ref: e
  });
}
function tt(l, e) {
  let { dropIndicatorProps: a, isDropTarget: t, ...i } = l, r = L({
    ...i,
    defaultClassName: "react-aria-DropIndicator",
    values: {
      isDropTarget: t
    }
  });
  return /* @__PURE__ */ d.createElement(d.Fragment, null, /* @__PURE__ */ d.createElement(S.div, {
    ...a,
    ...r,
    role: "option",
    ref: e,
    "data-drop-target": t || void 0
  }));
}
const lt = /* @__PURE__ */ c.forwardRef(tt);
q(ze, function(e, a, t) {
  let i = c.useContext(T), { isLoading: r, onLoadMore: n, scrollOffset: o, ...s } = e, f = c.useRef(null), g = c.useMemo(() => ({
    onLoadMore: n,
    collection: i == null ? void 0 : i.collection,
    sentinelRef: f,
    scrollOffset: o
  }), [
    n,
    o,
    i == null ? void 0 : i.collection
  ]);
  Re(g, f);
  let u = L({
    ...s,
    id: void 0,
    children: t.rendered,
    defaultClassName: "react-aria-ListBoxLoadingIndicator",
    values: void 0
  }), h = {
    // For Android talkback
    tabIndex: -1
  };
  return /* @__PURE__ */ d.createElement(d.Fragment, null, /* @__PURE__ */ d.createElement("div", {
    style: {
      position: "relative",
      width: 0,
      height: 0
    },
    inert: We(!0)
  }, /* @__PURE__ */ d.createElement("div", {
    "data-testid": "loadMoreSentinel",
    ref: f,
    style: {
      position: "absolute",
      height: 1,
      width: 1
    }
  })), r && u.children && /* @__PURE__ */ d.createElement(d.Fragment, null, /* @__PURE__ */ d.createElement(S.div, {
    ...K(B(e, {
      global: !0
    }), h),
    ...u,
    // aria-selected isn't needed here since this option is not selectable.
    role: "option",
    ref: a
  }, u.children)));
});
const oe = /* @__PURE__ */ c.createContext(!1), nt = (l) => {
  var t;
  const e = c.use(oe), a = c.use(H);
  return e ? ((t = a == null ? void 0 : a.slots) == null ? void 0 : t[l]) != null : !0;
}, ct = ({
  children: l
}) => /* @__PURE__ */ _e.jsx(oe, {
  value: !0,
  children: l
});
export {
  qe as $,
  ct as F,
  ae as a,
  T as b,
  ot as c,
  rt as d,
  it as e,
  Ae as f,
  nt as u
};
