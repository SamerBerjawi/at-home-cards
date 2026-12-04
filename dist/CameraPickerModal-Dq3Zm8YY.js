import { b as w, d as S, r as g, aS as _, j as e, M as t, aT as k, B as y } from "./cards-D4xllC4t.js";
import { S as i } from "./index-zWgSoB5b.js";
const M = [];
function B({ isOpen: C, onOpenChange: d }) {
  var p, f;
  const { config: l, updateConfig: m } = w(), x = S((s) => s.domainGroups.camera ?? M), r = (p = l.preferences) == null ? void 0 : p.selectedCameras, { all: o, defaultIds: u } = g.useMemo(
    () => {
      var s;
      return _((s = l.cameras) == null ? void 0 : s.sources, x, r);
    },
    [(f = l.cameras) == null ? void 0 : f.sources, x, r]
  ), h = g.useMemo(() => new Set(Array.isArray(r) ? r : u), [r, u]), v = (s) => {
    const a = new Set(h);
    a.has(s) ? a.delete(s) : a.add(s);
    const c = o.map((n) => n.entity_id).filter((n) => a.has(n));
    m({ preferences: { selectedCameras: c } });
  }, b = () => {
    m({ preferences: { selectedCameras: null } });
  };
  return /* @__PURE__ */ e.jsx(t.Backdrop, { isOpen: C, onOpenChange: d, children: /* @__PURE__ */ e.jsx(t.Container, { size: "md", children: /* @__PURE__ */ e.jsxs(t.Dialog, { "aria-label": "Choose cameras", className: "pro", children: [
    /* @__PURE__ */ e.jsx(t.CloseTrigger, {}),
    /* @__PURE__ */ e.jsxs(t.Header, { children: [
      /* @__PURE__ */ e.jsx(t.Heading, { children: "Choose cameras" }),
      /* @__PURE__ */ e.jsx("p", { className: "mt-1 text-xs text-muted", children: "Pick which camera streams show on Overview and Security. Hidden cameras won't stream." })
    ] }),
    /* @__PURE__ */ e.jsx(t.Body, { className: "flex max-h-[60vh] flex-col gap-1 overflow-y-auto py-2", children: o.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "py-4 text-center text-sm text-muted", children: "No camera streams available." }) : o.map((s) => {
      var j;
      const a = s.name || String(((j = s.attributes) == null ? void 0 : j.friendly_name) || s.entity_id), c = k(s), n = s.state === "unavailable" || s.state === "unknown", N = h.has(s.entity_id);
      return /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "flex items-center justify-between gap-3 rounded-xl px-2 py-2 hover:bg-[color-mix(in_srgb,currentColor_5%,transparent)]",
          children: [
            /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ e.jsx("span", { className: "truncate text-sm font-medium", children: a }),
                c ? /* @__PURE__ */ e.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,currentColor_10%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-muted", children: "Map" }) : null,
                n ? /* @__PURE__ */ e.jsx("span", { className: "shrink-0 rounded-full bg-danger/15 px-1.5 py-0.5 text-[10px] font-medium text-danger", children: "Offline" }) : null
              ] }),
              /* @__PURE__ */ e.jsx("p", { className: "truncate font-mono text-[11px] text-muted", children: s.entity_id })
            ] }),
            /* @__PURE__ */ e.jsx(
              i,
              {
                size: "sm",
                isSelected: N,
                onChange: () => v(s.entity_id),
                "aria-label": `Include ${a}`,
                children: /* @__PURE__ */ e.jsx(i.Content, { children: /* @__PURE__ */ e.jsx(i.Control, { children: /* @__PURE__ */ e.jsx(i.Thumb, {}) }) })
              }
            )
          ]
        },
        s.entity_id
      );
    }) }),
    /* @__PURE__ */ e.jsxs(t.Footer, { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx("div", { children: Array.isArray(r) ? /* @__PURE__ */ e.jsx(y, { size: "sm", variant: "ghost", onPress: b, children: "Reset to automatic" }) : null }),
      /* @__PURE__ */ e.jsx(y, { size: "sm", variant: "primary", onPress: () => d(!1), children: "Done" })
    ] })
  ] }) }) });
}
export {
  B as C
};
