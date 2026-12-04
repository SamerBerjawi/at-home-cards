import { r, a as se, b as oe, d as ae, e as de, v as le, f as L, i as B, j as t, B as S, H as U, P as ce, o as re, g as ue, t as me, w as _, M as m, T as pe, I as K, c as ge, h as he, k as xe, l as ye } from "./cards-D4xllC4t.js";
import { u as fe, H as ve, C as be, S as je, R as Re, g as Se } from "./CardsHubPanel-CmYCQn9m.js";
import { u as Ce, D as Ee, P as ze, V as we } from "./useProEditChrome-D2DtxRK-.js";
import { H as Pe } from "./HubPortal-B_J8ZpsC.js";
import { u as Te } from "./Thumbs-D9An1AlC.js";
import { T as De } from "./TileEditSheet-Bh6hBYfH.js";
const Me = (p, v, g, h) => ({ key: p, section: v, name: g, sizes: ["w"], size: { phone: "w", wide: "w" }, full: !0, fit: !0, render: () => h }), Be = { phone: 430, tablet: 1024, desktop: void 0 }, Ne = (p) => p;
function Ve({ id: p, label: v, sections: g, cards: h, header: W }) {
  var k, O;
  const { device: G, detected: q, pinned: X, setPinned: J } = Te(), [Q, N] = r.useState(null), b = Q ?? G, { scope: Y } = se(), { currentUser: C } = oe(), Z = ae((e) => e.resolvedEntities), ee = r.useMemo(() => g.map((e) => e.id), [g.map((e) => e.id).join()]), ie = h.map((e) => `${e.key}:${e.section}:${e.size.phone}${e.size.wide}:${e.full ? 1 : 0}`).join("|"), E = r.useMemo(() => h.map(({ key: e, section: n, size: c, full: f }) => ({ key: e, section: n, size: c, full: f })), [ie]), u = r.useMemo(() => new Map(h.map((e) => [e.key, e])), [h]), i = fe("page:" + p, E, b, Ne, ee), a = i.layout, j = Ce((e) => e.setEditingPage);
  r.useEffect(() => j(i.editing ? "page" : null), [i.editing, j]), r.useEffect(() => () => j(null), [j]), r.useEffect(() => {
    i.editing || N(null);
  }, [i.editing]);
  const [z, A] = r.useState(null), [d, w] = r.useState(null), [l, y] = r.useState(null), [P, T] = r.useState(""), R = (e) => {
    var n;
    return ((n = u.get(e)) == null ? void 0 : n.name) ?? e;
  }, x = (e) => {
    var n;
    return B(a, e) ? he(a, e) : ((n = g.find((c) => c.id === e)) == null ? void 0 : n.title) ?? e;
  }, I = { entities: Z, device: b, user: C ? { id: C.id, isAdmin: C.isAdmin } : null, isActive: !1 }, D = (i.editing ? de(a) : le(a)).map((e) => ({ ...e, keys: e.keys.filter((n) => {
    var c;
    return u.has(n) && (i.editing || L((c = a.cardRules) == null ? void 0 : c[n], I));
  }) })).filter((e) => {
    var n;
    return i.editing ? e.keys.length > 0 || B(a, e.id) : e.keys.length > 0 && L((n = a.sectionRules) == null ? void 0 : n[e.id], I);
  }), ne = D.map((e) => ({ id: e.id, title: x(e.id) })), te = (e) => {
    const n = u.get(e), c = a.sizes[e];
    return n && !n.sizes.includes(c) ? n.sizes[n.sizes.length - 1] : c;
  }, F = (e) => {
    var n;
    return !!((n = a.full) != null && n.includes(e));
  }, H = () => {
    const e = P.trim();
    !e || !l || (i.update((n) => l.mode === "create" ? xe(n, e).layout : ye(n, l.id, e)), y(null));
  };
  return /* @__PURE__ */ t.jsxs("div", { className: ge("mx-auto w-full @container", i.editing && "pb-24"), style: { maxWidth: i.editing ? Be[b] : void 0 }, children: [
    /* @__PURE__ */ t.jsxs("div", { className: "mb-4 flex min-h-9 items-center gap-2", children: [
      /* @__PURE__ */ t.jsx("div", { className: "min-w-0 flex-1", children: W }),
      i.editing ? /* @__PURE__ */ t.jsxs(S, { size: "sm", variant: "secondary", onPress: () => {
        T(""), y({ mode: "create" });
      }, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ t.jsx(U, { icon: ce, size: 14 }),
        "New section"
      ] }) : /* @__PURE__ */ t.jsxs(S, { size: "sm", variant: "tertiary", onPress: () => re("here"), "aria-label": "Customize this page", children: [
        /* @__PURE__ */ t.jsx(U, { icon: Ee, size: 16 }),
        "Customize"
      ] })
    ] }),
    /* @__PURE__ */ t.jsx(ve, { editor: i, name: R }),
    /* @__PURE__ */ t.jsx(Pe, { children: /* @__PURE__ */ t.jsx(be, { editor: i, page: p, name: R, titleOf: x, has: (e) => u.has(e), arrangeLabel: `Arrange ${v}`, noun: "Cards" }) }),
    D.map((e, n) => {
      var M, V;
      const c = g.find((s) => s.id === e.id), f = B(a, e.id);
      return /* @__PURE__ */ t.jsxs("section", { id: `page-section-${e.id}`, "aria-label": x(e.id), className: "mb-6 scroll-mt-32", children: [
        i.editing || !(c != null && c.bare) ? /* @__PURE__ */ t.jsx(
          je,
          {
            id: e.id,
            title: x(e.id),
            editor: i,
            index: n,
            count: D.length,
            isCustom: f,
            hasVisibilityRules: !!((V = (M = a.sectionRules) == null ? void 0 : M[e.id]) != null && V.length),
            onEditVisibility: () => w({ scope: "section", id: e.id, label: `${x(e.id)} section` }),
            onRename: f ? () => {
              T(x(e.id)), y({ mode: "rename", id: e.id });
            } : void 0,
            onDelete: f ? () => i.update((s) => ue(s, e.id, E)) : void 0
          }
        ) : null,
        e.keys.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "flex min-h-20 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section: open any card’s “⋯” menu and choose Move to section." }) : /* @__PURE__ */ t.jsx(
          Re,
          {
            keys: e.keys,
            sizeOf: te,
            isFull: F,
            isFit: (s) => {
              var o;
              return !!((o = u.get(s)) != null && o.fit);
            },
            renderTile: (s, o) => u.get(s).render(o, F(s)),
            editing: i.editing ? {
              ...Se(i, R, !1, {
                items: E,
                sections: ne,
                currentSection: e.id,
                onEditTile: A,
                hasVisibilityRules: (s) => {
                  var o, $;
                  return !!(($ = (o = a.cardRules) == null ? void 0 : o[s]) != null && $.length);
                },
                onEditVisibility: (s) => w({ scope: "card", id: s, label: R(s) })
              }),
              sizes: (s) => {
                var o;
                return ((o = u.get(s)) == null ? void 0 : o.sizes) ?? [];
              },
              canEditTile: (s) => {
                var o;
                return !!((o = u.get(s)) != null && o.entityId);
              },
              onFull: (s) => i.update((o) => me(o, s))
            } : void 0
          }
        )
      ] }, e.id);
    }),
    i.editing ? /* @__PURE__ */ t.jsx(
      ze,
      {
        pageLabel: v,
        editingDevice: b,
        detectedDevice: q,
        pinnedDevice: X,
        scope: Y,
        mode: i.mode,
        isDirty: i.dirty,
        canUndo: i.canUndo,
        canRedo: i.canRedo,
        onUndo: i.undo,
        onRedo: i.redo,
        onCancel: i.cancel,
        onSave: i.save,
        onReset: i.reset,
        onSelectEditingDevice: N,
        onSetPinnedDevice: J,
        onCopyFrom: i.copyFromDevice,
        onAdminTargetChange: (e) => {
          i.cancel();
        },
        onToggleShare: (e) => {
        },
        onForkToPersonal: () => {
          i.cancel();
        },
        onRevertToShared: () => {
          i.cancel();
        },
        onResetToAuto: () => void i.resetToAuto()
      }
    ) : null,
    /* @__PURE__ */ t.jsx(De, { entityId: z ? ((k = u.get(z)) == null ? void 0 : k.entityId) ?? null : null, isOpen: !!z, onOpenChange: (e) => !e && A(null) }),
    /* @__PURE__ */ t.jsx(
      we,
      {
        isOpen: !!d,
        onOpenChange: (e) => !e && w(null),
        page: "rooms",
        allowActiveOnly: !1,
        targetLabel: (d == null ? void 0 : d.label) ?? "",
        rules: ((O = (d == null ? void 0 : d.scope) === "section" ? a.sectionRules : a.cardRules) == null ? void 0 : O[(d == null ? void 0 : d.id) ?? ""]) ?? [],
        onSave: (e) => {
          d && i.update((n) => d.scope === "section" ? { ...n, sectionRules: _(n.sectionRules, d.id, e) } : { ...n, cardRules: _(n.cardRules, d.id, e) });
        }
      }
    ),
    /* @__PURE__ */ t.jsx(m.Backdrop, { isOpen: !!l, onOpenChange: (e) => !e && y(null), children: /* @__PURE__ */ t.jsx(m.Container, { size: "sm", children: /* @__PURE__ */ t.jsxs(m.Dialog, { "aria-label": (l == null ? void 0 : l.mode) === "rename" ? "Rename section" : "New section", className: "pro", children: [
      /* @__PURE__ */ t.jsx(m.CloseTrigger, {}),
      /* @__PURE__ */ t.jsx(m.Header, { children: /* @__PURE__ */ t.jsx(m.Heading, { children: (l == null ? void 0 : l.mode) === "rename" ? "Rename section" : "New section" }) }),
      /* @__PURE__ */ t.jsx(m.Body, { className: "flex flex-col gap-3 pb-4", children: /* @__PURE__ */ t.jsx(pe, { "aria-label": "Section title", value: P, onChange: T, autoFocus: !0, children: /* @__PURE__ */ t.jsx(K, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ t.jsx(K.Input, { placeholder: "e.g. Front of the house", onKeyDown: (e) => e.key === "Enter" && H() }) }) }) }),
      /* @__PURE__ */ t.jsxs(m.Footer, { children: [
        /* @__PURE__ */ t.jsx(S, { variant: "ghost", onPress: () => y(null), children: "Cancel" }),
        /* @__PURE__ */ t.jsx(S, { variant: "primary", onPress: H, isDisabled: !P.trim(), children: (l == null ? void 0 : l.mode) === "rename" ? "Rename" : "Add" })
      ] })
    ] }) }) })
  ] });
}
export {
  Ve as C,
  Me as w
};
