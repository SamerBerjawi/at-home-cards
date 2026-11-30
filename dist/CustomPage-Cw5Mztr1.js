import { bF as te, cf as E, j as t, d0 as xe, co as v, r as d, cp as A, d1 as J, d2 as ye, d3 as fe, d4 as ve, ah as Ce, ag as je, d as be, d5 as Se, d6 as Re, d7 as Q, d8 as F, a9 as I, a as Y, d9 as ke, da as Ie, db as Ee, dc as Z, dd as y, c as Ae, de as Ne, df as Te, dg as we } from "./cards-aXw9WrXM.js";
import { u as De, a as ze, H as Le, S as Me, R as Ve, g as Fe, T as He } from "./TileEditSheet-kZBBpzjH.js";
import { u as Pe, a as Ue, D as _e, P as Be, V as Oe, T as We, I as ee } from "./useProEditChrome-CT-9wy8P.js";
const $e = te({
  defaultVariants: {
    status: "default"
  },
  slots: {
    base: "alert",
    content: "alert__content",
    description: "alert__description",
    indicator: "alert__indicator",
    title: "alert__title"
  },
  variants: {
    status: {
      accent: {
        base: "alert--accent"
      },
      danger: {
        base: "alert--danger"
      },
      default: {
        base: "alert--default"
      },
      success: {
        base: "alert--success"
      },
      warning: {
        base: "alert--warning"
      }
    }
  }
}), Ke = te({
  defaultVariants: {
    animationType: "shimmer"
  },
  slots: {
    base: "skeleton"
  },
  variants: {
    animationType: {
      none: "skeleton--none",
      pulse: "skeleton--pulse",
      shimmer: "skeleton--shimmer"
    }
  }
}), S = /* @__PURE__ */ d.createContext({}), Ge = {
  variant: "default"
}, H = ({
  children: l,
  className: r,
  status: o,
  ...i
}) => {
  const h = E.useMemo(() => $e({
    status: o
  }), [o]), f = E.useMemo(() => ({
    slots: h,
    status: o
  }), [h, o]);
  return /* @__PURE__ */ t.jsx(S, {
    value: f,
    children: /* @__PURE__ */ t.jsx(xe, {
      value: Ge,
      children: /* @__PURE__ */ t.jsx(v.div, {
        className: h == null ? void 0 : h.base({
          className: r
        }),
        "data-slot": "alert-root",
        ...i,
        children: l
      })
    })
  });
};
H.displayName = "HeroUI.Alert";
const ne = ({
  children: l,
  className: r,
  ...o
}) => {
  const {
    slots: i,
    status: h
  } = d.use(S), f = () => {
    switch (h) {
      case "accent":
        return /* @__PURE__ */ t.jsx(J, {
          "data-slot": "alert-default-icon"
        });
      case "success":
        return /* @__PURE__ */ t.jsx(ve, {
          "data-slot": "alert-default-icon"
        });
      case "warning":
        return /* @__PURE__ */ t.jsx(fe, {
          "data-slot": "alert-default-icon"
        });
      case "danger":
        return /* @__PURE__ */ t.jsx(ye, {
          "data-slot": "alert-default-icon"
        });
      default:
        return /* @__PURE__ */ t.jsx(J, {
          "data-slot": "alert-default-icon"
        });
    }
  };
  return /* @__PURE__ */ t.jsx(v.div, {
    className: A(i == null ? void 0 : i.indicator, r),
    "data-slot": "alert-indicator",
    ...o,
    children: l ?? f()
  });
};
ne.displayName = "HeroUI.Alert.Indicator";
const se = ({
  children: l,
  className: r,
  ...o
}) => {
  const {
    slots: i
  } = d.use(S);
  return /* @__PURE__ */ t.jsx(v.div, {
    className: A(i == null ? void 0 : i.content, r),
    "data-slot": "alert-content",
    ...o,
    children: l
  });
};
se.displayName = "HeroUI.Alert.Content";
const ie = ({
  children: l,
  className: r,
  ...o
}) => {
  const {
    slots: i
  } = d.use(S);
  return /* @__PURE__ */ t.jsx(v.p, {
    className: A(i == null ? void 0 : i.title, r),
    "data-slot": "alert-title",
    ...o,
    children: l
  });
};
ie.displayName = "HeroUI.Alert.Title";
const oe = ({
  children: l,
  className: r,
  ...o
}) => {
  const {
    slots: i
  } = d.use(S);
  return /* @__PURE__ */ t.jsx(v.span, {
    className: A(i == null ? void 0 : i.description, r),
    "data-slot": "alert-description",
    ...o,
    children: l
  });
};
oe.displayName = "HeroUI.Alert.Description";
const Ze = Object.assign(H, {
  Root: H,
  Indicator: ne,
  Content: se,
  Title: ie,
  Description: oe
}), P = ({
  animationType: l,
  className: r,
  ...o
}) => {
  const i = De("--skeleton-animation", l), h = E.useMemo(() => Ke({
    animationType: i
  }), [i]), f = E.useMemo(() => h.base({
    className: r
  }), [r, h]);
  return /* @__PURE__ */ t.jsx(v.div, {
    className: f,
    ...o
  });
};
P.displayName = "HeroUI.Skeleton";
const et = Object.assign(P, {
  Root: P
}), tt = [
  ["path", { d: "M10 13.229C10.1416 13.4609 10.3097 13.6804 10.5042 13.8828C11.7117 15.1395 13.5522 15.336 14.9576 14.4722C15.218 14.3121 15.4634 14.1157 15.6872 13.8828L18.9266 10.5114C20.3578 9.02184 20.3578 6.60676 18.9266 5.11718C17.4953 3.6276 15.1748 3.62761 13.7435 5.11718L13.03 5.85978", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10.9703 18.14L10.2565 18.8828C8.82526 20.3724 6.50471 20.3724 5.07345 18.8828C3.64218 17.3932 3.64218 14.9782 5.07345 13.4886L8.31287 10.1172C9.74413 8.62761 12.0647 8.6276 13.4959 10.1172C13.6904 10.3195 13.8584 10.539 14 10.7708", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], nt = [
  ["path", { d: "M20.4879 15C19.2524 18.4956 15.9187 21 12 21C7.02943 21 3 16.9706 3 12C3 7.02943 7.02943 3 12 3C15.7292 3 18.9286 5.26806 20.2941 8.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 9H18C19.4142 9 20.1213 9 20.5607 8.56066C21 8.12132 21 7.41421 21 6V3", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], st = (l, r, o, i) => ({ key: l, section: r, name: o, sizes: ["w"], size: { phone: "w", wide: "w" }, full: !0, fit: !0, render: () => i }), Xe = { phone: 430, tablet: 1024, desktop: void 0 }, qe = (l) => l;
function it({ id: l, label: r, sections: o, cards: i, header: h }) {
  var $, K;
  const { device: f, detected: ae, pinned: le, setPinned: re } = Pe(), [de, U] = d.useState(null), R = de ?? f, { scope: ce } = Ce(), { currentUser: N } = je(), ue = be((e) => e.resolvedEntities), me = d.useMemo(() => o.map((e) => e.id), [o.map((e) => e.id).join()]), pe = i.map((e) => `${e.key}:${e.section}:${e.size.phone}${e.size.wide}:${e.full ? 1 : 0}`).join("|"), T = d.useMemo(() => i.map(({ key: e, section: s, size: g, full: b }) => ({ key: e, section: s, size: g, full: b })), [pe]), x = d.useMemo(() => new Map(i.map((e) => [e.key, e])), [i]), n = ze("page:" + l, T, R, qe, me), u = n.layout, k = Ue((e) => e.setEditingPage);
  d.useEffect(() => k(n.editing ? "page" : null), [n.editing, k]), d.useEffect(() => () => k(null), [k]), d.useEffect(() => {
    n.editing || U(null);
  }, [n.editing]);
  const [w, _] = d.useState(null), [m, D] = d.useState(null), [p, C] = d.useState(null), [z, L] = d.useState(""), M = (e) => {
    var s;
    return ((s = x.get(e)) == null ? void 0 : s.name) ?? e;
  }, j = (e) => {
    var s;
    return F(u, e) ? Ne(u, e) : ((s = o.find((g) => g.id === e)) == null ? void 0 : s.title) ?? e;
  }, B = { entities: ue, device: R, user: N ? { id: N.id, isAdmin: N.isAdmin } : null, isActive: !1 }, V = (n.editing ? Se(u) : Re(u)).map((e) => ({ ...e, keys: e.keys.filter((s) => {
    var g;
    return x.has(s) && (n.editing || Q((g = u.cardRules) == null ? void 0 : g[s], B));
  }) })).filter((e) => {
    var s;
    return n.editing ? e.keys.length > 0 || F(u, e.id) : e.keys.length > 0 && Q((s = u.sectionRules) == null ? void 0 : s[e.id], B);
  }), ge = V.map((e) => ({ id: e.id, title: j(e.id) })), he = (e) => {
    const s = x.get(e), g = u.sizes[e];
    return s && !s.sizes.includes(g) ? s.sizes[s.sizes.length - 1] : g;
  }, O = (e) => {
    var s;
    return !!((s = u.full) != null && s.includes(e));
  }, W = () => {
    const e = z.trim();
    !e || !p || (n.update((s) => p.mode === "create" ? Te(s, e).layout : we(s, p.id, e)), C(null));
  };
  return /* @__PURE__ */ t.jsxs("div", { className: Ae("mx-auto w-full @container", n.editing && "pb-24"), style: { maxWidth: n.editing ? Xe[R] : void 0 }, children: [
    /* @__PURE__ */ t.jsxs("div", { className: "mb-4 flex min-h-9 items-center gap-2", children: [
      /* @__PURE__ */ t.jsx("div", { className: "min-w-0 flex-1", children: h }),
      n.editing ? /* @__PURE__ */ t.jsxs(I, { size: "sm", variant: "secondary", onPress: () => {
        L(""), C({ mode: "create" });
      }, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ t.jsx(Y, { icon: ke, size: 14 }),
        "New section"
      ] }) : /* @__PURE__ */ t.jsxs(I, { size: "sm", variant: "tertiary", onPress: n.begin, "aria-label": "Customize this page", children: [
        /* @__PURE__ */ t.jsx(Y, { icon: _e, size: 16 }),
        "Customize page"
      ] })
    ] }),
    /* @__PURE__ */ t.jsx(Le, { editor: n, name: M }),
    V.map((e, s) => {
      var G, X;
      const g = o.find((a) => a.id === e.id), b = F(u, e.id);
      return /* @__PURE__ */ t.jsxs("section", { id: `page-section-${e.id}`, "aria-label": j(e.id), className: "mb-6 scroll-mt-32", children: [
        n.editing || !(g != null && g.bare) ? /* @__PURE__ */ t.jsx(
          Me,
          {
            id: e.id,
            title: j(e.id),
            editor: n,
            index: s,
            count: V.length,
            isCustom: b,
            hasVisibilityRules: !!((X = (G = u.sectionRules) == null ? void 0 : G[e.id]) != null && X.length),
            onEditVisibility: () => D({ scope: "section", id: e.id, label: `${j(e.id)} section` }),
            onRename: b ? () => {
              L(j(e.id)), C({ mode: "rename", id: e.id });
            } : void 0,
            onDelete: b ? () => n.update((a) => Ie(a, e.id, T)) : void 0
          }
        ) : null,
        e.keys.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "flex min-h-20 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section: open any card’s “⋯” menu and choose Move to section." }) : /* @__PURE__ */ t.jsx(
          Ve,
          {
            keys: e.keys,
            sizeOf: he,
            isFull: O,
            isFit: (a) => {
              var c;
              return !!((c = x.get(a)) != null && c.fit);
            },
            renderTile: (a, c) => x.get(a).render(c, O(a)),
            editing: n.editing ? {
              ...Fe(n, M, !1, {
                items: T,
                sections: ge,
                currentSection: e.id,
                onEditTile: _,
                hasVisibilityRules: (a) => {
                  var c, q;
                  return !!((q = (c = u.cardRules) == null ? void 0 : c[a]) != null && q.length);
                },
                onEditVisibility: (a) => D({ scope: "card", id: a, label: M(a) })
              }),
              sizes: (a) => {
                var c;
                return ((c = x.get(a)) == null ? void 0 : c.sizes) ?? [];
              },
              canEditTile: (a) => {
                var c;
                return !!((c = x.get(a)) != null && c.entityId);
              },
              onFull: (a) => n.update((c) => Ee(c, a))
            } : void 0
          }
        )
      ] }, e.id);
    }),
    n.editing ? /* @__PURE__ */ t.jsx(
      Be,
      {
        pageLabel: r,
        editingDevice: R,
        detectedDevice: ae,
        pinnedDevice: le,
        scope: ce,
        mode: n.mode,
        isDirty: n.dirty,
        canUndo: n.canUndo,
        canRedo: n.canRedo,
        onUndo: n.undo,
        onRedo: n.redo,
        onCancel: n.cancel,
        onSave: n.save,
        onReset: n.reset,
        onSelectEditingDevice: U,
        onSetPinnedDevice: re,
        onCopyFrom: n.copyFromDevice,
        onAdminTargetChange: (e) => {
          n.cancel();
        },
        onToggleShare: (e) => {
        },
        onForkToPersonal: () => {
          n.cancel();
        },
        onRevertToShared: () => {
          n.cancel();
        },
        onResetToAuto: () => void n.resetToAuto()
      }
    ) : null,
    /* @__PURE__ */ t.jsx(He, { entityId: w ? (($ = x.get(w)) == null ? void 0 : $.entityId) ?? null : null, isOpen: !!w, onOpenChange: (e) => !e && _(null) }),
    /* @__PURE__ */ t.jsx(
      Oe,
      {
        isOpen: !!m,
        onOpenChange: (e) => !e && D(null),
        page: "rooms",
        allowActiveOnly: !1,
        targetLabel: (m == null ? void 0 : m.label) ?? "",
        rules: ((K = (m == null ? void 0 : m.scope) === "section" ? u.sectionRules : u.cardRules) == null ? void 0 : K[(m == null ? void 0 : m.id) ?? ""]) ?? [],
        onSave: (e) => {
          m && n.update((s) => m.scope === "section" ? { ...s, sectionRules: Z(s.sectionRules, m.id, e) } : { ...s, cardRules: Z(s.cardRules, m.id, e) });
        }
      }
    ),
    /* @__PURE__ */ t.jsx(y.Backdrop, { isOpen: !!p, onOpenChange: (e) => !e && C(null), children: /* @__PURE__ */ t.jsx(y.Container, { size: "sm", children: /* @__PURE__ */ t.jsxs(y.Dialog, { "aria-label": (p == null ? void 0 : p.mode) === "rename" ? "Rename section" : "New section", className: "pro", children: [
      /* @__PURE__ */ t.jsx(y.CloseTrigger, {}),
      /* @__PURE__ */ t.jsx(y.Header, { children: /* @__PURE__ */ t.jsx(y.Heading, { children: (p == null ? void 0 : p.mode) === "rename" ? "Rename section" : "New section" }) }),
      /* @__PURE__ */ t.jsx(y.Body, { className: "flex flex-col gap-3 pb-4", children: /* @__PURE__ */ t.jsx(We, { "aria-label": "Section title", value: z, onChange: L, autoFocus: !0, children: /* @__PURE__ */ t.jsx(ee, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ t.jsx(ee.Input, { placeholder: "e.g. Front of the house", onKeyDown: (e) => e.key === "Enter" && W() }) }) }) }),
      /* @__PURE__ */ t.jsxs(y.Footer, { children: [
        /* @__PURE__ */ t.jsx(I, { variant: "ghost", onPress: () => C(null), children: "Cancel" }),
        /* @__PURE__ */ t.jsx(I, { variant: "primary", onPress: W, isDisabled: !z.trim(), children: (p == null ? void 0 : p.mode) === "rename" ? "Rename" : "Add" })
      ] })
    ] }) }) })
  ] });
}
export {
  Ze as A,
  it as C,
  tt as L,
  nt as R,
  et as S,
  st as w
};
