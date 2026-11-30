import { bS as Ct, r as f, bX as fi, ba as lt, b$ as Y, es as pi, et as ws, bc as hi, eu as xi, bU as at, c5 as Nt, c4 as gi, b_ as kt, c0 as $t, b9 as Ve, dB as yi, bV as bi, bW as vi, ev as ji, ew as wi, ex as _i, bZ as Ci, c1 as _s, ca as Ni, ey as ki, ez as $i, c2 as Si, c3 as Ai, $ as Ri, eA as Pi, eB as Ii, b2 as Ei, b8 as Cs, eC as zi, eD as Oi, eE as Ti, dC as Li, eF as Mi, dG as Di, eG as Hi, c7 as Qe, j as e, eH as Ui, c9 as St, eI as Vi, eJ as Wi, eK as Bi, c8 as Fi, b0 as Ns, aZ as Gi, aa as T, a as L, G as ks, bD as $s, am as qi, d$ as Ki, ai as At, eL as Gt, eM as Zi, eN as qt, eO as Kt, eP as Ji, eQ as Yi, eR as Qi, ef as Ze, c as ne, eS as pt, d9 as Z, cd as Je, eT as Zt, ce as $e, eU as Xi, eV as en, eW as ht, eX as tn, eY as sn, eZ as nn, dd as Ie, I as an, di as on, at as rn, au as ln, e7 as cn, e_ as dn, cS as un, aK as mn, Q as fn, e$ as Ss, cr as As, aL as Rs, f0 as pn, f1 as Ps, f2 as Ue, f3 as hn, f4 as xn, f5 as Jt, f6 as Yt, f7 as Qt, cw as Ye, a8 as ke, H as Is, f8 as tt, de as xt, f9 as Xt, fa as gn, e9 as yn, F as bn, aJ as vn, cs as jn, fb as Rt, bd as Ae, b as pe, fc as Ee, fd as wn, bs as _n, fe as Es, d as Cn, cc as es, ah as Fe, ff as ts, ei as ct, fg as Nn, fh as ss, fi as is, az as kn, fj as $n, ad as Sn, fk as An, v as ot, ee as Rn, fl as ut, fm as ns, fn as Pn, dm as st, fo as as, dp as ye, ak as In, fp as En, fq as zn } from "./cards-Bp1C300k.js";
import { r as On, f as Tn, g as zs, N as os, w as Ln } from "./sampleVehicles-De3FMb1C.js";
import { C as Mn } from "./chosenTiles-BW-UPkA3.js";
import { M as Dn, L as ge, P as rt, R as qe } from "./RoomGrid-DCZKgCua.js";
import { E as Os } from "./EyeIcon-yIexdAeB.js";
import { D as Ts } from "./Delete02Icon-CdrNWcOz.js";
import { M as Ls } from "./MusicNote01Icon-CLAJ8qEi.js";
import { W as Hn, H as Un } from "./WalkingIcon-9Vi2fxhk.js";
import { R as Ms } from "./Robot01Icon-CoJRM1B3.js";
import { P as Vn } from "./PinIcon-CihPhBp_.js";
import { L as Wn, R as Bn } from "./Router01Icon-Dl5zqUc1.js";
import { C as Fn } from "./ComputerIcon-Dxio777Y.js";
import { S as Gn } from "./SmartPhone01Icon-CQfWmkLz.js";
import { S as ae } from "./index-CtxZV8Cf.js";
import { C as qn } from "./CpuIcon-4_8a6xVT.js";
import { u as rs } from "./use-css-variable-BfnM1bOp.js";
import { a as Kn } from "./pageHeaderContext-CJHIUDUT.js";
import { L as Zn } from "./Layers01Icon-CpQf5s7M.js";
const Jn = Ct({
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
}), Yn = Ct({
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
}), Qn = Ct({
  slots: {
    base: "tooltip",
    trigger: "tooltip__trigger"
  }
}), Ds = /* @__PURE__ */ f.forwardRef(function(s, i) {
  let { onSelect: n, acceptedFileTypes: a, allowsMultiple: l, defaultCamera: o, children: r, acceptDirectory: u, ...c } = s, v = fi(i), I = lt(c, {
    global: !0
  });
  return /* @__PURE__ */ Y.createElement(Y.Fragment, null, /* @__PURE__ */ Y.createElement(pi, {
    onPress: () => {
      var S, m;
      (S = v.current) != null && S.value && (v.current.value = ""), (m = v.current) == null || m.click();
    }
  }, r), /* @__PURE__ */ Y.createElement(ws, {
    ...I,
    className: "",
    type: "file",
    ref: v,
    onClick: (S) => S.stopPropagation(),
    style: {
      display: "none"
    },
    accept: a == null ? void 0 : a.toString(),
    onChange: (S) => n == null ? void 0 : n(hi(S).files),
    capture: o,
    multiple: l,
    // @ts-expect-error
    webkitdirectory: u ? "" : void 0
  }));
}), Xn = 1500, ls = 500;
let Re = {}, ea = 0, De = !1, Ne = null, Pe = null;
function Hs(t = {}) {
  let { delay: s = Xn, closeDelay: i = ls } = t, { isOpen: n, open: a, close: l } = xi(t), [o, r] = f.useState(!1), u = f.useMemo(() => `${++ea}`, []), c = f.useRef(null), v = f.useRef(l), I = () => {
    Re[u] = $;
  }, S = () => {
    for (let O in Re) O !== u && (Re[O](!0, !0), delete Re[O]);
  }, m = (O) => {
    c.current && clearTimeout(c.current), c.current = null, S(), I(), r(!!O), De = !0, a(), Ne && (clearTimeout(Ne), Ne = null), Pe && (clearTimeout(Pe), Pe = null);
  }, $ = (O, y) => {
    r(!!y), O || i <= 0 ? (c.current && clearTimeout(c.current), c.current = null, v.current()) : c.current || (c.current = setTimeout(() => {
      c.current = null, v.current();
    }, i)), Ne && (clearTimeout(Ne), Ne = null), De && (Pe && clearTimeout(Pe), Pe = setTimeout(() => {
      delete Re[u], Pe = null, De = !1;
    }, Math.max(ls, i)));
  }, D = () => {
    S(), I(), !n && !De ? (Ne && clearTimeout(Ne), Ne = setTimeout(() => {
      Ne = null, De = !0, m(!1);
    }, s)) : n || m(!0);
  };
  return f.useEffect(() => {
    v.current = l;
  }, [
    l
  ]), f.useEffect(() => () => {
    c.current && clearTimeout(c.current), Re[u] && delete Re[u];
  }, [
    u
  ]), {
    isOpen: n,
    shouldSkipAnimation: o,
    open: (O) => {
      !O && s > 0 && !c.current ? D() : m(De);
    },
    close: $
  };
}
const Us = /* @__PURE__ */ f.createContext({});
let ta = (t) => {
  let { onHoverStart: s, onHoverChange: i, onHoverEnd: n, ...a } = t;
  return a;
};
const sa = /* @__PURE__ */ f.forwardRef(function(s, i) {
  [s, i] = at(s, i, Us);
  let { hoverProps: n, isHovered: a } = Nt(s), { isFocused: l, isFocusVisible: o, focusProps: r } = gi({
    isTextInput: !0,
    autoFocus: s.autoFocus
  }), u = !!s["aria-invalid"] && s["aria-invalid"] !== "false", c = kt({
    ...s,
    values: {
      isHovered: a,
      isFocused: l,
      isFocusVisible: o,
      isDisabled: s.disabled || !1,
      isInvalid: u
    },
    defaultClassName: "react-aria-TextArea"
  });
  return /* @__PURE__ */ Y.createElement($t.textarea, {
    ...Ve(ta(s), r, n),
    ...c,
    ref: i,
    "data-focused": l || void 0,
    "data-disabled": s.disabled || void 0,
    "data-hovered": a || void 0,
    "data-focus-visible": o || void 0,
    "data-invalid": u || void 0
  });
}), ia = /* @__PURE__ */ f.createContext(null), na = /* @__PURE__ */ yi(function(s, i) {
  [s, i] = at(s, i, ia);
  let { validationBehavior: n } = bi(vi) || {}, a = s.validationBehavior ?? n ?? "native", l = f.useRef(null);
  [s, l] = at(s, l, ji);
  let [o, r] = wi(!s["aria-label"] && !s["aria-labelledby"]), [u, c] = f.useState("input"), { labelProps: v, inputProps: I, descriptionProps: S, errorMessageProps: m, ...$ } = _i({
    ...Ci(s),
    inputElementType: u,
    label: r,
    validationBehavior: a
  }, l), D = f.useCallback((P) => {
    l.current = P, P && c(P instanceof HTMLTextAreaElement ? "textarea" : "input");
  }, [
    l
  ]), O = kt({
    ...s,
    values: {
      isDisabled: s.isDisabled || !1,
      isInvalid: $.isInvalid,
      isReadOnly: s.isReadOnly || !1,
      isRequired: s.isRequired || !1
    },
    defaultClassName: "react-aria-TextField"
  }), y = lt(s, {
    global: !0
  });
  return delete y.id, /* @__PURE__ */ Y.createElement($t.div, {
    ...y,
    ...O,
    ref: i,
    slot: s.slot || void 0,
    "data-disabled": s.isDisabled || void 0,
    "data-invalid": $.isInvalid || void 0,
    "data-readonly": s.isReadOnly || void 0,
    "data-required": s.isRequired || void 0
  }, /* @__PURE__ */ Y.createElement(_s, {
    values: [
      [
        Ni,
        {
          ...v,
          ref: o
        }
      ],
      [
        ki,
        {
          ...I,
          ref: D
        }
      ],
      [
        Us,
        {
          ...I,
          ref: D
        }
      ],
      [
        $i,
        {
          role: "presentation",
          isInvalid: $.isInvalid,
          isDisabled: s.isDisabled || !1
        }
      ],
      [
        Si,
        {
          slots: {
            description: S,
            errorMessage: m
          }
        }
      ],
      [
        Ai,
        $
      ]
    ]
  }, O.children));
}), gt = /* @__PURE__ */ Y.createContext(null);
function aa(t) {
  let { children: s } = t, i = f.useContext(gt), [n, a] = f.useState(0), l = f.useMemo(() => ({
    parent: i,
    modalCount: n,
    addModal() {
      a((o) => o + 1), i && i.addModal();
    },
    removeModal() {
      a((o) => o - 1), i && i.removeModal();
    }
  }), [
    i,
    n
  ]);
  return /* @__PURE__ */ Y.createElement(gt.Provider, {
    value: l
  }, s);
}
function oa() {
  let t = f.useContext(gt);
  return {
    modalProviderProps: {
      "aria-hidden": t && t.modalCount > 0 ? !0 : void 0
    }
  };
}
function ra(t) {
  let { modalProviderProps: s } = oa();
  return /* @__PURE__ */ Y.createElement("div", {
    "data-overlay-container": !0,
    ...t,
    ...s
  });
}
function la(t) {
  return /* @__PURE__ */ Y.createElement(aa, null, /* @__PURE__ */ Y.createElement(ra, t));
}
function ca(t) {
  let s = Ri(), { portalContainer: i = s ? null : document.body, ...n } = t, { getContainer: a } = Pi();
  if (!t.portalContainer && a && (i = a()), Y.useEffect(() => {
    if (i != null && i.closest("[data-overlay-container]")) throw new Error("An OverlayContainer must not be inside another container. Please change the portalContainer prop.");
  }, [
    i
  ]), !i) return null;
  let l = /* @__PURE__ */ Y.createElement(la, n);
  return /* @__PURE__ */ Ii.createPortal(l, i);
}
function da(t, s) {
  let i = lt(t, {
    labelable: !0
  }), { hoverProps: n } = Nt({
    onHoverStart: () => s == null ? void 0 : s.open(!0),
    onHoverEnd: () => s == null ? void 0 : s.close()
  });
  return {
    tooltipProps: Ve(i, n, {
      role: "tooltip"
    })
  };
}
function ua(t, s, i) {
  let { isDisabled: n, trigger: a, shouldCloseOnPress: l = !0 } = t, o = Ei(), r = f.useRef(!1), u = f.useRef(!1), c = () => {
    (r.current || u.current) && s.open(u.current);
  }, v = (P) => {
    !r.current && !u.current && s.close(P);
  };
  f.useEffect(() => {
    let P = (E) => {
      i && i.current && E.key === "Escape" && (E.stopPropagation(), s.close(!0));
    };
    if (s.isOpen)
      return document.addEventListener("keydown", P, !0), () => {
        document.removeEventListener("keydown", P, !0);
      };
  }, [
    i,
    s
  ]);
  let I = () => {
    a !== "focus" && (zi() === "pointer" ? r.current = !0 : r.current = !1, c());
  }, S = () => {
    a !== "focus" && (u.current = !1, r.current = !1, v());
  }, m = () => {
    l && (u.current = !1, r.current = !1, v(!0));
  }, $ = () => {
    Oi() && (u.current = !0, c());
  }, D = () => {
    u.current = !1, r.current = !1, v(!0);
  }, { hoverProps: O } = Nt({
    isDisabled: n,
    onHoverStart: I,
    onHoverEnd: S
  }), { focusableProps: y } = Cs({
    isDisabled: n,
    onFocus: $,
    onBlur: D
  }, i);
  return {
    triggerProps: {
      "aria-describedby": s.isOpen ? o : void 0,
      // oxlint-disable-next-line react/react-compiler
      ...Ve(y, O, {
        onPointerDown: m,
        onKeyDown: m
      }),
      tabIndex: void 0
    },
    tooltipProps: {
      id: o
    }
  };
}
const We = /* @__PURE__ */ f.createContext(null), Vs = /* @__PURE__ */ f.createContext(null);
function ma(t) {
  let s = Hs(t), i = f.useRef(null), { triggerProps: n, tooltipProps: a } = ua(t, s, i);
  return /* @__PURE__ */ Y.createElement(_s, {
    values: [
      [
        We,
        s
      ],
      [
        Vs,
        {
          ...a,
          triggerRef: i
        }
      ]
    ]
  }, /* @__PURE__ */ Y.createElement(Ti, {
    ...n,
    ref: i
  }, t.children));
}
const fa = /* @__PURE__ */ f.forwardRef(function({ UNSTABLE_portalContainer: s, ...i }, n) {
  [i, n] = at(i, n, Vs);
  let a = f.useContext(We), l = Hs(i), o = i.isOpen != null || i.defaultOpen != null || !a ? l : a, r = Li(n, o.isOpen), u = i.isExiting || !o.shouldSkipAnimation && r || !1;
  return !o.isOpen && !u ? null : /* @__PURE__ */ Y.createElement(ca, {
    portalContainer: s
  }, /* @__PURE__ */ Y.createElement(pa, {
    ...i,
    tooltipRef: n,
    isExiting: u
  }));
});
function pa(t) {
  let s = f.useContext(We), i = f.useRef(null), { overlayProps: n, arrowProps: a, placement: l, triggerAnchorPoint: o } = Mi({
    placement: t.placement || "top",
    targetRef: t.triggerRef,
    overlayRef: t.tooltipRef,
    arrowRef: i,
    offset: t.offset,
    crossOffset: t.crossOffset,
    isOpen: s.isOpen,
    arrowBoundaryOffset: t.arrowBoundaryOffset,
    shouldFlip: t.shouldFlip,
    containerPadding: t.containerPadding,
    onClose: () => s.close(!0)
  }), r = Di(t.tooltipRef, !!l), u = t.isEntering || !s.shouldSkipAnimation && r || !1, c = kt({
    ...t,
    defaultClassName: "react-aria-Tooltip",
    values: {
      placement: l,
      isEntering: u,
      isExiting: t.isExiting,
      state: s
    }
  });
  t = Ve(t, n);
  let { tooltipProps: v } = da(t, s), I = lt(t, {
    global: !0
  });
  return /* @__PURE__ */ Y.createElement($t.div, {
    ...Ve(I, c, v),
    ref: t.tooltipRef,
    style: {
      ...n.style,
      "--trigger-anchor-point": o ? `${o.x}px ${o.y}px` : void 0,
      ...c.style
    },
    "data-placement": l ?? void 0,
    "data-entering": u || void 0,
    "data-exiting": t.isExiting || void 0
  }, /* @__PURE__ */ Y.createElement(Hi.Provider, {
    value: {
      ...a,
      placement: l,
      ref: i
    }
  }, c.children));
}
const Ws = /* @__PURE__ */ f.createContext({}), yt = ({
  children: t,
  className: s,
  fullWidth: i,
  variant: n,
  ...a
}) => {
  const l = Y.useMemo(() => Yn({
    fullWidth: i
  }), [i]), o = Y.useMemo(() => ({
    variant: n
  }), [n]), r = Qe(s, l);
  return /* @__PURE__ */ e.jsx(Ws, {
    value: o,
    children: /* @__PURE__ */ e.jsx(na, {
      "data-slot": "textfield",
      ...a,
      className: r,
      children: t
    })
  });
};
yt.displayName = "HeroUI.TextField";
const Xe = /* @__PURE__ */ f.createContext({}), bt = ({
  children: t,
  className: s,
  fullWidth: i,
  onClick: n,
  variant: a,
  ...l
}) => {
  const o = f.use(Ws), r = a ?? (o == null ? void 0 : o.variant), u = Y.useRef(null), c = Y.useMemo(() => Jn({
    fullWidth: i,
    variant: r
  }), [i, r]), v = (S) => {
    var D;
    const m = S.target, $ = (D = u.current) == null ? void 0 : D.querySelector("input");
    $ && m !== $ && !$.contains(m) && $.focus(), n == null || n(S);
  }, I = Y.useMemo(() => ({
    slots: c
  }), [c]);
  return /* @__PURE__ */ e.jsx(Xe, {
    value: I,
    children: /* @__PURE__ */ e.jsx(Ui, {
      ...l,
      ref: u,
      className: Qe(s, c == null ? void 0 : c.base()),
      "data-slot": "input-group",
      onClick: v,
      children: t
    })
  });
};
bt.displayName = "HeroUI.InputGroup";
const Bs = ({
  className: t,
  ...s
}) => {
  const {
    slots: i
  } = f.use(Xe);
  return /* @__PURE__ */ e.jsx(ws, {
    className: Qe(t, i == null ? void 0 : i.input()),
    "data-slot": "input-group-input",
    ...s
  });
};
Bs.displayName = "HeroUI.InputGroup.Input";
const Fs = ({
  children: t,
  className: s,
  ...i
}) => {
  const {
    slots: n
  } = f.use(Xe);
  return /* @__PURE__ */ e.jsx("div", {
    className: St(n == null ? void 0 : n.prefix, s),
    "data-slot": "input-group-prefix",
    ...i,
    children: t
  });
};
Fs.displayName = "HeroUI.InputGroup.Prefix";
const Gs = ({
  className: t,
  ...s
}) => {
  const {
    slots: i
  } = f.use(Xe);
  return /* @__PURE__ */ e.jsx(sa, {
    className: Qe(t, i == null ? void 0 : i.input()),
    "data-slot": "input-group-textarea",
    ...s
  });
};
Gs.displayName = "HeroUI.InputGroup.TextArea";
const qs = ({
  children: t,
  className: s,
  ...i
}) => {
  const {
    slots: n
  } = f.use(Xe);
  return /* @__PURE__ */ e.jsx("div", {
    className: St(n == null ? void 0 : n.suffix, s),
    "data-slot": "input-group-suffix",
    ...i,
    children: t
  });
};
qs.displayName = "HeroUI.InputGroup.Suffix";
const je = Object.assign(bt, {
  Root: bt,
  Input: Bs,
  TextArea: Gs,
  Prefix: Fs,
  Suffix: qs
}), Be = Object.assign(yt, {
  Root: yt
}), cs = (t) => {
  if (!t) return;
  const s = t.trim(), i = parseFloat(s);
  if (!Number.isNaN(i))
    return s.endsWith("ms") ? i : s.endsWith("s") ? i * 1e3 : i;
}, Pt = /* @__PURE__ */ f.createContext({}), ha = ({
  children: t,
  shouldSkipAnimation: s
}) => {
  const i = f.use(We);
  return !i || s ? t : /* @__PURE__ */ e.jsx(We, {
    value: {
      ...i,
      shouldSkipAnimation: !1
    },
    children: t
  });
}, vt = ({
  children: t,
  closeDelay: s,
  delay: i,
  shouldSkipAnimation: n = !1,
  ...a
}) => {
  const l = Y.useMemo(() => Qn(), []), o = rs("--tooltip-delay"), r = rs("--tooltip-close-delay"), u = i ?? cs(o), c = s ?? cs(r), v = Y.useMemo(() => ({
    slots: l
  }), [l]);
  return /* @__PURE__ */ e.jsx(Pt, {
    value: v,
    children: /* @__PURE__ */ e.jsx(ma, {
      closeDelay: c,
      "data-slot": "tooltip-root",
      delay: u,
      ...a,
      children: /* @__PURE__ */ e.jsx(ha, {
        shouldSkipAnimation: n,
        children: t
      })
    })
  });
};
vt.displayName = "HeroUI.Tooltip";
const Ks = ({
  children: t,
  className: s,
  defaultOpen: i,
  isExiting: n,
  isOpen: a,
  offset: l,
  ref: o,
  showArrow: r = !1,
  ...u
}) => {
  const {
    slots: c
  } = f.use(Pt), v = l || (r ? 7 : 3), I = f.use(We), {
    isExiting: S,
    ref: m
  } = Wi(Bi(a, i, I), {
    enabled: !(I != null && I.shouldSkipAnimation),
    ref: o
  });
  return /* @__PURE__ */ e.jsx(fa, {
    ...u,
    ref: m,
    className: Qe(s, c == null ? void 0 : c.base()),
    defaultOpen: i,
    isExiting: S || n,
    isOpen: a,
    offset: v,
    children: t
  });
};
Ks.displayName = "HeroUI.Tooltip.Content";
const Zs = ({
  children: t,
  className: s,
  ...i
}) => {
  const n = /* @__PURE__ */ e.jsx("svg", {
    "data-slot": "overlay-arrow",
    fill: "none",
    height: "12",
    viewBox: "0 0 12 12",
    width: "12",
    xmlns: "http://www.w3.org/2000/svg",
    children: /* @__PURE__ */ e.jsx("path", {
      d: "M0 0C5.48483 8 6.5 8 12 0Z"
    })
  }), a = /* @__PURE__ */ Y.isValidElement(t) ? /* @__PURE__ */ Y.cloneElement(t, {
    "data-slot": "overlay-arrow"
  }) : n;
  return /* @__PURE__ */ e.jsx(Vi, {
    "data-slot": "tooltip-arrow",
    ...i,
    className: s,
    children: a
  });
};
Zs.displayName = "HeroUI.Tooltip.Arrow";
const Js = ({
  children: t,
  className: s,
  ...i
}) => {
  const {
    slots: n
  } = f.use(Pt), a = f.useRef(null), {
    focusableProps: l
  } = Cs({}, a);
  return /* @__PURE__ */ e.jsx(Fi.div, {
    ref: a,
    className: St(n == null ? void 0 : n.trigger, s),
    "data-slot": "tooltip-trigger",
    role: "button",
    ...Ve(l, i),
    children: t
  });
};
Js.displayName = "HeroUI.Tooltip.Trigger";
const ds = Object.assign(vt, {
  Root: vt,
  Trigger: Js,
  Content: Ks,
  Arrow: Zs
}), xa = [
  ["path", { d: "M11 6H15.5C17.9853 6 20 8.01472 20 10.5C20 12.9853 17.9853 15 15.5 15H4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6.99998 12C6.99998 12 4.00001 14.2095 4 15C3.99999 15.7906 7 18 7 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], ga = [
  ["path", { d: "M13 6H8.5C6.01472 6 4 8.01472 4 10.5C4 12.9853 6.01472 15 8.5 15H20", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17 12C17 12 20 14.2095 20 15C20 15.7906 17 18 17 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Ys = [
  ["path", { d: "M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], ya = [
  ["path", { d: "M20.6887 3.93395L20.0661 3.31132C19.651 2.89623 18.978 2.89623 18.5629 3.31131L15.2141 6.66008C14.769 7.10522 14.4656 7.67217 14.3421 8.28947L14 10L15.7105 9.65789C16.3278 9.53443 16.8948 9.23101 17.3399 8.78587L20.6887 5.43711C21.1038 5.02202 21.1038 4.34903 20.6887 3.93395Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13.6903 19.4567C13.5 18.9973 13.5 18.4149 13.5 17.25C13.5 16.0851 13.5 15.5027 13.6903 15.0433C13.944 14.4307 14.4307 13.944 15.0433 13.6903C15.5027 13.5 16.0851 13.5 17.25 13.5C18.4149 13.5 18.9973 13.5 19.4567 13.6903C20.0693 13.944 20.556 14.4307 20.8097 15.0433C21 15.5027 21 16.0851 21 17.25C21 18.4149 21 18.9973 20.8097 19.4567C20.556 20.0693 20.0693 20.556 19.4567 20.8097C18.9973 21 18.4149 21 17.25 21C16.0851 21 15.5027 21 15.0433 20.8097C14.4307 20.556 13.944 20.0693 13.6903 19.4567Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3.1903 19.4567C3 18.9973 3 18.4149 3 17.25C3 16.0851 3 15.5027 3.1903 15.0433C3.44404 14.4307 3.93072 13.944 4.54329 13.6903C5.00272 13.5 5.58515 13.5 6.75 13.5C7.91485 13.5 8.49728 13.5 8.95671 13.6903C9.56928 13.944 10.056 14.4307 10.3097 15.0433C10.5 15.5027 10.5 16.0851 10.5 17.25C10.5 18.4149 10.5 18.9973 10.3097 19.4567C10.056 20.0693 9.56928 20.556 8.95671 20.8097C8.49728 21 7.91485 21 6.75 21C5.58515 21 5.00272 21 4.54329 20.8097C3.93072 20.556 3.44404 20.0693 3.1903 19.4567Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.1903 8.95671C3 8.49728 3 7.91485 3 6.75C3 5.58515 3 5.00272 3.1903 4.54329C3.44404 3.93072 3.93072 3.44404 4.54329 3.1903C5.00272 3 5.58515 3 6.75 3C7.91485 3 8.49728 3 8.95671 3.1903C9.56928 3.44404 10.056 3.93072 10.3097 4.54329C10.5 5.00272 10.5 5.58515 10.5 6.75C10.5 7.91485 10.5 8.49728 10.3097 8.95671C10.056 9.56928 9.56928 10.056 8.95671 10.3097C8.49728 10.5 7.91485 10.5 6.75 10.5C5.58515 10.5 5.00272 10.5 4.54329 10.3097C3.93072 10.056 3.44404 9.56928 3.1903 8.95671Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], Qs = [
  ["path", { d: "M3 16L7.46967 11.5303C7.80923 11.1908 8.26978 11 8.75 11C9.23022 11 9.69077 11.1908 10.0303 11.5303L14 15.5M15.5 17L14 15.5M21 16L18.5303 13.5303C18.1908 13.1908 17.7302 13 17.25 13C16.7698 13 16.3092 13.1908 15.9697 13.5303L14 15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 2.5C7.77027 2.5 5.6554 2.5 4.25276 3.69797C4.05358 3.86808 3.86808 4.05358 3.69797 4.25276C2.5 5.6554 2.5 7.77027 2.5 12C2.5 16.2297 2.5 18.3446 3.69797 19.7472C3.86808 19.9464 4.05358 20.1319 4.25276 20.302C5.6554 21.5 7.77027 21.5 12 21.5C16.2297 21.5 18.3446 21.5 19.7472 20.302C19.9464 20.1319 20.1319 19.9464 20.302 19.7472C21.5 18.3446 21.5 16.2297 21.5 12", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M15.5 5.5C16.0898 4.89316 17.6597 2.5 18.5 2.5C19.3403 2.5 20.9102 4.89316 21.5 5.5M18.5 3V9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], ba = [
  ["path", { d: "M15.5 18C15.5 19.933 13.933 21.5 12 21.5C10.067 21.5 8.5 19.933 8.5 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19.2311 18H4.76887C3.79195 18 3 17.208 3 16.2311C3 15.762 3.18636 15.3121 3.51809 14.9803L4.12132 14.3771C4.68393 13.8145 5 13.0514 5 12.2558V9.5C5 5.63401 8.13401 2.5 12 2.5C15.866 2.5 19 5.634 19 9.5V12.2558C19 13.0514 19.3161 13.8145 19.8787 14.3771L20.4819 14.9803C20.8136 15.3121 21 15.762 21 16.2311C21 17.208 20.208 18 19.2311 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], va = [
  ["path", { d: "M12.828 6.00096C12.9388 5.68791 12.999 5.35099 12.999 5C12.999 3.34315 11.6559 2 9.99904 2C8.34219 2 6.99904 3.34315 6.99904 5C6.99904 5.35099 7.05932 5.68791 7.17008 6.00096C4.88532 6.0093 3.66601 6.09039 2.87772 6.87868C2.08951 7.66689 2.00836 8.88603 2 11.1704C2.31251 11.06 2.64876 11 2.99904 11C4.6559 11 5.99904 12.3431 5.99904 14C5.99904 15.6569 4.6559 17 2.99904 17C2.64876 17 2.31251 16.94 2 16.8296C2.00836 19.114 2.08951 20.3331 2.87772 21.1213C3.66593 21.9095 4.88508 21.9907 7.16941 21.999C7.05908 21.6865 6.99904 21.3503 6.99904 21C6.99904 19.3431 8.34219 18 9.99904 18C11.6559 18 12.999 19.3431 12.999 21C12.999 21.3503 12.939 21.6865 12.8287 21.999C15.113 21.9907 16.3322 21.9095 17.1204 21.1213C17.9086 20.333 17.9897 19.1137 17.9981 16.829C18.3111 16.9397 18.648 17 18.999 17C20.6559 17 21.999 15.6569 21.999 14C21.999 12.3431 20.6559 11 18.999 11C18.648 11 18.3111 11.0603 17.9981 11.171C17.9897 8.88627 17.9086 7.66697 17.1204 6.87868C16.3321 6.09039 15.1128 6.0093 12.828 6.00096Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Xs = [
  ["path", { d: "M20.0071 14.5662L19.3587 14.1731C18.7986 13.8508 18.3579 13.3564 18.102 12.7634L15.68 7.15102C15.5927 6.94865 15.4729 6.77988 15.328 6.64097C14.6876 6.02689 13.5808 6.28697 13.0432 6.99226C12.0506 8.29448 13.3839 9.52751 13.1022 10.6133L5.35908 6.26089C3.55799 5.28913 2.0024 7.87074 3.79277 9.06333L8.37607 11.6124C7.4934 12.765 5.25512 18.3551 8.12341 20.0599C8.28646 20.1568 8.4672 20.2213 8.64852 20.2773C8.76516 20.3134 8.88186 20.3496 8.99761 20.3857C9.8979 20.6667 11.6003 21.02 12.7668 20.9182C13.9811 20.8123 14.7421 21.4597 15.68 21.9995", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9.36184 4.96447C9.75873 5.36011 11.4854 5.24597 12.1223 5.16653M9.36184 4.96447C8.96494 4.56883 8.95358 2.63679 9.03328 2.0019M9.36184 4.96447C10.3829 3.19624 14.4425 0.375691 18.4708 3.19624C20.4175 4.55924 20.6922 5.4182 21 5.99362", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], It = [
  ["path", { d: "M3.95631 10.5829L3.03254 9.07084C2.74505 8.60024 2.7389 8.00978 3.01652 7.5333L3.63533 6.47124C3.90953 6.00064 4.41721 5.71571 4.96162 5.7269L6.69131 5.76245C6.92616 5.76728 7.15379 5.68727 7.34333 5.54846C7.79531 5.21745 8.28334 4.93276 8.80042 4.70139C9.01191 4.60675 9.19222 4.45165 9.30469 4.24903L10.1203 2.77965C10.3847 2.30328 10.8865 2.00781 11.4312 2.00781H12.6937C13.2384 2.00781 13.7403 2.30329 14.0047 2.77966L14.8202 4.24902C14.9327 4.45165 15.113 4.60675 15.3245 4.70139C15.8416 4.93274 16.3296 5.2174 16.7815 5.54838C16.9711 5.68718 17.1987 5.76718 17.4336 5.76235L19.1634 5.72676C19.7078 5.71557 20.2155 6.00049 20.4897 6.47111L21.1085 7.53314C21.3862 8.00963 21.38 8.60009 21.0925 9.07068L20.1687 10.5828C20.0481 10.7803 20.002 11.0134 20.0235 11.2439C20.0707 11.7486 20.0707 12.267 20.0235 12.7717C20.002 13.0022 20.0481 13.2353 20.1687 13.4329L21.0924 14.9448C21.3799 15.4154 21.3861 16.0058 21.1084 16.4823L20.4896 17.5444C20.2154 18.015 19.7077 18.2999 19.1633 18.2887L17.4338 18.2531C17.1989 18.2483 16.9713 18.3283 16.7817 18.4671C16.3297 18.7982 15.8416 19.0829 15.3245 19.3142C15.113 19.4089 14.9327 19.564 14.8202 19.7666L14.0047 21.236C13.7403 21.7123 13.2384 22.0078 12.6937 22.0078H11.4312C10.8866 22.0078 10.3847 21.7123 10.1203 21.236L9.30468 19.7665C9.19222 19.5639 9.01191 19.4088 8.80042 19.3142C8.28329 19.0828 7.79519 18.798 7.34316 18.467C7.15362 18.3282 6.92597 18.2482 6.69111 18.253L4.96175 18.2886C4.41733 18.2998 3.90963 18.0148 3.63543 17.5442L3.01663 16.4822C2.739 16.0057 2.74515 15.4152 3.03264 14.9446L3.95631 13.4327C4.07699 13.2351 4.12309 13.002 4.10154 12.7715C4.05437 12.267 4.05438 11.7486 4.10154 11.244C4.12308 11.0135 4.07699 10.7805 3.95631 10.5829Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "12.0625", cy: "12.0078", r: "3.5", stroke: "currentColor", strokeWidth: "1.5", key: "1" }]
], ja = [
  ["path", { d: "M14.5 2H9.5C6.67157 2 5.25736 2 4.37868 2.87868C3.5 3.75736 3.5 5.17157 3.5 8V16C3.5 18.8284 3.5 20.2426 4.37868 21.1213C5.25736 22 6.67157 22 9.5 22H14.5C17.3284 22 18.7426 22 19.6213 21.1213C20.5 20.2426 20.5 18.8284 20.5 16V8C20.5 5.17157 20.5 3.75736 19.6213 2.87868C18.7426 2 17.3284 2 14.5 2Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12.125 19H12M12.25 19C12.25 19.1381 12.1381 19.25 12 19.25C11.8619 19.25 11.75 19.1381 11.75 19C11.75 18.8619 11.8619 18.75 12 18.75C12.1381 18.75 12.25 18.8619 12.25 19Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
];
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Internal / external Home Assistant URL resolver (like the HA Companion app).
 *
 * When an internal URL is configured, the dashboard probes it: if Home Assistant answers there
 * (and identifies itself as the same instance) the device is on the home network and the internal
 * URL is used; otherwise the external URL is used. A browser cannot read the Wi-Fi SSID, so
 * reachability of the internal URL is the signal.
 */
const wa = "had_ha_url_route";
let _a = Ca();
function Ca() {
  try {
    if (typeof sessionStorage < "u" && sessionStorage.getItem(wa) === "internal")
      return "internal";
  } catch {
  }
  return "external";
}
function mt(t) {
  let s = (t || "").trim();
  return s ? (/^wss:\/\//i.test(s) ? s = "https://" + s.slice(6) : /^ws:\/\//i.test(s) ? s = "http://" + s.slice(5) : /^https?:\/\//i.test(s) || (s = "http://" + s), s.replace(/\/api\/websocket\/?$/i, "").replace(/\/+$/, "")) : "";
}
function Na(t) {
  return t.replace(/^https:\/\//i, "wss://").replace(/^http:\/\//i, "ws://") + "/api/websocket";
}
function ka(t) {
  const s = Ns(), i = mt(s == null ? void 0 : s.internalUrl);
  if (!i || _a !== "internal") return t;
  const n = mt(s == null ? void 0 : s.httpUrl);
  return n && mt(t) !== n ? t : /^wss?:\/\//i.test(t) ? Na(i) : i;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Canonical Asset URL Resolver Utility
 * Ensures custom vehicle PNG/JPEG/SVG assets, brand logos, and media files
 * resolve correctly across household devices, reverse proxies, and wall kiosks.
 */
function $a(t, s) {
  if (!t || typeof t != "string")
    return;
  const i = t.trim();
  if (!i)
    return;
  if (i.startsWith("data:") || i.startsWith("blob:"))
    return i;
  const n = (l) => l;
  if (i.startsWith("http://") || i.startsWith("https://"))
    return n(i);
  const a = i.startsWith("/") ? i : `/${i}`;
  if (a.startsWith("/local/")) {
    const l = Gi() || Ns(), o = (l == null ? void 0 : l.serverUrl) || (l == null ? void 0 : l.server_url) || (l == null ? void 0 : l.httpUrl);
    if (o) {
      const r = ka(o).replace(/\/+$/, "").replace(/\/api\/websocket\/?$/, "").replace(/^ws/, "http");
      return n(`${r}${a}`);
    }
  }
  return n(a);
}
function Sa({ label: t, source: s, onSource: i, onUpload: n, busy: a, error: l }) {
  const o = (r, u, c, v) => /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: s === r ? "primary" : "secondary", "aria-pressed": s === r, isDisabled: a, onPress: v, className: "gap-1.5 text-xs", children: [
    /* @__PURE__ */ e.jsx(L, { icon: c, size: 14 }),
    u
  ] });
  return /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": t, className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ e.jsx("span", { className: "text-xs font-medium text-muted", children: t }),
    /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
      o("entity", "From the car", ks, () => i("entity")),
      /* @__PURE__ */ e.jsx(Ds, { acceptedFileTypes: ["image/png", "image/jpeg", "image/webp"], onSelect: (r) => (r == null ? void 0 : r[0]) && n(r[0]), children: o("upload", a ? "Uploading…" : "Upload your own…", Qs, () => {
      }) }),
      o("none", "None", $s, () => i("none"))
    ] }),
    l ? /* @__PURE__ */ e.jsx("span", { className: "text-xs text-[hsl(4_82%_54%)]", children: l }) : null
  ] });
}
function Aa(t, s = {}) {
  const { call: i, setOptimistic: n } = qi(), a = f.useRef({ onLocal: t, opts: s });
  return a.current = { onLocal: t, opts: s }, f.useCallback(
    (l, o) => {
      const r = Ki(l.model, o, l.targets, a.current.opts);
      r.local && a.current.onLocal(l.key, r.local);
      for (const u of r.calls)
        u.optimistic && n(u.entityId, u.optimistic.state, u.optimistic.attributes), i(u.domain, u.service, u.data, u.entityId);
    },
    [i, n]
  );
}
const Ra = 20;
function us(t) {
  return { past: [], present: structuredClone(t), future: [] };
}
function Pa(t, s, i = Ra) {
  if (JSON.stringify(s) === JSON.stringify(t.present))
    return t;
  const n = [...t.past, structuredClone(t.present)];
  return n.length > i && n.splice(0, n.length - i), {
    past: n,
    present: structuredClone(s),
    future: []
  };
}
function Ia(t) {
  if (t.past.length === 0) return t;
  const s = t.past[t.past.length - 1];
  return {
    past: t.past.slice(0, -1),
    present: structuredClone(s),
    future: [structuredClone(t.present), ...t.future]
  };
}
function Ea(t) {
  if (t.future.length === 0) return t;
  const [s, ...i] = t.future;
  return {
    past: [...t.past, structuredClone(t.present)],
    present: structuredClone(s),
    future: i
  };
}
function za(t) {
  return !!(t && t.past.length > 0);
}
function Oa(t) {
  return !!(t && t.future.length > 0);
}
const Ta = (t) => t, ei = (t, s) => `had.pro.room.collapsed.${t}.${s}`;
function La(t, s) {
  try {
    const i = window.localStorage.getItem(ei(t, s));
    if (!i) return null;
    const n = JSON.parse(i);
    return Array.isArray(n) ? n : null;
  } catch {
    return null;
  }
}
function Ma(t, s, i) {
  try {
    window.localStorage.setItem(ei(t, s), JSON.stringify(i));
  } catch {
  }
}
function Da(t, s, i, n = Ta) {
  const { effectivePrefs: a, saveScopedPrefs: l } = At(), [o, r] = f.useState(0), u = f.useCallback(
    (b) => {
      var K;
      const M = ((K = a.roomModes) == null ? void 0 : K[t]) === "auto" ? null : Gt(a, t, b);
      return M ? Zi(M, s, b) : n(qt(s, b));
    },
    [a, t, s, n]
  ), c = f.useMemo(() => {
    var x;
    const b = (x = a.roomModes) == null ? void 0 : x[t];
    return b === "auto" || b === "custom" ? b : Gt(a, t, i) ? "custom" : "auto";
  }, [a, t, i]), v = f.useMemo(() => u(i), [u, i]), I = f.useMemo(() => {
    const b = La(t, i);
    return b ? { ...v, collapsed: b } : v;
  }, [v, t, i, o]), [S, m] = f.useState(null), $ = S !== null;
  f.useEffect(() => m(null), [t]), f.useEffect(() => {
    if (!$) return;
    const b = (x) => {
      x.key === "Escape" && !x.defaultPrevented && !document.querySelector('[role="dialog"]') && m(null);
    };
    return window.addEventListener("keydown", b), () => window.removeEventListener("keydown", b);
  }, [$]);
  const D = $ ? S[i] ?? null : null, O = D ? D.present : $ ? v : null, y = za(D), P = Oa(D), E = f.useMemo(() => S ? Object.entries(S).some(([b, x]) => x && Kt(x.present, u(b))) : !1, [S, u]), H = f.useCallback(() => {
    m({ [i]: us(v) });
  }, [i, v]), _ = f.useCallback(() => m(null), []), j = f.useCallback(
    (b) => {
      m((x) => {
        if (!x) return x;
        const M = x[i] ?? us(v), K = Pa(M, b(M.present));
        return K === M ? x : { ...x, [i]: K };
      });
    },
    [i, v]
  ), d = f.useCallback(() => {
    m((b) => {
      if (!b || !b[i]) return b;
      const x = Ia(b[i]);
      return x === b[i] ? b : { ...b, [i]: x };
    });
  }, [i]), C = f.useCallback(() => {
    m((b) => {
      if (!b || !b[i]) return b;
      const x = Ea(b[i]);
      return x === b[i] ? b : { ...b, [i]: x };
    });
  }, [i]), N = f.useCallback(
    (b) => {
      var M;
      const x = ((M = S == null ? void 0 : S[b]) == null ? void 0 : M.present) ?? u(b);
      j(() => Ji(x, s, i));
    },
    [S, u, j, s, i]
  ), A = f.useCallback(() => {
    if (!S) return;
    const b = {};
    for (const [x, M] of Object.entries(S)) {
      if (!M) continue;
      const K = x;
      if (Kt(M.present, u(K))) {
        const U = Yi(t, K, M.present).preferences.proAreaLayouts[t];
        Object.assign(b, U);
      }
    }
    m(null), Object.keys(b).length > 0 && l(
      {
        roomModes: { [t]: "custom" },
        proAreaLayouts: { version: 1, [t]: b }
      },
      !0
    );
  }, [S, t, u, l]), z = f.useCallback(() => {
    j(() => n(qt(s, i)));
  }, [j, n, s, i]), h = f.useCallback(async () => {
    const x = Qi(t, i).preferences.proAreaLayouts[t];
    m(null), await l(
      {
        roomModes: { [t]: "auto" },
        proAreaLayouts: { [t]: x }
      },
      !0
    );
  }, [t, i, l]), R = f.useCallback(
    (b) => {
      const x = b(I);
      Ma(t, i, x.collapsed), r((M) => M + 1);
    },
    [t, i, I]
  );
  return {
    layout: O ?? I,
    editing: $,
    dirty: E,
    mode: c,
    canUndo: y,
    canRedo: P,
    begin: H,
    cancel: _,
    save: A,
    reset: z,
    resetToAuto: h,
    copyFromDevice: N,
    update: j,
    undo: d,
    redo: C,
    commit: R
  };
}
function ti(t) {
  if (!t.available) return !1;
  switch (t.kind) {
    case "light":
    case "fan":
    case "opening":
    case "motion":
    case "safety":
      return t.isOn;
    case "switch":
      return t.isOn && t.role !== "helper";
    case "media":
      return t.playing;
    case "climate":
      return t.action === "heating" || t.action === "cooling";
    case "lock":
      return t.state !== "locked";
    case "vacuum":
      return t.state === "cleaning" || t.state === "returning" || t.state === "error";
    case "car":
      return t.charging === "charging" || t.climateOn === !0 || t.locked === !1;
    case "cover":
      return t.moving !== null;
    default:
      return !1;
  }
}
function Oe(t) {
  return t.available ? t.kind === "safety" ? t.isOn : t.kind === "lock" ? t.state === "jammed" : t.kind === "vacuum" ? t.state === "error" : !1 : !1;
}
const Ha = (t, s) => t ? Math.max(0, Math.round((s - t) / 6e4)) : null, Ua = (t) => t === null ? "" : t < 60 ? ` for ${t} min` : ` for ${Math.floor(t / 60)} h`;
function Va(t) {
  const s = t.filter((m) => m.available), i = (m) => s.find(($) => $.kind === "reading" && $.deviceClass === m && $.value !== null), n = t.find((m) => m.kind === "climate" && m.current !== null), a = i("temperature"), l = i("humidity"), o = s.filter((m) => m.kind === "light"), r = s.filter((m) => m.kind === "media" && m.playing), u = s.find(
    (m) => m.kind === "climate" && (m.action === "heating" || m.action === "cooling") && m.target !== null
  ), c = s.find(
    (m) => m.kind === "vacuum" && (m.state === "cleaning" || m.state === "returning")
  ), v = s.find(Oe), I = v ? v.kind === "safety" ? `${v.name}: ${v.deviceClass === "moisture" ? "leak" : v.deviceClass.replace(/_/g, " ")}` : v.kind === "lock" ? `${v.name} jammed` : `${v.name} error` : null, S = r.length === 0 ? null : r.length === 1 && r[0].deviceClass === "tv" ? `${r[0].name} on` : r.length === 1 ? "Playing" : `${r.length} playing`;
  return {
    temperature: a && a.kind === "reading" ? a.value : n ? n.current : null,
    humidity: l && l.kind === "reading" ? l.value : null,
    lightsOn: o.filter((m) => m.isOn).length,
    lights: o.length,
    mediaLabel: S,
    climateAction: u ? u.action : null,
    climateTarget: u ? u.target : null,
    fansOn: s.filter((m) => m.kind === "fan" && m.isOn).length,
    openingsOpen: s.filter((m) => m.kind === "opening" && m.isOn).length,
    locksUnlocked: s.filter((m) => m.kind === "lock" && m.state === "unlocked").length,
    motionDetected: s.some((m) => m.kind === "motion" && m.isOn),
    vacuumStatus: c ? c.state === "cleaning" ? "Cleaning" : "Returning" : null,
    alertText: I
  };
}
function Wa(t, s = Date.now()) {
  const i = [];
  for (const r of t.filter(Oe)) i.push(r.kind === "safety" ? `${r.name}: ${r.deviceClass === "moisture" ? "leak" : r.deviceClass.replace(/_/g, " ")} detected` : r.kind === "lock" ? `${r.name} is jammed` : `${r.name} needs help`);
  const n = t.filter((r) => r.kind === "light" && r.available && r.isOn).length;
  n && i.push(`${n} light${n > 1 ? "s" : ""} on`);
  for (const r of t)
    !r.available || Oe(r) || (r.kind === "media" && r.playing ? i.push(r.deviceClass === "tv" ? `${r.name} on` : "music playing") : r.kind === "opening" && r.isOn ? i.push(`${r.name.toLowerCase()} open${Ua(Ha(r.lastChanged, s))}`) : r.kind === "climate" && (r.action === "heating" || r.action === "cooling") && r.target !== null ? i.push(`${r.action} to ${r.target}°`) : r.kind === "lock" && r.state !== "locked" ? i.push(`${r.name.toLowerCase()} unlocked`) : r.kind === "vacuum" && r.state === "cleaning" && i.push(`${r.name.toLowerCase()} cleaning`));
  const a = /* @__PURE__ */ new Set(), l = i.filter((r) => a.has(r) ? !1 : (a.add(r), !0));
  if (!l.length) return "All quiet.";
  const o = l.join(", ");
  return `${o[0].toUpperCase()}${o.slice(1)}.`;
}
function jt(t, s) {
  const i = s.filter((n) => n.available);
  switch (t) {
    case "lights": {
      const n = i.filter((a) => a.isOn).length;
      return n ? `${n} of ${s.length} on` : "All off";
    }
    case "security": {
      const n = i.find(Oe);
      if (n) return `${n.name}: needs a look`;
      const a = i.filter((o) => o.kind === "opening" && o.isOn), l = i.filter((o) => o.kind === "lock" && o.state !== "locked");
      return a.length || l.length ? [...a.map((o) => `${o.name} open`), ...l.map((o) => `${o.name} unlocked`)].join(" · ") : "All closed";
    }
    case "media":
      return i.filter((a) => a.kind === "media" && a.playing).length ? "Playing" : "Quiet";
    case "climate": {
      const n = i.find((a) => a.kind === "climate");
      return n && n.kind === "climate" && n.action && n.action !== "idle" && n.action !== "off" ? `${n.action[0].toUpperCase()}${n.action.slice(1)} to ${n.target}°` : "";
    }
    case "scenes":
      return "";
    default: {
      const n = i.filter(ti).length;
      return n ? `${n} on` : "";
    }
  }
}
const Ba = {
  phone: "Phone layout",
  tablet: "Tablet layout",
  desktop: "Desktop layout",
  wide: "Tablet & desktop layout"
};
function ft({ editor: t, device: s, compact: i }) {
  return t.editing ? /* @__PURE__ */ e.jsxs("div", { role: "toolbar", "aria-label": "Customize this room", className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ e.jsx("span", { className: "mr-1 text-xs text-muted", children: Ba[s] }),
    /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "ghost", onPress: t.reset, children: "Reset" }),
    /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "ghost", onPress: t.cancel, children: "Cancel" }),
    /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "primary", onPress: t.save, isDisabled: !t.dirty, children: "Save" })
  ] }) : /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "tertiary", onPress: t.begin, isIconOnly: i, "aria-label": "Customize this room", className: i ? "size-9 min-w-0 rounded-full" : "", children: [
    /* @__PURE__ */ e.jsx(L, { icon: ya, size: 16 }),
    i ? null : "Customize room"
  ] });
}
function Fa({ editor: t, name: s }) {
  return !t.editing || !t.layout.hidden.length ? null : /* @__PURE__ */ e.jsxs("section", { "aria-label": "Hidden tiles", className: "mb-5 rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-3", children: [
    /* @__PURE__ */ e.jsxs("p", { className: "mb-2 px-1 text-[13px] font-semibold text-muted", children: [
      "Hidden (",
      t.layout.hidden.length,
      ")"
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-2", children: t.layout.hidden.map((i) => /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", onPress: () => t.update((n) => ({ ...n, hidden: n.hidden.filter((a) => a !== i) })), "aria-label": `Show ${s(i)} again`, className: "gap-1.5", children: [
      /* @__PURE__ */ e.jsx(L, { icon: pt, size: 14 }),
      s(i)
    ] }, i)) })
  ] });
}
function Ga({ room: t, href: s, tone: i = "card", children: n }) {
  return /* @__PURE__ */ e.jsxs("div", { className: ne("flex flex-col items-center gap-3 px-6 py-12 text-center", i === "card" && "pro-surface rounded-[26px]"), children: [
    /* @__PURE__ */ e.jsx("span", { "aria-hidden": !0, className: "grid size-14 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] text-[var(--accent)]", children: /* @__PURE__ */ e.jsx(L, { icon: Ze, size: 24 }) }),
    /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsxs("p", { className: "text-[17px] font-semibold", children: [
        "Nothing in ",
        t,
        " yet"
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "mx-auto mt-1 max-w-[34ch] text-sm text-muted", children: "Assign devices to this area in Home Assistant and they appear here, sorted by kind." })
    ] }),
    s !== null ? /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", className: "gap-1.5", onPress: () => s && window.open(s, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ e.jsx(L, { icon: Wn, size: 15 }),
      "Open the area in Home Assistant"
    ] }) : null,
    n
  ] });
}
function ms({
  room: t,
  rooms: s,
  onRoom: i,
  className: n,
  titleClassName: a
}) {
  const l = ne("min-w-0 truncate text-[24px] font-bold leading-tight tracking-[-0.02em]", a);
  return s.length <= 1 ? /* @__PURE__ */ e.jsx("h1", { className: ne(l, n), children: t.name }) : /* @__PURE__ */ e.jsxs(Z, { children: [
    /* @__PURE__ */ e.jsxs(
      T,
      {
        variant: "ghost",
        "aria-label": `Jump to room (currently ${t.name})`,
        className: ne("-ml-1.5 h-auto min-w-0 max-w-full justify-start gap-1 rounded-xl px-1.5 py-0.5 text-left", n),
        children: [
          /* @__PURE__ */ e.jsx("h1", { className: l, children: t.name }),
          /* @__PURE__ */ e.jsx(L, { icon: $e, size: 18, className: "shrink-0 opacity-70" })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(Z.Popover, { placement: "bottom start", className: "max-h-[60dvh] min-w-52 overflow-y-auto", children: /* @__PURE__ */ e.jsx(Z.Menu, { "aria-label": "Jump to room", onAction: (o) => i(String(o)), children: s.map((o) => /* @__PURE__ */ e.jsxs(Z.Item, { id: o.id, textValue: o.id === t.id ? `${o.name}, current room` : o.name, children: [
      /* @__PURE__ */ e.jsx(L, { icon: Ie, size: 15, className: o.id === t.id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
      /* @__PURE__ */ e.jsx(ge, { className: "truncate", children: o.name })
    ] }, o.id)) }) })
  ] });
}
function si({ room: t, rooms: s, onRoom: i }) {
  if (s.length <= 1) return null;
  const n = s.findIndex((o) => o.id === t.id), a = n > 0 ? s[n - 1] : null, l = n >= 0 && n < s.length - 1 ? s[n + 1] : null;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: !a, "aria-label": a ? `Previous room: ${a.name}` : "No previous room", onPress: () => a && i(a.id), className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ e.jsx(L, { icon: As, size: 16 }) }),
    /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: !l, "aria-label": l ? `Next room: ${l.name}` : "No next room", onPress: () => l && i(l.id), className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ e.jsx(L, { icon: Rs, size: 16 }) })
  ] });
}
function ii({ onBack: t, className: s }) {
  return /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "ghost", className: ne("gap-1.5 px-2.5 text-[13px] font-medium opacity-85", s), onPress: () => t == null ? void 0 : t(), children: [
    /* @__PURE__ */ e.jsx(L, { icon: Ss, size: 15 }),
    "All rooms"
  ] });
}
function qa({
  room: t,
  rooms: s,
  onRoom: i,
  onBack: n,
  right: a,
  light: l,
  hidePicker: o = !1
}) {
  return /* @__PURE__ */ e.jsxs("nav", { "aria-label": "Rooms", className: ne("flex items-center gap-1", l && "text-white"), children: [
    /* @__PURE__ */ e.jsx(ii, { onBack: n, className: "-ml-2 px-2" }),
    /* @__PURE__ */ e.jsx("span", { className: "flex-1" }),
    s.length > 1 ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      o ? null : /* @__PURE__ */ e.jsxs(Z, { children: [
        /* @__PURE__ */ e.jsxs(
          T,
          {
            size: "sm",
            variant: "ghost",
            "aria-label": `Jump to room (currently ${t.name})`,
            className: "h-8 max-w-[140px] min-w-0 gap-1 rounded-full px-2.5 text-xs font-medium opacity-85 sm:max-w-[200px]",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "truncate", children: t.name }),
              /* @__PURE__ */ e.jsx(L, { icon: $e, size: 13, className: "shrink-0" })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx(Z.Popover, { placement: "bottom end", className: "max-h-[60dvh] min-w-52 overflow-y-auto", children: /* @__PURE__ */ e.jsx(Z.Menu, { "aria-label": "Jump to room", onAction: (r) => i(String(r)), children: s.map((r) => /* @__PURE__ */ e.jsxs(Z.Item, { id: r.id, textValue: r.id === t.id ? `${r.name}, current room` : r.name, children: [
          /* @__PURE__ */ e.jsx(L, { icon: Ie, size: 15, className: r.id === t.id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
          /* @__PURE__ */ e.jsx(ge, { className: "truncate", children: r.name })
        ] }, r.id)) }) })
      ] }),
      /* @__PURE__ */ e.jsx(si, { room: t, rooms: s, onRoom: i })
    ] }) : null,
    a
  ] });
}
function fs({ models: t, className: s }) {
  const i = Va(t), n = [
    i.alertText ? { key: "alert", icon: an, text: i.alertText, color: "text-red-500 dark:text-red-400", textClass: "font-semibold text-red-500 dark:text-red-400" } : null,
    i.temperature !== null ? { key: "temp", icon: on, text: `${i.temperature.toFixed(1)}°`, color: "text-orange-500 dark:text-orange-400" } : null,
    i.humidity !== null ? { key: "hum", icon: rn, text: `${Math.round(i.humidity)}%`, color: "text-sky-500 dark:text-sky-400" } : null,
    i.lights ? { key: "lights", icon: ln, text: i.lightsOn ? `${i.lightsOn} light${i.lightsOn > 1 ? "s" : ""} on` : "Lights off", color: "text-amber-400 dark:text-amber-300" } : null,
    i.mediaLabel ? { key: "media", icon: Ls, text: i.mediaLabel, color: "text-violet-500 dark:text-violet-400" } : null,
    i.climateAction && i.climateTarget !== null ? {
      key: "climate",
      icon: i.climateAction === "heating" ? cn : dn,
      text: `${i.climateAction === "heating" ? "Heating" : "Cooling"} ${i.climateTarget}°`,
      color: i.climateAction === "heating" ? "text-rose-500 dark:text-rose-400" : "text-cyan-500 dark:text-cyan-400"
    } : null,
    i.fansOn > 0 ? { key: "fans", icon: un, text: i.fansOn === 1 ? "Fan on" : `${i.fansOn} fans on`, color: "text-teal-500 dark:text-teal-400" } : null,
    i.openingsOpen > 0 ? { key: "openings", icon: mn, text: `${i.openingsOpen} open`, color: "text-indigo-500 dark:text-indigo-400" } : null,
    i.locksUnlocked > 0 ? { key: "locks", icon: fn, text: `${i.locksUnlocked} unlocked`, color: "text-pink-500 dark:text-pink-400" } : null,
    i.motionDetected ? { key: "motion", icon: Hn, text: "Motion", color: "text-emerald-500 dark:text-emerald-400" } : null,
    i.vacuumStatus ? { key: "vacuum", icon: Ms, text: i.vacuumStatus, color: "text-teal-500 dark:text-teal-400" } : null
  ].filter((a) => a !== null);
  return n.length ? /* @__PURE__ */ e.jsx("p", { className: ne("flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted", s), children: n.map((a) => /* @__PURE__ */ e.jsxs("span", { className: ne("inline-flex items-center gap-1 tabular-nums", a.textClass), children: [
    /* @__PURE__ */ e.jsx(L, { icon: a.icon, size: 15, className: ne("shrink-0", a.color) }),
    /* @__PURE__ */ e.jsx("span", { children: a.text })
  ] }, a.key)) }) : null;
}
function Ka(t, s) {
  for (const i of s) {
    const n = t.model(i);
    n.kind === "light" && n.isOn && n.available && t.actOn(i, { type: "toggle" });
  }
}
const Et = (t) => t.name ?? ((s) => t.model(s).name);
function zt(t, s, i = !1, n) {
  return {
    name: s,
    onMoveOnto: (a, l) => t.update((o) => nn(o, a, l)),
    onMoveBy: (a, l) => t.update((o) => sn(o, a, l)),
    onSize: (a, l) => t.update((o) => tn(o, a, l)),
    onHide: (a) => t.update((l) => ht(l, a)),
    ...i ? { pinned: (a) => t.layout.pinned.includes(a), onPin: (a) => t.update((l) => en(l, a)) } : {},
    ...n != null && n.sections ? { sections: n.sections, currentSection: n.currentSection, onMoveToSection: (a, l) => t.update((o) => Xi(o, a, l, n.items)) } : {},
    ...n != null && n.onEditTile ? { onEditTile: n.onEditTile } : {},
    ...n != null && n.hasVisibilityRules ? { hasVisibilityRules: n.hasVisibilityRules } : {},
    ...n != null && n.onEditVisibility ? { onEditVisibility: n.onEditVisibility } : {}
  };
}
function ni({
  id: t,
  title: s,
  summary: i,
  action: n,
  editor: a,
  index: l,
  count: o,
  isCustom: r = !1,
  hasVisibilityRules: u = !1,
  onEditVisibility: c,
  onRename: v,
  onDelete: I
}) {
  const S = !!(c || r && (v || I));
  return /* @__PURE__ */ e.jsxs("div", { className: "mb-2 flex min-h-8 items-center gap-2 px-1", children: [
    /* @__PURE__ */ e.jsx("h3", { className: "text-[15px] font-semibold", children: s }),
    a != null && a.editing && u ? /* @__PURE__ */ e.jsx("span", { className: "rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Conditional" }) : null,
    i ? /* @__PURE__ */ e.jsx("span", { className: "truncate text-[13px] text-muted", children: i }) : null,
    /* @__PURE__ */ e.jsx("span", { className: "flex-1" }),
    a != null && a.editing ? /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1", children: [
      S ? /* @__PURE__ */ e.jsxs(Z, { children: [
        /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "secondary", "aria-label": `${s} section options`, className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ e.jsx(L, { icon: Dn, size: 15 }) }),
        /* @__PURE__ */ e.jsx(Z.Popover, { placement: "bottom end", children: /* @__PURE__ */ e.jsxs(
          Z.Menu,
          {
            "aria-label": `${s} options`,
            onAction: (m) => {
              m === "rules" ? c == null || c() : m === "rename" ? v == null || v() : m === "delete" && (I == null || I());
            },
            children: [
              c ? /* @__PURE__ */ e.jsxs(Z.Item, { id: "rules", textValue: "Visibility rules", children: [
                /* @__PURE__ */ e.jsx(L, { icon: Os, size: 15, className: u ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
                /* @__PURE__ */ e.jsx(ge, { children: "Visibility rules…" })
              ] }) : null,
              v ? /* @__PURE__ */ e.jsxs(Z.Item, { id: "rename", textValue: "Rename section", children: [
                /* @__PURE__ */ e.jsx(L, { icon: rt, size: 15, className: "shrink-0" }),
                /* @__PURE__ */ e.jsx(ge, { children: "Rename section…" })
              ] }) : null,
              I ? /* @__PURE__ */ e.jsxs(Z.Item, { id: "delete", textValue: "Delete section", children: [
                /* @__PURE__ */ e.jsx(L, { icon: Ts, size: 15, className: "shrink-0 text-danger" }),
                /* @__PURE__ */ e.jsx(ge, { children: "Delete section" })
              ] }) : null
            ]
          }
        ) })
      ] }) : null,
      /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "secondary", "aria-label": `Move ${s} up`, isDisabled: l === 0, onPress: () => a.update((m) => Zt(m, t, -1)), className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ e.jsx(L, { icon: Je, size: 15 }) }),
      /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "secondary", "aria-label": `Move ${s} down`, isDisabled: l === o - 1, onPress: () => a.update((m) => Zt(m, t, 1)), className: "size-8 min-w-0 rounded-full", children: /* @__PURE__ */ e.jsx(L, { icon: $e, size: 15 }) })
    ] }) : n
  ] });
}
const Za = (t) => ({ ...t, collapsed: [...pn] });
function wt(t, s) {
  return s.kind !== "car" || !t.focus ? ti(s) : s.available ? t.focus === "battery" || t.focus === "charging" ? s.charging === "charging" : t.focus === "lock" ? s.locked === !1 : t.focus === "climate" ? s.climateOn === !0 : !1 : !1;
}
function Ja({ models: t, phone: s, className: i }) {
  return /* @__PURE__ */ e.jsx("p", { className: ne("max-w-[46ch] leading-snug", s ? "text-[17px]" : "text-[20px]", t.some(Oe) ? "text-[hsl(4_82%_54%)]" : "opacity-80", i), children: Wa(t) });
}
function ai({ props: t, editor: s }) {
  const i = s.layout, n = i.pinned.filter((o) => !i.hidden.includes(o));
  if (!n.length) return null;
  const a = s.editing ? zt(s, Et(t), !0) : void 0, l = a && { ...a, onMoveOnto: (o, r) => s.update((u) => ({ ...u, pinned: Qa(u.pinned, o, r) })), onMoveBy: (o, r) => s.update((u) => ({ ...u, pinned: Xa(u.pinned, o, r) })) };
  return /* @__PURE__ */ e.jsxs("section", { "aria-label": "Pinned", className: "mb-6", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "mb-2 flex items-center gap-1.5 px-1 text-[15px] font-semibold", children: [
      /* @__PURE__ */ e.jsx(L, { icon: Vn, size: 15, className: "text-[var(--accent)]" }),
      "Pinned"
    ] }),
    /* @__PURE__ */ e.jsx(qe, { keys: n, sizeOf: (o) => i.sizes[o], renderTile: t.renderTile, editing: l })
  ] });
}
function Ya({ props: t, editor: s, skip: i = () => !1 }) {
  const { room: n, model: a, renderTile: l } = t, o = s.layout, r = n.items.filter((y) => !i(y.key)), u = r.filter((y) => !o.hidden.includes(y.key) && wt(y, a(y.key))).map((y) => y.key), [c, v] = f.useState(u), I = u.join(",");
  f.useEffect(() => v((y) => u.every((P) => y.includes(P)) ? y : [...y, ...u.filter((P) => !y.includes(P))]), [I]);
  const S = o.pinned.filter((y) => !o.hidden.includes(y)), m = r.map((y) => y.key).filter((y) => c.includes(y) && !S.includes(y) && !o.hidden.includes(y)).sort((y, P) => Number(Oe(a(P))) - Number(Oe(a(y)))), $ = /* @__PURE__ */ new Set([...S, ...s.editing ? [] : m]), D = Ps(o).map((y) => ({ ...y, keys: y.keys.filter((P) => !$.has(P) && !i(P)) })).filter((y) => y.keys.length), O = s.editing ? zt(s, Et(t), !0) : void 0;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(ai, { props: t, editor: s }),
    s.editing ? /* @__PURE__ */ e.jsx("p", { className: "mb-5 rounded-2xl bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] px-4 py-3 text-sm", children: "“Now” fills itself with what is on or needs a look. Pin a tile to keep it on top; set sizes and order below." }) : m.length ? /* @__PURE__ */ e.jsxs("section", { "aria-label": "Now", className: "mb-7", children: [
      /* @__PURE__ */ e.jsx("div", { className: "mb-2 px-1 text-[15px] font-semibold", children: "Now" }),
      /* @__PURE__ */ e.jsx(qe, { keys: m, sizeOf: (y) => o.sizes[y], renderTile: l })
    ] }) : null,
    D.length ? /* @__PURE__ */ e.jsxs("section", { "aria-label": s.editing ? "All tiles" : "Everything else", children: [
      s.editing ? null : /* @__PURE__ */ e.jsx("div", { className: "mb-2 px-1 text-[13px] font-semibold uppercase tracking-wide text-muted", children: "Everything else" }),
      /* @__PURE__ */ e.jsx("div", { className: ne(!s.editing && "pro-surface divide-y divide-[color-mix(in_srgb,currentColor_8%,transparent)] overflow-hidden rounded-[22px]"), children: D.map((y, P) => {
        const E = s.editing || !o.collapsed.includes(y.id), H = y.keys.map(a), _ = Ue(o, y.id);
        return s.editing ? /* @__PURE__ */ e.jsxs("section", { "aria-label": _, className: "mb-6", children: [
          /* @__PURE__ */ e.jsx(ni, { id: y.id, title: _, editor: s, index: P, count: D.length }),
          /* @__PURE__ */ e.jsx(qe, { keys: y.keys, sizeOf: (j) => o.sizes[j], renderTile: l, editing: O })
        ] }, y.id) : /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsxs(
            T,
            {
              variant: "ghost",
              "aria-expanded": E,
              onPress: () => s.commit((j) => hn(j, y.id)),
              className: "flex h-auto w-full items-center justify-start gap-3 rounded-none px-4 py-3.5 text-left",
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "text-[15px] font-semibold", children: _ }),
                /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 truncate text-[13px] font-normal text-muted", children: jt(y.id, H) }),
                /* @__PURE__ */ e.jsx("span", { className: "text-[13px] font-normal tabular-nums text-muted", children: y.keys.length }),
                /* @__PURE__ */ e.jsx(L, { icon: E ? $e : Rs, size: 16, className: "shrink-0 opacity-60" })
              ]
            }
          ),
          E ? /* @__PURE__ */ e.jsx(qe, { keys: y.keys, sizeOf: (j) => o.sizes[j], renderTile: l, className: "px-3 pb-3" }) : null
        ] }, y.id);
      }) })
    ] }) : null
  ] });
}
function Qa(t, s, i) {
  const n = t.filter((a) => a !== s);
  return n.splice(t.indexOf(i), 0, s), n;
}
function Xa(t, s, i) {
  const n = t.indexOf(s), a = n + i;
  if (a < 0 || a >= t.length) return t;
  const l = [...t];
  return [l[n], l[a]] = [l[a], l[n]], l;
}
function eo({
  views: t = !1,
  editor: s,
  view: i,
  onView: n,
  inset: a = !0,
  editExtras: l,
  editPanel: o,
  hideEditBar: r = !1,
  headerEnd: u,
  onEditTile: c,
  onOpenEntities: v,
  onAddSection: I,
  onRenameSection: S,
  onEditSectionVisibility: m,
  onEditTileVisibility: $,
  visibilityCtx: D,
  ...O
}) {
  const { room: y, device: P, model: E, renderTile: H } = O, [_, j] = f.useState("all"), d = i ?? _, C = (p) => n ? n(p) : j(p), N = t && d === "now" && !s.editing, A = s.layout, z = f.useRef(null), h = P === "phone", R = y.items.map((p) => E(p.key)), b = (p) => {
    const G = E(p);
    return G.kind === "scene" || G.kind === "reading";
  }, x = new Map(y.items.map((p) => [p.key, p])), M = (p) => {
    const G = x.get(p);
    return G ? wt(G, E(p)) : !1;
  }, q = (s.editing ? xn(A) : Ps(A)).map((p) => {
    let G = p.keys.filter((J) => !b(J));
    return !s.editing && D && A.cardRules && (G = G.filter(
      (J) => {
        var te;
        return Jt((te = A.cardRules) == null ? void 0 : te[J], {
          ...D,
          isActive: M(J)
        });
      }
    )), { ...p, keys: G };
  }).filter((p) => {
    var G;
    return s.editing ? p.keys.length > 0 || Yt(A, p.id) : p.keys.length === 0 ? !1 : D && ((G = A.sectionRules) != null && G[p.id]) ? Jt(A.sectionRules[p.id], {
      ...D,
      isActive: p.keys.some(M)
    }) : !0;
  }), U = q.map((p) => ({ id: p.id, title: Ue(A, p.id) })), oe = y.items.filter((p) => E(p.key).kind === "scene").map((p) => p.key), re = y.items.filter((p) => E(p.key).kind === "reading").map((p) => p.key), V = Qt(oe, A.railScenesOrder), me = Qt(re, A.railReadingsOrder), w = V.filter((p) => !A.hidden.includes(p)), F = me.filter((p) => !A.hidden.includes(p)), se = y.items.filter((p) => !b(p.key) && !A.hidden.includes(p.key) && wt(p, E(p.key))).length, ie = t && y.items.length && !s.editing ? /* @__PURE__ */ e.jsxs(Ye, { "aria-label": "View", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([d]), onSelectionChange: (p) => C([...p][0]), className: "shrink-0", children: [
    /* @__PURE__ */ e.jsx(ke, { id: "all", className: "text-xs", children: "All" }),
    /* @__PURE__ */ e.jsxs(ke, { id: "now", className: "text-xs", children: [
      "Now",
      se ? ` · ${se}` : ""
    ] })
  ] }) : null, de = (p) => {
    var G, J;
    return (J = (G = z.current) == null ? void 0 : G.querySelector(`[data-section="${p}"]`)) == null ? void 0 : J.scrollIntoView({ behavior: "smooth", block: "start" });
  }, ee = /* @__PURE__ */ e.jsx(
    "div",
    {
      "aria-hidden": !0,
      className: ne(
        "grid place-items-center overflow-hidden rounded-[22px] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]",
        h ? "h-full w-full" : "aspect-[4/3]"
      ),
      style: y.photo ? { backgroundImage: y.photo, backgroundSize: "cover", backgroundPosition: "center" } : void 0,
      children: y.photo ? null : /* @__PURE__ */ e.jsx(L, { icon: Is, size: 28 })
    }
  ), X = q.length > 1 && !N ? /* @__PURE__ */ e.jsx("nav", { "aria-label": "Sections", className: ne(h ? "flex gap-1.5 overflow-x-auto [scrollbar-width:none]" : "flex flex-col gap-0.5"), children: q.map((p) => /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: h ? "secondary" : "ghost", onPress: () => de(p.id), className: ne(h ? "h-8 shrink-0 rounded-full px-3 text-xs" : "h-9 justify-between rounded-xl px-3 text-[13px]"), children: [
    /* @__PURE__ */ e.jsx("span", { children: Ue(A, p.id) }),
    h ? null : /* @__PURE__ */ e.jsx("span", { className: "text-xs font-normal text-muted", children: jt(p.id, p.keys.map(E)) || p.keys.length })
  ] }, p.id)) }) : null, Q = Et(O), ue = s.editing && (V.length > 0 || me.length > 0) ? /* @__PURE__ */ e.jsxs("section", { "aria-label": "Scenes and readings in rail", className: "pro-surface mb-5 flex flex-col gap-3 rounded-2xl p-3", children: [
    V.length > 0 ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-xs font-semibold text-muted", children: "Scenes order & visibility" }),
      V.map((p, G) => {
        const J = A.hidden.includes(p);
        return /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1.5 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
          /* @__PURE__ */ e.jsx("span", { className: ne("min-w-0 flex-1 truncate font-medium", J && "text-muted line-through"), children: Q(p) }),
          /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: G === 0, "aria-label": `Move ${Q(p)} up`, onPress: () => s.update((te) => ({ ...te, railScenesOrder: tt(oe, te.railScenesOrder, p, -1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ e.jsx(L, { icon: Je, size: 14 }) }),
          /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: G === V.length - 1, "aria-label": `Move ${Q(p)} down`, onPress: () => s.update((te) => ({ ...te, railScenesOrder: tt(oe, te.railScenesOrder, p, 1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ e.jsx(L, { icon: $e, size: 14 }) }),
          c ? /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${Q(p)}`, onPress: () => c(p), className: "size-7 min-w-0", children: /* @__PURE__ */ e.jsx(L, { icon: rt, size: 14 }) }) : null,
          /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": J ? `Show ${Q(p)}` : `Hide ${Q(p)}`, onPress: () => s.update((te) => J ? Xt(te, p) : ht(te, p)), className: "size-7 min-w-0", children: /* @__PURE__ */ e.jsx(L, { icon: J ? pt : xt, size: 14 }) })
        ] }, p);
      })
    ] }) : null,
    me.length > 0 ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-xs font-semibold text-muted", children: "Readings order & visibility" }),
      me.map((p, G) => {
        const J = A.hidden.includes(p);
        return /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1.5 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
          /* @__PURE__ */ e.jsx("span", { className: ne("min-w-0 flex-1 truncate font-medium", J && "text-muted line-through"), children: Q(p) }),
          /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: G === 0, "aria-label": `Move ${Q(p)} up`, onPress: () => s.update((te) => ({ ...te, railReadingsOrder: tt(re, te.railReadingsOrder, p, -1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ e.jsx(L, { icon: Je, size: 14 }) }),
          /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: G === me.length - 1, "aria-label": `Move ${Q(p)} down`, onPress: () => s.update((te) => ({ ...te, railReadingsOrder: tt(re, te.railReadingsOrder, p, 1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ e.jsx(L, { icon: $e, size: 14 }) }),
          c ? /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${Q(p)}`, onPress: () => c(p), className: "size-7 min-w-0", children: /* @__PURE__ */ e.jsx(L, { icon: rt, size: 14 }) }) : null,
          /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": J ? `Show ${Q(p)}` : `Hide ${Q(p)}`, onPress: () => s.update((te) => J ? Xt(te, p) : ht(te, p)), className: "size-7 min-w-0", children: /* @__PURE__ */ e.jsx(L, { icon: J ? pt : xt, size: 14 }) })
        ] }, p);
      })
    ] }) : null
  ] }) : null, Ce = /* @__PURE__ */ e.jsxs("div", { className: "@container min-w-0 flex-1", children: [
    y.items.length ? null : /* @__PURE__ */ e.jsx(Ga, { room: y.name, href: y.haUrl }),
    y.items.length && !q.length && !s.editing ? /* @__PURE__ */ e.jsxs("p", { className: "px-1 py-6 text-sm text-muted", children: [
      "Only readings here: they're all on the ",
      h ? "top" : "left",
      "."
    ] }) : null,
    s.editing && o ? /* @__PURE__ */ e.jsx("div", { className: "mb-4", children: o }) : null,
    s.editing && (I || v) ? /* @__PURE__ */ e.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-2", children: [
      I ? /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", onPress: I, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ e.jsx(L, { icon: Ze, size: 14 }),
        "New section"
      ] }) : null,
      v ? /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", onPress: v, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ e.jsx(L, { icon: Ze, size: 14 }),
        "Add / manage entities"
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ e.jsx(Fa, { editor: s, name: Q }),
    s.editing && l ? /* @__PURE__ */ e.jsx("div", { className: "mb-5", children: l }) : null,
    ue,
    t && s.editing ? /* @__PURE__ */ e.jsx(ai, { props: O, editor: s }) : null,
    q.map((p, G) => {
      var Se, Te;
      const J = p.keys.map(E), te = p.id === "lights" && J.some((fe) => fe.isOn && fe.available), he = Ue(A, p.id), we = Yt(A, p.id);
      return /* @__PURE__ */ e.jsxs("section", { "data-section": p.id, "aria-label": he, className: ne("mb-6", h ? "scroll-mt-14" : "scroll-mt-4"), children: [
        /* @__PURE__ */ e.jsx(
          ni,
          {
            id: p.id,
            title: he,
            summary: jt(p.id, J),
            editor: s,
            index: G,
            count: q.length,
            isCustom: we,
            hasVisibilityRules: !!((Te = (Se = A.sectionRules) == null ? void 0 : Se[p.id]) != null && Te.length),
            onEditVisibility: m ? () => m(p.id) : void 0,
            onRename: we && S ? () => S(p.id) : void 0,
            onDelete: we ? () => s.update((fe) => gn(fe, p.id, y.items)) : void 0,
            action: te ? /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "secondary", onPress: () => Ka(O, p.keys), className: "h-8 rounded-full px-3 text-xs", children: "All off" }) : void 0
          }
        ),
        p.keys.length === 0 && s.editing ? /* @__PURE__ */ e.jsx("div", { className: "flex min-h-20 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section — open any tile’s “⋯” menu and choose Move to section." }) : /* @__PURE__ */ e.jsx(
          qe,
          {
            keys: p.keys,
            sizeOf: (fe) => A.sizes[fe],
            renderTile: H,
            editing: s.editing ? zt(s, Q, t, {
              items: y.items,
              sections: U,
              currentSection: p.id,
              onEditTile: c,
              hasVisibilityRules: (fe) => {
                var Le, et;
                return !!((et = (Le = A.cardRules) == null ? void 0 : Le[fe]) != null && et.length);
              },
              onEditVisibility: $
            }) : void 0
          }
        )
      ] }, p.id);
    })
  ] }), k = N ? /* @__PURE__ */ e.jsxs("div", { className: "@container min-w-0 flex-1", children: [
    h ? null : /* @__PURE__ */ e.jsx(Ja, { models: R, phone: h, className: "mb-5 px-1" }),
    /* @__PURE__ */ e.jsx(Ya, { props: O, editor: s, skip: b })
  ] }) : Ce;
  if (h) {
    const p = y.items.length && !r || u ? /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-0.5", children: [
      y.items.length && !r ? /* @__PURE__ */ e.jsx(ft, { editor: s, device: P, compact: !s.editing }) : null,
      u
    ] }) : null;
    return /* @__PURE__ */ e.jsxs("div", { ref: z, className: ne(a ? "px-4 pb-6 pt-3" : "pb-6"), children: [
      /* @__PURE__ */ e.jsx(qa, { room: y, rooms: O.rooms, onRoom: O.onRoom, onBack: O.onBack, hidePicker: !0, right: p }),
      /* @__PURE__ */ e.jsxs("header", { className: "mb-3.5 mt-1.5 flex items-center gap-3", children: [
        /* @__PURE__ */ e.jsx("div", { className: "size-[84px] shrink-0", children: ee }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
          /* @__PURE__ */ e.jsx(ms, { room: y, rooms: O.rooms, onRoom: O.onRoom }),
          /* @__PURE__ */ e.jsx(fs, { models: R, className: "text-[13px]" })
        ] })
      ] }),
      s.editing && y.items.length && !r ? /* @__PURE__ */ e.jsx("div", { className: "mb-3", children: /* @__PURE__ */ e.jsx(ft, { editor: s, device: P }) }) : null,
      w.length ? /* @__PURE__ */ e.jsx("div", { className: "-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none]", children: w.map((G) => /* @__PURE__ */ e.jsx("div", { className: "h-[52px] min-w-[144px] max-w-[208px] shrink-0", children: H(G, "xs") }, G)) }) : null,
      X || ie ? /* @__PURE__ */ e.jsxs("div", { className: "sticky top-0 z-10 -mx-4 mb-3 flex items-center gap-2 bg-[var(--background)]/85 px-4 py-2 backdrop-blur-md", children: [
        ie,
        X ? /* @__PURE__ */ e.jsx("div", { className: "min-w-0 flex-1", children: X }) : null
      ] }) : null,
      k
    ] });
  }
  const W = /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1", children: [
    y.items.length && !r ? /* @__PURE__ */ e.jsx(ft, { editor: s, device: P }) : null,
    /* @__PURE__ */ e.jsx(ii, { onBack: O.onBack }),
    /* @__PURE__ */ e.jsx(si, { room: y, rooms: O.rooms, onRoom: O.onRoom }),
    u
  ] });
  return /* @__PURE__ */ e.jsxs("div", { ref: z, className: ne("flex items-start gap-6", a ? "px-6 pb-8 pt-4" : "pb-8"), children: [
    /* @__PURE__ */ e.jsxs("aside", { "aria-label": y.name, className: "sticky top-4 flex max-h-[calc(100vh-2rem)] w-[248px] shrink-0 flex-col gap-4 overflow-y-auto [scrollbar-width:thin] [&>*]:shrink-0", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx(ms, { room: y, rooms: O.rooms, onRoom: O.onRoom, titleClassName: "text-[28px] font-semibold" }),
        /* @__PURE__ */ e.jsx(fs, { models: R, className: "mt-1.5" })
      ] }),
      ee,
      w.length ? /* @__PURE__ */ e.jsx(ps, { title: "Scenes", keys: w, renderTile: H }) : null,
      F.length ? /* @__PURE__ */ e.jsx(ps, { title: "Readings", keys: F, renderTile: H }) : null,
      X ? /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("p", { className: "mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-muted", children: "On this page" }),
        X
      ] }) : null
    ] }),
    t ? /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "mb-4 flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ e.jsx("div", { children: ie }),
        W
      ] }),
      k
    ] }) : /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ e.jsx("div", { className: "mb-4 flex justify-end", children: W }),
      Ce
    ] })
  ] });
}
function ps({ title: t, keys: s, renderTile: i }) {
  return /* @__PURE__ */ e.jsxs("section", { "aria-label": t, children: [
    /* @__PURE__ */ e.jsx("p", { className: "mb-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-muted", children: t }),
    /* @__PURE__ */ e.jsx("ul", { className: "grid grid-cols-1 gap-2", style: { gridAutoRows: "68px" }, children: s.map((n) => /* @__PURE__ */ e.jsx("li", { className: "min-w-0", children: i(n, "xs") }, n)) })
  ] });
}
const ze = ["phone", "tablet", "desktop"], Ke = { phone: Gn, tablet: ja, desktop: Fn }, be = { phone: "Phone", tablet: "Tablet", desktop: "Desktop" };
function to({
  editingDevice: t,
  detectedDevice: s,
  pinnedDevice: i,
  onSelectEditingDevice: n,
  onSetPinnedDevice: a,
  onCopyFrom: l
}) {
  const o = ze.filter((r) => r !== t);
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ e.jsx(
      Ye,
      {
        "aria-label": "Device layout to edit",
        size: "sm",
        selectionMode: "single",
        disallowEmptySelection: !0,
        selectedKeys: /* @__PURE__ */ new Set([t]),
        onSelectionChange: (r) => {
          const u = [...r][0];
          u && n(u);
        },
        children: ze.map((r) => /* @__PURE__ */ e.jsxs(ke, { id: r, "aria-label": `Edit ${be[r]} layout`, children: [
          /* @__PURE__ */ e.jsx(L, { icon: Ke[r], size: 15 }),
          /* @__PURE__ */ e.jsx("span", { className: "max-sm:hidden", children: be[r] })
        ] }, r))
      }
    ),
    l ? /* @__PURE__ */ e.jsxs(Z, { children: [
      /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "ghost", className: "gap-1.5 text-xs", children: [
        /* @__PURE__ */ e.jsx(L, { icon: Ys, size: 14 }),
        "Copy from…"
      ] }),
      /* @__PURE__ */ e.jsx(Z.Popover, { placement: "bottom start", children: /* @__PURE__ */ e.jsx(
        Z.Menu,
        {
          "aria-label": "Copy layout from another device",
          onAction: (r) => l(String(r)),
          children: o.map((r) => /* @__PURE__ */ e.jsxs(Z.Item, { id: r, textValue: `Copy from ${be[r]}`, children: [
            /* @__PURE__ */ e.jsx(L, { icon: Ke[r], size: 15, className: "shrink-0" }),
            /* @__PURE__ */ e.jsxs(ge, { children: [
              "Copy from ",
              be[r]
            ] })
          ] }, r))
        }
      ) })
    ] }) : null,
    a ? /* @__PURE__ */ e.jsxs(Z, { children: [
      /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "ghost", className: "text-xs text-muted", children: [
        "Screen: ",
        i ? `Pinned (${be[i]})` : `Auto (${be[s]})`
      ] }),
      /* @__PURE__ */ e.jsx(Z.Popover, { placement: "bottom start", children: /* @__PURE__ */ e.jsxs(
        Z.Menu,
        {
          "aria-label": "Pin this screen to a device layout",
          onAction: (r) => {
            const u = String(r);
            a(u === "auto" ? null : u);
          },
          children: [
            /* @__PURE__ */ e.jsx(Z.Item, { id: "auto", textValue: `Automatic (${be[s]})`, children: /* @__PURE__ */ e.jsxs(ge, { children: [
              "Automatic (",
              be[s],
              ")"
            ] }) }),
            ze.map((r) => /* @__PURE__ */ e.jsxs(Z.Item, { id: r, textValue: `Pin to ${be[r]}`, children: [
              /* @__PURE__ */ e.jsx(L, { icon: Ke[r], size: 15, className: "shrink-0" }),
              /* @__PURE__ */ e.jsxs(ge, { children: [
                "Pin to ",
                be[r]
              ] })
            ] }, r))
          ]
        }
      ) })
    ] }) : null
  ] });
}
function so({
  scope: t,
  mode: s,
  onAdminTargetChange: i,
  onToggleShare: n,
  onForkToPersonal: a,
  onRevertToShared: l,
  onResetToAuto: o
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2 text-xs", children: [
    s ? /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-default/60 px-2.5 py-1 font-medium", children: [
      /* @__PURE__ */ e.jsxs("span", { children: [
        "Mode: ",
        s === "auto" ? "Auto" : "Custom"
      ] }),
      s === "custom" && o ? /* @__PURE__ */ e.jsxs(
        T,
        {
          size: "sm",
          variant: "ghost",
          onPress: o,
          className: "h-auto min-w-0 gap-1 px-1 py-0 text-xs text-[var(--accent)] hover:underline",
          children: [
            /* @__PURE__ */ e.jsx(L, { icon: Xs, size: 12 }),
            /* @__PURE__ */ e.jsx("span", { children: "Use Auto" })
          ]
        }
      ) : null
    ] }) : null,
    t.isAdmin ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsxs("label", { className: "inline-flex items-center gap-2 cursor-pointer select-none", children: [
        /* @__PURE__ */ e.jsx(
          ae,
          {
            size: "sm",
            isSelected: t.shareEnabled,
            onChange: () => n(!t.shareEnabled),
            "aria-label": "Share layout with all users",
            children: /* @__PURE__ */ e.jsx(ae.Content, { children: /* @__PURE__ */ e.jsx(ae.Control, { children: /* @__PURE__ */ e.jsx(ae.Thumb, {}) }) })
          }
        ),
        /* @__PURE__ */ e.jsx("span", { className: "font-medium", children: "Share layout with all users" })
      ] }),
      t.shareEnabled && t.userId ? /* @__PURE__ */ e.jsxs(
        Ye,
        {
          "aria-label": "Layout target",
          size: "sm",
          selectionMode: "single",
          disallowEmptySelection: !0,
          selectedKeys: /* @__PURE__ */ new Set([t.activeTarget]),
          onSelectionChange: (r) => {
            const u = [...r][0];
            u && i(u);
          },
          children: [
            /* @__PURE__ */ e.jsx(ke, { id: "shared", children: "Shared" }),
            /* @__PURE__ */ e.jsx(ke, { id: "personal", children: "My layout" })
          ]
        }
      ) : null
    ] }) : t.userId ? t.shareEnabled ? t.usingPersonalFork ? /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-2", children: [
      /* @__PURE__ */ e.jsx("span", { className: "rounded-full bg-default/60 px-2.5 py-1 font-medium", children: "My layout" }),
      /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "ghost", onPress: l, className: "h-7 text-xs", children: "Revert to shared" })
    ] }) : /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-2", children: [
      /* @__PURE__ */ e.jsx("span", { className: "rounded-full bg-default/60 px-2.5 py-1 font-medium", children: "Shared layout" }),
      /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "tertiary", onPress: a, className: "h-7 text-xs", children: "Customize my own" })
    ] }) : /* @__PURE__ */ e.jsx("span", { className: "rounded-full bg-default/60 px-2.5 py-1 font-medium", children: "My personal layout" }) : null
  ] });
}
function io({
  pageLabel: t,
  editingDevice: s,
  detectedDevice: i,
  pinnedDevice: n,
  scope: a,
  mode: l,
  isDirty: o,
  canUndo: r,
  canRedo: u,
  onUndo: c,
  onRedo: v,
  onCancel: I,
  onSave: S,
  onReset: m,
  onSelectEditingDevice: $,
  onSetPinnedDevice: D,
  onCopyFrom: O,
  onAdminTargetChange: y,
  onToggleShare: P,
  onForkToPersonal: E,
  onRevertToShared: H,
  onResetToAuto: _,
  primaryAction: j,
  extraActions: d,
  statusNote: C
}) {
  const [N, A] = f.useState(!1);
  f.useEffect(() => {
    const h = (R) => {
      const b = R.target;
      if (b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || !(R.metaKey || R.ctrlKey) || R.altKey) return;
      const x = R.key.toLowerCase();
      x === "z" && !R.shiftKey ? r && (R.preventDefault(), c()) : (x === "z" && R.shiftKey || x === "y" && !R.shiftKey) && u && (R.preventDefault(), v());
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [r, u, c, v]);
  const z = a.shareEnabled ? a.activeTarget === "shared" ? "Shared" : "My layout" : "Personal";
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "region",
      "aria-label": `Customize ${t}`,
      className: "fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-30 mx-auto max-w-4xl",
      children: /* @__PURE__ */ e.jsxs("div", { className: "pro-surface flex flex-col gap-2.5 rounded-[24px] p-2.5 shadow-[0_18px_48px_-12px_rgba(0,0,0,0.4)] ring-1 ring-black/10 backdrop-blur-xl dark:ring-white/15", children: [
        N ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-2.5 border-b border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] px-1 pb-2.5", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-col", children: [
              /* @__PURE__ */ e.jsxs("span", { className: "text-xs font-semibold", children: [
                "Customize ",
                t
              ] }),
              /* @__PURE__ */ e.jsx("span", { className: "text-[11px] text-muted", children: C || `Editing ${be[s]} layout${n ? ` · Screen pinned (${be[n]})` : ""}. Nothing is saved until Save.` })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
              d,
              m ? /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "ghost", onPress: m, className: "h-7 gap-1 text-xs", children: [
                /* @__PURE__ */ e.jsx(L, { icon: Xs, size: 13 }),
                "Reset"
              ] }) : null
            ] })
          ] }),
          /* @__PURE__ */ e.jsx(
            to,
            {
              editingDevice: s,
              detectedDevice: i,
              pinnedDevice: n,
              onSelectEditingDevice: $,
              onSetPinnedDevice: D,
              onCopyFrom: O
            }
          ),
          /* @__PURE__ */ e.jsx(
            so,
            {
              scope: a,
              mode: l,
              onAdminTargetChange: y,
              onToggleShare: P,
              onForkToPersonal: E,
              onRevertToShared: H,
              onResetToAuto: _
            }
          )
        ] }) : null,
        /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
          j ? /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "tertiary", onPress: j.onPress, className: "h-9 shrink-0 gap-1.5 rounded-full px-3 text-xs font-semibold", children: [
            /* @__PURE__ */ e.jsx(L, { icon: j.icon, size: 15 }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              j.label,
              j.badge !== void 0 && j.badge !== "" && j.badge !== 0 ? ` (${j.badge})` : ""
            ] })
          ] }) : null,
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-0.5", children: [
            /* @__PURE__ */ e.jsx(
              T,
              {
                isIconOnly: !0,
                size: "sm",
                variant: "ghost",
                isDisabled: !r,
                onPress: c,
                "aria-label": "Undo last edit",
                className: "size-9 min-w-0 rounded-full",
                children: /* @__PURE__ */ e.jsx(L, { icon: xa, size: 16 })
              }
            ),
            /* @__PURE__ */ e.jsx(
              T,
              {
                isIconOnly: !0,
                size: "sm",
                variant: "ghost",
                isDisabled: !u,
                onPress: v,
                "aria-label": "Redo last edit",
                className: "size-9 min-w-0 rounded-full",
                children: /* @__PURE__ */ e.jsx(L, { icon: ga, size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs(
            T,
            {
              size: "sm",
              variant: N ? "secondary" : "ghost",
              onPress: () => A((h) => !h),
              "aria-expanded": N,
              "aria-label": "Device, sharing and reset options",
              className: ne("h-9 min-w-0 gap-1.5 rounded-full px-2.5 text-xs", N && "text-[var(--accent)]"),
              children: [
                /* @__PURE__ */ e.jsx(L, { icon: Ke[s], size: 15 }),
                /* @__PURE__ */ e.jsx("span", { className: "hidden sm:inline", children: be[s] }),
                /* @__PURE__ */ e.jsxs("span", { className: "hidden md:inline text-muted", children: [
                  "· ",
                  l === "auto" ? "Auto" : "Custom",
                  " · ",
                  z
                ] }),
                /* @__PURE__ */ e.jsx(L, { icon: N ? Je : $e, size: 13, className: "text-muted" })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "ml-auto flex items-center gap-1.5", children: [
            /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "ghost", onPress: I, className: "h-9 rounded-full px-3 text-xs", children: "Cancel" }),
            /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "primary", onPress: S, isDisabled: !o, className: "h-9 rounded-full px-3.5 text-xs font-semibold", children: "Save" })
          ] })
        ] })
      ] })
    }
  );
}
f.createContext(void 0);
f.createContext(void 0);
const oi = [
  {
    label: "Home",
    items: [
      { id: "overview", label: "Overview", icon: Ss },
      { id: "rooms", label: "Rooms", icon: yn },
      { id: "energy", label: "Energy", icon: bn },
      { id: "security", label: "Security", icon: vn }
    ]
  },
  {
    label: "Life",
    items: [
      { id: "media", label: "Media", icon: Ls },
      { id: "mobility", label: "Mobility", icon: ks },
      { id: "health", label: "Health", icon: Un },
      { id: "vacuums", label: "Vacuums", icon: Ms }
    ]
  },
  {
    label: "System",
    items: [
      { id: "system", label: "System", icon: qn },
      { id: "network", label: "Network", icon: Bn },
      { id: "automations", label: "Automations", icon: jn },
      { id: "integrations", label: "Integrations", icon: va }
    ]
  }
], no = { id: "settings", label: "Settings", icon: It };
oi.reduce((t, s) => t + s.items.length, 0) + 1;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Global Event & Alert Center Store
 * Manages transient toasts, active persistent alerts, and critical emergency modals.
 */
const xe = Rt((t, s) => ({
  toasts: [],
  alerts: [],
  criticalAlert: null,
  isDrawerOpen: !1,
  addToast: (i) => {
    const n = i.id || `toast_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, a = {
      ...i,
      id: n,
      timestamp: Date.now(),
      durationMs: i.durationMs !== void 0 ? i.durationMs : 5e3
    };
    return t((l) => ({
      // Limit to 5 active toasts on screen at once to avoid clutter
      toasts: [a, ...l.toasts.filter((o) => o.id !== n)].slice(0, 5)
    })), n;
  },
  removeToast: (i) => {
    t((n) => ({
      toasts: n.toasts.filter((a) => a.id !== i)
    }));
  },
  clearAllToasts: () => {
    t({ toasts: [] });
  },
  addAlert: (i) => {
    const n = i.id || `alert_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, a = {
      ...i,
      id: n,
      timestamp: Date.now(),
      isRead: !1,
      isDismissed: !1
    };
    return t((l) => {
      const o = l.alerts.filter((r) => r.id !== n);
      return {
        alerts: [a, ...o]
      };
    }), n;
  },
  dismissAlert: async (i, n) => {
    t((l) => ({
      alerts: l.alerts.filter((o) => o.id !== i)
    })), s().removeToast(i);
    const a = n || (i.startsWith("pn_") ? i.replace("pn_", "") : null);
    if (a)
      try {
        await Ae.callService("persistent_notification", "dismiss", {
          notification_id: a
        });
      } catch (l) {
        console.warn(`[AlertStore] Failed to dismiss HA persistent_notification ${a}:`, l);
      }
  },
  clearAllAlerts: async () => {
    const i = s().alerts;
    t({ alerts: [], toasts: [] });
    for (const n of i) {
      const a = n.haNotificationId || (n.id.startsWith("pn_") ? n.id.replace("pn_", "") : null);
      if (a)
        try {
          await Ae.callService("persistent_notification", "dismiss", {
            notification_id: a
          });
        } catch {
        }
    }
  },
  markAllAsRead: () => {
    t((i) => ({
      alerts: i.alerts.map((n) => ({ ...n, isRead: !0 }))
    }));
  },
  triggerCriticalAlert: (i) => {
    const n = `crit_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, a = {
      ...i,
      id: n,
      timestamp: Date.now(),
      acknowledged: !1
    };
    t({ criticalAlert: a }), s().addAlert({
      id: n,
      title: i.title,
      message: i.message,
      severity: "critical",
      category: "hazard",
      entityId: i.entityId,
      areaName: i.areaName
    }), s().addToast({
      id: n,
      title: i.title,
      message: i.message,
      severity: "critical",
      category: "hazard",
      entityId: i.entityId,
      areaName: i.areaName,
      durationMs: 0
      // Keep on screen until acknowledged
    });
  },
  acknowledgeCriticalAlert: () => {
    t((i) => i.criticalAlert ? {
      criticalAlert: {
        ...i.criticalAlert,
        acknowledged: !0
      }
    } : { criticalAlert: null }), setTimeout(() => {
      t({ criticalAlert: null });
    }, 300);
  },
  setDrawerOpen: (i) => {
    t({ isDrawerOpen: i }), i && s().markAllAsRead();
  },
  toggleDrawer: () => {
    const i = !s().isDrawerOpen;
    s().setDrawerOpen(i);
  }
}));
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Shared state for one notification extraction pass. Each collector pushes into `items` and
 * records ids in `seenIds` so the same condition is never reported twice.
 */
function ao(t) {
  const s = t.entityRegistry || [], i = t.dismissedNotificationIds || [];
  return {
    ...t,
    entityRegistry: s,
    nativeNotifications: t.nativeNotifications || [],
    nativePersistentNotifications: t.nativePersistentNotifications || [],
    nativeRepairs: t.nativeRepairs || [],
    dismissedNotificationIds: i,
    items: [],
    dismissedSet: new Set(i),
    seenIds: /* @__PURE__ */ new Set(),
    registryMap: new Map(s.map((n) => [n.entity_id, n]))
  };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Software, firmware, HACS and Core updater notifications.
 */
function oo(t) {
  var j, d, C, N, A, z;
  const {
    items: s,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: o,
    entityRegistry: r,
    nativeNotifications: u,
    nativePersistentNotifications: c,
    nativeRepairs: v,
    dismissedNotificationIds: I,
    callHAService: S,
    dismissNotification: m,
    updateEntityState: $,
    installUpdate: D,
    skipUpdate: O,
    clearSkippedUpdate: y,
    storeAlerts: P
  } = t, E = /* @__PURE__ */ new Map();
  for (const h of l.update || [])
    E.set(h.entity_id, {
      entity_id: h.entity_id,
      name: h.name || h.entity_id,
      state: h.state,
      attributes: h.attributes || {}
    });
  for (const h of Object.values(o))
    (j = h == null ? void 0 : h.entity_id) != null && j.startsWith("update.") && !E.has(h.entity_id) && E.set(h.entity_id, {
      entity_id: h.entity_id,
      name: ((d = h.attributes) == null ? void 0 : d.friendly_name) || ((C = h.attributes) == null ? void 0 : C.title) || h.entity_id,
      state: h.state,
      attributes: h.attributes || {}
    });
  for (const h of E.values()) {
    const R = o[h.entity_id] || { state: h.state, attributes: h.attributes }, b = R.attributes || {}, x = R.state === "on" || R.state === "true", M = !!b.latest_version && b.latest_version !== b.installed_version, K = R.state && R.state !== "off" && R.state !== "unavailable" && R.state !== "unknown" && R.state !== "idle" && !!b.installed_version && R.state !== b.installed_version, q = b.latest_version || (K ? R.state : "1.0.1"), U = !!b.in_progress || R.state === "installing", oe = !!(b.skipped_version && (b.skipped_version === q || R.state === "off")), re = i.has(h.entity_id) || i.has(`skipped_${h.entity_id}`) || b.skipped_version && i.has(`skipped_${h.entity_id}_${b.skipped_version}`);
    if (oe && re)
      continue;
    if (x || M || K || U || oe) {
      const me = b.installed_version || "1.0.0", w = b.title || b.friendly_name || h.name, F = b.release_summary || "", se = b.release_url, ie = b.release_notes, de = a.get(h.entity_id);
      let ee = de == null ? void 0 : de.platform;
      if (!ee) {
        const ue = h.entity_id.toLowerCase();
        ue.includes("home_assistant") || ue.includes("core") ? ee = "homeassistant" : ue.includes("hacs") ? ee = "hacs" : ue.includes("zigbee2mqtt") ? ee = "zigbee2mqtt" : ue.includes("esphome") ? ee = "esphome" : ue.includes("tp_link") || ue.includes("tplink") ? ee = "tplink" : ue.includes("shelly") ? ee = "shelly" : ue.includes("wled") ? ee = "wled" : ue.includes("hue") ? ee = "hue" : ee = b.device_class || h.entity_id.replace(/^update\./, "").split("_")[0];
      }
      const X = b.source || (de != null && de.platform ? de.platform.toUpperCase() : "Home Assistant"), Q = b.entity_picture || ((N = b.data) == null ? void 0 : N.image) || b.image;
      n.add(h.entity_id), s.push({
        id: h.entity_id,
        entity_id: h.entity_id,
        category: "update",
        severity: "update",
        title: U ? `Installing: ${w}` : oe ? `Skipped: ${w}` : w,
        message: U ? `Installing update to version ${q}... Please do not reboot your system.` : F,
        installedVersion: me,
        latestVersion: q,
        releaseSummary: F,
        releaseUrl: se,
        releaseNotes: ie,
        domain: ee,
        source: X,
        image: Q,
        inProgress: U,
        updatePercentage: typeof b.update_percentage == "number" ? b.update_percentage : void 0,
        skippedVersion: b.skipped_version || null,
        autoUpdate: !!b.auto_update,
        createdAt: b.release_date || R.last_updated,
        dismissable: oe,
        onDismiss: oe ? () => {
          m(h.entity_id), m(`skipped_${h.entity_id}`), b.skipped_version && m(`skipped_${h.entity_id}_${b.skipped_version}`);
        } : void 0,
        actions: [
          ...U ? [] : oe ? [
            {
              id: "unskip",
              label: "Unskip Update",
              variant: "secondary",
              onClick: async () => {
                y ? await y(h.entity_id) : (await S("update", "clear_skipped", { entity_id: h.entity_id }, { entity_id: h.entity_id }), $ && $(h.entity_id, "on", { skipped_version: null })), pe.getState().restoreNotification(h.entity_id);
              }
            }
          ] : [
            {
              id: "install",
              label: "Install Now",
              variant: "primary",
              onClick: async () => {
                D ? await D(h.entity_id) : ($ && $(h.entity_id, "installing", { in_progress: !0, update_percentage: 20 }), await S("update", "install", { backup: !1, entity_id: h.entity_id }, { entity_id: h.entity_id }));
              }
            },
            {
              id: "skip",
              label: "Skip Version",
              variant: "ghost",
              onClick: async () => {
                O ? await O(h.entity_id) : (await S("update", "skip", { entity_id: h.entity_id }, { entity_id: h.entity_id }), $ && $(h.entity_id, "off", { skipped_version: q }));
              }
            }
          ],
          ...se ? [
            {
              id: "release_notes",
              label: "Release Notes",
              variant: "ghost",
              onClick: () => {
                Ee(se);
              }
            }
          ] : []
        ]
      });
    }
  }
  const H = o["sensor.hacs"];
  if (H && (Number(H.state) > 0 || Array.isArray((A = H.attributes) == null ? void 0 : A.repositories) && H.attributes.repositories.length > 0)) {
    const h = Array.isArray((z = H.attributes) == null ? void 0 : z.repositories) ? H.attributes.repositories : [];
    for (const R of h) {
      const b = `hacs_update_${R.name || R.display_name || Math.random().toString(36).substring(7)}`;
      if (n.has(b)) continue;
      n.add(b);
      const x = R.display_name || R.name || "HACS Integration", M = R.installed_version || "Installed", K = R.available_version || "Latest", q = R.description || `HACS update available for ${x}`, U = R.release_notes || R.changelog || R.description, oe = R.name && R.name.includes("/") ? `https://github.com/${R.name}/releases` : void 0;
      let re = R.domain;
      if (!re && R.name) {
        const V = R.name.split("/");
        re = V[V.length - 1];
      }
      re || (re = "hacs"), s.push({
        id: b,
        entity_id: "sensor.hacs",
        category: "update",
        severity: "update",
        title: `HACS: ${x}`,
        message: q,
        installedVersion: M,
        latestVersion: K,
        releaseSummary: q,
        releaseNotes: U,
        releaseUrl: oe,
        domain: re,
        source: "HACS",
        createdAt: H.last_updated,
        dismissable: !1,
        actions: [
          ...R.name && R.name.includes("/") ? [
            {
              id: `hacs_notes_${R.name}`,
              label: "View Repository",
              variant: "ghost",
              onClick: () => {
                Ee(`https://github.com/${R.name}`);
              }
            }
          ] : []
        ]
      });
    }
  }
  const _ = o["binary_sensor.updater"];
  if (_ && (_.state === "on" || _.state === "true")) {
    const h = "ha_updater_binary_sensor";
    if (!n.has(h)) {
      n.add(h);
      const R = _.attributes || {}, b = R.newest_version || "Latest", x = R.release_notes;
      s.push({
        id: h,
        entity_id: "binary_sensor.updater",
        category: "update",
        severity: "update",
        title: "Home Assistant Core Update Available",
        message: x || `Home Assistant ${b} is ready to install.`,
        latestVersion: b,
        releaseNotes: typeof x == "string" ? x : void 0,
        releaseUrl: typeof x == "string" && x.startsWith("http") ? x : "https://www.home-assistant.io/latest-blogs/",
        domain: "homeassistant",
        source: "Home Assistant Core",
        createdAt: _.last_updated,
        dismissable: !1,
        actions: [
          ...x ? [
            {
              id: "ha_updater_notes",
              label: "Release Notes",
              variant: "ghost",
              onClick: () => {
                Ee(typeof x == "string" && x.startsWith("http") ? x : "https://www.home-assistant.io/latest-blogs/");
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
function ro(t) {
  var _;
  const {
    items: s,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: o,
    entityRegistry: r,
    nativeNotifications: u,
    nativePersistentNotifications: c,
    nativeRepairs: v,
    dismissedNotificationIds: I,
    callHAService: S,
    dismissNotification: m,
    updateEntityState: $,
    installUpdate: D,
    skipUpdate: O,
    clearSkippedUpdate: y,
    storeAlerts: P
  } = t, E = [...u, ...c];
  for (const j of E) {
    const d = j.notification_id || `ha_notif_${j.title || ""}`;
    if (n.has(d) || i.has(d)) continue;
    n.add(d);
    const C = j.title || "Home Assistant Notification", N = j.message || "Notification received from Home Assistant.", A = j.created_at, z = C.toLowerCase().includes("restart") || N.toLowerCase().includes("restart") || C.toLowerCase().includes("reboot") || N.toLowerCase().includes("reboot"), h = j.domain || (z ? "homeassistant" : void 0), R = j.source || (z ? "Home Assistant" : void 0);
    s.push({
      id: d,
      entity_id: `persistent_notification.${d}`,
      category: z ? "restart" : "persistent_notification",
      severity: z ? "warning" : "info",
      title: C,
      message: N,
      domain: h,
      source: R,
      createdAt: A,
      dismissable: !0,
      actions: [
        ...z ? [
          {
            id: `restart_${d}`,
            label: "Restart Now",
            variant: "primary",
            onClick: async () => {
              await S("homeassistant", "restart", {}).catch(() => {
              }), await S("persistent_notification", "dismiss", { notification_id: j.notification_id }).catch(() => {
              }), m(d);
            }
          }
        ] : [],
        {
          id: "dismiss",
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await S("persistent_notification", "dismiss", { notification_id: j.notification_id }), m(d);
          }
        }
      ],
      onDismiss: async () => {
        await S("persistent_notification", "dismiss", { notification_id: j.notification_id }), m(d);
      }
    });
  }
  const H = Object.values(o).filter(
    (j) => j.entity_id.startsWith("persistent_notification.") && j.state !== "dismissed"
  );
  for (const j of H) {
    const d = j.attributes.notification_id || j.entity_id;
    if (n.has(d) || n.has(j.entity_id) || i.has(d) || i.has(j.entity_id)) continue;
    n.add(d), n.add(j.entity_id);
    const C = j.attributes.title || j.attributes.friendly_name || "Home Assistant Notification", N = j.attributes.message || "System notification received.", A = ((_ = j.attributes.data) == null ? void 0 : _.image) || j.attributes.image || j.attributes.entity_picture || j.attributes.image_url, z = j.attributes.created_at || j.last_updated, h = C.toLowerCase().includes("restart") || N.toLowerCase().includes("restart") || C.toLowerCase().includes("reboot") || N.toLowerCase().includes("reboot"), R = j.attributes.domain || (h ? "homeassistant" : void 0), b = j.attributes.domain || (h ? "Home Assistant" : void 0);
    s.push({
      id: d,
      entity_id: j.entity_id,
      category: h ? "restart" : "persistent_notification",
      severity: h ? "warning" : "info",
      title: C,
      message: N,
      image: A,
      domain: R,
      source: b,
      createdAt: z,
      dismissable: !0,
      actions: [
        ...h ? [
          {
            id: `restart_${d}`,
            label: "Restart Now",
            variant: "primary",
            onClick: async () => {
              await S("homeassistant", "restart", {}).catch(() => {
              }), await S("persistent_notification", "dismiss", { notification_id: d }).catch(() => {
              }), m(d), m(j.entity_id);
            }
          }
        ] : [],
        {
          id: "dismiss",
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await S("persistent_notification", "dismiss", { notification_id: d }), m(d), m(j.entity_id), $ && $(j.entity_id, "dismissed");
          }
        }
      ],
      onDismiss: async () => {
        await S("persistent_notification", "dismiss", { notification_id: d }), m(d), m(j.entity_id), $ && $(j.entity_id, "dismissed");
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
function lo(t) {
  var H, _, j;
  const {
    items: s,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: o,
    entityRegistry: r,
    nativeNotifications: u,
    nativePersistentNotifications: c,
    nativeRepairs: v,
    dismissedNotificationIds: I,
    callHAService: S,
    dismissNotification: m,
    updateEntityState: $,
    installUpdate: D,
    skipUpdate: O,
    clearSkippedUpdate: y,
    storeAlerts: P
  } = t;
  for (const d of v) {
    const C = d.issue_id || `repair_${d.domain}_${d.translation_key || ""}`;
    if (n.has(C) || i.has(C)) continue;
    n.add(C);
    const N = d.title || (d.translation_key ? d.translation_key.replace(/_/g, " ") : `${d.domain} Repair Issue`), A = d.message || `An issue was detected with integration ${d.domain}. Review the configuration or integration instructions.`, z = d.severity || "warning", h = z === "critical" ? "critical" : z === "error" ? "error" : "warning", R = d.learn_more_url, b = C.toLowerCase().includes("restart") || C.toLowerCase().includes("reboot") || N.toLowerCase().includes("restart") || A.toLowerCase().includes("restart") || N.toLowerCase().includes("reboot") || A.toLowerCase().includes("reboot"), x = [
      ...b ? [
        {
          id: `restart_${C}`,
          label: "Restart Now",
          variant: "primary",
          onClick: async () => {
            m(C), await S("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant is restarting to apply updates...",
                details: { issue_id: C }
              }
            }));
          }
        }
      ] : d.is_fixable !== !1 ? [
        {
          id: `fix_${C}`,
          label: "Fix Issue",
          variant: "primary",
          onClick: async () => {
            R && Ee(R), await Ae.ignoreRepairIssue(d.domain, d.issue_id).catch(() => {
            }), pe.setState((q) => ({
              nativeRepairs: q.nativeRepairs.filter((U) => U.issue_id !== d.issue_id)
            })), m(C);
          }
        }
      ] : [],
      ...R && !b ? [
        {
          id: `guide_${C}`,
          label: "Documentation",
          variant: "ghost",
          onClick: () => {
            Ee(R);
          }
        }
      ] : [],
      {
        id: `ignore_${C}`,
        label: "Ignore Issue",
        variant: "ghost",
        onClick: async () => {
          await Ae.ignoreRepairIssue(d.domain, d.issue_id).catch(() => {
          }), pe.setState((q) => ({
            nativeRepairs: q.nativeRepairs.filter((U) => U.issue_id !== d.issue_id)
          })), m(C);
        }
      }
    ], M = d.issue_domain || (d.domain !== "hacs" ? d.domain : void 0) || ((H = d.translation_placeholders) == null ? void 0 : H.domain) || ((_ = d.translation_placeholders) == null ? void 0 : _.integration) || d.domain, K = d.domain ? d.domain.toLowerCase() === "hacs" ? "HACS" : d.domain : void 0;
    s.push({
      id: C,
      entity_id: `repair.${d.domain}_${d.issue_id}`,
      category: b ? "restart" : "repair",
      severity: h,
      title: N,
      message: A,
      issueId: C,
      learnMoreUrl: R,
      isFixable: d.is_fixable !== !1,
      domain: M,
      source: K,
      createdAt: d.created,
      dismissable: !0,
      actions: x,
      onDismiss: async () => {
        await Ae.ignoreRepairIssue(d.domain, d.issue_id).catch(() => {
        }), pe.setState((q) => ({
          nativeRepairs: q.nativeRepairs.filter((U) => U.issue_id !== d.issue_id)
        })), m(C);
      }
    });
  }
  const E = Object.values(o).filter(
    (d) => d.entity_id.startsWith("repair.") && d.state !== "dismissed" && d.state !== "ignored"
  );
  for (const d of E) {
    const C = d.attributes.issue_id || d.entity_id;
    if (n.has(C) || n.has(d.entity_id) || i.has(C) || i.has(d.entity_id)) continue;
    n.add(C), n.add(d.entity_id);
    const N = d.attributes.title || d.attributes.friendly_name || "Home Assistant System Issue", A = d.attributes.message || "A system repair or configuration migration is recommended.", z = d.attributes.severity || "warning", h = z === "critical" ? "critical" : z === "error" ? "error" : "warning", R = d.attributes.learn_more_url, b = C.toLowerCase().includes("restart") || C.toLowerCase().includes("reboot") || N.toLowerCase().includes("restart") || A.toLowerCase().includes("restart") || N.toLowerCase().includes("reboot") || A.toLowerCase().includes("reboot"), x = [
      ...b ? [
        {
          id: `restart_${C}`,
          label: "Restart Now",
          variant: "primary",
          onClick: async () => {
            m(C), m(d.entity_id), $ && $(d.entity_id, "dismissed"), await S("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant is restarting to apply updates...",
                details: { entity_id: d.entity_id }
              }
            }));
          }
        }
      ] : d.attributes.is_fixable !== !1 ? [
        {
          id: `fix_${C}`,
          label: "Fix Issue",
          variant: "primary",
          onClick: async () => {
            R && Ee(R);
            const U = d.attributes.issue_domain || d.attributes.domain || d.entity_id.replace(/^repair\./, "").split("_")[0];
            await Ae.ignoreRepairIssue(U, C).catch(() => {
            }), m(C), m(d.entity_id), $ && $(d.entity_id, "dismissed");
          }
        }
      ] : [],
      ...R && !b ? [
        {
          id: `guide_${C}`,
          label: "Documentation",
          variant: "ghost",
          onClick: () => {
            Ee(R);
          }
        }
      ] : [],
      {
        id: `ignore_${C}`,
        label: "Ignore Issue",
        variant: "ghost",
        onClick: async () => {
          const U = d.attributes.issue_domain || d.attributes.domain || d.entity_id.replace(/^repair\./, "").split("_")[0];
          await Ae.ignoreRepairIssue(U, C).catch(() => {
          }), m(C), m(d.entity_id), $ && $(d.entity_id, "ignored");
        }
      }
    ], M = d.attributes.issue_domain || (d.attributes.domain !== "hacs" ? d.attributes.domain : void 0) || d.attributes.domain, K = d.attributes.domain ? d.attributes.domain.toLowerCase() === "hacs" ? "HACS" : d.attributes.domain : void 0, q = d.attributes.entity_picture || ((j = d.attributes.data) == null ? void 0 : j.image);
    s.push({
      id: C,
      entity_id: d.entity_id,
      category: b ? "restart" : "repair",
      severity: h,
      title: N,
      message: A,
      issueId: C,
      learnMoreUrl: R,
      isFixable: d.attributes.is_fixable !== !1,
      domain: M,
      source: K,
      image: q,
      createdAt: d.last_updated,
      dismissable: !0,
      actions: x,
      onDismiss: async () => {
        const U = d.attributes.issue_domain || d.attributes.domain || d.entity_id.replace(/^repair\./, "").split("_")[0];
        await Ae.ignoreRepairIssue(U, C).catch(() => {
        }), m(C), m(d.entity_id), $ && $(d.entity_id, "ignored");
      }
    });
  }
}
function co(t) {
  const {
    items: s,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: o,
    entityRegistry: r,
    nativeNotifications: u,
    nativePersistentNotifications: c,
    nativeRepairs: v,
    dismissedNotificationIds: I,
    callHAService: S,
    dismissNotification: m,
    updateEntityState: $,
    installUpdate: D,
    skipUpdate: O,
    clearSkippedUpdate: y,
    storeAlerts: P
  } = t;
  for (const E of Object.values(o)) {
    if (!E || !E.entity_id) continue;
    const H = E.entity_id.toLowerCase(), _ = E.attributes || {}, j = String(_.device_class || "").toLowerCase(), d = _.friendly_name || E.entity_id, C = d.toLowerCase();
    if (!((H.startsWith("binary_sensor.") || H.startsWith("sensor.")) && (j === "restart" || j === "reboot" || H.includes("restart_required") || H.includes("reboot_required") || C.includes("restart required") || C.includes("reboot required") || !!_.restart_required || !!_.reboot_required)) || !(E.state === "on" || E.state === "problem" || E.state === "restart_required" || E.state === "reboot_required" || E.state === "true") || n.has(E.entity_id) || i.has(E.entity_id)) continue;
    n.add(E.entity_id);
    const z = H.includes("reboot") || C.includes("reboot"), h = a.get(E.entity_id), R = (h == null ? void 0 : h.platform) || (H.includes("hacs") ? "hacs" : "homeassistant");
    s.push({
      id: E.entity_id,
      entity_id: E.entity_id,
      category: "restart",
      severity: "warning",
      title: z ? `Reboot Required: ${d}` : `Restart Required: ${d}`,
      message: _.message || `${d} indicates a system restart is required to apply configuration changes or update packages.`,
      domain: R,
      source: h != null && h.platform ? h.platform.toUpperCase() : "Home Assistant",
      createdAt: E.last_updated,
      dismissable: !0,
      actions: [
        {
          id: `restart_${E.entity_id}`,
          label: z ? "Reboot Now" : "Restart Now",
          variant: "primary",
          onClick: async () => {
            m(E.entity_id), z ? await S("hassio", "host_reboot", {}).catch(async () => {
              await S("homeassistant", "restart", {}).catch(() => {
              });
            }) : await S("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant restart triggered...",
                details: { entity_id: E.entity_id }
              }
            }));
          }
        },
        {
          id: `dismiss_${E.entity_id}`,
          label: "Later",
          variant: "ghost",
          onClick: () => {
            m(E.entity_id);
          }
        }
      ],
      onDismiss: () => {
        m(E.entity_id);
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
function uo(t) {
  var h, R, b, x, M, K, q, U, oe, re, V, me, w, F, se, ie, de, ee, X, Q, ue, Ce, le;
  const {
    items: s,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: o,
    entityRegistry: r,
    nativeNotifications: u,
    nativePersistentNotifications: c,
    nativeRepairs: v,
    dismissedNotificationIds: I,
    callHAService: S,
    dismissNotification: m,
    updateEntityState: $,
    installUpdate: D,
    skipUpdate: O,
    clearSkippedUpdate: y,
    storeAlerts: P
  } = t, E = l.binary_sensor || [], H = E.filter(
    (k) => wn(k) && (k.state === "on" || k.state === "wet" || k.state === "detected")
  );
  for (const k of H) {
    const W = (h = a.get(k.entity_id)) == null ? void 0 : h.platform;
    s.push({
      id: `alert_leak_${k.entity_id}`,
      entity_id: k.entity_id,
      category: "hazard",
      severity: "critical",
      title: `Water Leak: ${k.name}`,
      message: `Moisture detected in ${((R = k.area) == null ? void 0 : R.name) || "Home"}. Immediate inspection recommended to prevent water damage.`,
      areaName: (b = k.area) == null ? void 0 : b.name,
      sensorType: "leak",
      domain: W,
      source: ((x = k.area) == null ? void 0 : x.name) || "Water Sensor",
      createdAt: k.attributes.last_triggered,
      dismissable: !1
    });
  }
  const _ = E.filter(
    (k) => (k.attributes.device_class === "smoke" || k.attributes.device_class === "gas" || k.attributes.device_class === "carbon_monoxide" || k.entity_id.includes("smoke")) && (k.state === "on" || k.state === "detected" || k.state === "smoke")
  );
  for (const k of _) {
    const W = (M = a.get(k.entity_id)) == null ? void 0 : M.platform;
    s.push({
      id: `alert_smoke_${k.entity_id}`,
      entity_id: k.entity_id,
      category: "hazard",
      severity: "critical",
      title: `Smoke/Gas: ${k.name}`,
      message: `Hazardous environment detected in ${((K = k.area) == null ? void 0 : K.name) || "Home"}. Ensure immediate safety and ventilation.`,
      areaName: (q = k.area) == null ? void 0 : q.name,
      sensorType: "smoke",
      domain: W,
      source: ((U = k.area) == null ? void 0 : U.name) || "Smoke Detector",
      createdAt: k.attributes.last_triggered,
      dismissable: !1
    });
  }
  const j = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set();
  for (const [k, W] of a.entries())
    k.startsWith("device_tracker.") && W.device_id && j.add(W.device_id);
  for (const [k, W] of Object.entries(o)) {
    const p = String(((oe = W.attributes) == null ? void 0 : oe.device_class) || "").toLowerCase().trim(), G = String(((re = W.attributes) == null ? void 0 : re.unit_of_measurement) || "").toLowerCase().trim();
    if (p === "power" || p === "energy" || p === "apparent_power" || p === "reactive_power" || G === "w" || G === "kw" || G === "mw" || G === "kwh" || G === "wh") {
      const J = a.get(k);
      J != null && J.device_id && d.add(J.device_id);
    }
  }
  const C = Object.values(l).flat(), N = /* @__PURE__ */ new Map();
  for (const k of C) {
    if (typeof k.batteryPct != "number" || k.batteryPct > 15 || k.batteryPct < 0 || !_n(k) || k.domain === "person" || k.domain === "device_tracker" || k.device_id && (j.has(k.device_id) || d.has(k.device_id))) continue;
    if (k.domain === "sensor") {
      const G = String(((V = k.attributes) == null ? void 0 : V.device_class) || "").toLowerCase().trim(), J = String(((me = k.attributes) == null ? void 0 : me.unit_of_measurement) || "").toLowerCase().trim();
      if (G !== "battery" || J !== "%") continue;
    }
    const W = k.device_id || k.entity_id, p = N.get(W);
    if (!p)
      N.set(W, { entity: k, batteryPct: k.batteryPct, allEntities: [k] });
    else {
      p.allEntities.push(k);
      const G = k.domain === "sensor" && (((w = k.attributes) == null ? void 0 : w.device_class) === "battery" || k.entity_id.includes("battery")), J = p.entity.domain === "sensor" && (((F = p.entity.attributes) == null ? void 0 : F.device_class) === "battery" || p.entity.entity_id.includes("battery"));
      G && !J && (p.entity = k, p.batteryPct = k.batteryPct);
    }
  }
  const A = Array.from(N.entries()).sort((k, W) => k[1].batteryPct - W[1].batteryPct);
  for (const [k, { entity: W, batteryPct: p, allEntities: G }] of A) {
    const J = `battery_${k}`;
    if (i.has(J) || i.has(`battery_${W.entity_id}`) || W.device_id && i.has(`battery_${W.device_id}`) || G.some((fe) => i.has(`battery_${fe.entity_id}`))) continue;
    const he = ((se = W.device) == null ? void 0 : se.name_by_user) || ((ie = W.device) == null ? void 0 : ie.name);
    let we = W.name;
    const Se = (W.name || "").toLowerCase().trim();
    (Se === "battery" || Se === "battery level" || Se === "level") && he ? we = he : he && !Se.includes(he.toLowerCase()) && (we = `${he} (${W.name})`);
    const Te = (de = a.get(W.entity_id)) == null ? void 0 : de.platform;
    if (s.push({
      id: J,
      entity_id: W.entity_id,
      category: "battery",
      severity: "warning",
      title: `${we} (${p}%)`,
      message: `${he || we} battery is critically low at ${p}%. Please replace or charge soon.`,
      areaName: (ee = W.area) == null ? void 0 : ee.name,
      batteryLevel: p,
      sensorType: "battery",
      domain: Te,
      source: ((X = W.area) == null ? void 0 : X.name) || "Battery Sensor",
      createdAt: void 0,
      // filled with a stable first-seen time by extractHANotifications
      dismissable: !0,
      onDismiss: () => {
        m(J), m(`battery_${W.entity_id}`), W.device_id && m(`battery_${W.device_id}`);
        for (const fe of G)
          m(`battery_${fe.entity_id}`);
      }
    }), s.filter((fe) => fe.category === "battery").length >= 3)
      break;
  }
  const z = E.filter(
    (k) => (k.attributes.device_class === "problem" || k.attributes.device_class === "tamper") && (k.state === "on" || k.state === "problem" || k.state === "tampered")
  );
  for (const k of z) {
    const W = `alert_prob_${k.entity_id}`;
    if (n.has(W) || i.has(W)) continue;
    n.add(W);
    const p = k.attributes.device_class === "tamper" || k.state === "tampered", G = (Q = a.get(k.entity_id)) == null ? void 0 : Q.platform;
    s.push({
      id: W,
      entity_id: k.entity_id,
      category: p ? "security" : "hazard",
      severity: "warning",
      title: p ? `Tamper Warning: ${k.name}` : `Hardware Fault: ${k.name}`,
      message: p ? `Tamper sensor triggered on ${k.name} in ${((ue = k.area) == null ? void 0 : ue.name) || "Home"}.` : `Diagnostic problem detected on ${k.name}. Review device state and logs.`,
      areaName: (Ce = k.area) == null ? void 0 : Ce.name,
      domain: G,
      source: ((le = k.area) == null ? void 0 : le.name) || "Diagnostic",
      createdAt: k.attributes.last_triggered,
      dismissable: !0,
      onDismiss: () => {
        m(W), m(k.entity_id);
      }
    });
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * What counts as an emergency (full-screen alert + chime). Pure, no stores.
 *
 * Only binary sensors that are on, and a triggered alarm panel. Lights, switches, sensors and
 * other domains never qualify: a camera floodlight ("light.garage_floodlight") turning on used
 * to read as "flood" and raise a water-leak emergency (owner report, 2026-11-19).
 */
const mo = {
  smoke: "smoke",
  gas: "gas",
  carbon_monoxide: "co",
  co: "co",
  moisture: "moisture",
  safety: "safety"
}, fo = /(^|[^a-z])(leak|water_leak|flood|flooding|overflow)([^a-z]|$)/, po = /(^|[^a-z])(smoke|smoke_detector)([^a-z]|$)/;
function ho(t, s, i = {}, n = "") {
  const a = t.split(".")[0];
  if (a === "alarm_control_panel") return s === "triggered" ? "alarm" : null;
  if (a !== "binary_sensor" || s !== "on") return null;
  const l = String(i.friendly_name ?? n ?? "");
  if (Es({ entity_id: t, attributes: i, name: l })) return null;
  const o = String(i.device_class ?? "").toLowerCase();
  if (o) return mo[o] ?? null;
  const r = `${t.toLowerCase()} ${l.toLowerCase()}`;
  return fo.test(r) ? "moisture" : po.test(r) ? "smoke" : null;
}
const xo = {
  smoke: "SMOKE DETECTED",
  gas: "GAS LEAK DETECTED",
  co: "CARBON MONOXIDE DETECTED",
  moisture: "WATER LEAK DETECTED",
  safety: "SAFETY HAZARD TRIGGERED",
  alarm: "INTRUSION ALARM TRIGGERED"
};
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Global Event & Alert Interception Pipeline
 * Monitors real-time Home Assistant WebSocket events, critical state changes,
 * and persistent notifications, dispatching alerts to useAlertStore.
 */
const hs = /* @__PURE__ */ new Map(), xs = /* @__PURE__ */ new Map();
function go() {
  if (!(typeof window > "u"))
    try {
      const t = window.AudioContext || window.webkitAudioContext;
      if (!t) return;
      const s = new t();
      [0, 0.2, 0.4].forEach((i) => {
        const n = s.createOscillator(), a = s.createGain();
        n.type = "sawtooth", n.frequency.setValueAtTime(880, s.currentTime + i), a.gain.setValueAtTime(0.15, s.currentTime + i), a.gain.exponentialRampToValueAtTime(1e-3, s.currentTime + i + 0.15), n.connect(a), a.connect(s.destination), n.start(s.currentTime + i), n.stop(s.currentTime + i + 0.18);
      });
    } catch {
    }
}
class yo {
  constructor() {
    this.isInitialized = !1;
  }
  /**
   * Initializes WebSocket subscriptions and listeners
   */
  initialize() {
    if (this.isInitialized) return;
    this.isInitialized = !0;
    const s = pe.getState().nativeNotifications;
    s && s.length > 0 && this.syncNativePersistentNotifications(s);
  }
  /**
   * Syncs array of persistent notifications from Home Assistant backend,
   * adding new ones and pruning stale ones that were cleared or dismissed on HA.
   */
  syncNativePersistentNotifications(s) {
    if (!Array.isArray(s)) return;
    const i = new Set(s.map((n) => n.notification_id));
    xe.setState((n) => ({
      alerts: n.alerts.filter((a) => {
        if (a.category !== "persistent_notification") return !0;
        const l = a.haNotificationId || (a.id.startsWith("pn_") ? a.id.replace("pn_", "") : null);
        return l ? i.has(l) : !1;
      })
    })), s.forEach((n) => {
      const a = `pn_${n.notification_id}`;
      xe.getState().addAlert({
        id: a,
        title: n.title || "Persistent Notification",
        message: n.message || "",
        severity: "info",
        category: "persistent_notification",
        haNotificationId: n.notification_id
      });
    });
  }
  /**
   * Evaluates state_changed event from HA WebSocket
   */
  evaluateStateChange(s, i, n) {
    var y, P, E, H, _, j, d;
    if (!s || !i) return;
    const a = hs.get(s), l = (n == null ? void 0 : n.state) || (a == null ? void 0 : a.state), o = i.state;
    if (hs.set(s, {
      state: o,
      timestamp: Date.now()
    }), l === o || o === "unavailable" || o === "unknown") return;
    const r = !l, u = (y = pe.getState().resolvedEntities) == null ? void 0 : y[s], c = ((P = u == null ? void 0 : u.area) == null ? void 0 : P.name) || "", v = ((E = i.attributes) == null ? void 0 : E.friendly_name) || (u == null ? void 0 : u.name) || s, I = String(((H = i.attributes) == null ? void 0 : H.device_class) || "").toLowerCase();
    if (s.startsWith("persistent_notification.")) {
      if (o !== "not_notifying") {
        const C = ((_ = i.attributes) == null ? void 0 : _.notification_id) || s.replace("persistent_notification.", ""), N = `pn_${C}`, A = ((j = i.attributes) == null ? void 0 : j.title) || "System Notification", z = ((d = i.attributes) == null ? void 0 : d.message) || v;
        xe.getState().addAlert({
          id: N,
          title: A,
          message: z,
          severity: "info",
          category: "persistent_notification",
          haNotificationId: C
        }), xe.getState().addToast({
          id: N,
          title: A,
          message: z,
          severity: "info",
          category: "persistent_notification",
          haNotificationId: C,
          durationMs: 6e3
        });
      }
      return;
    }
    const S = { entity_id: s, attributes: i.attributes || {}, name: v };
    if (Es(S)) {
      const C = xe.getState().criticalAlert;
      C && C.entityId === s && xe.getState().acknowledgeCriticalAlert();
      return;
    }
    const m = ho(s, o, i.attributes || {}, v);
    if (m) {
      const C = xs.get(s) || 0;
      if (Date.now() - C < 1e4) return;
      xs.set(s, Date.now());
      const N = m, A = xo[m], z = c ? `${v} has detected a hazard in ${c}!` : `${v} has been triggered!`;
      go(), xe.getState().triggerCriticalAlert({
        entityId: s,
        title: A,
        message: z,
        sensorType: N,
        areaName: c
      });
      return;
    }
    if (r) return;
    if (s.startsWith("lock.")) {
      l === "locked" && o === "unlocked" ? xe.getState().addToast({
        title: `${v} Unlocked`,
        message: c ? `Unlocked in ${c}` : "Door lock opened",
        severity: "warning",
        category: "security",
        iconType: "lock_open",
        entityId: s,
        areaName: c,
        durationMs: 5e3
      }) : l === "unlocked" && o === "locked" && xe.getState().addToast({
        title: `${v} Locked`,
        message: c ? `Secured in ${c}` : "Door lock engaged",
        severity: "info",
        category: "security",
        iconType: "lock",
        entityId: s,
        areaName: c,
        durationMs: 4e3
      });
      return;
    }
    if (s.startsWith("binary_sensor.") && (I === "door" || I === "garage_door" || I === "window" || I === "opening")) {
      if (l === "off" && o === "on") {
        const C = I === "window" ? "window" : I === "garage_door" ? "garage" : "door";
        xe.getState().addToast({
          title: `${v} Opened`,
          message: c ? `Located in ${c}` : "Entry contact opened",
          severity: "info",
          category: "security",
          iconType: C,
          entityId: s,
          areaName: c,
          durationMs: 4500
        });
      }
      return;
    }
    if (s.startsWith("cover.") && (I === "garage" || s.includes("garage") || v.toLowerCase().includes("garage"))) {
      l === "closed" && o === "open" && xe.getState().addToast({
        title: `${v} Opened`,
        message: c ? `Garage door opened in ${c}` : "Cover is fully open",
        severity: "warning",
        category: "security",
        iconType: "garage",
        entityId: s,
        areaName: c,
        durationMs: 5e3
      });
      return;
    }
    const $ = s.toLowerCase(), D = v.toLowerCase();
    if ($.includes("washer") || $.includes("dryer") || $.includes("laundry") || $.includes("dishwasher") || D.includes("washer") || D.includes("dryer") || D.includes("laundry") || D.includes("dishwasher")) {
      (l === "on" || l === "running" || l === "active") && (o === "off" || o === "idle" || o === "finished" || o === "ready") && xe.getState().addToast({
        title: `${v} Finished`,
        message: c ? `Cycle complete in ${c}. Ready to unload.` : "Cycle finished.",
        severity: "info",
        category: "appliance",
        iconType: "appliance",
        entityId: s,
        areaName: c,
        durationMs: 6e3
      });
      return;
    }
  }
  /**
   * Action Dispatcher: Dismisses an alert and invokes HA backend service
   */
  async dismissAlert(s, i) {
    await xe.getState().dismissAlert(s, i);
  }
}
const gs = new yo();
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * HA `alert.*` entities and alerts from the in-app alert store.
 */
function bo(t) {
  var H;
  const {
    items: s,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: o,
    entityRegistry: r,
    nativeNotifications: u,
    nativePersistentNotifications: c,
    nativeRepairs: v,
    dismissedNotificationIds: I,
    callHAService: S,
    dismissNotification: m,
    updateEntityState: $,
    installUpdate: D,
    skipUpdate: O,
    clearSkippedUpdate: y,
    storeAlerts: P
  } = t, E = Object.values(o).filter(
    (_) => _.entity_id.startsWith("alert.") && _.state !== "idle" && _.state !== "off"
  );
  for (const _ of E) {
    if (n.has(_.entity_id) || i.has(_.entity_id)) continue;
    n.add(_.entity_id);
    const j = _.attributes || {}, d = j.title || j.friendly_name || _.entity_id, C = j.message || "Home Assistant alert is actively triggering.", N = (j.severity || "warning").toLowerCase(), A = N === "critical" ? "critical" : N === "error" ? "error" : "warning", z = (H = a.get(_.entity_id)) == null ? void 0 : H.platform;
    s.push({
      id: _.entity_id,
      entity_id: _.entity_id,
      category: "alert",
      severity: A,
      title: d,
      message: C,
      domain: z,
      source: j.friendly_name || "System Alert",
      createdAt: j.last_triggered || _.last_updated,
      dismissable: !0,
      actions: [
        {
          id: `ack_${_.entity_id}`,
          label: "Acknowledge",
          variant: "primary",
          onClick: async () => {
            await S("alert", "acknowledge", { entity_id: _.entity_id }, { entity_id: _.entity_id }).catch(() => {
            }), m(_.entity_id), $ && $(_.entity_id, "off", { acknowledged: !0 });
          }
        },
        {
          id: `dismiss_${_.entity_id}`,
          label: "Dismiss",
          variant: "ghost",
          onClick: () => {
            m(_.entity_id);
          }
        }
      ],
      onDismiss: async () => {
        await S("alert", "acknowledge", { entity_id: _.entity_id }, { entity_id: _.entity_id }).catch(() => {
        }), m(_.entity_id);
      }
    });
  }
}
function vo(t) {
  var H;
  const {
    items: s,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: o,
    entityRegistry: r,
    nativeNotifications: u,
    nativePersistentNotifications: c,
    nativeRepairs: v,
    dismissedNotificationIds: I,
    callHAService: S,
    dismissNotification: m,
    updateEntityState: $,
    installUpdate: D,
    skipUpdate: O,
    clearSkippedUpdate: y,
    storeAlerts: P
  } = t, E = P || (typeof xe < "u" ? xe.getState().alerts : []);
  for (const _ of E) {
    const j = _.id, d = _.haNotificationId;
    if (n.has(j) || d && n.has(d) || d && n.has(`persistent_notification.${d}`) || i.has(j) || d && i.has(d)) continue;
    n.add(j), d && n.add(d);
    const C = _.severity === "critical" ? "critical" : _.severity === "warning" ? "warning" : "info", N = _.category === "persistent_notification" ? "persistent_notification" : _.category === "hazard" ? "hazard" : _.category === "security" ? "security" : _.category === "appliance" ? "appliance" : _.category === "update" ? "update" : "alert", A = _.entityId ? (H = a.get(_.entityId)) == null ? void 0 : H.platform : void 0;
    s.push({
      id: j,
      entity_id: _.entityId,
      category: N,
      severity: C,
      title: _.title,
      message: _.message,
      image: _.imageUrl,
      domain: A,
      source: _.entityId ? "Device Alert" : "System",
      createdAt: _.createdAt || new Date(_.timestamp).toISOString(),
      timestamp: _.timestamp,
      dismissable: !0,
      actions: [
        {
          id: `dismiss_${j}`,
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await gs.dismissAlert(j, _.haNotificationId).catch(() => {
            }), m(j);
          }
        }
      ],
      onDismiss: async () => {
        await gs.dismissAlert(j, _.haNotificationId).catch(() => {
        }), m(j);
      }
    });
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
function jo(t) {
  const s = {
    hazard: 1,
    restart: 2,
    repair: 3,
    alert: 4,
    persistent_notification: 5,
    update: 6,
    security: 7,
    appliance: 8,
    battery: 9
  }, i = {
    critical: 5,
    error: 4,
    warning: 3,
    update: 2,
    info: 1
  };
  return t.sort((n, a) => {
    if (n.severity === "critical" && a.severity !== "critical") return -1;
    if (a.severity === "critical" && n.severity !== "critical") return 1;
    const l = s[n.category] ?? 99, o = s[a.category] ?? 99;
    return l !== o ? l - o : i[a.severity] - i[n.severity];
  });
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Consolidates Home Assistant updates, persistent notifications, repair issues and critical
 * telemetry alerts into one list. Each source lives in its own collector under ./notifications.
 */
const it = /* @__PURE__ */ new Map();
function wo(t, s) {
  const i = /* @__PURE__ */ new Set();
  for (const n of t) {
    if (i.add(n.id), n.createdAt) continue;
    let a = it.get(n.id);
    a || (a = new Date(s).toISOString(), it.set(n.id, a)), n.createdAt = a;
  }
  for (const n of it.keys())
    i.has(n) || it.delete(n);
}
function _o(t, s = Date.now()) {
  const i = ao(t);
  return oo(i), ro(i), lo(i), co(i), uo(i), bo(i), vo(i), wo(i.items, s), jo(i.items);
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
const Co = [
  "update.",
  "alert.",
  "persistent_notification.",
  "repair.",
  "binary_sensor."
  // leaks, smoke/gas, problem, tamper, updater, restart flags
];
function ys(t) {
  if (!t || !t.entity_id) return !1;
  const s = t.entity_id.toLowerCase();
  for (const l of Co)
    if (s.startsWith(l)) return !0;
  if (s === "sensor.hacs") return !0;
  const i = t.attributes || {}, n = String(i.friendly_name || "").toLowerCase(), a = String(i.device_class || "").toLowerCase();
  return !!(a === "restart" || a === "reboot" || s.includes("restart") || s.includes("reboot") || n.includes("restart") || n.includes("reboot") || i.restart_required !== void 0 || i.reboot_required !== void 0 || a === "battery" || s.includes("battery") || s.endsWith("_bat") || n.includes("battery") || "battery" in i || "battery_level" in i);
}
function No(t, s) {
  if (t === s) return !1;
  let i = 0;
  for (const a in t) i++;
  let n = 0;
  for (const a in s) {
    n++;
    const l = t[a], o = s[a];
    if (l === o) continue;
    if (!l || ys(l) || ys(o)) return !0;
    const r = l.attributes || {}, u = o.attributes || {};
    if (r.device_class !== u.device_class || r.unit_of_measurement !== u.unit_of_measurement) return !0;
  }
  return n !== i;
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
const ko = /* @__PURE__ */ new Set(["actions", "onDismiss"]);
function $o(t, s) {
  if (t === s) return !0;
  if (!t || !s || t.length !== s.length) return !1;
  for (let i = 0; i < t.length; i++) {
    const n = t[i], a = s[i];
    if (n.id !== a.id || n.label !== a.label || n.variant !== a.variant || n.icon !== a.icon || n.loading !== a.loading)
      return !1;
  }
  return !0;
}
function So(t, s) {
  if (t === s) return !0;
  const i = t, n = s, a = /* @__PURE__ */ new Set([...Object.keys(i), ...Object.keys(n)]);
  for (const l of a) {
    if (ko.has(l)) continue;
    const o = i[l], r = n[l];
    if (!(typeof o == "function" && typeof r == "function") && !Object.is(o, r))
      return !1;
  }
  return $o(t.actions, s.actions);
}
function Ao(t, s) {
  if (t.length === 0) return s;
  const i = /* @__PURE__ */ new Map();
  for (const l of t) i.set(l.id, l);
  let n = t.length === s.length;
  const a = new Array(s.length);
  for (let l = 0; l < s.length; l++) {
    const o = s[l], r = i.get(o.id), u = r && So(r, o) ? r : o;
    a[l] = u, n && u !== t[l] && (n = !1);
  }
  return n ? t : a;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Per-device read state for the notification center. Home Assistant has no read/unread concept
 * for updates, repairs or sensor alerts, so this lives locally (localStorage), keyed by
 * `readKeyOf(item)` from services/notifications/inbox.ts.
 */
const ri = "had.notifications.read.v1", bs = 500;
function Ro() {
  try {
    if (typeof localStorage > "u") return [];
    const t = localStorage.getItem(ri), s = t ? JSON.parse(t) : [];
    return Array.isArray(s) ? s.filter((i) => typeof i == "string") : [];
  } catch {
    return [];
  }
}
function Po(t) {
  try {
    typeof localStorage < "u" && localStorage.setItem(ri, JSON.stringify(t));
  } catch {
  }
}
function Io(t, s) {
  const i = new Set(t);
  let n = !1;
  for (const l of s)
    i.has(l) || (i.add(l), n = !0);
  if (!n) return t;
  const a = Array.from(i);
  return a.length > bs ? a.slice(a.length - bs) : a;
}
let He = Ro();
const Eo = Rt((t) => ({
  readKeys: new Set(He),
  markRead: (s) => {
    const i = Io(He, s);
    i !== He && (He = i, Po(He), t({ readKeys: new Set(He) }));
  }
}));
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Pure inbox logic for the notification center: tab mapping, timeline grouping, unread state
 * and counts. No React, no stores, so it is cheap to memoize and easy to test.
 */
function zo(t) {
  return t.latestVersion ? `${t.id}@${t.latestVersion}` : t.id;
}
function Oo(t, s) {
  return !s.has(zo(t));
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
const li = [];
let vs = null, Ge = li;
function To(t, s) {
  if (!t || t.entityRegistry !== s.entityRegistry || t.nativeNotifications !== s.nativeNotifications || t.nativeRepairs !== s.nativeRepairs || t.dismissedNotificationIds !== s.dismissedNotificationIds || t.storeAlerts !== s.storeAlerts)
    return !0;
  const i = t.states !== s.states;
  return !!(i && No(t.states, s.states) || t.domainGroups !== s.domainGroups && (!i || t.domainGroups.binary_sensor !== s.domainGroups.binary_sensor || t.domainGroups.update !== s.domainGroups.update));
}
function Lo(t, s) {
  const i = {
    domainGroups: t.domainGroups,
    states: t.states,
    entityRegistry: t.entityRegistry,
    nativeNotifications: t.nativeNotifications,
    nativeRepairs: t.nativeRepairs,
    dismissedNotificationIds: t.dismissedNotificationIds,
    storeAlerts: s
  }, n = vs;
  if (n && n.domainGroups === i.domainGroups && n.states === i.states && n.entityRegistry === i.entityRegistry && n.nativeNotifications === i.nativeNotifications && n.nativeRepairs === i.nativeRepairs && n.dismissedNotificationIds === i.dismissedNotificationIds && n.storeAlerts === i.storeAlerts || (vs = i, !To(n, i))) return Ge;
  const a = _o({
    domainGroups: t.domainGroups,
    states: t.states,
    entityRegistry: t.entityRegistry,
    nativeNotifications: t.nativeNotifications,
    nativeRepairs: t.nativeRepairs,
    dismissedNotificationIds: t.dismissedNotificationIds,
    callHAService: t.callHAService,
    dismissNotification: t.dismissNotification,
    updateEntityState: t.updateEntityState,
    installUpdate: t.installUpdate,
    skipUpdate: t.skipUpdate,
    clearSkippedUpdate: t.clearSkippedUpdate,
    storeAlerts: s
  });
  return Ge = a.length === 0 ? li : Ao(Ge, a), Ge;
}
function Mo() {
  const t = xe((i) => i.alerts), s = Eo((i) => i.readKeys);
  return pe(
    Cn((i) => {
      const n = Lo(i, t);
      let a = 0, l = 0, o = !1, r = !1;
      for (const u of n)
        Oo(u, s) && a++, u.category === "update" && !u.skippedVersion && l++, u.severity === "critical" && (o = !0), (u.severity === "warning" || u.severity === "error") && (r = !0);
      return { total: n.length, unread: a, updates: l, hasCritical: o, hasWarning: r };
    })
  );
}
[...oi.flatMap((t) => t.items)];
function Do({ onPress: t }) {
  const { unread: s } = Mo(), i = s > 0 ? `Notifications, ${s} unread` : "Notifications";
  return /* @__PURE__ */ e.jsxs(es.Anchor, { children: [
    /* @__PURE__ */ e.jsxs(ds, { delay: 0, children: [
      /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, variant: "ghost", "aria-label": i, onPress: t, children: /* @__PURE__ */ e.jsx(L, { icon: ba, size: 20 }) }),
      /* @__PURE__ */ e.jsx(ds.Content, { placement: "bottom", children: "Notifications" })
    ] }),
    s > 0 && /* @__PURE__ */ e.jsx(es, { color: "danger", size: "sm", placement: "top-right", children: s > 99 ? "99+" : s })
  ] });
}
function Ho({
  isOpen: t,
  onOpenChange: s,
  page: i = "overview",
  targetLabel: n,
  allowActiveOnly: a = !0,
  rules: l,
  onSave: o
}) {
  const { currentUser: r } = Fe(), u = pe((x) => x.resolvedEntities), [c, v] = f.useState(!1), [I, S] = f.useState([]), [m, $] = f.useState(!1), [D, O] = f.useState(!1), [y, P] = f.useState([]), [E, H] = f.useState(""), [_, j] = f.useState(""), [d, C] = f.useState("eq"), [N, A] = f.useState("");
  f.useEffect(() => {
    var q;
    if (!t) return;
    const x = ts(l);
    v(x.some((U) => U.kind === "active_only"));
    const M = x.find((U) => U.kind === "device");
    S(M ? [...M.devices] : []);
    const K = x.find((U) => U.kind === "user");
    $(!!(K != null && K.adminOnly)), O(!!(r != null && r.id && ((q = K == null ? void 0 : K.userIds) != null && q.includes(r.id)))), P(x.filter((U) => U.kind === "state" || U.kind === "numeric")), H(""), j(""), C("eq"), A("");
  }, [t, l, r == null ? void 0 : r.id]);
  const z = f.useMemo(() => {
    const x = E.trim().toLowerCase(), M = Object.values(u);
    return (x ? M.filter((q) => q.entity_id.toLowerCase().includes(x) || q.name && q.name.toLowerCase().includes(x)) : M).slice(0, 12);
  }, [u, E]), h = f.useMemo(() => {
    const x = [];
    return a && c && x.push({ kind: "active_only" }), I.length > 0 && I.length < ze.length && x.push({ kind: "device", devices: I }), (m || D && (r != null && r.id)) && x.push({
      kind: "user",
      ...m ? { adminOnly: !0 } : {},
      ...D && (r != null && r.id) ? { userIds: [r.id] } : {}
    }), x.push(...y), ts(x);
  }, [a, c, I, m, D, r == null ? void 0 : r.id, y]), R = f.useMemo(() => (_ || E).trim() ? d === "gt" || d === "lt" ? N.trim().length > 0 && Number.isFinite(Number(N)) : N.trim().length > 0 : !1, [_, E, d, N]), b = () => {
    const x = (_ || E).trim();
    if (!(!x || !R)) {
      if (d === "gt" || d === "lt") {
        const M = Number(N);
        P((K) => [...K, { kind: "numeric", entityId: x, operator: d, threshold: M }]);
      } else
        P((M) => [...M, { kind: "state", entityId: x, operator: d, value: N.trim() }]);
      j(""), H(""), A("");
    }
  };
  return /* @__PURE__ */ e.jsx(
    ct,
    {
      isOpen: t,
      onOpenChange: s,
      page: i,
      size: "md",
      icon: Os,
      title: "Visibility rules",
      subtitle: `${n} · ${Nn(h)}`,
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-4 pb-2", children: [
        /* @__PURE__ */ e.jsx("p", { className: "rounded-2xl bg-default/40 px-3 py-2 text-xs text-muted", children: "All enabled conditions must match (AND). Everything stays visible in Edit Mode with a Conditional badge so you can always edit rules." }),
        a ? /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-3 rounded-2xl bg-default/35 px-3.5 py-2.5", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e.jsx("p", { className: "text-sm font-medium", children: "Show only when active" }),
            /* @__PURE__ */ e.jsx("p", { className: "text-xs text-muted", children: "Visible when on, open, playing, or showing an alert." })
          ] }),
          /* @__PURE__ */ e.jsx(ae, { isSelected: c, onChange: v, "aria-label": "Show only when active", children: /* @__PURE__ */ e.jsx(ae.Control, { children: /* @__PURE__ */ e.jsx(ae.Thumb, {}) }) })
        ] }) : null,
        /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ e.jsx(ge, { className: "text-xs font-semibold uppercase tracking-wide text-muted", children: "Show on devices" }),
            /* @__PURE__ */ e.jsx("span", { className: "text-xs text-muted", children: I.length === 0 ? "All devices" : `${I.length} selected` })
          ] }),
          /* @__PURE__ */ e.jsx(
            Ye,
            {
              "aria-label": "Restrict to device types",
              size: "sm",
              selectionMode: "multiple",
              selectedKeys: new Set(I),
              onSelectionChange: (x) => {
                const M = [...x];
                S(M.length === ze.length ? [] : M);
              },
              children: ze.map((x) => /* @__PURE__ */ e.jsxs(ke, { id: x, className: "gap-1.5 text-xs", children: [
                /* @__PURE__ */ e.jsx(L, { icon: Ke[x], size: 14 }),
                be[x]
              ] }, x))
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl bg-default/35 px-3.5 py-2.5", children: [
          /* @__PURE__ */ e.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted", children: "User visibility" }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: "Admins only" }),
            /* @__PURE__ */ e.jsx(ae, { isSelected: m, onChange: $, "aria-label": "Restrict to admins only", children: /* @__PURE__ */ e.jsx(ae.Control, { children: /* @__PURE__ */ e.jsx(ae.Thumb, {}) }) })
          ] }),
          r != null && r.id ? /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ e.jsxs("span", { className: "text-sm", children: [
              "Only my account (",
              r.name,
              ")"
            ] }),
            /* @__PURE__ */ e.jsx(ae, { isSelected: D, onChange: O, "aria-label": "Restrict to current user", children: /* @__PURE__ */ e.jsx(ae.Control, { children: /* @__PURE__ */ e.jsx(ae.Thumb, {}) }) })
          ] }) : null
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ e.jsx(ge, { className: "text-xs font-semibold uppercase tracking-wide text-muted", children: "Entity state or numeric rules" }),
          y.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "flex flex-col gap-1.5", children: y.map((x, M) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 rounded-xl bg-default/45 px-3 py-1.5 text-xs", children: [
            /* @__PURE__ */ e.jsxs("span", { className: "min-w-0 flex-1 truncate font-mono", children: [
              x.entityId,
              " ",
              x.kind === "state" ? x.operator === "eq" ? "=" : "≠" : x.operator === "gt" ? ">" : "<",
              " ",
              x.kind === "state" ? x.value : x.threshold
            ] }),
            /* @__PURE__ */ e.jsx(
              T,
              {
                isIconOnly: !0,
                size: "sm",
                variant: "ghost",
                "aria-label": `Remove condition for ${x.entityId}`,
                onPress: () => P((K) => K.filter((q, U) => U !== M)),
                className: "size-7 min-w-0 text-danger",
                children: /* @__PURE__ */ e.jsx(L, { icon: Ts, size: 14 })
              }
            )
          ] }, `${x.entityId}-${M}`)) }) : null,
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl border border-[color-mix(in_srgb,currentColor_12%,transparent)] p-3", children: [
            /* @__PURE__ */ e.jsx(
              Be,
              {
                "aria-label": "Entity ID or search",
                value: _ || E,
                onChange: (x) => {
                  j(""), H(x);
                },
                children: /* @__PURE__ */ e.jsx(je, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ e.jsx(je.Input, { placeholder: "Search entity (e.g. sun.sun, person.alex)…" }) })
              }
            ),
            !_ && E.trim().length > 0 && z.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "flex max-h-32 flex-col gap-1 overflow-y-auto rounded-xl bg-default/40 p-1", children: z.map((x) => /* @__PURE__ */ e.jsxs(
              T,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  j(x.entity_id), H(x.entity_id), N || A(x.state);
                },
                className: "h-auto justify-between px-2 py-1 text-left text-xs font-normal",
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "truncate font-medium", children: x.name || x.entity_id }),
                  /* @__PURE__ */ e.jsx("span", { className: "ml-2 shrink-0 text-[11px] text-muted", children: x.state })
                ]
              },
              x.entity_id
            )) }) : null,
            /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ e.jsxs(
                Ye,
                {
                  "aria-label": "Comparison operator",
                  size: "sm",
                  selectionMode: "single",
                  disallowEmptySelection: !0,
                  selectedKeys: /* @__PURE__ */ new Set([d]),
                  onSelectionChange: (x) => {
                    const M = [...x][0];
                    M && C(M);
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(ke, { id: "eq", className: "px-2.5 text-xs", children: "State =" }),
                    /* @__PURE__ */ e.jsx(ke, { id: "neq", className: "px-2.5 text-xs", children: "State ≠" }),
                    /* @__PURE__ */ e.jsx(ke, { id: "gt", className: "px-2.5 text-xs", children: "Value >" }),
                    /* @__PURE__ */ e.jsx(ke, { id: "lt", className: "px-2.5 text-xs", children: "Value <" })
                  ]
                }
              ),
              /* @__PURE__ */ e.jsx(
                Be,
                {
                  "aria-label": "Comparison value",
                  value: N,
                  onChange: A,
                  className: "min-w-28 flex-1",
                  children: /* @__PURE__ */ e.jsx(je, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ e.jsx(je.Input, { placeholder: d === "gt" || d === "lt" ? "Number (e.g. 22)" : "State (e.g. home, on)" }) })
                }
              ),
              /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", isDisabled: !R, onPress: b, className: "gap-1 text-xs", children: [
                /* @__PURE__ */ e.jsx(L, { icon: Ze, size: 14 }),
                "Add"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
          /* @__PURE__ */ e.jsx(
            T,
            {
              size: "sm",
              variant: "ghost",
              isDisabled: h.length === 0,
              onPress: () => {
                o([]), s(!1);
              },
              children: "Clear all"
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "ghost", onPress: () => s(!1), children: "Cancel" }),
            /* @__PURE__ */ e.jsx(
              T,
              {
                size: "sm",
                variant: "primary",
                onPress: () => {
                  o(h), s(!1);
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
const _t = "had.pro.overviewDeviceType";
function Uo() {
  try {
    const t = window.localStorage.getItem(_t);
    return t && ze.includes(t) ? t : null;
  } catch {
    return null;
  }
}
function Vo() {
  const t = ss("(max-width: 767px)"), s = ss("(min-width: 768px) and (max-width: 1279px)"), i = t ? "phone" : s ? "tablet" : "desktop", [n, a] = f.useState(Uo), l = f.useCallback((o) => {
    try {
      o ? window.localStorage.setItem(_t, o) : window.localStorage.removeItem(_t);
    } catch {
    }
    a(o);
  }, []);
  return { device: n ?? i, detected: i, pinned: n, setPinned: l };
}
const Wo = Rt((t) => ({
  editingPage: null,
  setEditingPage: (s) => t((i) => i.editingPage === s ? i : { editingPage: s })
})), Bo = [
  { id: "auto", label: "Auto" },
  { id: "temperature", label: "Temp" },
  { id: "humidity", label: "Humidity" },
  { id: "power", label: "Power" },
  { id: "air_quality", label: "Air" },
  { id: "none", label: "None" }
], nt = {
  lights: "Lights",
  climate: "Climate",
  media: "Media",
  fan: "Fans",
  cover: "Covers & blinds",
  scenes: "Scenes"
};
function Fo({ areaId: t, isOpen: s, onOpenChange: i }) {
  var U, oe, re, V, me;
  const { config: n, updateConfig: a, uploadVehicleAsset: l } = Fe(), { effectivePrefs: o, saveScopedPrefs: r } = At(), u = pe((w) => t ? w.resolvedAreas.find((F) => F.area_id === t) ?? null : null), c = t ? (oe = (U = n.rooms) == null ? void 0 : U.areaOverrides) == null ? void 0 : oe[t] : void 0, [v, I] = f.useState(""), [S, m] = f.useState(!1), [$, D] = f.useState(null);
  f.useEffect(() => {
    s && (I((c == null ? void 0 : c.customName) || (c == null ? void 0 : c.name) || ""), D(null));
  }, [s, t, c == null ? void 0 : c.customName, c == null ? void 0 : c.name]);
  const { tempSensors: O, humiditySensors: y } = f.useMemo(() => {
    const w = (u == null ? void 0 : u.entities) ?? [], F = w.filter((ie) => {
      var X, Q;
      const de = String(((X = ie.attributes) == null ? void 0 : X.device_class) ?? "").toLowerCase(), ee = String(((Q = ie.attributes) == null ? void 0 : Q.unit_of_measurement) ?? "");
      return ie.domain === "sensor" && (de === "temperature" || ee === "°C" || ee === "°F");
    }), se = w.filter((ie) => {
      var ee;
      const de = String(((ee = ie.attributes) == null ? void 0 : ee.device_class) ?? "").toLowerCase();
      return ie.domain === "sensor" && de === "humidity";
    });
    return { tempSensors: F, humiditySensors: se };
  }, [u]);
  if (!t || !u) return null;
  const P = (w) => {
    a({ rooms: { areaOverrides: { [t]: w } } });
  }, E = (c == null ? void 0 : c.customName) || (c == null ? void 0 : c.name) || u.name, H = (c == null ? void 0 : c.customColor) || (c == null ? void 0 : c.color) || null, _ = ((c == null ? void 0 : c.customIcon) || (c == null ? void 0 : c.icon) || "").trim().toLowerCase(), j = (c == null ? void 0 : c.primaryMetric) ?? "auto", d = (c == null ? void 0 : c.primaryTempEntityId) ?? null, C = (c == null ? void 0 : c.primaryHumidityEntityId) ?? null, N = (c == null ? void 0 : c.backgroundImageUrl) !== void 0 || (c == null ? void 0 : c.picture) !== void 0, A = (c == null ? void 0 : c.backgroundImageUrl) ?? (c == null ? void 0 : c.picture), z = N ? A === "" ? "none" : "upload" : "ha", h = Array.isArray(c == null ? void 0 : c.quickActions) ? c.quickActions.filter((w) => is.includes(w)).slice(0, 3) : null, R = h ?? ["lights", "climate"], b = async (w) => {
    m(!0), D(null);
    try {
      const F = `room_${t.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 20) || "area"}`, se = await l(w, F);
      P({ backgroundImageUrl: se, picture: se });
    } catch {
      D("Could not upload photo (PNG, JPEG or WebP up to 5 MB; requires admin).");
    } finally {
      m(!1);
    }
  }, x = () => {
    const w = v.trim();
    !w || w === u.name ? P({ customName: null, name: null }) : P({ customName: w, name: w });
  }, M = (w) => {
    const F = h ?? R, se = F.includes(w) ? F.filter((ie) => ie !== w) : F.length < 3 ? [...F, w] : [...F.slice(0, 2), w];
    P({ quickActions: se });
  }, K = (w, F) => {
    const se = [...h ?? R], ie = w + F;
    ie < 0 || ie >= se.length || ([se[w], se[ie]] = [se[ie], se[w]], P({ quickActions: se }));
  }, q = kn({ icon: _ || u.icon || "", name: E });
  return /* @__PURE__ */ e.jsx(
    ct,
    {
      isOpen: s,
      onOpenChange: i,
      title: `${E} settings`,
      subtitle: `Area ID: ${t}`,
      icon: It,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Display name", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display name" }),
            c != null && c.customName || c != null && c.name ? /* @__PURE__ */ e.jsxs(
              T,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  I(""), P({ customName: null, name: null });
                },
                className: "h-6 px-2 text-xs",
                children: [
                  "Use HA name (",
                  u.name,
                  ")"
                ]
              }
            ) : null
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e.jsx(Be, { "aria-label": "Custom room name", value: v, onChange: I, className: "min-w-0 flex-1", children: /* @__PURE__ */ e.jsx(je, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ e.jsx(
              je.Input,
              {
                placeholder: u.name,
                onKeyDown: (w) => {
                  w.key === "Enter" && x();
                }
              }
            ) }) }),
            /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "secondary", onPress: x, className: "h-10 px-3 text-xs", children: "Apply" })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Room icon", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Icon" }),
            /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs text-muted", children: [
              /* @__PURE__ */ e.jsx(L, { icon: q, size: 14 }),
              _ ? "Custom" : "Automatic"
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ e.jsx(
              T,
              {
                size: "sm",
                variant: _ ? "ghost" : "secondary",
                onPress: () => P({ customIcon: null, icon: null }),
                className: "h-9 rounded-xl px-2.5 text-xs",
                children: "Auto"
              }
            ),
            $n.map((w) => {
              const F = _ === w.id;
              return /* @__PURE__ */ e.jsx(
                T,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: F ? "primary" : "ghost",
                  "aria-label": w.label,
                  "aria-pressed": F,
                  onPress: () => P({ customIcon: w.id, icon: w.id }),
                  className: "size-9 min-w-0 rounded-xl",
                  children: /* @__PURE__ */ e.jsx(L, { icon: w.icon, size: 16 })
                },
                w.id
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Room colour", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsxs("h3", { className: "flex items-center gap-1.5 text-xs font-semibold text-muted", children: [
            /* @__PURE__ */ e.jsx(L, { icon: Sn, size: 13 }),
            "Accent colour"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            /* @__PURE__ */ e.jsx(
              T,
              {
                size: "sm",
                variant: H ? "ghost" : "secondary",
                onPress: () => P({ customColor: null, color: null }),
                className: "h-8 rounded-full px-3 text-xs",
                children: "Automatic"
              }
            ),
            An.map((w) => {
              const F = (H == null ? void 0 : H.toLowerCase()) === w.hex;
              return /* @__PURE__ */ e.jsx(
                T,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: "ghost",
                  onPress: () => P({ customColor: w.hex, color: w.hex }),
                  "aria-label": w.name,
                  "aria-pressed": F,
                  className: ne("size-8 min-w-0 rounded-full text-white", F && "ring-2 ring-offset-2 ring-[var(--foreground)] ring-offset-[var(--background)]"),
                  style: { background: w.hex },
                  children: F ? /* @__PURE__ */ e.jsx(L, { icon: Ie, size: 14 }) : null
                },
                w.hex
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Room photo", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Room picture" }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ e.jsxs(
              T,
              {
                size: "sm",
                variant: z === "ha" ? "primary" : "secondary",
                isDisabled: S,
                onPress: () => P({ backgroundImageUrl: null, picture: null }),
                className: "gap-1.5 text-xs",
                children: [
                  /* @__PURE__ */ e.jsx(L, { icon: Is, size: 14 }),
                  "From Home Assistant"
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(Ds, { acceptedFileTypes: ["image/png", "image/jpeg", "image/webp"], onSelect: (w) => (w == null ? void 0 : w[0]) && void b(w[0]), children: /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: z === "upload" ? "primary" : "secondary", isDisabled: S, className: "gap-1.5 text-xs", children: [
              /* @__PURE__ */ e.jsx(L, { icon: Qs, size: 14 }),
              S ? "Uploading…" : "Upload photo…"
            ] }) }),
            /* @__PURE__ */ e.jsxs(
              T,
              {
                size: "sm",
                variant: z === "none" ? "primary" : "secondary",
                isDisabled: S,
                onPress: () => P({ backgroundImageUrl: "", picture: "" }),
                className: "gap-1.5 text-xs",
                children: [
                  /* @__PURE__ */ e.jsx(L, { icon: $s, size: 14 }),
                  "None"
                ]
              }
            )
          ] }),
          $ ? /* @__PURE__ */ e.jsx("p", { className: "text-xs text-[hsl(4_82%_54%)]", children: $ }) : null
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Hero reading and sensors", className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Hero metric & primary sensors" }),
          /* @__PURE__ */ e.jsx(
            ot,
            {
              label: "Primary metric on room card",
              value: j,
              onChange: (w) => P({ primaryMetric: w === "auto" ? null : w }),
              options: Bo
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-xs font-semibold text-muted", children: "Default Room view" }),
            /* @__PURE__ */ e.jsx(
              ot,
              {
                label: "Default view when opening room",
                value: ((re = o.roomDefaultViews) == null ? void 0 : re[t]) ?? "auto",
                onChange: (w) => void r({
                  roomDefaultViews: { [t]: w === "auto" ? null : w }
                }),
                options: [
                  { id: "auto", label: "Auto (remember)" },
                  { id: "all", label: "All" },
                  { id: "now", label: "Now" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: "Temperature sensor" }),
            /* @__PURE__ */ e.jsxs(Z, { children: [
              /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", className: "max-w-[230px] gap-1.5 text-xs", children: [
                /* @__PURE__ */ e.jsx("span", { className: "truncate", children: d ? ((V = O.find((w) => w.entity_id === d)) == null ? void 0 : V.name) || d : "Automatic (average)" }),
                /* @__PURE__ */ e.jsx(L, { icon: $e, size: 13, className: "shrink-0" })
              ] }),
              /* @__PURE__ */ e.jsx(Z.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-56 overflow-y-auto", children: /* @__PURE__ */ e.jsxs(
                Z.Menu,
                {
                  "aria-label": "Primary temperature sensor",
                  onAction: (w) => {
                    const F = String(w);
                    P({ primaryTempEntityId: F === "__auto" ? null : F });
                  },
                  children: [
                    /* @__PURE__ */ e.jsxs(Z.Item, { id: "__auto", textValue: "Automatic (average)", children: [
                      /* @__PURE__ */ e.jsx(L, { icon: Ie, size: 14, className: d ? "invisible shrink-0" : "shrink-0 text-[var(--accent)]" }),
                      /* @__PURE__ */ e.jsx(ge, { children: "Automatic (average)" })
                    ] }),
                    O.map((w) => /* @__PURE__ */ e.jsxs(Z.Item, { id: w.entity_id, textValue: w.name || w.entity_id, children: [
                      /* @__PURE__ */ e.jsx(L, { icon: Ie, size: 14, className: d === w.entity_id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                      /* @__PURE__ */ e.jsx(ge, { className: "truncate", children: w.name || w.entity_id })
                    ] }, w.entity_id))
                  ]
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: "Humidity sensor" }),
            /* @__PURE__ */ e.jsxs(Z, { children: [
              /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", className: "max-w-[230px] gap-1.5 text-xs", children: [
                /* @__PURE__ */ e.jsx("span", { className: "truncate", children: C ? ((me = y.find((w) => w.entity_id === C)) == null ? void 0 : me.name) || C : "Automatic (average)" }),
                /* @__PURE__ */ e.jsx(L, { icon: $e, size: 13, className: "shrink-0" })
              ] }),
              /* @__PURE__ */ e.jsx(Z.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-56 overflow-y-auto", children: /* @__PURE__ */ e.jsxs(
                Z.Menu,
                {
                  "aria-label": "Primary humidity sensor",
                  onAction: (w) => {
                    const F = String(w);
                    P({ primaryHumidityEntityId: F === "__auto" ? null : F });
                  },
                  children: [
                    /* @__PURE__ */ e.jsxs(Z.Item, { id: "__auto", textValue: "Automatic (average)", children: [
                      /* @__PURE__ */ e.jsx(L, { icon: Ie, size: 14, className: C ? "invisible shrink-0" : "shrink-0 text-[var(--accent)]" }),
                      /* @__PURE__ */ e.jsx(ge, { children: "Automatic (average)" })
                    ] }),
                    y.map((w) => /* @__PURE__ */ e.jsxs(Z.Item, { id: w.entity_id, textValue: w.name || w.entity_id, children: [
                      /* @__PURE__ */ e.jsx(L, { icon: Ie, size: 14, className: C === w.entity_id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                      /* @__PURE__ */ e.jsx(ge, { className: "truncate", children: w.name || w.entity_id })
                    ] }, w.entity_id))
                  ]
                }
              ) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Card quick actions", className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col", children: [
              /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Quick actions on card" }),
              /* @__PURE__ */ e.jsx("span", { className: "text-xs text-muted", children: "Override page defaults with up to 3 room actions" })
            ] }),
            /* @__PURE__ */ e.jsx(
              ae,
              {
                size: "sm",
                isSelected: h !== null,
                onChange: () => P({ quickActions: h !== null ? null : R }),
                "aria-label": "Custom quick actions for this room",
                children: /* @__PURE__ */ e.jsx(ae.Content, { children: /* @__PURE__ */ e.jsx(ae.Control, { children: /* @__PURE__ */ e.jsx(ae.Thumb, {}) }) })
              }
            )
          ] }),
          h !== null ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl bg-default/40 p-3", children: [
            /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1.5", children: is.map((w) => {
              const F = h.includes(w);
              return /* @__PURE__ */ e.jsx(
                T,
                {
                  size: "sm",
                  variant: F ? "primary" : "secondary",
                  onPress: () => M(w),
                  className: "h-8 rounded-full px-3 text-xs",
                  children: nt[w]
                },
                w
              );
            }) }),
            h.length > 1 ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1 pt-1", children: [
              /* @__PURE__ */ e.jsx("span", { className: "text-[11px] font-medium text-muted", children: "Priority order (first shows on compact/standard)" }),
              h.map((w, F) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
                /* @__PURE__ */ e.jsx("span", { className: "flex-1 font-medium", children: nt[w] }),
                /* @__PURE__ */ e.jsx(
                  T,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    variant: "ghost",
                    isDisabled: F === 0,
                    onPress: () => K(F, -1),
                    "aria-label": `Move ${nt[w]} up`,
                    className: "size-7 min-w-0",
                    children: /* @__PURE__ */ e.jsx(L, { icon: Je, size: 14 })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  T,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    variant: "ghost",
                    isDisabled: F === h.length - 1,
                    onPress: () => K(F, 1),
                    "aria-label": `Move ${nt[w]} down`,
                    className: "size-7 min-w-0",
                    children: /* @__PURE__ */ e.jsx(L, { icon: $e, size: 14 })
                  }
                )
              ] }, w))
            ] }) : null
          ] }) : null
        ] })
      ] })
    }
  );
}
const js = /* @__PURE__ */ new Set([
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
function Go({
  areaId: t,
  areaName: s,
  isOpen: i,
  onOpenChange: n,
  autoTileEntityIds: a
}) {
  var j, d, C;
  const { config: l, updateConfig: o } = Fe(), r = pe((N) => N.resolvedEntities), u = pe((N) => N.resolvedAreas), [c, v] = f.useState("room"), [I, S] = f.useState(""), m = ((C = (d = (j = l.rooms) == null ? void 0 : j.areaOverrides) == null ? void 0 : d[t]) == null ? void 0 : C.extraEntityIds) ?? [], $ = f.useMemo(() => new Set(m), [m]), D = f.useMemo(
    () => new Map(u.map((N) => [N.area_id, N.name])),
    [u]
  ), O = u.find((N) => N.area_id === t), y = I.trim().toLowerCase(), P = f.useMemo(() => {
    const N = ((O == null ? void 0 : O.entities) ?? []).filter(
      (z) => js.has(z.domain) && (!a.has(z.entity_id) || $.has(z.entity_id))
    );
    return (y ? N.filter((z) => `${z.name} ${z.entity_id}`.toLowerCase().includes(y)) : N).sort((z, h) => z.name.localeCompare(h.name));
  }, [O, a, $, y]), E = f.useMemo(() => {
    const N = Object.values(r).filter(
      (z) => js.has(z.domain) && z.area_id !== t && (!a.has(z.entity_id) || $.has(z.entity_id))
    );
    return (y ? N.filter((z) => `${z.name} ${z.entity_id}`.toLowerCase().includes(y)) : N).sort((z, h) => z.name.localeCompare(h.name)).slice(0, 60);
  }, [r, t, a, $, y]), H = (N) => {
    const A = $.has(N) ? m.filter((z) => z !== N) : [...m, N];
    o({
      rooms: {
        areaOverrides: {
          [t]: {
            extraEntityIds: A.length > 0 ? A : null
          }
        }
      }
    });
  }, _ = c === "room" ? P : E;
  return /* @__PURE__ */ e.jsx(
    ct,
    {
      isOpen: i,
      onOpenChange: n,
      title: "Add / manage entities",
      subtitle: `${s} · ${m.length} custom added`,
      icon: Zn,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ e.jsx(
          ot,
          {
            label: "Source",
            value: c,
            onChange: v,
            options: [
              { id: "room", label: `This room (${P.length})` },
              { id: "other", label: "Other rooms & all HA" }
            ]
          }
        ),
        /* @__PURE__ */ e.jsx(Be, { "aria-label": "Filter entities", value: I, onChange: S, children: /* @__PURE__ */ e.jsxs(je, { fullWidth: !0, variant: "secondary", children: [
          /* @__PURE__ */ e.jsx(je.Prefix, { children: /* @__PURE__ */ e.jsx(L, { icon: Rn, size: 15, className: "text-muted" }) }),
          /* @__PURE__ */ e.jsx(je.Input, { placeholder: "Filter by name or entity ID…" })
        ] }) }),
        /* @__PURE__ */ e.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
          _.map((N) => {
            const A = $.has(N.entity_id), z = N.area_id ? D.get(N.area_id) : null;
            return /* @__PURE__ */ e.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
              /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
                /* @__PURE__ */ e.jsx("span", { className: "truncate text-sm font-medium", children: N.name || N.entity_id }),
                /* @__PURE__ */ e.jsxs("span", { className: "truncate text-[11px] text-muted", children: [
                  N.entity_id,
                  z && c === "other" ? ` · ${z}` : "",
                  N.isDiagnostic ? " · diagnostic" : N.entity_category === "config" ? " · config" : ""
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs(
                T,
                {
                  size: "sm",
                  variant: A ? "ghost" : "tertiary",
                  onPress: () => H(N.entity_id),
                  className: "pro-touch-44 shrink-0 gap-1 text-xs",
                  children: [
                    /* @__PURE__ */ e.jsx(L, { icon: A ? xt : Ze, size: 14 }),
                    A ? "Remove" : "Include"
                  ]
                }
              )
            ] }, N.entity_id);
          }),
          _.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "py-6 text-center text-xs text-muted", children: c === "room" ? "No hidden diagnostic, script, or helper entities left in this room." : "No matching entities found." }) : null
        ] })
      ] })
    }
  );
}
const qo = [
  { id: "auto", label: "Auto" },
  { id: "light", label: "Light" },
  { id: "plug", label: "Plug" },
  { id: "switch", label: "Switch" },
  { id: "helper", label: "Helper" }
];
function Ko({ entityId: t, isOpen: s, onOpenChange: i }) {
  var O, y;
  const { config: n, updateConfig: a } = Fe(), l = pe((P) => t ? P.resolvedEntities[t] ?? null : null), o = t ? (y = (O = n.entities) == null ? void 0 : O.customizations) == null ? void 0 : y[t] : void 0, [r, u] = f.useState("");
  if (f.useEffect(() => {
    s && u((o == null ? void 0 : o.customName) || (o == null ? void 0 : o.name) || "");
  }, [s, t, o == null ? void 0 : o.customName, o == null ? void 0 : o.name]), !t) return null;
  const c = (P) => {
    a({
      entities: {
        customizations: {
          [t]: P
        }
      }
    });
  }, v = (l == null ? void 0 : l.name) || t, I = (l == null ? void 0 : l.domain) ?? t.split(".")[0], S = I === "switch" || I === "input_boolean", m = (o == null ? void 0 : o.displayRole) ?? "auto", $ = !!(o != null && o.confirmAction), D = () => {
    const P = r.trim();
    c(!P || P === v ? { customName: null, name: null } : { customName: P, name: P });
  };
  return /* @__PURE__ */ e.jsx(
    ct,
    {
      isOpen: s,
      onOpenChange: i,
      title: `Edit ${(o == null ? void 0 : o.customName) || v}`,
      subtitle: t,
      icon: rt,
      page: "rooms",
      size: "md",
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Tile name", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display name" }),
            o != null && o.customName || o != null && o.name ? /* @__PURE__ */ e.jsx(
              T,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  u(""), c({ customName: null, name: null });
                },
                className: "h-6 px-2 text-xs",
                children: "Reset"
              }
            ) : null
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e.jsx(Be, { "aria-label": "Tile display name", value: r, onChange: u, className: "min-w-0 flex-1", children: /* @__PURE__ */ e.jsx(je, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ e.jsx(
              je.Input,
              {
                placeholder: v,
                onKeyDown: (P) => {
                  P.key === "Enter" && D();
                }
              }
            ) }) }),
            /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "secondary", onPress: D, className: "h-10 px-3 text-xs", children: "Apply" })
          ] })
        ] }),
        S ? /* @__PURE__ */ e.jsxs("section", { "aria-label": "Display role", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display as" }),
            /* @__PURE__ */ e.jsx("p", { className: "text-xs text-muted", children: "Treat a smart plug switching a lamp as a Light so it joins the Lights section and room light counts." })
          ] }),
          /* @__PURE__ */ e.jsx(
            ot,
            {
              label: "Display role",
              value: m,
              onChange: (P) => c({ displayRole: P === "auto" ? null : P }),
              options: qo
            }
          )
        ] }) : null,
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Tap safety", className: "flex items-center justify-between gap-3 rounded-2xl bg-default/40 p-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-sm font-medium", children: "Require confirmation" }),
            /* @__PURE__ */ e.jsx("span", { className: "text-xs text-muted", children: "Prompt before toggling, unlocking, or activating on tap" })
          ] }),
          /* @__PURE__ */ e.jsx(
            ae,
            {
              size: "sm",
              isSelected: $,
              onChange: () => c({ confirmAction: $ ? null : !0 }),
              "aria-label": "Require confirmation before action",
              children: /* @__PURE__ */ e.jsx(ae.Content, { children: /* @__PURE__ */ e.jsx(ae.Control, { children: /* @__PURE__ */ e.jsx(ae.Thumb, {}) }) })
            }
          )
        ] })
      ] })
    }
  );
}
const ci = (t) => `had.pro.room.view.${t}`;
function Zo(t) {
  try {
    return window.localStorage.getItem(ci(t)) === "now" ? "now" : "all";
  } catch {
    return "all";
  }
}
function Jo(t, s, i) {
  const n = f.useCallback(
    () => i === "all" || i === "now" ? i : Zo(t),
    [i, t]
  ), [a, l] = f.useState(n);
  f.useEffect(() => {
    l(n());
  }, [n, s]);
  const o = f.useCallback(
    (r) => {
      try {
        window.localStorage.setItem(ci(t), r);
      } catch {
      }
      l(r);
    },
    [t]
  );
  return [a, o];
}
const Yo = { phone: 430, tablet: 1024, desktop: void 0 }, Qo = /* @__PURE__ */ new Set(["toggle", "activate", "lock", "cover"]);
function br({ areaId: t, rooms: s, onBack: i, onOpenRoom: n }) {
  var Dt, Ht, Ut, Vt, Wt, Bt, Ft;
  const a = pe((g) => g.resolvedAreas.find((B) => B.area_id === t) ?? null), l = pe((g) => g.resolvedAreas), o = pe((g) => g.resolvedEntities), r = pe((g) => g.resolvedAreas.map((B) => `${B.area_id}\0${B.name}`).join("")), u = pe((g) => g.serverUrl), c = Kn(), { device: v, detected: I, pinned: S, setPinned: m } = Vo(), [$, D] = f.useState(null), O = $ ?? v, y = O === "phone" ? "phone" : "wide", { scope: P, effectivePrefs: E, saveScopedPrefs: H } = At(), _ = ((Dt = E.roomDefaultViews) == null ? void 0 : Dt[t]) ?? null, [j, d] = Jo(y, t, _), { config: C, currentUser: N } = Fe(), A = (Ut = (Ht = C.rooms) == null ? void 0 : Ht.areaOverrides) == null ? void 0 : Ut[t], z = s.find((g) => g.areaId === t), h = (A == null ? void 0 : A.backgroundImageUrl) !== void 0 ? A.backgroundImageUrl : (A == null ? void 0 : A.picture) !== void 0 ? A.picture : (z == null ? void 0 : z.picture) ?? (a == null ? void 0 : a.picture) ?? null, R = In(h || null), b = (A == null ? void 0 : A.extraEntityIds) ?? [], x = f.useMemo(
    () => b.map((g) => o[g]).filter((g) => !!g),
    [b, o]
  ), M = (Vt = C.entities) == null ? void 0 : Vt.customizations, K = f.useMemo(() => {
    if (!a) return /* @__PURE__ */ new Set();
    const g = ut(a, { picture: (B) => st(B, u) || null });
    return new Set(g.map((B) => B.entityId));
  }, [a, u]), q = f.useMemo(
    () => a ? ut(a, {
      picture: (g) => st(g, u) || null,
      extraEntities: x,
      entityCustomizations: M
    }) : [],
    [a, u, x, M]
  ), U = f.useMemo(() => new Map(q.map((g) => [g.key, g])), [q]), oe = q.map((g) => `${g.key}:${g.section}:${g.model.name}:${g.size.phone}${g.size.wide}:${g.focus ?? ""}`).join("|"), re = f.useMemo(() => q.map(({ key: g, section: B, size: ce, focus: _e }) => ({ key: g, section: B, size: ce, focus: _e })), [oe]), V = Da(t, re, O, Za), me = Wo((g) => g.setEditingPage), [w, F] = f.useState(!1), [se, ie] = f.useState(!1), [de, ee] = f.useState(null), [X, Q] = f.useState(null), [ue, Ce] = f.useState(""), [le, k] = f.useState(null), [W, p] = f.useState(null), G = f.useMemo(() => On(C.preferences), [C.preferences]);
  f.useEffect(() => {
    me(V.editing ? "room" : null);
  }, [V.editing, me]), f.useEffect(() => () => me(null), [me]), f.useEffect(() => {
    !V.editing && $ !== null && D(null);
  }, [V.editing, $]);
  const [J, te] = f.useState({});
  f.useEffect(() => te({}), [t]);
  const he = f.useCallback(
    (g) => {
      const B = U.get(g);
      if (!B) return er;
      const ce = { ...B.model, ...J[g] };
      if (ce.kind !== "car") return ce;
      const _e = Tn(ce, G[zs(ce.entityId)], (ve) => $a(ve) ?? null);
      return B.focus ? { ..._e, focus: B.focus } : _e;
    },
    [U, J, G]
  ), we = f.useCallback((g) => U.get(g) ? ns(U.get(g)) : g, [U]), Se = f.useCallback(
    (g, B) => te((ce) => {
      var ve;
      const _e = { ...ce, [g]: { ...ce[g], ...B } };
      if (((ve = U.get(g)) == null ? void 0 : ve.model.kind) === "scene" && B.isOn)
        for (const Me of q) Me.key !== g && Me.model.kind === "scene" && (_e[Me.key] = { ..._e[Me.key], isOn: !1 });
      return _e;
    }),
    [U, q]
  ), Te = f.useMemo(() => {
    const g = new Map(r.split("").map((B) => B.split("\0")).map(([B, ce]) => [(ce ?? "").toLowerCase(), B]));
    return (B) => g.get(B.toLowerCase()) ?? null;
  }, [r]), fe = Aa(Se, { areaIdOf: Te }), Le = f.useCallback(
    (g, B) => {
      var ve;
      const ce = U.get(g);
      if (!ce) return;
      if (!!((ve = M == null ? void 0 : M[ce.entityId]) != null && ve.confirmAction) && Qo.has(B.type)) {
        p({ key: g, name: ns(ce), action: B });
        return;
      }
      fe({ key: g, model: he(g), targets: ce.targets }, B);
    },
    [U, M, he, fe]
  ), et = f.useCallback((g, B) => /* @__PURE__ */ e.jsx(Mn, { e: he(g), size: B, act: (ce) => Le(g, ce) }), [he, Le]), di = f.useCallback(
    async (g) => {
      const B = l.find((ve) => ve.area_id === g);
      if (!B) return;
      const ce = ut(B, {
        picture: (ve) => st(ve, u) || null,
        entityCustomizations: M
      }), _e = Pn(
        V.layout,
        ce.map(({ key: ve, section: Me, size: ui, focus: mi }) => ({ key: ve, section: Me, size: ui, focus: mi })),
        O
      );
      await H(
        {
          roomModes: { [g]: "custom" },
          proAreaLayouts: { version: 1, [g]: { [O]: _e } }
        },
        !0
      );
    },
    [l, u, M, V.layout, O, H]
  );
  if (!a)
    return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsxs(T, { variant: "ghost", size: "sm", onPress: i, className: "gap-1.5", children: [
        /* @__PURE__ */ e.jsx(L, { icon: As, size: 16 }),
        "All rooms"
      ] }) }),
      /* @__PURE__ */ e.jsx("div", { className: "pro-surface rounded-[22px] px-6 py-12 text-center text-sm text-muted", children: "This room is no longer in Home Assistant." })
    ] });
  const Ot = u ? st("/", u).replace(/\/$/, "") : "", dt = {
    id: t,
    name: (A == null ? void 0 : A.customName) || (A == null ? void 0 : A.name) || (z == null ? void 0 : z.name) || a.name,
    photo: R ? `url(${JSON.stringify(R)})` : null,
    items: re,
    haUrl: Ot ? `${Ot}/config/areas/area/${encodeURIComponent(t)}` : null
  }, Tt = s.filter((g) => g.areaId !== t), Lt = de ? ((Wt = U.get(de)) == null ? void 0 : Wt.entityId) ?? null : null, Mt = () => {
    const g = ue.trim();
    !g || !X || (X.mode === "create" ? V.update((B) => En(B, g).layout) : V.update((B) => zn(B, X.id, g)), Q(null), Ce(""));
  };
  return /* @__PURE__ */ e.jsxs("div", { className: ne("mx-auto w-full", V.editing && "pb-24"), style: { maxWidth: V.editing ? Yo[O] : void 0 }, children: [
    /* @__PURE__ */ e.jsx(
      eo,
      {
        views: !0,
        inset: !1,
        editor: V,
        hideEditBar: V.editing,
        headerEnd: c ? /* @__PURE__ */ e.jsx(Do, { onPress: c }) : void 0,
        view: j,
        onView: d,
        room: dt,
        rooms: s.map((g) => ({ id: g.areaId, name: g.name })),
        onRoom: n,
        onBack: i,
        model: he,
        name: we,
        onEditTile: (g) => {
          const B = U.get(g);
          B && !B.focus && ee(g);
        },
        onOpenEntities: () => ie(!0),
        onAddSection: () => {
          Ce(""), Q({ mode: "create" });
        },
        onRenameSection: (g) => {
          Ce(Ue(V.layout, g)), Q({ mode: "rename", id: g });
        },
        onEditSectionVisibility: (g) => k({ scope: "section", id: g, label: `${Ue(V.layout, g)} section` }),
        onEditTileVisibility: (g) => k({ scope: "card", id: g, label: we(g) }),
        visibilityCtx: {
          entities: o,
          device: O,
          user: N ? { id: N.id, isAdmin: N.isAdmin } : null
        },
        editExtras: /* @__PURE__ */ e.jsx(Xo, { cars: q.filter((g) => g.model.kind === "car" && !g.focus), chosen: G }),
        renderTile: et,
        actOn: Le,
        device: O
      }
    ),
    V.editing ? /* @__PURE__ */ e.jsx(
      io,
      {
        pageLabel: dt.name,
        editingDevice: O,
        detectedDevice: I,
        pinnedDevice: S,
        scope: P,
        mode: V.mode,
        isDirty: V.dirty,
        canUndo: V.canUndo,
        canRedo: V.canRedo,
        onUndo: V.undo,
        onRedo: V.redo,
        onCancel: V.cancel,
        onSave: V.save,
        onReset: V.reset,
        onSelectEditingDevice: (g) => D(g),
        onSetPinnedDevice: m,
        onCopyFrom: (g) => V.copyFromDevice(g),
        onAdminTargetChange: (g) => {
          V.cancel();
        },
        onToggleShare: (g) => {
        },
        onForkToPersonal: () => {
          V.cancel();
        },
        onRevertToShared: () => {
          V.cancel();
        },
        onResetToAuto: () => void V.resetToAuto(),
        primaryAction: {
          label: "Room",
          icon: It,
          onPress: () => F(!0)
        },
        extraActions: Tt.length > 0 ? /* @__PURE__ */ e.jsxs(Z, { children: [
          /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "ghost", className: "h-7 gap-1 text-xs", children: [
            /* @__PURE__ */ e.jsx(L, { icon: Ys, size: 13 }),
            "Copy layout to…"
          ] }),
          /* @__PURE__ */ e.jsx(Z.Popover, { placement: "top start", className: "max-h-[50dvh] min-w-48 overflow-y-auto", children: /* @__PURE__ */ e.jsx(Z.Menu, { "aria-label": "Copy room layout pattern to another room", onAction: (g) => void di(String(g)), children: Tt.map((g) => /* @__PURE__ */ e.jsx(Z.Item, { id: g.areaId, textValue: g.name, children: /* @__PURE__ */ e.jsx(ge, { children: g.name }) }, g.areaId)) }) })
        ] }) : void 0
      }
    ) : null,
    /* @__PURE__ */ e.jsx(Fo, { areaId: t, isOpen: w, onOpenChange: F }),
    /* @__PURE__ */ e.jsx(
      Go,
      {
        areaId: t,
        areaName: dt.name,
        isOpen: se,
        onOpenChange: ie,
        autoTileEntityIds: K
      }
    ),
    /* @__PURE__ */ e.jsx(
      Ko,
      {
        entityId: Lt,
        isOpen: !!Lt,
        onOpenChange: (g) => {
          g || ee(null);
        }
      }
    ),
    /* @__PURE__ */ e.jsx(
      Ho,
      {
        isOpen: !!le,
        onOpenChange: (g) => !g && k(null),
        page: "rooms",
        targetLabel: (le == null ? void 0 : le.label) ?? "",
        rules: (le == null ? void 0 : le.scope) === "section" ? ((Bt = V.layout.sectionRules) == null ? void 0 : Bt[le.id]) ?? [] : (le == null ? void 0 : le.scope) === "card" ? ((Ft = V.layout.cardRules) == null ? void 0 : Ft[le.id]) ?? [] : [],
        onSave: (g) => {
          le && (le.scope === "section" ? V.update((B) => ({ ...B, sectionRules: as(B.sectionRules, le.id, g) })) : V.update((B) => ({ ...B, cardRules: as(B.cardRules, le.id, g) })));
        }
      }
    ),
    /* @__PURE__ */ e.jsx(ye.Backdrop, { isOpen: !!X, onOpenChange: (g) => !g && Q(null), children: /* @__PURE__ */ e.jsx(ye.Container, { size: "sm", children: /* @__PURE__ */ e.jsxs(ye.Dialog, { "aria-label": (X == null ? void 0 : X.mode) === "rename" ? "Rename section" : "New section", className: "pro", "data-page": "rooms", children: [
      /* @__PURE__ */ e.jsx(ye.CloseTrigger, {}),
      /* @__PURE__ */ e.jsx(ye.Header, { children: /* @__PURE__ */ e.jsx(ye.Heading, { children: (X == null ? void 0 : X.mode) === "rename" ? "Rename section" : "New section" }) }),
      /* @__PURE__ */ e.jsxs(ye.Body, { className: "flex flex-col gap-3 pb-4", children: [
        /* @__PURE__ */ e.jsx(Be, { "aria-label": "Section title", value: ue, onChange: Ce, autoFocus: !0, children: /* @__PURE__ */ e.jsx(je, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ e.jsx(
          je.Input,
          {
            placeholder: "e.g. Desk, Bedside, Entertainment…",
            onKeyDown: (g) => {
              g.key === "Enter" && Mt();
            }
          }
        ) }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "ghost", onPress: () => Q(null), children: "Cancel" }),
          /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "primary", isDisabled: !ue.trim(), onPress: Mt, children: (X == null ? void 0 : X.mode) === "rename" ? "Save name" : "Create" })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ e.jsx(ye.Backdrop, { isOpen: !!W, onOpenChange: (g) => !g && p(null), children: /* @__PURE__ */ e.jsx(ye.Container, { size: "sm", children: /* @__PURE__ */ e.jsxs(ye.Dialog, { "aria-label": "Confirm action", className: "pro", "data-page": "rooms", children: [
      /* @__PURE__ */ e.jsx(ye.CloseTrigger, {}),
      /* @__PURE__ */ e.jsx(ye.Header, { children: /* @__PURE__ */ e.jsx(ye.Heading, { children: "Confirm action" }) }),
      /* @__PURE__ */ e.jsxs(ye.Body, { className: "flex flex-col gap-4 pb-4", children: [
        /* @__PURE__ */ e.jsxs("p", { className: "text-sm text-muted", children: [
          "Proceed with action on ",
          /* @__PURE__ */ e.jsx("span", { className: "font-semibold text-foreground", children: W == null ? void 0 : W.name }),
          "?"
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "ghost", onPress: () => p(null), children: "Cancel" }),
          /* @__PURE__ */ e.jsx(
            T,
            {
              size: "sm",
              variant: "primary",
              onPress: () => {
                if (!W) return;
                const g = U.get(W.key);
                g && fe({ key: W.key, model: he(W.key), targets: g.targets }, W.action), p(null);
              },
              children: "Confirm"
            }
          )
        ] })
      ] })
    ] }) }) })
  ] });
}
function Xo({ cars: t, chosen: s }) {
  const { updateConfig: i, uploadVehicleAsset: n } = Fe(), [a, l] = f.useState(null), [o, r] = f.useState({});
  if (!t.length) return null;
  const u = (c, v) => i((I) => ({ ...I, preferences: Ln(I.preferences, c, v) }));
  return /* @__PURE__ */ e.jsx("section", { "aria-label": "Car pictures", className: "flex flex-col gap-3 rounded-2xl bg-[color-mix(in_srgb,currentColor_4%,transparent)] p-3", children: t.map((c) => {
    const v = zs(c.entityId), I = s[v], S = async (m) => {
      l(v), r(($) => ({ ...$, [v]: "" }));
      try {
        const $ = await n(m, `car_${v}`.slice(0, 30));
        await u(v, $);
      } catch {
        r(($) => ({ ...$, [v]: "Could not upload the picture. PNG, JPEG or WebP up to 5 MB; uploading needs an admin." }));
      } finally {
        l(null);
      }
    };
    return /* @__PURE__ */ e.jsx(
      Sa,
      {
        label: `${c.model.name} picture`,
        source: I === os ? "none" : I ? "upload" : "entity",
        onSource: (m) => void u(v, m === "none" ? os : null),
        onUpload: (m) => void S(m),
        busy: a === v,
        error: o[v]
      },
      c.key
    );
  }) });
}
const er = { kind: "switch", entityId: "", name: "", available: !1, isOn: !1 };
export {
  br as default
};
