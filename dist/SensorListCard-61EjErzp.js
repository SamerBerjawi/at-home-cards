import { j as s, x as l, B as x, H as f, ba as u, bb as m, a7 as S, F as I, S as j, aG as b, aE as g, r as d, bc as p, bd as w } from "./cards-DgYK5OvA.js";
import { S as _ } from "./Sparkline-DGoPYX94.js";
import { L as v, o as k } from "./ListCard-D448nDmE.js";
const y = {
  temperature: g,
  humidity: b,
  illuminance: j,
  power: I,
  pressure: S,
  carbon_dioxide: m,
  pm25: m,
  aqi: u,
  volatile_organic_compounds: u
}, E = 10 * 6e4;
function N(a) {
  const [n, e] = d.useState({}), t = a.join(",");
  return d.useEffect(() => {
    if (!t || p.isDemo()) return;
    let r = !0;
    const i = () => p.sendRequest("history/history_during_period", { start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: t.split(","), minimal_response: !0, no_attributes: !0, significant_changes_only: !1 }).then((o) => r && e(Object.fromEntries(t.split(",").map((c) => [c, w(o == null ? void 0 : o[c])])))).catch(() => {
    });
    i();
    const h = window.setInterval(i, E);
    return () => {
      r = !1, window.clearInterval(h);
    };
  }, [t]), n;
}
function F({ model: a }) {
  const n = N(a.rows.map((e) => e.id));
  return /* @__PURE__ */ s.jsx(v, { title: "Sensors", icon: l, empty: a.rows.length === 0 && "Choose sensors in the card settings", children: a.rows.map((e) => /* @__PURE__ */ s.jsx("li", { children: /* @__PURE__ */ s.jsxs(x, { variant: "ghost", fullWidth: !0, onPress: (t) => k(t.target, e.id), className: "h-auto min-h-11 justify-start gap-3 rounded-xl px-2 py-1.5 text-left font-normal", children: [
    /* @__PURE__ */ s.jsx(f, { icon: y[e.deviceClass ?? ""] ?? l, size: 18, className: "shrink-0 text-muted" }),
    /* @__PURE__ */ s.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ s.jsx("span", { className: "truncate text-xs text-muted", children: e.name }),
      /* @__PURE__ */ s.jsx("span", { className: "truncate text-sm font-semibold tabular-nums", children: e.value })
    ] }),
    /* @__PURE__ */ s.jsx(_, { values: n[e.id] ?? [], color: "var(--accent)", height: 28, className: "w-20 shrink-0" })
  ] }) }, e.id)) });
}
export {
  F as default
};
