import { bF as G, r as f, bG as J, bH as K, bI as N, bJ as T, bK as w, bL as z, bM as $, bN as A, bO as Q, bP as U } from "./cards-DgYK5OvA.js";
function W(a = !0) {
  let [i, r] = f.useState(a), t = f.useRef(!1), d = f.useCallback((o) => {
    t.current = !0, r(!!o);
  }, []);
  return J(() => {
    t.current || r(!1);
  }, []), [
    d,
    i
  ];
}
function h(a = !0) {
  let i = G(), [r, t] = W(a);
  return {
    id: t ? i : void 0,
    ref: r
  };
}
function ee(a, i, r) {
  let { isDisabled: t = !1, isReadOnly: d = !1, value: o, name: D, form: L, children: X, isRequired: p, validationBehavior: v = "aria", "aria-label": Y, "aria-labelledby": Z, "aria-describedby": R, onPressStart: s, onPressEnd: c, onPressChange: l, onPress: n, onPressUp: b, onClick: y } = a, u = K({
    ...a,
    value: i.isSelected
  }), { isInvalid: x, validationErrors: q, validationDetails: I } = u.displayValidation;
  N(a, u, r);
  let V = (e) => {
    e.stopPropagation(), i.setSelected(U(e).checked);
  }, { pressProps: B, isPressed: E } = T({
    onPressStart: s,
    onPressEnd: c,
    onPressChange: l,
    onPress: n,
    onPressUp: b,
    onClick: y,
    isDisabled: t
  }), [H, P] = f.useState(!1), { pressProps: M } = T({
    onPressStart(e) {
      if (e.pointerType === "keyboard" || e.pointerType === "virtual") {
        e.continuePropagation();
        return;
      }
      s == null || s(e), l == null || l(!0), P(!0);
    },
    onPressEnd(e) {
      if (e.pointerType === "keyboard" || e.pointerType === "virtual") {
        e.continuePropagation();
        return;
      }
      c == null || c(e), l == null || l(!1), P(!1);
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
      let { [w]: g } = a, { commitValidation: F } = g || u;
      F();
    },
    isDisabled: t || d
  }), { focusableProps: O } = z(a, r), j = $(B, O), C = A(a, {
    labelable: !0
  });
  Q(r, i.defaultSelected, i.setSelected);
  let S = h(), k = h();
  return {
    labelProps: $(M, {
      onClick: (e) => e.preventDefault()
    }),
    inputProps: $(C, {
      checked: i.isSelected,
      "aria-required": p && v === "aria" || void 0,
      required: p && v === "native",
      "aria-invalid": x || a.validationState === "invalid" || void 0,
      "aria-errormessage": a["aria-errormessage"],
      "aria-controls": a["aria-controls"],
      "aria-readonly": d || void 0,
      "aria-describedby": [
        S.id,
        k.id,
        R
      ].filter(Boolean).join(" ") || void 0,
      onChange: V,
      disabled: t,
      ...o == null ? {} : {
        value: o
      },
      name: D,
      form: L,
      type: "checkbox",
      ...j
    }),
    descriptionProps: S,
    errorMessageProps: k,
    isSelected: i.isSelected,
    isPressed: E || H,
    isDisabled: t,
    isReadOnly: d,
    isInvalid: x || a.validationState === "invalid",
    validationErrors: q,
    validationDetails: I
  };
}
export {
  ee as $
};
