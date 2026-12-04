import { cq as L, r as d, bM as k, ds as V, bH as A, eC as T, bK as U, dn as W, du as g, bN as O, cr as h, dv as S, dw as G, dx as z, dy as K, dz as X, dA as J, dB as Q, dp as Y, dq as Z, cD as ee, dr as ae, dt as ie, j as l, dC as N, cs as B, ct as E, dD as te } from "./cards-D4xllC4t.js";
import { $ as ne } from "./useToggle-C3nDQK0U.js";
const de = L({
  defaultVariants: {
    variant: "primary"
  },
  slots: {
    base: "checkbox",
    content: "checkbox__content",
    control: "checkbox__control",
    indicator: "checkbox__indicator"
  },
  variants: {
    variant: {
      primary: {
        base: "checkbox--primary"
      },
      secondary: {
        base: "checkbox--secondary"
      }
    }
  }
}), se = /* @__PURE__ */ new WeakMap();
function j(a, e, n) {
  let { labelProps: i, inputProps: t, descriptionProps: o, errorMessageProps: s, isSelected: r, isPressed: c, isDisabled: f, isReadOnly: v, isInvalid: m, validationErrors: b, validationDetails: $ } = ne(a, e, n), { isIndeterminate: x } = a;
  return d.useEffect(() => {
    n.current && (n.current.indeterminate = !!x);
  }), {
    labelProps: k(i, d.useMemo(() => ({
      // Prevent label from being focused when mouse down on it.
      // Note, this does not prevent the input from being focused in the `click` event.
      onMouseDown: (u) => u.preventDefault()
    }), [])),
    inputProps: t,
    descriptionProps: o,
    errorMessageProps: s,
    isSelected: r,
    isPressed: c,
    isDisabled: f,
    isReadOnly: v,
    isInvalid: m,
    validationErrors: b,
    validationDetails: $
  };
}
function oe(a, e, n) {
  const i = V({
    isReadOnly: a.isReadOnly || e.isReadOnly,
    isSelected: e.isSelected(a.value),
    defaultSelected: e.defaultValue.includes(a.value),
    onChange(u) {
      u ? e.addValue(a.value) : e.removeValue(a.value), a.onChange && a.onChange(u);
    }
  });
  let { name: t, form: o, descriptionId: s, errorMessageId: r, validationBehavior: c } = se.get(e);
  c = a.validationBehavior ?? c;
  let { realtimeValidation: f } = A({
    ...a,
    value: i.isSelected,
    // Server validation is handled at the group level.
    name: void 0,
    validationBehavior: "aria"
  }), v = d.useRef(T), m = () => {
    e.setInvalid(a.value, f.isInvalid ? f : v.current);
  };
  d.useEffect(m);
  let b = e.realtimeValidation.isInvalid ? e.realtimeValidation : f, $ = c === "native" ? e.displayValidation : b, x = j({
    ...a,
    isReadOnly: a.isReadOnly || e.isReadOnly,
    isDisabled: a.isDisabled || e.isDisabled,
    name: a.name || t,
    form: a.form || o,
    isRequired: a.isRequired ?? e.isRequired,
    validationBehavior: c,
    [U]: {
      realtimeValidation: b,
      displayValidation: $,
      resetValidation: e.resetValidation,
      commitValidation: e.commitValidation,
      updateValidation(u) {
        v.current = u, m();
      }
    }
  }, i, n);
  return {
    ...x,
    inputProps: {
      ...x.inputProps,
      "aria-describedby": [
        x.inputProps["aria-describedby"],
        e.isInvalid ? r : null,
        s
      ].filter(Boolean).join(" ") || void 0
    }
  };
}
const re = /* @__PURE__ */ d.createContext(null), M = /* @__PURE__ */ d.createContext(null), q = /* @__PURE__ */ d.createContext(null), le = /* @__PURE__ */ d.forwardRef(function(e, n) {
  let { inputRef: i = null, ...t } = e;
  [e, n] = W(t, n, re);
  let o = d.useContext(M), [s, r] = ce(e, i), { descriptionProps: c, errorMessageProps: f, isSelected: v, isDisabled: m, isReadOnly: b, isInvalid: $, validationDetails: x, validationErrors: u } = s, p = g({
    ...e,
    defaultClassName: "react-aria-CheckboxField",
    values: {
      isSelected: v,
      isIndeterminate: e.isIndeterminate || !1,
      isDisabled: m,
      isReadOnly: b,
      isInvalid: $,
      isRequired: e.isRequired || !1
    }
  }), C = O(e, {
    global: !0
  });
  return delete C.id, delete C.onClick, /* @__PURE__ */ h.createElement(S.div, {
    ...k(C, p),
    ref: n,
    slot: e.slot || void 0,
    "data-selected": v || void 0,
    "data-indeterminate": e.isIndeterminate || void 0,
    "data-disabled": m || void 0,
    "data-readonly": b || void 0,
    "data-invalid": $ || void 0,
    "data-required": e.isRequired || void 0
  }, /* @__PURE__ */ h.createElement(G, {
    values: [
      [
        q,
        {
          ...s,
          inputRef: r,
          defaultClassName: "react-aria-CheckboxButton",
          isIndeterminate: e.isIndeterminate,
          isRequired: e.isRequired
        }
      ],
      [
        z,
        {
          slots: {
            description: c,
            errorMessage: f
          }
        }
      ],
      // In a CheckboxGroup, validation is handled at the group level instead of repeated on each checkbox.
      [
        K,
        o ? null : {
          isInvalid: $,
          validationDetails: x,
          validationErrors: u
        }
      ]
    ]
  }, p.children));
});
function ce(a, e) {
  let { validationBehavior: n } = Y(Z) || {}, i = a.validationBehavior ?? n ?? "native", t = d.useContext(M), o = ee(d.useMemo(() => ae(e, a.inputRef !== void 0 ? a.inputRef : null), [
    e,
    a.inputRef
  ])), s = {
    ...ie(a),
    children: typeof a.children == "function" ? !0 : a.children,
    value: a.value,
    validationBehavior: i
  };
  return [
    t ? oe(s, t, o) : j(s, V(a), o),
    o
  ];
}
const ue = /* @__PURE__ */ d.forwardRef(function(e, n) {
  let { labelProps: i, inputProps: t, isSelected: o, isDisabled: s, isReadOnly: r, isPressed: c, isInvalid: f, inputRef: v, defaultClassName: m, isIndeterminate: b, isRequired: $ } = d.useContext(q), { isFocused: x, isFocusVisible: u, focusProps: p } = X(), C = s || r, { hoverProps: w, isHovered: I } = J({
    ...e,
    isDisabled: C
  }), D = g({
    ...e,
    defaultClassName: m,
    values: {
      isSelected: o,
      isIndeterminate: b || !1,
      isPressed: c,
      isHovered: I,
      isFocused: x,
      isFocusVisible: u,
      isDisabled: s,
      isReadOnly: r,
      isInvalid: f,
      isRequired: $ || !1
    }
  }), R = O(e, {
    global: !0
  });
  return delete R.id, delete R.onClick, /* @__PURE__ */ h.createElement(S.label, {
    ...k(R, i, w, D),
    ref: n,
    slot: e.slot || void 0,
    "data-selected": o || void 0,
    "data-indeterminate": b || void 0,
    "data-pressed": c || void 0,
    "data-hovered": I || void 0,
    "data-focused": x || void 0,
    "data-focus-visible": u || void 0,
    "data-disabled": s || void 0,
    "data-readonly": r || void 0,
    "data-invalid": f || void 0,
    "data-required": $ || void 0
  }, /* @__PURE__ */ h.createElement(Q, {
    elementType: "span"
  }, /* @__PURE__ */ h.createElement("input", {
    ...k(t, p),
    ref: v
  })), D.children);
}), fe = /* @__PURE__ */ d.createContext({}), be = {
  elementType: "span"
}, y = /* @__PURE__ */ d.createContext({}), P = ({
  children: a,
  className: e,
  variant: n,
  ...i
}) => {
  const t = d.use(fe), o = n ?? t.variant, s = h.useMemo(() => de({
    variant: o
  }), [o]);
  return /* @__PURE__ */ l.jsx(le, {
    "data-slot": "checkbox",
    ...i,
    className: N(e, s.base()),
    children: (r) => /* @__PURE__ */ l.jsx(y, {
      value: {
        slots: s,
        state: r
      },
      children: typeof a == "function" ? a(r) : a
    })
  });
};
P.displayName = "HeroUI.Checkbox";
const F = ({
  children: a,
  className: e,
  ...n
}) => {
  const {
    slots: i
  } = d.use(y);
  return /* @__PURE__ */ l.jsx(ue, {
    "data-slot": "checkbox-content",
    ...n,
    className: N(e, i == null ? void 0 : i.content()),
    children: (t) => /* @__PURE__ */ l.jsx(te, {
      value: be,
      children: typeof a == "function" ? a(t) : a
    })
  });
};
F.displayName = "HeroUI.Checkbox.Content";
const H = ({
  children: a,
  className: e,
  ...n
}) => {
  const {
    slots: i
  } = d.use(y);
  return /* @__PURE__ */ l.jsx(B.span, {
    className: E(i == null ? void 0 : i.control, e),
    "data-slot": "checkbox-control",
    ...n,
    children: a
  });
};
H.displayName = "HeroUI.Checkbox.Control";
const _ = ({
  children: a,
  className: e,
  ...n
}) => {
  const {
    slots: i,
    state: t
  } = d.use(y), o = t == null ? void 0 : t.isSelected, s = t == null ? void 0 : t.isIndeterminate, r = typeof a == "function" ? a(t ?? {}) : a || /* @__PURE__ */ l.jsxs(l.Fragment, {
    children: [/* @__PURE__ */ l.jsx("svg", {
      "aria-hidden": "true",
      "data-slot": "checkbox-default-indicator--checkmark",
      fill: "none",
      role: "presentation",
      stroke: "currentColor",
      strokeDasharray: 22,
      strokeDashoffset: o ? 44 : 66,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      viewBox: "0 0 17 18",
      children: /* @__PURE__ */ l.jsx("polyline", {
        points: "1 9 7 14 15 4"
      })
    }), s ? /* @__PURE__ */ l.jsx("svg", {
      "aria-hidden": "true",
      "data-slot": "checkbox-default-indicator--indeterminate",
      fill: "none",
      role: "presentation",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeWidth: 3,
      viewBox: "0 0 24 24",
      children: /* @__PURE__ */ l.jsx("line", {
        x1: "21",
        x2: "3",
        y1: "12",
        y2: "12"
      })
    }) : null]
  });
  return /* @__PURE__ */ l.jsx(B.span, {
    "aria-hidden": "true",
    className: E(i == null ? void 0 : i.indicator, e),
    "data-slot": "checkbox-indicator",
    ...n,
    children: r
  });
};
_.displayName = "HeroUI.Checkbox.Indicator";
const ve = Object.assign(P, {
  Root: P,
  Content: F,
  Control: H,
  Indicator: _
});
export {
  ve as C
};
