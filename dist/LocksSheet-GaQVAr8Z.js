import { aY as h, aZ as a, j as o, E as x, G as m, a_ as c, I as p, a as r, R as y, O as b, ah as j, a4 as i, a$ as f, b0 as g, J as I, a8 as S, a5 as L, l as w, b1 as N, b2 as B, b3 as D } from "./cards-DTdrTi1P.js";
import { R } from "./RecentEvents-D9vZQhW2.js";
import { g as v } from "./sheetLists-C_TLGBXH.js";
function $({ model: t, onClose: l }) {
  const s = h(t), d = a(t).length > 0, u = v(t.locks, (e) => e.roomName || "Other", ["Other"]), k = (e) => {
    const n = g(e);
    return /* @__PURE__ */ o.jsx(
      I,
      {
        icon: D(e),
        tone: n === "jammed" ? "danger" : n === "unlocked" ? "warning" : n === "locked" ? "success" : "default",
        title: e.shortName,
        subtitle: [e.doorOpen ? "Door open" : e.stateLabel, N(e), B(e) ? `battery ${e.batteryPct}%` : null].filter(Boolean).join(" · "),
        trailing: n === "locked" ? /* @__PURE__ */ o.jsx(
          S,
          {
            icon: L,
            label: "Unlock",
            ariaLabel: `Unlock ${e.name}`,
            isPending: s.busy(e.entityId),
            onConfirm: () => void s.unlock(e.entityId),
            fillClassName: "bg-foreground/15",
            className: "h-8 rounded-full px-3 text-xs font-semibold"
          }
        ) : n === "unlocked" ? /* @__PURE__ */ o.jsxs(
          w,
          {
            size: "sm",
            variant: "primary",
            isDisabled: e.doorOpen === !0,
            isPending: s.busy(e.entityId),
            onPress: () => void s.lock(e.entityId),
            className: "h-8 gap-1.5 rounded-full px-3 text-xs font-semibold",
            children: [
              /* @__PURE__ */ o.jsx(r, { icon: i, size: 14 }),
              "Lock"
            ]
          }
        ) : null
      },
      e.entityId
    );
  };
  return /* @__PURE__ */ o.jsx(
    x,
    {
      title: "Door locks details",
      onClose: l,
      hero: /* @__PURE__ */ o.jsx(
        b,
        {
          icon: c,
          eyebrow: "Door locks",
          tone: t.total === 0 ? "slate" : t.jammed > 0 ? "danger" : t.unlocked > 0 ? "warning" : "secure",
          headline: t.headline,
          sub: f(t),
          onClose: l,
          actions: d ? /* @__PURE__ */ o.jsx(j, { icon: i, solid: !0, onPress: () => void s.lockAll(), children: a(t).length === 1 ? `Lock ${a(t)[0].shortName}` : `Lock all ${a(t).length}` }) : null
        }
      ),
      children: t.total === 0 ? /* @__PURE__ */ o.jsx(m, { icon: c, title: "No locks yet", text: "Smart locks from Home Assistant show up here." }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        u.map((e) => /* @__PURE__ */ o.jsx(p, { title: e.key, children: e.items.map(k) }, e.key)),
        /* @__PURE__ */ o.jsx(R, { groups: { locks: t.locks.map((e) => e.entityId) } }),
        t.lowBattery > 0 ? /* @__PURE__ */ o.jsxs("p", { className: "flex items-center justify-center gap-1.5 text-xs text-muted", children: [
          /* @__PURE__ */ o.jsx(r, { icon: y, size: 14 }),
          "Replace the batteries soon: a lock with a flat battery can't be opened from here."
        ] }) : null,
        /* @__PURE__ */ o.jsx("p", { className: "text-center text-xs text-muted", children: "Unlocking needs a press and hold." })
      ] })
    }
  );
}
export {
  $ as default
};
