import { r, d as se, e as oe, g as ae, h as de, v as le, i as U, k as N, j as t, l as j, a as L, m as ce, n as re, t as ue, w as _, M as m, c as me, o as ge, p as pe, q as he } from "./cards-C9ynHw3g.js";
import { u as xe, H as ye, S as ve, R as fe, g as be, T as je } from "./TileEditSheet-DIYbQq2S.js";
import { u as Re, a as Se, D as Ee, P as Ce, V as we, T as ze, I as K } from "./useProEditChrome-ME0whR2j.js";
const Ie = (h, R, g, p) => ({ key: h, section: R, name: g, sizes: ["w"], size: { phone: "w", wide: "w" }, full: !0, fit: !0, render: () => p }), Te = { phone: 430, tablet: 1024, desktop: void 0 }, De = (h) => h;
function Ae({ id: h, label: R, sections: g, cards: p, header: W }) {
  var O, M;
  const { device: q, detected: G, pinned: X, setPinned: J } = Re(), [Q, B] = r.useState(null), f = Q ?? q, { scope: Y } = se(), { currentUser: S } = oe(), Z = ae((e) => e.resolvedEntities), ee = r.useMemo(() => g.map((e) => e.id), [g.map((e) => e.id).join()]), ie = p.map((e) => `${e.key}:${e.section}:${e.size.phone}${e.size.wide}:${e.full ? 1 : 0}`).join("|"), E = r.useMemo(() => p.map(({ key: e, section: n, size: c, full: v }) => ({ key: e, section: n, size: c, full: v })), [ie]), u = r.useMemo(() => new Map(p.map((e) => [e.key, e])), [p]), i = xe("page:" + h, E, f, De, ee), a = i.layout, b = Se((e) => e.setEditingPage);
  r.useEffect(() => b(i.editing ? "page" : null), [i.editing, b]), r.useEffect(() => () => b(null), [b]), r.useEffect(() => {
    i.editing || B(null);
  }, [i.editing]);
  const [C, I] = r.useState(null), [d, w] = r.useState(null), [l, x] = r.useState(null), [z, T] = r.useState(""), D = (e) => {
    var n;
    return ((n = u.get(e)) == null ? void 0 : n.name) ?? e;
  }, y = (e) => {
    var n;
    return N(a, e) ? ge(a, e) : ((n = g.find((c) => c.id === e)) == null ? void 0 : n.title) ?? e;
  }, A = { entities: Z, device: f, user: S ? { id: S.id, isAdmin: S.isAdmin } : null, isActive: !1 }, P = (i.editing ? de(a) : le(a)).map((e) => ({ ...e, keys: e.keys.filter((n) => {
    var c;
    return u.has(n) && (i.editing || U((c = a.cardRules) == null ? void 0 : c[n], A));
  }) })).filter((e) => {
    var n;
    return i.editing ? e.keys.length > 0 || N(a, e.id) : e.keys.length > 0 && U((n = a.sectionRules) == null ? void 0 : n[e.id], A);
  }), ne = P.map((e) => ({ id: e.id, title: y(e.id) })), te = (e) => {
    const n = u.get(e), c = a.sizes[e];
    return n && !n.sizes.includes(c) ? n.sizes[n.sizes.length - 1] : c;
  }, F = (e) => {
    var n;
    return !!((n = a.full) != null && n.includes(e));
  }, k = () => {
    const e = z.trim();
    !e || !l || (i.update((n) => l.mode === "create" ? pe(n, e).layout : he(n, l.id, e)), x(null));
  };
  return /* @__PURE__ */ t.jsxs("div", { className: me("mx-auto w-full @container", i.editing && "pb-24"), style: { maxWidth: i.editing ? Te[f] : void 0 }, children: [
    /* @__PURE__ */ t.jsxs("div", { className: "mb-4 flex min-h-9 items-center gap-2", children: [
      /* @__PURE__ */ t.jsx("div", { className: "min-w-0 flex-1", children: W }),
      i.editing ? /* @__PURE__ */ t.jsxs(j, { size: "sm", variant: "secondary", onPress: () => {
        T(""), x({ mode: "create" });
      }, className: "h-8 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ t.jsx(L, { icon: ce, size: 14 }),
        "New section"
      ] }) : /* @__PURE__ */ t.jsxs(j, { size: "sm", variant: "tertiary", onPress: i.begin, "aria-label": "Customize this page", children: [
        /* @__PURE__ */ t.jsx(L, { icon: Ee, size: 16 }),
        "Customize page"
      ] })
    ] }),
    /* @__PURE__ */ t.jsx(ye, { editor: i, name: D }),
    P.map((e, n) => {
      var V, H;
      const c = g.find((s) => s.id === e.id), v = N(a, e.id);
      return /* @__PURE__ */ t.jsxs("section", { id: `page-section-${e.id}`, "aria-label": y(e.id), className: "mb-6 scroll-mt-32", children: [
        i.editing || !(c != null && c.bare) ? /* @__PURE__ */ t.jsx(
          ve,
          {
            id: e.id,
            title: y(e.id),
            editor: i,
            index: n,
            count: P.length,
            isCustom: v,
            hasVisibilityRules: !!((H = (V = a.sectionRules) == null ? void 0 : V[e.id]) != null && H.length),
            onEditVisibility: () => w({ scope: "section", id: e.id, label: `${y(e.id)} section` }),
            onRename: v ? () => {
              T(y(e.id)), x({ mode: "rename", id: e.id });
            } : void 0,
            onDelete: v ? () => i.update((s) => re(s, e.id, E)) : void 0
          }
        ) : null,
        e.keys.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "flex min-h-20 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section: open any card’s “⋯” menu and choose Move to section." }) : /* @__PURE__ */ t.jsx(
          fe,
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
              ...be(i, D, !1, {
                items: E,
                sections: ne,
                currentSection: e.id,
                onEditTile: I,
                hasVisibilityRules: (s) => {
                  var o, $;
                  return !!(($ = (o = a.cardRules) == null ? void 0 : o[s]) != null && $.length);
                },
                onEditVisibility: (s) => w({ scope: "card", id: s, label: D(s) })
              }),
              sizes: (s) => {
                var o;
                return ((o = u.get(s)) == null ? void 0 : o.sizes) ?? [];
              },
              canEditTile: (s) => {
                var o;
                return !!((o = u.get(s)) != null && o.entityId);
              },
              onFull: (s) => i.update((o) => ue(o, s))
            } : void 0
          }
        )
      ] }, e.id);
    }),
    i.editing ? /* @__PURE__ */ t.jsx(
      Ce,
      {
        pageLabel: R,
        editingDevice: f,
        detectedDevice: G,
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
        onSelectEditingDevice: B,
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
    /* @__PURE__ */ t.jsx(je, { entityId: C ? ((O = u.get(C)) == null ? void 0 : O.entityId) ?? null : null, isOpen: !!C, onOpenChange: (e) => !e && I(null) }),
    /* @__PURE__ */ t.jsx(
      we,
      {
        isOpen: !!d,
        onOpenChange: (e) => !e && w(null),
        page: "rooms",
        allowActiveOnly: !1,
        targetLabel: (d == null ? void 0 : d.label) ?? "",
        rules: ((M = (d == null ? void 0 : d.scope) === "section" ? a.sectionRules : a.cardRules) == null ? void 0 : M[(d == null ? void 0 : d.id) ?? ""]) ?? [],
        onSave: (e) => {
          d && i.update((n) => d.scope === "section" ? { ...n, sectionRules: _(n.sectionRules, d.id, e) } : { ...n, cardRules: _(n.cardRules, d.id, e) });
        }
      }
    ),
    /* @__PURE__ */ t.jsx(m.Backdrop, { isOpen: !!l, onOpenChange: (e) => !e && x(null), children: /* @__PURE__ */ t.jsx(m.Container, { size: "sm", children: /* @__PURE__ */ t.jsxs(m.Dialog, { "aria-label": (l == null ? void 0 : l.mode) === "rename" ? "Rename section" : "New section", className: "pro", children: [
      /* @__PURE__ */ t.jsx(m.CloseTrigger, {}),
      /* @__PURE__ */ t.jsx(m.Header, { children: /* @__PURE__ */ t.jsx(m.Heading, { children: (l == null ? void 0 : l.mode) === "rename" ? "Rename section" : "New section" }) }),
      /* @__PURE__ */ t.jsx(m.Body, { className: "flex flex-col gap-3 pb-4", children: /* @__PURE__ */ t.jsx(ze, { "aria-label": "Section title", value: z, onChange: T, autoFocus: !0, children: /* @__PURE__ */ t.jsx(K, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ t.jsx(K.Input, { placeholder: "e.g. Front of the house", onKeyDown: (e) => e.key === "Enter" && k() }) }) }) }),
      /* @__PURE__ */ t.jsxs(m.Footer, { children: [
        /* @__PURE__ */ t.jsx(j, { variant: "ghost", onPress: () => x(null), children: "Cancel" }),
        /* @__PURE__ */ t.jsx(j, { variant: "primary", onPress: k, isDisabled: !z.trim(), children: (l == null ? void 0 : l.mode) === "rename" ? "Rename" : "Add" })
      ] })
    ] }) }) })
  ] });
}
export {
  Ae as C,
  Ie as w
};
