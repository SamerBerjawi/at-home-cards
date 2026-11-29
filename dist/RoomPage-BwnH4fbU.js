import { aw as vn, r as u, aL as Gr, aF as Cn, aQ as q, bo as Zr, bp as Ni, aH as Xr, bq as Yr, aI as ln, aW as rs, aV as Jr, aP as as, aR as os, aE as pt, br as Qr, aJ as ea, aK as ta, bs as na, bt as sa, bu as ia, aO as ra, aS as Si, a$ as aa, bv as oa, bw as la, aT as ca, aU as da, bx as _i, by as ua, bz as fa, ax as ma, aD as Li, bA as ha, bB as pa, bC as ga, bD as xa, bE as ya, bF as ba, bG as va, aY as Ut, j as s, bH as Ca, a_ as ls, bI as ka, bJ as wa, bK as ja, bL as Na, aZ as Sa, bM as $i, bN as Ri, bO as _a, n as z, c as T, bc as Mi, C as La, bP as $a, bQ as Ra, bR as cs, bS as cn, bT as Ei, bU as Ma, X as J, bV as et, bW as Ea, bX as Aa, bY as Rn, bZ as ft, b_ as Ia, b$ as Ai, c0 as dn, c1 as Vn, c2 as Da, H as ds, L as Pa, c3 as $s, c4 as us, b2 as Ii, b3 as Oa, c5 as Mn, c6 as Rs, c7 as Ms, c8 as Ta, c9 as za, ca as Ha, cb as Wa, cc as Va, cd as Ua, ce as Ba, cf as Fa, cg as Ka, ch as qa, ci as Ga, w as fs, cj as Es, ck as Za, cl as As, cm as Is, cn as Xa, co as Ya, cp as Ja, cq as $t, v as it, cr as Z, cs as en, ct as En, cu as Qa, cv as Xe, cw as ms, cx as hs, cy as Pt, aj as Ot, cz as Ds, ak as We, cA as eo, cB as to, cC as Un, cD as no, cE as so, cF as io, b1 as ro, cG as ao, N as oo, O as lo, cH as co, cI as uo, cJ as Di, cK as fo, cL as Pi, cM as mt, cN as mo, cO as ho, cP as Ps, cQ as Os, cR as Ts, cS as Tt, T as ze, cT as tn, cU as zs, cV as po, cW as go, cX as xo, l as yo, cY as Rt, cZ as Qe, c_ as lt, c$ as bo, d0 as vo, d1 as Bn, d2 as Hs, d3 as Oi, d4 as Co, ai as Ws, u as He, d5 as Vs, d6 as kn, d7 as ko, d8 as Us, d9 as Bs, Z as wo, da as jo, p as No, db as So, d as un, dc as _o, dd as An, de as Fs, df as Lo, dg as nn, dh as Ks, di as _e, y as $o, dj as Ro, dk as Mo } from "./cards-tW7PyNh6.js";
import { C as ps, S as Eo } from "./Shield01Icon-Rk7vErty.js";
import { E as gs } from "./EyeIcon-yIexdAeB.js";
import { R as Ti } from "./Robot01Icon-CoJRM1B3.js";
import { S as Ao } from "./SmartPhone01Icon-CQfWmkLz.js";
import { S as xe } from "./index-BaxDi5xF.js";
const Io = vn({
  defaultVariants: {
    fullWidth: !1,
    variant: "primary"
  },
  slots: {
    base: "input-group",
    input: "input-group__input",
    prefix: "input-group__prefix",
    suffix: "input-group__suffix"
  },
  variants: {
    fullWidth: {
      false: {},
      true: {
        base: "input-group--full-width"
      }
    },
    variant: {
      primary: {
        base: "input-group--primary"
      },
      secondary: {
        base: "input-group--secondary"
      }
    }
  }
}), Do = vn({
  base: "label",
  defaultVariants: {
    isDisabled: !1,
    isInvalid: !1,
    isRequired: !1
  },
  variants: {
    isDisabled: {
      true: "label--disabled"
    },
    isInvalid: {
      true: "label--invalid"
    },
    isRequired: {
      true: "label--required"
    }
  }
}), Po = vn({
  base: "textfield",
  defaultVariants: {
    fullWidth: !1
  },
  variants: {
    fullWidth: {
      false: "",
      true: "textfield--full-width"
    }
  }
}), Oo = vn({
  slots: {
    base: "tooltip",
    trigger: "tooltip__trigger"
  }
}), zi = /* @__PURE__ */ u.forwardRef(function(t, n) {
  let { onSelect: i, acceptedFileTypes: r, allowsMultiple: a, defaultCamera: l, children: o, acceptDirectory: c, ...d } = t, m = Gr(n), h = Cn(d, {
    global: !0
  });
  return /* @__PURE__ */ q.createElement(q.Fragment, null, /* @__PURE__ */ q.createElement(Zr, {
    onPress: () => {
      var g, f;
      (g = m.current) != null && g.value && (m.current.value = ""), (f = m.current) == null || f.click();
    }
  }, o), /* @__PURE__ */ q.createElement(Ni, {
    ...h,
    className: "",
    type: "file",
    ref: m,
    onClick: (g) => g.stopPropagation(),
    style: {
      display: "none"
    },
    accept: r == null ? void 0 : r.toString(),
    onChange: (g) => i == null ? void 0 : i(Xr(g).files),
    capture: l,
    multiple: a,
    // @ts-expect-error
    webkitdirectory: c ? "" : void 0
  }));
}), To = 1500, qs = 500;
let Ye = {}, zo = 0, ct = !1, Te = null, Je = null;
function Hi(e = {}) {
  let { delay: t = To, closeDelay: n = qs } = e, { isOpen: i, open: r, close: a } = Yr(e), [l, o] = u.useState(!1), c = u.useMemo(() => `${++zo}`, []), d = u.useRef(null), m = u.useRef(a), h = () => {
    Ye[c] = b;
  }, g = () => {
    for (let k in Ye) k !== c && (Ye[k](!0, !0), delete Ye[k]);
  }, f = (k) => {
    d.current && clearTimeout(d.current), d.current = null, g(), h(), o(!!k), ct = !0, r(), Te && (clearTimeout(Te), Te = null), Je && (clearTimeout(Je), Je = null);
  }, b = (k, x) => {
    o(!!x), k || n <= 0 ? (d.current && clearTimeout(d.current), d.current = null, m.current()) : d.current || (d.current = setTimeout(() => {
      d.current = null, m.current();
    }, n)), Te && (clearTimeout(Te), Te = null), ct && (Je && clearTimeout(Je), Je = setTimeout(() => {
      delete Ye[c], Je = null, ct = !1;
    }, Math.max(qs, n)));
  }, R = () => {
    g(), h(), !i && !ct ? (Te && clearTimeout(Te), Te = setTimeout(() => {
      Te = null, ct = !0, f(!1);
    }, t)) : i || f(!0);
  };
  return u.useEffect(() => {
    m.current = a;
  }, [
    a
  ]), u.useEffect(() => () => {
    d.current && clearTimeout(d.current), Ye[c] && delete Ye[c];
  }, [
    c
  ]), {
    isOpen: i,
    shouldSkipAnimation: l,
    open: (k) => {
      !k && t > 0 && !d.current ? R() : f(ct);
    },
    close: b
  };
}
const Wi = /* @__PURE__ */ u.createContext({});
let Ho = (e) => {
  let { onHoverStart: t, onHoverChange: n, onHoverEnd: i, ...r } = e;
  return r;
};
const Wo = /* @__PURE__ */ u.forwardRef(function(t, n) {
  [t, n] = ln(t, n, Wi);
  let { hoverProps: i, isHovered: r } = rs(t), { isFocused: a, isFocusVisible: l, focusProps: o } = Jr({
    isTextInput: !0,
    autoFocus: t.autoFocus
  }), c = !!t["aria-invalid"] && t["aria-invalid"] !== "false", d = as({
    ...t,
    values: {
      isHovered: r,
      isFocused: a,
      isFocusVisible: l,
      isDisabled: t.disabled || !1,
      isInvalid: c
    },
    defaultClassName: "react-aria-TextArea"
  });
  return /* @__PURE__ */ q.createElement(os.textarea, {
    ...pt(Ho(t), o, i),
    ...d,
    ref: n,
    "data-focused": a || void 0,
    "data-disabled": t.disabled || void 0,
    "data-hovered": r || void 0,
    "data-focus-visible": l || void 0,
    "data-invalid": c || void 0
  });
}), Vo = /* @__PURE__ */ u.createContext(null), Uo = /* @__PURE__ */ Qr(function(t, n) {
  [t, n] = ln(t, n, Vo);
  let { validationBehavior: i } = ea(ta) || {}, r = t.validationBehavior ?? i ?? "native", a = u.useRef(null);
  [t, a] = ln(t, a, na);
  let [l, o] = sa(!t["aria-label"] && !t["aria-labelledby"]), [c, d] = u.useState("input"), { labelProps: m, inputProps: h, descriptionProps: g, errorMessageProps: f, ...b } = ia({
    ...ra(t),
    inputElementType: c,
    label: o,
    validationBehavior: r
  }, a), R = u.useCallback((S) => {
    a.current = S, S && d(S instanceof HTMLTextAreaElement ? "textarea" : "input");
  }, [
    a
  ]), k = as({
    ...t,
    values: {
      isDisabled: t.isDisabled || !1,
      isInvalid: b.isInvalid,
      isReadOnly: t.isReadOnly || !1,
      isRequired: t.isRequired || !1
    },
    defaultClassName: "react-aria-TextField"
  }), x = Cn(t, {
    global: !0
  });
  return delete x.id, /* @__PURE__ */ q.createElement(os.div, {
    ...x,
    ...k,
    ref: n,
    slot: t.slot || void 0,
    "data-disabled": t.isDisabled || void 0,
    "data-invalid": b.isInvalid || void 0,
    "data-readonly": t.isReadOnly || void 0,
    "data-required": t.isRequired || void 0
  }, /* @__PURE__ */ q.createElement(Si, {
    values: [
      [
        aa,
        {
          ...m,
          ref: l
        }
      ],
      [
        oa,
        {
          ...h,
          ref: R
        }
      ],
      [
        Wi,
        {
          ...h,
          ref: R
        }
      ],
      [
        la,
        {
          role: "presentation",
          isInvalid: b.isInvalid,
          isDisabled: t.isDisabled || !1
        }
      ],
      [
        ca,
        {
          slots: {
            description: g,
            errorMessage: f
          }
        }
      ],
      [
        da,
        b
      ]
    ]
  }, k.children));
}), Fn = /* @__PURE__ */ q.createContext(null);
function Bo(e) {
  let { children: t } = e, n = u.useContext(Fn), [i, r] = u.useState(0), a = u.useMemo(() => ({
    parent: n,
    modalCount: i,
    addModal() {
      r((l) => l + 1), n && n.addModal();
    },
    removeModal() {
      r((l) => l - 1), n && n.removeModal();
    }
  }), [
    n,
    i
  ]);
  return /* @__PURE__ */ q.createElement(Fn.Provider, {
    value: a
  }, t);
}
function Fo() {
  let e = u.useContext(Fn);
  return {
    modalProviderProps: {
      "aria-hidden": e && e.modalCount > 0 ? !0 : void 0
    }
  };
}
function Ko(e) {
  let { modalProviderProps: t } = Fo();
  return /* @__PURE__ */ q.createElement("div", {
    "data-overlay-container": !0,
    ...e,
    ...t
  });
}
function qo(e) {
  return /* @__PURE__ */ q.createElement(Bo, null, /* @__PURE__ */ q.createElement(Ko, e));
}
function Go(e) {
  let t = _i(), { portalContainer: n = t ? null : document.body, ...i } = e, { getContainer: r } = ua();
  if (!e.portalContainer && r && (n = r()), q.useEffect(() => {
    if (n != null && n.closest("[data-overlay-container]")) throw new Error("An OverlayContainer must not be inside another container. Please change the portalContainer prop.");
  }, [
    n
  ]), !n) return null;
  let a = /* @__PURE__ */ q.createElement(qo, i);
  return /* @__PURE__ */ fa.createPortal(a, n);
}
function Zo(e, t) {
  let n = Cn(e, {
    labelable: !0
  }), { hoverProps: i } = rs({
    onHoverStart: () => t == null ? void 0 : t.open(!0),
    onHoverEnd: () => t == null ? void 0 : t.close()
  });
  return {
    tooltipProps: pt(n, i, {
      role: "tooltip"
    })
  };
}
function Xo(e, t, n) {
  let { isDisabled: i, trigger: r, shouldCloseOnPress: a = !0 } = e, l = ma(), o = u.useRef(!1), c = u.useRef(!1), d = () => {
    (o.current || c.current) && t.open(c.current);
  }, m = (S) => {
    !o.current && !c.current && t.close(S);
  };
  u.useEffect(() => {
    let S = (_) => {
      n && n.current && _.key === "Escape" && (_.stopPropagation(), t.close(!0));
    };
    if (t.isOpen)
      return document.addEventListener("keydown", S, !0), () => {
        document.removeEventListener("keydown", S, !0);
      };
  }, [
    n,
    t
  ]);
  let h = () => {
    r !== "focus" && (ha() === "pointer" ? o.current = !0 : o.current = !1, d());
  }, g = () => {
    r !== "focus" && (c.current = !1, o.current = !1, m());
  }, f = () => {
    a && (c.current = !1, o.current = !1, m(!0));
  }, b = () => {
    pa() && (c.current = !0, d());
  }, R = () => {
    c.current = !1, o.current = !1, m(!0);
  }, { hoverProps: k } = rs({
    isDisabled: i,
    onHoverStart: h,
    onHoverEnd: g
  }), { focusableProps: x } = Li({
    isDisabled: i,
    onFocus: b,
    onBlur: R
  }, n);
  return {
    triggerProps: {
      "aria-describedby": t.isOpen ? l : void 0,
      // oxlint-disable-next-line react/react-compiler
      ...pt(x, k, {
        onPointerDown: f,
        onKeyDown: f
      }),
      tabIndex: void 0
    },
    tooltipProps: {
      id: l
    }
  };
}
const gt = /* @__PURE__ */ u.createContext(null), Vi = /* @__PURE__ */ u.createContext(null);
function Yo(e) {
  let t = Hi(e), n = u.useRef(null), { triggerProps: i, tooltipProps: r } = Xo(e, t, n);
  return /* @__PURE__ */ q.createElement(Si, {
    values: [
      [
        gt,
        t
      ],
      [
        Vi,
        {
          ...r,
          triggerRef: n
        }
      ]
    ]
  }, /* @__PURE__ */ q.createElement(ga, {
    ...i,
    ref: n
  }, e.children));
}
const Jo = /* @__PURE__ */ u.forwardRef(function({ UNSTABLE_portalContainer: t, ...n }, i) {
  [n, i] = ln(n, i, Vi);
  let r = u.useContext(gt), a = Hi(n), l = n.isOpen != null || n.defaultOpen != null || !r ? a : r, o = xa(i, l.isOpen), c = n.isExiting || !l.shouldSkipAnimation && o || !1;
  return !l.isOpen && !c ? null : /* @__PURE__ */ q.createElement(Go, {
    portalContainer: t
  }, /* @__PURE__ */ q.createElement(Qo, {
    ...n,
    tooltipRef: i,
    isExiting: c
  }));
});
function Qo(e) {
  let t = u.useContext(gt), n = u.useRef(null), { overlayProps: i, arrowProps: r, placement: a, triggerAnchorPoint: l } = ya({
    placement: e.placement || "top",
    targetRef: e.triggerRef,
    overlayRef: e.tooltipRef,
    arrowRef: n,
    offset: e.offset,
    crossOffset: e.crossOffset,
    isOpen: t.isOpen,
    arrowBoundaryOffset: e.arrowBoundaryOffset,
    shouldFlip: e.shouldFlip,
    containerPadding: e.containerPadding,
    onClose: () => t.close(!0)
  }), o = ba(e.tooltipRef, !!a), c = e.isEntering || !t.shouldSkipAnimation && o || !1, d = as({
    ...e,
    defaultClassName: "react-aria-Tooltip",
    values: {
      placement: a,
      isEntering: c,
      isExiting: e.isExiting,
      state: t
    }
  });
  e = pt(e, i);
  let { tooltipProps: m } = Zo(e, t), h = Cn(e, {
    global: !0
  });
  return /* @__PURE__ */ q.createElement(os.div, {
    ...pt(h, d, m),
    ref: e.tooltipRef,
    style: {
      ...i.style,
      "--trigger-anchor-point": l ? `${l.x}px ${l.y}px` : void 0,
      ...d.style
    },
    "data-placement": a ?? void 0,
    "data-entering": c || void 0,
    "data-exiting": e.isExiting || void 0
  }, /* @__PURE__ */ q.createElement(va.Provider, {
    value: {
      ...r,
      placement: a,
      ref: n
    }
  }, d.children));
}
const Ui = /* @__PURE__ */ u.createContext({}), Kn = ({
  children: e,
  className: t,
  fullWidth: n,
  variant: i,
  ...r
}) => {
  const a = q.useMemo(() => Po({
    fullWidth: n
  }), [n]), l = q.useMemo(() => ({
    variant: i
  }), [i]), o = Ut(t, a);
  return /* @__PURE__ */ s.jsx(Ui, {
    value: l,
    children: /* @__PURE__ */ s.jsx(Uo, {
      "data-slot": "textfield",
      ...r,
      className: o,
      children: e
    })
  });
};
Kn.displayName = "HeroUI.TextField";
const Bt = /* @__PURE__ */ u.createContext({}), qn = ({
  children: e,
  className: t,
  fullWidth: n,
  onClick: i,
  variant: r,
  ...a
}) => {
  const l = u.use(Ui), o = r ?? (l == null ? void 0 : l.variant), c = q.useRef(null), d = q.useMemo(() => Io({
    fullWidth: n,
    variant: o
  }), [n, o]), m = (g) => {
    var R;
    const f = g.target, b = (R = c.current) == null ? void 0 : R.querySelector("input");
    b && f !== b && !b.contains(f) && b.focus(), i == null || i(g);
  }, h = q.useMemo(() => ({
    slots: d
  }), [d]);
  return /* @__PURE__ */ s.jsx(Bt, {
    value: h,
    children: /* @__PURE__ */ s.jsx(Ca, {
      ...a,
      ref: c,
      className: Ut(t, d == null ? void 0 : d.base()),
      "data-slot": "input-group",
      onClick: m,
      children: e
    })
  });
};
qn.displayName = "HeroUI.InputGroup";
const Bi = ({
  className: e,
  ...t
}) => {
  const {
    slots: n
  } = u.use(Bt);
  return /* @__PURE__ */ s.jsx(Ni, {
    className: Ut(e, n == null ? void 0 : n.input()),
    "data-slot": "input-group-input",
    ...t
  });
};
Bi.displayName = "HeroUI.InputGroup.Input";
const Fi = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: i
  } = u.use(Bt);
  return /* @__PURE__ */ s.jsx("div", {
    className: ls(i == null ? void 0 : i.prefix, t),
    "data-slot": "input-group-prefix",
    ...n,
    children: e
  });
};
Fi.displayName = "HeroUI.InputGroup.Prefix";
const Ki = ({
  className: e,
  ...t
}) => {
  const {
    slots: n
  } = u.use(Bt);
  return /* @__PURE__ */ s.jsx(Wo, {
    className: Ut(e, n == null ? void 0 : n.input()),
    "data-slot": "input-group-textarea",
    ...t
  });
};
Ki.displayName = "HeroUI.InputGroup.TextArea";
const qi = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: i
  } = u.use(Bt);
  return /* @__PURE__ */ s.jsx("div", {
    className: ls(i == null ? void 0 : i.suffix, t),
    "data-slot": "input-group-suffix",
    ...n,
    children: e
  });
};
qi.displayName = "HeroUI.InputGroup.Suffix";
const $e = Object.assign(qn, {
  Root: qn,
  Input: Bi,
  TextArea: Ki,
  Prefix: Fi,
  Suffix: qi
}), Gn = ({
  children: e,
  className: t,
  isDisabled: n,
  isInvalid: i,
  isRequired: r,
  ...a
}) => {
  const l = u.useMemo(() => Do({
    className: t,
    isDisabled: n,
    isInvalid: i,
    isRequired: r
  }), [t, n, i, r]);
  return /* @__PURE__ */ s.jsx(ka, {
    className: l,
    "data-slot": "label",
    ...a,
    children: e
  });
};
Gn.displayName = "HeroUI.Label";
const he = Object.assign(Gn, {
  Root: Gn
}), In = /* @__PURE__ */ new Map();
function Gs(e, t, n = !0) {
  const i = _i();
  return u.useMemo(() => {
    if (!i) {
      if (n && In.has(e))
        return In.get(e);
      try {
        const r = document.documentElement, a = getComputedStyle(r).getPropertyValue(e).trim() || void 0;
        return n && In.set(e, a), a;
      } catch {
        return;
      }
    }
  }, [e, t, i, n]);
}
const xt = Object.assign(Kn, {
  Root: Kn
}), Zs = (e) => {
  if (!e) return;
  const t = e.trim(), n = parseFloat(t);
  if (!Number.isNaN(n))
    return t.endsWith("ms") ? n : t.endsWith("s") ? n * 1e3 : n;
}, xs = /* @__PURE__ */ u.createContext({}), el = ({
  children: e,
  shouldSkipAnimation: t
}) => {
  const n = u.use(gt);
  return !n || t ? e : /* @__PURE__ */ s.jsx(gt, {
    value: {
      ...n,
      shouldSkipAnimation: !1
    },
    children: e
  });
}, Zn = ({
  children: e,
  closeDelay: t,
  delay: n,
  shouldSkipAnimation: i = !1,
  ...r
}) => {
  const a = q.useMemo(() => Oo(), []), l = Gs("--tooltip-delay"), o = Gs("--tooltip-close-delay"), c = n ?? Zs(l), d = t ?? Zs(o), m = q.useMemo(() => ({
    slots: a
  }), [a]);
  return /* @__PURE__ */ s.jsx(xs, {
    value: m,
    children: /* @__PURE__ */ s.jsx(Yo, {
      closeDelay: d,
      "data-slot": "tooltip-root",
      delay: c,
      ...r,
      children: /* @__PURE__ */ s.jsx(el, {
        shouldSkipAnimation: i,
        children: e
      })
    })
  });
};
Zn.displayName = "HeroUI.Tooltip";
const Gi = ({
  children: e,
  className: t,
  defaultOpen: n,
  isExiting: i,
  isOpen: r,
  offset: a,
  ref: l,
  showArrow: o = !1,
  ...c
}) => {
  const {
    slots: d
  } = u.use(xs), m = a || (o ? 7 : 3), h = u.use(gt), {
    isExiting: g,
    ref: f
  } = ja(Na(r, n, h), {
    enabled: !(h != null && h.shouldSkipAnimation),
    ref: l
  });
  return /* @__PURE__ */ s.jsx(Jo, {
    ...c,
    ref: f,
    className: Ut(t, d == null ? void 0 : d.base()),
    defaultOpen: n,
    isExiting: g || i,
    isOpen: r,
    offset: m,
    children: e
  });
};
Gi.displayName = "HeroUI.Tooltip.Content";
const Zi = ({
  children: e,
  className: t,
  ...n
}) => {
  const i = /* @__PURE__ */ s.jsx("svg", {
    "data-slot": "overlay-arrow",
    fill: "none",
    height: "12",
    viewBox: "0 0 12 12",
    width: "12",
    xmlns: "http://www.w3.org/2000/svg",
    children: /* @__PURE__ */ s.jsx("path", {
      d: "M0 0C5.48483 8 6.5 8 12 0Z"
    })
  }), r = /* @__PURE__ */ q.isValidElement(e) ? /* @__PURE__ */ q.cloneElement(e, {
    "data-slot": "overlay-arrow"
  }) : i;
  return /* @__PURE__ */ s.jsx(wa, {
    "data-slot": "tooltip-arrow",
    ...n,
    className: t,
    children: r
  });
};
Zi.displayName = "HeroUI.Tooltip.Arrow";
const Xi = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: i
  } = u.use(xs), r = u.useRef(null), {
    focusableProps: a
  } = Li({}, r);
  return /* @__PURE__ */ s.jsx(Sa.div, {
    ref: r,
    className: ls(i == null ? void 0 : i.trigger, t),
    "data-slot": "tooltip-trigger",
    role: "button",
    ...pt(a, n),
    children: e
  });
};
Xi.displayName = "HeroUI.Tooltip.Trigger";
const Xs = Object.assign(Zn, {
  Root: Zn,
  Trigger: Xi,
  Content: Gi,
  Arrow: Zi
}), tl = [
  ["path", { d: "M11 6H15.5C17.9853 6 20 8.01472 20 10.5C20 12.9853 17.9853 15 15.5 15H4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6.99998 12C6.99998 12 4.00001 14.2095 4 15C3.99999 15.7906 7 18 7 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], nl = [
  ["path", { d: "M13 6H8.5C6.01472 6 4 8.01472 4 10.5C4 12.9853 6.01472 15 8.5 15H20", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17 12C17 12 20 14.2095 20 15C20 15.7906 17 18 17 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], sl = [
  ["path", { d: "M16 5.5H8C5.17157 5.5 3.75736 5.5 2.87868 6.37868C2 7.25736 2 8.67157 2 11.5V15C2 17.8284 2 19.2426 2.87868 20.1213C3.75736 21 5.17157 21 8 21H16C18.8284 21 20.2426 21 21.1213 20.1213C22 19.2426 22 17.8284 22 15V11.5C22 8.67157 22 7.25736 21.1213 6.37868C20.2426 5.5 18.8284 5.5 16 5.5Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12.5 9L10 13H14L11.5 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9 5.5V4.75C9 4.04777 9 3.69665 8.83147 3.44443C8.75851 3.33524 8.66476 3.24149 8.55557 3.16853C8.30335 3 7.95223 3 7.25 3C6.54777 3 6.19665 3 5.94443 3.16853C5.83524 3.24149 5.74149 3.33524 5.66853 3.44443C5.5 3.69665 5.5 4.04777 5.5 4.75V5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M18.5 5.5V4.75C18.5 4.04777 18.5 3.69665 18.3315 3.44443C18.2585 3.33524 18.1648 3.24149 18.0556 3.16853C17.8033 3 17.4522 3 16.75 3C16.0478 3 15.6967 3 15.4444 3.16853C15.3352 3.24149 15.2415 3.33524 15.1685 3.44443C15 3.69665 15 4.04777 15 4.75V5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], il = [
  ["path", { d: "M14 21H16M14 21C13.1716 21 12.5 20.3284 12.5 19.5V17L12 17M14 21H10M10 21H8M10 21C10.8284 21 11.5 20.3284 11.5 19.5V17L12 17M12 17V21", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 3H8C5.17157 3 3.75736 3 2.87868 3.87868C2 4.75736 2 6.17157 2 9V11C2 13.8284 2 15.2426 2.87868 16.1213C3.75736 17 5.17157 17 8 17H16C18.8284 17 20.2426 17 21.1213 16.1213C22 15.2426 22 13.8284 22 11V9C22 6.17157 22 4.75736 21.1213 3.87868C20.2426 3 18.8284 3 16 3Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Yi = [
  ["path", { d: "M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], rl = [
  ["path", { d: "M4 12C4 8.22876 4 6.34315 5.17157 5.17157C6.34315 4 8.22876 4 12 4C15.7712 4 17.6569 4 18.8284 5.17157C20 6.34315 20 8.22876 20 12C20 15.7712 20 17.6569 18.8284 18.8284C17.6569 20 15.7712 20 12 20C8.22876 20 6.34315 20 5.17157 18.8284C4 17.6569 4 15.7712 4 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9.5 2V4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M14.5 2V4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M9.5 20V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M14.5 20V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M13 9L9 13", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M15 13L13 15", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }],
  ["path", { d: "M22 14.5L20 14.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "7" }],
  ["path", { d: "M4 9.5L2 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "8" }],
  ["path", { d: "M4 14.5L2 14.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "9" }],
  ["path", { d: "M22 9.5L20 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "10" }]
], al = [
  ["path", { d: "M20.6887 3.93395L20.0661 3.31132C19.651 2.89623 18.978 2.89623 18.5629 3.31131L15.2141 6.66008C14.769 7.10522 14.4656 7.67217 14.3421 8.28947L14 10L15.7105 9.65789C16.3278 9.53443 16.8948 9.23101 17.3399 8.78587L20.6887 5.43711C21.1038 5.02202 21.1038 4.34903 20.6887 3.93395Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13.6903 19.4567C13.5 18.9973 13.5 18.4149 13.5 17.25C13.5 16.0851 13.5 15.5027 13.6903 15.0433C13.944 14.4307 14.4307 13.944 15.0433 13.6903C15.5027 13.5 16.0851 13.5 17.25 13.5C18.4149 13.5 18.9973 13.5 19.4567 13.6903C20.0693 13.944 20.556 14.4307 20.8097 15.0433C21 15.5027 21 16.0851 21 17.25C21 18.4149 21 18.9973 20.8097 19.4567C20.556 20.0693 20.0693 20.556 19.4567 20.8097C18.9973 21 18.4149 21 17.25 21C16.0851 21 15.5027 21 15.0433 20.8097C14.4307 20.556 13.944 20.0693 13.6903 19.4567Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3.1903 19.4567C3 18.9973 3 18.4149 3 17.25C3 16.0851 3 15.5027 3.1903 15.0433C3.44404 14.4307 3.93072 13.944 4.54329 13.6903C5.00272 13.5 5.58515 13.5 6.75 13.5C7.91485 13.5 8.49728 13.5 8.95671 13.6903C9.56928 13.944 10.056 14.4307 10.3097 15.0433C10.5 15.5027 10.5 16.0851 10.5 17.25C10.5 18.4149 10.5 18.9973 10.3097 19.4567C10.056 20.0693 9.56928 20.556 8.95671 20.8097C8.49728 21 7.91485 21 6.75 21C5.58515 21 5.00272 21 4.54329 20.8097C3.93072 20.556 3.44404 20.0693 3.1903 19.4567Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.1903 8.95671C3 8.49728 3 7.91485 3 6.75C3 5.58515 3 5.00272 3.1903 4.54329C3.44404 3.93072 3.93072 3.44404 4.54329 3.1903C5.00272 3 5.58515 3 6.75 3C7.91485 3 8.49728 3 8.95671 3.1903C9.56928 3.44404 10.056 3.93072 10.3097 4.54329C10.5 5.00272 10.5 5.58515 10.5 6.75C10.5 7.91485 10.5 8.49728 10.3097 8.95671C10.056 9.56928 9.56928 10.056 8.95671 10.3097C8.49728 10.5 7.91485 10.5 6.75 10.5C5.58515 10.5 5.00272 10.5 4.54329 10.3097C3.93072 10.056 3.44404 9.56928 3.1903 8.95671Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], Ji = [
  ["path", { d: "M18.8516 16.3743L19.5 6H4.5L5.14839 16.3743C5.315 19.0401 5.39831 20.373 6.26426 21.1865C7.13021 22 8.46571 22 11.1367 22H12.8633C15.5343 22 16.8698 22 17.7357 21.1865C18.6017 20.373 18.685 19.0401 18.8516 16.3743Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 6H21M16 6L15.3778 4.34082C15.0007 3.33524 14.8122 2.83245 14.4402 2.50292C14.3213 2.39765 14.1904 2.3069 14.0501 2.2326C13.6109 2 13.074 2 12 2C10.926 2 10.3891 2 9.9499 2.2326C9.8096 2.3069 9.67865 2.39765 9.55982 2.50292C9.18783 2.83245 8.99928 3.33524 8.62219 4.34082L8 6M16 6H8M3 6H8", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9.5 11V17M14.5 11V17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], ol = [
  ["path", { d: "M18 20C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M4 6.84771V17.1523C4 18.7454 4 19.542 4.4645 20.0976C4.92899 20.6531 5.71415 20.7956 7.28446 21.0806L10.2845 21.6251C12.4701 22.0217 13.563 22.2201 14.2815 21.6215C15 21.023 15 19.9142 15 17.6968V6.30325C15 4.08578 15 2.97704 14.2815 2.37849C13.563 1.77994 12.4701 1.97827 10.2845 2.37495L7.28446 2.91941C5.71415 3.2044 4.92899 3.34689 4.4645 3.90244C4 4.45799 4 5.25457 4 6.84771Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M11.625 12H11.5M11.75 12C11.75 12.1381 11.6381 12.25 11.5 12.25C11.3619 12.25 11.25 12.1381 11.25 12C11.25 11.8619 11.3619 11.75 11.5 11.75C11.6381 11.75 11.75 11.8619 11.75 12Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }]
], ll = [
  ["path", { d: "M16 6C16 6.55228 15.5523 7 15 7C14.4477 7 14 6.55228 14 6C14 5.44772 14.4477 5 15 5C15.5523 5 16 5.44772 16 6Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 6C10 6.55228 9.55228 7 9 7C8.44772 7 8 6.55228 8 6C8 5.44772 8.44772 5 9 5C9.55228 5 10 5.44772 10 6Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M16 18C16 18.5523 15.5523 19 15 19C14.4477 19 14 18.5523 14 18C14 17.4477 14.4477 17 15 17C15.5523 17 16 17.4477 16 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M16 12C16 12.5523 15.5523 13 15 13C14.4477 13 14 12.5523 14 12C14 11.4477 14.4477 11 15 11C15.5523 11 16 11.4477 16 12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M10 18C10 18.5523 9.55228 19 9 19C8.44772 19 8 18.5523 8 18C8 17.4477 8.44772 17 9 17C9.55228 17 10 17.4477 10 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M10 12C10 12.5523 9.55228 13 9 13C8.44772 13 8 12.5523 8 12C8 11.4477 8.44772 11 9 11C9.55228 11 10 11.4477 10 12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
], Ys = [
  ["path", { d: "M3 22V7C3 4.64298 3 3.46447 3.73223 2.73223C4.46447 2 5.64298 2 8 2H11C13.357 2 14.5355 2 15.2678 2.73223C16 3.46447 16 4.64298 16 7V22", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M2 22H17", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3 11H16", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M21 8.52662L21.4472 8.30539C21.7162 8.17234 21.8507 8.10582 21.9253 7.98628C22 7.86674 22 7.71799 22 7.42048V6.72636C22 6.0826 22 5.76071 21.8255 5.61265C21.7702 5.5658 21.7053 5.53144 21.6353 5.51197C21.414 5.45041 21.1433 5.62896 20.6018 5.98606C19.9072 6.44425 19.5598 6.67335 19.3385 7.0001C19.265 7.10863 19.2025 7.2241 19.152 7.34482C19 7.70824 19 8.12125 19 8.94727V10.5797C19 10.8118 19.1902 11 19.4248 11C19.7722 11 20.0846 10.7907 20.2136 10.4716L21 8.52662Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M19.4778 11C19.6789 12.3863 20.1452 13.9698 19.9555 15.3799C19.7838 16.657 18.7725 17.6876 17.4425 17.9412C17.1343 18 16.7562 18 16 18", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M10.25 14L8.30434 15.917C8.06684 16.1736 7.94808 16.3019 8.02165 16.401C8.09522 16.5 8.30931 16.5 8.73747 16.5H10.2625C10.6907 16.5 10.9048 16.5 10.9783 16.599C11.0519 16.6981 10.9332 16.8264 10.6957 17.083L8.73747 19", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
], cl = [
  ["path", { d: "M13 20.3025C12.1525 20.6505 11.1746 20.5389 10.4107 19.9677C7.58942 17.858 2 13.0348 2 8.69444C2 5.82563 4.10526 3.5 7 3.5C8.5 3.5 10 4 12 6C14 4 15.5 3.5 17 3.5C19.8947 3.5 22 5.82563 22 8.69444C22 9.12591 21.9448 9.56214 21.8425 10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M14 17C14 17 15 17 16 19C16 19 19.1765 14 22 13", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Qi = [
  ["path", { d: "M3 16L7.46967 11.5303C7.80923 11.1908 8.26978 11 8.75 11C9.23022 11 9.69077 11.1908 10.0303 11.5303L14 15.5M15.5 17L14 15.5M21 16L18.5303 13.5303C18.1908 13.1908 17.7302 13 17.25 13C16.7698 13 16.3092 13.1908 15.9697 13.5303L14 15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 2.5C7.77027 2.5 5.6554 2.5 4.25276 3.69797C4.05358 3.86808 3.86808 4.05358 3.69797 4.25276C2.5 5.6554 2.5 7.77027 2.5 12C2.5 16.2297 2.5 18.3446 3.69797 19.7472C3.86808 19.9464 4.05358 20.1319 4.25276 20.302C5.6554 21.5 7.77027 21.5 12 21.5C16.2297 21.5 18.3446 21.5 19.7472 20.302C19.9464 20.1319 20.1319 19.9464 20.302 19.7472C21.5 18.3446 21.5 16.2297 21.5 12", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M15.5 5.5C16.0898 4.89316 17.6597 2.5 18.5 2.5C19.3403 2.5 20.9102 4.89316 21.5 5.5M18.5 3V9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], dl = [
  ["path", { d: "M8.64298 3.14559L6.93816 3.93362C4.31272 5.14719 3 5.75397 3 6.75C3 7.74603 4.31272 8.35281 6.93817 9.56638L8.64298 10.3544C10.2952 11.1181 11.1214 11.5 12 11.5C12.8786 11.5 13.7048 11.1181 15.357 10.3544L17.0618 9.56638C19.6873 8.35281 21 7.74603 21 6.75C21 5.75397 19.6873 5.14719 17.0618 3.93362L15.357 3.14559C13.7048 2.38186 12.8786 2 12 2C11.1214 2 10.2952 2.38186 8.64298 3.14559Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M20.788 11.0972C20.9293 11.2959 21 11.5031 21 11.7309C21 12.7127 19.6873 13.3109 17.0618 14.5072L15.357 15.284C13.7048 16.0368 12.8786 16.4133 12 16.4133C11.1214 16.4133 10.2952 16.0368 8.64298 15.284L6.93817 14.5072C4.31272 13.3109 3 12.7127 3 11.7309C3 11.5031 3.07067 11.2959 3.212 11.0972", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M20.3767 16.2661C20.7922 16.5971 21 16.927 21 17.3176C21 18.2995 19.6873 18.8976 17.0618 20.0939L15.357 20.8707C13.7048 21.6236 12.8786 22 12 22C11.1214 22 10.2952 21.6236 8.64298 20.8707L6.93817 20.0939C4.31272 18.8976 3 18.2995 3 17.3176C3 16.927 3.20778 16.5971 3.62334 16.2661", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], ul = [
  ["path", { d: "M11.0991 3.00012C7.45013 3.00669 5.53932 3.09629 4.31817 4.31764C3.00034 5.63568 3.00034 7.75704 3.00034 11.9997C3.00034 16.2424 3.00034 18.3638 4.31817 19.6818C5.63599 20.9999 7.75701 20.9999 11.9991 20.9999C16.241 20.9999 18.3621 20.9999 19.6799 19.6818C20.901 18.4605 20.9906 16.5493 20.9972 12.8998", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M20.556 3.49612L11.0487 13.0586M20.556 3.49612C20.062 3.00151 16.7343 3.04761 16.0308 3.05762M20.556 3.49612C21.05 3.99074 21.0039 7.32273 20.9939 8.02714", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], er = [
  ["path", { d: "M6.00449 12.5V12M18.0045 12.5V12M12.0045 12.5V12M7.00449 12.5C7.00449 11.9477 6.55677 11.5 6.00449 11.5C5.4522 11.5 5.00449 11.9477 5.00449 12.5C5.00449 13.0523 5.4522 13.5 6.00449 13.5C6.55677 13.5 7.00449 13.0523 7.00449 12.5ZM19.0045 12.5C19.0045 11.9477 18.5568 11.5 18.0045 11.5C17.4522 11.5 17.0045 11.9477 17.0045 12.5C17.0045 13.0523 17.4522 13.5 18.0045 13.5C18.5568 13.5 19.0045 13.0523 19.0045 12.5ZM13.0045 12.5C13.0045 11.9477 12.5568 11.5 12.0045 11.5C11.4522 11.5 11.0045 11.9477 11.0045 12.5C11.0045 13.0523 11.4522 13.5 12.0045 13.5C12.5568 13.5 13.0045 13.0523 13.0045 12.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], tr = [
  ["path", { d: "M7 9.5C7 10.8807 5.88071 12 4.5 12C3.11929 12 2 10.8807 2 9.5C2 8.11929 3.11929 7 4.5 7C5.88071 7 7 8.11929 7 9.5ZM7 9.5V2C7.33333 2.5 7.6 4.6 10 5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "10.5", cy: "19.5", r: "2.5", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "20", cy: "18", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M13 19.5L13 11C13 10.09 13 9.63502 13.2466 9.35248C13.4932 9.06993 13.9938 9.00163 14.9949 8.86504C18.0085 8.45385 20.2013 7.19797 21.3696 6.42937C21.6498 6.24509 21.7898 6.15295 21.8949 6.20961C22 6.26627 22 6.43179 22 6.76283V17.9259", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M13 13C17.8 13 21 10.6667 22 10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], fl = [
  ["path", { d: "M15.5 18C15.5 19.933 13.933 21.5 12 21.5C10.067 21.5 8.5 19.933 8.5 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19.2311 18H4.76887C3.79195 18 3 17.208 3 16.2311C3 15.762 3.18636 15.3121 3.51809 14.9803L4.12132 14.3771C4.68393 13.8145 5 13.0514 5 12.2558V9.5C5 5.63401 8.13401 2.5 12 2.5C15.866 2.5 19 5.634 19 9.5V12.2558C19 13.0514 19.3161 13.8145 19.8787 14.3771L20.4819 14.9803C20.8136 15.3121 21 15.762 21 16.2311C21 17.208 20.208 18 19.2311 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], zt = [
  ["path", { d: "M15.2141 5.98239L16.6158 4.58063C17.39 3.80646 18.6452 3.80646 19.4194 4.58063C20.1935 5.3548 20.1935 6.60998 19.4194 7.38415L18.0176 8.78591M15.2141 5.98239L6.98023 14.2163C5.93493 15.2616 5.41226 15.7842 5.05637 16.4211C4.70047 17.058 4.3424 18.5619 4 20C5.43809 19.6576 6.94199 19.2995 7.57889 18.9436C8.21579 18.5877 8.73844 18.0651 9.78375 17.0198L18.0176 8.78591M15.2141 5.98239L18.0176 8.78591", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M11 20H17", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], ml = [
  ["path", { d: "M7.5 8C6.95863 8.1281 6.49932 8.14239 5.99268 8.45891C5.07234 9.03388 4.85108 9.71674 5.08821 10.7612C5.94028 14.5139 9.48599 18.0596 13.2388 18.9117C14.2834 19.1489 14.9661 18.928 15.5416 18.0077C15.8411 17.5288 15.8716 17.0081 16 16.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 7.79915C12.1776 7.77794 12.3182 7.74034 12.4295 7.68235C13.3997 7.17686 13.9291 5.53361 14.4498 4.60009C14.9311 3.73715 15.1718 3.30567 15.7379 3.10227C16.3041 2.89888 16.6448 3.02205 17.3262 3.26839C18.9197 3.8445 20.1555 5.08032 20.7316 6.6738C20.9779 7.35521 21.1011 7.69591 20.8977 8.26204C20.6943 8.82817 20.2628 9.06884 19.3999 9.55018C18.4608 10.074 16.7954 10.6108 16.2905 11.5898C16.2345 11.6983 16.1978 11.8327 16.1769 12", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3 21L8 16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3 3L21 21", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], nr = [
  ["path", { d: "M3 21L8 16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13.2585 18.8714C9.51516 18.0215 5.97844 14.4848 5.12853 10.7415C4.99399 10.1489 4.92672 9.85266 5.12161 9.37197C5.3165 8.89129 5.55457 8.74255 6.03071 8.44509C7.10705 7.77265 8.27254 7.55888 9.48209 7.66586C11.1793 7.81598 12.0279 7.89104 12.4512 7.67048C12.8746 7.44991 13.1622 6.93417 13.7376 5.90269L14.4664 4.59604C14.9465 3.73528 15.1866 3.3049 15.7513 3.10202C16.316 2.89913 16.6558 3.02199 17.3355 3.26771C18.9249 3.84236 20.1576 5.07505 20.7323 6.66449C20.978 7.34417 21.1009 7.68401 20.898 8.2487C20.6951 8.8134 20.2647 9.05346 19.4039 9.53358L18.0672 10.2792C17.0376 10.8534 16.5229 11.1406 16.3024 11.568C16.0819 11.9955 16.162 12.8256 16.3221 14.4859C16.4399 15.7068 16.2369 16.88 15.5555 17.9697C15.2577 18.4458 15.1088 18.6839 14.6283 18.8786C14.1477 19.0733 13.8513 19.006 13.2585 18.8714Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], hl = [
  ["path", { d: "M15.5 2V6M8.5 6V2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6.00446 7.61331C5.93719 6.74273 6.63957 6 7.53014 6H16.4699C17.3604 6 18.0628 6.74273 17.9955 7.61331L17.8117 9.99197C17.6796 11.7019 17.1011 13.3498 16.132 14.7773L15.5312 15.6622C14.9638 16.4979 14.0077 17 12.9838 17H11.0162C9.99228 17 9.03617 16.4979 8.46881 15.6622L7.86803 14.7773C6.89885 13.3498 6.32041 11.7019 6.18827 9.99197L6.00446 7.61331Z", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 17V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M11 9H13", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], pl = [
  ["path", { d: "M12.828 6.00096C12.9388 5.68791 12.999 5.35099 12.999 5C12.999 3.34315 11.6559 2 9.99904 2C8.34219 2 6.99904 3.34315 6.99904 5C6.99904 5.35099 7.05932 5.68791 7.17008 6.00096C4.88532 6.0093 3.66601 6.09039 2.87772 6.87868C2.08951 7.66689 2.00836 8.88603 2 11.1704C2.31251 11.06 2.64876 11 2.99904 11C4.6559 11 5.99904 12.3431 5.99904 14C5.99904 15.6569 4.6559 17 2.99904 17C2.64876 17 2.31251 16.94 2 16.8296C2.00836 19.114 2.08951 20.3331 2.87772 21.1213C3.66593 21.9095 4.88508 21.9907 7.16941 21.999C7.05908 21.6865 6.99904 21.3503 6.99904 21C6.99904 19.3431 8.34219 18 9.99904 18C11.6559 18 12.999 19.3431 12.999 21C12.999 21.3503 12.939 21.6865 12.8287 21.999C15.113 21.9907 16.3322 21.9095 17.1204 21.1213C17.9086 20.333 17.9897 19.1137 17.9981 16.829C18.3111 16.9397 18.648 17 18.999 17C20.6559 17 21.999 15.6569 21.999 14C21.999 12.3431 20.6559 11 18.999 11C18.648 11 18.3111 11.0603 17.9981 11.171C17.9897 8.88627 17.9086 7.66697 17.1204 6.87868C16.3321 6.09039 15.1128 6.0093 12.828 6.00096Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], gl = [
  ["path", { d: "M5.17157 3.17148C4 4.34305 4 6.22867 4 9.99991L4 13.9999C4 17.7711 4 19.6568 5.17157 20.8283M5.17157 3.17148C6.34315 1.99991 8.22876 1.99991 12 1.99991C15.7712 1.99991 17.6569 1.99991 18.8284 3.17148M5.17157 3.17148C5.17157 3.17148 5.17157 3.17148 5.17157 3.17148ZM5.17157 20.8283C6.34315 21.9999 8.22876 21.9999 12 21.9999C15.7712 21.9999 17.6569 21.9999 18.8284 20.8283M5.17157 20.8283C5.17157 20.8283 5.17157 20.8283 5.17157 20.8283ZM18.8284 20.8283C20 19.6568 20 17.7711 20 13.9999L20 9.99991C20 6.22867 20 4.34305 18.8284 3.17148M18.8284 20.8283C18.8284 20.8283 18.8284 20.8283 18.8284 20.8283ZM18.8284 3.17148C18.8284 3.17148 18.8284 3.17148 18.8284 3.17148Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 10.9999L12 12.9999", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 5.49991L12 7.49991", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 16.4999L12 18.4999", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], sr = [
  ["path", { d: "M20.0071 14.5662L19.3587 14.1731C18.7986 13.8508 18.3579 13.3564 18.102 12.7634L15.68 7.15102C15.5927 6.94865 15.4729 6.77988 15.328 6.64097C14.6876 6.02689 13.5808 6.28697 13.0432 6.99226C12.0506 8.29448 13.3839 9.52751 13.1022 10.6133L5.35908 6.26089C3.55799 5.28913 2.0024 7.87074 3.79277 9.06333L8.37607 11.6124C7.4934 12.765 5.25512 18.3551 8.12341 20.0599C8.28646 20.1568 8.4672 20.2213 8.64852 20.2773C8.76516 20.3134 8.88186 20.3496 8.99761 20.3857C9.8979 20.6667 11.6003 21.02 12.7668 20.9182C13.9811 20.8123 14.7421 21.4597 15.68 21.9995", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9.36184 4.96447C9.75873 5.36011 11.4854 5.24597 12.1223 5.16653M9.36184 4.96447C8.96494 4.56883 8.95358 2.63679 9.03328 2.0019M9.36184 4.96447C10.3829 3.19624 14.4425 0.375691 18.4708 3.19624C20.4175 4.55924 20.6922 5.4182 21 5.99362", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], xl = [
  ["path", { d: "M18 20.5H6C4.11438 20.5 3.17157 20.5 2.58579 19.9142C2 19.3284 2 18.3856 2 16.5C2 14.6144 2 13.6716 2.58579 13.0858C3.17157 12.5 4.11438 12.5 6 12.5H18C19.8856 12.5 20.8284 12.5 21.4142 13.0858C22 13.6716 22 14.6144 22 16.5C22 18.3856 22 19.3284 21.4142 19.9142C20.8284 20.5 19.8856 20.5 18 20.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 12.5V10.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M6 16.5H10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M9.5 7.3647C10.2106 6.7981 11.0929 6.49038 12.0018 6.4922C12.9106 6.49401 13.7917 6.80527 14.5 7.3747M7 4.255C8.4189 3.11897 10.1824 2.5 12 2.5C13.8176 2.5 15.5811 3.11897 17 4.255", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M18.125 16.5H18M18.25 16.5C18.25 16.6381 18.1381 16.75 18 16.75C17.8619 16.75 17.75 16.6381 17.75 16.5C17.75 16.3619 17.8619 16.25 18 16.25C18.1381 16.25 18.25 16.3619 18.25 16.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M14.125 16.5H14M14.25 16.5C14.25 16.6381 14.1381 16.75 14 16.75C13.8619 16.75 13.75 16.6381 13.75 16.5C13.75 16.3619 13.8619 16.25 14 16.25C14.1381 16.25 14.25 16.3619 14.25 16.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
], ys = [
  ["path", { d: "M3.95631 10.5829L3.03254 9.07084C2.74505 8.60024 2.7389 8.00978 3.01652 7.5333L3.63533 6.47124C3.90953 6.00064 4.41721 5.71571 4.96162 5.7269L6.69131 5.76245C6.92616 5.76728 7.15379 5.68727 7.34333 5.54846C7.79531 5.21745 8.28334 4.93276 8.80042 4.70139C9.01191 4.60675 9.19222 4.45165 9.30469 4.24903L10.1203 2.77965C10.3847 2.30328 10.8865 2.00781 11.4312 2.00781H12.6937C13.2384 2.00781 13.7403 2.30329 14.0047 2.77966L14.8202 4.24902C14.9327 4.45165 15.113 4.60675 15.3245 4.70139C15.8416 4.93274 16.3296 5.2174 16.7815 5.54838C16.9711 5.68718 17.1987 5.76718 17.4336 5.76235L19.1634 5.72676C19.7078 5.71557 20.2155 6.00049 20.4897 6.47111L21.1085 7.53314C21.3862 8.00963 21.38 8.60009 21.0925 9.07068L20.1687 10.5828C20.0481 10.7803 20.002 11.0134 20.0235 11.2439C20.0707 11.7486 20.0707 12.267 20.0235 12.7717C20.002 13.0022 20.0481 13.2353 20.1687 13.4329L21.0924 14.9448C21.3799 15.4154 21.3861 16.0058 21.1084 16.4823L20.4896 17.5444C20.2154 18.015 19.7077 18.2999 19.1633 18.2887L17.4338 18.2531C17.1989 18.2483 16.9713 18.3283 16.7817 18.4671C16.3297 18.7982 15.8416 19.0829 15.3245 19.3142C15.113 19.4089 14.9327 19.564 14.8202 19.7666L14.0047 21.236C13.7403 21.7123 13.2384 22.0078 12.6937 22.0078H11.4312C10.8866 22.0078 10.3847 21.7123 10.1203 21.236L9.30468 19.7665C9.19222 19.5639 9.01191 19.4088 8.80042 19.3142C8.28329 19.0828 7.79519 18.798 7.34316 18.467C7.15362 18.3282 6.92597 18.2482 6.69111 18.253L4.96175 18.2886C4.41733 18.2998 3.90963 18.0148 3.63543 17.5442L3.01663 16.4822C2.739 16.0057 2.74515 15.4152 3.03264 14.9446L3.95631 13.4327C4.07699 13.2351 4.12309 13.002 4.10154 12.7715C4.05437 12.267 4.05438 11.7486 4.10154 11.244C4.12308 11.0135 4.07699 10.7805 3.95631 10.5829Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "12.0625", cy: "12.0078", r: "3.5", stroke: "currentColor", strokeWidth: "1.5", key: "1" }]
], yl = [
  ["path", { d: "M14.5 2H9.5C6.67157 2 5.25736 2 4.37868 2.87868C3.5 3.75736 3.5 5.17157 3.5 8V16C3.5 18.8284 3.5 20.2426 4.37868 21.1213C5.25736 22 6.67157 22 9.5 22H14.5C17.3284 22 18.7426 22 19.6213 21.1213C20.5 20.2426 20.5 18.8284 20.5 16V8C20.5 5.17157 20.5 3.75736 19.6213 2.87868C18.7426 2 17.3284 2 14.5 2Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12.125 19H12M12.25 19C12.25 19.1381 12.1381 19.25 12 19.25C11.8619 19.25 11.75 19.1381 11.75 19C11.75 18.8619 11.8619 18.75 12 18.75C12.1381 18.75 12.25 18.8619 12.25 19Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], fn = [
  ["path", { d: "M19.439 15.439C20.3636 14.5212 21.0775 13.6091 21.544 12.955C21.848 12.5287 22 12.3155 22 12C22 11.6845 21.848 11.4713 21.544 11.045C20.1779 9.12944 16.6892 5 12 5C11.0922 5 10.2294 5.15476 9.41827 5.41827M6.74742 6.74742C4.73118 8.1072 3.24215 9.94266 2.45604 11.045C2.15201 11.4713 2 11.6845 2 12C2 12.3155 2.15201 12.5287 2.45604 12.955C3.8221 14.8706 7.31078 19 12 19C13.9908 19 15.7651 18.2557 17.2526 17.2526", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9.85786 10C9.32783 10.53 9 11.2623 9 12.0711C9 13.6887 10.3113 15 11.9289 15C12.7377 15 13.47 14.6722 14 14.1421", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3 3L21 21", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Xn = [
  ["path", { d: "M21.544 11.045C21.848 11.4713 22 11.6845 22 12C22 12.3155 21.848 12.5287 21.544 12.955C20.1779 14.8706 16.6892 19 12 19C7.31078 19 3.8221 14.8706 2.45604 12.955C2.15201 12.5287 2 12.3155 2 12C2 11.6845 2.15201 11.4713 2.45604 11.045C3.8221 9.12944 7.31078 5 12 5C16.6892 5 20.1779 9.12944 21.544 11.045Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "1" }]
], bl = [
  ["path", { d: "M6 12.5L7.73811 9.89287C7.91034 9.63452 8.14035 9.41983 8.40993 9.26578L10.599 8.01487C11.1619 7.69323 11.8483 7.67417 12.4282 7.9641C13.0851 8.29255 13.4658 8.98636 13.7461 9.66522C14.2069 10.7814 15.3984 12 18 12", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13 9L11.7772 14.5951M10.5 8.5L9.77457 11.7645C9.6069 12.519 9.88897 13.3025 10.4991 13.777L14 16.5L15.5 21", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9.5 16L9 17.5L6.5 20.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M15 4.5C15 5.32843 14.3284 6 13.5 6C12.6716 6 12 5.32843 12 4.5C12 3.67157 12.6716 3 13.5 3C14.3284 3 15 3.67157 15 4.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], vl = [
  ["path", { d: "M6 5.5C6 4.56538 6 4.09808 6.20096 3.75C6.33261 3.52197 6.52197 3.33261 6.75 3.20096C7.09808 3 7.56538 3 8.5 3H11.5C12.4346 3 12.9019 3 13.25 3.20096C13.478 3.33261 13.6674 3.52197 13.799 3.75C14 4.09808 14 4.56538 14 5.5C14 6.43462 14 6.90192 13.799 7.25C13.6674 7.47803 13.478 7.66739 13.25 7.79904C12.9019 8 12.4346 8 11.5 8H8.5C7.56538 8 7.09808 8 6.75 7.79904C6.52197 7.66739 6.33261 7.47803 6.20096 7.25C6 6.90192 6 6.43462 6 5.5Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6 15.5C6 14.5654 6 14.0981 6.20096 13.75C6.33261 13.522 6.52197 13.3326 6.75 13.201C7.09808 13 7.56538 13 8.5 13H11.5C12.4346 13 12.9019 13 13.25 13.201C13.478 13.3326 13.6674 13.522 13.799 13.75C14 14.0981 14 14.5654 14 15.5C14 16.4346 14 16.9019 13.799 17.25C13.6674 17.478 13.478 17.6674 13.25 17.799C12.9019 18 12.4346 18 11.5 18H8.5C7.56538 18 7.09808 18 6.75 17.799C6.52197 17.6674 6.33261 17.478 6.20096 17.25C6 16.9019 6 16.4346 6 15.5Z", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M20.8398 17.1408C21.6133 16.3673 22 15.9806 22 15.5C22 15.0194 21.6133 14.6327 20.8398 13.8592L20.6408 13.6602C19.8673 12.8867 19.4806 12.5 19 12.5C18.5194 12.5 18.1327 12.8867 17.3592 13.6602L17.1602 13.8592C16.3867 14.6327 16 15.0194 16 15.5C16 15.9806 16.3867 16.3673 17.1602 17.1408L17.3592 17.3398C18.1327 18.1133 18.5194 18.5 19 18.5C19.4806 18.5 19.8673 18.1133 20.6408 17.3398L20.8398 17.1408Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M6.006 5.5H2.00781M2.00781 5.5V2M2.00781 5.5V12C2.00781 13.1037 1.85651 14.4679 2.89627 15.1629C3.40049 15.5 4.1024 15.5 5.50623 15.5M14.0024 15.5H16.0015M19.0001 12.5V9.5C19.0001 7.61438 19.0001 6.67157 18.4146 6.08579C17.8291 5.5 16.8867 5.5 15.0019 5.5H14.0024", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M22.0001 22C21.0682 22 20.6023 22 20.2348 21.8695C19.7447 21.6955 19.3554 21.3618 19.1524 20.9417C19.0001 20.6267 19.0001 20.2273 19.0001 19.4286V19", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
];
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Canonical Asset URL Resolver Utility
 * Ensures custom vehicle PNG/JPEG/SVG assets, brand logos, and media files
 * resolve correctly across household devices, reverse proxies, and wall kiosks.
 */
function Cl(e, t) {
  if (!e || typeof e != "string")
    return;
  const n = e.trim();
  if (!n)
    return;
  if (n.startsWith("data:") || n.startsWith("blob:"))
    return n;
  const i = (a) => a;
  if (n.startsWith("http://") || n.startsWith("https://"))
    return i(n);
  const r = n.startsWith("/") ? n : `/${n}`;
  if (r.startsWith("/local/")) {
    const a = $i() || Ri(), l = (a == null ? void 0 : a.serverUrl) || (a == null ? void 0 : a.server_url) || (a == null ? void 0 : a.httpUrl);
    if (l) {
      const o = _a(l).replace(/\/+$/, "").replace(/\/api\/websocket\/?$/, "").replace(/^ws/, "http");
      return i(`${o}${r}`);
    }
  }
  return i(r);
}
const Yn = "none";
function kl(e) {
  const t = e == null ? void 0 : e.proCarPictures;
  return !t || typeof t != "object" ? {} : Object.fromEntries(Object.entries(t).filter((n) => typeof n[1] == "string" && n[1] !== ""));
}
function wl(e, t, n) {
  const i = e ?? {}, r = i.proCarPictures && typeof i.proCarPictures == "object" ? i.proCarPictures : {};
  return { ...i, proCarPictures: { ...r, [t]: n } };
}
function jl(e, t, n) {
  return t ? t === Yn ? { ...e, picture: null, uploadedPicture: null } : { ...e, uploadedPicture: n(t) } : e;
}
const ir = (e) => e.startsWith("device.") ? e.slice(7) : e;
function Nl({ label: e, source: t, onSource: n, onUpload: i, busy: r, error: a }) {
  const l = (o, c, d, m) => /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: t === o ? "primary" : "secondary", "aria-pressed": t === o, isDisabled: r, onPress: m, className: "gap-1.5 text-xs", children: [
    /* @__PURE__ */ s.jsx(T, { icon: d, size: 14 }),
    c
  ] });
  return /* @__PURE__ */ s.jsxs("div", { role: "group", "aria-label": e, className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ s.jsx("span", { className: "text-xs font-medium text-muted", children: e }),
    /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
      l("entity", "From the car", ps, () => n("entity")),
      /* @__PURE__ */ s.jsx(zi, { acceptedFileTypes: ["image/png", "image/jpeg", "image/webp"], onSelect: (o) => (o == null ? void 0 : o[0]) && i(o[0]), children: l("upload", r ? "Uploading…" : "Upload your own…", Qi, () => {
      }) }),
      l("none", "None", Mi, () => n("none"))
    ] }),
    a ? /* @__PURE__ */ s.jsx("span", { className: "text-xs text-[hsl(4_82%_54%)]", children: a }) : null
  ] });
}
function Sl(e, t = {}) {
  const { call: n, setOptimistic: i } = La(), r = u.useRef({ onLocal: e, opts: t });
  return r.current = { onLocal: e, opts: t }, u.useCallback(
    (a, l) => {
      const o = $a(a.model, l, a.targets, r.current.opts);
      o.local && r.current.onLocal(a.key, o.local);
      for (const c of o.calls)
        c.optimistic && i(c.entityId, c.optimistic.state, c.optimistic.attributes), n(c.domain, c.service, c.data, c.entityId);
    },
    [n, i]
  );
}
const Js = 800;
function rr({
  name: e,
  locked: t,
  available: n,
  onLock: i,
  onUnlock: r,
  compact: a,
  full: l,
  className: o
}) {
  const [c, d] = u.useState(!1), [m, h] = u.useState(!1), g = u.useRef(void 0), f = u.useRef(void 0), b = u.useRef(!1), R = u.useRef(!1);
  u.useEffect(
    () => () => {
      window.clearTimeout(g.current), window.clearTimeout(f.current);
    },
    []
  ), u.useEffect(() => {
    d(!1), h(!1);
  }, [t]);
  const k = () => {
    window.clearTimeout(g.current), g.current = window.setTimeout(() => d(!1), 4e3);
  };
  if (!n) return null;
  const x = t ? c ? a ? "Hold" : "Hold to unlock" : "Unlock" : "Lock";
  return /* @__PURE__ */ s.jsxs(
    z,
    {
      size: "sm",
      variant: t && !c ? "secondary" : "primary",
      "data-tile-control": "",
      "aria-label": `${e}: ${t ? c ? "press and hold to unlock" : "unlock" : "lock"}`,
      onPressStart: () => {
        b.current = !1, !(!t || !c) && (window.clearTimeout(g.current), R.current = !0, h(!0), f.current = window.setTimeout(() => {
          b.current = !0, R.current = !1, h(!1), r();
        }, Js));
      },
      onPressEnd: () => {
        R.current && (R.current = !1, window.clearTimeout(f.current), h(!1), b.current || k());
      },
      onPress: () => {
        if (b.current) {
          b.current = !1;
          return;
        }
        if (!t) return i();
        c || (d(!0), k());
      },
      className: J("relative min-w-0 shrink-0 overflow-hidden rounded-full font-semibold", a ? "h-8 px-3 text-[12px]" : "h-9 px-4 text-[13px]", l && "w-full", o),
      style: t ? c ? { background: "color-mix(in srgb, hsl(36 95% 50%) 40%, var(--surface))", color: "hsl(30 70% 16%)" } : void 0 : { background: et, color: "white" },
      children: [
        t && c ? /* @__PURE__ */ s.jsx("span", { "aria-hidden": !0, className: "absolute inset-y-0 left-0 bg-[hsl(36_95%_50%)]", style: { width: m ? "100%" : "0%", transition: m ? `width ${Js}ms linear` : "width 150ms ease-out" } }) : null,
        /* @__PURE__ */ s.jsx("span", { className: "relative", children: x })
      ]
    }
  );
}
function _l({ e, size: t, act: n }) {
  const i = Ra(e), r = /* @__PURE__ */ s.jsx(
    rr,
    {
      name: e.name,
      locked: e.state === "locked",
      available: e.available,
      onLock: () => n({ type: "lock", cmd: "lock" }),
      onUnlock: () => n({ type: "lock", cmd: "unlock" }),
      compact: t === "xs",
      full: t !== "xs" && t !== "w"
    }
  ), a = e.available ? { background: `linear-gradient(160deg, color-mix(in srgb, ${i.hue} ${i.safe ? 10 : 18}%, var(--surface)), var(--surface) 70%)` } : void 0, l = (o) => /* @__PURE__ */ s.jsx("span", { className: J("font-semibold leading-none tracking-[-0.02em]", o), style: { color: i.hue }, children: i.word });
  return /* @__PURE__ */ s.jsx(
    cs,
    {
      size: t,
      label: e.name,
      name: t === "xs" ? i.word : e.name,
      className: J(!e.available && "pro-surface opacity-60", e.available && "shadow-[0_1px_2px_rgba(0,0,0,0.06)]"),
      style: a,
      state: t === "xs" ? e.name : l(t === "s" ? "text-[22px]" : t === "l" ? "text-[34px]" : "text-[24px]"),
      detail: /* @__PURE__ */ s.jsxs("span", { className: "flex flex-wrap items-center gap-x-2", children: [
        Ma(e),
        /* @__PURE__ */ s.jsx(cn, { battery: e.battery, always: t === "l" })
      ] }),
      visual: (o) => t === "xs" || t === "w" ? null : /* @__PURE__ */ s.jsx(Ei, { icon: i.icon, hue: i.hue, px: t === "s" ? 34 : Math.round(o * 0.45) }),
      aside: t === "xs" || t === "w" ? r : t === "s" ? /* @__PURE__ */ s.jsx(cn, { battery: e.battery }) : void 0,
      strip: t === "s" || t === "t" || t === "l" ? r : void 0
    }
  );
}
function Ll({ e, size: t }) {
  const n = Ea(e), i = e.events.length, r = e.available ? i ? `${i}× in 6 h` : "None in 6 h" : "";
  return /* @__PURE__ */ s.jsx(
    cs,
    {
      size: t,
      label: e.name,
      name: e.name,
      className: J("pro-surface", !e.available && "opacity-60"),
      state: /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx("span", { className: "font-semibold", style: { color: e.isOn && e.available ? Rn : void 0 }, children: n.word }),
        r && t !== "t" && t !== "l" ? /* @__PURE__ */ s.jsxs("span", { className: "opacity-80", children: [
          " · ",
          r
        ] }) : null
      ] }),
      detail: t === "t" || t === "l" ? `${n.detail}${r ? ` · ${r}` : ""}` : n.detail,
      visual: (a) => t === "w" ? null : /* @__PURE__ */ s.jsx(Ei, { icon: Ia(e), hue: e.isOn && e.available ? Rn : ft, px: t === "xs" ? 36 : t === "s" ? 34 : Math.round(a * 0.45), solid: e.isOn && e.available }),
      aside: /* @__PURE__ */ s.jsx(cn, { battery: e.battery }),
      strip: e.available ? /* @__PURE__ */ s.jsx(Aa, { times: e.events, hue: Rn, labels: t !== "s" }) : void 0
    }
  );
}
function $l({ s: e, px: t }) {
  const n = Ai(e), i = e.available ? n.alarm ? Vn : et : dn, r = e.available ? n.alarm ? "motion-safe:animate-[had-blink_0.5s_steps(2)_infinite]" : "motion-safe:animate-[had-blink_3s_ease-in-out_infinite]" : "", a = e.battery;
  return /* @__PURE__ */ s.jsxs("span", { "aria-hidden": !0, className: "relative grid shrink-0 place-items-center", style: { width: t, height: t }, children: [
    /* @__PURE__ */ s.jsx("span", { className: "absolute inset-[6%] rounded-full bg-[linear-gradient(160deg,hsl(0_0%_100%),hsl(220_10%_88%))] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35),inset_0_-3px_0_rgba(0,0,0,0.06)] dark:bg-[linear-gradient(160deg,hsl(225_8%_34%),hsl(225_10%_20%))]" }),
    /* @__PURE__ */ s.jsx("span", { className: "absolute inset-[22%] rounded-full border border-black/5 dark:border-white/10" }),
    /* @__PURE__ */ s.jsx("span", { className: J("relative rounded-full", r), style: { width: Math.max(6, t * 0.12), height: Math.max(6, t * 0.12), background: i, boxShadow: `0 0 ${Math.round(t * 0.12)}px ${i}` } }),
    /* @__PURE__ */ s.jsx(T, { icon: Da(e), size: Math.round(t * 0.16), className: "absolute bottom-[26%] opacity-35" }),
    a !== null && t >= 80 ? /* @__PURE__ */ s.jsx("span", { className: "absolute bottom-[10%] h-1 w-[34%] overflow-hidden rounded-full bg-black/10 dark:bg-white/15", children: /* @__PURE__ */ s.jsx("span", { className: "block h-full rounded-full", style: { width: `${a}%`, background: a <= 20 ? Vn : et } }) }) : null
  ] });
}
function Rl({ e, size: t }) {
  const n = Ai(e);
  return /* @__PURE__ */ s.jsx(
    cs,
    {
      size: t,
      label: e.name,
      name: e.name,
      className: J("pro-surface", n.alarm && "ring-2 ring-inset ring-[hsl(4_82%_54%)]"),
      state: /* @__PURE__ */ s.jsx("span", { style: { color: n.hue }, children: n.alarm || !e.available ? n.word : t === "xs" || t === "s" ? n.detail : n.word }),
      detail: /* @__PURE__ */ s.jsxs("span", { className: "flex flex-wrap items-center gap-x-2", children: [
        n.detail,
        e.battery !== null ? /* @__PURE__ */ s.jsx(cn, { battery: e.battery, always: !0 }) : null
      ] }),
      visual: (i) => /* @__PURE__ */ s.jsx($l, { s: e, px: t === "xs" ? 46 : t === "s" ? 58 : i })
    }
  );
}
const mn = "hsl(152 60% 42%)", Jn = "hsl(22 95% 56%)", Qs = (e) => e >= 60 ? `${Math.floor(e / 60)}h ${e % 60 ? `${e % 60}m` : ""}`.trim() : `${e}m`;
function ar(e) {
  return e.battery === null ? ft : e.charging === "charging" ? mn : e.battery <= 20 ? Vn : e.battery <= 35 ? dn : et;
}
function _t(e, t, n, i = !1) {
  const r = !e.available;
  switch (t) {
    case "battery":
      return {
        key: t,
        label: "Battery",
        value: e.battery === null ? "—" : `${e.battery}%`,
        sub: r ? "Asleep" : e.charging === "charging" ? `Charging${e.chargeMinutes ? ` · ${Qs(e.chargeMinutes)} to ${e.chargeLimit ?? 100}%` : ""}` : e.battery !== null && e.battery <= 20 ? "Low, charge soon" : e.charging === "plugged" ? "Plugged in" : "Not charging",
        icon: e.charging === "charging" ? Ys : sl,
        hue: ar(e),
        lit: e.charging === "charging"
      };
    case "range":
      return {
        key: t,
        label: "Range",
        value: e.rangeKm === null ? "—" : `${e.rangeKm} km`,
        sub: r ? "Asleep" : e.rangeKm !== null && e.rangeKm < 80 ? "Low range" : `${e.battery ?? "—"}% battery`,
        icon: gl,
        hue: e.rangeKm !== null && e.rangeKm < 80 ? dn : ft,
        lit: !1
      };
    case "charging": {
      const a = e.charging === "charging", l = e.can.charge && e.available && e.charging !== "unplugged" && e.charging !== null;
      return {
        key: t,
        label: "Charging",
        value: r ? "—" : a ? `${e.chargeKw ?? 0} kW` : e.charging === "plugged" ? "Plugged in" : "Unplugged",
        sub: r ? "Asleep" : a ? `${e.chargeMinutes ? `${Qs(e.chargeMinutes)} to ${e.chargeLimit ?? 100}%` : "Charging"}` : e.charging === "plugged" ? `Limit ${e.chargeLimit ?? 100}%` : "Not connected",
        icon: a ? Ys : hl,
        hue: a ? mn : e.charging === "plugged" ? et : ft,
        lit: a,
        control: l ? /* @__PURE__ */ s.jsx(z, { size: "sm", variant: a ? "secondary" : "primary", "data-tile-control": "", "aria-label": `${e.name}: ${a ? "stop" : "start"} charging`, onPress: () => n({ type: "charge", on: !a }), className: J("min-w-0 shrink-0 rounded-full font-semibold", i ? "h-8 px-3 text-[12px]" : "h-9 px-4 text-[13px]"), style: a ? void 0 : { background: mn, color: "white" }, children: a ? "Stop" : "Charge" }) : void 0
      };
    }
    case "lock":
      return {
        key: t,
        label: "Doors",
        value: e.locked === null ? "—" : e.locked ? "Locked" : "Unlocked",
        sub: r ? "Asleep" : e.lastChanged ? `${e.locked ? "Locked" : "Unlocked"} ${$s(e.lastChanged).toLowerCase()}` : "",
        icon: e.locked === !1 ? Ii : Oa,
        hue: e.locked === null ? ft : e.locked ? et : dn,
        lit: e.locked === !1,
        control: e.can.lock ? /* @__PURE__ */ s.jsx(rr, { name: e.name, locked: !!e.locked, available: e.available && e.locked !== null, onLock: () => n({ type: "lock", cmd: "lock" }), onUnlock: () => n({ type: "lock", cmd: "unlock" }), compact: i }) : void 0
      };
    case "climate": {
      const a = !!e.climateOn;
      return {
        key: t,
        label: "Climate",
        value: e.cabinTemp === null ? "—" : `${e.cabinTemp.toFixed(1)}°`,
        sub: r ? "Asleep" : a ? `Heating to ${e.climateTarget ?? 21}°` : "Climate off",
        icon: us,
        hue: a ? Jn : ft,
        lit: a,
        control: e.can.climate && e.available && e.climateOn !== null ? /* @__PURE__ */ s.jsx(z, { size: "sm", variant: a ? "secondary" : "primary", "data-tile-control": "", "aria-label": `${e.name}: climate ${a ? "off" : "on"}`, onPress: () => n({ type: "carClimate", on: !a }), className: J("min-w-0 shrink-0 rounded-full font-semibold", i ? "h-8 px-3 text-[12px]" : "h-9 px-4 text-[13px]"), style: a ? void 0 : { background: Jn, color: "white" }, children: a ? "Stop" : i ? "Heat" : "Precondition" }) : void 0
      };
    }
    default: {
      const a = e.location === "Home";
      return {
        key: t,
        label: "Location",
        value: e.location ?? "—",
        sub: r ? "Asleep" : e.lastChanged && !a ? `Since ${$s(e.lastChanged).toLowerCase()}` : a ? "Parked at home" : "",
        icon: a ? ds : Pa,
        hue: a ? et : "hsl(205 85% 55%)",
        lit: !a && e.location !== null
      };
    }
  }
}
function ei({ e, px: t, solid: n }) {
  const i = Math.round(t * 0.5);
  return /* @__PURE__ */ s.jsx("span", { "aria-hidden": !0, className: "grid shrink-0 place-items-center rounded-full", style: { width: t, height: t, background: n ? e.hue : `color-mix(in srgb, ${e.hue} 15%, transparent)`, color: n ? "white" : e.hue }, children: /* @__PURE__ */ s.jsx(T, { icon: e.icon, size: i, style: { width: i, height: i } }) });
}
function Ml({ c: e, act: t, px: n = 32 }) {
  const i = !!e.climateOn, r = e.available && e.climateOn !== null;
  return e.can.climate ? /* @__PURE__ */ s.jsx(
    z,
    {
      isIconOnly: !0,
      size: "sm",
      variant: i ? "primary" : "secondary",
      "data-tile-control": "",
      "aria-label": `${e.name}: ${i ? "stop preconditioning" : "precondition"}`,
      "aria-pressed": i,
      isDisabled: !r,
      onPress: () => t({ type: "carClimate", on: !i }),
      className: "min-w-0 shrink-0 rounded-full p-0",
      style: { width: n, height: n, ...i ? { background: Jn, color: "white" } : {} },
      children: /* @__PURE__ */ s.jsx(T, { icon: us, size: Math.round(n * 0.5) })
    }
  ) : null;
}
function El({ c: e, className: t }) {
  const n = e.uploadedPicture ?? e.picture;
  return /* @__PURE__ */ s.jsx("div", { "aria-hidden": !0, className: J("relative grid shrink-0 place-items-center", !e.available && "opacity-50 grayscale", t), children: n ? /* @__PURE__ */ s.jsx("img", { src: n, alt: "", draggable: !1, className: "absolute inset-0 h-full w-full object-contain" }) : /* @__PURE__ */ s.jsx(T, { icon: ps, className: "h-4/5 w-auto opacity-20" }) });
}
const Dn = (e) => J("pro-surface", !e.available && "opacity-60");
function Al({ c: e, className: t }) {
  const n = e.battery ?? 0;
  return /* @__PURE__ */ s.jsxs("div", { "aria-hidden": !0, className: J("relative h-2.5 overflow-hidden rounded-full bg-[color-mix(in_srgb,currentColor_8%,transparent)]", t), children: [
    /* @__PURE__ */ s.jsx("div", { className: J("absolute inset-y-0 left-0 rounded-full", e.charging === "charging" && "motion-safe:animate-pulse"), style: { width: `${n}%`, background: ar(e) } }),
    e.chargeLimit !== null ? /* @__PURE__ */ s.jsx("span", { className: "absolute inset-y-0 w-0.5 bg-current opacity-40", style: { left: `${e.chargeLimit}%` } }) : null
  ] });
}
function Il({ e, size: t, act: n }) {
  if (t === "xs" || t === "s") {
    const c = _t(e, e.focus, n, !0), d = e.focus === "climate" ? null : c.control, m = /* @__PURE__ */ s.jsx(Ml, { c: e, act: n, px: t === "xs" ? 34 : 36 });
    return t === "xs" ? /* @__PURE__ */ s.jsx(Mn, { label: `${e.name} ${c.label}`, className: Dn(e), children: /* @__PURE__ */ s.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
      /* @__PURE__ */ s.jsx(ei, { e: c, px: 38, solid: c.lit }),
      /* @__PURE__ */ s.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ s.jsx(Rs, { className: "line-clamp-1 truncate text-[14px]", children: c.value }),
        /* @__PURE__ */ s.jsxs(Ms, { className: "text-[12px]", children: [
          e.name,
          " · ",
          c.label
        ] })
      ] }),
      d ?? m
    ] }) }) : /* @__PURE__ */ s.jsx(Mn, { label: `${e.name} ${c.label}`, className: Dn(e), children: /* @__PURE__ */ s.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ s.jsx(ei, { e: c, px: 40, solid: c.lit }),
        /* @__PURE__ */ s.jsx("span", { className: "pt-0.5 text-[11px] font-semibold uppercase tracking-wide opacity-50", children: c.label })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "mt-auto flex items-end gap-2", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ s.jsx("p", { className: "truncate text-[22px] font-semibold leading-none tracking-[-0.02em] tabular-nums", style: { color: c.lit ? c.hue : void 0 }, children: c.value }),
          /* @__PURE__ */ s.jsx(Ms, { className: "mt-1 text-[12px]", children: d ? e.name : c.sub || e.name })
        ] }),
        d ? null : m
      ] }),
      d ? /* @__PURE__ */ s.jsxs("div", { className: "mt-2 flex items-center gap-2", children: [
        /* @__PURE__ */ s.jsx("div", { className: "min-w-0 flex-1 [&>button]:w-full", children: d }),
        m
      ] }) : null
    ] }) });
  }
  const i = _t(e, "battery", n), r = (t === "w" ? ["lock", "climate", "location"] : ["climate", "location"]).map((c) => _t(e, c, n)), a = _t(e, "lock", n, t === "w").control, l = _t(e, "climate", n, t === "w").control, o = /* @__PURE__ */ s.jsxs("div", { className: "flex items-baseline gap-2", children: [
    /* @__PURE__ */ s.jsx("p", { className: J("font-semibold leading-none tracking-[-0.03em] tabular-nums", t === "l" ? "text-[36px]" : "text-[28px]"), style: { color: e.charging === "charging" ? mn : void 0 }, children: i.value }),
    /* @__PURE__ */ s.jsx("p", { className: "text-[13px] opacity-60", children: e.rangeKm !== null ? `${e.rangeKm} km` : "" })
  ] });
  return /* @__PURE__ */ s.jsx(Mn, { label: e.name, className: Dn(e), children: /* @__PURE__ */ s.jsxs("div", { className: J("flex h-full", t === "w" ? "gap-3 p-3.5" : "flex-col p-4", t === "l" && "p-5"), children: [
    /* @__PURE__ */ s.jsxs("div", { className: J("flex min-w-0 flex-col", t === "w" ? "w-[46%] shrink-0 justify-between" : ""), children: [
      /* @__PURE__ */ s.jsx("div", { className: "flex items-start gap-2", children: /* @__PURE__ */ s.jsx(Rs, { className: "line-clamp-1 flex-1", children: e.name }) }),
      /* @__PURE__ */ s.jsx("div", { className: J("relative", t === "w" ? "h-14" : t === "t" ? "my-1 h-14" : "my-2 h-20"), children: /* @__PURE__ */ s.jsx(El, { c: e, className: "absolute inset-0" }) }),
      /* @__PURE__ */ s.jsx(Al, { c: e })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: J("flex min-w-0 flex-1 flex-col", t === "w" ? "justify-between py-0.5" : "mt-2.5 gap-2"), children: [
      o,
      t === "t" ? null : /* @__PURE__ */ s.jsx("p", { className: "-mt-1 truncate text-[12px] opacity-60", children: i.sub }),
      /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap gap-1", children: r.map((c) => /* @__PURE__ */ s.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", style: { background: `color-mix(in srgb, ${c.hue} ${c.lit ? 18 : 9}%, transparent)`, color: c.lit ? c.hue : void 0 }, children: [
        /* @__PURE__ */ s.jsx(T, { icon: c.icon, size: 12, style: { color: c.hue } }),
        c.value
      ] }, c.key)) }),
      t !== "w" ? /* @__PURE__ */ s.jsxs("div", { className: J("mt-auto flex gap-2", t === "t" && "flex-col [&>button]:w-full"), children: [
        a,
        l
      ] }) : null
    ] })
  ] }) });
}
const Dl = {
  light: Ga,
  switch: qa,
  fan: Ka,
  climate: Fa,
  cover: Ba,
  reading: Ua,
  media: Va,
  scene: Wa,
  camera: Ha,
  lock: _l,
  opening: za,
  motion: Ll,
  safety: Rl,
  vacuum: Ta,
  car: Il
};
function Pl({ e, size: t, act: n }) {
  const i = Dl[e.kind];
  return /* @__PURE__ */ s.jsx(i, { e, size: t, act: n });
}
const Ol = 20;
function ti(e) {
  return { past: [], present: structuredClone(e), future: [] };
}
function Tl(e, t, n = Ol) {
  if (JSON.stringify(t) === JSON.stringify(e.present))
    return e;
  const i = [...e.past, structuredClone(e.present)];
  return i.length > n && i.splice(0, i.length - n), {
    past: i,
    present: structuredClone(t),
    future: []
  };
}
function zl(e) {
  if (e.past.length === 0) return e;
  const t = e.past[e.past.length - 1];
  return {
    past: e.past.slice(0, -1),
    present: structuredClone(t),
    future: [structuredClone(e.present), ...e.future]
  };
}
function Hl(e) {
  if (e.future.length === 0) return e;
  const [t, ...n] = e.future;
  return {
    past: [...e.past, structuredClone(e.present)],
    present: structuredClone(t),
    future: n
  };
}
function Wl(e) {
  return !!(e && e.past.length > 0);
}
function Vl(e) {
  return !!(e && e.future.length > 0);
}
const Ul = (e) => e, or = (e, t) => `had.pro.room.collapsed.${e}.${t}`;
function Bl(e, t) {
  try {
    const n = window.localStorage.getItem(or(e, t));
    if (!n) return null;
    const i = JSON.parse(n);
    return Array.isArray(i) ? i : null;
  } catch {
    return null;
  }
}
function Fl(e, t, n) {
  try {
    window.localStorage.setItem(or(e, t), JSON.stringify(n));
  } catch {
  }
}
function Kl(e, t, n, i = Ul) {
  const { effectivePrefs: r, saveScopedPrefs: a } = fs(), [l, o] = u.useState(0), c = u.useCallback(
    (N) => {
      var K;
      const H = ((K = r.roomModes) == null ? void 0 : K[e]) === "auto" ? null : Es(r, e, N);
      return H ? Za(H, t, N) : i(As(t, N));
    },
    [r, e, t, i]
  ), d = u.useMemo(() => {
    var j;
    const N = (j = r.roomModes) == null ? void 0 : j[e];
    return N === "auto" || N === "custom" ? N : Es(r, e, n) ? "custom" : "auto";
  }, [r, e, n]), m = u.useMemo(() => c(n), [c, n]), h = u.useMemo(() => {
    const N = Bl(e, n);
    return N ? { ...m, collapsed: N } : m;
  }, [m, e, n, l]), [g, f] = u.useState(null), b = g !== null;
  u.useEffect(() => f(null), [e]), u.useEffect(() => {
    if (!b) return;
    const N = (j) => {
      j.key === "Escape" && !j.defaultPrevented && !document.querySelector('[role="dialog"]') && f(null);
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [b]);
  const R = b ? g[n] ?? null : null, k = R ? R.present : b ? m : null, x = Wl(R), S = Vl(R), _ = u.useMemo(() => g ? Object.entries(g).some(([N, j]) => j && Is(j.present, c(N))) : !1, [g, c]), O = u.useCallback(() => {
    f({ [n]: ti(m) });
  }, [n, m]), w = u.useCallback(() => f(null), []), y = u.useCallback(
    (N) => {
      f((j) => {
        if (!j) return j;
        const H = j[n] ?? ti(m), K = Tl(H, N(H.present));
        return K === H ? j : { ...j, [n]: K };
      });
    },
    [n, m]
  ), p = u.useCallback(() => {
    f((N) => {
      if (!N || !N[n]) return N;
      const j = zl(N[n]);
      return j === N[n] ? N : { ...N, [n]: j };
    });
  }, [n]), L = u.useCallback(() => {
    f((N) => {
      if (!N || !N[n]) return N;
      const j = Hl(N[n]);
      return j === N[n] ? N : { ...N, [n]: j };
    });
  }, [n]), M = u.useCallback(
    (N) => {
      var H;
      const j = ((H = g == null ? void 0 : g[N]) == null ? void 0 : H.present) ?? c(N);
      y(() => Xa(j, t, n));
    },
    [g, c, y, t, n]
  ), A = u.useCallback(() => {
    if (!g) return;
    const N = {};
    for (const [j, H] of Object.entries(g)) {
      if (!H) continue;
      const K = j;
      if (Is(H.present, c(K))) {
        const V = Ya(e, K, H.present).preferences.proAreaLayouts[e];
        Object.assign(N, V);
      }
    }
    f(null), Object.keys(N).length > 0 && a(
      {
        roomModes: { [e]: "custom" },
        proAreaLayouts: { version: 1, [e]: N }
      },
      !0
    );
  }, [g, e, c, a]), I = u.useCallback(() => {
    y(() => i(As(t, n)));
  }, [y, i, t, n]), C = u.useCallback(async () => {
    const j = Ja(e, n).preferences.proAreaLayouts[e];
    f(null), await a(
      {
        roomModes: { [e]: "auto" },
        proAreaLayouts: { [e]: j }
      },
      !0
    );
  }, [e, n, a]), D = u.useCallback(
    (N) => {
      const j = N(h);
      Fl(e, n, j.collapsed), o((H) => H + 1);
    },
    [e, n, h]
  );
  return {
    layout: k ?? h,
    editing: b,
    dirty: _,
    mode: d,
    canUndo: x,
    canRedo: S,
    begin: O,
    cancel: w,
    save: A,
    reset: I,
    resetToAuto: C,
    copyFromDevice: M,
    update: y,
    undo: p,
    redo: L,
    commit: D
  };
}
function lr(e) {
  if (!e.available) return !1;
  switch (e.kind) {
    case "light":
    case "fan":
    case "opening":
    case "motion":
    case "safety":
      return e.isOn;
    case "switch":
      return e.isOn && e.role !== "helper";
    case "media":
      return e.playing;
    case "climate":
      return e.action === "heating" || e.action === "cooling";
    case "lock":
      return e.state !== "locked";
    case "vacuum":
      return e.state === "cleaning" || e.state === "returning" || e.state === "error";
    case "car":
      return e.charging === "charging" || e.climateOn === !0 || e.locked === !1;
    case "cover":
      return e.moving !== null;
    default:
      return !1;
  }
}
function nt(e) {
  return e.available ? e.kind === "safety" ? e.isOn : e.kind === "lock" ? e.state === "jammed" : e.kind === "vacuum" ? e.state === "error" : !1 : !1;
}
const ql = (e, t) => e ? Math.max(0, Math.round((t - e) / 6e4)) : null, Gl = (e) => e === null ? "" : e < 60 ? ` for ${e} min` : ` for ${Math.floor(e / 60)} h`;
function Zl(e) {
  const t = e.filter((f) => f.available), n = (f) => t.find((b) => b.kind === "reading" && b.deviceClass === f && b.value !== null), i = e.find((f) => f.kind === "climate" && f.current !== null), r = n("temperature"), a = n("humidity"), l = t.filter((f) => f.kind === "light"), o = t.filter((f) => f.kind === "media" && f.playing), c = t.find(
    (f) => f.kind === "climate" && (f.action === "heating" || f.action === "cooling") && f.target !== null
  ), d = t.find(
    (f) => f.kind === "vacuum" && (f.state === "cleaning" || f.state === "returning")
  ), m = t.find(nt), h = m ? m.kind === "safety" ? `${m.name}: ${m.deviceClass === "moisture" ? "leak" : m.deviceClass.replace(/_/g, " ")}` : m.kind === "lock" ? `${m.name} jammed` : `${m.name} error` : null, g = o.length === 0 ? null : o.length === 1 && o[0].deviceClass === "tv" ? `${o[0].name} on` : o.length === 1 ? "Playing" : `${o.length} playing`;
  return {
    temperature: r && r.kind === "reading" ? r.value : i ? i.current : null,
    humidity: a && a.kind === "reading" ? a.value : null,
    lightsOn: l.filter((f) => f.isOn).length,
    lights: l.length,
    mediaLabel: g,
    climateAction: c ? c.action : null,
    climateTarget: c ? c.target : null,
    fansOn: t.filter((f) => f.kind === "fan" && f.isOn).length,
    openingsOpen: t.filter((f) => f.kind === "opening" && f.isOn).length,
    locksUnlocked: t.filter((f) => f.kind === "lock" && f.state === "unlocked").length,
    motionDetected: t.some((f) => f.kind === "motion" && f.isOn),
    vacuumStatus: d ? d.state === "cleaning" ? "Cleaning" : "Returning" : null,
    alertText: h
  };
}
function Xl(e, t = Date.now()) {
  const n = [];
  for (const o of e.filter(nt)) n.push(o.kind === "safety" ? `${o.name}: ${o.deviceClass === "moisture" ? "leak" : o.deviceClass.replace(/_/g, " ")} detected` : o.kind === "lock" ? `${o.name} is jammed` : `${o.name} needs help`);
  const i = e.filter((o) => o.kind === "light" && o.available && o.isOn).length;
  i && n.push(`${i} light${i > 1 ? "s" : ""} on`);
  for (const o of e)
    !o.available || nt(o) || (o.kind === "media" && o.playing ? n.push(o.deviceClass === "tv" ? `${o.name} on` : "music playing") : o.kind === "opening" && o.isOn ? n.push(`${o.name.toLowerCase()} open${Gl(ql(o.lastChanged, t))}`) : o.kind === "climate" && (o.action === "heating" || o.action === "cooling") && o.target !== null ? n.push(`${o.action} to ${o.target}°`) : o.kind === "lock" && o.state !== "locked" ? n.push(`${o.name.toLowerCase()} unlocked`) : o.kind === "vacuum" && o.state === "cleaning" && n.push(`${o.name.toLowerCase()} cleaning`));
  const r = /* @__PURE__ */ new Set(), a = n.filter((o) => r.has(o) ? !1 : (r.add(o), !0));
  if (!a.length) return "All quiet.";
  const l = a.join(", ");
  return `${l[0].toUpperCase()}${l.slice(1)}.`;
}
function Qn(e, t) {
  const n = t.filter((i) => i.available);
  switch (e) {
    case "lights": {
      const i = n.filter((r) => r.isOn).length;
      return i ? `${i} of ${t.length} on` : "All off";
    }
    case "security": {
      const i = n.find(nt);
      if (i) return `${i.name}: needs a look`;
      const r = n.filter((l) => l.kind === "opening" && l.isOn), a = n.filter((l) => l.kind === "lock" && l.state !== "locked");
      return r.length || a.length ? [...r.map((l) => `${l.name} open`), ...a.map((l) => `${l.name} unlocked`)].join(" · ") : "All closed";
    }
    case "media":
      return n.filter((r) => r.kind === "media" && r.playing).length ? "Playing" : "Quiet";
    case "climate": {
      const i = n.find((r) => r.kind === "climate");
      return i && i.kind === "climate" && i.action && i.action !== "idle" && i.action !== "off" ? `${i.action[0].toUpperCase()}${i.action.slice(1)} to ${i.target}°` : "";
    }
    case "scenes":
      return "";
    default: {
      const i = n.filter(lr).length;
      return i ? `${i} on` : "";
    }
  }
}
function Yl() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return u.useMemo(
    () => (i) => {
      t.forEach((r) => r(i));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  );
}
const wn = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function yt(e) {
  const t = Object.prototype.toString.call(e);
  return t === "[object Window]" || // In Electron context the Window object serializes to [object global]
  t === "[object global]";
}
function bs(e) {
  return "nodeType" in e;
}
function Se(e) {
  var t, n;
  return e ? yt(e) ? e : bs(e) && (t = (n = e.ownerDocument) == null ? void 0 : n.defaultView) != null ? t : window : window;
}
function vs(e) {
  const {
    Document: t
  } = Se(e);
  return e instanceof t;
}
function Ft(e) {
  return yt(e) ? !1 : e instanceof Se(e).HTMLElement;
}
function cr(e) {
  return e instanceof Se(e).SVGElement;
}
function bt(e) {
  return e ? yt(e) ? e.document : bs(e) ? vs(e) ? e : Ft(e) || cr(e) ? e.ownerDocument : document : document : document;
}
const De = wn ? u.useLayoutEffect : u.useEffect;
function jn(e) {
  const t = u.useRef(e);
  return De(() => {
    t.current = e;
  }), u.useCallback(function() {
    for (var n = arguments.length, i = new Array(n), r = 0; r < n; r++)
      i[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...i);
  }, []);
}
function Jl() {
  const e = u.useRef(null), t = u.useCallback((i, r) => {
    e.current = setInterval(i, r);
  }, []), n = u.useCallback(() => {
    e.current !== null && (clearInterval(e.current), e.current = null);
  }, []);
  return [t, n];
}
function Ht(e, t) {
  t === void 0 && (t = [e]);
  const n = u.useRef(e);
  return De(() => {
    n.current !== e && (n.current = e);
  }, t), n;
}
function Kt(e, t) {
  const n = u.useRef();
  return u.useMemo(
    () => {
      const i = e(n.current);
      return n.current = i, i;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [...t]
  );
}
function hn(e) {
  const t = jn(e), n = u.useRef(null), i = u.useCallback(
    (r) => {
      r !== n.current && (t == null || t(r, n.current)), n.current = r;
    },
    //eslint-disable-next-line
    []
  );
  return [n, i];
}
function pn(e) {
  const t = u.useRef();
  return u.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
let Pn = {};
function qt(e, t) {
  return u.useMemo(() => {
    if (t)
      return t;
    const n = Pn[e] == null ? 0 : Pn[e] + 1;
    return Pn[e] = n, e + "-" + n;
  }, [e, t]);
}
function dr(e) {
  return function(t) {
    for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++)
      i[r - 1] = arguments[r];
    return i.reduce((a, l) => {
      const o = Object.entries(l);
      for (const [c, d] of o) {
        const m = a[c];
        m != null && (a[c] = m + e * d);
      }
      return a;
    }, {
      ...t
    });
  };
}
const ht = /* @__PURE__ */ dr(1), Wt = /* @__PURE__ */ dr(-1);
function Ql(e) {
  return "clientX" in e && "clientY" in e;
}
function Nn(e) {
  if (!e)
    return !1;
  const {
    KeyboardEvent: t
  } = Se(e.target);
  return t && e instanceof t;
}
function ec(e) {
  if (!e)
    return !1;
  const {
    TouchEvent: t
  } = Se(e.target);
  return t && e instanceof t;
}
function gn(e) {
  if (ec(e)) {
    if (e.touches && e.touches.length) {
      const {
        clientX: t,
        clientY: n
      } = e.touches[0];
      return {
        x: t,
        y: n
      };
    } else if (e.changedTouches && e.changedTouches.length) {
      const {
        clientX: t,
        clientY: n
      } = e.changedTouches[0];
      return {
        x: t,
        y: n
      };
    }
  }
  return Ql(e) ? {
    x: e.clientX,
    y: e.clientY
  } : null;
}
const st = /* @__PURE__ */ Object.freeze({
  Translate: {
    toString(e) {
      if (!e)
        return;
      const {
        x: t,
        y: n
      } = e;
      return "translate3d(" + (t ? Math.round(t) : 0) + "px, " + (n ? Math.round(n) : 0) + "px, 0)";
    }
  },
  Scale: {
    toString(e) {
      if (!e)
        return;
      const {
        scaleX: t,
        scaleY: n
      } = e;
      return "scaleX(" + t + ") scaleY(" + n + ")";
    }
  },
  Transform: {
    toString(e) {
      if (e)
        return [st.Translate.toString(e), st.Scale.toString(e)].join(" ");
    }
  },
  Transition: {
    toString(e) {
      let {
        property: t,
        duration: n,
        easing: i
      } = e;
      return t + " " + n + "ms " + i;
    }
  }
}), ni = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function tc(e) {
  return e.matches(ni) ? e : e.querySelector(ni);
}
const nc = {
  display: "none"
};
function sc(e) {
  let {
    id: t,
    value: n
  } = e;
  return q.createElement("div", {
    id: t,
    style: nc
  }, n);
}
function ic(e) {
  let {
    id: t,
    announcement: n,
    ariaLiveType: i = "assertive"
  } = e;
  const r = {
    position: "fixed",
    top: 0,
    left: 0,
    width: 1,
    height: 1,
    margin: -1,
    border: 0,
    padding: 0,
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    clipPath: "inset(100%)",
    whiteSpace: "nowrap"
  };
  return q.createElement("div", {
    id: t,
    style: r,
    role: "status",
    "aria-live": i,
    "aria-atomic": !0
  }, n);
}
function rc() {
  const [e, t] = u.useState("");
  return {
    announce: u.useCallback((i) => {
      i != null && t(i);
    }, []),
    announcement: e
  };
}
const ur = /* @__PURE__ */ u.createContext(null);
function ac(e) {
  const t = u.useContext(ur);
  u.useEffect(() => {
    if (!t)
      throw new Error("useDndMonitor must be used within a children of <DndContext>");
    return t(e);
  }, [e, t]);
}
function oc() {
  const [e] = u.useState(() => /* @__PURE__ */ new Set()), t = u.useCallback((i) => (e.add(i), () => e.delete(i)), [e]);
  return [u.useCallback((i) => {
    let {
      type: r,
      event: a
    } = i;
    e.forEach((l) => {
      var o;
      return (o = l[r]) == null ? void 0 : o.call(l, a);
    });
  }, [e]), t];
}
const lc = {
  draggable: `
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `
}, cc = {
  onDragStart(e) {
    let {
      active: t
    } = e;
    return "Picked up draggable item " + t.id + ".";
  },
  onDragOver(e) {
    let {
      active: t,
      over: n
    } = e;
    return n ? "Draggable item " + t.id + " was moved over droppable area " + n.id + "." : "Draggable item " + t.id + " is no longer over a droppable area.";
  },
  onDragEnd(e) {
    let {
      active: t,
      over: n
    } = e;
    return n ? "Draggable item " + t.id + " was dropped over droppable area " + n.id : "Draggable item " + t.id + " was dropped.";
  },
  onDragCancel(e) {
    let {
      active: t
    } = e;
    return "Dragging was cancelled. Draggable item " + t.id + " was dropped.";
  }
};
function dc(e) {
  let {
    announcements: t = cc,
    container: n,
    hiddenTextDescribedById: i,
    screenReaderInstructions: r = lc
  } = e;
  const {
    announce: a,
    announcement: l
  } = rc(), o = qt("DndLiveRegion"), [c, d] = u.useState(!1);
  if (u.useEffect(() => {
    d(!0);
  }, []), ac(u.useMemo(() => ({
    onDragStart(h) {
      let {
        active: g
      } = h;
      a(t.onDragStart({
        active: g
      }));
    },
    onDragMove(h) {
      let {
        active: g,
        over: f
      } = h;
      t.onDragMove && a(t.onDragMove({
        active: g,
        over: f
      }));
    },
    onDragOver(h) {
      let {
        active: g,
        over: f
      } = h;
      a(t.onDragOver({
        active: g,
        over: f
      }));
    },
    onDragEnd(h) {
      let {
        active: g,
        over: f
      } = h;
      a(t.onDragEnd({
        active: g,
        over: f
      }));
    },
    onDragCancel(h) {
      let {
        active: g,
        over: f
      } = h;
      a(t.onDragCancel({
        active: g,
        over: f
      }));
    }
  }), [a, t])), !c)
    return null;
  const m = q.createElement(q.Fragment, null, q.createElement(sc, {
    id: i,
    value: r.draggable
  }), q.createElement(ic, {
    id: o,
    announcement: l
  }));
  return n ? $t.createPortal(m, n) : m;
}
var ve;
(function(e) {
  e.DragStart = "dragStart", e.DragMove = "dragMove", e.DragEnd = "dragEnd", e.DragCancel = "dragCancel", e.DragOver = "dragOver", e.RegisterDroppable = "registerDroppable", e.SetDroppableDisabled = "setDroppableDisabled", e.UnregisterDroppable = "unregisterDroppable";
})(ve || (ve = {}));
function xn() {
}
function On(e, t) {
  return u.useMemo(
    () => ({
      sensor: e,
      options: t ?? {}
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t]
  );
}
function uc() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return u.useMemo(
    () => [...t].filter((i) => i != null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [...t]
  );
}
const Pe = /* @__PURE__ */ Object.freeze({
  x: 0,
  y: 0
});
function fr(e, t) {
  return Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
}
function fc(e, t) {
  const n = gn(e);
  if (!n)
    return "0 0";
  const i = {
    x: (n.x - t.left) / t.width * 100,
    y: (n.y - t.top) / t.height * 100
  };
  return i.x + "% " + i.y + "%";
}
function mr(e, t) {
  let {
    data: {
      value: n
    }
  } = e, {
    data: {
      value: i
    }
  } = t;
  return n - i;
}
function mc(e, t) {
  let {
    data: {
      value: n
    }
  } = e, {
    data: {
      value: i
    }
  } = t;
  return i - n;
}
function si(e) {
  let {
    left: t,
    top: n,
    height: i,
    width: r
  } = e;
  return [{
    x: t,
    y: n
  }, {
    x: t + r,
    y: n
  }, {
    x: t,
    y: n + i
  }, {
    x: t + r,
    y: n + i
  }];
}
function hr(e, t) {
  if (!e || e.length === 0)
    return null;
  const [n] = e;
  return n[t];
}
function ii(e, t, n) {
  return t === void 0 && (t = e.left), n === void 0 && (n = e.top), {
    x: t + e.width * 0.5,
    y: n + e.height * 0.5
  };
}
const hc = (e) => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: i
  } = e;
  const r = ii(t, t.left, t.top), a = [];
  for (const l of i) {
    const {
      id: o
    } = l, c = n.get(o);
    if (c) {
      const d = fr(ii(c), r);
      a.push({
        id: o,
        data: {
          droppableContainer: l,
          value: d
        }
      });
    }
  }
  return a.sort(mr);
}, pc = (e) => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: i
  } = e;
  const r = si(t), a = [];
  for (const l of i) {
    const {
      id: o
    } = l, c = n.get(o);
    if (c) {
      const d = si(c), m = r.reduce((g, f, b) => g + fr(d[b], f), 0), h = Number((m / 4).toFixed(4));
      a.push({
        id: o,
        data: {
          droppableContainer: l,
          value: h
        }
      });
    }
  }
  return a.sort(mr);
};
function gc(e, t) {
  const n = Math.max(t.top, e.top), i = Math.max(t.left, e.left), r = Math.min(t.left + t.width, e.left + e.width), a = Math.min(t.top + t.height, e.top + e.height), l = r - i, o = a - n;
  if (i < r && n < a) {
    const c = t.width * t.height, d = e.width * e.height, m = l * o, h = m / (c + d - m);
    return Number(h.toFixed(4));
  }
  return 0;
}
const xc = (e) => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: i
  } = e;
  const r = [];
  for (const a of i) {
    const {
      id: l
    } = a, o = n.get(l);
    if (o) {
      const c = gc(o, t);
      c > 0 && r.push({
        id: l,
        data: {
          droppableContainer: a,
          value: c
        }
      });
    }
  }
  return r.sort(mc);
};
function yc(e, t, n) {
  return {
    ...e,
    scaleX: t && n ? t.width / n.width : 1,
    scaleY: t && n ? t.height / n.height : 1
  };
}
function pr(e, t) {
  return e && t ? {
    x: e.left - t.left,
    y: e.top - t.top
  } : Pe;
}
function bc(e) {
  return function(n) {
    for (var i = arguments.length, r = new Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++)
      r[a - 1] = arguments[a];
    return r.reduce((l, o) => ({
      ...l,
      top: l.top + e * o.y,
      bottom: l.bottom + e * o.y,
      left: l.left + e * o.x,
      right: l.right + e * o.x
    }), {
      ...n
    });
  };
}
const vc = /* @__PURE__ */ bc(1);
function gr(e) {
  if (e.startsWith("matrix3d(")) {
    const t = e.slice(9, -1).split(/, /);
    return {
      x: +t[12],
      y: +t[13],
      scaleX: +t[0],
      scaleY: +t[5]
    };
  } else if (e.startsWith("matrix(")) {
    const t = e.slice(7, -1).split(/, /);
    return {
      x: +t[4],
      y: +t[5],
      scaleX: +t[0],
      scaleY: +t[3]
    };
  }
  return null;
}
function Cc(e, t, n) {
  const i = gr(t);
  if (!i)
    return e;
  const {
    scaleX: r,
    scaleY: a,
    x: l,
    y: o
  } = i, c = e.left - l - (1 - r) * parseFloat(n), d = e.top - o - (1 - a) * parseFloat(n.slice(n.indexOf(" ") + 1)), m = r ? e.width / r : e.width, h = a ? e.height / a : e.height;
  return {
    width: m,
    height: h,
    top: d,
    right: c + m,
    bottom: d + h,
    left: c
  };
}
const kc = {
  ignoreTransform: !1
};
function vt(e, t) {
  t === void 0 && (t = kc);
  let n = e.getBoundingClientRect();
  if (t.ignoreTransform) {
    const {
      transform: d,
      transformOrigin: m
    } = Se(e).getComputedStyle(e);
    d && (n = Cc(n, d, m));
  }
  const {
    top: i,
    left: r,
    width: a,
    height: l,
    bottom: o,
    right: c
  } = n;
  return {
    top: i,
    left: r,
    width: a,
    height: l,
    bottom: o,
    right: c
  };
}
function ri(e) {
  return vt(e, {
    ignoreTransform: !0
  });
}
function wc(e) {
  const t = e.innerWidth, n = e.innerHeight;
  return {
    top: 0,
    left: 0,
    right: t,
    bottom: n,
    width: t,
    height: n
  };
}
function jc(e, t) {
  return t === void 0 && (t = Se(e).getComputedStyle(e)), t.position === "fixed";
}
function Nc(e, t) {
  t === void 0 && (t = Se(e).getComputedStyle(e));
  const n = /(auto|scroll|overlay)/;
  return ["overflow", "overflowX", "overflowY"].some((r) => {
    const a = t[r];
    return typeof a == "string" ? n.test(a) : !1;
  });
}
function Sn(e, t) {
  const n = [];
  function i(r) {
    if (t != null && n.length >= t || !r)
      return n;
    if (vs(r) && r.scrollingElement != null && !n.includes(r.scrollingElement))
      return n.push(r.scrollingElement), n;
    if (!Ft(r) || cr(r) || n.includes(r))
      return n;
    const a = Se(e).getComputedStyle(r);
    return r !== e && Nc(r, a) && n.push(r), jc(r, a) ? n : i(r.parentNode);
  }
  return e ? i(e) : n;
}
function xr(e) {
  const [t] = Sn(e, 1);
  return t ?? null;
}
function Tn(e) {
  return !wn || !e ? null : yt(e) ? e : bs(e) ? vs(e) || e === bt(e).scrollingElement ? window : Ft(e) ? e : null : null;
}
function yr(e) {
  return yt(e) ? e.scrollX : e.scrollLeft;
}
function br(e) {
  return yt(e) ? e.scrollY : e.scrollTop;
}
function es(e) {
  return {
    x: yr(e),
    y: br(e)
  };
}
var Ce;
(function(e) {
  e[e.Forward = 1] = "Forward", e[e.Backward = -1] = "Backward";
})(Ce || (Ce = {}));
function vr(e) {
  return !wn || !e ? !1 : e === document.scrollingElement;
}
function Cr(e) {
  const t = {
    x: 0,
    y: 0
  }, n = vr(e) ? {
    height: window.innerHeight,
    width: window.innerWidth
  } : {
    height: e.clientHeight,
    width: e.clientWidth
  }, i = {
    x: e.scrollWidth - n.width,
    y: e.scrollHeight - n.height
  }, r = e.scrollTop <= t.y, a = e.scrollLeft <= t.x, l = e.scrollTop >= i.y, o = e.scrollLeft >= i.x;
  return {
    isTop: r,
    isLeft: a,
    isBottom: l,
    isRight: o,
    maxScroll: i,
    minScroll: t
  };
}
const Sc = {
  x: 0.2,
  y: 0.2
};
function _c(e, t, n, i, r) {
  let {
    top: a,
    left: l,
    right: o,
    bottom: c
  } = n;
  i === void 0 && (i = 10), r === void 0 && (r = Sc);
  const {
    isTop: d,
    isBottom: m,
    isLeft: h,
    isRight: g
  } = Cr(e), f = {
    x: 0,
    y: 0
  }, b = {
    x: 0,
    y: 0
  }, R = {
    height: t.height * r.y,
    width: t.width * r.x
  };
  return !d && a <= t.top + R.height ? (f.y = Ce.Backward, b.y = i * Math.abs((t.top + R.height - a) / R.height)) : !m && c >= t.bottom - R.height && (f.y = Ce.Forward, b.y = i * Math.abs((t.bottom - R.height - c) / R.height)), !g && o >= t.right - R.width ? (f.x = Ce.Forward, b.x = i * Math.abs((t.right - R.width - o) / R.width)) : !h && l <= t.left + R.width && (f.x = Ce.Backward, b.x = i * Math.abs((t.left + R.width - l) / R.width)), {
    direction: f,
    speed: b
  };
}
function Lc(e) {
  if (e === document.scrollingElement) {
    const {
      innerWidth: a,
      innerHeight: l
    } = window;
    return {
      top: 0,
      left: 0,
      right: a,
      bottom: l,
      width: a,
      height: l
    };
  }
  const {
    top: t,
    left: n,
    right: i,
    bottom: r
  } = e.getBoundingClientRect();
  return {
    top: t,
    left: n,
    right: i,
    bottom: r,
    width: e.clientWidth,
    height: e.clientHeight
  };
}
function kr(e) {
  return e.reduce((t, n) => ht(t, es(n)), Pe);
}
function $c(e) {
  return e.reduce((t, n) => t + yr(n), 0);
}
function Rc(e) {
  return e.reduce((t, n) => t + br(n), 0);
}
function wr(e, t) {
  if (t === void 0 && (t = vt), !e)
    return;
  const {
    top: n,
    left: i,
    bottom: r,
    right: a
  } = t(e);
  xr(e) && (r <= 0 || a <= 0 || n >= window.innerHeight || i >= window.innerWidth) && e.scrollIntoView({
    block: "center",
    inline: "center"
  });
}
const Mc = [["x", ["left", "right"], $c], ["y", ["top", "bottom"], Rc]];
class Cs {
  constructor(t, n) {
    this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
    const i = Sn(n), r = kr(i);
    this.rect = {
      ...t
    }, this.width = t.width, this.height = t.height;
    for (const [a, l, o] of Mc)
      for (const c of l)
        Object.defineProperty(this, c, {
          get: () => {
            const d = o(i), m = r[a] - d;
            return this.rect[c] + m;
          },
          enumerable: !0
        });
    Object.defineProperty(this, "rect", {
      enumerable: !1
    });
  }
}
class Mt {
  constructor(t) {
    this.target = void 0, this.listeners = [], this.removeAll = () => {
      this.listeners.forEach((n) => {
        var i;
        return (i = this.target) == null ? void 0 : i.removeEventListener(...n);
      });
    }, this.target = t;
  }
  add(t, n, i) {
    var r;
    (r = this.target) == null || r.addEventListener(t, n, i), this.listeners.push([t, n, i]);
  }
}
function Ec(e) {
  const {
    EventTarget: t
  } = Se(e);
  return e instanceof t ? e : bt(e);
}
function zn(e, t) {
  const n = Math.abs(e.x), i = Math.abs(e.y);
  return typeof t == "number" ? Math.sqrt(n ** 2 + i ** 2) > t : "x" in t && "y" in t ? n > t.x && i > t.y : "x" in t ? n > t.x : "y" in t ? i > t.y : !1;
}
var Ee;
(function(e) {
  e.Click = "click", e.DragStart = "dragstart", e.Keydown = "keydown", e.ContextMenu = "contextmenu", e.Resize = "resize", e.SelectionChange = "selectionchange", e.VisibilityChange = "visibilitychange";
})(Ee || (Ee = {}));
function ai(e) {
  e.preventDefault();
}
function Ac(e) {
  e.stopPropagation();
}
var se;
(function(e) {
  e.Space = "Space", e.Down = "ArrowDown", e.Right = "ArrowRight", e.Left = "ArrowLeft", e.Up = "ArrowUp", e.Esc = "Escape", e.Enter = "Enter", e.Tab = "Tab";
})(se || (se = {}));
const jr = {
  start: [se.Space, se.Enter],
  cancel: [se.Esc],
  end: [se.Space, se.Enter, se.Tab]
}, Ic = (e, t) => {
  let {
    currentCoordinates: n
  } = t;
  switch (e.code) {
    case se.Right:
      return {
        ...n,
        x: n.x + 25
      };
    case se.Left:
      return {
        ...n,
        x: n.x - 25
      };
    case se.Down:
      return {
        ...n,
        y: n.y + 25
      };
    case se.Up:
      return {
        ...n,
        y: n.y - 25
      };
  }
};
class ks {
  constructor(t) {
    this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = t;
    const {
      event: {
        target: n
      }
    } = t;
    this.props = t, this.listeners = new Mt(bt(n)), this.windowListeners = new Mt(Se(n)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
  }
  attach() {
    this.handleStart(), this.windowListeners.add(Ee.Resize, this.handleCancel), this.windowListeners.add(Ee.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(Ee.Keydown, this.handleKeyDown));
  }
  handleStart() {
    const {
      activeNode: t,
      onStart: n
    } = this.props, i = t.node.current;
    i && wr(i), n(Pe);
  }
  handleKeyDown(t) {
    if (Nn(t)) {
      const {
        active: n,
        context: i,
        options: r
      } = this.props, {
        keyboardCodes: a = jr,
        coordinateGetter: l = Ic,
        scrollBehavior: o = "smooth"
      } = r, {
        code: c
      } = t;
      if (a.end.includes(c)) {
        this.handleEnd(t);
        return;
      }
      if (a.cancel.includes(c)) {
        this.handleCancel(t);
        return;
      }
      const {
        collisionRect: d
      } = i.current, m = d ? {
        x: d.left,
        y: d.top
      } : Pe;
      this.referenceCoordinates || (this.referenceCoordinates = m);
      const h = l(t, {
        active: n,
        context: i.current,
        currentCoordinates: m
      });
      if (h) {
        const g = Wt(h, m), f = {
          x: 0,
          y: 0
        }, {
          scrollableAncestors: b
        } = i.current;
        for (const R of b) {
          const k = t.code, {
            isTop: x,
            isRight: S,
            isLeft: _,
            isBottom: O,
            maxScroll: w,
            minScroll: y
          } = Cr(R), p = Lc(R), L = {
            x: Math.min(k === se.Right ? p.right - p.width / 2 : p.right, Math.max(k === se.Right ? p.left : p.left + p.width / 2, h.x)),
            y: Math.min(k === se.Down ? p.bottom - p.height / 2 : p.bottom, Math.max(k === se.Down ? p.top : p.top + p.height / 2, h.y))
          }, M = k === se.Right && !S || k === se.Left && !_, A = k === se.Down && !O || k === se.Up && !x;
          if (M && L.x !== h.x) {
            const I = R.scrollLeft + g.x, C = k === se.Right && I <= w.x || k === se.Left && I >= y.x;
            if (C && !g.y) {
              R.scrollTo({
                left: I,
                behavior: o
              });
              return;
            }
            C ? f.x = R.scrollLeft - I : f.x = k === se.Right ? R.scrollLeft - w.x : R.scrollLeft - y.x, f.x && R.scrollBy({
              left: -f.x,
              behavior: o
            });
            break;
          } else if (A && L.y !== h.y) {
            const I = R.scrollTop + g.y, C = k === se.Down && I <= w.y || k === se.Up && I >= y.y;
            if (C && !g.x) {
              R.scrollTo({
                top: I,
                behavior: o
              });
              return;
            }
            C ? f.y = R.scrollTop - I : f.y = k === se.Down ? R.scrollTop - w.y : R.scrollTop - y.y, f.y && R.scrollBy({
              top: -f.y,
              behavior: o
            });
            break;
          }
        }
        this.handleMove(t, ht(Wt(h, this.referenceCoordinates), f));
      }
    }
  }
  handleMove(t, n) {
    const {
      onMove: i
    } = this.props;
    t.preventDefault(), i(n);
  }
  handleEnd(t) {
    const {
      onEnd: n
    } = this.props;
    t.preventDefault(), this.detach(), n();
  }
  handleCancel(t) {
    const {
      onCancel: n
    } = this.props;
    t.preventDefault(), this.detach(), n();
  }
  detach() {
    this.listeners.removeAll(), this.windowListeners.removeAll();
  }
}
ks.activators = [{
  eventName: "onKeyDown",
  handler: (e, t, n) => {
    let {
      keyboardCodes: i = jr,
      onActivation: r
    } = t, {
      active: a
    } = n;
    const {
      code: l
    } = e.nativeEvent;
    if (i.start.includes(l)) {
      const o = a.activatorNode.current;
      return o && e.target !== o ? !1 : (e.preventDefault(), r == null || r({
        event: e.nativeEvent
      }), !0);
    }
    return !1;
  }
}];
function oi(e) {
  return !!(e && "distance" in e);
}
function li(e) {
  return !!(e && "delay" in e);
}
class ws {
  constructor(t, n, i) {
    var r;
    i === void 0 && (i = Ec(t.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = t, this.events = n;
    const {
      event: a
    } = t, {
      target: l
    } = a;
    this.props = t, this.events = n, this.document = bt(l), this.documentListeners = new Mt(this.document), this.listeners = new Mt(i), this.windowListeners = new Mt(Se(l)), this.initialCoordinates = (r = gn(a)) != null ? r : Pe, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
  }
  attach() {
    const {
      events: t,
      props: {
        options: {
          activationConstraint: n,
          bypassActivationConstraint: i
        }
      }
    } = this;
    if (this.listeners.add(t.move.name, this.handleMove, {
      passive: !1
    }), this.listeners.add(t.end.name, this.handleEnd), t.cancel && this.listeners.add(t.cancel.name, this.handleCancel), this.windowListeners.add(Ee.Resize, this.handleCancel), this.windowListeners.add(Ee.DragStart, ai), this.windowListeners.add(Ee.VisibilityChange, this.handleCancel), this.windowListeners.add(Ee.ContextMenu, ai), this.documentListeners.add(Ee.Keydown, this.handleKeydown), n) {
      if (i != null && i({
        event: this.props.event,
        activeNode: this.props.activeNode,
        options: this.props.options
      }))
        return this.handleStart();
      if (li(n)) {
        this.timeoutId = setTimeout(this.handleStart, n.delay), this.handlePending(n);
        return;
      }
      if (oi(n)) {
        this.handlePending(n);
        return;
      }
    }
    this.handleStart();
  }
  detach() {
    this.listeners.removeAll(), this.windowListeners.removeAll(), setTimeout(this.documentListeners.removeAll, 50), this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null);
  }
  handlePending(t, n) {
    const {
      active: i,
      onPending: r
    } = this.props;
    r(i, t, this.initialCoordinates, n);
  }
  handleStart() {
    const {
      initialCoordinates: t
    } = this, {
      onStart: n
    } = this.props;
    t && (this.activated = !0, this.documentListeners.add(Ee.Click, Ac, {
      capture: !0
    }), this.removeTextSelection(), this.documentListeners.add(Ee.SelectionChange, this.removeTextSelection), n(t));
  }
  handleMove(t) {
    var n;
    const {
      activated: i,
      initialCoordinates: r,
      props: a
    } = this, {
      onMove: l,
      options: {
        activationConstraint: o
      }
    } = a;
    if (!r)
      return;
    const c = (n = gn(t)) != null ? n : Pe, d = Wt(r, c);
    if (!i && o) {
      if (oi(o)) {
        if (o.tolerance != null && zn(d, o.tolerance))
          return this.handleCancel();
        if (zn(d, o.distance))
          return this.handleStart();
      }
      if (li(o) && zn(d, o.tolerance))
        return this.handleCancel();
      this.handlePending(o, d);
      return;
    }
    t.cancelable && t.preventDefault(), l(c);
  }
  handleEnd() {
    const {
      onAbort: t,
      onEnd: n
    } = this.props;
    this.detach(), this.activated || t(this.props.active), n();
  }
  handleCancel() {
    const {
      onAbort: t,
      onCancel: n
    } = this.props;
    this.detach(), this.activated || t(this.props.active), n();
  }
  handleKeydown(t) {
    t.code === se.Esc && this.handleCancel();
  }
  removeTextSelection() {
    var t;
    (t = this.document.getSelection()) == null || t.removeAllRanges();
  }
}
const Dc = {
  cancel: {
    name: "pointercancel"
  },
  move: {
    name: "pointermove"
  },
  end: {
    name: "pointerup"
  }
};
class js extends ws {
  constructor(t) {
    const {
      event: n
    } = t, i = bt(n.target);
    super(t, Dc, i);
  }
}
js.activators = [{
  eventName: "onPointerDown",
  handler: (e, t) => {
    let {
      nativeEvent: n
    } = e, {
      onActivation: i
    } = t;
    return !n.isPrimary || n.button !== 0 ? !1 : (i == null || i({
      event: n
    }), !0);
  }
}];
const Pc = {
  move: {
    name: "mousemove"
  },
  end: {
    name: "mouseup"
  }
};
var ts;
(function(e) {
  e[e.RightClick = 2] = "RightClick";
})(ts || (ts = {}));
class Oc extends ws {
  constructor(t) {
    super(t, Pc, bt(t.event.target));
  }
}
Oc.activators = [{
  eventName: "onMouseDown",
  handler: (e, t) => {
    let {
      nativeEvent: n
    } = e, {
      onActivation: i
    } = t;
    return n.button === ts.RightClick ? !1 : (i == null || i({
      event: n
    }), !0);
  }
}];
const Hn = {
  cancel: {
    name: "touchcancel"
  },
  move: {
    name: "touchmove"
  },
  end: {
    name: "touchend"
  }
};
class Nr extends ws {
  constructor(t) {
    super(t, Hn);
  }
  static setup() {
    return window.addEventListener(Hn.move.name, t, {
      capture: !1,
      passive: !1
    }), function() {
      window.removeEventListener(Hn.move.name, t);
    };
    function t() {
    }
  }
}
Nr.activators = [{
  eventName: "onTouchStart",
  handler: (e, t) => {
    let {
      nativeEvent: n
    } = e, {
      onActivation: i
    } = t;
    const {
      touches: r
    } = n;
    return r.length > 1 ? !1 : (i == null || i({
      event: n
    }), !0);
  }
}];
var Et;
(function(e) {
  e[e.Pointer = 0] = "Pointer", e[e.DraggableRect = 1] = "DraggableRect";
})(Et || (Et = {}));
var yn;
(function(e) {
  e[e.TreeOrder = 0] = "TreeOrder", e[e.ReversedTreeOrder = 1] = "ReversedTreeOrder";
})(yn || (yn = {}));
function Tc(e) {
  let {
    acceleration: t,
    activator: n = Et.Pointer,
    canScroll: i,
    draggingRect: r,
    enabled: a,
    interval: l = 5,
    order: o = yn.TreeOrder,
    pointerCoordinates: c,
    scrollableAncestors: d,
    scrollableAncestorRects: m,
    delta: h,
    threshold: g
  } = e;
  const f = Hc({
    delta: h,
    disabled: !a
  }), [b, R] = Jl(), k = u.useRef({
    x: 0,
    y: 0
  }), x = u.useRef({
    x: 0,
    y: 0
  }), S = u.useMemo(() => {
    switch (n) {
      case Et.Pointer:
        return c ? {
          top: c.y,
          bottom: c.y,
          left: c.x,
          right: c.x
        } : null;
      case Et.DraggableRect:
        return r;
    }
  }, [n, r, c]), _ = u.useRef(null), O = u.useCallback(() => {
    const y = _.current;
    if (!y)
      return;
    const p = k.current.x * x.current.x, L = k.current.y * x.current.y;
    y.scrollBy(p, L);
  }, []), w = u.useMemo(() => o === yn.TreeOrder ? [...d].reverse() : d, [o, d]);
  u.useEffect(
    () => {
      if (!a || !d.length || !S) {
        R();
        return;
      }
      for (const y of w) {
        if ((i == null ? void 0 : i(y)) === !1)
          continue;
        const p = d.indexOf(y), L = m[p];
        if (!L)
          continue;
        const {
          direction: M,
          speed: A
        } = _c(y, L, S, t, g);
        for (const I of ["x", "y"])
          f[I][M[I]] || (A[I] = 0, M[I] = 0);
        if (A.x > 0 || A.y > 0) {
          R(), _.current = y, b(O, l), k.current = A, x.current = M;
          return;
        }
      }
      k.current = {
        x: 0,
        y: 0
      }, x.current = {
        x: 0,
        y: 0
      }, R();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      t,
      O,
      i,
      R,
      a,
      l,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(S),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(f),
      b,
      d,
      w,
      m,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(g)
    ]
  );
}
const zc = {
  x: {
    [Ce.Backward]: !1,
    [Ce.Forward]: !1
  },
  y: {
    [Ce.Backward]: !1,
    [Ce.Forward]: !1
  }
};
function Hc(e) {
  let {
    delta: t,
    disabled: n
  } = e;
  const i = pn(t);
  return Kt((r) => {
    if (n || !i || !r)
      return zc;
    const a = {
      x: Math.sign(t.x - i.x),
      y: Math.sign(t.y - i.y)
    };
    return {
      x: {
        [Ce.Backward]: r.x[Ce.Backward] || a.x === -1,
        [Ce.Forward]: r.x[Ce.Forward] || a.x === 1
      },
      y: {
        [Ce.Backward]: r.y[Ce.Backward] || a.y === -1,
        [Ce.Forward]: r.y[Ce.Forward] || a.y === 1
      }
    };
  }, [n, t, i]);
}
function Wc(e, t) {
  const n = t != null ? e.get(t) : void 0, i = n ? n.node.current : null;
  return Kt((r) => {
    var a;
    return t == null ? null : (a = i ?? r) != null ? a : null;
  }, [i, t]);
}
function Vc(e, t) {
  return u.useMemo(() => e.reduce((n, i) => {
    const {
      sensor: r
    } = i, a = r.activators.map((l) => ({
      eventName: l.eventName,
      handler: t(l.handler, i)
    }));
    return [...n, ...a];
  }, []), [e, t]);
}
var Vt;
(function(e) {
  e[e.Always = 0] = "Always", e[e.BeforeDragging = 1] = "BeforeDragging", e[e.WhileDragging = 2] = "WhileDragging";
})(Vt || (Vt = {}));
var ns;
(function(e) {
  e.Optimized = "optimized";
})(ns || (ns = {}));
const ci = /* @__PURE__ */ new Map();
function Uc(e, t) {
  let {
    dragging: n,
    dependencies: i,
    config: r
  } = t;
  const [a, l] = u.useState(null), {
    frequency: o,
    measure: c,
    strategy: d
  } = r, m = u.useRef(e), h = k(), g = Ht(h), f = u.useCallback(function(x) {
    x === void 0 && (x = []), !g.current && l((S) => S === null ? x : S.concat(x.filter((_) => !S.includes(_))));
  }, [g]), b = u.useRef(null), R = Kt((x) => {
    if (h && !n)
      return ci;
    if (!x || x === ci || m.current !== e || a != null) {
      const S = /* @__PURE__ */ new Map();
      for (let _ of e) {
        if (!_)
          continue;
        if (a && a.length > 0 && !a.includes(_.id) && _.rect.current) {
          S.set(_.id, _.rect.current);
          continue;
        }
        const O = _.node.current, w = O ? new Cs(c(O), O) : null;
        _.rect.current = w, w && S.set(_.id, w);
      }
      return S;
    }
    return x;
  }, [e, a, n, h, c]);
  return u.useEffect(() => {
    m.current = e;
  }, [e]), u.useEffect(
    () => {
      h || f();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, h]
  ), u.useEffect(
    () => {
      a && a.length > 0 && l(null);
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(a)]
  ), u.useEffect(
    () => {
      h || typeof o != "number" || b.current !== null || (b.current = setTimeout(() => {
        f(), b.current = null;
      }, o));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [o, h, f, ...i]
  ), {
    droppableRects: R,
    measureDroppableContainers: f,
    measuringScheduled: a != null
  };
  function k() {
    switch (d) {
      case Vt.Always:
        return !1;
      case Vt.BeforeDragging:
        return n;
      default:
        return !n;
    }
  }
}
function Ns(e, t) {
  return Kt((n) => e ? n || (typeof t == "function" ? t(e) : e) : null, [t, e]);
}
function Bc(e, t) {
  return Ns(e, t);
}
function Fc(e) {
  let {
    callback: t,
    disabled: n
  } = e;
  const i = jn(t), r = u.useMemo(() => {
    if (n || typeof window > "u" || typeof window.MutationObserver > "u")
      return;
    const {
      MutationObserver: a
    } = window;
    return new a(i);
  }, [i, n]);
  return u.useEffect(() => () => r == null ? void 0 : r.disconnect(), [r]), r;
}
function _n(e) {
  let {
    callback: t,
    disabled: n
  } = e;
  const i = jn(t), r = u.useMemo(
    () => {
      if (n || typeof window > "u" || typeof window.ResizeObserver > "u")
        return;
      const {
        ResizeObserver: a
      } = window;
      return new a(i);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n]
  );
  return u.useEffect(() => () => r == null ? void 0 : r.disconnect(), [r]), r;
}
function Kc(e) {
  return new Cs(vt(e), e);
}
function di(e, t, n) {
  t === void 0 && (t = Kc);
  const [i, r] = u.useState(null);
  function a() {
    r((c) => {
      if (!e)
        return null;
      if (e.isConnected === !1) {
        var d;
        return (d = c ?? n) != null ? d : null;
      }
      const m = t(e);
      return JSON.stringify(c) === JSON.stringify(m) ? c : m;
    });
  }
  const l = Fc({
    callback(c) {
      if (e)
        for (const d of c) {
          const {
            type: m,
            target: h
          } = d;
          if (m === "childList" && h instanceof HTMLElement && h.contains(e)) {
            a();
            break;
          }
        }
    }
  }), o = _n({
    callback: a
  });
  return De(() => {
    a(), e ? (o == null || o.observe(e), l == null || l.observe(document.body, {
      childList: !0,
      subtree: !0
    })) : (o == null || o.disconnect(), l == null || l.disconnect());
  }, [e]), i;
}
function qc(e) {
  const t = Ns(e);
  return pr(e, t);
}
const ui = [];
function Gc(e) {
  const t = u.useRef(e), n = Kt((i) => e ? i && i !== ui && e && t.current && e.parentNode === t.current.parentNode ? i : Sn(e) : ui, [e]);
  return u.useEffect(() => {
    t.current = e;
  }, [e]), n;
}
function Zc(e) {
  const [t, n] = u.useState(null), i = u.useRef(e), r = u.useCallback((a) => {
    const l = Tn(a.target);
    l && n((o) => o ? (o.set(l, es(l)), new Map(o)) : null);
  }, []);
  return u.useEffect(() => {
    const a = i.current;
    if (e !== a) {
      l(a);
      const o = e.map((c) => {
        const d = Tn(c);
        return d ? (d.addEventListener("scroll", r, {
          passive: !0
        }), [d, es(d)]) : null;
      }).filter((c) => c != null);
      n(o.length ? new Map(o) : null), i.current = e;
    }
    return () => {
      l(e), l(a);
    };
    function l(o) {
      o.forEach((c) => {
        const d = Tn(c);
        d == null || d.removeEventListener("scroll", r);
      });
    }
  }, [r, e]), u.useMemo(() => e.length ? t ? Array.from(t.values()).reduce((a, l) => ht(a, l), Pe) : kr(e) : Pe, [e, t]);
}
function fi(e, t) {
  t === void 0 && (t = []);
  const n = u.useRef(null);
  return u.useEffect(
    () => {
      n.current = null;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), u.useEffect(() => {
    const i = e !== Pe;
    i && !n.current && (n.current = e), !i && n.current && (n.current = null);
  }, [e]), n.current ? Wt(e, n.current) : Pe;
}
function Xc(e) {
  u.useEffect(
    () => {
      if (!wn)
        return;
      const t = e.map((n) => {
        let {
          sensor: i
        } = n;
        return i.setup == null ? void 0 : i.setup();
      });
      return () => {
        for (const n of t)
          n == null || n();
      };
    },
    // TO-DO: Sensors length could theoretically change which would not be a valid dependency
    // eslint-disable-next-line react-hooks/exhaustive-deps
    e.map((t) => {
      let {
        sensor: n
      } = t;
      return n;
    })
  );
}
function Yc(e, t) {
  return u.useMemo(() => e.reduce((n, i) => {
    let {
      eventName: r,
      handler: a
    } = i;
    return n[r] = (l) => {
      a(l, t);
    }, n;
  }, {}), [e, t]);
}
function Sr(e) {
  return u.useMemo(() => e ? wc(e) : null, [e]);
}
const mi = [];
function Jc(e, t) {
  t === void 0 && (t = vt);
  const [n] = e, i = Sr(n ? Se(n) : null), [r, a] = u.useState(mi);
  function l() {
    a(() => e.length ? e.map((c) => vr(c) ? i : new Cs(t(c), c)) : mi);
  }
  const o = _n({
    callback: l
  });
  return De(() => {
    o == null || o.disconnect(), l(), e.forEach((c) => o == null ? void 0 : o.observe(c));
  }, [e]), r;
}
function _r(e) {
  if (!e)
    return null;
  if (e.children.length > 1)
    return e;
  const t = e.children[0];
  return Ft(t) ? t : e;
}
function Qc(e) {
  let {
    measure: t
  } = e;
  const [n, i] = u.useState(null), r = u.useCallback((d) => {
    for (const {
      target: m
    } of d)
      if (Ft(m)) {
        i((h) => {
          const g = t(m);
          return h ? {
            ...h,
            width: g.width,
            height: g.height
          } : g;
        });
        break;
      }
  }, [t]), a = _n({
    callback: r
  }), l = u.useCallback((d) => {
    const m = _r(d);
    a == null || a.disconnect(), m && (a == null || a.observe(m)), i(m ? t(m) : null);
  }, [t, a]), [o, c] = hn(l);
  return u.useMemo(() => ({
    nodeRef: o,
    rect: n,
    setRef: c
  }), [n, o, c]);
}
const ed = [{
  sensor: js,
  options: {}
}, {
  sensor: ks,
  options: {}
}], td = {
  current: {}
}, on = {
  draggable: {
    measure: ri
  },
  droppable: {
    measure: ri,
    strategy: Vt.WhileDragging,
    frequency: ns.Optimized
  },
  dragOverlay: {
    measure: vt
  }
};
class At extends Map {
  get(t) {
    var n;
    return t != null && (n = super.get(t)) != null ? n : void 0;
  }
  toArray() {
    return Array.from(this.values());
  }
  getEnabled() {
    return this.toArray().filter((t) => {
      let {
        disabled: n
      } = t;
      return !n;
    });
  }
  getNodeFor(t) {
    var n, i;
    return (n = (i = this.get(t)) == null ? void 0 : i.node.current) != null ? n : void 0;
  }
}
const nd = {
  activatorEvent: null,
  active: null,
  activeNode: null,
  activeNodeRect: null,
  collisions: null,
  containerNodeRect: null,
  draggableNodes: /* @__PURE__ */ new Map(),
  droppableRects: /* @__PURE__ */ new Map(),
  droppableContainers: /* @__PURE__ */ new At(),
  over: null,
  dragOverlay: {
    nodeRef: {
      current: null
    },
    rect: null,
    setRef: xn
  },
  scrollableAncestors: [],
  scrollableAncestorRects: [],
  measuringConfiguration: on,
  measureDroppableContainers: xn,
  windowRect: null,
  measuringScheduled: !1
}, Lr = {
  activatorEvent: null,
  activators: [],
  active: null,
  activeNodeRect: null,
  ariaDescribedById: {
    draggable: ""
  },
  dispatch: xn,
  draggableNodes: /* @__PURE__ */ new Map(),
  over: null,
  measureDroppableContainers: xn
}, Gt = /* @__PURE__ */ u.createContext(Lr), $r = /* @__PURE__ */ u.createContext(nd);
function sd() {
  return {
    draggable: {
      active: null,
      initialCoordinates: {
        x: 0,
        y: 0
      },
      nodes: /* @__PURE__ */ new Map(),
      translate: {
        x: 0,
        y: 0
      }
    },
    droppable: {
      containers: new At()
    }
  };
}
function id(e, t) {
  switch (t.type) {
    case ve.DragStart:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          initialCoordinates: t.initialCoordinates,
          active: t.active
        }
      };
    case ve.DragMove:
      return e.draggable.active == null ? e : {
        ...e,
        draggable: {
          ...e.draggable,
          translate: {
            x: t.coordinates.x - e.draggable.initialCoordinates.x,
            y: t.coordinates.y - e.draggable.initialCoordinates.y
          }
        }
      };
    case ve.DragEnd:
    case ve.DragCancel:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          active: null,
          initialCoordinates: {
            x: 0,
            y: 0
          },
          translate: {
            x: 0,
            y: 0
          }
        }
      };
    case ve.RegisterDroppable: {
      const {
        element: n
      } = t, {
        id: i
      } = n, r = new At(e.droppable.containers);
      return r.set(i, n), {
        ...e,
        droppable: {
          ...e.droppable,
          containers: r
        }
      };
    }
    case ve.SetDroppableDisabled: {
      const {
        id: n,
        key: i,
        disabled: r
      } = t, a = e.droppable.containers.get(n);
      if (!a || i !== a.key)
        return e;
      const l = new At(e.droppable.containers);
      return l.set(n, {
        ...a,
        disabled: r
      }), {
        ...e,
        droppable: {
          ...e.droppable,
          containers: l
        }
      };
    }
    case ve.UnregisterDroppable: {
      const {
        id: n,
        key: i
      } = t, r = e.droppable.containers.get(n);
      if (!r || i !== r.key)
        return e;
      const a = new At(e.droppable.containers);
      return a.delete(n), {
        ...e,
        droppable: {
          ...e.droppable,
          containers: a
        }
      };
    }
    default:
      return e;
  }
}
function rd(e) {
  let {
    disabled: t
  } = e;
  const {
    active: n,
    activatorEvent: i,
    draggableNodes: r
  } = u.useContext(Gt), a = pn(i), l = pn(n == null ? void 0 : n.id);
  return u.useEffect(() => {
    if (!t && !i && a && l != null) {
      if (!Nn(a) || document.activeElement === a.target)
        return;
      const o = r.get(l);
      if (!o)
        return;
      const {
        activatorNode: c,
        node: d
      } = o;
      if (!c.current && !d.current)
        return;
      requestAnimationFrame(() => {
        for (const m of [c.current, d.current]) {
          if (!m)
            continue;
          const h = tc(m);
          if (h) {
            h.focus();
            break;
          }
        }
      });
    }
  }, [i, t, r, l, a]), null;
}
function Rr(e, t) {
  let {
    transform: n,
    ...i
  } = t;
  return e != null && e.length ? e.reduce((r, a) => a({
    transform: r,
    ...i
  }), n) : n;
}
function ad(e) {
  return u.useMemo(
    () => ({
      draggable: {
        ...on.draggable,
        ...e == null ? void 0 : e.draggable
      },
      droppable: {
        ...on.droppable,
        ...e == null ? void 0 : e.droppable
      },
      dragOverlay: {
        ...on.dragOverlay,
        ...e == null ? void 0 : e.dragOverlay
      }
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e == null ? void 0 : e.draggable, e == null ? void 0 : e.droppable, e == null ? void 0 : e.dragOverlay]
  );
}
function od(e) {
  let {
    activeNode: t,
    measure: n,
    initialRect: i,
    config: r = !0
  } = e;
  const a = u.useRef(!1), {
    x: l,
    y: o
  } = typeof r == "boolean" ? {
    x: r,
    y: r
  } : r;
  De(() => {
    if (!l && !o || !t) {
      a.current = !1;
      return;
    }
    if (a.current || !i)
      return;
    const d = t == null ? void 0 : t.node.current;
    if (!d || d.isConnected === !1)
      return;
    const m = n(d), h = pr(m, i);
    if (l || (h.x = 0), o || (h.y = 0), a.current = !0, Math.abs(h.x) > 0 || Math.abs(h.y) > 0) {
      const g = xr(d);
      g && g.scrollBy({
        top: h.y,
        left: h.x
      });
    }
  }, [t, l, o, i, n]);
}
const Ln = /* @__PURE__ */ u.createContext({
  ...Pe,
  scaleX: 1,
  scaleY: 1
});
var Ze;
(function(e) {
  e[e.Uninitialized = 0] = "Uninitialized", e[e.Initializing = 1] = "Initializing", e[e.Initialized = 2] = "Initialized";
})(Ze || (Ze = {}));
const ld = /* @__PURE__ */ u.memo(function(t) {
  var n, i, r, a;
  let {
    id: l,
    accessibility: o,
    autoScroll: c = !0,
    children: d,
    sensors: m = ed,
    collisionDetection: h = xc,
    measuring: g,
    modifiers: f,
    ...b
  } = t;
  const R = u.useReducer(id, void 0, sd), [k, x] = R, [S, _] = oc(), [O, w] = u.useState(Ze.Uninitialized), y = O === Ze.Initialized, {
    draggable: {
      active: p,
      nodes: L,
      translate: M
    },
    droppable: {
      containers: A
    }
  } = k, I = p != null ? L.get(p) : null, C = u.useRef({
    initial: null,
    translated: null
  }), D = u.useMemo(() => {
    var U;
    return p != null ? {
      id: p,
      // It's possible for the active node to unmount while dragging
      data: (U = I == null ? void 0 : I.data) != null ? U : td,
      rect: C
    } : null;
  }, [p, I]), N = u.useRef(null), [j, H] = u.useState(null), [K, X] = u.useState(null), V = Ht(b, Object.values(b)), ue = qt("DndDescribedBy", l), fe = u.useMemo(() => A.getEnabled(), [A]), W = ad(g), {
    droppableRects: ce,
    measureDroppableContainers: E,
    measuringScheduled: G
  } = Uc(fe, {
    dragging: y,
    dependencies: [M.x, M.y],
    config: W.droppable
  }), ee = Wc(L, p), ae = u.useMemo(() => K ? gn(K) : null, [K]), de = $(), te = Bc(ee, W.draggable.measure);
  od({
    activeNode: p != null ? L.get(p) : null,
    config: de.layoutShiftCompensation,
    initialRect: te,
    measure: W.draggable.measure
  });
  const B = di(ee, W.draggable.measure, te), ie = di(ee ? ee.parentElement : null), oe = u.useRef({
    activatorEvent: null,
    active: null,
    activeNode: ee,
    collisionRect: null,
    collisions: null,
    droppableRects: ce,
    draggableNodes: L,
    draggingNode: null,
    draggingNodeRect: null,
    droppableContainers: A,
    over: null,
    scrollableAncestors: [],
    scrollAdjustedTranslate: null
  }), ke = A.getNodeFor((n = oe.current.over) == null ? void 0 : n.id), le = Qc({
    measure: W.dragOverlay.measure
  }), P = (i = le.nodeRef.current) != null ? i : ee, F = y ? (r = le.rect) != null ? r : B : null, v = !!(le.nodeRef.current && le.rect), Y = qc(v ? null : B), Q = Sr(P ? Se(P) : null), ne = Gc(y ? ke ?? ee : null), ge = Jc(ne), je = Rr(f, {
    transform: {
      x: M.x - Y.x,
      y: M.y - Y.y,
      scaleX: 1,
      scaleY: 1
    },
    activatorEvent: K,
    active: D,
    activeNodeRect: B,
    containerNodeRect: ie,
    draggingNodeRect: F,
    over: oe.current.over,
    overlayNodeRect: le.rect,
    scrollableAncestors: ne,
    scrollableAncestorRects: ge,
    windowRect: Q
  }), Re = ae ? ht(ae, M) : null, Ve = Zc(ne), ye = fi(Ve), Be = fi(Ve, [B]), Ae = ht(je, ye), Fe = F ? vc(F, je) : null, Ke = D && Fe ? h({
    active: D,
    collisionRect: Fe,
    droppableRects: ce,
    droppableContainers: fe,
    pointerCoordinates: Re
  }) : null, rt = hr(Ke, "id"), [Ie, Ct] = u.useState(null), Zt = v ? je : ht(je, Be), Xt = yc(Zt, (a = Ie == null ? void 0 : Ie.rect) != null ? a : null, B), at = u.useRef(null), kt = u.useCallback(
    (U, re) => {
      let {
        sensor: me,
        options: pe
      } = re;
      if (N.current == null)
        return;
      const be = L.get(N.current);
      if (!be)
        return;
      const Ne = U.nativeEvent, Me = new me({
        active: N.current,
        activeNode: be,
        event: Ne,
        options: pe,
        // Sensors need to be instantiated with refs for arguments that change over time
        // otherwise they are frozen in time with the stale arguments
        context: oe,
        onAbort(we) {
          if (!L.get(we))
            return;
          const {
            onDragAbort: Oe
          } = V.current, Ue = {
            id: we
          };
          Oe == null || Oe(Ue), S({
            type: "onDragAbort",
            event: Ue
          });
        },
        onPending(we, qe, Oe, Ue) {
          if (!L.get(we))
            return;
          const {
            onDragPending: Nt
          } = V.current, Ge = {
            id: we,
            constraint: qe,
            initialCoordinates: Oe,
            offset: Ue
          };
          Nt == null || Nt(Ge), S({
            type: "onDragPending",
            event: Ge
          });
        },
        onStart(we) {
          const qe = N.current;
          if (qe == null)
            return;
          const Oe = L.get(qe);
          if (!Oe)
            return;
          const {
            onDragStart: Ue
          } = V.current, jt = {
            activatorEvent: Ne,
            active: {
              id: qe,
              data: Oe.data,
              rect: C
            }
          };
          $t.unstable_batchedUpdates(() => {
            Ue == null || Ue(jt), w(Ze.Initializing), x({
              type: ve.DragStart,
              initialCoordinates: we,
              active: qe
            }), S({
              type: "onDragStart",
              event: jt
            }), H(at.current), X(Ne);
          });
        },
        onMove(we) {
          x({
            type: ve.DragMove,
            coordinates: we
          });
        },
        onEnd: ot(ve.DragEnd),
        onCancel: ot(ve.DragCancel)
      });
      at.current = Me;
      function ot(we) {
        return async function() {
          const {
            active: Oe,
            collisions: Ue,
            over: jt,
            scrollAdjustedTranslate: Nt
          } = oe.current;
          let Ge = null;
          if (Oe && Nt) {
            const {
              cancelDrop: St
            } = V.current;
            Ge = {
              activatorEvent: Ne,
              active: Oe,
              collisions: Ue,
              delta: Nt,
              over: jt
            }, we === ve.DragEnd && typeof St == "function" && await Promise.resolve(St(Ge)) && (we = ve.DragCancel);
          }
          N.current = null, $t.unstable_batchedUpdates(() => {
            x({
              type: we
            }), w(Ze.Uninitialized), Ct(null), H(null), X(null), at.current = null;
            const St = we === ve.DragEnd ? "onDragEnd" : "onDragCancel";
            if (Ge) {
              const $n = V.current[St];
              $n == null || $n(Ge), S({
                type: St,
                event: Ge
              });
            }
          });
        };
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [L]
  ), Yt = u.useCallback((U, re) => (me, pe) => {
    const be = me.nativeEvent, Ne = L.get(pe);
    if (
      // Another sensor is already instantiating
      N.current !== null || // No active draggable
      !Ne || // Event has already been captured
      be.dndKit || be.defaultPrevented
    )
      return;
    const Me = {
      active: Ne
    };
    U(me, re.options, Me) === !0 && (be.dndKit = {
      capturedBy: re.sensor
    }, N.current = pe, kt(me, re));
  }, [L, kt]), wt = Vc(m, Yt);
  Xc(m), De(() => {
    B && O === Ze.Initializing && w(Ze.Initialized);
  }, [B, O]), u.useEffect(
    () => {
      const {
        onDragMove: U
      } = V.current, {
        active: re,
        activatorEvent: me,
        collisions: pe,
        over: be
      } = oe.current;
      if (!re || !me)
        return;
      const Ne = {
        active: re,
        activatorEvent: me,
        collisions: pe,
        delta: {
          x: Ae.x,
          y: Ae.y
        },
        over: be
      };
      $t.unstable_batchedUpdates(() => {
        U == null || U(Ne), S({
          type: "onDragMove",
          event: Ne
        });
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [Ae.x, Ae.y]
  ), u.useEffect(
    () => {
      const {
        active: U,
        activatorEvent: re,
        collisions: me,
        droppableContainers: pe,
        scrollAdjustedTranslate: be
      } = oe.current;
      if (!U || N.current == null || !re || !be)
        return;
      const {
        onDragOver: Ne
      } = V.current, Me = pe.get(rt), ot = Me && Me.rect.current ? {
        id: Me.id,
        rect: Me.rect.current,
        data: Me.data,
        disabled: Me.disabled
      } : null, we = {
        active: U,
        activatorEvent: re,
        collisions: me,
        delta: {
          x: be.x,
          y: be.y
        },
        over: ot
      };
      $t.unstable_batchedUpdates(() => {
        Ct(ot), Ne == null || Ne(we), S({
          type: "onDragOver",
          event: we
        });
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rt]
  ), De(() => {
    oe.current = {
      activatorEvent: K,
      active: D,
      activeNode: ee,
      collisionRect: Fe,
      collisions: Ke,
      droppableRects: ce,
      draggableNodes: L,
      draggingNode: P,
      draggingNodeRect: F,
      droppableContainers: A,
      over: Ie,
      scrollableAncestors: ne,
      scrollAdjustedTranslate: Ae
    }, C.current = {
      initial: F,
      translated: Fe
    };
  }, [D, ee, Ke, Fe, L, P, F, ce, A, Ie, ne, Ae]), Tc({
    ...de,
    delta: M,
    draggingRect: Fe,
    pointerCoordinates: Re,
    scrollableAncestors: ne,
    scrollableAncestorRects: ge
  });
  const Jt = u.useMemo(() => ({
    active: D,
    activeNode: ee,
    activeNodeRect: B,
    activatorEvent: K,
    collisions: Ke,
    containerNodeRect: ie,
    dragOverlay: le,
    draggableNodes: L,
    droppableContainers: A,
    droppableRects: ce,
    over: Ie,
    measureDroppableContainers: E,
    scrollableAncestors: ne,
    scrollableAncestorRects: ge,
    measuringConfiguration: W,
    measuringScheduled: G,
    windowRect: Q
  }), [D, ee, B, K, Ke, ie, le, L, A, ce, Ie, E, ne, ge, W, G, Q]), Qt = u.useMemo(() => ({
    activatorEvent: K,
    activators: wt,
    active: D,
    activeNodeRect: B,
    ariaDescribedById: {
      draggable: ue
    },
    dispatch: x,
    draggableNodes: L,
    over: Ie,
    measureDroppableContainers: E
  }), [K, wt, D, B, x, ue, L, Ie, E]);
  return q.createElement(ur.Provider, {
    value: _
  }, q.createElement(Gt.Provider, {
    value: Qt
  }, q.createElement($r.Provider, {
    value: Jt
  }, q.createElement(Ln.Provider, {
    value: Xt
  }, d)), q.createElement(rd, {
    disabled: (o == null ? void 0 : o.restoreFocus) === !1
  })), q.createElement(dc, {
    ...o,
    hiddenTextDescribedById: ue
  }));
  function $() {
    const U = (j == null ? void 0 : j.autoScrollEnabled) === !1, re = typeof c == "object" ? c.enabled === !1 : c === !1, me = y && !U && !re;
    return typeof c == "object" ? {
      ...c,
      enabled: me
    } : {
      enabled: me
    };
  }
}), cd = /* @__PURE__ */ u.createContext(null), hi = "button", dd = "Draggable";
function ud(e) {
  let {
    id: t,
    data: n,
    disabled: i = !1,
    attributes: r
  } = e;
  const a = qt(dd), {
    activators: l,
    activatorEvent: o,
    active: c,
    activeNodeRect: d,
    ariaDescribedById: m,
    draggableNodes: h,
    over: g
  } = u.useContext(Gt), {
    role: f = hi,
    roleDescription: b = "draggable",
    tabIndex: R = 0
  } = r ?? {}, k = (c == null ? void 0 : c.id) === t, x = u.useContext(k ? Ln : cd), [S, _] = hn(), [O, w] = hn(), y = Yc(l, t), p = Ht(n);
  De(
    () => (h.set(t, {
      id: t,
      key: a,
      node: S,
      activatorNode: O,
      data: p
    }), () => {
      const M = h.get(t);
      M && M.key === a && h.delete(t);
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [h, t]
  );
  const L = u.useMemo(() => ({
    role: f,
    tabIndex: R,
    "aria-disabled": i,
    "aria-pressed": k && f === hi ? !0 : void 0,
    "aria-roledescription": b,
    "aria-describedby": m.draggable
  }), [i, f, R, k, b, m.draggable]);
  return {
    active: c,
    activatorEvent: o,
    activeNodeRect: d,
    attributes: L,
    isDragging: k,
    listeners: i ? void 0 : y,
    node: S,
    over: g,
    setNodeRef: _,
    setActivatorNodeRef: w,
    transform: x
  };
}
function Mr() {
  return u.useContext($r);
}
const fd = "Droppable", md = {
  timeout: 25
};
function hd(e) {
  let {
    data: t,
    disabled: n = !1,
    id: i,
    resizeObserverConfig: r
  } = e;
  const a = qt(fd), {
    active: l,
    dispatch: o,
    over: c,
    measureDroppableContainers: d
  } = u.useContext(Gt), m = u.useRef({
    disabled: n
  }), h = u.useRef(!1), g = u.useRef(null), f = u.useRef(null), {
    disabled: b,
    updateMeasurementsFor: R,
    timeout: k
  } = {
    ...md,
    ...r
  }, x = Ht(R ?? i), S = u.useCallback(
    () => {
      if (!h.current) {
        h.current = !0;
        return;
      }
      f.current != null && clearTimeout(f.current), f.current = setTimeout(() => {
        d(Array.isArray(x.current) ? x.current : [x.current]), f.current = null;
      }, k);
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [k]
  ), _ = _n({
    callback: S,
    disabled: b || !l
  }), O = u.useCallback((L, M) => {
    _ && (M && (_.unobserve(M), h.current = !1), L && _.observe(L));
  }, [_]), [w, y] = hn(O), p = Ht(t);
  return u.useEffect(() => {
    !_ || !w.current || (_.disconnect(), h.current = !1, _.observe(w.current));
  }, [w, _]), u.useEffect(
    () => (o({
      type: ve.RegisterDroppable,
      element: {
        id: i,
        key: a,
        disabled: n,
        node: w,
        rect: g,
        data: p
      }
    }), () => o({
      type: ve.UnregisterDroppable,
      key: a,
      id: i
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [i]
  ), u.useEffect(() => {
    n !== m.current.disabled && (o({
      type: ve.SetDroppableDisabled,
      id: i,
      key: a,
      disabled: n
    }), m.current.disabled = n);
  }, [i, a, n, o]), {
    active: l,
    rect: g,
    isOver: (c == null ? void 0 : c.id) === i,
    node: w,
    over: c,
    setNodeRef: y
  };
}
function pd(e) {
  let {
    animation: t,
    children: n
  } = e;
  const [i, r] = u.useState(null), [a, l] = u.useState(null), o = pn(n);
  return !n && !i && o && r(o), De(() => {
    if (!a)
      return;
    const c = i == null ? void 0 : i.key, d = i == null ? void 0 : i.props.id;
    if (c == null || d == null) {
      r(null);
      return;
    }
    Promise.resolve(t(d, a)).then(() => {
      r(null);
    });
  }, [t, i, a]), q.createElement(q.Fragment, null, n, i ? u.cloneElement(i, {
    ref: l
  }) : null);
}
const gd = {
  x: 0,
  y: 0,
  scaleX: 1,
  scaleY: 1
};
function xd(e) {
  let {
    children: t
  } = e;
  return q.createElement(Gt.Provider, {
    value: Lr
  }, q.createElement(Ln.Provider, {
    value: gd
  }, t));
}
const yd = {
  position: "fixed",
  touchAction: "none"
}, bd = (e) => Nn(e) ? "transform 250ms ease" : void 0, vd = /* @__PURE__ */ u.forwardRef((e, t) => {
  let {
    as: n,
    activatorEvent: i,
    adjustScale: r,
    children: a,
    className: l,
    rect: o,
    style: c,
    transform: d,
    transition: m = bd
  } = e;
  if (!o)
    return null;
  const h = r ? d : {
    ...d,
    scaleX: 1,
    scaleY: 1
  }, g = {
    ...yd,
    width: o.width,
    height: o.height,
    top: o.top,
    left: o.left,
    transform: st.Transform.toString(h),
    transformOrigin: r && i ? fc(i, o) : void 0,
    transition: typeof m == "function" ? m(i) : m,
    ...c
  };
  return q.createElement(n, {
    className: l,
    style: g,
    ref: t
  }, a);
}), Cd = (e) => (t) => {
  let {
    active: n,
    dragOverlay: i
  } = t;
  const r = {}, {
    styles: a,
    className: l
  } = e;
  if (a != null && a.active)
    for (const [o, c] of Object.entries(a.active))
      c !== void 0 && (r[o] = n.node.style.getPropertyValue(o), n.node.style.setProperty(o, c));
  if (a != null && a.dragOverlay)
    for (const [o, c] of Object.entries(a.dragOverlay))
      c !== void 0 && i.node.style.setProperty(o, c);
  return l != null && l.active && n.node.classList.add(l.active), l != null && l.dragOverlay && i.node.classList.add(l.dragOverlay), function() {
    for (const [c, d] of Object.entries(r))
      n.node.style.setProperty(c, d);
    l != null && l.active && n.node.classList.remove(l.active);
  };
}, kd = (e) => {
  let {
    transform: {
      initial: t,
      final: n
    }
  } = e;
  return [{
    transform: st.Transform.toString(t)
  }, {
    transform: st.Transform.toString(n)
  }];
}, wd = {
  duration: 250,
  easing: "ease",
  keyframes: kd,
  sideEffects: /* @__PURE__ */ Cd({
    styles: {
      active: {
        opacity: "0"
      }
    }
  })
};
function jd(e) {
  let {
    config: t,
    draggableNodes: n,
    droppableContainers: i,
    measuringConfiguration: r
  } = e;
  return jn((a, l) => {
    if (t === null)
      return;
    const o = n.get(a);
    if (!o)
      return;
    const c = o.node.current;
    if (!c)
      return;
    const d = _r(l);
    if (!d)
      return;
    const {
      transform: m
    } = Se(l).getComputedStyle(l), h = gr(m);
    if (!h)
      return;
    const g = typeof t == "function" ? t : Nd(t);
    return wr(c, r.draggable.measure), g({
      active: {
        id: a,
        data: o.data,
        node: c,
        rect: r.draggable.measure(c)
      },
      draggableNodes: n,
      dragOverlay: {
        node: l,
        rect: r.dragOverlay.measure(d)
      },
      droppableContainers: i,
      measuringConfiguration: r,
      transform: h
    });
  });
}
function Nd(e) {
  const {
    duration: t,
    easing: n,
    sideEffects: i,
    keyframes: r
  } = {
    ...wd,
    ...e
  };
  return (a) => {
    let {
      active: l,
      dragOverlay: o,
      transform: c,
      ...d
    } = a;
    if (!t)
      return;
    const m = {
      x: o.rect.left - l.rect.left,
      y: o.rect.top - l.rect.top
    }, h = {
      scaleX: c.scaleX !== 1 ? l.rect.width * c.scaleX / o.rect.width : 1,
      scaleY: c.scaleY !== 1 ? l.rect.height * c.scaleY / o.rect.height : 1
    }, g = {
      x: c.x - m.x,
      y: c.y - m.y,
      ...h
    }, f = r({
      ...d,
      active: l,
      dragOverlay: o,
      transform: {
        initial: c,
        final: g
      }
    }), [b] = f, R = f[f.length - 1];
    if (JSON.stringify(b) === JSON.stringify(R))
      return;
    const k = i == null ? void 0 : i({
      active: l,
      dragOverlay: o,
      ...d
    }), x = o.node.animate(f, {
      duration: t,
      easing: n,
      fill: "forwards"
    });
    return new Promise((S) => {
      x.onfinish = () => {
        k == null || k(), S();
      };
    });
  };
}
let pi = 0;
function Sd(e) {
  return u.useMemo(() => {
    if (e != null)
      return pi++, pi;
  }, [e]);
}
const _d = /* @__PURE__ */ q.memo((e) => {
  let {
    adjustScale: t = !1,
    children: n,
    dropAnimation: i,
    style: r,
    transition: a,
    modifiers: l,
    wrapperElement: o = "div",
    className: c,
    zIndex: d = 999
  } = e;
  const {
    activatorEvent: m,
    active: h,
    activeNodeRect: g,
    containerNodeRect: f,
    draggableNodes: b,
    droppableContainers: R,
    dragOverlay: k,
    over: x,
    measuringConfiguration: S,
    scrollableAncestors: _,
    scrollableAncestorRects: O,
    windowRect: w
  } = Mr(), y = u.useContext(Ln), p = Sd(h == null ? void 0 : h.id), L = Rr(l, {
    activatorEvent: m,
    active: h,
    activeNodeRect: g,
    containerNodeRect: f,
    draggingNodeRect: k.rect,
    over: x,
    overlayNodeRect: k.rect,
    scrollableAncestors: _,
    scrollableAncestorRects: O,
    transform: y,
    windowRect: w
  }), M = Ns(g), A = jd({
    config: i,
    draggableNodes: b,
    droppableContainers: R,
    measuringConfiguration: S
  }), I = M ? k.setRef : void 0;
  return q.createElement(xd, null, q.createElement(pd, {
    animation: A
  }, h && p ? q.createElement(vd, {
    key: p,
    id: h.id,
    ref: I,
    as: o,
    activatorEvent: m,
    adjustScale: t,
    className: c,
    transition: a,
    rect: M,
    style: {
      zIndex: d,
      ...r
    },
    transform: L
  }, n) : null));
});
function Er(e, t, n) {
  const i = e.slice();
  return i.splice(n < 0 ? i.length + n : n, 0, i.splice(t, 1)[0]), i;
}
function Ld(e, t) {
  return e.reduce((n, i, r) => {
    const a = t.get(i);
    return a && (n[r] = a), n;
  }, Array(e.length));
}
function sn(e) {
  return e !== null && e >= 0;
}
function $d(e, t) {
  if (e === t)
    return !0;
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
function Rd(e) {
  return typeof e == "boolean" ? {
    draggable: e,
    droppable: e
  } : e;
}
const Ar = (e) => {
  let {
    rects: t,
    activeIndex: n,
    overIndex: i,
    index: r
  } = e;
  const a = Er(t, i, n), l = t[r], o = a[r];
  return !o || !l ? null : {
    x: o.left - l.left,
    y: o.top - l.top,
    scaleX: o.width / l.width,
    scaleY: o.height / l.height
  };
}, Ir = "Sortable", Dr = /* @__PURE__ */ q.createContext({
  activeIndex: -1,
  containerId: Ir,
  disableTransforms: !1,
  items: [],
  overIndex: -1,
  useDragOverlay: !1,
  sortedRects: [],
  strategy: Ar,
  disabled: {
    draggable: !1,
    droppable: !1
  }
});
function Md(e) {
  let {
    children: t,
    id: n,
    items: i,
    strategy: r = Ar,
    disabled: a = !1
  } = e;
  const {
    active: l,
    dragOverlay: o,
    droppableRects: c,
    over: d,
    measureDroppableContainers: m
  } = Mr(), h = qt(Ir, n), g = o.rect !== null, f = u.useMemo(() => i.map((y) => typeof y == "object" && "id" in y ? y.id : y), [i]), b = l != null, R = l ? f.indexOf(l.id) : -1, k = d ? f.indexOf(d.id) : -1, x = u.useRef(f), S = !$d(f, x.current), _ = k !== -1 && R === -1 || S, O = Rd(a);
  De(() => {
    S && b && m(f);
  }, [S, f, b, m]), u.useEffect(() => {
    x.current = f;
  }, [f]);
  const w = u.useMemo(
    () => ({
      activeIndex: R,
      containerId: h,
      disabled: O,
      disableTransforms: _,
      items: f,
      overIndex: k,
      useDragOverlay: g,
      sortedRects: Ld(f, c),
      strategy: r
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [R, h, O.draggable, O.droppable, _, f, k, c, g, r]
  );
  return q.createElement(Dr.Provider, {
    value: w
  }, t);
}
const Ed = (e) => {
  let {
    id: t,
    items: n,
    activeIndex: i,
    overIndex: r
  } = e;
  return Er(n, i, r).indexOf(t);
}, Ad = (e) => {
  let {
    containerId: t,
    isSorting: n,
    wasDragging: i,
    index: r,
    items: a,
    newIndex: l,
    previousItems: o,
    previousContainerId: c,
    transition: d
  } = e;
  return !d || !i || o !== a && r === l ? !1 : n ? !0 : l !== r && t === c;
}, Id = {
  duration: 200,
  easing: "ease"
}, Pr = "transform", Dd = /* @__PURE__ */ st.Transition.toString({
  property: Pr,
  duration: 0,
  easing: "linear"
}), Pd = {
  roleDescription: "sortable"
};
function Od(e) {
  let {
    disabled: t,
    index: n,
    node: i,
    rect: r
  } = e;
  const [a, l] = u.useState(null), o = u.useRef(n);
  return De(() => {
    if (!t && n !== o.current && i.current) {
      const c = r.current;
      if (c) {
        const d = vt(i.current, {
          ignoreTransform: !0
        }), m = {
          x: c.left - d.left,
          y: c.top - d.top,
          scaleX: c.width / d.width,
          scaleY: c.height / d.height
        };
        (m.x || m.y) && l(m);
      }
    }
    n !== o.current && (o.current = n);
  }, [t, n, i, r]), u.useEffect(() => {
    a && l(null);
  }, [a]), a;
}
function Td(e) {
  let {
    animateLayoutChanges: t = Ad,
    attributes: n,
    disabled: i,
    data: r,
    getNewIndex: a = Ed,
    id: l,
    strategy: o,
    resizeObserverConfig: c,
    transition: d = Id
  } = e;
  const {
    items: m,
    containerId: h,
    activeIndex: g,
    disabled: f,
    disableTransforms: b,
    sortedRects: R,
    overIndex: k,
    useDragOverlay: x,
    strategy: S
  } = u.useContext(Dr), _ = zd(i, f), O = m.indexOf(l), w = u.useMemo(() => ({
    sortable: {
      containerId: h,
      index: O,
      items: m
    },
    ...r
  }), [h, r, O, m]), y = u.useMemo(() => m.slice(m.indexOf(l)), [m, l]), {
    rect: p,
    node: L,
    isOver: M,
    setNodeRef: A
  } = hd({
    id: l,
    data: w,
    disabled: _.droppable,
    resizeObserverConfig: {
      updateMeasurementsFor: y,
      ...c
    }
  }), {
    active: I,
    activatorEvent: C,
    activeNodeRect: D,
    attributes: N,
    setNodeRef: j,
    listeners: H,
    isDragging: K,
    over: X,
    setActivatorNodeRef: V,
    transform: ue
  } = ud({
    id: l,
    data: w,
    attributes: {
      ...Pd,
      ...n
    },
    disabled: _.draggable
  }), fe = Yl(A, j), W = !!I, ce = W && !b && sn(g) && sn(k), E = !x && K, G = E && ce ? ue : null, ae = ce ? G ?? (o ?? S)({
    rects: R,
    activeNodeRect: D,
    activeIndex: g,
    overIndex: k,
    index: O
  }) : null, de = sn(g) && sn(k) ? a({
    id: l,
    items: m,
    activeIndex: g,
    overIndex: k
  }) : O, te = I == null ? void 0 : I.id, B = u.useRef({
    activeId: te,
    items: m,
    newIndex: de,
    containerId: h
  }), ie = m !== B.current.items, oe = t({
    active: I,
    containerId: h,
    isDragging: K,
    isSorting: W,
    id: l,
    index: O,
    items: m,
    newIndex: B.current.newIndex,
    previousItems: B.current.items,
    previousContainerId: B.current.containerId,
    transition: d,
    wasDragging: B.current.activeId != null
  }), ke = Od({
    disabled: !oe,
    index: O,
    node: L,
    rect: p
  });
  return u.useEffect(() => {
    W && B.current.newIndex !== de && (B.current.newIndex = de), h !== B.current.containerId && (B.current.containerId = h), m !== B.current.items && (B.current.items = m);
  }, [W, de, h, m]), u.useEffect(() => {
    if (te === B.current.activeId)
      return;
    if (te != null && B.current.activeId == null) {
      B.current.activeId = te;
      return;
    }
    const P = setTimeout(() => {
      B.current.activeId = te;
    }, 50);
    return () => clearTimeout(P);
  }, [te]), {
    active: I,
    activeIndex: g,
    attributes: N,
    data: w,
    rect: p,
    index: O,
    newIndex: de,
    items: m,
    isOver: M,
    isSorting: W,
    isDragging: K,
    listeners: H,
    node: L,
    overIndex: k,
    over: X,
    setNodeRef: fe,
    setActivatorNodeRef: V,
    setDroppableNodeRef: A,
    setDraggableNodeRef: j,
    transform: ke ?? ae,
    transition: le()
  };
  function le() {
    if (
      // Temporarily disable transitions for a single frame to set up derived transforms
      ke || // Or to prevent items jumping to back to their "new" position when items change
      ie && B.current.newIndex === O
    )
      return Dd;
    if (!(E && !Nn(C) || !d) && (W || oe))
      return st.Transition.toString({
        ...d,
        property: Pr
      });
  }
}
function zd(e, t) {
  var n, i;
  return typeof e == "boolean" ? {
    draggable: e,
    // Backwards compatibility
    droppable: !1
  } : {
    draggable: (n = e == null ? void 0 : e.draggable) != null ? n : t.draggable,
    droppable: (i = e == null ? void 0 : e.droppable) != null ? i : t.droppable
  };
}
function bn(e) {
  if (!e)
    return !1;
  const t = e.data.current;
  return !!(t && "sortable" in t && typeof t.sortable == "object" && "containerId" in t.sortable && "items" in t.sortable && "index" in t.sortable);
}
const Hd = [se.Down, se.Right, se.Up, se.Left], Wd = (e, t) => {
  let {
    context: {
      active: n,
      collisionRect: i,
      droppableRects: r,
      droppableContainers: a,
      over: l,
      scrollableAncestors: o
    }
  } = t;
  if (Hd.includes(e.code)) {
    if (e.preventDefault(), !n || !i)
      return;
    const c = [];
    a.getEnabled().forEach((h) => {
      if (!h || h != null && h.disabled)
        return;
      const g = r.get(h.id);
      if (g)
        switch (e.code) {
          case se.Down:
            i.top < g.top && c.push(h);
            break;
          case se.Up:
            i.top > g.top && c.push(h);
            break;
          case se.Left:
            i.left > g.left && c.push(h);
            break;
          case se.Right:
            i.left < g.left && c.push(h);
            break;
        }
    });
    const d = pc({
      collisionRect: i,
      droppableRects: r,
      droppableContainers: c
    });
    let m = hr(d, "id");
    if (m === (l == null ? void 0 : l.id) && d.length > 1 && (m = d[1].id), m != null) {
      const h = a.get(n.id), g = a.get(m), f = g ? r.get(g.id) : null, b = g == null ? void 0 : g.node.current;
      if (b && f && h && g) {
        const k = Sn(b).some((y, p) => o[p] !== y), x = Or(h, g), S = Vd(h, g), _ = k || !x ? {
          x: 0,
          y: 0
        } : {
          x: S ? i.width - f.width : 0,
          y: S ? i.height - f.height : 0
        }, O = {
          x: f.left,
          y: f.top
        };
        return _.x && _.y ? O : Wt(O, _);
      }
    }
  }
};
function Or(e, t) {
  return !bn(e) || !bn(t) ? !1 : e.data.current.sortable.containerId === t.data.current.sortable.containerId;
}
function Vd(e, t) {
  return !bn(e) || !bn(t) || !Or(e, t) ? !1 : e.data.current.sortable.index < t.data.current.sortable.index;
}
const Tr = { xs: "col-span-1 row-span-1", s: "col-span-1 row-span-2", w: "col-span-2 row-span-2", t: "col-span-1 row-span-4", l: "col-span-2 row-span-4" }, Ud = { xs: "1×½", s: "1×1", w: "2×1", t: "1×2", l: "2×2" }, zr = "grid grid-flow-dense grid-cols-2 gap-3 @2xl:grid-cols-4 @5xl:grid-cols-6";
function It({ keys: e, sizeOf: t, renderTile: n, editing: i, className: r }) {
  return i ? /* @__PURE__ */ s.jsx(Bd, { keys: e, sizeOf: t, renderTile: n, editing: i, className: r }) : /* @__PURE__ */ s.jsx("ul", { className: J(zr, r), style: { gridAutoRows: "68px" }, children: e.map((a) => /* @__PURE__ */ s.jsx("li", { className: J(Tr[t(a)], "min-h-0 min-w-0"), children: n(a, t(a)) }, a)) });
}
function Bd({ keys: e, sizeOf: t, renderTile: n, editing: i, className: r }) {
  const { setDragActive: a } = it(), [l, o] = u.useState(null), c = uc(
    On(js, { activationConstraint: { distance: 4 } }),
    On(Nr, { activationConstraint: { delay: 220, tolerance: 8 } }),
    On(ks, { coordinateGetter: Wd })
  );
  return u.useEffect(() => () => a == null ? void 0 : a(!1), [a]), /* @__PURE__ */ s.jsxs(
    ld,
    {
      sensors: c,
      collisionDetection: hc,
      onDragStart: (d) => {
        o(String(d.active.id));
      },
      onDragOver: (d) => d.over && d.active.id !== d.over.id && i.onMoveOnto(String(d.active.id), String(d.over.id)),
      onDragEnd: () => {
        o(null);
      },
      onDragCancel: () => {
        o(null);
      },
      accessibility: { screenReaderInstructions: { draggable: "To move a tile, press Space, use the arrow keys, then press Space again to drop it. Escape cancels." } },
      children: [
        /* @__PURE__ */ s.jsx(Md, { items: e, strategy: () => null, children: /* @__PURE__ */ s.jsx("ul", { className: J(zr, r), style: { gridAutoRows: "68px" }, children: e.map((d, m) => /* @__PURE__ */ s.jsx(Fd, { id: d, size: t(d), first: m === 0, last: m === e.length - 1, editing: i, dragging: l === d, children: n(d, t(d)) }, d)) }) }),
        /* @__PURE__ */ s.jsx(_d, { dropAnimation: { duration: 180, easing: "cubic-bezier(.2,.8,.2,1)" }, children: l ? /* @__PURE__ */ s.jsx("div", { className: "h-full w-full scale-[1.03] rounded-[26px] opacity-95 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]", children: n(l, t(l)) }) : null })
      ]
    }
  );
}
function Fd({ id: e, size: t, first: n, last: i, editing: r, dragging: a, children: l }) {
  var g;
  const { setNodeRef: o, attributes: c, listeners: d } = Td({ id: e }), m = r.name(e), h = ((g = r.hasVisibilityRules) == null ? void 0 : g.call(r, e)) ?? !1;
  return /* @__PURE__ */ s.jsxs("li", { ref: o, className: J(Tr[t], "relative min-h-0 min-w-0", a && "opacity-30"), children: [
    /* @__PURE__ */ s.jsx("div", { inert: !0, className: "h-full w-full opacity-90 saturate-[.85]", children: l }),
    /* @__PURE__ */ s.jsx("div", { className: "pointer-events-none absolute inset-0 rounded-[26px] ring-2 ring-inset ring-[color-mix(in_srgb,var(--accent)_55%,transparent)] [background:color-mix(in_srgb,var(--accent)_6%,transparent)]" }),
    h ? /* @__PURE__ */ s.jsx("span", { className: "pointer-events-none absolute bottom-2 left-2 z-10 rounded-full bg-[var(--surface)]/90 px-2 py-0.5 text-[10px] font-medium text-[var(--accent)] shadow-sm", children: "Rule" }) : null,
    /* @__PURE__ */ s.jsxs("div", { className: "absolute -inset-x-2 -top-2 z-10 flex items-center justify-between", children: [
      /* @__PURE__ */ s.jsx(
        "span",
        {
          ...c,
          ...d,
          "aria-label": `Move ${m}`,
          className: "grid size-8 cursor-grab touch-none place-items-center rounded-full bg-[var(--surface)] shadow-md ring-1 ring-black/10 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] active:cursor-grabbing dark:ring-white/10",
          children: /* @__PURE__ */ s.jsx(T, { icon: ll, size: 16 })
        }
      ),
      /* @__PURE__ */ s.jsx(Kd, { id: e, name: m, size: t, first: n, last: i, editing: r })
    ] })
  ] });
}
function Kd({ id: e, name: t, size: n, first: i, last: r, editing: a }) {
  var d, m;
  const l = ((d = a.pinned) == null ? void 0 : d.call(a, e)) ?? !1, o = ((m = a.hasVisibilityRules) == null ? void 0 : m.call(a, e)) ?? !1, c = (a.sections ?? []).filter((h) => h.id !== a.currentSection);
  return /* @__PURE__ */ s.jsxs(Z, { children: [
    /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "secondary", "aria-label": `Edit ${t}: ${en[n]}`, className: "size-8 min-w-0 rounded-full bg-[var(--surface)] shadow-md ring-1 ring-black/10 dark:ring-white/10", children: /* @__PURE__ */ s.jsx(T, { icon: er, size: 17 }) }),
    /* @__PURE__ */ s.jsx(Z.Popover, { placement: "bottom end", className: "max-h-[65dvh] overflow-y-auto", children: /* @__PURE__ */ s.jsxs(
      Z.Menu,
      {
        "aria-label": `Edit ${t}`,
        onAction: (h) => {
          var f, b, R, k;
          const g = String(h);
          g.startsWith("size:") ? a.onSize(e, g.slice(5)) : g.startsWith("move:") ? (f = a.onMoveToSection) == null || f.call(a, e, g.slice(5)) : g === "editTile" ? (b = a.onEditTile) == null || b.call(a, e) : g === "visibility" ? (R = a.onEditVisibility) == null || R.call(a, e) : g === "earlier" ? a.onMoveBy(e, -1) : g === "later" ? a.onMoveBy(e, 1) : g === "pin" ? (k = a.onPin) == null || k.call(a, e) : g === "hide" && a.onHide(e);
        },
        children: [
          /* @__PURE__ */ s.jsxs(Z.Section, { children: [
            /* @__PURE__ */ s.jsx(En, { children: "Size" }),
            Qa.map((h) => /* @__PURE__ */ s.jsxs(Z.Item, { id: `size:${h}`, textValue: h === n ? `${en[h]}, current size` : en[h], children: [
              /* @__PURE__ */ s.jsx(T, { icon: Xe, size: 16, className: h === n ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ s.jsx(he, { children: en[h] }),
              /* @__PURE__ */ s.jsx("span", { className: "ml-auto pl-4 text-xs text-muted", children: Ud[h] })
            ] }, h))
          ] }),
          /* @__PURE__ */ s.jsxs(Z.Section, { children: [
            /* @__PURE__ */ s.jsx(En, { children: "Arrange" }),
            /* @__PURE__ */ s.jsxs(Z.Item, { id: "earlier", textValue: "Move earlier", isDisabled: i, children: [
              /* @__PURE__ */ s.jsx(T, { icon: ms, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ s.jsx(he, { children: "Move earlier" })
            ] }),
            /* @__PURE__ */ s.jsxs(Z.Item, { id: "later", textValue: "Move later", isDisabled: r, children: [
              /* @__PURE__ */ s.jsx(T, { icon: hs, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ s.jsx(he, { children: "Move later" })
            ] }),
            a.onEditTile ? /* @__PURE__ */ s.jsxs(Z.Item, { id: "editTile", textValue: "Edit tile", children: [
              /* @__PURE__ */ s.jsx(T, { icon: zt, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ s.jsx(he, { children: "Edit tile…" })
            ] }) : null,
            a.onEditVisibility ? /* @__PURE__ */ s.jsxs(Z.Item, { id: "visibility", textValue: "Visibility rules", children: [
              /* @__PURE__ */ s.jsx(T, { icon: gs, size: 16, className: o ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
              /* @__PURE__ */ s.jsx(he, { children: o ? "Visibility rules (active)…" : "Visibility rules…" })
            ] }) : null,
            a.onPin ? /* @__PURE__ */ s.jsxs(Z.Item, { id: "pin", textValue: l ? "Unpin" : "Pin to the top", children: [
              /* @__PURE__ */ s.jsx(T, { icon: l ? ml : nr, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ s.jsx(he, { children: l ? "Unpin" : "Pin to the top" })
            ] }) : null,
            /* @__PURE__ */ s.jsxs(Z.Item, { id: "hide", textValue: "Hide", children: [
              /* @__PURE__ */ s.jsx(T, { icon: fn, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ s.jsx(he, { children: "Hide" })
            ] })
          ] }),
          a.onMoveToSection && c.length > 0 ? /* @__PURE__ */ s.jsxs(Z.Section, { children: [
            /* @__PURE__ */ s.jsx(En, { children: "Move to section" }),
            c.map((h) => /* @__PURE__ */ s.jsx(Z.Item, { id: `move:${h.id}`, textValue: `Move to ${h.title}`, children: /* @__PURE__ */ s.jsx(he, { children: h.title }) }, h.id))
          ] }) : null
        ]
      }
    ) })
  ] });
}
const qd = {
  phone: "Phone layout",
  tablet: "Tablet layout",
  desktop: "Desktop layout",
  wide: "Tablet & desktop layout"
};
function Wn({ editor: e, device: t, compact: n }) {
  return e.editing ? /* @__PURE__ */ s.jsxs("div", { role: "toolbar", "aria-label": "Customize this room", className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ s.jsx("span", { className: "mr-1 text-xs text-muted", children: qd[t] }),
    /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "ghost", onPress: e.reset, children: "Reset" }),
    /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "ghost", onPress: e.cancel, children: "Cancel" }),
    /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "primary", onPress: e.save, isDisabled: !e.dirty, children: "Save" })
  ] }) : /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "tertiary", onPress: e.begin, isIconOnly: n, "aria-label": "Customize this room", className: n ? "size-9 min-w-0 rounded-full" : "", children: [
    /* @__PURE__ */ s.jsx(T, { icon: al, size: 16 }),
    n ? null : "Customize"
  ] });
}
function Gd({ editor: e, name: t }) {
  return !e.editing || !e.layout.hidden.length ? null : /* @__PURE__ */ s.jsxs("section", { "aria-label": "Hidden tiles", className: "mb-5 rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-3", children: [
    /* @__PURE__ */ s.jsxs("p", { className: "mb-2 px-1 text-[13px] font-semibold text-muted", children: [
      "Hidden (",
      e.layout.hidden.length,
      ")"
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap gap-2", children: e.layout.hidden.map((n) => /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "secondary", onPress: () => e.update((i) => ({ ...i, hidden: i.hidden.filter((r) => r !== n) })), "aria-label": `Show ${t(n)} again`, className: "gap-1.5", children: [
      /* @__PURE__ */ s.jsx(T, { icon: Xn, size: 14 }),
      t(n)
    ] }, n)) })
  ] });
}
function Zd({ room: e, href: t, tone: n = "card", children: i }) {
  return /* @__PURE__ */ s.jsxs("div", { className: J("flex flex-col items-center gap-3 px-6 py-12 text-center", n === "card" && "pro-surface rounded-[26px]"), children: [
    /* @__PURE__ */ s.jsx("span", { "aria-hidden": !0, className: "grid size-14 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] text-[var(--accent)]", children: /* @__PURE__ */ s.jsx(T, { icon: Pt, size: 24 }) }),
    /* @__PURE__ */ s.jsxs("div", { children: [
      /* @__PURE__ */ s.jsxs("p", { className: "text-[17px] font-semibold", children: [
        "Nothing in ",
        e,
        " yet"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "mx-auto mt-1 max-w-[34ch] text-sm text-muted", children: "Assign devices to this area in Home Assistant and they appear here, sorted by kind." })
    ] }),
    t !== null ? /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "secondary", className: "gap-1.5", onPress: () => t && window.open(t, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ s.jsx(T, { icon: ul, size: 15 }),
      "Open the area in Home Assistant"
    ] }) : null,
    i
  ] });
}
function gi({
  room: e,
  rooms: t,
  onRoom: n,
  className: i,
  titleClassName: r
}) {
  const a = J("min-w-0 truncate text-[24px] font-bold leading-tight tracking-[-0.02em]", r);
  return t.length <= 1 ? /* @__PURE__ */ s.jsx("h1", { className: J(a, i), children: e.name }) : /* @__PURE__ */ s.jsxs(Z, { children: [
    /* @__PURE__ */ s.jsxs(
      z,
      {
        variant: "ghost",
        "aria-label": `Jump to room (currently ${e.name})`,
        className: J("-ml-1.5 h-auto min-w-0 max-w-full justify-start gap-1 rounded-xl px-1.5 py-0.5 text-left", i),
        children: [
          /* @__PURE__ */ s.jsx("h1", { className: a, children: e.name }),
          /* @__PURE__ */ s.jsx(T, { icon: We, size: 18, className: "shrink-0 opacity-70" })
        ]
      }
    ),
    /* @__PURE__ */ s.jsx(Z.Popover, { placement: "bottom start", className: "max-h-[60dvh] min-w-52 overflow-y-auto", children: /* @__PURE__ */ s.jsx(Z.Menu, { "aria-label": "Jump to room", onAction: (l) => n(String(l)), children: t.map((l) => /* @__PURE__ */ s.jsxs(Z.Item, { id: l.id, textValue: l.id === e.id ? `${l.name}, current room` : l.name, children: [
      /* @__PURE__ */ s.jsx(T, { icon: Xe, size: 15, className: l.id === e.id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
      /* @__PURE__ */ s.jsx(he, { className: "truncate", children: l.name })
    ] }, l.id)) }) })
  ] });
}
function Hr({ room: e, rooms: t, onRoom: n }) {
  if (t.length <= 1) return null;
  const i = t.findIndex((l) => l.id === e.id), r = i > 0 ? t[i - 1] : null, a = i >= 0 && i < t.length - 1 ? t[i + 1] : null;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: !r, "aria-label": r ? `Previous room: ${r.name}` : "No previous room", onPress: () => r && n(r.id), className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ s.jsx(T, { icon: ms, size: 16 }) }),
    /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: !a, "aria-label": a ? `Next room: ${a.name}` : "No next room", onPress: () => a && n(a.id), className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ s.jsx(T, { icon: hs, size: 16 }) })
  ] });
}
function Wr({ onBack: e, className: t }) {
  return /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "ghost", className: J("gap-1.5 px-2.5 text-[13px] font-medium opacity-85", t), onPress: () => e == null ? void 0 : e(), children: [
    /* @__PURE__ */ s.jsx(T, { icon: Di, size: 15 }),
    "All rooms"
  ] });
}
function Xd({
  room: e,
  rooms: t,
  onRoom: n,
  onBack: i,
  right: r,
  light: a,
  hidePicker: l = !1
}) {
  return /* @__PURE__ */ s.jsxs("nav", { "aria-label": "Rooms", className: J("flex items-center gap-1", a && "text-white"), children: [
    /* @__PURE__ */ s.jsx(Wr, { onBack: i, className: "-ml-2 px-2" }),
    /* @__PURE__ */ s.jsx("span", { className: "flex-1" }),
    t.length > 1 ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      l ? null : /* @__PURE__ */ s.jsxs(Z, { children: [
        /* @__PURE__ */ s.jsxs(
          z,
          {
            size: "sm",
            variant: "ghost",
            "aria-label": `Jump to room (currently ${e.name})`,
            className: "h-8 max-w-[140px] min-w-0 gap-1 rounded-full px-2.5 text-xs font-medium opacity-85 sm:max-w-[200px]",
            children: [
              /* @__PURE__ */ s.jsx("span", { className: "truncate", children: e.name }),
              /* @__PURE__ */ s.jsx(T, { icon: We, size: 13, className: "shrink-0" })
            ]
          }
        ),
        /* @__PURE__ */ s.jsx(Z.Popover, { placement: "bottom end", className: "max-h-[60dvh] min-w-52 overflow-y-auto", children: /* @__PURE__ */ s.jsx(Z.Menu, { "aria-label": "Jump to room", onAction: (o) => n(String(o)), children: t.map((o) => /* @__PURE__ */ s.jsxs(Z.Item, { id: o.id, textValue: o.id === e.id ? `${o.name}, current room` : o.name, children: [
          /* @__PURE__ */ s.jsx(T, { icon: Xe, size: 15, className: o.id === e.id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsx(he, { className: "truncate", children: o.name })
        ] }, o.id)) }) })
      ] }),
      /* @__PURE__ */ s.jsx(Hr, { room: e, rooms: t, onRoom: n })
    ] }) : null,
    r
  ] });
}
function xi({ models: e, className: t }) {
  const n = Zl(e), i = [
    n.alertText ? { key: "alert", icon: ro, text: n.alertText, color: "text-red-500 dark:text-red-400", textClass: "font-semibold text-red-500 dark:text-red-400" } : null,
    n.temperature !== null ? { key: "temp", icon: ao, text: `${n.temperature.toFixed(1)}°`, color: "text-orange-500 dark:text-orange-400" } : null,
    n.humidity !== null ? { key: "hum", icon: oo, text: `${Math.round(n.humidity)}%`, color: "text-sky-500 dark:text-sky-400" } : null,
    n.lights ? { key: "lights", icon: lo, text: n.lightsOn ? `${n.lightsOn} light${n.lightsOn > 1 ? "s" : ""} on` : "Lights off", color: "text-amber-400 dark:text-amber-300" } : null,
    n.mediaLabel ? { key: "media", icon: tr, text: n.mediaLabel, color: "text-violet-500 dark:text-violet-400" } : null,
    n.climateAction && n.climateTarget !== null ? {
      key: "climate",
      icon: n.climateAction === "heating" ? co : uo,
      text: `${n.climateAction === "heating" ? "Heating" : "Cooling"} ${n.climateTarget}°`,
      color: n.climateAction === "heating" ? "text-rose-500 dark:text-rose-400" : "text-cyan-500 dark:text-cyan-400"
    } : null,
    n.fansOn > 0 ? { key: "fans", icon: us, text: n.fansOn === 1 ? "Fan on" : `${n.fansOn} fans on`, color: "text-teal-500 dark:text-teal-400" } : null,
    n.openingsOpen > 0 ? { key: "openings", icon: ol, text: `${n.openingsOpen} open`, color: "text-indigo-500 dark:text-indigo-400" } : null,
    n.locksUnlocked > 0 ? { key: "locks", icon: Ii, text: `${n.locksUnlocked} unlocked`, color: "text-pink-500 dark:text-pink-400" } : null,
    n.motionDetected ? { key: "motion", icon: bl, text: "Motion", color: "text-emerald-500 dark:text-emerald-400" } : null,
    n.vacuumStatus ? { key: "vacuum", icon: Ti, text: n.vacuumStatus, color: "text-teal-500 dark:text-teal-400" } : null
  ].filter((r) => r !== null);
  return i.length ? /* @__PURE__ */ s.jsx("p", { className: J("flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted", t), children: i.map((r) => /* @__PURE__ */ s.jsxs("span", { className: J("inline-flex items-center gap-1 tabular-nums", r.textClass), children: [
    /* @__PURE__ */ s.jsx(T, { icon: r.icon, size: 15, className: J("shrink-0", r.color) }),
    /* @__PURE__ */ s.jsx("span", { children: r.text })
  ] }, r.key)) }) : null;
}
function Yd(e, t) {
  for (const n of t) {
    const i = e.model(n);
    i.kind === "light" && i.isOn && i.available && e.actOn(n, { type: "toggle" });
  }
}
const Ss = (e) => e.name ?? ((t) => e.model(t).name);
function _s(e, t, n = !1, i) {
  return {
    name: t,
    onMoveOnto: (r, a) => e.update((l) => io(l, r, a)),
    onMoveBy: (r, a) => e.update((l) => so(l, r, a)),
    onSize: (r, a) => e.update((l) => no(l, r, a)),
    onHide: (r) => e.update((a) => Un(a, r)),
    ...n ? { pinned: (r) => e.layout.pinned.includes(r), onPin: (r) => e.update((a) => to(a, r)) } : {},
    ...i != null && i.sections ? { sections: i.sections, currentSection: i.currentSection, onMoveToSection: (r, a) => e.update((l) => eo(l, r, a, i.items)) } : {},
    ...i != null && i.onEditTile ? { onEditTile: i.onEditTile } : {},
    ...i != null && i.hasVisibilityRules ? { hasVisibilityRules: i.hasVisibilityRules } : {},
    ...i != null && i.onEditVisibility ? { onEditVisibility: i.onEditVisibility } : {}
  };
}
function Vr({
  id: e,
  title: t,
  summary: n,
  action: i,
  editor: r,
  index: a,
  count: l,
  isCustom: o = !1,
  hasVisibilityRules: c = !1,
  onEditVisibility: d,
  onRename: m,
  onDelete: h
}) {
  const g = !!(d || o && (m || h));
  return /* @__PURE__ */ s.jsxs("div", { className: "mb-2 flex min-h-8 items-center gap-2 px-1", children: [
    /* @__PURE__ */ s.jsx("h3", { className: "text-[15px] font-semibold", children: t }),
    r != null && r.editing && c ? /* @__PURE__ */ s.jsx("span", { className: "rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Conditional" }) : null,
    n ? /* @__PURE__ */ s.jsx("span", { className: "truncate text-[13px] text-muted", children: n }) : null,
    /* @__PURE__ */ s.jsx("span", { className: "flex-1" }),
    r != null && r.editing ? /* @__PURE__ */ s.jsxs("span", { className: "flex items-center gap-1", children: [
      g ? /* @__PURE__ */ s.jsxs(Z, { children: [
        /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "secondary", "aria-label": `${t} section options`, className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ s.jsx(T, { icon: er, size: 15 }) }),
        /* @__PURE__ */ s.jsx(Z.Popover, { placement: "bottom end", children: /* @__PURE__ */ s.jsxs(
          Z.Menu,
          {
            "aria-label": `${t} options`,
            onAction: (f) => {
              f === "rules" ? d == null || d() : f === "rename" ? m == null || m() : f === "delete" && (h == null || h());
            },
            children: [
              d ? /* @__PURE__ */ s.jsxs(Z.Item, { id: "rules", textValue: "Visibility rules", children: [
                /* @__PURE__ */ s.jsx(T, { icon: gs, size: 15, className: c ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
                /* @__PURE__ */ s.jsx(he, { children: "Visibility rules…" })
              ] }) : null,
              m ? /* @__PURE__ */ s.jsxs(Z.Item, { id: "rename", textValue: "Rename section", children: [
                /* @__PURE__ */ s.jsx(T, { icon: zt, size: 15, className: "shrink-0" }),
                /* @__PURE__ */ s.jsx(he, { children: "Rename section…" })
              ] }) : null,
              h ? /* @__PURE__ */ s.jsxs(Z.Item, { id: "delete", textValue: "Delete section", children: [
                /* @__PURE__ */ s.jsx(T, { icon: Ji, size: 15, className: "shrink-0 text-danger" }),
                /* @__PURE__ */ s.jsx(he, { children: "Delete section" })
              ] }) : null
            ]
          }
        ) })
      ] }) : null,
      /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "secondary", "aria-label": `Move ${t} up`, isDisabled: a === 0, onPress: () => r.update((f) => Ds(f, e, -1)), className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ s.jsx(T, { icon: Ot, size: 15 }) }),
      /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "secondary", "aria-label": `Move ${t} down`, isDisabled: a === l - 1, onPress: () => r.update((f) => Ds(f, e, 1)), className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ s.jsx(T, { icon: We, size: 15 }) })
    ] }) : i
  ] });
}
const Jd = (e) => ({ ...e, collapsed: [...fo] });
function ss(e, t) {
  return t.kind !== "car" || !e.focus ? lr(t) : t.available ? e.focus === "battery" || e.focus === "charging" ? t.charging === "charging" : e.focus === "lock" ? t.locked === !1 : e.focus === "climate" ? t.climateOn === !0 : !1 : !1;
}
function Qd({ models: e, phone: t, className: n }) {
  return /* @__PURE__ */ s.jsx("p", { className: J("max-w-[46ch] leading-snug", t ? "text-[17px]" : "text-[20px]", e.some(nt) ? "text-[hsl(4_82%_54%)]" : "opacity-80", n), children: Xl(e) });
}
function Ur({ props: e, editor: t }) {
  const n = t.layout, i = n.pinned.filter((l) => !n.hidden.includes(l));
  if (!i.length) return null;
  const r = t.editing ? _s(t, Ss(e), !0) : void 0, a = r && { ...r, onMoveOnto: (l, o) => t.update((c) => ({ ...c, pinned: tu(c.pinned, l, o) })), onMoveBy: (l, o) => t.update((c) => ({ ...c, pinned: nu(c.pinned, l, o) })) };
  return /* @__PURE__ */ s.jsxs("section", { "aria-label": "Pinned", className: "mb-6", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "mb-2 flex items-center gap-1.5 px-1 text-[15px] font-semibold", children: [
      /* @__PURE__ */ s.jsx(T, { icon: nr, size: 15, className: "text-[var(--accent)]" }),
      "Pinned"
    ] }),
    /* @__PURE__ */ s.jsx(It, { keys: i, sizeOf: (l) => n.sizes[l], renderTile: e.renderTile, editing: a })
  ] });
}
function eu({ props: e, editor: t, skip: n = () => !1 }) {
  const { room: i, model: r, renderTile: a } = e, l = t.layout, o = i.items.filter((x) => !n(x.key)), c = o.filter((x) => !l.hidden.includes(x.key) && ss(x, r(x.key))).map((x) => x.key), [d, m] = u.useState(c), h = c.join(",");
  u.useEffect(() => m((x) => c.every((S) => x.includes(S)) ? x : [...x, ...c.filter((S) => !x.includes(S))]), [h]);
  const g = l.pinned.filter((x) => !l.hidden.includes(x)), f = o.map((x) => x.key).filter((x) => d.includes(x) && !g.includes(x) && !l.hidden.includes(x)).sort((x, S) => Number(nt(r(S))) - Number(nt(r(x)))), b = /* @__PURE__ */ new Set([...g, ...t.editing ? [] : f]), R = Pi(l).map((x) => ({ ...x, keys: x.keys.filter((S) => !b.has(S) && !n(S)) })).filter((x) => x.keys.length), k = t.editing ? _s(t, Ss(e), !0) : void 0;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(Ur, { props: e, editor: t }),
    t.editing ? /* @__PURE__ */ s.jsx("p", { className: "mb-5 rounded-2xl bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] px-4 py-3 text-sm", children: "“Now” fills itself with what is on or needs a look. Pin a tile to keep it on top; set sizes and order below." }) : f.length ? /* @__PURE__ */ s.jsxs("section", { "aria-label": "Now", className: "mb-7", children: [
      /* @__PURE__ */ s.jsx("div", { className: "mb-2 px-1 text-[15px] font-semibold", children: "Now" }),
      /* @__PURE__ */ s.jsx(It, { keys: f, sizeOf: (x) => l.sizes[x], renderTile: a })
    ] }) : null,
    R.length ? /* @__PURE__ */ s.jsxs("section", { "aria-label": t.editing ? "All tiles" : "Everything else", children: [
      t.editing ? null : /* @__PURE__ */ s.jsx("div", { className: "mb-2 px-1 text-[13px] font-semibold uppercase tracking-wide text-muted", children: "Everything else" }),
      /* @__PURE__ */ s.jsx("div", { className: J(!t.editing && "pro-surface divide-y divide-[color-mix(in_srgb,currentColor_8%,transparent)] overflow-hidden rounded-[22px]"), children: R.map((x, S) => {
        const _ = t.editing || !l.collapsed.includes(x.id), O = x.keys.map(r), w = mt(l, x.id);
        return t.editing ? /* @__PURE__ */ s.jsxs("section", { "aria-label": w, className: "mb-6", children: [
          /* @__PURE__ */ s.jsx(Vr, { id: x.id, title: w, editor: t, index: S, count: R.length }),
          /* @__PURE__ */ s.jsx(It, { keys: x.keys, sizeOf: (y) => l.sizes[y], renderTile: a, editing: k })
        ] }, x.id) : /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsxs(
            z,
            {
              variant: "ghost",
              "aria-expanded": _,
              onPress: () => t.commit((y) => mo(y, x.id)),
              className: "flex h-auto w-full items-center justify-start gap-3 rounded-none px-4 py-3.5 text-left",
              children: [
                /* @__PURE__ */ s.jsx("span", { className: "text-[15px] font-semibold", children: w }),
                /* @__PURE__ */ s.jsx("span", { className: "min-w-0 flex-1 truncate text-[13px] font-normal text-muted", children: Qn(x.id, O) }),
                /* @__PURE__ */ s.jsx("span", { className: "text-[13px] font-normal tabular-nums text-muted", children: x.keys.length }),
                /* @__PURE__ */ s.jsx(T, { icon: _ ? We : hs, size: 16, className: "shrink-0 opacity-60" })
              ]
            }
          ),
          _ ? /* @__PURE__ */ s.jsx(It, { keys: x.keys, sizeOf: (y) => l.sizes[y], renderTile: a, className: "px-3 pb-3" }) : null
        ] }, x.id);
      }) })
    ] }) : null
  ] });
}
function tu(e, t, n) {
  const i = e.filter((r) => r !== t);
  return i.splice(e.indexOf(n), 0, t), i;
}
function nu(e, t, n) {
  const i = e.indexOf(t), r = i + n;
  if (r < 0 || r >= e.length) return e;
  const a = [...e];
  return [a[i], a[r]] = [a[r], a[i]], a;
}
function su({
  views: e = !1,
  editor: t,
  view: n,
  onView: i,
  inset: r = !0,
  editExtras: a,
  editPanel: l,
  hideEditBar: o = !1,
  headerEnd: c,
  onEditTile: d,
  onOpenEntities: m,
  onAddSection: h,
  onRenameSection: g,
  onEditSectionVisibility: f,
  onEditTileVisibility: b,
  visibilityCtx: R,
  ...k
}) {
  const { room: x, device: S, model: _, renderTile: O } = k, [w, y] = u.useState("all"), p = n ?? w, L = (v) => i ? i(v) : y(v), M = e && p === "now" && !t.editing, A = t.layout, I = u.useRef(null), C = S === "phone", D = x.items.map((v) => _(v.key)), N = (v) => {
    const Y = _(v);
    return Y.kind === "scene" || Y.kind === "reading";
  }, j = new Map(x.items.map((v) => [v.key, v])), H = (v) => {
    const Y = j.get(v);
    return Y ? ss(Y, _(v)) : !1;
  }, X = (t.editing ? ho(A) : Pi(A)).map((v) => {
    let Y = v.keys.filter((Q) => !N(Q));
    return !t.editing && R && A.cardRules && (Y = Y.filter(
      (Q) => {
        var ne;
        return Ps((ne = A.cardRules) == null ? void 0 : ne[Q], {
          ...R,
          isActive: H(Q)
        });
      }
    )), { ...v, keys: Y };
  }).filter((v) => {
    var Y;
    return t.editing ? v.keys.length > 0 || Os(A, v.id) : v.keys.length === 0 ? !1 : R && ((Y = A.sectionRules) != null && Y[v.id]) ? Ps(A.sectionRules[v.id], {
      ...R,
      isActive: v.keys.some(H)
    }) : !0;
  }), V = X.map((v) => ({ id: v.id, title: mt(A, v.id) })), ue = x.items.filter((v) => _(v.key).kind === "scene").map((v) => v.key), fe = x.items.filter((v) => _(v.key).kind === "reading").map((v) => v.key), W = Ts(ue, A.railScenesOrder), ce = Ts(fe, A.railReadingsOrder), E = W.filter((v) => !A.hidden.includes(v)), G = ce.filter((v) => !A.hidden.includes(v)), ee = x.items.filter((v) => !N(v.key) && !A.hidden.includes(v.key) && ss(v, _(v.key))).length, ae = e && x.items.length && !t.editing ? /* @__PURE__ */ s.jsxs(Tt, { "aria-label": "View", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([p]), onSelectionChange: (v) => L([...v][0]), className: "shrink-0", children: [
    /* @__PURE__ */ s.jsx(ze, { id: "all", className: "text-xs", children: "All" }),
    /* @__PURE__ */ s.jsxs(ze, { id: "now", className: "text-xs", children: [
      "Now",
      ee ? ` · ${ee}` : ""
    ] })
  ] }) : null, de = (v) => {
    var Y, Q;
    return (Q = (Y = I.current) == null ? void 0 : Y.querySelector(`[data-section="${v}"]`)) == null ? void 0 : Q.scrollIntoView({ behavior: "smooth", block: "start" });
  }, te = /* @__PURE__ */ s.jsx(
    "div",
    {
      "aria-hidden": !0,
      className: J(
        "grid place-items-center overflow-hidden rounded-[22px] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]",
        C ? "h-full w-full" : "aspect-[4/3]"
      ),
      style: x.photo ? { backgroundImage: x.photo, backgroundSize: "cover", backgroundPosition: "center" } : void 0,
      children: x.photo ? null : /* @__PURE__ */ s.jsx(T, { icon: ds, size: 28 })
    }
  ), B = X.length > 1 && !M ? /* @__PURE__ */ s.jsx("nav", { "aria-label": "Sections", className: J(C ? "flex gap-1.5 overflow-x-auto [scrollbar-width:none]" : "flex flex-col gap-0.5"), children: X.map((v) => /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: C ? "secondary" : "ghost", onPress: () => de(v.id), className: J(C ? "h-8 shrink-0 rounded-full px-3 text-xs" : "h-9 justify-between rounded-xl px-3 text-[13px]"), children: [
    /* @__PURE__ */ s.jsx("span", { children: mt(A, v.id) }),
    C ? null : /* @__PURE__ */ s.jsx("span", { className: "text-xs font-normal text-muted", children: Qn(v.id, v.keys.map(_)) || v.keys.length })
  ] }, v.id)) }) : null, ie = Ss(k), oe = t.editing && (W.length > 0 || ce.length > 0) ? /* @__PURE__ */ s.jsxs("section", { "aria-label": "Scenes and readings in rail", className: "pro-surface mb-5 flex flex-col gap-3 rounded-2xl p-3", children: [
    W.length > 0 ? /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ s.jsx("p", { className: "text-xs font-semibold text-muted", children: "Scenes order & visibility" }),
      W.map((v, Y) => {
        const Q = A.hidden.includes(v);
        return /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
          /* @__PURE__ */ s.jsx("span", { className: J("min-w-0 flex-1 truncate font-medium", Q && "text-muted line-through"), children: ie(v) }),
          /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: Y === 0, "aria-label": `Move ${ie(v)} up`, onPress: () => t.update((ne) => ({ ...ne, railScenesOrder: tn(ue, ne.railScenesOrder, v, -1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ s.jsx(T, { icon: Ot, size: 14 }) }),
          /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: Y === W.length - 1, "aria-label": `Move ${ie(v)} down`, onPress: () => t.update((ne) => ({ ...ne, railScenesOrder: tn(ue, ne.railScenesOrder, v, 1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ s.jsx(T, { icon: We, size: 14 }) }),
          d ? /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${ie(v)}`, onPress: () => d(v), className: "size-7 min-w-0", children: /* @__PURE__ */ s.jsx(T, { icon: zt, size: 14 }) }) : null,
          /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": Q ? `Show ${ie(v)}` : `Hide ${ie(v)}`, onPress: () => t.update((ne) => Q ? zs(ne, v) : Un(ne, v)), className: "size-7 min-w-0", children: /* @__PURE__ */ s.jsx(T, { icon: Q ? Xn : fn, size: 14 }) })
        ] }, v);
      })
    ] }) : null,
    ce.length > 0 ? /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ s.jsx("p", { className: "text-xs font-semibold text-muted", children: "Readings order & visibility" }),
      ce.map((v, Y) => {
        const Q = A.hidden.includes(v);
        return /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
          /* @__PURE__ */ s.jsx("span", { className: J("min-w-0 flex-1 truncate font-medium", Q && "text-muted line-through"), children: ie(v) }),
          /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: Y === 0, "aria-label": `Move ${ie(v)} up`, onPress: () => t.update((ne) => ({ ...ne, railReadingsOrder: tn(fe, ne.railReadingsOrder, v, -1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ s.jsx(T, { icon: Ot, size: 14 }) }),
          /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: Y === ce.length - 1, "aria-label": `Move ${ie(v)} down`, onPress: () => t.update((ne) => ({ ...ne, railReadingsOrder: tn(fe, ne.railReadingsOrder, v, 1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ s.jsx(T, { icon: We, size: 14 }) }),
          d ? /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${ie(v)}`, onPress: () => d(v), className: "size-7 min-w-0", children: /* @__PURE__ */ s.jsx(T, { icon: zt, size: 14 }) }) : null,
          /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": Q ? `Show ${ie(v)}` : `Hide ${ie(v)}`, onPress: () => t.update((ne) => Q ? zs(ne, v) : Un(ne, v)), className: "size-7 min-w-0", children: /* @__PURE__ */ s.jsx(T, { icon: Q ? Xn : fn, size: 14 }) })
        ] }, v);
      })
    ] }) : null
  ] }) : null, ke = /* @__PURE__ */ s.jsxs("div", { className: "@container min-w-0 flex-1", children: [
    x.items.length ? null : /* @__PURE__ */ s.jsx(Zd, { room: x.name, href: x.haUrl }),
    x.items.length && !X.length && !t.editing ? /* @__PURE__ */ s.jsxs("p", { className: "px-1 py-6 text-sm text-muted", children: [
      "Only readings here: they're all on the ",
      C ? "top" : "left",
      "."
    ] }) : null,
    t.editing && l ? /* @__PURE__ */ s.jsx("div", { className: "mb-4", children: l }) : null,
    t.editing && (h || m) ? /* @__PURE__ */ s.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-2", children: [
      h ? /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "secondary", onPress: h, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ s.jsx(T, { icon: Pt, size: 14 }),
        "New section"
      ] }) : null,
      m ? /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "secondary", onPress: m, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ s.jsx(T, { icon: Pt, size: 14 }),
        "Add / manage entities"
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ s.jsx(Gd, { editor: t, name: ie }),
    t.editing && a ? /* @__PURE__ */ s.jsx("div", { className: "mb-5", children: a }) : null,
    oe,
    e && t.editing ? /* @__PURE__ */ s.jsx(Ur, { props: k, editor: t }) : null,
    X.map((v, Y) => {
      var Re, Ve;
      const Q = v.keys.map(_), ne = v.id === "lights" && Q.some((ye) => ye.isOn && ye.available), ge = mt(A, v.id), je = Os(A, v.id);
      return /* @__PURE__ */ s.jsxs("section", { "data-section": v.id, "aria-label": ge, className: J("mb-6", C ? "scroll-mt-14" : "scroll-mt-4"), children: [
        /* @__PURE__ */ s.jsx(
          Vr,
          {
            id: v.id,
            title: ge,
            summary: Qn(v.id, Q),
            editor: t,
            index: Y,
            count: X.length,
            isCustom: je,
            hasVisibilityRules: !!((Ve = (Re = A.sectionRules) == null ? void 0 : Re[v.id]) != null && Ve.length),
            onEditVisibility: f ? () => f(v.id) : void 0,
            onRename: je && g ? () => g(v.id) : void 0,
            onDelete: je ? () => t.update((ye) => po(ye, v.id, x.items)) : void 0,
            action: ne ? /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "secondary", onPress: () => Yd(k, v.keys), className: "h-8 rounded-full px-3 text-xs", children: "All off" }) : void 0
          }
        ),
        v.keys.length === 0 && t.editing ? /* @__PURE__ */ s.jsx("div", { className: "flex min-h-20 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section — open any tile’s “⋯” menu and choose Move to section." }) : /* @__PURE__ */ s.jsx(
          It,
          {
            keys: v.keys,
            sizeOf: (ye) => A.sizes[ye],
            renderTile: O,
            editing: t.editing ? _s(t, ie, e, {
              items: x.items,
              sections: V,
              currentSection: v.id,
              onEditTile: d,
              hasVisibilityRules: (ye) => {
                var Be, Ae;
                return !!((Ae = (Be = A.cardRules) == null ? void 0 : Be[ye]) != null && Ae.length);
              },
              onEditVisibility: b
            }) : void 0
          }
        )
      ] }, v.id);
    })
  ] }), P = M ? /* @__PURE__ */ s.jsxs("div", { className: "@container min-w-0 flex-1", children: [
    C ? null : /* @__PURE__ */ s.jsx(Qd, { models: D, phone: C, className: "mb-5 px-1" }),
    /* @__PURE__ */ s.jsx(eu, { props: k, editor: t, skip: N })
  ] }) : ke;
  if (C) {
    const v = x.items.length && !o || c ? /* @__PURE__ */ s.jsxs("span", { className: "flex items-center gap-0.5", children: [
      x.items.length && !o ? /* @__PURE__ */ s.jsx(Wn, { editor: t, device: S, compact: !t.editing }) : null,
      c
    ] }) : null;
    return /* @__PURE__ */ s.jsxs("div", { ref: I, className: J(r ? "px-4 pb-6 pt-3" : "pb-6"), children: [
      /* @__PURE__ */ s.jsx(Xd, { room: x, rooms: k.rooms, onRoom: k.onRoom, onBack: k.onBack, hidePicker: !0, right: v }),
      /* @__PURE__ */ s.jsxs("header", { className: "mb-3.5 mt-1.5 flex items-center gap-3", children: [
        /* @__PURE__ */ s.jsx("div", { className: "size-[84px] shrink-0", children: te }),
        /* @__PURE__ */ s.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
          /* @__PURE__ */ s.jsx(gi, { room: x, rooms: k.rooms, onRoom: k.onRoom }),
          /* @__PURE__ */ s.jsx(xi, { models: D, className: "text-[13px]" })
        ] })
      ] }),
      t.editing && x.items.length && !o ? /* @__PURE__ */ s.jsx("div", { className: "mb-3", children: /* @__PURE__ */ s.jsx(Wn, { editor: t, device: S }) }) : null,
      E.length ? /* @__PURE__ */ s.jsx("div", { className: "-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none]", children: E.map((Y) => /* @__PURE__ */ s.jsx("div", { className: "h-[52px] min-w-[144px] max-w-[208px] shrink-0", children: O(Y, "xs") }, Y)) }) : null,
      B || ae ? /* @__PURE__ */ s.jsxs("div", { className: "sticky top-0 z-10 -mx-4 mb-3 flex items-center gap-2 bg-[var(--background)]/85 px-4 py-2 backdrop-blur-md", children: [
        ae,
        B ? /* @__PURE__ */ s.jsx("div", { className: "min-w-0 flex-1", children: B }) : null
      ] }) : null,
      P
    ] });
  }
  const F = /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1", children: [
    /* @__PURE__ */ s.jsx(Wr, { onBack: k.onBack }),
    /* @__PURE__ */ s.jsx(Hr, { room: x, rooms: k.rooms, onRoom: k.onRoom }),
    c
  ] });
  return /* @__PURE__ */ s.jsxs("div", { ref: I, className: J("flex items-start gap-6", r ? "px-6 pb-8 pt-4" : "pb-8"), children: [
    /* @__PURE__ */ s.jsxs("aside", { "aria-label": x.name, className: "sticky top-4 flex max-h-[calc(100vh-2rem)] w-[248px] shrink-0 flex-col gap-4 overflow-y-auto [scrollbar-width:thin] [&>*]:shrink-0", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx(gi, { room: x, rooms: k.rooms, onRoom: k.onRoom, titleClassName: "text-[28px] font-semibold" }),
        /* @__PURE__ */ s.jsx(xi, { models: D, className: "mt-1.5" })
      ] }),
      te,
      x.items.length && !o ? /* @__PURE__ */ s.jsx(Wn, { editor: t, device: S }) : null,
      E.length ? /* @__PURE__ */ s.jsx(yi, { title: "Scenes", keys: E, renderTile: O }) : null,
      G.length ? /* @__PURE__ */ s.jsx(yi, { title: "Readings", keys: G, renderTile: O }) : null,
      B ? /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("p", { className: "mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-muted", children: "On this page" }),
        B
      ] }) : null
    ] }),
    e ? /* @__PURE__ */ s.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "mb-4 flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ s.jsx("div", { children: ae }),
        F
      ] }),
      P
    ] }) : /* @__PURE__ */ s.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ s.jsx("div", { className: "mb-4 flex justify-end", children: F }),
      ke
    ] })
  ] });
}
function yi({ title: e, keys: t, renderTile: n }) {
  return /* @__PURE__ */ s.jsxs("section", { "aria-label": e, children: [
    /* @__PURE__ */ s.jsx("p", { className: "mb-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-muted", children: e }),
    /* @__PURE__ */ s.jsx("ul", { className: "grid grid-cols-1 gap-2", style: { gridAutoRows: "68px" }, children: t.map((i) => /* @__PURE__ */ s.jsx("li", { className: "min-w-0", children: n(i, "xs") }, i)) })
  ] });
}
const tt = ["phone", "tablet", "desktop"], Dt = { phone: Ao, tablet: yl, desktop: il }, Le = { phone: "Phone", tablet: "Tablet", desktop: "Desktop" };
function iu({
  editingDevice: e,
  detectedDevice: t,
  pinnedDevice: n,
  onSelectEditingDevice: i,
  onSetPinnedDevice: r,
  onCopyFrom: a
}) {
  const l = tt.filter((o) => o !== e);
  return /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ s.jsx(
      Tt,
      {
        "aria-label": "Device layout to edit",
        size: "sm",
        selectionMode: "single",
        disallowEmptySelection: !0,
        selectedKeys: /* @__PURE__ */ new Set([e]),
        onSelectionChange: (o) => {
          const c = [...o][0];
          c && i(c);
        },
        children: tt.map((o) => /* @__PURE__ */ s.jsxs(ze, { id: o, "aria-label": `Edit ${Le[o]} layout`, children: [
          /* @__PURE__ */ s.jsx(T, { icon: Dt[o], size: 15 }),
          /* @__PURE__ */ s.jsx("span", { className: "max-sm:hidden", children: Le[o] })
        ] }, o))
      }
    ),
    a ? /* @__PURE__ */ s.jsxs(Z, { children: [
      /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "ghost", className: "gap-1.5 text-xs", children: [
        /* @__PURE__ */ s.jsx(T, { icon: Yi, size: 14 }),
        "Copy from…"
      ] }),
      /* @__PURE__ */ s.jsx(Z.Popover, { placement: "bottom start", children: /* @__PURE__ */ s.jsx(
        Z.Menu,
        {
          "aria-label": "Copy layout from another device",
          onAction: (o) => a(String(o)),
          children: l.map((o) => /* @__PURE__ */ s.jsxs(Z.Item, { id: o, textValue: `Copy from ${Le[o]}`, children: [
            /* @__PURE__ */ s.jsx(T, { icon: Dt[o], size: 15, className: "shrink-0" }),
            /* @__PURE__ */ s.jsxs(he, { children: [
              "Copy from ",
              Le[o]
            ] })
          ] }, o))
        }
      ) })
    ] }) : null,
    r ? /* @__PURE__ */ s.jsxs(Z, { children: [
      /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "ghost", className: "text-xs text-muted", children: [
        "Screen: ",
        n ? `Pinned (${Le[n]})` : `Auto (${Le[t]})`
      ] }),
      /* @__PURE__ */ s.jsx(Z.Popover, { placement: "bottom start", children: /* @__PURE__ */ s.jsxs(
        Z.Menu,
        {
          "aria-label": "Pin this screen to a device layout",
          onAction: (o) => {
            const c = String(o);
            r(c === "auto" ? null : c);
          },
          children: [
            /* @__PURE__ */ s.jsx(Z.Item, { id: "auto", textValue: `Automatic (${Le[t]})`, children: /* @__PURE__ */ s.jsxs(he, { children: [
              "Automatic (",
              Le[t],
              ")"
            ] }) }),
            tt.map((o) => /* @__PURE__ */ s.jsxs(Z.Item, { id: o, textValue: `Pin to ${Le[o]}`, children: [
              /* @__PURE__ */ s.jsx(T, { icon: Dt[o], size: 15, className: "shrink-0" }),
              /* @__PURE__ */ s.jsxs(he, { children: [
                "Pin to ",
                Le[o]
              ] })
            ] }, o))
          ]
        }
      ) })
    ] }) : null
  ] });
}
function ru({
  scope: e,
  mode: t,
  onAdminTargetChange: n,
  onToggleShare: i,
  onForkToPersonal: r,
  onRevertToShared: a,
  onResetToAuto: l
}) {
  return /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2 text-xs", children: [
    t ? /* @__PURE__ */ s.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-default/60 px-2.5 py-1 font-medium", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        "Mode: ",
        t === "auto" ? "Auto" : "Custom"
      ] }),
      t === "custom" && l ? /* @__PURE__ */ s.jsxs(
        z,
        {
          size: "sm",
          variant: "ghost",
          onPress: l,
          className: "h-auto min-w-0 gap-1 px-1 py-0 text-xs text-[var(--accent)] hover:underline",
          children: [
            /* @__PURE__ */ s.jsx(T, { icon: sr, size: 12 }),
            /* @__PURE__ */ s.jsx("span", { children: "Use Auto" })
          ]
        }
      ) : null
    ] }) : null,
    e.isAdmin ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("label", { className: "inline-flex items-center gap-2 cursor-pointer select-none", children: [
        /* @__PURE__ */ s.jsx(
          xe,
          {
            size: "sm",
            isSelected: e.shareEnabled,
            onChange: () => i(!e.shareEnabled),
            "aria-label": "Share layout with all users",
            children: /* @__PURE__ */ s.jsx(xe.Content, { children: /* @__PURE__ */ s.jsx(xe.Control, { children: /* @__PURE__ */ s.jsx(xe.Thumb, {}) }) })
          }
        ),
        /* @__PURE__ */ s.jsx("span", { className: "font-medium", children: "Share layout with all users" })
      ] }),
      e.shareEnabled && e.userId ? /* @__PURE__ */ s.jsxs(
        Tt,
        {
          "aria-label": "Layout target",
          size: "sm",
          selectionMode: "single",
          disallowEmptySelection: !0,
          selectedKeys: /* @__PURE__ */ new Set([e.activeTarget]),
          onSelectionChange: (o) => {
            const c = [...o][0];
            c && n(c);
          },
          children: [
            /* @__PURE__ */ s.jsx(ze, { id: "shared", children: "Shared" }),
            /* @__PURE__ */ s.jsx(ze, { id: "personal", children: "My layout" })
          ]
        }
      ) : null
    ] }) : e.userId ? e.shareEnabled ? e.usingPersonalFork ? /* @__PURE__ */ s.jsxs("span", { className: "inline-flex items-center gap-2", children: [
      /* @__PURE__ */ s.jsx("span", { className: "rounded-full bg-default/60 px-2.5 py-1 font-medium", children: "My layout" }),
      /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "ghost", onPress: a, className: "h-7 text-xs", children: "Revert to shared" })
    ] }) : /* @__PURE__ */ s.jsxs("span", { className: "inline-flex items-center gap-2", children: [
      /* @__PURE__ */ s.jsx("span", { className: "rounded-full bg-default/60 px-2.5 py-1 font-medium", children: "Shared layout" }),
      /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "tertiary", onPress: r, className: "h-7 text-xs", children: "Customize my own" })
    ] }) : /* @__PURE__ */ s.jsx("span", { className: "rounded-full bg-default/60 px-2.5 py-1 font-medium", children: "My personal layout" }) : null
  ] });
}
function au({
  pageLabel: e,
  editingDevice: t,
  detectedDevice: n,
  pinnedDevice: i,
  scope: r,
  mode: a,
  isDirty: l,
  canUndo: o,
  canRedo: c,
  onUndo: d,
  onRedo: m,
  onCancel: h,
  onSave: g,
  onReset: f,
  onSelectEditingDevice: b,
  onSetPinnedDevice: R,
  onCopyFrom: k,
  onAdminTargetChange: x,
  onToggleShare: S,
  onForkToPersonal: _,
  onRevertToShared: O,
  onResetToAuto: w,
  primaryAction: y,
  extraActions: p,
  statusNote: L
}) {
  const [M, A] = u.useState(!1);
  u.useEffect(() => {
    const C = (D) => {
      const N = D.target;
      if (N && (N.tagName === "INPUT" || N.tagName === "TEXTAREA" || N.isContentEditable) || !(D.metaKey || D.ctrlKey) || D.altKey) return;
      const j = D.key.toLowerCase();
      j === "z" && !D.shiftKey ? o && (D.preventDefault(), d()) : (j === "z" && D.shiftKey || j === "y" && !D.shiftKey) && c && (D.preventDefault(), m());
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, [o, c, d, m]);
  const I = r.shareEnabled ? r.activeTarget === "shared" ? "Shared" : "My layout" : "Personal";
  return /* @__PURE__ */ s.jsx(
    "div",
    {
      role: "region",
      "aria-label": `Customize ${e}`,
      className: "fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-30 mx-auto max-w-4xl",
      children: /* @__PURE__ */ s.jsxs("div", { className: "pro-surface flex flex-col gap-2.5 rounded-[24px] p-2.5 shadow-[0_18px_48px_-12px_rgba(0,0,0,0.4)] ring-1 ring-black/10 backdrop-blur-xl dark:ring-white/15", children: [
        M ? /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-2.5 border-b border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] px-1 pb-2.5", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "flex min-w-0 flex-col", children: [
              /* @__PURE__ */ s.jsxs("span", { className: "text-xs font-semibold", children: [
                "Customize ",
                e
              ] }),
              /* @__PURE__ */ s.jsx("span", { className: "text-[11px] text-muted", children: L || `Editing ${Le[t]} layout${i ? ` · Screen pinned (${Le[i]})` : ""}. Nothing is saved until Save.` })
            ] }),
            /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
              p,
              f ? /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "ghost", onPress: f, className: "h-7 gap-1 text-xs", children: [
                /* @__PURE__ */ s.jsx(T, { icon: sr, size: 13 }),
                "Reset"
              ] }) : null
            ] })
          ] }),
          /* @__PURE__ */ s.jsx(
            iu,
            {
              editingDevice: t,
              detectedDevice: n,
              pinnedDevice: i,
              onSelectEditingDevice: b,
              onSetPinnedDevice: R,
              onCopyFrom: k
            }
          ),
          /* @__PURE__ */ s.jsx(
            ru,
            {
              scope: r,
              mode: a,
              onAdminTargetChange: x,
              onToggleShare: S,
              onForkToPersonal: _,
              onRevertToShared: O,
              onResetToAuto: w
            }
          )
        ] }) : null,
        /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
          y ? /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "tertiary", onPress: y.onPress, className: "h-9 shrink-0 gap-1.5 rounded-full px-3 text-xs font-semibold", children: [
            /* @__PURE__ */ s.jsx(T, { icon: y.icon, size: 15 }),
            /* @__PURE__ */ s.jsxs("span", { children: [
              y.label,
              y.badge !== void 0 && y.badge !== "" && y.badge !== 0 ? ` (${y.badge})` : ""
            ] })
          ] }) : null,
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-0.5", children: [
            /* @__PURE__ */ s.jsx(
              z,
              {
                isIconOnly: !0,
                size: "sm",
                variant: "ghost",
                isDisabled: !o,
                onPress: d,
                "aria-label": "Undo last edit",
                className: "size-9 min-w-0 rounded-full",
                children: /* @__PURE__ */ s.jsx(T, { icon: tl, size: 16 })
              }
            ),
            /* @__PURE__ */ s.jsx(
              z,
              {
                isIconOnly: !0,
                size: "sm",
                variant: "ghost",
                isDisabled: !c,
                onPress: m,
                "aria-label": "Redo last edit",
                className: "size-9 min-w-0 rounded-full",
                children: /* @__PURE__ */ s.jsx(T, { icon: nl, size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs(
            z,
            {
              size: "sm",
              variant: M ? "secondary" : "ghost",
              onPress: () => A((C) => !C),
              "aria-expanded": M,
              "aria-label": "Device, sharing and reset options",
              className: J("h-9 min-w-0 gap-1.5 rounded-full px-2.5 text-xs", M && "text-[var(--accent)]"),
              children: [
                /* @__PURE__ */ s.jsx(T, { icon: Dt[t], size: 15 }),
                /* @__PURE__ */ s.jsx("span", { className: "hidden sm:inline", children: Le[t] }),
                /* @__PURE__ */ s.jsxs("span", { className: "hidden md:inline text-muted", children: [
                  "· ",
                  a === "auto" ? "Auto" : "Custom",
                  " · ",
                  I
                ] }),
                /* @__PURE__ */ s.jsx(T, { icon: M ? Ot : We, size: 13, className: "text-muted" })
              ]
            }
          ),
          /* @__PURE__ */ s.jsxs("div", { className: "ml-auto flex items-center gap-1.5", children: [
            /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "ghost", onPress: h, className: "h-9 rounded-full px-3 text-xs", children: "Cancel" }),
            /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "primary", onPress: g, isDisabled: !l, className: "h-9 rounded-full px-3.5 text-xs font-semibold", children: "Save" })
          ] })
        ] })
      ] })
    }
  );
}
u.createContext(void 0);
class Ls {
  constructor() {
    this.buffer = "";
  }
  /** Feed decoded text; returns the complete messages it finished. */
  push(t) {
    this.buffer += t.replace(/\r\n/g, `
`).replace(/\r/g, `
`);
    const n = [];
    let i = this.buffer.indexOf(`

`);
    for (; i !== -1; ) {
      const r = this.buffer.slice(0, i);
      this.buffer = this.buffer.slice(i + 2);
      const a = Ls.parseBlock(r);
      a && n.push(a), i = this.buffer.indexOf(`

`);
    }
    return n;
  }
  static parseBlock(t) {
    let n = "message";
    const i = [];
    let r = !1;
    for (const a of t.split(`
`)) {
      if (!a || a.startsWith(":")) continue;
      const l = a.indexOf(":"), o = l === -1 ? a : a.slice(0, l);
      let c = l === -1 ? "" : a.slice(l + 1);
      c.startsWith(" ") && (c = c.slice(1)), o === "event" ? (n = c, r = !0) : o === "data" && (i.push(c), r = !0);
    }
    return r ? { event: n, data: i.join(`
`) } : null;
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Resilient Remote Configuration Synchronization & SSE Stream Service
 * Features:
 *  - Dead connection detection with a 30s heartbeat watchdog
 *  - Exponential backoff reconnection (1s -> 2s -> 5s -> 10s -> max 30s)
 *  - Kiosk sleep recovery (reconciles on visibilitychange, online, focus)
 *  - Cross-tab BroadcastChannel and custom event dispatching
 */
const bi = [1e3, 2e3, 5e3, 1e4, 3e4], vi = 3e4, ou = 5e3;
class lu {
  constructor() {
    this.streamAbort = null, this.broadcastChannel = null, this.listeners = /* @__PURE__ */ new Set(), this.status = "disconnected", this.retryCount = 0, this.reconnectTimer = null, this.watchdogTimer = null, this.lastActivityTimestamp = 0, this.isEnabled = !1, this.initLifecycleListeners(), this.initBroadcastChannel();
  }
  /**
   * Initializes browser window lifecycle listeners for kiosk sleep recovery
   */
  initLifecycleListeners() {
    typeof window > "u" || (document.addEventListener("visibilitychange", () => {
      document.visibilityState === "visible" && this.handleWakeOrOnline("visibilitychange");
    }), window.addEventListener("online", () => {
      this.handleWakeOrOnline("online");
    }), window.addEventListener("focus", () => {
      this.handleWakeOrOnline("focus");
    }));
  }
  /**
   * Handles tablet wake-up, screen unlock, or network recovery
   */
  handleWakeOrOnline(t) {
    if (!this.isEnabled) return;
    console.debug(`[ConfigSyncService] Lifecycle trigger (${t}): reconciling state and verifying stream...`), this.notifyReconcileNeeded(), (Date.now() - this.lastActivityTimestamp > vi || this.status === "disconnected" || this.status === "reconnecting") && this.reconnect(!0);
  }
  /**
   * Initializes cross-tab communication
   */
  initBroadcastChannel() {
    if (!(typeof window > "u"))
      try {
        "BroadcastChannel" in window && (this.broadcastChannel = new BroadcastChannel("had_config_channel"), this.broadcastChannel.onmessage = (t) => {
          var n, i;
          (((n = t.data) == null ? void 0 : n.type) === "config_saved" || ((i = t.data) == null ? void 0 : i.type) === "config_updated") && this.notifyConfigChanged(t.data.config);
        });
      } catch (t) {
        console.warn("[ConfigSyncService] BroadcastChannel not available:", t);
      }
  }
  /**
   * Starts real-time synchronization
   */
  start() {
    this.isEnabled || (this.isEnabled = !0, this.retryCount = 0, this.connect(), this.startWatchdog());
  }
  /**
   * Stops real-time synchronization
   */
  stop() {
    this.isEnabled = !1, this.stopWatchdog(), this.clearReconnectTimer(), this.closeEventSource(), this.setStatus("disconnected");
  }
  /**
   * Opens the SSE stream (fetch + ReadableStream, authenticated with the Authorization header)
   */
  connect() {
    if (typeof window > "u" || typeof fetch > "u" || !this.isEnabled) return;
    this.closeEventSource(), this.setStatus(this.retryCount === 0 ? "connecting" : "reconnecting");
    const t = new AbortController();
    this.streamAbort = t, this.lastActivityTimestamp = Date.now();
    const n = $i(), i = Ri(), r = (n == null ? void 0 : n.server_url) || (i == null ? void 0 : i.httpUrl) || (i == null ? void 0 : i.serverUrl), a = { Accept: "text/event-stream" };
    r && (a["X-HA-URL"] = r);
    const l = (o) => {
      t.signal.aborted || this.streamAbort !== t || (console.warn("[ConfigSyncService] SSE stream error:", o), this.lastActivityTimestamp = 0, this.closeEventSource(), this.scheduleReconnect());
    };
    (async () => {
      try {
        const o = await go();
        if (!o) throw new Error("No usable Home Assistant token yet");
        if (t.signal.aborted) return;
        a.Authorization = `Bearer ${o}`;
        const c = await fetch("/api/config/stream", { headers: a, signal: t.signal, cache: "no-store" });
        if (!c.ok || !c.body) throw new Error(`SSE responded with HTTP ${c.status}`);
        this.retryCount = 0, this.lastActivityTimestamp = Date.now(), this.setStatus("connected");
        const d = c.body.pipeThrough(new TextDecoderStream()).getReader(), m = new Ls();
        for (; ; ) {
          const { value: h, done: g } = await d.read();
          if (g) throw new Error("SSE stream closed by server");
          this.lastActivityTimestamp = Date.now();
          for (const f of m.push(h)) {
            if (f.event !== "config_updated") continue;
            let b = null;
            try {
              b = f.data ? JSON.parse(f.data) : null;
            } catch {
            }
            this.notifyConfigChanged(b);
          }
        }
      } catch (o) {
        l(o);
      }
    })();
  }
  /**
   * Heartbeat Watchdog: kills dead connections if no ping received within 30s
   */
  startWatchdog() {
    this.stopWatchdog(), this.watchdogTimer = setInterval(() => {
      if (!this.isEnabled) return;
      const t = Date.now();
      if (this.status === "connected" && this.lastActivityTimestamp > 0) {
        const n = t - this.lastActivityTimestamp;
        n > vi && (console.warn(`[ConfigSyncService] Watchdog: No heartbeat received in ${Math.round(n / 1e3)}s. Resetting stream.`), this.reconnect(!0));
      }
    }, ou);
  }
  stopWatchdog() {
    this.watchdogTimer && (clearInterval(this.watchdogTimer), this.watchdogTimer = null);
  }
  /**
   * Schedules reconnect with exponential backoff
   */
  scheduleReconnect() {
    if (!this.isEnabled) return;
    this.clearReconnectTimer();
    const t = Math.min(this.retryCount, bi.length - 1), n = bi[t], i = n * (Math.random() * 0.4 - 0.2), r = Math.max(500, Math.round(n + i));
    this.retryCount++, this.setStatus("reconnecting"), console.debug(`[ConfigSyncService] Scheduling reconnect in ${r}ms (attempt #${this.retryCount})...`), this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, r);
  }
  /**
   * Reconnects immediately
   */
  reconnect(t = !1) {
    this.clearReconnectTimer(), t && (this.retryCount = 0), this.connect();
  }
  clearReconnectTimer() {
    this.reconnectTimer && (clearTimeout(this.reconnectTimer), this.reconnectTimer = null);
  }
  closeEventSource() {
    if (this.streamAbort) {
      try {
        this.streamAbort.abort();
      } catch {
      }
      this.streamAbort = null;
    }
  }
  setStatus(t) {
    var n;
    if (this.status !== t) {
      this.status = t;
      for (const i of this.listeners)
        (n = i.onStatusChanged) == null || n.call(i, t);
    }
  }
  getStatus() {
    return this.status;
  }
  broadcastLocalChange(t) {
    if (this.broadcastChannel)
      try {
        this.broadcastChannel.postMessage({ type: "config_saved", config: t });
      } catch {
      }
    typeof window < "u" && window.dispatchEvent(new CustomEvent("had_config_updated", { detail: t }));
  }
  notifyConfigChanged(t) {
    var n;
    for (const i of this.listeners)
      (n = i.onConfigChanged) == null || n.call(i, t);
  }
  notifyReconcileNeeded() {
    var t;
    for (const n of this.listeners)
      (t = n.onReconcileNeeded) == null || t.call(n);
  }
  subscribe(t) {
    var n;
    return this.listeners.add(t), (n = t.onStatusChanged) == null || n.call(t, this.status), () => {
      this.listeners.delete(t);
    };
  }
}
new lu();
u.createContext(void 0);
u.createContext(void 0);
const dt = (e, t = 0) => new Date(2026, 10, 26, e, t).getTime();
dt(6, 20), dt(7, 45), dt(17, 30), dt(19, 5), dt(7, 45), dt(9, 30);
const Br = [
  {
    label: "Home",
    items: [
      { id: "overview", label: "Overview", icon: Di },
      { id: "rooms", label: "Rooms", icon: xo },
      { id: "energy", label: "Energy", icon: yo },
      { id: "security", label: "Security", icon: Eo }
    ]
  },
  {
    label: "Life",
    items: [
      { id: "media", label: "Media", icon: tr },
      { id: "mobility", label: "Mobility", icon: ps },
      { id: "health", label: "Health", icon: cl },
      { id: "vacuums", label: "Vacuums", icon: Ti }
    ]
  },
  {
    label: "System",
    items: [
      { id: "system", label: "System", icon: rl },
      { id: "network", label: "Network", icon: xl },
      { id: "automations", label: "Automations", icon: vl },
      { id: "integrations", label: "Integrations", icon: pl }
    ]
  }
], cu = { id: "settings", label: "Settings", icon: ys };
Br.reduce((e, t) => e + t.items.length, 0) + 1;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Shared state for one notification extraction pass. Each collector pushes into `items` and
 * records ids in `seenIds` so the same condition is never reported twice.
 */
function du(e) {
  const t = e.entityRegistry || [], n = e.dismissedNotificationIds || [];
  return {
    ...e,
    entityRegistry: t,
    nativeNotifications: e.nativeNotifications || [],
    nativePersistentNotifications: e.nativePersistentNotifications || [],
    nativeRepairs: e.nativeRepairs || [],
    dismissedNotificationIds: n,
    items: [],
    dismissedSet: new Set(n),
    seenIds: /* @__PURE__ */ new Set(),
    registryMap: new Map(t.map((i) => [i.entity_id, i]))
  };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Software, firmware, HACS and Core updater notifications.
 */
function uu(e) {
  var y, p, L, M, A, I;
  const {
    items: t,
    dismissedSet: n,
    seenIds: i,
    registryMap: r,
    domainGroups: a,
    states: l,
    entityRegistry: o,
    nativeNotifications: c,
    nativePersistentNotifications: d,
    nativeRepairs: m,
    dismissedNotificationIds: h,
    callHAService: g,
    dismissNotification: f,
    updateEntityState: b,
    installUpdate: R,
    skipUpdate: k,
    clearSkippedUpdate: x,
    storeAlerts: S
  } = e, _ = /* @__PURE__ */ new Map();
  for (const C of a.update || [])
    _.set(C.entity_id, {
      entity_id: C.entity_id,
      name: C.name || C.entity_id,
      state: C.state,
      attributes: C.attributes || {}
    });
  for (const C of Object.values(l))
    (y = C == null ? void 0 : C.entity_id) != null && y.startsWith("update.") && !_.has(C.entity_id) && _.set(C.entity_id, {
      entity_id: C.entity_id,
      name: ((p = C.attributes) == null ? void 0 : p.friendly_name) || ((L = C.attributes) == null ? void 0 : L.title) || C.entity_id,
      state: C.state,
      attributes: C.attributes || {}
    });
  for (const C of _.values()) {
    const D = l[C.entity_id] || { state: C.state, attributes: C.attributes }, N = D.attributes || {}, j = D.state === "on" || D.state === "true", H = !!N.latest_version && N.latest_version !== N.installed_version, K = D.state && D.state !== "off" && D.state !== "unavailable" && D.state !== "unknown" && D.state !== "idle" && !!N.installed_version && D.state !== N.installed_version, X = N.latest_version || (K ? D.state : "1.0.1"), V = !!N.in_progress || D.state === "installing", ue = !!(N.skipped_version && (N.skipped_version === X || D.state === "off")), fe = n.has(C.entity_id) || n.has(`skipped_${C.entity_id}`) || N.skipped_version && n.has(`skipped_${C.entity_id}_${N.skipped_version}`);
    if (ue && fe)
      continue;
    if (j || H || K || V || ue) {
      const ce = N.installed_version || "1.0.0", E = N.title || N.friendly_name || C.name, G = N.release_summary || "", ee = N.release_url, ae = N.release_notes, de = r.get(C.entity_id);
      let te = de == null ? void 0 : de.platform;
      if (!te) {
        const oe = C.entity_id.toLowerCase();
        oe.includes("home_assistant") || oe.includes("core") ? te = "homeassistant" : oe.includes("hacs") ? te = "hacs" : oe.includes("zigbee2mqtt") ? te = "zigbee2mqtt" : oe.includes("esphome") ? te = "esphome" : oe.includes("tp_link") || oe.includes("tplink") ? te = "tplink" : oe.includes("shelly") ? te = "shelly" : oe.includes("wled") ? te = "wled" : oe.includes("hue") ? te = "hue" : te = N.device_class || C.entity_id.replace(/^update\./, "").split("_")[0];
      }
      const B = N.source || (de != null && de.platform ? de.platform.toUpperCase() : "Home Assistant"), ie = N.entity_picture || ((M = N.data) == null ? void 0 : M.image) || N.image;
      i.add(C.entity_id), t.push({
        id: C.entity_id,
        entity_id: C.entity_id,
        category: "update",
        severity: "update",
        title: V ? `Installing: ${E}` : ue ? `Skipped: ${E}` : E,
        message: V ? `Installing update to version ${X}... Please do not reboot your system.` : G,
        installedVersion: ce,
        latestVersion: X,
        releaseSummary: G,
        releaseUrl: ee,
        releaseNotes: ae,
        domain: te,
        source: B,
        image: ie,
        inProgress: V,
        updatePercentage: typeof N.update_percentage == "number" ? N.update_percentage : void 0,
        skippedVersion: N.skipped_version || null,
        autoUpdate: !!N.auto_update,
        createdAt: N.release_date || D.last_updated,
        dismissable: ue,
        onDismiss: ue ? () => {
          f(C.entity_id), f(`skipped_${C.entity_id}`), N.skipped_version && f(`skipped_${C.entity_id}_${N.skipped_version}`);
        } : void 0,
        actions: [
          ...V ? [] : ue ? [
            {
              id: "unskip",
              label: "Unskip Update",
              variant: "secondary",
              onClick: async () => {
                x ? await x(C.entity_id) : (await g("update", "clear_skipped", { entity_id: C.entity_id }, { entity_id: C.entity_id }), b && b(C.entity_id, "on", { skipped_version: null })), Rt.getState().restoreNotification(C.entity_id);
              }
            }
          ] : [
            {
              id: "install",
              label: "Install Now",
              variant: "primary",
              onClick: async () => {
                R ? await R(C.entity_id) : (b && b(C.entity_id, "installing", { in_progress: !0, update_percentage: 20 }), await g("update", "install", { backup: !1, entity_id: C.entity_id }, { entity_id: C.entity_id }));
              }
            },
            {
              id: "skip",
              label: "Skip Version",
              variant: "ghost",
              onClick: async () => {
                k ? await k(C.entity_id) : (await g("update", "skip", { entity_id: C.entity_id }, { entity_id: C.entity_id }), b && b(C.entity_id, "off", { skipped_version: X }));
              }
            }
          ],
          ...ee ? [
            {
              id: "release_notes",
              label: "Release Notes",
              variant: "ghost",
              onClick: () => {
                Qe(ee);
              }
            }
          ] : []
        ]
      });
    }
  }
  const O = l["sensor.hacs"];
  if (O && (Number(O.state) > 0 || Array.isArray((A = O.attributes) == null ? void 0 : A.repositories) && O.attributes.repositories.length > 0)) {
    const C = Array.isArray((I = O.attributes) == null ? void 0 : I.repositories) ? O.attributes.repositories : [];
    for (const D of C) {
      const N = `hacs_update_${D.name || D.display_name || Math.random().toString(36).substring(7)}`;
      if (i.has(N)) continue;
      i.add(N);
      const j = D.display_name || D.name || "HACS Integration", H = D.installed_version || "Installed", K = D.available_version || "Latest", X = D.description || `HACS update available for ${j}`, V = D.release_notes || D.changelog || D.description, ue = D.name && D.name.includes("/") ? `https://github.com/${D.name}/releases` : void 0;
      let fe = D.domain;
      if (!fe && D.name) {
        const W = D.name.split("/");
        fe = W[W.length - 1];
      }
      fe || (fe = "hacs"), t.push({
        id: N,
        entity_id: "sensor.hacs",
        category: "update",
        severity: "update",
        title: `HACS: ${j}`,
        message: X,
        installedVersion: H,
        latestVersion: K,
        releaseSummary: X,
        releaseNotes: V,
        releaseUrl: ue,
        domain: fe,
        source: "HACS",
        createdAt: O.last_updated,
        dismissable: !1,
        actions: [
          ...D.name && D.name.includes("/") ? [
            {
              id: `hacs_notes_${D.name}`,
              label: "View Repository",
              variant: "ghost",
              onClick: () => {
                Qe(`https://github.com/${D.name}`);
              }
            }
          ] : []
        ]
      });
    }
  }
  const w = l["binary_sensor.updater"];
  if (w && (w.state === "on" || w.state === "true")) {
    const C = "ha_updater_binary_sensor";
    if (!i.has(C)) {
      i.add(C);
      const D = w.attributes || {}, N = D.newest_version || "Latest", j = D.release_notes;
      t.push({
        id: C,
        entity_id: "binary_sensor.updater",
        category: "update",
        severity: "update",
        title: "Home Assistant Core Update Available",
        message: j || `Home Assistant ${N} is ready to install.`,
        latestVersion: N,
        releaseNotes: typeof j == "string" ? j : void 0,
        releaseUrl: typeof j == "string" && j.startsWith("http") ? j : "https://www.home-assistant.io/latest-blogs/",
        domain: "homeassistant",
        source: "Home Assistant Core",
        createdAt: w.last_updated,
        dismissable: !1,
        actions: [
          ...j ? [
            {
              id: "ha_updater_notes",
              label: "Release Notes",
              variant: "ghost",
              onClick: () => {
                Qe(typeof j == "string" && j.startsWith("http") ? j : "https://www.home-assistant.io/latest-blogs/");
              }
            }
          ] : []
        ]
      });
    }
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Persistent notifications from the HA WebSocket and entity states.
 */
function fu(e) {
  var w;
  const {
    items: t,
    dismissedSet: n,
    seenIds: i,
    registryMap: r,
    domainGroups: a,
    states: l,
    entityRegistry: o,
    nativeNotifications: c,
    nativePersistentNotifications: d,
    nativeRepairs: m,
    dismissedNotificationIds: h,
    callHAService: g,
    dismissNotification: f,
    updateEntityState: b,
    installUpdate: R,
    skipUpdate: k,
    clearSkippedUpdate: x,
    storeAlerts: S
  } = e, _ = [...c, ...d];
  for (const y of _) {
    const p = y.notification_id || `ha_notif_${y.title || ""}`;
    if (i.has(p) || n.has(p)) continue;
    i.add(p);
    const L = y.title || "Home Assistant Notification", M = y.message || "Notification received from Home Assistant.", A = y.created_at, I = L.toLowerCase().includes("restart") || M.toLowerCase().includes("restart") || L.toLowerCase().includes("reboot") || M.toLowerCase().includes("reboot"), C = y.domain || (I ? "homeassistant" : void 0), D = y.source || (I ? "Home Assistant" : void 0);
    t.push({
      id: p,
      entity_id: `persistent_notification.${p}`,
      category: I ? "restart" : "persistent_notification",
      severity: I ? "warning" : "info",
      title: L,
      message: M,
      domain: C,
      source: D,
      createdAt: A,
      dismissable: !0,
      actions: [
        ...I ? [
          {
            id: `restart_${p}`,
            label: "Restart Now",
            variant: "primary",
            onClick: async () => {
              await g("homeassistant", "restart", {}).catch(() => {
              }), await g("persistent_notification", "dismiss", { notification_id: y.notification_id }).catch(() => {
              }), f(p);
            }
          }
        ] : [],
        {
          id: "dismiss",
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await g("persistent_notification", "dismiss", { notification_id: y.notification_id }), f(p);
          }
        }
      ],
      onDismiss: async () => {
        await g("persistent_notification", "dismiss", { notification_id: y.notification_id }), f(p);
      }
    });
  }
  const O = Object.values(l).filter(
    (y) => y.entity_id.startsWith("persistent_notification.") && y.state !== "dismissed"
  );
  for (const y of O) {
    const p = y.attributes.notification_id || y.entity_id;
    if (i.has(p) || i.has(y.entity_id) || n.has(p) || n.has(y.entity_id)) continue;
    i.add(p), i.add(y.entity_id);
    const L = y.attributes.title || y.attributes.friendly_name || "Home Assistant Notification", M = y.attributes.message || "System notification received.", A = ((w = y.attributes.data) == null ? void 0 : w.image) || y.attributes.image || y.attributes.entity_picture || y.attributes.image_url, I = y.attributes.created_at || y.last_updated, C = L.toLowerCase().includes("restart") || M.toLowerCase().includes("restart") || L.toLowerCase().includes("reboot") || M.toLowerCase().includes("reboot"), D = y.attributes.domain || (C ? "homeassistant" : void 0), N = y.attributes.domain || (C ? "Home Assistant" : void 0);
    t.push({
      id: p,
      entity_id: y.entity_id,
      category: C ? "restart" : "persistent_notification",
      severity: C ? "warning" : "info",
      title: L,
      message: M,
      image: A,
      domain: D,
      source: N,
      createdAt: I,
      dismissable: !0,
      actions: [
        ...C ? [
          {
            id: `restart_${p}`,
            label: "Restart Now",
            variant: "primary",
            onClick: async () => {
              await g("homeassistant", "restart", {}).catch(() => {
              }), await g("persistent_notification", "dismiss", { notification_id: p }).catch(() => {
              }), f(p), f(y.entity_id);
            }
          }
        ] : [],
        {
          id: "dismiss",
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await g("persistent_notification", "dismiss", { notification_id: p }), f(p), f(y.entity_id), b && b(y.entity_id, "dismissed");
          }
        }
      ],
      onDismiss: async () => {
        await g("persistent_notification", "dismiss", { notification_id: p }), f(p), f(y.entity_id), b && b(y.entity_id, "dismissed");
      }
    });
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Repair issues and restart/reboot checks.
 */
function mu(e) {
  var O, w, y;
  const {
    items: t,
    dismissedSet: n,
    seenIds: i,
    registryMap: r,
    domainGroups: a,
    states: l,
    entityRegistry: o,
    nativeNotifications: c,
    nativePersistentNotifications: d,
    nativeRepairs: m,
    dismissedNotificationIds: h,
    callHAService: g,
    dismissNotification: f,
    updateEntityState: b,
    installUpdate: R,
    skipUpdate: k,
    clearSkippedUpdate: x,
    storeAlerts: S
  } = e;
  for (const p of m) {
    const L = p.issue_id || `repair_${p.domain}_${p.translation_key || ""}`;
    if (i.has(L) || n.has(L)) continue;
    i.add(L);
    const M = p.title || (p.translation_key ? p.translation_key.replace(/_/g, " ") : `${p.domain} Repair Issue`), A = p.message || `An issue was detected with integration ${p.domain}. Review the configuration or integration instructions.`, I = p.severity || "warning", C = I === "critical" ? "critical" : I === "error" ? "error" : "warning", D = p.learn_more_url, N = L.toLowerCase().includes("restart") || L.toLowerCase().includes("reboot") || M.toLowerCase().includes("restart") || A.toLowerCase().includes("restart") || M.toLowerCase().includes("reboot") || A.toLowerCase().includes("reboot"), j = [
      ...N ? [
        {
          id: `restart_${L}`,
          label: "Restart Now",
          variant: "primary",
          onClick: async () => {
            f(L), await g("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant is restarting to apply updates...",
                details: { issue_id: L }
              }
            }));
          }
        }
      ] : p.is_fixable !== !1 ? [
        {
          id: `fix_${L}`,
          label: "Fix Issue",
          variant: "primary",
          onClick: async () => {
            D && Qe(D), await lt.ignoreRepairIssue(p.domain, p.issue_id).catch(() => {
            }), Rt.setState((X) => ({
              nativeRepairs: X.nativeRepairs.filter((V) => V.issue_id !== p.issue_id)
            })), f(L);
          }
        }
      ] : [],
      ...D && !N ? [
        {
          id: `guide_${L}`,
          label: "Documentation",
          variant: "ghost",
          onClick: () => {
            Qe(D);
          }
        }
      ] : [],
      {
        id: `ignore_${L}`,
        label: "Ignore Issue",
        variant: "ghost",
        onClick: async () => {
          await lt.ignoreRepairIssue(p.domain, p.issue_id).catch(() => {
          }), Rt.setState((X) => ({
            nativeRepairs: X.nativeRepairs.filter((V) => V.issue_id !== p.issue_id)
          })), f(L);
        }
      }
    ], H = p.issue_domain || (p.domain !== "hacs" ? p.domain : void 0) || ((O = p.translation_placeholders) == null ? void 0 : O.domain) || ((w = p.translation_placeholders) == null ? void 0 : w.integration) || p.domain, K = p.domain ? p.domain.toLowerCase() === "hacs" ? "HACS" : p.domain : void 0;
    t.push({
      id: L,
      entity_id: `repair.${p.domain}_${p.issue_id}`,
      category: N ? "restart" : "repair",
      severity: C,
      title: M,
      message: A,
      issueId: L,
      learnMoreUrl: D,
      isFixable: p.is_fixable !== !1,
      domain: H,
      source: K,
      createdAt: p.created,
      dismissable: !0,
      actions: j,
      onDismiss: async () => {
        await lt.ignoreRepairIssue(p.domain, p.issue_id).catch(() => {
        }), Rt.setState((X) => ({
          nativeRepairs: X.nativeRepairs.filter((V) => V.issue_id !== p.issue_id)
        })), f(L);
      }
    });
  }
  const _ = Object.values(l).filter(
    (p) => p.entity_id.startsWith("repair.") && p.state !== "dismissed" && p.state !== "ignored"
  );
  for (const p of _) {
    const L = p.attributes.issue_id || p.entity_id;
    if (i.has(L) || i.has(p.entity_id) || n.has(L) || n.has(p.entity_id)) continue;
    i.add(L), i.add(p.entity_id);
    const M = p.attributes.title || p.attributes.friendly_name || "Home Assistant System Issue", A = p.attributes.message || "A system repair or configuration migration is recommended.", I = p.attributes.severity || "warning", C = I === "critical" ? "critical" : I === "error" ? "error" : "warning", D = p.attributes.learn_more_url, N = L.toLowerCase().includes("restart") || L.toLowerCase().includes("reboot") || M.toLowerCase().includes("restart") || A.toLowerCase().includes("restart") || M.toLowerCase().includes("reboot") || A.toLowerCase().includes("reboot"), j = [
      ...N ? [
        {
          id: `restart_${L}`,
          label: "Restart Now",
          variant: "primary",
          onClick: async () => {
            f(L), f(p.entity_id), b && b(p.entity_id, "dismissed"), await g("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant is restarting to apply updates...",
                details: { entity_id: p.entity_id }
              }
            }));
          }
        }
      ] : p.attributes.is_fixable !== !1 ? [
        {
          id: `fix_${L}`,
          label: "Fix Issue",
          variant: "primary",
          onClick: async () => {
            D && Qe(D);
            const V = p.attributes.issue_domain || p.attributes.domain || p.entity_id.replace(/^repair\./, "").split("_")[0];
            await lt.ignoreRepairIssue(V, L).catch(() => {
            }), f(L), f(p.entity_id), b && b(p.entity_id, "dismissed");
          }
        }
      ] : [],
      ...D && !N ? [
        {
          id: `guide_${L}`,
          label: "Documentation",
          variant: "ghost",
          onClick: () => {
            Qe(D);
          }
        }
      ] : [],
      {
        id: `ignore_${L}`,
        label: "Ignore Issue",
        variant: "ghost",
        onClick: async () => {
          const V = p.attributes.issue_domain || p.attributes.domain || p.entity_id.replace(/^repair\./, "").split("_")[0];
          await lt.ignoreRepairIssue(V, L).catch(() => {
          }), f(L), f(p.entity_id), b && b(p.entity_id, "ignored");
        }
      }
    ], H = p.attributes.issue_domain || (p.attributes.domain !== "hacs" ? p.attributes.domain : void 0) || p.attributes.domain, K = p.attributes.domain ? p.attributes.domain.toLowerCase() === "hacs" ? "HACS" : p.attributes.domain : void 0, X = p.attributes.entity_picture || ((y = p.attributes.data) == null ? void 0 : y.image);
    t.push({
      id: L,
      entity_id: p.entity_id,
      category: N ? "restart" : "repair",
      severity: C,
      title: M,
      message: A,
      issueId: L,
      learnMoreUrl: D,
      isFixable: p.attributes.is_fixable !== !1,
      domain: H,
      source: K,
      image: X,
      createdAt: p.last_updated,
      dismissable: !0,
      actions: j,
      onDismiss: async () => {
        const V = p.attributes.issue_domain || p.attributes.domain || p.entity_id.replace(/^repair\./, "").split("_")[0];
        await lt.ignoreRepairIssue(V, L).catch(() => {
        }), f(L), f(p.entity_id), b && b(p.entity_id, "ignored");
      }
    });
  }
}
function hu(e) {
  const {
    items: t,
    dismissedSet: n,
    seenIds: i,
    registryMap: r,
    domainGroups: a,
    states: l,
    entityRegistry: o,
    nativeNotifications: c,
    nativePersistentNotifications: d,
    nativeRepairs: m,
    dismissedNotificationIds: h,
    callHAService: g,
    dismissNotification: f,
    updateEntityState: b,
    installUpdate: R,
    skipUpdate: k,
    clearSkippedUpdate: x,
    storeAlerts: S
  } = e;
  for (const _ of Object.values(l)) {
    if (!_ || !_.entity_id) continue;
    const O = _.entity_id.toLowerCase(), w = _.attributes || {}, y = String(w.device_class || "").toLowerCase(), p = w.friendly_name || _.entity_id, L = p.toLowerCase();
    if (!((O.startsWith("binary_sensor.") || O.startsWith("sensor.")) && (y === "restart" || y === "reboot" || O.includes("restart_required") || O.includes("reboot_required") || L.includes("restart required") || L.includes("reboot required") || !!w.restart_required || !!w.reboot_required)) || !(_.state === "on" || _.state === "problem" || _.state === "restart_required" || _.state === "reboot_required" || _.state === "true") || i.has(_.entity_id) || n.has(_.entity_id)) continue;
    i.add(_.entity_id);
    const I = O.includes("reboot") || L.includes("reboot"), C = r.get(_.entity_id), D = (C == null ? void 0 : C.platform) || (O.includes("hacs") ? "hacs" : "homeassistant");
    t.push({
      id: _.entity_id,
      entity_id: _.entity_id,
      category: "restart",
      severity: "warning",
      title: I ? `Reboot Required: ${p}` : `Restart Required: ${p}`,
      message: w.message || `${p} indicates a system restart is required to apply configuration changes or update packages.`,
      domain: D,
      source: C != null && C.platform ? C.platform.toUpperCase() : "Home Assistant",
      createdAt: _.last_updated,
      dismissable: !0,
      actions: [
        {
          id: `restart_${_.entity_id}`,
          label: I ? "Reboot Now" : "Restart Now",
          variant: "primary",
          onClick: async () => {
            f(_.entity_id), I ? await g("hassio", "host_reboot", {}).catch(async () => {
              await g("homeassistant", "restart", {}).catch(() => {
              });
            }) : await g("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant restart triggered...",
                details: { entity_id: _.entity_id }
              }
            }));
          }
        },
        {
          id: `dismiss_${_.entity_id}`,
          label: "Later",
          variant: "ghost",
          onClick: () => {
            f(_.entity_id);
          }
        }
      ],
      onDismiss: () => {
        f(_.entity_id);
      }
    });
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Critical sensor notifications: leaks, smoke/CO, low battery, problem and tamper sensors.
 */
function pu(e) {
  var C, D, N, j, H, K, X, V, ue, fe, W, ce, E, G, ee, ae, de, te, B, ie, oe, ke, le;
  const {
    items: t,
    dismissedSet: n,
    seenIds: i,
    registryMap: r,
    domainGroups: a,
    states: l,
    entityRegistry: o,
    nativeNotifications: c,
    nativePersistentNotifications: d,
    nativeRepairs: m,
    dismissedNotificationIds: h,
    callHAService: g,
    dismissNotification: f,
    updateEntityState: b,
    installUpdate: R,
    skipUpdate: k,
    clearSkippedUpdate: x,
    storeAlerts: S
  } = e, _ = a.binary_sensor || [], O = _.filter(
    (P) => bo(P) && (P.state === "on" || P.state === "wet" || P.state === "detected")
  );
  for (const P of O) {
    const F = (C = r.get(P.entity_id)) == null ? void 0 : C.platform;
    t.push({
      id: `alert_leak_${P.entity_id}`,
      entity_id: P.entity_id,
      category: "hazard",
      severity: "critical",
      title: `Water Leak: ${P.name}`,
      message: `Moisture detected in ${((D = P.area) == null ? void 0 : D.name) || "Home"}. Immediate inspection recommended to prevent water damage.`,
      areaName: (N = P.area) == null ? void 0 : N.name,
      sensorType: "leak",
      domain: F,
      source: ((j = P.area) == null ? void 0 : j.name) || "Water Sensor",
      createdAt: P.attributes.last_triggered,
      dismissable: !1
    });
  }
  const w = _.filter(
    (P) => (P.attributes.device_class === "smoke" || P.attributes.device_class === "gas" || P.attributes.device_class === "carbon_monoxide" || P.entity_id.includes("smoke")) && (P.state === "on" || P.state === "detected" || P.state === "smoke")
  );
  for (const P of w) {
    const F = (H = r.get(P.entity_id)) == null ? void 0 : H.platform;
    t.push({
      id: `alert_smoke_${P.entity_id}`,
      entity_id: P.entity_id,
      category: "hazard",
      severity: "critical",
      title: `Smoke/Gas: ${P.name}`,
      message: `Hazardous environment detected in ${((K = P.area) == null ? void 0 : K.name) || "Home"}. Ensure immediate safety and ventilation.`,
      areaName: (X = P.area) == null ? void 0 : X.name,
      sensorType: "smoke",
      domain: F,
      source: ((V = P.area) == null ? void 0 : V.name) || "Smoke Detector",
      createdAt: P.attributes.last_triggered,
      dismissable: !1
    });
  }
  const y = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  for (const [P, F] of r.entries())
    P.startsWith("device_tracker.") && F.device_id && y.add(F.device_id);
  for (const [P, F] of Object.entries(l)) {
    const v = String(((ue = F.attributes) == null ? void 0 : ue.device_class) || "").toLowerCase().trim(), Y = String(((fe = F.attributes) == null ? void 0 : fe.unit_of_measurement) || "").toLowerCase().trim();
    if (v === "power" || v === "energy" || v === "apparent_power" || v === "reactive_power" || Y === "w" || Y === "kw" || Y === "mw" || Y === "kwh" || Y === "wh") {
      const Q = r.get(P);
      Q != null && Q.device_id && p.add(Q.device_id);
    }
  }
  const L = Object.values(a).flat(), M = /* @__PURE__ */ new Map();
  for (const P of L) {
    if (typeof P.batteryPct != "number" || P.batteryPct > 15 || P.batteryPct < 0 || !vo(P) || P.domain === "person" || P.domain === "device_tracker" || P.device_id && (y.has(P.device_id) || p.has(P.device_id))) continue;
    if (P.domain === "sensor") {
      const Y = String(((W = P.attributes) == null ? void 0 : W.device_class) || "").toLowerCase().trim(), Q = String(((ce = P.attributes) == null ? void 0 : ce.unit_of_measurement) || "").toLowerCase().trim();
      if (Y !== "battery" || Q !== "%") continue;
    }
    const F = P.device_id || P.entity_id, v = M.get(F);
    if (!v)
      M.set(F, { entity: P, batteryPct: P.batteryPct, allEntities: [P] });
    else {
      v.allEntities.push(P);
      const Y = P.domain === "sensor" && (((E = P.attributes) == null ? void 0 : E.device_class) === "battery" || P.entity_id.includes("battery")), Q = v.entity.domain === "sensor" && (((G = v.entity.attributes) == null ? void 0 : G.device_class) === "battery" || v.entity.entity_id.includes("battery"));
      Y && !Q && (v.entity = P, v.batteryPct = P.batteryPct);
    }
  }
  const A = Array.from(M.entries()).sort((P, F) => P[1].batteryPct - F[1].batteryPct);
  for (const [P, { entity: F, batteryPct: v, allEntities: Y }] of A) {
    const Q = `battery_${P}`;
    if (n.has(Q) || n.has(`battery_${F.entity_id}`) || F.device_id && n.has(`battery_${F.device_id}`) || Y.some((ye) => n.has(`battery_${ye.entity_id}`))) continue;
    const ge = ((ee = F.device) == null ? void 0 : ee.name_by_user) || ((ae = F.device) == null ? void 0 : ae.name);
    let je = F.name;
    const Re = (F.name || "").toLowerCase().trim();
    (Re === "battery" || Re === "battery level" || Re === "level") && ge ? je = ge : ge && !Re.includes(ge.toLowerCase()) && (je = `${ge} (${F.name})`);
    const Ve = (de = r.get(F.entity_id)) == null ? void 0 : de.platform;
    if (t.push({
      id: Q,
      entity_id: F.entity_id,
      category: "battery",
      severity: "warning",
      title: `${je} (${v}%)`,
      message: `${ge || je} battery is critically low at ${v}%. Please replace or charge soon.`,
      areaName: (te = F.area) == null ? void 0 : te.name,
      batteryLevel: v,
      sensorType: "battery",
      domain: Ve,
      source: ((B = F.area) == null ? void 0 : B.name) || "Battery Sensor",
      createdAt: void 0,
      // filled with a stable first-seen time by extractHANotifications
      dismissable: !0,
      onDismiss: () => {
        f(Q), f(`battery_${F.entity_id}`), F.device_id && f(`battery_${F.device_id}`);
        for (const ye of Y)
          f(`battery_${ye.entity_id}`);
      }
    }), t.filter((ye) => ye.category === "battery").length >= 3)
      break;
  }
  const I = _.filter(
    (P) => (P.attributes.device_class === "problem" || P.attributes.device_class === "tamper") && (P.state === "on" || P.state === "problem" || P.state === "tampered")
  );
  for (const P of I) {
    const F = `alert_prob_${P.entity_id}`;
    if (i.has(F) || n.has(F)) continue;
    i.add(F);
    const v = P.attributes.device_class === "tamper" || P.state === "tampered", Y = (ie = r.get(P.entity_id)) == null ? void 0 : ie.platform;
    t.push({
      id: F,
      entity_id: P.entity_id,
      category: v ? "security" : "hazard",
      severity: "warning",
      title: v ? `Tamper Warning: ${P.name}` : `Hardware Fault: ${P.name}`,
      message: v ? `Tamper sensor triggered on ${P.name} in ${((oe = P.area) == null ? void 0 : oe.name) || "Home"}.` : `Diagnostic problem detected on ${P.name}. Review device state and logs.`,
      areaName: (ke = P.area) == null ? void 0 : ke.name,
      domain: Y,
      source: ((le = P.area) == null ? void 0 : le.name) || "Diagnostic",
      createdAt: P.attributes.last_triggered,
      dismissable: !0,
      onDismiss: () => {
        f(F), f(P.entity_id);
      }
    });
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * HA `alert.*` entities and alerts from the in-app alert store.
 */
function gu(e) {
  var O;
  const {
    items: t,
    dismissedSet: n,
    seenIds: i,
    registryMap: r,
    domainGroups: a,
    states: l,
    entityRegistry: o,
    nativeNotifications: c,
    nativePersistentNotifications: d,
    nativeRepairs: m,
    dismissedNotificationIds: h,
    callHAService: g,
    dismissNotification: f,
    updateEntityState: b,
    installUpdate: R,
    skipUpdate: k,
    clearSkippedUpdate: x,
    storeAlerts: S
  } = e, _ = Object.values(l).filter(
    (w) => w.entity_id.startsWith("alert.") && w.state !== "idle" && w.state !== "off"
  );
  for (const w of _) {
    if (i.has(w.entity_id) || n.has(w.entity_id)) continue;
    i.add(w.entity_id);
    const y = w.attributes || {}, p = y.title || y.friendly_name || w.entity_id, L = y.message || "Home Assistant alert is actively triggering.", M = (y.severity || "warning").toLowerCase(), A = M === "critical" ? "critical" : M === "error" ? "error" : "warning", I = (O = r.get(w.entity_id)) == null ? void 0 : O.platform;
    t.push({
      id: w.entity_id,
      entity_id: w.entity_id,
      category: "alert",
      severity: A,
      title: p,
      message: L,
      domain: I,
      source: y.friendly_name || "System Alert",
      createdAt: y.last_triggered || w.last_updated,
      dismissable: !0,
      actions: [
        {
          id: `ack_${w.entity_id}`,
          label: "Acknowledge",
          variant: "primary",
          onClick: async () => {
            await g("alert", "acknowledge", { entity_id: w.entity_id }, { entity_id: w.entity_id }).catch(() => {
            }), f(w.entity_id), b && b(w.entity_id, "off", { acknowledged: !0 });
          }
        },
        {
          id: `dismiss_${w.entity_id}`,
          label: "Dismiss",
          variant: "ghost",
          onClick: () => {
            f(w.entity_id);
          }
        }
      ],
      onDismiss: async () => {
        await g("alert", "acknowledge", { entity_id: w.entity_id }, { entity_id: w.entity_id }).catch(() => {
        }), f(w.entity_id);
      }
    });
  }
}
function xu(e) {
  var O;
  const {
    items: t,
    dismissedSet: n,
    seenIds: i,
    registryMap: r,
    domainGroups: a,
    states: l,
    entityRegistry: o,
    nativeNotifications: c,
    nativePersistentNotifications: d,
    nativeRepairs: m,
    dismissedNotificationIds: h,
    callHAService: g,
    dismissNotification: f,
    updateEntityState: b,
    installUpdate: R,
    skipUpdate: k,
    clearSkippedUpdate: x,
    storeAlerts: S
  } = e, _ = S || (typeof Bn < "u" ? Bn.getState().alerts : []);
  for (const w of _) {
    const y = w.id, p = w.haNotificationId;
    if (i.has(y) || p && i.has(p) || p && i.has(`persistent_notification.${p}`) || n.has(y) || p && n.has(p)) continue;
    i.add(y), p && i.add(p);
    const L = w.severity === "critical" ? "critical" : w.severity === "warning" ? "warning" : "info", M = w.category === "persistent_notification" ? "persistent_notification" : w.category === "hazard" ? "hazard" : w.category === "security" ? "security" : w.category === "appliance" ? "appliance" : w.category === "update" ? "update" : "alert", A = w.entityId ? (O = r.get(w.entityId)) == null ? void 0 : O.platform : void 0;
    t.push({
      id: y,
      entity_id: w.entityId,
      category: M,
      severity: L,
      title: w.title,
      message: w.message,
      image: w.imageUrl,
      domain: A,
      source: w.entityId ? "Device Alert" : "System",
      createdAt: w.createdAt || new Date(w.timestamp).toISOString(),
      timestamp: w.timestamp,
      dismissable: !0,
      actions: [
        {
          id: `dismiss_${y}`,
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await Hs.dismissAlert(y, w.haNotificationId).catch(() => {
            }), f(y);
          }
        }
      ],
      onDismiss: async () => {
        await Hs.dismissAlert(y, w.haNotificationId).catch(() => {
        }), f(y);
      }
    });
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
function yu(e) {
  const t = {
    hazard: 1,
    restart: 2,
    repair: 3,
    alert: 4,
    persistent_notification: 5,
    update: 6,
    security: 7,
    appliance: 8,
    battery: 9
  }, n = {
    critical: 5,
    error: 4,
    warning: 3,
    update: 2,
    info: 1
  };
  return e.sort((i, r) => {
    if (i.severity === "critical" && r.severity !== "critical") return -1;
    if (r.severity === "critical" && i.severity !== "critical") return 1;
    const a = t[i.category] ?? 99, l = t[r.category] ?? 99;
    return a !== l ? a - l : n[r.severity] - n[i.severity];
  });
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Consolidates Home Assistant updates, persistent notifications, repair issues and critical
 * telemetry alerts into one list. Each source lives in its own collector under ./notifications.
 */
const rn = /* @__PURE__ */ new Map();
function bu(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (n.add(i.id), i.createdAt) continue;
    let r = rn.get(i.id);
    r || (r = new Date(t).toISOString(), rn.set(i.id, r)), i.createdAt = r;
  }
  for (const i of rn.keys())
    n.has(i) || rn.delete(i);
}
function vu(e, t = Date.now()) {
  const n = du(e);
  return uu(n), fu(n), mu(n), hu(n), pu(n), gu(n), xu(n), bu(n.items, t), yu(n.items);
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Decides whether a batch of Home Assistant state changes can affect the notification list, so
 * the (O(entities)) extraction pass can be skipped for the vast majority of events: power meters,
 * lights, media players and climate updates never produce notifications.
 *
 * This must stay a superset of what the collectors in this folder read. When adding a collector
 * that looks at a new kind of entity, extend `isNotificationRelevantState` too.
 */
const Cu = [
  "update.",
  "alert.",
  "persistent_notification.",
  "repair.",
  "binary_sensor."
  // leaks, smoke/gas, problem, tamper, updater, restart flags
];
function Ci(e) {
  if (!e || !e.entity_id) return !1;
  const t = e.entity_id.toLowerCase();
  for (const a of Cu)
    if (t.startsWith(a)) return !0;
  if (t === "sensor.hacs") return !0;
  const n = e.attributes || {}, i = String(n.friendly_name || "").toLowerCase(), r = String(n.device_class || "").toLowerCase();
  return !!(r === "restart" || r === "reboot" || t.includes("restart") || t.includes("reboot") || i.includes("restart") || i.includes("reboot") || n.restart_required !== void 0 || n.reboot_required !== void 0 || r === "battery" || t.includes("battery") || t.endsWith("_bat") || i.includes("battery") || "battery" in n || "battery_level" in n);
}
function ku(e, t) {
  if (e === t) return !1;
  let n = 0;
  for (const r in e) n++;
  let i = 0;
  for (const r in t) {
    i++;
    const a = e[r], l = t[r];
    if (a === l) continue;
    if (!a || Ci(a) || Ci(l)) return !0;
    const o = a.attributes || {}, c = l.attributes || {};
    if (o.device_class !== c.device_class || o.unit_of_measurement !== c.unit_of_measurement) return !0;
  }
  return i !== n;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Structural sharing for the notification list. Every extraction pass builds brand-new item
 * objects with fresh closures, which used to re-render every notification row. Reconciling against the previous result keeps
 * the old object for each item whose data is unchanged, and the old array if nothing changed, so
 * memoized rows and selector consumers only update when something really changed.
 */
const wu = /* @__PURE__ */ new Set(["actions", "onDismiss"]);
function ju(e, t) {
  if (e === t) return !0;
  if (!e || !t || e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = t[n];
    if (i.id !== r.id || i.label !== r.label || i.variant !== r.variant || i.icon !== r.icon || i.loading !== r.loading)
      return !1;
  }
  return !0;
}
function Nu(e, t) {
  if (e === t) return !0;
  const n = e, i = t, r = /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(i)]);
  for (const a of r) {
    if (wu.has(a)) continue;
    const l = n[a], o = i[a];
    if (!(typeof l == "function" && typeof o == "function") && !Object.is(l, o))
      return !1;
  }
  return ju(e.actions, t.actions);
}
function Su(e, t) {
  if (e.length === 0) return t;
  const n = /* @__PURE__ */ new Map();
  for (const a of e) n.set(a.id, a);
  let i = e.length === t.length;
  const r = new Array(t.length);
  for (let a = 0; a < t.length; a++) {
    const l = t[a], o = n.get(l.id), c = o && Nu(o, l) ? o : l;
    r[a] = c, i && c !== e[a] && (i = !1);
  }
  return i ? e : r;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Per-device read state for the notification center. Home Assistant has no read/unread concept
 * for updates, repairs or sensor alerts, so this lives locally (localStorage), keyed by
 * `readKeyOf(item)` from services/notifications/inbox.ts.
 */
const Fr = "had.notifications.read.v1", ki = 500;
function _u() {
  try {
    if (typeof localStorage > "u") return [];
    const e = localStorage.getItem(Fr), t = e ? JSON.parse(e) : [];
    return Array.isArray(t) ? t.filter((n) => typeof n == "string") : [];
  } catch {
    return [];
  }
}
function Lu(e) {
  try {
    typeof localStorage < "u" && localStorage.setItem(Fr, JSON.stringify(e));
  } catch {
  }
}
function $u(e, t) {
  const n = new Set(e);
  let i = !1;
  for (const a of t)
    n.has(a) || (n.add(a), i = !0);
  if (!i) return e;
  const r = Array.from(n);
  return r.length > ki ? r.slice(r.length - ki) : r;
}
let ut = _u();
const Ru = Oi((e) => ({
  readKeys: new Set(ut),
  markRead: (t) => {
    const n = $u(ut, t);
    n !== ut && (ut = n, Lu(ut), e({ readKeys: new Set(ut) }));
  }
}));
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Pure inbox logic for the notification center: tab mapping, timeline grouping, unread state
 * and counts. No React, no stores, so it is cheap to memoize and easy to test.
 */
function Mu(e) {
  return e.latestVersion ? `${e.id}@${e.latestVersion}` : e.id;
}
function Eu(e, t) {
  return !t.has(Mu(e));
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Shared notification list for the bell, sidebar and notification center.
 *
 * Performance notes: the bell and sidebar are always mounted, so this selector runs on every
 * Home Assistant state batch. It therefore
 *  1. skips the extraction pass entirely when only irrelevant entities changed
 *     (see services/notifications/relevance.ts), and
 *  2. reconciles the new list against the previous one, so unchanged items (and the list itself)
 *     keep their references and memoized rows don't re-render.
 */
const Kr = [];
let wi = null, Lt = Kr;
function Au(e, t) {
  if (!e || e.entityRegistry !== t.entityRegistry || e.nativeNotifications !== t.nativeNotifications || e.nativeRepairs !== t.nativeRepairs || e.dismissedNotificationIds !== t.dismissedNotificationIds || e.storeAlerts !== t.storeAlerts)
    return !0;
  const n = e.states !== t.states;
  return !!(n && ku(e.states, t.states) || e.domainGroups !== t.domainGroups && (!n || e.domainGroups.binary_sensor !== t.domainGroups.binary_sensor || e.domainGroups.update !== t.domainGroups.update));
}
function Iu(e, t) {
  const n = {
    domainGroups: e.domainGroups,
    states: e.states,
    entityRegistry: e.entityRegistry,
    nativeNotifications: e.nativeNotifications,
    nativeRepairs: e.nativeRepairs,
    dismissedNotificationIds: e.dismissedNotificationIds,
    storeAlerts: t
  }, i = wi;
  if (i && i.domainGroups === n.domainGroups && i.states === n.states && i.entityRegistry === n.entityRegistry && i.nativeNotifications === n.nativeNotifications && i.nativeRepairs === n.nativeRepairs && i.dismissedNotificationIds === n.dismissedNotificationIds && i.storeAlerts === n.storeAlerts || (wi = n, !Au(i, n))) return Lt;
  const r = vu({
    domainGroups: e.domainGroups,
    states: e.states,
    entityRegistry: e.entityRegistry,
    nativeNotifications: e.nativeNotifications,
    nativeRepairs: e.nativeRepairs,
    dismissedNotificationIds: e.dismissedNotificationIds,
    callHAService: e.callHAService,
    dismissNotification: e.dismissNotification,
    updateEntityState: e.updateEntityState,
    installUpdate: e.installUpdate,
    skipUpdate: e.skipUpdate,
    clearSkippedUpdate: e.clearSkippedUpdate,
    storeAlerts: t
  });
  return Lt = r.length === 0 ? Kr : Su(Lt, r), Lt;
}
function Du() {
  const e = Bn((n) => n.alerts), t = Ru((n) => n.readKeys);
  return Rt(
    Co((n) => {
      const i = Iu(n, e);
      let r = 0, a = 0, l = !1, o = !1;
      for (const c of i)
        Eu(c, t) && r++, c.category === "update" && !c.skippedVersion && a++, c.severity === "critical" && (l = !0), (c.severity === "warning" || c.severity === "error") && (o = !0);
      return { total: i.length, unread: r, updates: a, hasCritical: l, hasWarning: o };
    })
  );
}
[...Br.flatMap((e) => e.items)];
function Pu({ onPress: e }) {
  const { unread: t } = Du(), n = t > 0 ? `Notifications, ${t} unread` : "Notifications";
  return /* @__PURE__ */ s.jsxs(Ws.Anchor, { children: [
    /* @__PURE__ */ s.jsxs(Xs, { delay: 0, children: [
      /* @__PURE__ */ s.jsx(z, { isIconOnly: !0, variant: "ghost", "aria-label": n, onPress: e, children: /* @__PURE__ */ s.jsx(T, { icon: fl, size: 20 }) }),
      /* @__PURE__ */ s.jsx(Xs.Content, { placement: "bottom", children: "Notifications" })
    ] }),
    t > 0 && /* @__PURE__ */ s.jsx(Ws, { color: "danger", size: "sm", placement: "top-right", children: t > 99 ? "99+" : t })
  ] });
}
u.createContext(() => {
});
const Ou = u.createContext(null);
function Tu() {
  return u.useContext(Ou);
}
function zu({
  isOpen: e,
  onOpenChange: t,
  page: n = "overview",
  targetLabel: i,
  allowActiveOnly: r = !0,
  rules: a,
  onSave: l
}) {
  const { currentUser: o } = it(), c = He((j) => j.resolvedEntities), [d, m] = u.useState(!1), [h, g] = u.useState([]), [f, b] = u.useState(!1), [R, k] = u.useState(!1), [x, S] = u.useState([]), [_, O] = u.useState(""), [w, y] = u.useState(""), [p, L] = u.useState("eq"), [M, A] = u.useState("");
  u.useEffect(() => {
    var X;
    if (!e) return;
    const j = Vs(a);
    m(j.some((V) => V.kind === "active_only"));
    const H = j.find((V) => V.kind === "device");
    g(H ? [...H.devices] : []);
    const K = j.find((V) => V.kind === "user");
    b(!!(K != null && K.adminOnly)), k(!!(o != null && o.id && ((X = K == null ? void 0 : K.userIds) != null && X.includes(o.id)))), S(j.filter((V) => V.kind === "state" || V.kind === "numeric")), O(""), y(""), L("eq"), A("");
  }, [e, a, o == null ? void 0 : o.id]);
  const I = u.useMemo(() => {
    const j = _.trim().toLowerCase(), H = Object.values(c);
    return (j ? H.filter((X) => X.entity_id.toLowerCase().includes(j) || X.name && X.name.toLowerCase().includes(j)) : H).slice(0, 12);
  }, [c, _]), C = u.useMemo(() => {
    const j = [];
    return r && d && j.push({ kind: "active_only" }), h.length > 0 && h.length < tt.length && j.push({ kind: "device", devices: h }), (f || R && (o != null && o.id)) && j.push({
      kind: "user",
      ...f ? { adminOnly: !0 } : {},
      ...R && (o != null && o.id) ? { userIds: [o.id] } : {}
    }), j.push(...x), Vs(j);
  }, [r, d, h, f, R, o == null ? void 0 : o.id, x]), D = u.useMemo(() => (w || _).trim() ? p === "gt" || p === "lt" ? M.trim().length > 0 && Number.isFinite(Number(M)) : M.trim().length > 0 : !1, [w, _, p, M]), N = () => {
    const j = (w || _).trim();
    if (!(!j || !D)) {
      if (p === "gt" || p === "lt") {
        const H = Number(M);
        S((K) => [...K, { kind: "numeric", entityId: j, operator: p, threshold: H }]);
      } else
        S((H) => [...H, { kind: "state", entityId: j, operator: p, value: M.trim() }]);
      y(""), O(""), A("");
    }
  };
  return /* @__PURE__ */ s.jsx(
    kn,
    {
      isOpen: e,
      onOpenChange: t,
      page: n,
      size: "md",
      icon: gs,
      title: "Visibility rules",
      subtitle: `${i} · ${ko(C)}`,
      children: /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-4 pb-2", children: [
        /* @__PURE__ */ s.jsx("p", { className: "rounded-2xl bg-default/40 px-3 py-2 text-xs text-muted", children: "All enabled conditions must match (AND). Everything stays visible in Edit Mode with a Conditional badge so you can always edit rules." }),
        r ? /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between gap-3 rounded-2xl bg-default/35 px-3.5 py-2.5", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ s.jsx("p", { className: "text-sm font-medium", children: "Show only when active" }),
            /* @__PURE__ */ s.jsx("p", { className: "text-xs text-muted", children: "Visible when on, open, playing, or showing an alert." })
          ] }),
          /* @__PURE__ */ s.jsx(xe, { isSelected: d, onChange: m, "aria-label": "Show only when active", children: /* @__PURE__ */ s.jsx(xe.Control, { children: /* @__PURE__ */ s.jsx(xe.Thumb, {}) }) })
        ] }) : null,
        /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ s.jsx(he, { className: "text-xs font-semibold uppercase tracking-wide text-muted", children: "Show on devices" }),
            /* @__PURE__ */ s.jsx("span", { className: "text-xs text-muted", children: h.length === 0 ? "All devices" : `${h.length} selected` })
          ] }),
          /* @__PURE__ */ s.jsx(
            Tt,
            {
              "aria-label": "Restrict to device types",
              size: "sm",
              selectionMode: "multiple",
              selectedKeys: new Set(h),
              onSelectionChange: (j) => {
                const H = [...j];
                g(H.length === tt.length ? [] : H);
              },
              children: tt.map((j) => /* @__PURE__ */ s.jsxs(ze, { id: j, className: "gap-1.5 text-xs", children: [
                /* @__PURE__ */ s.jsx(T, { icon: Dt[j], size: 14 }),
                Le[j]
              ] }, j))
            }
          )
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl bg-default/35 px-3.5 py-2.5", children: [
          /* @__PURE__ */ s.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted", children: "User visibility" }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ s.jsx("span", { className: "text-sm", children: "Admins only" }),
            /* @__PURE__ */ s.jsx(xe, { isSelected: f, onChange: b, "aria-label": "Restrict to admins only", children: /* @__PURE__ */ s.jsx(xe.Control, { children: /* @__PURE__ */ s.jsx(xe.Thumb, {}) }) })
          ] }),
          o != null && o.id ? /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ s.jsxs("span", { className: "text-sm", children: [
              "Only my account (",
              o.name,
              ")"
            ] }),
            /* @__PURE__ */ s.jsx(xe, { isSelected: R, onChange: k, "aria-label": "Restrict to current user", children: /* @__PURE__ */ s.jsx(xe.Control, { children: /* @__PURE__ */ s.jsx(xe.Thumb, {}) }) })
          ] }) : null
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ s.jsx(he, { className: "text-xs font-semibold uppercase tracking-wide text-muted", children: "Entity state or numeric rules" }),
          x.length > 0 ? /* @__PURE__ */ s.jsx("div", { className: "flex flex-col gap-1.5", children: x.map((j, H) => /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 rounded-xl bg-default/45 px-3 py-1.5 text-xs", children: [
            /* @__PURE__ */ s.jsxs("span", { className: "min-w-0 flex-1 truncate font-mono", children: [
              j.entityId,
              " ",
              j.kind === "state" ? j.operator === "eq" ? "=" : "≠" : j.operator === "gt" ? ">" : "<",
              " ",
              j.kind === "state" ? j.value : j.threshold
            ] }),
            /* @__PURE__ */ s.jsx(
              z,
              {
                isIconOnly: !0,
                size: "sm",
                variant: "ghost",
                "aria-label": `Remove condition for ${j.entityId}`,
                onPress: () => S((K) => K.filter((X, V) => V !== H)),
                className: "size-7 min-w-0 text-danger",
                children: /* @__PURE__ */ s.jsx(T, { icon: Ji, size: 14 })
              }
            )
          ] }, `${j.entityId}-${H}`)) }) : null,
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl border border-[color-mix(in_srgb,currentColor_12%,transparent)] p-3", children: [
            /* @__PURE__ */ s.jsx(
              xt,
              {
                "aria-label": "Entity ID or search",
                value: w || _,
                onChange: (j) => {
                  y(""), O(j);
                },
                children: /* @__PURE__ */ s.jsx($e, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ s.jsx($e.Input, { placeholder: "Search entity (e.g. sun.sun, person.alex)…" }) })
              }
            ),
            !w && _.trim().length > 0 && I.length > 0 ? /* @__PURE__ */ s.jsx("div", { className: "flex max-h-32 flex-col gap-1 overflow-y-auto rounded-xl bg-default/40 p-1", children: I.map((j) => /* @__PURE__ */ s.jsxs(
              z,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  y(j.entity_id), O(j.entity_id), M || A(j.state);
                },
                className: "h-auto justify-between px-2 py-1 text-left text-xs font-normal",
                children: [
                  /* @__PURE__ */ s.jsx("span", { className: "truncate font-medium", children: j.name || j.entity_id }),
                  /* @__PURE__ */ s.jsx("span", { className: "ml-2 shrink-0 text-[11px] text-muted", children: j.state })
                ]
              },
              j.entity_id
            )) }) : null,
            /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ s.jsxs(
                Tt,
                {
                  "aria-label": "Comparison operator",
                  size: "sm",
                  selectionMode: "single",
                  disallowEmptySelection: !0,
                  selectedKeys: /* @__PURE__ */ new Set([p]),
                  onSelectionChange: (j) => {
                    const H = [...j][0];
                    H && L(H);
                  },
                  children: [
                    /* @__PURE__ */ s.jsx(ze, { id: "eq", className: "px-2.5 text-xs", children: "State =" }),
                    /* @__PURE__ */ s.jsx(ze, { id: "neq", className: "px-2.5 text-xs", children: "State ≠" }),
                    /* @__PURE__ */ s.jsx(ze, { id: "gt", className: "px-2.5 text-xs", children: "Value >" }),
                    /* @__PURE__ */ s.jsx(ze, { id: "lt", className: "px-2.5 text-xs", children: "Value <" })
                  ]
                }
              ),
              /* @__PURE__ */ s.jsx(
                xt,
                {
                  "aria-label": "Comparison value",
                  value: M,
                  onChange: A,
                  className: "min-w-28 flex-1",
                  children: /* @__PURE__ */ s.jsx($e, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ s.jsx($e.Input, { placeholder: p === "gt" || p === "lt" ? "Number (e.g. 22)" : "State (e.g. home, on)" }) })
                }
              ),
              /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "secondary", isDisabled: !D, onPress: N, className: "gap-1 text-xs", children: [
                /* @__PURE__ */ s.jsx(T, { icon: Pt, size: 14 }),
                "Add"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
          /* @__PURE__ */ s.jsx(
            z,
            {
              size: "sm",
              variant: "ghost",
              isDisabled: C.length === 0,
              onPress: () => {
                l([]), t(!1);
              },
              children: "Clear all"
            }
          ),
          /* @__PURE__ */ s.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "ghost", onPress: () => t(!1), children: "Cancel" }),
            /* @__PURE__ */ s.jsx(
              z,
              {
                size: "sm",
                variant: "primary",
                onPress: () => {
                  l(C), t(!1);
                },
                children: "Apply rules"
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
const is = "had.pro.overviewDeviceType";
function Hu() {
  try {
    const e = window.localStorage.getItem(is);
    return e && tt.includes(e) ? e : null;
  } catch {
    return null;
  }
}
function Wu() {
  const e = Us("(max-width: 767px)"), t = Us("(min-width: 768px) and (max-width: 1279px)"), n = e ? "phone" : t ? "tablet" : "desktop", [i, r] = u.useState(Hu), a = u.useCallback((l) => {
    try {
      l ? window.localStorage.setItem(is, l) : window.localStorage.removeItem(is);
    } catch {
    }
    r(l);
  }, []);
  return { device: i ?? n, detected: n, pinned: i, setPinned: a };
}
const Vu = Oi((e) => ({
  editingPage: null,
  setEditingPage: (t) => e((n) => n.editingPage === t ? n : { editingPage: t })
})), Uu = [
  { id: "auto", label: "Auto" },
  { id: "temperature", label: "Temp" },
  { id: "humidity", label: "Humidity" },
  { id: "power", label: "Power" },
  { id: "air_quality", label: "Air" },
  { id: "none", label: "None" }
], an = {
  lights: "Lights",
  climate: "Climate",
  media: "Media",
  fan: "Fans",
  cover: "Covers & blinds",
  scenes: "Scenes"
};
function Bu({ areaId: e, isOpen: t, onOpenChange: n }) {
  var V, ue, fe, W, ce;
  const { config: i, updateConfig: r, uploadVehicleAsset: a } = it(), { effectivePrefs: l, saveScopedPrefs: o } = fs(), c = He((E) => e ? E.resolvedAreas.find((G) => G.area_id === e) ?? null : null), d = e ? (ue = (V = i.rooms) == null ? void 0 : V.areaOverrides) == null ? void 0 : ue[e] : void 0, [m, h] = u.useState(""), [g, f] = u.useState(!1), [b, R] = u.useState(null);
  u.useEffect(() => {
    t && (h((d == null ? void 0 : d.customName) || (d == null ? void 0 : d.name) || ""), R(null));
  }, [t, e, d == null ? void 0 : d.customName, d == null ? void 0 : d.name]);
  const { tempSensors: k, humiditySensors: x } = u.useMemo(() => {
    const E = (c == null ? void 0 : c.entities) ?? [], G = E.filter((ae) => {
      var B, ie;
      const de = String(((B = ae.attributes) == null ? void 0 : B.device_class) ?? "").toLowerCase(), te = String(((ie = ae.attributes) == null ? void 0 : ie.unit_of_measurement) ?? "");
      return ae.domain === "sensor" && (de === "temperature" || te === "°C" || te === "°F");
    }), ee = E.filter((ae) => {
      var te;
      const de = String(((te = ae.attributes) == null ? void 0 : te.device_class) ?? "").toLowerCase();
      return ae.domain === "sensor" && de === "humidity";
    });
    return { tempSensors: G, humiditySensors: ee };
  }, [c]);
  if (!e || !c) return null;
  const S = (E) => {
    r({ rooms: { areaOverrides: { [e]: E } } });
  }, _ = (d == null ? void 0 : d.customName) || (d == null ? void 0 : d.name) || c.name, O = (d == null ? void 0 : d.customColor) || (d == null ? void 0 : d.color) || null, w = ((d == null ? void 0 : d.customIcon) || (d == null ? void 0 : d.icon) || "").trim().toLowerCase(), y = (d == null ? void 0 : d.primaryMetric) ?? "auto", p = (d == null ? void 0 : d.primaryTempEntityId) ?? null, L = (d == null ? void 0 : d.primaryHumidityEntityId) ?? null, M = (d == null ? void 0 : d.backgroundImageUrl) !== void 0 || (d == null ? void 0 : d.picture) !== void 0, A = (d == null ? void 0 : d.backgroundImageUrl) ?? (d == null ? void 0 : d.picture), I = M ? A === "" ? "none" : "upload" : "ha", C = Array.isArray(d == null ? void 0 : d.quickActions) ? d.quickActions.filter((E) => Bs.includes(E)).slice(0, 3) : null, D = C ?? ["lights", "climate"], N = async (E) => {
    f(!0), R(null);
    try {
      const G = `room_${e.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 20) || "area"}`, ee = await a(E, G);
      S({ backgroundImageUrl: ee, picture: ee });
    } catch {
      R("Could not upload photo (PNG, JPEG or WebP up to 5 MB; requires admin).");
    } finally {
      f(!1);
    }
  }, j = () => {
    const E = m.trim();
    !E || E === c.name ? S({ customName: null, name: null }) : S({ customName: E, name: E });
  }, H = (E) => {
    const G = C ?? D, ee = G.includes(E) ? G.filter((ae) => ae !== E) : G.length < 3 ? [...G, E] : [...G.slice(0, 2), E];
    S({ quickActions: ee });
  }, K = (E, G) => {
    const ee = [...C ?? D], ae = E + G;
    ae < 0 || ae >= ee.length || ([ee[E], ee[ae]] = [ee[ae], ee[E]], S({ quickActions: ee }));
  }, X = wo({ icon: w || c.icon || "", name: _ });
  return /* @__PURE__ */ s.jsx(
    kn,
    {
      isOpen: t,
      onOpenChange: n,
      title: `${_} settings`,
      subtitle: `Area ID: ${e}`,
      icon: ys,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ s.jsxs("section", { "aria-label": "Display name", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ s.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display name" }),
            d != null && d.customName || d != null && d.name ? /* @__PURE__ */ s.jsxs(
              z,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  h(""), S({ customName: null, name: null });
                },
                className: "h-6 px-2 text-xs",
                children: [
                  "Use HA name (",
                  c.name,
                  ")"
                ]
              }
            ) : null
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ s.jsx(xt, { "aria-label": "Custom room name", value: m, onChange: h, className: "min-w-0 flex-1", children: /* @__PURE__ */ s.jsx($e, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ s.jsx(
              $e.Input,
              {
                placeholder: c.name,
                onKeyDown: (E) => {
                  E.key === "Enter" && j();
                }
              }
            ) }) }),
            /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "secondary", onPress: j, className: "h-10 px-3 text-xs", children: "Apply" })
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("section", { "aria-label": "Room icon", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ s.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Icon" }),
            /* @__PURE__ */ s.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs text-muted", children: [
              /* @__PURE__ */ s.jsx(T, { icon: X, size: 14 }),
              w ? "Custom" : "Automatic"
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ s.jsx(
              z,
              {
                size: "sm",
                variant: w ? "ghost" : "secondary",
                onPress: () => S({ customIcon: null, icon: null }),
                className: "h-9 rounded-xl px-2.5 text-xs",
                children: "Auto"
              }
            ),
            jo.map((E) => {
              const G = w === E.id;
              return /* @__PURE__ */ s.jsx(
                z,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: G ? "primary" : "ghost",
                  "aria-label": E.label,
                  "aria-pressed": G,
                  onPress: () => S({ customIcon: E.id, icon: E.id }),
                  className: "size-9 min-w-0 rounded-xl",
                  children: /* @__PURE__ */ s.jsx(T, { icon: E.icon, size: 16 })
                },
                E.id
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("section", { "aria-label": "Room colour", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ s.jsxs("h3", { className: "flex items-center gap-1.5 text-xs font-semibold text-muted", children: [
            /* @__PURE__ */ s.jsx(T, { icon: No, size: 13 }),
            "Accent colour"
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            /* @__PURE__ */ s.jsx(
              z,
              {
                size: "sm",
                variant: O ? "ghost" : "secondary",
                onPress: () => S({ customColor: null, color: null }),
                className: "h-8 rounded-full px-3 text-xs",
                children: "Automatic"
              }
            ),
            So.map((E) => {
              const G = (O == null ? void 0 : O.toLowerCase()) === E.hex;
              return /* @__PURE__ */ s.jsx(
                z,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: "ghost",
                  onPress: () => S({ customColor: E.hex, color: E.hex }),
                  "aria-label": E.name,
                  "aria-pressed": G,
                  className: J("size-8 min-w-0 rounded-full text-white", G && "ring-2 ring-offset-2 ring-[var(--foreground)] ring-offset-[var(--background)]"),
                  style: { background: E.hex },
                  children: G ? /* @__PURE__ */ s.jsx(T, { icon: Xe, size: 14 }) : null
                },
                E.hex
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("section", { "aria-label": "Room photo", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ s.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Room picture" }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ s.jsxs(
              z,
              {
                size: "sm",
                variant: I === "ha" ? "primary" : "secondary",
                isDisabled: g,
                onPress: () => S({ backgroundImageUrl: null, picture: null }),
                className: "gap-1.5 text-xs",
                children: [
                  /* @__PURE__ */ s.jsx(T, { icon: ds, size: 14 }),
                  "From Home Assistant"
                ]
              }
            ),
            /* @__PURE__ */ s.jsx(zi, { acceptedFileTypes: ["image/png", "image/jpeg", "image/webp"], onSelect: (E) => (E == null ? void 0 : E[0]) && void N(E[0]), children: /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: I === "upload" ? "primary" : "secondary", isDisabled: g, className: "gap-1.5 text-xs", children: [
              /* @__PURE__ */ s.jsx(T, { icon: Qi, size: 14 }),
              g ? "Uploading…" : "Upload photo…"
            ] }) }),
            /* @__PURE__ */ s.jsxs(
              z,
              {
                size: "sm",
                variant: I === "none" ? "primary" : "secondary",
                isDisabled: g,
                onPress: () => S({ backgroundImageUrl: "", picture: "" }),
                className: "gap-1.5 text-xs",
                children: [
                  /* @__PURE__ */ s.jsx(T, { icon: Mi, size: 14 }),
                  "None"
                ]
              }
            )
          ] }),
          b ? /* @__PURE__ */ s.jsx("p", { className: "text-xs text-[hsl(4_82%_54%)]", children: b }) : null
        ] }),
        /* @__PURE__ */ s.jsxs("section", { "aria-label": "Hero reading and sensors", className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ s.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Hero metric & primary sensors" }),
          /* @__PURE__ */ s.jsx(
            un,
            {
              label: "Primary metric on room card",
              value: y,
              onChange: (E) => S({ primaryMetric: E === "auto" ? null : E }),
              options: Uu
            }
          ),
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ s.jsx("span", { className: "text-xs font-semibold text-muted", children: "Default Room view" }),
            /* @__PURE__ */ s.jsx(
              un,
              {
                label: "Default view when opening room",
                value: ((fe = l.roomDefaultViews) == null ? void 0 : fe[e]) ?? "auto",
                onChange: (E) => void o({
                  roomDefaultViews: { [e]: E === "auto" ? null : E }
                }),
                options: [
                  { id: "auto", label: "Auto (remember)" },
                  { id: "all", label: "All" },
                  { id: "now", label: "Now" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ s.jsx("span", { className: "text-sm", children: "Temperature sensor" }),
            /* @__PURE__ */ s.jsxs(Z, { children: [
              /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "secondary", className: "max-w-[230px] gap-1.5 text-xs", children: [
                /* @__PURE__ */ s.jsx("span", { className: "truncate", children: p ? ((W = k.find((E) => E.entity_id === p)) == null ? void 0 : W.name) || p : "Automatic (average)" }),
                /* @__PURE__ */ s.jsx(T, { icon: We, size: 13, className: "shrink-0" })
              ] }),
              /* @__PURE__ */ s.jsx(Z.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-56 overflow-y-auto", children: /* @__PURE__ */ s.jsxs(
                Z.Menu,
                {
                  "aria-label": "Primary temperature sensor",
                  onAction: (E) => {
                    const G = String(E);
                    S({ primaryTempEntityId: G === "__auto" ? null : G });
                  },
                  children: [
                    /* @__PURE__ */ s.jsxs(Z.Item, { id: "__auto", textValue: "Automatic (average)", children: [
                      /* @__PURE__ */ s.jsx(T, { icon: Xe, size: 14, className: p ? "invisible shrink-0" : "shrink-0 text-[var(--accent)]" }),
                      /* @__PURE__ */ s.jsx(he, { children: "Automatic (average)" })
                    ] }),
                    k.map((E) => /* @__PURE__ */ s.jsxs(Z.Item, { id: E.entity_id, textValue: E.name || E.entity_id, children: [
                      /* @__PURE__ */ s.jsx(T, { icon: Xe, size: 14, className: p === E.entity_id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                      /* @__PURE__ */ s.jsx(he, { className: "truncate", children: E.name || E.entity_id })
                    ] }, E.entity_id))
                  ]
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ s.jsx("span", { className: "text-sm", children: "Humidity sensor" }),
            /* @__PURE__ */ s.jsxs(Z, { children: [
              /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "secondary", className: "max-w-[230px] gap-1.5 text-xs", children: [
                /* @__PURE__ */ s.jsx("span", { className: "truncate", children: L ? ((ce = x.find((E) => E.entity_id === L)) == null ? void 0 : ce.name) || L : "Automatic (average)" }),
                /* @__PURE__ */ s.jsx(T, { icon: We, size: 13, className: "shrink-0" })
              ] }),
              /* @__PURE__ */ s.jsx(Z.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-56 overflow-y-auto", children: /* @__PURE__ */ s.jsxs(
                Z.Menu,
                {
                  "aria-label": "Primary humidity sensor",
                  onAction: (E) => {
                    const G = String(E);
                    S({ primaryHumidityEntityId: G === "__auto" ? null : G });
                  },
                  children: [
                    /* @__PURE__ */ s.jsxs(Z.Item, { id: "__auto", textValue: "Automatic (average)", children: [
                      /* @__PURE__ */ s.jsx(T, { icon: Xe, size: 14, className: L ? "invisible shrink-0" : "shrink-0 text-[var(--accent)]" }),
                      /* @__PURE__ */ s.jsx(he, { children: "Automatic (average)" })
                    ] }),
                    x.map((E) => /* @__PURE__ */ s.jsxs(Z.Item, { id: E.entity_id, textValue: E.name || E.entity_id, children: [
                      /* @__PURE__ */ s.jsx(T, { icon: Xe, size: 14, className: L === E.entity_id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                      /* @__PURE__ */ s.jsx(he, { className: "truncate", children: E.name || E.entity_id })
                    ] }, E.entity_id))
                  ]
                }
              ) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("section", { "aria-label": "Card quick actions", className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col", children: [
              /* @__PURE__ */ s.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Quick actions on card" }),
              /* @__PURE__ */ s.jsx("span", { className: "text-xs text-muted", children: "Override page defaults with up to 3 room actions" })
            ] }),
            /* @__PURE__ */ s.jsx(
              xe,
              {
                size: "sm",
                isSelected: C !== null,
                onChange: () => S({ quickActions: C !== null ? null : D }),
                "aria-label": "Custom quick actions for this room",
                children: /* @__PURE__ */ s.jsx(xe.Content, { children: /* @__PURE__ */ s.jsx(xe.Control, { children: /* @__PURE__ */ s.jsx(xe.Thumb, {}) }) })
              }
            )
          ] }),
          C !== null ? /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl bg-default/40 p-3", children: [
            /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap gap-1.5", children: Bs.map((E) => {
              const G = C.includes(E);
              return /* @__PURE__ */ s.jsx(
                z,
                {
                  size: "sm",
                  variant: G ? "primary" : "secondary",
                  onPress: () => H(E),
                  className: "h-8 rounded-full px-3 text-xs",
                  children: an[E]
                },
                E
              );
            }) }),
            C.length > 1 ? /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-1 pt-1", children: [
              /* @__PURE__ */ s.jsx("span", { className: "text-[11px] font-medium text-muted", children: "Priority order (first shows on compact/standard)" }),
              C.map((E, G) => /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
                /* @__PURE__ */ s.jsx("span", { className: "flex-1 font-medium", children: an[E] }),
                /* @__PURE__ */ s.jsx(
                  z,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    variant: "ghost",
                    isDisabled: G === 0,
                    onPress: () => K(G, -1),
                    "aria-label": `Move ${an[E]} up`,
                    className: "size-7 min-w-0",
                    children: /* @__PURE__ */ s.jsx(T, { icon: Ot, size: 14 })
                  }
                ),
                /* @__PURE__ */ s.jsx(
                  z,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    variant: "ghost",
                    isDisabled: G === C.length - 1,
                    onPress: () => K(G, 1),
                    "aria-label": `Move ${an[E]} down`,
                    className: "size-7 min-w-0",
                    children: /* @__PURE__ */ s.jsx(T, { icon: We, size: 14 })
                  }
                )
              ] }, E))
            ] }) : null
          ] }) : null
        ] })
      ] })
    }
  );
}
const ji = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "input_boolean",
  "climate",
  "fan",
  "cover",
  "media_player",
  "scene",
  "script",
  "button",
  "camera",
  "lock",
  "vacuum",
  "sensor",
  "binary_sensor"
]);
function Fu({
  areaId: e,
  areaName: t,
  isOpen: n,
  onOpenChange: i,
  autoTileEntityIds: r
}) {
  var y, p, L;
  const { config: a, updateConfig: l } = it(), o = He((M) => M.resolvedEntities), c = He((M) => M.resolvedAreas), [d, m] = u.useState("room"), [h, g] = u.useState(""), f = ((L = (p = (y = a.rooms) == null ? void 0 : y.areaOverrides) == null ? void 0 : p[e]) == null ? void 0 : L.extraEntityIds) ?? [], b = u.useMemo(() => new Set(f), [f]), R = u.useMemo(
    () => new Map(c.map((M) => [M.area_id, M.name])),
    [c]
  ), k = c.find((M) => M.area_id === e), x = h.trim().toLowerCase(), S = u.useMemo(() => {
    const M = ((k == null ? void 0 : k.entities) ?? []).filter(
      (I) => ji.has(I.domain) && (!r.has(I.entity_id) || b.has(I.entity_id))
    );
    return (x ? M.filter((I) => `${I.name} ${I.entity_id}`.toLowerCase().includes(x)) : M).sort((I, C) => I.name.localeCompare(C.name));
  }, [k, r, b, x]), _ = u.useMemo(() => {
    const M = Object.values(o).filter(
      (I) => ji.has(I.domain) && I.area_id !== e && (!r.has(I.entity_id) || b.has(I.entity_id))
    );
    return (x ? M.filter((I) => `${I.name} ${I.entity_id}`.toLowerCase().includes(x)) : M).sort((I, C) => I.name.localeCompare(C.name)).slice(0, 60);
  }, [o, e, r, b, x]), O = (M) => {
    const A = b.has(M) ? f.filter((I) => I !== M) : [...f, M];
    l({
      rooms: {
        areaOverrides: {
          [e]: {
            extraEntityIds: A.length > 0 ? A : null
          }
        }
      }
    });
  }, w = d === "room" ? S : _;
  return /* @__PURE__ */ s.jsx(
    kn,
    {
      isOpen: n,
      onOpenChange: i,
      title: "Add / manage entities",
      subtitle: `${t} · ${f.length} custom added`,
      icon: dl,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ s.jsx(
          un,
          {
            label: "Source",
            value: d,
            onChange: m,
            options: [
              { id: "room", label: `This room (${S.length})` },
              { id: "other", label: "Other rooms & all HA" }
            ]
          }
        ),
        /* @__PURE__ */ s.jsx(xt, { "aria-label": "Filter entities", value: h, onChange: g, children: /* @__PURE__ */ s.jsxs($e, { fullWidth: !0, variant: "secondary", children: [
          /* @__PURE__ */ s.jsx($e.Prefix, { children: /* @__PURE__ */ s.jsx(T, { icon: _o, size: 15, className: "text-muted" }) }),
          /* @__PURE__ */ s.jsx($e.Input, { placeholder: "Filter by name or entity ID…" })
        ] }) }),
        /* @__PURE__ */ s.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
          w.map((M) => {
            const A = b.has(M.entity_id), I = M.area_id ? R.get(M.area_id) : null;
            return /* @__PURE__ */ s.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
              /* @__PURE__ */ s.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
                /* @__PURE__ */ s.jsx("span", { className: "truncate text-sm font-medium", children: M.name || M.entity_id }),
                /* @__PURE__ */ s.jsxs("span", { className: "truncate text-[11px] text-muted", children: [
                  M.entity_id,
                  I && d === "other" ? ` · ${I}` : "",
                  M.isDiagnostic ? " · diagnostic" : M.entity_category === "config" ? " · config" : ""
                ] })
              ] }),
              /* @__PURE__ */ s.jsxs(
                z,
                {
                  size: "sm",
                  variant: A ? "ghost" : "tertiary",
                  onPress: () => O(M.entity_id),
                  className: "pro-touch-44 shrink-0 gap-1 text-xs",
                  children: [
                    /* @__PURE__ */ s.jsx(T, { icon: A ? fn : Pt, size: 14 }),
                    A ? "Remove" : "Include"
                  ]
                }
              )
            ] }, M.entity_id);
          }),
          w.length === 0 ? /* @__PURE__ */ s.jsx("li", { className: "py-6 text-center text-xs text-muted", children: d === "room" ? "No hidden diagnostic, script, or helper entities left in this room." : "No matching entities found." }) : null
        ] })
      ] })
    }
  );
}
const Ku = [
  { id: "auto", label: "Auto" },
  { id: "light", label: "Light" },
  { id: "plug", label: "Plug" },
  { id: "switch", label: "Switch" },
  { id: "helper", label: "Helper" }
];
function qu({ entityId: e, isOpen: t, onOpenChange: n }) {
  var k, x;
  const { config: i, updateConfig: r } = it(), a = He((S) => e ? S.resolvedEntities[e] ?? null : null), l = e ? (x = (k = i.entities) == null ? void 0 : k.customizations) == null ? void 0 : x[e] : void 0, [o, c] = u.useState("");
  if (u.useEffect(() => {
    t && c((l == null ? void 0 : l.customName) || (l == null ? void 0 : l.name) || "");
  }, [t, e, l == null ? void 0 : l.customName, l == null ? void 0 : l.name]), !e) return null;
  const d = (S) => {
    r({
      entities: {
        customizations: {
          [e]: S
        }
      }
    });
  }, m = (a == null ? void 0 : a.name) || e, h = (a == null ? void 0 : a.domain) ?? e.split(".")[0], g = h === "switch" || h === "input_boolean", f = (l == null ? void 0 : l.displayRole) ?? "auto", b = !!(l != null && l.confirmAction), R = () => {
    const S = o.trim();
    d(!S || S === m ? { customName: null, name: null } : { customName: S, name: S });
  };
  return /* @__PURE__ */ s.jsx(
    kn,
    {
      isOpen: t,
      onOpenChange: n,
      title: `Edit ${(l == null ? void 0 : l.customName) || m}`,
      subtitle: e,
      icon: zt,
      page: "rooms",
      size: "md",
      children: /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ s.jsxs("section", { "aria-label": "Tile name", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ s.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display name" }),
            l != null && l.customName || l != null && l.name ? /* @__PURE__ */ s.jsx(
              z,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  c(""), d({ customName: null, name: null });
                },
                className: "h-6 px-2 text-xs",
                children: "Reset"
              }
            ) : null
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ s.jsx(xt, { "aria-label": "Tile display name", value: o, onChange: c, className: "min-w-0 flex-1", children: /* @__PURE__ */ s.jsx($e, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ s.jsx(
              $e.Input,
              {
                placeholder: m,
                onKeyDown: (S) => {
                  S.key === "Enter" && R();
                }
              }
            ) }) }),
            /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "secondary", onPress: R, className: "h-10 px-3 text-xs", children: "Apply" })
          ] })
        ] }),
        g ? /* @__PURE__ */ s.jsxs("section", { "aria-label": "Display role", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display as" }),
            /* @__PURE__ */ s.jsx("p", { className: "text-xs text-muted", children: "Treat a smart plug switching a lamp as a Light so it joins the Lights section and room light counts." })
          ] }),
          /* @__PURE__ */ s.jsx(
            un,
            {
              label: "Display role",
              value: f,
              onChange: (S) => d({ displayRole: S === "auto" ? null : S }),
              options: Ku
            }
          )
        ] }) : null,
        /* @__PURE__ */ s.jsxs("section", { "aria-label": "Tap safety", className: "flex items-center justify-between gap-3 rounded-2xl bg-default/40 p-3", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ s.jsx("span", { className: "text-sm font-medium", children: "Require confirmation" }),
            /* @__PURE__ */ s.jsx("span", { className: "text-xs text-muted", children: "Prompt before toggling, unlocking, or activating on tap" })
          ] }),
          /* @__PURE__ */ s.jsx(
            xe,
            {
              size: "sm",
              isSelected: b,
              onChange: () => d({ confirmAction: b ? null : !0 }),
              "aria-label": "Require confirmation before action",
              children: /* @__PURE__ */ s.jsx(xe.Content, { children: /* @__PURE__ */ s.jsx(xe.Control, { children: /* @__PURE__ */ s.jsx(xe.Thumb, {}) }) })
            }
          )
        ] })
      ] })
    }
  );
}
const qr = (e) => `had.pro.room.view.${e}`;
function Gu(e) {
  try {
    return window.localStorage.getItem(qr(e)) === "now" ? "now" : "all";
  } catch {
    return "all";
  }
}
function Zu(e, t, n) {
  const i = u.useCallback(
    () => n === "all" || n === "now" ? n : Gu(e),
    [n, e]
  ), [r, a] = u.useState(i);
  u.useEffect(() => {
    a(i());
  }, [i, t]);
  const l = u.useCallback(
    (o) => {
      try {
        window.localStorage.setItem(qr(e), o);
      } catch {
      }
      a(o);
    },
    [e]
  );
  return [r, l];
}
const Xu = { phone: 430, tablet: 1024, desktop: void 0 }, Yu = /* @__PURE__ */ new Set(["toggle", "activate", "lock", "cover"]);
function a1({ areaId: e, rooms: t, onBack: n, onOpenRoom: i }) {
  var Xt, at, kt, Yt, wt, Jt, Qt;
  const r = He(($) => $.resolvedAreas.find((U) => U.area_id === e) ?? null), a = He(($) => $.resolvedAreas), l = He(($) => $.resolvedEntities), o = He(($) => $.resolvedAreas.map((U) => `${U.area_id}\0${U.name}`).join("")), c = He(($) => $.serverUrl), d = Tu(), { device: m, detected: h, pinned: g, setPinned: f } = Wu(), [b, R] = u.useState(null), k = b ?? m, x = k === "phone" ? "phone" : "wide", { scope: S, effectivePrefs: _, saveScopedPrefs: O } = fs(), w = ((Xt = _.roomDefaultViews) == null ? void 0 : Xt[e]) ?? null, [y, p] = Zu(x, e, w), { config: L, currentUser: M } = it(), A = (kt = (at = L.rooms) == null ? void 0 : at.areaOverrides) == null ? void 0 : kt[e], I = t.find(($) => $.areaId === e), C = (A == null ? void 0 : A.backgroundImageUrl) !== void 0 ? A.backgroundImageUrl : (A == null ? void 0 : A.picture) !== void 0 ? A.picture : (I == null ? void 0 : I.picture) ?? (r == null ? void 0 : r.picture) ?? null, D = $o(C || null), N = (A == null ? void 0 : A.extraEntityIds) ?? [], j = u.useMemo(
    () => N.map(($) => l[$]).filter(($) => !!$),
    [N, l]
  ), H = (Yt = L.entities) == null ? void 0 : Yt.customizations, K = u.useMemo(() => {
    if (!r) return /* @__PURE__ */ new Set();
    const $ = An(r, { picture: (U) => nn(U, c) || null });
    return new Set($.map((U) => U.entityId));
  }, [r, c]), X = u.useMemo(
    () => r ? An(r, {
      picture: ($) => nn($, c) || null,
      extraEntities: j,
      entityCustomizations: H
    }) : [],
    [r, c, j, H]
  ), V = u.useMemo(() => new Map(X.map(($) => [$.key, $])), [X]), ue = X.map(($) => `${$.key}:${$.section}:${$.model.name}:${$.size.phone}${$.size.wide}:${$.focus ?? ""}`).join("|"), fe = u.useMemo(() => X.map(({ key: $, section: U, size: re, focus: me }) => ({ key: $, section: U, size: re, focus: me })), [ue]), W = Kl(e, fe, k, Jd), ce = Vu(($) => $.setEditingPage), [E, G] = u.useState(!1), [ee, ae] = u.useState(!1), [de, te] = u.useState(null), [B, ie] = u.useState(null), [oe, ke] = u.useState(""), [le, P] = u.useState(null), [F, v] = u.useState(null), Y = u.useMemo(() => kl(L.preferences), [L.preferences]);
  u.useEffect(() => {
    ce(W.editing ? "room" : null);
  }, [W.editing, ce]), u.useEffect(() => () => ce(null), [ce]), u.useEffect(() => {
    !W.editing && b !== null && R(null);
  }, [W.editing, b]);
  const [Q, ne] = u.useState({});
  u.useEffect(() => ne({}), [e]);
  const ge = u.useCallback(
    ($) => {
      const U = V.get($);
      if (!U) return Qu;
      const re = { ...U.model, ...Q[$] };
      if (re.kind !== "car") return re;
      const me = jl(re, Y[ir(re.entityId)], (pe) => Cl(pe) ?? null);
      return U.focus ? { ...me, focus: U.focus } : me;
    },
    [V, Q, Y]
  ), je = u.useCallback(($) => V.get($) ? Fs(V.get($)) : $, [V]), Re = u.useCallback(
    ($, U) => ne((re) => {
      var pe;
      const me = { ...re, [$]: { ...re[$], ...U } };
      if (((pe = V.get($)) == null ? void 0 : pe.model.kind) === "scene" && U.isOn)
        for (const be of X) be.key !== $ && be.model.kind === "scene" && (me[be.key] = { ...me[be.key], isOn: !1 });
      return me;
    }),
    [V, X]
  ), Ve = u.useMemo(() => {
    const $ = new Map(o.split("").map((U) => U.split("\0")).map(([U, re]) => [(re ?? "").toLowerCase(), U]));
    return (U) => $.get(U.toLowerCase()) ?? null;
  }, [o]), ye = Sl(Re, { areaIdOf: Ve }), Be = u.useCallback(
    ($, U) => {
      var pe;
      const re = V.get($);
      if (!re) return;
      if (!!((pe = H == null ? void 0 : H[re.entityId]) != null && pe.confirmAction) && Yu.has(U.type)) {
        v({ key: $, name: Fs(re), action: U });
        return;
      }
      ye({ key: $, model: ge($), targets: re.targets }, U);
    },
    [V, H, ge, ye]
  ), Ae = u.useCallback(($, U) => /* @__PURE__ */ s.jsx(Pl, { e: ge($), size: U, act: (re) => Be($, re) }), [ge, Be]), Fe = u.useCallback(
    async ($) => {
      const U = a.find((pe) => pe.area_id === $);
      if (!U) return;
      const re = An(U, {
        picture: (pe) => nn(pe, c) || null,
        entityCustomizations: H
      }), me = Lo(
        W.layout,
        re.map(({ key: pe, section: be, size: Ne, focus: Me }) => ({ key: pe, section: be, size: Ne, focus: Me })),
        k
      );
      await O(
        {
          roomModes: { [$]: "custom" },
          proAreaLayouts: { version: 1, [$]: { [k]: me } }
        },
        !0
      );
    },
    [a, c, H, W.layout, k, O]
  );
  if (!r)
    return /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ s.jsx("div", { children: /* @__PURE__ */ s.jsxs(z, { variant: "ghost", size: "sm", onPress: n, className: "gap-1.5", children: [
        /* @__PURE__ */ s.jsx(T, { icon: ms, size: 16 }),
        "All rooms"
      ] }) }),
      /* @__PURE__ */ s.jsx("div", { className: "pro-surface rounded-[22px] px-6 py-12 text-center text-sm text-muted", children: "This room is no longer in Home Assistant." })
    ] });
  const Ke = c ? nn("/", c).replace(/\/$/, "") : "", rt = {
    id: e,
    name: (A == null ? void 0 : A.customName) || (A == null ? void 0 : A.name) || (I == null ? void 0 : I.name) || r.name,
    photo: D ? `url(${JSON.stringify(D)})` : null,
    items: fe,
    haUrl: Ke ? `${Ke}/config/areas/area/${encodeURIComponent(e)}` : null
  }, Ie = t.filter(($) => $.areaId !== e), Ct = de ? ((wt = V.get(de)) == null ? void 0 : wt.entityId) ?? null : null, Zt = () => {
    const $ = oe.trim();
    !$ || !B || (B.mode === "create" ? W.update((U) => Ro(U, $).layout) : W.update((U) => Mo(U, B.id, $)), ie(null), ke(""));
  };
  return /* @__PURE__ */ s.jsxs("div", { className: J("mx-auto w-full", W.editing && "pb-24"), style: { maxWidth: W.editing ? Xu[k] : void 0 }, children: [
    /* @__PURE__ */ s.jsx(
      su,
      {
        views: !0,
        inset: !1,
        editor: W,
        hideEditBar: W.editing,
        headerEnd: d ? /* @__PURE__ */ s.jsx(Pu, { onPress: d }) : void 0,
        view: y,
        onView: p,
        room: rt,
        rooms: t.map(($) => ({ id: $.areaId, name: $.name })),
        onRoom: i,
        onBack: n,
        model: ge,
        name: je,
        onEditTile: ($) => {
          const U = V.get($);
          U && !U.focus && te($);
        },
        onOpenEntities: () => ae(!0),
        onAddSection: () => {
          ke(""), ie({ mode: "create" });
        },
        onRenameSection: ($) => {
          ke(mt(W.layout, $)), ie({ mode: "rename", id: $ });
        },
        onEditSectionVisibility: ($) => P({ scope: "section", id: $, label: `${mt(W.layout, $)} section` }),
        onEditTileVisibility: ($) => P({ scope: "card", id: $, label: je($) }),
        visibilityCtx: {
          entities: l,
          device: k,
          user: M ? { id: M.id, isAdmin: M.isAdmin } : null
        },
        editExtras: /* @__PURE__ */ s.jsx(Ju, { cars: X.filter(($) => $.model.kind === "car" && !$.focus), chosen: Y }),
        renderTile: Ae,
        actOn: Be,
        device: k
      }
    ),
    W.editing ? /* @__PURE__ */ s.jsx(
      au,
      {
        pageLabel: rt.name,
        editingDevice: k,
        detectedDevice: h,
        pinnedDevice: g,
        scope: S,
        mode: W.mode,
        isDirty: W.dirty,
        canUndo: W.canUndo,
        canRedo: W.canRedo,
        onUndo: W.undo,
        onRedo: W.redo,
        onCancel: W.cancel,
        onSave: W.save,
        onReset: W.reset,
        onSelectEditingDevice: ($) => R($),
        onSetPinnedDevice: f,
        onCopyFrom: ($) => W.copyFromDevice($),
        onAdminTargetChange: ($) => {
          W.cancel();
        },
        onToggleShare: ($) => {
        },
        onForkToPersonal: () => {
          W.cancel();
        },
        onRevertToShared: () => {
          W.cancel();
        },
        onResetToAuto: () => void W.resetToAuto(),
        primaryAction: {
          label: "Room",
          icon: ys,
          onPress: () => G(!0)
        },
        extraActions: Ie.length > 0 ? /* @__PURE__ */ s.jsxs(Z, { children: [
          /* @__PURE__ */ s.jsxs(z, { size: "sm", variant: "ghost", className: "h-7 gap-1 text-xs", children: [
            /* @__PURE__ */ s.jsx(T, { icon: Yi, size: 13 }),
            "Copy layout to…"
          ] }),
          /* @__PURE__ */ s.jsx(Z.Popover, { placement: "top start", className: "max-h-[50dvh] min-w-48 overflow-y-auto", children: /* @__PURE__ */ s.jsx(Z.Menu, { "aria-label": "Copy room layout pattern to another room", onAction: ($) => void Fe(String($)), children: Ie.map(($) => /* @__PURE__ */ s.jsx(Z.Item, { id: $.areaId, textValue: $.name, children: /* @__PURE__ */ s.jsx(he, { children: $.name }) }, $.areaId)) }) })
        ] }) : void 0
      }
    ) : null,
    /* @__PURE__ */ s.jsx(Bu, { areaId: e, isOpen: E, onOpenChange: G }),
    /* @__PURE__ */ s.jsx(
      Fu,
      {
        areaId: e,
        areaName: rt.name,
        isOpen: ee,
        onOpenChange: ae,
        autoTileEntityIds: K
      }
    ),
    /* @__PURE__ */ s.jsx(
      qu,
      {
        entityId: Ct,
        isOpen: !!Ct,
        onOpenChange: ($) => {
          $ || te(null);
        }
      }
    ),
    /* @__PURE__ */ s.jsx(
      zu,
      {
        isOpen: !!le,
        onOpenChange: ($) => !$ && P(null),
        page: "rooms",
        targetLabel: (le == null ? void 0 : le.label) ?? "",
        rules: (le == null ? void 0 : le.scope) === "section" ? ((Jt = W.layout.sectionRules) == null ? void 0 : Jt[le.id]) ?? [] : (le == null ? void 0 : le.scope) === "card" ? ((Qt = W.layout.cardRules) == null ? void 0 : Qt[le.id]) ?? [] : [],
        onSave: ($) => {
          le && (le.scope === "section" ? W.update((U) => ({ ...U, sectionRules: Ks(U.sectionRules, le.id, $) })) : W.update((U) => ({ ...U, cardRules: Ks(U.cardRules, le.id, $) })));
        }
      }
    ),
    /* @__PURE__ */ s.jsx(_e.Backdrop, { isOpen: !!B, onOpenChange: ($) => !$ && ie(null), children: /* @__PURE__ */ s.jsx(_e.Container, { size: "sm", children: /* @__PURE__ */ s.jsxs(_e.Dialog, { "aria-label": (B == null ? void 0 : B.mode) === "rename" ? "Rename section" : "New section", className: "pro", "data-page": "rooms", children: [
      /* @__PURE__ */ s.jsx(_e.CloseTrigger, {}),
      /* @__PURE__ */ s.jsx(_e.Header, { children: /* @__PURE__ */ s.jsx(_e.Heading, { children: (B == null ? void 0 : B.mode) === "rename" ? "Rename section" : "New section" }) }),
      /* @__PURE__ */ s.jsxs(_e.Body, { className: "flex flex-col gap-3 pb-4", children: [
        /* @__PURE__ */ s.jsx(xt, { "aria-label": "Section title", value: oe, onChange: ke, autoFocus: !0, children: /* @__PURE__ */ s.jsx($e, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ s.jsx(
          $e.Input,
          {
            placeholder: "e.g. Desk, Bedside, Entertainment…",
            onKeyDown: ($) => {
              $.key === "Enter" && Zt();
            }
          }
        ) }) }),
        /* @__PURE__ */ s.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "ghost", onPress: () => ie(null), children: "Cancel" }),
          /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "primary", isDisabled: !oe.trim(), onPress: Zt, children: (B == null ? void 0 : B.mode) === "rename" ? "Save name" : "Create" })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ s.jsx(_e.Backdrop, { isOpen: !!F, onOpenChange: ($) => !$ && v(null), children: /* @__PURE__ */ s.jsx(_e.Container, { size: "sm", children: /* @__PURE__ */ s.jsxs(_e.Dialog, { "aria-label": "Confirm action", className: "pro", "data-page": "rooms", children: [
      /* @__PURE__ */ s.jsx(_e.CloseTrigger, {}),
      /* @__PURE__ */ s.jsx(_e.Header, { children: /* @__PURE__ */ s.jsx(_e.Heading, { children: "Confirm action" }) }),
      /* @__PURE__ */ s.jsxs(_e.Body, { className: "flex flex-col gap-4 pb-4", children: [
        /* @__PURE__ */ s.jsxs("p", { className: "text-sm text-muted", children: [
          "Proceed with action on ",
          /* @__PURE__ */ s.jsx("span", { className: "font-semibold text-foreground", children: F == null ? void 0 : F.name }),
          "?"
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ s.jsx(z, { size: "sm", variant: "ghost", onPress: () => v(null), children: "Cancel" }),
          /* @__PURE__ */ s.jsx(
            z,
            {
              size: "sm",
              variant: "primary",
              onPress: () => {
                if (!F) return;
                const $ = V.get(F.key);
                $ && ye({ key: F.key, model: ge(F.key), targets: $.targets }, F.action), v(null);
              },
              children: "Confirm"
            }
          )
        ] })
      ] })
    ] }) }) })
  ] });
}
function Ju({ cars: e, chosen: t }) {
  const { updateConfig: n, uploadVehicleAsset: i } = it(), [r, a] = u.useState(null), [l, o] = u.useState({});
  if (!e.length) return null;
  const c = (d, m) => n((h) => ({ ...h, preferences: wl(h.preferences, d, m) }));
  return /* @__PURE__ */ s.jsx("section", { "aria-label": "Car pictures", className: "flex flex-col gap-3 rounded-2xl bg-[color-mix(in_srgb,currentColor_4%,transparent)] p-3", children: e.map((d) => {
    const m = ir(d.entityId), h = t[m], g = async (f) => {
      a(m), o((b) => ({ ...b, [m]: "" }));
      try {
        const b = await i(f, `car_${m}`.slice(0, 30));
        await c(m, b);
      } catch {
        o((b) => ({ ...b, [m]: "Could not upload the picture. PNG, JPEG or WebP up to 5 MB; uploading needs an admin." }));
      } finally {
        a(null);
      }
    };
    return /* @__PURE__ */ s.jsx(
      Nl,
      {
        label: `${d.model.name} picture`,
        source: h === Yn ? "none" : h ? "upload" : "entity",
        onSource: (f) => void c(m, f === "none" ? Yn : null),
        onUpload: (f) => void g(f),
        busy: r === m,
        error: l[m]
      },
      d.key
    );
  }) });
}
const Qu = { kind: "switch", entityId: "", name: "", available: !1, isOn: !1 };
export {
  a1 as default
};
