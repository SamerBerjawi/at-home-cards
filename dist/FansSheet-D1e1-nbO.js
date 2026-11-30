import { a2 as v, r, j as o, m as O, n as h, a3 as a, p as F, w as b, a4 as y, x as w, a5 as p, F as $, q as N, a6 as A, a7 as g, a as x, a8 as I, a9 as f, aa as M } from "./cards-aXw9WrXM.js";
import { T as R } from "./ControlParts-CYGYUMpv.js";
import { m as D, g as H, S as P } from "./sheetLists-C_TLGBXH.js";
import { M as z } from "./MoonIcon-c33PlRVR.js";
const c = "h-8 gap-1.5 rounded-full px-3 text-xs";
function q({ model: t, onClose: u }) {
  const s = v(t), [l, S] = r.useState("all"), [i, C] = r.useState(""), j = r.useMemo(() => t.items.filter((e) => (l === "all" || l === "on" === e.isOn) && D(i, e.name, e.roomName)), [t.items, l, i]), d = H(j, (e) => e.roomName, ["Other"]), m = (e) => /* @__PURE__ */ o.jsx(
    N,
    {
      icon: a,
      tone: e.isOn ? "active" : "default",
      title: e.shortName,
      subtitle: e.isOn ? [e.supportsSpeed ? `${e.percentage}%` : "On", e.oscillating ? "oscillating" : null, e.presetMode].filter(Boolean).join(" · ") : "Off",
      trailing: /* @__PURE__ */ o.jsx(R, { isSelected: e.isOn, onChange: () => s.toggleFan(e), label: `${e.name} ${e.isOn ? "on" : "off"}` }),
      children: e.isOn && (e.supportsSpeed || e.supportsOscillation || e.supportsDirection || e.presetModes.length > 0) ? /* @__PURE__ */ o.jsxs("div", { className: "flex flex-col gap-2", children: [
        e.supportsSpeed ? /* @__PURE__ */ o.jsx(A, { value: e.percentage, min: 1, label: `${e.name} speed`, icon: a, onCommit: (n) => s.setSpeed(e.entityId, n) }) : null,
        /* @__PURE__ */ o.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
          e.supportsOscillation ? /* @__PURE__ */ o.jsxs(g, { size: "sm", isSelected: e.oscillating, onChange: () => s.toggleOscillate(e), className: c, children: [
            /* @__PURE__ */ o.jsx(x, { icon: I, size: 14 }),
            "Oscillate"
          ] }) : null,
          e.supportsDirection ? /* @__PURE__ */ o.jsxs(f, { size: "sm", variant: "tertiary", onPress: () => s.toggleDirection(e), className: c, "aria-label": `${e.name} direction: ${e.direction ?? "forward"}. Reverse`, children: [
            /* @__PURE__ */ o.jsx(x, { icon: M, size: 14 }),
            e.direction === "reverse" ? "Reverse" : "Forward"
          ] }) : null,
          e.presetModes.map((n) => /* @__PURE__ */ o.jsx(g, { size: "sm", isSelected: e.presetMode === n, onChange: () => s.setPreset(e.entityId, n), className: c, children: n }, n))
        ] })
      ] }) : null
    },
    e.entityId
  );
  return /* @__PURE__ */ o.jsx(
    O,
    {
      title: "Fans details",
      onClose: u,
      hero: /* @__PURE__ */ o.jsx(
        w,
        {
          icon: a,
          eyebrow: "Fans",
          tone: t.onCount > 0 ? "teal" : "slate",
          headline: t.totalCount === 0 ? "No fans" : t.onCount === 0 ? "All off" : `${t.onCount} of ${t.totalCount} running`,
          sub: [t.avgSpeedPct !== null && t.onCount > 0 ? `${t.avgSpeedPct}% average speed` : null, t.oscillatingCount > 0 ? `${t.oscillatingCount} oscillating` : null].filter(Boolean).join(" · ") || void 0,
          onClose: u,
          actions: t.totalCount > 0 ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx(p, { icon: $, solid: t.onCount === 0, isDisabled: t.onCount === t.totalCount, onPress: () => void s.toggleAll(!0), children: "All on" }),
            /* @__PURE__ */ o.jsx(p, { icon: z, solid: t.onCount > 0, isDisabled: t.onCount === 0, onPress: () => void s.toggleAll(!1), children: "All off" })
          ] }) : null
        }
      ),
      toolbar: t.totalCount > 0 ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx(
          b,
          {
            label: "Show fans",
            value: l,
            onChange: S,
            options: [
              { id: "all", label: "All", count: t.totalCount },
              { id: "on", label: "Running", count: t.onCount },
              { id: "off", label: "Off", count: t.totalCount - t.onCount }
            ]
          }
        ),
        t.totalCount >= P ? /* @__PURE__ */ o.jsx(y, { value: i, onChange: C, placeholder: "Search fans or rooms", label: "Search fans" }) : null
      ] }) : null,
      children: t.totalCount === 0 ? /* @__PURE__ */ o.jsx(h, { icon: a, title: "No fans yet", text: "Fans from Home Assistant show up here." }) : d.length === 0 ? /* @__PURE__ */ o.jsx(h, { icon: a, title: "No fans match", text: "Try another filter." }) : d.map((e) => /* @__PURE__ */ o.jsx(F, { title: e.key, aside: `${e.items.filter((n) => n.isOn).length} of ${e.items.length} running`, children: e.items.map(m) }, e.key))
    }
  );
}
export {
  q as default
};
