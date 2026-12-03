import { e as je, d as Me, r as i, cn as es, co as ss, aJ as os, cp as ns, cq as Re, cr as ts, cs as as, j as e, ct as rs, N as le, cu as ls, l as T, cv as is, F as Le, cw as $e, aT as He, aB as Se, a as k, an as _e, cx as Ne, c as Q, cy as ie, cz as cs, cA as ds, cB as Ce, cC as ms, cD as We, g as ge, cE as ve, cF as ye, cG as we, cH as us, cI as hs, cJ as fs, cK as P, cL as me, cM as xs, cN as ps, aU as gs, cO as ze, cP as vs, cQ as bs, aq as js, cR as ke, cS as De } from "./cards-DTdrTi1P.js";
import { a as Ss, p as ys, c as ws, b as Os, r as Fs, d as Is, e as As, f as Rs, g as ue, h as Ns, M as Cs, L as G, u as zs, P as ks } from "./useProEditChrome-BLzOVZ6e.js";
import { u as Ds } from "./pageHeaderContext-4rNTGfH1.js";
import { S as Es, R as Ps, a as Ts } from "./RoomPage-BNoqC3oU.js";
import { S as Ue } from "./SlidersHorizontalIcon-R0UddzW8.js";
import { S as re } from "./index-C3IMrgrY.js";
import { a as Bs, b as he, s as Ms, K as Ls, c as $s, P as Hs, D as _s, d as Ws, e as Us, f as Vs, h as Js } from "./TileEditSheet-BVfIsbNb.js";
const Ys = [
  ["path", { d: "M20 21.0001C19.713 17.269 16.7289 14.3151 12.995 14.0662L12 13.9999C11.6446 14.0096 11.3134 14.0225 11.0008 14.0378C7.3 14.2192 4.28417 17.3057 4 21.0001", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "12", cy: "6.99988", r: "4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
];
function Ks(s) {
  return s ? `/rooms/${encodeURIComponent(s)}` : "/rooms";
}
function Gs(s, o, c) {
  const u = [...s];
  return [u[o], u[c]] = [u[c], u[o]], u;
}
function Ee(s, o) {
  return s.includes(o) ? s.filter((c) => c !== o) : [...s, o];
}
function $(s, o) {
  return s.length === o.length && s.every((c, u) => c === o[u]);
}
function qs(s) {
  var Oe, Fe, Ie, Ae;
  const { config: o, updateConfig: c, flushPendingSave: u } = je(), { scope: r, effectivePrefs: h, effectiveFavorites: n, saveScopedPrefs: p } = Me(), v = Ss((t) => t.setEditingPage), [m, g] = i.useState(s), [a, b] = i.useState(null), [x, j] = i.useState(null), O = a !== null;
  i.useEffect(() => {
    v(O ? "rooms" : null);
  }, [O, v]), i.useEffect(() => () => v(null), [v]), i.useEffect(() => {
    O || g(s);
  }, [O, s]), i.useEffect(() => {
    if (!O) return;
    const t = (d) => {
      d.key === "Escape" && !d.defaultPrevented && !document.querySelector('[role="dialog"]') && (b(null), j(null));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [O]);
  const y = i.useCallback(
    (t) => es(h, t),
    [h]
  ), B = i.useMemo(() => {
    const t = h.roomsMode;
    if (t === "auto" || t === "custom") return t;
    const d = ss(h);
    return Object.keys(d).length > 0 ? "custom" : "auto";
  }, [h]), I = i.useCallback(
    (t) => {
      var d, S, R, A;
      return {
        prefsByDevice: { [t]: y(t) },
        floorOrder: [...((d = o.rooms) == null ? void 0 : d.floorOrder) ?? []],
        hiddenFloors: [...((S = o.rooms) == null ? void 0 : S.hiddenFloors) ?? []],
        areaOrder: [...((R = o.rooms) == null ? void 0 : R.areaOrder) ?? []],
        hiddenAreas: [...((A = o.rooms) == null ? void 0 : A.hiddenAreas) ?? []],
        favoriteAreas: [...n]
      };
    },
    [(Oe = o.rooms) == null ? void 0 : Oe.areaOrder, (Fe = o.rooms) == null ? void 0 : Fe.floorOrder, (Ie = o.rooms) == null ? void 0 : Ie.hiddenAreas, (Ae = o.rooms) == null ? void 0 : Ae.hiddenFloors, n, y]
  ), N = O ? m : s, D = i.useMemo(() => a ? a.present.prefsByDevice[m] ?? y(m) : y(N), [a, m, N, y]), C = i.useMemo(() => {
    if (!a || !x) return !1;
    const t = a.present;
    return !$(t.floorOrder, x.floorOrder) || !$(t.hiddenFloors, x.hiddenFloors) || !$(t.areaOrder, x.areaOrder) || !$(t.hiddenAreas, x.hiddenAreas) || !$(t.favoriteAreas, x.favoriteAreas) ? !0 : Object.entries(t.prefsByDevice).some(([d, S]) => S ? JSON.stringify(S) !== JSON.stringify(y(d)) : !1);
  }, [a, x, y]), F = i.useCallback((t) => {
    b((d) => d && ys(d, t(d.present)));
  }, []), Z = i.useCallback(() => {
    const t = I(s);
    g(s), j(structuredClone(t)), b(ws(t));
  }, [I, s]), ee = i.useCallback(() => {
    b(null), j(null);
  }, []), U = i.useCallback(() => {
    b((t) => t && Os(t));
  }, []), W = i.useCallback(() => {
    b((t) => t && Fs(t));
  }, []), V = i.useCallback(
    (t) => {
      g(t), b((d) => {
        if (!d || d.present.prefsByDevice[t]) return d;
        const S = y(t);
        return {
          ...d,
          present: {
            ...d.present,
            prefsByDevice: { ...d.present.prefsByDevice, [t]: S }
          }
        };
      });
    },
    [y]
  ), Y = i.useCallback(
    (t) => {
      F((d) => {
        const S = d.prefsByDevice[t] ?? y(t);
        return {
          ...d,
          prefsByDevice: { ...d.prefsByDevice, [m]: structuredClone(S) }
        };
      });
    },
    [m, y, F]
  ), f = i.useCallback(
    (t) => {
      F((d) => {
        const S = d.prefsByDevice[m] ?? y(m);
        return {
          ...d,
          prefsByDevice: {
            ...d.prefsByDevice,
            [m]: { ...S, ...t }
          }
        };
      });
    },
    [m, y, F]
  ), z = i.useCallback(
    (t, d) => {
      F((S) => {
        const R = S.prefsByDevice[m] ?? y(m), A = { ...R.sizes };
        return d === "auto" ? delete A[t] : A[t] = d, {
          ...S,
          prefsByDevice: {
            ...S.prefsByDevice,
            [m]: { ...R, sizes: A }
          }
        };
      });
    },
    [m, y, F]
  ), H = i.useCallback(() => {
    F((t) => {
      const d = t.prefsByDevice[m] ?? y(m), S = { ...t.prefsByDevice };
      for (const R of Is) {
        const A = S[R] ?? y(R);
        S[R] = { ...A, cardSize: d.cardSize, sizes: { ...d.sizes } };
      }
      return { ...t, prefsByDevice: S };
    });
  }, [m, y, F]), l = i.useCallback(
    (t, d, S, R) => {
      S !== R && F((A) => {
        const M = t.floors.find((K) => K.floorId === d);
        if (!M) return A;
        const _ = M.rooms.map((K) => K.areaId), L = _.indexOf(S), J = _.indexOf(R);
        if (L < 0 || J < 0 || L === J) return A;
        const de = [..._], [Xe] = de.splice(L, 1);
        de.splice(J, 0, Xe);
        const Qe = t.floors.flatMap((K) => K.floorId === d ? de : K.rooms.map((Ze) => Ze.areaId));
        return { ...A, areaOrder: Qe };
      });
    },
    [F]
  ), w = i.useCallback(
    (t, d, S, R, A) => {
      const M = d.floors.find((J) => J.floorId === S);
      if (!M) return;
      const _ = M.rooms.findIndex((J) => J.areaId === R), L = M.rooms[_ + A];
      L && l(t, S, R, L.areaId);
    },
    [l]
  ), E = i.useCallback(
    (t) => {
      F((d) => ({ ...d, favoriteAreas: os(d.favoriteAreas, t) }));
    },
    [F]
  ), se = i.useCallback(
    (t) => {
      F((d) => ({ ...d, hiddenAreas: Ee(d.hiddenAreas, t) }));
    },
    [F]
  ), ce = i.useCallback(
    (t, d, S) => {
      F((R) => {
        const A = t.floors.filter((L) => L.floorId !== null).map((L) => L.floorId), M = A.indexOf(d), _ = M + S;
        return M < 0 || _ < 0 || _ >= A.length ? R : { ...R, floorOrder: Gs(A, M, _) };
      });
    },
    [F]
  ), Je = i.useCallback(
    (t) => {
      F((d) => ({ ...d, hiddenFloors: Ee(d.hiddenFloors, t) }));
    },
    [F]
  ), Ye = i.useCallback(() => {
    F((t) => ({
      ...t,
      prefsByDevice: { ...t.prefsByDevice, [m]: structuredClone(ns) },
      floorOrder: [],
      hiddenFloors: [],
      areaOrder: [],
      hiddenAreas: []
    }));
  }, [m, F]), Ke = i.useCallback(async () => {
    b(null), j(null), await p(
      {
        roomsMode: "auto",
        [Re]: ts(m)
      },
      !1
    ), await c(
      (t) => ({ rooms: { floorOrder: [], hiddenFloors: [], areaOrder: [], hiddenAreas: [] } })
    ), await u();
  }, [m, u, p, c]), Ge = i.useCallback(async () => {
    if (!a || !x) return;
    const t = a.present;
    b(null), j(null);
    const d = {};
    for (const [R, A] of Object.entries(t.prefsByDevice))
      A && JSON.stringify(A) !== JSON.stringify(y(R)) && Object.assign(d, as(R, A));
    const S = {};
    $(t.floorOrder, x.floorOrder) || (S.floorOrder = t.floorOrder), $(t.hiddenFloors, x.hiddenFloors) || (S.hiddenFloors = t.hiddenFloors), $(t.areaOrder, x.areaOrder) || (S.areaOrder = t.areaOrder), $(t.hiddenAreas, x.hiddenAreas) || (S.hiddenAreas = t.hiddenAreas), $(t.favoriteAreas, x.favoriteAreas) || ((r.activeTarget === "personal" || !r.canEditShared) && r.userId ? await c({
      userLayouts: { [r.userId]: { ...r.shareEnabled ? { useSharedLayout: !1 } : {}, favoriteAreas: t.favoriteAreas } }
    }) : S.favoriteAreas = t.favoriteAreas), Object.keys(d).length > 0 && await p(
      {
        roomsMode: "custom",
        [Re]: d
      },
      !1
    ), Object.keys(S).length > 0 && await c({ rooms: S }), await u();
  }, [x, u, y, a, p, r.activeTarget, r.canEditShared, r.shareEnabled, r.userId, c]), qe = i.useMemo(
    () => a ? {
      floorOrder: a.present.floorOrder,
      hiddenFloors: a.present.hiddenFloors,
      areaOrder: a.present.areaOrder,
      hiddenAreas: a.present.hiddenAreas,
      favoriteAreas: a.present.favoriteAreas
    } : null,
    [a]
  );
  return {
    editing: O,
    editingDevice: N,
    isDirty: C,
    mode: B,
    prefs: D,
    draftOverrides: qe,
    canUndo: Rs(a),
    canRedo: As(a),
    begin: Z,
    cancel: ee,
    save: Ge,
    resetToDefault: Ye,
    resetToAuto: Ke,
    undo: U,
    redo: W,
    switchEditingDevice: V,
    copyFromDevice: Y,
    updateDevicePrefs: f,
    setRoomSize: z,
    applySizesToAllDevices: H,
    moveRoomOnto: l,
    moveRoomBy: w,
    toggleFavoriteRoom: E,
    toggleHideRoom: se,
    moveFloorBy: ce,
    toggleHideFloor: Je
  };
}
const Pe = { page: "Page", cards: "Tiles", actions: "Quick actions" };
function Xs({ model: s, prefs: o, editingDevice: c, isOpen: u, onOpenChange: r, onUpdatePrefs: h, onResetPageOptions: n }) {
  const p = "flex min-h-11 items-center gap-2", v = s.floors.filter((g) => g.floorId !== null), m = [
    { id: "remember", label: "Remember last" },
    { id: "all", label: "All rooms" },
    { id: "active", label: "Active" },
    { id: "favourites", label: "Favourites" },
    ...v.map((g) => ({ id: g.floorId, label: g.name }))
  ];
  return /* @__PURE__ */ e.jsx(
    rs,
    {
      isOpen: u,
      onOpenChange: r,
      title: "Rooms options",
      subtitle: `${ue[c]} display · Applies on Save`,
      icon: Ue,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Landing filter", className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ e.jsxs("h3", { className: "text-xs font-semibold text-muted", children: [
            "Default landing filter (",
            ue[c],
            ")"
          ] }),
          /* @__PURE__ */ e.jsx(
            le,
            {
              label: "Default landing filter",
              value: m.some((g) => g.id === o.defaultFilter) ? o.defaultFilter : "remember",
              onChange: (g) => h({ defaultFilter: g }),
              options: m
            }
          )
        ] }),
        ["page", "cards", "actions"].map((g) => /* @__PURE__ */ e.jsxs("section", { "aria-label": Pe[g], className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: Pe[g] }),
          g === "actions" ? /* @__PURE__ */ e.jsx("p", { className: "text-xs text-muted", children: "Shown only when a room has the devices for them. Standard tiles show two, large tiles three." }) : null,
          g === "cards" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: p, children: [
              /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
                /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: "Sizes" }),
                /* @__PURE__ */ e.jsx("span", { className: "text-xs text-muted", children: "Mixed follows each room; All standard is an even grid of tiles" })
              ] }),
              /* @__PURE__ */ e.jsx(
                le,
                {
                  label: "Tile sizes",
                  value: o.cardSize,
                  onChange: (a) => h({ cardSize: a }),
                  options: [
                    { id: "large", label: "Mixed" },
                    { id: "standard", label: "All standard" },
                    { id: "compact", label: "All compact" }
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: p, children: [
              /* @__PURE__ */ e.jsx("span", { className: "flex-1 text-sm", children: "Big number" }),
              /* @__PURE__ */ e.jsx(
                le,
                {
                  label: "Big number on tiles",
                  value: o.metric,
                  onChange: (a) => h({ metric: a }),
                  options: [
                    { id: "temperature", label: "Temperature" },
                    { id: "humidity", label: "Humidity" }
                  ]
                }
              )
            ] })
          ] }) : null,
          ls.filter((a) => a.group === g).map((a) => /* @__PURE__ */ e.jsxs("div", { className: p, children: [
            /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
              /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: a.label }),
              a.hint ? /* @__PURE__ */ e.jsx("span", { className: "text-xs text-muted", children: a.hint }) : null
            ] }),
            /* @__PURE__ */ e.jsx(
              re,
              {
                size: "sm",
                isSelected: o[a.key],
                onChange: () => h({ [a.key]: !o[a.key] }),
                "aria-label": a.label,
                children: /* @__PURE__ */ e.jsx(re.Content, { children: /* @__PURE__ */ e.jsx(re.Control, { children: /* @__PURE__ */ e.jsx(re.Thumb, {}) }) })
              }
            )
          ] }, a.key))
        ] }, g)),
        n ? /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "ghost", onPress: n, className: "self-start text-xs", children: [
          "Reset ",
          ue[c].toLowerCase(),
          " options & order"
        ] }) : null
      ] })
    }
  );
}
const Ve = "had.pro.rooms.filter", Te = "had.pro.rooms.collapsed", fe = "favourites", oe = "active", Qs = 60, q = 12, be = { lit: (s) => s.lightsOn > 0, open: (s) => s.openContacts > 0 }, Zs = { lit: { label: "Lit", icon: Se }, open: { label: "Open", icon: He } }, xe = (s) => s in be, X = (s) => s.floorId ?? "none", ae = (s, o, c = `${o}s`) => `${s} ${s === 1 ? o : c}`;
function eo(s, o) {
  try {
    const c = localStorage.getItem(s);
    return c === null ? o : JSON.parse(c);
  } catch {
    return o;
  }
}
function Be(s, o) {
  try {
    localStorage.setItem(s, JSON.stringify(o));
  } catch {
  }
}
function so() {
  try {
    const s = localStorage.getItem(Ve);
    return s === null ? "all" : s.startsWith('"') ? JSON.parse(s) : s;
  } catch {
    return "all";
  }
}
function oo() {
  const [s, o] = i.useState(null), [c, u] = i.useState(0), r = i.useCallback((h) => o(h), []);
  return i.useEffect(() => {
    if (!s || typeof ResizeObserver > "u") return;
    let h = 0;
    const n = new ResizeObserver(([p]) => {
      const v = Math.floor(p.contentRect.width);
      cancelAnimationFrame(h), h = requestAnimationFrame(() => u((m) => m === v ? m : v));
    });
    return n.observe(s), () => {
      cancelAnimationFrame(h), n.disconnect();
    };
  }, [s]), { ref: r, width: c };
}
function no() {
  return ge((s) => {
    const o = s.domainGroups.person ?? [];
    return o.length ? o.filter((c) => c.state === "home").length : null;
  });
}
function ne({ icon: s, value: o, label: c, tone: u, selected: r, onPress: h }) {
  const n = /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(k, { icon: s, size: 20, className: Q("shrink-0", u === "warn" ? "text-[hsl(24_90%_55%)]" : u === "lit" ? "pro-rt-lit" : "text-[var(--accent)]") }),
    /* @__PURE__ */ e.jsxs("span", { className: "flex flex-col items-start leading-tight", children: [
      /* @__PURE__ */ e.jsx("span", { className: "text-[15px] font-semibold tabular-nums", children: o }),
      /* @__PURE__ */ e.jsx("span", { className: "text-[11px] font-normal text-muted", children: c })
    ] })
  ] }), p = "pro-surface flex h-auto min-h-12 shrink-0 items-center justify-start gap-2.5 rounded-[16px] px-3 py-1.5";
  return h ? /* @__PURE__ */ e.jsx("li", { className: "shrink-0", children: /* @__PURE__ */ e.jsx(T, { variant: "ghost", onPress: h, "aria-pressed": r, className: Q(p, r && "outline-2 outline-solid -outline-offset-2 outline-[var(--accent)]"), children: n }) }) : /* @__PURE__ */ e.jsx("li", { className: p, children: n });
}
function to({ totals: s, filter: o, onFilter: c }) {
  const u = no(), r = (p) => () => c(o === p ? "all" : p), h = s.minTemp === null || s.maxTemp === null ? null : s.minTemp === s.maxTemp ? ie(s.minTemp) : `${ie(s.minTemp)} – ${ie(s.maxTemp)}`, n = s.powerWatts >= 1e3 ? `${(s.powerWatts / 1e3).toFixed(1)} kW` : `${s.powerWatts} W`;
  return /* @__PURE__ */ e.jsxs("ul", { "aria-label": "Home status", className: "-mx-1 flex gap-2 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]", children: [
    s.totalLights > 0 ? /* @__PURE__ */ e.jsx(ne, { icon: Se, tone: s.lightsOn ? "lit" : void 0, value: `${s.lightsOn} / ${s.totalLights}`, label: "lights on", selected: o === "lit", onPress: r("lit") }) : null,
    h ? /* @__PURE__ */ e.jsx(ne, { icon: cs, value: h, label: "temperatures" }) : null,
    s.powerWatts > 0 ? /* @__PURE__ */ e.jsx(ne, { icon: Le, value: n, label: "in rooms now" }) : null,
    u !== null ? /* @__PURE__ */ e.jsx(ne, { icon: Ys, value: String(u), label: "home" }) : null,
    s.open > 0 ? /* @__PURE__ */ e.jsx(ne, { icon: He, tone: "warn", value: String(s.open), label: "open", selected: o === "open", onPress: r("open") }) : null
  ] });
}
const ao = (s, o, c) => s === "compact" && o === 1 && c.some((u) => u.items[0].size !== "compact") ? "standard" : s;
function ro({ rooms: s, prefs: o, width: c, actionsOn: u, onOpenRoom: r, label: h, Tile: n = ye, metrics: p = us }) {
  const v = o.cardSize === "standard", m = v ? ze(c, q, bs) : ze(c, q), g = p(c), a = i.useMemo(
    () => hs(
      s.map((b) => ({ item: b, size: ve(b, o.sizes, o.cardSize === "large" ? !1 : o.cardSize) })),
      m,
      vs(m)
    ),
    [s, o.sizes, o.cardSize, m]
  );
  return /* @__PURE__ */ e.jsx("div", { role: "list", "aria-label": h, className: "flex flex-col", style: { gap: q }, children: a.map((b, x) => {
    const { weights: j, spacer: O, height: y } = fs(b, m, x === a.length - 1, g, q, v), B = v ? `repeat(${m}, minmax(0, 1fr))` : [...j, ...O > 0 ? [O] : []].map((I) => `minmax(0, ${I}fr)`).join(" ");
    return /* @__PURE__ */ e.jsx("div", { className: "grid min-w-0", style: { gap: q, height: y, gridTemplateColumns: B }, children: b.map((I) => /* @__PURE__ */ e.jsx("div", { className: "grid min-w-0", style: { gap: q, gridTemplateRows: `repeat(${I.items.length}, minmax(0, 1fr))` }, children: I.items.map(({ item: N, size: D }) => /* @__PURE__ */ e.jsx(n, { r: N, size: ao(D, I.items.length, b), prefs: o, actions: we(N, u), onOpen: r }, N.areaId)) }, I.items[0].item.areaId)) }, x);
  }) });
}
const pe = { auto: "Auto", compact: "Compact", standard: "Standard", expanded: "Large" }, lo = ["auto", "compact", "standard", "expanded"];
function io({
  r: s,
  size: o,
  choice: c,
  first: u,
  last: r,
  isFavorite: h,
  prefs: n,
  actionsOn: p,
  dragging: v,
  onSetSize: m,
  onMoveBy: g,
  onToggleFavorite: a,
  onOpenSettings: b,
  onHide: x
}) {
  const { setNodeRef: j, attributes: O, listeners: y } = Js({ id: s.areaId }), B = o === "expanded" ? "col-span-2 min-h-[196px]" : o === "compact" ? "col-span-2 sm:col-span-1 min-h-[76px]" : "col-span-1 min-h-[188px]";
  return /* @__PURE__ */ e.jsxs("div", { ref: j, className: Q(B, "relative min-w-0", v && "opacity-35"), children: [
    /* @__PURE__ */ e.jsx("div", { inert: !0, className: "h-full w-full opacity-90 saturate-[.85]", children: /* @__PURE__ */ e.jsx(ye, { r: s, size: o, prefs: n, actions: we(s, p), onOpen: () => {
    } }) }),
    /* @__PURE__ */ e.jsx("div", { className: "pointer-events-none absolute inset-0 rounded-[22px] ring-2 ring-inset ring-[color-mix(in_srgb,var(--accent)_55%,transparent)] [background:color-mix(in_srgb,var(--accent)_5%,transparent)]" }),
    /* @__PURE__ */ e.jsxs("div", { className: "absolute -inset-x-1.5 -top-1.5 z-10 flex items-center justify-between", children: [
      /* @__PURE__ */ e.jsx(
        "span",
        {
          ...O,
          ...y,
          "aria-label": `Drag to reorder ${s.name}`,
          className: "grid size-8 cursor-grab touch-none place-items-center rounded-full bg-[var(--surface)] shadow-md ring-1 ring-black/10 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] active:cursor-grabbing dark:ring-white/15",
          children: /* @__PURE__ */ e.jsx(k, { icon: Ns, size: 15 })
        }
      ),
      /* @__PURE__ */ e.jsxs(P, { children: [
        /* @__PURE__ */ e.jsx(
          T,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "secondary",
            "aria-label": `Edit ${s.name}`,
            className: "size-8 min-w-0 rounded-full bg-[var(--surface)] shadow-md ring-1 ring-black/10 dark:ring-white/15",
            children: /* @__PURE__ */ e.jsx(k, { icon: Cs, size: 16 })
          }
        ),
        /* @__PURE__ */ e.jsx(P.Popover, { placement: "bottom end", children: /* @__PURE__ */ e.jsxs(
          P.Menu,
          {
            "aria-label": `Edit ${s.name}`,
            onAction: (I) => {
              const N = String(I);
              N.startsWith("size:") ? m(N.slice(5)) : N === "earlier" ? g(-1) : N === "later" ? g(1) : N === "fav" ? a() : N === "settings" ? b() : N === "hide" && x();
            },
            children: [
              /* @__PURE__ */ e.jsxs(P.Section, { children: [
                /* @__PURE__ */ e.jsx(me, { children: "Card size" }),
                lo.map((I) => /* @__PURE__ */ e.jsxs(P.Item, { id: `size:${I}`, textValue: I === c ? `${pe[I]}, selected` : pe[I], children: [
                  /* @__PURE__ */ e.jsx(k, { icon: xs, size: 15, className: I === c ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
                  /* @__PURE__ */ e.jsx(G, { children: pe[I] })
                ] }, I))
              ] }),
              /* @__PURE__ */ e.jsxs(P.Section, { children: [
                /* @__PURE__ */ e.jsx(me, { children: "Arrange" }),
                /* @__PURE__ */ e.jsxs(P.Item, { id: "earlier", textValue: "Move earlier", isDisabled: u, children: [
                  /* @__PURE__ */ e.jsx(k, { icon: ps, size: 15, className: "shrink-0" }),
                  /* @__PURE__ */ e.jsx(G, { children: "Move earlier" })
                ] }),
                /* @__PURE__ */ e.jsxs(P.Item, { id: "later", textValue: "Move later", isDisabled: r, children: [
                  /* @__PURE__ */ e.jsx(k, { icon: gs, size: 15, className: "shrink-0" }),
                  /* @__PURE__ */ e.jsx(G, { children: "Move later" })
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs(P.Section, { children: [
                /* @__PURE__ */ e.jsx(me, { children: "Room" }),
                /* @__PURE__ */ e.jsxs(P.Item, { id: "fav", textValue: h ? "Remove from favourites" : "Add to favourites", children: [
                  /* @__PURE__ */ e.jsx(k, { icon: $e, size: 15, className: Q("shrink-0", h && "fill-current text-[hsl(44_100%_55%)]") }),
                  /* @__PURE__ */ e.jsx(G, { children: h ? "Remove favourite" : "Add to favourites" })
                ] }),
                /* @__PURE__ */ e.jsxs(P.Item, { id: "settings", textValue: "Room settings", children: [
                  /* @__PURE__ */ e.jsx(k, { icon: Es, size: 15, className: "shrink-0" }),
                  /* @__PURE__ */ e.jsx(G, { children: "Room settings…" })
                ] }),
                /* @__PURE__ */ e.jsxs(P.Item, { id: "hide", textValue: "Hide room", children: [
                  /* @__PURE__ */ e.jsx(k, { icon: We, size: 15, className: "shrink-0" }),
                  /* @__PURE__ */ e.jsx(G, { children: "Hide room" })
                ] })
              ] })
            ]
          }
        ) })
      ] })
    ] })
  ] });
}
function co({
  floorId: s,
  rooms: o,
  prefs: c,
  actionsOn: u,
  edit: r
}) {
  const { setDragActive: h } = je(), [n, p] = i.useState(null), v = Bs(
    he(Hs, { activationConstraint: { distance: 6 } }),
    he($s, { activationConstraint: { delay: 220, tolerance: 8 } }),
    he(Ls, { coordinateGetter: Ms })
  );
  i.useEffect(() => () => h == null ? void 0 : h(!1), [h]);
  const m = n ? o.find((a) => a.areaId === n) ?? null : null, g = m ? ve(m, c.sizes, c.cardSize === "large" ? !1 : c.cardSize) : "standard";
  return /* @__PURE__ */ e.jsxs(
    _s,
    {
      sensors: v,
      collisionDetection: Ws,
      onDragStart: (a) => {
        p(String(a.active.id));
      },
      onDragOver: (a) => {
        a.over && a.active.id !== a.over.id && r.onMoveRoomOnto(s, String(a.active.id), String(a.over.id));
      },
      onDragEnd: () => {
        p(null);
      },
      onDragCancel: () => {
        p(null);
      },
      children: [
        /* @__PURE__ */ e.jsx(Us, { items: o.map((a) => a.areaId), strategy: () => null, children: /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4", children: o.map((a, b) => {
          const x = ve(a, c.sizes, c.cardSize === "large" ? !1 : c.cardSize);
          return /* @__PURE__ */ e.jsx(
            io,
            {
              r: a,
              size: x,
              choice: c.sizes[a.areaId] ?? "auto",
              first: b === 0,
              last: b === o.length - 1,
              isFavorite: r.favorites.includes(a.areaId),
              prefs: c,
              actionsOn: u,
              dragging: n === a.areaId,
              onSetSize: (j) => r.onSetRoomSize(a.areaId, j),
              onMoveBy: (j) => r.onMoveRoomBy(s, a.areaId, j),
              onToggleFavorite: () => r.onToggleFavorite(a.areaId),
              onOpenSettings: () => r.onOpenRoomSettings(a.areaId),
              onHide: () => r.onHideRoom(a.areaId)
            },
            a.areaId
          );
        }) }) }),
        /* @__PURE__ */ e.jsx(Vs, { dropAnimation: { duration: 180, easing: "cubic-bezier(.2,.8,.2,1)" }, children: m ? /* @__PURE__ */ e.jsx("div", { className: "h-full w-full scale-[1.03] rounded-[22px] opacity-95 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]", children: /* @__PURE__ */ e.jsx(ye, { r: m, size: g, prefs: c, actions: we(m, u), onOpen: () => {
        } }) }) : null })
      ]
    }
  );
}
function mo({
  floor: s,
  floorIndex: o,
  floorCount: c,
  showHeading: u,
  collapsed: r,
  onToggle: h,
  edit: n,
  ...p
}) {
  const v = ds(), m = `rooms-floor-${X(s)}`, g = s.rooms.reduce((x, j) => x + j.deviceCount, 0), a = s.rooms.reduce((x, j) => x + j.lightsOn, 0), b = !!(n != null && n.editing);
  return /* @__PURE__ */ e.jsxs("section", { "aria-label": s.name, className: "flex flex-col gap-3", children: [
    u || b ? /* @__PURE__ */ e.jsxs("div", { className: "flex min-h-10 items-center gap-2 border-t border-[color-mix(in_oklab,var(--foreground)_7%,transparent)] pt-4", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "-ml-2 min-w-0 shrink", children: /* @__PURE__ */ e.jsxs(T, { variant: "ghost", onPress: h, "aria-expanded": !r, "aria-controls": m, className: "h-10 min-w-0 max-w-full justify-start gap-2 rounded-full px-2 text-lg font-semibold", children: [
        /* @__PURE__ */ e.jsx(k, { icon: Ce, size: 18, className: "pro-floor-chevron shrink-0 text-muted" }),
        /* @__PURE__ */ e.jsx("span", { className: "truncate", children: s.name })
      ] }) }),
      /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 truncate text-sm text-muted", children: [ae(s.rooms.length, "room"), g ? ae(g, "device") : null, !b && s.avgTemp !== null ? `avg ${ie(s.avgTemp)}` : null].filter(Boolean).join(" · ") }),
      b && s.floorId ? /* @__PURE__ */ e.jsxs("div", { className: "flex shrink-0 items-center gap-1", children: [
        /* @__PURE__ */ e.jsx(
          T,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "secondary",
            isDisabled: o === 0,
            onPress: () => n.onMoveFloorBy(s.floorId, -1),
            "aria-label": `Move ${s.name} up`,
            className: "size-8 min-w-0 rounded-full",
            children: /* @__PURE__ */ e.jsx(k, { icon: ms, size: 15 })
          }
        ),
        /* @__PURE__ */ e.jsx(
          T,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "secondary",
            isDisabled: o >= c - 1,
            onPress: () => n.onMoveFloorBy(s.floorId, 1),
            "aria-label": `Move ${s.name} down`,
            className: "size-8 min-w-0 rounded-full",
            children: /* @__PURE__ */ e.jsx(k, { icon: Ce, size: 15 })
          }
        ),
        /* @__PURE__ */ e.jsx(
          T,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "ghost",
            onPress: () => n.onHideFloor(s.floorId),
            "aria-label": `Hide ${s.name}`,
            className: "size-8 min-w-0 rounded-full",
            children: /* @__PURE__ */ e.jsx(k, { icon: We, size: 15 })
          }
        )
      ] }) : a > 0 ? /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "ghost", onPress: () => v(s), className: "h-9 shrink-0 gap-1.5 px-2.5 text-xs", children: [
        /* @__PURE__ */ e.jsx(k, { icon: Se, size: 15, className: "pro-rt-lit" }),
        /* @__PURE__ */ e.jsx("span", { className: "max-sm:hidden", children: "Lights off" }),
        /* @__PURE__ */ e.jsx("span", { className: "sr-only", children: `Turn off ${ae(a, "light")} on ${s.name}` })
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ e.jsx("div", { id: m, className: "pro-collapse -mx-1 -mb-1", "data-collapsed": !b && r || void 0, inert: !b && r || void 0, children: /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx("div", { className: "p-1", children: b ? /* @__PURE__ */ e.jsx(co, { floorId: s.floorId, rooms: s.rooms, prefs: p.prefs, actionsOn: p.actionsOn, edit: n }) : /* @__PURE__ */ e.jsx(ro, { rooms: s.rooms, label: `Rooms on ${s.name}`, ...p }) }) }) })
  ] });
}
function uo({ model: s, prefs: o, onOpenRoom: c, onCustomize: u, edit: r }) {
  const h = !!(r != null && r.editing), { ref: n, width: p } = oo(), [v, m] = i.useState(
    () => o.defaultFilter && o.defaultFilter !== "remember" ? o.defaultFilter : so()
  ), g = i.useRef(o.defaultFilter);
  i.useEffect(() => {
    o.defaultFilter !== g.current && (g.current = o.defaultFilter, o.defaultFilter && o.defaultFilter !== "remember" && m(o.defaultFilter));
  }, [o.defaultFilter]);
  const [a, b] = i.useState(() => eo(Te, [])), [x, j] = i.useState(null), [O, y] = i.useState(null), B = i.useMemo(() => is(o), [o]), I = s.rooms.filter((l) => l.isFavorite).length, N = s.active.length, D = [
    { id: "all", label: "All", count: s.totals.rooms },
    ...N ? [{ id: oe, label: "Active", icon: Le, count: N }] : [],
    ...I ? [{ id: fe, label: "Favourites", icon: $e, count: I }] : [],
    ...s.floors.length > 1 ? s.floors.map((l) => ({ id: X(l), label: l.name, count: l.rooms.length })) : []
  ];
  o.showSummary && xe(v) && D.splice(1, 0, { id: v, ...Zs[v], count: s.rooms.filter(be[v]).length });
  const C = h ? "all" : D.some((l) => l.id === v) ? v : "all", F = (l, w = null) => {
    j(w), m(l), Be(Ve, l);
  }, Z = (l) => b((w) => {
    const E = w.includes(l) ? w.filter((se) => se !== l) : [...w, l];
    return Be(Te, E), E;
  }), ee = (l) => C === fe ? l.isFavorite : xe(C) ? be[C](l) : !0, U = C !== "all" && C !== fe && C !== oe && !xe(C), W = i.useMemo(() => {
    if (C === oe)
      return s.active.length ? [
        {
          floorId: oe,
          name: "Active now",
          level: 0,
          rooms: s.active,
          lightsOn: s.active.reduce((w, E) => w + E.lightsOn, 0),
          totalLights: s.active.reduce((w, E) => w + E.totalLights, 0),
          occupied: s.active.filter((w) => w.occupied).length,
          avgTemp: null,
          devices: s.active.reduce((w, E) => w + E.deviceCount, 0)
        }
      ] : [];
    const l = s.floors.map((w) => ({ ...w, rooms: w.rooms.filter(ee) })).filter((w) => w.rooms.length > 0 && (!U || X(w) === C));
    return h || o.groupByFloor || l.length === 0 ? l : [{ ...l[0], floorId: "all", name: "Rooms", rooms: l.flatMap((w) => w.rooms) }];
  }, [C, s.active, s.floors, U, h, o.groupByFloor]), V = C !== oe && (h || o.groupByFloor && s.floors.length > 1), Y = W.filter((l) => l.floorId !== null).length, f = (l) => y(!h && o.swipeFloors && l.pointerType === "touch" && D.length > 1 ? { x: l.clientX, y: l.clientY } : null), z = (l) => {
    const w = O;
    if (y(null), !w) return;
    const E = l.clientX - w.x;
    if (Math.abs(E) < Qs || Math.abs(E) < Math.abs(l.clientY - w.y) * 2) return;
    const se = D.findIndex((ce) => ce.id === C);
    F(D[(se + (E < 0 ? 1 : -1) + D.length) % D.length].id, E < 0 ? "next" : "prev");
  }, H = !!(h && (((r == null ? void 0 : r.hiddenRooms.length) ?? 0) > 0 || ((r == null ? void 0 : r.hiddenFloors.length) ?? 0) > 0));
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-4", children: [
    h ? null : /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3 2xl:flex-row 2xl:items-center", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-3", children: [
        /* @__PURE__ */ e.jsxs("p", { className: "shrink-0 text-sm text-muted", children: [
          /* @__PURE__ */ e.jsx("span", { className: "font-semibold text-foreground", children: ae(s.totals.rooms, "room") }),
          s.totals.devices ? ` · ${ae(s.totals.devices, "device")}` : null
        ] }),
        o.showSummary ? /* @__PURE__ */ e.jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ e.jsx(to, { totals: s.totals, filter: C, onFilter: (l) => F(l) }) }) : null
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 items-center gap-2 2xl:max-w-[50%] 2xl:shrink-0", children: [
        /* @__PURE__ */ e.jsx("div", { className: "min-w-0 flex-1 2xl:flex 2xl:justify-end", children: D.length > 1 ? /* @__PURE__ */ e.jsx(le, { label: "Show rooms", value: C, onChange: (l) => F(l), options: D }) : null }),
        /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", onPress: u, "aria-label": "Customize the Rooms page", className: "size-10 shrink-0 rounded-full", children: /* @__PURE__ */ e.jsx(k, { icon: _e, size: 18 }) })
      ] })
    ] }),
    H ? /* @__PURE__ */ e.jsxs("section", { "aria-label": "Hidden rooms and floors", className: "rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-3", children: [
      /* @__PURE__ */ e.jsxs("p", { className: "mb-2 px-1 text-xs font-semibold text-muted", children: [
        "Hidden (",
        ((r == null ? void 0 : r.hiddenFloors.length) ?? 0) + ((r == null ? void 0 : r.hiddenRooms.length) ?? 0),
        ")"
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        r == null ? void 0 : r.hiddenFloors.map((l) => /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", onPress: () => r.onShowFloor(l.floorId), className: "gap-1.5 text-xs", children: [
          /* @__PURE__ */ e.jsx(k, { icon: Ne, size: 14 }),
          "Floor: ",
          l.name
        ] }, `floor:${l.floorId}`)),
        r == null ? void 0 : r.hiddenRooms.map((l) => /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", onPress: () => r.onShowRoom(l.areaId), className: "gap-1.5 text-xs", children: [
          /* @__PURE__ */ e.jsx(k, { icon: Ne, size: 14 }),
          l.name
        ] }, `room:${l.areaId}`))
      ] })
    ] }) : null,
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        ref: n,
        onPointerDown: f,
        onPointerUp: z,
        onPointerCancel: () => y(null),
        className: Q("flex min-w-0 flex-col gap-6", !h && o.swipeFloors && "touch-pan-y", !h && o.animations && x && `pro-rooms-in-${x}`),
        children: [
          p > 0 || h ? W.map((l, w) => /* @__PURE__ */ e.jsx(
            mo,
            {
              floor: l,
              floorIndex: w,
              floorCount: Y,
              showHeading: V,
              collapsed: V && !U && a.includes(X(l)),
              onToggle: () => Z(X(l)),
              prefs: o,
              width: p,
              actionsOn: B,
              onOpenRoom: c,
              edit: r
            },
            X(l)
          )) : null,
          W.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "pro-surface rounded-[18px] px-4 py-6 text-center text-sm text-muted", children: "No rooms to show here." }) : null
        ]
      },
      C
    )
  ] });
}
const te = [], ho = { phone: 430, tablet: 1024, desktop: void 0 };
function fo(s, o) {
  const { config: c } = je(), u = c.rooms, r = o ? o.hiddenAreas : (u == null ? void 0 : u.hiddenAreas) ?? te, h = o ? o.hiddenFloors : (u == null ? void 0 : u.hiddenFloors) ?? te, n = o ? o.floorOrder : (u == null ? void 0 : u.floorOrder) ?? te, p = o ? o.areaOrder : (u == null ? void 0 : u.areaOrder) ?? te, v = o ? o.favoriteAreas : s, m = u == null ? void 0 : u.areaOverrides, g = i.useMemo(() => {
    const x = {};
    for (const [j, O] of Object.entries(m ?? {})) {
      const y = (O == null ? void 0 : O.customColor) || (O == null ? void 0 : O.color);
      y && (x[j] = y);
    }
    return x;
  }, [m]), a = ke(
    (x) => De(x.resolvedAreas, x.floors, v, r, { floorOrder: n, hiddenFloors: h, areaOrder: p, colors: g, overrides: m }),
    (x) => JSON.stringify(x)
  ), b = ke(
    (x) => De(x.resolvedAreas, x.floors, v, te, { floorOrder: n, areaOrder: p, colors: g, overrides: m }),
    (x) => JSON.stringify(x)
  );
  return { model: a, all: b };
}
function yo() {
  var W, V, Y;
  const { device: s, detected: o, pinned: c, setPinned: u } = zs(), { effectiveFavorites: r, scope: h } = Me(), n = qs(s), { model: p, all: v } = fo(r, n.draftOverrides), [m, g] = i.useState(!1), [a, b] = i.useState(null), x = js(), j = ge((f) => f.selectedAreaId ?? null), O = ge((f) => f.setSelectedAreaId), y = i.useRef(0), B = i.useRef(j);
  i.useEffect(() => {
    j && n.editing && n.cancel();
  }, [j, n]);
  const I = i.useCallback(
    (f, z = !1) => {
      if (!O) {
        x(f);
        return;
      }
      if (!j) {
        const w = document.querySelector("main");
        y.current = w ? w.scrollTop : window.scrollY;
      }
      const H = Ks(f), l = new URL(window.location.href);
      l.pathname = H, l.searchParams.delete("tab"), z ? window.history.replaceState({ tab: "rooms", areaId: f }, "", `${l.pathname}${l.search}${l.hash}`) : window.history.pushState({ tab: "rooms", areaId: f }, "", `${l.pathname}${l.search}${l.hash}`), O(f);
    },
    [x, j, O]
  ), N = i.useCallback(() => {
    const f = window.history.state;
    if (f != null && f.areaId && window.location.pathname.startsWith("/rooms/")) {
      window.history.back();
      return;
    }
    const z = new URL(window.location.href);
    z.pathname = "/rooms", window.history.replaceState({ tab: "rooms" }, "", `${z.pathname}${z.search}${z.hash}`), O(null);
  }, [O]);
  i.useEffect(() => {
    if (B.current && !j) {
      const f = y.current;
      requestAnimationFrame(() => {
        const z = document.querySelector("main");
        z ? z.scrollTop = f : window.scrollTo(0, f);
      });
    }
    B.current = j;
  }, [j]);
  const D = i.useMemo(
    () => j ? [] : [{ id: "customize", label: "Customize page", icon: _e, onAction: () => n.begin() }],
    [j, n]
  );
  if (Ds({ menu: D, hideHeader: !!j }), j)
    return /* @__PURE__ */ e.jsx(
      Ps,
      {
        areaId: j,
        rooms: p.rooms,
        onBack: N,
        onOpenRoom: (f) => I(f, !0)
      }
    );
  if (v.totals.rooms === 0)
    return /* @__PURE__ */ e.jsx("div", { className: "pro-surface rounded-[22px] px-6 py-12 text-center text-sm text-muted", children: "No rooms yet. Areas you create in Home Assistant show up here, grouped by floor." });
  const C = new Set(((W = n.draftOverrides) == null ? void 0 : W.hiddenAreas) ?? []), F = new Set(((V = n.draftOverrides) == null ? void 0 : V.hiddenFloors) ?? []), Z = v.rooms.filter((f) => C.has(f.areaId)).map((f) => ({ areaId: f.areaId, name: f.name })), ee = v.floors.filter((f) => f.floorId !== null && F.has(f.floorId)).map((f) => ({ floorId: f.floorId, name: f.name })), U = {
    editing: n.editing,
    hiddenRooms: Z,
    hiddenFloors: ee,
    favorites: ((Y = n.draftOverrides) == null ? void 0 : Y.favoriteAreas) ?? r,
    onMoveRoomOnto: (f, z, H) => n.moveRoomOnto(v, f, z, H),
    onMoveRoomBy: (f, z, H) => n.moveRoomBy(v, p, f, z, H),
    onSetRoomSize: n.setRoomSize,
    onToggleFavorite: n.toggleFavoriteRoom,
    onOpenRoomSettings: (f) => b(f),
    onHideRoom: n.toggleHideRoom,
    onShowRoom: n.toggleHideRoom,
    onMoveFloorBy: (f, z) => n.moveFloorBy(v, f, z),
    onHideFloor: n.toggleHideFloor,
    onShowFloor: n.toggleHideFloor
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      "div",
      {
        className: Q("mx-auto w-full", n.editing && "pb-24"),
        style: { maxWidth: n.editing ? ho[n.editingDevice] : void 0 },
        children: /* @__PURE__ */ e.jsx(
          uo,
          {
            model: p,
            prefs: n.prefs,
            onOpenRoom: (f) => I(f, !1),
            onCustomize: n.begin,
            edit: U
          }
        )
      }
    ),
    n.editing ? /* @__PURE__ */ e.jsx(
      ks,
      {
        pageLabel: "Rooms",
        editingDevice: n.editingDevice,
        detectedDevice: o,
        pinnedDevice: c,
        scope: h,
        mode: n.mode,
        isDirty: n.isDirty,
        canUndo: n.canUndo,
        canRedo: n.canRedo,
        onUndo: n.undo,
        onRedo: n.redo,
        onCancel: n.cancel,
        onSave: () => void n.save(),
        onReset: n.resetToDefault,
        onSelectEditingDevice: n.switchEditingDevice,
        onSetPinnedDevice: u,
        onCopyFrom: n.copyFromDevice,
        onAdminTargetChange: (f) => {
          n.cancel();
        },
        onToggleShare: (f) => {
        },
        onForkToPersonal: () => {
          n.cancel();
        },
        onRevertToShared: () => {
          n.cancel();
        },
        onResetToAuto: () => void n.resetToAuto(),
        primaryAction: {
          label: "Options",
          icon: Ue,
          onPress: () => g(!0)
        },
        extraActions: /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "ghost", onPress: n.applySizesToAllDevices, className: "h-7 text-xs", children: "Sync sizes to all devices" })
      }
    ) : null,
    /* @__PURE__ */ e.jsx(
      Xs,
      {
        model: v,
        prefs: n.prefs,
        editingDevice: n.editingDevice,
        isOpen: m,
        onOpenChange: g,
        onUpdatePrefs: n.updateDevicePrefs,
        onResetPageOptions: n.resetToDefault
      }
    ),
    /* @__PURE__ */ e.jsx(
      Ts,
      {
        areaId: a,
        isOpen: !!a,
        onOpenChange: (f) => {
          f || b(null);
        }
      }
    )
  ] });
}
export {
  yo as default
};
