import { j as e, cB as E, ap as U, H as m, A as X, B as k, bc as w, cC as c, bV as _, r as T, c as G } from "./cards-DgYK5OvA.js";
import { C as K } from "./Clock01Icon-C3kZ5xpy.js";
import { S as H, A as f, R as V, L as q } from "./Refresh01Icon-BzjzwwYl.js";
import { n as J, t as Q } from "./chartTicks-Dir_koij.js";
import { u as Y, e as ee } from "./useBklitChartBox-VcU0gX8_.js";
import { l as ne } from "./line-Da0rCYHN.js";
import { m as te } from "./monotone-BhAif8yO.js";
const ue = [
  ["path", { d: "M12 21C7.75736 21 5.63604 21 4.31802 19.682C3 18.364 3 16.2426 3 12C3 7.75736 3 5.63604 4.31802 4.31802C5.63604 3 7.75736 3 12 3C16.2426 3 18.364 3 19.682 4.31802C21 5.63604 21 7.75736 21 12C21 16.2426 21 18.364 19.682 19.682C18.364 21 16.2426 21 12 21Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 14L9 12C9.40894 11.5911 9.61341 11.3866 9.83398 11.2773C10.2536 11.0693 10.7464 11.0693 11.166 11.2773C11.3866 11.3866 11.5911 11.5911 12 12L12 12C12.4089 12.4089 12.6134 12.6134 12.834 12.7227C13.2536 12.9307 13.7464 12.9307 14.166 12.7227C14.3866 12.6134 14.5911 12.4089 15 12L17 10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], re = [
  ["path", { d: "M19 4H5C4.06812 4 3.60218 4 3.23463 4.15224C2.74458 4.35523 2.35523 4.74458 2.15224 5.23463C2 5.60218 2 6.06812 2 7C2 7.93188 2 8.39782 2.15224 8.76537C2.35523 9.25542 2.74458 9.64477 3.23463 9.84776C3.60218 10 4.06812 10 5 10H19C19.9319 10 20.3978 10 20.7654 9.84776C21.2554 9.64477 21.6448 9.25542 21.8478 8.76537C22 8.39782 22 7.93188 22 7C22 6.06812 22 5.60218 21.8478 5.23463C21.6448 4.74458 21.2554 4.35523 20.7654 4.15224C20.3978 4 19.9319 4 19 4Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19 14H5C4.06812 14 3.60218 14 3.23463 14.1522C2.74458 14.3552 2.35523 14.7446 2.15224 15.2346C2 15.6022 2 16.0681 2 17C2 17.9319 2 18.3978 2.15224 18.7654C2.35523 19.2554 2.74458 19.6448 3.23463 19.8478C3.60218 20 4.06812 20 5 20H19C19.9319 20 20.3978 20 20.7654 19.8478C21.2554 19.6448 21.6448 19.2554 21.8478 18.7654C22 18.3978 22 17.9319 22 17C22 16.0681 22 15.6022 21.8478 15.2346C21.6448 14.7446 21.2554 14.3552 20.7654 14.1522C20.3978 14 19.9319 14 19 14Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M6.125 7H6M6.25 7C6.25 7.13807 6.13807 7.25 6 7.25C5.86193 7.25 5.75 7.13807 5.75 7C5.75 6.86193 5.86193 6.75 6 6.75C6.13807 6.75 6.25 6.86193 6.25 7Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M10.125 7H10M10.25 7C10.25 7.13807 10.1381 7.25 10 7.25C9.86193 7.25 9.75 7.13807 9.75 7C9.75 6.86193 9.86193 6.75 10 6.75C10.1381 6.75 10.25 6.86193 10.25 7Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M6.125 17H6M6.25 17C6.25 17.1381 6.13807 17.25 6 17.25C5.86193 17.25 5.75 17.1381 5.75 17C5.75 16.8619 5.86193 16.75 6 16.75C6.13807 16.75 6.25 16.8619 6.25 17Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M10.125 17H10M10.25 17C10.25 17.1381 10.1381 17.25 10 17.25C9.86193 17.25 9.75 17.1381 9.75 17C9.75 16.8619 9.86193 16.75 10 16.75C10.1381 16.75 10.25 16.8619 10.25 17Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
];
function xe() {
  return /* @__PURE__ */ e.jsxs("div", { "aria-busy": "true", "aria-label": "Loading", className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ e.jsx(H, { className: "h-11 w-72 rounded-full" }),
    /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-4", children: [0, 1, 2, 3].map((n) => /* @__PURE__ */ e.jsx(H, { className: "h-[88px] rounded-[20px]" }, n)) }),
    /* @__PURE__ */ e.jsx(H, { className: "h-[260px] rounded-[26px]" })
  ] });
}
function pe({ haUrl: n, title: r, body: l, icon: o = re }) {
  return /* @__PURE__ */ e.jsxs("section", { "aria-label": r, className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ e.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ e.jsx(m, { icon: o, size: 30 }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "max-w-md", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: r }),
      /* @__PURE__ */ e.jsx("p", { className: "mt-2 text-[15px] text-muted", children: l })
    ] }),
    n ? /* @__PURE__ */ e.jsxs(k, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(`${n.replace(/\/$/, "")}/config/integrations/dashboard`, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ e.jsx(m, { icon: q, size: 16 }),
      "Add an integration in Home Assistant"
    ] }) : null
  ] });
}
function me({ children: n }) {
  const r = () => {
    const l = w.getCurrentUrl(), o = w.getCurrentToken();
    l && o && w.connect(l, o, !0);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ e.jsxs(f, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ e.jsx(f.Indicator, { children: /* @__PURE__ */ e.jsx(m, { icon: X, size: 18 }) }),
      /* @__PURE__ */ e.jsxs(f.Content, { children: [
        /* @__PURE__ */ e.jsx(f.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ e.jsx(f.Description, { children: "Showing what was last reported. The controls are paused until it’s back." })
      ] }),
      /* @__PURE__ */ e.jsxs(k, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: r, children: [
        /* @__PURE__ */ e.jsx(m, { icon: V, size: 15 }),
        "Retry"
      ] })
    ] }),
    n ? /* @__PURE__ */ e.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: n }) : null
  ] });
}
function he({ options: n, value: r, onChange: l }) {
  return /* @__PURE__ */ e.jsx(E, { "aria-label": "History window", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([r]), onSelectionChange: (o) => l(String([...o][0])), children: n.map((o) => /* @__PURE__ */ e.jsxs(U, { id: o.id, className: "gap-1 px-3 text-[13px]", children: [
    /* @__PURE__ */ e.jsx(m, { icon: K, size: 13 }),
    o.label
  ] }, o.id)) });
}
function Ce({ ask: n, onClose: r, onConfirm: l, page: o }) {
  return /* @__PURE__ */ e.jsx(c.Backdrop, { isOpen: n !== null, onOpenChange: (v) => !v && r(), children: /* @__PURE__ */ e.jsx(c.Container, { size: "sm", children: /* @__PURE__ */ e.jsxs(c.Dialog, { className: "pro", "data-page": o, children: [
    /* @__PURE__ */ e.jsxs(c.Header, { children: [
      /* @__PURE__ */ e.jsx(c.Icon, { status: n != null && n.danger ? "danger" : "warning" }),
      /* @__PURE__ */ e.jsx(c.Heading, { children: n == null ? void 0 : n.title })
    ] }),
    /* @__PURE__ */ e.jsx(c.Body, { children: /* @__PURE__ */ e.jsx("p", { className: "text-sm", children: n == null ? void 0 : n.body }) }),
    /* @__PURE__ */ e.jsxs(c.Footer, { className: "gap-2", children: [
      /* @__PURE__ */ e.jsxs(k, { size: "sm", variant: "tertiary", className: "gap-1.5", onPress: r, children: [
        /* @__PURE__ */ e.jsx(m, { icon: _, size: 15 }),
        "Cancel"
      ] }),
      /* @__PURE__ */ e.jsxs(
        k,
        {
          size: "sm",
          variant: n != null && n.danger ? "danger" : "primary",
          className: "gap-1.5",
          onPress: () => {
            n && l(n), r();
          },
          children: [
            n ? /* @__PURE__ */ e.jsx(m, { icon: n.icon, size: 15 }) : null,
            n == null ? void 0 : n.label
          ]
        }
      )
    ] })
  ] }) }) });
}
const d = { top: 26, right: 12, bottom: 22, left: 34 };
function ge({
  data: n,
  series: r,
  height: l = 168,
  formatValue: o = (M) => M.toFixed(1),
  ariaLabel: v,
  className: P,
  fit: S = !1
}) {
  const { ref: M, nodeRef: B, width: Z } = Y(), [j, z] = T.useState(null), N = Z || 320, h = Math.max(40, N - d.left - d.right), C = Math.max(40, l - d.top - d.bottom), i = T.useMemo(() => {
    const t = n.flatMap((s) => r.map((L) => s.values[L.key])).filter((s) => s != null && Number.isFinite(s));
    if (!t.length) return null;
    const a = Math.min(...t), g = Math.max(...t), x = J(S && g > a ? Math.max(a >= 0 ? 0 : -1 / 0, a - (g - a) * 0.1) : Math.min(0, a), g, 3), A = x[0], D = x[x.length - 1], R = x.length > 1 ? x[1] - x[0] : 1, b = (s) => n.length === 1 ? h / 2 : s / (n.length - 1) * h, I = (s) => C - (s - A) / Math.max(1e-9, D - A) * C, $ = r.map((s) => {
      const L = ne().defined((p) => p != null && Number.isFinite(p)).x((p, O) => b(O)).y((p) => I(p)).curve(te);
      return { s, d: L(n.map((p) => p.values[s.key])) ?? "" };
    }), F = ee(n.length, Math.max(2, Math.min(5, Math.floor(h / 72)))).map((s) => ({ i: s, x: b(s), label: n[s].label }));
    return { ticks: x, step: R, x: b, y: I, paths: $, xTicks: F };
  }, [n, r, h, C, S]);
  if (!i) return null;
  const W = (t) => {
    const a = B.current;
    if (!a || n.length < 2) return;
    const g = t.clientX - a.getBoundingClientRect().left - d.left;
    z(Math.round(Math.max(0, Math.min(1, g / h)) * (n.length - 1)));
  }, u = j != null ? n[j] : null, y = j != null ? i.x(j) : 0;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: M,
      role: "img",
      "aria-label": v,
      onPointerMove: W,
      onPointerDown: W,
      onPointerLeave: () => z(null),
      className: G("relative w-full select-none touch-pan-y", P),
      style: { height: l },
      children: [
        u ? /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "pro-surface pointer-events-none absolute top-0 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap shadow-sm",
            style: { left: `${Math.max(18, Math.min(82, (d.left + y) / N * 100))}%` },
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "text-muted", children: u.label }),
              r.map(
                (t) => u.values[t.key] != null ? /* @__PURE__ */ e.jsx("span", { className: "font-mono font-bold", style: { color: t.color }, children: o(u.values[t.key]) }, t.key) : null
              )
            ]
          }
        ) : null,
        /* @__PURE__ */ e.jsx("svg", { width: N, height: l, className: "block overflow-visible", children: /* @__PURE__ */ e.jsxs("g", { transform: `translate(${d.left},${d.top})`, children: [
          i.ticks.map((t) => /* @__PURE__ */ e.jsxs("g", { children: [
            /* @__PURE__ */ e.jsx("line", { x1: 0, x2: h, y1: i.y(t), y2: i.y(t), stroke: "var(--separator)", strokeOpacity: 0.55, strokeDasharray: t === i.ticks[0] ? void 0 : "3 4" }),
            /* @__PURE__ */ e.jsx("text", { x: -6, y: i.y(t), dy: "0.32em", textAnchor: "end", fill: "var(--muted)", className: "font-mono text-[10px]", children: Q(t, i.step) })
          ] }, t)),
          i.xTicks.map((t, a) => /* @__PURE__ */ e.jsx("text", { x: t.x, y: C + 16, textAnchor: a === 0 ? "start" : a === i.xTicks.length - 1 ? "end" : "middle", fill: "var(--muted)", className: "text-[10px]", children: t.label }, t.i)),
          i.paths.map(({ s: t, d: a }) => /* @__PURE__ */ e.jsx("path", { d: a, fill: "none", stroke: t.color, strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" }, t.key)),
          u ? /* @__PURE__ */ e.jsxs("g", { children: [
            /* @__PURE__ */ e.jsx("line", { x1: y, x2: y, y1: 0, y2: C, stroke: "var(--foreground)", strokeOpacity: 0.3, strokeDasharray: "3 3" }),
            r.map(
              (t) => u.values[t.key] != null ? /* @__PURE__ */ e.jsx("circle", { cx: y, cy: i.y(u.values[t.key]), r: 3.5, fill: t.color, stroke: "var(--surface)", strokeWidth: 1.5 }, t.key) : null
            )
          ] }) : null
        ] }) })
      ]
    }
  );
}
export {
  ue as A,
  Ce as C,
  ge as L,
  pe as N,
  xe as P,
  re as S,
  me as U,
  he as W
};
