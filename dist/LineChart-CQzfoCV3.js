import { c1 as Y, ca as A, j as e, cj as U, ck as $, r as L, a as c, a3 as E, l as M, cI as ee, an as se, bu as W, cJ as m, bs as ne, b_ as te, c as z } from "./cards-BmBoi7uw.js";
import { S as R, A as N, R as ae, L as re } from "./Refresh01Icon-BFdLzPKz.js";
import { C as oe } from "./Clock01Icon-C3kZ5xpy.js";
import { A as le, l as ie } from "./GaugeChart-Cka7RE_H.js";
import { C as ce, n as de, t as xe } from "./chartTicks-CJCqrEnO.js";
import { S as w } from "./index-C5sEs1_5.js";
import { u as pe, e as me } from "./useBklitChartBox-BltCqhFe.js";
import { l as ue, m as he } from "./monotone-gHqj2mPc.js";
const fe = Y({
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
}), G = /* @__PURE__ */ L.createContext({}), O = ({
  children: s,
  className: n,
  color: t,
  size: a,
  variant: o,
  ...x
}) => {
  const p = A.useMemo(() => fe({
    color: t,
    size: a,
    variant: o
  }), [t, a, o]), h = A.useMemo(() => typeof s == "string" || typeof s == "number" ? /* @__PURE__ */ e.jsx(P, {
    children: s
  }) : s, [s]), S = A.useMemo(() => ({
    slots: p
  }), [p]);
  return /* @__PURE__ */ e.jsx(G, {
    value: S,
    children: /* @__PURE__ */ e.jsx(U.span, {
      ...x,
      className: $(p.base, n),
      "data-slot": "chip",
      children: h
    })
  });
};
O.displayName = "HeroUI.Chip";
const P = ({
  children: s,
  className: n,
  ...t
}) => {
  const {
    slots: a
  } = L.use(G);
  return /* @__PURE__ */ e.jsx(U.span, {
    className: $(a == null ? void 0 : a.label, n),
    "data-slot": "chip-label",
    ...t,
    children: s
  });
};
P.displayName = "HeroUI.Chip.Label";
const B = Object.assign(O, {
  Root: O,
  Label: P
}), Le = [
  ["path", { d: "M12 21C7.75736 21 5.63604 21 4.31802 19.682C3 18.364 3 16.2426 3 12C3 7.75736 3 5.63604 4.31802 4.31802C5.63604 3 7.75736 3 12 3C16.2426 3 18.364 3 19.682 4.31802C21 5.63604 21 7.75736 21 12C21 16.2426 21 18.364 19.682 19.682C18.364 21 16.2426 21 12 21Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 14L9 12C9.40894 11.5911 9.61341 11.3866 9.83398 11.2773C10.2536 11.0693 10.7464 11.0693 11.166 11.2773C11.3866 11.3866 11.5911 11.5911 12 12L12 12C12.4089 12.4089 12.6134 12.6134 12.834 12.7227C13.2536 12.9307 13.7464 12.9307 14.166 12.7227C14.3866 12.6134 14.5911 12.4089 15 12L17 10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], ge = [
  ["path", { d: "M19 4H5C4.06812 4 3.60218 4 3.23463 4.15224C2.74458 4.35523 2.35523 4.74458 2.15224 5.23463C2 5.60218 2 6.06812 2 7C2 7.93188 2 8.39782 2.15224 8.76537C2.35523 9.25542 2.74458 9.64477 3.23463 9.84776C3.60218 10 4.06812 10 5 10H19C19.9319 10 20.3978 10 20.7654 9.84776C21.2554 9.64477 21.6448 9.25542 21.8478 8.76537C22 8.39782 22 7.93188 22 7C22 6.06812 22 5.60218 21.8478 5.23463C21.6448 4.74458 21.2554 4.35523 20.7654 4.15224C20.3978 4 19.9319 4 19 4Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19 14H5C4.06812 14 3.60218 14 3.23463 14.1522C2.74458 14.3552 2.35523 14.7446 2.15224 15.2346C2 15.6022 2 16.0681 2 17C2 17.9319 2 18.3978 2.15224 18.7654C2.35523 19.2554 2.74458 19.6448 3.23463 19.8478C3.60218 20 4.06812 20 5 20H19C19.9319 20 20.3978 20 20.7654 19.8478C21.2554 19.6448 21.6448 19.2554 21.8478 18.7654C22 18.3978 22 17.9319 22 17C22 16.0681 22 15.6022 21.8478 15.2346C21.6448 14.7446 21.2554 14.3552 20.7654 14.1522C20.3978 14 19.9319 14 19 14Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M6.125 7H6M6.25 7C6.25 7.13807 6.13807 7.25 6 7.25C5.86193 7.25 5.75 7.13807 5.75 7C5.75 6.86193 5.86193 6.75 6 6.75C6.13807 6.75 6.25 6.86193 6.25 7Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M10.125 7H10M10.25 7C10.25 7.13807 10.1381 7.25 10 7.25C9.86193 7.25 9.75 7.13807 9.75 7C9.75 6.86193 9.86193 6.75 10 6.75C10.1381 6.75 10.25 6.86193 10.25 7Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M6.125 17H6M6.25 17C6.25 17.1381 6.13807 17.25 6 17.25C5.86193 17.25 5.75 17.1381 5.75 17C5.75 16.8619 5.86193 16.75 6 16.75C6.13807 16.75 6.25 16.8619 6.25 17Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M10.125 17H10M10.25 17C10.25 17.1381 10.1381 17.25 10 17.25C9.86193 17.25 9.75 17.1381 9.75 17C9.75 16.8619 9.86193 16.75 10 16.75C10.1381 16.75 10.25 16.8619 10.25 17Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
];
function Me() {
  return /* @__PURE__ */ e.jsxs("div", { "aria-busy": "true", "aria-label": "Loading", className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ e.jsx(R, { className: "h-11 w-72 rounded-full" }),
    /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-4", children: [0, 1, 2, 3].map((s) => /* @__PURE__ */ e.jsx(R, { className: "h-[88px] rounded-[20px]" }, s)) }),
    /* @__PURE__ */ e.jsx(R, { className: "h-[260px] rounded-[26px]" })
  ] });
}
function ze({ haUrl: s, title: n, body: t, icon: a = ge }) {
  return /* @__PURE__ */ e.jsxs("section", { "aria-label": n, className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ e.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ e.jsx(c, { icon: a, size: 30 }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "max-w-md", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: n }),
      /* @__PURE__ */ e.jsx("p", { className: "mt-2 text-[15px] text-muted", children: t })
    ] }),
    s ? /* @__PURE__ */ e.jsxs(M, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(`${s.replace(/\/$/, "")}/config/integrations/dashboard`, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ e.jsx(c, { icon: re, size: 16 }),
      "Add an integration in Home Assistant"
    ] }) : null
  ] });
}
function Se({ children: s }) {
  const n = () => {
    const t = W.getCurrentUrl(), a = W.getCurrentToken();
    t && a && W.connect(t, a, !0);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ e.jsxs(N, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ e.jsx(N.Indicator, { children: /* @__PURE__ */ e.jsx(c, { icon: E, size: 18 }) }),
      /* @__PURE__ */ e.jsxs(N.Content, { children: [
        /* @__PURE__ */ e.jsx(N.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ e.jsx(N.Description, { children: "Showing what was last reported. The controls are paused until it’s back." })
      ] }),
      /* @__PURE__ */ e.jsxs(M, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: n, children: [
        /* @__PURE__ */ e.jsx(c, { icon: ae, size: 15 }),
        "Retry"
      ] })
    ] }),
    s ? /* @__PURE__ */ e.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: s }) : null
  ] });
}
function He({ options: s, value: n, onChange: t }) {
  return /* @__PURE__ */ e.jsx(ee, { "aria-label": "History window", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([n]), onSelectionChange: (a) => t(String([...a][0])), children: s.map((a) => /* @__PURE__ */ e.jsxs(se, { id: a.id, className: "gap-1 px-3 text-[13px]", children: [
    /* @__PURE__ */ e.jsx(c, { icon: oe, size: 13 }),
    a.label
  ] }, a.id)) });
}
function Ie({ ask: s, onClose: n, onConfirm: t, page: a }) {
  return /* @__PURE__ */ e.jsx(m.Backdrop, { isOpen: s !== null, onOpenChange: (o) => !o && n(), children: /* @__PURE__ */ e.jsx(m.Container, { size: "sm", children: /* @__PURE__ */ e.jsxs(m.Dialog, { className: "pro", "data-page": a, children: [
    /* @__PURE__ */ e.jsxs(m.Header, { children: [
      /* @__PURE__ */ e.jsx(m.Icon, { status: s != null && s.danger ? "danger" : "warning" }),
      /* @__PURE__ */ e.jsx(m.Heading, { children: s == null ? void 0 : s.title })
    ] }),
    /* @__PURE__ */ e.jsx(m.Body, { children: /* @__PURE__ */ e.jsx("p", { className: "text-sm", children: s == null ? void 0 : s.body }) }),
    /* @__PURE__ */ e.jsxs(m.Footer, { className: "gap-2", children: [
      /* @__PURE__ */ e.jsxs(M, { size: "sm", variant: "tertiary", className: "gap-1.5", onPress: n, children: [
        /* @__PURE__ */ e.jsx(c, { icon: ne, size: 15 }),
        "Cancel"
      ] }),
      /* @__PURE__ */ e.jsxs(
        M,
        {
          size: "sm",
          variant: s != null && s.danger ? "danger" : "primary",
          className: "gap-1.5",
          onPress: () => {
            s && t(s), n();
          },
          children: [
            s ? /* @__PURE__ */ e.jsx(c, { icon: s.icon, size: 15 }) : null,
            s == null ? void 0 : s.label
          ]
        }
      )
    ] })
  ] }) }) });
}
const Te = { success: "var(--success)", warning: "var(--warning)", danger: "var(--danger)" }, Ae = (s, n, t) => s < n ? "success" : s < t ? "warning" : "danger";
function We({ id: s, title: n, summary: t, icon: a, aside: o, children: x }) {
  return /* @__PURE__ */ e.jsxs("section", { id: s, "aria-label": n, className: "flex scroll-mt-32 flex-col gap-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-x-2.5 gap-y-1 px-1", children: [
      /* @__PURE__ */ e.jsx(c, { icon: a, size: 19, className: "shrink-0 text-[var(--accent)]" }),
      /* @__PURE__ */ e.jsx("h2", { className: "shrink-0 whitespace-nowrap text-[19px] font-semibold", children: n }),
      t ? /* @__PURE__ */ e.jsx("span", { className: "min-w-0 truncate text-[15px] opacity-60", children: t }) : null,
      o ? /* @__PURE__ */ e.jsx("div", { className: "ml-auto flex items-center gap-2", children: o }) : null
    ] }),
    x
  ] });
}
function Re({ title: s, icon: n, aside: t, className: a, children: o }) {
  return /* @__PURE__ */ e.jsxs("div", { className: z("pro-surface flex min-w-0 flex-col gap-3 rounded-[26px] p-4 sm:p-5", a), children: [
    s ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      n ? /* @__PURE__ */ e.jsx(c, { icon: n, size: 16, className: "shrink-0 opacity-70" }) : null,
      /* @__PURE__ */ e.jsx("span", { className: "text-[15px] font-semibold", children: s }),
      t ? /* @__PURE__ */ e.jsx("div", { className: "ml-auto flex flex-wrap items-center gap-2", children: t }) : null
    ] }) : null,
    o
  ] });
}
function Oe({ tone: s, children: n }) {
  return /* @__PURE__ */ e.jsxs(B, { size: "sm", variant: "soft", color: s, children: [
    /* @__PURE__ */ e.jsx(c, { icon: s === "success" ? te : E, size: 13 }),
    /* @__PURE__ */ e.jsx(B.Label, { children: n })
  ] });
}
function Pe({ icon: s, label: n, value: t, sub: a }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "pro-soft flex min-w-0 flex-col gap-1 rounded-[20px] px-4 py-3", children: [
    /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5 text-[12px] font-medium text-muted", children: [
      /* @__PURE__ */ e.jsx(c, { icon: s, size: 14, className: "shrink-0" }),
      /* @__PURE__ */ e.jsx("span", { className: "truncate", children: n })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: z("line-clamp-2 break-words font-semibold leading-tight tabular-nums", t.length > 10 ? "text-[16px]" : "text-[19px]"), title: t, children: t }),
    a ? /* @__PURE__ */ e.jsx("span", { className: "truncate text-[12px] text-muted", children: a }) : null
  ] });
}
function De({ items: s }) {
  return /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]", children: s.map((n) => /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5", children: [
    /* @__PURE__ */ e.jsx("span", { className: "size-2 rounded-full", style: { background: n.color } }),
    /* @__PURE__ */ e.jsx("span", { className: "text-muted", children: n.label }),
    n.value ? /* @__PURE__ */ e.jsx("span", { className: "font-mono font-semibold tabular-nums", children: n.value }) : null
  ] }, n.label)) });
}
function Ze({ loading: s, height: n = 168 }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col items-center justify-center gap-1.5 text-center text-[13px] text-muted", style: { height: n }, children: [
    /* @__PURE__ */ e.jsx(c, { icon: ce, size: 20, className: "opacity-60" }),
    s ? "Loading history…" : "No history for this window. Home Assistant’s recorder hasn’t kept any yet."
  ] });
}
const _e = (s) => s.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), Fe = (s) => /^(normal|healthy|good|pass(ed)?|online|ok|running|active|idle|connected|on)\b/i.test(s.trim()) ? "success" : /(fail|error|crit|offline|degrad|bad|disconnected)/i.test(s) ? "danger" : "warning";
function Be({ icon: s, label: n, sub: t, on: a, onChange: o, disabled: x }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 items-center gap-3 py-2", children: [
    /* @__PURE__ */ e.jsx("span", { className: z("grid size-9 shrink-0 place-items-center rounded-full", a ? "bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-[var(--accent)]" : "pro-soft text-muted"), children: /* @__PURE__ */ e.jsx(c, { icon: s, size: 17 }) }),
    /* @__PURE__ */ e.jsxs("span", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsx("span", { className: "block truncate text-[15px] font-medium", children: n }),
      t ? /* @__PURE__ */ e.jsx("span", { className: "block truncate text-[12px] text-muted", children: t }) : null
    ] }),
    /* @__PURE__ */ e.jsx(w, { size: "sm", isSelected: a, isDisabled: x, onChange: o, "aria-label": n, children: /* @__PURE__ */ e.jsx(w.Content, { children: /* @__PURE__ */ e.jsx(w.Control, { children: /* @__PURE__ */ e.jsx(w.Thumb, {}) }) }) })
  ] });
}
function Ue({ value: s, label: n, icon: t, warn: a = 60, bad: o = 85, text: x, zones: p, range: h }) {
  return /* @__PURE__ */ e.jsx("div", { className: "@container w-full min-w-0", children: /* @__PURE__ */ e.jsx(le, { className: "w-full", value: s, centerText: x ?? `${s.toFixed(0)}%`, label: n, icon: t, zones: p ?? ie(a, o), range: h }) });
}
const u = { top: 26, right: 12, bottom: 22, left: 34 };
function $e({
  data: s,
  series: n,
  height: t = 168,
  formatValue: a = (h) => h.toFixed(1),
  ariaLabel: o,
  className: x,
  fit: p = !1
}) {
  const { ref: h, nodeRef: S, width: V } = pe(), [k, D] = L.useState(null), H = V || 320, C = Math.max(40, H - u.left - u.right), y = Math.max(40, t - u.top - u.bottom), d = L.useMemo(() => {
    const r = s.flatMap((l) => n.map((T) => l.values[T.key])).filter((l) => l != null && Number.isFinite(l));
    if (!r.length) return null;
    const i = Math.min(...r), b = Math.max(...r), g = de(p && b > i ? Math.max(i >= 0 ? 0 : -1 / 0, i - (b - i) * 0.1) : Math.min(0, i), b, 3), _ = g[0], X = g[g.length - 1], J = g.length > 1 ? g[1] - g[0] : 1, I = (l) => s.length === 1 ? C / 2 : l / (s.length - 1) * C, F = (l) => y - (l - _) / Math.max(1e-9, X - _) * y, K = n.map((l) => {
      const T = ue().defined((j) => j != null && Number.isFinite(j)).x((j, Q) => I(Q)).y((j) => F(j)).curve(he);
      return { s: l, d: T(s.map((j) => j.values[l.key])) ?? "" };
    }), q = me(s.length, Math.max(2, Math.min(5, Math.floor(C / 72)))).map((l) => ({ i: l, x: I(l), label: s[l].label }));
    return { ticks: g, step: J, x: I, y: F, paths: K, xTicks: q };
  }, [s, n, C, y, p]);
  if (!d) return null;
  const Z = (r) => {
    const i = S.current;
    if (!i || s.length < 2) return;
    const b = r.clientX - i.getBoundingClientRect().left - u.left;
    D(Math.round(Math.max(0, Math.min(1, b / C)) * (s.length - 1)));
  }, f = k != null ? s[k] : null, v = k != null ? d.x(k) : 0;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: h,
      role: "img",
      "aria-label": o,
      onPointerMove: Z,
      onPointerDown: Z,
      onPointerLeave: () => D(null),
      className: z("relative w-full select-none touch-pan-y", x),
      style: { height: t },
      children: [
        f ? /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "pro-surface pointer-events-none absolute top-0 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap shadow-sm",
            style: { left: `${Math.max(18, Math.min(82, (u.left + v) / H * 100))}%` },
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "text-muted", children: f.label }),
              n.map(
                (r) => f.values[r.key] != null ? /* @__PURE__ */ e.jsx("span", { className: "font-mono font-bold", style: { color: r.color }, children: a(f.values[r.key]) }, r.key) : null
              )
            ]
          }
        ) : null,
        /* @__PURE__ */ e.jsx("svg", { width: H, height: t, className: "block overflow-visible", children: /* @__PURE__ */ e.jsxs("g", { transform: `translate(${u.left},${u.top})`, children: [
          d.ticks.map((r) => /* @__PURE__ */ e.jsxs("g", { children: [
            /* @__PURE__ */ e.jsx("line", { x1: 0, x2: C, y1: d.y(r), y2: d.y(r), stroke: "var(--separator)", strokeOpacity: 0.55, strokeDasharray: r === d.ticks[0] ? void 0 : "3 4" }),
            /* @__PURE__ */ e.jsx("text", { x: -6, y: d.y(r), dy: "0.32em", textAnchor: "end", fill: "var(--muted)", className: "font-mono text-[10px]", children: xe(r, d.step) })
          ] }, r)),
          d.xTicks.map((r, i) => /* @__PURE__ */ e.jsx("text", { x: r.x, y: y + 16, textAnchor: i === 0 ? "start" : i === d.xTicks.length - 1 ? "end" : "middle", fill: "var(--muted)", className: "text-[10px]", children: r.label }, r.i)),
          d.paths.map(({ s: r, d: i }) => /* @__PURE__ */ e.jsx("path", { d: i, fill: "none", stroke: r.color, strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" }, r.key)),
          f ? /* @__PURE__ */ e.jsxs("g", { children: [
            /* @__PURE__ */ e.jsx("line", { x1: v, x2: v, y1: 0, y2: y, stroke: "var(--foreground)", strokeOpacity: 0.3, strokeDasharray: "3 3" }),
            n.map(
              (r) => f.values[r.key] != null ? /* @__PURE__ */ e.jsx("circle", { cx: v, cy: d.y(f.values[r.key]), r: 3.5, fill: r.color, stroke: "var(--surface)", strokeWidth: 1.5 }, r.key) : null
            )
          ] }) : null
        ] }) })
      ]
    }
  );
}
export {
  Le as A,
  Re as C,
  Pe as F,
  $e as L,
  Ze as N,
  Me as P,
  Oe as S,
  Te as T,
  Ue as U,
  He as W,
  Ae as a,
  B as b,
  ge as c,
  De as d,
  We as e,
  Ie as f,
  Se as g,
  ze as h,
  Be as i,
  _e as t,
  Fe as w
};
