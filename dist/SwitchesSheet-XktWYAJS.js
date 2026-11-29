import { dl as w, r as c, j as o, D as x, S, O as r, dm as h, a as y, d as v, i as P, e as A, k as C, l as I, dn as b, b as B, dp as _, m as M, dq as N } from "./cards-tW7PyNh6.js";
import { T } from "./ControlParts-BO_Yu-oj.js";
import { m as F, g as W, S as L } from "./sheetLists-C_TLGBXH.js";
import { M as k } from "./MoonIcon-c33PlRVR.js";
function p({ model: t, onClose: g }) {
  const l = w(t), n = t.domain === "lights", s = n ? "lights" : "switches", [a, j] = c.useState("all"), [i, O] = c.useState(""), m = c.useMemo(() => t.items.filter((e) => (a === "all" || a === "on" === e.isOn) && F(i, e.name, e.roomName)), [t.items, a, i]), d = W(m, (e) => e.roomName, ["Other"]), f = [
    n && t.avgBrightnessPct !== null && t.onCount > 0 ? `${t.avgBrightnessPct}% average brightness` : null,
    t.totalPowerWatts > 0 ? `${Math.round(t.totalPowerWatts)} W` : null
  ].filter(Boolean), $ = (e) => /* @__PURE__ */ o.jsx(
    B,
    {
      icon: n ? r : e.isOn ? _ : b,
      tone: e.isOn ? n ? "warning" : "active" : "default",
      title: e.shortName,
      subtitle: [e.isOn ? e.brightnessPct !== null && n ? `On · ${e.brightnessPct}%` : "On" : "Off", e.powerWatts ? `${Math.round(e.powerWatts)} W` : null].filter(Boolean).join(" · "),
      trailing: /* @__PURE__ */ o.jsx(T, { isSelected: e.isOn, onChange: () => l.toggleItem(e), label: `${e.name} ${e.isOn ? "on" : "off"}`, tone: n ? "warning" : "accent" }),
      children: n && e.isOn && e.supportsBrightness ? /* @__PURE__ */ o.jsx(M, { value: e.brightnessPct ?? 100, min: 1, label: `${e.name} brightness`, icon: N, warm: !0, onCommit: (u) => l.setBrightness(e.entityId, u) }) : null
    },
    e.entityId
  );
  return /* @__PURE__ */ o.jsx(
    x,
    {
      title: n ? "Lights details" : "Switches details",
      onClose: g,
      hero: /* @__PURE__ */ o.jsx(
        A,
        {
          icon: n ? r : h,
          eyebrow: n ? "Lights" : "Switches",
          tone: t.onCount > 0 ? n ? "amber" : "blue" : "slate",
          headline: t.totalCount === 0 ? `No ${s}` : t.onCount === 0 ? "All off" : t.onCount === t.totalCount ? "All on" : `${t.onCount} of ${t.totalCount} on`,
          sub: f.length ? f.join(" · ") : t.totalCount > 0 ? `${t.totalCount} ${s} in ${new Set(t.items.map((e) => e.roomName)).size} rooms` : void 0,
          onClose: g,
          actions: t.totalCount > 0 ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx(C, { icon: I, solid: t.onCount === 0, isDisabled: t.onCount === t.totalCount, onPress: () => void l.toggleAll(!0), children: "All on" }),
            /* @__PURE__ */ o.jsx(C, { icon: n ? k : b, solid: t.onCount > 0, isDisabled: t.onCount === 0, onPress: () => void l.toggleAll(!1), children: "All off" })
          ] }) : null
        }
      ),
      toolbar: t.totalCount > 0 ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx(
          v,
          {
            label: `Show ${s}`,
            value: a,
            onChange: j,
            options: [
              { id: "all", label: "All", count: t.totalCount },
              { id: "on", label: "On", count: t.onCount },
              { id: "off", label: "Off", count: t.totalCount - t.onCount }
            ]
          }
        ),
        t.totalCount >= L ? /* @__PURE__ */ o.jsx(P, { value: i, onChange: O, placeholder: `Search ${s} or rooms`, label: `Search ${s}` }) : null
      ] }) : null,
      children: t.totalCount === 0 ? /* @__PURE__ */ o.jsx(S, { icon: n ? r : h, title: `No ${s} yet`, text: `${n ? "Lights" : "Switches"} from Home Assistant show up here.` }) : d.length === 0 ? /* @__PURE__ */ o.jsx(S, { icon: n ? r : h, title: `No ${s} match`, text: "Try another filter or search." }) : d.map((e) => /* @__PURE__ */ o.jsx(y, { title: e.key, aside: `${e.items.filter((u) => u.isOn).length} of ${e.items.length} on`, children: e.items.map($) }, e.key))
    }
  );
}
const z = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: p
}, Symbol.toStringTag, { value: "Module" })), q = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: p
}, Symbol.toStringTag, { value: "Module" }));
export {
  z as L,
  q as S
};
