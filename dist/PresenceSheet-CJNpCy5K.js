import { d as v, r, j as t, N as f, O as N, U as u, Q as i, R as n, p as h, X as l, H as b, Y as I, Z as S, _ as C, a0 as P, a1 as L, q as U } from "./cards-DgYK5OvA.js";
import { C as H } from "./Clock01Icon-C3kZ5xpy.js";
import { S as w } from "./SmartPhone01Icon-CQfWmkLz.js";
const z = r.lazy(() => import("./PresenceMap-BEDy0sq7.js")), x = (a) => a.isCharging ? P : (a.batteryPct ?? 100) < 20 ? L : U;
function B({ model: a, itemId: p, onClose: c }) {
  var d;
  const g = v((s) => s.serverUrl), [y, m] = r.useState(p ?? ((d = a.members[0]) == null ? void 0 : d.entityId) ?? null), e = a.members.find((s) => s.entityId === y) ?? a.members[0] ?? null, o = a.members.filter((s) => !s.isHome), j = a.members.some((s) => s.latitude !== void 0 && s.longitude !== void 0);
  return /* @__PURE__ */ t.jsx(
    f,
    {
      title: "People details",
      onClose: c,
      hero: /* @__PURE__ */ t.jsx(
        C,
        {
          icon: u,
          eyebrow: "People",
          tone: a.totalCount === 0 ? "slate" : a.homeCount === a.totalCount ? "secure" : a.homeCount === 0 ? "night" : "blue",
          headline: a.totalCount === 0 ? "No people" : a.homeCount === a.totalCount ? "Everyone is home" : a.homeCount === 0 ? "Nobody is home" : `${a.homeCount} of ${a.totalCount} home`,
          sub: o.length > 0 && o.length <= 3 ? o.map((s) => `${s.firstName} · ${s.locationLabel}`).join(", ") : a.subtitleSummary,
          onClose: c
        }
      ),
      toolbar: a.members.length > 1 && e ? /* @__PURE__ */ t.jsx(
        S,
        {
          label: "Person",
          value: e.entityId,
          onChange: m,
          options: a.members.map((s) => ({ id: s.entityId, label: s.firstName, icon: s.isHome ? h : l }))
        }
      ) : null,
      children: e ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
        j ? /* @__PURE__ */ t.jsx(i, { title: "Everyone on the map", aside: e.firstName ? `${e.firstName} highlighted` : void 0, plain: !0, children: /* @__PURE__ */ t.jsx("div", { className: "overflow-hidden rounded-[18px]", children: /* @__PURE__ */ t.jsx(r.Suspense, { fallback: /* @__PURE__ */ t.jsx("div", { className: "h-[260px] rounded-[18px] bg-default/50" }), children: /* @__PURE__ */ t.jsx(z, { variant: "sheet", height: 260, zoom: 14, fitAll: !0, members: a.members, activeMemberId: e.entityId, onSelectMember: m }) }) }) }) : null,
        /* @__PURE__ */ t.jsxs(i, { title: e.name, children: [
          /* @__PURE__ */ t.jsx(
            n,
            {
              icon: e.isHome ? h : l,
              tone: e.isHome ? "success" : "active",
              title: e.statusLabel,
              subtitle: e.locationLabel !== e.statusLabel ? e.locationLabel : void 0
            }
          ),
          e.lastUpdatedRelative || e.lastUpdatedFormatted ? /* @__PURE__ */ t.jsx(n, { icon: H, title: "Last update", trailing: /* @__PURE__ */ t.jsx("span", { className: "text-sm text-muted", children: e.lastUpdatedRelative ?? e.lastUpdatedFormatted }) }) : null,
          e.batteryPct !== void 0 ? /* @__PURE__ */ t.jsx(
            n,
            {
              icon: x(e),
              tone: e.batteryTone === "danger" ? "danger" : e.batteryTone === "warning" ? "warning" : "default",
              title: e.deviceName || "Phone battery",
              trailing: /* @__PURE__ */ t.jsxs("span", { className: "text-sm font-medium tabular-nums", children: [
                e.batteryPct,
                "%",
                e.isCharging ? " · charging" : ""
              ] })
            }
          ) : e.deviceName ? /* @__PURE__ */ t.jsx(n, { icon: w, title: e.deviceName }) : null,
          e.osmUrl ? /* @__PURE__ */ t.jsx("li", { className: "px-3 py-2.5", children: /* @__PURE__ */ t.jsxs("a", { href: e.osmUrl, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline", children: [
            /* @__PURE__ */ t.jsx(b, { icon: l, size: 15 }),
            "Open in OpenStreetMap"
          ] }) }) : null
        ] }),
        a.members.length > 1 ? /* @__PURE__ */ t.jsx(i, { title: "Everyone", aside: `${a.homeCount} home`, children: a.members.map((s) => /* @__PURE__ */ t.jsx(
          n,
          {
            media: /* @__PURE__ */ t.jsx(I, { member: s, serverUrl: g, size: "md" }),
            title: s.name,
            subtitle: [s.locationLabel, s.lastUpdatedRelative].filter(Boolean).join(" · "),
            trailing: s.batteryPct !== void 0 ? /* @__PURE__ */ t.jsxs("span", { className: "flex items-center gap-1 text-xs tabular-nums text-muted", children: [
              /* @__PURE__ */ t.jsx(b, { icon: x(s), size: 14 }),
              s.batteryPct,
              "%"
            ] }) : null
          },
          s.entityId
        )) }) : null
      ] }) : /* @__PURE__ */ t.jsx(N, { icon: u, title: "No people yet", text: "People from Home Assistant (person entities) show up here." })
    }
  );
}
export {
  B as default
};
