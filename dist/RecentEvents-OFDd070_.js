import { bU as j, a2 as y, a3 as d, bV as v, bW as b, aW as M, a9 as E, a8 as m, bA as N, aE as W, aH as D, bB as O, aI as A, bX as P, g as R, r as V, j as o, L as B, N as k, bC as T } from "./cards-BD6wm4iy.js";
import { P as U, u as q } from "./useSecurityActivity-CUHmcA94.js";
import { P as K } from "./PackageIcon-BI2ehaJ5.js";
import { M as p } from "./Megaphone01Icon-BrGdZ0iP.js";
import { C as _ } from "./Clock01Icon-C3kZ5xpy.js";
const G = [
  ["path", { d: "M1.99609 2L21.9961 22", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10.5703 6.5L14.9221 4.41103C16.4493 3.67794 17.2129 3.3114 18.0642 3.5971C18.9156 3.88281 19.2078 4.49586 19.7922 5.72196C21.1971 8.66932 21.3721 11.9657 20.3174 15", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M7.49609 7.83269C7.21995 7.86593 6.93778 7.85078 6.65284 7.78695L6.65276 7.78693C6.28783 7.70518 6.10534 7.6643 5.9584 7.64752C4.13352 7.43913 2.99609 8.88344 2.99609 10.5443V11.4558C2.99609 13.1166 4.13352 14.5609 5.9584 14.3525C6.10533 14.3357 6.28781 14.2949 6.65266 14.2131L6.65284 14.2131C7.21053 14.0882 7.7576 14.1497 8.26962 14.3955L14.9223 17.589C16.4495 18.3221 17.2131 18.6886 18.0645 18.4029", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12.9961 17V17.5C12.9961 18.7841 12.9961 19.4261 12.7721 19.7886C12.4734 20.2719 11.9272 20.545 11.3614 20.4939C10.937 20.4557 10.4234 20.0704 9.39609 19.3L8.19609 18.4C7.21863 17.6669 6.99609 17.2218 6.99609 16V14.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7.49609 14V8", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], H = {
  lock: m,
  garage: P,
  door: A,
  window: O,
  motion: D,
  leak: W,
  smoke: N,
  siren: p
};
function J(e) {
  return e.detection === "person" ? j : e.detection === "pet" || e.detection === "animal" ? U : e.detection === "vehicle" ? y : e.detection === "package" ? K : e.kind === "alarm" ? e.tone === "danger" ? d : e.tone === "success" ? v : e.tone === "warning" ? b : M : e.kind === "lock" ? e.tone === "danger" ? d : e.tone === "warning" ? E : m : e.kind === "siren" ? e.tone === "default" ? G : p : H[e.kind];
}
const Q = ["locks", "garages", "doorSensors", "windowSensors", "motionSensors", "leakSensors", "smokeSensors", "sirens"], X = { default: "default", success: "success", warning: "warning", danger: "danger" }, Y = (e) => new Date(e).toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" });
function te({ title: e = "Recent activity", groups: a = {}, alarms: c = [], only: u, limit: f = 6, empty: h = "Nothing in the last 24 hours" }) {
  const r = R((t) => t.resolvedEntities), g = JSON.stringify([a, c]), { entities: C, alarmList: I, people: L } = V.useMemo(() => {
    const t = (n = []) => n.map((i) => r[i]).filter((i) => !!i), w = Object.fromEntries(Q.map((n) => [n, t(a[n])])), x = Object.values(r).filter((n) => n.entity_id.startsWith("person."));
    return { entities: w, alarmList: t(c), people: x };
  }, [r, g]), { events: s, loading: S } = q(C, I, L), l = (u ? s.filter(u) : s).slice(0, f);
  return /* @__PURE__ */ o.jsx(B, { title: e, aside: s.length > 0 ? "Last 24 hours" : void 0, children: l.length === 0 ? /* @__PURE__ */ o.jsx(k, { icon: _, title: S ? "Loading…" : h }) : l.map((t) => /* @__PURE__ */ o.jsx(
    k,
    {
      icon: J(t),
      tone: X[t.tone],
      title: t.text,
      subtitle: [t.source ? `by ${t.source}` : null, t.area ?? null].filter(Boolean).join(" · ") || void 0,
      trailing: /* @__PURE__ */ o.jsxs("time", { dateTime: new Date(t.when).toISOString(), title: new Date(t.when).toLocaleString(), className: "flex flex-col items-end text-xs tabular-nums text-muted", children: [
        /* @__PURE__ */ o.jsx("span", { className: "font-medium text-foreground", children: Y(t.when) }),
        /* @__PURE__ */ o.jsx("span", { children: T((Date.now() - t.when) / 6e4) })
      ] })
    },
    t.id
  )) });
}
export {
  te as R
};
