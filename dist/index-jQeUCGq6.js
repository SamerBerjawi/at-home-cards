import { bF as de, bZ as ce, r as d, b_ as le, b$ as re, c0 as ne, c1 as B, c2 as oe, c3 as fe, c4 as R, c5 as D, c6 as ue, c7 as be, c8 as $e, c9 as pe, ca as ve, cb as he, bG as xe, cc as me, cd as Se, ce as V, cf as C, cg as F, ch as Pe, ci as ye, cj as we, ck as Re, cl as Ce, cm as Ie, j as m, cn as M, co as T, cp as k, cq as Ne } from "./cards-aXw9WrXM.js";
const ge = de({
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
function De(t = !0) {
  let [e, i] = d.useState(t), a = d.useRef(!1), c = d.useCallback((l) => {
    a.current = !0, i(!!l);
  }, []);
  return le(() => {
    a.current || i(!1);
  }, []), [
    c,
    e
  ];
}
function H(t = !0) {
  let e = ce(), [i, a] = De(t);
  return {
    id: a ? e : void 0,
    ref: i
  };
}
function Te(t, e, i) {
  let { isDisabled: a = !1, isReadOnly: c = !1, value: l, name: f, form: $, children: h, isRequired: p, validationBehavior: S = "aria", "aria-label": N, "aria-labelledby": P, "aria-describedby": x, onPressStart: n, onPressEnd: o, onPressChange: r, onPress: v, onPressUp: u, onClick: b } = t, y = re({
    ...t,
    value: e.isSelected
  }), { isInvalid: w, validationErrors: Z, validationDetails: J } = y.displayValidation;
  ne(t, y, i);
  let K = (s) => {
    s.stopPropagation(), e.setSelected(be(s).checked);
  }, { pressProps: Q, isPressed: W } = B({
    onPressStart: n,
    onPressEnd: o,
    onPressChange: r,
    onPress: v,
    onPressUp: u,
    onClick: b,
    isDisabled: a
  }), [Y, q] = d.useState(!1), { pressProps: ee } = B({
    onPressStart(s) {
      if (s.pointerType === "keyboard" || s.pointerType === "virtual") {
        s.continuePropagation();
        return;
      }
      n == null || n(s), r == null || r(!0), q(!0);
    },
    onPressEnd(s) {
      if (s.pointerType === "keyboard" || s.pointerType === "virtual") {
        s.continuePropagation();
        return;
      }
      o == null || o(s), r == null || r(!1), q(!1);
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
      var _;
      if (s.pointerType === "keyboard" || s.pointerType === "virtual") {
        s.continuePropagation();
        return;
      }
      v == null || v(s), e.toggle(), (_ = i.current) == null || _.focus();
      let { [oe]: O } = t, { commitValidation: se } = O || y;
      se();
    },
    isDisabled: a || c
  }), { focusableProps: ae } = fe(t, i), te = R(Q, ae), ie = D(t, {
    labelable: !0
  });
  ue(i, e.defaultSelected, e.setSelected);
  let E = H(), j = H();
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
      "aria-readonly": c || void 0,
      "aria-describedby": [
        E.id,
        j.id,
        x
      ].filter(Boolean).join(" ") || void 0,
      onChange: K,
      disabled: a,
      ...l == null ? {} : {
        value: l
      },
      name: f,
      form: $,
      type: "checkbox",
      ...te
    }),
    descriptionProps: E,
    errorMessageProps: j,
    isSelected: e.isSelected,
    isPressed: W || Y,
    isDisabled: a,
    isReadOnly: c,
    isInvalid: w || t.validationState === "invalid",
    validationErrors: Z,
    validationDetails: J
  };
}
function ke(t, e, i) {
  let { labelProps: a, inputProps: c, isSelected: l, ...f } = Te(t, e, i);
  return {
    labelProps: a,
    inputProps: {
      ...c,
      role: "switch",
      checked: l
    },
    isSelected: l,
    ...f
  };
}
const qe = /* @__PURE__ */ d.createContext(null), L = /* @__PURE__ */ d.createContext(null), U = /* @__PURE__ */ d.createContext(null), Ee = /* @__PURE__ */ d.forwardRef(function(e, i) {
  let { inputRef: a = null, ...c } = e;
  [e, i] = $e(c, i, qe);
  let { validationBehavior: l } = pe(ve) || {}, f = e.validationBehavior ?? l ?? "native", $ = he(d.useMemo(() => xe(a, e.inputRef !== void 0 ? e.inputRef : null), [
    a,
    e.inputRef
  ])), h = me(e), p = ke({
    ...Se(e),
    // ReactNode type doesn't allow function children.
    children: typeof e.children == "function" ? !0 : e.children,
    validationBehavior: f
  }, h, $), { descriptionProps: S, errorMessageProps: N, isSelected: P, isDisabled: x, isReadOnly: n, isInvalid: o, validationDetails: r, validationErrors: v } = p, u = V({
    ...e,
    defaultClassName: "react-aria-SwitchField",
    values: {
      isSelected: P,
      isDisabled: x,
      isReadOnly: n,
      isInvalid: o,
      isRequired: e.isRequired || !1,
      state: h
    }
  }), b = D(e, {
    global: !0
  });
  return delete b.id, delete b.onClick, /* @__PURE__ */ C.createElement(F.div, {
    ...R(b, u),
    ref: i,
    slot: e.slot || void 0,
    "data-selected": P || void 0,
    "data-disabled": x || void 0,
    "data-readonly": n || void 0,
    "data-invalid": o || void 0,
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
          isInvalid: o,
          validationDetails: r,
          validationErrors: v
        }
      ]
    ]
  }, u.children));
}), je = /* @__PURE__ */ d.forwardRef(function(e, i) {
  let { labelProps: a, inputProps: c, isSelected: l, isDisabled: f, isReadOnly: $, isPressed: h, isInvalid: p, inputRef: S, defaultClassName: N, isRequired: P } = d.useContext(U), { isFocused: x, isFocusVisible: n, focusProps: o } = Re(), r = f || $, v = d.useContext(L), { hoverProps: u, isHovered: b } = Ce({
    ...e,
    isDisabled: r
  }), y = V({
    ...e,
    defaultClassName: N,
    values: {
      isSelected: l,
      isPressed: h,
      isHovered: b,
      isFocused: x,
      isFocusVisible: n,
      isDisabled: f,
      isReadOnly: $,
      isInvalid: p,
      isRequired: P || !1,
      state: v
    }
  }), w = D(e, {
    global: !0
  });
  return delete w.id, delete w.onClick, /* @__PURE__ */ C.createElement(F.label, {
    ...R(w, a, u, y),
    ref: i,
    slot: e.slot || void 0,
    "data-selected": l || void 0,
    "data-pressed": h || void 0,
    "data-hovered": b || void 0,
    "data-focused": x || void 0,
    "data-focus-visible": n || void 0,
    "data-disabled": f || void 0,
    "data-readonly": $ || void 0,
    "data-invalid": p || void 0,
    "data-required": P || void 0
  }, /* @__PURE__ */ C.createElement(Ie, {
    elementType: "span"
  }, /* @__PURE__ */ C.createElement("input", {
    ...R(c, o),
    ref: S
  })), y.children);
}), Oe = {
  elementType: "span"
}, I = /* @__PURE__ */ d.createContext({}), g = ({
  children: t,
  className: e,
  size: i,
  ...a
}) => {
  const c = C.useMemo(() => ge({
    size: i
  }), [i]);
  return /* @__PURE__ */ m.jsx(Ee, {
    "data-slot": "switch",
    ...a,
    className: M(e, c.base()),
    children: (l) => /* @__PURE__ */ m.jsx(I, {
      value: {
        slots: c,
        state: l
      },
      children: typeof t == "function" ? t(l) : t
    })
  });
};
g.displayName = "HeroUI.Switch";
const A = ({
  children: t,
  className: e,
  ...i
}) => {
  const {
    slots: a
  } = d.use(I);
  return /* @__PURE__ */ m.jsx(je, {
    "data-slot": "switch-content",
    ...i,
    className: M(e, a == null ? void 0 : a.content()),
    children: (c) => /* @__PURE__ */ m.jsx(Ne, {
      value: Oe,
      children: typeof t == "function" ? t(c) : t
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
    className: k(a == null ? void 0 : a.control, e),
    "data-slot": "switch-control",
    ...i,
    children: t
  });
};
z.displayName = "HeroUI.Switch.Control";
const G = ({
  children: t,
  className: e,
  ...i
}) => {
  const {
    slots: a
  } = d.use(I);
  return /* @__PURE__ */ m.jsx(T.span, {
    className: k(a == null ? void 0 : a.thumb, e),
    "data-slot": "switch-thumb",
    ...i,
    children: t
  });
};
G.displayName = "HeroUI.Switch.Thumb";
const X = ({
  children: t,
  className: e,
  ...i
}) => {
  const {
    slots: a
  } = d.use(I);
  return /* @__PURE__ */ m.jsx(T.span, {
    className: k(a == null ? void 0 : a.icon, e),
    "data-slot": "switch-icon",
    ...i,
    children: t
  });
};
X.displayName = "HeroUI.Switch.Icon";
const Be = Object.assign(g, {
  Root: g,
  Content: A,
  Control: z,
  Thumb: G,
  Icon: X
});
export {
  Te as $,
  Be as S
};
