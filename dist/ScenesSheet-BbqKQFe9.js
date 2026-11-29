import { o as p, r as u, j as o, D as y, S as d, p as n, a as j, i as b, e as A, s as r, q as h, b as f, n as N } from "./cards-tW7PyNh6.js";
import { m as g, g as w, S as C } from "./sheetLists-C_TLGBXH.js";
function $({ model: t, onClose: i }) {
  const m = p(), [s, S] = u.useState(""), x = u.useMemo(() => t.items.filter((e) => g(s, e.name, e.roomName)), [t.items, s]), c = w(x, (e) => e.roomName || "Whole home", ["Whole home"]), v = (e) => {
    var l;
    const a = ((l = t.current) == null ? void 0 : l.entityId) === e.entityId;
    return /* @__PURE__ */ o.jsx(
      f,
      {
        media: /* @__PURE__ */ o.jsx("span", { "aria-hidden": !0, className: "size-9 shrink-0 rounded-xl shadow-sm", style: { background: h(e.mood) } }),
        title: e.shortName,
        subtitle: a ? `Active · ${r(e.lastActivated)}` : r(e.lastActivated),
        trailing: /* @__PURE__ */ o.jsx(
          N,
          {
            size: "sm",
            variant: a ? "tertiary" : "secondary",
            onPress: () => m.activate(e),
            "aria-label": `${a ? "Run again" : "Activate"} ${e.name}`,
            className: "h-8 rounded-full px-3 text-xs font-semibold",
            children: a ? "Run again" : "Activate"
          }
        )
      },
      e.entityId
    );
  };
  return /* @__PURE__ */ o.jsx(
    y,
    {
      title: "Scenes details",
      onClose: i,
      hero: /* @__PURE__ */ o.jsx(
        A,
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
      toolbar: t.totalCount >= C ? /* @__PURE__ */ o.jsx(b, { value: s, onChange: S, placeholder: "Search scenes or rooms", label: "Search scenes" }) : null,
      children: t.totalCount === 0 ? /* @__PURE__ */ o.jsx(d, { icon: n, title: "No scenes yet", text: "Scenes from Home Assistant show up here." }) : c.length === 0 ? /* @__PURE__ */ o.jsx(d, { icon: n, title: "No scenes match" }) : c.map((e) => /* @__PURE__ */ o.jsx(j, { title: e.key, children: e.items.map(v) }, e.key))
    }
  );
}
export {
  $ as default
};
