import { d as z, b as Y, c5 as H, r as j, j as e, T as ke, I as V, H as v, cP as Ne, Z as ae, aH as Ie, aE as Ae, ca as Oe, al as Pe, b4 as Te, a7 as Ee, F as ue, c0 as ie, dR as Me, B as P, dS as F, c8 as me, a as Re, cZ as re, U as ze, cB as X, ap as D, dk as K, M, bV as he, cY as He, c$ as _e, dT as pe, cf as De, L as le, K as Le, V as Be, a5 as We, aY as Fe, dU as $e, dV as Ue, a_ as Ke, dW as Ye, aM as Ge, ay as Ve, dX as Ze, dY as R, dg as qe, at as Qe, c as Xe, dZ as Je } from "./cards-D4xllC4t.js";
import { T as es, u as ss, a as Z, s as ts, K as os, b as ns, P as as, D as is, c as rs, S as ls, r as cs, f as ds, e as us } from "./TileEditSheet-Bh6hBYfH.js";
import { E as ms, u as hs, L as ps, R as U, D as xe, a as O, c as fe, C as q, g as xs, d as fs, e as gs, T as ge, f as ye, b as ys, S as L, h as je, H as js } from "./Thumbs-D9An1AlC.js";
import { M as ve } from "./MusicNote01Icon-CLAJ8qEi.js";
import { C as vs } from "./Camera01Icon-D-wyZPmE.js";
import { R as be } from "./Robot01Icon-CoJRM1B3.js";
import { U as bs } from "./UserIcon-EyneDLCH.js";
import { W as ce, L as ws } from "./registry-BToncRoQ.js";
import { C as W } from "./systemKit-lDXgGx98.js";
import { S as Ss } from "./SmartPhone01Icon-CQfWmkLz.js";
import { R as Cs } from "./Router01Icon-C5F0ADDG.js";
import { C as ks } from "./CpuIcon-4_8a6xVT.js";
import { H as Ns } from "./HeartCheckIcon-Bne50AgC.js";
import { R as Is, a as As } from "./RoomEntitiesSheet-DFLbiDni.js";
const Os = [
  ["path", { d: "M2.5 12C2.5 7.77027 2.5 5.6554 3.69797 4.25276C3.86808 4.05358 4.05358 3.86808 4.25276 3.69797C5.6554 2.5 7.77027 2.5 12 2.5C16.2297 2.5 18.3446 2.5 19.7472 3.69797C19.9464 3.86808 20.1319 4.05358 20.302 4.25276C21.5 5.6554 21.5 7.77027 21.5 12C21.5 16.2297 21.5 18.3446 20.302 19.7472C20.1319 19.9464 19.9464 20.1319 19.7472 20.302C18.3446 21.5 16.2297 21.5 12 21.5C7.77027 21.5 5.6554 21.5 4.25276 20.302C4.05358 20.1319 3.86808 19.9464 3.69797 19.7472C2.5 18.3446 2.5 16.2297 2.5 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "12", cy: "12", r: "6", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9.875 12H9.75M14.375 12.0014H14.25M10 12C10 12.1381 9.88807 12.25 9.75 12.25C9.61193 12.25 9.5 12.1381 9.5 12C9.5 11.8619 9.61193 11.75 9.75 11.75C9.88807 11.75 10 11.8619 10 12ZM14.5 12.0014C14.5 12.1395 14.3881 12.2514 14.25 12.2514C14.1119 12.2514 14 12.1395 14 12.0014C14 11.8634 14.1119 11.7514 14.25 11.7514C14.3881 11.7514 14.5 11.8634 14.5 12.0014Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], J = [
  { id: "light", label: "Lights", icon: Ie },
  { id: "switch", label: "Switches", icon: Os },
  { id: "climate", label: "Climate", icon: Ae },
  { id: "cover", label: "Covers", icon: Oe },
  { id: "fan", label: "Fans", icon: Pe },
  { id: "lock", label: "Locks", icon: Te },
  { id: "media_player", label: "Media", icon: ve },
  { id: "camera", label: "Cameras", icon: vs },
  { id: "vacuum", label: "Vacuums", icon: be },
  { id: "sensor", label: "Sensors", icon: Ee },
  { id: "binary_sensor", label: "Binary sensors", icon: ue },
  { id: "person", label: "People", icon: bs },
  { id: "scene", label: "Scenes", icon: ie },
  { id: "script", label: "Scripts", icon: ie },
  { id: "input_boolean", label: "Helpers", icon: Me }
], Ps = Object.fromEntries(J.map((s) => [s.id, s.icon])), Ts = new Set(J.map((s) => s.id)), Q = 80, Es = (s) => Ts.has(s.domain) && !s.disabled_by && !s.entity_category && !s.isDiagnostic;
function Ms() {
  var C;
  const s = z((l) => l.resolvedEntities), { config: t, updateConfig: i, flushPendingSave: o } = Y(), a = H((l) => l.go), [n, p] = j.useState(""), [f, d] = j.useState("all"), [y, g] = j.useState("all"), h = new Set(((C = t.entities) == null ? void 0 : C.hiddenEntityIds) ?? []), m = j.useMemo(() => Object.values(s).filter(Es).sort((l, w) => l.name.localeCompare(w.name)), [s]), u = n.trim().toLowerCase(), r = m.filter(
    (l) => {
      var w;
      return (f === "all" || l.domain === f) && (y === "all" || h.has(l.entity_id)) && (!u || l.name.toLowerCase().includes(u) || l.entity_id.includes(u) || (((w = l.area) == null ? void 0 : w.name) ?? "").toLowerCase().includes(u));
    }
  ), b = (l, w) => {
    var I, S;
    Promise.resolve(i((A) => {
      var T;
      const _ = new Set(((T = A.entities) == null ? void 0 : T.hiddenEntityIds) ?? []);
      return w ? _.delete(l) : _.add(l), { ...A, entities: { ...A.entities, hiddenEntityIds: [..._] } };
    })).then(() => o()), (S = (I = z.getState()).setEntityHidden) == null || S.call(I, l, !w);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "The eye hides an entity from every page and card in HAD; Home Assistant keeps it. Tap a row to rename it or change how its tile behaves." }),
    /* @__PURE__ */ e.jsx(ke, { "aria-label": "Search entities", value: n, onChange: p, children: /* @__PURE__ */ e.jsxs(V, { fullWidth: !0, variant: "secondary", children: [
      /* @__PURE__ */ e.jsx(V.Prefix, { children: /* @__PURE__ */ e.jsx(v, { icon: Ne, size: 16 }) }),
      /* @__PURE__ */ e.jsx(V.Input, { placeholder: "Search by name, room or id" })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ e.jsx(ae, { label: "Kind", value: f, onChange: d, options: [{ id: "all", label: "All kinds" }, ...J.filter((l) => m.some((w) => w.domain === l.id)).map((l) => ({ id: l.id, label: l.label }))] }),
      /* @__PURE__ */ e.jsx(ae, { label: "Show", value: y, onChange: g, options: [{ id: "all", label: "Everything" }, { id: "hidden", label: `Hidden (${h.size})` }] })
    ] }),
    /* @__PURE__ */ e.jsx("ul", { className: "flex flex-col", children: r.slice(0, Q).map((l) => {
      var I;
      const w = !h.has(l.entity_id);
      return /* @__PURE__ */ e.jsxs("li", { className: "flex min-h-12 items-center gap-1", children: [
        /* @__PURE__ */ e.jsxs(P, { variant: "ghost", onPress: () => a(`entity:${l.entity_id}`), className: "flex h-auto min-w-0 flex-1 items-center justify-start gap-3 rounded-xl px-2 py-1.5 text-left", children: [
          /* @__PURE__ */ e.jsx("span", { className: "pro-soft grid size-9 shrink-0 place-items-center rounded-xl", "data-page": "rooms", children: /* @__PURE__ */ e.jsx(v, { icon: Ps[l.domain] ?? F, size: 17 }) }),
          /* @__PURE__ */ e.jsxs("span", { className: w ? "flex min-w-0 flex-col" : "flex min-w-0 flex-col opacity-45", children: [
            /* @__PURE__ */ e.jsx("span", { className: "truncate text-sm font-medium", children: l.name }),
            /* @__PURE__ */ e.jsx("span", { className: "truncate text-xs font-normal text-muted", children: w ? ((I = l.area) == null ? void 0 : I.name) ?? l.entity_id : "Hidden" })
          ] })
        ] }),
        /* @__PURE__ */ e.jsx(ms, { label: l.name, shown: w, onChange: (S) => b(l.entity_id, S) })
      ] }, l.entity_id);
    }) }),
    r.length > Q ? /* @__PURE__ */ e.jsxs("p", { className: "text-xs text-muted", children: [
      "Showing ",
      Q,
      " of ",
      r.length,
      ". Search to narrow it down."
    ] }) : r.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: "Nothing matches." }) : null
  ] });
}
function Rs({ entityId: s }) {
  return /* @__PURE__ */ e.jsx(me.Provider, { value: !0, children: /* @__PURE__ */ e.jsx(es, { entityId: s, isOpen: !0, onOpenChange: () => {
  } }) });
}
function de({ label: s, value: t, onChange: i }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ e.jsx("span", { className: "text-[12px] font-medium text-muted", children: s }),
    /* @__PURE__ */ e.jsx(X, { "aria-label": s, size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([t]), onSelectionChange: (o) => {
      const a = [...o][0];
      a && i(a);
    }, children: xe.map((o) => /* @__PURE__ */ e.jsxs(D, { id: o, className: "gap-1.5", children: [
      /* @__PURE__ */ e.jsx(v, { icon: fe[o], size: 14 }),
      O[o]
    ] }, o)) })
  ] });
}
function zs({ sharing: s = !0 } = {}) {
  const { config: t } = Y(), {
    scope: i,
    effectivePrefs: o,
    setAdminTarget: a,
    saveScopedPrefs: n
  } = Re(), { device: p, detected: f, pinned: d, setPinned: y } = hs(), [g, h] = j.useState("desktop"), [m, u] = j.useState("phone"), [r, b] = j.useState("both"), [C, l] = j.useState(null), [w, I] = j.useState(!1), [S, A] = j.useState(null), [_, T] = j.useState(null), [$, se] = j.useState(!1), te = j.useMemo(() => {
    if (o.overviewMode === "auto" || o.overviewMode === "custom")
      return o.overviewMode;
    const c = o.proOverviewLayout;
    return c && typeof c == "object" ? "custom" : "auto";
  }, [o]), oe = j.useMemo(() => o.roomsMode === "auto" || o.roomsMode === "custom" ? o.roomsMode : Object.keys(re(o)).length > 0 ? "custom" : "auto", [o]), G = j.useMemo(() => {
    const c = o.roomModes ?? {}, x = o.proAreaLayouts, k = /* @__PURE__ */ new Set([
      ...Object.keys(c),
      ...x && typeof x == "object" ? Object.keys(x).filter((N) => N !== "version") : []
    ]);
    let E = 0;
    for (const N of k)
      if (c[N] !== "auto") {
        if (c[N] === "custom") {
          E++;
          continue;
        }
        x && typeof x == "object" && x[N] && E++;
      }
    return E;
  }, [o]), we = async () => {
    var c;
    if (g !== m) {
      I(!0), l(null);
      try {
        const x = {};
        if (r === "overview" || r === "both") {
          const k = {
            ...t,
            preferences: o
          }, E = xs(k, ce, g, ws), N = fs(E, ce, m);
          x.overviewMode = "custom", x.proOverviewLayout = (c = gs(m, N).preferences) == null ? void 0 : c.proOverviewLayout;
        }
        if (r === "rooms" || r === "both") {
          const k = He(o, g);
          x.roomsMode = "custom", x.proRooms = _e(m, k);
        }
        await n(x, !0), l(`Copied ${r === "both" ? "Overview & Rooms" : r} layout from ${O[g]} to ${O[m]}.`);
      } finally {
        I(!1);
      }
    }
  }, Se = async () => {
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
          const c = Object.keys(re(o)), x = Object.fromEntries(c.map((k) => [k, null]));
          await n(
            {
              roomsMode: "auto",
              ...Object.keys(x).length > 0 ? { proRooms: x } : {},
              areaOrder: [],
              floorOrder: [],
              hiddenAreas: [],
              hiddenFloors: []
            },
            !0
          ), T("Rooms page reset to Auto defaults.");
        } else {
          const c = Object.keys(o.roomModes ?? {}), x = o.proAreaLayouts, k = x && typeof x == "object" ? Object.keys(x).filter((B) => B !== "version") : [], E = /* @__PURE__ */ new Set([...c, ...k]), N = Object.fromEntries([...E].map((B) => [B, "auto"])), ne = Object.fromEntries(k.map((B) => [B, null]));
          await n(
            {
              ...Object.keys(N).length > 0 ? { roomModes: N } : {},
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
  }, Ce = [
    { id: "overview", icon: F, label: "Overview", state: te === "auto" ? "Auto" : "Custom", off: te === "auto", action: "Reset" },
    { id: "rooms", icon: K, label: "Rooms page", state: oe === "auto" ? "Auto" : "Custom", off: oe === "auto", action: "Reset" },
    { id: "all_rooms", icon: K, label: "Each room", state: G === 0 ? "All Auto" : `${G} custom`, off: G === 0, action: "Reset all" }
  ];
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3", children: [
    s ? /* @__PURE__ */ e.jsxs(W, { title: "Sharing", icon: ze, children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: i.isAdmin ? i.shareEnabled ? "Others follow the shared layout unless they make their own copy." : "Sharing is off: everyone has their own layout, starting in Auto." : i.activeTarget === "personal" ? "You use your own layout. You can go back to the shared one at any time." : i.shareEnabled ? "You follow the shared home layout. Make your own copy to change it for you only." : "Your admin turned sharing off, so your changes go to your own layout." }),
      /* @__PURE__ */ e.jsx("div", { className: "pro-soft rounded-2xl px-3.5 py-2.5 has-[>div:empty]:hidden", children: /* @__PURE__ */ e.jsx(ps, { scope: i, onAdminTargetChange: a, onToggleShare: (c) => {
      }, onForkToPersonal: () => {
      }, onRevertToShared: () => {
      } }) })
    ] }) : null,
    /* @__PURE__ */ e.jsxs(W, { title: "This screen", icon: Ss, aside: /* @__PURE__ */ e.jsxs("span", { className: "text-[12px] text-muted", children: [
      "Now ",
      O[p],
      " · detected ",
      O[f]
    ] }), children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "Pin this browser (a wall tablet, say) to one layout, whatever its size." }),
      /* @__PURE__ */ e.jsxs(X, { "aria-label": "Layout for this screen", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([d ?? "auto"]), onSelectionChange: (c) => {
        const x = String([...c][0] ?? "auto");
        y(x === "auto" ? null : x);
      }, children: [
        /* @__PURE__ */ e.jsxs(D, { id: "auto", className: "gap-1.5", children: [
          /* @__PURE__ */ e.jsx(v, { icon: U, size: 14 }),
          "Auto"
        ] }),
        xe.map((c) => /* @__PURE__ */ e.jsxs(D, { id: c, className: "gap-1.5", children: [
          /* @__PURE__ */ e.jsx(v, { icon: fe[c], size: 14 }),
          O[c]
        ] }, c))
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(W, { title: "Copy a layout", icon: q, children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "Start a device from a layout you already arranged on another." }),
      /* @__PURE__ */ e.jsxs("div", { className: "grid grid-cols-1 gap-3 @[700px]:grid-cols-3", children: [
        /* @__PURE__ */ e.jsx(de, { label: "From", value: g, onChange: h }),
        /* @__PURE__ */ e.jsx(de, { label: "To", value: m, onChange: u }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ e.jsx("span", { className: "text-[12px] font-medium text-muted", children: "Pages" }),
          /* @__PURE__ */ e.jsxs(X, { "aria-label": "Pages to copy", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([r]), onSelectionChange: (c) => {
            const x = [...c][0];
            x && b(x);
          }, children: [
            /* @__PURE__ */ e.jsxs(D, { id: "both", className: "gap-1.5", children: [
              /* @__PURE__ */ e.jsx(v, { icon: q, size: 14 }),
              "Both"
            ] }),
            /* @__PURE__ */ e.jsxs(D, { id: "overview", className: "gap-1.5", children: [
              /* @__PURE__ */ e.jsx(v, { icon: F, size: 14 }),
              "Overview"
            ] }),
            /* @__PURE__ */ e.jsxs(D, { id: "rooms", className: "gap-1.5", children: [
              /* @__PURE__ */ e.jsx(v, { icon: K, size: 14 }),
              "Rooms"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ e.jsxs(P, { size: "sm", variant: "primary", isDisabled: g === m || w, onPress: () => void we(), children: [
          /* @__PURE__ */ e.jsx(v, { icon: q, size: 14 }),
          w ? "Copying…" : `Copy ${O[g]} to ${O[m]}`
        ] }),
        g === m ? /* @__PURE__ */ e.jsx("span", { className: "text-[12px] text-muted", children: "Pick two different devices." }) : null,
        C ? /* @__PURE__ */ e.jsx("span", { className: "text-[12px] text-[var(--success)]", children: C }) : null
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(W, { title: "Back to Auto", icon: U, children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "Auto pages fill themselves from Home Assistant, so new rooms and devices show up on their own." }),
      /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-1 gap-2 @[700px]:grid-cols-3", children: Ce.map((c) => /* @__PURE__ */ e.jsxs("div", { className: "pro-soft flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5", children: [
        /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 items-center gap-2.5", children: [
          /* @__PURE__ */ e.jsx(v, { icon: c.icon, size: 16, className: "shrink-0 opacity-70" }),
          /* @__PURE__ */ e.jsxs("span", { className: "min-w-0", children: [
            /* @__PURE__ */ e.jsx("span", { className: "block truncate text-[14px] font-semibold", children: c.label }),
            /* @__PURE__ */ e.jsx("span", { className: "block text-[12px] text-muted", children: c.state })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs(P, { size: "sm", variant: "secondary", isDisabled: c.off, onPress: () => A(c.id), children: [
          /* @__PURE__ */ e.jsx(v, { icon: U, size: 14 }),
          c.action
        ] })
      ] }, c.id)) }),
      _ ? /* @__PURE__ */ e.jsx("p", { className: "text-[12px] text-[var(--success)]", children: _ }) : null
    ] }),
    /* @__PURE__ */ e.jsx(M.Backdrop, { isOpen: !!S, onOpenChange: (c) => !c && !$ && A(null), children: /* @__PURE__ */ e.jsx(M.Container, { size: "sm", children: /* @__PURE__ */ e.jsxs(M.Dialog, { "aria-label": "Confirm reset to Auto", className: "pro", "data-page": "settings", children: [
      /* @__PURE__ */ e.jsx(M.CloseTrigger, {}),
      /* @__PURE__ */ e.jsx(M.Header, { children: /* @__PURE__ */ e.jsx(M.Heading, { children: "Back to Auto?" }) }),
      /* @__PURE__ */ e.jsxs(M.Body, { className: "flex flex-col gap-4 pb-4", children: [
        /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: S === "overview" ? "Overview goes back to Auto on Phone, Tablet and Desktop, for this layout. Your arrangement is lost." : S === "rooms" ? "The Rooms page loses its order, hidden rooms and floors, and tile sizes." : "Every customised room goes back to Auto." }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ e.jsxs(P, { size: "sm", variant: "ghost", isDisabled: $, onPress: () => A(null), children: [
            /* @__PURE__ */ e.jsx(v, { icon: he, size: 14 }),
            "Cancel"
          ] }),
          /* @__PURE__ */ e.jsxs(P, { size: "sm", variant: "danger", isDisabled: $, onPress: () => void Se(), children: [
            /* @__PURE__ */ e.jsx(v, { icon: U, size: 14 }),
            $ ? "Resetting…" : "Reset to Auto"
          ] })
        ] })
      ] })
    ] }) }) })
  ] });
}
const Hs = {
  rooms: K,
  energy: ue,
  security: Fe,
  media: ve,
  mobility: We,
  health: Ns,
  vacuums: be,
  system: ks,
  network: Cs
};
function _s() {
  var m;
  const { hass: s } = pe(), t = location.pathname.split("/")[1], i = t === "lovelace" ? null : t, [o, a] = j.useState(null);
  j.useEffect(() => {
    s.callWS({ type: "lovelace/config", url_path: i }).then(a, () => a(null));
  }, [s, i]);
  const n = o == null ? void 0 : o.strategy, p = (n == null ? void 0 : n.type) === "custom:at-home", f = !!((m = s.user) != null && m.is_admin), d = p && f, y = new Set(le(n == null ? void 0 : n.hide_views)), g = [
    { id: "home", label: "Overview", icon: F },
    ...Le(Be, (u) => u.value, le(n == null ? void 0 : n.view_order)).map((u) => ({ id: u.value, label: u.label, icon: Hs[u.value] ?? F }))
  ], h = (u) => {
    if (!d || !o || !n) return;
    const r = { ...o, strategy: { ...n, ...u } };
    for (const [b, C] of Object.entries(r.strategy)) C === void 0 && delete r.strategy[b];
    a(r), s.callWS({ type: "lovelace/config/save", url_path: i, config: r }).catch(() => a(o));
  };
  return {
    groups: [{ label: "Pages", items: g }],
    hidden: y,
    locked: d ? /* @__PURE__ */ new Set(["home"]) : new Set(g.map((u) => u.id)),
    setShown: (u, r) => {
      const b = new Set(y);
      r ? b.delete(u) : b.add(u), h({ hide_views: b.size ? [...b] : void 0 });
    },
    setOrder: (u) => h({ view_order: u.filter((r) => r !== "home") }),
    note: d ? "Pages are the same for everyone on this dashboard. A page shows only when your home has what it needs. Tap the eye to hide one; drag to reorder." : p ? "Only a Home Assistant administrator can choose this dashboard’s pages." : "This dashboard was made by hand in Home Assistant, so its pages are set in Home Assistant’s own editor."
  };
}
function Ds() {
  return null;
}
function Ls() {
  const { hass: s } = pe(), t = (() => {
    var i;
    try {
      return localStorage.getItem("ahc.pro.preferences." + (((i = s.user) == null ? void 0 : i.id) ?? "local") + ".unsynced") === "1";
    } catch {
      return !1;
    }
  })();
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ e.jsxs(W, { title: "Saved with your Home Assistant user", icon: De, children: [
      /* @__PURE__ */ e.jsxs("p", { className: "text-[13px] text-muted", children: [
        "What you change here is saved to your Home Assistant user, so it follows you to every phone, tablet and computer you sign in on. Other people keep their own.",
        t ? " Home Assistant hasn’t taken the last change yet; it is kept on this device and sent again with the next one." : ""
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "Each page keeps one arrangement per kind of screen: phone, tablet and desktop. A screen picks its kind by its width unless you pin it below." })
    ] }),
    /* @__PURE__ */ e.jsx(zs, { sharing: !1 })
  ] });
}
function Bs({ item: s, shown: t, locked: i, onToggle: o, onOpen: a }) {
  const { setNodeRef: n, attributes: p, listeners: f, transform: d, transition: y, isDragging: g } = us({ id: s.id, disabled: i }), h = { transform: d ? `translate3d(${d.x}px, ${d.y}px, 0)` : void 0, transition: y, zIndex: g ? 2 : void 0 };
  return /* @__PURE__ */ e.jsx("div", { ref: n, style: h, children: /* @__PURE__ */ e.jsx(
    ye,
    {
      title: s.label,
      sub: s.id === "overview" || s.id === "home" ? "Always first" : void 0,
      thumb: /* @__PURE__ */ e.jsx(L, { kind: je[s.id] ?? "grid", page: s.id }),
      shown: t,
      onToggle: i ? void 0 : o,
      onPress: a,
      corner: i ? null : /* @__PURE__ */ e.jsx("span", { ...p, ...f, "aria-label": `Move ${s.label}`, className: "grid size-8 cursor-grab touch-none place-items-center rounded-full bg-[var(--surface)]/90 text-muted shadow-sm", children: /* @__PURE__ */ e.jsx(v, { icon: ys, size: 16 }) })
    }
  ) });
}
function Ws({ onOpenPage: s }) {
  const t = _s(), i = ss(
    Z(as, { activationConstraint: { distance: 6 } }),
    Z(ns, { activationConstraint: { delay: 200, tolerance: 8 } }),
    Z(os, { coordinateGetter: ts })
  ), o = ({ active: a, over: n }) => {
    !n || a.id === n.id || t.locked.has(String(n.id)) || t.setOrder(
      t.groups.flatMap((p) => {
        const f = p.items.map((g) => g.id), d = f.indexOf(String(a.id)), y = f.indexOf(String(n.id));
        return d >= 0 && y >= 0 ? ds(f, d, y) : f;
      })
    );
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: t.note ?? "Tap the eye to take a page out of the menu; nothing on it is deleted. Drag the handle to reorder. Tap a page for its own options." }),
    /* @__PURE__ */ e.jsx(is, { sensors: i, collisionDetection: rs, onDragEnd: o, children: t.groups.map((a) => /* @__PURE__ */ e.jsxs("section", { "aria-label": a.label, className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ e.jsx("h3", { className: "px-1 text-xs font-semibold text-muted", children: a.label }),
      /* @__PURE__ */ e.jsx(ls, { items: a.items.map((n) => n.id), strategy: cs, children: /* @__PURE__ */ e.jsx("div", { className: ge, children: a.items.map((n) => /* @__PURE__ */ e.jsx(
        Bs,
        {
          item: n,
          shown: !t.hidden.has(n.id),
          locked: t.locked.has(n.id),
          onToggle: (p) => t.setShown(n.id, p),
          onOpen: s ? () => s(n.id) : void 0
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
    icon: Ge({ icon: (t == null ? void 0 : t.customIcon) || (t == null ? void 0 : t.icon) || s.icon || "", name: s.name })
  };
}
function Fs({ area: s, o: t }) {
  const i = ee(s, t), o = Ve(i.picture);
  return /* @__PURE__ */ e.jsx("span", { className: "pro relative grid aspect-[3/2] w-full place-items-center overflow-hidden rounded-xl", "data-page": "rooms", style: { background: i.color ? `color-mix(in oklab, ${i.color} 22%, transparent)` : "var(--pro-accent-soft)" }, "aria-hidden": !0, children: o ? /* @__PURE__ */ e.jsx("img", { src: o, alt: "", loading: "lazy", decoding: "async", className: "absolute inset-0 size-full object-cover" }) : /* @__PURE__ */ e.jsx(v, { icon: i.icon, size: 26, style: { color: i.color ?? "var(--pro-accent-soft-fg)" } }) });
}
function $s() {
  var y, g;
  const s = z((h) => h.resolvedAreas), { config: t, updateConfig: i, flushPendingSave: o } = Y(), a = H((h) => h.go), n = ((y = t.rooms) == null ? void 0 : y.areaOverrides) ?? {}, p = new Set(((g = t.rooms) == null ? void 0 : g.hiddenAreas) ?? []), f = j.useMemo(() => {
    var m, u;
    const h = /* @__PURE__ */ new Map();
    for (const r of s) {
      const b = ((m = r.floor) == null ? void 0 : m.floor_id) ?? "", C = h.get(b) ?? { name: ((u = r.floor) == null ? void 0 : u.name) ?? "Other rooms", level: r.floor ? r.floor.level ?? 0 : Number.MAX_SAFE_INTEGER, areas: [] };
      C.areas.push(r), h.set(b, C);
    }
    return [...h.values()].sort((r, b) => r.level - b.level);
  }, [s]), d = (h, m) => void Promise.resolve(i((u) => {
    var b;
    const r = new Set(((b = u.rooms) == null ? void 0 : b.hiddenAreas) ?? []);
    return m ? r.delete(h) : r.add(h), { ...u, rooms: { ...u.rooms, hiddenAreas: [...r] } };
  })).then(() => o());
  return s.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: "No rooms yet. Areas you create in Home Assistant show up here." }) : /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ e.jsx("p", { className: "text-[13px] text-muted", children: "The eye takes a room off the Rooms page; its page still opens from links. Tap a room for its name, picture, readings and entities." }),
    f.map((h) => /* @__PURE__ */ e.jsxs("section", { "aria-label": h.name, className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ e.jsx("h3", { className: "px-1 text-xs font-semibold text-muted", children: h.name }),
      /* @__PURE__ */ e.jsx("div", { className: ge, children: h.areas.map((m) => /* @__PURE__ */ e.jsx(
        ye,
        {
          title: ee(m, n[m.area_id]).name,
          thumb: /* @__PURE__ */ e.jsx(Fs, { area: m, o: n[m.area_id] }),
          shown: !p.has(m.area_id),
          onToggle: (u) => d(m.area_id, u),
          onPress: () => a(`room:${m.area_id}`)
        },
        m.area_id
      )) })
    ] }, h.name))
  ] });
}
function Us({ areaId: s }) {
  var p, f;
  const t = z((d) => d.resolvedAreas.find((y) => y.area_id === s) ?? null), i = z((d) => d.serverUrl), { config: o } = Y(), a = H((d) => d.close), n = j.useMemo(() => new Set(t ? $e(t, { picture: (d) => Ue(d, i) || null }).map((d) => d.entityId) : []), [t, i]);
  return t ? /* @__PURE__ */ e.jsx(me.Provider, { value: !0, children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ e.jsxs(
      P,
      {
        variant: "secondary",
        onPress: () => {
          a(), Ye(s);
        },
        className: "gap-1.5 self-start rounded-full",
        children: [
          "Open the room to arrange its tiles",
          /* @__PURE__ */ e.jsx(v, { icon: Ke, size: 16 })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(Is, { areaId: s, isOpen: !0, onOpenChange: () => {
    } }),
    /* @__PURE__ */ e.jsx(As, { areaId: s, areaName: ee(t, (f = (p = o.rooms) == null ? void 0 : p.areaOverrides) == null ? void 0 : f[s]).name, isOpen: !0, onOpenChange: () => {
    }, autoTileEntityIds: n })
  ] }) }) : /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: "This room is gone from Home Assistant." });
}
function Ks(s, t) {
  const i = s.includes(":") ? s.slice(s.indexOf(":") + 1) : "", o = z((n) => {
    var p;
    return s.startsWith("room:") ? (p = n.resolvedAreas.find((f) => f.area_id === i)) == null ? void 0 : p.name : void 0;
  }), a = z((n) => {
    var p;
    return s.startsWith("entity:") ? (p = n.resolvedEntities[i]) == null ? void 0 : p.name : void 0;
  });
  return s.startsWith("room:") ? o ?? "Room" : s.startsWith("entity:") ? a ?? i : { home: "Customize", here: t, pages: "Pages", rooms: "Rooms", entities: "Entities", look: "Look", sync: "Devices & sync" }[s] ?? "Customize";
}
function Ys({ page: s, pageLabel: t }) {
  const i = H((a) => a.go), o = [
    { view: "here", title: `This page: ${t}`, sub: "Its sections, cards and settings; arrange it on screen", thumb: /* @__PURE__ */ e.jsx(L, { kind: je[s] ?? "grid", page: s }) },
    { view: "pages", title: "Pages", sub: "Which pages are in the menu, and their order", thumb: /* @__PURE__ */ e.jsx(L, { kind: "puzzle", page: "overview" }) },
    { view: "rooms", title: "Rooms", sub: "Show or hide rooms; names, pictures, readings and entities", thumb: /* @__PURE__ */ e.jsx(L, { kind: "rooms", page: "rooms" }) },
    { view: "entities", title: "Entities", sub: "Hide an entity everywhere, rename it, change its tile", thumb: /* @__PURE__ */ e.jsx(L, { kind: "list", page: "energy" }) },
    { view: "sync", title: "Devices & sync", sub: "Phone, tablet and desktop layouts; shared or only yours", thumb: /* @__PURE__ */ e.jsx(L, { kind: "devices", page: "security" }) }
  ];
  return /* @__PURE__ */ e.jsx("div", { className: "flex flex-col gap-1", children: o.map((a) => /* @__PURE__ */ e.jsx(js, { title: a.title, sub: a.sub, thumb: a.thumb, onPress: () => i(a.view) }, a.view)) });
}
function Gs() {
  const s = H((t) => t.setSlot);
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("div", { ref: s, className: "peer flex flex-col gap-6" }),
    /* @__PURE__ */ e.jsx("p", { className: "hidden text-sm text-muted peer-empty:block", children: "This page has nothing to customize yet. Its look follows your Home Assistant entities." })
  ] });
}
function Vs({ view: s, page: t, pageLabel: i }) {
  const o = H((a) => a.go);
  return s === "home" ? /* @__PURE__ */ e.jsx(Ys, { page: t, pageLabel: i }) : s === "here" ? /* @__PURE__ */ e.jsx(Gs, {}) : s === "pages" ? /* @__PURE__ */ e.jsx(
    Ws,
    {
      onOpenPage: (a) => {
        a !== t && Je(a), o("here");
      }
    }
  ) : s === "rooms" ? /* @__PURE__ */ e.jsx($s, {}) : s === "entities" ? /* @__PURE__ */ e.jsx(Ms, {}) : s === "look" ? /* @__PURE__ */ e.jsx(Ds, {}) : s === "sync" ? /* @__PURE__ */ e.jsx(Ls, {}) : s.startsWith("room:") ? /* @__PURE__ */ e.jsx(Us, { areaId: s.slice(5) }, s) : s.startsWith("entity:") ? /* @__PURE__ */ e.jsx(Rs, { entityId: s.slice(7) }, s) : null;
}
function ct({ page: s, pageLabel: t, darkMode: i }) {
  const { open: o, view: a, trail: n, back: p, close: f } = H(), d = Ze("(min-width: 768px)"), y = Ks(a, t);
  return /* @__PURE__ */ e.jsx(R.Backdrop, { isOpen: o, onOpenChange: (g) => !g && f(), children: /* @__PURE__ */ e.jsx(R.Content, { placement: d ? "right" : "bottom", children: /* @__PURE__ */ e.jsxs(
    R.Dialog,
    {
      "aria-label": "Customize",
      "data-page": s,
      className: Xe("pro @container flex flex-col", d ? "h-dvh w-[min(34rem,100vw)] max-w-none" : "max-h-[92dvh] pb-[max(16px,env(safe-area-inset-bottom))]", i && "dark"),
      children: [
        d ? null : /* @__PURE__ */ e.jsx(R.Handle, {}),
        /* @__PURE__ */ e.jsxs(R.Header, { className: "flex flex-row items-center gap-2 px-4 pt-3", children: [
          n.length ? /* @__PURE__ */ e.jsx(P, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Back", onPress: p, children: /* @__PURE__ */ e.jsx(v, { icon: qe, size: 18 }) }) : /* @__PURE__ */ e.jsx("span", { className: "pro-soft grid size-8 shrink-0 place-items-center rounded-xl", children: /* @__PURE__ */ e.jsx(v, { icon: Qe, size: 18 }) }),
          /* @__PURE__ */ e.jsx(R.Heading, { className: "min-w-0 flex-1 truncate text-lg font-semibold", children: y }),
          /* @__PURE__ */ e.jsx(P, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Close", onPress: f, children: /* @__PURE__ */ e.jsx(v, { icon: he, size: 18 }) })
        ] }),
        /* @__PURE__ */ e.jsx(R.Body, { className: "min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-2", children: /* @__PURE__ */ e.jsx(Vs, { view: a, page: s, pageLabel: t }, a) })
      ]
    }
  ) }) });
}
export {
  ct as CustomizeHub
};
