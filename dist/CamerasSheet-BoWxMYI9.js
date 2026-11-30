import { b as y, r as m, bz as _, j as e, bA as C, a as u, bB as v, aw as I, bC as j, c as p, aa as h, bD as z, w as M, m as O, p as L, bE as E } from "./cards-Bp1C300k.js";
import { R as $ } from "./RecentEvents-Z8CJ0v1p.js";
import { F as A } from "./FullScreenIcon-DXhf76Cw.js";
const P = [
  ["path", { d: "M12.6974 3.5H11.303C10.5884 3.5 10.2311 3.5 9.91067 3.612C9.71499 3.68039 9.53113 3.77879 9.36568 3.90367C9.09474 4.10816 8.89655 4.40544 8.50018 5L8.50017 5.00001C8.29717 5.30453 7.99794 5.75337 7.87867 5.87871C7.58314 6.18927 7.19563 6.39666 6.77329 6.47029C6.60284 6.5 6.41985 6.5 6.05387 6.5C5.07379 6.5 4.58376 6.5 4.18307 6.61342C3.18074 6.89716 2.39734 7.68055 2.1136 8.68289C2.00018 9.08357 2.00018 9.57361 2.00018 10.5537V14.5C2.00018 17.3284 2.00018 18.7426 2.87886 19.6213C3.75754 20.5 5.17176 20.5 8.00018 20.5H16.0002C18.8286 20.5 20.2428 20.5 21.1215 19.6213C22.0002 18.7426 22.0002 17.3284 22.0002 14.5V10.5537C22.0002 9.57361 22.0002 9.08357 21.8868 8.68289C21.603 7.68055 20.8196 6.89716 19.8173 6.61342C19.4166 6.5 18.9266 6.5 17.9465 6.5C17.5805 6.5 17.3975 6.5 17.2271 6.47029C16.8047 6.39666 16.4172 6.18927 16.1217 5.87871C16.0024 5.75336 15.7032 5.30451 15.5002 5C15.1038 4.40544 14.9056 4.10816 14.6347 3.90367C14.4692 3.77879 14.2854 3.68039 14.0897 3.612C13.7693 3.5 13.412 3.5 12.6974 3.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16.0002 13C16.0002 15.2091 14.2093 17 12.0002 17C9.79104 17 8.00018 15.2091 8.00018 13C8.00018 10.7909 9.79104 9 12.0002 9C14.2093 9 16.0002 10.7909 16.0002 13Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M19.1252 9.5H19.0002M19.2502 9.5C19.2502 9.63807 19.1383 9.75 19.0002 9.75C18.8621 9.75 18.7502 9.63807 18.7502 9.5C18.7502 9.36193 18.8621 9.25 19.0002 9.25C19.1383 9.25 19.2502 9.36193 19.2502 9.5Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }]
], D = /(^|[._])(motion|occupancy|presence|person|people|human|vehicle|car|animal|pet|dog|cat|package|parcel|face|visitor|doorbell|ding|detected|detection)(?=$|[._])/, F = /* @__PURE__ */ new Set(["motion", "occupancy", "presence", "moving"]);
function H(i, c) {
  const l = i.entity_id.replace(/^camera\./, "").toLowerCase().replace(/_(high|low|main|sub|hd|sd|fluent|clear|snapshot|stream|live|profile\d*)$/, "");
  return c.filter((n) => {
    var r;
    if (!n.entity_id.startsWith("binary_sensor.")) return !1;
    const a = n.entity_id.toLowerCase();
    return F.has(String(((r = n.attributes) == null ? void 0 : r.device_class) ?? "")) || D.test(a) ? i.device_id && n.device_id === i.device_id ? !0 : l.length >= 3 && a.includes(l) : !1;
  }).map((n) => n.entity_id);
}
function R({ camera: i, name: c }) {
  const o = y((n) => n.resolvedEntities), l = m.useMemo(
    () => H(
      i,
      Object.values(o).filter((n) => n.entity_id.startsWith("binary_sensor."))
    ),
    [i, o]
  );
  return l.length === 0 ? null : /* @__PURE__ */ e.jsx($, { title: `Seen by ${c}`, groups: { motionSensors: l }, empty: "No motion in the last 24 hours" }, i.entity_id);
}
const x = "pro-touch-44 size-9 min-w-0 rounded-full bg-black/45 text-white ring-1 ring-white/20 backdrop-blur-md hover:bg-black/60";
function V({ model: i, itemId: c, onClose: o }) {
  y((s) => s.serverUrl);
  const [l, n] = m.useState(c ?? null), a = _(i, l), t = a.featuredCamera, r = m.useRef(null), [f, k] = m.useState("idle"), [b, g] = m.useState(null), S = async () => {
    var d;
    if (!t) return;
    g(null), await E(((d = r.current) == null ? void 0 : d.video) ?? null, t.entity) || g(`No live picture from ${t.name} to save yet`);
  }, w = t ? t.isOffline ? "Offline" : t.hasMotion ? "Motion" : f === "live" ? "Live" : "Still" : null, N = t ? /* @__PURE__ */ e.jsxs("section", { "aria-label": t.name, className: "relative aspect-video w-full overflow-hidden rounded-[22px] bg-black text-white", children: [
    /* @__PURE__ */ e.jsx(C, { ref: r, camera: t.entity, live: !0, onStatus: k, className: "absolute inset-0 size-full" }, t.entityId),
    t.isOffline ? /* @__PURE__ */ e.jsx("div", { className: "absolute inset-0 grid place-items-center bg-black/55 text-white/75", children: /* @__PURE__ */ e.jsx(u, { icon: v, size: 32 }) }) : null,
    /* @__PURE__ */ e.jsxs("div", { className: "absolute inset-x-0 top-0 flex items-start justify-between gap-2 bg-gradient-to-b from-black/55 to-transparent p-3", children: [
      /* @__PURE__ */ e.jsxs(
        "span",
        {
          className: p(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-md",
            t.isOffline ? "bg-[hsl(0_70%_45%)]/80" : t.hasMotion ? "bg-[hsl(36_90%_45%)]/85" : f === "live" ? "bg-[hsl(0_75%_50%)]/85" : "bg-black/45"
          ),
          children: [
            /* @__PURE__ */ e.jsx(u, { icon: t.isOffline ? v : t.hasMotion ? I : j, size: 13 }),
            w
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs("span", { className: "flex gap-1.5", children: [
        /* @__PURE__ */ e.jsx(h, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Save snapshot", isDisabled: f !== "live", onPress: () => void S(), className: x, children: /* @__PURE__ */ e.jsx(u, { icon: P, size: 16 }) }),
        /* @__PURE__ */ e.jsx(h, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Full screen", onPress: () => {
          var s;
          return (s = r.current) == null ? void 0 : s.enterFullscreen();
        }, className: x, children: /* @__PURE__ */ e.jsx(u, { icon: A, size: 16 }) }),
        /* @__PURE__ */ e.jsx(h, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Close", onPress: o, className: x, children: /* @__PURE__ */ e.jsx(u, { icon: z, size: 16 }) })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-3 pt-8", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "text-lg font-semibold leading-tight", children: t.name }),
      /* @__PURE__ */ e.jsx("p", { className: "text-xs text-white/80", children: [t.roomName, t.lastMotionText].filter(Boolean).join(" · ") })
    ] })
  ] }) : (
    // No camera: a plain slate hero, so the sheet still has its Close button.
    /* @__PURE__ */ e.jsx(M, { icon: j, eyebrow: "Cameras", headline: "No cameras yet", sub: "Add RTSP / go2rtc camera sources in Settings to watch them here.", tone: "slate", onClose: o })
  );
  return /* @__PURE__ */ e.jsxs(O, { title: "Cameras details", onClose: o, hero: N, children: [
    b ? /* @__PURE__ */ e.jsx("p", { className: "text-xs text-warning", children: b }) : null,
    t ? /* @__PURE__ */ e.jsx(R, { camera: t.entity, name: t.name }) : null,
    t && a.cameras.length > 1 ? /* @__PURE__ */ e.jsx(
      L,
      {
        title: "All cameras",
        aside: [a.motionCount ? `${a.motionCount} motion` : null, a.offlineCount ? `${a.offlineCount} offline` : null].filter(Boolean).join(" · ") || `${a.totalCount}`,
        plain: !0,
        children: /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-3", children: a.cameras.map((s) => {
          const d = s.entityId === t.entityId;
          return /* @__PURE__ */ e.jsxs(
            h,
            {
              variant: "ghost",
              "aria-pressed": d,
              "aria-label": `${s.name}${s.isOffline ? ", offline" : s.hasMotion ? ", motion" : ""}`,
              onPress: () => n(s.entityId),
              className: p("pro-surface h-auto min-w-0 flex-col items-stretch gap-1.5 rounded-2xl p-1.5 text-left", d && "ring-2 ring-[var(--accent)]"),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "relative block aspect-video w-full overflow-hidden rounded-xl bg-black", children: /* @__PURE__ */ e.jsx(C, { camera: s.entity, live: !1, className: "pointer-events-none absolute inset-0 size-full" }) }),
                /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 items-center gap-1 px-1 pb-0.5 text-xs font-medium", children: [
                  s.isOffline || s.hasMotion ? /* @__PURE__ */ e.jsx("span", { className: p("size-1.5 shrink-0 rounded-full", s.isOffline ? "bg-danger" : "bg-warning") }) : null,
                  /* @__PURE__ */ e.jsx("span", { className: "truncate", children: s.name })
                ] })
              ]
            },
            s.entityId
          );
        }) })
      }
    ) : null
  ] });
}
export {
  V as default
};
