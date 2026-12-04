import { r as M, j as n, c as st } from "./cards-D4xllC4t.js";
import { m as ot } from "./react-BbZStk4Y.js";
import { u as rt } from "./useBklitChartBox-yt68Xi6d.js";
import { l as at } from "./line-Da0rCYHN.js";
import { m as H } from "./monotone-BhAif8yO.js";
import { d as it } from "./area-DLQtCxoA.js";
function U(s, a) {
  const x = Math.min(Math.max(0, Math.floor(a)), s);
  if (x === 0) return [];
  if (x === 1) return [0];
  const m = s - 1;
  return Array.from(
    { length: x },
    (v, r) => Math.round(r * m / (x - 1))
  );
}
function lt(s, a, x) {
  if (s.length === 0 || a <= 0 || x <= 0) return [];
  const m = Math.min(s.length, Math.max(2, Math.floor(a / 54))), v = new Set(U(s.length, m)), r = [], O = 38, g = 14, w = 24;
  for (const d of s) {
    if (!v.has(d.index)) continue;
    const f = Math.max(w, Math.min(a - w, d.x)), p = d.y - 11, P = d.y + 15, b = p >= 11 ? p : Math.min(x - 6, P);
    r.some(
      (j) => Math.abs(f - j.x) < O && Math.abs(b - j.y) < g
    ) || r.push({ index: d.index, x: f, y: b, text: d.text });
  }
  return r;
}
const c = { top: 22, right: 20, bottom: 24, left: 20 };
function ft({
  data: s,
  height: a = 148,
  className: x,
  formatValue: m = (g) => `${Math.round(g)}°`,
  showValueLabels: v = !0,
  accentColor: r = "var(--accent)",
  ariaLabel: O = "Hourly trend chart"
}) {
  const { ref: g, nodeRef: w, width: d } = rt(), f = M.useRef(!1), p = M.useRef(null), [P, b] = M.useState(null), C = M.useId(), j = `bklit-area-fill-${C}`, S = `bklit-area-clip-${C}`, I = d > 0 ? d : 320, u = Math.max(40, I - c.left - c.right), l = Math.max(40, a - c.top - c.bottom), { coords: X, areaPath: Y, strokePath: B, gridYs: W, valueLabels: q, xTicks: F } = M.useMemo(() => {
    if (s.length === 0)
      return {
        coords: [],
        areaPath: "",
        strokePath: "",
        gridYs: [],
        valueLabels: [],
        xTicks: []
      };
    const t = s.map((e) => e.value), i = Math.min(...t), N = Math.max(...t), R = Math.max(2, N - i), $ = i - R * 0.22, A = N + R * 0.25, L = Math.max(1, A - $), h = s.map((e, y) => {
      const T = s.length === 1 ? u / 2 : y / (s.length - 1) * u, G = (e.value - $) / L, nt = l - G * l;
      return { index: y, x: T, y: nt, datum: e };
    }), D = at().x((e) => e.x).y((e) => e.y).curve(H), Q = it().x((e) => e.x).y0(l).y1((e) => e.y).curve(H), Z = Math.min(s.length, Math.max(2, Math.min(6, Math.floor(u / 64)))), V = new Set(U(s.length, Z)), k = h.filter((e) => V.has(e.index)).map((e) => ({ index: e.index, x: e.x, label: e.datum.label })), tt = k.filter((e, y) => {
      if (y === 0 || y === k.length - 1) return !0;
      const T = k[y - 1].x, G = k[k.length - 1].x;
      return e.x - T >= 48 && G - e.x >= 48;
    }), et = v ? lt(
      h.map((e) => ({ index: e.index, x: e.x, y: e.y, text: m(e.datum.value) })),
      u,
      l
    ) : [];
    return {
      coords: h,
      areaPath: Q(h) || "",
      strokePath: D(h) || "",
      gridYs: [l * 0.25, l * 0.62, l],
      valueLabels: et,
      xTicks: tt
    };
  }, [s, u, l, m, v]), z = M.useCallback(
    (t) => {
      const i = w.current;
      if (!i || X.length === 0) return;
      const N = i.getBoundingClientRect(), R = t - N.left - c.left, $ = Math.max(0, Math.min(u, R));
      let A = 0, L = 1 / 0;
      for (const h of X) {
        const D = Math.abs(h.x - $);
        D < L && (L = D, A = h.index);
      }
      b(A);
    },
    [X, u]
  ), _ = (t) => {
    p.current = t.clientX, f.current = !1, z(t.clientX);
  }, J = (t) => {
    p.current !== null && Math.abs(t.clientX - p.current) > 6 && (f.current = !0), z(t.clientX);
  }, E = () => {
    p.current = null, b(null);
  };
  if (s.length === 0) return null;
  const o = P !== null ? X[P] : null, K = o ? (c.left + o.x) / I * 100 : 50;
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      ref: g,
      role: "img",
      "aria-label": O,
      onPointerDown: _,
      onPointerMove: J,
      onPointerUp: E,
      onPointerLeave: E,
      onClick: (t) => {
        f.current && (t.stopPropagation(), f.current = !1);
      },
      className: st("relative w-full select-none touch-pan-y", x),
      style: { height: a },
      children: [
        o ? /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "pro-surface pointer-events-none absolute top-0 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
            style: { left: `${Math.max(16, Math.min(84, K))}%` },
            children: [
              /* @__PURE__ */ n.jsx("span", { className: "text-muted", children: o.datum.label }),
              /* @__PURE__ */ n.jsx("span", { className: "font-mono font-bold text-foreground", children: m(o.datum.value) }),
              o.datum.secondary ? /* @__PURE__ */ n.jsx("span", { className: "font-mono text-[10px]", style: { color: r }, children: o.datum.secondary }) : null
            ]
          }
        ) : null,
        /* @__PURE__ */ n.jsxs("svg", { width: I, height: a, viewBox: `0 0 ${I} ${a}`, className: "block overflow-visible", children: [
          /* @__PURE__ */ n.jsxs("defs", { children: [
            /* @__PURE__ */ n.jsxs("linearGradient", { id: j, x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ n.jsx("stop", { offset: "0%", stopColor: r, stopOpacity: 0.28 }),
              /* @__PURE__ */ n.jsx("stop", { offset: "85%", stopColor: r, stopOpacity: 0.04 }),
              /* @__PURE__ */ n.jsx("stop", { offset: "100%", stopColor: r, stopOpacity: 0 })
            ] }),
            /* @__PURE__ */ n.jsx("clipPath", { id: S, children: /* @__PURE__ */ n.jsx(
              ot.rect,
              {
                x: 0,
                y: -22,
                height: a + c.top,
                initial: { width: 0 },
                animate: { width: u + c.right },
                transition: { duration: 0.75, ease: [0.85, 0, 0.15, 1] }
              }
            ) })
          ] }),
          /* @__PURE__ */ n.jsxs("g", { transform: `translate(${c.left},${c.top})`, children: [
            W.map((t, i) => /* @__PURE__ */ n.jsx(
              "line",
              {
                x1: 0,
                x2: u,
                y1: t,
                y2: t,
                stroke: "var(--separator)",
                strokeDasharray: i === W.length - 1 ? void 0 : "3 4",
                strokeOpacity: i === W.length - 1 ? 0.65 : 0.45,
                strokeWidth: 1
              },
              i
            )),
            /* @__PURE__ */ n.jsxs("g", { clipPath: `url(#${S})`, children: [
              Y ? /* @__PURE__ */ n.jsx("path", { d: Y, fill: `url(#${j})` }) : null,
              B ? /* @__PURE__ */ n.jsx(
                "path",
                {
                  d: B,
                  fill: "none",
                  stroke: r,
                  strokeWidth: 2.25,
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              ) : null
            ] }),
            q.map((t) => {
              const i = o !== null && o.index !== t.index;
              return /* @__PURE__ */ n.jsx(
                "text",
                {
                  x: t.x,
                  y: t.y,
                  textAnchor: "middle",
                  fill: "var(--foreground)",
                  fillOpacity: i ? 0.25 : 0.85,
                  className: "font-mono text-[10px] font-semibold transition-opacity",
                  children: t.text
                },
                t.index
              );
            }),
            o ? /* @__PURE__ */ n.jsxs("g", { children: [
              /* @__PURE__ */ n.jsx(
                "line",
                {
                  x1: o.x,
                  x2: o.x,
                  y1: 0,
                  y2: l,
                  stroke: r,
                  strokeDasharray: "3 3",
                  strokeOpacity: 0.55,
                  strokeWidth: 1.25
                }
              ),
              /* @__PURE__ */ n.jsx(
                "circle",
                {
                  cx: o.x,
                  cy: o.y,
                  r: 5.5,
                  fill: "var(--surface)",
                  stroke: r,
                  strokeWidth: 2.25
                }
              )
            ] }) : null,
            F.map((t) => /* @__PURE__ */ n.jsx(
              "text",
              {
                x: t.x,
                y: l + 17,
                textAnchor: t.index === 0 ? "start" : t.index === s.length - 1 ? "end" : "middle",
                fill: "var(--muted)",
                className: "font-mono text-[10px]",
                children: t.label
              },
              t.index
            ))
          ] })
        ] })
      ]
    }
  );
}
export {
  ft as A
};
