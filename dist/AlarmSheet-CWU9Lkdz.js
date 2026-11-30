import { b as j, aB as y, aC as S, aD as w, j as a, h as N, i as A, aE as p, k as x, l as r, aF as u, a5 as n, a as l, aG as v, K as g, J as c, N as _, n as I, p as L, aH as R, c as z, aI as U, aJ as C } from "./cards-uD8TN-5a.js";
import { R as D } from "./RecentEvents-C3hue4gU.js";
function P({ model: s, onClose: d }) {
  const m = j((e) => e.setSelectedAlarmEntityId), b = y(), { actions: i, controller: h, dialogs: k } = S(s), o = w(s), f = s.locks.filter((e) => e.isUnlocked);
  return /* @__PURE__ */ a.jsxs(
    N,
    {
      title: "Alarm details",
      onClose: d,
      hero: /* @__PURE__ */ a.jsx(
        L,
        {
          icon: s.panel ? C(s.state) : p,
          eyebrow: s.panelName || "Alarm",
          background: `linear-gradient(150deg, ${o.from}, ${o.to})`,
          headline: s.panel ? s.stateLabel : "No alarm panel",
          sub: s.panel ? U(s) : void 0,
          onClose: d,
          children: s.panel && s.modes.length > 0 ? /* @__PURE__ */ a.jsx("div", { role: "group", "aria-label": "Alarm mode", className: "mt-3 flex w-full gap-1 rounded-2xl bg-black/25 p-1 ring-1 ring-white/15", children: s.modes.map((e) => {
            const t = e.id === s.currentMode;
            return /* @__PURE__ */ a.jsxs(
              n,
              {
                variant: "ghost",
                isDisabled: h.busy,
                "aria-pressed": t,
                "aria-label": `${e.label}${t ? ", current" : ""}`,
                onPress: () => h.selectMode(e.id),
                className: z("h-14 min-w-0 flex-1 flex-col gap-1 rounded-xl px-1 text-xs font-semibold", t ? "bg-white shadow-md" : "text-white/80 hover:bg-white/10 hover:text-white"),
                style: t ? { color: o.to } : void 0,
                children: [
                  /* @__PURE__ */ a.jsx(l, { icon: R[e.id], size: 17, className: "shrink-0" }),
                  /* @__PURE__ */ a.jsx("span", { className: "w-full truncate text-[11px]", children: e.label })
                ]
              },
              e.id
            );
          }) }) : null
        }
      ),
      toolbar: s.panels.length > 1 && s.panel ? /* @__PURE__ */ a.jsx(
        I,
        {
          label: "Alarm panel",
          value: s.panel.entity_id,
          onChange: (e) => m(e),
          options: s.panels.map((e) => {
            var t;
            return { id: e.entity_id, label: String(((t = e.attributes) == null ? void 0 : t.friendly_name) ?? e.entity_id) };
          })
        }
      ) : null,
      children: [
        s.panel ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(
            x,
            {
              title: "Doors & windows",
              aside: /* @__PURE__ */ a.jsxs(n, { size: "sm", variant: "ghost", onPress: () => b("openings"), className: "h-6 gap-1 px-1.5 text-xs", children: [
                "All",
                /* @__PURE__ */ a.jsx(l, { icon: v, size: 13 })
              ] }),
              children: s.openingsCount === 0 ? /* @__PURE__ */ a.jsx(r, { icon: u, tone: "success", title: "All closed", subtitle: "Nothing open while you arm" }) : s.openings.slice(0, 5).map((e) => {
                var t;
                return /* @__PURE__ */ a.jsx(r, { icon: u, tone: "warning", title: String(((t = e.attributes) == null ? void 0 : t.friendly_name) ?? e.entity_id), subtitle: "Open" }, e.entity_id);
              })
            }
          ),
          s.locks.length > 0 ? /* @__PURE__ */ a.jsx(
            x,
            {
              title: "Locks",
              aside: f.length > 0 ? /* @__PURE__ */ a.jsxs(n, { size: "sm", variant: "ghost", onPress: () => void i.lockAll(), className: "h-6 gap-1 px-1.5 text-xs", children: [
                /* @__PURE__ */ a.jsx(l, { icon: c, size: 13 }),
                "Lock all"
              ] }) : "All locked",
              children: s.locks.map((e) => /* @__PURE__ */ a.jsx(
                r,
                {
                  icon: e.isUnlocked ? g : c,
                  tone: e.isJammed ? "danger" : e.isUnlocked ? "warning" : "success",
                  title: e.shortName,
                  subtitle: [e.stateLabel, e.roomName].filter(Boolean).join(" · "),
                  trailing: e.isUnlocked ? /* @__PURE__ */ a.jsxs(n, { size: "sm", variant: "primary", onPress: () => void i.setLockState(e.entityId, "lock"), className: "h-8 gap-1.5 rounded-full px-3 text-xs font-semibold", children: [
                    /* @__PURE__ */ a.jsx(l, { icon: c, size: 14 }),
                    "Lock"
                  ] }) : !e.isJammed && !e.isOffline ? /* @__PURE__ */ a.jsx(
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
          /* @__PURE__ */ a.jsx(D, { title: "Recent events", alarms: [s.panel.entity_id], only: (e) => e.kind === "alarm", empty: "No arming or disarming in the last 24 hours" }, s.panel.entity_id)
        ] }) : /* @__PURE__ */ a.jsx(A, { icon: p, title: "No alarm panel", text: "An alarm_control_panel from Home Assistant shows up here." }),
        k
      ]
    }
  );
}
export {
  P as default
};
