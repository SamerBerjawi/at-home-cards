import { j as e, c, a as d, P as j } from "./cards-BmBoi7uw.js";
import { B as N } from "./BandDial-D2sXen7P.js";
const h = "var(--success)";
function v(s = 60, a = 85) {
  return [
    { from: 0, to: s, color: h },
    { from: s, to: a, color: "var(--warning)" },
    { from: a, to: 100, color: "var(--danger)" }
  ];
}
function k(s = 50, a = 80) {
  return [
    { from: 0, to: s, color: "var(--danger)" },
    { from: s, to: a, color: "var(--warning)" },
    { from: a, to: 100, color: h }
  ];
}
const G = (s) => [{ from: 0, to: 100, color: s }], b = [
  { from: 0, to: 50, color: "var(--energy-export)" },
  { from: 50, to: 100, color: "var(--accent)" }
], w = (s, a) => (s.find((l) => a >= l.from && a <= l.to) ?? s[s.length - 1]).color;
function B({ mode: s = "percent", value: a, centerText: l, label: n, icon: r, zones: o, range: t, compact: m = !1, className: p }) {
  const x = s === "bipolar", f = x ? (Math.max(-1, Math.min(1, a)) + 1) * 50 : Math.max(0, Math.min(100, a)), g = x ? b : o ?? v(), u = w(g, f), i = /^(.*?\d)\s*(kWh|MWh|Wh)$/i.exec(l.trim());
  return /* @__PURE__ */ e.jsx("div", { role: "img", "aria-label": `${n}: ${l}`, className: c("flex min-w-0 flex-col items-center text-center", p), children: /* @__PURE__ */ e.jsxs("div", { className: c("flex w-full flex-col items-center", m ? "max-w-[150px]" : "max-w-[200px]"), children: [
    /* @__PURE__ */ e.jsx(N, { value: f, range: x ? null : t, hue: u, px: 120, fluid: !0 }),
    /* @__PURE__ */ e.jsxs("span", { className: c("-mt-[18%] font-semibold tracking-tight text-foreground tabular-nums leading-none", m ? "text-[18px]" : "text-[24px]"), children: [
      i ? i[1] : l,
      i ? /* @__PURE__ */ e.jsx("span", { className: "ml-0.5 text-[11px] font-medium text-muted", children: i[2] }) : null
    ] }),
    /* @__PURE__ */ e.jsxs("span", { className: "mt-1.5 inline-flex max-w-full items-center justify-center gap-1 text-[12px] leading-tight font-semibold", style: { color: u }, children: [
      /* @__PURE__ */ e.jsx(d, { icon: r, size: 13, className: "shrink-0" }),
      /* @__PURE__ */ e.jsx("span", { className: "truncate", children: n })
    ] })
  ] }) });
}
function P({ title: s, icon: a, meta: l, stats: n, className: r, children: o }) {
  return /* @__PURE__ */ e.jsxs("div", { className: c("pro-surface flex w-full min-w-0 flex-col gap-3 rounded-[26px] p-4 sm:p-5", r), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5 text-[15px] font-semibold", children: [
        /* @__PURE__ */ e.jsx(d, { icon: a, size: 16, className: "shrink-0 self-center opacity-70" }),
        s
      ] }),
      l ? /* @__PURE__ */ e.jsx("span", { className: "shrink-0 text-xs text-muted", children: l }) : null
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "@container mx-auto w-full max-w-[280px]", children: o }),
    /* @__PURE__ */ e.jsx("dl", { className: "grid grid-cols-3 gap-2 border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] pt-3", children: n.map((t) => /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-col gap-0.5", children: [
      /* @__PURE__ */ e.jsx("dt", { className: "truncate text-xs text-muted", children: t.label }),
      /* @__PURE__ */ e.jsx("dd", { className: "text-sm font-medium tabular-nums", children: t.value })
    ] }, t.label)) })
  ] });
}
function $({ importKwh: s, exportKwh: a, netKwh: l, className: n }) {
  const r = Math.max(0.5, s, a), o = Math.min(100, Math.round(a / r * 100)), t = Math.min(100, Math.round(s / r * 100));
  return /* @__PURE__ */ e.jsxs("div", { className: c("flex flex-col gap-2 py-0.5", n), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs font-semibold text-foreground", children: [
        /* @__PURE__ */ e.jsx("span", { className: "pro-soft grid size-5 place-items-center rounded-lg", children: /* @__PURE__ */ e.jsx(d, { icon: j, size: 12 }) }),
        "Grid energy balance"
      ] }),
      /* @__PURE__ */ e.jsxs("span", { className: "font-mono text-[11px] font-semibold", children: [
        /* @__PURE__ */ e.jsx("span", { className: "text-[var(--accent)]", children: s.toFixed(1) }),
        /* @__PURE__ */ e.jsx("span", { className: "mx-1 text-muted", children: "-" }),
        /* @__PURE__ */ e.jsx("span", { className: "text-[var(--energy-export)]", children: a.toFixed(1) }),
        /* @__PURE__ */ e.jsx("span", { className: "mx-1 text-muted", children: "=" }),
        /* @__PURE__ */ e.jsxs("span", { className: l < 0 ? "text-success" : "text-foreground", children: [
          l.toFixed(1),
          " kWh"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "relative flex h-2.5 w-full items-center overflow-hidden rounded-full bg-default/65", children: [
      /* @__PURE__ */ e.jsx("div", { className: "flex h-full w-1/2 justify-end border-r border-foreground/45", children: o > 0 ? /* @__PURE__ */ e.jsx(
        "div",
        {
          className: "h-full rounded-l-full bg-[var(--energy-export)] transition-all duration-300",
          style: { width: `${o}%` }
        }
      ) : null }),
      /* @__PURE__ */ e.jsx("div", { className: "flex h-full w-1/2 justify-start", children: t > 0 ? /* @__PURE__ */ e.jsx(
        "div",
        {
          className: "h-full rounded-r-full bg-[var(--accent)]/85 transition-all duration-300",
          style: { width: `${t}%` }
        }
      ) : null })
    ] })
  ] });
}
export {
  B as A,
  $ as G,
  P as a,
  k as g,
  v as l,
  G as s
};
