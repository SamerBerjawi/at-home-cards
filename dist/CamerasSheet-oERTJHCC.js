import { d as S, r as m, b0 as C, j as e, b1 as v, a as u, b2 as j, au as I, b3 as y, c as p, a9 as f, b4 as O, x as z, m as M, p as $, b5 as E } from "./cards-aXw9WrXM.js";
import { R as P } from "./RecentEvents-CGW28sUL.js";
import { C as A } from "./Camera01Icon-D-wyZPmE.js";
import { F as L } from "./FullScreenIcon-DXhf76Cw.js";
const D = /(^|[._])(motion|occupancy|presence|person|people|human|vehicle|car|animal|pet|dog|cat|package|parcel|face|visitor|doorbell|ding|detected|detection)(?=$|[._])/, F = /* @__PURE__ */ new Set(["motion", "occupancy", "presence", "moving"]);
function R(i, c) {
  const o = i.entity_id.replace(/^camera\./, "").toLowerCase().replace(/_(high|low|main|sub|hd|sd|fluent|clear|snapshot|stream|live|profile\d*)$/, "");
  return c.filter((n) => {
    var r;
    if (!n.entity_id.startsWith("binary_sensor.")) return !1;
    const a = n.entity_id.toLowerCase();
    return F.has(String(((r = n.attributes) == null ? void 0 : r.device_class) ?? "")) || D.test(a) ? i.device_id && n.device_id === i.device_id ? !0 : o.length >= 3 && a.includes(o) : !1;
  }).map((n) => n.entity_id);
}
function T({ camera: i, name: c }) {
  const l = S((n) => n.resolvedEntities), o = m.useMemo(
    () => R(
      i,
      Object.values(l).filter((n) => n.entity_id.startsWith("binary_sensor."))
    ),
    [i, l]
  );
  return o.length === 0 ? null : /* @__PURE__ */ e.jsx(P, { title: `Seen by ${c}`, groups: { motionSensors: o }, empty: "No motion in the last 24 hours" }, i.entity_id);
}
const x = "pro-touch-44 size-9 min-w-0 rounded-full bg-black/45 text-white ring-1 ring-white/20 backdrop-blur-md hover:bg-black/60";
function G({ model: i, itemId: c, onClose: l }) {
  S((s) => s.serverUrl);
  const [o, n] = m.useState(c ?? null), a = C(i, o), t = a.featuredCamera, r = m.useRef(null), [h, N] = m.useState("idle"), [b, g] = m.useState(null), w = async () => {
    var d;
    if (!t) return;
    g(null), await E(((d = r.current) == null ? void 0 : d.video) ?? null, t.entity) || g(`No live picture from ${t.name} to save yet`);
  }, _ = t ? t.isOffline ? "Offline" : t.hasMotion ? "Motion" : h === "live" ? "Live" : "Still" : null, k = t ? /* @__PURE__ */ e.jsxs("section", { "aria-label": t.name, className: "relative aspect-video w-full overflow-hidden rounded-[22px] bg-black text-white", children: [
    /* @__PURE__ */ e.jsx(v, { ref: r, camera: t.entity, live: !0, onStatus: N, className: "absolute inset-0 size-full" }, t.entityId),
    t.isOffline ? /* @__PURE__ */ e.jsx("div", { className: "absolute inset-0 grid place-items-center bg-black/55 text-white/75", children: /* @__PURE__ */ e.jsx(u, { icon: j, size: 32 }) }) : null,
    /* @__PURE__ */ e.jsxs("div", { className: "absolute inset-x-0 top-0 flex items-start justify-between gap-2 bg-gradient-to-b from-black/55 to-transparent p-3", children: [
      /* @__PURE__ */ e.jsxs(
        "span",
        {
          className: p(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-md",
            t.isOffline ? "bg-[hsl(0_70%_45%)]/80" : t.hasMotion ? "bg-[hsl(36_90%_45%)]/85" : h === "live" ? "bg-[hsl(0_75%_50%)]/85" : "bg-black/45"
          ),
          children: [
            /* @__PURE__ */ e.jsx(u, { icon: t.isOffline ? j : t.hasMotion ? I : y, size: 13 }),
            _
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs("span", { className: "flex gap-1.5", children: [
        /* @__PURE__ */ e.jsx(f, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Save snapshot", isDisabled: h !== "live", onPress: () => void w(), className: x, children: /* @__PURE__ */ e.jsx(u, { icon: A, size: 16 }) }),
        /* @__PURE__ */ e.jsx(f, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Full screen", onPress: () => {
          var s;
          return (s = r.current) == null ? void 0 : s.enterFullscreen();
        }, className: x, children: /* @__PURE__ */ e.jsx(u, { icon: L, size: 16 }) }),
        /* @__PURE__ */ e.jsx(f, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Close", onPress: l, className: x, children: /* @__PURE__ */ e.jsx(u, { icon: O, size: 16 }) })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-3 pt-8", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "text-lg font-semibold leading-tight", children: t.name }),
      /* @__PURE__ */ e.jsx("p", { className: "text-xs text-white/80", children: [t.roomName, t.lastMotionText].filter(Boolean).join(" · ") })
    ] })
  ] }) : (
    // No camera: a plain slate hero, so the sheet still has its Close button.
    /* @__PURE__ */ e.jsx(z, { icon: y, eyebrow: "Cameras", headline: "No cameras yet", sub: "Add RTSP / go2rtc camera sources in Settings to watch them here.", tone: "slate", onClose: l })
  );
  return /* @__PURE__ */ e.jsxs(M, { title: "Cameras details", onClose: l, hero: k, children: [
    b ? /* @__PURE__ */ e.jsx("p", { className: "text-xs text-warning", children: b }) : null,
    t ? /* @__PURE__ */ e.jsx(T, { camera: t.entity, name: t.name }) : null,
    t && a.cameras.length > 1 ? /* @__PURE__ */ e.jsx(
      $,
      {
        title: "All cameras",
        aside: [a.motionCount ? `${a.motionCount} motion` : null, a.offlineCount ? `${a.offlineCount} offline` : null].filter(Boolean).join(" · ") || `${a.totalCount}`,
        plain: !0,
        children: /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-3", children: a.cameras.map((s) => {
          const d = s.entityId === t.entityId;
          return /* @__PURE__ */ e.jsxs(
            f,
            {
              variant: "ghost",
              "aria-pressed": d,
              "aria-label": `${s.name}${s.isOffline ? ", offline" : s.hasMotion ? ", motion" : ""}`,
              onPress: () => n(s.entityId),
              className: p("pro-surface h-auto min-w-0 flex-col items-stretch gap-1.5 rounded-2xl p-1.5 text-left", d && "ring-2 ring-[var(--accent)]"),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "relative block aspect-video w-full overflow-hidden rounded-xl bg-black", children: /* @__PURE__ */ e.jsx(v, { camera: s.entity, live: !1, className: "pointer-events-none absolute inset-0 size-full" }) }),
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
  G as default
};
