import { aZ as _, r as f, a_ as w, a$ as z, b0 as A, b1 as T, b2 as F, b3 as G, b4 as $, b5 as J, b6 as K, b7 as N } from "./cards-uD8TN-5a.js";
function Q(a = !0) {
  let [i, r] = f.useState(a), t = f.useRef(!1), d = f.useCallback((o) => {
    t.current = !0, r(!!o);
  }, []);
  return w(() => {
    t.current || r(!1);
  }, []), [
    d,
    i
  ];
}
function h(a = !0) {
  let i = _(), [r, t] = Q(a);
  return {
    id: t ? i : void 0,
    ref: r
  };
}
function ee(a, i, r) {
  let { isDisabled: t = !1, isReadOnly: d = !1, value: o, name: D, form: L, children: U, isRequired: p, validationBehavior: v = "aria", "aria-label": W, "aria-labelledby": X, "aria-describedby": R, onPressStart: s, onPressEnd: c, onPressChange: l, onPress: n, onPressUp: b, onClick: y } = a, u = z({
    ...a,
    value: i.isSelected
  }), { isInvalid: x, validationErrors: q, validationDetails: V } = u.displayValidation;
  A(a, u, r);
  let B = (e) => {
    e.stopPropagation(), i.setSelected(N(e).checked);
  }, { pressProps: E, isPressed: I } = T({
    onPressStart: s,
    onPressEnd: c,
    onPressChange: l,
    onPress: n,
    onPressUp: b,
    onClick: y,
    isDisabled: t
  }), [j, S] = f.useState(!1), { pressProps: C } = T({
    onPressStart(e) {
      if (e.pointerType === "keyboard" || e.pointerType === "virtual") {
        e.continuePropagation();
        return;
      }
      s == null || s(e), l == null || l(!0), S(!0);
    },
    onPressEnd(e) {
      if (e.pointerType === "keyboard" || e.pointerType === "virtual") {
        e.continuePropagation();
        return;
      }
      c == null || c(e), l == null || l(!1), S(!1);
    },
    onPressUp(e) {
      if (e.pointerType === "keyboard" || e.pointerType === "virtual") {
        e.continuePropagation();
        return;
      }
      b == null || b(e);
    },
    onClick: y,
    onPress(e) {
      var m;
      if (e.pointerType === "keyboard" || e.pointerType === "virtual") {
        e.continuePropagation();
        return;
      }
      n == null || n(e), i.toggle(), (m = r.current) == null || m.focus();
      let { [F]: g } = a, { commitValidation: Z } = g || u;
      Z();
    },
    isDisabled: t || d
  }), { focusableProps: H } = G(a, r), M = $(E, H), O = J(a, {
    labelable: !0
  });
  K(r, i.defaultSelected, i.setSelected);
  let P = h(), k = h();
  return {
    labelProps: $(C, {
      onClick: (e) => e.preventDefault()
    }),
    inputProps: $(O, {
      checked: i.isSelected,
      "aria-required": p && v === "aria" || void 0,
      required: p && v === "native",
      "aria-invalid": x || a.validationState === "invalid" || void 0,
      "aria-errormessage": a["aria-errormessage"],
      "aria-controls": a["aria-controls"],
      "aria-readonly": d || void 0,
      "aria-describedby": [
        P.id,
        k.id,
        R
      ].filter(Boolean).join(" ") || void 0,
      onChange: B,
      disabled: t,
      ...o == null ? {} : {
        value: o
      },
      name: D,
      form: L,
      type: "checkbox",
      ...M
    }),
    descriptionProps: P,
    errorMessageProps: k,
    isSelected: i.isSelected,
    isPressed: I || j,
    isDisabled: t,
    isReadOnly: d,
    isInvalid: x || a.validationState === "invalid",
    validationErrors: q,
    validationDetails: V
  };
}
export {
  ee as $
};
