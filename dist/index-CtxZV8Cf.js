import { bS as V, r as i, bU as U, bV as k, bW as A, bX as L, bT as X, bY as z, bZ as W, b_ as _, ba as j, b$ as u, c0 as q, b9 as N, c1 as Y, c2 as Z, c3 as G, c4 as J, c5 as K, c6 as Q, j as o, c7 as O, c8 as I, c9 as D, ca as ee } from "./cards-Bp1C300k.js";
import { $ as te } from "./useToggle-l7zrNTr9.js";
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
  let { labelProps: t, inputProps: d, isSelected: c, ...n } = te(s, e, a);
  return {
    labelProps: t,
    inputProps: {
      ...d,
      role: "switch",
      checked: c
    },
    isSelected: c,
    ...n
  };
}
const ie = /* @__PURE__ */ i.createContext(null), g = /* @__PURE__ */ i.createContext(null), B = /* @__PURE__ */ i.createContext(null), de = /* @__PURE__ */ i.forwardRef(function(e, a) {
  let { inputRef: t = null, ...d } = e;
  [e, a] = U(d, a, ie);
  let { validationBehavior: c } = k(A) || {}, n = e.validationBehavior ?? c ?? "native", l = L(i.useMemo(() => X(t, e.inputRef !== void 0 ? e.inputRef : null), [
    t,
    e.inputRef
  ])), r = z(e), b = se({
    ...W(e),
    // ReactNode type doesn't allow function children.
    children: typeof e.children == "function" ? !0 : e.children,
    validationBehavior: n
  }, r, l), { descriptionProps: w, errorMessageProps: R, isSelected: $, isDisabled: h, isReadOnly: p, isInvalid: m, validationDetails: S, validationErrors: P } = b, x = _({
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
  }), f = j(e, {
    global: !0
  });
  return delete f.id, delete f.onClick, /* @__PURE__ */ u.createElement(q.div, {
    ...N(f, x),
    ref: a,
    slot: e.slot || void 0,
    "data-selected": $ || void 0,
    "data-disabled": h || void 0,
    "data-readonly": p || void 0,
    "data-invalid": m || void 0,
    "data-required": e.isRequired || void 0
  }, /* @__PURE__ */ u.createElement(Y, {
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
        Z,
        {
          slots: {
            description: w,
            errorMessage: R
          }
        }
      ],
      [
        G,
        {
          isInvalid: m,
          validationDetails: S,
          validationErrors: P
        }
      ]
    ]
  }, x.children));
}), ce = /* @__PURE__ */ i.forwardRef(function(e, a) {
  let { labelProps: t, inputProps: d, isSelected: c, isDisabled: n, isReadOnly: l, isPressed: r, isInvalid: b, inputRef: w, defaultClassName: R, isRequired: $ } = i.useContext(B), { isFocused: h, isFocusVisible: p, focusProps: m } = J(), S = n || l, P = i.useContext(g), { hoverProps: x, isHovered: f } = K({
    ...e,
    isDisabled: S
  }), E = _({
    ...e,
    defaultClassName: R,
    values: {
      isSelected: c,
      isPressed: r,
      isHovered: f,
      isFocused: h,
      isFocusVisible: p,
      isDisabled: n,
      isReadOnly: l,
      isInvalid: b,
      isRequired: $ || !1,
      state: P
    }
  }), C = j(e, {
    global: !0
  });
  return delete C.id, delete C.onClick, /* @__PURE__ */ u.createElement(q.label, {
    ...N(C, t, x, E),
    ref: a,
    slot: e.slot || void 0,
    "data-selected": c || void 0,
    "data-pressed": r || void 0,
    "data-hovered": f || void 0,
    "data-focused": h || void 0,
    "data-focus-visible": p || void 0,
    "data-disabled": n || void 0,
    "data-readonly": l || void 0,
    "data-invalid": b || void 0,
    "data-required": $ || void 0
  }, /* @__PURE__ */ u.createElement(Q, {
    elementType: "span"
  }, /* @__PURE__ */ u.createElement("input", {
    ...N(d, m),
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
  const d = u.useMemo(() => ae({
    size: a
  }), [a]);
  return /* @__PURE__ */ o.jsx(de, {
    "data-slot": "switch",
    ...t,
    className: O(e, d.base()),
    children: (c) => /* @__PURE__ */ o.jsx(v, {
      value: {
        slots: d,
        state: c
      },
      children: typeof s == "function" ? s(c) : s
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
  return /* @__PURE__ */ o.jsx(ce, {
    "data-slot": "switch-content",
    ...a,
    className: O(e, t == null ? void 0 : t.content()),
    children: (d) => /* @__PURE__ */ o.jsx(ee, {
      value: ne,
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
