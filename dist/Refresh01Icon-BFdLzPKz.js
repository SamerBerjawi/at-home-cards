import { c1 as k, ca as d, j as a, cK as I, cj as r, r as l, ck as u, cL as C, cM as A, cN as N, cO as y } from "./cards-BmBoi7uw.js";
import { u as L } from "./use-css-variable-D2RAaYB4.js";
const b = k({
  defaultVariants: {
    status: "default"
  },
  slots: {
    base: "alert",
    content: "alert__content",
    description: "alert__description",
    indicator: "alert__indicator",
    title: "alert__title"
  },
  variants: {
    status: {
      accent: {
        base: "alert--accent"
      },
      danger: {
        base: "alert--danger"
      },
      default: {
        base: "alert--default"
      },
      success: {
        base: "alert--success"
      },
      warning: {
        base: "alert--warning"
      }
    }
  }
}), v = k({
  defaultVariants: {
    animationType: "shimmer"
  },
  slots: {
    base: "skeleton"
  },
  variants: {
    animationType: {
      none: "skeleton--none",
      pulse: "skeleton--pulse",
      shimmer: "skeleton--shimmer"
    }
  }
}), i = /* @__PURE__ */ l.createContext({}), g = {
  variant: "default"
}, m = ({
  children: n,
  className: s,
  status: t,
  ...e
}) => {
  const o = d.useMemo(() => b({
    status: t
  }), [t]), c = d.useMemo(() => ({
    slots: o,
    status: t
  }), [o, t]);
  return /* @__PURE__ */ a.jsx(i, {
    value: c,
    children: /* @__PURE__ */ a.jsx(I, {
      value: g,
      children: /* @__PURE__ */ a.jsx(r.div, {
        className: o == null ? void 0 : o.base({
          className: s
        }),
        "data-slot": "alert-root",
        ...e,
        children: n
      })
    })
  });
};
m.displayName = "HeroUI.Alert";
const x = ({
  children: n,
  className: s,
  ...t
}) => {
  const {
    slots: e,
    status: o
  } = l.use(i), c = () => {
    switch (o) {
      case "accent":
        return /* @__PURE__ */ a.jsx(C, {
          "data-slot": "alert-default-icon"
        });
      case "success":
        return /* @__PURE__ */ a.jsx(y, {
          "data-slot": "alert-default-icon"
        });
      case "warning":
        return /* @__PURE__ */ a.jsx(N, {
          "data-slot": "alert-default-icon"
        });
      case "danger":
        return /* @__PURE__ */ a.jsx(A, {
          "data-slot": "alert-default-icon"
        });
      default:
        return /* @__PURE__ */ a.jsx(C, {
          "data-slot": "alert-default-icon"
        });
    }
  };
  return /* @__PURE__ */ a.jsx(r.div, {
    className: u(e == null ? void 0 : e.indicator, s),
    "data-slot": "alert-indicator",
    ...t,
    children: n ?? c()
  });
};
x.displayName = "HeroUI.Alert.Indicator";
const h = ({
  children: n,
  className: s,
  ...t
}) => {
  const {
    slots: e
  } = l.use(i);
  return /* @__PURE__ */ a.jsx(r.div, {
    className: u(e == null ? void 0 : e.content, s),
    "data-slot": "alert-content",
    ...t,
    children: n
  });
};
h.displayName = "HeroUI.Alert.Content";
const j = ({
  children: n,
  className: s,
  ...t
}) => {
  const {
    slots: e
  } = l.use(i);
  return /* @__PURE__ */ a.jsx(r.p, {
    className: u(e == null ? void 0 : e.title, s),
    "data-slot": "alert-title",
    ...t,
    children: n
  });
};
j.displayName = "HeroUI.Alert.Title";
const f = ({
  children: n,
  className: s,
  ...t
}) => {
  const {
    slots: e
  } = l.use(i);
  return /* @__PURE__ */ a.jsx(r.span, {
    className: u(e == null ? void 0 : e.description, s),
    "data-slot": "alert-description",
    ...t,
    children: n
  });
};
f.displayName = "HeroUI.Alert.Description";
const _ = Object.assign(m, {
  Root: m,
  Indicator: x,
  Content: h,
  Title: j,
  Description: f
}), p = ({
  animationType: n,
  className: s,
  ...t
}) => {
  const e = L("--skeleton-animation", n), o = d.useMemo(() => v({
    animationType: e
  }), [e]), c = d.useMemo(() => o.base({
    className: s
  }), [s, o]);
  return /* @__PURE__ */ a.jsx(r.div, {
    className: c,
    ...t
  });
};
p.displayName = "HeroUI.Skeleton";
const M = Object.assign(p, {
  Root: p
}), R = [
  ["path", { d: "M10 13.229C10.1416 13.4609 10.3097 13.6804 10.5042 13.8828C11.7117 15.1395 13.5522 15.336 14.9576 14.4722C15.218 14.3121 15.4634 14.1157 15.6872 13.8828L18.9266 10.5114C20.3578 9.02184 20.3578 6.60676 18.9266 5.11718C17.4953 3.6276 15.1748 3.62761 13.7435 5.11718L13.03 5.85978", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10.9703 18.14L10.2565 18.8828C8.82526 20.3724 6.50471 20.3724 5.07345 18.8828C3.64218 17.3932 3.64218 14.9782 5.07345 13.4886L8.31287 10.1172C9.74413 8.62761 12.0647 8.6276 13.4959 10.1172C13.6904 10.3195 13.8584 10.539 14 10.7708", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], U = [
  ["path", { d: "M20.4879 15C19.2524 18.4956 15.9187 21 12 21C7.02943 21 3 16.9706 3 12C3 7.02943 7.02943 3 12 3C15.7292 3 18.9286 5.26806 20.2941 8.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 9H18C19.4142 9 20.1213 9 20.5607 8.56066C21 8.12132 21 7.41421 21 6V3", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
];
export {
  _ as A,
  R as L,
  U as R,
  M as S
};
