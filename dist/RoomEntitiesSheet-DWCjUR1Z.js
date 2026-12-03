import { r as p, cD as xe, bN as he, cr as H, cE as pe, cF as fe, bP as ge, b as oe, a as je, d as G, cG as ie, aM as ye, j as e, cH as ce, B as m, T as re, I as R, H as c, cI as be, at as Ne, cJ as we, cK as D, c as Ce, p as ve, bV as _e, Z as K, cL as y, cM as W, cN as F, cO as ke, cP as Ie, cQ as Ae, P as Se } from "./cards-DgYK5OvA.js";
import { S as Pe } from "./Settings01Icon-aj5--Ejc.js";
import { S as q } from "./index-D0UollLE.js";
import { L as ze } from "./Layers01Icon-CpQf5s7M.js";
const $e = /* @__PURE__ */ p.forwardRef(function(k, $) {
  let { onSelect: I, acceptedFileTypes: g, allowsMultiple: L, defaultCamera: M, children: P, acceptDirectory: r, ...t } = k, b = xe($), C = he(t, {
    global: !0
  });
  return /* @__PURE__ */ H.createElement(H.Fragment, null, /* @__PURE__ */ H.createElement(pe, {
    onPress: () => {
      var u, f;
      (u = b.current) != null && u.value && (b.current.value = ""), (f = b.current) == null || f.click();
    }
  }, P), /* @__PURE__ */ H.createElement(fe, {
    ...C,
    className: "",
    type: "file",
    ref: b,
    onClick: (u) => u.stopPropagation(),
    style: {
      display: "none"
    },
    accept: g == null ? void 0 : g.toString(),
    onChange: (u) => I == null ? void 0 : I(ge(u).files),
    capture: M,
    multiple: L,
    // @ts-expect-error
    webkitdirectory: r ? "" : void 0
  }));
}), Le = [
  ["path", { d: "M3 16L7.46967 11.5303C7.80923 11.1908 8.26978 11 8.75 11C9.23022 11 9.69077 11.1908 10.0303 11.5303L14 15.5M15.5 17L14 15.5M21 16L18.5303 13.5303C18.1908 13.1908 17.7302 13 17.25 13C16.7698 13 16.3092 13.1908 15.9697 13.5303L14 15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 2.5C7.77027 2.5 5.6554 2.5 4.25276 3.69797C4.05358 3.86808 3.86808 4.05358 3.69797 4.25276C2.5 5.6554 2.5 7.77027 2.5 12C2.5 16.2297 2.5 18.3446 3.69797 19.7472C3.86808 19.9464 4.05358 20.1319 4.25276 20.302C5.6554 21.5 7.77027 21.5 12 21.5C16.2297 21.5 18.3446 21.5 19.7472 20.302C19.9464 20.1319 20.1319 19.9464 20.302 19.7472C21.5 18.3446 21.5 16.2297 21.5 12", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M15.5 5.5C16.0898 4.89316 17.6597 2.5 18.5 2.5C19.3403 2.5 20.9102 4.89316 21.5 5.5M18.5 3V9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Me = [
  { id: "auto", label: "Auto" },
  { id: "temperature", label: "Temp" },
  { id: "humidity", label: "Humidity" },
  { id: "power", label: "Power" },
  { id: "air_quality", label: "Air" },
  { id: "none", label: "None" }
], V = {
  lights: "Lights",
  climate: "Climate",
  media: "Media",
  fan: "Fans",
  cover: "Covers & blinds",
  scenes: "Scenes"
};
function Ue({ areaId: o, isOpen: k, onOpenChange: $ }) {
  var X, Y, ee, se, te;
  const { config: I, updateConfig: g, uploadVehicleAsset: L } = oe(), { effectivePrefs: M, saveScopedPrefs: P } = je(), r = G((s) => o ? s.resolvedAreas.find((a) => a.area_id === o) ?? null : null), t = o ? (Y = (X = I.rooms) == null ? void 0 : X.areaOverrides) == null ? void 0 : Y[o] : void 0, [b, C] = p.useState(""), [u, f] = p.useState(!1), [N, O] = p.useState(null);
  p.useEffect(() => {
    k && (C((t == null ? void 0 : t.customName) || (t == null ? void 0 : t.name) || ""), O(null));
  }, [k, o, t == null ? void 0 : t.customName, t == null ? void 0 : t.name]);
  const { tempSensors: A, humiditySensors: w } = p.useMemo(() => {
    const s = (r == null ? void 0 : r.entities) ?? [], a = s.filter((h) => {
      var ae, ne;
      const B = String(((ae = h.attributes) == null ? void 0 : ae.device_class) ?? "").toLowerCase(), E = String(((ne = h.attributes) == null ? void 0 : ne.unit_of_measurement) ?? "");
      return h.domain === "sensor" && (B === "temperature" || E === "°C" || E === "°F");
    }), x = s.filter((h) => {
      var E;
      const B = String(((E = h.attributes) == null ? void 0 : E.device_class) ?? "").toLowerCase();
      return h.domain === "sensor" && B === "humidity";
    });
    return { tempSensors: a, humiditySensors: x };
  }, [r]);
  if (!o || !r) return null;
  const l = (s) => {
    g({ rooms: { areaOverrides: { [o]: s } } });
  }, U = (t == null ? void 0 : t.customName) || (t == null ? void 0 : t.name) || r.name, z = (t == null ? void 0 : t.customColor) || (t == null ? void 0 : t.color) || null, S = ((t == null ? void 0 : t.customIcon) || (t == null ? void 0 : t.icon) || "").trim().toLowerCase(), T = (t == null ? void 0 : t.primaryMetric) ?? "auto", v = (t == null ? void 0 : t.primaryTempEntityId) ?? null, _ = (t == null ? void 0 : t.primaryHumidityEntityId) ?? null, n = (t == null ? void 0 : t.backgroundImageUrl) !== void 0 || (t == null ? void 0 : t.picture) !== void 0, j = (t == null ? void 0 : t.backgroundImageUrl) ?? (t == null ? void 0 : t.picture), i = n ? j === "" ? "none" : "upload" : "ha", d = Array.isArray(t == null ? void 0 : t.quickActions) ? t.quickActions.filter((s) => ie.includes(s)).slice(0, 3) : null, Q = d ?? ["lights", "climate"], me = async (s) => {
    f(!0), O(null);
    try {
      const a = `room_${o.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 20) || "area"}`, x = await L(s, a);
      l({ backgroundImageUrl: x, picture: x });
    } catch {
      O("Could not upload photo (PNG, JPEG or WebP up to 5 MB; requires admin).");
    } finally {
      f(!1);
    }
  }, J = () => {
    const s = b.trim();
    !s || s === r.name ? l({ customName: null, name: null }) : l({ customName: s, name: s });
  }, de = (s) => {
    const a = d ?? Q, x = a.includes(s) ? a.filter((h) => h !== s) : a.length < 3 ? [...a, s] : [...a.slice(0, 2), s];
    l({ quickActions: x });
  }, Z = (s, a) => {
    const x = [...d ?? Q], h = s + a;
    h < 0 || h >= x.length || ([x[s], x[h]] = [x[h], x[s]], l({ quickActions: x }));
  }, ue = ye({ icon: S || r.icon || "", name: U });
  return /* @__PURE__ */ e.jsx(
    ce,
    {
      isOpen: k,
      onOpenChange: $,
      title: `${U} settings`,
      subtitle: `Area ID: ${o}`,
      icon: Pe,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Display name", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display name" }),
            t != null && t.customName || t != null && t.name ? /* @__PURE__ */ e.jsxs(
              m,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  C(""), l({ customName: null, name: null });
                },
                className: "h-6 px-2 text-xs",
                children: [
                  "Use HA name (",
                  r.name,
                  ")"
                ]
              }
            ) : null
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e.jsx(re, { "aria-label": "Custom room name", value: b, onChange: C, className: "min-w-0 flex-1", children: /* @__PURE__ */ e.jsx(R, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ e.jsx(
              R.Input,
              {
                placeholder: r.name,
                onKeyDown: (s) => {
                  s.key === "Enter" && J();
                }
              }
            ) }) }),
            /* @__PURE__ */ e.jsx(m, { size: "sm", variant: "secondary", onPress: J, className: "h-10 px-3 text-xs", children: "Apply" })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Room icon", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Icon" }),
            /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs text-muted", children: [
              /* @__PURE__ */ e.jsx(c, { icon: ue, size: 14 }),
              S ? "Custom" : "Automatic"
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ e.jsx(
              m,
              {
                size: "sm",
                variant: S ? "ghost" : "secondary",
                onPress: () => l({ customIcon: null, icon: null }),
                className: "h-9 rounded-xl px-2.5 text-xs",
                children: "Auto"
              }
            ),
            be.map((s) => {
              const a = S === s.id;
              return /* @__PURE__ */ e.jsx(
                m,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: a ? "primary" : "ghost",
                  "aria-label": s.label,
                  "aria-pressed": a,
                  onPress: () => l({ customIcon: s.id, icon: s.id }),
                  className: "size-9 min-w-0 rounded-xl",
                  children: /* @__PURE__ */ e.jsx(c, { icon: s.icon, size: 16 })
                },
                s.id
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Room colour", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsxs("h3", { className: "flex items-center gap-1.5 text-xs font-semibold text-muted", children: [
            /* @__PURE__ */ e.jsx(c, { icon: Ne, size: 13 }),
            "Accent colour"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            /* @__PURE__ */ e.jsx(
              m,
              {
                size: "sm",
                variant: z ? "ghost" : "secondary",
                onPress: () => l({ customColor: null, color: null }),
                className: "h-8 rounded-full px-3 text-xs",
                children: "Automatic"
              }
            ),
            we.map((s) => {
              const a = (z == null ? void 0 : z.toLowerCase()) === s.hex;
              return /* @__PURE__ */ e.jsx(
                m,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: "ghost",
                  onPress: () => l({ customColor: s.hex, color: s.hex }),
                  "aria-label": s.name,
                  "aria-pressed": a,
                  className: Ce("size-8 min-w-0 rounded-full text-white", a && "ring-2 ring-offset-2 ring-[var(--foreground)] ring-offset-[var(--background)]"),
                  style: { background: s.hex },
                  children: a ? /* @__PURE__ */ e.jsx(c, { icon: D, size: 14 }) : null
                },
                s.hex
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Room photo", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Room picture" }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ e.jsxs(
              m,
              {
                size: "sm",
                variant: i === "ha" ? "primary" : "secondary",
                isDisabled: u,
                onPress: () => l({ backgroundImageUrl: null, picture: null }),
                className: "gap-1.5 text-xs",
                children: [
                  /* @__PURE__ */ e.jsx(c, { icon: ve, size: 14 }),
                  "From Home Assistant"
                ]
              }
            ),
            /* @__PURE__ */ e.jsx($e, { acceptedFileTypes: ["image/png", "image/jpeg", "image/webp"], onSelect: (s) => (s == null ? void 0 : s[0]) && void me(s[0]), children: /* @__PURE__ */ e.jsxs(m, { size: "sm", variant: i === "upload" ? "primary" : "secondary", isDisabled: u, className: "gap-1.5 text-xs", children: [
              /* @__PURE__ */ e.jsx(c, { icon: Le, size: 14 }),
              u ? "Uploading…" : "Upload photo…"
            ] }) }),
            /* @__PURE__ */ e.jsxs(
              m,
              {
                size: "sm",
                variant: i === "none" ? "primary" : "secondary",
                isDisabled: u,
                onPress: () => l({ backgroundImageUrl: "", picture: "" }),
                className: "gap-1.5 text-xs",
                children: [
                  /* @__PURE__ */ e.jsx(c, { icon: _e, size: 14 }),
                  "None"
                ]
              }
            )
          ] }),
          N ? /* @__PURE__ */ e.jsx("p", { className: "text-xs text-[hsl(4_82%_54%)]", children: N }) : null
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Hero reading and sensors", className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Hero metric & primary sensors" }),
          /* @__PURE__ */ e.jsx(
            K,
            {
              label: "Primary metric on room card",
              value: T,
              onChange: (s) => l({ primaryMetric: s === "auto" ? null : s }),
              options: Me
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-xs font-semibold text-muted", children: "Default Room view" }),
            /* @__PURE__ */ e.jsx(
              K,
              {
                label: "Default view when opening room",
                value: ((ee = M.roomDefaultViews) == null ? void 0 : ee[o]) ?? "auto",
                onChange: (s) => void P({
                  roomDefaultViews: { [o]: s === "auto" ? null : s }
                }),
                options: [
                  { id: "auto", label: "Auto (remember)" },
                  { id: "all", label: "All" },
                  { id: "now", label: "Now" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: "Temperature sensor" }),
            /* @__PURE__ */ e.jsxs(y, { children: [
              /* @__PURE__ */ e.jsxs(m, { size: "sm", variant: "secondary", className: "max-w-[230px] gap-1.5 text-xs", children: [
                /* @__PURE__ */ e.jsx("span", { className: "truncate", children: v ? ((se = A.find((s) => s.entity_id === v)) == null ? void 0 : se.name) || v : "Automatic (average)" }),
                /* @__PURE__ */ e.jsx(c, { icon: W, size: 13, className: "shrink-0" })
              ] }),
              /* @__PURE__ */ e.jsx(y.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-56 overflow-y-auto", children: /* @__PURE__ */ e.jsxs(
                y.Menu,
                {
                  "aria-label": "Primary temperature sensor",
                  onAction: (s) => {
                    const a = String(s);
                    l({ primaryTempEntityId: a === "__auto" ? null : a });
                  },
                  children: [
                    /* @__PURE__ */ e.jsxs(y.Item, { id: "__auto", textValue: "Automatic (average)", children: [
                      /* @__PURE__ */ e.jsx(c, { icon: D, size: 14, className: v ? "invisible shrink-0" : "shrink-0 text-[var(--accent)]" }),
                      /* @__PURE__ */ e.jsx(F, { children: "Automatic (average)" })
                    ] }),
                    A.map((s) => /* @__PURE__ */ e.jsxs(y.Item, { id: s.entity_id, textValue: s.name || s.entity_id, children: [
                      /* @__PURE__ */ e.jsx(c, { icon: D, size: 14, className: v === s.entity_id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                      /* @__PURE__ */ e.jsx(F, { className: "truncate", children: s.name || s.entity_id })
                    ] }, s.entity_id))
                  ]
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: "Humidity sensor" }),
            /* @__PURE__ */ e.jsxs(y, { children: [
              /* @__PURE__ */ e.jsxs(m, { size: "sm", variant: "secondary", className: "max-w-[230px] gap-1.5 text-xs", children: [
                /* @__PURE__ */ e.jsx("span", { className: "truncate", children: _ ? ((te = w.find((s) => s.entity_id === _)) == null ? void 0 : te.name) || _ : "Automatic (average)" }),
                /* @__PURE__ */ e.jsx(c, { icon: W, size: 13, className: "shrink-0" })
              ] }),
              /* @__PURE__ */ e.jsx(y.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-56 overflow-y-auto", children: /* @__PURE__ */ e.jsxs(
                y.Menu,
                {
                  "aria-label": "Primary humidity sensor",
                  onAction: (s) => {
                    const a = String(s);
                    l({ primaryHumidityEntityId: a === "__auto" ? null : a });
                  },
                  children: [
                    /* @__PURE__ */ e.jsxs(y.Item, { id: "__auto", textValue: "Automatic (average)", children: [
                      /* @__PURE__ */ e.jsx(c, { icon: D, size: 14, className: _ ? "invisible shrink-0" : "shrink-0 text-[var(--accent)]" }),
                      /* @__PURE__ */ e.jsx(F, { children: "Automatic (average)" })
                    ] }),
                    w.map((s) => /* @__PURE__ */ e.jsxs(y.Item, { id: s.entity_id, textValue: s.name || s.entity_id, children: [
                      /* @__PURE__ */ e.jsx(c, { icon: D, size: 14, className: _ === s.entity_id ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                      /* @__PURE__ */ e.jsx(F, { className: "truncate", children: s.name || s.entity_id })
                    ] }, s.entity_id))
                  ]
                }
              ) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Card quick actions", className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col", children: [
              /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Quick actions on card" }),
              /* @__PURE__ */ e.jsx("span", { className: "text-xs text-muted", children: "Override page defaults with up to 3 room actions" })
            ] }),
            /* @__PURE__ */ e.jsx(
              q,
              {
                size: "sm",
                isSelected: d !== null,
                onChange: () => l({ quickActions: d !== null ? null : Q }),
                "aria-label": "Custom quick actions for this room",
                children: /* @__PURE__ */ e.jsx(q.Content, { children: /* @__PURE__ */ e.jsx(q.Control, { children: /* @__PURE__ */ e.jsx(q.Thumb, {}) }) })
              }
            )
          ] }),
          d !== null ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-2 rounded-2xl bg-default/40 p-3", children: [
            /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1.5", children: ie.map((s) => {
              const a = d.includes(s);
              return /* @__PURE__ */ e.jsx(
                m,
                {
                  size: "sm",
                  variant: a ? "primary" : "secondary",
                  onPress: () => de(s),
                  className: "h-8 rounded-full px-3 text-xs",
                  children: V[s]
                },
                s
              );
            }) }),
            d.length > 1 ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1 pt-1", children: [
              /* @__PURE__ */ e.jsx("span", { className: "text-[11px] font-medium text-muted", children: "Priority order (first shows on compact/standard)" }),
              d.map((s, a) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 rounded-xl bg-default/40 px-2.5 py-1.5 text-xs", children: [
                /* @__PURE__ */ e.jsx("span", { className: "flex-1 font-medium", children: V[s] }),
                /* @__PURE__ */ e.jsx(
                  m,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    variant: "ghost",
                    isDisabled: a === 0,
                    onPress: () => Z(a, -1),
                    "aria-label": `Move ${V[s]} up`,
                    className: "size-7 min-w-0",
                    children: /* @__PURE__ */ e.jsx(c, { icon: ke, size: 14 })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  m,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    variant: "ghost",
                    isDisabled: a === d.length - 1,
                    onPress: () => Z(a, 1),
                    "aria-label": `Move ${V[s]} down`,
                    className: "size-7 min-w-0",
                    children: /* @__PURE__ */ e.jsx(c, { icon: W, size: 14 })
                  }
                )
              ] }, s))
            ] }) : null
          ] }) : null
        ] })
      ] })
    }
  );
}
const le = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "input_boolean",
  "climate",
  "fan",
  "cover",
  "media_player",
  "scene",
  "script",
  "button",
  "camera",
  "lock",
  "vacuum",
  "sensor",
  "binary_sensor"
]);
function Te({
  areaId: o,
  areaName: k,
  isOpen: $,
  onOpenChange: I,
  autoTileEntityIds: g
}) {
  var T, v, _;
  const { config: L, updateConfig: M } = oe(), P = G((n) => n.resolvedEntities), r = G((n) => n.resolvedAreas), [t, b] = p.useState("room"), [C, u] = p.useState(""), f = ((_ = (v = (T = L.rooms) == null ? void 0 : T.areaOverrides) == null ? void 0 : v[o]) == null ? void 0 : _.extraEntityIds) ?? [], N = p.useMemo(() => new Set(f), [f]), O = p.useMemo(
    () => new Map(r.map((n) => [n.area_id, n.name])),
    [r]
  ), A = r.find((n) => n.area_id === o), w = C.trim().toLowerCase(), l = p.useMemo(() => {
    const n = ((A == null ? void 0 : A.entities) ?? []).filter(
      (i) => le.has(i.domain) && (!g.has(i.entity_id) || N.has(i.entity_id))
    );
    return (w ? n.filter((i) => `${i.name} ${i.entity_id}`.toLowerCase().includes(w)) : n).sort((i, d) => i.name.localeCompare(d.name));
  }, [A, g, N, w]), U = p.useMemo(() => {
    const n = Object.values(P).filter(
      (i) => le.has(i.domain) && i.area_id !== o && (!g.has(i.entity_id) || N.has(i.entity_id))
    );
    return (w ? n.filter((i) => `${i.name} ${i.entity_id}`.toLowerCase().includes(w)) : n).sort((i, d) => i.name.localeCompare(d.name)).slice(0, 60);
  }, [P, o, g, N, w]), z = (n) => {
    const j = N.has(n) ? f.filter((i) => i !== n) : [...f, n];
    M({
      rooms: {
        areaOverrides: {
          [o]: {
            extraEntityIds: j.length > 0 ? j : null
          }
        }
      }
    });
  }, S = t === "room" ? l : U;
  return /* @__PURE__ */ e.jsx(
    ce,
    {
      isOpen: $,
      onOpenChange: I,
      title: "Add / manage entities",
      subtitle: `${k} · ${f.length} custom added`,
      icon: ze,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ e.jsx(
          K,
          {
            label: "Source",
            value: t,
            onChange: b,
            options: [
              { id: "room", label: `This room (${l.length})` },
              { id: "other", label: "Other rooms & all HA" }
            ]
          }
        ),
        /* @__PURE__ */ e.jsx(re, { "aria-label": "Filter entities", value: C, onChange: u, children: /* @__PURE__ */ e.jsxs(R, { fullWidth: !0, variant: "secondary", children: [
          /* @__PURE__ */ e.jsx(R.Prefix, { children: /* @__PURE__ */ e.jsx(c, { icon: Ie, size: 15, className: "text-muted" }) }),
          /* @__PURE__ */ e.jsx(R.Input, { placeholder: "Filter by name or entity ID…" })
        ] }) }),
        /* @__PURE__ */ e.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
          S.map((n) => {
            const j = N.has(n.entity_id), i = n.area_id ? O.get(n.area_id) : null;
            return /* @__PURE__ */ e.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
              /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
                /* @__PURE__ */ e.jsx("span", { className: "truncate text-sm font-medium", children: n.name || n.entity_id }),
                /* @__PURE__ */ e.jsxs("span", { className: "truncate text-[11px] text-muted", children: [
                  n.entity_id,
                  i && t === "other" ? ` · ${i}` : "",
                  n.isDiagnostic ? " · diagnostic" : n.entity_category === "config" ? " · config" : ""
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs(
                m,
                {
                  size: "sm",
                  variant: j ? "ghost" : "tertiary",
                  onPress: () => z(n.entity_id),
                  className: "pro-touch-44 shrink-0 gap-1 text-xs",
                  children: [
                    /* @__PURE__ */ e.jsx(c, { icon: j ? Ae : Se, size: 14 }),
                    j ? "Remove" : "Include"
                  ]
                }
              )
            ] }, n.entity_id);
          }),
          S.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "py-6 text-center text-xs text-muted", children: t === "room" ? "No hidden diagnostic, script, or helper entities left in this room." : "No matching entities found." }) : null
        ] })
      ] })
    }
  );
}
export {
  $e as $,
  Le as I,
  Ue as R,
  Te as a
};
