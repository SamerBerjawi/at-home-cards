import { j as n, c2 as f, r as d, E as h, bc as c } from "./cards-D4xllC4t.js";
import { L as j } from "./ListCard-DR3Ya6TO.js";
import { C as r } from "./index-B_COlgWA.js";
function C(s, o) {
  return s.filter((e) => e.status === "needs_action" && !o.has(e.uid)).map((e, t) => ({ item: e, order: t })).sort((e, t) => e.item.due && t.item.due ? e.item.due.localeCompare(t.item.due) : e.item.due ? -1 : t.item.due ? 1 : e.order - t.order).map((e) => e.item);
}
function N(s, o) {
  const [e, t] = d.useState([]);
  return d.useEffect(() => {
    if (c.isDemo()) return;
    let i = !0;
    return c.sendRequest("todo/item/list", { entity_id: s }).then((l) => i && t((l == null ? void 0 : l.items) ?? [])).catch(() => {
    }), () => {
      i = !1;
    };
  }, [s, o]), e;
}
function S({ id: s, name: o, state: e, titled: t }) {
  const i = N(s, e), [l, u] = d.useState(/* @__PURE__ */ new Set()), { call: x } = h(), m = C(i, l);
  return /* @__PURE__ */ n.jsxs("li", { className: "flex flex-col", children: [
    t && /* @__PURE__ */ n.jsx("h4", { className: "px-2 pb-0.5 pt-2 text-xs font-semibold text-muted", children: o }),
    m.length === 0 && /* @__PURE__ */ n.jsx("p", { className: "px-2 py-1.5 text-sm text-muted", children: "All done" }),
    m.map((a) => /* @__PURE__ */ n.jsx(
      r,
      {
        isSelected: !1,
        onChange: () => {
          u((p) => new Set(p).add(a.uid)), x("todo", "update_item", { item: a.uid, status: "completed" }, s);
        },
        "aria-label": a.summary,
        className: "w-full",
        children: /* @__PURE__ */ n.jsxs(r.Content, { className: "flex min-h-11 w-full flex-row items-center gap-3 px-2", children: [
          /* @__PURE__ */ n.jsx(r.Control, { className: "border border-[color-mix(in_oklab,var(--foreground)_30%,transparent)]", children: /* @__PURE__ */ n.jsx(r.Indicator, {}) }),
          /* @__PURE__ */ n.jsxs("span", { className: "flex min-w-0 flex-1 flex-col items-start text-left", children: [
            /* @__PURE__ */ n.jsx("span", { className: "truncate text-sm", children: a.summary }),
            a.due && /* @__PURE__ */ n.jsxs("span", { className: "text-xs text-muted", children: [
              "Due ",
              new Date(a.due).toLocaleDateString(void 0, { day: "numeric", month: "short" })
            ] })
          ] })
        ] })
      },
      a.uid
    ))
  ] });
}
function v({ model: s }) {
  var e;
  const o = s.lists.length > 1;
  return /* @__PURE__ */ n.jsx(j, { title: o ? "To-do" : ((e = s.lists[0]) == null ? void 0 : e.name) ?? "To-do", icon: f, empty: s.lists.length === 0 && "Add a to-do list in Home Assistant", children: s.lists.map((t) => /* @__PURE__ */ n.jsx(S, { ...t, titled: o }, t.id)) });
}
export {
  v as default
};
