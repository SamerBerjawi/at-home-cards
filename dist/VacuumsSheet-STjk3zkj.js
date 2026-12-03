import { d as S, r as h, j as t, Q as p, ap as N, c as R, B as g, H as m, c0 as C, ay as z, Z as b, cu as B, N as M, O as V, _ as w, an as f, cv as k, p as I, R as u, X as y, a0 as H, a1 as _, q as $ } from "./cards-DgYK5OvA.js";
import { R as x } from "./Robot01Icon-CoJRM1B3.js";
import { R as D } from "./RulerIcon-BSQqa8_L.js";
import { C as A } from "./Clock01Icon-C3kZ5xpy.js";
import { V as E } from "./VolumeHighIcon-Mfjv3Rgz.js";
const T = [
  ["path", { d: "M5.25345 4.19584L4.02558 4.90813C3.03739 5.48137 2.54329 5.768 2.27164 6.24483C2 6.72165 2 7.30233 2 8.46368V16.6283C2 18.1542 2 18.9172 2.34226 19.3418C2.57001 19.6244 2.88916 19.8143 3.242 19.8773C3.77226 19.9719 4.42148 19.5953 5.71987 18.8421C6.60156 18.3306 7.45011 17.7994 8.50487 17.9435C8.98466 18.009 9.44231 18.2366 10.3576 18.6917L14.1715 20.588C14.9964 20.9982 15.004 21 15.9214 21H18C19.8856 21 20.8284 21 21.4142 20.4013C22 19.8026 22 18.8389 22 16.9117V10.1715C22 8.24423 22 7.2806 21.4142 6.68188C20.8284 6.08316 19.8856 6.08316 18 6.08316H15.9214C15.004 6.08316 14.9964 6.08139 14.1715 5.6712L10.8399 4.01463C9.44884 3.32297 8.75332 2.97714 8.01238 3.00117C7.27143 3.02521 6.59877 3.41542 5.25345 4.19584Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M8 3L8 17.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M15 6.5L15 20.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
];
function F({ v: e }) {
  const s = (e.maps ?? []).filter((c) => c.picture), [i, n] = h.useState(null), o = s.find((c) => c.id === i) ?? s[0] ?? null, l = z((o == null ? void 0 : o.picture) ?? null);
  return o ? /* @__PURE__ */ t.jsxs(p, { title: "Map", aside: s.length > 1 ? void 0 : o.name, plain: !0, children: [
    s.length > 1 ? /* @__PURE__ */ t.jsx(b, { label: `${e.name} map`, value: o.id, options: s.map((c) => ({ id: c.id, label: c.name })), onChange: n }) : null,
    /* @__PURE__ */ t.jsx("div", { className: "grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-2xl bg-default/40", children: l ? /* @__PURE__ */ t.jsx("img", { src: l, alt: `${e.name}: ${o.name} map`, className: "size-full object-contain" }) : /* @__PURE__ */ t.jsx(m, { icon: T, size: 28, className: "text-muted" }) })
  ] }) : null;
}
function W({ v: e, onClean: s }) {
  const i = S((a) => a.areas), [n, o] = h.useState([]), l = h.useMemo(() => {
    const a = i.find((d) => d.name === e.roomName), r = (a == null ? void 0 : a.floor_id) ?? null;
    return [...r ? i.filter((d) => d.floor_id === r) : i].sort((d, L) => d.name.localeCompare(L.name));
  }, [i, e.roomName]);
  if (l.length === 0) return null;
  const c = (a) => o((r) => r.includes(a) ? r.filter((j) => j !== a) : [...r, a]), P = () => {
    s(n), o([]);
  };
  return /* @__PURE__ */ t.jsxs(p, { title: "Clean rooms", aside: n.length ? `${n.length} chosen` : "Pick one or more", plain: !0, children: [
    /* @__PURE__ */ t.jsx("div", { className: "flex flex-wrap gap-1.5", children: l.map((a) => {
      const r = n.includes(a.area_id);
      return /* @__PURE__ */ t.jsx(N, { size: "sm", isSelected: r, onChange: () => c(a.area_id), className: R("rounded-full px-3 text-xs", r && "font-semibold"), children: a.name }, a.area_id);
    }) }),
    /* @__PURE__ */ t.jsxs(g, { size: "sm", variant: "primary", isDisabled: n.length === 0, onPress: P, className: "mt-1 gap-1.5 self-start", children: [
      /* @__PURE__ */ t.jsx(m, { icon: C, size: 14 }),
      n.length > 1 ? `Clean ${n.length} rooms` : "Clean room"
    ] })
  ] });
}
const Z = (e) => e ? e.isError ? "danger" : e.isCleaning ? "blue" : e.isReturning ? "violet" : e.isPaused ? "warning" : "slate" : "slate", q = (e) => e.batteryCharging ? H : (e.batteryPct ?? 100) < 25 ? _ : $;
function O({ v: e, a: s, solo: i }) {
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsxs(p, { title: i ? void 0 : e.name, aside: i ? void 0 : e.statusLabel, children: [
      /* @__PURE__ */ t.jsx(
        u,
        {
          icon: x,
          tone: e.isError ? "danger" : e.isCleaning ? "active" : "default",
          title: "Status",
          subtitle: e.isError ? e.badgeText : void 0,
          trailing: /* @__PURE__ */ t.jsx("span", { className: "text-sm font-medium", children: e.statusLabel })
        }
      ),
      e.batteryPct !== null ? /* @__PURE__ */ t.jsx(
        u,
        {
          icon: q(e),
          tone: e.batteryPct < 20 && !e.batteryCharging ? "warning" : "default",
          title: "Battery",
          trailing: /* @__PURE__ */ t.jsxs("span", { className: "text-sm font-medium tabular-nums", children: [
            e.batteryPct,
            "%",
            e.batteryCharging ? " · charging" : ""
          ] })
        }
      ) : null,
      e.currentRoom ? /* @__PURE__ */ t.jsx(u, { icon: y, title: e.isCleaning ? "Cleaning" : "Room", trailing: /* @__PURE__ */ t.jsx("span", { className: "text-sm font-medium", children: e.currentRoom }) }) : null,
      e.cleanedAreaM2 !== void 0 ? /* @__PURE__ */ t.jsx(u, { icon: D, title: "Cleaned this run", trailing: /* @__PURE__ */ t.jsxs("span", { className: "text-sm font-medium tabular-nums", children: [
        e.cleanedAreaM2,
        " m²"
      ] }) }) : null,
      e.cleaningTimeMinutes !== void 0 ? /* @__PURE__ */ t.jsx(u, { icon: A, title: "Time this run", trailing: /* @__PURE__ */ t.jsxs("span", { className: "text-sm font-medium tabular-nums", children: [
        e.cleaningTimeMinutes,
        " min"
      ] }) }) : null,
      e.fanSpeedList.length > 1 ? /* @__PURE__ */ t.jsx(u, { icon: E, title: "Suction", children: /* @__PURE__ */ t.jsx(b, { label: `${e.name} suction`, value: e.fanSpeed ?? e.fanSpeedList[0], options: e.fanSpeedList.map((n) => ({ id: n, label: n })), onChange: (n) => s.setSuction(e.entityId, n) }) }) : null,
      /* @__PURE__ */ t.jsxs("li", { className: "flex flex-wrap gap-2 px-3 py-2.5", children: [
        /* @__PURE__ */ t.jsxs(g, { size: "sm", variant: e.isCleaning ? "tertiary" : "primary", onPress: () => s.run(e.entityId, e.isCleaning ? "pause" : "start"), className: "gap-1.5", children: [
          /* @__PURE__ */ t.jsx(m, { icon: e.isCleaning ? k : C, size: 14 }),
          e.isCleaning ? "Pause" : e.isPaused ? "Resume" : "Start"
        ] }),
        /* @__PURE__ */ t.jsxs(g, { size: "sm", variant: "tertiary", isDisabled: e.isDocked || e.isReturning, onPress: () => s.run(e.entityId, "return_to_base"), className: "gap-1.5", children: [
          /* @__PURE__ */ t.jsx(m, { icon: I, size: 14 }),
          "Dock"
        ] }),
        /* @__PURE__ */ t.jsxs(g, { size: "sm", variant: "ghost", onPress: () => s.run(e.entityId, "locate"), className: "gap-1.5", children: [
          /* @__PURE__ */ t.jsx(m, { icon: y, size: 14 }),
          "Locate"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t.jsx(W, { v: e, onClean: (n) => s.cleanAreas(e.entityId, n) }),
    /* @__PURE__ */ t.jsx(F, { v: e })
  ] });
}
function U({ model: e, onClose: s }) {
  const i = B(), n = e.items.length === 1 ? e.items[0] : null, o = n ?? e.primaryVacuum;
  return /* @__PURE__ */ t.jsx(
    M,
    {
      title: "Vacuums details",
      onClose: s,
      hero: /* @__PURE__ */ t.jsx(
        w,
        {
          icon: x,
          eyebrow: n ? n.name : "Vacuums",
          tone: Z(o),
          headline: e.totalCount === 0 ? "No vacuums" : n ? n.statusLabel : e.cleaningCount > 0 ? `${e.cleaningCount} of ${e.totalCount} cleaning` : "All docked",
          sub: n ? [n.currentRoom && n.isCleaning ? n.currentRoom : null, n.batteryPct !== null ? `Battery ${n.batteryPct}%` : null].filter(Boolean).join(" · ") || void 0 : e.subtitleText,
          onClose: s,
          actions: n ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
            /* @__PURE__ */ t.jsx(f, { icon: n.isCleaning ? k : C, solid: !0, onPress: () => i.run(n.entityId, n.isCleaning ? "pause" : "start"), children: n.isCleaning ? "Pause" : n.isPaused ? "Resume" : "Start cleaning" }),
            /* @__PURE__ */ t.jsx(f, { icon: I, isDisabled: n.isDocked || n.isReturning, onPress: () => i.run(n.entityId, "return_to_base"), children: "Dock" })
          ] }) : null
        }
      ),
      children: e.totalCount === 0 ? /* @__PURE__ */ t.jsx(V, { icon: x, title: "No vacuums yet", text: "Robot vacuums from Home Assistant show up here." }) : e.items.map((l) => /* @__PURE__ */ t.jsx(O, { v: l, a: i, solo: !!n }, l.entityId))
    }
  );
}
export {
  U as default
};
