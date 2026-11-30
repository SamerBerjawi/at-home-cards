import { bF as tt, r as f, c4 as G, cc as $e, b$ as nt, e1 as st, c2 as at, c8 as it, ce as Ce, c5 as Ne, cf as O, cg as Se, ch as rt, ci as ot, cj as lt, ck as ct, cl as dt, cm as ut, c9 as mt, ca as pt, cb as ft, bG as ht, cd as xt, j as a, cn as Pe, co as Me, cp as Ie, cq as gt, d as Re, e as bt, b6 as q, e2 as ye, e3 as yt, h as vt, a9 as I, a as w, bp as X, c as y, bH as M, bT as kt, bV as jt, br as Te, bL as _t, a8 as wt, bU as $t, dd as C, bC as Ct, I as Nt, b as St, C as Pt } from "./cards-aXw9WrXM.js";
import { S as Mt } from "./index-BWwosLnL.js";
import { R as It } from "./RepeatOne01Icon-Cjax8GcI.js";
import { V as Ee } from "./VolumeHighIcon-Mfjv3Rgz.js";
import { i as Ae } from "./useProEditChrome-CT-9wy8P.js";
import { $ as Rt } from "./index-jQeUCGq6.js";
import { B as ne } from "./Boxed-Bxok_vlF.js";
import { C as Tt, S as B, A as V, R as Et, L as At } from "./CustomPage-Cw5Mztr1.js";
const Ot = tt({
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
}), Vt = /* @__PURE__ */ new WeakMap();
function Oe(e, t, n) {
  let { labelProps: s, inputProps: i, descriptionProps: r, errorMessageProps: o, isSelected: d, isPressed: c, isDisabled: l, isReadOnly: u, isInvalid: m, validationErrors: x, validationDetails: h } = Rt(e, t, n), { isIndeterminate: b } = e;
  return f.useEffect(() => {
    n.current && (n.current.indeterminate = !!b);
  }), {
    labelProps: G(s, f.useMemo(() => ({
      // Prevent label from being focused when mouse down on it.
      // Note, this does not prevent the input from being focused in the `click` event.
      onMouseDown: (v) => v.preventDefault()
    }), [])),
    inputProps: i,
    descriptionProps: r,
    errorMessageProps: o,
    isSelected: d,
    isPressed: c,
    isDisabled: l,
    isReadOnly: u,
    isInvalid: m,
    validationErrors: x,
    validationDetails: h
  };
}
function Lt(e, t, n) {
  const s = $e({
    isReadOnly: e.isReadOnly || t.isReadOnly,
    isSelected: t.isSelected(e.value),
    defaultSelected: t.defaultValue.includes(e.value),
    onChange(v) {
      v ? t.addValue(e.value) : t.removeValue(e.value), e.onChange && e.onChange(v);
    }
  });
  let { name: i, form: r, descriptionId: o, errorMessageId: d, validationBehavior: c } = Vt.get(t);
  c = e.validationBehavior ?? c;
  let { realtimeValidation: l } = nt({
    ...e,
    value: s.isSelected,
    // Server validation is handled at the group level.
    name: void 0,
    validationBehavior: "aria"
  }), u = f.useRef(st), m = () => {
    t.setInvalid(e.value, l.isInvalid ? l : u.current);
  };
  f.useEffect(m);
  let x = t.realtimeValidation.isInvalid ? t.realtimeValidation : l, h = c === "native" ? t.displayValidation : x, b = Oe({
    ...e,
    isReadOnly: e.isReadOnly || t.isReadOnly,
    isDisabled: e.isDisabled || t.isDisabled,
    name: e.name || i,
    form: e.form || r,
    isRequired: e.isRequired ?? t.isRequired,
    validationBehavior: c,
    [at]: {
      realtimeValidation: x,
      displayValidation: h,
      resetValidation: t.resetValidation,
      commitValidation: t.commitValidation,
      updateValidation(v) {
        u.current = v, m();
      }
    }
  }, s, n);
  return {
    ...b,
    inputProps: {
      ...b.inputProps,
      "aria-describedby": [
        b.inputProps["aria-describedby"],
        t.isInvalid ? d : null,
        o
      ].filter(Boolean).join(" ") || void 0
    }
  };
}
const Dt = /* @__PURE__ */ f.createContext(null), Ve = /* @__PURE__ */ f.createContext(null), Le = /* @__PURE__ */ f.createContext(null), zt = /* @__PURE__ */ f.forwardRef(function(t, n) {
  let { inputRef: s = null, ...i } = t;
  [t, n] = it(i, n, Dt);
  let r = f.useContext(Ve), [o, d] = qt(t, s), { descriptionProps: c, errorMessageProps: l, isSelected: u, isDisabled: m, isReadOnly: x, isInvalid: h, validationDetails: b, validationErrors: v } = o, N = Ce({
    ...t,
    defaultClassName: "react-aria-CheckboxField",
    values: {
      isSelected: u,
      isIndeterminate: t.isIndeterminate || !1,
      isDisabled: m,
      isReadOnly: x,
      isInvalid: h,
      isRequired: t.isRequired || !1
    }
  }), j = Ne(t, {
    global: !0
  });
  return delete j.id, delete j.onClick, /* @__PURE__ */ O.createElement(Se.div, {
    ...G(j, N),
    ref: n,
    slot: t.slot || void 0,
    "data-selected": u || void 0,
    "data-indeterminate": t.isIndeterminate || void 0,
    "data-disabled": m || void 0,
    "data-readonly": x || void 0,
    "data-invalid": h || void 0,
    "data-required": t.isRequired || void 0
  }, /* @__PURE__ */ O.createElement(rt, {
    values: [
      [
        Le,
        {
          ...o,
          inputRef: d,
          defaultClassName: "react-aria-CheckboxButton",
          isIndeterminate: t.isIndeterminate,
          isRequired: t.isRequired
        }
      ],
      [
        ot,
        {
          slots: {
            description: c,
            errorMessage: l
          }
        }
      ],
      // In a CheckboxGroup, validation is handled at the group level instead of repeated on each checkbox.
      [
        lt,
        r ? null : {
          isInvalid: h,
          validationDetails: b,
          validationErrors: v
        }
      ]
    ]
  }, N.children));
});
function qt(e, t) {
  let { validationBehavior: n } = mt(pt) || {}, s = e.validationBehavior ?? n ?? "native", i = f.useContext(Ve), r = ft(f.useMemo(() => ht(t, e.inputRef !== void 0 ? e.inputRef : null), [
    t,
    e.inputRef
  ])), o = {
    ...xt(e),
    children: typeof e.children == "function" ? !0 : e.children,
    value: e.value,
    validationBehavior: s
  };
  return [
    i ? Lt(o, i, r) : Oe(o, $e(e), r),
    r
  ];
}
const Ft = /* @__PURE__ */ f.forwardRef(function(t, n) {
  let { labelProps: s, inputProps: i, isSelected: r, isDisabled: o, isReadOnly: d, isPressed: c, isInvalid: l, inputRef: u, defaultClassName: m, isIndeterminate: x, isRequired: h } = f.useContext(Le), { isFocused: b, isFocusVisible: v, focusProps: N } = ct(), j = o || d, { hoverProps: k, isHovered: T } = dt({
    ...t,
    isDisabled: j
  }), A = Ce({
    ...t,
    defaultClassName: m,
    values: {
      isSelected: r,
      isIndeterminate: x || !1,
      isPressed: c,
      isHovered: T,
      isFocused: b,
      isFocusVisible: v,
      isDisabled: o,
      isReadOnly: d,
      isInvalid: l,
      isRequired: h || !1
    }
  }), R = Ne(t, {
    global: !0
  });
  return delete R.id, delete R.onClick, /* @__PURE__ */ O.createElement(Se.label, {
    ...G(R, s, k, A),
    ref: n,
    slot: t.slot || void 0,
    "data-selected": r || void 0,
    "data-indeterminate": x || void 0,
    "data-pressed": c || void 0,
    "data-hovered": T || void 0,
    "data-focused": b || void 0,
    "data-focus-visible": v || void 0,
    "data-disabled": o || void 0,
    "data-readonly": d || void 0,
    "data-invalid": l || void 0,
    "data-required": h || void 0
  }, /* @__PURE__ */ O.createElement(ut, {
    elementType: "span"
  }, /* @__PURE__ */ O.createElement("input", {
    ...G(i, N),
    ref: u
  })), A.children);
}), Ut = /* @__PURE__ */ f.createContext({}), Ht = {
  elementType: "span"
}, Y = /* @__PURE__ */ f.createContext({}), oe = ({
  children: e,
  className: t,
  variant: n,
  ...s
}) => {
  const i = f.use(Ut), r = n ?? i.variant, o = O.useMemo(() => Ot({
    variant: r
  }), [r]);
  return /* @__PURE__ */ a.jsx(zt, {
    "data-slot": "checkbox",
    ...s,
    className: Pe(t, o.base()),
    children: (d) => /* @__PURE__ */ a.jsx(Y, {
      value: {
        slots: o,
        state: d
      },
      children: typeof e == "function" ? e(d) : e
    })
  });
};
oe.displayName = "HeroUI.Checkbox";
const De = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: s
  } = f.use(Y);
  return /* @__PURE__ */ a.jsx(Ft, {
    "data-slot": "checkbox-content",
    ...n,
    className: Pe(t, s == null ? void 0 : s.content()),
    children: (i) => /* @__PURE__ */ a.jsx(gt, {
      value: Ht,
      children: typeof e == "function" ? e(i) : e
    })
  });
};
De.displayName = "HeroUI.Checkbox.Content";
const ze = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: s
  } = f.use(Y);
  return /* @__PURE__ */ a.jsx(Me.span, {
    className: Ie(s == null ? void 0 : s.control, t),
    "data-slot": "checkbox-control",
    ...n,
    children: e
  });
};
ze.displayName = "HeroUI.Checkbox.Control";
const qe = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: s,
    state: i
  } = f.use(Y), r = i == null ? void 0 : i.isSelected, o = i == null ? void 0 : i.isIndeterminate, d = typeof e == "function" ? e(i ?? {}) : e || /* @__PURE__ */ a.jsxs(a.Fragment, {
    children: [/* @__PURE__ */ a.jsx("svg", {
      "aria-hidden": "true",
      "data-slot": "checkbox-default-indicator--checkmark",
      fill: "none",
      role: "presentation",
      stroke: "currentColor",
      strokeDasharray: 22,
      strokeDashoffset: r ? 44 : 66,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      viewBox: "0 0 17 18",
      children: /* @__PURE__ */ a.jsx("polyline", {
        points: "1 9 7 14 15 4"
      })
    }), o ? /* @__PURE__ */ a.jsx("svg", {
      "aria-hidden": "true",
      "data-slot": "checkbox-default-indicator--indeterminate",
      fill: "none",
      role: "presentation",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeWidth: 3,
      viewBox: "0 0 24 24",
      children: /* @__PURE__ */ a.jsx("line", {
        x1: "21",
        x2: "3",
        y1: "12",
        y2: "12"
      })
    }) : null]
  });
  return /* @__PURE__ */ a.jsx(Me.span, {
    "aria-hidden": "true",
    className: Ie(s == null ? void 0 : s.indicator, t),
    "data-slot": "checkbox-indicator",
    ...n,
    children: d
  });
};
qe.displayName = "HeroUI.Checkbox.Indicator";
const W = Object.assign(oe, {
  Root: oe,
  Content: De,
  Control: ze,
  Indicator: qe
}), Fe = [
  ["path", { d: "M4.5 18C3.96555 17.8228 3.53433 17.5662 3.17157 17.1945C2 15.994 2 14.0618 2 10.1975C2 6.33316 2 4.40099 3.17157 3.2005C4.34315 2 6.22876 2 10 2H14C17.7712 2 19.6569 2 20.8284 3.2005C22 4.40099 22 6.33316 22 10.1975C22 14.0618 22 15.994 20.8284 17.1945C20.4657 17.5662 20.0345 17.8228 19.5 18", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M8.91499 16.7661C10.1081 15.0762 10.7046 14.2312 11.5143 14.0528C11.8336 13.9824 12.1664 13.9824 12.4857 14.0528C13.2954 14.2312 13.8919 15.0762 15.085 16.7661C16.4811 18.7436 17.1791 19.7324 16.9605 20.5425C16.875 20.8594 16.7031 21.151 16.4611 21.3897C15.8425 22 14.5617 22 12 22C9.43831 22 8.15747 22 7.5389 21.3897C7.29691 21.151 7.12502 20.8594 7.03949 20.5425C6.82085 19.7324 7.5189 18.7436 8.91499 16.7661Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], Bt = [
  ["circle", { cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Wt = [
  ["path", { d: "M4.51555 17C3.55827 15.5699 3 13.8501 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 13.8501 20.4417 15.5699 19.4845 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 16C10.3431 16 9 14.6569 9 13V11C9 9.34315 10.3431 8 12 8C13.6569 8 15 9.34315 15 11V13C15 14.6569 13.6569 16 12 16Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 16L12 20", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 19L10 21H14L12 19Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], Gt = [
  ["path", { d: "M14 6H10C6.22876 6 4.34315 6 3.17157 7.17157C2 8.34315 2 10.2288 2 14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14C22 10.2288 22 8.34315 20.8284 7.17157C19.6569 6 17.7712 6 14 6Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17.4635 12.0003C18.5679 13.9132 17.9125 16.3591 15.9997 17.4635C14.0868 18.5679 11.6409 17.9125 10.5365 15.9997M17.4635 12.0003C16.3591 10.0875 13.9132 9.43209 12.0003 10.5365C10.0875 11.6409 9.43209 14.0868 10.5365 15.9997M17.4635 12.0003L10.5365 15.9997", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M17 2L6.5 6", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M6.125 10H6M6.25 10C6.25 10.1381 6.13807 10.25 6 10.25C5.86193 10.25 5.75 10.1381 5.75 10C5.75 9.86193 5.86193 9.75 6 9.75C6.13807 9.75 6.25 9.86193 6.25 10Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], Kt = [
  ["path", { d: "M20.5 13.5V10.5C20.5 6.74142 20.5 4.86213 19.4472 3.60746C19.2788 3.40678 19.0932 3.22119 18.8925 3.0528C17.6379 2 15.7586 2 12 2C8.24142 2 6.36213 2 5.10746 3.0528C4.90678 3.22119 4.72119 3.40678 4.5528 3.60746C3.5 4.86213 3.5 6.74142 3.5 10.5V13.5C3.5 17.2586 3.5 19.1379 4.5528 20.3925C4.72119 20.5932 4.90678 20.7788 5.10746 20.9472C6.36213 22 8.24142 22 12 22C15.7586 22 17.6379 22 18.8925 20.9472C19.0932 20.7788 19.2788 20.5932 19.4472 20.3925C20.5 19.1379 20.5 17.2586 20.5 13.5Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15.5 15C15.5 16.933 13.933 18.5 12 18.5C10.067 18.5 8.5 16.933 8.5 15C8.5 13.067 10.067 11.5 12 11.5C13.933 11.5 15.5 13.067 15.5 15Z", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M13.5 7C13.5 7.82843 12.8284 8.5 12 8.5C11.1716 8.5 10.5 7.82843 10.5 7C10.5 6.17157 11.1716 5.5 12 5.5C12.8284 5.5 13.5 6.17157 13.5 7Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }]
], Ue = [
  ["path", { d: "M18 14.8135V9.18646C18 6.04126 18 4.46866 17.074 4.0773C16.1481 3.68593 15.0583 4.79793 12.8787 7.02192C11.7499 8.17365 11.1059 8.42869 9.5 8.42869C8.3879 8.42869 7.02749 8.28131 6.33706 9.33566C6 9.85038 6 10.5669 6 12C6 13.4331 6 14.1496 6.33706 14.6643C7.02749 15.7187 8.3879 15.5713 9.5 15.5713C11.106 15.5713 11.7499 15.8264 12.8787 16.9781C15.0583 19.2021 16.1481 20.3141 17.074 19.9227C18 19.5313 18 17.9587 18 14.8135Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Q = (e) => e.state === "playing" || e.state === "paused";
function ue(e, t) {
  const n = e.media;
  if (!n || n.position === null) return null;
  const s = e.state === "playing" && n.positionAt !== null ? (t - n.positionAt) / 1e3 : 0;
  return n.duration !== null ? Math.min(n.duration, n.position + s) : n.position + s;
}
function Zt(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const s of e) {
    if (t.has(s.id)) continue;
    const i = [s, ...s.group.map((r) => e.find((o) => o.id === r)).filter((r) => !!r && !t.has(r.id))];
    i.forEach((r) => t.add(r.id)), n.push(i);
  }
  return n;
}
function F(e) {
  const t = e.map((n) => n.room ?? n.name);
  return t.length <= 2 ? t.join(" + ") : `${t[0]} + ${t.length - 1}`;
}
function Jt(e, t) {
  const n = t ? e.players.find((i) => i.id === t) : null;
  if (n) return n;
  const s = (i) => (i.state === "playing" ? 0 : i.state === "paused" ? 1 : 2) + (i.kind === "tv" ? 0.5 : 0);
  return [...e.players].filter((i) => i.state !== "unavailable").sort((i, r) => s(i) - s(r))[0] ?? null;
}
function Xt(e, t) {
  const n = (i) => i.can.browse || i.kind === "tv" && i.sources.length > 0;
  if (!t || n(t)) return t;
  const s = (i) => i.state === "playing" ? 0 : i.state === "paused" ? 1 : 2;
  return [...e.players].filter((i) => n(i) && i.state !== "unavailable").sort((i, r) => s(i) - s(r))[0] ?? t;
}
function le(e) {
  if (e === null || !Number.isFinite(e)) return "";
  const t = Math.max(0, Math.round(e)), n = Math.floor(t / 3600), s = Math.floor(t % 3600 / 60), i = String(t % 60).padStart(2, "0");
  return n ? `${n}:${String(s).padStart(2, "0")}:${i}` : `${s}:${i}`;
}
function He(e, t) {
  const n = (e == null ? void 0 : e.hue) ?? null;
  return n === null ? { deep: t ? "hsl(240 6% 16%)" : "hsl(240 8% 92%)", soft: t ? "hsl(240 6% 22%)" : "hsl(240 10% 96%)", hue: null } : t ? { deep: `hsl(${n} 45% 20%)`, soft: `hsl(${n} 40% 30%)`, hue: n } : { deep: `hsl(${n} 55% 82%)`, soft: `hsl(${n} 60% 93%)`, hue: n };
}
function Yt(e, t, n) {
  const s = e.now, i = e.players.find((c) => c.id === t);
  if (!i) return e;
  const r = /* @__PURE__ */ new Set([t, ...i.group]), o = (c) => ({ ...e, players: e.players.map((l) => r.has(l.id) ? c(l) : l) }), d = (c) => c.media ? { ...c.media, position: ue(c, s), positionAt: s } : null;
  switch (n.type) {
    case "play-pause":
      return o((c) => ({ ...c, media: d(c), state: c.state === "playing" ? "paused" : c.media ? "playing" : c.state }));
    case "next":
    case "prev": {
      const c = i.queue;
      if (!c.length) return o((m) => m.media ? { ...m, media: { ...m.media, position: 0, positionAt: s } } : m);
      const l = n.type === "next" ? c[0] : c[c.length - 1], u = n.type === "next" ? c.slice(1) : c.slice(0, -1);
      return o((m) => ({ ...m, state: "playing", queue: u, media: ve(l, s) }));
    }
    case "seek":
      return o((c) => c.media ? { ...c, media: { ...c.media, position: n.seconds, positionAt: s } } : c);
    case "volume":
      return { ...e, players: e.players.map((c) => c.id === t ? { ...c, volume: n.pct, muted: !1 } : c) };
    case "mute":
      return { ...e, players: e.players.map((c) => c.id === t ? { ...c, muted: n.muted } : c) };
    case "shuffle":
      return o((c) => ({ ...c, shuffle: n.on }));
    case "repeat":
      return o((c) => ({ ...c, repeat: n.mode }));
    case "power":
      return { ...e, players: e.players.map((c) => c.id === t ? { ...c, state: n.on ? "idle" : "off", media: n.on ? c.media : null } : c) };
    case "source":
      return { ...e, players: e.players.map((c) => c.id === t ? { ...c, source: n.source, state: "playing", media: { kind: "app", title: n.source, subtitle: null, album: null, art: { src: null, hue: null }, app: n.source, duration: null, position: null, positionAt: null } } : c) };
    case "group": {
      const c = new Set(n.with.filter((l) => l !== t));
      return {
        ...e,
        players: e.players.map((l) => l.id === t ? { ...l, group: [...c] } : c.has(l.id) ? { ...l, group: [t, ...[...c].filter((u) => u !== l.id)], state: i.state, media: i.media, queue: i.queue, shuffle: i.shuffle, repeat: i.repeat } : i.group.includes(l.id) ? { ...l, group: [], state: "idle", media: null, queue: [] } : l)
      };
    }
    case "play-item":
      return o((c) => ({ ...c, state: "playing", media: { kind: n.item.kind === "radio" || n.item.kind === "podcast" ? n.item.kind : "music", title: n.item.kind === "radio" ? n.item.title : `${n.item.title}`, subtitle: n.item.subtitle, album: n.item.kind === "album" ? n.item.title : null, art: n.item.art, app: null, duration: n.item.kind === "radio" ? null : 214, position: 0, positionAt: s } }));
    case "play-track":
      return o((c) => ({ ...c, state: "playing", media: ve(n.track, s), queue: c.queue.filter((l) => l.id !== n.track.id) }));
  }
}
const ve = (e, t) => ({ kind: "music", title: e.title, subtitle: e.artist, album: null, art: e.art, app: null, duration: e.duration, position: 0, positionAt: t });
function me(e, t, n = 0) {
  const s = `hsl(${e} 70% 58%)`, i = `hsl(${(e + 35) % 360} 75% 38%)`, r = `hsl(${(e + 340) % 360} 85% 78%)`, o = (l) => (n * 9301 + l * 49297) % 233280 / 233280, d = {
    rings: [0, 1, 2, 3, 4].map((l) => `<circle cx="${150 + o(l) * 30 - 15}" cy="${150 + o(l + 7) * 30 - 15}" r="${120 - l * 22}" fill="none" stroke="${l % 2 ? r : "white"}" stroke-opacity="${0.25 + l * 0.12}" stroke-width="10"/>`).join(""),
    waves: [0, 1, 2, 3].map((l) => `<path d="M0 ${110 + l * 40} C 80 ${70 + l * 40 + o(l) * 40}, 200 ${150 + l * 40 - o(l + 3) * 40}, 300 ${100 + l * 40}" fill="none" stroke="${l % 2 ? r : "white"}" stroke-opacity="0.55" stroke-width="16" stroke-linecap="round"/>`).join(""),
    sun: `<circle cx="150" cy="${130 + o(1) * 30}" r="78" fill="${r}"/><rect y="190" width="300" height="110" fill="${i}"/>${[0, 1, 2].map((l) => `<rect x="0" y="${208 + l * 24}" width="300" height="8" fill="${r}" opacity="${0.5 - l * 0.12}"/>`).join("")}`,
    bars: Array.from({ length: 9 }, (l, u) => `<rect x="${24 + u * 29}" y="${240 - (60 + o(u) * 150)}" width="18" height="${60 + o(u) * 150}" rx="9" fill="${u % 3 ? "white" : r}" opacity="0.8"/>`).join(""),
    grid: Array.from({ length: 16 }, (l, u) => `<rect x="${30 + u % 4 * 62}" y="${30 + Math.floor(u / 4) * 62}" width="54" height="54" rx="${o(u) > 0.5 ? 27 : 8}" fill="${o(u + 2) > 0.6 ? r : "white"}" opacity="${0.25 + o(u + 5) * 0.6}"/>`).join(""),
    blob: `<path d="M150 40 C 230 40, 270 110, 250 170 S 170 270, 110 250 S 30 160, 60 100 S 100 40, 150 40 Z" fill="${r}" opacity="0.85"/><circle cx="${110 + o(2) * 80}" cy="${120 + o(3) * 60}" r="34" fill="white" opacity="0.7"/>`,
    stripes: Array.from({ length: 7 }, (l, u) => `<rect x="-60" y="${u * 52 - 20}" width="420" height="22" fill="${u % 2 ? r : "white"}" opacity="0.45" transform="rotate(-24 150 150)"/>`).join(""),
    dots: Array.from({ length: 24 }, (l, u) => `<circle cx="${20 + o(u) * 260}" cy="${20 + o(u + 30) * 260}" r="${6 + o(u + 60) * 26}" fill="${u % 3 ? "white" : r}" opacity="${0.3 + o(u + 90) * 0.6}"/>`).join("")
  }, c = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s}"/><stop offset="1" stop-color="${i}"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/>${d[t]}</svg>`;
  return { src: `data:image/svg+xml;utf8,${encodeURIComponent(c)}`, hue: e };
}
const Be = new Date(2026, 10, 27, 20, 40).getTime(), L = (e, t, n, s, i, r) => ({ id: e, title: t, artist: n, art: me(s, i, e.length), duration: r }), Qt = [
  L("q1", "Copper Skies", "Lumen Fold", 28, "sun", 223),
  L("q2", "Undertow", "Marigold Static", 200, "waves", 254),
  L("q3", "Paper Planets", "The Quiet Harbour", 280, "rings", 198),
  L("q4", "Late Tram", "Nadia Veil", 150, "stripes", 241),
  L("q5", "Glasshouse", "Lumen Fold", 340, "blob", 187)
], K = (e = {}) => ({ seek: !0, skip: !0, volume: !0, shuffle: !0, repeat: !0, group: !0, browse: !0, power: !1, ...e });
function ke() {
  const e = (i, r, o = "HomePod mini") => ({
    id: i,
    name: `${r} HomePod`,
    room: r,
    kind: "speaker",
    platform: "apple_tv",
    model: o,
    state: "idle",
    media: null,
    volume: 35,
    muted: !1,
    shuffle: !1,
    repeat: "off",
    queue: [],
    group: [],
    joinable: [],
    sources: [],
    source: null,
    can: K({ shuffle: !0, repeat: !0 })
  }), t = (i, r) => ({
    id: i,
    name: `${r} Apple TV`,
    room: r,
    kind: "tv",
    platform: "apple_tv",
    model: "Apple TV 4K",
    state: "idle",
    media: null,
    volume: null,
    muted: !1,
    shuffle: null,
    repeat: null,
    queue: [],
    group: [],
    joinable: [],
    sources: ["TV", "Music", "Photos", "Arcade", "Fitness", "Podcasts"],
    source: null,
    can: K({ volume: !1, shuffle: !1, repeat: !1, group: !1, power: !0 })
  }), n = [e("hp-living", "Living room", "HomePod"), e("hp-kitchen", "Kitchen"), e("hp-bedroom", "Bedroom"), t("tv-living", "Living room"), t("tv-den", "Den")], s = n.filter((i) => i.kind === "speaker").map((i) => i.id);
  return n.map((i) => i.kind === "speaker" ? { ...i, joinable: s.filter((r) => r !== i.id) } : i);
}
function en() {
  return [
    { id: "sonos-office", name: "Office Sonos", room: "Office", kind: "speaker", platform: "sonos", model: "Sonos Era 100", state: "idle", media: null, volume: 28, muted: !1, shuffle: !1, repeat: "off", queue: [], group: [], joinable: ["ma-garage"], sources: ["Line-in"], source: null, can: K() },
    { id: "ma-garage", name: "Garage", room: "Garage", kind: "speaker", platform: "music_assistant", model: "Music Assistant", state: "idle", media: null, volume: 50, muted: !1, shuffle: !1, repeat: "off", queue: [], group: [], joinable: ["sonos-office"], sources: [], source: null, can: K() }
  ];
}
const tn = (e, t, n, s, i, r, o) => ({ kind: "music", title: e, subtitle: t, album: n, art: me(s, i, e.length), app: null, duration: r, position: o, positionAt: Be });
function nn(e) {
  const t = (s, i, r, o, d, c, l = null) => ({ id: s, title: i, subtitle: r, art: me(d, c, s.length * 3), kind: o, contentId: o === "app" ? null : `library://${o}/${s}`, contentType: o === "app" ? null : o === "radio" ? "radio" : o === "playlist" ? "playlist" : "music", on: l }), n = [
    {
      id: "recent",
      kind: "recent",
      title: "Recently played",
      items: [
        t("r1", "Slow Morning", "Playlist · you", "playlist", 32, "sun"),
        t("r2", "Harbour Lights", "The Quiet Harbour", "album", 205, "waves"),
        t("r3", "Night Shift", "Nadia Veil", "album", 265, "rings"),
        t("r4", "Kitchen Radio", "Station", "radio", 12, "bars"),
        t("r5", "Focus Flow", "Playlist", "playlist", 165, "grid"),
        t("r6", "Fieldnotes", "Podcast", "podcast", 45, "dots"),
        t("r7", "Velvet Static", "Marigold Static", "album", 320, "blob"),
        t("r8", "Sunday Dinner", "Playlist · you", "playlist", 18, "stripes")
      ]
    },
    {
      id: "playlists",
      kind: "playlists",
      title: "Your playlists",
      items: [
        t("p1", "Slow Morning", "42 songs", "playlist", 32, "sun"),
        t("p2", "Run Club", "58 songs", "playlist", 350, "stripes"),
        t("p3", "Focus Flow", "120 songs", "playlist", 165, "grid"),
        t("p4", "Sunday Dinner", "37 songs", "playlist", 18, "stripes"),
        t("p5", "Kids in the car", "64 songs", "playlist", 55, "dots"),
        t("p6", "Late Night", "29 songs", "playlist", 250, "rings")
      ]
    },
    {
      id: "radio",
      kind: "radio",
      title: "Radio",
      items: [
        t("s1", "City FM", "News and talk", "radio", 210, "bars"),
        t("s2", "Kitchen Radio", "Easy listening", "radio", 12, "bars"),
        t("s3", "Lowlands Jazz", "Jazz", "radio", 280, "waves"),
        t("s4", "Classic North", "Classical", "radio", 45, "rings")
      ]
    },
    {
      id: "apps",
      kind: "apps",
      title: "On the TV",
      items: [
        t("a1", "TV", "Apple TV", "app", 220, "grid", ["tv-living", "tv-den"]),
        t("a2", "Fitness", "Apple TV", "app", 140, "rings", ["tv-living", "tv-den"]),
        t("a3", "Photos", "Apple TV", "app", 30, "blob", ["tv-living", "tv-den"]),
        t("a4", "Arcade", "Apple TV", "app", 300, "dots", ["tv-living", "tv-den"])
      ]
    }
  ];
  return n;
}
function sn(e) {
  const t = e === "mixed" ? [...ke(), ...en()] : ke();
  return ((s, i) => {
    const r = t.findIndex((o) => o.id === s);
    r >= 0 && (t[r] = { ...t[r], ...i });
  })("hp-living", { state: "playing", volume: 42, media: tn("Neon Harbour", "The Paper Lanterns", "Tidewater", 262, "waves", 236, 71), queue: Qt }), { now: Be + 0, players: t, shelves: nn(e === "mixed") };
}
const S = {
  SEEK: 2,
  VOLUME_SET: 4,
  VOLUME_MUTE: 8,
  PREVIOUS: 16,
  NEXT: 32,
  TURN_ON: 128,
  TURN_OFF: 256,
  SHUFFLE_SET: 32768,
  BROWSE_MEDIA: 131072,
  REPEAT_SET: 262144,
  GROUPING: 524288
}, P = (e, t) => (e & t) === t, an = /* @__PURE__ */ new Set(["webostv", "samsungtv", "androidtv", "androidtv_remote", "braviatv", "roku", "philips_js", "vizio", "panasonic_viera", "hisense_aehw4a1"]);
function rn(e, t) {
  var s, i;
  const n = `${((s = e.device) == null ? void 0 : s.model) ?? ""} ${((i = e.device) == null ? void 0 : i.name) ?? ""}`;
  return /homepod/i.test(n) ? "speaker" : e.attributes.device_class === "tv" || an.has(t) || /apple tv|\btv\b|chromecast|google tv|shield/i.test(n) ? "tv" : "speaker";
}
function on(e) {
  return e === "playing" || e === "buffering" ? "playing" : e === "paused" ? "paused" : e === "off" ? "off" : e === "unavailable" || e === "unknown" ? "unavailable" : "idle";
}
function ln(e, t, n) {
  const s = e.toLowerCase();
  return s === "podcast" || /podcast/i.test(String(n.app_name ?? "")) ? "podcast" : s === "tvshow" || s === "episode" || s === "season" ? "tv" : s === "movie" || s === "video" ? "movie" : s === "channel" || s === "radio" || /radio/i.test(String(n.app_name ?? "")) ? "radio" : s === "app" || !s && t === "tv" ? "app" : s === "music" || s === "track" || s === "album" || s === "playlist" ? "music" : t === "tv" ? "tv" : "music";
}
const Z = (e) => typeof e == "number" && Number.isFinite(e) ? e : typeof e == "string" && e.trim() !== "" && Number.isFinite(Number(e)) ? Number(e) : null, $ = (e) => typeof e == "string" && e.trim() ? e.trim() : null;
function cn(e, t, n) {
  const s = e.attributes, i = $(s.media_title) ?? $(s.app_name) ?? $(s.source) ?? (e.name || $(s.friendly_name) || e.entity_id), r = n.image($(s.entity_picture_local) ?? $(s.entity_picture)), o = ln(String(s.media_content_type ?? ""), t, s), d = Z(s.media_duration), c = Z(s.media_position), l = $(s.media_position_updated_at);
  return {
    kind: o,
    title: i,
    subtitle: $(s.media_artist) ?? $(s.media_album_artist) ?? $(s.media_series_title) ?? $(s.media_channel) ?? (o === "app" ? null : $(s.app_name)),
    album: $(s.media_album_name),
    art: { src: r, hue: n.hueOf(r) },
    app: t === "tv" ? $(s.app_name) ?? $(s.source) : null,
    duration: d && d > 0 ? d : null,
    position: d && d > 0 && c !== null ? c : null,
    positionAt: l && Date.parse(l) || null
  };
}
function dn(e) {
  return e === "off" || e === "all" || e === "one" ? e : null;
}
function un(e) {
  const t = new Map(e.registry.map((r) => [r.entity_id, r.platform])), s = e.entities.filter((r) => r.domain === "media_player" && !r.hidden && !r.disabled_by).map((r) => {
    var b, v;
    const o = r.attributes, d = t.get(r.entity_id) ?? "media_player", c = Z(o.supported_features) ?? 0, l = rn(r, d), u = on(r.state), m = Array.isArray(o.group_members) ? o.group_members.filter((N) => typeof N == "string") : [], x = Z(o.volume_level);
    return {
      id: r.entity_id,
      name: r.name || $(o.friendly_name) || r.entity_id,
      room: ((b = r.area) == null ? void 0 : b.name) ?? null,
      kind: l,
      platform: d,
      model: ((v = r.device) == null ? void 0 : v.model) ?? null,
      state: u,
      media: u === "playing" || u === "paused" ? cn(r, l, e) : null,
      volume: x !== null && (P(c, S.VOLUME_SET) || P(c, S.VOLUME_MUTE)) ? Math.round(x * 100) : null,
      muted: o.is_volume_muted === !0,
      shuffle: P(c, S.SHUFFLE_SET) && typeof o.shuffle == "boolean" ? o.shuffle : null,
      repeat: P(c, S.REPEAT_SET) ? dn(o.repeat) : null,
      queue: [],
      // Leader first, as HA lists them; the model keeps the others.
      group: m.length > 1 ? m.filter((N) => N !== r.entity_id) : [],
      joinable: [],
      sources: Array.isArray(o.source_list) ? o.source_list.filter((N) => typeof N == "string") : [],
      source: $(o.source),
      can: {
        seek: P(c, S.SEEK),
        skip: P(c, S.NEXT) || P(c, S.PREVIOUS),
        volume: P(c, S.VOLUME_SET),
        shuffle: P(c, S.SHUFFLE_SET),
        repeat: P(c, S.REPEAT_SET),
        group: P(c, S.GROUPING),
        browse: P(c, S.BROWSE_MEDIA),
        power: P(c, S.TURN_ON) || P(c, S.TURN_OFF)
      }
    };
  }), i = new Set(s.map((r) => r.id));
  return s.map((r) => ({
    ...r,
    group: r.group.filter((o) => i.has(o)),
    joinable: r.can.group ? s.filter((o) => o.id !== r.id && o.can.group && o.platform === r.platform && o.state !== "unavailable").map((o) => o.id) : []
  }));
}
function mn(e, t, n) {
  const s = e.find((r) => r.id === t);
  if (!s) return [];
  const i = (r, o = {}, d, c = t) => ({ domain: "media_player", service: r, data: o, entityId: c, optimistic: d });
  switch (n.type) {
    case "play-pause":
      return [i(s.state === "playing" ? "media_pause" : "media_play", {}, { state: s.state === "playing" ? "paused" : "playing" })];
    case "next":
      return [i("media_next_track")];
    case "prev":
      return [i("media_previous_track")];
    case "seek":
      return [i("media_seek", { seek_position: Math.max(0, Math.round(n.seconds)) }, { state: null, attributes: { media_position: Math.round(n.seconds), media_position_updated_at: (/* @__PURE__ */ new Date()).toISOString() } })];
    case "volume":
      return [i("volume_set", { volume_level: Math.max(0, Math.min(1, n.pct / 100)) }, { state: null, attributes: { volume_level: n.pct / 100 } })];
    case "mute":
      return [i("volume_mute", { is_volume_muted: n.muted }, { state: null, attributes: { is_volume_muted: n.muted } })];
    case "shuffle":
      return [i("shuffle_set", { shuffle: n.on }, { state: null, attributes: { shuffle: n.on } })];
    case "repeat":
      return [i("repeat_set", { repeat: n.mode }, { state: null, attributes: { repeat: n.mode } })];
    case "power":
      return [i(n.on ? "turn_on" : "turn_off", {}, { state: n.on ? "on" : "off" })];
    case "source":
      return [i("select_source", { source: n.source }, { state: null, attributes: { source: n.source } })];
    case "group": {
      const r = new Set(n.with.filter((u) => u !== t)), o = new Set(s.group), d = [], c = [...r].filter((u) => !o.has(u)), l = [...o].filter((u) => !r.has(u));
      c.length && d.push(i("join", { group_members: c }, { state: null, attributes: { group_members: [t, ...r] } }));
      for (const u of l) d.push(i("unjoin", {}, { state: null, attributes: { group_members: [] } }, u));
      return d;
    }
    case "play-item": {
      const r = n.item;
      return r.contentId ? [i("play_media", { media_content_id: r.contentId, media_content_type: r.contentType ?? "music" }, { state: "playing" })] : [i("select_source", { source: r.title }, { state: null, attributes: { source: r.title } })];
    }
    case "play-track":
      return [];
  }
}
const pn = /^media-source:\/\/(tts|camera|image_upload|image)\b/i, We = (e) => pn.test(e.media_content_id) || /^(text[- ]to[- ]speech|camera|image upload|my media)$/i.test(e.title);
function fn(e, t) {
  const n = (e ?? t ?? "").toLowerCase();
  return n === "playlist" ? "playlist" : n === "album" ? "album" : n === "artist" ? "artist" : n === "podcast" || n === "episode" ? "podcast" : n === "app" ? "app" : n === "movie" || n === "video" ? "movie" : n === "tv_show" || n === "season" ? "tv" : n === "channel" || /radio/.test(t.toLowerCase()) ? "radio" : "music";
}
function hn(e, t) {
  return /recent/i.test(e) ? "recent" : /radio|station/i.test(e) ? "radio" : /podcast/i.test(e) ? "podcasts" : /playlist/i.test(e) ? "playlists" : /favou?rite/i.test(e) ? "favourites" : t === "app" || /^apps?$/i.test(e) ? "apps" : "more";
}
function xn(e, t, n, s = null) {
  return {
    id: `${t}|${e.media_content_type}|${e.media_content_id}`,
    title: e.title,
    subtitle: s,
    art: n(e.thumbnail ?? null),
    kind: fn(e.media_class, e.media_content_type),
    contentId: e.media_content_id,
    contentType: e.media_content_type,
    on: [t]
  };
}
function se(e, t, n, s = e.title, i = 20) {
  const r = (e.children ?? []).filter((o) => o.can_play && !We(o)).slice(0, i).map((o) => xn(o, t, n));
  return r.length ? { id: `${t}|${e.media_content_type}|${e.media_content_id}`, kind: hn(s, e.children_media_class), title: s, items: r } : null;
}
function je(e, t = 6) {
  const n = (s) => /recent/i.test(s.title) ? 0 : /favou?rite/i.test(s.title) ? 1 : /playlist/i.test(s.title) ? 2 : /radio/i.test(s.title) ? 3 : /popular|local|top/i.test(s.title) ? 4 : 5;
  return (e.children ?? []).filter((s) => s.can_expand && !We(s)).map((s, i) => ({ c: s, i })).sort((s, i) => n(s.c) - n(i.c) || s.i - i.i).slice(0, t).map((s) => s.c);
}
function gn(e) {
  return e.kind !== "tv" || !e.sources.length ? null : {
    id: `${e.id}|sources`,
    kind: "apps",
    title: `On the ${e.room ? `${e.room} ` : ""}TV`,
    items: e.sources.slice(0, 24).map((t) => ({ id: `${e.id}|source|${t}`, title: t, subtitle: null, art: { src: null, hue: null }, kind: "app", contentId: null, contentType: null, on: [e.id] }))
  };
}
const bn = 12;
function yn(e, t, n, s) {
  var l;
  const i = t.attributes;
  if (t.state !== "playing") return e;
  const r = typeof i.media_content_id == "string" ? i.media_content_id : null, o = typeof i.media_title == "string" ? i.media_title : null;
  if (!r || !o) return e;
  const d = typeof i.media_content_type == "string" ? i.media_content_type : "music";
  return ((l = e[0]) == null ? void 0 : l.contentId) === r ? e : [{
    contentId: r,
    contentType: d,
    title: typeof i.media_album_name == "string" && i.media_album_name && d === "album" ? i.media_album_name : o,
    subtitle: typeof i.media_artist == "string" ? i.media_artist : null,
    picture: typeof i.entity_picture == "string" ? i.entity_picture : null,
    platform: n,
    at: s
  }, ...e.filter((u) => u.contentId !== r)].slice(0, bn);
}
function vn(e, t, n) {
  const s = [];
  for (const i of e) {
    const r = t.filter((o) => o.platform === i.platform && o.state !== "unavailable").map((o) => o.id);
    r.length && s.push({ id: `recent|${i.contentId}`, title: i.title, subtitle: i.subtitle, art: n(i.picture), kind: "music", contentId: i.contentId, contentType: i.contentType, on: r });
  }
  return s.length ? { id: "recent", kind: "recent", title: "Recently played", items: s } : null;
}
const Ge = "had.pro.media.recent", kn = 10 * 6e4, jn = 8;
function _n() {
  try {
    const e = JSON.parse(localStorage.getItem(Ge) ?? "[]");
    return Array.isArray(e) ? e : [];
  } catch {
    return [];
  }
}
const D = /* @__PURE__ */ new Map(), ae = /* @__PURE__ */ new Set(), ie = /* @__PURE__ */ new Map(), re = (e, t) => q.sendRequest("media_player/browse_media", { entity_id: e, ...t ? { media_content_id: t.media_content_id, media_content_type: t.media_content_type } : {} }, { timeoutMs: 15e3 });
async function wn(e, t) {
  const n = await re(e), s = se(n, e, t), i = await Promise.all(
    je(n).map(async (r) => {
      const o = await re(e, r).catch(() => null);
      if (!o) return [];
      const d = se(o, e, t, r.title);
      return d ? [d] : (await Promise.all(je(o, 2).map((l) => re(e, l).then((u) => se(u, e, t, `${r.title} · ${l.title}`)).catch(() => null)))).filter((l) => !!l);
    })
  );
  return [...s ? [s] : [], ...i.flat()].slice(0, jn);
}
const ce = "had.pro.media.library";
function $n(e) {
  var t;
  try {
    const n = (t = JSON.parse(localStorage.getItem(ce) ?? "{}")) == null ? void 0 : t[e];
    return n && Array.isArray(n.shelves) && typeof n.at == "number" ? n : null;
  } catch {
    return null;
  }
}
function Cn(e, t) {
  try {
    const n = JSON.parse(localStorage.getItem(ce) ?? "{}");
    localStorage.setItem(ce, JSON.stringify({ ...n, [e]: t }));
  } catch {
  }
}
function Nn() {
  const { entities: e, registry: t, server: n, connection: s, loading: i } = Re(
    bt((p) => ({ entities: p.resolvedEntities, registry: p.rawEntityRegistry, server: p.serverUrl, connection: p.connectionStatus, loading: p.isLoading }))
  ), r = f.useMemo(() => Object.values(e).filter((p) => (p == null ? void 0 : p.domain) === "media_player"), [e]), o = q.isDemo(), d = s === "disconnected", [c, l] = f.useState(0), u = f.useCallback((p) => p && ye(p, n) || null, [n]), m = f.useCallback((p) => {
    const g = p && ye(p, n) || null;
    return { src: g, hue: g ? D.get(g) ?? null : null };
  }, [n]), x = f.useCallback((p) => {
    !p || D.has(p) || ae.has(p) || (ae.add(p), yt(p).then((g) => D.set(p, g && g.s >= 12 ? Math.round(g.h) : null)).catch(() => D.set(p, null)).finally(() => {
      ae.delete(p), l((g) => g + 1);
    }));
  }, []), h = f.useMemo(
    () => un({ entities: r, registry: t, image: u, hueOf: (p) => p ? D.get(p) ?? null : null }),
    // `hueTick` re-reads the hues measured since.
    [r, t, u, c]
  );
  f.useEffect(() => {
    var p;
    for (const g of h) x(((p = g.media) == null ? void 0 : p.art.src) ?? null);
  }, [h, x]);
  const [b, v] = f.useState(_n), N = f.useMemo(() => new Map(t.map((p) => [p.entity_id, p.platform])), [t]);
  f.useEffect(() => {
    o || v((p) => {
      let g = p;
      for (const _ of r) g = yn(g, _, N.get(_.entity_id) ?? "media_player", Date.now());
      if (g !== p)
        try {
          localStorage.setItem(Ge, JSON.stringify(g));
        } catch {
        }
      return g;
    });
  }, [r, N, o]);
  const [j, k] = f.useState(null), [T, A] = f.useState(null), R = h.find((p) => p.id === j) ?? null, pe = !!(R != null && R.can.browse) && !o && !d;
  f.useEffect(() => {
    if (!j || !pe) return;
    const p = ie.get(j) ?? $n(j);
    if (p && (ie.set(j, p), A({ id: j, shelves: p.shelves }), Date.now() - p.at < kn))
      return;
    let g = !1;
    return wn(j, m).then((_) => {
      const H = { at: Date.now(), shelves: _ };
      ie.set(j, H), Cn(j, H), g || A({ id: j, shelves: _ });
    }).catch(() => {
      !g && !p && A({ id: j, shelves: [] });
    }), () => {
      g = !0;
    };
  }, [j, pe, m]);
  const U = f.useMemo(() => {
    const p = [], g = vn(b, h, m);
    if (g && p.push(g), T && T.id === j && p.push(...T.shelves.filter((_) => _.kind !== "recent" || !g)), R) {
      const _ = gn(R);
      _ && !p.some((H) => H.kind === "apps") && p.push(_);
    }
    return p;
  }, [b, h, m, T, j, R]);
  f.useEffect(() => {
    for (const p of U) for (const g of p.items.slice(0, 8)) x(g.art.src);
  }, [U, x]);
  const Je = f.useMemo(() => ({ now: Date.now(), players: h, shelves: U }), [h, U]), [Xe, Ye] = f.useState(() => sn("evening")), { call: fe, setOptimistic: he } = vt(), xe = f.useRef(h);
  xe.current = h;
  const Qe = f.useCallback(
    (p, g) => {
      if (o) {
        Ye((_) => Yt(_, p, g));
        return;
      }
      for (const _ of mn(xe.current, p, g))
        _.optimistic && he(_.entityId, _.optimistic.state, _.optimistic.attributes), fe(_.domain, _.service, _.data, _.entityId);
    },
    [fe, he, o]
  ), et = o ? Xe : Je, ge = !o && h.length === 0, be = ge && (i || !d && t.length === 0);
  return { home: et, act: Qe, onTarget: k, loading: be, notSetUp: ge && !be && !d, offline: d, demo: o };
}
const ee = f.createContext(!1);
f.createContext(Date.now());
function Sn(e, t) {
  const [n, s] = f.useState(0);
  return f.useEffect(() => {
    if (s(0), !t) return;
    const i = Date.now(), r = setInterval(() => s(Date.now() - i), 1e3);
    return () => clearInterval(r);
  }, [e, t]), e + n;
}
const te = (e) => {
  var t, n;
  return e.kind === "tv" ? $t : ((t = e.media) == null ? void 0 : t.kind) === "radio" ? Gt : ((n = e.media) == null ? void 0 : n.kind) === "podcast" ? Wt : Kt;
}, Pn = (e) => [...e].reduce((t, n) => (t * 31 + n.charCodeAt(0)) % 360, 7);
function E({ art: e, size: t, className: n, round: s = "rounded-[12px]", shadow: i, label: r, seed: o }) {
  const d = f.useContext(ee), [c, l] = f.useState(null), u = t ? { width: t, height: t } : {};
  if (e != null && e.src && c !== e.src)
    return /* @__PURE__ */ a.jsx("img", { src: e.src, alt: r ?? "", onError: () => l(e.src), className: y("aspect-square shrink-0 object-cover", s, i && "shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)]", n), style: u });
  const m = (e == null ? void 0 : e.hue) ?? (o ? Pn(o) : null), x = He({ hue: m }, d), h = m === null ? x.soft : `linear-gradient(135deg, hsl(${m} 55% ${d ? 38 : 72}%), hsl(${(m + 40) % 360} 50% ${d ? 22 : 58}%))`;
  return /* @__PURE__ */ a.jsx("span", { "aria-hidden": !0, className: y("grid aspect-square shrink-0 place-items-center", m === null ? "text-[color-mix(in_oklab,var(--foreground)_45%,transparent)]" : "text-white/80", s, n), style: { ...u, background: h }, children: /* @__PURE__ */ a.jsx(w, { icon: Ae, size: t ? Math.max(16, t * 0.36) : 28 }) });
}
function Mn({ art: e, dark: t, className: n }) {
  return e != null && e.src ? /* @__PURE__ */ a.jsxs("div", { "aria-hidden": !0, className: y("pointer-events-none absolute inset-0 -z-10 overflow-hidden", n), children: [
    /* @__PURE__ */ a.jsx("img", { src: e.src, alt: "", className: "absolute inset-0 h-full w-full scale-150 object-cover blur-[60px] saturate-150", style: { opacity: t ? 0.55 : 0.45 } }),
    /* @__PURE__ */ a.jsx("div", { className: "absolute inset-0", style: { background: t ? "linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.45))" : "linear-gradient(180deg, rgba(255,255,255,0.25), rgba(255,255,255,0.6))" } })
  ] }) : null;
}
function In({ p: e, big: t, className: n }) {
  const s = e.media;
  return /* @__PURE__ */ a.jsxs("div", { className: y("min-w-0", n), children: [
    /* @__PURE__ */ a.jsx("p", { className: y("truncate font-semibold tracking-tight", t ? "text-[24px] leading-8" : "text-[15px] leading-5"), children: (s == null ? void 0 : s.title) ?? (e.state === "off" ? "Off" : "Nothing playing") }),
    /* @__PURE__ */ a.jsx("p", { className: y("truncate text-muted", t ? "text-[17px]" : "text-[13px]"), children: s ? [s.subtitle, s.app && s.kind !== "app" && e.kind !== "tv" ? `on ${s.app}` : null].filter(Boolean).join(" · ") || " " : e.room ?? e.name })
  ] });
}
function Rn({ p: e, act: t, now: n }) {
  const s = e.media, [i, r] = f.useState(null);
  if (!s) return null;
  if (s.duration === null)
    return /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2 text-[12px] text-muted", children: [
      /* @__PURE__ */ a.jsx("span", { className: "size-1.5 animate-pulse rounded-full bg-[hsl(4_82%_54%)] motion-reduce:animate-none" }),
      "Live"
    ] });
  const o = i ?? ue(e, n) ?? 0;
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ a.jsx(
      M,
      {
        "aria-label": "Position",
        minValue: 0,
        maxValue: s.duration,
        step: 1,
        value: o,
        isDisabled: !e.can.seek,
        onChange: (d) => r(Array.isArray(d) ? d[0] : d),
        onChangeEnd: (d) => {
          r(null), t(e.id, { type: "seek", seconds: Array.isArray(d) ? d[0] : d });
        },
        className: "pro-media-scrub",
        children: /* @__PURE__ */ a.jsxs(M.Track, { children: [
          /* @__PURE__ */ a.jsx(M.Fill, {}),
          /* @__PURE__ */ a.jsx(M.Thumb, {})
        ] })
      }
    ),
    /* @__PURE__ */ a.jsxs("div", { className: "flex justify-between text-[11px] text-muted tabular-nums", children: [
      /* @__PURE__ */ a.jsx("span", { children: le(o) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        "-",
        le(s.duration - o)
      ] })
    ] })
  ] });
}
function z({ icon: e, label: t, onPress: n, size: s = 44, iconSize: i, active: r, primary: o, isDisabled: d }) {
  return /* @__PURE__ */ a.jsx(
    I,
    {
      isIconOnly: !0,
      variant: o ? "primary" : "ghost",
      "aria-label": t,
      "aria-pressed": r,
      isDisabled: d,
      onPress: n,
      className: y("min-w-0 shrink-0 rounded-full p-0", !o && "bg-transparent", r && "text-[var(--accent)]", o && "bg-[var(--foreground)] text-[var(--background)] data-[hovered=true]:bg-[var(--foreground)]"),
      style: { width: s, height: s },
      children: /* @__PURE__ */ a.jsx(w, { icon: e, size: i ?? Math.round(s * 0.45), strokeWidth: o ? 2 : 1.8 })
    }
  );
}
function Tn({ p: e, act: t, size: n = "md" }) {
  const s = n === "lg" ? 68 : n === "md" ? 56 : 40, i = n === "lg" ? 48 : n === "md" ? 44 : 36, r = e.state === "playing", o = e.repeat === "off" ? "all" : e.repeat === "all" ? "one" : "off";
  return /* @__PURE__ */ a.jsxs("div", { className: y("flex items-center", n === "sm" ? "gap-1" : "justify-between gap-2"), children: [
    e.can.shuffle && e.shuffle !== null && n !== "sm" ? /* @__PURE__ */ a.jsx(z, { icon: kt, label: "Shuffle", active: e.shuffle, size: i - 8, onPress: () => t(e.id, { type: "shuffle", on: !e.shuffle }) }) : n !== "sm" ? /* @__PURE__ */ a.jsx("span", { style: { width: i - 8 } }) : null,
    e.can.skip ? /* @__PURE__ */ a.jsx(z, { icon: jt, label: "Previous", size: i, onPress: () => t(e.id, { type: "prev" }) }) : null,
    /* @__PURE__ */ a.jsx(z, { icon: r ? Te : X, label: r ? "Pause" : "Play", primary: !0, size: s, onPress: () => t(e.id, { type: "play-pause" }), isDisabled: !e.media }),
    e.can.skip ? /* @__PURE__ */ a.jsx(z, { icon: _t, label: "Next", size: i, onPress: () => t(e.id, { type: "next" }) }) : null,
    e.can.repeat && e.repeat !== null && n !== "sm" ? /* @__PURE__ */ a.jsx(z, { icon: e.repeat === "one" ? It : wt, label: `Repeat: ${e.repeat}`, active: e.repeat !== "off", size: i - 8, onPress: () => t(e.id, { type: "repeat", mode: o }) }) : n !== "sm" ? /* @__PURE__ */ a.jsx("span", { style: { width: i - 8 } }) : null
  ] });
}
function J({ p: e, act: t, label: n, compact: s }) {
  const [i, r] = f.useState(null);
  if (!e.can.volume || e.volume === null) return null;
  const o = i ?? (e.muted ? 0 : e.volume);
  return /* @__PURE__ */ a.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
    /* @__PURE__ */ a.jsx(I, { isIconOnly: !0, variant: "ghost", size: "sm", "aria-label": e.muted ? `Unmute ${n ?? e.name}` : `Mute ${n ?? e.name}`, onPress: () => t(e.id, { type: "mute", muted: !e.muted }), className: "size-8 min-w-0 shrink-0 rounded-full p-0 text-muted", children: /* @__PURE__ */ a.jsx(w, { icon: e.muted || o === 0 ? Ue : Ee, size: s ? 15 : 17 }) }),
    /* @__PURE__ */ a.jsx(
      M,
      {
        "aria-label": `${n ?? e.name} volume`,
        minValue: 0,
        maxValue: 100,
        step: 1,
        value: o,
        onChange: (d) => r(Array.isArray(d) ? d[0] : d),
        onChangeEnd: (d) => {
          r(null), t(e.id, { type: "volume", pct: Array.isArray(d) ? d[0] : d });
        },
        className: "pro-media-scrub min-w-0 flex-1",
        children: /* @__PURE__ */ a.jsxs(M.Track, { children: [
          /* @__PURE__ */ a.jsx(M.Fill, {}),
          /* @__PURE__ */ a.jsx(M.Thumb, {})
        ] })
      }
    )
  ] });
}
function En({ home: e, p: t, act: n, className: s, compact: i }) {
  const [r, o] = f.useState(!1), d = f.useContext(Ke), c = [t, ...t.group.map((l) => e.players.find((u) => u.id === l)).filter((l) => !!l)];
  return !t.can.group || !t.joinable.length ? /* @__PURE__ */ a.jsxs("span", { className: y("inline-flex h-8 min-w-0 items-center gap-1.5 px-2.5 text-[13px] font-medium text-muted", s), children: [
    /* @__PURE__ */ a.jsx(w, { icon: te(t), size: 15 }),
    /* @__PURE__ */ a.jsx("span", { className: "truncate", children: t.room ? `${t.room}${t.kind === "tv" ? " TV" : ""}` : t.name })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs(I, { variant: "ghost", size: "sm", onPress: () => o(!0), className: y("h-8 min-w-0 gap-1.5 rounded-full px-2.5 text-[13px] font-medium text-[var(--accent)]", s), children: [
      /* @__PURE__ */ a.jsx(w, { icon: Fe, size: 15 }),
      /* @__PURE__ */ a.jsx("span", { className: "truncate", children: i ? F(c) : `Playing on ${F(c)}` })
    ] }),
    /* @__PURE__ */ a.jsx(d, { home: e, p: t, act: n, isOpen: r, onOpenChange: o })
  ] });
}
function An({ home: e, p: t, act: n, isOpen: s, onOpenChange: i }) {
  const r = f.useContext(ee), o = /* @__PURE__ */ new Set([t.id, ...t.group]), d = e.players.filter((l) => l.id === t.id || t.joinable.includes(l.id)), c = (l, u) => {
    const m = new Set(o);
    u ? m.add(l) : m.delete(l), n(t.id, { type: "group", with: [...m] });
  };
  return /* @__PURE__ */ a.jsx(C.Backdrop, { isOpen: s, onOpenChange: i, children: /* @__PURE__ */ a.jsx(C.Container, { size: "sm", placement: "auto", children: /* @__PURE__ */ a.jsxs(C.Dialog, { "aria-label": "Play on", className: y("pro", r && "dark"), "data-page": "media", children: [
    /* @__PURE__ */ a.jsx(C.CloseTrigger, {}),
    /* @__PURE__ */ a.jsx(C.Header, { children: /* @__PURE__ */ a.jsx(C.Heading, { children: "Play on" }) }),
    /* @__PURE__ */ a.jsxs(C.Body, { className: "flex flex-col gap-1 pb-4", children: [
      d.map((l) => {
        var m;
        const u = o.has(l.id);
        return /* @__PURE__ */ a.jsxs("div", { className: y("flex flex-col gap-1 rounded-2xl px-3 py-2.5", u && "bg-[color-mix(in_oklab,var(--accent)_10%,transparent)]"), children: [
          /* @__PURE__ */ a.jsxs(W, { isSelected: u, isDisabled: l.id === t.id || !t.can.group, onChange: (x) => c(l.id, x), className: "flex w-full flex-row items-center gap-3 data-[disabled=true]:opacity-100", children: [
            /* @__PURE__ */ a.jsx(W.Control, { children: /* @__PURE__ */ a.jsx(W.Indicator, {}) }),
            /* @__PURE__ */ a.jsxs(W.Content, { className: "flex min-w-0 flex-1 items-center gap-2.5", children: [
              /* @__PURE__ */ a.jsx(w, { icon: te(l), size: 18, className: "shrink-0 text-muted" }),
              /* @__PURE__ */ a.jsxs("span", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ a.jsx("span", { className: "block truncate text-[15px]", children: l.room ?? l.name }),
                /* @__PURE__ */ a.jsxs("span", { className: "block truncate text-xs text-muted", children: [
                  l.model ?? l.platform,
                  l.id !== t.id && Q(l) && !o.has(l.id) ? ` · playing ${((m = l.media) == null ? void 0 : m.title) ?? ""}` : ""
                ] })
              ] })
            ] })
          ] }),
          u ? /* @__PURE__ */ a.jsx(J, { p: l, act: n, label: l.room ?? l.name, compact: !0 }) : null
        ] }, l.id);
      }),
      e.players.some((l) => l.id !== t.id && !t.joinable.includes(l.id) && l.kind === "speaker") ? /* @__PURE__ */ a.jsx("p", { className: "px-3 pt-2 text-xs text-muted", children: "Speakers from another system can’t join this one; play on them from their own card." }) : null
    ] })
  ] }) }) });
}
const Ke = f.createContext(An);
function On({ shelf: e, target: t, act: n, tile: s = 148, round: i }) {
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": e.title, className: "flex min-w-0 flex-col gap-2.5", children: [
    /* @__PURE__ */ a.jsx("h3", { className: "text-[19px] font-semibold tracking-tight", children: e.title }),
    /* @__PURE__ */ a.jsx(Mt, { orientation: "horizontal", hideScrollBar: !0, className: "-mx-1 flex gap-3 px-1 pb-1", children: e.items.map((r) => /* @__PURE__ */ a.jsx(Vn, { it: r, target: t, act: n, size: s, round: i || r.kind === "artist" }, r.id)) })
  ] });
}
function Ze(e, t, n) {
  t && (e.kind === "app" && !e.contentId ? n(t.id, { type: "source", source: e.title }) : n(t.id, { type: "play-item", item: e }));
}
function Vn({ it: e, target: t, act: n, size: s, round: i }) {
  const r = e.on && t && !e.on.includes(t.id);
  return /* @__PURE__ */ a.jsxs(I, { variant: "ghost", isDisabled: !t || !!r, onPress: () => Ze(e, t, n), "aria-label": `Play ${e.title}${t ? ` on ${t.room ?? t.name}` : ""}`, className: "group h-auto shrink-0 flex-col items-start gap-2 rounded-2xl bg-transparent p-1.5 text-left data-[hovered=true]:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]", style: { width: s + 12 }, children: [
    /* @__PURE__ */ a.jsxs("span", { className: "relative block", children: [
      /* @__PURE__ */ a.jsx(E, { art: e.art, seed: e.title, size: s, round: i ? "rounded-full" : "rounded-[10px]", shadow: !0 }),
      /* @__PURE__ */ a.jsx("span", { "aria-hidden": !0, className: "absolute bottom-2 right-2 grid size-10 translate-y-1 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] opacity-0 shadow-lg transition group-data-[hovered=true]:translate-y-0 group-data-[hovered=true]:opacity-100", children: /* @__PURE__ */ a.jsx(w, { icon: X, size: 18 }) })
    ] }),
    /* @__PURE__ */ a.jsxs("span", { className: "w-full min-w-0", children: [
      /* @__PURE__ */ a.jsx("span", { className: "block truncate text-[14px] font-medium", children: e.title }),
      /* @__PURE__ */ a.jsx("span", { className: "block truncate text-[12px] font-normal text-muted", children: e.subtitle })
    ] })
  ] });
}
function Ln({ items: e, target: t, act: n, cols: s }) {
  return /* @__PURE__ */ a.jsx("div", { className: "grid gap-2", style: { gridTemplateColumns: `repeat(${s}, minmax(0, 1fr))` }, children: e.map((i) => /* @__PURE__ */ a.jsxs(I, { variant: "ghost", isDisabled: !t, onPress: () => Ze(i, t, n), className: "group h-14 w-full min-w-0 justify-start gap-0 overflow-hidden rounded-[10px] bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)] p-0 pr-2 text-left data-[hovered=true]:bg-[color-mix(in_oklab,var(--foreground)_12%,transparent)]", children: [
    /* @__PURE__ */ a.jsx(E, { art: i.art, seed: i.title, size: 56, round: "rounded-none" }),
    /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate px-3 text-[13px] font-semibold", children: i.title }),
    /* @__PURE__ */ a.jsx("span", { "aria-hidden": !0, className: "grid size-8 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] opacity-0 transition group-data-[hovered=true]:opacity-100", children: /* @__PURE__ */ a.jsx(w, { icon: X, size: 14 }) })
  ] }, i.id)) });
}
function Dn({ p: e, act: t, limit: n = 5 }) {
  return e.queue.length ? /* @__PURE__ */ a.jsxs("section", { "aria-label": "Up next", className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ a.jsx("h3", { className: "mb-1 text-[15px] font-semibold", children: "Up next" }),
    e.queue.slice(0, n).map((s) => /* @__PURE__ */ a.jsxs(I, { variant: "ghost", onPress: () => t(e.id, { type: "play-track", track: s }), className: "h-auto w-full min-w-0 justify-start gap-3 rounded-xl bg-transparent px-1.5 py-1.5 text-left data-[hovered=true]:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]", children: [
      /* @__PURE__ */ a.jsx(E, { art: s.art, size: 40, round: "rounded-[6px]" }),
      /* @__PURE__ */ a.jsxs("span", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ a.jsx("span", { className: "block truncate text-[14px] font-medium", children: s.title }),
        /* @__PURE__ */ a.jsx("span", { className: "block truncate text-[12px] font-normal text-muted", children: s.artist })
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "shrink-0 text-[12px] font-normal text-muted tabular-nums", children: le(s.duration) })
    ] }, s.id))
  ] }) : null;
}
const zn = (e, t) => e.shelves.map((n) => ({ ...n, items: n.items.filter((s) => !s.on || (t ? s.on.includes(t.id) : !1)) })).filter((n) => n.items.length > 0).filter((n) => (t == null ? void 0 : t.kind) === "tv" ? !0 : n.kind !== "apps");
function qn({ target: e }) {
  return e ? /* @__PURE__ */ a.jsxs("p", { className: "-mt-1 flex items-center gap-1.5 text-[13px] text-muted", children: [
    /* @__PURE__ */ a.jsx(w, { icon: Fe, size: 14 }),
    "Plays in the ",
    e.room ?? e.name,
    e.kind === "tv" ? " (TV)" : ""
  ] }) : null;
}
const Fn = { Top: () => null }, Un = (e, t) => Zt(e.players).filter((n) => n.some(Q) && !n.some((s) => s.id === t)), Hn = (e) => {
  var t;
  return e.state === "playing" ? ((t = e.media) == null ? void 0 : t.kind) === "radio" ? "Live" : "Playing" : "Paused";
};
function Bn({ p: e, act: t, size: n = 36, solid: s }) {
  const i = e.state === "playing";
  return /* @__PURE__ */ a.jsx(I, { isIconOnly: !0, variant: s ? "primary" : "ghost", "aria-label": `${i ? "Pause" : "Play"} ${e.room ?? e.name}`, onPress: () => t(e.id, { type: "play-pause" }), className: y("min-w-0 shrink-0 rounded-full p-0", s ? "bg-[var(--foreground)] text-[var(--background)] shadow-lg data-[hovered=true]:bg-[var(--foreground)]" : "bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)]"), style: { width: n, height: n }, children: /* @__PURE__ */ a.jsx(w, { icon: i ? Te : X, size: Math.round(n * 0.45) }) });
}
function Wn({ home: e, except: t, act: n, now: s, onOpen: i, title: r = "Also playing" }) {
  const o = Un(e, t);
  return o.length ? /* @__PURE__ */ a.jsxs("section", { "aria-label": r, className: "flex flex-col gap-2.5", children: [
    /* @__PURE__ */ a.jsx("h3", { className: "text-[19px] font-semibold tracking-tight", children: r }),
    /* @__PURE__ */ a.jsx("ul", { className: "pro-surface flex flex-col overflow-hidden rounded-[22px] p-1.5", children: o.map((d, c) => {
      const l = d[0], u = l.media, m = u != null && u.duration ? Math.min(100, (ue(l, s) ?? 0) / u.duration * 100) : null;
      return /* @__PURE__ */ a.jsxs("li", { className: y("flex items-center gap-3 rounded-2xl px-2 py-2", c > 0 && "border-t border-[color-mix(in_oklab,var(--foreground)_6%,transparent)]"), children: [
        /* @__PURE__ */ a.jsxs(I, { variant: "ghost", onPress: () => i(l.id), "aria-label": `Show ${F(d)} in the player`, className: "h-auto min-w-0 flex-1 justify-start gap-3 rounded-xl bg-transparent p-0 text-left font-normal data-[hovered=true]:bg-transparent", children: [
          /* @__PURE__ */ a.jsx(E, { art: u == null ? void 0 : u.art, size: 52, round: "rounded-[8px]" }),
          /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
            /* @__PURE__ */ a.jsx("span", { className: "truncate text-[15px] font-semibold", children: u == null ? void 0 : u.title }),
            /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 items-center gap-1.5 text-[13px] text-muted", children: [
              /* @__PURE__ */ a.jsx(w, { icon: te(l), size: 13, className: "shrink-0" }),
              /* @__PURE__ */ a.jsxs("span", { className: "truncate", children: [
                F(d),
                " · ",
                Hn(l),
                u != null && u.subtitle ? ` · ${u.subtitle}` : ""
              ] })
            ] }),
            m !== null ? /* @__PURE__ */ a.jsx("span", { "aria-hidden": !0, className: "h-[3px] w-full max-w-[220px] rounded-full bg-[color-mix(in_oklab,var(--foreground)_10%,transparent)]", children: /* @__PURE__ */ a.jsx("span", { className: "block h-full rounded-full bg-[color-mix(in_oklab,var(--foreground)_60%,transparent)]", style: { width: `${m}%` } }) }) : null
          ] })
        ] }),
        /* @__PURE__ */ a.jsx(Bn, { p: l, act: n })
      ] }, l.id);
    }) })
  ] }) : null;
}
const de = (e) => {
  var t, n, s;
  return e.kind === "tv" || ((t = e.media) == null ? void 0 : t.kind) === "tv" || ((n = e.media) == null ? void 0 : n.kind) === "movie" || ((s = e.media) == null ? void 0 : s.kind) === "app";
};
function Gn({ p: e, size: t, className: n }) {
  var s, i, r, o;
  return de(e) ? /* @__PURE__ */ a.jsx(E, { art: (r = e.media) == null ? void 0 : r.art, round: "rounded-[16px]", shadow: !0, className: y("aspect-video w-full", n), label: (o = e.media) == null ? void 0 : o.title }) : /* @__PURE__ */ a.jsx(E, { art: (s = e.media) == null ? void 0 : s.art, size: t, round: "rounded-[18px]", shadow: !0, className: y(e.state === "paused" && "scale-[0.92]", "transition-transform duration-500", n), label: (i = e.media) == null ? void 0 : i.title });
}
function _e({ home: e, p: t, act: n, now: s, width: i }) {
  var m, x, h, b, v;
  const r = i >= 860, o = i >= 1024 && t.queue.length > 0, d = He((m = t.media) == null ? void 0 : m.art, !0), c = d.hue === null ? "hsl(240 6% 14%)" : `linear-gradient(160deg, hsl(${d.hue} 45% 32%), hsl(${(d.hue + 30) % 360} 50% 16%))`, l = Math.min(o ? 320 : r ? 380 : i - 56, 440), u = t.queue.length ? /* @__PURE__ */ a.jsx("div", { className: y("rounded-[20px] bg-black/20 p-3 backdrop-blur-md", o && "self-stretch overflow-hidden"), children: /* @__PURE__ */ a.jsx(Dn, { p: t, act: n, limit: o ? 6 : i < 640 ? 3 : 4 }) }) : null;
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": `Now playing in ${t.room ?? t.name}`, className: y("dark relative isolate flex overflow-hidden rounded-[32px] text-white", r ? y("min-h-[440px] items-center p-9", o ? "gap-9" : "gap-12") : "flex-col gap-6 p-6"), style: { background: c }, children: [
    /* @__PURE__ */ a.jsx(Mn, { art: (x = t.media) == null ? void 0 : x.art, dark: !0 }),
    /* @__PURE__ */ a.jsx("div", { className: y("flex shrink-0 items-center justify-center", r ? "" : "self-stretch"), style: { width: r ? l : void 0 }, children: /* @__PURE__ */ a.jsx(Gn, { p: t, size: l, className: de(t) ? "w-full" : void 0 }) }),
    /* @__PURE__ */ a.jsxs("div", { className: y("flex min-w-0 flex-1 flex-col gap-5", r && "max-w-[460px]"), children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("p", { className: "mb-1 text-[12px] font-semibold uppercase tracking-wider text-white/60", children: ((h = t.media) == null ? void 0 : h.kind) === "radio" ? "Live radio" : ((b = t.media) == null ? void 0 : b.kind) === "podcast" ? "Podcast" : de(t) ? `On the ${t.room ?? ""} TV`.replace("  ", " ") : ((v = t.media) == null ? void 0 : v.album) ?? "" }),
        /* @__PURE__ */ a.jsx(In, { p: t, big: !0, className: "[&_p:last-child]:text-white/70" })
      ] }),
      /* @__PURE__ */ a.jsx(Rn, { p: t, act: n, now: s }),
      /* @__PURE__ */ a.jsx("div", { className: "[&_.button--primary]:bg-white [&_.button--primary]:text-black", children: /* @__PURE__ */ a.jsx(Tn, { p: t, act: n, size: "lg" }) }),
      /* @__PURE__ */ a.jsx(J, { p: t, act: n }),
      /* @__PURE__ */ a.jsx(En, { home: e, p: t, act: n, className: "self-start text-white" }),
      o ? null : u
    ] }),
    o ? /* @__PURE__ */ a.jsx("div", { className: "flex min-w-[240px] max-w-[300px] flex-1 self-stretch", children: u }) : null
  ] });
}
function Kn(e, t, n) {
  const s = /* @__PURE__ */ new Set([t.id, ...t.group]), i = e.players.filter((d) => d.id === t.id || t.joinable.includes(d.id)), r = i.filter((d) => s.has(d.id));
  return { inGroup: s, rooms: i, members: r, toggle: (d) => {
    if (d === t.id || !t.can.group) return;
    const c = new Set(s);
    c.has(d) ? c.delete(d) : c.add(d), n(t.id, { type: "group", with: [...c] });
  } };
}
function Zn({ members: e, act: t }) {
  const n = e.filter((l) => l.can.volume && l.volume !== null), s = n.length ? Math.round(n.reduce((l, u) => l + (u.muted ? 0 : u.volume ?? 0), 0) / n.length) : null, [i, r] = f.useState(null);
  if (s === null) return null;
  const o = i ?? s, d = n.every((l) => l.muted), c = (l) => {
    const u = l - s;
    for (const m of n) t(m.id, { type: "volume", pct: Math.max(0, Math.min(100, (m.muted ? 0 : m.volume ?? 0) + u)) });
  };
  return /* @__PURE__ */ a.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
    /* @__PURE__ */ a.jsx(I, { isIconOnly: !0, variant: "ghost", size: "sm", "aria-label": d ? "Unmute all" : "Mute all", onPress: () => n.forEach((l) => t(l.id, { type: "mute", muted: !d })), className: "size-8 min-w-0 shrink-0 rounded-full p-0 text-muted", children: /* @__PURE__ */ a.jsx(w, { icon: d || o === 0 ? Ue : Ee, size: 17 }) }),
    /* @__PURE__ */ a.jsx(
      M,
      {
        "aria-label": "Group volume",
        minValue: 0,
        maxValue: 100,
        step: 1,
        value: o,
        onChange: (l) => r(Array.isArray(l) ? l[0] : l),
        onChangeEnd: (l) => {
          r(null), c(Array.isArray(l) ? l[0] : l);
        },
        className: "pro-media-scrub min-w-0 flex-1",
        children: /* @__PURE__ */ a.jsxs(M.Track, { children: [
          /* @__PURE__ */ a.jsx(M.Fill, {}),
          /* @__PURE__ */ a.jsx(M.Thumb, {})
        ] })
      }
    )
  ] });
}
function Jn({ isOpen: e, onOpenChange: t, title: n, children: s, size: i = "sm" }) {
  const r = f.useContext(ee);
  return /* @__PURE__ */ a.jsx(C.Backdrop, { isOpen: e, onOpenChange: t, children: /* @__PURE__ */ a.jsx(C.Container, { size: i, placement: "auto", children: /* @__PURE__ */ a.jsxs(C.Dialog, { "aria-label": n, className: y("pro", r && "dark"), "data-page": "media", children: [
    /* @__PURE__ */ a.jsx(C.CloseTrigger, {}),
    s
  ] }) }) });
}
const Xn = (e, t, n) => {
  var s;
  return `${e.model ?? e.platform}${e.id !== t.id && Q(e) && !n.has(e.id) ? ` · playing ${((s = e.media) == null ? void 0 : s.title) ?? ""}` : ""}`;
};
function Yn({ home: e, p: t, act: n, isOpen: s, onOpenChange: i }) {
  var l, u;
  const { inGroup: r, rooms: o, members: d, toggle: c } = Kn(e, t, n);
  return /* @__PURE__ */ a.jsxs(Jn, { isOpen: s, onOpenChange: i, title: "AirPlay", children: [
    /* @__PURE__ */ a.jsxs(C.Header, { className: "flex flex-col items-stretch gap-3", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-3 pr-8", children: [
        /* @__PURE__ */ a.jsx(E, { art: (l = t.media) == null ? void 0 : l.art, size: 48, round: "rounded-[8px]" }),
        /* @__PURE__ */ a.jsxs("span", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ a.jsx("span", { className: "block truncate text-[15px] font-semibold", children: ((u = t.media) == null ? void 0 : u.title) ?? "Nothing playing" }),
          /* @__PURE__ */ a.jsx("span", { className: "block truncate text-[13px] text-muted", children: F(d) })
        ] })
      ] }),
      d.length > 1 ? /* @__PURE__ */ a.jsx(Zn, { members: d, act: n }) : /* @__PURE__ */ a.jsx(J, { p: t, act: n, label: t.room ?? t.name })
    ] }),
    /* @__PURE__ */ a.jsxs(C.Body, { className: "flex flex-col gap-0.5 pb-4", children: [
      /* @__PURE__ */ a.jsx("p", { className: "px-2 pb-1 pt-2 text-[12px] font-semibold uppercase tracking-wider text-muted", children: "Speakers & TVs" }),
      o.map((m) => {
        const x = r.has(m.id), h = m.id === t.id;
        return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col", children: [
          /* @__PURE__ */ a.jsxs(I, { variant: "ghost", onPress: () => c(m.id), isDisabled: h || !t.can.group, "aria-pressed": x, className: "h-auto w-full justify-start gap-3 rounded-2xl bg-transparent px-2 py-2 text-left font-normal data-[disabled=true]:opacity-100 data-[hovered=true]:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]", children: [
            /* @__PURE__ */ a.jsx("span", { className: y("grid size-9 shrink-0 place-items-center rounded-full", x ? "bg-[var(--accent)] text-white" : "bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] text-muted"), children: /* @__PURE__ */ a.jsx(w, { icon: te(m), size: 17 }) }),
            /* @__PURE__ */ a.jsxs("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ a.jsx("span", { className: "block truncate text-[15px]", children: m.room ?? m.name }),
              /* @__PURE__ */ a.jsx("span", { className: "block truncate text-xs text-muted", children: Xn(m, t, r) })
            ] }),
            /* @__PURE__ */ a.jsx(w, { icon: x ? Ct : Bt, size: 22, className: y("shrink-0", x ? "text-[var(--accent)]" : "text-muted opacity-50") })
          ] }),
          x && d.length > 1 ? /* @__PURE__ */ a.jsx("div", { className: "pb-1 pl-12 pr-2", children: /* @__PURE__ */ a.jsx(J, { p: m, act: n, label: m.room ?? m.name, compact: !0 }) }) : null
        ] }, m.id);
      })
    ] })
  ] });
}
function Qn({ Hero: e, home: t, p: n, act: s, now: i, dark: r, width: o, isOpen: d, onOpenChange: c }) {
  return /* @__PURE__ */ a.jsx(C.Backdrop, { isOpen: d && !!n, onOpenChange: c, children: /* @__PURE__ */ a.jsx(C.Container, { size: "lg", placement: "auto", children: /* @__PURE__ */ a.jsxs(C.Dialog, { "aria-label": "Now playing", className: y("pro bg-transparent p-0 shadow-none", r && "dark"), "data-page": "media", children: [
    /* @__PURE__ */ a.jsx(C.CloseTrigger, { className: "z-10 text-white" }),
    n ? /* @__PURE__ */ a.jsx(e, { home: t, p: n, act: s, now: i, dark: r, width: Math.min(o, 520) }) : null
  ] }) }) });
}
const es = [
  { id: "playing", title: "Now playing", bare: !0 },
  { id: "start", title: "Start something", bare: !0 },
  { id: "home", title: "Playing in your home", bare: !0 },
  { id: "shelves", title: "Your library", bare: !0 }
];
function ts({ home: e, width: t, dark: n, act: s, onTarget: i }) {
  const [r, o] = f.useState(null), [d, c] = f.useState(!1), l = Jt(e, r), u = Sn(e.now, e.players.some((k) => k.state === "playing")), m = t < 640, x = !!l && Q(l), h = Xt(e, l), b = zn(e, h), v = b.find((k) => k.kind === "recent") ?? b.find((k) => k.kind !== "apps"), N = (h == null ? void 0 : h.id) ?? null;
  f.useEffect(() => i == null ? void 0 : i(N), [N, i]);
  const j = [
    {
      key: "playing",
      section: "playing",
      name: "Now playing",
      sizes: ["w", "l"],
      size: { phone: "l", wide: "w" },
      full: !x,
      fit: !0,
      render: () => /* @__PURE__ */ a.jsx(ne, { children: (k) => x && l ? /* @__PURE__ */ a.jsx(_e, { home: e, p: l, act: s, now: u, dark: n, width: k }) : /* @__PURE__ */ a.jsx(Fn.Top, { home: e, target: h, act: s, width: k, dark: n, onPick: o }) })
    },
    ...v ? [{
      key: "start",
      section: "start",
      name: "Start something",
      sizes: ["w", "l"],
      size: { phone: "l", wide: "l" },
      full: !0,
      fit: !0,
      render: () => /* @__PURE__ */ a.jsx(ne, { children: (k) => /* @__PURE__ */ a.jsxs("section", { "aria-label": "Start something", className: "flex flex-col gap-2.5", children: [
        /* @__PURE__ */ a.jsx("h3", { className: "text-[19px] font-semibold tracking-tight", children: "Start something" }),
        /* @__PURE__ */ a.jsx(qn, { target: h }),
        /* @__PURE__ */ a.jsx(Ln, { items: v.items.slice(0, m ? 6 : 8), target: h, act: s, cols: k < 640 ? 2 : k < 1e3 ? 3 : 4 })
      ] }) })
    }] : [],
    { key: "home", section: "home", name: "Playing in your home", sizes: ["w", "l"], size: { phone: "l", wide: "l" }, full: !0, fit: !0, render: () => /* @__PURE__ */ a.jsx(ne, { children: (k) => /* @__PURE__ */ a.jsx(Wn, { home: e, except: null, act: s, now: u, dark: n, width: k, onOpen: (T) => {
      o(T), c(!0);
    }, title: "Playing in your home" }) }) },
    ...b.filter((k) => k !== v).map((k) => ({ key: "shelf:" + k.id, section: "shelves", name: k.title, sizes: ["w", "l"], size: { phone: "l", wide: "l" }, full: !0, fit: !0, render: () => /* @__PURE__ */ a.jsx(On, { shelf: k, target: h, act: s, tile: m ? 128 : 150 }) }))
  ];
  return /* @__PURE__ */ a.jsx(ee.Provider, { value: n, children: /* @__PURE__ */ a.jsxs(Ke.Provider, { value: Yn, children: [
    /* @__PURE__ */ a.jsx(Tt, { id: "media", label: "Media", sections: es, cards: j }),
    /* @__PURE__ */ a.jsx(Qn, { Hero: _e, home: e, p: l, act: s, now: u, dark: n, width: t, isOpen: d, onOpenChange: c })
  ] }) });
}
function we({ width: e }) {
  const t = e < 520 ? 2 : e < 900 ? 3 : 4;
  return /* @__PURE__ */ a.jsxs("div", { "aria-busy": "true", "aria-label": "Loading media", className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ a.jsx(B, { className: "h-9 w-56 rounded-xl" }),
    /* @__PURE__ */ a.jsx("div", { className: "grid gap-2.5", style: { gridTemplateColumns: `repeat(${t}, minmax(0, 1fr))` }, children: Array.from({ length: t * 2 }, (n, s) => /* @__PURE__ */ a.jsx(B, { className: "h-14 rounded-xl" }, s)) }),
    /* @__PURE__ */ a.jsx(B, { className: "h-36 rounded-[22px]" }),
    /* @__PURE__ */ a.jsx("div", { className: "flex gap-3 overflow-hidden", children: Array.from({ length: 6 }, (n, s) => /* @__PURE__ */ a.jsx(B, { className: "size-36 shrink-0 rounded-[12px]" }, s)) })
  ] });
}
function ns({ haUrl: e }) {
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "No media players", className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ a.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ a.jsx(w, { icon: Ae, size: 30 }) }),
    /* @__PURE__ */ a.jsxs("div", { className: "max-w-md", children: [
      /* @__PURE__ */ a.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: "No speakers or TVs yet" }),
      /* @__PURE__ */ a.jsx("p", { className: "mt-2 text-[15px] text-muted", children: "Add your speakers and TVs to Home Assistant: Apple TV and HomePods, Music Assistant, Spotify, Sonos, Google Cast or your TV’s integration. Each media player shows here with what it plays." })
    ] }),
    e ? /* @__PURE__ */ a.jsxs(I, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(`${e.replace(/\/$/, "")}/config/integrations/dashboard`, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ a.jsx(w, { icon: At, size: 16 }),
      "Add an integration in Home Assistant"
    ] }) : null
  ] });
}
function ss({ onRetry: e, children: t }) {
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a.jsxs(V, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ a.jsx(V.Indicator, { children: /* @__PURE__ */ a.jsx(w, { icon: Nt, size: 18 }) }),
      /* @__PURE__ */ a.jsxs(V.Content, { children: [
        /* @__PURE__ */ a.jsx(V.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ a.jsx(V.Description, { children: "Showing what your speakers and TVs last reported. The controls are paused until it’s back." })
      ] }),
      /* @__PURE__ */ a.jsxs(I, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: e, children: [
        /* @__PURE__ */ a.jsx(w, { icon: Et, size: 15 }),
        "Retry"
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: t })
  ] });
}
function ms() {
  const { home: e, act: t, onTarget: n, loading: s, notSetUp: i, offline: r } = Nn(), o = St({ width: 375, height: 0 }), { ref: d, isDark: c } = Pt(), l = o.width, u = Re((h) => h.serverUrl), m = () => {
    const h = q.getCurrentUrl(), b = q.getCurrentToken();
    h && b && q.connect(h, b, !0);
  }, x = /* @__PURE__ */ a.jsx(ts, { home: e, width: l, dark: c, act: t, onTarget: n });
  return /* @__PURE__ */ a.jsx("div", { ref: o.ref, className: "min-w-0", children: /* @__PURE__ */ a.jsx("div", { ref: d, children: s ? /* @__PURE__ */ a.jsx(we, { width: l }) : r ? /* @__PURE__ */ a.jsx(ss, { onRetry: m, children: e.players.length ? x : /* @__PURE__ */ a.jsx(we, { width: l }) }) : i ? /* @__PURE__ */ a.jsx(ns, { haUrl: u }) : x }) });
}
export {
  ms as default
};
