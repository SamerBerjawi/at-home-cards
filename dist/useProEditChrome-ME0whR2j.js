import { c2 as le, r as v, c4 as ie, ch as We, cg as He, ca as Ce, cb as F, cc as ye, bj as De, et as Fe, c5 as Be, c6 as Ze, eu as qe, ev as Ge, ew as Ke, c9 as Ye, bk as Xe, cd as Je, cm as Qe, ex as Ue, ey as et, ce as tt, cf as st, cj as te, j as n, ez as nt, cl as ge, eA as it, eB as rt, eC as he, d9 as ee, aj as D, a as V, cK as H, l as M, cC as ot, cB as at, c as ct, e as lt, g as dt, eD as xe, ct as ut, m as ft, eE as mt, eF as pe, eG as ht } from "./cards-C9ynHw3g.js";
import { S as xt } from "./SmartPhone01Icon-CQfWmkLz.js";
import { S as A } from "./index-JOdz-TUG.js";
import { E as pt } from "./EyeIcon-yIexdAeB.js";
const bt = le({
  defaultVariants: {
    fullWidth: !1,
    variant: "primary"
  },
  slots: {
    base: "input-group",
    input: "input-group__input",
    prefix: "input-group__prefix",
    suffix: "input-group__suffix"
  },
  variants: {
    fullWidth: {
      false: {},
      true: {
        base: "input-group--full-width"
      }
    },
    variant: {
      primary: {
        base: "input-group--primary"
      },
      secondary: {
        base: "input-group--secondary"
      }
    }
  }
}), Ct = le({
  base: "label",
  defaultVariants: {
    isDisabled: !1,
    isInvalid: !1,
    isRequired: !1
  },
  variants: {
    isDisabled: {
      true: "label--disabled"
    },
    isInvalid: {
      true: "label--invalid"
    },
    isRequired: {
      true: "label--required"
    }
  }
}), yt = le({
  base: "textfield",
  defaultVariants: {
    fullWidth: !1
  },
  variants: {
    fullWidth: {
      false: "",
      true: "textfield--full-width"
    }
  }
}), ve = /* @__PURE__ */ v.createContext({});
let gt = (e) => {
  let { onHoverStart: t, onHoverChange: s, onHoverEnd: i, ...r } = e;
  return r;
};
const vt = /* @__PURE__ */ v.forwardRef(function(t, s) {
  [t, s] = ie(t, s, ve);
  let { hoverProps: i, isHovered: r } = We(t), { isFocused: a, isFocusVisible: c, focusProps: o } = He({
    isTextInput: !0,
    autoFocus: t.autoFocus
  }), d = !!t["aria-invalid"] && t["aria-invalid"] !== "false", u = Ce({
    ...t,
    values: {
      isHovered: r,
      isFocused: a,
      isFocusVisible: c,
      isDisabled: t.disabled || !1,
      isInvalid: d
    },
    defaultClassName: "react-aria-TextArea"
  });
  return /* @__PURE__ */ F.createElement(ye.textarea, {
    ...De(gt(t), o, i),
    ...u,
    ref: s,
    "data-focused": a || void 0,
    "data-disabled": t.disabled || void 0,
    "data-hovered": r || void 0,
    "data-focus-visible": c || void 0,
    "data-invalid": d || void 0
  });
}), jt = /* @__PURE__ */ v.createContext(null), kt = /* @__PURE__ */ Fe(function(t, s) {
  [t, s] = ie(t, s, jt);
  let { validationBehavior: i } = Be(Ze) || {}, r = t.validationBehavior ?? i ?? "native", a = v.useRef(null);
  [t, a] = ie(t, a, qe);
  let [c, o] = Ge(!t["aria-label"] && !t["aria-labelledby"]), [d, u] = v.useState("input"), { labelProps: m, inputProps: l, descriptionProps: b, errorMessageProps: k, ...w } = Ke({
    ...Ye(t),
    inputElementType: d,
    label: o,
    validationBehavior: r
  }, a), j = v.useCallback((S) => {
    a.current = S, S && u(S instanceof HTMLTextAreaElement ? "textarea" : "input");
  }, [
    a
  ]), C = Ce({
    ...t,
    values: {
      isDisabled: t.isDisabled || !1,
      isInvalid: w.isInvalid,
      isReadOnly: t.isReadOnly || !1,
      isRequired: t.isRequired || !1
    },
    defaultClassName: "react-aria-TextField"
  }), x = Xe(t, {
    global: !0
  });
  return delete x.id, /* @__PURE__ */ F.createElement(ye.div, {
    ...x,
    ...C,
    ref: s,
    slot: t.slot || void 0,
    "data-disabled": t.isDisabled || void 0,
    "data-invalid": w.isInvalid || void 0,
    "data-readonly": t.isReadOnly || void 0,
    "data-required": t.isRequired || void 0
  }, /* @__PURE__ */ F.createElement(Je, {
    values: [
      [
        Qe,
        {
          ...m,
          ref: c
        }
      ],
      [
        Ue,
        {
          ...l,
          ref: j
        }
      ],
      [
        ve,
        {
          ...l,
          ref: j
        }
      ],
      [
        et,
        {
          role: "presentation",
          isInvalid: w.isInvalid,
          isDisabled: t.isDisabled || !1
        }
      ],
      [
        tt,
        {
          slots: {
            description: b,
            errorMessage: k
          }
        }
      ],
      [
        st,
        w
      ]
    ]
  }, C.children));
}), je = /* @__PURE__ */ v.createContext({}), re = ({
  children: e,
  className: t,
  fullWidth: s,
  variant: i,
  ...r
}) => {
  const a = F.useMemo(() => yt({
    fullWidth: s
  }), [s]), c = F.useMemo(() => ({
    variant: i
  }), [i]), o = te(t, a);
  return /* @__PURE__ */ n.jsx(je, {
    value: c,
    children: /* @__PURE__ */ n.jsx(kt, {
      "data-slot": "textfield",
      ...r,
      className: o,
      children: e
    })
  });
};
re.displayName = "HeroUI.TextField";
const J = /* @__PURE__ */ v.createContext({}), oe = ({
  children: e,
  className: t,
  fullWidth: s,
  onClick: i,
  variant: r,
  ...a
}) => {
  const c = v.use(je), o = r ?? (c == null ? void 0 : c.variant), d = F.useRef(null), u = F.useMemo(() => bt({
    fullWidth: s,
    variant: o
  }), [s, o]), m = (b) => {
    var j;
    const k = b.target, w = (j = d.current) == null ? void 0 : j.querySelector("input");
    w && k !== w && !w.contains(k) && w.focus(), i == null || i(b);
  }, l = F.useMemo(() => ({
    slots: u
  }), [u]);
  return /* @__PURE__ */ n.jsx(J, {
    value: l,
    children: /* @__PURE__ */ n.jsx(nt, {
      ...a,
      ref: d,
      className: te(t, u == null ? void 0 : u.base()),
      "data-slot": "input-group",
      onClick: m,
      children: e
    })
  });
};
oe.displayName = "HeroUI.InputGroup";
const ke = ({
  className: e,
  ...t
}) => {
  const {
    slots: s
  } = v.use(J);
  return /* @__PURE__ */ n.jsx(it, {
    className: te(e, s == null ? void 0 : s.input()),
    "data-slot": "input-group-input",
    ...t
  });
};
ke.displayName = "HeroUI.InputGroup.Input";
const we = ({
  children: e,
  className: t,
  ...s
}) => {
  const {
    slots: i
  } = v.use(J);
  return /* @__PURE__ */ n.jsx("div", {
    className: ge(i == null ? void 0 : i.prefix, t),
    "data-slot": "input-group-prefix",
    ...s,
    children: e
  });
};
we.displayName = "HeroUI.InputGroup.Prefix";
const Se = ({
  className: e,
  ...t
}) => {
  const {
    slots: s
  } = v.use(J);
  return /* @__PURE__ */ n.jsx(vt, {
    className: te(e, s == null ? void 0 : s.input()),
    "data-slot": "input-group-textarea",
    ...t
  });
};
Se.displayName = "HeroUI.InputGroup.TextArea";
const Ne = ({
  children: e,
  className: t,
  ...s
}) => {
  const {
    slots: i
  } = v.use(J);
  return /* @__PURE__ */ n.jsx("div", {
    className: ge(i == null ? void 0 : i.suffix, t),
    "data-slot": "input-group-suffix",
    ...s,
    children: e
  });
};
Ne.displayName = "HeroUI.InputGroup.Suffix";
const U = Object.assign(oe, {
  Root: oe,
  Input: ke,
  TextArea: Se,
  Prefix: we,
  Suffix: Ne
}), ae = ({
  children: e,
  className: t,
  isDisabled: s,
  isInvalid: i,
  isRequired: r,
  ...a
}) => {
  const c = v.useMemo(() => Ct({
    className: t,
    isDisabled: s,
    isInvalid: i,
    isRequired: r
  }), [t, s, i, r]);
  return /* @__PURE__ */ n.jsx(rt, {
    className: c,
    "data-slot": "label",
    ...a,
    children: e
  });
};
ae.displayName = "HeroUI.Label";
const K = Object.assign(ae, {
  Root: ae
}), be = Object.assign(re, {
  Root: re
}), wt = [
  ["path", { d: "M11 6H15.5C17.9853 6 20 8.01472 20 10.5C20 12.9853 17.9853 15 15.5 15H4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6.99998 12C6.99998 12 4.00001 14.2095 4 15C3.99999 15.7906 7 18 7 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], St = [
  ["path", { d: "M13 6H8.5C6.01472 6 4 8.01472 4 10.5C4 12.9853 6.01472 15 8.5 15H20", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17 12C17 12 20 14.2095 20 15C20 15.7906 17 18 17 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Nt = [
  ["path", { d: "M14 21H16M14 21C13.1716 21 12.5 20.3284 12.5 19.5V17L12 17M14 21H10M10 21H8M10 21C10.8284 21 11.5 20.3284 11.5 19.5V17L12 17M12 17V21", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 3H8C5.17157 3 3.75736 3 2.87868 3.87868C2 4.75736 2 6.17157 2 9V11C2 13.8284 2 15.2426 2.87868 16.1213C3.75736 17 5.17157 17 8 17H16C18.8284 17 20.2426 17 21.1213 16.1213C22 15.2426 22 13.8284 22 11V9C22 6.17157 22 4.75736 21.1213 3.87868C20.2426 3 18.8284 3 16 3Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Lt = [
  ["path", { d: "M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Jt = [
  ["path", { d: "M20.6887 3.93395L20.0661 3.31132C19.651 2.89623 18.978 2.89623 18.5629 3.31131L15.2141 6.66008C14.769 7.10522 14.4656 7.67217 14.3421 8.28947L14 10L15.7105 9.65789C16.3278 9.53443 16.8948 9.23101 17.3399 8.78587L20.6887 5.43711C21.1038 5.02202 21.1038 4.34903 20.6887 3.93395Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13.6903 19.4567C13.5 18.9973 13.5 18.4149 13.5 17.25C13.5 16.0851 13.5 15.5027 13.6903 15.0433C13.944 14.4307 14.4307 13.944 15.0433 13.6903C15.5027 13.5 16.0851 13.5 17.25 13.5C18.4149 13.5 18.9973 13.5 19.4567 13.6903C20.0693 13.944 20.556 14.4307 20.8097 15.0433C21 15.5027 21 16.0851 21 17.25C21 18.4149 21 18.9973 20.8097 19.4567C20.556 20.0693 20.0693 20.556 19.4567 20.8097C18.9973 21 18.4149 21 17.25 21C16.0851 21 15.5027 21 15.0433 20.8097C14.4307 20.556 13.944 20.0693 13.6903 19.4567Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3.1903 19.4567C3 18.9973 3 18.4149 3 17.25C3 16.0851 3 15.5027 3.1903 15.0433C3.44404 14.4307 3.93072 13.944 4.54329 13.6903C5.00272 13.5 5.58515 13.5 6.75 13.5C7.91485 13.5 8.49728 13.5 8.95671 13.6903C9.56928 13.944 10.056 14.4307 10.3097 15.0433C10.5 15.5027 10.5 16.0851 10.5 17.25C10.5 18.4149 10.5 18.9973 10.3097 19.4567C10.056 20.0693 9.56928 20.556 8.95671 20.8097C8.49728 21 7.91485 21 6.75 21C5.58515 21 5.00272 21 4.54329 20.8097C3.93072 20.556 3.44404 20.0693 3.1903 19.4567Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.1903 8.95671C3 8.49728 3 7.91485 3 6.75C3 5.58515 3 5.00272 3.1903 4.54329C3.44404 3.93072 3.93072 3.44404 4.54329 3.1903C5.00272 3 5.58515 3 6.75 3C7.91485 3 8.49728 3 8.95671 3.1903C9.56928 3.44404 10.056 3.93072 10.3097 4.54329C10.5 5.00272 10.5 5.58515 10.5 6.75C10.5 7.91485 10.5 8.49728 10.3097 8.95671C10.056 9.56928 9.56928 10.056 8.95671 10.3097C8.49728 10.5 7.91485 10.5 6.75 10.5C5.58515 10.5 5.00272 10.5 4.54329 10.3097C3.93072 10.056 3.44404 9.56928 3.1903 8.95671Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], $t = [
  ["path", { d: "M18.8516 16.3743L19.5 6H4.5L5.14839 16.3743C5.315 19.0401 5.39831 20.373 6.26426 21.1865C7.13021 22 8.46571 22 11.1367 22H12.8633C15.5343 22 16.8698 22 17.7357 21.1865C18.6017 20.373 18.685 19.0401 18.8516 16.3743Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 6H21M16 6L15.3778 4.34082C15.0007 3.33524 14.8122 2.83245 14.4402 2.50292C14.3213 2.39765 14.1904 2.3069 14.0501 2.2326C13.6109 2 13.074 2 12 2C10.926 2 10.3891 2 9.9499 2.2326C9.8096 2.3069 9.67865 2.39765 9.55982 2.50292C9.18783 2.83245 8.99928 3.33524 8.62219 4.34082L8 6M16 6H8M3 6H8", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9.5 11V17M14.5 11V17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Qt = [
  ["path", { d: "M16 6C16 6.55228 15.5523 7 15 7C14.4477 7 14 6.55228 14 6C14 5.44772 14.4477 5 15 5C15.5523 5 16 5.44772 16 6Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 6C10 6.55228 9.55228 7 9 7C8.44772 7 8 6.55228 8 6C8 5.44772 8.44772 5 9 5C9.55228 5 10 5.44772 10 6Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M16 18C16 18.5523 15.5523 19 15 19C14.4477 19 14 18.5523 14 18C14 17.4477 14.4477 17 15 17C15.5523 17 16 17.4477 16 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M16 12C16 12.5523 15.5523 13 15 13C14.4477 13 14 12.5523 14 12C14 11.4477 14.4477 11 15 11C15.5523 11 16 11.4477 16 12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M10 18C10 18.5523 9.55228 19 9 19C8.44772 19 8 18.5523 8 18C8 17.4477 8.44772 17 9 17C9.55228 17 10 17.4477 10 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M10 12C10 12.5523 9.55228 13 9 13C8.44772 13 8 12.5523 8 12C8 11.4477 8.44772 11 9 11C9.55228 11 10 11.4477 10 12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
], Ut = [
  ["path", { d: "M6.00449 12.5V12M18.0045 12.5V12M12.0045 12.5V12M7.00449 12.5C7.00449 11.9477 6.55677 11.5 6.00449 11.5C5.4522 11.5 5.00449 11.9477 5.00449 12.5C5.00449 13.0523 5.4522 13.5 6.00449 13.5C6.55677 13.5 7.00449 13.0523 7.00449 12.5ZM19.0045 12.5C19.0045 11.9477 18.5568 11.5 18.0045 11.5C17.4522 11.5 17.0045 11.9477 17.0045 12.5C17.0045 13.0523 17.4522 13.5 18.0045 13.5C18.5568 13.5 19.0045 13.0523 19.0045 12.5ZM13.0045 12.5C13.0045 11.9477 12.5568 11.5 12.0045 11.5C11.4522 11.5 11.0045 11.9477 11.0045 12.5C11.0045 13.0523 11.4522 13.5 12.0045 13.5C12.5568 13.5 13.0045 13.0523 13.0045 12.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], es = [
  ["path", { d: "M15.2141 5.98239L16.6158 4.58063C17.39 3.80646 18.6452 3.80646 19.4194 4.58063C20.1935 5.3548 20.1935 6.60998 19.4194 7.38415L18.0176 8.78591M15.2141 5.98239L6.98023 14.2163C5.93493 15.2616 5.41226 15.7842 5.05637 16.4211C4.70047 17.058 4.3424 18.5619 4 20C5.43809 19.6576 6.94199 19.2995 7.57889 18.9436C8.21579 18.5877 8.73844 18.0651 9.78375 17.0198L18.0176 8.78591M15.2141 5.98239L18.0176 8.78591", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M11 20H17", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], Le = [
  ["path", { d: "M20.0071 14.5662L19.3587 14.1731C18.7986 13.8508 18.3579 13.3564 18.102 12.7634L15.68 7.15102C15.5927 6.94865 15.4729 6.77988 15.328 6.64097C14.6876 6.02689 13.5808 6.28697 13.0432 6.99226C12.0506 8.29448 13.3839 9.52751 13.1022 10.6133L5.35908 6.26089C3.55799 5.28913 2.0024 7.87074 3.79277 9.06333L8.37607 11.6124C7.4934 12.765 5.25512 18.3551 8.12341 20.0599C8.28646 20.1568 8.4672 20.2213 8.64852 20.2773C8.76516 20.3134 8.88186 20.3496 8.99761 20.3857C9.8979 20.6667 11.6003 21.02 12.7668 20.9182C13.9811 20.8123 14.7421 21.4597 15.68 21.9995", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9.36184 4.96447C9.75873 5.36011 11.4854 5.24597 12.1223 5.16653M9.36184 4.96447C8.96494 4.56883 8.95358 2.63679 9.03328 2.0019M9.36184 4.96447C10.3829 3.19624 14.4425 0.375691 18.4708 3.19624C20.4175 4.55924 20.6922 5.4182 21 5.99362", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Mt = [
  ["path", { d: "M14.5 2H9.5C6.67157 2 5.25736 2 4.37868 2.87868C3.5 3.75736 3.5 5.17157 3.5 8V16C3.5 18.8284 3.5 20.2426 4.37868 21.1213C5.25736 22 6.67157 22 9.5 22H14.5C17.3284 22 18.7426 22 19.6213 21.1213C20.5 20.2426 20.5 18.8284 20.5 16V8C20.5 5.17157 20.5 3.75736 19.6213 2.87868C18.7426 2 17.3284 2 14.5 2Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12.125 19H12M12.25 19C12.25 19.1381 12.1381 19.25 12 19.25C11.8619 19.25 11.75 19.1381 11.75 19C11.75 18.8619 11.8619 18.75 12 18.75C12.1381 18.75 12.25 18.8619 12.25 19Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], zt = 20;
function ts(e) {
  return { past: [], present: structuredClone(e), future: [] };
}
function ss(e, t, s = zt) {
  if (JSON.stringify(t) === JSON.stringify(e.present))
    return e;
  const i = [...e.past, structuredClone(e.present)];
  return i.length > s && i.splice(0, i.length - s), {
    past: i,
    present: structuredClone(t),
    future: []
  };
}
function ns(e) {
  if (e.past.length === 0) return e;
  const t = e.past[e.past.length - 1];
  return {
    past: e.past.slice(0, -1),
    present: structuredClone(t),
    future: [structuredClone(e.present), ...e.future]
  };
}
function is(e) {
  if (e.future.length === 0) return e;
  const [t, ...s] = e.future;
  return {
    past: [...e.past, structuredClone(e.present)],
    present: structuredClone(t),
    future: s
  };
}
function rs(e) {
  return !!(e && e.past.length > 0);
}
function os(e) {
  return !!(e && e.future.length > 0);
}
function as(e) {
  return e === "people" ? "security" : e === "rooms" ? "climate" : e;
}
const X = [
  "rooms",
  "climate",
  "people",
  "lights",
  "switches",
  "energy",
  "security",
  "cameras",
  "openings",
  "media",
  "vacuums"
], It = {
  lights: "Lights",
  switches: "Switches",
  energy: "Energy",
  security: "Security",
  cameras: "Cameras",
  climate: "Climate",
  openings: "Doors & windows",
  media: "Media",
  vacuums: "Vacuums",
  people: "People",
  rooms: "Rooms"
}, $e = ["s", "w", "t", "l"], Ot = {
  s: { w: 1, h: 1 },
  w: { w: 2, h: 1 },
  t: { w: 1, h: 2 },
  l: { w: 2, h: 2 }
}, cs = { s: "Small", w: "Wide", t: "Tall", l: "Large" }, de = { phone: 2, tablet: 4, desktop: 6 }, q = ["phone", "tablet", "desktop"];
function B(e, t) {
  const s = Ot[e];
  return { w: Math.min(s.w, t), h: s.h };
}
function ls(e, t, s, i) {
  const r = s.length > 0 ? s : $e;
  let a = r[0], c = 1 / 0;
  for (const o of r) {
    const d = B(o, i), u = Math.abs(d.w - e) + Math.abs(d.h - t);
    u < c && (a = o, c = u);
  }
  return a;
}
function ds(e, t, s, i) {
  return s.find((r) => {
    const a = B(r, i);
    return a.w === e && a.h === t;
  }) ?? null;
}
function Et(e, t) {
  const s = [], i = (o, d, u, m) => {
    var l;
    if (o + u > t) return !1;
    for (let b = d; b < d + m; b++) for (let k = o; k < o + u; k++) if ((l = s[b]) != null && l[k]) return !1;
    return !0;
  };
  let r = 0, a = 0;
  const c = [];
  for (const o of e) {
    const d = Math.min(o.w, t);
    let u = a, m = r;
    for (; !i(u, m, d, o.h); )
      u += 1, u + d > t && (u = 0, m += 1);
    for (let l = m; l < m + o.h; l++) {
      s[l] = s[l] ?? [];
      for (let b = u; b < u + d; b++) s[l][b] = !0;
    }
    c.push({ i: o.i, x: u, y: m }), a = u + d, r = m;
  }
  return c;
}
function ue(e, t) {
  const s = Et(
    e.map((i) => ({ i: i.i, ...B(i.size, t) })),
    t
  );
  return e.map((i, r) => ({ i: i.i, x: s[r].x, y: s[r].y, size: i.size }));
}
function Me(e) {
  return [...e].sort((t, s) => t.y - s.y || t.x - s.x);
}
function Pt(e, t, s) {
  var m;
  const i = [], r = (l, b, k, w) => {
    var j;
    for (let C = b; C < b + w; C++) for (let x = l; x < l + k; x++) if ((j = i[C]) != null && j[x]) return !1;
    return !0;
  }, a = Me(e), c = a.findIndex((l) => l.i === s);
  c > 0 && a.unshift(...a.splice(c, 1));
  const o = /* @__PURE__ */ new Map();
  for (const l of a) {
    const b = Math.max(1, Math.min(l.w, t)), k = Math.max(0, Math.min(Number.isFinite(l.x) ? Math.round(l.x) : 0, t - b));
    let w = Math.max(0, Number.isFinite(l.y) ? Math.round(l.y) : 0);
    for (; !r(k, w, b, l.h); ) w += 1;
    for (let j = w; j < w + l.h; j++) {
      i[j] = i[j] ?? [];
      for (let C = k; C < k + b; C++) i[j][C] = !0;
    }
    o.set(l.i, { x: k, y: w });
  }
  const d = [];
  let u = 0;
  for (let l = 0; l < i.length; l++)
    d[l] = u, (m = i[l]) != null && m.some(Boolean) || (u += 1);
  return e.map((l) => {
    const b = o.get(l.i) ?? { x: 0, y: 0 };
    return { ...l, x: b.x, y: b.y - (d[b.y] ?? 0) };
  });
}
function G(e, t, s) {
  return Pt(
    e.map((r) => ({ ...r, ...B(r.size, t) })),
    t,
    s
  ).map(({ i: r, x: a, y: c, size: o }) => ({ i: r, x: a, y: c, size: o }));
}
const ze = (e, t) => e.reduce((s, i) => Math.max(s, i.y + B(i.size, t).h), 0);
function us(e, t, s, i) {
  const r = Me(e), a = r.findIndex((m) => m.i === t), c = a + s;
  if (a < 0 || c < 0 || c >= r.length) return [...e];
  const o = r[a], d = r[c], u = e.map((m) => m.i === o.i ? { ...m, x: d.x, y: d.y } : m.i === d.i ? { ...m, x: o.x, y: o.y } : m);
  return G(u, i, t);
}
function fs(e, t, s, i) {
  return G(
    e.map((r) => r.i === t ? { ...r, size: s } : r),
    i,
    t
  );
}
function se(e, t, s, i) {
  const r = e.filter((a) => a.i !== t);
  return G([...r, { i: t, x: 0, y: ze(r, i), size: s }], i);
}
function Vt(e, t) {
  const s = de[t], i = {};
  for (const r of X) {
    const a = e.filter((c) => c.section === r).map((c) => ({ i: c.id, size: c.defaultSize }));
    a.length > 0 && (i[r] = ue(a, s));
  }
  return { sectionOrder: [...X], collapsed: [], hidden: [], items: i };
}
const Tt = /^(entity|scene|script|room|camera):.+$/;
function Q(e) {
  return Tt.test(e);
}
function _t(e) {
  return e.startsWith("camera:") ? ["w", "l"] : e.startsWith("room:") ? ["s", "w", "l"] : e.startsWith("scene:") || e.startsWith("script:") ? ["s", "w"] : $e;
}
function Ie(e) {
  return e.startsWith("camera:") || e.startsWith("room:") ? "w" : "s";
}
function fe(e, t, s) {
  const i = Vt(t, s);
  if (!e || typeof e != "object") return i;
  const r = e, a = de[s], c = new Map(t.map((h) => [h.id, h])), o = [], d = /* @__PURE__ */ new Set();
  if (Array.isArray(r.customSections))
    for (const h of r.customSections) {
      if (!h || typeof h != "object") continue;
      const g = h;
      if (typeof g.id != "string" || !g.id.startsWith("custom:") || d.has(g.id)) continue;
      const $ = typeof g.title == "string" ? g.title.trim() : "";
      $ && (d.add(g.id), o.push(typeof g.icon == "string" && g.icon ? { id: g.id, title: $, icon: g.icon } : { id: g.id, title: $ }));
    }
  const u = /* @__PURE__ */ new Set([...X, ...d]), m = (h) => Array.isArray(h) ? h.filter((g, $) => typeof g == "string" && u.has(g) && h.indexOf(g) === $) : [], l = m(r.sectionOrder), b = l.includes("rooms");
  for (const h of X) l.includes(h) || l.push(h);
  b || l.unshift(...l.splice(l.indexOf("rooms"), 1));
  for (const h of o) l.includes(h.id) || l.push(h.id);
  const k = m(r.collapsed), w = Array.isArray(r.hidden) ? r.hidden.filter((h) => typeof h == "string" && c.has(h)) : [], j = {};
  if (r.sectionOverrides && typeof r.sectionOverrides == "object" && !Array.isArray(r.sectionOverrides))
    for (const [h, g] of Object.entries(r.sectionOverrides))
      typeof g == "string" && c.has(h) && u.has(g) && (j[h] = g);
  const C = (h) => j[h.id] ?? h.section, x = r.items && typeof r.items == "object" ? r.items : {}, S = new Set(w), N = {};
  for (const h of u) {
    const g = Array.isArray(x[h]) ? x[h] : [], $ = [];
    for (const y of g) {
      if (!y || typeof y != "object") continue;
      const p = y;
      if (typeof p.i != "string" || S.has(p.i)) continue;
      if (Q(p.i)) {
        const Te = _t(p.i), me = p.size && Te.includes(p.size) ? p.size : Ie(p.i), _e = B(me, a).w, Ae = Number.isInteger(p.x) && p.x >= 0 ? Math.min(p.x, a - _e) : 0, Re = Number.isInteger(p.y) && p.y >= 0 ? p.y : 0;
        $.push({ i: p.i, x: Ae, y: Re, size: me }), S.add(p.i);
        continue;
      }
      const E = c.get(p.i);
      if (!E || C(E) !== h) continue;
      const _ = p.size && E.sizes.includes(p.size) ? p.size : E.defaultSize, Ee = B(_, a).w, Pe = Number.isInteger(p.x) && p.x >= 0 ? Math.min(p.x, a - Ee) : 0, Ve = Number.isInteger(p.y) && p.y >= 0 ? p.y : 0;
      $.push({ i: E.id, x: Pe, y: Ve, size: _ }), S.add(E.id);
    }
    const O = t.filter((y) => C(y) === h && !S.has(y.id));
    for (const y of O) S.add(y.id);
    const W = G($, a), f = ue(
      O.map((y) => ({ i: y.id, size: y.defaultSize })),
      a
    ).map((y) => ({ ...y, y: y.y + ze(W, a) }));
    W.length + f.length > 0 && (N[h] = [...W, ...f]);
  }
  const T = At(r.styles, c), R = {};
  if (r.sectionVisibility && typeof r.sectionVisibility == "object" && !Array.isArray(r.sectionVisibility))
    for (const [h, g] of Object.entries(r.sectionVisibility))
      u.has(h) && (g === "all_and_tab" || g === "tab_only" || g === "hidden") && (R[h] = g);
  const L = r.header && typeof r.header == "object" && !Array.isArray(r.header) ? r.header : void 0, I = L ? {
    ...typeof L.showAttentionPills == "boolean" ? { showAttentionPills: L.showAttentionPills } : {},
    ...typeof L.showTabs == "boolean" ? { showTabs: L.showTabs } : {},
    ...typeof L.defaultTab == "string" && L.defaultTab ? { defaultTab: L.defaultTab } : {}
  } : void 0, Z = he(r.sectionRules, (h) => u.has(h)), z = he(r.cardRules);
  return {
    sectionOrder: l,
    collapsed: k,
    hidden: w,
    items: N,
    ...T ? { styles: T } : {},
    ...o.length > 0 ? { customSections: o } : {},
    ...Object.keys(j).length > 0 ? { sectionOverrides: j } : {},
    ...Object.keys(R).length > 0 ? { sectionVisibility: R } : {},
    ...I && Object.keys(I).length > 0 ? { header: I } : {},
    ...Z ? { sectionRules: Z } : {},
    ...z ? { cardRules: z } : {}
  };
}
function At(e, t) {
  var i, r;
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const s = {};
  for (const [a, c] of Object.entries(e))
    typeof c == "string" && ((r = (i = t.get(a)) == null ? void 0 : i.designIds) != null && r.includes(c)) && (s[a] = c);
  return Object.keys(s).length > 0 ? s : void 0;
}
const Rt = { "1x": "s", "2x": "w", "2x2": "l" };
function Wt(e, t, s, i = {}) {
  const r = e.overview ?? {}, a = (x) => i[x] ?? x, c = new Map(t.map((x) => [x.id, x])), o = de[s], d = r.tileSizes ?? {}, u = [], m = /* @__PURE__ */ new Map();
  for (const x of r.tileOrder ?? []) {
    const S = a(x), N = c.get(S);
    if (!N || u.includes(S)) continue;
    u.push(S);
    const T = Rt[d[x] ?? ""];
    m.set(S, T && N.sizes.includes(T) ? T : N.defaultSize);
  }
  for (const x of t) u.includes(x.id) || u.push(x.id);
  const l = {};
  for (const x of X) {
    const S = u.map((N) => c.get(N)).filter((N) => !!(N && N.section === x)).map((N) => ({ i: N.id, size: m.get(N.id) ?? N.defaultSize }));
    S.length > 0 && (l[x] = ue(S, o));
  }
  const b = new Set(r.hiddenTiles ?? []), k = /* @__PURE__ */ new Set([...r.tileOrder ?? [], ...b]), w = (x) => [...Object.keys(i).filter((S) => i[S] === x), ...k.has(x) ? [x] : []], j = [...new Set([...b].map(a))].filter((x) => c.has(x) && w(x).every((S) => b.has(S))), C = e.preferences ?? {};
  return fe({ sectionOrder: C.proOverviewSectionOrder, collapsed: [], hidden: j, items: l }, t, s);
}
function Ht(e) {
  var s;
  const t = (s = e.preferences) == null ? void 0 : s.proOverviewLayout;
  return t && typeof t == "object" ? t : void 0;
}
function ms(e, t, s, i) {
  var a;
  const r = (a = Ht(e)) == null ? void 0 : a[s];
  return r ? fe(r, t, s) : Wt(e, t, s, i);
}
function hs(e, t) {
  return {
    preferences: {
      proOverviewLayout: {
        version: 1,
        [e]: t
      }
    }
  };
}
function xs(e) {
  return {
    preferences: {
      proOverviewLayout: {
        [e]: null
      }
    }
  };
}
function ps(e, t, s) {
  return fe(structuredClone(e), t, s);
}
function bs(e, t, s) {
  return { ...e, styles: { ...e.styles ?? {}, [t]: s } };
}
function Oe(e, t) {
  var s;
  return !!((s = e.customSections) != null && s.some((i) => i.id === t));
}
function Cs(e, t) {
  var i;
  const s = (i = e.customSections) == null ? void 0 : i.find((r) => r.id === t);
  return s ? s.title : It[t] ?? String(t);
}
function ys(e, t) {
  var s;
  return ((s = e.sectionVisibility) == null ? void 0 : s[t]) ?? "all_and_tab";
}
function gs(e) {
  return e.sectionOrder.map((t) => ({ section: t, items: (e.items[t] ?? []).filter((s) => !e.hidden.includes(s.i)) })).filter((t) => t.items.length > 0);
}
function Dt(e) {
  return e.sectionOrder.map((t) => ({ section: t, items: (e.items[t] ?? []).filter((s) => !e.hidden.includes(s.i)) })).filter((t) => t.items.length > 0 || Oe(e, t.section));
}
function ne(e, t, s) {
  return { ...e, items: { ...e.items, [t]: s } };
}
function vs(e, t, s) {
  var a;
  const i = ((a = e.sectionOverrides) == null ? void 0 : a[t.id]) ?? t.section, r = (e.items[i] ?? []).filter((c) => c.i !== t.id);
  return {
    ...ne(e, i, G(r, s)),
    hidden: e.hidden.includes(t.id) ? e.hidden : [...e.hidden, t.id]
  };
}
function js(e, t, s) {
  var a;
  const i = ((a = e.sectionOverrides) == null ? void 0 : a[t.id]) ?? t.section, r = se(e.items[i] ?? [], t.id, t.defaultSize, s);
  return { ...ne(e, i, r), hidden: e.hidden.filter((c) => c !== t.id) };
}
function ks(e, t, s) {
  const i = Dt(e).map((d) => d.section), r = i[i.indexOf(t) + s];
  if (!r) return e;
  const a = [...e.sectionOrder], c = a.indexOf(t), o = a.indexOf(r);
  return [a[c], a[o]] = [a[o], a[c]], { ...e, sectionOrder: a };
}
function ws(e, t) {
  const s = e.collapsed.includes(t) ? e.collapsed.filter((i) => i !== t) : [...e.collapsed, t];
  return { ...e, collapsed: s };
}
function Ss(e, t, s) {
  const i = t.trim() || "Custom", r = i.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "section", a = new Set((e.customSections ?? []).map((u) => u.id));
  let c = `custom:${r}`, o = 2;
  for (; a.has(c); )
    c = `custom:${r}_${o++}`;
  const d = { id: c, title: i };
  return {
    id: c,
    layout: {
      ...e,
      customSections: [...e.customSections ?? [], d],
      sectionOrder: [c, ...e.sectionOrder],
      items: { ...e.items, [c]: [] }
    }
  };
}
function Ns(e, t, s, i) {
  var a;
  const r = s.trim();
  return !r || !((a = e.customSections) != null && a.some((c) => c.id === t)) ? e : {
    ...e,
    customSections: e.customSections.map((c) => c.id === t ? { ...c, title: r } : c)
  };
}
function Ls(e, t, s, i) {
  if (!Oe(e, t)) return e;
  const r = new Map(s.map((C) => [C.id, C])), a = (e.items[t] ?? []).filter((C) => !Q(C.i) && r.has(C.i)), c = { ...e.items };
  delete c[t];
  const o = { ...e.sectionOverrides ?? {} };
  for (const C of a) {
    const x = r.get(C.i);
    delete o[C.i], c[x.section] = se(c[x.section] ?? [], C.i, C.size, i);
  }
  const d = { ...e.sectionVisibility ?? {} };
  delete d[t];
  const u = { ...e.sectionRules ?? {} };
  delete u[t];
  const m = (e.customSections ?? []).filter((C) => C.id !== t), { customSections: l, sectionOverrides: b, sectionVisibility: k, sectionRules: w, ...j } = e;
  return {
    ...j,
    ...m.length > 0 ? { customSections: m } : {},
    sectionOrder: e.sectionOrder.filter((C) => C !== t),
    collapsed: e.collapsed.filter((C) => C !== t),
    items: c,
    ...Object.keys(o).length > 0 ? { sectionOverrides: o } : {},
    ...Object.keys(d).length > 0 ? { sectionVisibility: d } : {},
    ...Object.keys(u).length > 0 ? { sectionRules: u } : {}
  };
}
function $s(e, t, s, i, r, a) {
  if (s === i) return e;
  const c = e.items[s] ?? [], o = c.find((l) => l.i === t);
  if (!o) return e;
  const d = G(c.filter((l) => l.i !== t), r), u = se(e.items[i] ?? [], t, o.size, r), m = { ...e.sectionOverrides ?? {} };
  if (!Q(t)) {
    const l = a == null ? void 0 : a.find((b) => b.id === t);
    l && l.section === i ? delete m[t] : m[t] = i;
  }
  return {
    ...e,
    items: { ...e.items, [s]: d, [i]: u },
    sectionOverrides: Object.keys(m).length > 0 ? m : void 0
  };
}
function Ft(e) {
  const t = [];
  for (const s of Object.values(e.items))
    for (const i of s ?? [])
      Q(i.i) && !t.includes(i.i) && t.push(i.i);
  return t;
}
function Ms(e, t, s, i, r) {
  if (!Q(t) || !e.sectionOrder.includes(s) || Ft(e).includes(t)) return e;
  const a = Ie(t), c = se(e.items[s] ?? [], t, a, i);
  return ne(e, s, c);
}
function zs(e, t, s, i) {
  const r = (e.items[s] ?? []).filter((a) => a.i !== t);
  return ne(e, s, G(r, i));
}
function Is(e, t, s) {
  const i = { ...e.sectionVisibility ?? {} };
  return s === "all_and_tab" ? delete i[t] : i[t] = s, { ...e, sectionVisibility: Object.keys(i).length > 0 ? i : void 0 };
}
function Os(e, t) {
  const s = { ...e.header ?? {}, ...t };
  return { ...e, header: s };
}
function Es(e, t) {
  return Math.min(t, Math.max(2, ...e.map((s) => s.x + B(s.size, t).w)));
}
const Y = { phone: xt, tablet: Mt, desktop: Nt }, P = { phone: "Phone", tablet: "Tablet", desktop: "Desktop" };
function Bt({
  editingDevice: e,
  detectedDevice: t,
  pinnedDevice: s,
  onSelectEditingDevice: i,
  onSetPinnedDevice: r,
  onCopyFrom: a
}) {
  const c = q.filter((o) => o !== e);
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ n.jsx(
      ee,
      {
        "aria-label": "Device layout to edit",
        size: "sm",
        selectionMode: "single",
        disallowEmptySelection: !0,
        selectedKeys: /* @__PURE__ */ new Set([e]),
        onSelectionChange: (o) => {
          const d = [...o][0];
          d && i(d);
        },
        children: q.map((o) => /* @__PURE__ */ n.jsxs(D, { id: o, "aria-label": `Edit ${P[o]} layout`, children: [
          /* @__PURE__ */ n.jsx(V, { icon: Y[o], size: 15 }),
          /* @__PURE__ */ n.jsx("span", { className: "max-sm:hidden", children: P[o] })
        ] }, o))
      }
    ),
    a ? /* @__PURE__ */ n.jsxs(H, { children: [
      /* @__PURE__ */ n.jsxs(M, { size: "sm", variant: "ghost", className: "gap-1.5 text-xs", children: [
        /* @__PURE__ */ n.jsx(V, { icon: Lt, size: 14 }),
        "Copy from…"
      ] }),
      /* @__PURE__ */ n.jsx(H.Popover, { placement: "bottom start", children: /* @__PURE__ */ n.jsx(
        H.Menu,
        {
          "aria-label": "Copy layout from another device",
          onAction: (o) => a(String(o)),
          children: c.map((o) => /* @__PURE__ */ n.jsxs(H.Item, { id: o, textValue: `Copy from ${P[o]}`, children: [
            /* @__PURE__ */ n.jsx(V, { icon: Y[o], size: 15, className: "shrink-0" }),
            /* @__PURE__ */ n.jsxs(K, { children: [
              "Copy from ",
              P[o]
            ] })
          ] }, o))
        }
      ) })
    ] }) : null,
    r ? /* @__PURE__ */ n.jsxs(H, { children: [
      /* @__PURE__ */ n.jsxs(M, { size: "sm", variant: "ghost", className: "text-xs text-muted", children: [
        "Screen: ",
        s ? `Pinned (${P[s]})` : `Auto (${P[t]})`
      ] }),
      /* @__PURE__ */ n.jsx(H.Popover, { placement: "bottom start", children: /* @__PURE__ */ n.jsxs(
        H.Menu,
        {
          "aria-label": "Pin this screen to a device layout",
          onAction: (o) => {
            const d = String(o);
            r(d === "auto" ? null : d);
          },
          children: [
            /* @__PURE__ */ n.jsx(H.Item, { id: "auto", textValue: `Automatic (${P[t]})`, children: /* @__PURE__ */ n.jsxs(K, { children: [
              "Automatic (",
              P[t],
              ")"
            ] }) }),
            q.map((o) => /* @__PURE__ */ n.jsxs(H.Item, { id: o, textValue: `Pin to ${P[o]}`, children: [
              /* @__PURE__ */ n.jsx(V, { icon: Y[o], size: 15, className: "shrink-0" }),
              /* @__PURE__ */ n.jsxs(K, { children: [
                "Pin to ",
                P[o]
              ] })
            ] }, o))
          ]
        }
      ) })
    ] }) : null
  ] });
}
function Zt({
  scope: e,
  mode: t,
  onAdminTargetChange: s,
  onToggleShare: i,
  onForkToPersonal: r,
  onRevertToShared: a,
  onResetToAuto: c
}) {
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2 text-xs", children: [
    t ? /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-default/60 px-2.5 py-1 font-medium", children: [
      /* @__PURE__ */ n.jsxs("span", { children: [
        "Mode: ",
        t === "auto" ? "Auto" : "Custom"
      ] }),
      t === "custom" && c ? /* @__PURE__ */ n.jsxs(
        M,
        {
          size: "sm",
          variant: "ghost",
          onPress: c,
          className: "h-auto min-w-0 gap-1 px-1 py-0 text-xs text-[var(--accent)] hover:underline",
          children: [
            /* @__PURE__ */ n.jsx(V, { icon: Le, size: 12 }),
            /* @__PURE__ */ n.jsx("span", { children: "Use Auto" })
          ]
        }
      ) : null
    ] }) : null,
    e.isAdmin ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsxs("label", { className: "inline-flex items-center gap-2 cursor-pointer select-none", children: [
        /* @__PURE__ */ n.jsx(
          A,
          {
            size: "sm",
            isSelected: e.shareEnabled,
            onChange: () => i(!e.shareEnabled),
            "aria-label": "Share layout with all users",
            children: /* @__PURE__ */ n.jsx(A.Content, { children: /* @__PURE__ */ n.jsx(A.Control, { children: /* @__PURE__ */ n.jsx(A.Thumb, {}) }) })
          }
        ),
        /* @__PURE__ */ n.jsx("span", { className: "font-medium", children: "Share layout with all users" })
      ] }),
      e.shareEnabled && e.userId ? /* @__PURE__ */ n.jsxs(
        ee,
        {
          "aria-label": "Layout target",
          size: "sm",
          selectionMode: "single",
          disallowEmptySelection: !0,
          selectedKeys: /* @__PURE__ */ new Set([e.activeTarget]),
          onSelectionChange: (o) => {
            const d = [...o][0];
            d && s(d);
          },
          children: [
            /* @__PURE__ */ n.jsx(D, { id: "shared", children: "Shared" }),
            /* @__PURE__ */ n.jsx(D, { id: "personal", children: "My layout" })
          ]
        }
      ) : null
    ] }) : e.userId ? e.shareEnabled ? e.usingPersonalFork ? /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-2", children: [
      /* @__PURE__ */ n.jsx("span", { className: "rounded-full bg-default/60 px-2.5 py-1 font-medium", children: "My layout" }),
      /* @__PURE__ */ n.jsx(M, { size: "sm", variant: "ghost", onPress: a, className: "h-7 text-xs", children: "Revert to shared" })
    ] }) : /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-2", children: [
      /* @__PURE__ */ n.jsx("span", { className: "rounded-full bg-default/60 px-2.5 py-1 font-medium", children: "Shared layout" }),
      /* @__PURE__ */ n.jsx(M, { size: "sm", variant: "tertiary", onPress: r, className: "h-7 text-xs", children: "Customize my own" })
    ] }) : /* @__PURE__ */ n.jsx("span", { className: "rounded-full bg-default/60 px-2.5 py-1 font-medium", children: "My personal layout" }) : null
  ] });
}
function Ps({
  pageLabel: e,
  editingDevice: t,
  detectedDevice: s,
  pinnedDevice: i,
  scope: r,
  mode: a,
  isDirty: c,
  canUndo: o,
  canRedo: d,
  onUndo: u,
  onRedo: m,
  onCancel: l,
  onSave: b,
  onReset: k,
  onSelectEditingDevice: w,
  onSetPinnedDevice: j,
  onCopyFrom: C,
  onAdminTargetChange: x,
  onToggleShare: S,
  onForkToPersonal: N,
  onRevertToShared: T,
  onResetToAuto: R,
  primaryAction: L,
  extraActions: I,
  statusNote: Z
}) {
  const [z, h] = v.useState(!1);
  v.useEffect(() => {
    const $ = (O) => {
      const W = O.target;
      if (W && (W.tagName === "INPUT" || W.tagName === "TEXTAREA" || W.isContentEditable) || !(O.metaKey || O.ctrlKey) || O.altKey) return;
      const f = O.key.toLowerCase();
      f === "z" && !O.shiftKey ? o && (O.preventDefault(), u()) : (f === "z" && O.shiftKey || f === "y" && !O.shiftKey) && d && (O.preventDefault(), m());
    };
    return window.addEventListener("keydown", $), () => window.removeEventListener("keydown", $);
  }, [o, d, u, m]);
  const g = r.shareEnabled ? r.activeTarget === "shared" ? "Shared" : "My layout" : "Personal";
  return /* @__PURE__ */ n.jsx(
    "div",
    {
      role: "region",
      "aria-label": `Customize ${e}`,
      className: "fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-30 mx-auto max-w-4xl",
      children: /* @__PURE__ */ n.jsxs("div", { className: "pro-surface flex flex-col gap-2.5 rounded-[24px] p-2.5 shadow-[0_18px_48px_-12px_rgba(0,0,0,0.4)] ring-1 ring-black/10 backdrop-blur-xl dark:ring-white/15", children: [
        z ? /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-2.5 border-b border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] px-1 pb-2.5", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ n.jsxs("div", { className: "flex min-w-0 flex-col", children: [
              /* @__PURE__ */ n.jsxs("span", { className: "text-xs font-semibold", children: [
                "Customize ",
                e
              ] }),
              /* @__PURE__ */ n.jsx("span", { className: "text-[11px] text-muted", children: Z || `Editing ${P[t]} layout${i ? ` · Screen pinned (${P[i]})` : ""}. Nothing is saved until Save.` })
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
              I,
              k ? /* @__PURE__ */ n.jsxs(M, { size: "sm", variant: "ghost", onPress: k, className: "h-7 gap-1 text-xs", children: [
                /* @__PURE__ */ n.jsx(V, { icon: Le, size: 13 }),
                "Reset"
              ] }) : null
            ] })
          ] }),
          /* @__PURE__ */ n.jsx(
            Bt,
            {
              editingDevice: t,
              detectedDevice: s,
              pinnedDevice: i,
              onSelectEditingDevice: w,
              onSetPinnedDevice: j,
              onCopyFrom: C
            }
          ),
          /* @__PURE__ */ n.jsx(
            Zt,
            {
              scope: r,
              mode: a,
              onAdminTargetChange: x,
              onToggleShare: S,
              onForkToPersonal: N,
              onRevertToShared: T,
              onResetToAuto: R
            }
          )
        ] }) : null,
        /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
          L ? /* @__PURE__ */ n.jsxs(M, { size: "sm", variant: "tertiary", onPress: L.onPress, className: "h-9 shrink-0 gap-1.5 rounded-full px-3 text-xs font-semibold", children: [
            /* @__PURE__ */ n.jsx(V, { icon: L.icon, size: 15 }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              L.label,
              L.badge !== void 0 && L.badge !== "" && L.badge !== 0 ? ` (${L.badge})` : ""
            ] })
          ] }) : null,
          /* @__PURE__ */ n.jsxs("div", { className: "flex items-center gap-0.5", children: [
            /* @__PURE__ */ n.jsx(
              M,
              {
                isIconOnly: !0,
                size: "sm",
                variant: "ghost",
                isDisabled: !o,
                onPress: u,
                "aria-label": "Undo last edit",
                className: "size-9 min-w-0 rounded-full",
                children: /* @__PURE__ */ n.jsx(V, { icon: wt, size: 16 })
              }
            ),
            /* @__PURE__ */ n.jsx(
              M,
              {
                isIconOnly: !0,
                size: "sm",
                variant: "ghost",
                isDisabled: !d,
                onPress: m,
                "aria-label": "Redo last edit",
                className: "size-9 min-w-0 rounded-full",
                children: /* @__PURE__ */ n.jsx(V, { icon: St, size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ n.jsxs(
            M,
            {
              size: "sm",
              variant: z ? "secondary" : "ghost",
              onPress: () => h(($) => !$),
              "aria-expanded": z,
              "aria-label": "Device, sharing and reset options",
              className: ct("h-9 min-w-0 gap-1.5 rounded-full px-2.5 text-xs", z && "text-[var(--accent)]"),
              children: [
                /* @__PURE__ */ n.jsx(V, { icon: Y[t], size: 15 }),
                /* @__PURE__ */ n.jsx("span", { className: "hidden sm:inline", children: P[t] }),
                /* @__PURE__ */ n.jsxs("span", { className: "hidden md:inline text-muted", children: [
                  "· ",
                  a === "auto" ? "Auto" : "Custom",
                  " · ",
                  g
                ] }),
                /* @__PURE__ */ n.jsx(V, { icon: z ? ot : at, size: 13, className: "text-muted" })
              ]
            }
          ),
          /* @__PURE__ */ n.jsxs("div", { className: "ml-auto flex items-center gap-1.5", children: [
            /* @__PURE__ */ n.jsx(M, { size: "sm", variant: "ghost", onPress: l, className: "h-9 rounded-full px-3 text-xs", children: "Cancel" }),
            /* @__PURE__ */ n.jsx(M, { size: "sm", variant: "primary", onPress: b, isDisabled: !c, className: "h-9 rounded-full px-3.5 text-xs font-semibold", children: "Save" })
          ] })
        ] })
      ] })
    }
  );
}
function Vs({
  isOpen: e,
  onOpenChange: t,
  page: s = "overview",
  targetLabel: i,
  allowActiveOnly: r = !0,
  rules: a,
  onSave: c
}) {
  const { currentUser: o } = lt(), d = dt((f) => f.resolvedEntities), [u, m] = v.useState(!1), [l, b] = v.useState([]), [k, w] = v.useState(!1), [j, C] = v.useState(!1), [x, S] = v.useState([]), [N, T] = v.useState(""), [R, L] = v.useState(""), [I, Z] = v.useState("eq"), [z, h] = v.useState("");
  v.useEffect(() => {
    var E;
    if (!e) return;
    const f = xe(a);
    m(f.some((_) => _.kind === "active_only"));
    const y = f.find((_) => _.kind === "device");
    b(y ? [...y.devices] : []);
    const p = f.find((_) => _.kind === "user");
    w(!!(p != null && p.adminOnly)), C(!!(o != null && o.id && ((E = p == null ? void 0 : p.userIds) != null && E.includes(o.id)))), S(f.filter((_) => _.kind === "state" || _.kind === "numeric")), T(""), L(""), Z("eq"), h("");
  }, [e, a, o == null ? void 0 : o.id]);
  const g = v.useMemo(() => {
    const f = N.trim().toLowerCase(), y = Object.values(d);
    return (f ? y.filter((E) => E.entity_id.toLowerCase().includes(f) || E.name && E.name.toLowerCase().includes(f)) : y).slice(0, 12);
  }, [d, N]), $ = v.useMemo(() => {
    const f = [];
    return r && u && f.push({ kind: "active_only" }), l.length > 0 && l.length < q.length && f.push({ kind: "device", devices: l }), (k || j && (o != null && o.id)) && f.push({
      kind: "user",
      ...k ? { adminOnly: !0 } : {},
      ...j && (o != null && o.id) ? { userIds: [o.id] } : {}
    }), f.push(...x), xe(f);
  }, [r, u, l, k, j, o == null ? void 0 : o.id, x]), O = v.useMemo(() => (R || N).trim() ? I === "gt" || I === "lt" ? z.trim().length > 0 && Number.isFinite(Number(z)) : z.trim().length > 0 : !1, [R, N, I, z]), W = () => {
    const f = (R || N).trim();
    if (!(!f || !O)) {
      if (I === "gt" || I === "lt") {
        const y = Number(z);
        S((p) => [...p, { kind: "numeric", entityId: f, operator: I, threshold: y }]);
      } else
        S((y) => [...y, { kind: "state", entityId: f, operator: I, value: z.trim() }]);
      L(""), T(""), h("");
    }
  };
  return /* @__PURE__ */ n.jsx(
    ut,
    {
      isOpen: e,
      onOpenChange: t,
      page: s,
      size: "md",
      icon: pt,
      title: "Visibility rules",
      subtitle: `${i} · ${mt($)}`,
      children: /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-4 pb-2", children: [
        /* @__PURE__ */ n.jsx("p", { className: "rounded-2xl bg-default/40 px-3 py-2 text-xs text-muted", children: "All enabled conditions must match (AND). Everything stays visible in Edit Mode with a Conditional badge so you can always edit rules." }),
        r ? /* @__PURE__ */ n.jsxs("div", { className: "flex items-center justify-between gap-3 rounded-2xl bg-default/35 px-3.5 py-2.5", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ n.jsx("p", { className: "text-sm font-medium", children: "Show only when active" }),
            /* @__PURE__ */ n.jsx("p", { className: "text-xs text-muted", children: "Visible when on, open, playing, or showing an alert." })
          ] }),
          /* @__PURE__ */ n.jsx(A, { isSelected: u, onChange: m, "aria-label": "Show only when active", children: /* @__PURE__ */ n.jsx(A.Control, { children: /* @__PURE__ */ n.jsx(A.Thumb, {}) }) })
        ] }) : null,
        /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ n.jsx(K, { className: "text-xs font-semibold uppercase tracking-wide text-muted", children: "Show on devices" }),
            /* @__PURE__ */ n.jsx("span", { className: "text-xs text-muted", children: l.length === 0 ? "All devices" : `${l.length} selected` })
          ] }),
          /* @__PURE__ */ n.jsx(
            ee,
            {
              "aria-label": "Restrict to device types",
              size: "sm",
              selectionMode: "multiple",
              selectedKeys: new Set(l),
              onSelectionChange: (f) => {
                const y = [...f];
                b(y.length === q.length ? [] : y);
              },
              children: q.map((f) => /* @__PURE__ */ n.jsxs(D, { id: f, className: "gap-1.5 text-xs", children: [
                /* @__PURE__ */ n.jsx(V, { icon: Y[f], size: 14 }),
                P[f]
              ] }, f))
            }
          )
        ] }),
        /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl bg-default/35 px-3.5 py-2.5", children: [
          /* @__PURE__ */ n.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted", children: "User visibility" }),
          /* @__PURE__ */ n.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ n.jsx("span", { className: "text-sm", children: "Admins only" }),
            /* @__PURE__ */ n.jsx(A, { isSelected: k, onChange: w, "aria-label": "Restrict to admins only", children: /* @__PURE__ */ n.jsx(A.Control, { children: /* @__PURE__ */ n.jsx(A.Thumb, {}) }) })
          ] }),
          o != null && o.id ? /* @__PURE__ */ n.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ n.jsxs("span", { className: "text-sm", children: [
              "Only my account (",
              o.name,
              ")"
            ] }),
            /* @__PURE__ */ n.jsx(A, { isSelected: j, onChange: C, "aria-label": "Restrict to current user", children: /* @__PURE__ */ n.jsx(A.Control, { children: /* @__PURE__ */ n.jsx(A.Thumb, {}) }) })
          ] }) : null
        ] }),
        /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ n.jsx(K, { className: "text-xs font-semibold uppercase tracking-wide text-muted", children: "Entity state or numeric rules" }),
          x.length > 0 ? /* @__PURE__ */ n.jsx("div", { className: "flex flex-col gap-1.5", children: x.map((f, y) => /* @__PURE__ */ n.jsxs("div", { className: "flex items-center gap-2 rounded-xl bg-default/45 px-3 py-1.5 text-xs", children: [
            /* @__PURE__ */ n.jsxs("span", { className: "min-w-0 flex-1 truncate font-mono", children: [
              f.entityId,
              " ",
              f.kind === "state" ? f.operator === "eq" ? "=" : "≠" : f.operator === "gt" ? ">" : "<",
              " ",
              f.kind === "state" ? f.value : f.threshold
            ] }),
            /* @__PURE__ */ n.jsx(
              M,
              {
                isIconOnly: !0,
                size: "sm",
                variant: "ghost",
                "aria-label": `Remove condition for ${f.entityId}`,
                onPress: () => S((p) => p.filter((E, _) => _ !== y)),
                className: "size-7 min-w-0 text-danger",
                children: /* @__PURE__ */ n.jsx(V, { icon: $t, size: 14 })
              }
            )
          ] }, `${f.entityId}-${y}`)) }) : null,
          /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl border border-[color-mix(in_srgb,currentColor_12%,transparent)] p-3", children: [
            /* @__PURE__ */ n.jsx(
              be,
              {
                "aria-label": "Entity ID or search",
                value: R || N,
                onChange: (f) => {
                  L(""), T(f);
                },
                children: /* @__PURE__ */ n.jsx(U, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ n.jsx(U.Input, { placeholder: "Search entity (e.g. sun.sun, person.alex)…" }) })
              }
            ),
            !R && N.trim().length > 0 && g.length > 0 ? /* @__PURE__ */ n.jsx("div", { className: "flex max-h-32 flex-col gap-1 overflow-y-auto rounded-xl bg-default/40 p-1", children: g.map((f) => /* @__PURE__ */ n.jsxs(
              M,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  L(f.entity_id), T(f.entity_id), z || h(f.state);
                },
                className: "h-auto justify-between px-2 py-1 text-left text-xs font-normal",
                children: [
                  /* @__PURE__ */ n.jsx("span", { className: "truncate font-medium", children: f.name || f.entity_id }),
                  /* @__PURE__ */ n.jsx("span", { className: "ml-2 shrink-0 text-[11px] text-muted", children: f.state })
                ]
              },
              f.entity_id
            )) }) : null,
            /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ n.jsxs(
                ee,
                {
                  "aria-label": "Comparison operator",
                  size: "sm",
                  selectionMode: "single",
                  disallowEmptySelection: !0,
                  selectedKeys: /* @__PURE__ */ new Set([I]),
                  onSelectionChange: (f) => {
                    const y = [...f][0];
                    y && Z(y);
                  },
                  children: [
                    /* @__PURE__ */ n.jsx(D, { id: "eq", className: "px-2.5 text-xs", children: "State =" }),
                    /* @__PURE__ */ n.jsx(D, { id: "neq", className: "px-2.5 text-xs", children: "State ≠" }),
                    /* @__PURE__ */ n.jsx(D, { id: "gt", className: "px-2.5 text-xs", children: "Value >" }),
                    /* @__PURE__ */ n.jsx(D, { id: "lt", className: "px-2.5 text-xs", children: "Value <" })
                  ]
                }
              ),
              /* @__PURE__ */ n.jsx(
                be,
                {
                  "aria-label": "Comparison value",
                  value: z,
                  onChange: h,
                  className: "min-w-28 flex-1",
                  children: /* @__PURE__ */ n.jsx(U, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ n.jsx(U.Input, { placeholder: I === "gt" || I === "lt" ? "Number (e.g. 22)" : "State (e.g. home, on)" }) })
                }
              ),
              /* @__PURE__ */ n.jsxs(M, { size: "sm", variant: "secondary", isDisabled: !O, onPress: W, className: "gap-1 text-xs", children: [
                /* @__PURE__ */ n.jsx(V, { icon: ft, size: 14 }),
                "Add"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
          /* @__PURE__ */ n.jsx(
            M,
            {
              size: "sm",
              variant: "ghost",
              isDisabled: $.length === 0,
              onPress: () => {
                c([]), t(!1);
              },
              children: "Clear all"
            }
          ),
          /* @__PURE__ */ n.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ n.jsx(M, { size: "sm", variant: "ghost", onPress: () => t(!1), children: "Cancel" }),
            /* @__PURE__ */ n.jsx(
              M,
              {
                size: "sm",
                variant: "primary",
                onPress: () => {
                  c($), t(!1);
                },
                children: "Apply rules"
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
const ce = "had.pro.overviewDeviceType";
function qt() {
  try {
    const e = window.localStorage.getItem(ce);
    return e && q.includes(e) ? e : null;
  } catch {
    return null;
  }
}
function Ts() {
  const e = pe("(max-width: 767px)"), t = pe("(min-width: 768px) and (max-width: 1279px)"), s = e ? "phone" : t ? "tablet" : "desktop", [i, r] = v.useState(qt), a = v.useCallback((c) => {
    try {
      c ? window.localStorage.setItem(ce, c) : window.localStorage.removeItem(ce);
    } catch {
    }
    r(c);
  }, []);
  return { device: i ?? s, detected: s, pinned: i, setPinned: a };
}
const _s = ht((e) => ({
  editingPage: null,
  setEditingPage: (t) => e((s) => s.editingPage === t ? s : { editingPage: t })
}));
export {
  as as $,
  Pt as A,
  Me as B,
  Nt as C,
  Jt as D,
  B as E,
  ls as F,
  ds as G,
  fs as H,
  U as I,
  $s as J,
  bs as K,
  K as L,
  Ut as M,
  vs as N,
  It as O,
  Ps as P,
  ne as Q,
  us as R,
  cs as S,
  be as T,
  zs as U,
  Vs as V,
  Dt as W,
  gs as X,
  Q as Y,
  Es as Z,
  ks as _,
  _s as a,
  Le as a0,
  Vt as a1,
  ms as a2,
  ps as a3,
  js as a4,
  fe as a5,
  ws as a6,
  hs as a7,
  xs as a8,
  Ft as a9,
  Ms as aa,
  ns as b,
  ts as c,
  q as d,
  os as e,
  rs as f,
  P as g,
  Qt as h,
  es as i,
  $t as j,
  Lt as k,
  X as l,
  ys as m,
  Oe as n,
  Os as o,
  ss as p,
  Is as q,
  is as r,
  Cs as s,
  Ls as t,
  Ts as u,
  Ns as v,
  Ss as w,
  de as x,
  Ot as y,
  _t as z
};
