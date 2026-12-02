import { j as e, c as i, W as y, D as j, a as u } from "./cards-BGWdpmBS.js";
import { P as b } from "./PowerSourcesAreaChart-DrZDB3x1.js";
import { u as N } from "./useBoxHeight-B7ETfGkP.js";
import { a as m, d as v, l as k, S as c } from "./shared-BRzye_r2.js";
import { u as C } from "./EnergyParts-_ZYZBSec.js";
function p(t) {
  if (!t.hasBattery) return null;
  const l = t.batteryChargeKW > 0.02 ? "charging" : t.batteryDischargeKW > 0.02 ? "giving" : "idle", r = l === "charging" ? `Charging ${m(t.batteryChargeKW)}` : l === "giving" ? `Powering home ${m(t.batteryDischargeKW)}` : "Resting";
  return { pct: t.batterySoC, mode: l, note: r, low: t.batterySoC !== null && t.batterySoC < 20 };
}
const f = (t, l) => t.low ? "var(--danger)" : l === "light" ? "white" : "var(--energy-battery)";
function w({ b: t, ink: l = "auto", width: r = 26 }) {
  const s = t.pct ?? (t.mode === "idle" ? 0 : 50);
  return /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 30 16", width: r, height: r * 16 / 30, "aria-hidden": !0, className: "shrink-0", children: [
    /* @__PURE__ */ e.jsx("rect", { x: "0.75", y: "0.75", width: "25.5", height: "14.5", rx: "4", fill: "none", stroke: "currentColor", strokeOpacity: "0.55", strokeWidth: "1.5" }),
    /* @__PURE__ */ e.jsx("rect", { x: "27.5", y: "5", width: "2", height: "6", rx: "1", fill: "currentColor", fillOpacity: "0.55" }),
    /* @__PURE__ */ e.jsx("rect", { x: "3", y: "3", width: Math.max(s > 0 ? 2 : 0, s / 100 * 21), height: "10", rx: "2.25", fill: f(t, l) }),
    t.mode === "charging" ? /* @__PURE__ */ e.jsx("path", { d: "M14.5 2.5 9.5 9h4l-1 4.5 5-6.5h-4z", fill: l === "light" ? "hsl(170 60% 30%)" : "var(--surface, white)", stroke: "none" }) : null
  ] });
}
const S = (t) => t === "light" ? { className: "bg-white/18 ring-1 ring-white/25 backdrop-blur-md text-white" } : {
  className: "text-foreground",
  style: { background: "color-mix(in oklab, var(--energy-battery) 14%, transparent)", boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--energy-battery) 30%, transparent)" }
};
function g({ m: t, ink: l = "auto", bare: r = !1, className: s }) {
  const a = p(t);
  if (!a) return null;
  const o = S(l);
  return /* @__PURE__ */ e.jsxs(
    "p",
    {
      className: i("inline-flex min-w-0 max-w-full items-center gap-1.5 self-start rounded-full py-1 pl-2 pr-2.5 text-xs", o.className, s),
      style: o.style,
      "aria-label": `Battery ${a.pct !== null ? `${a.pct}%, ` : ""}${a.note}`,
      children: [
        /* @__PURE__ */ e.jsx(w, { b: a, ink: l, width: 22 }),
        a.pct !== null ? /* @__PURE__ */ e.jsxs("span", { className: "shrink-0 font-semibold tabular-nums", children: [
          a.pct,
          "%"
        ] }) : null,
        r && a.pct !== null ? null : /* @__PURE__ */ e.jsx("span", { className: i("min-w-0 truncate", l === "light" ? "text-white/85" : "text-muted"), children: a.note })
      ]
    }
  );
}
function $({ m: t, ink: l = "auto", className: r }) {
  const s = p(t);
  if (!s) return null;
  const a = l === "light" ? "text-white/80" : "text-muted";
  return /* @__PURE__ */ e.jsxs("div", { className: i("flex min-w-0 flex-col items-end text-right", r), role: "group", "aria-label": `Battery ${s.pct !== null ? `${s.pct}%, ` : ""}${s.note}`, children: [
    /* @__PURE__ */ e.jsxs("p", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ e.jsx(w, { b: s, ink: l, width: 26 }),
      /* @__PURE__ */ e.jsx("span", { className: "text-2xl font-semibold leading-none tabular-nums", children: s.pct !== null ? `${s.pct}%` : m(t.batteryKW) })
    ] }),
    s.pct !== null ? /* @__PURE__ */ e.jsx("span", { className: i("mt-1.5 block h-1.5 w-full min-w-20 overflow-hidden rounded-full", l === "light" ? "bg-white/18" : "bg-default"), children: /* @__PURE__ */ e.jsx("span", { className: "block h-full rounded-full", style: { width: `${s.pct}%`, background: f(s, l) } }) }) : null,
    /* @__PURE__ */ e.jsx("p", { className: i("mt-1 max-w-full truncate text-[11px]", a), children: s.note })
  ] });
}
const W = {
  solar: "linear-gradient(150deg, hsl(42 95% 56%), hsl(22 88% 46%))",
  battery: "linear-gradient(150deg, hsl(172 55% 42%), hsl(195 55% 26%))",
  grid: "linear-gradient(150deg, hsl(212 75% 52%), hsl(228 55% 28%))",
  idle: "linear-gradient(150deg, hsl(230 25% 30%), hsl(240 30% 14%))"
}, B = "min-h-0 flex-1 overflow-hidden rounded-2xl bg-white/95 p-2 text-foreground shadow-[0_1px_3px_rgba(0,0,0,0.12)] dark:bg-[#1c1c1c]/95", E = "border-t border-white/20";
function L({ model: t, size: l, onOpenDetails: r }) {
  const s = C(), { ref: a, height: o } = N(110), x = v(t), h = k(t).filter((n) => n.key !== "battery"), d = /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 [text-shadow:0_1px_8px_rgba(0,0,0,0.18)]", children: [
    /* @__PURE__ */ e.jsx("p", { className: "text-[11px] text-white/80", children: x ? `Home now · on ${c[x].label.toLowerCase()}` : "Home now" }),
    /* @__PURE__ */ e.jsx("p", { className: i("font-extralight tracking-tighter tabular-nums", l === "s" ? "text-[30px]" : "text-[40px]", "leading-none"), children: t.homeKWText }),
    /* @__PURE__ */ e.jsx("p", { className: "mt-1 truncate text-xs text-white/80", children: t.gridNetText })
  ] });
  return /* @__PURE__ */ e.jsxs(y, { label: "Energy now", ink: "light", style: { background: W[x ?? "idle"] }, children: [
    /* @__PURE__ */ e.jsx(j, { title: "Energy now", onPress: r, ink: "light" }),
    /* @__PURE__ */ e.jsx("div", { className: "flex h-full min-h-0 flex-col gap-2 p-3.5", children: s ? /* @__PURE__ */ e.jsx("div", { className: "mt-auto text-white/80", children: s }) : l === "s" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(g, { m: t, ink: "light", bare: !0, className: "mr-8" }),
      /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: d })
    ] }) : l === "w" ? /* @__PURE__ */ e.jsxs("div", { className: "flex h-full min-w-0 gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-col justify-between gap-2", children: [
        /* @__PURE__ */ e.jsx(g, { m: t, ink: "light" }),
        /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: d })
      ] }),
      /* @__PURE__ */ e.jsx("ul", { "aria-label": "Sources now", className: "mt-8 flex min-w-0 flex-1 flex-col justify-end divide-y divide-white/20", children: h.map((n) => /* @__PURE__ */ e.jsxs("li", { className: "flex items-center gap-2 py-1 text-xs", children: [
        /* @__PURE__ */ e.jsx(u, { icon: c[n.key].icon, size: 13, className: "shrink-0 text-white/85" }),
        /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 truncate text-white/80", children: c[n.key].label }),
        /* @__PURE__ */ e.jsx("span", { className: "shrink-0 font-semibold tabular-nums", children: n.value })
      ] }, n.key)) })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 items-end justify-between gap-3", children: [
        d,
        /* @__PURE__ */ e.jsx($, { m: t, ink: "light", className: "shrink-0" })
      ] }),
      h.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: i("grid gap-2 pt-2", E), style: { gridTemplateColumns: `repeat(${h.length}, minmax(0, 1fr))` }, children: h.map((n) => /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e.jsxs("p", { className: "flex items-center gap-1 text-[11px] text-white/80", children: [
          /* @__PURE__ */ e.jsx(u, { icon: c[n.key].icon, size: 12, className: "shrink-0" }),
          c[n.key].label
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "truncate text-sm font-semibold tabular-nums", children: n.value }),
        /* @__PURE__ */ e.jsx("p", { className: "truncate text-[11px] text-white/75", children: n.note })
      ] }, n.key)) }) : null,
      /* @__PURE__ */ e.jsx("div", { className: B, children: /* @__PURE__ */ e.jsx("div", { ref: a, className: "h-full min-h-0", children: /* @__PURE__ */ e.jsx(b, { data: t.powerSourcesSeries, height: o, showAxes: !1, showLegend: !1, trimFuture: !0 }) }) })
    ] }) })
  ] });
}
export {
  L as default
};
