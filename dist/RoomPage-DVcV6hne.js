import { cq as ci, g0 as di, r as N, $ as ui, g1 as mi, cr as se, g2 as fi, bN as Mt, dA as Ht, bM as De, bF as pi, bL as Ut, g3 as yi, eK as gi, dw as hi, g4 as bi, dn as vi, g5 as _i, g6 as xi, g7 as wi, du as Ni, dv as Si, g8 as Ci, j as n, g9 as $i, ga as ki, gb as Ri, dC as Ai, cs as ji, ct as Ii, bD as Vt, bA as Ei, B as X, H as ie, a5 as Bt, bV as Ti, gc as Pi, c as he, v as Wt, h as $e, cM as Ge, a_ as Oi, gd as Di, e as Li, f as dt, i as ut, ge as mt, cB as zi, ap as ft, p as Mi, cO as pt, gf as Le, d5 as yt, cQ as gt, ft as ht, fn as bt, P as vt, g as Hi, o as Ke, dS as Ui, dk as Vi, F as Bi, aY as Wi, d_ as Gi, eB as Gt, bc as xe, d as pe, gg as Ce, gh as Ki, cm as Fi, gi as Kt, y as qi, bf as _t, a as Yi, b as Ft, dU as Ue, gj as xt, gk as Ji, dg as Xi, dV as ze, cL as Me, cN as Zi, w as wt, M as de, T as Qi, I as Nt, ay as es, k as ts, l as is } from "./cards-D4xllC4t.js";
import { r as ss, a as ns, c as qt, N as St, w as as } from "./sampleVehicles-Dk76mE7X.js";
import { $ as os, I as rs, R as ls, a as cs } from "./RoomEntitiesSheet-DFLbiDni.js";
import { u as ds } from "./useTileActions-AbO0dIkw.js";
import { C as us } from "./chosenTiles-C9nrwgAI.js";
import { i as ms, g as Ze, n as Qe, P as fs, R as Oe, r as ps, b as Fe, S as Yt, s as qe, E as ys, H as gs, l as hs, c as Ve, d as bs, e as Ct, F as $t, A as vs, f as _s, u as xs, C as ws } from "./CardsHubPanel-CmYCQn9m.js";
import { P as kt, u as Ns, C as Ss } from "./Thumbs-D9An1AlC.js";
import { u as Cs, P as $s, V as ks } from "./useProEditChrome-D2DtxRK-.js";
import { M as Rs } from "./MusicNote01Icon-CLAJ8qEi.js";
import { H as As } from "./HeartCheckIcon-Bne50AgC.js";
import { R as js } from "./Robot01Icon-CoJRM1B3.js";
import { C as Is } from "./CpuIcon-4_8a6xVT.js";
import { R as Es } from "./Router01Icon-C5F0ADDG.js";
import { S as Jt } from "./Settings01Icon-aj5--Ejc.js";
import { u as Rt } from "./use-css-variable-yVW6wzPr.js";
import { a as Ts } from "./pageHeaderContext-GNWPiFKL.js";
import { H as Ps } from "./HubPortal-B_J8ZpsC.js";
import { T as Os } from "./TileEditSheet-Bh6hBYfH.js";
const Ds = ci({
  slots: {
    base: "tooltip",
    trigger: "tooltip__trigger"
  }
}), Ls = 1500, At = 500;
let Ne = {}, zs = 0, je = !1, ve = null, Se = null;
function Xt(t = {}) {
  let { delay: e = Ls, closeDelay: i = At } = t, { isOpen: s, open: a, close: l } = di(t), [d, g] = N.useState(!1), p = N.useMemo(() => `${++zs}`, []), _ = N.useRef(null), C = N.useRef(l), O = () => {
    Ne[p] = k;
  }, E = () => {
    for (let R in Ne) R !== p && (Ne[R](!0, !0), delete Ne[R]);
  }, v = (R) => {
    _.current && clearTimeout(_.current), _.current = null, E(), O(), g(!!R), je = !0, a(), ve && (clearTimeout(ve), ve = null), Se && (clearTimeout(Se), Se = null);
  }, k = (R, f) => {
    g(!!f), R || i <= 0 ? (_.current && clearTimeout(_.current), _.current = null, C.current()) : _.current || (_.current = setTimeout(() => {
      _.current = null, C.current();
    }, i)), ve && (clearTimeout(ve), ve = null), je && (Se && clearTimeout(Se), Se = setTimeout(() => {
      delete Ne[p], Se = null, je = !1;
    }, Math.max(At, i)));
  }, V = () => {
    E(), O(), !s && !je ? (ve && clearTimeout(ve), ve = setTimeout(() => {
      ve = null, je = !0, v(!1);
    }, e)) : s || v(!0);
  };
  return N.useEffect(() => {
    C.current = l;
  }, [
    l
  ]), N.useEffect(() => () => {
    _.current && clearTimeout(_.current), Ne[p] && delete Ne[p];
  }, [
    p
  ]), {
    isOpen: s,
    shouldSkipAnimation: d,
    open: (R) => {
      !R && e > 0 && !_.current ? V() : v(je);
    },
    close: k
  };
}
const Ye = /* @__PURE__ */ se.createContext(null);
function Ms(t) {
  let { children: e } = t, i = N.useContext(Ye), [s, a] = N.useState(0), l = N.useMemo(() => ({
    parent: i,
    modalCount: s,
    addModal() {
      a((d) => d + 1), i && i.addModal();
    },
    removeModal() {
      a((d) => d - 1), i && i.removeModal();
    }
  }), [
    i,
    s
  ]);
  return /* @__PURE__ */ se.createElement(Ye.Provider, {
    value: l
  }, e);
}
function Hs() {
  let t = N.useContext(Ye);
  return {
    modalProviderProps: {
      "aria-hidden": t && t.modalCount > 0 ? !0 : void 0
    }
  };
}
function Us(t) {
  let { modalProviderProps: e } = Hs();
  return /* @__PURE__ */ se.createElement("div", {
    "data-overlay-container": !0,
    ...t,
    ...e
  });
}
function Vs(t) {
  return /* @__PURE__ */ se.createElement(Ms, null, /* @__PURE__ */ se.createElement(Us, t));
}
function Bs(t) {
  let e = ui(), { portalContainer: i = e ? null : document.body, ...s } = t, { getContainer: a } = mi();
  if (!t.portalContainer && a && (i = a()), se.useEffect(() => {
    if (i != null && i.closest("[data-overlay-container]")) throw new Error("An OverlayContainer must not be inside another container. Please change the portalContainer prop.");
  }, [
    i
  ]), !i) return null;
  let l = /* @__PURE__ */ se.createElement(Vs, s);
  return /* @__PURE__ */ fi.createPortal(l, i);
}
function Ws(t, e) {
  let i = Mt(t, {
    labelable: !0
  }), { hoverProps: s } = Ht({
    onHoverStart: () => e == null ? void 0 : e.open(!0),
    onHoverEnd: () => e == null ? void 0 : e.close()
  });
  return {
    tooltipProps: De(i, s, {
      role: "tooltip"
    })
  };
}
function Gs(t, e, i) {
  let { isDisabled: s, trigger: a, shouldCloseOnPress: l = !0 } = t, d = pi(), g = N.useRef(!1), p = N.useRef(!1), _ = () => {
    (g.current || p.current) && e.open(p.current);
  }, C = (H) => {
    !g.current && !p.current && e.close(H);
  };
  N.useEffect(() => {
    let H = (S) => {
      i && i.current && S.key === "Escape" && (S.stopPropagation(), e.close(!0));
    };
    if (e.isOpen)
      return document.addEventListener("keydown", H, !0), () => {
        document.removeEventListener("keydown", H, !0);
      };
  }, [
    i,
    e
  ]);
  let O = () => {
    a !== "focus" && (yi() === "pointer" ? g.current = !0 : g.current = !1, _());
  }, E = () => {
    a !== "focus" && (p.current = !1, g.current = !1, C());
  }, v = () => {
    l && (p.current = !1, g.current = !1, C(!0));
  }, k = () => {
    gi() && (p.current = !0, _());
  }, V = () => {
    p.current = !1, g.current = !1, C(!0);
  }, { hoverProps: R } = Ht({
    isDisabled: s,
    onHoverStart: O,
    onHoverEnd: E
  }), { focusableProps: f } = Ut({
    isDisabled: s,
    onFocus: k,
    onBlur: V
  }, i);
  return {
    triggerProps: {
      "aria-describedby": e.isOpen ? d : void 0,
      // oxlint-disable-next-line react/react-compiler
      ...De(f, R, {
        onPointerDown: v,
        onKeyDown: v
      }),
      tabIndex: void 0
    },
    tooltipProps: {
      id: d
    }
  };
}
const Ee = /* @__PURE__ */ N.createContext(null), Zt = /* @__PURE__ */ N.createContext(null);
function Ks(t) {
  let e = Xt(t), i = N.useRef(null), { triggerProps: s, tooltipProps: a } = Gs(t, e, i);
  return /* @__PURE__ */ se.createElement(hi, {
    values: [
      [
        Ee,
        e
      ],
      [
        Zt,
        {
          ...a,
          triggerRef: i
        }
      ]
    ]
  }, /* @__PURE__ */ se.createElement(bi, {
    ...s,
    ref: i
  }, t.children));
}
const Fs = /* @__PURE__ */ N.forwardRef(function({ UNSTABLE_portalContainer: e, ...i }, s) {
  [i, s] = vi(i, s, Zt);
  let a = N.useContext(Ee), l = Xt(i), d = i.isOpen != null || i.defaultOpen != null || !a ? l : a, g = _i(s, d.isOpen), p = i.isExiting || !d.shouldSkipAnimation && g || !1;
  return !d.isOpen && !p ? null : /* @__PURE__ */ se.createElement(Bs, {
    portalContainer: e
  }, /* @__PURE__ */ se.createElement(qs, {
    ...i,
    tooltipRef: s,
    isExiting: p
  }));
});
function qs(t) {
  let e = N.useContext(Ee), i = N.useRef(null), { overlayProps: s, arrowProps: a, placement: l, triggerAnchorPoint: d } = xi({
    placement: t.placement || "top",
    targetRef: t.triggerRef,
    overlayRef: t.tooltipRef,
    arrowRef: i,
    offset: t.offset,
    crossOffset: t.crossOffset,
    isOpen: e.isOpen,
    arrowBoundaryOffset: t.arrowBoundaryOffset,
    shouldFlip: t.shouldFlip,
    containerPadding: t.containerPadding,
    onClose: () => e.close(!0)
  }), g = wi(t.tooltipRef, !!l), p = t.isEntering || !e.shouldSkipAnimation && g || !1, _ = Ni({
    ...t,
    defaultClassName: "react-aria-Tooltip",
    values: {
      placement: l,
      isEntering: p,
      isExiting: t.isExiting,
      state: e
    }
  });
  t = De(t, s);
  let { tooltipProps: C } = Ws(t, e), O = Mt(t, {
    global: !0
  });
  return /* @__PURE__ */ se.createElement(Si.div, {
    ...De(O, _, C),
    ref: t.tooltipRef,
    style: {
      ...s.style,
      "--trigger-anchor-point": d ? `${d.x}px ${d.y}px` : void 0,
      ..._.style
    },
    "data-placement": l ?? void 0,
    "data-entering": p || void 0,
    "data-exiting": t.isExiting || void 0
  }, /* @__PURE__ */ se.createElement(Ci.Provider, {
    value: {
      ...a,
      placement: l,
      ref: i
    }
  }, _.children));
}
const jt = (t) => {
  if (!t) return;
  const e = t.trim(), i = parseFloat(e);
  if (!Number.isNaN(i))
    return e.endsWith("ms") ? i : e.endsWith("s") ? i * 1e3 : i;
}, et = /* @__PURE__ */ N.createContext({}), Ys = ({
  children: t,
  shouldSkipAnimation: e
}) => {
  const i = N.use(Ee);
  return !i || e ? t : /* @__PURE__ */ n.jsx(Ee, {
    value: {
      ...i,
      shouldSkipAnimation: !1
    },
    children: t
  });
}, Je = ({
  children: t,
  closeDelay: e,
  delay: i,
  shouldSkipAnimation: s = !1,
  ...a
}) => {
  const l = se.useMemo(() => Ds(), []), d = Rt("--tooltip-delay"), g = Rt("--tooltip-close-delay"), p = i ?? jt(d), _ = e ?? jt(g), C = se.useMemo(() => ({
    slots: l
  }), [l]);
  return /* @__PURE__ */ n.jsx(et, {
    value: C,
    children: /* @__PURE__ */ n.jsx(Ks, {
      closeDelay: _,
      "data-slot": "tooltip-root",
      delay: p,
      ...a,
      children: /* @__PURE__ */ n.jsx(Ys, {
        shouldSkipAnimation: s,
        children: t
      })
    })
  });
};
Je.displayName = "HeroUI.Tooltip";
const Qt = ({
  children: t,
  className: e,
  defaultOpen: i,
  isExiting: s,
  isOpen: a,
  offset: l,
  ref: d,
  showArrow: g = !1,
  ...p
}) => {
  const {
    slots: _
  } = N.use(et), C = l || (g ? 7 : 3), O = N.use(Ee), {
    isExiting: E,
    ref: v
  } = ki(Ri(a, i, O), {
    enabled: !(O != null && O.shouldSkipAnimation),
    ref: d
  });
  return /* @__PURE__ */ n.jsx(Fs, {
    ...p,
    ref: v,
    className: Ai(e, _ == null ? void 0 : _.base()),
    defaultOpen: i,
    isExiting: E || s,
    isOpen: a,
    offset: C,
    children: t
  });
};
Qt.displayName = "HeroUI.Tooltip.Content";
const ei = ({
  children: t,
  className: e,
  ...i
}) => {
  const s = /* @__PURE__ */ n.jsx("svg", {
    "data-slot": "overlay-arrow",
    fill: "none",
    height: "12",
    viewBox: "0 0 12 12",
    width: "12",
    xmlns: "http://www.w3.org/2000/svg",
    children: /* @__PURE__ */ n.jsx("path", {
      d: "M0 0C5.48483 8 6.5 8 12 0Z"
    })
  }), a = /* @__PURE__ */ se.isValidElement(t) ? /* @__PURE__ */ se.cloneElement(t, {
    "data-slot": "overlay-arrow"
  }) : s;
  return /* @__PURE__ */ n.jsx($i, {
    "data-slot": "tooltip-arrow",
    ...i,
    className: e,
    children: a
  });
};
ei.displayName = "HeroUI.Tooltip.Arrow";
const ti = ({
  children: t,
  className: e,
  ...i
}) => {
  const {
    slots: s
  } = N.use(et), a = N.useRef(null), {
    focusableProps: l
  } = Ut({}, a);
  return /* @__PURE__ */ n.jsx(ji.div, {
    ref: a,
    className: Ii(s == null ? void 0 : s.trigger, e),
    "data-slot": "tooltip-trigger",
    role: "button",
    ...De(l, i),
    children: t
  });
};
ti.displayName = "HeroUI.Tooltip.Trigger";
const It = Object.assign(Je, {
  Root: Je,
  Trigger: ti,
  Content: Qt,
  Arrow: ei
}), Js = [
  ["path", { d: "M15.5 18C15.5 19.933 13.933 21.5 12 21.5C10.067 21.5 8.5 19.933 8.5 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19.2311 18H4.76887C3.79195 18 3 17.208 3 16.2311C3 15.762 3.18636 15.3121 3.51809 14.9803L4.12132 14.3771C4.68393 13.8145 5 13.0514 5 12.2558V9.5C5 5.63401 8.13401 2.5 12 2.5C15.866 2.5 19 5.634 19 9.5V12.2558C19 13.0514 19.3161 13.8145 19.8787 14.3771L20.4819 14.9803C20.8136 15.3121 21 15.762 21 16.2311C21 17.208 20.208 18 19.2311 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Xs = [
  ["path", { d: "M12.828 6.00096C12.9388 5.68791 12.999 5.35099 12.999 5C12.999 3.34315 11.6559 2 9.99904 2C8.34219 2 6.99904 3.34315 6.99904 5C6.99904 5.35099 7.05932 5.68791 7.17008 6.00096C4.88532 6.0093 3.66601 6.09039 2.87772 6.87868C2.08951 7.66689 2.00836 8.88603 2 11.1704C2.31251 11.06 2.64876 11 2.99904 11C4.6559 11 5.99904 12.3431 5.99904 14C5.99904 15.6569 4.6559 17 2.99904 17C2.64876 17 2.31251 16.94 2 16.8296C2.00836 19.114 2.08951 20.3331 2.87772 21.1213C3.66593 21.9095 4.88508 21.9907 7.16941 21.999C7.05908 21.6865 6.99904 21.3503 6.99904 21C6.99904 19.3431 8.34219 18 9.99904 18C11.6559 18 12.999 19.3431 12.999 21C12.999 21.3503 12.939 21.6865 12.8287 21.999C15.113 21.9907 16.3322 21.9095 17.1204 21.1213C17.9086 20.333 17.9897 19.1137 17.9981 16.829C18.3111 16.9397 18.648 17 18.999 17C20.6559 17 21.999 15.6569 21.999 14C21.999 12.3431 20.6559 11 18.999 11C18.648 11 18.3111 11.0603 17.9981 11.171C17.9897 8.88627 17.9086 7.66697 17.1204 6.87868C16.3321 6.09039 15.1128 6.0093 12.828 6.00096Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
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
const Zs = "had_ha_url_route";
let Qs = en();
function en() {
  try {
    if (typeof sessionStorage < "u" && sessionStorage.getItem(Zs) === "internal")
      return "internal";
  } catch {
  }
  return "external";
}
function Be(t) {
  let e = (t || "").trim();
  return e ? (/^wss:\/\//i.test(e) ? e = "https://" + e.slice(6) : /^ws:\/\//i.test(e) ? e = "http://" + e.slice(5) : /^https?:\/\//i.test(e) || (e = "http://" + e), e.replace(/\/api\/websocket\/?$/i, "").replace(/\/+$/, "")) : "";
}
function tn(t) {
  return t.replace(/^https:\/\//i, "wss://").replace(/^http:\/\//i, "ws://") + "/api/websocket";
}
function sn(t) {
  const e = Vt(), i = Be(e == null ? void 0 : e.internalUrl);
  if (!i || Qs !== "internal") return t;
  const s = Be(e == null ? void 0 : e.httpUrl);
  return s && Be(t) !== s ? t : /^wss?:\/\//i.test(t) ? tn(i) : i;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Canonical Asset URL Resolver Utility
 * Ensures custom vehicle PNG/JPEG/SVG assets, brand logos, and media files
 * resolve correctly across household devices, reverse proxies, and wall kiosks.
 */
function nn(t, e) {
  if (!t || typeof t != "string")
    return;
  const i = t.trim();
  if (!i)
    return;
  if (i.startsWith("data:") || i.startsWith("blob:"))
    return i;
  const s = (l) => l;
  if (i.startsWith("http://") || i.startsWith("https://"))
    return s(i);
  const a = i.startsWith("/") ? i : `/${i}`;
  if (a.startsWith("/local/")) {
    const l = Ei() || Vt(), d = (l == null ? void 0 : l.serverUrl) || (l == null ? void 0 : l.server_url) || (l == null ? void 0 : l.httpUrl);
    if (d) {
      const g = sn(d).replace(/\/+$/, "").replace(/\/api\/websocket\/?$/, "").replace(/^ws/, "http");
      return s(`${g}${a}`);
    }
  }
  return s(a);
}
function an({ label: t, source: e, onSource: i, onUpload: s, busy: a, error: l }) {
  const d = (g, p, _, C) => /* @__PURE__ */ n.jsxs(X, { size: "sm", variant: e === g ? "primary" : "secondary", "aria-pressed": e === g, isDisabled: a, onPress: C, className: "gap-1.5 text-xs", children: [
    /* @__PURE__ */ n.jsx(ie, { icon: _, size: 14 }),
    p
  ] });
  return /* @__PURE__ */ n.jsxs("div", { role: "group", "aria-label": t, className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ n.jsx("span", { className: "text-xs font-medium text-muted", children: t }),
    /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
      d("entity", "From the car", Bt, () => i("entity")),
      /* @__PURE__ */ n.jsx(os, { acceptedFileTypes: ["image/png", "image/jpeg", "image/webp"], onSelect: (g) => (g == null ? void 0 : g[0]) && s(g[0]), children: d("upload", a ? "Uploading…" : "Upload your own…", rs, () => {
      }) }),
      d("none", "None", Ti, () => i("none"))
    ] }),
    l ? /* @__PURE__ */ n.jsx("span", { className: "text-xs text-[hsl(4_82%_54%)]", children: l }) : null
  ] });
}
const on = (t) => ({ ...t, collapsed: [...Pi] });
function Xe(t, e) {
  return e.kind !== "car" || !t.focus ? ms(e) : e.available ? t.focus === "battery" || t.focus === "charging" ? e.charging === "charging" : t.focus === "lock" ? e.locked === !1 : t.focus === "climate" ? e.climateOn === !0 : !1 : !1;
}
function rn({ models: t, phone: e, className: i }) {
  return /* @__PURE__ */ n.jsx("p", { className: he("max-w-[46ch] leading-snug", e ? "text-[17px]" : "text-[20px]", t.some(Fe) ? "text-[hsl(4_82%_54%)]" : "opacity-80", i), children: ps(t) });
}
function ii({ props: t, editor: e }) {
  const i = e.layout, s = i.pinned.filter((d) => !i.hidden.includes(d));
  if (!s.length) return null;
  const a = e.editing ? Ze(e, Qe(t), !0) : void 0, l = a && { ...a, onMoveOnto: (d, g) => e.update((p) => ({ ...p, pinned: cn(p.pinned, d, g) })), onMoveBy: (d, g) => e.update((p) => ({ ...p, pinned: dn(p.pinned, d, g) })) };
  return /* @__PURE__ */ n.jsxs("section", { "aria-label": "Pinned", className: "mb-6", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "mb-2 flex items-center gap-1.5 px-1 text-[15px] font-semibold", children: [
      /* @__PURE__ */ n.jsx(ie, { icon: fs, size: 15, className: "text-[var(--accent)]" }),
      "Pinned"
    ] }),
    /* @__PURE__ */ n.jsx(Oe, { keys: s, sizeOf: (d) => i.sizes[d], renderTile: t.renderTile, editing: l })
  ] });
}
function ln({ props: t, editor: e, skip: i = () => !1 }) {
  const { room: s, model: a, renderTile: l } = t, d = e.layout, g = s.items.filter((f) => !i(f.key)), p = g.filter((f) => !d.hidden.includes(f.key) && Xe(f, a(f.key))).map((f) => f.key), [_, C] = N.useState(p), O = p.join(",");
  N.useEffect(() => C((f) => p.every((H) => f.includes(H)) ? f : [...f, ...p.filter((H) => !f.includes(H))]), [O]);
  const E = d.pinned.filter((f) => !d.hidden.includes(f)), v = g.map((f) => f.key).filter((f) => _.includes(f) && !E.includes(f) && !d.hidden.includes(f)).sort((f, H) => Number(Fe(a(H))) - Number(Fe(a(f)))), k = /* @__PURE__ */ new Set([...E, ...e.editing ? [] : v]), V = Wt(d).map((f) => ({ ...f, keys: f.keys.filter((H) => !k.has(H) && !i(H)) })).filter((f) => f.keys.length), R = e.editing ? Ze(e, Qe(t), !0) : void 0;
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(ii, { props: t, editor: e }),
    e.editing ? /* @__PURE__ */ n.jsx("p", { className: "mb-5 rounded-2xl bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] px-4 py-3 text-sm", children: "“Now” fills itself with what is on or needs a look. Pin a tile to keep it on top; set sizes and order below." }) : v.length ? /* @__PURE__ */ n.jsxs("section", { "aria-label": "Now", className: "mb-7", children: [
      /* @__PURE__ */ n.jsx("div", { className: "mb-2 px-1 text-[15px] font-semibold", children: "Now" }),
      /* @__PURE__ */ n.jsx(Oe, { keys: v, sizeOf: (f) => d.sizes[f], renderTile: l })
    ] }) : null,
    V.length ? /* @__PURE__ */ n.jsxs("section", { "aria-label": e.editing ? "All tiles" : "Everything else", children: [
      e.editing ? null : /* @__PURE__ */ n.jsx("div", { className: "mb-2 px-1 text-[13px] font-semibold uppercase tracking-wide text-muted", children: "Everything else" }),
      /* @__PURE__ */ n.jsx("div", { className: he(!e.editing && "pro-surface divide-y divide-[color-mix(in_srgb,currentColor_8%,transparent)] overflow-hidden rounded-[22px]"), children: V.map((f, H) => {
        const S = e.editing || !d.collapsed.includes(f.id), D = f.keys.map(a), h = $e(d, f.id);
        return e.editing ? /* @__PURE__ */ n.jsxs("section", { "aria-label": h, className: "mb-6", children: [
          /* @__PURE__ */ n.jsx(Yt, { id: f.id, title: h, editor: e, index: H, count: V.length }),
          /* @__PURE__ */ n.jsx(Oe, { keys: f.keys, sizeOf: (y) => d.sizes[y], renderTile: l, editing: R })
        ] }, f.id) : /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsxs(
            X,
            {
              variant: "ghost",
              "aria-expanded": S,
              onPress: () => e.commit((y) => Di(y, f.id)),
              className: "flex h-auto w-full items-center justify-start gap-3 rounded-none px-4 py-3.5 text-left",
              children: [
                /* @__PURE__ */ n.jsx("span", { className: "text-[15px] font-semibold", children: h }),
                /* @__PURE__ */ n.jsx("span", { className: "min-w-0 flex-1 truncate text-[13px] font-normal text-muted", children: qe(f.id, D) }),
                /* @__PURE__ */ n.jsx("span", { className: "text-[13px] font-normal tabular-nums text-muted", children: f.keys.length }),
                /* @__PURE__ */ n.jsx(ie, { icon: S ? Ge : Oi, size: 16, className: "shrink-0 opacity-60" })
              ]
            }
          ),
          S ? /* @__PURE__ */ n.jsx(Oe, { keys: f.keys, sizeOf: (y) => d.sizes[y], renderTile: l, className: "px-3 pb-3" }) : null
        ] }, f.id);
      }) })
    ] }) : null
  ] });
}
function cn(t, e, i) {
  const s = t.filter((a) => a !== e);
  return s.splice(t.indexOf(i), 0, e), s;
}
function dn(t, e, i) {
  const s = t.indexOf(e), a = s + i;
  if (a < 0 || a >= t.length) return t;
  const l = [...t];
  return [l[s], l[a]] = [l[a], l[s]], l;
}
const We = () => Ke("here");
function un({
  views: t = !1,
  editor: e,
  view: i,
  onView: s,
  inset: a = !0,
  editExtras: l,
  editPanel: d,
  hideEditBar: g = !1,
  headerEnd: p,
  onEditTile: _,
  onOpenEntities: C,
  onAddSection: O,
  onRenameSection: E,
  onEditSectionVisibility: v,
  onEditTileVisibility: k,
  visibilityCtx: V,
  ...R
}) {
  const { room: f, device: H, model: S, renderTile: D } = R, [h, y] = N.useState("all"), o = i ?? h, b = (r) => s ? s(r) : y(r), P = t && o === "now" && !e.editing, x = e.layout, L = N.useRef(null), u = H === "phone", w = f.items.map((r) => S(r.key)), $ = (r) => {
    const I = S(r);
    return I.kind === "scene" || I.kind === "reading";
  }, B = new Map(f.items.map((r) => [r.key, r])), Y = (r) => {
    const I = B.get(r);
    return I ? Xe(I, S(r)) : !1;
  }, U = (e.editing ? Li(x) : Wt(x)).map((r) => {
    let I = r.keys.filter((M) => !$(M));
    return !e.editing && V && x.cardRules && (I = I.filter(
      (M) => {
        var K;
        return dt((K = x.cardRules) == null ? void 0 : K[M], {
          ...V,
          isActive: Y(M)
        });
      }
    )), { ...r, keys: I };
  }).filter((r) => {
    var I;
    return e.editing ? r.keys.length > 0 || ut(x, r.id) : r.keys.length === 0 ? !1 : V && ((I = x.sectionRules) != null && I[r.id]) ? dt(x.sectionRules[r.id], {
      ...V,
      isActive: r.keys.some(Y)
    }) : !0;
  }), z = U.map((r) => ({ id: r.id, title: $e(x, r.id) })), Q = f.items.filter((r) => S(r.key).kind === "scene").map((r) => r.key), ee = f.items.filter((r) => S(r.key).kind === "reading").map((r) => r.key), A = mt(Q, x.railScenesOrder), oe = mt(ee, x.railReadingsOrder), le = A.filter((r) => !x.hidden.includes(r)), ye = oe.filter((r) => !x.hidden.includes(r)), F = f.items.filter((r) => !$(r.key) && !x.hidden.includes(r.key) && Xe(r, S(r.key))).length, ce = t && f.items.length && !e.editing ? /* @__PURE__ */ n.jsxs(zi, { "aria-label": "View", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([o]), onSelectionChange: (r) => b([...r][0]), className: "shrink-0", children: [
    /* @__PURE__ */ n.jsx(ft, { id: "all", className: "text-xs", children: "All" }),
    /* @__PURE__ */ n.jsxs(ft, { id: "now", className: "text-xs", children: [
      "Now",
      F ? ` · ${F}` : ""
    ] })
  ] }) : null, ne = (r) => {
    var I, M;
    return (M = (I = L.current) == null ? void 0 : I.querySelector(`[data-section="${r}"]`)) == null ? void 0 : M.scrollIntoView({ behavior: "smooth", block: "start" });
  }, J = /* @__PURE__ */ n.jsx(
    "div",
    {
      "aria-hidden": !0,
      className: he(
        "grid place-items-center overflow-hidden rounded-[22px] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]",
        u ? "h-full w-full" : "aspect-[4/3]"
      ),
      style: f.photo ? { backgroundImage: f.photo, backgroundSize: "cover", backgroundPosition: "center" } : void 0,
      children: f.photo ? null : /* @__PURE__ */ n.jsx(ie, { icon: Mi, size: 28 })
    }
  ), W = U.length > 1 && !P ? /* @__PURE__ */ n.jsx("nav", { "aria-label": "Sections", className: he(u ? "flex gap-1.5 overflow-x-auto [scrollbar-width:none]" : "flex flex-col gap-0.5"), children: U.map((r) => /* @__PURE__ */ n.jsxs(X, { size: "sm", variant: u ? "secondary" : "ghost", onPress: () => ne(r.id), className: he(u ? "h-8 shrink-0 rounded-full px-3 text-xs" : "h-9 justify-between rounded-xl px-3 text-[13px]"), children: [
    /* @__PURE__ */ n.jsx("span", { children: $e(x, r.id) }),
    u ? null : /* @__PURE__ */ n.jsx("span", { className: "text-xs font-normal text-muted", children: qe(r.id, r.keys.map(S)) || r.keys.length })
  ] }, r.id)) }) : null, q = Qe(R), G = e.editing && (A.length > 0 || oe.length > 0) ? /* @__PURE__ */ n.jsxs("section", { "aria-label": "Scenes and readings in rail", className: "pro-surface mb-5 flex flex-col gap-3 rounded-2xl p-3", children: [
    A.length > 0 ? /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ n.jsx("p", { className: "text-xs font-semibold text-muted", children: "Scenes order & visibility" }),
      A.map((r, I) => {
        const M = x.hidden.includes(r);
        return /* @__PURE__ */ n.jsxs("div", { className: "flex items-center gap-1.5 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
          /* @__PURE__ */ n.jsx("span", { className: he("min-w-0 flex-1 truncate font-medium", M && "text-muted line-through"), children: q(r) }),
          /* @__PURE__ */ n.jsx(X, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: I === 0, "aria-label": `Move ${q(r)} up`, onPress: () => e.update((K) => ({ ...K, railScenesOrder: Le(Q, K.railScenesOrder, r, -1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ n.jsx(ie, { icon: pt, size: 14 }) }),
          /* @__PURE__ */ n.jsx(X, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: I === A.length - 1, "aria-label": `Move ${q(r)} down`, onPress: () => e.update((K) => ({ ...K, railScenesOrder: Le(Q, K.railScenesOrder, r, 1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ n.jsx(ie, { icon: Ge, size: 14 }) }),
          _ ? /* @__PURE__ */ n.jsx(X, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${q(r)}`, onPress: () => _(r), className: "size-7 min-w-0", children: /* @__PURE__ */ n.jsx(ie, { icon: kt, size: 14 }) }) : null,
          /* @__PURE__ */ n.jsx(X, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": M ? `Show ${q(r)}` : `Hide ${q(r)}`, onPress: () => e.update((K) => M ? ht(K, r) : bt(K, r)), className: "size-7 min-w-0", children: /* @__PURE__ */ n.jsx(ie, { icon: M ? yt : gt, size: 14 }) })
        ] }, r);
      })
    ] }) : null,
    oe.length > 0 ? /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ n.jsx("p", { className: "text-xs font-semibold text-muted", children: "Readings order & visibility" }),
      oe.map((r, I) => {
        const M = x.hidden.includes(r);
        return /* @__PURE__ */ n.jsxs("div", { className: "flex items-center gap-1.5 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
          /* @__PURE__ */ n.jsx("span", { className: he("min-w-0 flex-1 truncate font-medium", M && "text-muted line-through"), children: q(r) }),
          /* @__PURE__ */ n.jsx(X, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: I === 0, "aria-label": `Move ${q(r)} up`, onPress: () => e.update((K) => ({ ...K, railReadingsOrder: Le(ee, K.railReadingsOrder, r, -1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ n.jsx(ie, { icon: pt, size: 14 }) }),
          /* @__PURE__ */ n.jsx(X, { isIconOnly: !0, size: "sm", variant: "ghost", isDisabled: I === oe.length - 1, "aria-label": `Move ${q(r)} down`, onPress: () => e.update((K) => ({ ...K, railReadingsOrder: Le(ee, K.railReadingsOrder, r, 1) })), className: "size-7 min-w-0", children: /* @__PURE__ */ n.jsx(ie, { icon: Ge, size: 14 }) }),
          _ ? /* @__PURE__ */ n.jsx(X, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${q(r)}`, onPress: () => _(r), className: "size-7 min-w-0", children: /* @__PURE__ */ n.jsx(ie, { icon: kt, size: 14 }) }) : null,
          /* @__PURE__ */ n.jsx(X, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": M ? `Show ${q(r)}` : `Hide ${q(r)}`, onPress: () => e.update((K) => M ? ht(K, r) : bt(K, r)), className: "size-7 min-w-0", children: /* @__PURE__ */ n.jsx(ie, { icon: M ? yt : gt, size: 14 }) })
        ] }, r);
      })
    ] }) : null
  ] }) : null, be = /* @__PURE__ */ n.jsxs("div", { className: "@container min-w-0 flex-1", children: [
    f.items.length ? null : /* @__PURE__ */ n.jsx(ys, { room: f.name, href: f.haUrl }),
    f.items.length && !U.length && !e.editing ? /* @__PURE__ */ n.jsxs("p", { className: "px-1 py-6 text-sm text-muted", children: [
      "Only readings here: they're all on the ",
      u ? "top" : "left",
      "."
    ] }) : null,
    e.editing && d ? /* @__PURE__ */ n.jsx("div", { className: "mb-4", children: d }) : null,
    e.editing && (O || C) ? /* @__PURE__ */ n.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-2", children: [
      O ? /* @__PURE__ */ n.jsxs(X, { size: "sm", variant: "secondary", onPress: O, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ n.jsx(ie, { icon: vt, size: 14 }),
        "New section"
      ] }) : null,
      C ? /* @__PURE__ */ n.jsxs(X, { size: "sm", variant: "secondary", onPress: C, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ n.jsx(ie, { icon: vt, size: 14 }),
        "Add / manage entities"
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ n.jsx(gs, { editor: e, name: q }),
    e.editing && l ? /* @__PURE__ */ n.jsx("div", { className: "mb-5", children: l }) : null,
    G,
    t && e.editing ? /* @__PURE__ */ n.jsx(ii, { props: R, editor: e }) : null,
    U.map((r, I) => {
      var _e, ke;
      const M = r.keys.map(S), K = r.id === "lights" && M.some((te) => te.isOn && te.available), ue = $e(x, r.id), fe = ut(x, r.id);
      return /* @__PURE__ */ n.jsxs("section", { "data-section": r.id, "aria-label": ue, className: he("mb-6", u ? "scroll-mt-14" : "scroll-mt-4"), children: [
        /* @__PURE__ */ n.jsx(
          Yt,
          {
            id: r.id,
            title: ue,
            summary: qe(r.id, M),
            editor: e,
            index: I,
            count: U.length,
            isCustom: fe,
            hasVisibilityRules: !!((ke = (_e = x.sectionRules) == null ? void 0 : _e[r.id]) != null && ke.length),
            onEditVisibility: v ? () => v(r.id) : void 0,
            onRename: fe && E ? () => E(r.id) : void 0,
            onDelete: fe ? () => e.update((te) => Hi(te, r.id, f.items)) : void 0,
            action: K ? /* @__PURE__ */ n.jsx(X, { size: "sm", variant: "secondary", onPress: () => hs(R, r.keys), className: "h-8 rounded-full px-3 text-xs", children: "All off" }) : void 0
          }
        ),
        r.keys.length === 0 && e.editing ? /* @__PURE__ */ n.jsx("div", { className: "flex min-h-20 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section — open any tile’s “⋯” menu and choose Move to section." }) : /* @__PURE__ */ n.jsx(
          Oe,
          {
            keys: r.keys,
            sizeOf: (te) => x.sizes[te],
            renderTile: D,
            editing: e.editing ? Ze(e, q, t, {
              items: f.items,
              sections: z,
              currentSection: r.id,
              onEditTile: _,
              hasVisibilityRules: (te) => {
                var Re, Te;
                return !!((Te = (Re = x.cardRules) == null ? void 0 : Re[te]) != null && Te.length);
              },
              onEditVisibility: k
            }) : void 0
          }
        )
      ] }, r.id);
    })
  ] }), m = P ? /* @__PURE__ */ n.jsxs("div", { className: "@container min-w-0 flex-1", children: [
    u ? null : /* @__PURE__ */ n.jsx(rn, { models: w, phone: u, className: "mb-5 px-1" }),
    /* @__PURE__ */ n.jsx(ln, { props: R, editor: e, skip: $ })
  ] }) : be;
  if (u) {
    const r = f.items.length && !g || p ? /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-0.5", children: [
      f.items.length && !g ? /* @__PURE__ */ n.jsx(Ve, { editor: e, device: H, onCustomize: We, compact: !e.editing }) : null,
      p
    ] }) : null;
    return /* @__PURE__ */ n.jsxs("div", { ref: L, className: he(a ? "px-4 pb-6 pt-3" : "pb-6"), children: [
      /* @__PURE__ */ n.jsx(bs, { room: f, rooms: R.rooms, onRoom: R.onRoom, onBack: R.onBack, hidePicker: !0, right: r }),
      /* @__PURE__ */ n.jsxs("header", { className: "mb-3.5 mt-1.5 flex items-center gap-3", children: [
        /* @__PURE__ */ n.jsx("div", { className: "size-[84px] shrink-0", children: J }),
        /* @__PURE__ */ n.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
          /* @__PURE__ */ n.jsx(Ct, { room: f, rooms: R.rooms, onRoom: R.onRoom }),
          /* @__PURE__ */ n.jsx($t, { models: w, className: "text-[13px]" })
        ] })
      ] }),
      e.editing && f.items.length && !g ? /* @__PURE__ */ n.jsx("div", { className: "mb-3", children: /* @__PURE__ */ n.jsx(Ve, { editor: e, device: H, onCustomize: We }) }) : null,
      le.length ? /* @__PURE__ */ n.jsx("div", { className: "-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none]", children: le.map((I) => /* @__PURE__ */ n.jsx("div", { className: "h-[52px] min-w-[144px] max-w-[208px] shrink-0", children: D(I, "xs") }, I)) }) : null,
      W || ce ? /* @__PURE__ */ n.jsxs("div", { className: "sticky top-0 z-10 -mx-4 mb-3 flex items-center gap-2 bg-[var(--background)]/85 px-4 py-2 backdrop-blur-md", children: [
        ce,
        W ? /* @__PURE__ */ n.jsx("div", { className: "min-w-0 flex-1", children: W }) : null
      ] }) : null,
      m
    ] });
  }
  const T = /* @__PURE__ */ n.jsxs("div", { className: "flex items-center gap-1", children: [
    f.items.length && !g ? /* @__PURE__ */ n.jsx(Ve, { editor: e, device: H, onCustomize: We }) : null,
    /* @__PURE__ */ n.jsx(vs, { onBack: R.onBack }),
    /* @__PURE__ */ n.jsx(_s, { room: f, rooms: R.rooms, onRoom: R.onRoom }),
    p
  ] });
  return /* @__PURE__ */ n.jsxs("div", { ref: L, className: he("flex items-start gap-6", a ? "px-6 pb-8 pt-4" : "pb-8"), children: [
    /* @__PURE__ */ n.jsxs("aside", { "aria-label": f.name, className: "sticky top-4 flex max-h-[calc(100vh-2rem)] w-[248px] shrink-0 flex-col gap-4 overflow-y-auto [scrollbar-width:thin] [&>*]:shrink-0", children: [
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx(Ct, { room: f, rooms: R.rooms, onRoom: R.onRoom, titleClassName: "text-[28px] font-semibold" }),
        /* @__PURE__ */ n.jsx($t, { models: w, className: "mt-1.5" })
      ] }),
      J,
      le.length ? /* @__PURE__ */ n.jsx(Et, { title: "Scenes", keys: le, renderTile: D }) : null,
      ye.length ? /* @__PURE__ */ n.jsx(Et, { title: "Readings", keys: ye, renderTile: D }) : null,
      W ? /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("p", { className: "mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-muted", children: "On this page" }),
        W
      ] }) : null
    ] }),
    t ? /* @__PURE__ */ n.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "mb-4 flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ n.jsx("div", { children: ce }),
        T
      ] }),
      m
    ] }) : /* @__PURE__ */ n.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ n.jsx("div", { className: "mb-4 flex justify-end", children: T }),
      be
    ] })
  ] });
}
function Et({ title: t, keys: e, renderTile: i }) {
  return /* @__PURE__ */ n.jsxs("section", { "aria-label": t, children: [
    /* @__PURE__ */ n.jsx("p", { className: "mb-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-muted", children: t }),
    /* @__PURE__ */ n.jsx("ul", { className: "grid grid-cols-1 gap-2", style: { gridAutoRows: "68px" }, children: e.map((s) => /* @__PURE__ */ n.jsx("li", { className: "min-w-0", children: i(s, "xs") }, s)) })
  ] });
}
N.createContext(void 0);
N.createContext(void 0);
const si = [
  {
    label: "Home",
    items: [
      { id: "overview", label: "Overview", icon: Ui },
      { id: "rooms", label: "Rooms", icon: Vi },
      { id: "energy", label: "Energy", icon: Bi },
      { id: "security", label: "Security", icon: Wi }
    ]
  },
  {
    label: "Life",
    items: [
      { id: "media", label: "Media", icon: Rs },
      { id: "mobility", label: "Mobility", icon: Bt },
      { id: "health", label: "Health", icon: As },
      { id: "vacuums", label: "Vacuums", icon: js }
    ]
  },
  {
    label: "System",
    items: [
      { id: "system", label: "System", icon: Is },
      { id: "network", label: "Network", icon: Es },
      { id: "automations", label: "Automations", icon: Gi },
      { id: "integrations", label: "Integrations", icon: Xs }
    ]
  }
], mn = { id: "settings", label: "Settings", icon: Jt };
si.reduce((t, e) => t + e.items.length, 0) + 1;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Global Event & Alert Center Store
 * Manages transient toasts, active persistent alerts, and critical emergency modals.
 */
const ae = Gt((t, e) => ({
  toasts: [],
  alerts: [],
  criticalAlert: null,
  isDrawerOpen: !1,
  addToast: (i) => {
    const s = i.id || `toast_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, a = {
      ...i,
      id: s,
      timestamp: Date.now(),
      durationMs: i.durationMs !== void 0 ? i.durationMs : 5e3
    };
    return t((l) => ({
      // Limit to 5 active toasts on screen at once to avoid clutter
      toasts: [a, ...l.toasts.filter((d) => d.id !== s)].slice(0, 5)
    })), s;
  },
  removeToast: (i) => {
    t((s) => ({
      toasts: s.toasts.filter((a) => a.id !== i)
    }));
  },
  clearAllToasts: () => {
    t({ toasts: [] });
  },
  addAlert: (i) => {
    const s = i.id || `alert_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, a = {
      ...i,
      id: s,
      timestamp: Date.now(),
      isRead: !1,
      isDismissed: !1
    };
    return t((l) => {
      const d = l.alerts.filter((g) => g.id !== s);
      return {
        alerts: [a, ...d]
      };
    }), s;
  },
  dismissAlert: async (i, s) => {
    t((l) => ({
      alerts: l.alerts.filter((d) => d.id !== i)
    })), e().removeToast(i);
    const a = s || (i.startsWith("pn_") ? i.replace("pn_", "") : null);
    if (a)
      try {
        await xe.callService("persistent_notification", "dismiss", {
          notification_id: a
        });
      } catch (l) {
        console.warn(`[AlertStore] Failed to dismiss HA persistent_notification ${a}:`, l);
      }
  },
  clearAllAlerts: async () => {
    const i = e().alerts;
    t({ alerts: [], toasts: [] });
    for (const s of i) {
      const a = s.haNotificationId || (s.id.startsWith("pn_") ? s.id.replace("pn_", "") : null);
      if (a)
        try {
          await xe.callService("persistent_notification", "dismiss", {
            notification_id: a
          });
        } catch {
        }
    }
  },
  markAllAsRead: () => {
    t((i) => ({
      alerts: i.alerts.map((s) => ({ ...s, isRead: !0 }))
    }));
  },
  triggerCriticalAlert: (i) => {
    const s = `crit_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, a = {
      ...i,
      id: s,
      timestamp: Date.now(),
      acknowledged: !1
    };
    t({ criticalAlert: a }), e().addAlert({
      id: s,
      title: i.title,
      message: i.message,
      severity: "critical",
      category: "hazard",
      entityId: i.entityId,
      areaName: i.areaName
    }), e().addToast({
      id: s,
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
    t({ isDrawerOpen: i }), i && e().markAllAsRead();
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
function fn(t) {
  const e = t.entityRegistry || [], i = t.dismissedNotificationIds || [];
  return {
    ...t,
    entityRegistry: e,
    nativeNotifications: t.nativeNotifications || [],
    nativePersistentNotifications: t.nativePersistentNotifications || [],
    nativeRepairs: t.nativeRepairs || [],
    dismissedNotificationIds: i,
    items: [],
    dismissedSet: new Set(i),
    seenIds: /* @__PURE__ */ new Set(),
    registryMap: new Map(e.map((s) => [s.entity_id, s]))
  };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Software, firmware, HACS and Core updater notifications.
 */
function pn(t) {
  var y, o, b, P, x, L;
  const {
    items: e,
    dismissedSet: i,
    seenIds: s,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: g,
    nativeNotifications: p,
    nativePersistentNotifications: _,
    nativeRepairs: C,
    dismissedNotificationIds: O,
    callHAService: E,
    dismissNotification: v,
    updateEntityState: k,
    installUpdate: V,
    skipUpdate: R,
    clearSkippedUpdate: f,
    storeAlerts: H
  } = t, S = /* @__PURE__ */ new Map();
  for (const u of l.update || [])
    S.set(u.entity_id, {
      entity_id: u.entity_id,
      name: u.name || u.entity_id,
      state: u.state,
      attributes: u.attributes || {}
    });
  for (const u of Object.values(d))
    (y = u == null ? void 0 : u.entity_id) != null && y.startsWith("update.") && !S.has(u.entity_id) && S.set(u.entity_id, {
      entity_id: u.entity_id,
      name: ((o = u.attributes) == null ? void 0 : o.friendly_name) || ((b = u.attributes) == null ? void 0 : b.title) || u.entity_id,
      state: u.state,
      attributes: u.attributes || {}
    });
  for (const u of S.values()) {
    const w = d[u.entity_id] || { state: u.state, attributes: u.attributes }, $ = w.attributes || {}, B = w.state === "on" || w.state === "true", Y = !!$.latest_version && $.latest_version !== $.installed_version, re = w.state && w.state !== "off" && w.state !== "unavailable" && w.state !== "unknown" && w.state !== "idle" && !!$.installed_version && w.state !== $.installed_version, U = $.latest_version || (re ? w.state : "1.0.1"), z = !!$.in_progress || w.state === "installing", Q = !!($.skipped_version && ($.skipped_version === U || w.state === "off")), ee = i.has(u.entity_id) || i.has(`skipped_${u.entity_id}`) || $.skipped_version && i.has(`skipped_${u.entity_id}_${$.skipped_version}`);
    if (Q && ee)
      continue;
    if (B || Y || re || z || Q) {
      const oe = $.installed_version || "1.0.0", le = $.title || $.friendly_name || u.name, ye = $.release_summary || "", F = $.release_url, ce = $.release_notes, ne = a.get(u.entity_id);
      let J = ne == null ? void 0 : ne.platform;
      if (!J) {
        const G = u.entity_id.toLowerCase();
        G.includes("home_assistant") || G.includes("core") ? J = "homeassistant" : G.includes("hacs") ? J = "hacs" : G.includes("zigbee2mqtt") ? J = "zigbee2mqtt" : G.includes("esphome") ? J = "esphome" : G.includes("tp_link") || G.includes("tplink") ? J = "tplink" : G.includes("shelly") ? J = "shelly" : G.includes("wled") ? J = "wled" : G.includes("hue") ? J = "hue" : J = $.device_class || u.entity_id.replace(/^update\./, "").split("_")[0];
      }
      const W = $.source || (ne != null && ne.platform ? ne.platform.toUpperCase() : "Home Assistant"), q = $.entity_picture || ((P = $.data) == null ? void 0 : P.image) || $.image;
      s.add(u.entity_id), e.push({
        id: u.entity_id,
        entity_id: u.entity_id,
        category: "update",
        severity: "update",
        title: z ? `Installing: ${le}` : Q ? `Skipped: ${le}` : le,
        message: z ? `Installing update to version ${U}... Please do not reboot your system.` : ye,
        installedVersion: oe,
        latestVersion: U,
        releaseSummary: ye,
        releaseUrl: F,
        releaseNotes: ce,
        domain: J,
        source: W,
        image: q,
        inProgress: z,
        updatePercentage: typeof $.update_percentage == "number" ? $.update_percentage : void 0,
        skippedVersion: $.skipped_version || null,
        autoUpdate: !!$.auto_update,
        createdAt: $.release_date || w.last_updated,
        dismissable: Q,
        onDismiss: Q ? () => {
          v(u.entity_id), v(`skipped_${u.entity_id}`), $.skipped_version && v(`skipped_${u.entity_id}_${$.skipped_version}`);
        } : void 0,
        actions: [
          ...z ? [] : Q ? [
            {
              id: "unskip",
              label: "Unskip Update",
              variant: "secondary",
              onClick: async () => {
                f ? await f(u.entity_id) : (await E("update", "clear_skipped", { entity_id: u.entity_id }, { entity_id: u.entity_id }), k && k(u.entity_id, "on", { skipped_version: null })), pe.getState().restoreNotification(u.entity_id);
              }
            }
          ] : [
            {
              id: "install",
              label: "Install Now",
              variant: "primary",
              onClick: async () => {
                V ? await V(u.entity_id) : (k && k(u.entity_id, "installing", { in_progress: !0, update_percentage: 20 }), await E("update", "install", { backup: !1, entity_id: u.entity_id }, { entity_id: u.entity_id }));
              }
            },
            {
              id: "skip",
              label: "Skip Version",
              variant: "ghost",
              onClick: async () => {
                R ? await R(u.entity_id) : (await E("update", "skip", { entity_id: u.entity_id }, { entity_id: u.entity_id }), k && k(u.entity_id, "off", { skipped_version: U }));
              }
            }
          ],
          ...F ? [
            {
              id: "release_notes",
              label: "Release Notes",
              variant: "ghost",
              onClick: () => {
                Ce(F);
              }
            }
          ] : []
        ]
      });
    }
  }
  const D = d["sensor.hacs"];
  if (D && (Number(D.state) > 0 || Array.isArray((x = D.attributes) == null ? void 0 : x.repositories) && D.attributes.repositories.length > 0)) {
    const u = Array.isArray((L = D.attributes) == null ? void 0 : L.repositories) ? D.attributes.repositories : [];
    for (const w of u) {
      const $ = `hacs_update_${w.name || w.display_name || Math.random().toString(36).substring(7)}`;
      if (s.has($)) continue;
      s.add($);
      const B = w.display_name || w.name || "HACS Integration", Y = w.installed_version || "Installed", re = w.available_version || "Latest", U = w.description || `HACS update available for ${B}`, z = w.release_notes || w.changelog || w.description, Q = w.name && w.name.includes("/") ? `https://github.com/${w.name}/releases` : void 0;
      let ee = w.domain;
      if (!ee && w.name) {
        const A = w.name.split("/");
        ee = A[A.length - 1];
      }
      ee || (ee = "hacs"), e.push({
        id: $,
        entity_id: "sensor.hacs",
        category: "update",
        severity: "update",
        title: `HACS: ${B}`,
        message: U,
        installedVersion: Y,
        latestVersion: re,
        releaseSummary: U,
        releaseNotes: z,
        releaseUrl: Q,
        domain: ee,
        source: "HACS",
        createdAt: D.last_updated,
        dismissable: !1,
        actions: [
          ...w.name && w.name.includes("/") ? [
            {
              id: `hacs_notes_${w.name}`,
              label: "View Repository",
              variant: "ghost",
              onClick: () => {
                Ce(`https://github.com/${w.name}`);
              }
            }
          ] : []
        ]
      });
    }
  }
  const h = d["binary_sensor.updater"];
  if (h && (h.state === "on" || h.state === "true")) {
    const u = "ha_updater_binary_sensor";
    if (!s.has(u)) {
      s.add(u);
      const w = h.attributes || {}, $ = w.newest_version || "Latest", B = w.release_notes;
      e.push({
        id: u,
        entity_id: "binary_sensor.updater",
        category: "update",
        severity: "update",
        title: "Home Assistant Core Update Available",
        message: B || `Home Assistant ${$} is ready to install.`,
        latestVersion: $,
        releaseNotes: typeof B == "string" ? B : void 0,
        releaseUrl: typeof B == "string" && B.startsWith("http") ? B : "https://www.home-assistant.io/latest-blogs/",
        domain: "homeassistant",
        source: "Home Assistant Core",
        createdAt: h.last_updated,
        dismissable: !1,
        actions: [
          ...B ? [
            {
              id: "ha_updater_notes",
              label: "Release Notes",
              variant: "ghost",
              onClick: () => {
                Ce(typeof B == "string" && B.startsWith("http") ? B : "https://www.home-assistant.io/latest-blogs/");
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
function yn(t) {
  var h;
  const {
    items: e,
    dismissedSet: i,
    seenIds: s,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: g,
    nativeNotifications: p,
    nativePersistentNotifications: _,
    nativeRepairs: C,
    dismissedNotificationIds: O,
    callHAService: E,
    dismissNotification: v,
    updateEntityState: k,
    installUpdate: V,
    skipUpdate: R,
    clearSkippedUpdate: f,
    storeAlerts: H
  } = t, S = [...p, ..._];
  for (const y of S) {
    const o = y.notification_id || `ha_notif_${y.title || ""}`;
    if (s.has(o) || i.has(o)) continue;
    s.add(o);
    const b = y.title || "Home Assistant Notification", P = y.message || "Notification received from Home Assistant.", x = y.created_at, L = b.toLowerCase().includes("restart") || P.toLowerCase().includes("restart") || b.toLowerCase().includes("reboot") || P.toLowerCase().includes("reboot"), u = y.domain || (L ? "homeassistant" : void 0), w = y.source || (L ? "Home Assistant" : void 0);
    e.push({
      id: o,
      entity_id: `persistent_notification.${o}`,
      category: L ? "restart" : "persistent_notification",
      severity: L ? "warning" : "info",
      title: b,
      message: P,
      domain: u,
      source: w,
      createdAt: x,
      dismissable: !0,
      actions: [
        ...L ? [
          {
            id: `restart_${o}`,
            label: "Restart Now",
            variant: "primary",
            onClick: async () => {
              await E("homeassistant", "restart", {}).catch(() => {
              }), await E("persistent_notification", "dismiss", { notification_id: y.notification_id }).catch(() => {
              }), v(o);
            }
          }
        ] : [],
        {
          id: "dismiss",
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await E("persistent_notification", "dismiss", { notification_id: y.notification_id }), v(o);
          }
        }
      ],
      onDismiss: async () => {
        await E("persistent_notification", "dismiss", { notification_id: y.notification_id }), v(o);
      }
    });
  }
  const D = Object.values(d).filter(
    (y) => y.entity_id.startsWith("persistent_notification.") && y.state !== "dismissed"
  );
  for (const y of D) {
    const o = y.attributes.notification_id || y.entity_id;
    if (s.has(o) || s.has(y.entity_id) || i.has(o) || i.has(y.entity_id)) continue;
    s.add(o), s.add(y.entity_id);
    const b = y.attributes.title || y.attributes.friendly_name || "Home Assistant Notification", P = y.attributes.message || "System notification received.", x = ((h = y.attributes.data) == null ? void 0 : h.image) || y.attributes.image || y.attributes.entity_picture || y.attributes.image_url, L = y.attributes.created_at || y.last_updated, u = b.toLowerCase().includes("restart") || P.toLowerCase().includes("restart") || b.toLowerCase().includes("reboot") || P.toLowerCase().includes("reboot"), w = y.attributes.domain || (u ? "homeassistant" : void 0), $ = y.attributes.domain || (u ? "Home Assistant" : void 0);
    e.push({
      id: o,
      entity_id: y.entity_id,
      category: u ? "restart" : "persistent_notification",
      severity: u ? "warning" : "info",
      title: b,
      message: P,
      image: x,
      domain: w,
      source: $,
      createdAt: L,
      dismissable: !0,
      actions: [
        ...u ? [
          {
            id: `restart_${o}`,
            label: "Restart Now",
            variant: "primary",
            onClick: async () => {
              await E("homeassistant", "restart", {}).catch(() => {
              }), await E("persistent_notification", "dismiss", { notification_id: o }).catch(() => {
              }), v(o), v(y.entity_id);
            }
          }
        ] : [],
        {
          id: "dismiss",
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await E("persistent_notification", "dismiss", { notification_id: o }), v(o), v(y.entity_id), k && k(y.entity_id, "dismissed");
          }
        }
      ],
      onDismiss: async () => {
        await E("persistent_notification", "dismiss", { notification_id: o }), v(o), v(y.entity_id), k && k(y.entity_id, "dismissed");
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
function gn(t) {
  var D, h, y;
  const {
    items: e,
    dismissedSet: i,
    seenIds: s,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: g,
    nativeNotifications: p,
    nativePersistentNotifications: _,
    nativeRepairs: C,
    dismissedNotificationIds: O,
    callHAService: E,
    dismissNotification: v,
    updateEntityState: k,
    installUpdate: V,
    skipUpdate: R,
    clearSkippedUpdate: f,
    storeAlerts: H
  } = t;
  for (const o of C) {
    const b = o.issue_id || `repair_${o.domain}_${o.translation_key || ""}`;
    if (s.has(b) || i.has(b)) continue;
    s.add(b);
    const P = o.title || (o.translation_key ? o.translation_key.replace(/_/g, " ") : `${o.domain} Repair Issue`), x = o.message || `An issue was detected with integration ${o.domain}. Review the configuration or integration instructions.`, L = o.severity || "warning", u = L === "critical" ? "critical" : L === "error" ? "error" : "warning", w = o.learn_more_url, $ = b.toLowerCase().includes("restart") || b.toLowerCase().includes("reboot") || P.toLowerCase().includes("restart") || x.toLowerCase().includes("restart") || P.toLowerCase().includes("reboot") || x.toLowerCase().includes("reboot"), B = [
      ...$ ? [
        {
          id: `restart_${b}`,
          label: "Restart Now",
          variant: "primary",
          onClick: async () => {
            v(b), await E("homeassistant", "restart", {}).catch(() => {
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
            w && Ce(w), await xe.ignoreRepairIssue(o.domain, o.issue_id).catch(() => {
            }), pe.setState((U) => ({
              nativeRepairs: U.nativeRepairs.filter((z) => z.issue_id !== o.issue_id)
            })), v(b);
          }
        }
      ] : [],
      ...w && !$ ? [
        {
          id: `guide_${b}`,
          label: "Documentation",
          variant: "ghost",
          onClick: () => {
            Ce(w);
          }
        }
      ] : [],
      {
        id: `ignore_${b}`,
        label: "Ignore Issue",
        variant: "ghost",
        onClick: async () => {
          await xe.ignoreRepairIssue(o.domain, o.issue_id).catch(() => {
          }), pe.setState((U) => ({
            nativeRepairs: U.nativeRepairs.filter((z) => z.issue_id !== o.issue_id)
          })), v(b);
        }
      }
    ], Y = o.issue_domain || (o.domain !== "hacs" ? o.domain : void 0) || ((D = o.translation_placeholders) == null ? void 0 : D.domain) || ((h = o.translation_placeholders) == null ? void 0 : h.integration) || o.domain, re = o.domain ? o.domain.toLowerCase() === "hacs" ? "HACS" : o.domain : void 0;
    e.push({
      id: b,
      entity_id: `repair.${o.domain}_${o.issue_id}`,
      category: $ ? "restart" : "repair",
      severity: u,
      title: P,
      message: x,
      issueId: b,
      learnMoreUrl: w,
      isFixable: o.is_fixable !== !1,
      domain: Y,
      source: re,
      createdAt: o.created,
      dismissable: !0,
      actions: B,
      onDismiss: async () => {
        await xe.ignoreRepairIssue(o.domain, o.issue_id).catch(() => {
        }), pe.setState((U) => ({
          nativeRepairs: U.nativeRepairs.filter((z) => z.issue_id !== o.issue_id)
        })), v(b);
      }
    });
  }
  const S = Object.values(d).filter(
    (o) => o.entity_id.startsWith("repair.") && o.state !== "dismissed" && o.state !== "ignored"
  );
  for (const o of S) {
    const b = o.attributes.issue_id || o.entity_id;
    if (s.has(b) || s.has(o.entity_id) || i.has(b) || i.has(o.entity_id)) continue;
    s.add(b), s.add(o.entity_id);
    const P = o.attributes.title || o.attributes.friendly_name || "Home Assistant System Issue", x = o.attributes.message || "A system repair or configuration migration is recommended.", L = o.attributes.severity || "warning", u = L === "critical" ? "critical" : L === "error" ? "error" : "warning", w = o.attributes.learn_more_url, $ = b.toLowerCase().includes("restart") || b.toLowerCase().includes("reboot") || P.toLowerCase().includes("restart") || x.toLowerCase().includes("restart") || P.toLowerCase().includes("reboot") || x.toLowerCase().includes("reboot"), B = [
      ...$ ? [
        {
          id: `restart_${b}`,
          label: "Restart Now",
          variant: "primary",
          onClick: async () => {
            v(b), v(o.entity_id), k && k(o.entity_id, "dismissed"), await E("homeassistant", "restart", {}).catch(() => {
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
            w && Ce(w);
            const z = o.attributes.issue_domain || o.attributes.domain || o.entity_id.replace(/^repair\./, "").split("_")[0];
            await xe.ignoreRepairIssue(z, b).catch(() => {
            }), v(b), v(o.entity_id), k && k(o.entity_id, "dismissed");
          }
        }
      ] : [],
      ...w && !$ ? [
        {
          id: `guide_${b}`,
          label: "Documentation",
          variant: "ghost",
          onClick: () => {
            Ce(w);
          }
        }
      ] : [],
      {
        id: `ignore_${b}`,
        label: "Ignore Issue",
        variant: "ghost",
        onClick: async () => {
          const z = o.attributes.issue_domain || o.attributes.domain || o.entity_id.replace(/^repair\./, "").split("_")[0];
          await xe.ignoreRepairIssue(z, b).catch(() => {
          }), v(b), v(o.entity_id), k && k(o.entity_id, "ignored");
        }
      }
    ], Y = o.attributes.issue_domain || (o.attributes.domain !== "hacs" ? o.attributes.domain : void 0) || o.attributes.domain, re = o.attributes.domain ? o.attributes.domain.toLowerCase() === "hacs" ? "HACS" : o.attributes.domain : void 0, U = o.attributes.entity_picture || ((y = o.attributes.data) == null ? void 0 : y.image);
    e.push({
      id: b,
      entity_id: o.entity_id,
      category: $ ? "restart" : "repair",
      severity: u,
      title: P,
      message: x,
      issueId: b,
      learnMoreUrl: w,
      isFixable: o.attributes.is_fixable !== !1,
      domain: Y,
      source: re,
      image: U,
      createdAt: o.last_updated,
      dismissable: !0,
      actions: B,
      onDismiss: async () => {
        const z = o.attributes.issue_domain || o.attributes.domain || o.entity_id.replace(/^repair\./, "").split("_")[0];
        await xe.ignoreRepairIssue(z, b).catch(() => {
        }), v(b), v(o.entity_id), k && k(o.entity_id, "ignored");
      }
    });
  }
}
function hn(t) {
  const {
    items: e,
    dismissedSet: i,
    seenIds: s,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: g,
    nativeNotifications: p,
    nativePersistentNotifications: _,
    nativeRepairs: C,
    dismissedNotificationIds: O,
    callHAService: E,
    dismissNotification: v,
    updateEntityState: k,
    installUpdate: V,
    skipUpdate: R,
    clearSkippedUpdate: f,
    storeAlerts: H
  } = t;
  for (const S of Object.values(d)) {
    if (!S || !S.entity_id) continue;
    const D = S.entity_id.toLowerCase(), h = S.attributes || {}, y = String(h.device_class || "").toLowerCase(), o = h.friendly_name || S.entity_id, b = o.toLowerCase();
    if (!((D.startsWith("binary_sensor.") || D.startsWith("sensor.")) && (y === "restart" || y === "reboot" || D.includes("restart_required") || D.includes("reboot_required") || b.includes("restart required") || b.includes("reboot required") || !!h.restart_required || !!h.reboot_required)) || !(S.state === "on" || S.state === "problem" || S.state === "restart_required" || S.state === "reboot_required" || S.state === "true") || s.has(S.entity_id) || i.has(S.entity_id)) continue;
    s.add(S.entity_id);
    const L = D.includes("reboot") || b.includes("reboot"), u = a.get(S.entity_id), w = (u == null ? void 0 : u.platform) || (D.includes("hacs") ? "hacs" : "homeassistant");
    e.push({
      id: S.entity_id,
      entity_id: S.entity_id,
      category: "restart",
      severity: "warning",
      title: L ? `Reboot Required: ${o}` : `Restart Required: ${o}`,
      message: h.message || `${o} indicates a system restart is required to apply configuration changes or update packages.`,
      domain: w,
      source: u != null && u.platform ? u.platform.toUpperCase() : "Home Assistant",
      createdAt: S.last_updated,
      dismissable: !0,
      actions: [
        {
          id: `restart_${S.entity_id}`,
          label: L ? "Reboot Now" : "Restart Now",
          variant: "primary",
          onClick: async () => {
            v(S.entity_id), L ? await E("hassio", "host_reboot", {}).catch(async () => {
              await E("homeassistant", "restart", {}).catch(() => {
              });
            }) : await E("homeassistant", "restart", {}).catch(() => {
            }), typeof window < "u" && window.dispatchEvent(new CustomEvent("ha_log_message", {
              detail: {
                type: "info",
                msg: "Home Assistant restart triggered...",
                details: { entity_id: S.entity_id }
              }
            }));
          }
        },
        {
          id: `dismiss_${S.entity_id}`,
          label: "Later",
          variant: "ghost",
          onClick: () => {
            v(S.entity_id);
          }
        }
      ],
      onDismiss: () => {
        v(S.entity_id);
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
function bn(t) {
  var u, w, $, B, Y, re, U, z, Q, ee, A, oe, le, ye, F, ce, ne, J, W, q, G, be, we;
  const {
    items: e,
    dismissedSet: i,
    seenIds: s,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: g,
    nativeNotifications: p,
    nativePersistentNotifications: _,
    nativeRepairs: C,
    dismissedNotificationIds: O,
    callHAService: E,
    dismissNotification: v,
    updateEntityState: k,
    installUpdate: V,
    skipUpdate: R,
    clearSkippedUpdate: f,
    storeAlerts: H
  } = t, S = l.binary_sensor || [], D = S.filter(
    (m) => Ki(m) && (m.state === "on" || m.state === "wet" || m.state === "detected")
  );
  for (const m of D) {
    const T = (u = a.get(m.entity_id)) == null ? void 0 : u.platform;
    e.push({
      id: `alert_leak_${m.entity_id}`,
      entity_id: m.entity_id,
      category: "hazard",
      severity: "critical",
      title: `Water Leak: ${m.name}`,
      message: `Moisture detected in ${((w = m.area) == null ? void 0 : w.name) || "Home"}. Immediate inspection recommended to prevent water damage.`,
      areaName: ($ = m.area) == null ? void 0 : $.name,
      sensorType: "leak",
      domain: T,
      source: ((B = m.area) == null ? void 0 : B.name) || "Water Sensor",
      createdAt: m.attributes.last_triggered,
      dismissable: !1
    });
  }
  const h = S.filter(
    (m) => (m.attributes.device_class === "smoke" || m.attributes.device_class === "gas" || m.attributes.device_class === "carbon_monoxide" || m.entity_id.includes("smoke")) && (m.state === "on" || m.state === "detected" || m.state === "smoke")
  );
  for (const m of h) {
    const T = (Y = a.get(m.entity_id)) == null ? void 0 : Y.platform;
    e.push({
      id: `alert_smoke_${m.entity_id}`,
      entity_id: m.entity_id,
      category: "hazard",
      severity: "critical",
      title: `Smoke/Gas: ${m.name}`,
      message: `Hazardous environment detected in ${((re = m.area) == null ? void 0 : re.name) || "Home"}. Ensure immediate safety and ventilation.`,
      areaName: (U = m.area) == null ? void 0 : U.name,
      sensorType: "smoke",
      domain: T,
      source: ((z = m.area) == null ? void 0 : z.name) || "Smoke Detector",
      createdAt: m.attributes.last_triggered,
      dismissable: !1
    });
  }
  const y = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const [m, T] of a.entries())
    m.startsWith("device_tracker.") && T.device_id && y.add(T.device_id);
  for (const [m, T] of Object.entries(d)) {
    const r = String(((Q = T.attributes) == null ? void 0 : Q.device_class) || "").toLowerCase().trim(), I = String(((ee = T.attributes) == null ? void 0 : ee.unit_of_measurement) || "").toLowerCase().trim();
    if (r === "power" || r === "energy" || r === "apparent_power" || r === "reactive_power" || I === "w" || I === "kw" || I === "mw" || I === "kwh" || I === "wh") {
      const M = a.get(m);
      M != null && M.device_id && o.add(M.device_id);
    }
  }
  const b = Object.values(l).flat(), P = /* @__PURE__ */ new Map();
  for (const m of b) {
    if (typeof m.batteryPct != "number" || m.batteryPct > 15 || m.batteryPct < 0 || !Fi(m) || m.domain === "person" || m.domain === "device_tracker" || m.device_id && (y.has(m.device_id) || o.has(m.device_id))) continue;
    if (m.domain === "sensor") {
      const I = String(((A = m.attributes) == null ? void 0 : A.device_class) || "").toLowerCase().trim(), M = String(((oe = m.attributes) == null ? void 0 : oe.unit_of_measurement) || "").toLowerCase().trim();
      if (I !== "battery" || M !== "%") continue;
    }
    const T = m.device_id || m.entity_id, r = P.get(T);
    if (!r)
      P.set(T, { entity: m, batteryPct: m.batteryPct, allEntities: [m] });
    else {
      r.allEntities.push(m);
      const I = m.domain === "sensor" && (((le = m.attributes) == null ? void 0 : le.device_class) === "battery" || m.entity_id.includes("battery")), M = r.entity.domain === "sensor" && (((ye = r.entity.attributes) == null ? void 0 : ye.device_class) === "battery" || r.entity.entity_id.includes("battery"));
      I && !M && (r.entity = m, r.batteryPct = m.batteryPct);
    }
  }
  const x = Array.from(P.entries()).sort((m, T) => m[1].batteryPct - T[1].batteryPct);
  for (const [m, { entity: T, batteryPct: r, allEntities: I }] of x) {
    const M = `battery_${m}`;
    if (i.has(M) || i.has(`battery_${T.entity_id}`) || T.device_id && i.has(`battery_${T.device_id}`) || I.some((te) => i.has(`battery_${te.entity_id}`))) continue;
    const ue = ((F = T.device) == null ? void 0 : F.name_by_user) || ((ce = T.device) == null ? void 0 : ce.name);
    let fe = T.name;
    const _e = (T.name || "").toLowerCase().trim();
    (_e === "battery" || _e === "battery level" || _e === "level") && ue ? fe = ue : ue && !_e.includes(ue.toLowerCase()) && (fe = `${ue} (${T.name})`);
    const ke = (ne = a.get(T.entity_id)) == null ? void 0 : ne.platform;
    if (e.push({
      id: M,
      entity_id: T.entity_id,
      category: "battery",
      severity: "warning",
      title: `${fe} (${r}%)`,
      message: `${ue || fe} battery is critically low at ${r}%. Please replace or charge soon.`,
      areaName: (J = T.area) == null ? void 0 : J.name,
      batteryLevel: r,
      sensorType: "battery",
      domain: ke,
      source: ((W = T.area) == null ? void 0 : W.name) || "Battery Sensor",
      createdAt: void 0,
      // filled with a stable first-seen time by extractHANotifications
      dismissable: !0,
      onDismiss: () => {
        v(M), v(`battery_${T.entity_id}`), T.device_id && v(`battery_${T.device_id}`);
        for (const te of I)
          v(`battery_${te.entity_id}`);
      }
    }), e.filter((te) => te.category === "battery").length >= 3)
      break;
  }
  const L = S.filter(
    (m) => (m.attributes.device_class === "problem" || m.attributes.device_class === "tamper") && (m.state === "on" || m.state === "problem" || m.state === "tampered")
  );
  for (const m of L) {
    const T = `alert_prob_${m.entity_id}`;
    if (s.has(T) || i.has(T)) continue;
    s.add(T);
    const r = m.attributes.device_class === "tamper" || m.state === "tampered", I = (q = a.get(m.entity_id)) == null ? void 0 : q.platform;
    e.push({
      id: T,
      entity_id: m.entity_id,
      category: r ? "security" : "hazard",
      severity: "warning",
      title: r ? `Tamper Warning: ${m.name}` : `Hardware Fault: ${m.name}`,
      message: r ? `Tamper sensor triggered on ${m.name} in ${((G = m.area) == null ? void 0 : G.name) || "Home"}.` : `Diagnostic problem detected on ${m.name}. Review device state and logs.`,
      areaName: (be = m.area) == null ? void 0 : be.name,
      domain: I,
      source: ((we = m.area) == null ? void 0 : we.name) || "Diagnostic",
      createdAt: m.attributes.last_triggered,
      dismissable: !0,
      onDismiss: () => {
        v(T), v(m.entity_id);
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
const vn = {
  smoke: "smoke",
  gas: "gas",
  carbon_monoxide: "co",
  co: "co",
  moisture: "moisture",
  safety: "safety"
}, _n = /(^|[^a-z])(leak|water_leak|flood|flooding|overflow)([^a-z]|$)/, xn = /(^|[^a-z])(smoke|smoke_detector)([^a-z]|$)/;
function wn(t, e, i = {}, s = "") {
  const a = t.split(".")[0];
  if (a === "alarm_control_panel") return e === "triggered" ? "alarm" : null;
  if (a !== "binary_sensor" || e !== "on") return null;
  const l = String(i.friendly_name ?? s ?? "");
  if (Kt({ entity_id: t, attributes: i, name: l })) return null;
  const d = String(i.device_class ?? "").toLowerCase();
  if (d) return vn[d] ?? null;
  const g = `${t.toLowerCase()} ${l.toLowerCase()}`;
  return _n.test(g) ? "moisture" : xn.test(g) ? "smoke" : null;
}
const Nn = {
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
const Tt = /* @__PURE__ */ new Map(), Pt = /* @__PURE__ */ new Map();
function Sn() {
  if (!(typeof window > "u"))
    try {
      const t = window.AudioContext || window.webkitAudioContext;
      if (!t) return;
      const e = new t();
      [0, 0.2, 0.4].forEach((i) => {
        const s = e.createOscillator(), a = e.createGain();
        s.type = "sawtooth", s.frequency.setValueAtTime(880, e.currentTime + i), a.gain.setValueAtTime(0.15, e.currentTime + i), a.gain.exponentialRampToValueAtTime(1e-3, e.currentTime + i + 0.15), s.connect(a), a.connect(e.destination), s.start(e.currentTime + i), s.stop(e.currentTime + i + 0.18);
      });
    } catch {
    }
}
class Cn {
  constructor() {
    this.isInitialized = !1;
  }
  /**
   * Initializes WebSocket subscriptions and listeners
   */
  initialize() {
    if (this.isInitialized) return;
    this.isInitialized = !0;
    const e = pe.getState().nativeNotifications;
    e && e.length > 0 && this.syncNativePersistentNotifications(e);
  }
  /**
   * Syncs array of persistent notifications from Home Assistant backend,
   * adding new ones and pruning stale ones that were cleared or dismissed on HA.
   */
  syncNativePersistentNotifications(e) {
    if (!Array.isArray(e)) return;
    const i = new Set(e.map((s) => s.notification_id));
    ae.setState((s) => ({
      alerts: s.alerts.filter((a) => {
        if (a.category !== "persistent_notification") return !0;
        const l = a.haNotificationId || (a.id.startsWith("pn_") ? a.id.replace("pn_", "") : null);
        return l ? i.has(l) : !1;
      })
    })), e.forEach((s) => {
      const a = `pn_${s.notification_id}`;
      ae.getState().addAlert({
        id: a,
        title: s.title || "Persistent Notification",
        message: s.message || "",
        severity: "info",
        category: "persistent_notification",
        haNotificationId: s.notification_id
      });
    });
  }
  /**
   * Evaluates state_changed event from HA WebSocket
   */
  evaluateStateChange(e, i, s) {
    var f, H, S, D, h, y, o;
    if (!e || !i) return;
    const a = Tt.get(e), l = (s == null ? void 0 : s.state) || (a == null ? void 0 : a.state), d = i.state;
    if (Tt.set(e, {
      state: d,
      timestamp: Date.now()
    }), l === d || d === "unavailable" || d === "unknown") return;
    const g = !l, p = (f = pe.getState().resolvedEntities) == null ? void 0 : f[e], _ = ((H = p == null ? void 0 : p.area) == null ? void 0 : H.name) || "", C = ((S = i.attributes) == null ? void 0 : S.friendly_name) || (p == null ? void 0 : p.name) || e, O = String(((D = i.attributes) == null ? void 0 : D.device_class) || "").toLowerCase();
    if (e.startsWith("persistent_notification.")) {
      if (d !== "not_notifying") {
        const b = ((h = i.attributes) == null ? void 0 : h.notification_id) || e.replace("persistent_notification.", ""), P = `pn_${b}`, x = ((y = i.attributes) == null ? void 0 : y.title) || "System Notification", L = ((o = i.attributes) == null ? void 0 : o.message) || C;
        ae.getState().addAlert({
          id: P,
          title: x,
          message: L,
          severity: "info",
          category: "persistent_notification",
          haNotificationId: b
        }), ae.getState().addToast({
          id: P,
          title: x,
          message: L,
          severity: "info",
          category: "persistent_notification",
          haNotificationId: b,
          durationMs: 6e3
        });
      }
      return;
    }
    const E = { entity_id: e, attributes: i.attributes || {}, name: C };
    if (Kt(E)) {
      const b = ae.getState().criticalAlert;
      b && b.entityId === e && ae.getState().acknowledgeCriticalAlert();
      return;
    }
    const v = wn(e, d, i.attributes || {}, C);
    if (v) {
      const b = Pt.get(e) || 0;
      if (Date.now() - b < 1e4) return;
      Pt.set(e, Date.now());
      const P = v, x = Nn[v], L = _ ? `${C} has detected a hazard in ${_}!` : `${C} has been triggered!`;
      Sn(), ae.getState().triggerCriticalAlert({
        entityId: e,
        title: x,
        message: L,
        sensorType: P,
        areaName: _
      });
      return;
    }
    if (g) return;
    if (e.startsWith("lock.")) {
      l === "locked" && d === "unlocked" ? ae.getState().addToast({
        title: `${C} Unlocked`,
        message: _ ? `Unlocked in ${_}` : "Door lock opened",
        severity: "warning",
        category: "security",
        iconType: "lock_open",
        entityId: e,
        areaName: _,
        durationMs: 5e3
      }) : l === "unlocked" && d === "locked" && ae.getState().addToast({
        title: `${C} Locked`,
        message: _ ? `Secured in ${_}` : "Door lock engaged",
        severity: "info",
        category: "security",
        iconType: "lock",
        entityId: e,
        areaName: _,
        durationMs: 4e3
      });
      return;
    }
    if (e.startsWith("binary_sensor.") && (O === "door" || O === "garage_door" || O === "window" || O === "opening")) {
      if (l === "off" && d === "on") {
        const b = O === "window" ? "window" : O === "garage_door" ? "garage" : "door";
        ae.getState().addToast({
          title: `${C} Opened`,
          message: _ ? `Located in ${_}` : "Entry contact opened",
          severity: "info",
          category: "security",
          iconType: b,
          entityId: e,
          areaName: _,
          durationMs: 4500
        });
      }
      return;
    }
    if (e.startsWith("cover.") && (O === "garage" || e.includes("garage") || C.toLowerCase().includes("garage"))) {
      l === "closed" && d === "open" && ae.getState().addToast({
        title: `${C} Opened`,
        message: _ ? `Garage door opened in ${_}` : "Cover is fully open",
        severity: "warning",
        category: "security",
        iconType: "garage",
        entityId: e,
        areaName: _,
        durationMs: 5e3
      });
      return;
    }
    const k = e.toLowerCase(), V = C.toLowerCase();
    if (k.includes("washer") || k.includes("dryer") || k.includes("laundry") || k.includes("dishwasher") || V.includes("washer") || V.includes("dryer") || V.includes("laundry") || V.includes("dishwasher")) {
      (l === "on" || l === "running" || l === "active") && (d === "off" || d === "idle" || d === "finished" || d === "ready") && ae.getState().addToast({
        title: `${C} Finished`,
        message: _ ? `Cycle complete in ${_}. Ready to unload.` : "Cycle finished.",
        severity: "info",
        category: "appliance",
        iconType: "appliance",
        entityId: e,
        areaName: _,
        durationMs: 6e3
      });
      return;
    }
  }
  /**
   * Action Dispatcher: Dismisses an alert and invokes HA backend service
   */
  async dismissAlert(e, i) {
    await ae.getState().dismissAlert(e, i);
  }
}
const Ot = new Cn();
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * HA `alert.*` entities and alerts from the in-app alert store.
 */
function $n(t) {
  var D;
  const {
    items: e,
    dismissedSet: i,
    seenIds: s,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: g,
    nativeNotifications: p,
    nativePersistentNotifications: _,
    nativeRepairs: C,
    dismissedNotificationIds: O,
    callHAService: E,
    dismissNotification: v,
    updateEntityState: k,
    installUpdate: V,
    skipUpdate: R,
    clearSkippedUpdate: f,
    storeAlerts: H
  } = t, S = Object.values(d).filter(
    (h) => h.entity_id.startsWith("alert.") && h.state !== "idle" && h.state !== "off"
  );
  for (const h of S) {
    if (s.has(h.entity_id) || i.has(h.entity_id)) continue;
    s.add(h.entity_id);
    const y = h.attributes || {}, o = y.title || y.friendly_name || h.entity_id, b = y.message || "Home Assistant alert is actively triggering.", P = (y.severity || "warning").toLowerCase(), x = P === "critical" ? "critical" : P === "error" ? "error" : "warning", L = (D = a.get(h.entity_id)) == null ? void 0 : D.platform;
    e.push({
      id: h.entity_id,
      entity_id: h.entity_id,
      category: "alert",
      severity: x,
      title: o,
      message: b,
      domain: L,
      source: y.friendly_name || "System Alert",
      createdAt: y.last_triggered || h.last_updated,
      dismissable: !0,
      actions: [
        {
          id: `ack_${h.entity_id}`,
          label: "Acknowledge",
          variant: "primary",
          onClick: async () => {
            await E("alert", "acknowledge", { entity_id: h.entity_id }, { entity_id: h.entity_id }).catch(() => {
            }), v(h.entity_id), k && k(h.entity_id, "off", { acknowledged: !0 });
          }
        },
        {
          id: `dismiss_${h.entity_id}`,
          label: "Dismiss",
          variant: "ghost",
          onClick: () => {
            v(h.entity_id);
          }
        }
      ],
      onDismiss: async () => {
        await E("alert", "acknowledge", { entity_id: h.entity_id }, { entity_id: h.entity_id }).catch(() => {
        }), v(h.entity_id);
      }
    });
  }
}
function kn(t) {
  var D;
  const {
    items: e,
    dismissedSet: i,
    seenIds: s,
    registryMap: a,
    domainGroups: l,
    states: d,
    entityRegistry: g,
    nativeNotifications: p,
    nativePersistentNotifications: _,
    nativeRepairs: C,
    dismissedNotificationIds: O,
    callHAService: E,
    dismissNotification: v,
    updateEntityState: k,
    installUpdate: V,
    skipUpdate: R,
    clearSkippedUpdate: f,
    storeAlerts: H
  } = t, S = H || (typeof ae < "u" ? ae.getState().alerts : []);
  for (const h of S) {
    const y = h.id, o = h.haNotificationId;
    if (s.has(y) || o && s.has(o) || o && s.has(`persistent_notification.${o}`) || i.has(y) || o && i.has(o)) continue;
    s.add(y), o && s.add(o);
    const b = h.severity === "critical" ? "critical" : h.severity === "warning" ? "warning" : "info", P = h.category === "persistent_notification" ? "persistent_notification" : h.category === "hazard" ? "hazard" : h.category === "security" ? "security" : h.category === "appliance" ? "appliance" : h.category === "update" ? "update" : "alert", x = h.entityId ? (D = a.get(h.entityId)) == null ? void 0 : D.platform : void 0;
    e.push({
      id: y,
      entity_id: h.entityId,
      category: P,
      severity: b,
      title: h.title,
      message: h.message,
      image: h.imageUrl,
      domain: x,
      source: h.entityId ? "Device Alert" : "System",
      createdAt: h.createdAt || new Date(h.timestamp).toISOString(),
      timestamp: h.timestamp,
      dismissable: !0,
      actions: [
        {
          id: `dismiss_${y}`,
          label: "Dismiss",
          variant: "secondary",
          onClick: async () => {
            await Ot.dismissAlert(y, h.haNotificationId).catch(() => {
            }), v(y);
          }
        }
      ],
      onDismiss: async () => {
        await Ot.dismissAlert(y, h.haNotificationId).catch(() => {
        }), v(y);
      }
    });
  }
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
function Rn(t) {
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
  return t.sort((s, a) => {
    if (s.severity === "critical" && a.severity !== "critical") return -1;
    if (a.severity === "critical" && s.severity !== "critical") return 1;
    const l = e[s.category] ?? 99, d = e[a.category] ?? 99;
    return l !== d ? l - d : i[a.severity] - i[s.severity];
  });
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Consolidates Home Assistant updates, persistent notifications, repair issues and critical
 * telemetry alerts into one list. Each source lives in its own collector under ./notifications.
 */
const He = /* @__PURE__ */ new Map();
function An(t, e) {
  const i = /* @__PURE__ */ new Set();
  for (const s of t) {
    if (i.add(s.id), s.createdAt) continue;
    let a = He.get(s.id);
    a || (a = new Date(e).toISOString(), He.set(s.id, a)), s.createdAt = a;
  }
  for (const s of He.keys())
    i.has(s) || He.delete(s);
}
function jn(t, e = Date.now()) {
  const i = fn(t);
  return pn(i), yn(i), gn(i), hn(i), bn(i), $n(i), kn(i), An(i.items, e), Rn(i.items);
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
const In = [
  "update.",
  "alert.",
  "persistent_notification.",
  "repair.",
  "binary_sensor."
  // leaks, smoke/gas, problem, tamper, updater, restart flags
];
function Dt(t) {
  if (!t || !t.entity_id) return !1;
  const e = t.entity_id.toLowerCase();
  for (const l of In)
    if (e.startsWith(l)) return !0;
  if (e === "sensor.hacs") return !0;
  const i = t.attributes || {}, s = String(i.friendly_name || "").toLowerCase(), a = String(i.device_class || "").toLowerCase();
  return !!(a === "restart" || a === "reboot" || e.includes("restart") || e.includes("reboot") || s.includes("restart") || s.includes("reboot") || i.restart_required !== void 0 || i.reboot_required !== void 0 || a === "battery" || e.includes("battery") || e.endsWith("_bat") || s.includes("battery") || "battery" in i || "battery_level" in i);
}
function En(t, e) {
  if (t === e) return !1;
  let i = 0;
  for (const a in t) i++;
  let s = 0;
  for (const a in e) {
    s++;
    const l = t[a], d = e[a];
    if (l === d) continue;
    if (!l || Dt(l) || Dt(d)) return !0;
    const g = l.attributes || {}, p = d.attributes || {};
    if (g.device_class !== p.device_class || g.unit_of_measurement !== p.unit_of_measurement) return !0;
  }
  return s !== i;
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
const Tn = /* @__PURE__ */ new Set(["actions", "onDismiss"]);
function Pn(t, e) {
  if (t === e) return !0;
  if (!t || !e || t.length !== e.length) return !1;
  for (let i = 0; i < t.length; i++) {
    const s = t[i], a = e[i];
    if (s.id !== a.id || s.label !== a.label || s.variant !== a.variant || s.icon !== a.icon || s.loading !== a.loading)
      return !1;
  }
  return !0;
}
function On(t, e) {
  if (t === e) return !0;
  const i = t, s = e, a = /* @__PURE__ */ new Set([...Object.keys(i), ...Object.keys(s)]);
  for (const l of a) {
    if (Tn.has(l)) continue;
    const d = i[l], g = s[l];
    if (!(typeof d == "function" && typeof g == "function") && !Object.is(d, g))
      return !1;
  }
  return Pn(t.actions, e.actions);
}
function Dn(t, e) {
  if (t.length === 0) return e;
  const i = /* @__PURE__ */ new Map();
  for (const l of t) i.set(l.id, l);
  let s = t.length === e.length;
  const a = new Array(e.length);
  for (let l = 0; l < e.length; l++) {
    const d = e[l], g = i.get(d.id), p = g && On(g, d) ? g : d;
    a[l] = p, s && p !== t[l] && (s = !1);
  }
  return s ? t : a;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Per-device read state for the notification center. Home Assistant has no read/unread concept
 * for updates, repairs or sensor alerts, so this lives locally (localStorage), keyed by
 * `readKeyOf(item)` from services/notifications/inbox.ts.
 */
const ni = "had.notifications.read.v1", Lt = 500;
function Ln() {
  try {
    if (typeof localStorage > "u") return [];
    const t = localStorage.getItem(ni), e = t ? JSON.parse(t) : [];
    return Array.isArray(e) ? e.filter((i) => typeof i == "string") : [];
  } catch {
    return [];
  }
}
function zn(t) {
  try {
    typeof localStorage < "u" && localStorage.setItem(ni, JSON.stringify(t));
  } catch {
  }
}
function Mn(t, e) {
  const i = new Set(t);
  let s = !1;
  for (const l of e)
    i.has(l) || (i.add(l), s = !0);
  if (!s) return t;
  const a = Array.from(i);
  return a.length > Lt ? a.slice(a.length - Lt) : a;
}
let Ie = Ln();
const Hn = Gt((t) => ({
  readKeys: new Set(Ie),
  markRead: (e) => {
    const i = Mn(Ie, e);
    i !== Ie && (Ie = i, zn(Ie), t({ readKeys: new Set(Ie) }));
  }
}));
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Pure inbox logic for the notification center: tab mapping, timeline grouping, unread state
 * and counts. No React, no stores, so it is cheap to memoize and easy to test.
 */
function Un(t) {
  return t.latestVersion ? `${t.id}@${t.latestVersion}` : t.id;
}
function Vn(t, e) {
  return !e.has(Un(t));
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
const ai = [];
let zt = null, Pe = ai;
function Bn(t, e) {
  if (!t || t.entityRegistry !== e.entityRegistry || t.nativeNotifications !== e.nativeNotifications || t.nativeRepairs !== e.nativeRepairs || t.dismissedNotificationIds !== e.dismissedNotificationIds || t.storeAlerts !== e.storeAlerts)
    return !0;
  const i = t.states !== e.states;
  return !!(i && En(t.states, e.states) || t.domainGroups !== e.domainGroups && (!i || t.domainGroups.binary_sensor !== e.domainGroups.binary_sensor || t.domainGroups.update !== e.domainGroups.update));
}
function Wn(t, e) {
  const i = {
    domainGroups: t.domainGroups,
    states: t.states,
    entityRegistry: t.entityRegistry,
    nativeNotifications: t.nativeNotifications,
    nativeRepairs: t.nativeRepairs,
    dismissedNotificationIds: t.dismissedNotificationIds,
    storeAlerts: e
  }, s = zt;
  if (s && s.domainGroups === i.domainGroups && s.states === i.states && s.entityRegistry === i.entityRegistry && s.nativeNotifications === i.nativeNotifications && s.nativeRepairs === i.nativeRepairs && s.dismissedNotificationIds === i.dismissedNotificationIds && s.storeAlerts === i.storeAlerts || (zt = i, !Bn(s, i))) return Pe;
  const a = jn({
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
    storeAlerts: e
  });
  return Pe = a.length === 0 ? ai : Dn(Pe, a), Pe;
}
function Gn() {
  const t = ae((i) => i.alerts), e = Hn((i) => i.readKeys);
  return pe(
    qi((i) => {
      const s = Wn(i, t);
      let a = 0, l = 0, d = !1, g = !1;
      for (const p of s)
        Vn(p, e) && a++, p.category === "update" && !p.skippedVersion && l++, p.severity === "critical" && (d = !0), (p.severity === "warning" || p.severity === "error") && (g = !0);
      return { total: s.length, unread: a, updates: l, hasCritical: d, hasWarning: g };
    })
  );
}
[...si.flatMap((t) => t.items)];
function Kn({ onPress: t }) {
  const { unread: e } = Gn(), i = e > 0 ? `Notifications, ${e} unread` : "Notifications";
  return /* @__PURE__ */ n.jsxs(_t.Anchor, { children: [
    /* @__PURE__ */ n.jsxs(It, { delay: 0, children: [
      /* @__PURE__ */ n.jsx(X, { isIconOnly: !0, variant: "ghost", "aria-label": i, onPress: t, children: /* @__PURE__ */ n.jsx(ie, { icon: Js, size: 20 }) }),
      /* @__PURE__ */ n.jsx(It.Content, { placement: "bottom", children: "Notifications" })
    ] }),
    e > 0 && /* @__PURE__ */ n.jsx(_t, { color: "danger", size: "sm", placement: "top-right", children: e > 99 ? "99+" : e })
  ] });
}
const oi = (t) => `had.pro.room.view.${t}`;
function Fn(t) {
  try {
    return window.localStorage.getItem(oi(t)) === "now" ? "now" : "all";
  } catch {
    return "all";
  }
}
function qn(t, e, i) {
  const s = N.useCallback(
    () => i === "all" || i === "now" ? i : Fn(t),
    [i, t]
  ), [a, l] = N.useState(s);
  N.useEffect(() => {
    l(s());
  }, [s, e]);
  const d = N.useCallback(
    (g) => {
      try {
        window.localStorage.setItem(oi(t), g);
      } catch {
      }
      l(g);
    },
    [t]
  );
  return [a, d];
}
const Yn = { phone: 430, tablet: 1024, desktop: void 0 }, Jn = /* @__PURE__ */ new Set(["toggle", "activate", "lock", "cover"]);
function ha({ areaId: t, rooms: e, onBack: i, onOpenRoom: s }) {
  var st, nt, at, ot, rt, lt, ct;
  const a = pe((c) => c.resolvedAreas.find((j) => j.area_id === t) ?? null), l = pe((c) => c.resolvedAreas), d = pe((c) => c.resolvedEntities), g = pe((c) => c.resolvedAreas.map((j) => `${j.area_id}\0${j.name}`).join("")), p = pe((c) => c.serverUrl), _ = Ts(), { device: C, detected: O, pinned: E, setPinned: v } = Ns(), [k, V] = N.useState(null), R = k ?? C, f = R === "phone" ? "phone" : "wide", { scope: H, effectivePrefs: S, saveScopedPrefs: D } = Yi(), h = ((st = S.roomDefaultViews) == null ? void 0 : st[t]) ?? null, [y, o] = qn(f, t, h), { config: b, currentUser: P } = Ft(), x = (at = (nt = b.rooms) == null ? void 0 : nt.areaOverrides) == null ? void 0 : at[t], L = e.find((c) => c.areaId === t), u = (x == null ? void 0 : x.backgroundImageUrl) !== void 0 ? x.backgroundImageUrl : (x == null ? void 0 : x.picture) !== void 0 ? x.picture : (L == null ? void 0 : L.picture) ?? (a == null ? void 0 : a.picture) ?? null, w = es(u || null), $ = (x == null ? void 0 : x.extraEntityIds) ?? [], B = N.useMemo(
    () => $.map((c) => d[c]).filter((c) => !!c),
    [$, d]
  ), Y = (ot = b.entities) == null ? void 0 : ot.customizations, re = N.useMemo(() => {
    if (!a) return /* @__PURE__ */ new Set();
    const c = Ue(a, { picture: (j) => ze(j, p) || null });
    return new Set(c.map((j) => j.entityId));
  }, [a, p]), U = N.useMemo(
    () => a ? Ue(a, {
      picture: (c) => ze(c, p) || null,
      extraEntities: B,
      entityCustomizations: Y
    }) : [],
    [a, p, B, Y]
  ), z = N.useMemo(() => new Map(U.map((c) => [c.key, c])), [U]), Q = U.map((c) => `${c.key}:${c.section}:${c.model.name}:${c.size.phone}${c.size.wide}:${c.focus ?? ""}`).join("|"), ee = N.useMemo(() => U.map(({ key: c, section: j, size: Z, focus: ge }) => ({ key: c, section: j, size: Z, focus: ge })), [Q]), A = xs(t, ee, R, on), oe = Cs((c) => c.setEditingPage), [le, ye] = N.useState(null), [F, ce] = N.useState(null), [ne, J] = N.useState(""), [W, q] = N.useState(null), [G, be] = N.useState(null), we = N.useMemo(() => ss(b.preferences), [b.preferences]);
  N.useEffect(() => {
    oe(A.editing ? "room" : null);
  }, [A.editing, oe]), N.useEffect(() => () => oe(null), [oe]), N.useEffect(() => {
    !A.editing && k !== null && V(null);
  }, [A.editing, k]);
  const [m, T] = N.useState({});
  N.useEffect(() => T({}), [t]);
  const r = N.useCallback(
    (c) => {
      const j = z.get(c);
      if (!j) return Zn;
      const Z = { ...j.model, ...m[c] };
      if (Z.kind !== "car") return Z;
      const ge = ns(Z, we[qt(Z.entityId)], (me) => nn(me) ?? null);
      return j.focus ? { ...ge, focus: j.focus } : ge;
    },
    [z, m, we]
  ), I = N.useCallback((c) => z.get(c) ? xt(z.get(c)) : c, [z]), M = N.useCallback(
    (c, j) => T((Z) => {
      var me;
      const ge = { ...Z, [c]: { ...Z[c], ...j } };
      if (((me = z.get(c)) == null ? void 0 : me.model.kind) === "scene" && j.isOn)
        for (const Ae of U) Ae.key !== c && Ae.model.kind === "scene" && (ge[Ae.key] = { ...ge[Ae.key], isOn: !1 });
      return ge;
    }),
    [z, U]
  ), K = N.useMemo(() => {
    const c = new Map(g.split("").map((j) => j.split("\0")).map(([j, Z]) => [(Z ?? "").toLowerCase(), j]));
    return (j) => c.get(j.toLowerCase()) ?? null;
  }, [g]), ue = ds(M, { areaIdOf: K }), fe = N.useCallback(
    (c, j) => {
      var me;
      const Z = z.get(c);
      if (!Z) return;
      if (!!((me = Y == null ? void 0 : Y[Z.entityId]) != null && me.confirmAction) && Jn.has(j.type)) {
        be({ key: c, name: xt(Z), action: j });
        return;
      }
      ue({ key: c, model: r(c), targets: Z.targets }, j);
    },
    [z, Y, r, ue]
  ), _e = N.useCallback((c, j) => /* @__PURE__ */ n.jsx(us, { e: r(c), size: j, act: (Z) => fe(c, Z) }), [r, fe]), ke = N.useCallback(
    async (c) => {
      const j = l.find((me) => me.area_id === c);
      if (!j) return;
      const Z = Ue(j, {
        picture: (me) => ze(me, p) || null,
        entityCustomizations: Y
      }), ge = Ji(
        A.layout,
        Z.map(({ key: me, section: Ae, size: ri, focus: li }) => ({ key: me, section: Ae, size: ri, focus: li })),
        R
      );
      await D(
        {
          roomModes: { [c]: "custom" },
          proAreaLayouts: { version: 1, [c]: { [R]: ge } }
        },
        !0
      );
    },
    [l, p, Y, A.layout, R, D]
  );
  if (!a)
    return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ n.jsx("div", { children: /* @__PURE__ */ n.jsxs(X, { variant: "ghost", size: "sm", onPress: i, className: "gap-1.5", children: [
        /* @__PURE__ */ n.jsx(ie, { icon: Xi, size: 16 }),
        "All rooms"
      ] }) }),
      /* @__PURE__ */ n.jsx("div", { className: "pro-surface rounded-[22px] px-6 py-12 text-center text-sm text-muted", children: "This room is no longer in Home Assistant." })
    ] });
  const te = p ? ze("/", p).replace(/\/$/, "") : "", Re = {
    id: t,
    name: (x == null ? void 0 : x.customName) || (x == null ? void 0 : x.name) || (L == null ? void 0 : L.name) || a.name,
    photo: w ? `url(${JSON.stringify(w)})` : null,
    items: ee,
    haUrl: te ? `${te}/config/areas/area/${encodeURIComponent(t)}` : null
  }, Te = e.filter((c) => c.areaId !== t), tt = le ? ((rt = z.get(le)) == null ? void 0 : rt.entityId) ?? null : null, it = () => {
    const c = ne.trim();
    !c || !F || (F.mode === "create" ? A.update((j) => ts(j, c).layout) : A.update((j) => is(j, F.id, c)), ce(null), J(""));
  };
  return /* @__PURE__ */ n.jsxs("div", { className: he("mx-auto w-full", A.editing && "pb-24"), style: { maxWidth: A.editing ? Yn[R] : void 0 }, children: [
    /* @__PURE__ */ n.jsx(
      un,
      {
        views: !0,
        inset: !1,
        editor: A,
        hideEditBar: A.editing,
        headerEnd: _ ? /* @__PURE__ */ n.jsx(Kn, { onPress: _ }) : void 0,
        view: y,
        onView: o,
        room: Re,
        rooms: e.map((c) => ({ id: c.areaId, name: c.name })),
        onRoom: s,
        onBack: i,
        model: r,
        name: I,
        onEditTile: (c) => {
          const j = z.get(c);
          j && !j.focus && ye(c);
        },
        onOpenEntities: () => Ke("here"),
        onAddSection: () => {
          J(""), ce({ mode: "create" });
        },
        onRenameSection: (c) => {
          J($e(A.layout, c)), ce({ mode: "rename", id: c });
        },
        onEditSectionVisibility: (c) => q({ scope: "section", id: c, label: `${$e(A.layout, c)} section` }),
        onEditTileVisibility: (c) => q({ scope: "card", id: c, label: I(c) }),
        visibilityCtx: {
          entities: d,
          device: R,
          user: P ? { id: P.id, isAdmin: P.isAdmin } : null
        },
        editExtras: /* @__PURE__ */ n.jsx(Xn, { cars: U.filter((c) => c.model.kind === "car" && !c.focus), chosen: we }),
        renderTile: _e,
        actOn: fe,
        device: R
      }
    ),
    A.editing ? /* @__PURE__ */ n.jsx(
      $s,
      {
        pageLabel: Re.name,
        editingDevice: R,
        detectedDevice: O,
        pinnedDevice: E,
        scope: H,
        mode: A.mode,
        isDirty: A.dirty,
        canUndo: A.canUndo,
        canRedo: A.canRedo,
        onUndo: A.undo,
        onRedo: A.redo,
        onCancel: A.cancel,
        onSave: A.save,
        onReset: A.reset,
        onSelectEditingDevice: (c) => V(c),
        onSetPinnedDevice: v,
        onCopyFrom: (c) => A.copyFromDevice(c),
        onAdminTargetChange: (c) => {
          A.cancel();
        },
        onToggleShare: (c) => {
        },
        onForkToPersonal: () => {
          A.cancel();
        },
        onRevertToShared: () => {
          A.cancel();
        },
        onResetToAuto: () => void A.resetToAuto(),
        primaryAction: {
          label: "Room",
          icon: Jt,
          onPress: () => Ke("here")
        },
        extraActions: Te.length > 0 ? /* @__PURE__ */ n.jsxs(Me, { children: [
          /* @__PURE__ */ n.jsxs(X, { size: "sm", variant: "ghost", className: "h-7 gap-1 text-xs", children: [
            /* @__PURE__ */ n.jsx(ie, { icon: Ss, size: 13 }),
            "Copy layout to…"
          ] }),
          /* @__PURE__ */ n.jsx(Me.Popover, { placement: "top start", className: "max-h-[50dvh] min-w-48 overflow-y-auto", children: /* @__PURE__ */ n.jsx(Me.Menu, { "aria-label": "Copy room layout pattern to another room", onAction: (c) => void ke(String(c)), children: Te.map((c) => /* @__PURE__ */ n.jsx(Me.Item, { id: c.areaId, textValue: c.name, children: /* @__PURE__ */ n.jsx(Zi, { children: c.name }) }, c.areaId)) }) })
        ] }) : void 0
      }
    ) : null,
    /* @__PURE__ */ n.jsxs(Ps, { children: [
      /* @__PURE__ */ n.jsx(ws, { editor: A, page: "rooms", name: I, titleOf: (c) => $e(A.layout, c), has: (c) => z.has(c), arrangeLabel: "Arrange this room", noun: "Tiles" }),
      /* @__PURE__ */ n.jsx(ls, { areaId: t, isOpen: !0, onOpenChange: () => {
      } }),
      /* @__PURE__ */ n.jsx(cs, { areaId: t, areaName: Re.name, isOpen: !0, onOpenChange: () => {
      }, autoTileEntityIds: re })
    ] }),
    /* @__PURE__ */ n.jsx(
      Os,
      {
        entityId: tt,
        isOpen: !!tt,
        onOpenChange: (c) => {
          c || ye(null);
        }
      }
    ),
    /* @__PURE__ */ n.jsx(
      ks,
      {
        isOpen: !!W,
        onOpenChange: (c) => !c && q(null),
        page: "rooms",
        targetLabel: (W == null ? void 0 : W.label) ?? "",
        rules: (W == null ? void 0 : W.scope) === "section" ? ((lt = A.layout.sectionRules) == null ? void 0 : lt[W.id]) ?? [] : (W == null ? void 0 : W.scope) === "card" ? ((ct = A.layout.cardRules) == null ? void 0 : ct[W.id]) ?? [] : [],
        onSave: (c) => {
          W && (W.scope === "section" ? A.update((j) => ({ ...j, sectionRules: wt(j.sectionRules, W.id, c) })) : A.update((j) => ({ ...j, cardRules: wt(j.cardRules, W.id, c) })));
        }
      }
    ),
    /* @__PURE__ */ n.jsx(de.Backdrop, { isOpen: !!F, onOpenChange: (c) => !c && ce(null), children: /* @__PURE__ */ n.jsx(de.Container, { size: "sm", children: /* @__PURE__ */ n.jsxs(de.Dialog, { "aria-label": (F == null ? void 0 : F.mode) === "rename" ? "Rename section" : "New section", className: "pro", "data-page": "rooms", children: [
      /* @__PURE__ */ n.jsx(de.CloseTrigger, {}),
      /* @__PURE__ */ n.jsx(de.Header, { children: /* @__PURE__ */ n.jsx(de.Heading, { children: (F == null ? void 0 : F.mode) === "rename" ? "Rename section" : "New section" }) }),
      /* @__PURE__ */ n.jsxs(de.Body, { className: "flex flex-col gap-3 pb-4", children: [
        /* @__PURE__ */ n.jsx(Qi, { "aria-label": "Section title", value: ne, onChange: J, autoFocus: !0, children: /* @__PURE__ */ n.jsx(Nt, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ n.jsx(
          Nt.Input,
          {
            placeholder: "e.g. Desk, Bedside, Entertainment…",
            onKeyDown: (c) => {
              c.key === "Enter" && it();
            }
          }
        ) }) }),
        /* @__PURE__ */ n.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ n.jsx(X, { size: "sm", variant: "ghost", onPress: () => ce(null), children: "Cancel" }),
          /* @__PURE__ */ n.jsx(X, { size: "sm", variant: "primary", isDisabled: !ne.trim(), onPress: it, children: (F == null ? void 0 : F.mode) === "rename" ? "Save name" : "Create" })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ n.jsx(de.Backdrop, { isOpen: !!G, onOpenChange: (c) => !c && be(null), children: /* @__PURE__ */ n.jsx(de.Container, { size: "sm", children: /* @__PURE__ */ n.jsxs(de.Dialog, { "aria-label": "Confirm action", className: "pro", "data-page": "rooms", children: [
      /* @__PURE__ */ n.jsx(de.CloseTrigger, {}),
      /* @__PURE__ */ n.jsx(de.Header, { children: /* @__PURE__ */ n.jsx(de.Heading, { children: "Confirm action" }) }),
      /* @__PURE__ */ n.jsxs(de.Body, { className: "flex flex-col gap-4 pb-4", children: [
        /* @__PURE__ */ n.jsxs("p", { className: "text-sm text-muted", children: [
          "Proceed with action on ",
          /* @__PURE__ */ n.jsx("span", { className: "font-semibold text-foreground", children: G == null ? void 0 : G.name }),
          "?"
        ] }),
        /* @__PURE__ */ n.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ n.jsx(X, { size: "sm", variant: "ghost", onPress: () => be(null), children: "Cancel" }),
          /* @__PURE__ */ n.jsx(
            X,
            {
              size: "sm",
              variant: "primary",
              onPress: () => {
                if (!G) return;
                const c = z.get(G.key);
                c && ue({ key: G.key, model: r(G.key), targets: c.targets }, G.action), be(null);
              },
              children: "Confirm"
            }
          )
        ] })
      ] })
    ] }) }) })
  ] });
}
function Xn({ cars: t, chosen: e }) {
  const { updateConfig: i, uploadVehicleAsset: s } = Ft(), [a, l] = N.useState(null), [d, g] = N.useState({});
  if (!t.length) return null;
  const p = (_, C) => i((O) => ({ ...O, preferences: as(O.preferences, _, C) }));
  return /* @__PURE__ */ n.jsx("section", { "aria-label": "Car pictures", className: "flex flex-col gap-3 rounded-2xl bg-[color-mix(in_srgb,currentColor_4%,transparent)] p-3", children: t.map((_) => {
    const C = qt(_.entityId), O = e[C], E = async (v) => {
      l(C), g((k) => ({ ...k, [C]: "" }));
      try {
        const k = await s(v, `car_${C}`.slice(0, 30));
        await p(C, k);
      } catch {
        g((k) => ({ ...k, [C]: "Could not upload the picture. PNG, JPEG or WebP up to 5 MB; uploading needs an admin." }));
      } finally {
        l(null);
      }
    };
    return /* @__PURE__ */ n.jsx(
      an,
      {
        label: `${_.model.name} picture`,
        source: O === St ? "none" : O ? "upload" : "entity",
        onSource: (v) => void p(C, v === "none" ? St : null),
        onUpload: (v) => void E(v),
        busy: a === C,
        error: d[C]
      },
      _.key
    );
  }) });
}
const Zn = { kind: "switch", entityId: "", name: "", available: !1, isOn: !1 };
export {
  ha as default
};
