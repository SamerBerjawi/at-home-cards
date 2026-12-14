import { d as z, b as Y, c5 as H, r as y, j as e, T as Ne, I as V, H as j, cP as Ie, Z as ae, aH as Ae, aE as Oe, ca as Pe, al as Te, b4 as Ee, a7 as Me, F as me, c0 as ie, dR as Re, B as P, dS as F, c8 as he, a as ze, cZ as re, U as He, cB as X, ap as _, dk as K, M, bV as pe, cY as De, c$ as _e, dT as xe, cf as Le, L as le, K as Be, V as We, a5 as Fe, aY as $e, dU as Ue, dV as Ke, a_ as Ye, dW as Ge, aM as Ve, ay as Ze, dX as qe, dY as R, dg as Qe, at as Xe, c as Je, dZ as es } from "./cards-BY3pfDa0.js";
import { T as ss, u as ts, a as Z, s as os, K as ns, b as as, P as is, D as rs, c as ls, S as cs, r as ds, f as us, e as ms } from "./TileEditSheet-B4xW1X8n.js";
import { E as hs, u as ps, L as xs, R as U, D as fe, a as O, c as ge, C as q, g as fs, d as gs, e as ys, T as ye, f as je, b as js, S as L, h as be, H as bs } from "./Thumbs-7JTcMvFW.js";
import { M as ve } from "./MusicNote01Icon-CLAJ8qEi.js";
import { C as vs } from "./Camera01Icon-D-wyZPmE.js";
import { R as we } from "./Robot01Icon-CoJRM1B3.js";
import { U as ws } from "./UserIcon-EyneDLCH.js";
import { W as ce, L as Ss } from "./registry-eqnVzmOO.js";
import { C as W } from "./systemKit-CBi1mQdj.js";
import { S as Cs } from "./SmartPhone01Icon-CQfWmkLz.js";
import { R as ks } from "./Router01Icon-C5F0ADDG.js";
import { C as Ns } from "./CpuIcon-4_8a6xVT.js";
import { H as Is } from "./HeartCheckIcon-Bne50AgC.js";
import { R as As, a as Os } from "./RoomEntitiesSheet-X_rzEbO3.js";
const Ps = [
  ["path", { d: "M2.5 12C2.5 7.77027 2.5 5.6554 3.69797 4.25276C3.86808 4.05358 4.05358 3.86808 4.25276 3.69797C5.6554 2.5 7.77027 2.5 12 2.5C16.2297 2.5 18.3446 2.5 19.7472 3.69797C19.9464 3.86808 20.1319 4.05358 20.302 4.25276C21.5 5.6554 21.5 7.77027 21.5 12C21.5 16.2297 21.5 18.3446 20.302 19.7472C20.1319 19.9464 19.9464 20.1319 19.7472 20.302C18.3446 21.5 16.2297 21.5 12 21.5C7.77027 21.5 5.6554 21.5 4.25276 20.302C4.05358 20.1319 3.86808 19.9464 3.69797 19.7472C2.5 18.3446 2.5 16.2297 2.5 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "12", cy: "12", r: "6", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9.875 12H9.75M14.375 12.0014H14.25M10 12C10 12.1381 9.88807 12.25 9.75 12.25C9.61193 12.25 9.5 12.1381 9.5 12C9.5 11.8619 9.61193 11.75 9.75 11.75C9.88807 11.75 10 11.8619 10 12ZM14.5 12.0014C14.5 12.1395 14.3881 12.2514 14.25 12.2514C14.1119 12.2514 14 12.1395 14 12.0014C14 11.8634 14.1119 11.7514 14.25 11.7514C14.3881 11.7514 14.5 11.8634 14.5 12.0014Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], J = [
  { id: "light", label: "Lights", icon: Ae },
  { id: "switch", label: "Switches", icon: Ps },
  { id: "climate", label: "Climate", icon: Oe },
  { id: "cover", label: "Covers", icon: Pe },
  { id: "fan", label: "Fans", icon: Te },
  { id: "lock", label: "Locks", icon: Ee },
  { id: "media_player", label: "Media", icon: ve },
  { id: "camera", label: "Cameras", icon: vs },
  { id: "vacuum", label: "Vacuums", icon: we },
  { id: "sensor", label: "Sensors", icon: Me },
  { id: "binary_sensor", label: "Binary sensors", icon: me },
  { id: "person", label: "People", icon: ws },
  { id: "scene", label: "Scenes", icon: ie },
  { id: "script", label: "Scripts", icon: ie },
  { id: "input_boolean", label: "Helpers", icon: Re }
], Ts = Object.fromEntries(J.map((s) => [s.id, s.icon])), Es = new Set(J.map((s) => s.id)), Q = 80, Ms = (s) => Es.has(s.domain) && !s.disabled_by && !s.entity_category && !s.isDiagnostic;
function Rs() {
  var N;
  const s = z((l) => l.resolvedEntities), { config: t, updateConfig: i, flushPendingSave: o } = Y(), a = H((l) => l.go), [n, m] = y.useState(""), [p, d] = y.useState("all"), [g, f] = y.useState("all"), r = new Set(((N = t.entities) == null ? void 0 : N.hiddenEntityIds) ?? []), u = y.useMemo(() => Object.values(s).filter(Ms).sort((l, b) => l.name.localeCompare(b.name)), [s]), v = n.trim().toLowerCase(), x = u.filter(
    (l) => {
      var b;
      return (p === "all" || l.domain === p) && (g === "all" || r.has(l.entity_id)) && (!v || l.name.toLowerCase().includes(v) || l.entity_id.includes(v) || (((b = l.area) == null ? void 0 : b.name) ?? "").toLowerCase().includes(v));
    }
  ), w = (l, b) => {
    var I, S;
    Promise.resolve(i((A) => {
      var T;
      const D = new Set(((T = A.entities) == null ? void 0 : T.hiddenEntityIds) ?? []);
      return b ? D.delete(l) : D.add(l), { ...A, entities: { ...A.entities, hiddenEntityIds: [...D] } };
    })).then(() => o()), (S = (I = z.getState()).setEntityHidden) == null || S.call(I, l, !b);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "The eye hides an entity from every page and card in HAD; Home Assistant keeps it. Tap a row to rename it or change how its tile behaves." }),
    /* @__PURE__ */ e.jsx(Ne, { "aria-label": "Search entities", value: n, onChange: m, children: /* @__PURE__ */ e.jsxs(V, { fullWidth: !0, variant: "secondary", children: [
      /* @__PURE__ */ e.jsx(V.Prefix, { children: /* @__PURE__ */ e.jsx(j, { icon: Ie, size: 16 }) }),
      /* @__PURE__ */ e.jsx(V.Input, { placeholder: "Search by name, room or id" })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ e.jsx(ae, { label: "Kind", value: p, onChange: d, options: [{ id: "all", label: "All kinds" }, ...J.filter((l) => u.some((b) => b.domain === l.id)).map((l) => ({ id: l.id, label: l.label }))] }),
      /* @__PURE__ */ e.jsx(ae, { label: "Show", value: g, onChange: f, options: [{ id: "all", label: "Everything" }, { id: "hidden", label: `Hidden (${r.size})` }] })
    ] }),
    /* @__PURE__ */ e.jsx("ul", { className: "flex flex-col", children: x.slice(0, Q).map((l) => {
      var I;
      const b = !r.has(l.entity_id);
      return /* @__PURE__ */ e.jsxs("li", { className: "flex min-h-12 items-center gap-1", children: [
        /* @__PURE__ */ e.jsxs(P, { variant: "ghost", onPress: () => a(`entity:${l.entity_id}`), className: "flex h-auto min-w-0 flex-1 items-center justify-start gap-3 rounded-xl px-2 py-1.5 text-left", children: [
          /* @__PURE__ */ e.jsx("span", { className: "pro-soft grid size-9 shrink-0 place-items-center rounded-xl", "data-page": "rooms", children: /* @__PURE__ */ e.jsx(j, { icon: Ts[l.domain] ?? F, size: 17 }) }),
          /* @__PURE__ */ e.jsxs("span", { className: b ? "flex min-w-0 flex-col" : "flex min-w-0 flex-col opacity-45", children: [
            /* @__PURE__ */ e.jsx("span", { className: "truncate text-sm font-medium", children: l.name }),
            /* @__PURE__ */ e.jsx("span", { className: "truncate text-xs font-normal text-muted", children: b ? ((I = l.area) == null ? void 0 : I.name) ?? l.entity_id : "Hidden" })
          ] })
        ] }),
        /* @__PURE__ */ e.jsx(hs, { label: l.name, shown: b, onChange: (S) => w(l.entity_id, S) })
      ] }, l.entity_id);
    }) }),
    x.length > Q ? /* @__PURE__ */ e.jsxs("p", { className: "text-xs text-muted", children: [
      "Showing ",
      Q,
      " of ",
      x.length,
      ". Search to narrow it down."
    ] }) : x.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: "Nothing matches." }) : null
  ] });
}
function zs({ entityId: s }) {
  return /* @__PURE__ */ e.jsx(he.Provider, { value: !0, children: /* @__PURE__ */ e.jsx(ss, { entityId: s, isOpen: !0, onOpenChange: () => {
  } }) });
}
function de({ label: s, value: t, onChange: i }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ e.jsx("span", { className: "text-[12px] font-medium text-muted", children: s }),
    /* @__PURE__ */ e.jsx(X, { "aria-label": s, size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([t]), onSelectionChange: (o) => {
      const a = [...o][0];
      a && i(a);
    }, children: fe.map((o) => /* @__PURE__ */ e.jsxs(_, { id: o, className: "gap-1.5", children: [
      /* @__PURE__ */ e.jsx(j, { icon: ge[o], size: 14 }),
      O[o]
    ] }, o)) })
  ] });
}
function Hs({ sharing: s = !0 } = {}) {
  const { config: t } = Y(), {
    scope: i,
    effectivePrefs: o,
    setAdminTarget: a,
    saveScopedPrefs: n
  } = ze(), { device: m, detected: p, pinned: d, setPinned: g } = ps(), [f, r] = y.useState("desktop"), [u, v] = y.useState("phone"), [x, w] = y.useState("both"), [N, l] = y.useState(null), [b, I] = y.useState(!1), [S, A] = y.useState(null), [D, T] = y.useState(null), [$, se] = y.useState(!1), te = y.useMemo(() => {
    if (o.overviewMode === "auto" || o.overviewMode === "custom")
      return o.overviewMode;
    const c = o.proOverviewLayout;
    return c && typeof c == "object" ? "custom" : "auto";
  }, [o]), oe = y.useMemo(() => o.roomsMode === "auto" || o.roomsMode === "custom" ? o.roomsMode : Object.keys(re(o)).length > 0 ? "custom" : "auto", [o]), G = y.useMemo(() => {
    const c = o.roomModes ?? {}, h = o.proAreaLayouts, C = /* @__PURE__ */ new Set([
      ...Object.keys(c),
      ...h && typeof h == "object" ? Object.keys(h).filter((k) => k !== "version") : []
    ]);
    let E = 0;
    for (const k of C)
      if (c[k] !== "auto") {
        if (c[k] === "custom") {
          E++;
          continue;
        }
        h && typeof h == "object" && h[k] && E++;
      }
    return E;
  }, [o]), Se = async () => {
    var c;
    if (f !== u) {
      I(!0), l(null);
      try {
        const h = {};
        if (x === "overview" || x === "both") {
          const C = {
            ...t,
            preferences: o
          }, E = fs(C, ce, f, Ss), k = gs(E, ce, u);
          h.overviewMode = "custom", h.proOverviewLayout = (c = ys(u, k).preferences) == null ? void 0 : c.proOverviewLayout;
        }
        if (x === "rooms" || x === "both") {
          const C = De(o, f);
          h.roomsMode = "custom", h.proRooms = _e(u, C);
        }
        await n(h, !0), l(`Copied ${x === "both" ? "Overview & Rooms" : x} layout from ${O[f]} to ${O[u]}.`);
      } finally {
        I(!1);
      }
    }
  }, Ce = async () => {
    if (S) {
      se(!0), T(null);
      try {
        if (S === "overview")
          await n(
            {
              overviewMode: "auto",
              proOverviewLayout: { phone: null, tablet: null, desktop: null }
            },
            !0
          ), T("Overview reset to Auto for all device layouts in this scope.");
        else if (S === "rooms") {
          const c = Object.keys(re(o)), h = Object.fromEntries(c.map((C) => [C, null]));
          await n(
            {
              roomsMode: "auto",
              ...Object.keys(h).length > 0 ? { proRooms: h } : {},
              areaOrder: [],
              floorOrder: [],
              hiddenAreas: [],
              hiddenFloors: []
            },
            !0
          ), T("Rooms page reset to Auto defaults.");
        } else {
          const c = Object.keys(o.roomModes ?? {}), h = o.proAreaLayouts, C = h && typeof h == "object" ? Object.keys(h).filter((B) => B !== "version") : [], E = /* @__PURE__ */ new Set([...c, ...C]), k = Object.fromEntries([...E].map((B) => [B, "auto"])), ne = Object.fromEntries(C.map((B) => [B, null]));
          await n(
            {
              ...Object.keys(k).length > 0 ? { roomModes: k } : {},
              ...Object.keys(ne).length > 0 ? { proAreaLayouts: ne } : {}
            },
            !0
          ), T("All individual rooms reset to Auto defaults.");
        }
        A(null);
      } finally {
        se(!1);
      }
    }
  }, ke = [
    { id: "overview", icon: F, label: "Overview", state: te === "auto" ? "Auto" : "Custom", off: te === "auto", action: "Reset" },
    { id: "rooms", icon: K, label: "Rooms page", state: oe === "auto" ? "Auto" : "Custom", off: oe === "auto", action: "Reset" },
    { id: "all_rooms", icon: K, label: "Each room", state: G === 0 ? "All Auto" : `${G} custom`, off: G === 0, action: "Reset all" }
  ];
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3", children: [
    s ? /* @__PURE__ */ e.jsxs(W, { title: "Sharing", icon: He, children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: i.isAdmin ? i.shareEnabled ? "Others follow the shared layout unless they make their own copy." : "Sharing is off: everyone has their own layout, starting in Auto." : i.activeTarget === "personal" ? "You use your own layout. You can go back to the shared one at any time." : i.shareEnabled ? "You follow the shared home layout. Make your own copy to change it for you only." : "Your admin turned sharing off, so your changes go to your own layout." }),
      /* @__PURE__ */ e.jsx("div", { className: "pro-soft rounded-2xl px-3.5 py-2.5 has-[>div:empty]:hidden", children: /* @__PURE__ */ e.jsx(xs, { scope: i, onAdminTargetChange: a, onToggleShare: (c) => {
      }, onForkToPersonal: () => {
      }, onRevertToShared: () => {
      } }) })
    ] }) : null,
    /* @__PURE__ */ e.jsxs(W, { title: "This screen", icon: Cs, aside: /* @__PURE__ */ e.jsxs("span", { className: "text-[12px] text-muted", children: [
      "Now ",
      O[m],
      " · detected ",
      O[p]
    ] }), children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "Pin this browser (a wall tablet, say) to one layout, whatever its size." }),
      /* @__PURE__ */ e.jsxs(X, { "aria-label": "Layout for this screen", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([d ?? "auto"]), onSelectionChange: (c) => {
        const h = String([...c][0] ?? "auto");
        g(h === "auto" ? null : h);
      }, children: [
        /* @__PURE__ */ e.jsxs(_, { id: "auto", className: "gap-1.5", children: [
          /* @__PURE__ */ e.jsx(j, { icon: U, size: 14 }),
          "Auto"
        ] }),
        fe.map((c) => /* @__PURE__ */ e.jsxs(_, { id: c, className: "gap-1.5", children: [
          /* @__PURE__ */ e.jsx(j, { icon: ge[c], size: 14 }),
          O[c]
        ] }, c))
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(W, { title: "Copy a layout", icon: q, children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "Start a device from a layout you already arranged on another." }),
      /* @__PURE__ */ e.jsxs("div", { className: "grid grid-cols-1 gap-3 @[700px]:grid-cols-3", children: [
        /* @__PURE__ */ e.jsx(de, { label: "From", value: f, onChange: r }),
        /* @__PURE__ */ e.jsx(de, { label: "To", value: u, onChange: v }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ e.jsx("span", { className: "text-[12px] font-medium text-muted", children: "Pages" }),
          /* @__PURE__ */ e.jsxs(X, { "aria-label": "Pages to copy", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([x]), onSelectionChange: (c) => {
            const h = [...c][0];
            h && w(h);
          }, children: [
            /* @__PURE__ */ e.jsxs(_, { id: "both", className: "gap-1.5", children: [
              /* @__PURE__ */ e.jsx(j, { icon: q, size: 14 }),
              "Both"
            ] }),
            /* @__PURE__ */ e.jsxs(_, { id: "overview", className: "gap-1.5", children: [
              /* @__PURE__ */ e.jsx(j, { icon: F, size: 14 }),
              "Overview"
            ] }),
            /* @__PURE__ */ e.jsxs(_, { id: "rooms", className: "gap-1.5", children: [
              /* @__PURE__ */ e.jsx(j, { icon: K, size: 14 }),
              "Rooms"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ e.jsxs(P, { size: "sm", variant: "primary", isDisabled: f === u || b, onPress: () => void Se(), children: [
          /* @__PURE__ */ e.jsx(j, { icon: q, size: 14 }),
          b ? "Copying…" : `Copy ${O[f]} to ${O[u]}`
        ] }),
        f === u ? /* @__PURE__ */ e.jsx("span", { className: "text-[12px] text-muted", children: "Pick two different devices." }) : null,
        N ? /* @__PURE__ */ e.jsx("span", { className: "text-[12px] text-[var(--success)]", children: N }) : null
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(W, { title: "Back to Auto", icon: U, children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "Auto pages fill themselves from Home Assistant, so new rooms and devices show up on their own." }),
      /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-1 gap-2 @[700px]:grid-cols-3", children: ke.map((c) => /* @__PURE__ */ e.jsxs("div", { className: "pro-soft flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5", children: [
        /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 items-center gap-2.5", children: [
          /* @__PURE__ */ e.jsx(j, { icon: c.icon, size: 16, className: "shrink-0 opacity-70" }),
          /* @__PURE__ */ e.jsxs("span", { className: "min-w-0", children: [
            /* @__PURE__ */ e.jsx("span", { className: "block truncate text-[14px] font-semibold", children: c.label }),
            /* @__PURE__ */ e.jsx("span", { className: "block text-[12px] text-muted", children: c.state })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs(P, { size: "sm", variant: "secondary", isDisabled: c.off, onPress: () => A(c.id), children: [
          /* @__PURE__ */ e.jsx(j, { icon: U, size: 14 }),
          c.action
        ] })
      ] }, c.id)) }),
      D ? /* @__PURE__ */ e.jsx("p", { className: "text-[12px] text-[var(--success)]", children: D }) : null
    ] }),
    /* @__PURE__ */ e.jsx(M.Backdrop, { isOpen: !!S, onOpenChange: (c) => !c && !$ && A(null), children: /* @__PURE__ */ e.jsx(M.Container, { size: "sm", children: /* @__PURE__ */ e.jsxs(M.Dialog, { "aria-label": "Confirm reset to Auto", className: "pro", "data-page": "settings", children: [
      /* @__PURE__ */ e.jsx(M.CloseTrigger, {}),
      /* @__PURE__ */ e.jsx(M.Header, { children: /* @__PURE__ */ e.jsx(M.Heading, { children: "Back to Auto?" }) }),
      /* @__PURE__ */ e.jsxs(M.Body, { className: "flex flex-col gap-4 pb-4", children: [
        /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: S === "overview" ? "Overview goes back to Auto on Phone, Tablet and Desktop, for this layout. Your arrangement is lost." : S === "rooms" ? "The Rooms page loses its order, hidden rooms and floors, and tile sizes." : "Every customised room goes back to Auto." }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ e.jsxs(P, { size: "sm", variant: "ghost", isDisabled: $, onPress: () => A(null), children: [
            /* @__PURE__ */ e.jsx(j, { icon: pe, size: 14 }),
            "Cancel"
          ] }),
          /* @__PURE__ */ e.jsxs(P, { size: "sm", variant: "danger", isDisabled: $, onPress: () => void Ce(), children: [
            /* @__PURE__ */ e.jsx(j, { icon: U, size: 14 }),
            $ ? "Resetting…" : "Reset to Auto"
          ] })
        ] })
      ] })
    ] }) }) })
  ] });
}
const Ds = {
  rooms: K,
  energy: me,
  security: $e,
  media: ve,
  mobility: Fe,
  health: Is,
  vacuums: we,
  system: Ns,
  network: ks
}, ue = () => {
};
function _s() {
  var f;
  const { hass: s } = xe(), t = location.pathname.split("/")[1], i = t === "lovelace" ? null : t, [o, a] = y.useState(null);
  y.useEffect(() => {
    let r = !1;
    return s.callWS({ type: "lovelace/config", url_path: i }).then(
      (u) => {
        r || a(u);
      },
      () => {
        r || a(null);
      }
    ), () => {
      r = !0;
    };
  }, [s, i]);
  const n = o == null ? void 0 : o.strategy, m = (n == null ? void 0 : n.type) === "custom:at-home", p = !!((f = s.user) != null && f.is_admin), d = new Set(le(n == null ? void 0 : n.hide_views)), g = [
    { id: "home", label: "Overview", icon: F },
    ...Be(We, (r) => r.value, le(n == null ? void 0 : n.view_order)).map((r) => ({ id: r.value, label: r.label, icon: Ds[r.value] ?? F }))
  ];
  return {
    groups: [{ label: "Pages", items: g }],
    hidden: d,
    locked: new Set(g.map((r) => r.id)),
    setShown: ue,
    setOrder: ue,
    note: m && p ? "To show, hide, or reorder pages on this dashboard, select Edit dashboard (the pencil icon in Home Assistant’s top bar). Pages are shared by everyone on this dashboard and appear only when your home has what they need. Tap any shown page below to open its options." : m ? "Only a Home Assistant administrator can show, hide, or reorder this dashboard’s pages in Edit dashboard. Tap any shown page below to open its options." : "This dashboard was made by hand in Home Assistant, so its pages are managed in Home Assistant’s own editor (Edit dashboard)."
  };
}
function Ls() {
  return null;
}
function Bs() {
  const { hass: s } = xe(), t = (() => {
    var i;
    try {
      return localStorage.getItem("ahc.pro.preferences." + (((i = s.user) == null ? void 0 : i.id) ?? "local") + ".unsynced") === "1";
    } catch {
      return !1;
    }
  })();
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ e.jsxs(W, { title: "Saved with your Home Assistant user", icon: Le, children: [
      /* @__PURE__ */ e.jsxs("p", { className: "text-[13px] text-muted", children: [
        "What you change here is saved to your Home Assistant user, so it follows you to every phone, tablet and computer you sign in on. Other people keep their own.",
        t ? " Home Assistant hasn’t taken the last change yet; it is kept on this device and sent again with the next one." : ""
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "Each page keeps one arrangement per kind of screen: phone, tablet and desktop. A screen picks its kind by its width unless you pin it below." })
    ] }),
    /* @__PURE__ */ e.jsx(Hs, { sharing: !1 })
  ] });
}
function Ws({ item: s, shown: t, locked: i, onToggle: o, onOpen: a }) {
  const { setNodeRef: n, attributes: m, listeners: p, transform: d, transition: g, isDragging: f } = ms({ id: s.id, disabled: i }), r = { transform: d ? `translate3d(${d.x}px, ${d.y}px, 0)` : void 0, transition: g, zIndex: f ? 2 : void 0 };
  return /* @__PURE__ */ e.jsx("div", { ref: n, style: r, children: /* @__PURE__ */ e.jsx(
    je,
    {
      title: s.label,
      sub: s.id === "overview" || s.id === "home" ? "Always first" : void 0,
      thumb: /* @__PURE__ */ e.jsx(L, { kind: be[s.id] ?? "grid", page: s.id }),
      shown: t,
      onToggle: i ? void 0 : o,
      onPress: a,
      corner: i ? null : /* @__PURE__ */ e.jsx("span", { ...m, ...p, "aria-label": `Move ${s.label}`, className: "grid size-8 cursor-grab touch-none place-items-center rounded-full bg-[var(--surface)]/90 text-muted shadow-sm", children: /* @__PURE__ */ e.jsx(j, { icon: js, size: 16 }) })
    }
  ) });
}
function Fs({ onOpenPage: s }) {
  const t = _s(), i = ts(
    Z(is, { activationConstraint: { distance: 6 } }),
    Z(as, { activationConstraint: { delay: 200, tolerance: 8 } }),
    Z(ns, { coordinateGetter: os })
  ), o = ({ active: a, over: n }) => {
    !n || a.id === n.id || t.locked.has(String(n.id)) || t.setOrder(
      t.groups.flatMap((m) => {
        const p = m.items.map((f) => f.id), d = p.indexOf(String(a.id)), g = p.indexOf(String(n.id));
        return d >= 0 && g >= 0 ? us(p, d, g) : p;
      })
    );
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: t.note ?? "Tap the eye to take a page out of the menu; nothing on it is deleted. Drag the handle to reorder. Tap a page for its own options." }),
    /* @__PURE__ */ e.jsx(rs, { sensors: i, collisionDetection: ls, onDragEnd: o, children: t.groups.map((a) => /* @__PURE__ */ e.jsxs("section", { "aria-label": a.label, className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ e.jsx("h3", { className: "px-1 text-xs font-semibold text-muted", children: a.label }),
      /* @__PURE__ */ e.jsx(cs, { items: a.items.map((n) => n.id), strategy: ds, children: /* @__PURE__ */ e.jsx("div", { className: ye, children: a.items.map((n) => /* @__PURE__ */ e.jsx(
        Ws,
        {
          item: n,
          shown: !t.hidden.has(n.id),
          locked: t.locked.has(n.id),
          onToggle: (m) => t.setShown(n.id, m),
          onOpen: s && !(t.locked.has(n.id) && t.hidden.has(n.id)) ? () => s(n.id) : void 0
        },
        n.id
      )) }) })
    ] }, a.label)) })
  ] });
}
function ee(s, t) {
  return {
    name: (t == null ? void 0 : t.customName) || (t == null ? void 0 : t.name) || s.name,
    picture: ((t == null ? void 0 : t.backgroundImageUrl) !== void 0 ? t.backgroundImageUrl : (t == null ? void 0 : t.picture) !== void 0 ? t.picture : s.picture) || null,
    color: (t == null ? void 0 : t.customColor) || (t == null ? void 0 : t.color) || s.color || null,
    icon: Ve({ icon: (t == null ? void 0 : t.customIcon) || (t == null ? void 0 : t.icon) || s.icon || "", name: s.name })
  };
}
function $s({ area: s, o: t }) {
  const i = ee(s, t), o = Ze(i.picture);
  return /* @__PURE__ */ e.jsx("span", { className: "pro relative grid aspect-[3/2] w-full place-items-center overflow-hidden rounded-xl", "data-page": "rooms", style: { background: i.color ? `color-mix(in oklab, ${i.color} 22%, transparent)` : "var(--pro-accent-soft)" }, "aria-hidden": !0, children: o ? /* @__PURE__ */ e.jsx("img", { src: o, alt: "", loading: "lazy", decoding: "async", className: "absolute inset-0 size-full object-cover" }) : /* @__PURE__ */ e.jsx(j, { icon: i.icon, size: 26, style: { color: i.color ?? "var(--pro-accent-soft-fg)" } }) });
}
function Us() {
  var g, f;
  const s = z((r) => r.resolvedAreas), { config: t, updateConfig: i, flushPendingSave: o } = Y(), a = H((r) => r.go), n = ((g = t.rooms) == null ? void 0 : g.areaOverrides) ?? {}, m = new Set(((f = t.rooms) == null ? void 0 : f.hiddenAreas) ?? []), p = y.useMemo(() => {
    var u, v;
    const r = /* @__PURE__ */ new Map();
    for (const x of s) {
      const w = ((u = x.floor) == null ? void 0 : u.floor_id) ?? "", N = r.get(w) ?? { name: ((v = x.floor) == null ? void 0 : v.name) ?? "Other rooms", level: x.floor ? x.floor.level ?? 0 : Number.MAX_SAFE_INTEGER, areas: [] };
      N.areas.push(x), r.set(w, N);
    }
    return [...r.values()].sort((x, w) => x.level - w.level);
  }, [s]), d = (r, u) => void Promise.resolve(i((v) => {
    var w;
    const x = new Set(((w = v.rooms) == null ? void 0 : w.hiddenAreas) ?? []);
    return u ? x.delete(r) : x.add(r), { ...v, rooms: { ...v.rooms, hiddenAreas: [...x] } };
  })).then(() => o());
  return s.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: "No rooms yet. Areas you create in Home Assistant show up here." }) : /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "The eye takes a room off the Rooms page; its page still opens from links. Tap a room for its name, picture, readings and entities." }),
    p.map((r) => /* @__PURE__ */ e.jsxs("section", { "aria-label": r.name, className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ e.jsx("h3", { className: "px-1 text-xs font-semibold text-muted", children: r.name }),
      /* @__PURE__ */ e.jsx("div", { className: ye, children: r.areas.map((u) => /* @__PURE__ */ e.jsx(
        je,
        {
          title: ee(u, n[u.area_id]).name,
          thumb: /* @__PURE__ */ e.jsx($s, { area: u, o: n[u.area_id] }),
          shown: !m.has(u.area_id),
          onToggle: (v) => d(u.area_id, v),
          onPress: () => a(`room:${u.area_id}`)
        },
        u.area_id
      )) })
    ] }, r.name))
  ] });
}
function Ks({ areaId: s }) {
  var m, p;
  const t = z((d) => d.resolvedAreas.find((g) => g.area_id === s) ?? null), i = z((d) => d.serverUrl), { config: o } = Y(), a = H((d) => d.close), n = y.useMemo(() => new Set(t ? Ue(t, { picture: (d) => Ke(d, i) || null }).map((d) => d.entityId) : []), [t, i]);
  return t ? /* @__PURE__ */ e.jsx(he.Provider, { value: !0, children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ e.jsxs(
      P,
      {
        variant: "secondary",
        onPress: () => {
          a(), Ge(s);
        },
        className: "gap-1.5 self-start rounded-full",
        children: [
          "Open the room to arrange its tiles",
          /* @__PURE__ */ e.jsx(j, { icon: Ye, size: 16 })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(As, { areaId: s, isOpen: !0, onOpenChange: () => {
    } }),
    /* @__PURE__ */ e.jsx(Os, { areaId: s, areaName: ee(t, (p = (m = o.rooms) == null ? void 0 : m.areaOverrides) == null ? void 0 : p[s]).name, isOpen: !0, onOpenChange: () => {
    }, autoTileEntityIds: n })
  ] }) }) : /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: "This room is gone from Home Assistant." });
}
function Ys(s, t) {
  const i = s.includes(":") ? s.slice(s.indexOf(":") + 1) : "", o = z((n) => {
    var m;
    return s.startsWith("room:") ? (m = n.resolvedAreas.find((p) => p.area_id === i)) == null ? void 0 : m.name : void 0;
  }), a = z((n) => {
    var m;
    return s.startsWith("entity:") ? (m = n.resolvedEntities[i]) == null ? void 0 : m.name : void 0;
  });
  return s.startsWith("room:") ? o ?? "Room" : s.startsWith("entity:") ? a ?? i : { home: "Customize", here: t, pages: "Pages", rooms: "Rooms", entities: "Entities", look: "Look", sync: "Devices & sync" }[s] ?? "Customize";
}
function Gs({ page: s, pageLabel: t }) {
  const i = H((a) => a.go), o = [
    { view: "here", title: `This page: ${t}`, sub: "Its sections, cards and settings; arrange it on screen", thumb: /* @__PURE__ */ e.jsx(L, { kind: be[s] ?? "grid", page: s }) },
    { view: "pages", title: "Pages", sub: "Which pages are in the menu, and their order", thumb: /* @__PURE__ */ e.jsx(L, { kind: "puzzle", page: "overview" }) },
    { view: "rooms", title: "Rooms", sub: "Show or hide rooms; names, pictures, readings and entities", thumb: /* @__PURE__ */ e.jsx(L, { kind: "rooms", page: "rooms" }) },
    { view: "entities", title: "Entities", sub: "Hide an entity everywhere, rename it, change its tile", thumb: /* @__PURE__ */ e.jsx(L, { kind: "list", page: "energy" }) },
    { view: "sync", title: "Devices & sync", sub: "Phone, tablet and desktop layouts; shared or only yours", thumb: /* @__PURE__ */ e.jsx(L, { kind: "devices", page: "security" }) }
  ];
  return /* @__PURE__ */ e.jsx("div", { className: "flex flex-col gap-1", children: o.map((a) => /* @__PURE__ */ e.jsx(bs, { title: a.title, sub: a.sub, thumb: a.thumb, onPress: () => i(a.view) }, a.view)) });
}
function Vs() {
  const s = H((t) => t.setSlot);
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("div", { ref: s, className: "peer flex flex-col gap-6" }),
    /* @__PURE__ */ e.jsx("p", { className: "hidden text-sm text-muted peer-empty:block", children: "This page has nothing to customize yet. Its look follows your Home Assistant entities." })
  ] });
}
function Zs({ view: s, page: t, pageLabel: i }) {
  const o = H((a) => a.go);
  return s === "home" ? /* @__PURE__ */ e.jsx(Gs, { page: t, pageLabel: i }) : s === "here" ? /* @__PURE__ */ e.jsx(Vs, {}) : s === "pages" ? /* @__PURE__ */ e.jsx(
    Fs,
    {
      onOpenPage: (a) => {
        a !== t && es(a), o("here");
      }
    }
  ) : s === "rooms" ? /* @__PURE__ */ e.jsx(Us, {}) : s === "entities" ? /* @__PURE__ */ e.jsx(Rs, {}) : s === "look" ? /* @__PURE__ */ e.jsx(Ls, {}) : s === "sync" ? /* @__PURE__ */ e.jsx(Bs, {}) : s.startsWith("room:") ? /* @__PURE__ */ e.jsx(Ks, { areaId: s.slice(5) }, s) : s.startsWith("entity:") ? /* @__PURE__ */ e.jsx(zs, { entityId: s.slice(7) }, s) : null;
}
function dt({ page: s, pageLabel: t, darkMode: i }) {
  const { open: o, view: a, trail: n, back: m, close: p } = H(), d = qe("(min-width: 768px)"), g = Ys(a, t);
  return /* @__PURE__ */ e.jsx(R.Backdrop, { isOpen: o, onOpenChange: (f) => !f && p(), children: /* @__PURE__ */ e.jsx(R.Content, { placement: d ? "right" : "bottom", children: /* @__PURE__ */ e.jsxs(
    R.Dialog,
    {
      "aria-label": "Customize",
      "data-page": s,
      className: Je("pro @container flex flex-col", d ? "h-dvh w-[min(34rem,100vw)] max-w-none" : "max-h-[92dvh] pb-[max(16px,env(safe-area-inset-bottom))]", i && "dark"),
      children: [
        d ? null : /* @__PURE__ */ e.jsx(R.Handle, {}),
        /* @__PURE__ */ e.jsxs(R.Header, { className: "flex flex-row items-center gap-2 px-4 pt-3", children: [
          n.length ? /* @__PURE__ */ e.jsx(P, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Back", onPress: m, children: /* @__PURE__ */ e.jsx(j, { icon: Qe, size: 18 }) }) : /* @__PURE__ */ e.jsx("span", { className: "pro-soft grid size-8 shrink-0 place-items-center rounded-xl", children: /* @__PURE__ */ e.jsx(j, { icon: Xe, size: 18 }) }),
          /* @__PURE__ */ e.jsx(R.Heading, { className: "min-w-0 flex-1 truncate text-lg font-semibold", children: g }),
          /* @__PURE__ */ e.jsx(P, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Close", onPress: p, children: /* @__PURE__ */ e.jsx(j, { icon: pe, size: 18 }) })
        ] }),
        /* @__PURE__ */ e.jsx(R.Body, { className: "min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-2", children: /* @__PURE__ */ e.jsx(Zs, { view: a, page: s, pageLabel: t }, a) })
      ]
    }
  ) }) });
}
export {
  dt as CustomizeHub
};
