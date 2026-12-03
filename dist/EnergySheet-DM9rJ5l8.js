import { r as c, j as e, c as v, aQ as G, aR as D, n as A, p as he, q as ae, ba as Me, H as m, a_ as Ie, dg as Ae, cO as ue, cM as ze, S as Pe, B as L, a0 as _e, F as xe, d_ as Oe, a7 as Ye, s as We, N as Ue, aC as Ve, aD as V, Q as $e, R as Te, dZ as Xe, Z as Fe, _ as Ze } from "./cards-DgYK5OvA.js";
import { m as Qe } from "./react-CIVkCSOv.js";
import { G as qe, A as H, s as Ke } from "./GaugeChart-CGr4CnXV.js";
import { a as Je, e as et } from "./useBklitChartBox-VcU0gX8_.js";
import { P as tt } from "./PowerSourcesAreaChart-BRPIET8A.js";
import { S as st } from "./SankeyChart-bfVIb0iD.js";
import { S as ot } from "./SolarForecastBarChart-vhwRS4EP.js";
const Ee = [
  ["path", { d: "M7 6H11M7 11H15M7 16H19", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M3 3V13C3 16.7712 3 18.6569 4.17157 19.8284C5.34315 21 7.22876 21 11 21H21", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], nt = [
  ["path", { d: "M5 3H14C14.93 3 15.395 3 15.7765 3.10222C16.8117 3.37962 17.6204 4.18827 17.8978 5.22354C18 5.60504 18 6.07003 18 7H5C3.89543 7 3 6.10457 3 5C3 3.89543 3.89543 3 5 3Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M3 5V15C3 17.8284 3 19.2426 3.87868 20.1213C4.75736 21 6.17157 21 9 21H15C17.8284 21 19.2426 21 20.1213 20.1213C21 19.2426 21 17.8284 21 15V13C21 10.1716 21 8.75736 20.1213 7.87868C19.2426 7 17.8284 7 15 7H7", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M21 12H19C18.535 12 18.3025 12 18.1118 12.0511C17.5941 12.1898 17.1898 12.5941 17.0511 13.1118C17 13.3025 17 13.535 17 14C17 14.465 17 14.6975 17.0511 14.8882C17.1898 15.4059 17.5941 15.8102 18.1118 15.9489C18.3025 16 18.535 16 19 16H21", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
];
function R({
  className: t,
  containerRef: i,
  fromRef: l,
  toRef: d,
  curvature: n = 0,
  routing: C = "curve",
  reverse: h = !1,
  duration: a = 2.8,
  delay: x = 0,
  pathColor: y = "var(--separator)",
  pathOpacity: o = 0.45,
  pathWidth: $ = 2,
  gradientStartColor: b = "var(--energy-solar)",
  gradientStopColor: Z = "var(--energy-grid)",
  startXOffset: N = 0,
  startYOffset: Q = 0,
  endXOffset: T = 0,
  endYOffset: M = 0,
  active: q = !0
}) {
  const _ = c.useId(), [O, Y] = c.useState(""), [S, I] = c.useState({ width: 0, height: 0 }), F = h ? {
    x1: ["90%", "-10%"],
    x2: ["100%", "0%"],
    y1: ["0%", "0%"],
    y2: ["0%", "0%"]
  } : {
    x1: ["10%", "110%"],
    x2: ["0%", "100%"],
    y1: ["0%", "0%"],
    y2: ["0%", "0%"]
  };
  return c.useEffect(() => {
    const J = i.current;
    if (!J) return;
    let K = 0;
    const ee = () => {
      const u = i.current, j = l.current, se = d.current;
      if (!u || !j || !se) return;
      const s = u.getBoundingClientRect(), w = j.getBoundingClientRect(), k = se.getBoundingClientRect(), P = Math.round(s.width), z = Math.round(s.height);
      if (P <= 0 || z <= 0) return;
      I({ width: P, height: z });
      const p = w.left - s.left + w.width / 2 + N, W = w.top - s.top + w.height / 2 + Q, B = k.left - s.left + k.width / 2 + T, f = k.top - s.top + k.height / 2 + M;
      if (C === "orthogonal") {
        const U = B - p, E = f - W;
        if (Math.abs(U) < 2 || Math.abs(E) < 2) {
          Y(`M ${p.toFixed(1)},${W.toFixed(1)} L ${B.toFixed(1)},${f.toFixed(1)}`);
          return;
        }
        const ne = Math.min(18, Math.abs(U) * 0.4, Math.abs(E) * 0.4), ie = Math.sign(U), le = Math.sign(E), ce = f - le * ne, r = p + ie * ne;
        Y(
          `M ${p.toFixed(1)},${W.toFixed(1)} L ${p.toFixed(1)},${ce.toFixed(1)} Q ${p.toFixed(1)},${f.toFixed(1)} ${r.toFixed(1)},${f.toFixed(1)} L ${B.toFixed(1)},${f.toFixed(1)}`
        );
        return;
      }
      const oe = W - n;
      Y(
        `M ${p.toFixed(1)},${W.toFixed(1)} Q ${((p + B) / 2).toFixed(1)},${oe.toFixed(1)} ${B.toFixed(1)},${f.toFixed(1)}`
      );
    }, te = () => {
      K && window.cancelAnimationFrame(K), K = window.requestAnimationFrame(ee);
    };
    te();
    const g = new ResizeObserver(te);
    return g.observe(J), l.current && g.observe(l.current), d.current && g.observe(d.current), () => {
      g.disconnect(), K && window.cancelAnimationFrame(K);
    };
  }, [
    i,
    l,
    d,
    n,
    C,
    N,
    Q,
    T,
    M
  ]), !O || S.width === 0 || S.height === 0 ? null : /* @__PURE__ */ e.jsxs(
    "svg",
    {
      fill: "none",
      width: S.width,
      height: S.height,
      viewBox: `0 0 ${S.width} ${S.height}`,
      className: v("pointer-events-none absolute top-0 left-0 transform-gpu stroke-2", t),
      children: [
        /* @__PURE__ */ e.jsx(
          "path",
          {
            d: O,
            stroke: y,
            strokeWidth: $,
            strokeOpacity: q ? o : 0.2,
            strokeLinecap: "round"
          }
        ),
        q ? /* @__PURE__ */ e.jsx(
          "path",
          {
            d: O,
            strokeWidth: $,
            stroke: `url(#${_})`,
            strokeOpacity: "1",
            strokeLinecap: "round"
          }
        ) : null,
        /* @__PURE__ */ e.jsx("defs", { children: /* @__PURE__ */ e.jsxs(
          Qe.linearGradient,
          {
            className: "transform-gpu",
            id: _,
            gradientUnits: "userSpaceOnUse",
            initial: { x1: "0%", x2: "0%", y1: "0%", y2: "0%" },
            animate: {
              x1: F.x1,
              x2: F.x2,
              y1: F.y1,
              y2: F.y2
            },
            transition: {
              delay: x,
              duration: a,
              ease: [0.16, 1, 0.3, 1],
              repeat: 1 / 0,
              repeatDelay: 0
            },
            children: [
              /* @__PURE__ */ e.jsx("stop", { stopColor: b, stopOpacity: "0" }),
              /* @__PURE__ */ e.jsx("stop", { stopColor: b }),
              /* @__PURE__ */ e.jsx("stop", { offset: "32.5%", stopColor: Z }),
              /* @__PURE__ */ e.jsx("stop", { offset: "100%", stopColor: Z, stopOpacity: "0" })
            ]
          }
        ) })
      ]
    }
  );
}
function X({
  nodeRef: t,
  icon: i,
  iconToneClass: l,
  label: d,
  children: n
}) {
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: t,
      className: "z-[1] flex w-full max-w-[126px] flex-col gap-1 rounded-2xl bg-default/55 px-2.5 py-2 text-left shadow-2xs backdrop-blur-xs",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ e.jsx("span", { className: v("grid size-5 shrink-0 place-items-center rounded-lg", l), children: /* @__PURE__ */ e.jsx(m, { icon: i, size: 12 }) }),
          /* @__PURE__ */ e.jsx("span", { className: "truncate text-[10px] font-semibold text-muted", children: d })
        ] }),
        n
      ]
    }
  );
}
function re({
  nodeRef: t,
  icon: i,
  iconToneClass: l,
  valueText: d,
  barSplit: n
}) {
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: t,
      className: "z-[1] inline-flex flex-col gap-1 rounded-xl bg-default/60 px-2 py-1.5 shadow-2xs backdrop-blur-xs",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ e.jsx("span", { className: v("grid size-5 shrink-0 place-items-center rounded-lg", l), children: /* @__PURE__ */ e.jsx(m, { icon: i, size: 11 }) }),
          /* @__PURE__ */ e.jsx("span", { className: "whitespace-nowrap font-mono text-[11px] font-bold text-foreground", children: d })
        ] }),
        n ? /* @__PURE__ */ e.jsxs("div", { className: "flex h-1 w-full overflow-hidden rounded-full bg-default/70", children: [
          n.solarPct > 0 ? /* @__PURE__ */ e.jsx("div", { className: "h-full bg-warning", style: { width: `${n.solarPct}%` } }) : null,
          n.batPct > 0 ? /* @__PURE__ */ e.jsx("div", { className: "h-full bg-success", style: { width: `${n.batPct}%` } }) : null,
          n.gridPct > 0 ? /* @__PURE__ */ e.jsx("div", { className: "h-full bg-[var(--accent)]", style: { width: `${n.gridPct}%` } }) : null
        ] }) : null
      ]
    }
  );
}
function rt({
  model: t,
  compact: i = !1,
  showLowCarbon: l = !1,
  className: d
}) {
  const n = c.useRef(null), C = c.useRef(null), h = c.useRef(null), a = c.useRef(null), x = c.useRef(null), y = c.useRef(null), o = t.distribution, $ = /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    l ? /* @__PURE__ */ e.jsx(
      R,
      {
        containerRef: n,
        fromRef: C,
        toRef: a,
        pathWidth: 1.5,
        pathOpacity: 0.22,
        gradientStartColor: "var(--success)",
        gradientStopColor: "var(--accent)",
        active: o.lowCarbonPct > 0,
        duration: 3.4
      }
    ) : null,
    /* @__PURE__ */ e.jsx(
      R,
      {
        containerRef: n,
        fromRef: h,
        toRef: x,
        routing: "orthogonal",
        pathWidth: o.hasSolarToHome ? 2.25 : 1.25,
        pathOpacity: 0.22,
        gradientStartColor: "var(--energy-solar)",
        gradientStopColor: "var(--warning)",
        active: o.hasSolarToHome,
        duration: 2.5
      }
    ),
    /* @__PURE__ */ e.jsx(
      R,
      {
        containerRef: n,
        fromRef: h,
        toRef: a,
        routing: "orthogonal",
        pathWidth: o.hasSolarToGrid ? 2 : 1.25,
        pathOpacity: 0.2,
        gradientStartColor: "var(--energy-solar)",
        gradientStopColor: "var(--energy-export)",
        active: o.hasSolarToGrid,
        duration: 2.6
      }
    ),
    /* @__PURE__ */ e.jsx(
      R,
      {
        containerRef: n,
        fromRef: h,
        toRef: y,
        curvature: 0,
        pathWidth: o.hasSolarToBattery ? 2 : 1.25,
        pathOpacity: 0.2,
        gradientStartColor: "var(--energy-solar)",
        gradientStopColor: "var(--success)",
        active: o.hasSolarToBattery,
        duration: 2.7
      }
    ),
    /* @__PURE__ */ e.jsx(
      R,
      {
        containerRef: n,
        fromRef: a,
        toRef: x,
        curvature: 0,
        pathWidth: o.hasGridToHome ? 2.25 : 1.25,
        pathOpacity: 0.22,
        gradientStartColor: "var(--accent)",
        gradientStopColor: "var(--energy-grid)",
        active: o.hasGridToHome,
        duration: 2.4
      }
    ),
    /* @__PURE__ */ e.jsx(
      R,
      {
        containerRef: n,
        fromRef: y,
        toRef: x,
        routing: "orthogonal",
        pathWidth: o.hasBatteryToHome ? 2.25 : 1.25,
        pathOpacity: 0.22,
        gradientStartColor: "var(--success)",
        gradientStopColor: "var(--success)",
        active: o.hasBatteryToHome,
        duration: 2.5
      }
    ),
    o.hasGridToBattery ? /* @__PURE__ */ e.jsx(
      R,
      {
        containerRef: n,
        fromRef: a,
        toRef: y,
        routing: "orthogonal",
        pathWidth: 1.75,
        pathOpacity: 0.2,
        gradientStartColor: "var(--accent)",
        gradientStopColor: "var(--success)",
        active: !0,
        duration: 3
      }
    ) : null
  ] });
  if (i) {
    const b = t.isExporting ? `-${G(t.gridExportKW)}` : G(t.gridImportKW);
    return /* @__PURE__ */ e.jsxs(
      "div",
      {
        ref: n,
        className: v(
          "relative flex min-h-[164px] flex-col justify-between gap-2.5 py-1",
          d
        ),
        children: [
          $,
          /* @__PURE__ */ e.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ e.jsx(
            re,
            {
              nodeRef: h,
              icon: D,
              iconToneClass: "bg-warning/15 text-warning",
              valueText: G(t.solarKW)
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ e.jsx(
              re,
              {
                nodeRef: a,
                icon: A,
                iconToneClass: "pro-soft",
                valueText: b
              }
            ),
            /* @__PURE__ */ e.jsx(
              re,
              {
                nodeRef: x,
                icon: he,
                iconToneClass: "pro-soft",
                valueText: G(t.homeKW),
                barSplit: {
                  solarPct: o.homeRingSolarPct,
                  batPct: o.homeRingBatPct,
                  gridPct: o.homeRingGridPct
                }
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ e.jsx(
            re,
            {
              nodeRef: y,
              icon: ae,
              iconToneClass: "bg-success/15 text-success",
              valueText: t.batterySoC !== null ? `${t.batterySoC}%` : t.batteryKWText
            }
          ) })
        ]
      }
    );
  }
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: n,
      className: v(
        "relative grid min-h-[252px] grid-cols-3 grid-rows-3 place-items-center gap-2.5 py-1",
        d
      ),
      children: [
        $,
        /* @__PURE__ */ e.jsx("div", { className: "z-[1] flex w-full justify-center", children: l ? /* @__PURE__ */ e.jsx(
          X,
          {
            nodeRef: C,
            icon: Me,
            iconToneClass: "bg-success/15 text-success",
            label: "Clean",
            children: /* @__PURE__ */ e.jsxs("span", { className: "truncate font-mono text-xs font-bold text-foreground", children: [
              o.lowCarbonKwh.toFixed(1),
              " kWh"
            ] })
          }
        ) : null }),
        /* @__PURE__ */ e.jsx(
          X,
          {
            nodeRef: h,
            icon: D,
            iconToneClass: "bg-warning/15 text-warning",
            label: "Solar",
            children: /* @__PURE__ */ e.jsx("span", { className: "truncate font-mono text-xs font-bold text-foreground", children: t.solarKwh > 0.05 ? `${t.solarKwh.toFixed(1)} kWh` : G(t.solarKW) })
          }
        ),
        /* @__PURE__ */ e.jsx("div", {}),
        /* @__PURE__ */ e.jsx(
          X,
          {
            nodeRef: a,
            icon: A,
            iconToneClass: "pro-soft",
            label: "Grid",
            children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-0.5 font-mono text-[10px] leading-tight", children: [
              /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-0.5 text-[var(--accent)]", children: [
                /* @__PURE__ */ e.jsx(m, { icon: Ie, size: 9 }),
                `${t.gridImportKwh.toFixed(1)} kWh`
              ] }),
              /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-0.5 text-muted", children: [
                /* @__PURE__ */ e.jsx(m, { icon: Ae, size: 9 }),
                `${t.gridExportKwh.toFixed(1)} kWh`
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx("div", {}),
        /* @__PURE__ */ e.jsxs(
          X,
          {
            nodeRef: x,
            icon: he,
            iconToneClass: "pro-soft",
            label: "Home",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "truncate font-mono text-xs font-bold text-foreground", children: t.homeKwh > 0.05 ? `${t.homeKwh.toFixed(1)} kWh` : G(t.homeKW) }),
              /* @__PURE__ */ e.jsxs("div", { className: "flex h-1.5 w-full overflow-hidden rounded-full bg-default/70", children: [
                o.homeRingSolarPct > 0 ? /* @__PURE__ */ e.jsx("div", { className: "h-full bg-warning", style: { width: `${o.homeRingSolarPct}%` } }) : null,
                o.homeRingBatPct > 0 ? /* @__PURE__ */ e.jsx("div", { className: "h-full bg-success", style: { width: `${o.homeRingBatPct}%` } }) : null,
                o.homeRingGridPct > 0 ? /* @__PURE__ */ e.jsx("div", { className: "h-full bg-[var(--accent)]", style: { width: `${o.homeRingGridPct}%` } }) : null
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("div", {}),
        /* @__PURE__ */ e.jsx(
          X,
          {
            nodeRef: y,
            icon: ae,
            iconToneClass: "bg-success/15 text-success",
            label: t.batterySoC !== null ? `Bat ${t.batterySoC}%` : "Battery",
            children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-0.5 font-mono text-[10px] leading-tight", children: [
              /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-0.5 text-success", children: [
                /* @__PURE__ */ e.jsx(m, { icon: ue, size: 9 }),
                t.batteryDischargeKwh.toFixed(1),
                " kWh"
              ] }),
              /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-0.5 text-muted", children: [
                /* @__PURE__ */ e.jsx(m, { icon: ze, size: 9 }),
                t.batteryChargeKwh.toFixed(1),
                " kWh"
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx("div", {})
      ]
    }
  );
}
const Be = [{ from: 0, to: 50, color: "var(--energy-solar)" }, { from: 50, to: 100, color: "var(--success)" }];
function at({
  model: t,
  size: i
}) {
  const l = Math.abs(t.netGridKwh) >= 10 ? `${t.netGridKwh.toFixed(1)} kWh` : `${t.netGridKwh.toFixed(2)} kWh`;
  return /* @__PURE__ */ e.jsxs("div", { className: "relative z-[1] flex flex-col gap-2.5", children: [
    /* @__PURE__ */ e.jsx(
      qe,
      {
        importKwh: t.gridImportKwh,
        exportKwh: t.gridExportKwh,
        netKwh: t.netGridKwh
      }
    ),
    i === "1x" ? /* @__PURE__ */ e.jsxs("div", { className: "grid grid-cols-1 gap-2 @[200px]:grid-cols-2", children: [
      /* @__PURE__ */ e.jsx(
        H,
        {
          mode: "bipolar",
          value: t.netGridRatio,
          centerText: l,
          label: "Net grid",
          icon: A,
          compact: !0
        }
      ),
      /* @__PURE__ */ e.jsx(
        H,
        {
          mode: "percent",
          value: t.periodAutarkyPct,
          centerText: `${t.periodAutarkyPct}%`,
          label: "Self-sufficiency",
          icon: Pe,
          zones: Be,
          compact: !0
        }
      )
    ] }) : /* @__PURE__ */ e.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
      /* @__PURE__ */ e.jsx(
        H,
        {
          mode: "bipolar",
          value: t.netGridRatio,
          centerText: l,
          label: "Net grid import",
          icon: A,
          compact: i === "2x"
        }
      ),
      /* @__PURE__ */ e.jsx(
        H,
        {
          mode: "percent",
          value: t.selfConsumptionPct,
          centerText: `${t.selfConsumptionPct}%`,
          label: "Solar self-use",
          icon: D,
          zones: Ke("var(--success)"),
          compact: i === "2x"
        }
      ),
      /* @__PURE__ */ e.jsx(
        H,
        {
          mode: "percent",
          value: t.periodAutarkyPct,
          centerText: `${t.periodAutarkyPct}%`,
          label: "Self-sufficiency",
          icon: Pe,
          zones: Be,
          compact: i === "2x"
        }
      ),
      /* @__PURE__ */ e.jsx(
        H,
        {
          mode: "percent",
          value: t.solarForecastKwh !== null ? t.solarForecastPct : t.distribution.lowCarbonPct,
          centerText: `${t.solarForecastKwh !== null ? t.solarForecastPct : t.distribution.lowCarbonPct}%`,
          label: t.solarForecastKwh !== null ? "Solar forecast goal" : "Clean solar share",
          icon: Me,
          zones: Ke("var(--success)"),
          compact: i === "2x"
        }
      )
    ] })
  ] });
}
function it({
  data: t,
  height: i = 148,
  showAxes: l = !0,
  showLegend: d = !0,
  className: n,
  ariaLabel: C = "Electricity stacked bidirectional bar chart"
}) {
  const [h, a] = c.useState(!0), [x, y] = c.useState(!0), [o, $] = c.useState(!0), [b, Z] = c.useState(!0), [N, Q] = c.useState(!0), T = c.useId(), M = l ? 28 : 8, q = 14, _ = 14, O = l ? 22 : 6, {
    containerRef: Y,
    width: S,
    innerWidth: I,
    activeIndex: F,
    handlePointerDown: J,
    handlePointerMove: K,
    handlePointerLeave: ee,
    consumeClickIfScrubbed: te
  } = Je({
    itemCount: t.length,
    marginLeft: M,
    marginRight: q,
    defaultWidth: 260
  }), g = Math.max(44, i - _ - O), u = c.useMemo(() => {
    if (t.length === 0) return null;
    const s = Math.max(
      0.3,
      ...t.map(
        (r) => (h ? r.solar : 0) + (x ? r.batteryDischarge : 0) + (o ? r.gridImport : 0)
      )
    ), w = Math.max(
      0,
      ...t.map((r) => (b ? r.batteryCharge : 0) + (N ? r.gridExport : 0))
    ), k = w > 0.02, P = s * 1.12, z = k ? -w * 1.15 : 0, p = Math.max(0.4, P - z), W = (r) => g - (r - z) / p * g, B = W(0), f = I / t.length, oe = Math.max(3, f * 0.64), U = (f - oe) / 2, E = t.map((r, de) => {
      const ge = h ? r.solar : 0, fe = x ? r.batteryDischarge : 0, me = o ? r.gridImport : 0, ye = ge + fe + me, je = b ? r.batteryCharge : 0, we = N ? r.gridExport : 0, ve = je + we, Ge = de * f + U, He = de * f + f / 2, be = ge / p * g, Ce = fe / p * g, Se = me / p * g, Le = ye > 0 ? Math.max(2, be + Ce + Se) : 0, ke = je / p * g, Ne = we / p * g, De = ve > 0 ? Math.max(2, ke + Ne) : 0;
      return {
        index: de,
        x: Ge,
        centerX: He,
        barW: oe,
        posTotal: ye,
        negTotal: ve,
        hS: be,
        hBd: Ce,
        hGi: Se,
        hPos: Le,
        hBc: ke,
        hGe: Ne,
        hNeg: De,
        datum: r
      };
    }), ne = k ? [P, P / 2, 0, z] : [P, P / 2, 0], ie = Math.min(t.length, I < 260 ? 3 : 5), le = new Set(et(t.length, ie)), ce = E.filter((r) => le.has(r.index)).map((r) => ({
      index: r.index,
      x: r.centerX,
      label: r.datum.label
    }));
    return { zeroY: B, bars: E, yTicks: ne.map((r) => ({ val: r, y: W(r) })), xTicks: ce };
  }, [
    t,
    g,
    I,
    h,
    x,
    o,
    b,
    N
  ]);
  if (!u)
    return /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: v(
          "flex items-center justify-center gap-2 px-3 text-xs text-muted",
          n
        ),
        style: { height: i },
        children: [
          /* @__PURE__ */ e.jsx(m, { icon: Ee, size: 15, className: "shrink-0" }),
          /* @__PURE__ */ e.jsx("span", { children: "Waiting for Home Assistant hourly statistics…" })
        ]
      }
    );
  const j = F !== null ? u.bars[F] : null, se = j ? (M + j.centerX) / S * 100 : 50;
  return /* @__PURE__ */ e.jsxs("div", { className: v("flex min-w-0 w-full flex-col gap-2", n), children: [
    /* @__PURE__ */ e.jsx("div", { className: "min-w-0 w-full overflow-hidden", children: /* @__PURE__ */ e.jsxs(
      "div",
      {
        ref: Y,
        role: "img",
        "aria-label": C,
        onPointerDown: J,
        onPointerMove: K,
        onPointerUp: ee,
        onPointerLeave: ee,
        onClick: (s) => te(() => s.stopPropagation()),
        className: "relative w-full select-none touch-pan-y",
        style: { height: i },
        children: [
          j ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "pro-surface pointer-events-none absolute top-0 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full px-2.5 py-0.5 text-[10px] font-medium whitespace-nowrap",
              style: { left: `${Math.max(20, Math.min(80, se))}%` },
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "text-muted", children: j.datum.label }),
                /* @__PURE__ */ e.jsxs("span", { className: "font-mono font-bold text-foreground", children: [
                  j.posTotal.toFixed(2),
                  " kWh"
                ] }),
                j.negTotal > 0.01 ? /* @__PURE__ */ e.jsxs("span", { className: "font-mono text-[var(--energy-export)]", children: [
                  "-",
                  j.negTotal.toFixed(2),
                  " kWh"
                ] }) : null
              ]
            }
          ) : null,
          /* @__PURE__ */ e.jsx("svg", { width: "100%", height: i, viewBox: `0 0 ${S} ${i}`, className: "block max-w-full overflow-visible", children: /* @__PURE__ */ e.jsxs("g", { transform: `translate(${M},${_})`, children: [
            l ? /* @__PURE__ */ e.jsx("text", { x: 0, y: -4, fill: "var(--muted)", className: "font-mono text-[9px]", children: "kWh" }) : null,
            u.yTicks.map((s, w) => /* @__PURE__ */ e.jsxs("g", { children: [
              /* @__PURE__ */ e.jsx(
                "line",
                {
                  x1: 0,
                  x2: I,
                  y1: s.y,
                  y2: s.y,
                  stroke: "var(--separator)",
                  strokeOpacity: Math.abs(s.val) < 0.01 ? 0.65 : 0.35,
                  strokeDasharray: Math.abs(s.val) < 0.01 ? void 0 : "3 4",
                  strokeWidth: 1
                }
              ),
              l ? /* @__PURE__ */ e.jsx(
                "text",
                {
                  x: -6,
                  y: s.y,
                  textAnchor: "end",
                  dominantBaseline: "central",
                  fill: "var(--muted)",
                  className: "font-mono text-[9px]",
                  children: Math.abs(s.val) < 0.04 ? "0" : s.val.toFixed(1)
                }
              ) : null
            ] }, w)),
            u.bars.map((s) => {
              const w = Math.min(4, s.barW / 2), k = j !== null && j.index !== s.index;
              return /* @__PURE__ */ e.jsxs("g", { opacity: k ? 0.35 : 0.9, className: "transition-opacity duration-150", children: [
                s.hPos > 0 ? /* @__PURE__ */ e.jsxs("g", { children: [
                  /* @__PURE__ */ e.jsx("clipPath", { id: `el-pos-${T}-${s.index}`, children: /* @__PURE__ */ e.jsx(
                    "rect",
                    {
                      x: s.x,
                      y: u.zeroY - s.hPos,
                      width: s.barW,
                      height: s.hPos,
                      rx: w
                    }
                  ) }),
                  /* @__PURE__ */ e.jsxs("g", { clipPath: `url(#el-pos-${T}-${s.index})`, children: [
                    s.hS > 0.2 ? /* @__PURE__ */ e.jsx(
                      "rect",
                      {
                        x: s.x,
                        y: u.zeroY - s.hS,
                        width: s.barW,
                        height: s.hS,
                        fill: "var(--warning)"
                      }
                    ) : null,
                    s.hBd > 0.2 ? /* @__PURE__ */ e.jsx(
                      "rect",
                      {
                        x: s.x,
                        y: u.zeroY - s.hS - s.hBd,
                        width: s.barW,
                        height: s.hBd,
                        fill: "var(--success)"
                      }
                    ) : null,
                    s.hGi > 0.2 ? /* @__PURE__ */ e.jsx(
                      "rect",
                      {
                        x: s.x,
                        y: u.zeroY - s.hS - s.hBd - s.hGi,
                        width: s.barW,
                        height: s.hGi,
                        fill: "var(--accent)"
                      }
                    ) : null
                  ] })
                ] }) : null,
                s.hNeg > 0 ? /* @__PURE__ */ e.jsxs("g", { children: [
                  /* @__PURE__ */ e.jsx("clipPath", { id: `el-neg-${T}-${s.index}`, children: /* @__PURE__ */ e.jsx(
                    "rect",
                    {
                      x: s.x,
                      y: u.zeroY,
                      width: s.barW,
                      height: s.hNeg,
                      rx: w
                    }
                  ) }),
                  /* @__PURE__ */ e.jsxs("g", { clipPath: `url(#el-neg-${T}-${s.index})`, children: [
                    s.hBc > 0.2 ? /* @__PURE__ */ e.jsx(
                      "rect",
                      {
                        x: s.x,
                        y: u.zeroY,
                        width: s.barW,
                        height: s.hBc,
                        fill: "var(--success)",
                        fillOpacity: 0.65
                      }
                    ) : null,
                    s.hGe > 0.2 ? /* @__PURE__ */ e.jsx(
                      "rect",
                      {
                        x: s.x,
                        y: u.zeroY + s.hBc,
                        width: s.barW,
                        height: s.hGe,
                        fill: "var(--energy-export)"
                      }
                    ) : null
                  ] })
                ] }) : null
              ] }, s.index);
            }),
            l ? u.xTicks.map((s) => /* @__PURE__ */ e.jsx(
              "text",
              {
                x: s.x,
                y: g + 15,
                textAnchor: s.index === 0 ? "start" : s.index === t.length - 1 ? "end" : "middle",
                fill: "var(--muted)",
                className: "font-mono text-[9px]",
                children: s.label
              },
              s.index
            )) : null
          ] }) })
        ]
      }
    ) }),
    d ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-1.5", children: [
      /* @__PURE__ */ e.jsxs(
        L,
        {
          size: "sm",
          variant: h ? "tertiary" : "ghost",
          className: v("h-6 gap-1 rounded-full px-2 text-[10px] font-medium", !h && "opacity-50"),
          onClick: (s) => s.stopPropagation(),
          onPress: () => a((s) => !s),
          children: [
            /* @__PURE__ */ e.jsx(m, { icon: D, size: 11, className: "text-warning" }),
            /* @__PURE__ */ e.jsx("span", { children: "Solar" })
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs(
        L,
        {
          size: "sm",
          variant: x ? "tertiary" : "ghost",
          className: v("h-6 gap-1 rounded-full px-2 text-[10px] font-medium", !x && "opacity-50"),
          onClick: (s) => s.stopPropagation(),
          onPress: () => y((s) => !s),
          children: [
            /* @__PURE__ */ e.jsx(m, { icon: ae, size: 11, className: "text-success" }),
            /* @__PURE__ */ e.jsx("span", { children: "Bat discharge" })
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs(
        L,
        {
          size: "sm",
          variant: o ? "tertiary" : "ghost",
          className: v("h-6 gap-1 rounded-full px-2 text-[10px] font-medium", !o && "opacity-50"),
          onClick: (s) => s.stopPropagation(),
          onPress: () => $((s) => !s),
          children: [
            /* @__PURE__ */ e.jsx(m, { icon: ze, size: 11, className: "text-[var(--accent)]" }),
            /* @__PURE__ */ e.jsx("span", { children: "Import" })
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs(
        L,
        {
          size: "sm",
          variant: b ? "tertiary" : "ghost",
          className: v("h-6 gap-1 rounded-full px-2 text-[10px] font-medium", !b && "opacity-50"),
          onClick: (s) => s.stopPropagation(),
          onPress: () => Z((s) => !s),
          children: [
            /* @__PURE__ */ e.jsx(m, { icon: _e, size: 11, className: "text-success" }),
            /* @__PURE__ */ e.jsx("span", { children: "Bat charge" })
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs(
        L,
        {
          size: "sm",
          variant: N ? "tertiary" : "ghost",
          className: v("h-6 gap-1 rounded-full px-2 text-[10px] font-medium", !N && "opacity-50"),
          onClick: (s) => s.stopPropagation(),
          onPress: () => Q((s) => !s),
          children: [
            /* @__PURE__ */ e.jsx(m, { icon: ue, size: 11, className: "text-[var(--energy-export)]" }),
            /* @__PURE__ */ e.jsx("span", { children: "Export" })
          ]
        }
      )
    ] }) : null
  ] });
}
const Re = [
  { id: "power_flow", label: "Now", icon: xe },
  { id: "energy_usage", label: "Usage", icon: Ee },
  { id: "solar_production", label: "Solar", icon: D },
  { id: "energy_flow", label: "Flow", icon: Oe },
  { id: "energy_gauges", label: "Balance", icon: Ye }
], lt = (t) => t === "week" || t === "7d" ? "week" : t === "month" ? "month" : "today";
function pe({ model: t, itemId: i, onClose: l, start: d }) {
  var y;
  const [n, C] = c.useState(((y = Re.find((o) => o.id === i)) == null ? void 0 : y.id) ?? d), h = We((o) => o.setPeriod);
  c.useEffect(() => () => We.getState().setPeriod("today"), []);
  const a = n === "power_flow", x = a ? t.solarKW > 0.04 ? "amber" : t.isExporting ? "secure" : "blue" : t.solarKwh > 0 ? "amber" : "blue";
  return /* @__PURE__ */ e.jsxs(
    Ue,
    {
      title: "Energy details",
      onClose: l,
      hero: /* @__PURE__ */ e.jsx(
        Ze,
        {
          icon: xe,
          eyebrow: a ? "Energy now" : `Energy · ${t.dateLabel}`,
          tone: x,
          headline: a ? `Home uses ${t.homeKWText}` : `${t.homeKwhText} used`,
          sub: a ? [`${t.selfSufficiencyPct}% from clean sources`, t.gridNetText].filter(Boolean).join(" · ") : [`${t.periodAutarkyPct}% self-powered`, `net ${t.netCostText}`].join(" · "),
          onClose: l
        }
      ),
      toolbar: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx(Fe, { label: "Energy view", value: n, onChange: C, options: Re.map((o) => ({ id: o.id, label: o.label, icon: o.icon })) }),
        a ? null : /* @__PURE__ */ e.jsx(
          Fe,
          {
            label: "Period",
            value: lt(t.period),
            onChange: (o) => h(o),
            options: [
              { id: "today", label: "Today" },
              { id: "week", label: "Week" },
              { id: "month", label: "Month" }
            ]
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ e.jsxs(Ve, { children: [
          /* @__PURE__ */ e.jsx(V, { icon: he, label: "Home", value: a ? t.homeKWText : t.homeKwhText, note: a ? `${t.selfSufficiencyPct}% clean` : `${t.periodAutarkyPct}% self-powered` }),
          /* @__PURE__ */ e.jsx(
            V,
            {
              icon: D,
              tone: t.solarKW > 0.04 || t.solarKwh > 0 ? "warning" : "default",
              label: "Solar",
              value: a ? t.solarKWText : t.solarKwhText,
              note: a ? t.solarKW > 0.04 ? "Producing" : "Idle" : `${t.selfConsumptionPct}% used at home`
            }
          ),
          /* @__PURE__ */ e.jsx(
            V,
            {
              icon: t.isExporting ? ue : A,
              tone: t.isExporting || t.netGridKwh < 0 ? "success" : "active",
              label: "Grid",
              value: a ? t.gridNetText.replace(/^(Exporting|Importing)\s+/, "") : t.netGridKwhText.replace(" net", ""),
              note: a ? t.isExporting ? "Sending back" : "Drawing" : `${t.gridExportKwhText} sent back`
            }
          ),
          a && t.hasBattery ? /* @__PURE__ */ e.jsx(
            V,
            {
              icon: ae,
              tone: t.batterySoC !== null && t.batterySoC < 20 ? "warning" : "success",
              label: "Battery",
              value: t.batterySoC !== null ? `${t.batterySoC}%` : t.batteryKWText,
              note: t.batteryStatusLabel
            }
          ) : /* @__PURE__ */ e.jsx(V, { icon: nt, tone: t.netCost <= 0 ? "success" : "default", label: "Net cost", value: t.netCostText, note: `${t.gridImportKwhText} bought` })
        ] }),
        /* @__PURE__ */ e.jsx($e, { title: a ? "Where power comes from" : void 0, plain: !0, children: /* @__PURE__ */ e.jsx("div", { className: "pro-surface flex flex-col gap-3 rounded-[18px] p-3.5", children: n === "power_flow" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(rt, { model: t, showLowCarbon: !0 }),
          /* @__PURE__ */ e.jsx(tt, { data: t.powerSourcesSeries, height: 186, showAxes: !0, showLegend: !0, liveWatts: { solarKW: t.solarKW, gridKW: t.gridKW, batteryKW: t.batteryKW, homeKW: t.homeKW } })
        ] }) : n === "energy_usage" ? /* @__PURE__ */ e.jsx(it, { data: t.electricitySeries, height: 216, showAxes: !0, showLegend: !0 }) : n === "solar_production" ? /* @__PURE__ */ e.jsx(ot, { data: t.solarForecastSeries, height: 216, showAxes: !0 }) : n === "energy_flow" ? /* @__PURE__ */ e.jsx(st, { nodes: t.energyFlowFull.nodes, links: t.energyFlowFull.links, height: 280 }) : /* @__PURE__ */ e.jsx(at, { model: t, size: "2x2" }) }) }),
        /* @__PURE__ */ e.jsx($e, { title: "Biggest users", aside: `${t.homeKwhText} in all`, children: t.topConsumers.length === 0 ? /* @__PURE__ */ e.jsx(Te, { icon: A, title: "No device meters", subtitle: "Devices with an energy sensor show up here." }) : t.topConsumers.map((o) => /* @__PURE__ */ e.jsx(Te, { icon: xe, tone: "active", title: o.name, trailing: /* @__PURE__ */ e.jsx("span", { className: "text-sm font-medium tabular-nums", children: o.kwhText }), children: /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e.jsx("span", { className: "h-1.5 flex-1 overflow-hidden rounded-full bg-default/70", children: /* @__PURE__ */ e.jsx("span", { className: "block h-full rounded-full bg-[var(--accent)]", style: { width: `${Math.min(100, Math.max(4, o.sharePct))}%` } }) }),
          /* @__PURE__ */ e.jsxs("span", { className: "w-9 text-right text-xs tabular-nums text-muted", children: [
            o.sharePct,
            "%"
          ] })
        ] }) }, o.id)) }),
        /* @__PURE__ */ e.jsxs(
          L,
          {
            size: "sm",
            variant: "secondary",
            className: "self-center",
            onPress: () => Xe("energy"),
            children: [
              "Open the Energy page",
              /* @__PURE__ */ e.jsx(m, { icon: Ie, size: 14 })
            ]
          }
        )
      ]
    }
  );
}
const ft = (t) => /* @__PURE__ */ e.jsx(pe, { ...t, start: "power_flow" }), mt = (t) => /* @__PURE__ */ e.jsx(pe, { ...t, start: "energy_usage" }), yt = (t) => /* @__PURE__ */ e.jsx(pe, { ...t, start: "energy_flow" });
export {
  yt as EnergyFlowSheet,
  ft as EnergyNowSheet,
  mt as EnergyTodaySheet
};
