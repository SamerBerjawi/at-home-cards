import { r as g, j as t, H as $, x as bt, c as w, aQ as j, B as G, aR as kt, n as St, a0 as Pt, p as Ct } from "./cards-D4xllC4t.js";
import { m as Nt } from "./react-BbZStk4Y.js";
import { n as wt, t as $t } from "./chartTicks-_H5e-BnJ.js";
import { a as It, e as Dt } from "./useBklitChartBox-yt68Xi6d.js";
import { l as T } from "./line-Da0rCYHN.js";
import { m as I } from "./monotone-BhAif8yO.js";
import { d as Z } from "./area-DLQtCxoA.js";
const Mt = {
  "--ps-solar": "#ff9800",
  "--ps-grid": "#488fc2",
  "--ps-return": "#8353d1",
  "--ps-battery": "#4db6ac"
};
function L(h, n) {
  if (h.length === 0 || n.length === 0) return "";
  const D = T().x((x) => x.x).y((x) => x.y).curve(I)(h) || "", p = T().x((x) => x.x).y((x) => x.y).curve(I)([...n].reverse());
  return !D || !p ? "" : `${D} L ${n[n.length - 1].x.toFixed(1)} ${n[n.length - 1].y.toFixed(1)} ${p.replace(/^M/, "L")} Z`;
}
function Wt({
  data: h,
  height: n = 148,
  showAxes: k = !0,
  showLegend: D = !0,
  liveWatts: p,
  trimFuture: x = !1,
  className: R,
  ariaLabel: q = "Power sources bidirectional chart"
}) {
  const i = g.useMemo(() => x ? h.filter((e) => !e.future) : h, [h, x]), o = g.useMemo(() => h.filter((e) => !e.future), [h]), [u, J] = g.useState(!0), [m, tt] = g.useState(!0), [c, st] = g.useState(!0), [S, et] = g.useState(!0), l = g.useId(), E = k ? 28 : 10, rt = 14, K = 14, at = k ? 22 : 8, {
    containerRef: ot,
    width: X,
    innerWidth: P,
    activeIndex: v,
    handlePointerDown: nt,
    handlePointerMove: it,
    handlePointerLeave: Y,
    consumeClickIfScrubbed: lt
  } = It({
    itemCount: i.length,
    marginLeft: E,
    marginRight: rt,
    defaultWidth: 260
  }), C = Math.max(44, n - K - at), r = g.useMemo(() => {
    if (o.length === 0) return null;
    const e = Math.max(
      0.1,
      ...o.map((s) => {
        const a = u ? s.solar : 0, gt = c ? s.batteryDischarge : 0, jt = m ? s.gridImport : 0, vt = S ? s.home : 0;
        return Math.max(a + gt + jt, vt);
      })
    ), B = Math.max(
      0,
      ...o.map((s) => (c ? s.batteryCharge : 0) + (m ? s.gridExport : 0))
    ), ct = B > 0.04, b = wt(ct ? -B : 0, e), xt = b[b.length - 1], V = b[0], dt = b.length > 1 ? b[1] - b[0] : 1, mt = Math.max(1e-6, xt - V), y = (s) => C - (s - V) / mt * C, A = y(0), f = i.length <= 1 ? 0 : P / (i.length - 1), z = o.map((s, a) => ({
      x: a * f,
      y: y(u ? s.solar : 0)
    })), H = o.map((s, a) => ({
      x: a * f,
      y: y((u ? s.solar : 0) + (c ? s.batteryDischarge : 0))
    })), _ = o.map((s, a) => ({
      x: a * f,
      y: y(
        (u ? s.solar : 0) + (c ? s.batteryDischarge : 0) + (m ? s.gridImport : 0)
      )
    })), W = o.map((s, a) => ({
      x: a * f,
      y: y(-(c ? s.batteryCharge : 0))
    })), F = o.map((s, a) => ({
      x: a * f,
      y: y(-((c ? s.batteryCharge : 0) + (m ? s.gridExport : 0)))
    })), Q = o.map((s, a) => ({
      x: a * f,
      y: y(s.home)
    })), N = T().x((s) => s.x).y((s) => s.y).curve(I), ht = Z().x((s) => s.x).y0(A).y1((s) => s.y).curve(I)(z) || "", U = i.length >= 100 && i.every((s) => typeof s.t == "number"), ut = P < 300 ? 6 : 4, yt = U ? new Set(
      i.map((s, a) => ({ i: a, at: new Date(s.t) })).filter(({ at: s }) => s.getMinutes() === 0 && s.getHours() % ut === 0).map(({ i: s }) => s)
    ) : new Set(Dt(i.length, Math.min(i.length, P < 260 ? 3 : 5))), ft = i.map((s, a) => ({ index: a, x: a * f, label: s.label })).filter((s) => yt.has(s.index));
    return {
      zeroY: A,
      solarArea: ht,
      batDisArea: L(H, z),
      gridImpArea: L(_, H),
      batChgArea: Z().x((s) => s.x).y0(A).y1((s) => s.y).curve(I)(W) || "",
      gridExpArea: L(F, W),
      solarStroke: N(z) || "",
      batDisStroke: N(H) || "",
      gridImpStroke: N(_) || "",
      batChgStroke: N(W) || "",
      gridExpStroke: N(F) || "",
      homeStroke: N(Q) || "",
      homePts: Q,
      yTicks: [...b].reverse().map((s) => ({ val: s, y: y(s), label: $t(s, dt) })),
      xTicks: ft,
      isDay: U,
      anySolar: u && o.some((s) => s.solar > 0.02),
      anyBatDis: c && o.some((s) => s.batteryDischarge > 0.02),
      anyGridImp: m && o.some((s) => s.gridImport > 0.02),
      anyBatChg: c && o.some((s) => s.batteryCharge > 0.02),
      anyGridExp: m && o.some((s) => s.gridExport > 0.02),
      stepX: f
    };
  }, [o, i, C, P, u, m, c, S]);
  if (!r)
    return /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: w(
          "flex items-center justify-center gap-2 px-3 text-xs text-muted",
          R
        ),
        style: { height: n },
        children: [
          /* @__PURE__ */ t.jsx($, { icon: bt, size: 15, className: "shrink-0" }),
          /* @__PURE__ */ t.jsx("span", { children: "Waiting for Home Assistant power statistics…" })
        ]
      }
    );
  const O = v !== null ? i[v] : null, d = O && !O.future ? O : null, M = v !== null ? v * r.stepX : 0, pt = (E + M) / X * 100;
  return /* @__PURE__ */ t.jsxs("div", { className: w("flex min-w-0 w-full flex-col gap-2", R), style: Mt, children: [
    /* @__PURE__ */ t.jsx("div", { className: "min-w-0 w-full overflow-hidden", children: /* @__PURE__ */ t.jsxs(
      "div",
      {
        ref: ot,
        role: "img",
        "aria-label": q,
        onPointerDown: nt,
        onPointerMove: it,
        onPointerUp: Y,
        onPointerLeave: Y,
        onClick: (e) => lt(() => e.stopPropagation()),
        className: "relative w-full select-none touch-pan-y",
        style: { height: n },
        children: [
          d ? /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: "pro-surface pointer-events-none absolute top-0 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full px-2.5 py-0.5 text-[10px] font-medium whitespace-nowrap",
              style: { left: `${Math.max(20, Math.min(80, pt))}%` },
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "text-muted", children: d.label }),
                /* @__PURE__ */ t.jsx("span", { className: "font-mono font-bold text-foreground", children: j(d.home) }),
                d.solar > 0.02 ? /* @__PURE__ */ t.jsxs("span", { className: "font-mono text-[var(--ps-solar)]", children: [
                  "PV ",
                  j(d.solar)
                ] }) : null,
                d.gridExport > 0.02 ? /* @__PURE__ */ t.jsxs("span", { className: "font-mono text-[var(--ps-return)]", children: [
                  "-",
                  j(d.gridExport)
                ] }) : d.gridImport > 0.02 ? /* @__PURE__ */ t.jsxs("span", { className: "font-mono text-[var(--ps-grid)]", children: [
                  "+",
                  j(d.gridImport)
                ] }) : null
              ]
            }
          ) : null,
          /* @__PURE__ */ t.jsxs("svg", { width: "100%", height: n, viewBox: `0 0 ${X} ${n}`, className: "block max-w-full overflow-visible", children: [
            /* @__PURE__ */ t.jsxs("defs", { children: [
              /* @__PURE__ */ t.jsxs("linearGradient", { id: `ps-solar-${l}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ t.jsx("stop", { offset: "0%", stopColor: "var(--ps-solar)", stopOpacity: 0.55 }),
                /* @__PURE__ */ t.jsx("stop", { offset: "100%", stopColor: "var(--ps-solar)", stopOpacity: 0.3 })
              ] }),
              /* @__PURE__ */ t.jsxs("linearGradient", { id: `ps-batd-${l}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ t.jsx("stop", { offset: "0%", stopColor: "var(--ps-battery)", stopOpacity: 0.55 }),
                /* @__PURE__ */ t.jsx("stop", { offset: "100%", stopColor: "var(--ps-battery)", stopOpacity: 0.3 })
              ] }),
              /* @__PURE__ */ t.jsxs("linearGradient", { id: `ps-gridi-${l}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ t.jsx("stop", { offset: "0%", stopColor: "var(--ps-grid)", stopOpacity: 0.55 }),
                /* @__PURE__ */ t.jsx("stop", { offset: "100%", stopColor: "var(--ps-grid)", stopOpacity: 0.3 })
              ] }),
              /* @__PURE__ */ t.jsxs("linearGradient", { id: `ps-batc-${l}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ t.jsx("stop", { offset: "0%", stopColor: "var(--ps-battery)", stopOpacity: 0.3 }),
                /* @__PURE__ */ t.jsx("stop", { offset: "100%", stopColor: "var(--ps-battery)", stopOpacity: 0.55 })
              ] }),
              /* @__PURE__ */ t.jsxs("linearGradient", { id: `ps-gride-${l}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ t.jsx("stop", { offset: "0%", stopColor: "var(--ps-return)", stopOpacity: 0.3 }),
                /* @__PURE__ */ t.jsx("stop", { offset: "100%", stopColor: "var(--ps-return)", stopOpacity: 0.55 })
              ] }),
              /* @__PURE__ */ t.jsx("clipPath", { id: `ps-clip-${l}`, children: /* @__PURE__ */ t.jsx(
                Nt.rect,
                {
                  x: 0,
                  y: -8,
                  height: C + 16,
                  initial: { width: 0 },
                  animate: { width: P + 8 },
                  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                }
              ) })
            ] }),
            /* @__PURE__ */ t.jsxs("g", { transform: `translate(${E},${K})`, children: [
              k ? /* @__PURE__ */ t.jsx("text", { x: 0, y: -4, fill: "var(--muted)", className: "font-mono text-[9px]", children: "kW" }) : null,
              r.yTicks.map((e, B) => /* @__PURE__ */ t.jsxs("g", { children: [
                /* @__PURE__ */ t.jsx(
                  "line",
                  {
                    x1: 0,
                    x2: P,
                    y1: e.y,
                    y2: e.y,
                    stroke: "var(--separator)",
                    strokeOpacity: e.val === 0 ? 0.65 : 0.35,
                    strokeDasharray: e.val === 0 ? void 0 : "3 4",
                    strokeWidth: 1
                  }
                ),
                k ? /* @__PURE__ */ t.jsx(
                  "text",
                  {
                    x: -6,
                    y: e.y,
                    textAnchor: "end",
                    dominantBaseline: "central",
                    fill: "var(--muted)",
                    className: "font-mono text-[9px]",
                    children: e.label
                  }
                ) : null
              ] }, B)),
              /* @__PURE__ */ t.jsxs("g", { clipPath: `url(#ps-clip-${l})`, children: [
                r.anyBatChg ? /* @__PURE__ */ t.jsx("path", { d: r.batChgArea, fill: `url(#ps-batc-${l})` }) : null,
                r.anyGridExp ? /* @__PURE__ */ t.jsx("path", { d: r.gridExpArea, fill: `url(#ps-gride-${l})` }) : null,
                r.anySolar ? /* @__PURE__ */ t.jsx("path", { d: r.solarArea, fill: `url(#ps-solar-${l})` }) : null,
                r.anyBatDis ? /* @__PURE__ */ t.jsx("path", { d: r.batDisArea, fill: `url(#ps-batd-${l})` }) : null,
                r.anyGridImp ? /* @__PURE__ */ t.jsx("path", { d: r.gridImpArea, fill: `url(#ps-gridi-${l})` }) : null,
                r.anySolar ? /* @__PURE__ */ t.jsx("path", { d: r.solarStroke, fill: "none", stroke: "var(--ps-solar)", strokeWidth: 1.6 }) : null,
                r.anyBatDis ? /* @__PURE__ */ t.jsx("path", { d: r.batDisStroke, fill: "none", stroke: "var(--ps-battery)", strokeWidth: 1.6 }) : null,
                r.anyGridImp ? /* @__PURE__ */ t.jsx("path", { d: r.gridImpStroke, fill: "none", stroke: "var(--ps-grid)", strokeWidth: 1.6 }) : null,
                r.anyBatChg ? /* @__PURE__ */ t.jsx("path", { d: r.batChgStroke, fill: "none", stroke: "var(--ps-battery)", strokeWidth: 1.4 }) : null,
                r.anyGridExp ? /* @__PURE__ */ t.jsx("path", { d: r.gridExpStroke, fill: "none", stroke: "var(--ps-return)", strokeWidth: 1.4 }) : null,
                S && r.homeStroke ? /* @__PURE__ */ t.jsx(
                  "path",
                  {
                    d: r.homeStroke,
                    fill: "none",
                    stroke: "var(--foreground)",
                    strokeOpacity: 0.72,
                    strokeDasharray: "4 3",
                    strokeWidth: 1.5
                  }
                ) : null
              ] }),
              d && v !== null ? /* @__PURE__ */ t.jsxs("g", { children: [
                /* @__PURE__ */ t.jsx(
                  "line",
                  {
                    x1: M,
                    x2: M,
                    y1: 0,
                    y2: C,
                    stroke: "var(--accent)",
                    strokeOpacity: 0.45,
                    strokeDasharray: "3 3",
                    strokeWidth: 1.25
                  }
                ),
                S && r.homePts[v] ? /* @__PURE__ */ t.jsx(
                  "circle",
                  {
                    cx: M,
                    cy: r.homePts[v].y,
                    r: 4,
                    fill: "var(--surface)",
                    stroke: "var(--foreground)",
                    strokeWidth: 2
                  }
                ) : null
              ] }) : null,
              k ? r.xTicks.map((e) => /* @__PURE__ */ t.jsx(
                "text",
                {
                  x: e.x,
                  y: C + 15,
                  textAnchor: e.index === 0 ? "start" : e.index === i.length - 1 ? "end" : "middle",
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
    ) }),
    D ? /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-1.5", children: [
      /* @__PURE__ */ t.jsxs(
        G,
        {
          size: "sm",
          variant: u ? "tertiary" : "ghost",
          className: w("h-6 gap-1 rounded-full px-2 text-[11px] font-medium", !u && "opacity-50"),
          onClick: (e) => e.stopPropagation(),
          onPress: () => J((e) => !e),
          children: [
            /* @__PURE__ */ t.jsx($, { icon: kt, size: 11, className: "text-[var(--ps-solar)]" }),
            /* @__PURE__ */ t.jsxs("span", { children: [
              "Solar",
              p ? ` ${j(p.solarKW)}` : ""
            ] })
          ]
        }
      ),
      /* @__PURE__ */ t.jsxs(
        G,
        {
          size: "sm",
          variant: m ? "tertiary" : "ghost",
          className: w("h-6 gap-1 rounded-full px-2 text-[11px] font-medium", !m && "opacity-50"),
          onClick: (e) => e.stopPropagation(),
          onPress: () => tt((e) => !e),
          children: [
            /* @__PURE__ */ t.jsx($, { icon: St, size: 11, className: "text-[var(--ps-grid)]" }),
            /* @__PURE__ */ t.jsxs("span", { children: [
              "Grid",
              p ? ` ${j(Math.abs(p.gridKW))}` : ""
            ] })
          ]
        }
      ),
      /* @__PURE__ */ t.jsxs(
        G,
        {
          size: "sm",
          variant: c ? "tertiary" : "ghost",
          className: w("h-6 gap-1 rounded-full px-2 text-[11px] font-medium", !c && "opacity-50"),
          onClick: (e) => e.stopPropagation(),
          onPress: () => st((e) => !e),
          children: [
            /* @__PURE__ */ t.jsx($, { icon: Pt, size: 11, className: "text-[var(--ps-battery)]" }),
            /* @__PURE__ */ t.jsxs("span", { children: [
              "Battery",
              p ? ` ${j(Math.abs(p.batteryKW))}` : ""
            ] })
          ]
        }
      ),
      /* @__PURE__ */ t.jsxs(
        G,
        {
          size: "sm",
          variant: S ? "tertiary" : "ghost",
          className: w("h-6 gap-1 rounded-full px-2 text-[11px] font-medium", !S && "opacity-50"),
          onClick: (e) => e.stopPropagation(),
          onPress: () => et((e) => !e),
          children: [
            /* @__PURE__ */ t.jsx($, { icon: Ct, size: 11, className: "text-foreground" }),
            /* @__PURE__ */ t.jsxs("span", { children: [
              "Consumption",
              p ? ` ${j(p.homeKW)}` : ""
            ] })
          ]
        }
      )
    ] }) : null
  ] });
}
export {
  Wt as P
};
