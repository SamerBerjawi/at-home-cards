import { b as ye, a as $e, r as i, cY as ns, cZ as as, c_ as ue, c$ as ze, aP as ts, d0 as rs, d1 as ls, j as e, cH as is, bZ as Le, Z as le, d2 as cs, B as T, d3 as ds, F as _e, d4 as Ue, aZ as Ve, aH as we, H as D, at as We, d5 as Ce, c as Q, d6 as ie, d7 as ms, d8 as us, cM as De, cO as hs, cQ as Ye, d as be, d9 as je, da as Fe, db as Oe, dc as fs, dd as xs, de as ps, cL as B, df as he, cK as gs, cN as Z, dg as vs, a_ as bs, dh as Ee, di as js, dj as Ss, c5 as ys, aw as ws, o as te, dk as Fs, dl as ke, dm as Pe } from "./cards-DgYK5OvA.js";
import { u as Os, p as Is, c as As, a as Ns, r as Rs, b as zs, d as Cs, M as Ds, P as Es } from "./useProEditChrome-7RJ_4VPt.js";
import { u as ks } from "./pageHeaderContext-CxoQbK1U.js";
import { D as Ps, a as fe, b as Ts, u as Bs } from "./Thumbs-B3fkJbG5.js";
import Ms from "./RoomPage-3GlSnfu0.js";
import { S as re } from "./index-D0UollLE.js";
import { H as Hs, A as $s } from "./HubPortal-BZXl_7-q.js";
import { u as Ls, a as xe, s as _s, K as Us, b as Vs, P as Ws, D as Ys, c as Js, S as Ks, d as Gs, e as Zs } from "./TileEditSheet-dFDfGCa0.js";
import { U as qs } from "./UserIcon-EyneDLCH.js";
import { S as Xs } from "./Settings01Icon-aj5--Ejc.js";
function Qs(s) {
  return s ? `/rooms/${encodeURIComponent(s)}` : "/rooms";
}
function eo(s, o, l) {
  const m = [...s];
  return [m[o], m[l]] = [m[l], m[o]], m;
}
function Te(s, o) {
  return s.includes(o) ? s.filter((l) => l !== o) : [...s, o];
}
function $(s, o) {
  return s.length === o.length && s.every((l, m) => l === o[m]);
}
function so(s) {
  var Ie, Ae, Ne, Re;
  const { config: o, updateConfig: l, flushPendingSave: m } = ye(), { scope: r, effectivePrefs: u, effectiveFavorites: a, saveScopedPrefs: p } = $e(), b = Os((t) => t.setEditingPage), [d, g] = i.useState(s), [n, v] = i.useState(null), [x, O] = i.useState(null), F = n !== null;
  i.useEffect(() => {
    b(F ? "rooms" : null);
  }, [F, b]), i.useEffect(() => () => b(null), [b]), i.useEffect(() => {
    F || g(s);
  }, [F, s]), i.useEffect(() => {
    if (!F) return;
    const t = (c) => {
      c.key === "Escape" && !c.defaultPrevented && !document.querySelector('[role="dialog"]') && (v(null), O(null));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [F]);
  const j = i.useCallback(
    (t) => ns(u, t),
    [u]
  ), L = i.useMemo(() => {
    const t = u.roomsMode;
    if (t === "auto" || t === "custom") return t;
    const c = as(u);
    return Object.keys(c).length > 0 ? "custom" : "auto";
  }, [u]), I = i.useCallback(
    (t) => {
      var c, S, R, N;
      return {
        prefsByDevice: { [t]: j(t) },
        floorOrder: [...((c = o.rooms) == null ? void 0 : c.floorOrder) ?? []],
        hiddenFloors: [...((S = o.rooms) == null ? void 0 : S.hiddenFloors) ?? []],
        areaOrder: [...((R = o.rooms) == null ? void 0 : R.areaOrder) ?? []],
        hiddenAreas: [...((N = o.rooms) == null ? void 0 : N.hiddenAreas) ?? []],
        favoriteAreas: [...a]
      };
    },
    [(Ie = o.rooms) == null ? void 0 : Ie.areaOrder, (Ae = o.rooms) == null ? void 0 : Ae.floorOrder, (Ne = o.rooms) == null ? void 0 : Ne.hiddenAreas, (Re = o.rooms) == null ? void 0 : Re.hiddenFloors, a, j]
  ), A = F ? d : s, E = i.useMemo(() => n ? n.present.prefsByDevice[d] ?? j(d) : j(A), [n, d, A, j]), C = i.useMemo(() => {
    if (!n || !x) return !1;
    const t = n.present;
    return !$(t.floorOrder, x.floorOrder) || !$(t.hiddenFloors, x.hiddenFloors) || !$(t.areaOrder, x.areaOrder) || !$(t.hiddenAreas, x.hiddenAreas) || !$(t.favoriteAreas, x.favoriteAreas) ? !0 : Object.entries(t.prefsByDevice).some(([c, S]) => S ? JSON.stringify(S) !== JSON.stringify(j(c)) : !1);
  }, [n, x, j]), w = i.useCallback((t) => {
    v((c) => c && Is(c, t(c.present)));
  }, []), Y = i.useCallback(() => {
    const t = I(s);
    g(s), O(structuredClone(t)), v(As(t));
  }, [I, s]), J = i.useCallback(() => {
    v(null), O(null);
  }, []), V = i.useCallback(() => {
    v((t) => t && Ns(t));
  }, []), f = i.useCallback(() => {
    v((t) => t && Rs(t));
  }, []), z = i.useCallback(
    (t) => {
      g(t), v((c) => {
        if (!c || c.present.prefsByDevice[t]) return c;
        const S = j(t);
        return {
          ...c,
          present: {
            ...c.present,
            prefsByDevice: { ...c.present.prefsByDevice, [t]: S }
          }
        };
      });
    },
    [j]
  ), _ = i.useCallback(
    (t) => {
      w((c) => {
        const S = c.prefsByDevice[t] ?? j(t);
        return {
          ...c,
          prefsByDevice: { ...c.prefsByDevice, [d]: structuredClone(S) }
        };
      });
    },
    [d, j, w]
  ), P = i.useCallback(
    (t) => {
      w((c) => {
        const S = c.prefsByDevice[d] ?? j(d);
        return {
          ...c,
          prefsByDevice: {
            ...c.prefsByDevice,
            [d]: { ...S, ...t }
          }
        };
      });
    },
    [d, j, w]
  ), K = i.useCallback(
    (t) => {
      if (n) return P(t);
      p({ roomsMode: "custom", [ue]: ze(A, { ...j(A), ...t }) }, !0);
    },
    [n, P, p, A, j]
  ), ce = i.useCallback(
    (t, c) => {
      w((S) => {
        const R = S.prefsByDevice[d] ?? j(d), N = { ...R.sizes };
        return c === "auto" ? delete N[t] : N[t] = c, {
          ...S,
          prefsByDevice: {
            ...S.prefsByDevice,
            [d]: { ...R, sizes: N }
          }
        };
      });
    },
    [d, j, w]
  ), h = i.useCallback(() => {
    w((t) => {
      const c = t.prefsByDevice[d] ?? j(d), S = { ...t.prefsByDevice };
      for (const R of Ps) {
        const N = S[R] ?? j(R);
        S[R] = { ...N, cardSize: c.cardSize, sizes: { ...c.sizes } };
      }
      return { ...t, prefsByDevice: S };
    });
  }, [d, j, w]), y = i.useCallback(
    (t, c, S, R) => {
      S !== R && w((N) => {
        const M = t.floors.find((G) => G.floorId === c);
        if (!M) return N;
        const U = M.rooms.map((G) => G.areaId), H = U.indexOf(S), W = U.indexOf(R);
        if (H < 0 || W < 0 || H === W) return N;
        const me = [...U], [es] = me.splice(H, 1);
        me.splice(W, 0, es);
        const ss = t.floors.flatMap((G) => G.floorId === c ? me : G.rooms.map((os) => os.areaId));
        return { ...N, areaOrder: ss };
      });
    },
    [w]
  ), k = i.useCallback(
    (t, c, S, R, N) => {
      const M = c.floors.find((W) => W.floorId === S);
      if (!M) return;
      const U = M.rooms.findIndex((W) => W.areaId === R), H = M.rooms[U + N];
      H && y(t, S, R, H.areaId);
    },
    [y]
  ), ee = i.useCallback(
    (t) => {
      w((c) => ({ ...c, favoriteAreas: ts(c.favoriteAreas, t) }));
    },
    [w]
  ), de = i.useCallback(
    (t) => {
      w((c) => ({ ...c, hiddenAreas: Te(c.hiddenAreas, t) }));
    },
    [w]
  ), Ke = i.useCallback(
    (t, c, S) => {
      w((R) => {
        const N = t.floors.filter((H) => H.floorId !== null).map((H) => H.floorId), M = N.indexOf(c), U = M + S;
        return M < 0 || U < 0 || U >= N.length ? R : { ...R, floorOrder: eo(N, M, U) };
      });
    },
    [w]
  ), Ge = i.useCallback(
    (t) => {
      w((c) => ({ ...c, hiddenFloors: Te(c.hiddenFloors, t) }));
    },
    [w]
  ), Ze = i.useCallback(() => {
    w((t) => ({
      ...t,
      prefsByDevice: { ...t.prefsByDevice, [d]: structuredClone(rs) },
      floorOrder: [],
      hiddenFloors: [],
      areaOrder: [],
      hiddenAreas: []
    }));
  }, [d, w]), qe = i.useCallback(async () => {
    v(null), O(null), await p(
      {
        roomsMode: "auto",
        [ue]: ls(d)
      },
      !1
    ), await l(
      (t) => ({ rooms: { floorOrder: [], hiddenFloors: [], areaOrder: [], hiddenAreas: [] } })
    ), await m();
  }, [d, m, p, l]), Xe = i.useCallback(async () => {
    if (!n || !x) return;
    const t = n.present;
    v(null), O(null);
    const c = {};
    for (const [R, N] of Object.entries(t.prefsByDevice))
      N && JSON.stringify(N) !== JSON.stringify(j(R)) && Object.assign(c, ze(R, N));
    const S = {};
    $(t.floorOrder, x.floorOrder) || (S.floorOrder = t.floorOrder), $(t.hiddenFloors, x.hiddenFloors) || (S.hiddenFloors = t.hiddenFloors), $(t.areaOrder, x.areaOrder) || (S.areaOrder = t.areaOrder), $(t.hiddenAreas, x.hiddenAreas) || (S.hiddenAreas = t.hiddenAreas), $(t.favoriteAreas, x.favoriteAreas) || ((r.activeTarget === "personal" || !r.canEditShared) && r.userId ? await l({
      userLayouts: { [r.userId]: { ...r.shareEnabled ? { useSharedLayout: !1 } : {}, favoriteAreas: t.favoriteAreas } }
    }) : S.favoriteAreas = t.favoriteAreas), Object.keys(c).length > 0 && await p(
      {
        roomsMode: "custom",
        [ue]: c
      },
      !1
    ), Object.keys(S).length > 0 && await l({ rooms: S }), await m();
  }, [x, m, j, n, p, r.activeTarget, r.canEditShared, r.shareEnabled, r.userId, l]), Qe = i.useMemo(
    () => n ? {
      floorOrder: n.present.floorOrder,
      hiddenFloors: n.present.hiddenFloors,
      areaOrder: n.present.areaOrder,
      hiddenAreas: n.present.hiddenAreas,
      favoriteAreas: n.present.favoriteAreas
    } : null,
    [n]
  );
  return {
    editing: F,
    editingDevice: A,
    isDirty: C,
    mode: L,
    prefs: E,
    draftOverrides: Qe,
    canUndo: Cs(n),
    canRedo: zs(n),
    begin: Y,
    cancel: J,
    save: Xe,
    resetToDefault: Ze,
    resetToAuto: qe,
    undo: V,
    redo: f,
    switchEditingDevice: z,
    copyFromDevice: _,
    updateDevicePrefs: P,
    applyPrefs: K,
    setRoomSize: ce,
    applySizesToAllDevices: h,
    moveRoomOnto: y,
    moveRoomBy: k,
    toggleFavoriteRoom: ee,
    toggleHideRoom: de,
    moveFloorBy: Ke,
    toggleHideFloor: Ge
  };
}
const Be = { page: "Page", cards: "Tiles", actions: "Quick actions" };
function oo({ model: s, prefs: o, editingDevice: l, isOpen: m, onOpenChange: r, onUpdatePrefs: u, onResetPageOptions: a }) {
  const p = "flex min-h-11 items-center gap-2", b = s.floors.filter((g) => g.floorId !== null), d = [
    { id: "remember", label: "Remember last" },
    { id: "all", label: "All rooms" },
    { id: "active", label: "Active" },
    { id: "favourites", label: "Favourites" },
    ...b.map((g) => ({ id: g.floorId, label: g.name }))
  ];
  return /* @__PURE__ */ e.jsx(
    is,
    {
      isOpen: m,
      onOpenChange: r,
      title: "Rooms options",
      subtitle: `${fe[l]} display · Applies on Save`,
      icon: Le,
      page: "rooms",
      size: "lg",
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ e.jsxs("section", { "aria-label": "Landing filter", className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ e.jsxs("h3", { className: "text-xs font-semibold text-muted", children: [
            "Default landing filter (",
            fe[l],
            ")"
          ] }),
          /* @__PURE__ */ e.jsx(
            le,
            {
              label: "Default landing filter",
              value: d.some((g) => g.id === o.defaultFilter) ? o.defaultFilter : "remember",
              onChange: (g) => u({ defaultFilter: g }),
              options: d
            }
          )
        ] }),
        ["page", "cards", "actions"].map((g) => /* @__PURE__ */ e.jsxs("section", { "aria-label": Be[g], className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-semibold text-muted", children: Be[g] }),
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
                  onChange: (n) => u({ cardSize: n }),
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
                  onChange: (n) => u({ metric: n }),
                  options: [
                    { id: "temperature", label: "Temperature" },
                    { id: "humidity", label: "Humidity" }
                  ]
                }
              )
            ] })
          ] }) : null,
          cs.filter((n) => n.group === g).map((n) => /* @__PURE__ */ e.jsxs("div", { className: p, children: [
            /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
              /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: n.label }),
              n.hint ? /* @__PURE__ */ e.jsx("span", { className: "text-xs text-muted", children: n.hint }) : null
            ] }),
            /* @__PURE__ */ e.jsx(
              re,
              {
                size: "sm",
                isSelected: o[n.key],
                onChange: () => u({ [n.key]: !o[n.key] }),
                "aria-label": n.label,
                children: /* @__PURE__ */ e.jsx(re.Content, { children: /* @__PURE__ */ e.jsx(re.Control, { children: /* @__PURE__ */ e.jsx(re.Thumb, {}) }) })
              }
            )
          ] }, n.key))
        ] }, g)),
        a ? /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "ghost", onPress: a, className: "self-start text-xs", children: [
          "Reset ",
          fe[l].toLowerCase(),
          " options & order"
        ] }) : null
      ] })
    }
  );
}
const Je = "had.pro.rooms.filter", Me = "had.pro.rooms.collapsed", pe = "favourites", se = "active", no = 60, q = 12, Se = { lit: (s) => s.lightsOn > 0, open: (s) => s.openContacts > 0 }, ao = { lit: { label: "Lit", icon: we }, open: { label: "Open", icon: Ve } }, ge = (s) => s in Se, X = (s) => s.floorId ?? "none", ae = (s, o, l = `${o}s`) => `${s} ${s === 1 ? o : l}`;
function to(s, o) {
  try {
    const l = localStorage.getItem(s);
    return l === null ? o : JSON.parse(l);
  } catch {
    return o;
  }
}
function He(s, o) {
  try {
    localStorage.setItem(s, JSON.stringify(o));
  } catch {
  }
}
function ro() {
  try {
    const s = localStorage.getItem(Je);
    return s === null ? "all" : s.startsWith('"') ? JSON.parse(s) : s;
  } catch {
    return "all";
  }
}
function lo() {
  const [s, o] = i.useState(null), [l, m] = i.useState(0), r = i.useCallback((u) => o(u), []);
  return i.useEffect(() => {
    if (!s || typeof ResizeObserver > "u") return;
    let u = 0;
    const a = new ResizeObserver(([p]) => {
      const b = Math.floor(p.contentRect.width);
      cancelAnimationFrame(u), u = requestAnimationFrame(() => m((d) => d === b ? d : b));
    });
    return a.observe(s), () => {
      cancelAnimationFrame(u), a.disconnect();
    };
  }, [s]), { ref: r, width: l };
}
function io() {
  return be((s) => {
    const o = s.domainGroups.person ?? [];
    return o.length ? o.filter((l) => l.state === "home").length : null;
  });
}
function oe({ icon: s, value: o, label: l, tone: m, selected: r, onPress: u }) {
  const a = /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(D, { icon: s, size: 20, className: Q("shrink-0", m === "warn" ? "text-[hsl(24_90%_55%)]" : m === "lit" ? "pro-rt-lit" : "text-[var(--accent)]") }),
    /* @__PURE__ */ e.jsxs("span", { className: "flex flex-col items-start leading-tight", children: [
      /* @__PURE__ */ e.jsx("span", { className: "text-[15px] font-semibold tabular-nums", children: o }),
      /* @__PURE__ */ e.jsx("span", { className: "text-[11px] font-normal text-muted", children: l })
    ] })
  ] }), p = "pro-surface flex h-auto min-h-12 shrink-0 items-center justify-start gap-2.5 rounded-[16px] px-3 py-1.5";
  return u ? /* @__PURE__ */ e.jsx("li", { className: "shrink-0", children: /* @__PURE__ */ e.jsx(T, { variant: "ghost", onPress: u, "aria-pressed": r, className: Q(p, r && "outline-2 outline-solid -outline-offset-2 outline-[var(--accent)]"), children: a }) }) : /* @__PURE__ */ e.jsx("li", { className: p, children: a });
}
function co({ totals: s, filter: o, onFilter: l }) {
  const m = io(), r = (p) => () => l(o === p ? "all" : p), u = s.minTemp === null || s.maxTemp === null ? null : s.minTemp === s.maxTemp ? ie(s.minTemp) : `${ie(s.minTemp)} – ${ie(s.maxTemp)}`, a = s.powerWatts >= 1e3 ? `${(s.powerWatts / 1e3).toFixed(1)} kW` : `${s.powerWatts} W`;
  return /* @__PURE__ */ e.jsxs("ul", { "aria-label": "Home status", className: "-mx-1 flex gap-2 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]", children: [
    s.totalLights > 0 ? /* @__PURE__ */ e.jsx(oe, { icon: we, tone: s.lightsOn ? "lit" : void 0, value: `${s.lightsOn} / ${s.totalLights}`, label: "lights on", selected: o === "lit", onPress: r("lit") }) : null,
    u ? /* @__PURE__ */ e.jsx(oe, { icon: ms, value: u, label: "temperatures" }) : null,
    s.powerWatts > 0 ? /* @__PURE__ */ e.jsx(oe, { icon: _e, value: a, label: "in rooms now" }) : null,
    m !== null ? /* @__PURE__ */ e.jsx(oe, { icon: qs, value: String(m), label: "home" }) : null,
    s.open > 0 ? /* @__PURE__ */ e.jsx(oe, { icon: Ve, tone: "warn", value: String(s.open), label: "open", selected: o === "open", onPress: r("open") }) : null
  ] });
}
const mo = (s, o, l) => s === "compact" && o === 1 && l.some((m) => m.items[0].size !== "compact") ? "standard" : s;
function uo({ rooms: s, prefs: o, width: l, actionsOn: m, onOpenRoom: r, label: u, Tile: a = Fe, metrics: p = fs }) {
  const b = o.cardSize === "standard", d = b ? Ee(l, q, Ss) : Ee(l, q), g = p(l), n = i.useMemo(
    () => xs(
      s.map((v) => ({ item: v, size: je(v, o.sizes, o.cardSize === "large" ? !1 : o.cardSize) })),
      d,
      js(d)
    ),
    [s, o.sizes, o.cardSize, d]
  );
  return /* @__PURE__ */ e.jsx("div", { role: "list", "aria-label": u, className: "flex flex-col", style: { gap: q }, children: n.map((v, x) => {
    const { weights: O, spacer: F, height: j } = ps(v, d, x === n.length - 1, g, q, b), L = b ? `repeat(${d}, minmax(0, 1fr))` : [...O, ...F > 0 ? [F] : []].map((I) => `minmax(0, ${I}fr)`).join(" ");
    return /* @__PURE__ */ e.jsx("div", { className: "grid min-w-0", style: { gap: q, height: j, gridTemplateColumns: L }, children: v.map((I) => /* @__PURE__ */ e.jsx("div", { className: "grid min-w-0", style: { gap: q, gridTemplateRows: `repeat(${I.items.length}, minmax(0, 1fr))` }, children: I.items.map(({ item: A, size: E }) => /* @__PURE__ */ e.jsx(a, { r: A, size: mo(E, I.items.length, v), prefs: o, actions: Oe(A, m), onOpen: r }, A.areaId)) }, I.items[0].item.areaId)) }, x);
  }) });
}
const ve = { auto: "Auto", compact: "Compact", standard: "Standard", expanded: "Large" }, ho = ["auto", "compact", "standard", "expanded"];
function fo({
  r: s,
  size: o,
  choice: l,
  first: m,
  last: r,
  isFavorite: u,
  prefs: a,
  actionsOn: p,
  dragging: b,
  onSetSize: d,
  onMoveBy: g,
  onToggleFavorite: n,
  onOpenSettings: v,
  onHide: x
}) {
  const { setNodeRef: O, attributes: F, listeners: j } = Zs({ id: s.areaId }), L = o === "expanded" ? "col-span-2 min-h-[196px]" : o === "compact" ? "col-span-2 sm:col-span-1 min-h-[76px]" : "col-span-1 min-h-[188px]";
  return /* @__PURE__ */ e.jsxs("div", { ref: O, className: Q(L, "relative min-w-0", b && "opacity-35"), children: [
    /* @__PURE__ */ e.jsx("div", { inert: !0, className: "h-full w-full opacity-90 saturate-[.85]", children: /* @__PURE__ */ e.jsx(Fe, { r: s, size: o, prefs: a, actions: Oe(s, p), onOpen: () => {
    } }) }),
    /* @__PURE__ */ e.jsx("div", { className: "pointer-events-none absolute inset-0 rounded-[22px] ring-2 ring-inset ring-[color-mix(in_srgb,var(--accent)_55%,transparent)] [background:color-mix(in_srgb,var(--accent)_5%,transparent)]" }),
    /* @__PURE__ */ e.jsxs("div", { className: "absolute -inset-x-1.5 -top-1.5 z-10 flex items-center justify-between", children: [
      /* @__PURE__ */ e.jsx(
        "span",
        {
          ...F,
          ...j,
          "aria-label": `Drag to reorder ${s.name}`,
          className: "grid size-8 cursor-grab touch-none place-items-center rounded-full bg-[var(--surface)] shadow-md ring-1 ring-black/10 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] active:cursor-grabbing dark:ring-white/15",
          children: /* @__PURE__ */ e.jsx(D, { icon: Ts, size: 15 })
        }
      ),
      /* @__PURE__ */ e.jsxs(B, { children: [
        /* @__PURE__ */ e.jsx(
          T,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "secondary",
            "aria-label": `Edit ${s.name}`,
            className: "size-8 min-w-0 rounded-full bg-[var(--surface)] shadow-md ring-1 ring-black/10 dark:ring-white/15",
            children: /* @__PURE__ */ e.jsx(D, { icon: Ds, size: 16 })
          }
        ),
        /* @__PURE__ */ e.jsx(B.Popover, { placement: "bottom end", children: /* @__PURE__ */ e.jsxs(
          B.Menu,
          {
            "aria-label": `Edit ${s.name}`,
            onAction: (I) => {
              const A = String(I);
              A.startsWith("size:") ? d(A.slice(5)) : A === "earlier" ? g(-1) : A === "later" ? g(1) : A === "fav" ? n() : A === "settings" ? v() : A === "hide" && x();
            },
            children: [
              /* @__PURE__ */ e.jsxs(B.Section, { children: [
                /* @__PURE__ */ e.jsx(he, { children: "Card size" }),
                ho.map((I) => /* @__PURE__ */ e.jsxs(B.Item, { id: `size:${I}`, textValue: I === l ? `${ve[I]}, selected` : ve[I], children: [
                  /* @__PURE__ */ e.jsx(D, { icon: gs, size: 15, className: I === l ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
                  /* @__PURE__ */ e.jsx(Z, { children: ve[I] })
                ] }, I))
              ] }),
              /* @__PURE__ */ e.jsxs(B.Section, { children: [
                /* @__PURE__ */ e.jsx(he, { children: "Arrange" }),
                /* @__PURE__ */ e.jsxs(B.Item, { id: "earlier", textValue: "Move earlier", isDisabled: m, children: [
                  /* @__PURE__ */ e.jsx(D, { icon: vs, size: 15, className: "shrink-0" }),
                  /* @__PURE__ */ e.jsx(Z, { children: "Move earlier" })
                ] }),
                /* @__PURE__ */ e.jsxs(B.Item, { id: "later", textValue: "Move later", isDisabled: r, children: [
                  /* @__PURE__ */ e.jsx(D, { icon: bs, size: 15, className: "shrink-0" }),
                  /* @__PURE__ */ e.jsx(Z, { children: "Move later" })
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs(B.Section, { children: [
                /* @__PURE__ */ e.jsx(he, { children: "Room" }),
                /* @__PURE__ */ e.jsxs(B.Item, { id: "fav", textValue: u ? "Remove from favourites" : "Add to favourites", children: [
                  /* @__PURE__ */ e.jsx(D, { icon: Ue, size: 15, className: Q("shrink-0", u && "fill-current text-[hsl(44_100%_55%)]") }),
                  /* @__PURE__ */ e.jsx(Z, { children: u ? "Remove favourite" : "Add to favourites" })
                ] }),
                /* @__PURE__ */ e.jsxs(B.Item, { id: "settings", textValue: "Room settings", children: [
                  /* @__PURE__ */ e.jsx(D, { icon: Xs, size: 15, className: "shrink-0" }),
                  /* @__PURE__ */ e.jsx(Z, { children: "Room settings…" })
                ] }),
                /* @__PURE__ */ e.jsxs(B.Item, { id: "hide", textValue: "Hide room", children: [
                  /* @__PURE__ */ e.jsx(D, { icon: Ye, size: 15, className: "shrink-0" }),
                  /* @__PURE__ */ e.jsx(Z, { children: "Hide room" })
                ] })
              ] })
            ]
          }
        ) })
      ] })
    ] })
  ] });
}
function xo({
  floorId: s,
  rooms: o,
  prefs: l,
  actionsOn: m,
  edit: r
}) {
  const { setDragActive: u } = ye(), [a, p] = i.useState(null), b = Ls(
    xe(Ws, { activationConstraint: { distance: 6 } }),
    xe(Vs, { activationConstraint: { delay: 220, tolerance: 8 } }),
    xe(Us, { coordinateGetter: _s })
  );
  i.useEffect(() => () => u == null ? void 0 : u(!1), [u]);
  const d = a ? o.find((n) => n.areaId === a) ?? null : null, g = d ? je(d, l.sizes, l.cardSize === "large" ? !1 : l.cardSize) : "standard";
  return /* @__PURE__ */ e.jsxs(
    Ys,
    {
      sensors: b,
      collisionDetection: Js,
      onDragStart: (n) => {
        p(String(n.active.id));
      },
      onDragOver: (n) => {
        n.over && n.active.id !== n.over.id && r.onMoveRoomOnto(s, String(n.active.id), String(n.over.id));
      },
      onDragEnd: () => {
        p(null);
      },
      onDragCancel: () => {
        p(null);
      },
      children: [
        /* @__PURE__ */ e.jsx(Ks, { items: o.map((n) => n.areaId), strategy: () => null, children: /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4", children: o.map((n, v) => {
          const x = je(n, l.sizes, l.cardSize === "large" ? !1 : l.cardSize);
          return /* @__PURE__ */ e.jsx(
            fo,
            {
              r: n,
              size: x,
              choice: l.sizes[n.areaId] ?? "auto",
              first: v === 0,
              last: v === o.length - 1,
              isFavorite: r.favorites.includes(n.areaId),
              prefs: l,
              actionsOn: m,
              dragging: a === n.areaId,
              onSetSize: (O) => r.onSetRoomSize(n.areaId, O),
              onMoveBy: (O) => r.onMoveRoomBy(s, n.areaId, O),
              onToggleFavorite: () => r.onToggleFavorite(n.areaId),
              onOpenSettings: () => r.onOpenRoomSettings(n.areaId),
              onHide: () => r.onHideRoom(n.areaId)
            },
            n.areaId
          );
        }) }) }),
        /* @__PURE__ */ e.jsx(Gs, { dropAnimation: { duration: 180, easing: "cubic-bezier(.2,.8,.2,1)" }, children: d ? /* @__PURE__ */ e.jsx("div", { className: "h-full w-full scale-[1.03] rounded-[22px] opacity-95 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]", children: /* @__PURE__ */ e.jsx(Fe, { r: d, size: g, prefs: l, actions: Oe(d, m), onOpen: () => {
        } }) }) : null })
      ]
    }
  );
}
function po({
  floor: s,
  floorIndex: o,
  floorCount: l,
  showHeading: m,
  collapsed: r,
  onToggle: u,
  edit: a,
  ...p
}) {
  const b = us(), d = `rooms-floor-${X(s)}`, g = s.rooms.reduce((x, O) => x + O.deviceCount, 0), n = s.rooms.reduce((x, O) => x + O.lightsOn, 0), v = !!(a != null && a.editing);
  return /* @__PURE__ */ e.jsxs("section", { "aria-label": s.name, className: "flex flex-col gap-3", children: [
    m || v ? /* @__PURE__ */ e.jsxs("div", { className: "flex min-h-10 items-center gap-2 border-t border-[color-mix(in_oklab,var(--foreground)_7%,transparent)] pt-4", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "-ml-2 min-w-0 shrink", children: /* @__PURE__ */ e.jsxs(T, { variant: "ghost", onPress: u, "aria-expanded": !r, "aria-controls": d, className: "h-10 min-w-0 max-w-full justify-start gap-2 rounded-full px-2 text-lg font-semibold", children: [
        /* @__PURE__ */ e.jsx(D, { icon: De, size: 18, className: "pro-floor-chevron shrink-0 text-muted" }),
        /* @__PURE__ */ e.jsx("span", { className: "truncate", children: s.name })
      ] }) }),
      /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 truncate text-sm text-muted", children: [ae(s.rooms.length, "room"), g ? ae(g, "device") : null, !v && s.avgTemp !== null ? `avg ${ie(s.avgTemp)}` : null].filter(Boolean).join(" · ") }),
      v && s.floorId ? /* @__PURE__ */ e.jsxs("div", { className: "flex shrink-0 items-center gap-1", children: [
        /* @__PURE__ */ e.jsx(
          T,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "secondary",
            isDisabled: o === 0,
            onPress: () => a.onMoveFloorBy(s.floorId, -1),
            "aria-label": `Move ${s.name} up`,
            className: "size-8 min-w-0 rounded-full",
            children: /* @__PURE__ */ e.jsx(D, { icon: hs, size: 15 })
          }
        ),
        /* @__PURE__ */ e.jsx(
          T,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "secondary",
            isDisabled: o >= l - 1,
            onPress: () => a.onMoveFloorBy(s.floorId, 1),
            "aria-label": `Move ${s.name} down`,
            className: "size-8 min-w-0 rounded-full",
            children: /* @__PURE__ */ e.jsx(D, { icon: De, size: 15 })
          }
        ),
        /* @__PURE__ */ e.jsx(
          T,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "ghost",
            onPress: () => a.onHideFloor(s.floorId),
            "aria-label": `Hide ${s.name}`,
            className: "size-8 min-w-0 rounded-full",
            children: /* @__PURE__ */ e.jsx(D, { icon: Ye, size: 15 })
          }
        )
      ] }) : n > 0 ? /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "ghost", onPress: () => b(s), className: "h-9 shrink-0 gap-1.5 px-2.5 text-xs", children: [
        /* @__PURE__ */ e.jsx(D, { icon: we, size: 15, className: "pro-rt-lit" }),
        /* @__PURE__ */ e.jsx("span", { className: "max-sm:hidden", children: "Lights off" }),
        /* @__PURE__ */ e.jsx("span", { className: "sr-only", children: `Turn off ${ae(n, "light")} on ${s.name}` })
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ e.jsx("div", { id: d, className: "pro-collapse -mx-1 -mb-1", "data-collapsed": !v && r || void 0, inert: !v && r || void 0, children: /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx("div", { className: "p-1", children: v ? /* @__PURE__ */ e.jsx(xo, { floorId: s.floorId, rooms: s.rooms, prefs: p.prefs, actionsOn: p.actionsOn, edit: a }) : /* @__PURE__ */ e.jsx(uo, { rooms: s.rooms, label: `Rooms on ${s.name}`, ...p }) }) }) })
  ] });
}
function go({ model: s, prefs: o, onOpenRoom: l, onCustomize: m, edit: r }) {
  const u = !!(r != null && r.editing), { ref: a, width: p } = lo(), [b, d] = i.useState(
    () => o.defaultFilter && o.defaultFilter !== "remember" ? o.defaultFilter : ro()
  ), g = i.useRef(o.defaultFilter);
  i.useEffect(() => {
    o.defaultFilter !== g.current && (g.current = o.defaultFilter, o.defaultFilter && o.defaultFilter !== "remember" && d(o.defaultFilter));
  }, [o.defaultFilter]);
  const [n, v] = i.useState(() => to(Me, [])), [x, O] = i.useState(null), [F, j] = i.useState(null), L = i.useMemo(() => ds(o), [o]), I = s.rooms.filter((h) => h.isFavorite).length, A = s.active.length, E = [
    { id: "all", label: "All", count: s.totals.rooms },
    ...A ? [{ id: se, label: "Active", icon: _e, count: A }] : [],
    ...I ? [{ id: pe, label: "Favourites", icon: Ue, count: I }] : [],
    ...s.floors.length > 1 ? s.floors.map((h) => ({ id: X(h), label: h.name, count: h.rooms.length })) : []
  ];
  o.showSummary && ge(b) && E.splice(1, 0, { id: b, ...ao[b], count: s.rooms.filter(Se[b]).length });
  const C = u ? "all" : E.some((h) => h.id === b) ? b : "all", w = (h, y = null) => {
    O(y), d(h), He(Je, h);
  }, Y = (h) => v((y) => {
    const k = y.includes(h) ? y.filter((ee) => ee !== h) : [...y, h];
    return He(Me, k), k;
  }), J = (h) => C === pe ? h.isFavorite : ge(C) ? Se[C](h) : !0, V = C !== "all" && C !== pe && C !== se && !ge(C), f = i.useMemo(() => {
    if (C === se)
      return s.active.length ? [
        {
          floorId: se,
          name: "Active now",
          level: 0,
          rooms: s.active,
          lightsOn: s.active.reduce((y, k) => y + k.lightsOn, 0),
          totalLights: s.active.reduce((y, k) => y + k.totalLights, 0),
          occupied: s.active.filter((y) => y.occupied).length,
          avgTemp: null,
          devices: s.active.reduce((y, k) => y + k.deviceCount, 0)
        }
      ] : [];
    const h = s.floors.map((y) => ({ ...y, rooms: y.rooms.filter(J) })).filter((y) => y.rooms.length > 0 && (!V || X(y) === C));
    return u || o.groupByFloor || h.length === 0 ? h : [{ ...h[0], floorId: "all", name: "Rooms", rooms: h.flatMap((y) => y.rooms) }];
  }, [C, s.active, s.floors, V, u, o.groupByFloor]), z = C !== se && (u || o.groupByFloor && s.floors.length > 1), _ = f.filter((h) => h.floorId !== null).length, P = (h) => j(!u && o.swipeFloors && h.pointerType === "touch" && E.length > 1 ? { x: h.clientX, y: h.clientY } : null), K = (h) => {
    const y = F;
    if (j(null), !y) return;
    const k = h.clientX - y.x;
    if (Math.abs(k) < no || Math.abs(k) < Math.abs(h.clientY - y.y) * 2) return;
    const ee = E.findIndex((de) => de.id === C);
    w(E[(ee + (k < 0 ? 1 : -1) + E.length) % E.length].id, k < 0 ? "next" : "prev");
  }, ce = !!(u && (((r == null ? void 0 : r.hiddenRooms.length) ?? 0) > 0 || ((r == null ? void 0 : r.hiddenFloors.length) ?? 0) > 0));
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-4", children: [
    u ? null : /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3 2xl:flex-row 2xl:items-center", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-3", children: [
        /* @__PURE__ */ e.jsxs("p", { className: "shrink-0 text-sm text-muted", children: [
          /* @__PURE__ */ e.jsx("span", { className: "font-semibold text-foreground", children: ae(s.totals.rooms, "room") }),
          s.totals.devices ? ` · ${ae(s.totals.devices, "device")}` : null
        ] }),
        o.showSummary ? /* @__PURE__ */ e.jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ e.jsx(co, { totals: s.totals, filter: C, onFilter: (h) => w(h) }) }) : null
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 items-center gap-2 2xl:max-w-[50%] 2xl:shrink-0", children: [
        /* @__PURE__ */ e.jsx("div", { className: "min-w-0 flex-1 2xl:flex 2xl:justify-end", children: E.length > 1 ? /* @__PURE__ */ e.jsx(le, { label: "Show rooms", value: C, onChange: (h) => w(h), options: E }) : null }),
        /* @__PURE__ */ e.jsx(T, { isIconOnly: !0, size: "sm", variant: "ghost", onPress: m, "aria-label": "Customize the Rooms page", className: "size-10 shrink-0 rounded-full", children: /* @__PURE__ */ e.jsx(D, { icon: We, size: 18 }) })
      ] })
    ] }),
    ce ? /* @__PURE__ */ e.jsxs("section", { "aria-label": "Hidden rooms and floors", className: "rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-3", children: [
      /* @__PURE__ */ e.jsxs("p", { className: "mb-2 px-1 text-xs font-semibold text-muted", children: [
        "Hidden (",
        ((r == null ? void 0 : r.hiddenFloors.length) ?? 0) + ((r == null ? void 0 : r.hiddenRooms.length) ?? 0),
        ")"
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        r == null ? void 0 : r.hiddenFloors.map((h) => /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", onPress: () => r.onShowFloor(h.floorId), className: "gap-1.5 text-xs", children: [
          /* @__PURE__ */ e.jsx(D, { icon: Ce, size: 14 }),
          "Floor: ",
          h.name
        ] }, `floor:${h.floorId}`)),
        r == null ? void 0 : r.hiddenRooms.map((h) => /* @__PURE__ */ e.jsxs(T, { size: "sm", variant: "secondary", onPress: () => r.onShowRoom(h.areaId), className: "gap-1.5 text-xs", children: [
          /* @__PURE__ */ e.jsx(D, { icon: Ce, size: 14 }),
          h.name
        ] }, `room:${h.areaId}`))
      ] })
    ] }) : null,
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        ref: a,
        onPointerDown: P,
        onPointerUp: K,
        onPointerCancel: () => j(null),
        className: Q("flex min-w-0 flex-col gap-6", !u && o.swipeFloors && "touch-pan-y", !u && o.animations && x && `pro-rooms-in-${x}`),
        children: [
          p > 0 || u ? f.map((h, y) => /* @__PURE__ */ e.jsx(
            po,
            {
              floor: h,
              floorIndex: y,
              floorCount: _,
              showHeading: z,
              collapsed: z && !V && n.includes(X(h)),
              onToggle: () => Y(X(h)),
              prefs: o,
              width: p,
              actionsOn: L,
              onOpenRoom: l,
              edit: r
            },
            X(h)
          )) : null,
          f.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "pro-surface rounded-[18px] px-4 py-6 text-center text-sm text-muted", children: "No rooms to show here." }) : null
        ]
      },
      C
    )
  ] });
}
const ne = [], vo = { phone: 430, tablet: 1024, desktop: void 0 };
function bo(s, o) {
  const { config: l } = ye(), m = l.rooms, r = o ? o.hiddenAreas : (m == null ? void 0 : m.hiddenAreas) ?? ne, u = o ? o.hiddenFloors : (m == null ? void 0 : m.hiddenFloors) ?? ne, a = o ? o.floorOrder : (m == null ? void 0 : m.floorOrder) ?? ne, p = o ? o.areaOrder : (m == null ? void 0 : m.areaOrder) ?? ne, b = o ? o.favoriteAreas : s, d = m == null ? void 0 : m.areaOverrides, g = i.useMemo(() => {
    const x = {};
    for (const [O, F] of Object.entries(d ?? {})) {
      const j = (F == null ? void 0 : F.customColor) || (F == null ? void 0 : F.color);
      j && (x[O] = j);
    }
    return x;
  }, [d]), n = ke(
    (x) => Pe(x.resolvedAreas, x.floors, b, r, { floorOrder: a, hiddenFloors: u, areaOrder: p, colors: g, overrides: d }),
    (x) => JSON.stringify(x)
  ), v = ke(
    (x) => Pe(x.resolvedAreas, x.floors, b, ne, { floorOrder: a, areaOrder: p, colors: g, overrides: d }),
    (x) => JSON.stringify(x)
  );
  return { model: n, all: v };
}
function zo() {
  var Y, J, V;
  const { device: s, detected: o, pinned: l, setPinned: m } = Bs(), { effectiveFavorites: r, scope: u } = $e(), a = so(s), { model: p, all: b } = bo(r, a.draftOverrides), d = ys((f) => f.go), g = ws(), n = be((f) => f.selectedAreaId ?? null), v = be((f) => f.setSelectedAreaId), x = i.useRef(0), O = i.useRef(n);
  i.useEffect(() => {
    n && a.editing && a.cancel();
  }, [n, a]);
  const F = i.useCallback(
    (f, z = !1) => {
      if (!v) {
        g(f);
        return;
      }
      if (!n) {
        const K = document.querySelector("main");
        x.current = K ? K.scrollTop : window.scrollY;
      }
      const _ = Qs(f), P = new URL(window.location.href);
      P.pathname = _, P.searchParams.delete("tab"), z ? window.history.replaceState({ tab: "rooms", areaId: f }, "", `${P.pathname}${P.search}${P.hash}`) : window.history.pushState({ tab: "rooms", areaId: f }, "", `${P.pathname}${P.search}${P.hash}`), v(f);
    },
    [g, n, v]
  ), j = i.useCallback(() => {
    const f = window.history.state;
    if (f != null && f.areaId && window.location.pathname.startsWith("/rooms/")) {
      window.history.back();
      return;
    }
    const z = new URL(window.location.href);
    z.pathname = "/rooms", window.history.replaceState({ tab: "rooms" }, "", `${z.pathname}${z.search}${z.hash}`), v(null);
  }, [v]);
  i.useEffect(() => {
    if (O.current && !n) {
      const f = x.current;
      requestAnimationFrame(() => {
        const z = document.querySelector("main");
        z ? z.scrollTop = f : window.scrollTo(0, f);
      });
    }
    O.current = n;
  }, [n]);
  const L = i.useMemo(
    () => n ? [] : [{ id: "customize", label: "Customize", icon: We, onAction: () => te("here") }],
    [n, a]
  );
  if (ks({ menu: L, hideHeader: !!n }), n)
    return /* @__PURE__ */ e.jsx(
      Ms,
      {
        areaId: n,
        rooms: p.rooms,
        onBack: j,
        onOpenRoom: (f) => F(f, !0)
      }
    );
  if (b.totals.rooms === 0)
    return /* @__PURE__ */ e.jsx("div", { className: "pro-surface rounded-[22px] px-6 py-12 text-center text-sm text-muted", children: "No rooms yet. Areas you create in Home Assistant show up here, grouped by floor." });
  const I = new Set(((Y = a.draftOverrides) == null ? void 0 : Y.hiddenAreas) ?? []), A = new Set(((J = a.draftOverrides) == null ? void 0 : J.hiddenFloors) ?? []), E = b.rooms.filter((f) => I.has(f.areaId)).map((f) => ({ areaId: f.areaId, name: f.name })), C = b.floors.filter((f) => f.floorId !== null && A.has(f.floorId)).map((f) => ({ floorId: f.floorId, name: f.name })), w = {
    editing: a.editing,
    hiddenRooms: E,
    hiddenFloors: C,
    favorites: ((V = a.draftOverrides) == null ? void 0 : V.favoriteAreas) ?? r,
    onMoveRoomOnto: (f, z, _) => a.moveRoomOnto(b, f, z, _),
    onMoveRoomBy: (f, z, _) => a.moveRoomBy(b, p, f, z, _),
    onSetRoomSize: a.setRoomSize,
    onToggleFavorite: a.toggleFavoriteRoom,
    onOpenRoomSettings: (f) => te(`room:${f}`),
    onHideRoom: a.toggleHideRoom,
    onShowRoom: a.toggleHideRoom,
    onMoveFloorBy: (f, z) => a.moveFloorBy(b, f, z),
    onHideFloor: a.toggleHideFloor,
    onShowFloor: a.toggleHideFloor
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      "div",
      {
        className: Q("mx-auto w-full", a.editing && "pb-24"),
        style: { maxWidth: a.editing ? vo[a.editingDevice] : void 0 },
        children: /* @__PURE__ */ e.jsx(
          go,
          {
            model: p,
            prefs: a.prefs,
            onOpenRoom: (f) => F(f, !1),
            onCustomize: () => te("here"),
            edit: w
          }
        )
      }
    ),
    a.editing ? /* @__PURE__ */ e.jsx(
      Es,
      {
        pageLabel: "Rooms",
        editingDevice: a.editingDevice,
        detectedDevice: o,
        pinnedDevice: l,
        scope: u,
        mode: a.mode,
        isDirty: a.isDirty,
        canUndo: a.canUndo,
        canRedo: a.canRedo,
        onUndo: a.undo,
        onRedo: a.redo,
        onCancel: a.cancel,
        onSave: () => void a.save(),
        onReset: a.resetToDefault,
        onSelectEditingDevice: a.switchEditingDevice,
        onSetPinnedDevice: m,
        onCopyFrom: a.copyFromDevice,
        onAdminTargetChange: (f) => {
          a.cancel();
        },
        onToggleShare: (f) => {
        },
        onForkToPersonal: () => {
          a.cancel();
        },
        onRevertToShared: () => {
          a.cancel();
        },
        onResetToAuto: () => void a.resetToAuto(),
        primaryAction: {
          label: "Options",
          icon: Le,
          onPress: () => te("here")
        },
        extraActions: /* @__PURE__ */ e.jsx(T, { size: "sm", variant: "ghost", onPress: a.applySizesToAllDevices, className: "h-7 text-xs", children: "Sync sizes to all devices" })
      }
    ) : null,
    /* @__PURE__ */ e.jsxs(Hs, { children: [
      a.editing ? null : /* @__PURE__ */ e.jsx($s, { onArrange: a.begin, label: "Arrange the Rooms page" }),
      /* @__PURE__ */ e.jsxs(T, { variant: "secondary", onPress: () => d("rooms"), className: "gap-1.5 self-start rounded-full", children: [
        /* @__PURE__ */ e.jsx(D, { icon: Fs, size: 16 }),
        "Show, hide or set up rooms"
      ] }),
      /* @__PURE__ */ e.jsx(
        oo,
        {
          model: b,
          prefs: a.prefs,
          editingDevice: a.editing ? a.editingDevice : s,
          isOpen: !0,
          onOpenChange: () => {
          },
          onUpdatePrefs: a.applyPrefs,
          onResetPageOptions: a.editing ? a.resetToDefault : void 0
        }
      )
    ] })
  ] });
}
export {
  zo as default
};
