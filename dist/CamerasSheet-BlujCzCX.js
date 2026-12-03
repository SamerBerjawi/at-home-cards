import { d as j, b as F, r as u, aS as L, bQ as D, bR as T, j as e, bS as k, H as d, bT as O, aJ as B, bU as I, c as x, B as m, bV as z, bW as V, bX as H, _ as U, N as W, Q as G, bY as Q } from "./cards-DgYK5OvA.js";
import { R as J } from "./RecentEvents-2-pEmsJ1.js";
import { C as X } from "./CameraPickerModal-X1IqRP0H.js";
import { C as Y } from "./Camera01Icon-D-wyZPmE.js";
import { F as E } from "./FilterIcon-B4zeuCFA.js";
const q = /(^|[._])(motion|occupancy|presence|person|people|human|vehicle|car|animal|pet|dog|cat|package|parcel|face|visitor|doorbell|ding|detected|detection)(?=$|[._])/, K = /* @__PURE__ */ new Set(["motion", "occupancy", "presence", "moving"]);
function Z(a, f) {
  const l = a.entity_id.replace(/^camera\./, "").toLowerCase().replace(/_(high|low|main|sub|hd|sd|fluent|clear|snapshot|stream|live|profile\d*)$/, "");
  return f.filter((n) => {
    var p;
    if (!n.entity_id.startsWith("binary_sensor.")) return !1;
    const h = n.entity_id.toLowerCase();
    return K.has(String(((p = n.attributes) == null ? void 0 : p.device_class) ?? "")) || q.test(h) ? a.device_id && n.device_id === a.device_id ? !0 : l.length >= 3 && h.includes(l) : !1;
  }).map((n) => n.entity_id);
}
const ee = [];
function se({ camera: a, name: f }) {
  const c = j((n) => n.resolvedEntities), l = u.useMemo(
    () => Z(
      a,
      Object.values(c).filter((n) => n.entity_id.startsWith("binary_sensor."))
    ),
    [a, c]
  );
  return l.length === 0 ? null : /* @__PURE__ */ e.jsx(J, { title: `Seen by ${f}`, groups: { motionSensors: l }, empty: "No motion in the last 24 hours" }, a.entity_id);
}
const v = "pro-touch-44 size-9 min-w-0 rounded-full bg-black/45 text-white ring-1 ring-white/20 backdrop-blur-md hover:bg-black/60";
function oe({ model: a, itemId: f, onClose: c }) {
  var w, _;
  j((t) => t.serverUrl);
  const l = j((t) => t.domainGroups.camera ?? ee), { config: n } = F(), { all: h } = u.useMemo(
    () => {
      var t, r;
      return L((t = n.cameras) == null ? void 0 : t.sources, l, (r = n.preferences) == null ? void 0 : r.selectedCameras);
    },
    [(w = n.cameras) == null ? void 0 : w.sources, l, (_ = n.preferences) == null ? void 0 : _.selectedCameras]
  ), [y, p] = u.useState(f ?? null), [M, b] = u.useState(!1), i = D(a, y), s = i.featuredCamera, S = u.useRef(null), o = T(), [g, P] = u.useState("idle"), [N, C] = u.useState(null), $ = async () => {
    var r;
    if (!s) return;
    C(null), await Q(((r = S.current) == null ? void 0 : r.video) ?? null, s.entity) || C(`No live picture from ${s.name} to save yet`);
  }, R = s ? s.isOffline ? "Offline" : s.hasMotion ? "Motion" : g === "live" ? "Live" : "Still" : null, A = s ? /* @__PURE__ */ e.jsxs("section", { ref: o.ref, "aria-label": s.name, className: x("relative aspect-video w-full overflow-hidden rounded-[22px] bg-black text-white", o.active && H), children: [
    /* @__PURE__ */ e.jsx(k, { ref: S, camera: s.entity, live: !0, onStatus: P, className: "absolute inset-0 size-full" }, s.entityId),
    s.isOffline ? /* @__PURE__ */ e.jsx("div", { className: "absolute inset-0 grid place-items-center bg-black/55 text-white/75", children: /* @__PURE__ */ e.jsx(d, { icon: O, size: 32 }) }) : null,
    /* @__PURE__ */ e.jsxs("div", { className: "absolute inset-x-0 top-0 flex items-start justify-between gap-2 bg-gradient-to-b from-black/55 to-transparent p-3", children: [
      /* @__PURE__ */ e.jsxs(
        "span",
        {
          className: x(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-md",
            s.isOffline ? "bg-[hsl(0_70%_45%)]/80" : s.hasMotion ? "bg-[hsl(36_90%_45%)]/85" : g === "live" ? "bg-[hsl(0_75%_50%)]/85" : "bg-black/45"
          ),
          children: [
            /* @__PURE__ */ e.jsx(d, { icon: s.isOffline ? O : s.hasMotion ? B : I, size: 13 }),
            R
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs("span", { className: "flex gap-1.5", children: [
        /* @__PURE__ */ e.jsx(m, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Save snapshot", isDisabled: g !== "live", onPress: () => void $(), className: v, children: /* @__PURE__ */ e.jsx(d, { icon: Y, size: 16 }) }),
        /* @__PURE__ */ e.jsx(
          m,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "ghost",
            "aria-label": o.active ? "Exit full screen" : "Full screen",
            onPress: o.active ? o.exit : o.enter,
            className: v,
            children: /* @__PURE__ */ e.jsx(d, { icon: o.active ? z : V, size: 16 })
          }
        ),
        o.active ? null : /* @__PURE__ */ e.jsx(m, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Close", onPress: c, className: v, children: /* @__PURE__ */ e.jsx(d, { icon: z, size: 16 }) })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-3 pt-8", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "text-lg font-semibold leading-tight", children: s.name }),
      /* @__PURE__ */ e.jsx("p", { className: "text-xs text-white/80", children: [s.roomName, s.lastMotionText].filter(Boolean).join(" · ") })
    ] })
  ] }) : (
    // No camera: a plain slate hero, so the sheet still has its Close button.
    /* @__PURE__ */ e.jsx(U, { icon: I, eyebrow: "Cameras", headline: "No cameras yet", sub: "Add RTSP / go2rtc camera sources in Settings to watch them here.", tone: "slate", onClose: c })
  );
  return /* @__PURE__ */ e.jsxs(W, { title: "Cameras details", onClose: c, hero: A, children: [
    N ? /* @__PURE__ */ e.jsx("p", { className: "text-xs text-warning", children: N }) : null,
    s ? /* @__PURE__ */ e.jsx(se, { camera: s.entity, name: s.name }) : null,
    h.length > 0 && (!s || i.cameras.length <= 1) ? /* @__PURE__ */ e.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ e.jsxs(m, { size: "sm", variant: "tertiary", onPress: () => b(!0), className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
      /* @__PURE__ */ e.jsx(d, { icon: E, size: 14 }),
      "Choose cameras"
    ] }) }) : null,
    s && i.cameras.length > 1 ? /* @__PURE__ */ e.jsx(
      G,
      {
        title: "All cameras",
        aside: /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-2", children: [
          /* @__PURE__ */ e.jsx("span", { children: [i.motionCount ? `${i.motionCount} motion` : null, i.offlineCount ? `${i.offlineCount} offline` : null].filter(Boolean).join(" · ") || `${i.totalCount}` }),
          h.length > 0 ? /* @__PURE__ */ e.jsxs(m, { size: "sm", variant: "tertiary", onPress: () => b(!0), className: "h-7 gap-1 rounded-full px-2.5 text-xs", children: [
            /* @__PURE__ */ e.jsx(d, { icon: E, size: 13 }),
            "Choose cameras"
          ] }) : null
        ] }),
        plain: !0,
        children: /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-3", children: i.cameras.map((t) => {
          const r = t.entityId === s.entityId;
          return /* @__PURE__ */ e.jsxs(
            m,
            {
              variant: "ghost",
              "aria-pressed": r,
              "aria-label": `${t.name}${t.isOffline ? ", offline" : t.hasMotion ? ", motion" : ""}`,
              onPress: () => p(t.entityId),
              className: x("pro-surface h-auto min-w-0 flex-col items-stretch gap-1.5 rounded-2xl p-1.5 text-left", r && "ring-2 ring-[var(--accent)]"),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "relative block aspect-video w-full overflow-hidden rounded-xl bg-black", children: /* @__PURE__ */ e.jsx(k, { camera: t.entity, live: !1, className: "pointer-events-none absolute inset-0 size-full" }) }),
                /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 items-center gap-1 px-1 pb-0.5 text-xs font-medium", children: [
                  t.isOffline || t.hasMotion ? /* @__PURE__ */ e.jsx("span", { className: x("size-1.5 shrink-0 rounded-full", t.isOffline ? "bg-danger" : "bg-warning") }) : null,
                  /* @__PURE__ */ e.jsx("span", { className: "truncate", children: t.name })
                ] })
              ]
            },
            t.entityId
          );
        }) })
      }
    ) : null,
    /* @__PURE__ */ e.jsx(X, { isOpen: M, onOpenChange: b })
  ] });
}
export {
  oe as default
};
