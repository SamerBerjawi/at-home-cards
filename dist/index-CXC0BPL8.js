import { bN as V, r as i, bP as U, bQ as k, bR as A, bS as L, bO as X, bT as z, bU as Q, bV as O, b5 as _, bW as u, bX as j, b4 as N, bY as W, bZ as Y, b_ as Z, b$ as G, c0 as J, c1 as K, j as o, c2 as q, c3 as I, c4 as D, c5 as ee } from "./cards-uD8TN-5a.js";
import { $ as te } from "./useToggle-B_FKHGkk.js";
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
const ie = /* @__PURE__ */ i.createContext(null), g = /* @__PURE__ */ i.createContext(null), B = /* @__PURE__ */ i.createContext(null), de = /* @__PURE__ */ i.forwardRef(function(e, a) {
  let { inputRef: t = null, ...d } = e;
  [e, a] = U(d, a, ie);
  let { validationBehavior: n } = k(A) || {}, c = e.validationBehavior ?? n ?? "native", l = L(i.useMemo(() => X(t, e.inputRef !== void 0 ? e.inputRef : null), [
    t,
    e.inputRef
  ])), r = z(e), b = se({
    ...Q(e),
    // ReactNode type doesn't allow function children.
    children: typeof e.children == "function" ? !0 : e.children,
    validationBehavior: c
  }, r, l), { descriptionProps: w, errorMessageProps: R, isSelected: $, isDisabled: h, isReadOnly: p, isInvalid: m, validationDetails: S, validationErrors: P } = b, x = O({
    ...e,
    defaultClassName: "react-aria-SwitchField",
    values: {
      isSelected: $,
      isDisabled: h,
      isReadOnly: p,
      isInvalid: m,
      isRequired: e.isRequired || !1,
      state: r
    }
  }), f = _(e, {
    global: !0
  });
  return delete f.id, delete f.onClick, /* @__PURE__ */ u.createElement(j.div, {
    ...N(f, x),
    ref: a,
    slot: e.slot || void 0,
    "data-selected": $ || void 0,
    "data-disabled": h || void 0,
    "data-readonly": p || void 0,
    "data-invalid": m || void 0,
    "data-required": e.isRequired || void 0
  }, /* @__PURE__ */ u.createElement(W, {
    values: [
      [
        g,
        r
      ],
      [
        B,
        {
          ...b,
          inputRef: l,
          defaultClassName: "react-aria-SwitchButton",
          isRequired: e.isRequired
        }
      ],
      [
        Y,
        {
          slots: {
            description: w,
            errorMessage: R
          }
        }
      ],
      [
        Z,
        {
          isInvalid: m,
          validationDetails: S,
          validationErrors: P
        }
      ]
    ]
  }, x.children));
}), ne = /* @__PURE__ */ i.forwardRef(function(e, a) {
  let { labelProps: t, inputProps: d, isSelected: n, isDisabled: c, isReadOnly: l, isPressed: r, isInvalid: b, inputRef: w, defaultClassName: R, isRequired: $ } = i.useContext(B), { isFocused: h, isFocusVisible: p, focusProps: m } = G(), S = c || l, P = i.useContext(g), { hoverProps: x, isHovered: f } = J({
    ...e,
    isDisabled: S
  }), E = O({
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
      isInvalid: b,
      isRequired: $ || !1,
      state: P
    }
  }), C = _(e, {
    global: !0
  });
  return delete C.id, delete C.onClick, /* @__PURE__ */ u.createElement(j.label, {
    ...N(C, t, x, E),
    ref: a,
    slot: e.slot || void 0,
    "data-selected": n || void 0,
    "data-pressed": r || void 0,
    "data-hovered": f || void 0,
    "data-focused": h || void 0,
    "data-focus-visible": p || void 0,
    "data-disabled": c || void 0,
    "data-readonly": l || void 0,
    "data-invalid": b || void 0,
    "data-required": $ || void 0
  }, /* @__PURE__ */ u.createElement(K, {
    elementType: "span"
  }, /* @__PURE__ */ u.createElement("input", {
    ...N(d, m),
    ref: w
  })), E.children);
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
    className: q(e, d.base()),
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
    className: q(e, t == null ? void 0 : t.content()),
    children: (d) => /* @__PURE__ */ o.jsx(ee, {
      value: ce,
      children: typeof s == "function" ? s(d) : s
    })
  });
};
H.displayName = "HeroUI.Switch.Content";
const T = ({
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
T.displayName = "HeroUI.Switch.Control";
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
const M = ({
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
M.displayName = "HeroUI.Switch.Icon";
const re = Object.assign(y, {
  Root: y,
  Content: H,
  Control: T,
  Thumb: F,
  Icon: M
});
export {
  re as S
};
