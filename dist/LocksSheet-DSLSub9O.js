import { aK as h, aL as n, j as o, h as x, i as m, aM as c, k as p, a as r, t as y, p as j, a1 as f, J as i, aN as b, aO as g, l as I, N as L, K as S, a5 as N, aP as w, aQ as B, aR as D } from "./cards-uD8TN-5a.js";
import { R as P } from "./RecentEvents-C3hue4gU.js";
import { g as R } from "./sheetLists-C_TLGBXH.js";
function A({ model: t, onClose: l }) {
  const s = h(t), d = n(t).length > 0, u = R(t.locks, (e) => e.roomName || "Other", ["Other"]), k = (e) => {
    const a = g(e);
    return /* @__PURE__ */ o.jsx(
      I,
      {
        icon: D(e),
        tone: a === "jammed" ? "danger" : a === "unlocked" ? "warning" : a === "locked" ? "success" : "default",
        title: e.shortName,
        subtitle: [e.doorOpen ? "Door open" : e.stateLabel, w(e), B(e) ? `battery ${e.batteryPct}%` : null].filter(Boolean).join(" · "),
        trailing: a === "locked" ? /* @__PURE__ */ o.jsx(
          L,
          {
            icon: S,
            label: "Unlock",
            ariaLabel: `Unlock ${e.name}`,
            isPending: s.busy(e.entityId),
            onConfirm: () => void s.unlock(e.entityId),
            fillClassName: "bg-foreground/15",
            className: "h-8 rounded-full px-3 text-xs font-semibold"
          }
        ) : a === "unlocked" ? /* @__PURE__ */ o.jsxs(
          N,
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
        j,
        {
          icon: c,
          eyebrow: "Door locks",
          tone: t.total === 0 ? "slate" : t.jammed > 0 ? "danger" : t.unlocked > 0 ? "warning" : "secure",
          headline: t.headline,
          sub: b(t),
          onClose: l,
          actions: d ? /* @__PURE__ */ o.jsx(f, { icon: i, solid: !0, onPress: () => void s.lockAll(), children: n(t).length === 1 ? `Lock ${n(t)[0].shortName}` : `Lock all ${n(t).length}` }) : null
        }
      ),
      children: t.total === 0 ? /* @__PURE__ */ o.jsx(m, { icon: c, title: "No locks yet", text: "Smart locks from Home Assistant show up here." }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        u.map((e) => /* @__PURE__ */ o.jsx(p, { title: e.key, children: e.items.map(k) }, e.key)),
        /* @__PURE__ */ o.jsx(P, { groups: { locks: t.locks.map((e) => e.entityId) } }),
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
  A as default
};
