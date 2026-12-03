import { r as W, j as n, H as z, aR as G, c as N } from "./cards-DgYK5OvA.js";
import { m as U } from "./react-CIVkCSOv.js";
import { a as q, e as J } from "./useBklitChartBox-VcU0gX8_.js";
import { l as K } from "./line-Da0rCYHN.js";
import { m as Q } from "./monotone-BhAif8yO.js";
function tt({
  data: o,
  height: x = 144,
  showAxes: m = !0,
  className: y,
  ariaLabel: X = "Solar production and forecast chart"
}) {
  const v = W.useId(), f = m ? 28 : 8, b = 14, g = 14, C = m ? 22 : 6, {
    containerRef: S,
    width: j,
    innerWidth: u,
    activeIndex: k,
    handlePointerDown: B,
    handlePointerMove: $,
    handlePointerLeave: w,
    consumeClickIfScrubbed: D
  } = q({
    itemCount: o.length,
    marginLeft: f,
    marginRight: b,
    defaultWidth: 260
  }), s = Math.max(40, x - g - C), l = W.useMemo(() => {
    if (o.length === 0) return null;
    const r = Math.max(0.3, ...o.map((t) => Math.max(t.solar, t.forecast ?? 0))) * 1.14, i = u / o.length, M = Math.max(3, i * 0.64), T = (i - M) / 2, p = o.map((t, c) => {
      const h = t.solar > 2e-3 ? Math.max(2, t.solar / r * s) : 0;
      return {
        index: c,
        x: c * i + T,
        centerX: c * i + i / 2,
        barW: M,
        y: s - h,
        h,
        datum: t
      };
    }), P = p.filter((t) => t.datum.forecast !== null && t.datum.forecast > 5e-3).map((t) => ({
      x: t.centerX,
      y: s - (t.datum.forecast ?? 0) / r * s
    })), H = P.length >= 2 && K().x((t) => t.x).y((t) => t.y).curve(Q)(P) || "", L = [r, r / 2, 0].map((t) => ({
      val: t,
      y: s - t / r * s
    })), O = Math.min(o.length, Math.max(2, Math.min(5, Math.floor(u / 64)))), F = new Set(J(o.length, O)), d = p.filter((t) => F.has(t.index)).map((t) => ({ index: t.index, x: t.centerX, label: t.datum.label })), R = d.filter((t, c) => {
      if (c === 0 || c === d.length - 1) return !0;
      const h = d[c - 1].x, E = d[d.length - 1].x;
      return t.x - h >= 48 && E - t.x >= 48;
    });
    return { bars: p, forecastPath: H, yTicks: L, xTicks: R };
  }, [o, s, u]);
  if (!l)
    return /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: N(
          "flex items-center justify-center gap-2 px-3 text-xs text-muted",
          y
        ),
        style: { height: x },
        children: [
          /* @__PURE__ */ n.jsx(z, { icon: G, size: 15, className: "shrink-0 text-warning" }),
          /* @__PURE__ */ n.jsx("span", { children: "Waiting for Home Assistant solar statistics…" })
        ]
      }
    );
  const a = k !== null ? l.bars[k] : null, I = a ? (f + a.centerX) / j * 100 : 50;
  return /* @__PURE__ */ n.jsx("div", { className: N("min-w-0 w-full overflow-hidden", y), children: /* @__PURE__ */ n.jsxs(
    "div",
    {
      ref: S,
      role: "img",
      "aria-label": X,
      onPointerDown: B,
      onPointerMove: $,
      onPointerUp: w,
      onPointerLeave: w,
      onClick: (e) => D(() => e.stopPropagation()),
      className: "relative w-full select-none touch-pan-y",
      style: { height: x },
      children: [
        a ? /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "pro-surface pointer-events-none absolute top-0 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full px-2.5 py-0.5 text-[10px] font-medium whitespace-nowrap",
            style: { left: `${Math.max(20, Math.min(80, I))}%` },
            children: [
              /* @__PURE__ */ n.jsx("span", { className: "text-muted", children: a.datum.label }),
              /* @__PURE__ */ n.jsxs("span", { className: "font-mono font-bold text-warning", children: [
                a.datum.solar.toFixed(2),
                " kWh"
              ] }),
              a.datum.forecast !== null ? /* @__PURE__ */ n.jsxs("span", { className: "font-mono text-muted", children: [
                "Est ",
                a.datum.forecast.toFixed(2)
              ] }) : null
            ]
          }
        ) : null,
        /* @__PURE__ */ n.jsxs("svg", { width: "100%", height: x, viewBox: `0 0 ${j} ${x}`, className: "block max-w-full overflow-visible", children: [
          /* @__PURE__ */ n.jsx("defs", { children: /* @__PURE__ */ n.jsxs("linearGradient", { id: `sf-bar-${v}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ n.jsx("stop", { offset: "0%", stopColor: "var(--warning)", stopOpacity: 0.92 }),
            /* @__PURE__ */ n.jsx("stop", { offset: "100%", stopColor: "var(--warning)", stopOpacity: 0.32 })
          ] }) }),
          /* @__PURE__ */ n.jsxs("g", { transform: `translate(${f},${g})`, children: [
            m ? /* @__PURE__ */ n.jsx("text", { x: 0, y: -4, fill: "var(--muted)", className: "font-mono text-[9px]", children: "kWh" }) : null,
            l.yTicks.map((e, r) => /* @__PURE__ */ n.jsxs("g", { children: [
              /* @__PURE__ */ n.jsx(
                "line",
                {
                  x1: 0,
                  x2: u,
                  y1: e.y,
                  y2: e.y,
                  stroke: "var(--separator)",
                  strokeOpacity: e.val === 0 ? 0.65 : 0.35,
                  strokeDasharray: e.val === 0 ? void 0 : "3 4",
                  strokeWidth: 1
                }
              ),
              m ? /* @__PURE__ */ n.jsx(
                "text",
                {
                  x: -6,
                  y: e.y,
                  textAnchor: "end",
                  dominantBaseline: "central",
                  fill: "var(--muted)",
                  className: "font-mono text-[9px]",
                  children: e.val === 0 ? "0" : e.val.toFixed(1)
                }
              ) : null
            ] }, r)),
            l.bars.map((e) => {
              const r = Math.min(4, e.barW / 2), i = a !== null && a.index !== e.index;
              return e.h > 0 ? /* @__PURE__ */ n.jsx(
                U.rect,
                {
                  x: e.x,
                  width: e.barW,
                  rx: r,
                  fill: `url(#sf-bar-${v})`,
                  opacity: i ? 0.35 : 1,
                  initial: { y: s, height: 0 },
                  animate: { y: e.y, height: e.h },
                  transition: {
                    duration: 0.35,
                    delay: Math.min(0.22, e.index * 0.01),
                    ease: [0.22, 1, 0.36, 1]
                  }
                },
                e.index
              ) : null;
            }),
            l.forecastPath ? /* @__PURE__ */ n.jsx(
              "path",
              {
                d: l.forecastPath,
                fill: "none",
                stroke: "var(--foreground)",
                strokeOpacity: 0.58,
                strokeWidth: 1.6,
                strokeDasharray: "4 4",
                strokeLinecap: "round"
              }
            ) : null,
            a ? /* @__PURE__ */ n.jsx(
              "line",
              {
                x1: a.centerX,
                x2: a.centerX,
                y1: 0,
                y2: s,
                stroke: "var(--warning)",
                strokeOpacity: 0.5,
                strokeDasharray: "3 3",
                strokeWidth: 1.2
              }
            ) : null,
            m ? l.xTicks.map((e) => /* @__PURE__ */ n.jsx(
              "text",
              {
                x: e.x,
                y: s + 15,
                textAnchor: e.index === 0 ? "start" : e.index === o.length - 1 ? "end" : "middle",
                fill: "var(--muted)",
                className: "font-mono text-[9px]",
                children: e.label
              },
              e.index
            )) : null
          ] })
        ] })
      ]
    }
  ) });
}
export {
  tt as S
};
