import { c5 as V, r as i, c7 as U, c8 as k, c9 as A, ca as L, c6 as z, cb as X, cc as G, cd as j, bn as q, ce as u, cf as O, bm as N, cg as J, ch as K, ci as Q, cj as W, ck as Y, cl as Z, j as o, cm as _, cn as I, co as D, cp as ee } from "./cards-BGWdpmBS.js";
import { $ as te } from "./useToggle-BWMJyZds.js";
const ae = V({
  defaultVariants: {
    size: "md"
  },
  slots: {
    base: "switch",
    content: "switch__content",
    control: "switch__control",
    icon: "switch__icon",
    thumb: "switch__thumb"
  },
  variants: {
    size: {
      lg: {
        base: "switch--lg"
      },
      md: {
        base: "switch--md"
      },
      sm: {
        base: "switch--sm"
      }
    }
  }
});
function se(s, e, a) {
  let { labelProps: t, inputProps: c, isSelected: d, ...n } = te(s, e, a);
  return {
    labelProps: t,
    inputProps: {
      ...c,
      role: "switch",
      checked: d
    },
    isSelected: d,
    ...n
  };
}
const ie = /* @__PURE__ */ i.createContext(null), g = /* @__PURE__ */ i.createContext(null), B = /* @__PURE__ */ i.createContext(null), ce = /* @__PURE__ */ i.forwardRef(function(e, a) {
  let { inputRef: t = null, ...c } = e;
  [e, a] = U(c, a, ie);
  let { validationBehavior: d } = k(A) || {}, n = e.validationBehavior ?? d ?? "native", l = L(i.useMemo(() => z(t, e.inputRef !== void 0 ? e.inputRef : null), [
    t,
    e.inputRef
  ])), r = X(e), $ = se({
    ...G(e),
    // ReactNode type doesn't allow function children.
    children: typeof e.children == "function" ? !0 : e.children,
    validationBehavior: n
  }, r, l), { descriptionProps: w, errorMessageProps: R, isSelected: b, isDisabled: h, isReadOnly: p, isInvalid: m, validationDetails: S, validationErrors: P } = $, x = j({
    ...e,
    defaultClassName: "react-aria-SwitchField",
    values: {
      isSelected: b,
      isDisabled: h,
      isReadOnly: p,
      isInvalid: m,
      isRequired: e.isRequired || !1,
      state: r
    }
  }), f = q(e, {
    global: !0
  });
  return delete f.id, delete f.onClick, /* @__PURE__ */ u.createElement(O.div, {
    ...N(f, x),
    ref: a,
    slot: e.slot || void 0,
    "data-selected": b || void 0,
    "data-disabled": h || void 0,
    "data-readonly": p || void 0,
    "data-invalid": m || void 0,
    "data-required": e.isRequired || void 0
  }, /* @__PURE__ */ u.createElement(J, {
    values: [
      [
        g,
        r
      ],
      [
        B,
        {
          ...$,
          inputRef: l,
          defaultClassName: "react-aria-SwitchButton",
          isRequired: e.isRequired
        }
      ],
      [
        K,
        {
          slots: {
            description: w,
            errorMessage: R
          }
        }
      ],
      [
        Q,
        {
          isInvalid: m,
          validationDetails: S,
          validationErrors: P
        }
      ]
    ]
  }, x.children));
}), de = /* @__PURE__ */ i.forwardRef(function(e, a) {
  let { labelProps: t, inputProps: c, isSelected: d, isDisabled: n, isReadOnly: l, isPressed: r, isInvalid: $, inputRef: w, defaultClassName: R, isRequired: b } = i.useContext(B), { isFocused: h, isFocusVisible: p, focusProps: m } = W(), S = n || l, P = i.useContext(g), { hoverProps: x, isHovered: f } = Y({
    ...e,
    isDisabled: S
  }), E = j({
    ...e,
    defaultClassName: R,
    values: {
      isSelected: d,
      isPressed: r,
      isHovered: f,
      isFocused: h,
      isFocusVisible: p,
      isDisabled: n,
      isReadOnly: l,
      isInvalid: $,
      isRequired: b || !1,
      state: P
    }
  }), C = q(e, {
    global: !0
  });
  return delete C.id, delete C.onClick, /* @__PURE__ */ u.createElement(O.label, {
    ...N(C, t, x, E),
    ref: a,
    slot: e.slot || void 0,
    "data-selected": d || void 0,
    "data-pressed": r || void 0,
    "data-hovered": f || void 0,
    "data-focused": h || void 0,
    "data-focus-visible": p || void 0,
    "data-disabled": n || void 0,
    "data-readonly": l || void 0,
    "data-invalid": $ || void 0,
    "data-required": b || void 0
  }, /* @__PURE__ */ u.createElement(Z, {
    elementType: "span"
  }, /* @__PURE__ */ u.createElement("input", {
    ...N(c, m),
    ref: w
  })), E.children);
}), ne = {
  elementType: "span"
}, v = /* @__PURE__ */ i.createContext({}), y = ({
  children: s,
  className: e,
  size: a,
  ...t
}) => {
  const c = u.useMemo(() => ae({
    size: a
  }), [a]);
  return /* @__PURE__ */ o.jsx(ce, {
    "data-slot": "switch",
    ...t,
    className: _(e, c.base()),
    children: (d) => /* @__PURE__ */ o.jsx(v, {
      value: {
        slots: c,
        state: d
      },
      children: typeof s == "function" ? s(d) : s
    })
  });
};
y.displayName = "HeroUI.Switch";
const H = ({
  children: s,
  className: e,
  ...a
}) => {
  const {
    slots: t
  } = i.use(v);
  return /* @__PURE__ */ o.jsx(de, {
    "data-slot": "switch-content",
    ...a,
    className: _(e, t == null ? void 0 : t.content()),
    children: (c) => /* @__PURE__ */ o.jsx(ee, {
      value: ne,
      children: typeof s == "function" ? s(c) : s
    })
  });
};
H.displayName = "HeroUI.Switch.Content";
const F = ({
  children: s,
  className: e,
  ...a
}) => {
  const {
    slots: t
  } = i.use(v);
  return /* @__PURE__ */ o.jsx(I.span, {
    className: D(t == null ? void 0 : t.control, e),
    "data-slot": "switch-control",
    ...a,
    children: s
  });
};
F.displayName = "HeroUI.Switch.Control";
const M = ({
  children: s,
  className: e,
  ...a
}) => {
  const {
    slots: t
  } = i.use(v);
  return /* @__PURE__ */ o.jsx(I.span, {
    className: D(t == null ? void 0 : t.thumb, e),
    "data-slot": "switch-thumb",
    ...a,
    children: s
  });
};
M.displayName = "HeroUI.Switch.Thumb";
const T = ({
  children: s,
  className: e,
  ...a
}) => {
  const {
    slots: t
  } = i.use(v);
  return /* @__PURE__ */ o.jsx(I.span, {
    className: D(t == null ? void 0 : t.icon, e),
    "data-slot": "switch-icon",
    ...a,
    children: s
  });
};
T.displayName = "HeroUI.Switch.Icon";
const re = Object.assign(y, {
  Root: y,
  Content: H,
  Control: F,
  Thumb: M,
  Icon: T
});
export {
  re as S
};
