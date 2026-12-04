import { j as n, aU as j } from "./cards-D4xllC4t.js";
function O(l) {
  const i = l.filter((r) => r != null && Number.isFinite(r));
  return i.length < 2 ? null : [Math.min(...i), Math.max(...i)];
}
function g({ value: l, scale: i = [0, 100], range: r, hue: h, px: o, labels: u, fluid: m }) {
  const t = Math.max(3, Math.round(o * 0.062)), a = o / 2 - t / 2 - 1, s = o / 2, e = o / 2, [d, f] = i, c = (M) => 180 + Math.max(0, Math.min(1, (M - d) / (f - d))) * 180, y = a - t * 1.4, x = o / 2 + t / 2 + 2, k = x + (u ? 14 : 0);
  return /* @__PURE__ */ n.jsxs("svg", { "aria-hidden": !0, viewBox: `0 0 ${o} ${k}`, width: m ? "100%" : o, height: m ? void 0 : k, className: "block shrink-0 overflow-visible", children: [
    /* @__PURE__ */ n.jsx("path", { d: j(s, e, a, 180, 360), fill: "none", stroke: "currentColor", strokeOpacity: 0.1, strokeWidth: t, strokeLinecap: "round" }),
    r ? /* @__PURE__ */ n.jsx("path", { d: j(s, e, a, c(r[0]), Math.max(c(r[0]) + 0.5, c(r[1]))), fill: "none", stroke: h, strokeOpacity: 0.35, strokeWidth: t, strokeLinecap: "round" }) : null,
    l !== null ? (
      // Drawn pointing left (180°) and turned to the value, so a new value sweeps.
      /* @__PURE__ */ n.jsxs("g", { className: "transition-transform duration-500 ease-out motion-reduce:transition-none", style: { transform: `rotate(${c(l) - 180}deg)`, transformOrigin: `${s}px ${e}px` }, children: [
        /* @__PURE__ */ n.jsx("line", { x1: s - a * 0.5, y1: e, x2: s - y, y2: e, stroke: h, strokeWidth: Math.max(2, t * 0.45), strokeLinecap: "round" }),
        /* @__PURE__ */ n.jsx("circle", { cx: s - a, cy: e, r: t * 0.7, fill: "white", stroke: h, strokeWidth: Math.max(2, t * 0.4) })
      ] })
    ) : null,
    u ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx("text", { x: t / 2, y: x + 10, fontSize: 10, fill: "currentColor", fillOpacity: 0.5, textAnchor: "start", children: d }),
      /* @__PURE__ */ n.jsx("text", { x: o - t / 2, y: x + 10, fontSize: 10, fill: "currentColor", fillOpacity: 0.5, textAnchor: "end", children: f })
    ] }) : null
  ] });
}
export {
  g as B,
  O as s
};
