import { cq as y, cr as o, j as t, cs as l, ct as h, r as b } from "./cards-D4xllC4t.js";
const C = y({
  defaultVariants: {
    color: "default",
    variant: "secondary"
  },
  slots: {
    base: "chip",
    label: "chip__label"
  },
  variants: {
    color: {
      accent: {
        base: "chip--accent"
      },
      danger: {
        base: "chip--danger"
      },
      default: {
        base: "chip--default"
      },
      success: {
        base: "chip--success"
      },
      warning: {
        base: "chip--warning"
      }
    },
    size: {
      lg: {
        base: "chip--lg"
      },
      md: {
        base: "chip--md"
      },
      sm: {
        base: "chip--sm"
      }
    },
    variant: {
      primary: {
        base: "chip--primary"
      },
      secondary: {
        base: "chip--secondary"
      },
      soft: {
        base: "chip--soft"
      },
      tertiary: {
        base: "chip--tertiary"
      }
    }
  }
}), m = /* @__PURE__ */ b.createContext({}), r = ({
  children: s,
  className: c,
  color: e,
  size: a,
  variant: p,
  ...u
}) => {
  const i = o.useMemo(() => C({
    color: e,
    size: a,
    variant: p
  }), [e, a, p]), d = o.useMemo(() => typeof s == "string" || typeof s == "number" ? /* @__PURE__ */ t.jsx(n, {
    children: s
  }) : s, [s]), x = o.useMemo(() => ({
    slots: i
  }), [i]);
  return /* @__PURE__ */ t.jsx(m, {
    value: x,
    children: /* @__PURE__ */ t.jsx(l.span, {
      ...u,
      className: h(i.base, c),
      "data-slot": "chip",
      children: d
    })
  });
};
r.displayName = "HeroUI.Chip";
const n = ({
  children: s,
  className: c,
  ...e
}) => {
  const {
    slots: a
  } = b.use(m);
  return /* @__PURE__ */ t.jsx(l.span, {
    className: h(a == null ? void 0 : a.label, c),
    "data-slot": "chip-label",
    ...e,
    children: s
  });
};
n.displayName = "HeroUI.Chip.Label";
const g = Object.assign(r, {
  Root: r,
  Label: n
});
export {
  g as C
};
