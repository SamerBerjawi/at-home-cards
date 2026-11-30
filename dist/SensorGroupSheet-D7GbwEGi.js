import { b7 as g, ar as y, au as b, b8 as w, av as O, b9 as N, ba as I, r as u, j as s, m as j, n as f, p as D, w as $, bb as M, a4 as R, x as E, q as L } from "./cards-aXw9WrXM.js";
import { m as T, g as _, S as B } from "./sheetLists-C_TLGBXH.js";
const c = {
  doors: O,
  windows: w,
  motion: b,
  leak: y,
  smoke: g
}, r = (e, n) => N(Math.max(0, (n - e) / 6e4));
function F(e, n = Date.now()) {
  if (e.isOffline) return e.lastChangedAt === null ? "Offline" : `Offline since ${r(e.lastChangedAt, n)}`;
  const o = e.lastChangedAt;
  return e.domain === "motion" ? e.isActive ? "Motion now" : o === null ? "No motion" : `Last motion ${r(o, n)}` : e.domain === "doors" || e.domain === "windows" ? o === null ? e.isActive ? "Open" : "Closed" : e.isActive ? `Opened ${r(o, n)}` : `Closed ${r(o, n)}` : o === null ? e.isActive ? "Detected" : "Clear" : e.isActive ? `Detected ${r(o, n)}` : `Clear since ${r(o, n)}`;
}
function A(e, n) {
  return e.isActive !== n.isActive ? e.isActive ? -1 : 1 : (n.lastChangedAt ?? -1 / 0) - (e.lastChangedAt ?? -1 / 0);
}
function H(e) {
  return e.map((o) => ({ key: o.key, items: [...o.items].sort(A) })).sort((o, i) => A(o.items[0], i.items[0]));
}
const h = { openings: "Doors & windows", safety: "Leak & smoke", motion: "Motion" }, v = { openings: "Open", safety: "Detected", motion: "Motion" };
function P({ model: e, itemId: n, onClose: o }) {
  const i = I[e.kind], [a, S] = u.useState(i.includes(n) ? n : "all"), [d, C] = u.useState(""), p = u.useMemo(() => e.items.filter((t) => (a === "all" || (a === "active" ? t.isActive : t.domain === a)) && T(d, t.name, t.roomName)), [e.items, a, d]), m = H(_(p, (t) => t.roomName, ["Other"])), k = e.totalCount === 0 ? "slate" : e.isCritical ? "danger" : e.activeCount > 0 ? e.kind === "motion" ? "blue" : "warning" : "secure", x = (t) => /* @__PURE__ */ s.jsx(
    L,
    {
      icon: c[t.domain],
      tone: t.isOffline ? "default" : t.isActive ? t.domain === "leak" || t.domain === "smoke" ? "danger" : e.kind === "motion" ? "active" : "warning" : "success",
      title: t.shortName,
      subtitle: F(t)
    },
    t.entityId
  );
  return /* @__PURE__ */ s.jsx(
    j,
    {
      title: `${h[e.kind]} details`,
      onClose: o,
      hero: /* @__PURE__ */ s.jsx(E, { icon: c[i[0]], eyebrow: h[e.kind], tone: k, headline: e.totalCount === 0 ? "No sensors" : e.headlineText, sub: e.detailText, onClose: o }),
      toolbar: e.totalCount > 0 ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx(
          $,
          {
            label: `Show ${h[e.kind].toLowerCase()}`,
            value: a,
            onChange: S,
            options: [
              { id: "all", label: "All", count: e.totalCount },
              { id: "active", label: v[e.kind], count: e.activeCount },
              ...i.length > 1 ? i.map((t) => ({ id: t, label: M(t), icon: c[t], count: e.items.filter((l) => l.domain === t).length })) : []
            ]
          }
        ),
        e.totalCount >= B ? /* @__PURE__ */ s.jsx(R, { value: d, onChange: C, placeholder: "Search sensors or rooms", label: "Search sensors" }) : null
      ] }) : null,
      children: e.totalCount === 0 ? /* @__PURE__ */ s.jsx(f, { icon: c[i[0]], title: "No sensors yet", text: "Binary sensors from Home Assistant show up here." }) : m.length === 0 ? /* @__PURE__ */ s.jsx(f, { icon: c[i[0]], title: a === "active" ? "All clear" : "No sensors match", text: a === "active" ? "Nothing is active right now." : void 0 }) : m.map((t) => /* @__PURE__ */ s.jsx(D, { title: t.key, aside: t.items.some((l) => l.isActive) ? `${t.items.filter((l) => l.isActive).length} ${v[e.kind].toLowerCase()}` : void 0, children: t.items.map(x) }, t.key))
    }
  );
}
export {
  P as default
};
