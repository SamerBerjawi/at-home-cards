import { bf as z, r as f, bg as A, bh as F, bi as G, bj as T, bk as J, bl as K, bm as $, bn as N, bo as Q, bp as U } from "./cards-BGWdpmBS.js";
function W(a = !0) {
  let [i, r] = f.useState(a), t = f.useRef(!1), d = f.useCallback((o) => {
    t.current = !0, r(!!o);
  }, []);
  return A(() => {
    t.current || r(!1);
  }, []), [
    d,
    i
  ];
}
function h(a = !0) {
  let i = z(), [r, t] = W(a);
  return {
    id: t ? i : void 0,
    ref: r
  };
}
function ee(a, i, r) {
  let { isDisabled: t = !1, isReadOnly: d = !1, value: o, name: D, form: L, children: X, isRequired: p, validationBehavior: v = "aria", "aria-label": Y, "aria-labelledby": Z, "aria-describedby": R, onPressStart: n, onPressEnd: s, onPressChange: l, onPress: c, onPressUp: b, onClick: y } = a, u = F({
    ...a,
    value: i.isSelected
  }), { isInvalid: x, validationErrors: q, validationDetails: V } = u.displayValidation;
  G(a, u, r);
  let j = (e) => {
    e.stopPropagation(), i.setSelected(U(e).checked);
  }, { pressProps: B, isPressed: E } = T({
    onPressStart: n,
    onPressEnd: s,
    onPressChange: l,
    onPress: c,
    onPressUp: b,
    onClick: y,
    isDisabled: t
  }), [I, S] = f.useState(!1), { pressProps: C } = T({
    onPressStart(e) {
      if (e.pointerType === "keyboard" || e.pointerType === "virtual") {
        e.continuePropagation();
        return;
      }
      n == null || n(e), l == null || l(!0), S(!0);
    },
    onPressEnd(e) {
      if (e.pointerType === "keyboard" || e.pointerType === "virtual") {
        e.continuePropagation();
        return;
      }
      s == null || s(e), l == null || l(!1), S(!1);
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
      c == null || c(e), i.toggle(), (m = r.current) == null || m.focus();
      let { [J]: g } = a, { commitValidation: w } = g || u;
      w();
    },
    isDisabled: t || d
  }), { focusableProps: H } = K(a, r), M = $(B, H), O = N(a, {
    labelable: !0
  });
  Q(r, i.defaultSelected, i.setSelected);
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
      onChange: j,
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
    isPressed: E || I,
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
