import { aN as x, aO as n, j as o, m as h, n as m, aP as l, p, a as r, z as y, x as j, a5 as f, O as i, aQ as b, aR as g, q as S, Y as I, Q as L, a9 as w, aS as N, aT as B, aU as D } from "./cards-aXw9WrXM.js";
import { R as O } from "./RecentEvents-CGW28sUL.js";
import { g as P } from "./sheetLists-C_TLGBXH.js";
function U({ model: t, onClose: c }) {
  const s = x(t), d = n(t).length > 0, u = P(t.locks, (e) => e.roomName || "Other", ["Other"]), k = (e) => {
    const a = g(e);
    return /* @__PURE__ */ o.jsx(
      S,
      {
        icon: D(e),
        tone: a === "jammed" ? "danger" : a === "unlocked" ? "warning" : a === "locked" ? "success" : "default",
        title: e.shortName,
        subtitle: [e.doorOpen ? "Door open" : e.stateLabel, N(e), B(e) ? `battery ${e.batteryPct}%` : null].filter(Boolean).join(" · "),
        trailing: a === "locked" ? /* @__PURE__ */ o.jsx(
          I,
          {
            icon: L,
            label: "Unlock",
            ariaLabel: `Unlock ${e.name}`,
            isPending: s.busy(e.entityId),
            onConfirm: () => void s.unlock(e.entityId),
            fillClassName: "bg-foreground/15",
            className: "h-8 rounded-full px-3 text-xs font-semibold"
          }
        ) : a === "unlocked" ? /* @__PURE__ */ o.jsxs(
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
    h,
    {
      title: "Door locks details",
      onClose: c,
      hero: /* @__PURE__ */ o.jsx(
        j,
        {
          icon: l,
          eyebrow: "Door locks",
          tone: t.total === 0 ? "slate" : t.jammed > 0 ? "danger" : t.unlocked > 0 ? "warning" : "secure",
          headline: t.headline,
          sub: b(t),
          onClose: c,
          actions: d ? /* @__PURE__ */ o.jsx(f, { icon: i, solid: !0, onPress: () => void s.lockAll(), children: n(t).length === 1 ? `Lock ${n(t)[0].shortName}` : `Lock all ${n(t).length}` }) : null
        }
      ),
      children: t.total === 0 ? /* @__PURE__ */ o.jsx(m, { icon: l, title: "No locks yet", text: "Smart locks from Home Assistant show up here." }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        u.map((e) => /* @__PURE__ */ o.jsx(p, { title: e.key, children: e.items.map(k) }, e.key)),
        /* @__PURE__ */ o.jsx(O, { groups: { locks: t.locks.map((e) => e.entityId) } }),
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
  U as default
};
