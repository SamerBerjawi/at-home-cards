import { j as i, c1 as y, B as g, r as p, bc as x } from "./cards-DgYK5OvA.js";
import { L as v, o as j } from "./ListCard-D448nDmE.js";
const h = (t) => /^\d{4}-\d{2}-\d{2}$/.test(t), f = (t) => h(t) ? /* @__PURE__ */ new Date(`${t}T00:00:00`) : new Date(t), u = (t) => `${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`;
function b(t, d, s = /* @__PURE__ */ new Date()) {
  const l = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1), e = Object.entries(t).flatMap(([n, r]) => r.map((o) => ({ id: n, e: o, start: f(o.start), end: f(o.end) }))).filter((n) => n.end > s).sort((n, r) => +n.start - +r.start), a = /* @__PURE__ */ new Map();
  for (const { id: n, e: r, start: o } of e) {
    const m = o < s ? s : o, c = u(m) === u(s) ? "Today" : u(m) === u(l) ? "Tomorrow" : m.toLocaleDateString(void 0, { weekday: "long", day: "numeric", month: "short" });
    (a.get(c) ?? a.set(c, { label: c, events: [] }).get(c)).events.push({
      key: `${n}|${r.start}|${r.summary ?? ""}`,
      calendarId: n,
      calendar: d[n] ?? n,
      summary: r.summary || "Busy",
      time: h(r.start) ? "All day" : o.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" }),
      location: r.location || void 0
    });
  }
  return [...a.values()];
}
const E = 15 * 6e4;
function w(t, d) {
  const [s, l] = p.useState(null), e = t.join(",");
  return p.useEffect(() => {
    if (!e || x.isDemo()) return l({});
    let a = !0;
    const n = () => x.sendRequest("call_service", { domain: "calendar", service: "get_events", target: { entity_id: e.split(",") }, service_data: { duration: { days: 7 } }, return_response: !0 }).then((o) => a && l(Object.fromEntries(Object.entries((o == null ? void 0 : o.response) ?? {}).map(([m, c]) => [m, (c == null ? void 0 : c.events) ?? []])))).catch(() => a && l({}));
    n();
    const r = window.setInterval(n, E);
    return () => {
      a = !1, window.clearInterval(r);
    };
  }, [e, d]), s;
}
function S({ model: t }) {
  const d = w(t.calendars.map((e) => e.id), t.calendars.map((e) => e.state).join()), s = d ? b(d, Object.fromEntries(t.calendars.map((e) => [e.id, e.name]))) : [], l = t.calendars.length > 1;
  return /* @__PURE__ */ i.jsx(v, { title: "Calendar", icon: y, empty: t.calendars.length === 0 ? "Add a calendar in Home Assistant" : d !== null && s.length === 0 && "Nothing in the next 7 days", children: s.map((e) => /* @__PURE__ */ i.jsxs("li", { className: "flex flex-col", children: [
    /* @__PURE__ */ i.jsx("h4", { className: "px-2 pb-0.5 pt-2 text-xs font-semibold text-muted", children: e.label }),
    e.events.map((a) => /* @__PURE__ */ i.jsxs(g, { variant: "ghost", fullWidth: !0, onPress: (n) => j(n.target, a.calendarId), className: "h-auto min-h-11 justify-start gap-3 rounded-xl px-2 py-1.5 text-left font-normal", children: [
      /* @__PURE__ */ i.jsx("span", { className: "w-16 shrink-0 text-xs tabular-nums text-muted", children: a.time }),
      /* @__PURE__ */ i.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
        /* @__PURE__ */ i.jsx("span", { className: "truncate text-sm font-medium", children: a.summary }),
        (l || a.location) && /* @__PURE__ */ i.jsx("span", { className: "truncate text-xs text-muted", children: [l && a.calendar, a.location].filter(Boolean).join(" · ") })
      ] })
    ] }, a.key))
  ] }, e.label)) });
}
export {
  S as default
};
