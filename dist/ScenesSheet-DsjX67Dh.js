import { a7 as p, r as u, j as a, h as y, i as d, a8 as n, k as j, a0 as A, p as b, a9 as r, aa as h, l as f, a5 as N } from "./cards-uD8TN-5a.js";
import { m as g, g as w, S as C } from "./sheetLists-C_TLGBXH.js";
function $({ model: t, onClose: i }) {
  const m = p(), [s, S] = u.useState(""), x = u.useMemo(() => t.items.filter((e) => g(s, e.name, e.roomName)), [t.items, s]), c = w(x, (e) => e.roomName || "Whole home", ["Whole home"]), v = (e) => {
    var l;
    const o = ((l = t.current) == null ? void 0 : l.entityId) === e.entityId;
    return /* @__PURE__ */ a.jsx(
      f,
      {
        media: /* @__PURE__ */ a.jsx("span", { "aria-hidden": !0, className: "size-9 shrink-0 rounded-xl shadow-sm", style: { background: h(e.mood) } }),
        title: e.shortName,
        subtitle: o ? `Active · ${r(e.lastActivated)}` : r(e.lastActivated),
        trailing: /* @__PURE__ */ a.jsx(
          N,
          {
            size: "sm",
            variant: o ? "tertiary" : "secondary",
            onPress: () => m.activate(e),
            "aria-label": `${o ? "Run again" : "Activate"} ${e.name}`,
            className: "h-8 rounded-full px-3 text-xs font-semibold",
            children: o ? "Run again" : "Activate"
          }
        )
      },
      e.entityId
    );
  };
  return /* @__PURE__ */ a.jsx(
    y,
    {
      title: "Scenes details",
      onClose: i,
      hero: /* @__PURE__ */ a.jsx(
        b,
        {
          icon: n,
          eyebrow: "Scenes",
          background: t.current ? h(t.current.mood, 150) : void 0,
          tone: "violet",
          headline: t.current ? t.current.name : t.totalCount === 0 ? "No scenes" : "No scene active",
          sub: t.current ? `Activated ${r(t.current.lastActivated).toLowerCase()}` : t.totalCount > 0 ? `${t.totalCount} scenes to choose from` : void 0,
          onClose: i
        }
      ),
      toolbar: t.totalCount >= C ? /* @__PURE__ */ a.jsx(A, { value: s, onChange: S, placeholder: "Search scenes or rooms", label: "Search scenes" }) : null,
      children: t.totalCount === 0 ? /* @__PURE__ */ a.jsx(d, { icon: n, title: "No scenes yet", text: "Scenes from Home Assistant show up here." }) : c.length === 0 ? /* @__PURE__ */ a.jsx(d, { icon: n, title: "No scenes match" }) : c.map((e) => /* @__PURE__ */ a.jsx(j, { title: e.key, children: e.items.map(v) }, e.key))
    }
  );
}
export {
  $ as default
};
