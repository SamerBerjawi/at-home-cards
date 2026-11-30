import { ab as p, r as u, j as a, m as y, n as d, ac as n, p as j, a4 as b, x as A, ad as r, ae as h, q as f, a9 as N } from "./cards-aXw9WrXM.js";
import { m as g, g as w, S as C } from "./sheetLists-C_TLGBXH.js";
function $({ model: t, onClose: c }) {
  const m = p(), [s, x] = u.useState(""), S = u.useMemo(() => t.items.filter((e) => g(s, e.name, e.roomName)), [t.items, s]), i = w(S, (e) => e.roomName || "Whole home", ["Whole home"]), v = (e) => {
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
      onClose: c,
      hero: /* @__PURE__ */ a.jsx(
        A,
        {
          icon: n,
          eyebrow: "Scenes",
          background: t.current ? h(t.current.mood, 150) : void 0,
          tone: "violet",
          headline: t.current ? t.current.name : t.totalCount === 0 ? "No scenes" : "No scene active",
          sub: t.current ? `Activated ${r(t.current.lastActivated).toLowerCase()}` : t.totalCount > 0 ? `${t.totalCount} scenes to choose from` : void 0,
          onClose: c
        }
      ),
      toolbar: t.totalCount >= C ? /* @__PURE__ */ a.jsx(b, { value: s, onChange: x, placeholder: "Search scenes or rooms", label: "Search scenes" }) : null,
      children: t.totalCount === 0 ? /* @__PURE__ */ a.jsx(d, { icon: n, title: "No scenes yet", text: "Scenes from Home Assistant show up here." }) : i.length === 0 ? /* @__PURE__ */ a.jsx(d, { icon: n, title: "No scenes match" }) : i.map((e) => /* @__PURE__ */ a.jsx(j, { title: e.key, children: e.items.map(v) }, e.key))
    }
  );
}
export {
  $ as default
};
