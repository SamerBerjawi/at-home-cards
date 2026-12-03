import { c2 as js, r as N, c7 as Ss, bk as rt, cb as te, eZ as ks, eA as $s, bm as As, e_ as Rs, $ as Is, e$ as Ps, f0 as Es, ch as Qt, bj as Ue, bc as Ts, bi as Jt, f1 as Os, f2 as Ds, cd as Ls, f3 as zs, c4 as Ms, f4 as Us, f5 as Hs, f6 as Vs, ca as Bs, cc as Ws, f7 as Gs, j as t, f8 as Fs, f9 as Ks, fa as qs, cj as Ys, ck as Zs, cl as Qs, ba as Xt, b7 as Js, l as B, a as F, Z as es, bs as ts, fb as Xs, c as ge, v as ss, o as Ee, cB as Te, aU as ei, fc as ti, h as si, i as Ct, k as jt, fd as St, d9 as ii, aj as kt, H as is, cC as Je, fe as Ve, cx as $t, cD as Xe, ff as At, d_ as Rt, m as et, n as ni, e4 as ai, eI as oi, F as ri, aS as li, d6 as ci, eG as ns, bw as Ne, g as fe, fg as Se, fh as di, bK as ui, fi as as, s as mi, b5 as It, e as Ke, d as os, fj as Pt, aG as fi, ct as rs, fk as pi, an as hi, fl as yi, cM as De, N as tt, cK as he, eN as gi, fm as Ye, fn as Et, fo as xi, cN as bi, ep as Be, w as Tt, M as pe, as as vi, p as _i, q as wi } from "./cards-wmlc-Cvv.js";
import { r as Ni, f as Ci, g as ls, N as Ot, w as ji } from "./sampleVehicles-De3FMb1C.js";
import { u as Si } from "./useTileActions-BYaaYdaI.js";
import { C as ki } from "./chosenTiles-Dpi7NwHe.js";
import { k as $i, g as lt, n as ct, j as Ai, R as Me, r as Ri, l as st, S as cs, m as it, E as Ii, H as Pi, o as Ei, p as Ze, q as Ti, t as Dt, F as Lt, A as Oi, v as Di, u as Li, T as zi } from "./TileEditSheet-BjUOxCcv.js";
import { i as zt, T as dt, I as ke, L as ze, u as Mi, a as Ui, P as Hi, k as Vi, V as Bi } from "./useProEditChrome-aLW5U34g.js";
import { M as Wi } from "./MusicNote01Icon-CLAJ8qEi.js";
import { H as Gi } from "./HeartCheckIcon-Bne50AgC.js";
import { R as Fi } from "./Robot01Icon-CoJRM1B3.js";
import { C as Ki } from "./CpuIcon-4_8a6xVT.js";
import { R as qi } from "./Router01Icon-C5F0ADDG.js";
import { u as Mt } from "./use-css-variable-CTtpZC-t.js";
import { a as Yi } from "./pageHeaderContext-D6UWcmE7.js";
import { S as We } from "./index-2QLN2HFr.js";
import { L as Zi } from "./Layers01Icon-CpQf5s7M.js";
const Qi = js({
  slots: {
    base: "tooltip",
    trigger: "tooltip__trigger"
  }
}), ds = /* @__PURE__ */ N.forwardRef(function(e, i) {
  let { onSelect: n, acceptedFileTypes: a, allowsMultiple: l, defaultCamera: d, children: v, acceptDirectory: p, ...r } = e, k = Ss(i), T = rt(r, {
    global: !0
  });
  return /* @__PURE__ */ te.createElement(te.Fragment, null, /* @__PURE__ */ te.createElement(ks, {
    onPress: () => {
      var P, g;
      (P = k.current) != null && P.value && (k.current.value = ""), (g = k.current) == null || g.click();
    }
  }, v), /* @__PURE__ */ te.createElement($s, {
    ...T,
    className: "",
    type: "file",
    ref: k,
    onClick: (P) => P.stopPropagation(),
    style: {
      display: "none"
    },
    accept: a == null ? void 0 : a.toString(),
    onChange: (P) => n == null ? void 0 : n(As(P).files),
    capture: d,
    multiple: l,
    // @ts-expect-error
    webkitdirectory: p ? "" : void 0
  }));
}), Ji = 1500, Ut = 500;
let Ce = {}, Xi = 0, Ie = !1, _e = null, je = null;
function us(s = {}) {
  let { delay: e = Ji, closeDelay: i = Ut } = s, { isOpen: n, open: a, close: l } = Rs(s), [d, v] = N.useState(!1), p = N.useMemo(() => `${++Xi}`, []), r = N.useRef(null), k = N.useRef(l), T = () => {
    Ce[p] = A;
  }, P = () => {
    for (let R in Ce) R !== p && (Ce[R](!0, !0), delete Ce[R]);
  }, g = (R) => {
    r.current && clearTimeout(r.current), r.current = null, P(), T(), v(!!R), Ie = !0, a(), _e && (clearTimeout(_e), _e = null), je && (clearTimeout(je), je = null);
  }, A = (R, h) => {
    v(!!h), R || i <= 0 ? (r.current && clearTimeout(r.current), r.current = null, k.current()) : r.current || (r.current = setTimeout(() => {
      r.current = null, k.current();
    }, i)), _e && (clearTimeout(_e), _e = null), Ie && (je && clearTimeout(je), je = setTimeout(() => {
      delete Ce[p], je = null, Ie = !1;
    }, Math.max(Ut, i)));
  }, W = () => {
    P(), T(), !n && !Ie ? (_e && clearTimeout(_e), _e = setTimeout(() => {
      _e = null, Ie = !0, g(!1);
    }, e)) : n || g(!0);
  };
  return N.useEffect(() => {
    k.current = l;
  }, [
    l
  ]), N.useEffect(() => () => {
    r.current && clearTimeout(r.current), Ce[p] && delete Ce[p];
  }, [
    p
  ]), {
    isOpen: n,
    shouldSkipAnimation: d,
    open: (R) => {
      !R && e > 0 && !r.current ? W() : g(Ie);
    },
    close: A
  };
}
const nt = /* @__PURE__ */ te.createContext(null);
function en(s) {
  let { children: e } = s, i = N.useContext(nt), [n, a] = N.useState(0), l = N.useMemo(() => ({
    parent: i,
    modalCount: n,
    addModal() {
      a((d) => d + 1), i && i.addModal();
    },
    removeModal() {
      a((d) => d - 1), i && i.removeModal();
    }
  }), [
    i,
    n
  ]);
  return /* @__PURE__ */ te.createElement(nt.Provider, {
    value: l
  }, e);
}
function tn() {
  let s = N.useContext(nt);
  return {
    modalProviderProps: {
      "aria-hidden": s && s.modalCount > 0 ? !0 : void 0
    }
  };
}
function sn(s) {
  let { modalProviderProps: e } = tn();
  return /* @__PURE__ */ te.createElement("div", {
    "data-overlay-container": !0,
    ...s,
    ...e
  });
}
function nn(s) {
  return /* @__PURE__ */ te.createElement(en, null, /* @__PURE__ */ te.createElement(sn, s));
}
function an(s) {
  let e = Is(), { portalContainer: i = e ? null : document.body, ...n } = s, { getContainer: a } = Ps();
  if (!s.portalContainer && a && (i = a()), te.useEffect(() => {
    if (i != null && i.closest("[data-overlay-container]")) throw new Error("An OverlayContainer must not be inside another container. Please change the portalContainer prop.");
  }, [
    i
  ]), !i) return null;
  let l = /* @__PURE__ */ te.createElement(nn, n);
  return /* @__PURE__ */ Es.createPortal(l, i);
}
function on(s, e) {
  let i = rt(s, {
    labelable: !0
  }), { hoverProps: n } = Qt({
    onHoverStart: () => e == null ? void 0 : e.open(!0),
    onHoverEnd: () => e == null ? void 0 : e.close()
  });
  return {
    tooltipProps: Ue(i, n, {
      role: "tooltip"
    })
  };
}
function rn(s, e, i) {
  let { isDisabled: n, trigger: a, shouldCloseOnPress: l = !0 } = s, d = Ts(), v = N.useRef(!1), p = N.useRef(!1), r = () => {
    (v.current || p.current) && e.open(p.current);
  }, k = (E) => {
    !v.current && !p.current && e.close(E);
  };
  N.useEffect(() => {
    let E = ($) => {
      i && i.current && $.key === "Escape" && ($.stopPropagation(), e.close(!0));
    };
    if (e.isOpen)
      return document.addEventListener("keydown", E, !0), () => {
        document.removeEventListener("keydown", E, !0);
      };
  }, [
    i,
    e
  ]);
  let T = () => {
    a !== "focus" && (Os() === "pointer" ? v.current = !0 : v.current = !1, r());
  }, P = () => {
    a !== "focus" && (p.current = !1, v.current = !1, k());
  }, g = () => {
    l && (p.current = !1, v.current = !1, k(!0));
  }, A = () => {
    Ds() && (p.current = !0, r());
  }, W = () => {
    p.current = !1, v.current = !1, k(!0);
  }, { hoverProps: R } = Qt({
    isDisabled: n,
    onHoverStart: T,
    onHoverEnd: P
  }), { focusableProps: h } = Jt({
    isDisabled: n,
    onFocus: A,
    onBlur: W
  }, i);
  return {
    triggerProps: {
      "aria-describedby": e.isOpen ? d : void 0,
      // oxlint-disable-next-line react/react-compiler
      ...Ue(h, R, {
        onPointerDown: g,
        onKeyDown: g
      }),
      tabIndex: void 0
    },
    tooltipProps: {
      id: d
    }
  };
}
const Oe = /* @__PURE__ */ N.createContext(null), ms = /* @__PURE__ */ N.createContext(null);
function ln(s) {
  let e = us(s), i = N.useRef(null), { triggerProps: n, tooltipProps: a } = rn(s, e, i);
  return /* @__PURE__ */ te.createElement(Ls, {
    values: [
      [
        Oe,
        e
      ],
      [
        ms,
        {
          ...a,
          triggerRef: i
        }
      ]
    ]
  }, /* @__PURE__ */ te.createElement(zs, {
    ...n,
    ref: i
  }, s.children));
}
const cn = /* @__PURE__ */ N.forwardRef(function({ UNSTABLE_portalContainer: e, ...i }, n) {
  [i, n] = Ms(i, n, ms);
  let a = N.useContext(Oe), l = us(i), d = i.isOpen != null || i.defaultOpen != null || !a ? l : a, v = Us(n, d.isOpen), p = i.isExiting || !d.shouldSkipAnimation && v || !1;
  return !d.isOpen && !p ? null : /* @__PURE__ */ te.createElement(an, {
    portalContainer: e
  }, /* @__PURE__ */ te.createElement(dn, {
    ...i,
    tooltipRef: n,
    isExiting: p
  }));
});
function dn(s) {
  let e = N.useContext(Oe), i = N.useRef(null), { overlayProps: n, arrowProps: a, placement: l, triggerAnchorPoint: d } = Hs({
    placement: s.placement || "top",
    targetRef: s.triggerRef,
    overlayRef: s.tooltipRef,
    arrowRef: i,
    offset: s.offset,
    crossOffset: s.crossOffset,
    isOpen: e.isOpen,
    arrowBoundaryOffset: s.arrowBoundaryOffset,
    shouldFlip: s.shouldFlip,
    containerPadding: s.containerPadding,
    onClose: () => e.close(!0)
  }), v = Vs(s.tooltipRef, !!l), p = s.isEntering || !e.shouldSkipAnimation && v || !1, r = Bs({
    ...s,
    defaultClassName: "react-aria-Tooltip",
    values: {
      placement: l,
      isEntering: p,
      isExiting: s.isExiting,
      state: e
    }
  });
  s = Ue(s, n);
  let { tooltipProps: k } = on(s, e), T = rt(s, {
    global: !0
  });
  return /* @__PURE__ */ te.createElement(Ws.div, {
    ...Ue(T, r, k),
    ref: s.tooltipRef,
    style: {
      ...n.style,
      "--trigger-anchor-point": d ? `${d.x}px ${d.y}px` : void 0,
      ...r.style
    },
    "data-placement": l ?? void 0,
    "data-entering": p || void 0,
    "data-exiting": s.isExiting || void 0
  }, /* @__PURE__ */ te.createElement(Gs.Provider, {
    value: {
      ...a,
      placement: l,
      ref: i
    }
  }, r.children));
}
const Ht = (s) => {
  if (!s) return;
  const e = s.trim(), i = parseFloat(e);
  if (!Number.isNaN(i))
    return e.endsWith("ms") ? i : e.endsWith("s") ? i * 1e3 : i;
}, ut = /* @__PURE__ */ N.createContext({}), un = ({
  children: s,
  shouldSkipAnimation: e
}) => {
  const i = N.use(Oe);
  return !i || e ? s : /* @__PURE__ */ t.jsx(Oe, {
    value: {
      ...i,
      shouldSkipAnimation: !1
    },
    children: s
  });
}, at = ({
  children: s,
  closeDelay: e,
  delay: i,
  shouldSkipAnimation: n = !1,
  ...a
}) => {
  const l = te.useMemo(() => Qi(), []), d = Mt("--tooltip-delay"), v = Mt("--tooltip-close-delay"), p = i ?? Ht(d), r = e ?? Ht(v), k = te.useMemo(() => ({
    slots: l
  }), [l]);
  return /* @__PURE__ */ t.jsx(ut, {
    value: k,
    children: /* @__PURE__ */ t.jsx(ln, {
      closeDelay: r,
      "data-slot": "tooltip-root",
      delay: p,
      ...a,
      children: /* @__PURE__ */ t.jsx(un, {
        shouldSkipAnimation: n,
        children: s
      })
    })
  });
};
at.displayName = "HeroUI.Tooltip";
const fs = ({
  children: s,
  className: e,
  defaultOpen: i,
  isExiting: n,
  isOpen: a,
  offset: l,
  ref: d,
  showArrow: v = !1,
  ...p
}) => {
  const {
    slots: r
  } = N.use(ut), k = l || (v ? 7 : 3), T = N.use(Oe), {
    isExiting: P,
    ref: g
  } = Ks(qs(a, i, T), {
    enabled: !(T != null && T.shouldSkipAnimation),
    ref: d
  });
  return /* @__PURE__ */ t.jsx(cn, {
    ...p,
    ref: g,
    className: Ys(e, r == null ? void 0 : r.base()),
    defaultOpen: i,
    isExiting: P || n,
    isOpen: a,
    offset: k,
    children: s
  });
};
fs.displayName = "HeroUI.Tooltip.Content";
const ps = ({
  children: s,
  className: e,
  ...i
}) => {
  const n = /* @__PURE__ */ t.jsx("svg", {
    "data-slot": "overlay-arrow",
    fill: "none",
    height: "12",
    viewBox: "0 0 12 12",
    width: "12",
    xmlns: "http://www.w3.org/2000/svg",
    children: /* @__PURE__ */ t.jsx("path", {
      d: "M0 0C5.48483 8 6.5 8 12 0Z"
    })
  }), a = /* @__PURE__ */ te.isValidElement(s) ? /* @__PURE__ */ te.cloneElement(s, {
    "data-slot": "overlay-arrow"
  }) : n;
  return /* @__PURE__ */ t.jsx(Fs, {
    "data-slot": "tooltip-arrow",
    ...i,
    className: e,
    children: a
  });
};
ps.displayName = "HeroUI.Tooltip.Arrow";
const hs = ({
  children: s,
  className: e,
  ...i
}) => {
  const {
    slots: n
  } = N.use(ut), a = N.useRef(null), {
    focusableProps: l
  } = Jt({}, a);
  return /* @__PURE__ */ t.jsx(Zs.div, {
    ref: a,
    className: Qs(n == null ? void 0 : n.trigger, e),
    "data-slot": "tooltip-trigger",
    role: "button",
    ...Ue(l, i),
    children: s
  });
};
hs.displayName = "HeroUI.Tooltip.Trigger";
const Vt = Object.assign(at, {
  Root: at,
  Trigger: hs,
  Content: fs,
  Arrow: ps
}), ys = [
  ["path", { d: "M3 16L7.46967 11.5303C7.80923 11.1908 8.26978 11 8.75 11C9.23022 11 9.69077 11.1908 10.0303 11.5303L14 15.5M15.5 17L14 15.5M21 16L18.5303 13.5303C18.1908 13.1908 17.7302 13 17.25 13C16.7698 13 16.3092 13.1908 15.9697 13.5303L14 15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 2.5C7.77027 2.5 5.6554 2.5 4.25276 3.69797C4.05358 3.86808 3.86808 4.05358 3.69797 4.25276C2.5 5.6554 2.5 7.77027 2.5 12C2.5 16.2297 2.5 18.3446 3.69797 19.7472C3.86808 19.9464 4.05358 20.1319 4.25276 20.302C5.6554 21.5 7.77027 21.5 12 21.5C16.2297 21.5 18.3446 21.5 19.7472 20.302C19.9464 20.1319 20.1319 19.9464 20.302 19.7472C21.5 18.3446 21.5 16.2297 21.5 12", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M15.5 5.5C16.0898 4.89316 17.6597 2.5 18.5 2.5C19.3403 2.5 20.9102 4.89316 21.5 5.5M18.5 3V9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], mn = [
  ["path", { d: "M15.5 18C15.5 19.933 13.933 21.5 12 21.5C10.067 21.5 8.5 19.933 8.5 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19.2311 18H4.76887C3.79195 18 3 17.208 3 16.2311C3 15.762 3.18636 15.3121 3.51809 14.9803L4.12132 14.3771C4.68393 13.8145 5 13.0514 5 12.2558V9.5C5 5.63401 8.13401 2.5 12 2.5C15.866 2.5 19 5.634 19 9.5V12.2558C19 13.0514 19.3161 13.8145 19.8787 14.3771L20.4819 14.9803C20.8136 15.3121 21 15.762 21 16.2311C21 17.208 20.208 18 19.2311 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], fn = [
  ["path", { d: "M12.828 6.00096C12.9388 5.68791 12.999 5.35099 12.999 5C12.999 3.34315 11.6559 2 9.99904 2C8.34219 2 6.99904 3.34315 6.99904 5C6.99904 5.35099 7.05932 5.68791 7.17008 6.00096C4.88532 6.0093 3.66601 6.09039 2.87772 6.87868C2.08951 7.66689 2.00836 8.88603 2 11.1704C2.31251 11.06 2.64876 11 2.99904 11C4.6559 11 5.99904 12.3431 5.99904 14C5.99904 15.6569 4.6559 17 2.99904 17C2.64876 17 2.31251 16.94 2 16.8296C2.00836 19.114 2.08951 20.3331 2.87772 21.1213C3.66593 21.9095 4.88508 21.9907 7.16941 21.999C7.05908 21.6865 6.99904 21.3503 6.99904 21C6.99904 19.3431 8.34219 18 9.99904 18C11.6559 18 12.999 19.3431 12.999 21C12.999 21.3503 12.939 21.6865 12.8287 21.999C15.113 21.9907 16.3322 21.9095 17.1204 21.1213C17.9086 20.333 17.9897 19.1137 17.9981 16.829C18.3111 16.9397 18.648 17 18.999 17C20.6559 17 21.999 15.6569 21.999 14C21.999 12.3431 20.6559 11 18.999 11C18.648 11 18.3111 11.0603 17.9981 11.171C17.9897 8.88627 17.9086 7.66697 17.1204 6.87868C16.3321 6.09039 15.1128 6.0093 12.828 6.00096Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], mt = [
  ["path", { d: "M3.95631 10.5829L3.03254 9.07084C2.74505 8.60024 2.7389 8.00978 3.01652 7.5333L3.63533 6.47124C3.90953 6.00064 4.41721 5.71571 4.96162 5.7269L6.69131 5.76245C6.92616 5.76728 7.15379 5.68727 7.34333 5.54846C7.79531 5.21745 8.28334 4.93276 8.80042 4.70139C9.01191 4.60675 9.19222 4.45165 9.30469 4.24903L10.1203 2.77965C10.3847 2.30328 10.8865 2.00781 11.4312 2.00781H12.6937C13.2384 2.00781 13.7403 2.30329 14.0047 2.77966L14.8202 4.24902C14.9327 4.45165 15.113 4.60675 15.3245 4.70139C15.8416 4.93274 16.3296 5.2174 16.7815 5.54838C16.9711 5.68718 17.1987 5.76718 17.4336 5.76235L19.1634 5.72676C19.7078 5.71557 20.2155 6.00049 20.4897 6.47111L21.1085 7.53314C21.3862 8.00963 21.38 8.60009 21.0925 9.07068L20.1687 10.5828C20.0481 10.7803 20.002 11.0134 20.0235 11.2439C20.0707 11.7486 20.0707 12.267 20.0235 12.7717C20.002 13.0022 20.0481 13.2353 20.1687 13.4329L21.0924 14.9448C21.3799 15.4154 21.3861 16.0058 21.1084 16.4823L20.4896 17.5444C20.2154 18.015 19.7077 18.2999 19.1633 18.2887L17.4338 18.2531C17.1989 18.2483 16.9713 18.3283 16.7817 18.4671C16.3297 18.7982 15.8416 19.0829 15.3245 19.3142C15.113 19.4089 14.9327 19.564 14.8202 19.7666L14.0047 21.236C13.7403 21.7123 13.2384 22.0078 12.6937 22.0078H11.4312C10.8866 22.0078 10.3847 21.7123 10.1203 21.236L9.30468 19.7665C9.19222 19.5639 9.01191 19.4088 8.80042 19.3142C8.28329 19.0828 7.79519 18.798 7.34316 18.467C7.15362 18.3282 6.92597 18.2482 6.69111 18.253L4.96175 18.2886C4.41733 18.2998 3.90963 18.0148 3.63543 17.5442L3.01663 16.4822C2.739 16.0057 2.74515 15.4152 3.03264 14.9446L3.95631 13.4327C4.07699 13.2351 4.12309 13.002 4.10154 12.7715C4.05437 12.267 4.05438 11.7486 4.10154 11.244C4.12308 11.0135 4.07699 10.7805 3.95631 10.5829Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "12.0625", cy: "12.0078", r: "3.5", stroke: "currentColor", strokeWidth: "1.5", key: "1" }]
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
const pn = "had_ha_url_route";
let hn = yn();
function yn() {
  try {
    if (typeof sessionStorage < "u" && sessionStorage.getItem(pn) === "internal")
      return "internal";
  } catch {
  }
  return "external";
}
function Qe(s) {
  let e = (s || "").trim();
  return e ? (/^wss:\/\//i.test(e) ? e = "https://" + e.slice(6) : /^ws:\/\//i.test(e) ? e = "http://" + e.slice(5) : /^https?:\/\//i.test(e) || (e = "http://" + e), e.replace(/\/api\/websocket\/?$/i, "").replace(/\/+$/, "")) : "";
}
function gn(s) {
  return s.replace(/^https:\/\//i, "wss://").replace(/^http:\/\//i, "ws://") + "/api/websocket";
}
function xn(s) {
  const e = Xt(), i = Qe(e == null ? void 0 : e.internalUrl);
  if (!i || hn !== "internal") return s;
  const n = Qe(e == null ? void 0 : e.httpUrl);
  return n && Qe(s) !== n ? s : /^wss?:\/\//i.test(s) ? gn(i) : i;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Canonical Asset URL Resolver Utility
 * Ensures custom vehicle PNG/JPEG/SVG assets, brand logos, and media files
 * resolve correctly across household devices, reverse proxies, and wall kiosks.
 */
function bn(s, e) {
  if (!s || typeof s != "string")
    return;
  const i = s.trim();
  if (!i)
    return;
  if (i.startsWith("data:") || i.startsWith("blob:"))
    return i;
  const n = (l) => l;
  if (i.startsWith("http://") || i.startsWith("https://"))
    return n(i);
  const a = i.startsWith("/") ? i : `/${i}`;
  if (a.startsWith("/local/")) {
    const l = Js() || Xt(), d = (l == null ? void 0 : l.serverUrl) || (l == null ? void 0 : l.server_url) || (l == null ? void 0 : l.httpUrl);
    if (d) {
      const v = xn(d).replace(/\/+$/, "").replace(/\/api\/websocket\/?$/, "").replace(/^ws/, "http");
      return n(`${v}${a}`);
    }
  }
  return n(a);
}
function vn({ label: s, source: e, onSource: i, onUpload: n, busy: a, error: l }) {
  const d = (v, p, r, k) => /* @__PURE__ */ t.jsxs(B, { size: "sm", variant: e === v ? "primary" : "secondary", "aria-pressed": e === v, isDisabled: a, onPress: k, className: "gap-1.5 text-xs", children: [
    /* @__PURE__ */ t.jsx(F, { icon: r, size: 14 }),
    p
  ] });
  return /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": s, className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ t.jsx("span", { className: "text-xs font-medium text-muted", children: s }),
    /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
      d("entity", "From the car", es, () => i("entity")),
      /* @__PURE__ */ t.jsx(ds, { acceptedFileTypes: ["image/png", "image/jpeg", "image/webp"], onSelect: (v) => (v == null ? void 0 : v[0]) && n(v[0]), children: d("upload", a ? "Uploading…" : "Upload your own…", ys, () => {
      }) }),
      d("none", "None", ts, () => i("none"))
    ] }),
    l ? /* @__PURE__ */ t.jsx("span", { className: "text-xs text-[hsl(4_82%_54%)]", children: l }) : null
  ] });
}
const _n = (s) => ({ ...s, collapsed: [...Xs] });
function ot(s, e) {
  return e.kind !== "car" || !s.focus ? $i(e) : e.available ? s.focus === "battery" || s.focus === "charging" ? e.charging === "charging" : s.focus === "lock" ? e.locked === !1 : s.focus === "climate" ? e.climateOn === !0 : !1 : !1;
}
function wn({ models: s, phone: e, className: i }) {
  return /* @__PURE__ */ t.jsx("p", { className: ge("max-w-[46ch] leading-snug", e ? "text-[17px]" : "text-[20px]", s.some(st) ? "text-[hsl(4_82%_54%)]" : "opacity-80", i), children: Ri(s) });
}
function gs({ props: s, editor: e }) {
  const i = e.layout, n = i.pinned.filter((d) => !i.hidden.includes(d));
  if (!n.length) return null;
  const a = e.editing ? lt(e, ct(s), !0) : void 0, l = a && { ...a, onMoveOnto: (d, v) => e.update((p) => ({ ...p, pinned: Cn(p.pinned, d, v) })), onMoveBy: (d, v) => e.update((p) => ({ ...p, pinned: jn(p.pinned, d, v) })) };
  return /* @__PURE__ */ t.jsxs("section", { "aria-label": "Pinned", className: "mb-6", children: [
    /* @__PURE__ */ t.jsxs("div", { className: "mb-2 flex items-center gap-1.5 px-1 text-[15px] font-semibold", children: [
      /* @__PURE__ */ t.jsx(F, { icon: Ai, size: 15, className: "text-[var(--accent)]" }),
      "Pinned"
    ] }),
    /* @__PURE__ */ t.jsx(Me, { keys: n, sizeOf: (d) => i.sizes[d], renderTile: s.renderTile, editing: l })
  ] });
}
function Nn({ props: s, editor: e, skip: i = () => !1 }) {
  const { room: n, model: a, renderTile: l } = s, d = e.layout, v = n.items.filter((h) => !i(h.key)), p = v.filter((h) => !d.hidden.includes(h.key) && ot(h, a(h.key))).map((h) => h.key), [r, k] = N.useState(p), T = p.join(",");
  N.useEffect(() => k((h) => p.every((E) => h.includes(E)) ? h : [...h, ...p.filter((E) => !h.includes(E))]), [T]);
  const P = d.pinned.filter((h) => !d.hidden.includes(h)), g = v.map((h) => h.key).filter((h) => r.includes(h) && !P.includes(h) && !d.hidden.includes(h)).sort((h, E) => Number(st(a(E))) - Number(st(a(h)))), A = /* @__PURE__ */ new Set([...P, ...e.editing ? [] : g]), W = ss(d).map((h) => ({ ...h, keys: h.keys.filter((E) => !A.has(E) && !i(E)) })).filter((h) => h.keys.length), R = e.editing ? lt(e, ct(s), !0) : void 0;
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(gs, { props: s, editor: e }),
    e.editing ? /* @__PURE__ */ t.jsx("p", { className: "mb-5 rounded-2xl bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] px-4 py-3 text-sm", children: "“Now” fills itself with what is on or needs a look. Pin a tile to keep it on top; set sizes and order below." }) : g.length ? /* @__PURE__ */ t.jsxs("section", { "aria-label": "Now", className: "mb-7", children: [
      /* @__PURE__ */ t.jsx("div", { className: "mb-2 px-1 text-[15px] font-semibold", children: "Now" }),
      /* @__PURE__ */ t.jsx(Me, { keys: g, sizeOf: (h) => d.sizes[h], renderTile: l })
    ] }) : null,
    W.length ? /* @__PURE__ */ t.jsxs("section", { "aria-label": e.editing ? "All tiles" : "Everything else", children: [
      e.editing ? null : /* @__PURE__ */ t.jsx("div", { className: "mb-2 px-1 text-[13px] font-semibold uppercase tracking-wide text-muted", children: "Everything else" }),
      /* @__PURE__ */ t.jsx("div", { className: ge(!e.editing && "pro-surface divide-y divide-[color-mix(in_srgb,currentColor_8%,transparent)] overflow-hidden rounded-[22px]"), children: W.map((h, E) => {
        const $ = e.editing || !d.collapsed.includes(h.id), L = h.keys.map(a), x = Ee(d, h.id);
        return e.editing ? /* @__PURE__ */ t.jsxs("section", { "aria-label": x, className: "mb-6", children: [
          /* @__PURE__ */ t.jsx(cs, { id: h.id, title: x, editor: e, index: E, count: W.length }),
          /* @__PURE__ */ t.jsx(Me, { keys: h.keys, sizeOf: (_) => d.sizes[_], renderTile: l, editing: R })
        ] }, h.id) : /* @__PURE__ */ t.jsxs("div", { children: [
          /* @__PURE__ */ t.jsxs(
            B,
            {
              variant: "ghost",
              "aria-expanded": $,
              onPress: () => e.commit((_) => ti(_, h.id)),
              className: "flex h-auto w-full items-center justify-start gap-3 rounded-none px-4 py-3.5 text-left",
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "text-[15px] font-semibold", children: x }),
                /* @__PURE__ */ t.jsx("span", { className: "min-w-0 flex-1 truncate text-[13px] font-normal text-muted", children: it(h.id, L) }),
                /* @__PURE__ */ t.jsx("span", { className: "text-[13px] font-normal tabular-nums text-muted", children: h.keys.length }),
                /* @__PURE__ */ t.jsx(F, { icon: $ ? Te : ei, size: 16, className: "shrink-0 opacity-60" })
              ]
            }
          ),
          $ ? /* @__PURE__ */ t.jsx(Me, { keys: h.keys, sizeOf: (_) => d.sizes[_], renderTile: l, className: "px-3 pb-3" }) : null
        ] }, h.id);
      }) })
    ] }) : null
  ] });
}
function Cn(s, e, i) {
  const n = s.filter((a) => a !== e);
  return n.splice(s.indexOf(i), 0, e), n;
}
function jn(s, e, i) {
  const n = s.indexOf(e), a = n + i;
  if (a < 0 || a >= s.length) return s;
  const l = [...s];
  return [l[n], l[a]] = [l[a], l[n]], l;
}
function Sn({
  views: s = !1,
  editor: e,
  view: i,
  onView: n,
  inset: a = !0,
  editExtras: l,
  editPanel: d,
  hideEditBar: v = !1,
  headerEnd: p,
  onEditTile: r,
  onOpenEntities: k,
  onAddSection: T,
  onRenameSection: P,
  onEditSectionVisibility: g,
  onEditTileVisibility: A,
  visibilityCtx: W,
  ...R
}) {
  const { room: h, device: E, model: $, renderTile: L } = R, [x, _] = N.useState("all"), o = i ?? x, b = (c) => n ? n(c) : _(c), C = s && o === "now" && !e.editing, w = e.layout, S = N.useRef(null), m = E === "phone", j = h.items.map((c) => $(c.key)), I = (c) => {
    const U = $(c);
    return U.kind === "scene" || U.kind === "reading";
  }, K = new Map(h.items.map((c) => [c.key, c])), ee = (c) => {
    const U = K.get(c);
    return U ? ot(U, $(c)) : !1;
  }, G = (e.editing ? si(w) : ss(w)).map((c) => {
    let U = c.keys.filter((V) => !I(V));
    return !e.editing && W && w.cardRules && (U = U.filter(
      (V) => {
        var Q;
        return Ct((Q = w.cardRules) == null ? void 0 : Q[V], {
          ...W,
          isActive: ee(V)
        });
      }
    )), { ...c, keys: U };
  }).filter((c) => {
    var U;
    return e.editing ? c.keys.length > 0 || jt(w, c.id) : c.keys.length === 0 ? !1 : W && ((U = w.sectionRules) != null && U[c.id]) ? Ct(w.sectionRules[c.id], {
      ...W,
      isActive: c.keys.some(ee)
    }) : !0;
  }), H = G.map((c) => ({ id: c.id, title: Ee(w, c.id) })), se = h.items.filter((c) => $(c.key).kind === "scene").map((c) => c.key), ie = h.items.filter((c) => $(c.key).kind === "reading").map((c) => c.key), O = St(se, w.railScenesOrder), le = St(ie, w.railReadingsOrder), f = O.filter((c) => !w.hidden.includes(c)), M = le.filter((c) => !w.hidden.includes(c)), J = h.items.filter((c) => !I(c.key) && !w.hidden.includes(c.key) && ot(c, $(c.key))).length, X = s && h.items.length && !e.editing ? /* @__PURE__ */ t.jsxs(ii, { "aria-label": "View", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([o]), onSelectionChange: (c) => b([...c][0]), className: "shrink-0", children: [
    /* @__PURE__ */ t.jsx(kt, { id: "all", className: "text-xs", children: "All" }),
    /* @__PURE__ */ t.jsxs(kt, { id: "now", className: "text-xs", children: [
      "Now",
      J ? ` · ${J}` : ""
    ] })
  ] }) : null, oe = (c) => {
    var U, V;
    return (V = (U = S.current) == null ? void 0 : U.querySelector(`[data-section="${c}"]`)) == null ? void 0 : V.scrollIntoView({ behavior: "smooth", block: "start" });
  }, Z = /* @__PURE__ */ t.jsx(
    "div",
    {
      "aria-hidden": !0,
      className: ge(
        "grid place-items-center overflow-hidden rounded-[22px] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]",
        m ? "h-full w-full" : "aspect-[4/3]"
      ),
      style: h.photo ? { backgroundImage: h.photo, backgroundSize: "cover", backgroundPosition: "center" } : void 0,
      children: h.photo ? null : /* @__PURE__ */ t.jsx(F, { icon: is, size: 28 })
    }
  ), Y = G.length > 1 && !C ? /* @__PURE__ */ t.jsx("nav", { "aria-label": "Sections", className: ge(m ? "flex gap-1.5 overflow-x-auto [scrollbar-width:none]" : "flex flex-col gap-0.5"), children: G.map((c) => /* @__PURE__ */ t.jsxs(B, { size: "sm", variant: m ? "secondary" : "ghost", onPress: () => oe(c.id), className: ge(m ? "h-8 shrink-0 rounded-full px-3 text-xs" : "h-9 justify-between rounded-xl px-3 text-[13px]"), children: [
    /* @__PURE__ */ t.jsx("span", { children: Ee(w, c.id) }),
    m ? null : /* @__PURE__ */ t.jsx("span", { className: "text-xs font-normal text-muted", children: it(c.id, c.keys.map($)) || c.keys.length })
  ] }, c.id)) }) : null, q = ct(R), re = e.editing && (O.length > 0 || le.length > 0) ? /* @__PURE__ */ t.jsxs("section", { "aria-label": "Scenes and readings in rail", className: "pro-surface mb-5 flex flex-col gap-3 rounded-2xl p-3", children: [
    O.length > 0 ? /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ t.jsx("p", { className: "text-xs font-semibold text-muted", children: "Scenes order & visibility" }),
      O.map((c, U) => {
        const V = w.hidden.includes(c);
        return /* @__PURE__ */ t.jsxs("div", { className: "flex items-center gap-1.5 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
          /* @__PURE__ */ t.jsx("span", { className: ge("min-w-0 flex-1 truncate font-medium", V && "text-muted line-through"), children: q(c) }),
          /* @__PURE__ */ t.jsx(B, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: U === 0, "aria-label": `Move ${q(c)} up`, onPress: () => e.update((Q) => ({ ...Q, railScenesOrder: Ve(se, Q.railScenesOrder, c, -1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ t.jsx(F, { icon: Je, size: 14 }) }),
          /* @__PURE__ */ t.jsx(B, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: U === O.length - 1, "aria-label": `Move ${q(c)} down`, onPress: () => e.update((Q) => ({ ...Q, railScenesOrder: Ve(se, Q.railScenesOrder, c, 1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ t.jsx(F, { icon: Te, size: 14 }) }),
          r ? /* @__PURE__ */ t.jsx(B, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${q(c)}`, onPress: () => r(c), className: "size-7 min-w-0", children: /* @__PURE__ */ t.jsx(F, { icon: zt, size: 14 }) }) : null,
          /* @__PURE__ */ t.jsx(B, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": V ? `Show ${q(c)}` : `Hide ${q(c)}`, onPress: () => e.update((Q) => V ? At(Q, c) : Rt(Q, c)), className: "size-7 min-w-0", children: /* @__PURE__ */ t.jsx(F, { icon: V ? $t : Xe, size: 14 }) })
        ] }, c);
      })
    ] }) : null,
    le.length > 0 ? /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ t.jsx("p", { className: "text-xs font-semibold text-muted", children: "Readings order & visibility" }),
      le.map((c, U) => {
        const V = w.hidden.includes(c);
        return /* @__PURE__ */ t.jsxs("div", { className: "flex items-center gap-1.5 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
          /* @__PURE__ */ t.jsx("span", { className: ge("min-w-0 flex-1 truncate font-medium", V && "text-muted line-through"), children: q(c) }),
          /* @__PURE__ */ t.jsx(B, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: U === 0, "aria-label": `Move ${q(c)} up`, onPress: () => e.update((Q) => ({ ...Q, railReadingsOrder: Ve(ie, Q.railReadingsOrder, c, -1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ t.jsx(F, { icon: Je, size: 14 }) }),
          /* @__PURE__ */ t.jsx(B, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: U === le.length - 1, "aria-label": `Move ${q(c)} down`, onPress: () => e.update((Q) => ({ ...Q, railReadingsOrder: Ve(ie, Q.railReadingsOrder, c, 1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ t.jsx(F, { icon: Te, size: 14 }) }),
          r ? /* @__PURE__ */ t.jsx(B, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${q(c)}`, onPress: () => r(c), className: "size-7 min-w-0", children: /* @__PURE__ */ t.jsx(F, { icon: zt, size: 14 }) }) : null,
          /* @__PURE__ */ t.jsx(B, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": V ? `Show ${q(c)}` : `Hide ${q(c)}`, onPress: () => e.update((Q) => V ? At(Q, c) : Rt(Q, c)), className: "size-7 min-w-0", children: /* @__PURE__ */ t.jsx(F, { icon: V ? $t : Xe, size: 14 }) })
        ] }, c);
      })
    ] }) : null
  ] }) : null, ve = /* @__PURE__ */ t.jsxs("div", { className: "@container min-w-0 flex-1", children: [
    h.items.length ? null : /* @__PURE__ */ t.jsx(Ii, { room: h.name, href: h.haUrl }),
    h.items.length && !G.length && !e.editing ? /* @__PURE__ */ t.jsxs("p", { className: "px-1 py-6 text-sm text-muted", children: [
      "Only readings here: they're all on the ",
      m ? "top" : "left",
      "."
    ] }) : null,
    e.editing && d ? /* @__PURE__ */ t.jsx("div", { className: "mb-4", children: d }) : null,
    e.editing && (T || k) ? /* @__PURE__ */ t.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-2", children: [
      T ? /* @__PURE__ */ t.jsxs(B, { size: "sm", variant: "secondary", onPress: T, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ t.jsx(F, { icon: et, size: 14 }),
        "New section"
      ] }) : null,
      k ? /* @__PURE__ */ t.jsxs(B, { size: "sm", variant: "secondary", onPress: k, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ t.jsx(F, { icon: et, size: 14 }),
        "Add / manage entities"
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ t.jsx(Pi, { editor: e, name: q }),
    e.editing && l ? /* @__PURE__ */ t.jsx("div", { className: "mb-5", children: l }) : null,
    re,
    s && e.editing ? /* @__PURE__ */ t.jsx(gs, { props: R, editor: e }) : null,
    G.map((c, U) => {
      var we, $e;
      const V = c.keys.map($), Q = c.id === "lights" && V.some((ce) => ce.isOn && ce.available), ue = Ee(w, c.id), xe = jt(w, c.id);
      return /* @__PURE__ */ t.jsxs("section", { "data-section": c.id, "aria-label": ue, className: ge("mb-6", m ? "scroll-mt-14" : "scroll-mt-4"), children: [
        /* @__PURE__ */ t.jsx(
          cs,
          {
            id: c.id,
            title: ue,
            summary: it(c.id, V),
            editor: e,
            index: U,
            count: G.length,
            isCustom: xe,
            hasVisibilityRules: !!(($e = (we = w.sectionRules) == null ? void 0 : we[c.id]) != null && $e.length),
            onEditVisibility: g ? () => g(c.id) : void 0,
            onRename: xe && P ? () => P(c.id) : void 0,
            onDelete: xe ? () => e.update((ce) => ni(ce, c.id, h.items)) : void 0,
            action: Q ? /* @__PURE__ */ t.jsx(B, { size: "sm", variant: "secondary", onPress: () => Ei(R, c.keys), className: "h-8 rounded-full px-3 text-xs", children: "All off" }) : void 0
          }
        ),
        c.keys.length === 0 && e.editing ? /* @__PURE__ */ t.jsx("div", { className: "flex min-h-20 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section — open any tile’s “⋯” menu and choose Move to section." }) : /* @__PURE__ */ t.jsx(
          Me,
          {
            keys: c.keys,
            sizeOf: (ce) => w.sizes[ce],
            renderTile: L,
            editing: e.editing ? lt(e, q, s, {
              items: h.items,
              sections: H,
              currentSection: c.id,
              onEditTile: r,
              hasVisibilityRules: (ce) => {
                var Ae, He;
                return !!((He = (Ae = w.cardRules) == null ? void 0 : Ae[ce]) != null && He.length);
              },
              onEditVisibility: A
            }) : void 0
          }
        )
      ] }, c.id);
    })
  ] }), y = C ? /* @__PURE__ */ t.jsxs("div", { className: "@container min-w-0 flex-1", children: [
    m ? null : /* @__PURE__ */ t.jsx(wn, { models: j, phone: m, className: "mb-5 px-1" }),
    /* @__PURE__ */ t.jsx(Nn, { props: R, editor: e, skip: I })
  ] }) : ve;
  if (m) {
    const c = h.items.length && !v || p ? /* @__PURE__ */ t.jsxs("span", { className: "flex items-center gap-0.5", children: [
      h.items.length && !v ? /* @__PURE__ */ t.jsx(Ze, { editor: e, device: E, compact: !e.editing }) : null,
      p
    ] }) : null;
    return /* @__PURE__ */ t.jsxs("div", { ref: S, className: ge(a ? "px-4 pb-6 pt-3" : "pb-6"), children: [
      /* @__PURE__ */ t.jsx(Ti, { room: h, rooms: R.rooms, onRoom: R.onRoom, onBack: R.onBack, hidePicker: !0, right: c }),
      /* @__PURE__ */ t.jsxs("header", { className: "mb-3.5 mt-1.5 flex items-center gap-3", children: [
        /* @__PURE__ */ t.jsx("div", { className: "size-[84px] shrink-0", children: Z }),
        /* @__PURE__ */ t.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
          /* @__PURE__ */ t.jsx(Dt, { room: h, rooms: R.rooms, onRoom: R.onRoom }),
          /* @__PURE__ */ t.jsx(Lt, { models: j, className: "text-[13px]" })
        ] })
      ] }),
      e.editing && h.items.length && !v ? /* @__PURE__ */ t.jsx("div", { className: "mb-3", children: /* @__PURE__ */ t.jsx(Ze, { editor: e, device: E }) }) : null,
      f.length ? /* @__PURE__ */ t.jsx("div", { className: "-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none]", children: f.map((U) => /* @__PURE__ */ t.jsx("div", { className: "h-[52px] min-w-[144px] max-w-[208px] shrink-0", children: L(U, "xs") }, U)) }) : null,
      Y || X ? /* @__PURE__ */ t.jsxs("div", { className: "sticky top-0 z-10 -mx-4 mb-3 flex items-center gap-2 bg-[var(--background)]/85 px-4 py-2 backdrop-blur-md", children: [
        X,
        Y ? /* @__PURE__ */ t.jsx("div", { className: "min-w-0 flex-1", children: Y }) : null
      ] }) : null,
      y
    ] });
  }
  const D = /* @__PURE__ */ t.jsxs("div", { className: "flex items-center gap-1", children: [
    h.items.length && !v ? /* @__PURE__ */ t.jsx(Ze, { editor: e, device: E }) : null,
    /* @__PURE__ */ t.jsx(Oi, { onBack: R.onBack }),
    /* @__PURE__ */ t.jsx(Di, { room: h, rooms: R.rooms, onRoom: R.onRoom }),
    p
  ] });
  return /* @__PURE__ */ t.jsxs("div", { ref: S, className: ge("flex items-start gap-6", a ? "px-6 pb-8 pt-4" : "pb-8"), children: [
    /* @__PURE__ */ t.jsxs("aside", { "aria-label": h.name, className: "sticky top-4 flex max-h-[calc(100vh-2rem)] w-[248px] shrink-0 flex-col gap-4 overflow-y-auto [scrollbar-width:thin] [&>*]:shrink-0", children: [
      /* @__PURE__ */ t.jsxs("div", { children: [
        /* @__PURE__ */ t.jsx(Dt, { room: h, rooms: R.rooms, onRoom: R.onRoom, titleClassName: "text-[28px] font-semibold" }),
        /* @__PURE__ */ t.jsx(Lt, { models: j, className: "mt-1.5" })
      ] }),
      Z,
      f.length ? /* @__PURE__ */ t.jsx(Bt, { title: "Scenes", keys: f, renderTile: L }) : null,
      M.length ? /* @__PURE__ */ t.jsx(Bt, { title: "Readings", keys: M, renderTile: L }) : null,
      Y ? /* @__PURE__ */ t.jsxs("div", { children: [
        /* @__PURE__ */ t.jsx("p", { className: "mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-muted", children: "On this page" }),
        Y
      ] }) : null
    ] }),
    s ? /* @__PURE__ */ t.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ t.jsxs("div", { className: "mb-4 flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ t.jsx("div", { children: X }),
        D
      ] }),
      y
    ] }) : /* @__PURE__ */ t.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ t.jsx("div", { className: "mb-4 flex justify-end", children: D }),
      ve
    ] })
  ] });
}
function Bt({ title: s, keys: e, renderTile: i }) {
  return /* @__PURE__ */ t.jsxs("section", { "aria-label": s, children: [
    /* @__PURE__ */ t.jsx("p", { className: "mb-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-muted", children: s }),
    /* @__PURE__ */ t.jsx("ul", { className: "grid grid-cols-1 gap-2", style: { gridAutoRows: "68px" }, children: e.map((n) => /* @__PURE__ */ t.jsx("li", { className: "min-w-0", children: i(n, "xs") }, n)) })
  ] });
}
N.createContext(void 0);
N.createContext(void 0);
const xs = [
  {
    label: "Home",
    items: [
      { id: "overview", label: "Overview", icon: ai },
      { id: "rooms", label: "Rooms", icon: oi },
      { id: "energy", label: "Energy", icon: ri },
      { id: "security", label: "Security", icon: li }
    ]
  },
  {
    label: "Life",
    items: [
      { id: "media", label: "Media", icon: Wi },
      { id: "mobility", label: "Mobility", icon: es },
      { id: "health", label: "Health", icon: Gi },
      { id: "vacuums", label: "Vacuums", icon: Fi }
    ]
  },
  {
    label: "System",
    items: [
      { id: "system", label: "System", icon: Ki },
      { id: "network", label: "Network", icon: qi },
      { id: "automations", label: "Automations", icon: ci },
      { id: "integrations", label: "Integrations", icon: fn }
    ]
  }
], kn = { id: "settings", label: "Settings", icon: mt };
xs.reduce((s, e) => s + e.items.length, 0) + 1;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Global Event & Alert Center Store
 * Manages transient toasts, active persistent alerts, and critical emergency modals.
 */
const me = ns((s, e) => ({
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
    return s((l) => ({
      // Limit to 5 active toasts on screen at once to avoid clutter
      toasts: [a, ...l.toasts.filter((d) => d.id !== n)].slice(0, 5)
    })), n;
  },
  removeToast: (i) => {
    s((n) => ({
      toasts: n.toasts.filter((a) => a.id !== i)
    }));
  },
  clearAllToasts: () => {
    s({ toasts: [] });
  },
  addAlert: (i) => {
    const n = i.id || `alert_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, a = {
      ...i,
      id: n,
      timestamp: Date.now(),
      isRead: !1,
      isDismissed: !1
    };
    return s((l) => {
      const d = l.alerts.filter((v) => v.id !== n);
      return {
        alerts: [a, ...d]
      };
    }), n;
  },
  dismissAlert: async (i, n) => {
    s((l) => ({
      alerts: l.alerts.filter((d) => d.id !== i)
    })), e().removeToast(i);
    const a = n || (i.startsWith("pn_") ? i.replace("pn_", "") : null);
    if (a)
      try {
        await Ne.callService("persistent_notification", "dismiss", {
          notification_id: a
        });
      } catch (l) {
        console.warn(`[AlertStore] Failed to dismiss HA persistent_notification ${a}:`, l);
      }
  },
  clearAllAlerts: async () => {
    const i = e().alerts;
    s({ alerts: [], toasts: [] });
    for (const n of i) {
      const a = n.haNotificationId || (n.id.startsWith("pn_") ? n.id.replace("pn_", "") : null);
      if (a)
        try {
          await Ne.callService("persistent_notification", "dismiss", {
            notification_id: a
          });
        } catch {
        }
    }
  },
  markAllAsRead: () => {
    s((i) => ({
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
    s({ criticalAlert: a }), e().addAlert({
      id: n,
      title: i.title,
      message: i.message,
      severity: "critical",
      category: "hazard",
      entityId: i.entityId,
      areaName: i.areaName
    }), e().addToast({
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
    s((i) => i.criticalAlert ? {
      criticalAlert: {
        ...i.criticalAlert,
        acknowledged: !0
      }
    } : { criticalAlert: null }), setTimeout(() => {
      s({ criticalAlert: null });
    }, 300);
  },
  setDrawerOpen: (i) => {
    s({ isDrawerOpen: i }), i && e().markAllAsRead();
  },
  toggleDrawer: () => {
    const i = !e().isDrawerOpen;
    e().setDrawerOpen(i);
  }
}));
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Shared state for one notification extraction pass. Each collector pushes into `items` and
 * records ids in `seenIds` so the same condition is never reported twice.
 */
function $n(s) {
  const e = s.entityRegistry || [], i = s.dismissedNotificationIds || [];
  return {
    ...s,
    entityRegistry: e,
    nativeNotifications: s.nativeNotifications || [],
    nativePersistentNotifications: s.nativePersistentNotifications || [],
    nativeRepairs: s.nativeRepairs || [],
    dismissedNotificationIds: i,
    items: [],
    dismissedSet: new Set(i),
    seenIds: /* @__PURE__ */ new Set(),
    registryMap: new Map(e.map((n) => [n.entity_id, n]))
  };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Software, firmware, HACS and Core updater notifications.
 */
function An(s) {
  var _, o, b, C, w, S;
  const {
    items: e,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: v,
    nativeNotifications: p,
    nativePersistentNotifications: r,
    nativeRepairs: k,
    dismissedNotificationIds: T,
    callHAService: P,
    dismissNotification: g,
    updateEntityState: A,
    installUpdate: W,
    skipUpdate: R,
    clearSkippedUpdate: h,
    storeAlerts: E
  } = s, $ = /* @__PURE__ */ new Map();
  for (const m of l.update || [])
    $.set(m.entity_id, {
      entity_id: m.entity_id,
      name: m.name || m.entity_id,
      state: m.state,
      attributes: m.attributes || {}
    });
  for (const m of Object.values(d))
    (_ = m == null ? void 0 : m.entity_id) != null && _.startsWith("update.") && !$.has(m.entity_id) && $.set(m.entity_id, {
      entity_id: m.entity_id,
      name: ((o = m.attributes) == null ? void 0 : o.friendly_name) || ((b = m.attributes) == null ? void 0 : b.title) || m.entity_id,
      state: m.state,
      attributes: m.attributes || {}
    });
  for (const m of $.values()) {
    const j = d[m.entity_id] || { state: m.state, attributes: m.attributes }, I = j.attributes || {}, K = j.state === "on" || j.state === "true", ee = !!I.latest_version && I.latest_version !== I.installed_version, de = j.state && j.state !== "off" && j.state !== "unavailable" && j.state !== "unknown" && j.state !== "idle" && !!I.installed_version && j.state !== I.installed_version, G = I.latest_version || (de ? j.state : "1.0.1"), H = !!I.in_progress || j.state === "installing", se = !!(I.skipped_version && (I.skipped_version === G || j.state === "off")), ie = i.has(m.entity_id) || i.has(`skipped_${m.entity_id}`) || I.skipped_version && i.has(`skipped_${m.entity_id}_${I.skipped_version}`);
    if (se && ie)
      continue;
    if (K || ee || de || H || se) {
      const le = I.installed_version || "1.0.0", f = I.title || I.friendly_name || m.name, M = I.release_summary || "", J = I.release_url, X = I.release_notes, oe = a.get(m.entity_id);
      let Z = oe == null ? void 0 : oe.platform;
      if (!Z) {
        const re = m.entity_id.toLowerCase();
        re.includes("home_assistant") || re.includes("core") ? Z = "homeassistant" : re.includes("hacs") ? Z = "hacs" : re.includes("zigbee2mqtt") ? Z = "zigbee2mqtt" : re.includes("esphome") ? Z = "esphome" : re.includes("tp_link") || re.includes("tplink") ? Z = "tplink" : re.includes("shelly") ? Z = "shelly" : re.includes("wled") ? Z = "wled" : re.includes("hue") ? Z = "hue" : Z = I.device_class || m.entity_id.replace(/^update\./, "").split("_")[0];
      }
      const Y = I.source || (oe != null && oe.platform ? oe.platform.toUpperCase() : "Home Assistant"), q = I.entity_picture || ((C = I.data) == null ? void 0 : C.image) || I.image;
      n.add(m.entity_id), e.push({
        id: m.entity_id,
        entity_id: m.entity_id,
        category: "update",
        severity: "update",
        title: H ? `Installing: ${f}` : se ? `Skipped: ${f}` : f,
        message: H ? `Installing update to version ${G}... Please do not reboot your system.` : M,
        installedVersion: le,
        latestVersion: G,
        releaseSummary: M,
        releaseUrl: J,
        releaseNotes: X,
        domain: Z,
        source: Y,
        image: q,
        inProgress: H,
        updatePercentage: typeof I.update_percentage == "number" ? I.update_percentage : void 0,
        skippedVersion: I.skipped_version || null,
        autoUpdate: !!I.auto_update,
        createdAt: I.release_date || j.last_updated,
        dismissable: se,
        onDismiss: se ? () => {
          g(m.entity_id), g(`skipped_${m.entity_id}`), I.skipped_version && g(`skipped_${m.entity_id}_${I.skipped_version}`);
        } : void 0,
        actions: [
          ...H ? [] : se ? [
            {
              id: "unskip",
              label: "Unskip Update",
              variant: "secondary",
              onClick: async () => {
                h ? await h(m.entity_id) : (await P("update", "clear_skipped", { entity_id: m.entity_id }, { entity_id: m.entity_id }), A && A(m.entity_id, "on", { skipped_version: null })), fe.getState().restoreNotification(m.entity_id);
              }
            }
          ] : [
            {
              id: "install",
              label: "Install Now",
              variant: "primary",
              onClick: async () => {
                W ? await W(m.entity_id) : (A && A(m.entity_id, "installing", { in_progress: !0, update_percentage: 20 }), await P("update", "install", { backup: !1, entity_id: m.entity_id }, { entity_id: m.entity_id }));
              }
            },
            {
              id: "skip",
              label: "Skip Version",
              variant: "ghost",
              onClick: async () => {
                R ? await R(m.entity_id) : (await P("update", "skip", { entity_id: m.entity_id }, { entity_id: m.entity_id }), A && A(m.entity_id, "off", { skipped_version: G }));
              }
            }
          ],
          ...J ? [
            {
              id: "release_notes",
              label: "Release Notes",
              variant: "ghost",
              onClick: () => {
                Se(J);
              }
            }
          ] : []
        ]
      });
    }
  }
  const L = d["sensor.hacs"];
  if (L && (Number(L.state) > 0 || Array.isArray((w = L.attributes) == null ? void 0 : w.repositories) && L.attributes.repositories.length > 0)) {
    const m = Array.isArray((S = L.attributes) == null ? void 0 : S.repositories) ? L.attributes.repositories : [];
    for (const j of m) {
      const I = `hacs_update_${j.name || j.display_name || Math.random().toString(36).substring(7)}`;
      if (n.has(I)) continue;
      n.add(I);
      const K = j.display_name || j.name || "HACS Integration", ee = j.installed_version || "Installed", de = j.available_version || "Latest", G = j.description || `HACS update available for ${K}`, H = j.release_notes || j.changelog || j.description, se = j.name && j.name.includes("/") ? `https://github.com/${j.name}/releases` : void 0;
      let ie = j.domain;
      if (!ie && j.name) {
        const O = j.name.split("/");
        ie = O[O.length - 1];
      }
      ie || (ie = "hacs"), e.push({
        id: I,
        entity_id: "sensor.hacs",
        category: "update",
        severity: "update",
        title: `HACS: ${K}`,
        message: G,
        installedVersion: ee,
        latestVersion: de,
        releaseSummary: G,
        releaseNotes: H,
        releaseUrl: se,
        domain: ie,
        source: "HACS",
        createdAt: L.last_updated,
        dismissable: !1,
        actions: [
          ...j.name && j.name.includes("/") ? [
            {
              id: `hacs_notes_${j.name}`,
              label: "View Repository",
              variant: "ghost",
              onClick: () => {
                Se(`https://github.com/${j.name}`);
              }
            }
          ] : []
        ]
      });
    }
  }
  const x = d["binary_sensor.updater"];
  if (x && (x.state === "on" || x.state === "true")) {
    const m = "ha_updater_binary_sensor";
    if (!n.has(m)) {
      n.add(m);
      const j = x.attributes || {}, I = j.newest_version || "Latest", K = j.release_notes;
      e.push({
        id: m,
        entity_id: "binary_sensor.updater",
        category: "update",
        severity: "update",
        title: "Home Assistant Core Update Available",
        message: K || `Home Assistant ${I} is ready to install.`,
        latestVersion: I,
        releaseNotes: typeof K == "string" ? K : void 0,
        releaseUrl: typeof K == "string" && K.startsWith("http") ? K : "https://www.home-assistant.io/latest-blogs/",
        domain: "homeassistant",
        source: "Home Assistant Core",
        createdAt: x.last_updated,
        dismissable: !1,
        actions: [
          ...K ? [
            {
              id: "ha_updater_notes",
              label: "Release Notes",
              variant: "ghost",
              onClick: () => {
                Se(typeof K == "string" && K.startsWith("http") ? K : "https://www.home-assistant.io/latest-blogs/");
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
function Rn(s) {
  var x;
  const {
    items: e,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: v,
    nativeNotifications: p,
    nativePersistentNotifications: r,
    nativeRepairs: k,
    dismissedNotificationIds: T,
    callHAService: P,
    dismissNotification: g,
    updateEntityState: A,
    installUpdate: W,
    skipUpdate: R,
    clearSkippedUpdate: h,
    storeAlerts: E
  } = s, $ = [...p, ...r];
  for (const _ of $) {
    const o = _.notification_id || `ha_notif_${_.title || ""}`;
    if (n.has(o) || i.has(o)) continue;
    n.add(o);
    const b = _.title || "Home Assistant Notification", C = _.message || "Notification received from Home Assistant.", w = _.created_at, S = b.toLowerCase().includes("restart") || C.toLowerCase().includes("restart") || b.toLowerCase().includes("reboot") || C.toLowerCase().includes("reboot"), m = _.domain || (S ? "homeassistant" : void 0), j = _.source || (S ? "Home Assistant" : void 0);
    e.push({
      id: o,
      entity_id: `persistent_notification.${o}`,
      category: S ? "restart" : "persistent_notification",
      severity: S ? "warning" : "info",
      title: b,
      message: C,
      domain: m,
      source: j,
      createdAt: w,
      dismissable: !0,
      actions: [
        ...S ? [
          {
            id: `restart_${o}`,
            label: "Restart Now",
            variant: "primary",
            onClick: async () => {
              await P("homeassistant", "restart", {}).catch(() => {
              }), await P("persistent_notification", "dismiss", { notification_id: _.notification_id }).catch(() => {
              }), g(o);
            }
          }
        ] : [],
        {
          id: "dismiss",
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await P("persistent_notification", "dismiss", { notification_id: _.notification_id }), g(o);
          }
        }
      ],
      onDismiss: async () => {
        await P("persistent_notification", "dismiss", { notification_id: _.notification_id }), g(o);
      }
    });
  }
  const L = Object.values(d).filter(
    (_) => _.entity_id.startsWith("persistent_notification.") && _.state !== "dismissed"
  );
  for (const _ of L) {
    const o = _.attributes.notification_id || _.entity_id;
    if (n.has(o) || n.has(_.entity_id) || i.has(o) || i.has(_.entity_id)) continue;
    n.add(o), n.add(_.entity_id);
    const b = _.attributes.title || _.attributes.friendly_name || "Home Assistant Notification", C = _.attributes.message || "System notification received.", w = ((x = _.attributes.data) == null ? void 0 : x.image) || _.attributes.image || _.attributes.entity_picture || _.attributes.image_url, S = _.attributes.created_at || _.last_updated, m = b.toLowerCase().includes("restart") || C.toLowerCase().includes("restart") || b.toLowerCase().includes("reboot") || C.toLowerCase().includes("reboot"), j = _.attributes.domain || (m ? "homeassistant" : void 0), I = _.attributes.domain || (m ? "Home Assistant" : void 0);
    e.push({
      id: o,
      entity_id: _.entity_id,
      category: m ? "restart" : "persistent_notification",
      severity: m ? "warning" : "info",
      title: b,
      message: C,
      image: w,
      domain: j,
      source: I,
      createdAt: S,
      dismissable: !0,
      actions: [
        ...m ? [
          {
            id: `restart_${o}`,
            label: "Restart Now",
            variant: "primary",
            onClick: async () => {
              await P("homeassistant", "restart", {}).catch(() => {
              }), await P("persistent_notification", "dismiss", { notification_id: o }).catch(() => {
              }), g(o), g(_.entity_id);
            }
          }
        ] : [],
        {
          id: "dismiss",
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await P("persistent_notification", "dismiss", { notification_id: o }), g(o), g(_.entity_id), A && A(_.entity_id, "dismissed");
          }
        }
      ],
      onDismiss: async () => {
        await P("persistent_notification", "dismiss", { notification_id: o }), g(o), g(_.entity_id), A && A(_.entity_id, "dismissed");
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
function In(s) {
  var L, x, _;
  const {
    items: e,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: v,
    nativeNotifications: p,
    nativePersistentNotifications: r,
    nativeRepairs: k,
    dismissedNotificationIds: T,
    callHAService: P,
    dismissNotification: g,
    updateEntityState: A,
    installUpdate: W,
    skipUpdate: R,
    clearSkippedUpdate: h,
    storeAlerts: E
  } = s;
  for (const o of k) {
    const b = o.issue_id || `repair_${o.domain}_${o.translation_key || ""}`;
    if (n.has(b) || i.has(b)) continue;
    n.add(b);
    const C = o.title || (o.translation_key ? o.translation_key.replace(/_/g, " ") : `${o.domain} Repair Issue`), w = o.message || `An issue was detected with integration ${o.domain}. Review the configuration or integration instructions.`, S = o.severity || "warning", m = S === "critical" ? "critical" : S === "error" ? "error" : "warning", j = o.learn_more_url, I = b.toLowerCase().includes("restart") || b.toLowerCase().includes("reboot") || C.toLowerCase().includes("restart") || w.toLowerCase().includes("restart") || C.toLowerCase().includes("reboot") || w.toLowerCase().includes("reboot"), K = [
      ...I ? [
        {
          id: `restart_${b}`,
          label: "Restart Now",
          variant: "primary",
          onClick: async () => {
            g(b), await P("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant is restarting to apply updates...",
                details: { issue_id: b }
              }
            }));
          }
        }
      ] : o.is_fixable !== !1 ? [
        {
          id: `fix_${b}`,
          label: "Fix Issue",
          variant: "primary",
          onClick: async () => {
            j && Se(j), await Ne.ignoreRepairIssue(o.domain, o.issue_id).catch(() => {
            }), fe.setState((G) => ({
              nativeRepairs: G.nativeRepairs.filter((H) => H.issue_id !== o.issue_id)
            })), g(b);
          }
        }
      ] : [],
      ...j && !I ? [
        {
          id: `guide_${b}`,
          label: "Documentation",
          variant: "ghost",
          onClick: () => {
            Se(j);
          }
        }
      ] : [],
      {
        id: `ignore_${b}`,
        label: "Ignore Issue",
        variant: "ghost",
        onClick: async () => {
          await Ne.ignoreRepairIssue(o.domain, o.issue_id).catch(() => {
          }), fe.setState((G) => ({
            nativeRepairs: G.nativeRepairs.filter((H) => H.issue_id !== o.issue_id)
          })), g(b);
        }
      }
    ], ee = o.issue_domain || (o.domain !== "hacs" ? o.domain : void 0) || ((L = o.translation_placeholders) == null ? void 0 : L.domain) || ((x = o.translation_placeholders) == null ? void 0 : x.integration) || o.domain, de = o.domain ? o.domain.toLowerCase() === "hacs" ? "HACS" : o.domain : void 0;
    e.push({
      id: b,
      entity_id: `repair.${o.domain}_${o.issue_id}`,
      category: I ? "restart" : "repair",
      severity: m,
      title: C,
      message: w,
      issueId: b,
      learnMoreUrl: j,
      isFixable: o.is_fixable !== !1,
      domain: ee,
      source: de,
      createdAt: o.created,
      dismissable: !0,
      actions: K,
      onDismiss: async () => {
        await Ne.ignoreRepairIssue(o.domain, o.issue_id).catch(() => {
        }), fe.setState((G) => ({
          nativeRepairs: G.nativeRepairs.filter((H) => H.issue_id !== o.issue_id)
        })), g(b);
      }
    });
  }
  const $ = Object.values(d).filter(
    (o) => o.entity_id.startsWith("repair.") && o.state !== "dismissed" && o.state !== "ignored"
  );
  for (const o of $) {
    const b = o.attributes.issue_id || o.entity_id;
    if (n.has(b) || n.has(o.entity_id) || i.has(b) || i.has(o.entity_id)) continue;
    n.add(b), n.add(o.entity_id);
    const C = o.attributes.title || o.attributes.friendly_name || "Home Assistant System Issue", w = o.attributes.message || "A system repair or configuration migration is recommended.", S = o.attributes.severity || "warning", m = S === "critical" ? "critical" : S === "error" ? "error" : "warning", j = o.attributes.learn_more_url, I = b.toLowerCase().includes("restart") || b.toLowerCase().includes("reboot") || C.toLowerCase().includes("restart") || w.toLowerCase().includes("restart") || C.toLowerCase().includes("reboot") || w.toLowerCase().includes("reboot"), K = [
      ...I ? [
        {
          id: `restart_${b}`,
          label: "Restart Now",
          variant: "primary",
          onClick: async () => {
            g(b), g(o.entity_id), A && A(o.entity_id, "dismissed"), await P("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant is restarting to apply updates...",
                details: { entity_id: o.entity_id }
              }
            }));
          }
        }
      ] : o.attributes.is_fixable !== !1 ? [
        {
          id: `fix_${b}`,
          label: "Fix Issue",
          variant: "primary",
          onClick: async () => {
            j && Se(j);
            const H = o.attributes.issue_domain || o.attributes.domain || o.entity_id.replace(/^repair\./, "").split("_")[0];
            await Ne.ignoreRepairIssue(H, b).catch(() => {
            }), g(b), g(o.entity_id), A && A(o.entity_id, "dismissed");
          }
        }
      ] : [],
      ...j && !I ? [
        {
          id: `guide_${b}`,
          label: "Documentation",
          variant: "ghost",
          onClick: () => {
            Se(j);
          }
        }
      ] : [],
      {
        id: `ignore_${b}`,
        label: "Ignore Issue",
        variant: "ghost",
        onClick: async () => {
          const H = o.attributes.issue_domain || o.attributes.domain || o.entity_id.replace(/^repair\./, "").split("_")[0];
          await Ne.ignoreRepairIssue(H, b).catch(() => {
          }), g(b), g(o.entity_id), A && A(o.entity_id, "ignored");
        }
      }
    ], ee = o.attributes.issue_domain || (o.attributes.domain !== "hacs" ? o.attributes.domain : void 0) || o.attributes.domain, de = o.attributes.domain ? o.attributes.domain.toLowerCase() === "hacs" ? "HACS" : o.attributes.domain : void 0, G = o.attributes.entity_picture || ((_ = o.attributes.data) == null ? void 0 : _.image);
    e.push({
      id: b,
      entity_id: o.entity_id,
      category: I ? "restart" : "repair",
      severity: m,
      title: C,
      message: w,
      issueId: b,
      learnMoreUrl: j,
      isFixable: o.attributes.is_fixable !== !1,
      domain: ee,
      source: de,
      image: G,
      createdAt: o.last_updated,
      dismissable: !0,
      actions: K,
      onDismiss: async () => {
        const H = o.attributes.issue_domain || o.attributes.domain || o.entity_id.replace(/^repair\./, "").split("_")[0];
        await Ne.ignoreRepairIssue(H, b).catch(() => {
        }), g(b), g(o.entity_id), A && A(o.entity_id, "ignored");
      }
    });
  }
}
function Pn(s) {
  const {
    items: e,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: v,
    nativeNotifications: p,
    nativePersistentNotifications: r,
    nativeRepairs: k,
    dismissedNotificationIds: T,
    callHAService: P,
    dismissNotification: g,
    updateEntityState: A,
    installUpdate: W,
    skipUpdate: R,
    clearSkippedUpdate: h,
    storeAlerts: E
  } = s;
  for (const $ of Object.values(d)) {
    if (!$ || !$.entity_id) continue;
    const L = $.entity_id.toLowerCase(), x = $.attributes || {}, _ = String(x.device_class || "").toLowerCase(), o = x.friendly_name || $.entity_id, b = o.toLowerCase();
    if (!((L.startsWith("binary_sensor.") || L.startsWith("sensor.")) && (_ === "restart" || _ === "reboot" || L.includes("restart_required") || L.includes("reboot_required") || b.includes("restart required") || b.includes("reboot required") || !!x.restart_required || !!x.reboot_required)) || !($.state === "on" || $.state === "problem" || $.state === "restart_required" || $.state === "reboot_required" || $.state === "true") || n.has($.entity_id) || i.has($.entity_id)) continue;
    n.add($.entity_id);
    const S = L.includes("reboot") || b.includes("reboot"), m = a.get($.entity_id), j = (m == null ? void 0 : m.platform) || (L.includes("hacs") ? "hacs" : "homeassistant");
    e.push({
      id: $.entity_id,
      entity_id: $.entity_id,
      category: "restart",
      severity: "warning",
      title: S ? `Reboot Required: ${o}` : `Restart Required: ${o}`,
      message: x.message || `${o} indicates a system restart is required to apply configuration changes or update packages.`,
      domain: j,
      source: m != null && m.platform ? m.platform.toUpperCase() : "Home Assistant",
      createdAt: $.last_updated,
      dismissable: !0,
      actions: [
        {
          id: `restart_${$.entity_id}`,
          label: S ? "Reboot Now" : "Restart Now",
          variant: "primary",
          onClick: async () => {
            g($.entity_id), S ? await P("hassio", "host_reboot", {}).catch(async () => {
              await P("homeassistant", "restart", {}).catch(() => {
              });
            }) : await P("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant restart triggered...",
                details: { entity_id: $.entity_id }
              }
            }));
          }
        },
        {
          id: `dismiss_${$.entity_id}`,
          label: "Later",
          variant: "ghost",
          onClick: () => {
            g($.entity_id);
          }
        }
      ],
      onDismiss: () => {
        g($.entity_id);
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
function En(s) {
  var m, j, I, K, ee, de, G, H, se, ie, O, le, f, M, J, X, oe, Z, Y, q, re, ve, ne;
  const {
    items: e,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: v,
    nativeNotifications: p,
    nativePersistentNotifications: r,
    nativeRepairs: k,
    dismissedNotificationIds: T,
    callHAService: P,
    dismissNotification: g,
    updateEntityState: A,
    installUpdate: W,
    skipUpdate: R,
    clearSkippedUpdate: h,
    storeAlerts: E
  } = s, $ = l.binary_sensor || [], L = $.filter(
    (y) => di(y) && (y.state === "on" || y.state === "wet" || y.state === "detected")
  );
  for (const y of L) {
    const D = (m = a.get(y.entity_id)) == null ? void 0 : m.platform;
    e.push({
      id: `alert_leak_${y.entity_id}`,
      entity_id: y.entity_id,
      category: "hazard",
      severity: "critical",
      title: `Water Leak: ${y.name}`,
      message: `Moisture detected in ${((j = y.area) == null ? void 0 : j.name) || "Home"}. Immediate inspection recommended to prevent water damage.`,
      areaName: (I = y.area) == null ? void 0 : I.name,
      sensorType: "leak",
      domain: D,
      source: ((K = y.area) == null ? void 0 : K.name) || "Water Sensor",
      createdAt: y.attributes.last_triggered,
      dismissable: !1
    });
  }
  const x = $.filter(
    (y) => (y.attributes.device_class === "smoke" || y.attributes.device_class === "gas" || y.attributes.device_class === "carbon_monoxide" || y.entity_id.includes("smoke")) && (y.state === "on" || y.state === "detected" || y.state === "smoke")
  );
  for (const y of x) {
    const D = (ee = a.get(y.entity_id)) == null ? void 0 : ee.platform;
    e.push({
      id: `alert_smoke_${y.entity_id}`,
      entity_id: y.entity_id,
      category: "hazard",
      severity: "critical",
      title: `Smoke/Gas: ${y.name}`,
      message: `Hazardous environment detected in ${((de = y.area) == null ? void 0 : de.name) || "Home"}. Ensure immediate safety and ventilation.`,
      areaName: (G = y.area) == null ? void 0 : G.name,
      sensorType: "smoke",
      domain: D,
      source: ((H = y.area) == null ? void 0 : H.name) || "Smoke Detector",
      createdAt: y.attributes.last_triggered,
      dismissable: !1
    });
  }
  const _ = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const [y, D] of a.entries())
    y.startsWith("device_tracker.") && D.device_id && _.add(D.device_id);
  for (const [y, D] of Object.entries(d)) {
    const c = String(((se = D.attributes) == null ? void 0 : se.device_class) || "").toLowerCase().trim(), U = String(((ie = D.attributes) == null ? void 0 : ie.unit_of_measurement) || "").toLowerCase().trim();
    if (c === "power" || c === "energy" || c === "apparent_power" || c === "reactive_power" || U === "w" || U === "kw" || U === "mw" || U === "kwh" || U === "wh") {
      const V = a.get(y);
      V != null && V.device_id && o.add(V.device_id);
    }
  }
  const b = Object.values(l).flat(), C = /* @__PURE__ */ new Map();
  for (const y of b) {
    if (typeof y.batteryPct != "number" || y.batteryPct > 15 || y.batteryPct < 0 || !ui(y) || y.domain === "person" || y.domain === "device_tracker" || y.device_id && (_.has(y.device_id) || o.has(y.device_id))) continue;
    if (y.domain === "sensor") {
      const U = String(((O = y.attributes) == null ? void 0 : O.device_class) || "").toLowerCase().trim(), V = String(((le = y.attributes) == null ? void 0 : le.unit_of_measurement) || "").toLowerCase().trim();
      if (U !== "battery" || V !== "%") continue;
    }
    const D = y.device_id || y.entity_id, c = C.get(D);
    if (!c)
      C.set(D, { entity: y, batteryPct: y.batteryPct, allEntities: [y] });
    else {
      c.allEntities.push(y);
      const U = y.domain === "sensor" && (((f = y.attributes) == null ? void 0 : f.device_class) === "battery" || y.entity_id.includes("battery")), V = c.entity.domain === "sensor" && (((M = c.entity.attributes) == null ? void 0 : M.device_class) === "battery" || c.entity.entity_id.includes("battery"));
      U && !V && (c.entity = y, c.batteryPct = y.batteryPct);
    }
  }
  const w = Array.from(C.entries()).sort((y, D) => y[1].batteryPct - D[1].batteryPct);
  for (const [y, { entity: D, batteryPct: c, allEntities: U }] of w) {
    const V = `battery_${y}`;
    if (i.has(V) || i.has(`battery_${D.entity_id}`) || D.device_id && i.has(`battery_${D.device_id}`) || U.some((ce) => i.has(`battery_${ce.entity_id}`))) continue;
    const ue = ((J = D.device) == null ? void 0 : J.name_by_user) || ((X = D.device) == null ? void 0 : X.name);
    let xe = D.name;
    const we = (D.name || "").toLowerCase().trim();
    (we === "battery" || we === "battery level" || we === "level") && ue ? xe = ue : ue && !we.includes(ue.toLowerCase()) && (xe = `${ue} (${D.name})`);
    const $e = (oe = a.get(D.entity_id)) == null ? void 0 : oe.platform;
    if (e.push({
      id: V,
      entity_id: D.entity_id,
      category: "battery",
      severity: "warning",
      title: `${xe} (${c}%)`,
      message: `${ue || xe} battery is critically low at ${c}%. Please replace or charge soon.`,
      areaName: (Z = D.area) == null ? void 0 : Z.name,
      batteryLevel: c,
      sensorType: "battery",
      domain: $e,
      source: ((Y = D.area) == null ? void 0 : Y.name) || "Battery Sensor",
      createdAt: void 0,
      // filled with a stable first-seen time by extractHANotifications
      dismissable: !0,
      onDismiss: () => {
        g(V), g(`battery_${D.entity_id}`), D.device_id && g(`battery_${D.device_id}`);
        for (const ce of U)
          g(`battery_${ce.entity_id}`);
      }
    }), e.filter((ce) => ce.category === "battery").length >= 3)
      break;
  }
  const S = $.filter(
    (y) => (y.attributes.device_class === "problem" || y.attributes.device_class === "tamper") && (y.state === "on" || y.state === "problem" || y.state === "tampered")
  );
  for (const y of S) {
    const D = `alert_prob_${y.entity_id}`;
    if (n.has(D) || i.has(D)) continue;
    n.add(D);
    const c = y.attributes.device_class === "tamper" || y.state === "tampered", U = (q = a.get(y.entity_id)) == null ? void 0 : q.platform;
    e.push({
      id: D,
      entity_id: y.entity_id,
      category: c ? "security" : "hazard",
      severity: "warning",
      title: c ? `Tamper Warning: ${y.name}` : `Hardware Fault: ${y.name}`,
      message: c ? `Tamper sensor triggered on ${y.name} in ${((re = y.area) == null ? void 0 : re.name) || "Home"}.` : `Diagnostic problem detected on ${y.name}. Review device state and logs.`,
      areaName: (ve = y.area) == null ? void 0 : ve.name,
      domain: U,
      source: ((ne = y.area) == null ? void 0 : ne.name) || "Diagnostic",
      createdAt: y.attributes.last_triggered,
      dismissable: !0,
      onDismiss: () => {
        g(D), g(y.entity_id);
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
const Tn = {
  smoke: "smoke",
  gas: "gas",
  carbon_monoxide: "co",
  co: "co",
  moisture: "moisture",
  safety: "safety"
}, On = /(^|[^a-z])(leak|water_leak|flood|flooding|overflow)([^a-z]|$)/, Dn = /(^|[^a-z])(smoke|smoke_detector)([^a-z]|$)/;
function Ln(s, e, i = {}, n = "") {
  const a = s.split(".")[0];
  if (a === "alarm_control_panel") return e === "triggered" ? "alarm" : null;
  if (a !== "binary_sensor" || e !== "on") return null;
  const l = String(i.friendly_name ?? n ?? "");
  if (as({ entity_id: s, attributes: i, name: l })) return null;
  const d = String(i.device_class ?? "").toLowerCase();
  if (d) return Tn[d] ?? null;
  const v = `${s.toLowerCase()} ${l.toLowerCase()}`;
  return On.test(v) ? "moisture" : Dn.test(v) ? "smoke" : null;
}
const zn = {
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
const Wt = /* @__PURE__ */ new Map(), Gt = /* @__PURE__ */ new Map();
function Mn() {
  if (!(typeof window > "u"))
    try {
      const s = window.AudioContext || window.webkitAudioContext;
      if (!s) return;
      const e = new s();
      [0, 0.2, 0.4].forEach((i) => {
        const n = e.createOscillator(), a = e.createGain();
        n.type = "sawtooth", n.frequency.setValueAtTime(880, e.currentTime + i), a.gain.setValueAtTime(0.15, e.currentTime + i), a.gain.exponentialRampToValueAtTime(1e-3, e.currentTime + i + 0.15), n.connect(a), a.connect(e.destination), n.start(e.currentTime + i), n.stop(e.currentTime + i + 0.18);
      });
    } catch {
    }
}
class Un {
  constructor() {
    this.isInitialized = !1;
  }
  /**
   * Initializes WebSocket subscriptions and listeners
   */
  initialize() {
    if (this.isInitialized) return;
    this.isInitialized = !0;
    const e = fe.getState().nativeNotifications;
    e && e.length > 0 && this.syncNativePersistentNotifications(e);
  }
  /**
   * Syncs array of persistent notifications from Home Assistant backend,
   * adding new ones and pruning stale ones that were cleared or dismissed on HA.
   */
  syncNativePersistentNotifications(e) {
    if (!Array.isArray(e)) return;
    const i = new Set(e.map((n) => n.notification_id));
    me.setState((n) => ({
      alerts: n.alerts.filter((a) => {
        if (a.category !== "persistent_notification") return !0;
        const l = a.haNotificationId || (a.id.startsWith("pn_") ? a.id.replace("pn_", "") : null);
        return l ? i.has(l) : !1;
      })
    })), e.forEach((n) => {
      const a = `pn_${n.notification_id}`;
      me.getState().addAlert({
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
  evaluateStateChange(e, i, n) {
    var h, E, $, L, x, _, o;
    if (!e || !i) return;
    const a = Wt.get(e), l = (n == null ? void 0 : n.state) || (a == null ? void 0 : a.state), d = i.state;
    if (Wt.set(e, {
      state: d,
      timestamp: Date.now()
    }), l === d || d === "unavailable" || d === "unknown") return;
    const v = !l, p = (h = fe.getState().resolvedEntities) == null ? void 0 : h[e], r = ((E = p == null ? void 0 : p.area) == null ? void 0 : E.name) || "", k = (($ = i.attributes) == null ? void 0 : $.friendly_name) || (p == null ? void 0 : p.name) || e, T = String(((L = i.attributes) == null ? void 0 : L.device_class) || "").toLowerCase();
    if (e.startsWith("persistent_notification.")) {
      if (d !== "not_notifying") {
        const b = ((x = i.attributes) == null ? void 0 : x.notification_id) || e.replace("persistent_notification.", ""), C = `pn_${b}`, w = ((_ = i.attributes) == null ? void 0 : _.title) || "System Notification", S = ((o = i.attributes) == null ? void 0 : o.message) || k;
        me.getState().addAlert({
          id: C,
          title: w,
          message: S,
          severity: "info",
          category: "persistent_notification",
          haNotificationId: b
        }), me.getState().addToast({
          id: C,
          title: w,
          message: S,
          severity: "info",
          category: "persistent_notification",
          haNotificationId: b,
          durationMs: 6e3
        });
      }
      return;
    }
    const P = { entity_id: e, attributes: i.attributes || {}, name: k };
    if (as(P)) {
      const b = me.getState().criticalAlert;
      b && b.entityId === e && me.getState().acknowledgeCriticalAlert();
      return;
    }
    const g = Ln(e, d, i.attributes || {}, k);
    if (g) {
      const b = Gt.get(e) || 0;
      if (Date.now() - b < 1e4) return;
      Gt.set(e, Date.now());
      const C = g, w = zn[g], S = r ? `${k} has detected a hazard in ${r}!` : `${k} has been triggered!`;
      Mn(), me.getState().triggerCriticalAlert({
        entityId: e,
        title: w,
        message: S,
        sensorType: C,
        areaName: r
      });
      return;
    }
    if (v) return;
    if (e.startsWith("lock.")) {
      l === "locked" && d === "unlocked" ? me.getState().addToast({
        title: `${k} Unlocked`,
        message: r ? `Unlocked in ${r}` : "Door lock opened",
        severity: "warning",
        category: "security",
        iconType: "lock_open",
        entityId: e,
        areaName: r,
        durationMs: 5e3
      }) : l === "unlocked" && d === "locked" && me.getState().addToast({
        title: `${k} Locked`,
        message: r ? `Secured in ${r}` : "Door lock engaged",
        severity: "info",
        category: "security",
        iconType: "lock",
        entityId: e,
        areaName: r,
        durationMs: 4e3
      });
      return;
    }
    if (e.startsWith("binary_sensor.") && (T === "door" || T === "garage_door" || T === "window" || T === "opening")) {
      if (l === "off" && d === "on") {
        const b = T === "window" ? "window" : T === "garage_door" ? "garage" : "door";
        me.getState().addToast({
          title: `${k} Opened`,
          message: r ? `Located in ${r}` : "Entry contact opened",
          severity: "info",
          category: "security",
          iconType: b,
          entityId: e,
          areaName: r,
          durationMs: 4500
        });
      }
      return;
    }
    if (e.startsWith("cover.") && (T === "garage" || e.includes("garage") || k.toLowerCase().includes("garage"))) {
      l === "closed" && d === "open" && me.getState().addToast({
        title: `${k} Opened`,
        message: r ? `Garage door opened in ${r}` : "Cover is fully open",
        severity: "warning",
        category: "security",
        iconType: "garage",
        entityId: e,
        areaName: r,
        durationMs: 5e3
      });
      return;
    }
    const A = e.toLowerCase(), W = k.toLowerCase();
    if (A.includes("washer") || A.includes("dryer") || A.includes("laundry") || A.includes("dishwasher") || W.includes("washer") || W.includes("dryer") || W.includes("laundry") || W.includes("dishwasher")) {
      (l === "on" || l === "running" || l === "active") && (d === "off" || d === "idle" || d === "finished" || d === "ready") && me.getState().addToast({
        title: `${k} Finished`,
        message: r ? `Cycle complete in ${r}. Ready to unload.` : "Cycle finished.",
        severity: "info",
        category: "appliance",
        iconType: "appliance",
        entityId: e,
        areaName: r,
        durationMs: 6e3
      });
      return;
    }
  }
  /**
   * Action Dispatcher: Dismisses an alert and invokes HA backend service
   */
  async dismissAlert(e, i) {
    await me.getState().dismissAlert(e, i);
  }
}
const Ft = new Un();
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * HA `alert.*` entities and alerts from the in-app alert store.
 */
function Hn(s) {
  var L;
  const {
    items: e,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: v,
    nativeNotifications: p,
    nativePersistentNotifications: r,
    nativeRepairs: k,
    dismissedNotificationIds: T,
    callHAService: P,
    dismissNotification: g,
    updateEntityState: A,
    installUpdate: W,
    skipUpdate: R,
    clearSkippedUpdate: h,
    storeAlerts: E
  } = s, $ = Object.values(d).filter(
    (x) => x.entity_id.startsWith("alert.") && x.state !== "idle" && x.state !== "off"
  );
  for (const x of $) {
    if (n.has(x.entity_id) || i.has(x.entity_id)) continue;
    n.add(x.entity_id);
    const _ = x.attributes || {}, o = _.title || _.friendly_name || x.entity_id, b = _.message || "Home Assistant alert is actively triggering.", C = (_.severity || "warning").toLowerCase(), w = C === "critical" ? "critical" : C === "error" ? "error" : "warning", S = (L = a.get(x.entity_id)) == null ? void 0 : L.platform;
    e.push({
      id: x.entity_id,
      entity_id: x.entity_id,
      category: "alert",
      severity: w,
      title: o,
      message: b,
      domain: S,
      source: _.friendly_name || "System Alert",
      createdAt: _.last_triggered || x.last_updated,
      dismissable: !0,
      actions: [
        {
          id: `ack_${x.entity_id}`,
          label: "Acknowledge",
          variant: "primary",
          onClick: async () => {
            await P("alert", "acknowledge", { entity_id: x.entity_id }, { entity_id: x.entity_id }).catch(() => {
            }), g(x.entity_id), A && A(x.entity_id, "off", { acknowledged: !0 });
          }
        },
        {
          id: `dismiss_${x.entity_id}`,
          label: "Dismiss",
          variant: "ghost",
          onClick: () => {
            g(x.entity_id);
          }
        }
      ],
      onDismiss: async () => {
        await P("alert", "acknowledge", { entity_id: x.entity_id }, { entity_id: x.entity_id }).catch(() => {
        }), g(x.entity_id);
      }
    });
  }
}
function Vn(s) {
  var L;
  const {
    items: e,
    dismissedSet: i,
    seenIds: n,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: v,
    nativeNotifications: p,
    nativePersistentNotifications: r,
    nativeRepairs: k,
    dismissedNotificationIds: T,
    callHAService: P,
    dismissNotification: g,
    updateEntityState: A,
    installUpdate: W,
    skipUpdate: R,
    clearSkippedUpdate: h,
    storeAlerts: E
  } = s, $ = E || (typeof me < "u" ? me.getState().alerts : []);
  for (const x of $) {
    const _ = x.id, o = x.haNotificationId;
    if (n.has(_) || o && n.has(o) || o && n.has(`persistent_notification.${o}`) || i.has(_) || o && i.has(o)) continue;
    n.add(_), o && n.add(o);
    const b = x.severity === "critical" ? "critical" : x.severity === "warning" ? "warning" : "info", C = x.category === "persistent_notification" ? "persistent_notification" : x.category === "hazard" ? "hazard" : x.category === "security" ? "security" : x.category === "appliance" ? "appliance" : x.category === "update" ? "update" : "alert", w = x.entityId ? (L = a.get(x.entityId)) == null ? void 0 : L.platform : void 0;
    e.push({
      id: _,
      entity_id: x.entityId,
      category: C,
      severity: b,
      title: x.title,
      message: x.message,
      image: x.imageUrl,
      domain: w,
      source: x.entityId ? "Device Alert" : "System",
      createdAt: x.createdAt || new Date(x.timestamp).toISOString(),
      timestamp: x.timestamp,
      dismissable: !0,
      actions: [
        {
          id: `dismiss_${_}`,
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await Ft.dismissAlert(_, x.haNotificationId).catch(() => {
            }), g(_);
          }
        }
      ],
      onDismiss: async () => {
        await Ft.dismissAlert(_, x.haNotificationId).catch(() => {
        }), g(_);
      }
    });
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
function Bn(s) {
  const e = {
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
  return s.sort((n, a) => {
    if (n.severity === "critical" && a.severity !== "critical") return -1;
    if (a.severity === "critical" && n.severity !== "critical") return 1;
    const l = e[n.category] ?? 99, d = e[a.category] ?? 99;
    return l !== d ? l - d : i[a.severity] - i[n.severity];
  });
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Consolidates Home Assistant updates, persistent notifications, repair issues and critical
 * telemetry alerts into one list. Each source lives in its own collector under ./notifications.
 */
const Ge = /* @__PURE__ */ new Map();
function Wn(s, e) {
  const i = /* @__PURE__ */ new Set();
  for (const n of s) {
    if (i.add(n.id), n.createdAt) continue;
    let a = Ge.get(n.id);
    a || (a = new Date(e).toISOString(), Ge.set(n.id, a)), n.createdAt = a;
  }
  for (const n of Ge.keys())
    i.has(n) || Ge.delete(n);
}
function Gn(s, e = Date.now()) {
  const i = $n(s);
  return An(i), Rn(i), In(i), Pn(i), En(i), Hn(i), Vn(i), Wn(i.items, e), Bn(i.items);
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
const Fn = [
  "update.",
  "alert.",
  "persistent_notification.",
  "repair.",
  "binary_sensor."
  // leaks, smoke/gas, problem, tamper, updater, restart flags
];
function Kt(s) {
  if (!s || !s.entity_id) return !1;
  const e = s.entity_id.toLowerCase();
  for (const l of Fn)
    if (e.startsWith(l)) return !0;
  if (e === "sensor.hacs") return !0;
  const i = s.attributes || {}, n = String(i.friendly_name || "").toLowerCase(), a = String(i.device_class || "").toLowerCase();
  return !!(a === "restart" || a === "reboot" || e.includes("restart") || e.includes("reboot") || n.includes("restart") || n.includes("reboot") || i.restart_required !== void 0 || i.reboot_required !== void 0 || a === "battery" || e.includes("battery") || e.endsWith("_bat") || n.includes("battery") || "battery" in i || "battery_level" in i);
}
function Kn(s, e) {
  if (s === e) return !1;
  let i = 0;
  for (const a in s) i++;
  let n = 0;
  for (const a in e) {
    n++;
    const l = s[a], d = e[a];
    if (l === d) continue;
    if (!l || Kt(l) || Kt(d)) return !0;
    const v = l.attributes || {}, p = d.attributes || {};
    if (v.device_class !== p.device_class || v.unit_of_measurement !== p.unit_of_measurement) return !0;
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
const qn = /* @__PURE__ */ new Set(["actions", "onDismiss"]);
function Yn(s, e) {
  if (s === e) return !0;
  if (!s || !e || s.length !== e.length) return !1;
  for (let i = 0; i < s.length; i++) {
    const n = s[i], a = e[i];
    if (n.id !== a.id || n.label !== a.label || n.variant !== a.variant || n.icon !== a.icon || n.loading !== a.loading)
      return !1;
  }
  return !0;
}
function Zn(s, e) {
  if (s === e) return !0;
  const i = s, n = e, a = /* @__PURE__ */ new Set([...Object.keys(i), ...Object.keys(n)]);
  for (const l of a) {
    if (qn.has(l)) continue;
    const d = i[l], v = n[l];
    if (!(typeof d == "function" && typeof v == "function") && !Object.is(d, v))
      return !1;
  }
  return Yn(s.actions, e.actions);
}
function Qn(s, e) {
  if (s.length === 0) return e;
  const i = /* @__PURE__ */ new Map();
  for (const l of s) i.set(l.id, l);
  let n = s.length === e.length;
  const a = new Array(e.length);
  for (let l = 0; l < e.length; l++) {
    const d = e[l], v = i.get(d.id), p = v && Zn(v, d) ? v : d;
    a[l] = p, n && p !== s[l] && (n = !1);
  }
  return n ? s : a;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Per-device read state for the notification center. Home Assistant has no read/unread concept
 * for updates, repairs or sensor alerts, so this lives locally (localStorage), keyed by
 * `readKeyOf(item)` from services/notifications/inbox.ts.
 */
const bs = "had.notifications.read.v1", qt = 500;
function Jn() {
  try {
    if (typeof localStorage > "u") return [];
    const s = localStorage.getItem(bs), e = s ? JSON.parse(s) : [];
    return Array.isArray(e) ? e.filter((i) => typeof i == "string") : [];
  } catch {
    return [];
  }
}
function Xn(s) {
  try {
    typeof localStorage < "u" && localStorage.setItem(bs, JSON.stringify(s));
  } catch {
  }
}
function ea(s, e) {
  const i = new Set(s);
  let n = !1;
  for (const l of e)
    i.has(l) || (i.add(l), n = !0);
  if (!n) return s;
  const a = Array.from(i);
  return a.length > qt ? a.slice(a.length - qt) : a;
}
let Pe = Jn();
const ta = ns((s) => ({
  readKeys: new Set(Pe),
  markRead: (e) => {
    const i = ea(Pe, e);
    i !== Pe && (Pe = i, Xn(Pe), s({ readKeys: new Set(Pe) }));
  }
}));
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Pure inbox logic for the notification center: tab mapping, timeline grouping, unread state
 * and counts. No React, no stores, so it is cheap to memoize and easy to test.
 */
function sa(s) {
  return s.latestVersion ? `${s.id}@${s.latestVersion}` : s.id;
}
function ia(s, e) {
  return !e.has(sa(s));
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
const vs = [];
let Yt = null, Le = vs;
function na(s, e) {
  if (!s || s.entityRegistry !== e.entityRegistry || s.nativeNotifications !== e.nativeNotifications || s.nativeRepairs !== e.nativeRepairs || s.dismissedNotificationIds !== e.dismissedNotificationIds || s.storeAlerts !== e.storeAlerts)
    return !0;
  const i = s.states !== e.states;
  return !!(i && Kn(s.states, e.states) || s.domainGroups !== e.domainGroups && (!i || s.domainGroups.binary_sensor !== e.domainGroups.binary_sensor || s.domainGroups.update !== e.domainGroups.update));
}
function aa(s, e) {
  const i = {
    domainGroups: s.domainGroups,
    states: s.states,
    entityRegistry: s.entityRegistry,
    nativeNotifications: s.nativeNotifications,
    nativeRepairs: s.nativeRepairs,
    dismissedNotificationIds: s.dismissedNotificationIds,
    storeAlerts: e
  }, n = Yt;
  if (n && n.domainGroups === i.domainGroups && n.states === i.states && n.entityRegistry === i.entityRegistry && n.nativeNotifications === i.nativeNotifications && n.nativeRepairs === i.nativeRepairs && n.dismissedNotificationIds === i.dismissedNotificationIds && n.storeAlerts === i.storeAlerts || (Yt = i, !na(n, i))) return Le;
  const a = Gn({
    domainGroups: s.domainGroups,
    states: s.states,
    entityRegistry: s.entityRegistry,
    nativeNotifications: s.nativeNotifications,
    nativeRepairs: s.nativeRepairs,
    dismissedNotificationIds: s.dismissedNotificationIds,
    callHAService: s.callHAService,
    dismissNotification: s.dismissNotification,
    updateEntityState: s.updateEntityState,
    installUpdate: s.installUpdate,
    skipUpdate: s.skipUpdate,
    clearSkippedUpdate: s.clearSkippedUpdate,
    storeAlerts: e
  });
  return Le = a.length === 0 ? vs : Qn(Le, a), Le;
}
function oa() {
  const s = me((i) => i.alerts), e = ta((i) => i.readKeys);
  return fe(
    mi((i) => {
      const n = aa(i, s);
      let a = 0, l = 0, d = !1, v = !1;
      for (const p of n)
        ia(p, e) && a++, p.category === "update" && !p.skippedVersion && l++, p.severity === "critical" && (d = !0), (p.severity === "warning" || p.severity === "error") && (v = !0);
      return { total: n.length, unread: a, updates: l, hasCritical: d, hasWarning: v };
    })
  );
}
[...xs.flatMap((s) => s.items)];
function ra({ onPress: s }) {
  const { unread: e } = oa(), i = e > 0 ? `Notifications, ${e} unread` : "Notifications";
  return /* @__PURE__ */ t.jsxs(It.Anchor, { children: [
    /* @__PURE__ */ t.jsxs(Vt, { delay: 0, children: [
      /* @__PURE__ */ t.jsx(B, { isIconOnly: !0, variant: "ghost", "aria-label": i, onPress: s, children: /* @__PURE__ */ t.jsx(F, { icon: mn, size: 20 }) }),
      /* @__PURE__ */ t.jsx(Vt.Content, { placement: "bottom", children: "Notifications" })
    ] }),
    e > 0 && /* @__PURE__ */ t.jsx(It, { color: "danger", size: "sm", placement: "top-right", children: e > 99 ? "99+" : e })
  ] });
}
const la = [
  { id: "auto", label: "Auto" },
  { id: "temperature", label: "Temp" },
  { id: "humidity", label: "Humidity" },
  { id: "power", label: "Power" },
  { id: "air_quality", label: "Air" },
  { id: "none", label: "None" }
], Fe = {
  lights: "Lights",
  climate: "Climate",
  media: "Media",
  fan: "Fans",
  cover: "Covers & blinds",
  scenes: "Scenes"
};
function ca({ areaId: s, isOpen: e, onOpenChange: i }) {
  var H, se, ie, O, le;
  const { config: n, updateConfig: a, uploadVehicleAsset: l } = Ke(), { effectivePrefs: d, saveScopedPrefs: v } = os(), p = fe((f) => s ? f.resolvedAreas.find((M) => M.area_id === s) ?? null : null), r = s ? (se = (H = n.rooms) == null ? void 0 : H.areaOverrides) == null ? void 0 : se[s] : void 0, [k, T] = N.useState(""), [P, g] = N.useState(!1), [A, W] = N.useState(null);
  N.useEffect(() => {
    e && (T((r == null ? void 0 : r.customName) || (r == null ? void 0 : r.name) || ""), W(null));
  }, [e, s, r == null ? void 0 : r.customName, r == null ? void 0 : r.name]);
  const { tempSensors: R, humiditySensors: h } = N.useMemo(() => {
    const f = (p == null ? void 0 : p.entities) ?? [], M = f.filter((X) => {
      var Y, q;
      const oe = String(((Y = X.attributes) == null ? void 0 : Y.device_class) ?? "").toLowerCase(), Z = String(((q = X.attributes) == null ? void 0 : q.unit_of_measurement) ?? "");
      return X.domain === "sensor" && (oe === "temperature" || Z === "°C" || Z === "°F");
    }), J = f.filter((X) => {
      var Z;
      const oe = String(((Z = X.attributes) == null ? void 0 : Z.device_class) ?? "").toLowerCase();
      return X.domain === "sensor" && oe === "humidity";
    });
    return { tempSensors: M, humiditySensors: J };
  }, [p]);
  if (!s || !p) return null;
  const E = (f) => {
    a({ rooms: { areaOverrides: { [s]: f } } });
  }, $ = (r == null ? void 0 : r.customName) || (r == null ? void 0 : r.name) || p.name, L = (r == null ? void 0 : r.customColor) || (r == null ? void 0 : r.color) || null, x = ((r == null ? void 0 : r.customIcon) || (r == null ? void 0 : r.icon) || "").trim().toLowerCase(), _ = (r == null ? void 0 : r.primaryMetric) ?? "auto", o = (r == null ? void 0 : r.primaryTempEntityId) ?? null, b = (r == null ? void 0 : r.primaryHumidityEntityId) ?? null, C = (r == null ? void 0 : r.backgroundImageUrl) !== void 0 || (r == null ? void 0 : r.picture) !== void 0, w = (r == null ? void 0 : r.backgroundImageUrl) ?? (r == null ? void 0 : r.picture), S = C ? w === "" ? "none" : "upload" : "ha", m = Array.isArray(r == null ? void 0 : r.quickActions) ? r.quickActions.filter((f) => Pt.includes(f)).slice(0, 3) : null, j = m ?? ["lights", "climate"], I = async (f) => {
    g(!0), W(null);
    try {
      const M = `room_${s.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 20) || "area"}`, J = await l(f, M);
      E({ backgroundImageUrl: J, picture: J });
    } catch {
      W("Could not upload photo (PNG, JPEG or WebP up to 5 MB; requires admin).");
    } finally {
      g(!1);
    }
  }, K = () => {
    const f = k.trim();
    !f || f === p.name ? E({ customName: null, name: null }) : E({ customName: f, name: f });
  }, ee = (f) => {
    const M = m ?? j, J = M.includes(f) ? M.filter((X) => X !== f) : M.length < 3 ? [...M, f] : [...M.slice(0, 2), f];
    E({ quickActions: J });
  }, de = (f, M) => {
    const J = [...m ?? j], X = f + M;
    X < 0 || X >= J.length || ([J[f], J[X]] = [J[X], J[f]], E({ quickActions: J }));
  }, G = fi({ icon: x || p.icon || "", name: $ });
  return /* @__PURE__ */ t.jsx(
    rs,
    {
      isOpen: e,
      onOpenChange: i,
      title: `${$} settings`,
      subtitle: `Area ID: ${s}`,
      icon: mt,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ t.jsxs("section", { "aria-label": "Display name", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ t.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display name" }),
            r != null && r.customName || r != null && r.name ? /* @__PURE__ */ t.jsxs(
              B,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  T(""), E({ customName: null, name: null });
                },
                className: "h-6 px-2 text-xs",
                children: [
                  "Use HA name (",
                  p.name,
                  ")"
                ]
              }
            ) : null
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ t.jsx(dt, { "aria-label": "Custom room name", value: k, onChange: T, className: "min-w-0 flex-1", children: /* @__PURE__ */ t.jsx(ke, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ t.jsx(
              ke.Input,
              {
                placeholder: p.name,
                onKeyDown: (f) => {
                  f.key === "Enter" && K();
                }
              }
            ) }) }),
            /* @__PURE__ */ t.jsx(B, { size: "sm", variant: "secondary", onPress: K, className: "h-10 px-3 text-xs", children: "Apply" })
          ] })
        ] }),
        /* @__PURE__ */ t.jsxs("section", { "aria-label": "Room icon", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ t.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Icon" }),
            /* @__PURE__ */ t.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs text-muted", children: [
              /* @__PURE__ */ t.jsx(F, { icon: G, size: 14 }),
              x ? "Custom" : "Automatic"
            ] })
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ t.jsx(
              B,
              {
                size: "sm",
                variant: x ? "ghost" : "secondary",
                onPress: () => E({ customIcon: null, icon: null }),
                className: "h-9 rounded-xl px-2.5 text-xs",
                children: "Auto"
              }
            ),
            pi.map((f) => {
              const M = x === f.id;
              return /* @__PURE__ */ t.jsx(
                B,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: M ? "primary" : "ghost",
                  "aria-label": f.label,
                  "aria-pressed": M,
                  onPress: () => E({ customIcon: f.id, icon: f.id }),
                  className: "size-9 min-w-0 rounded-xl",
                  children: /* @__PURE__ */ t.jsx(F, { icon: f.icon, size: 16 })
                },
                f.id
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ t.jsxs("section", { "aria-label": "Room colour", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ t.jsxs("h3", { className: "flex items-center gap-1.5 text-xs font-semibold text-muted", children: [
            /* @__PURE__ */ t.jsx(F, { icon: hi, size: 13 }),
            "Accent colour"
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            /* @__PURE__ */ t.jsx(
              B,
              {
                size: "sm",
                variant: L ? "ghost" : "secondary",
                onPress: () => E({ customColor: null, color: null }),
                className: "h-8 rounded-full px-3 text-xs",
                children: "Automatic"
              }
            ),
            yi.map((f) => {
              const M = (L == null ? void 0 : L.toLowerCase()) === f.hex;
              return /* @__PURE__ */ t.jsx(
                B,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: "ghost",
                  onPress: () => E({ customColor: f.hex, color: f.hex }),
                  "aria-label": f.name,
                  "aria-pressed": M,
                  className: ge("size-8 min-w-0 rounded-full text-white", M && "ring-2 ring-offset-2 ring-[var(--foreground)] ring-offset-[var(--background)]"),
                  style: { background: f.hex },
                  children: M ? /* @__PURE__ */ t.jsx(F, { icon: De, size: 14 }) : null
                },
                f.hex
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ t.jsxs("section", { "aria-label": "Room photo", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ t.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Room picture" }),
          /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ t.jsxs(
              B,
              {
                size: "sm",
                variant: S === "ha" ? "primary" : "secondary",
                isDisabled: P,
                onPress: () => E({ backgroundImageUrl: null, picture: null }),
                className: "gap-1.5 text-xs",
                children: [
                  /* @__PURE__ */ t.jsx(F, { icon: is, size: 14 }),
                  "From Home Assistant"
                ]
              }
            ),
            /* @__PURE__ */ t.jsx(ds, { acceptedFileTypes: ["image/png", "image/jpeg", "image/webp"], onSelect: (f) => (f == null ? void 0 : f[0]) && void I(f[0]), children: /* @__PURE__ */ t.jsxs(B, { size: "sm", variant: S === "upload" ? "primary" : "secondary", isDisabled: P, className: "gap-1.5 text-xs", children: [
              /* @__PURE__ */ t.jsx(F, { icon: ys, size: 14 }),
              P ? "Uploading…" : "Upload photo…"
            ] }) }),
            /* @__PURE__ */ t.jsxs(
              B,
              {
                size: "sm",
                variant: S === "none" ? "primary" : "secondary",
                isDisabled: P,
                onPress: () => E({ backgroundImageUrl: "", picture: "" }),
                className: "gap-1.5 text-xs",
                children: [
                  /* @__PURE__ */ t.jsx(F, { icon: ts, size: 14 }),
                  "None"
                ]
              }
            )
          ] }),
          A ? /* @__PURE__ */ t.jsx("p", { className: "text-xs text-[hsl(4_82%_54%)]", children: A }) : null
        ] }),
        /* @__PURE__ */ t.jsxs("section", { "aria-label": "Hero reading and sensors", className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ t.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Hero metric & primary sensors" }),
          /* @__PURE__ */ t.jsx(
            tt,
            {
              label: "Primary metric on room card",
              value: _,
              onChange: (f) => E({ primaryMetric: f === "auto" ? null : f }),
              options: la
            }
          ),
          /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ t.jsx("span", { className: "text-xs font-semibold text-muted", children: "Default Room view" }),
            /* @__PURE__ */ t.jsx(
              tt,
              {
                label: "Default view when opening room",
                value: ((ie = d.roomDefaultViews) == null ? void 0 : ie[s]) ?? "auto",
                onChange: (f) => void v({
                  roomDefaultViews: { [s]: f === "auto" ? null : f }
                }),
                options: [
                  { id: "auto", label: "Auto (remember)" },
                  { id: "all", label: "All" },
                  { id: "now", label: "Now" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ t.jsx("span", { className: "text-sm", children: "Temperature sensor" }),
            /* @__PURE__ */ t.jsxs(he, { children: [
              /* @__PURE__ */ t.jsxs(B, { size: "sm", variant: "secondary", className: "max-w-[230px] gap-1.5 text-xs", children: [
                /* @__PURE__ */ t.jsx("span", { className: "truncate", children: o ? ((O = R.find((f) => f.entity_id === o)) == null ? void 0 : O.name) || o : "Automatic (average)" }),
                /* @__PURE__ */ t.jsx(F, { icon: Te, size: 13, className: "shrink-0" })
              ] }),
              /* @__PURE__ */ t.jsx(he.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-56 overflow-y-auto", children: /* @__PURE__ */ t.jsxs(
                he.Menu,
                {
                  "aria-label": "Primary temperature sensor",
                  onAction: (f) => {
                    const M = String(f);
                    E({ primaryTempEntityId: M === "__auto" ? null : M });
                  },
                  children: [
                    /* @__PURE__ */ t.jsxs(he.Item, { id: "__auto", textValue: "Automatic (average)", children: [
                      /* @__PURE__ */ t.jsx(F, { icon: De, size: 14, className: o ? "invisible shrink-0" : "shrink-0 text-[var(--accent)]" }),
                      /* @__PURE__ */ t.jsx(ze, { children: "Automatic (average)" })
                    ] }),
                    R.map((f) => /* @__PURE__ */ t.jsxs(he.Item, { id: f.entity_id, textValue: f.name || f.entity_id, children: [
                      /* @__PURE__ */ t.jsx(F, { icon: De, size: 14, className: o === f.entity_id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                      /* @__PURE__ */ t.jsx(ze, { className: "truncate", children: f.name || f.entity_id })
                    ] }, f.entity_id))
                  ]
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ t.jsx("span", { className: "text-sm", children: "Humidity sensor" }),
            /* @__PURE__ */ t.jsxs(he, { children: [
              /* @__PURE__ */ t.jsxs(B, { size: "sm", variant: "secondary", className: "max-w-[230px] gap-1.5 text-xs", children: [
                /* @__PURE__ */ t.jsx("span", { className: "truncate", children: b ? ((le = h.find((f) => f.entity_id === b)) == null ? void 0 : le.name) || b : "Automatic (average)" }),
                /* @__PURE__ */ t.jsx(F, { icon: Te, size: 13, className: "shrink-0" })
              ] }),
              /* @__PURE__ */ t.jsx(he.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-56 overflow-y-auto", children: /* @__PURE__ */ t.jsxs(
                he.Menu,
                {
                  "aria-label": "Primary humidity sensor",
                  onAction: (f) => {
                    const M = String(f);
                    E({ primaryHumidityEntityId: M === "__auto" ? null : M });
                  },
                  children: [
                    /* @__PURE__ */ t.jsxs(he.Item, { id: "__auto", textValue: "Automatic (average)", children: [
                      /* @__PURE__ */ t.jsx(F, { icon: De, size: 14, className: b ? "invisible shrink-0" : "shrink-0 text-[var(--accent)]" }),
                      /* @__PURE__ */ t.jsx(ze, { children: "Automatic (average)" })
                    ] }),
                    h.map((f) => /* @__PURE__ */ t.jsxs(he.Item, { id: f.entity_id, textValue: f.name || f.entity_id, children: [
                      /* @__PURE__ */ t.jsx(F, { icon: De, size: 14, className: b === f.entity_id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                      /* @__PURE__ */ t.jsx(ze, { className: "truncate", children: f.name || f.entity_id })
                    ] }, f.entity_id))
                  ]
                }
              ) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t.jsxs("section", { "aria-label": "Card quick actions", className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col", children: [
              /* @__PURE__ */ t.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Quick actions on card" }),
              /* @__PURE__ */ t.jsx("span", { className: "text-xs text-muted", children: "Override page defaults with up to 3 room actions" })
            ] }),
            /* @__PURE__ */ t.jsx(
              We,
              {
                size: "sm",
                isSelected: m !== null,
                onChange: () => E({ quickActions: m !== null ? null : j }),
                "aria-label": "Custom quick actions for this room",
                children: /* @__PURE__ */ t.jsx(We.Content, { children: /* @__PURE__ */ t.jsx(We.Control, { children: /* @__PURE__ */ t.jsx(We.Thumb, {}) }) })
              }
            )
          ] }),
          m !== null ? /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl bg-default/40 p-3", children: [
            /* @__PURE__ */ t.jsx("div", { className: "flex flex-wrap gap-1.5", children: Pt.map((f) => {
              const M = m.includes(f);
              return /* @__PURE__ */ t.jsx(
                B,
                {
                  size: "sm",
                  variant: M ? "primary" : "secondary",
                  onPress: () => ee(f),
                  className: "h-8 rounded-full px-3 text-xs",
                  children: Fe[f]
                },
                f
              );
            }) }),
            m.length > 1 ? /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-1 pt-1", children: [
              /* @__PURE__ */ t.jsx("span", { className: "text-[11px] font-medium text-muted", children: "Priority order (first shows on compact/standard)" }),
              m.map((f, M) => /* @__PURE__ */ t.jsxs("div", { className: "flex items-center gap-2 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
                /* @__PURE__ */ t.jsx("span", { className: "flex-1 font-medium", children: Fe[f] }),
                /* @__PURE__ */ t.jsx(
                  B,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    variant: "ghost",
                    isDisabled: M === 0,
                    onPress: () => de(M, -1),
                    "aria-label": `Move ${Fe[f]} up`,
                    className: "size-7 min-w-0",
                    children: /* @__PURE__ */ t.jsx(F, { icon: Je, size: 14 })
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  B,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    variant: "ghost",
                    isDisabled: M === m.length - 1,
                    onPress: () => de(M, 1),
                    "aria-label": `Move ${Fe[f]} down`,
                    className: "size-7 min-w-0",
                    children: /* @__PURE__ */ t.jsx(F, { icon: Te, size: 14 })
                  }
                )
              ] }, f))
            ] }) : null
          ] }) : null
        ] })
      ] })
    }
  );
}
const Zt = /* @__PURE__ */ new Set([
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
function da({
  areaId: s,
  areaName: e,
  isOpen: i,
  onOpenChange: n,
  autoTileEntityIds: a
}) {
  var _, o, b;
  const { config: l, updateConfig: d } = Ke(), v = fe((C) => C.resolvedEntities), p = fe((C) => C.resolvedAreas), [r, k] = N.useState("room"), [T, P] = N.useState(""), g = ((b = (o = (_ = l.rooms) == null ? void 0 : _.areaOverrides) == null ? void 0 : o[s]) == null ? void 0 : b.extraEntityIds) ?? [], A = N.useMemo(() => new Set(g), [g]), W = N.useMemo(
    () => new Map(p.map((C) => [C.area_id, C.name])),
    [p]
  ), R = p.find((C) => C.area_id === s), h = T.trim().toLowerCase(), E = N.useMemo(() => {
    const C = ((R == null ? void 0 : R.entities) ?? []).filter(
      (S) => Zt.has(S.domain) && (!a.has(S.entity_id) || A.has(S.entity_id))
    );
    return (h ? C.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(h)) : C).sort((S, m) => S.name.localeCompare(m.name));
  }, [R, a, A, h]), $ = N.useMemo(() => {
    const C = Object.values(v).filter(
      (S) => Zt.has(S.domain) && S.area_id !== s && (!a.has(S.entity_id) || A.has(S.entity_id))
    );
    return (h ? C.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(h)) : C).sort((S, m) => S.name.localeCompare(m.name)).slice(0, 60);
  }, [v, s, a, A, h]), L = (C) => {
    const w = A.has(C) ? g.filter((S) => S !== C) : [...g, C];
    d({
      rooms: {
        areaOverrides: {
          [s]: {
            extraEntityIds: w.length > 0 ? w : null
          }
        }
      }
    });
  }, x = r === "room" ? E : $;
  return /* @__PURE__ */ t.jsx(
    rs,
    {
      isOpen: i,
      onOpenChange: n,
      title: "Add / manage entities",
      subtitle: `${e} · ${g.length} custom added`,
      icon: Zi,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ t.jsx(
          tt,
          {
            label: "Source",
            value: r,
            onChange: k,
            options: [
              { id: "room", label: `This room (${E.length})` },
              { id: "other", label: "Other rooms & all HA" }
            ]
          }
        ),
        /* @__PURE__ */ t.jsx(dt, { "aria-label": "Filter entities", value: T, onChange: P, children: /* @__PURE__ */ t.jsxs(ke, { fullWidth: !0, variant: "secondary", children: [
          /* @__PURE__ */ t.jsx(ke.Prefix, { children: /* @__PURE__ */ t.jsx(F, { icon: gi, size: 15, className: "text-muted" }) }),
          /* @__PURE__ */ t.jsx(ke.Input, { placeholder: "Filter by name or entity ID…" })
        ] }) }),
        /* @__PURE__ */ t.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
          x.map((C) => {
            const w = A.has(C.entity_id), S = C.area_id ? W.get(C.area_id) : null;
            return /* @__PURE__ */ t.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
              /* @__PURE__ */ t.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
                /* @__PURE__ */ t.jsx("span", { className: "truncate text-sm font-medium", children: C.name || C.entity_id }),
                /* @__PURE__ */ t.jsxs("span", { className: "truncate text-[11px] text-muted", children: [
                  C.entity_id,
                  S && r === "other" ? ` · ${S}` : "",
                  C.isDiagnostic ? " · diagnostic" : C.entity_category === "config" ? " · config" : ""
                ] })
              ] }),
              /* @__PURE__ */ t.jsxs(
                B,
                {
                  size: "sm",
                  variant: w ? "ghost" : "tertiary",
                  onPress: () => L(C.entity_id),
                  className: "pro-touch-44 shrink-0 gap-1 text-xs",
                  children: [
                    /* @__PURE__ */ t.jsx(F, { icon: w ? Xe : et, size: 14 }),
                    w ? "Remove" : "Include"
                  ]
                }
              )
            ] }, C.entity_id);
          }),
          x.length === 0 ? /* @__PURE__ */ t.jsx("li", { className: "py-6 text-center text-xs text-muted", children: r === "room" ? "No hidden diagnostic, script, or helper entities left in this room." : "No matching entities found." }) : null
        ] })
      ] })
    }
  );
}
const _s = (s) => `had.pro.room.view.${s}`;
function ua(s) {
  try {
    return window.localStorage.getItem(_s(s)) === "now" ? "now" : "all";
  } catch {
    return "all";
  }
}
function ma(s, e, i) {
  const n = N.useCallback(
    () => i === "all" || i === "now" ? i : ua(s),
    [i, s]
  ), [a, l] = N.useState(n);
  N.useEffect(() => {
    l(n());
  }, [n, e]);
  const d = N.useCallback(
    (v) => {
      try {
        window.localStorage.setItem(_s(s), v);
      } catch {
      }
      l(v);
    },
    [s]
  );
  return [a, d];
}
const fa = { phone: 430, tablet: 1024, desktop: void 0 }, pa = /* @__PURE__ */ new Set(["toggle", "activate", "lock", "cover"]);
function ha({ areaId: s, rooms: e, onBack: i, onOpenRoom: n }) {
  var gt, xt, bt, vt, _t, wt, Nt;
  const a = fe((u) => u.resolvedAreas.find((z) => z.area_id === s) ?? null), l = fe((u) => u.resolvedAreas), d = fe((u) => u.resolvedEntities), v = fe((u) => u.resolvedAreas.map((z) => `${z.area_id}\0${z.name}`).join("")), p = fe((u) => u.serverUrl), r = Yi(), { device: k, detected: T, pinned: P, setPinned: g } = Mi(), [A, W] = N.useState(null), R = A ?? k, h = R === "phone" ? "phone" : "wide", { scope: E, effectivePrefs: $, saveScopedPrefs: L } = os(), x = ((gt = $.roomDefaultViews) == null ? void 0 : gt[s]) ?? null, [_, o] = ma(h, s, x), { config: b, currentUser: C } = Ke(), w = (bt = (xt = b.rooms) == null ? void 0 : xt.areaOverrides) == null ? void 0 : bt[s], S = e.find((u) => u.areaId === s), m = (w == null ? void 0 : w.backgroundImageUrl) !== void 0 ? w.backgroundImageUrl : (w == null ? void 0 : w.picture) !== void 0 ? w.picture : (S == null ? void 0 : S.picture) ?? (a == null ? void 0 : a.picture) ?? null, j = vi(m || null), I = (w == null ? void 0 : w.extraEntityIds) ?? [], K = N.useMemo(
    () => I.map((u) => d[u]).filter((u) => !!u),
    [I, d]
  ), ee = (vt = b.entities) == null ? void 0 : vt.customizations, de = N.useMemo(() => {
    if (!a) return /* @__PURE__ */ new Set();
    const u = Ye(a, { picture: (z) => Be(z, p) || null });
    return new Set(u.map((z) => z.entityId));
  }, [a, p]), G = N.useMemo(
    () => a ? Ye(a, {
      picture: (u) => Be(u, p) || null,
      extraEntities: K,
      entityCustomizations: ee
    }) : [],
    [a, p, K, ee]
  ), H = N.useMemo(() => new Map(G.map((u) => [u.key, u])), [G]), se = G.map((u) => `${u.key}:${u.section}:${u.model.name}:${u.size.phone}${u.size.wide}:${u.focus ?? ""}`).join("|"), ie = N.useMemo(() => G.map(({ key: u, section: z, size: ae, focus: be }) => ({ key: u, section: z, size: ae, focus: be })), [se]), O = Li(s, ie, R, _n), le = Ui((u) => u.setEditingPage), [f, M] = N.useState(!1), [J, X] = N.useState(!1), [oe, Z] = N.useState(null), [Y, q] = N.useState(null), [re, ve] = N.useState(""), [ne, y] = N.useState(null), [D, c] = N.useState(null), U = N.useMemo(() => Ni(b.preferences), [b.preferences]);
  N.useEffect(() => {
    le(O.editing ? "room" : null);
  }, [O.editing, le]), N.useEffect(() => () => le(null), [le]), N.useEffect(() => {
    !O.editing && A !== null && W(null);
  }, [O.editing, A]);
  const [V, Q] = N.useState({});
  N.useEffect(() => Q({}), [s]);
  const ue = N.useCallback(
    (u) => {
      const z = H.get(u);
      if (!z) return ga;
      const ae = { ...z.model, ...V[u] };
      if (ae.kind !== "car") return ae;
      const be = Ci(ae, U[ls(ae.entityId)], (ye) => bn(ye) ?? null);
      return z.focus ? { ...be, focus: z.focus } : be;
    },
    [H, V, U]
  ), xe = N.useCallback((u) => H.get(u) ? Et(H.get(u)) : u, [H]), we = N.useCallback(
    (u, z) => Q((ae) => {
      var ye;
      const be = { ...ae, [u]: { ...ae[u], ...z } };
      if (((ye = H.get(u)) == null ? void 0 : ye.model.kind) === "scene" && z.isOn)
        for (const Re of G) Re.key !== u && Re.model.kind === "scene" && (be[Re.key] = { ...be[Re.key], isOn: !1 });
      return be;
    }),
    [H, G]
  ), $e = N.useMemo(() => {
    const u = new Map(v.split("").map((z) => z.split("\0")).map(([z, ae]) => [(ae ?? "").toLowerCase(), z]));
    return (z) => u.get(z.toLowerCase()) ?? null;
  }, [v]), ce = Si(we, { areaIdOf: $e }), Ae = N.useCallback(
    (u, z) => {
      var ye;
      const ae = H.get(u);
      if (!ae) return;
      if (!!((ye = ee == null ? void 0 : ee[ae.entityId]) != null && ye.confirmAction) && pa.has(z.type)) {
        c({ key: u, name: Et(ae), action: z });
        return;
      }
      ce({ key: u, model: ue(u), targets: ae.targets }, z);
    },
    [H, ee, ue, ce]
  ), He = N.useCallback((u, z) => /* @__PURE__ */ t.jsx(ki, { e: ue(u), size: z, act: (ae) => Ae(u, ae) }), [ue, Ae]), ws = N.useCallback(
    async (u) => {
      const z = l.find((ye) => ye.area_id === u);
      if (!z) return;
      const ae = Ye(z, {
        picture: (ye) => Be(ye, p) || null,
        entityCustomizations: ee
      }), be = xi(
        O.layout,
        ae.map(({ key: ye, section: Re, size: Ns, focus: Cs }) => ({ key: ye, section: Re, size: Ns, focus: Cs })),
        R
      );
      await L(
        {
          roomModes: { [u]: "custom" },
          proAreaLayouts: { version: 1, [u]: { [R]: be } }
        },
        !0
      );
    },
    [l, p, ee, O.layout, R, L]
  );
  if (!a)
    return /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ t.jsx("div", { children: /* @__PURE__ */ t.jsxs(B, { variant: "ghost", size: "sm", onPress: i, className: "gap-1.5", children: [
        /* @__PURE__ */ t.jsx(F, { icon: bi, size: 16 }),
        "All rooms"
      ] }) }),
      /* @__PURE__ */ t.jsx("div", { className: "pro-surface rounded-[22px] px-6 py-12 text-center text-sm text-muted", children: "This room is no longer in Home Assistant." })
    ] });
  const ft = p ? Be("/", p).replace(/\/$/, "") : "", qe = {
    id: s,
    name: (w == null ? void 0 : w.customName) || (w == null ? void 0 : w.name) || (S == null ? void 0 : S.name) || a.name,
    photo: j ? `url(${JSON.stringify(j)})` : null,
    items: ie,
    haUrl: ft ? `${ft}/config/areas/area/${encodeURIComponent(s)}` : null
  }, pt = e.filter((u) => u.areaId !== s), ht = oe ? ((_t = H.get(oe)) == null ? void 0 : _t.entityId) ?? null : null, yt = () => {
    const u = re.trim();
    !u || !Y || (Y.mode === "create" ? O.update((z) => _i(z, u).layout) : O.update((z) => wi(z, Y.id, u)), q(null), ve(""));
  };
  return /* @__PURE__ */ t.jsxs("div", { className: ge("mx-auto w-full", O.editing && "pb-24"), style: { maxWidth: O.editing ? fa[R] : void 0 }, children: [
    /* @__PURE__ */ t.jsx(
      Sn,
      {
        views: !0,
        inset: !1,
        editor: O,
        hideEditBar: O.editing,
        headerEnd: r ? /* @__PURE__ */ t.jsx(ra, { onPress: r }) : void 0,
        view: _,
        onView: o,
        room: qe,
        rooms: e.map((u) => ({ id: u.areaId, name: u.name })),
        onRoom: n,
        onBack: i,
        model: ue,
        name: xe,
        onEditTile: (u) => {
          const z = H.get(u);
          z && !z.focus && Z(u);
        },
        onOpenEntities: () => X(!0),
        onAddSection: () => {
          ve(""), q({ mode: "create" });
        },
        onRenameSection: (u) => {
          ve(Ee(O.layout, u)), q({ mode: "rename", id: u });
        },
        onEditSectionVisibility: (u) => y({ scope: "section", id: u, label: `${Ee(O.layout, u)} section` }),
        onEditTileVisibility: (u) => y({ scope: "card", id: u, label: xe(u) }),
        visibilityCtx: {
          entities: d,
          device: R,
          user: C ? { id: C.id, isAdmin: C.isAdmin } : null
        },
        editExtras: /* @__PURE__ */ t.jsx(ya, { cars: G.filter((u) => u.model.kind === "car" && !u.focus), chosen: U }),
        renderTile: He,
        actOn: Ae,
        device: R
      }
    ),
    O.editing ? /* @__PURE__ */ t.jsx(
      Hi,
      {
        pageLabel: qe.name,
        editingDevice: R,
        detectedDevice: T,
        pinnedDevice: P,
        scope: E,
        mode: O.mode,
        isDirty: O.dirty,
        canUndo: O.canUndo,
        canRedo: O.canRedo,
        onUndo: O.undo,
        onRedo: O.redo,
        onCancel: O.cancel,
        onSave: O.save,
        onReset: O.reset,
        onSelectEditingDevice: (u) => W(u),
        onSetPinnedDevice: g,
        onCopyFrom: (u) => O.copyFromDevice(u),
        onAdminTargetChange: (u) => {
          O.cancel();
        },
        onToggleShare: (u) => {
        },
        onForkToPersonal: () => {
          O.cancel();
        },
        onRevertToShared: () => {
          O.cancel();
        },
        onResetToAuto: () => void O.resetToAuto(),
        primaryAction: {
          label: "Room",
          icon: mt,
          onPress: () => M(!0)
        },
        extraActions: pt.length > 0 ? /* @__PURE__ */ t.jsxs(he, { children: [
          /* @__PURE__ */ t.jsxs(B, { size: "sm", variant: "ghost", className: "h-7 gap-1 text-xs", children: [
            /* @__PURE__ */ t.jsx(F, { icon: Vi, size: 13 }),
            "Copy layout to…"
          ] }),
          /* @__PURE__ */ t.jsx(he.Popover, { placement: "top start", className: "max-h-[50dvh] min-w-48 overflow-y-auto", children: /* @__PURE__ */ t.jsx(he.Menu, { "aria-label": "Copy room layout pattern to another room", onAction: (u) => void ws(String(u)), children: pt.map((u) => /* @__PURE__ */ t.jsx(he.Item, { id: u.areaId, textValue: u.name, children: /* @__PURE__ */ t.jsx(ze, { children: u.name }) }, u.areaId)) }) })
        ] }) : void 0
      }
    ) : null,
    /* @__PURE__ */ t.jsx(ca, { areaId: s, isOpen: f, onOpenChange: M }),
    /* @__PURE__ */ t.jsx(
      da,
      {
        areaId: s,
        areaName: qe.name,
        isOpen: J,
        onOpenChange: X,
        autoTileEntityIds: de
      }
    ),
    /* @__PURE__ */ t.jsx(
      zi,
      {
        entityId: ht,
        isOpen: !!ht,
        onOpenChange: (u) => {
          u || Z(null);
        }
      }
    ),
    /* @__PURE__ */ t.jsx(
      Bi,
      {
        isOpen: !!ne,
        onOpenChange: (u) => !u && y(null),
        page: "rooms",
        targetLabel: (ne == null ? void 0 : ne.label) ?? "",
        rules: (ne == null ? void 0 : ne.scope) === "section" ? ((wt = O.layout.sectionRules) == null ? void 0 : wt[ne.id]) ?? [] : (ne == null ? void 0 : ne.scope) === "card" ? ((Nt = O.layout.cardRules) == null ? void 0 : Nt[ne.id]) ?? [] : [],
        onSave: (u) => {
          ne && (ne.scope === "section" ? O.update((z) => ({ ...z, sectionRules: Tt(z.sectionRules, ne.id, u) })) : O.update((z) => ({ ...z, cardRules: Tt(z.cardRules, ne.id, u) })));
        }
      }
    ),
    /* @__PURE__ */ t.jsx(pe.Backdrop, { isOpen: !!Y, onOpenChange: (u) => !u && q(null), children: /* @__PURE__ */ t.jsx(pe.Container, { size: "sm", children: /* @__PURE__ */ t.jsxs(pe.Dialog, { "aria-label": (Y == null ? void 0 : Y.mode) === "rename" ? "Rename section" : "New section", className: "pro", "data-page": "rooms", children: [
      /* @__PURE__ */ t.jsx(pe.CloseTrigger, {}),
      /* @__PURE__ */ t.jsx(pe.Header, { children: /* @__PURE__ */ t.jsx(pe.Heading, { children: (Y == null ? void 0 : Y.mode) === "rename" ? "Rename section" : "New section" }) }),
      /* @__PURE__ */ t.jsxs(pe.Body, { className: "flex flex-col gap-3 pb-4", children: [
        /* @__PURE__ */ t.jsx(dt, { "aria-label": "Section title", value: re, onChange: ve, autoFocus: !0, children: /* @__PURE__ */ t.jsx(ke, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ t.jsx(
          ke.Input,
          {
            placeholder: "e.g. Desk, Bedside, Entertainment…",
            onKeyDown: (u) => {
              u.key === "Enter" && yt();
            }
          }
        ) }) }),
        /* @__PURE__ */ t.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ t.jsx(B, { size: "sm", variant: "ghost", onPress: () => q(null), children: "Cancel" }),
          /* @__PURE__ */ t.jsx(B, { size: "sm", variant: "primary", isDisabled: !re.trim(), onPress: yt, children: (Y == null ? void 0 : Y.mode) === "rename" ? "Save name" : "Create" })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ t.jsx(pe.Backdrop, { isOpen: !!D, onOpenChange: (u) => !u && c(null), children: /* @__PURE__ */ t.jsx(pe.Container, { size: "sm", children: /* @__PURE__ */ t.jsxs(pe.Dialog, { "aria-label": "Confirm action", className: "pro", "data-page": "rooms", children: [
      /* @__PURE__ */ t.jsx(pe.CloseTrigger, {}),
      /* @__PURE__ */ t.jsx(pe.Header, { children: /* @__PURE__ */ t.jsx(pe.Heading, { children: "Confirm action" }) }),
      /* @__PURE__ */ t.jsxs(pe.Body, { className: "flex flex-col gap-4 pb-4", children: [
        /* @__PURE__ */ t.jsxs("p", { className: "text-sm text-muted", children: [
          "Proceed with action on ",
          /* @__PURE__ */ t.jsx("span", { className: "font-semibold text-foreground", children: D == null ? void 0 : D.name }),
          "?"
        ] }),
        /* @__PURE__ */ t.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ t.jsx(B, { size: "sm", variant: "ghost", onPress: () => c(null), children: "Cancel" }),
          /* @__PURE__ */ t.jsx(
            B,
            {
              size: "sm",
              variant: "primary",
              onPress: () => {
                if (!D) return;
                const u = H.get(D.key);
                u && ce({ key: D.key, model: ue(D.key), targets: u.targets }, D.action), c(null);
              },
              children: "Confirm"
            }
          )
        ] })
      ] })
    ] }) }) })
  ] });
}
function ya({ cars: s, chosen: e }) {
  const { updateConfig: i, uploadVehicleAsset: n } = Ke(), [a, l] = N.useState(null), [d, v] = N.useState({});
  if (!s.length) return null;
  const p = (r, k) => i((T) => ({ ...T, preferences: ji(T.preferences, r, k) }));
  return /* @__PURE__ */ t.jsx("section", { "aria-label": "Car pictures", className: "flex flex-col gap-3 rounded-2xl bg-[color-mix(in_srgb,currentColor_4%,transparent)] p-3", children: s.map((r) => {
    const k = ls(r.entityId), T = e[k], P = async (g) => {
      l(k), v((A) => ({ ...A, [k]: "" }));
      try {
        const A = await n(g, `car_${k}`.slice(0, 30));
        await p(k, A);
      } catch {
        v((A) => ({ ...A, [k]: "Could not upload the picture. PNG, JPEG or WebP up to 5 MB; uploading needs an admin." }));
      } finally {
        l(null);
      }
    };
    return /* @__PURE__ */ t.jsx(
      vn,
      {
        label: `${r.model.name} picture`,
        source: T === Ot ? "none" : T ? "upload" : "entity",
        onSource: (g) => void p(k, g === "none" ? Ot : null),
        onUpload: (g) => void P(g),
        busy: a === k,
        error: d[k]
      },
      r.key
    );
  }) });
}
const ga = { kind: "switch", entityId: "", name: "", available: !1, isOn: !1 }, Ea = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ha
}, Symbol.toStringTag, { value: "Module" }));
export {
  ha as R,
  mt as S,
  ca as a,
  Ea as b
};
