import { j as e, W as o, D as i } from "./cards-C9ynHw3g.js";
import { S as m } from "./SankeyChart-9QzYIZPF.js";
import { u as c } from "./useBoxHeight-CWmE6lGH.js";
import { u as d } from "./EnergyParts-C6adNkqh.js";
function u({ model: s, onOpenDetails: r }) {
  const t = d(), { ref: n, height: l } = c(220), a = s.energyFlowFull;
  return /* @__PURE__ */ e.jsxs(o, { label: "Energy flow", className: "bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]", children: [
    /* @__PURE__ */ e.jsx(i, { title: "Energy flow", onPress: r }),
    /* @__PURE__ */ e.jsx("div", { className: "flex h-full min-h-0 flex-col gap-1.5 p-3.5", children: t ? /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: t }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("div", { className: "flex min-w-0 shrink-0 items-center gap-2 pr-8", children: /* @__PURE__ */ e.jsxs("p", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: [
        "Where ",
        s.homeKwhText,
        " went ",
        /* @__PURE__ */ e.jsxs("span", { className: "font-normal text-muted", children: [
          "· ",
          100 - s.untrackedPct,
          "% tracked"
        ] })
      ] }) }),
      /* @__PURE__ */ e.jsx("div", { ref: n, className: "min-h-0 flex-1 overflow-hidden", children: /* @__PURE__ */ e.jsx(m, { nodes: a.nodes, links: a.links, height: l, compact: !1 }) })
    ] }) })
  ] });
}
export {
  u as default
};
