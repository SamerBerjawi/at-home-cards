import { aw as de, ax as le, r as d, ay as re, az as ne, aA as oe, aB as _, aC as ce, aD as fe, aE as R, aF as g, aG as ue, aH as be, aI as $e, aJ as pe, aK as ve, aL as he, aM as xe, aN as me, aO as Se, aP as V, aQ as C, aR as M, aS as Pe, aT as ye, aU as we, aV as Re, aW as Ce, aX as Ie, j as m, aY as F, aZ as T, a_ as E, a$ as Ne } from "./cards-tW7PyNh6.js";
const De = de({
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
function ge(t = !0) {
  let [e, i] = d.useState(t), a = d.useRef(!1), l = d.useCallback((r) => {
    a.current = !0, i(!!r);
  }, []);
  return re(() => {
    a.current || i(!1);
  }, []), [
    l,
    e
  ];
}
function H(t = !0) {
  let e = le(), [i, a] = ge(t);
  return {
    id: a ? e : void 0,
    ref: i
  };
}
function Te(t, e, i) {
  let { isDisabled: a = !1, isReadOnly: l = !1, value: r, name: f, form: $, children: h, isRequired: p, validationBehavior: S = "aria", "aria-label": N, "aria-labelledby": P, "aria-describedby": x, onPressStart: o, onPressEnd: c, onPressChange: n, onPress: v, onPressUp: u, onClick: b } = t, y = ne({
    ...t,
    value: e.isSelected
  }), { isInvalid: w, validationErrors: J, validationDetails: K } = y.displayValidation;
  oe(t, y, i);
  let Q = (s) => {
    s.stopPropagation(), e.setSelected(be(s).checked);
  }, { pressProps: W, isPressed: Y } = _({
    onPressStart: o,
    onPressEnd: c,
    onPressChange: n,
    onPress: v,
    onPressUp: u,
    onClick: b,
    isDisabled: a
  }), [Z, k] = d.useState(!1), { pressProps: ee } = _({
    onPressStart(s) {
      if (s.pointerType === "keyboard" || s.pointerType === "virtual") {
        s.continuePropagation();
        return;
      }
      o == null || o(s), n == null || n(!0), k(!0);
    },
    onPressEnd(s) {
      if (s.pointerType === "keyboard" || s.pointerType === "virtual") {
        s.continuePropagation();
        return;
      }
      c == null || c(s), n == null || n(!1), k(!1);
    },
    onPressUp(s) {
      if (s.pointerType === "keyboard" || s.pointerType === "virtual") {
        s.continuePropagation();
        return;
      }
      u == null || u(s);
    },
    onClick: b,
    onPress(s) {
      var B;
      if (s.pointerType === "keyboard" || s.pointerType === "virtual") {
        s.continuePropagation();
        return;
      }
      v == null || v(s), e.toggle(), (B = i.current) == null || B.focus();
      let { [ce]: j } = t, { commitValidation: se } = j || y;
      se();
    },
    isDisabled: a || l
  }), { focusableProps: ae } = fe(t, i), te = R(W, ae), ie = g(t, {
    labelable: !0
  });
  ue(i, e.defaultSelected, e.setSelected);
  let q = H(), O = H();
  return {
    labelProps: R(ee, {
      onClick: (s) => s.preventDefault()
    }),
    inputProps: R(ie, {
      checked: e.isSelected,
      "aria-required": p && S === "aria" || void 0,
      required: p && S === "native",
      "aria-invalid": w || t.validationState === "invalid" || void 0,
      "aria-errormessage": t["aria-errormessage"],
      "aria-controls": t["aria-controls"],
      "aria-readonly": l || void 0,
      "aria-describedby": [
        q.id,
        O.id,
        x
      ].filter(Boolean).join(" ") || void 0,
      onChange: Q,
      disabled: a,
      ...r == null ? {} : {
        value: r
      },
      name: f,
      form: $,
      type: "checkbox",
      ...te
    }),
    descriptionProps: q,
    errorMessageProps: O,
    isSelected: e.isSelected,
    isPressed: Y || Z,
    isDisabled: a,
    isReadOnly: l,
    isInvalid: w || t.validationState === "invalid",
    validationErrors: J,
    validationDetails: K
  };
}
function Ee(t, e, i) {
  let { labelProps: a, inputProps: l, isSelected: r, ...f } = Te(t, e, i);
  return {
    labelProps: a,
    inputProps: {
      ...l,
      role: "switch",
      checked: r
    },
    isSelected: r,
    ...f
  };
}
const ke = /* @__PURE__ */ d.createContext(null), L = /* @__PURE__ */ d.createContext(null), U = /* @__PURE__ */ d.createContext(null), qe = /* @__PURE__ */ d.forwardRef(function(e, i) {
  let { inputRef: a = null, ...l } = e;
  [e, i] = $e(l, i, ke);
  let { validationBehavior: r } = pe(ve) || {}, f = e.validationBehavior ?? r ?? "native", $ = he(d.useMemo(() => xe(a, e.inputRef !== void 0 ? e.inputRef : null), [
    a,
    e.inputRef
  ])), h = me(e), p = Ee({
    ...Se(e),
    // ReactNode type doesn't allow function children.
    children: typeof e.children == "function" ? !0 : e.children,
    validationBehavior: f
  }, h, $), { descriptionProps: S, errorMessageProps: N, isSelected: P, isDisabled: x, isReadOnly: o, isInvalid: c, validationDetails: n, validationErrors: v } = p, u = V({
    ...e,
    defaultClassName: "react-aria-SwitchField",
    values: {
      isSelected: P,
      isDisabled: x,
      isReadOnly: o,
      isInvalid: c,
      isRequired: e.isRequired || !1,
      state: h
    }
  }), b = g(e, {
    global: !0
  });
  return delete b.id, delete b.onClick, /* @__PURE__ */ C.createElement(M.div, {
    ...R(b, u),
    ref: i,
    slot: e.slot || void 0,
    "data-selected": P || void 0,
    "data-disabled": x || void 0,
    "data-readonly": o || void 0,
    "data-invalid": c || void 0,
    "data-required": e.isRequired || void 0
  }, /* @__PURE__ */ C.createElement(Pe, {
    values: [
      [
        L,
        h
      ],
      [
        U,
        {
          ...p,
          inputRef: $,
          defaultClassName: "react-aria-SwitchButton",
          isRequired: e.isRequired
        }
      ],
      [
        ye,
        {
          slots: {
            description: S,
            errorMessage: N
          }
        }
      ],
      [
        we,
        {
          isInvalid: c,
          validationDetails: n,
          validationErrors: v
        }
      ]
    ]
  }, u.children));
}), Oe = /* @__PURE__ */ d.forwardRef(function(e, i) {
  let { labelProps: a, inputProps: l, isSelected: r, isDisabled: f, isReadOnly: $, isPressed: h, isInvalid: p, inputRef: S, defaultClassName: N, isRequired: P } = d.useContext(U), { isFocused: x, isFocusVisible: o, focusProps: c } = Re(), n = f || $, v = d.useContext(L), { hoverProps: u, isHovered: b } = Ce({
    ...e,
    isDisabled: n
  }), y = V({
    ...e,
    defaultClassName: N,
    values: {
      isSelected: r,
      isPressed: h,
      isHovered: b,
      isFocused: x,
      isFocusVisible: o,
      isDisabled: f,
      isReadOnly: $,
      isInvalid: p,
      isRequired: P || !1,
      state: v
    }
  }), w = g(e, {
    global: !0
  });
  return delete w.id, delete w.onClick, /* @__PURE__ */ C.createElement(M.label, {
    ...R(w, a, u, y),
    ref: i,
    slot: e.slot || void 0,
    "data-selected": r || void 0,
    "data-pressed": h || void 0,
    "data-hovered": b || void 0,
    "data-focused": x || void 0,
    "data-focus-visible": o || void 0,
    "data-disabled": f || void 0,
    "data-readonly": $ || void 0,
    "data-invalid": p || void 0,
    "data-required": P || void 0
  }, /* @__PURE__ */ C.createElement(Ie, {
    elementType: "span"
  }, /* @__PURE__ */ C.createElement("input", {
    ...R(l, c),
    ref: S
  })), y.children);
}), je = {
  elementType: "span"
}, I = /* @__PURE__ */ d.createContext({}), D = ({
  children: t,
  className: e,
  size: i,
  ...a
}) => {
  const l = C.useMemo(() => De({
    size: i
  }), [i]);
  return /* @__PURE__ */ m.jsx(qe, {
    "data-slot": "switch",
    ...a,
    className: F(e, l.base()),
    children: (r) => /* @__PURE__ */ m.jsx(I, {
      value: {
        slots: l,
        state: r
      },
      children: typeof t == "function" ? t(r) : t
    })
  });
};
D.displayName = "HeroUI.Switch";
const A = ({
  children: t,
  className: e,
  ...i
}) => {
  const {
    slots: a
  } = d.use(I);
  return /* @__PURE__ */ m.jsx(Oe, {
    "data-slot": "switch-content",
    ...i,
    className: F(e, a == null ? void 0 : a.content()),
    children: (l) => /* @__PURE__ */ m.jsx(Ne, {
      value: je,
      children: typeof t == "function" ? t(l) : t
    })
  });
};
A.displayName = "HeroUI.Switch.Content";
const z = ({
  children: t,
  className: e,
  ...i
}) => {
  const {
    slots: a
  } = d.use(I);
  return /* @__PURE__ */ m.jsx(T.span, {
    className: E(a == null ? void 0 : a.control, e),
    "data-slot": "switch-control",
    ...i,
    children: t
  });
};
z.displayName = "HeroUI.Switch.Control";
const X = ({
  children: t,
  className: e,
  ...i
}) => {
  const {
    slots: a
  } = d.use(I);
  return /* @__PURE__ */ m.jsx(T.span, {
    className: E(a == null ? void 0 : a.thumb, e),
    "data-slot": "switch-thumb",
    ...i,
    children: t
  });
};
X.displayName = "HeroUI.Switch.Thumb";
const G = ({
  children: t,
  className: e,
  ...i
}) => {
  const {
    slots: a
  } = d.use(I);
  return /* @__PURE__ */ m.jsx(T.span, {
    className: E(a == null ? void 0 : a.icon, e),
    "data-slot": "switch-icon",
    ...i,
    children: t
  });
};
G.displayName = "HeroUI.Switch.Icon";
const _e = Object.assign(D, {
  Root: D,
  Content: A,
  Control: z,
  Thumb: X,
  Icon: G
});
export {
  _e as S
};
