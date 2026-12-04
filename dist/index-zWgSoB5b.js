import { cq as V, r as i, dn as U, dp as k, dq as A, cD as z, dr as L, ds as X, dt as G, du as E, bN as j, cr as u, dv as O, bM as N, dw as J, dx as K, dy as Q, dz as W, dA as Y, dB as Z, j as o, dC as _, cs as I, ct as D, dD as ee } from "./cards-D4xllC4t.js";
import { $ as te } from "./useToggle-C3nDQK0U.js";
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
  let { labelProps: t, inputProps: d, isSelected: n, ...c } = te(s, e, a);
  return {
    labelProps: t,
    inputProps: {
      ...d,
      role: "switch",
      checked: n
    },
    isSelected: n,
    ...c
  };
}
const ie = /* @__PURE__ */ i.createContext(null), B = /* @__PURE__ */ i.createContext(null), g = /* @__PURE__ */ i.createContext(null), de = /* @__PURE__ */ i.forwardRef(function(e, a) {
  let { inputRef: t = null, ...d } = e;
  [e, a] = U(d, a, ie);
  let { validationBehavior: n } = k(A) || {}, c = e.validationBehavior ?? n ?? "native", l = z(i.useMemo(() => L(t, e.inputRef !== void 0 ? e.inputRef : null), [
    t,
    e.inputRef
  ])), r = X(e), $ = se({
    ...G(e),
    // ReactNode type doesn't allow function children.
    children: typeof e.children == "function" ? !0 : e.children,
    validationBehavior: c
  }, r, l), { descriptionProps: w, errorMessageProps: R, isSelected: b, isDisabled: h, isReadOnly: p, isInvalid: m, validationDetails: S, validationErrors: P } = $, x = E({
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
  }), f = j(e, {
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
        B,
        r
      ],
      [
        g,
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
}), ne = /* @__PURE__ */ i.forwardRef(function(e, a) {
  let { labelProps: t, inputProps: d, isSelected: n, isDisabled: c, isReadOnly: l, isPressed: r, isInvalid: $, inputRef: w, defaultClassName: R, isRequired: b } = i.useContext(g), { isFocused: h, isFocusVisible: p, focusProps: m } = W(), S = c || l, P = i.useContext(B), { hoverProps: x, isHovered: f } = Y({
    ...e,
    isDisabled: S
  }), q = E({
    ...e,
    defaultClassName: R,
    values: {
      isSelected: n,
      isPressed: r,
      isHovered: f,
      isFocused: h,
      isFocusVisible: p,
      isDisabled: c,
      isReadOnly: l,
      isInvalid: $,
      isRequired: b || !1,
      state: P
    }
  }), C = j(e, {
    global: !0
  });
  return delete C.id, delete C.onClick, /* @__PURE__ */ u.createElement(O.label, {
    ...N(C, t, x, q),
    ref: a,
    slot: e.slot || void 0,
    "data-selected": n || void 0,
    "data-pressed": r || void 0,
    "data-hovered": f || void 0,
    "data-focused": h || void 0,
    "data-focus-visible": p || void 0,
    "data-disabled": c || void 0,
    "data-readonly": l || void 0,
    "data-invalid": $ || void 0,
    "data-required": b || void 0
  }, /* @__PURE__ */ u.createElement(Z, {
    elementType: "span"
  }, /* @__PURE__ */ u.createElement("input", {
    ...N(d, m),
    ref: w
  })), q.children);
}), ce = {
  elementType: "span"
}, v = /* @__PURE__ */ i.createContext({}), y = ({
  children: s,
  className: e,
  size: a,
  ...t
}) => {
  const d = u.useMemo(() => ae({
    size: a
  }), [a]);
  return /* @__PURE__ */ o.jsx(de, {
    "data-slot": "switch",
    ...t,
    className: _(e, d.base()),
    children: (n) => /* @__PURE__ */ o.jsx(v, {
      value: {
        slots: d,
        state: n
      },
      children: typeof s == "function" ? s(n) : s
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
  return /* @__PURE__ */ o.jsx(ne, {
    "data-slot": "switch-content",
    ...a,
    className: _(e, t == null ? void 0 : t.content()),
    children: (d) => /* @__PURE__ */ o.jsx(ee, {
      value: ce,
      children: typeof s == "function" ? s(d) : s
    })
  });
};
H.displayName = "HeroUI.Switch.Content";
const M = ({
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
M.displayName = "HeroUI.Switch.Control";
const F = ({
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
F.displayName = "HeroUI.Switch.Thumb";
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
  Control: M,
  Thumb: F,
  Icon: T
});
export {
  re as S
};
