import { P as l, H as s, B as i, S as c, j as a, c as u } from "./cards-BD6wm4iy.js";
const g = {
  solar: { label: "Solar", color: "var(--energy-solar)", icon: c },
  battery: { label: "Battery", color: "var(--energy-battery)", icon: i },
  grid: { label: "Grid", color: "var(--energy-grid)", icon: l },
  home: { label: "Home", color: "var(--foreground)", icon: s },
  export: { label: "Export", color: "var(--energy-export)", icon: l }
}, e = (r) => Math.abs(r) < 1 ? `${Math.round(Math.abs(r) * 1e3)} W` : `${Math.abs(r).toFixed(1)} kW`, b = (r) => `${r >= 100 ? Math.round(r) : r.toFixed(1)} kWh`;
function y(r) {
  const t = r.sourceSplit;
  return r.homeKW < 0.02 ? null : t.solarPct >= t.batteryPct && t.solarPct >= t.gridPct && t.solarPct > 0 ? "solar" : t.batteryPct >= t.gridPct && t.batteryPct > 0 ? "battery" : "grid";
}
function h(r) {
  return [
    r.hasSolar ? { key: "solar", value: e(r.solarKW), note: r.solarKW > 0.04 ? "producing" : "idle" } : null,
    r.hasBattery ? {
      key: "battery",
      value: r.batterySoC !== null ? `${r.batterySoC}%` : e(r.batteryKW),
      note: r.batteryChargeKW > 0.02 ? `charging ${e(r.batteryChargeKW)}` : r.batteryDischargeKW > 0.02 ? `giving ${e(r.batteryDischargeKW)}` : "idle"
    } : null,
    r.hasGrid ? {
      key: "grid",
      value: r.isExporting ? `↑ ${e(r.gridExportKW || -r.gridKW)}` : r.gridImportKW > 0.02 ? `↓ ${e(r.gridImportKW)}` : "0 W",
      note: r.isExporting ? "selling" : r.gridImportKW > 0.02 ? "buying" : "balanced"
    } : null
  ].filter((t) => t !== null);
}
function x({ label: r, value: t, color: o, className: n }) {
  return /* @__PURE__ */ a.jsxs("div", { className: u("min-w-0", n), children: [
    /* @__PURE__ */ a.jsxs("p", { className: "flex items-center gap-1 truncate text-[11px] text-muted", children: [
      o ? /* @__PURE__ */ a.jsx("span", { className: "size-1.5 shrink-0 rounded-full", style: { background: o } }) : null,
      r
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "truncate text-sm font-semibold tabular-nums", children: t })
  ] });
}
export {
  x as F,
  g as S,
  e as a,
  y as d,
  b as k,
  h as l
};
