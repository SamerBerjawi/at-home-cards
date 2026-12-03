import { f as g, j as e, c as x, W as j, D as v } from "./cards-wmlc-Cvv.js";
import { S as d, F as w, k as h } from "./shared-D9_JR1CT.js";
import { u as b } from "./EnergyParts-D52LpZ4_.js";
const u = "border-t border-[var(--separator,rgba(127,127,127,0.18))]", m = (l) => l.reduce((t, i) => t + i.v, 0);
function n({ title: l, parts: t, legend: i }) {
  const s = t.filter((a) => a.v > 0.05), r = Math.max(m(s), 0.01);
  return /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
    /* @__PURE__ */ e.jsxs("p", { className: "mb-1 flex items-baseline justify-between gap-2 text-[11px] text-muted", children: [
      /* @__PURE__ */ e.jsx("span", { className: "font-medium uppercase tracking-wide", children: l }),
      /* @__PURE__ */ e.jsx("span", { className: "tabular-nums", children: h(m(s)) })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "flex h-3 gap-0.5 overflow-hidden rounded-full bg-default", role: "img", "aria-label": `${l}: ${s.map((a) => `${a.label} ${h(a.v)}`).join(", ") || "nothing"}`, children: s.map((a) => /* @__PURE__ */ e.jsx("span", { className: "h-full first:rounded-l-full last:rounded-r-full", style: { width: `${a.v / r * 100}%`, background: d[a.k].color } }, a.label)) }),
    i ? /* @__PURE__ */ e.jsx("p", { className: "mt-1 flex min-w-0 flex-wrap gap-x-2.5 text-[10px] text-muted", children: s.map((a) => /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1 whitespace-nowrap", children: [
      /* @__PURE__ */ e.jsx("span", { className: "size-1.5 rounded-full", style: { background: d[a.k].color } }),
      a.label,
      " ",
      Math.round(a.v / r * 100),
      "%"
    ] }, a.label)) }) : null
  ] });
}
function p({ pct: l }) {
  const t = Math.max(0, Math.min(100, l));
  return /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 100 56", className: "h-full max-h-full w-auto max-w-full", role: "img", "aria-label": `${t}% self-powered`, children: [
    /* @__PURE__ */ e.jsx("path", { d: "M 9 50 A 41 41 0 0 1 91 50", fill: "none", stroke: "var(--default)", strokeWidth: "9", strokeLinecap: "round" }),
    t > 0 ? /* @__PURE__ */ e.jsx("path", { d: "M 9 50 A 41 41 0 0 1 91 50", fill: "none", stroke: "var(--energy-solar)", strokeWidth: "9", strokeLinecap: "round", pathLength: 100, strokeDasharray: `${t} 100` }) : null,
    /* @__PURE__ */ e.jsxs("text", { x: "50", y: "43", textAnchor: "middle", fontSize: "18", fontWeight: "600", fill: "currentColor", children: [
      t,
      "%"
    ] }),
    /* @__PURE__ */ e.jsx("text", { x: "50", y: "54", textAnchor: "middle", fontSize: "7.5", fill: "var(--muted)", children: "self-powered" })
  ] });
}
function C({ model: l, size: t, onOpenDetails: i }) {
  const s = b(), r = [
    { k: "solar", label: "Solar", v: l.solarToHomeKwh + l.solarToBatteryKwh + l.solarToGridKwh },
    { k: "battery", label: "Battery", v: l.batteryToHomeKwh },
    { k: "grid", label: "Grid", v: l.gridImportKwh }
  ], a = [
    { k: "home", label: "Home", v: l.homeKwh },
    { k: "battery", label: "Battery", v: l.solarToBatteryKwh },
    { k: "export", label: "Sold", v: l.gridExportKwh }
  ], f = [
    l.hasSolar ? { label: "Solar", value: l.solarKwhText, color: d.solar.color } : null,
    l.hasGrid ? { label: "Bought", value: l.gridImportKwhText, color: d.grid.color } : null,
    l.hasGrid && l.gridExportKwh > 0 ? { label: "Sold", value: l.gridExportKwhText, color: d.export.color } : null,
    // Short form so four figures fit: "Credit €0.28" rather than "−€0.28 credit".
    l.netCost < -5e-3 ? { label: "Credit", value: g(-l.netCost, l.currency), color: void 0 } : { label: "Cost", value: l.netCostText, color: void 0 }
  ].filter((o) => o !== null), c = /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
    /* @__PURE__ */ e.jsx("p", { className: "text-[11px] text-muted", children: l.periodLabel }),
    /* @__PURE__ */ e.jsx("p", { className: x("font-extralight tracking-tighter tabular-nums", t === "s" || t === "t" ? "text-[30px]" : "text-[40px]", "leading-none"), children: l.homeKwhText }),
    /* @__PURE__ */ e.jsx("p", { className: "mt-1 truncate text-xs text-muted", children: t === "s" || t === "t" ? l.netCostText : `used · ${l.periodAutarkyPct}% self-powered` })
  ] });
  return /* @__PURE__ */ e.jsxs(j, { label: "Energy today", className: "bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]", children: [
    /* @__PURE__ */ e.jsx(v, { title: "Energy today", onPress: i }),
    /* @__PURE__ */ e.jsx("div", { className: "flex h-full min-h-0 flex-col gap-2 p-3.5", children: s ? /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: s }) : t === "s" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("div", { className: "grid min-h-0 flex-1 place-items-center", children: /* @__PURE__ */ e.jsx(p, { pct: l.periodAutarkyPct }) }),
      /* @__PURE__ */ e.jsx("div", { className: "shrink-0", children: c })
    ] }) : t === "t" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("div", { className: "grid min-h-0 flex-1 place-items-center", children: /* @__PURE__ */ e.jsx(p, { pct: l.periodAutarkyPct }) }),
      /* @__PURE__ */ e.jsx("div", { className: "shrink-0", children: c }),
      /* @__PURE__ */ e.jsxs("div", { className: x("flex shrink-0 flex-col gap-2 pt-2", u), children: [
        /* @__PURE__ */ e.jsx(n, { title: "Came from", parts: r, legend: !0 }),
        /* @__PURE__ */ e.jsx(n, { title: "Went to", parts: a, legend: !0 })
      ] })
    ] }) : t === "w" ? /* @__PURE__ */ e.jsxs("div", { className: "flex h-full min-w-0 gap-4", children: [
      /* @__PURE__ */ e.jsx("div", { className: "flex min-w-0 shrink-0 flex-col justify-end", children: c }),
      /* @__PURE__ */ e.jsxs("div", { className: "mt-8 flex min-w-0 flex-1 flex-col justify-end gap-2.5", children: [
        /* @__PURE__ */ e.jsx(n, { title: "Came from", parts: r, legend: !1 }),
        /* @__PURE__ */ e.jsx(n, { title: "Went to", parts: a, legend: !1 })
      ] })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      c,
      /* @__PURE__ */ e.jsx("div", { className: x("flex min-w-0 justify-between gap-3 pt-2", u), children: f.map((o) => /* @__PURE__ */ e.jsx(w, { label: o.label, value: o.value, color: o.color }, o.label)) }),
      /* @__PURE__ */ e.jsxs("div", { className: "mt-auto flex flex-col gap-2.5", children: [
        /* @__PURE__ */ e.jsx(n, { title: "Came from", parts: r, legend: !0 }),
        /* @__PURE__ */ e.jsx(n, { title: "Went to", parts: a, legend: !0 })
      ] })
    ] }) })
  ] });
}
export {
  C as default
};
