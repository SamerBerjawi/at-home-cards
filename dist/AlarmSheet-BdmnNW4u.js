import { g as k, aT as y, aU as S, aV as w, j as s, J as N, K as A, aW as x, L as p, N as r, aX as u, l as n, a as l, aY as v, a9 as g, a8 as c, ac as _, R as L, X as I, aZ as R, c as U, a_ as z, a$ as O } from "./cards-BD6wm4iy.js";
import { R as P } from "./RecentEvents-OFDd070_.js";
function D({ model: a, onClose: d }) {
  const m = k((e) => e.setSelectedAlarmEntityId), b = y(), { actions: i, controller: h, dialogs: f } = S(a), o = w(a), j = a.locks.filter((e) => e.isUnlocked);
  return /* @__PURE__ */ s.jsxs(
    N,
    {
      title: "Alarm details",
      onClose: d,
      hero: /* @__PURE__ */ s.jsx(
        I,
        {
          icon: a.panel ? O(a.state) : x,
          eyebrow: a.panelName || "Alarm",
          background: `linear-gradient(150deg, ${o.from}, ${o.to})`,
          headline: a.panel ? a.stateLabel : "No alarm panel",
          sub: a.panel ? z(a) : void 0,
          onClose: d,
          children: a.panel && a.modes.length > 0 ? /* @__PURE__ */ s.jsx("div", { role: "group", "aria-label": "Alarm mode", className: "mt-3 flex w-full gap-1 rounded-2xl bg-black/25 p-1 ring-1 ring-white/15", children: a.modes.map((e) => {
            const t = e.id === a.currentMode;
            return /* @__PURE__ */ s.jsxs(
              n,
              {
                variant: "ghost",
                isDisabled: h.busy,
                "aria-pressed": t,
                "aria-label": `${e.label}${t ? ", current" : ""}`,
                onPress: () => h.selectMode(e.id),
                className: U("h-14 min-w-0 flex-1 flex-col gap-1 rounded-xl px-1 text-xs font-semibold", t ? "bg-white shadow-md" : "text-white/80 hover:bg-white/10 hover:text-white"),
                style: t ? { color: o.to } : void 0,
                children: [
                  /* @__PURE__ */ s.jsx(l, { icon: R[e.id], size: 17, className: "shrink-0" }),
                  /* @__PURE__ */ s.jsx("span", { className: "w-full truncate text-[11px]", children: e.label })
                ]
              },
              e.id
            );
          }) }) : null
        }
      ),
      toolbar: a.panels.length > 1 && a.panel ? /* @__PURE__ */ s.jsx(
        L,
        {
          label: "Alarm panel",
          value: a.panel.entity_id,
          onChange: (e) => m(e),
          options: a.panels.map((e) => {
            var t;
            return { id: e.entity_id, label: String(((t = e.attributes) == null ? void 0 : t.friendly_name) ?? e.entity_id) };
          })
        }
      ) : null,
      children: [
        a.panel ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx(
            p,
            {
              title: "Doors & windows",
              aside: /* @__PURE__ */ s.jsxs(n, { size: "sm", variant: "ghost", onPress: () => b("openings"), className: "h-6 gap-1 px-1.5 text-xs", children: [
                "All",
                /* @__PURE__ */ s.jsx(l, { icon: v, size: 13 })
              ] }),
              children: a.openingsCount === 0 ? /* @__PURE__ */ s.jsx(r, { icon: u, tone: "success", title: "All closed", subtitle: "Nothing open while you arm" }) : a.openings.slice(0, 5).map((e) => {
                var t;
                return /* @__PURE__ */ s.jsx(r, { icon: u, tone: "warning", title: String(((t = e.attributes) == null ? void 0 : t.friendly_name) ?? e.entity_id), subtitle: "Open" }, e.entity_id);
              })
            }
          ),
          a.locks.length > 0 ? /* @__PURE__ */ s.jsx(
            p,
            {
              title: "Locks",
              aside: j.length > 0 ? /* @__PURE__ */ s.jsxs(n, { size: "sm", variant: "ghost", onPress: () => void i.lockAll(), className: "h-6 gap-1 px-1.5 text-xs", children: [
                /* @__PURE__ */ s.jsx(l, { icon: c, size: 13 }),
                "Lock all"
              ] }) : "All locked",
              children: a.locks.map((e) => /* @__PURE__ */ s.jsx(
                r,
                {
                  icon: e.isUnlocked ? g : c,
                  tone: e.isJammed ? "danger" : e.isUnlocked ? "warning" : "success",
                  title: e.shortName,
                  subtitle: [e.stateLabel, e.roomName].filter(Boolean).join(" · "),
                  trailing: e.isUnlocked ? /* @__PURE__ */ s.jsxs(n, { size: "sm", variant: "primary", onPress: () => void i.setLockState(e.entityId, "lock"), className: "h-8 gap-1.5 rounded-full px-3 text-xs font-semibold", children: [
                    /* @__PURE__ */ s.jsx(l, { icon: c, size: 14 }),
                    "Lock"
                  ] }) : !e.isJammed && !e.isOffline ? /* @__PURE__ */ s.jsx(
                    _,
                    {
                      icon: g,
                      label: "Unlock",
                      ariaLabel: `Unlock ${e.name}`,
                      onConfirm: () => void i.setLockState(e.entityId, "unlock"),
                      fillClassName: "bg-foreground/15",
                      className: "h-8 rounded-full px-3 text-xs font-semibold"
                    }
                  ) : null
                },
                e.entityId
              ))
            }
          ) : null,
          /* @__PURE__ */ s.jsx(P, { title: "Recent events", alarms: [a.panel.entity_id], only: (e) => e.kind === "alarm", empty: "No arming or disarming in the last 24 hours" }, a.panel.entity_id)
        ] }) : /* @__PURE__ */ s.jsx(A, { icon: x, title: "No alarm panel", text: "An alarm_control_panel from Home Assistant shows up here." }),
        f
      ]
    }
  );
}
export {
  D as default
};
