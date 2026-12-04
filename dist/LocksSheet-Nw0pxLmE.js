import { b2 as x, b3 as a, j as o, N as h, O as m, b4 as l, Q as b, H as r, a1 as p, _ as y, an as j, aa as i, b5 as f, b6 as g, R as I, ae as S, ab as L, B as w, b7 as N, b8 as B, b9 as D } from "./cards-D4xllC4t.js";
import { R as H } from "./RecentEvents-CWBc2X6N.js";
import { g as R } from "./sheetLists-C_TLGBXH.js";
function A({ model: t, onClose: c }) {
  const s = x(t), d = a(t).length > 0, u = R(t.locks, (e) => e.roomName || "Other", ["Other"]), k = (e) => {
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
    h,
    {
      title: "Door locks details",
      onClose: c,
      hero: /* @__PURE__ */ o.jsx(
        y,
        {
          icon: l,
          eyebrow: "Door locks",
          tone: t.total === 0 ? "slate" : t.jammed > 0 ? "danger" : t.unlocked > 0 ? "warning" : "secure",
          headline: t.headline,
          sub: f(t),
          onClose: c,
          actions: d ? /* @__PURE__ */ o.jsx(j, { icon: i, solid: !0, onPress: () => void s.lockAll(), children: a(t).length === 1 ? `Lock ${a(t)[0].shortName}` : `Lock all ${a(t).length}` }) : null
        }
      ),
      children: t.total === 0 ? /* @__PURE__ */ o.jsx(m, { icon: l, title: "No locks yet", text: "Smart locks from Home Assistant show up here." }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        u.map((e) => /* @__PURE__ */ o.jsx(b, { title: e.key, children: e.items.map(k) }, e.key)),
        /* @__PURE__ */ o.jsx(H, { groups: { locks: t.locks.map((e) => e.entityId) } }),
        t.lowBattery > 0 ? /* @__PURE__ */ o.jsxs("p", { className: "flex items-center justify-center gap-1.5 text-xs text-muted", children: [
          /* @__PURE__ */ o.jsx(r, { icon: p, size: 14 }),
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
