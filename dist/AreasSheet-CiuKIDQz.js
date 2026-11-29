import { t as H, v as k, w as D, r as w, x as M, y as z, z as B, C as W, E as G, j as t, D as U, S as q, G as d, I as J, J as u, K, M as $, N as Q, O as h, l as V, a as g, b as l, Q as X, V as Y, W as Z, n as ee, T as te, c as se, X as ne, Y as L, Z as m, d as ae, e as oe, _ as A, k as O, $ as ie, a0 as re } from "./cards-tW7PyNh6.js";
import { T as le } from "./ControlParts-BO_Yu-oj.js";
function de({ model: a, itemId: P, onClose: f }) {
  var y;
  const _ = H(), { updateConfig: x } = k(), { scope: i, effectiveFavorites: E } = D(), p = E, [F, v] = w.useState(P ?? null), e = M(a, F) ?? a.favorites[0] ?? ((y = a.floors[0]) == null ? void 0 : y.areas[0]) ?? null, I = z((e == null ? void 0 : e.picture) ?? null), T = B(), { call: C, setOptimistic: N } = W(), j = G("light"), c = w.useMemo(() => e ? j.filter((s) => e.lightIds.includes(s.entity_id)) : [], [e, j]), R = (s) => {
    const n = re(p, s);
    if ((i.activeTarget === "personal" || !i.canEditShared) && i.userId) {
      x({
        userLayouts: { [i.userId]: { ...i.shareEnabled ? { useSharedLayout: !1 } : {}, favoriteAreas: n } }
      });
      return;
    }
    x((o) => ({ rooms: { favoriteAreas: n } }));
  }, b = e && !a.favorites.some((s) => s.areaId === e.areaId) ? [...a.favorites, e] : a.favorites, r = ((e == null ? void 0 : e.lightsOn) ?? 0) > 0;
  return /* @__PURE__ */ t.jsx(
    U,
    {
      title: "Rooms details",
      onClose: f,
      hero: /* @__PURE__ */ t.jsx(
        oe,
        {
          icon: e ? m(e) : d,
          eyebrow: (e == null ? void 0 : e.floorName) ?? "Rooms",
          background: I ? `linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.6)), url("${I}") center / cover` : r ? A.amber : A.teal,
          headline: e ? e.name : "No rooms",
          sub: e ? L(e) : void 0,
          aside: e && e.temperature !== null ? /* @__PURE__ */ t.jsx("span", { className: "text-5xl font-extralight leading-none tracking-tighter tabular-nums", children: $(e.temperature) }) : null,
          onClose: f,
          actions: e ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
            e.totalLights > 0 ? /* @__PURE__ */ t.jsx(O, { icon: h, solid: !r, onPress: () => T.setLights(e, !r), children: r ? "Lights off" : "Lights on" }) : null,
            /* @__PURE__ */ t.jsx(O, { icon: ie, onPress: () => _(e.areaId), children: "Open room" })
          ] }) : null
        }
      ),
      toolbar: b.length > 1 && e ? /* @__PURE__ */ t.jsx(ae, { label: "Room", value: e.areaId, onChange: v, options: b.map((s) => ({ id: s.areaId, label: s.name, icon: m(s) })) }) : null,
      children: e ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
        /* @__PURE__ */ t.jsxs(J, { children: [
          /* @__PURE__ */ t.jsx(u, { icon: K, label: "Temperature", value: $(e.temperature) }),
          /* @__PURE__ */ t.jsx(u, { icon: Q, label: "Humidity", value: e.humidity === null ? "–" : `${Math.round(e.humidity)}%` }),
          /* @__PURE__ */ t.jsx(u, { icon: h, tone: r ? "warning" : "default", label: "Lights", value: e.totalLights > 0 ? `${e.lightsOn}/${e.totalLights}` : "–" }),
          /* @__PURE__ */ t.jsx(u, { icon: V, label: "Power", value: e.powerWatts > 0 ? `${e.powerWatts} W` : "–" })
        ] }),
        e.mediaPlaying > 0 || e.motion || e.openContacts > 0 ? /* @__PURE__ */ t.jsxs(g, { title: "Going on", children: [
          e.mediaPlaying > 0 ? /* @__PURE__ */ t.jsx(l, { icon: X, tone: "active", title: "Playing", subtitle: `${e.mediaPlaying} player${e.mediaPlaying === 1 ? "" : "s"}` }) : null,
          e.motion ? /* @__PURE__ */ t.jsx(l, { icon: Y, tone: "active", title: "Motion" }) : null,
          e.openContacts > 0 ? /* @__PURE__ */ t.jsx(l, { icon: Z, tone: "warning", title: `${e.openContacts} open`, subtitle: "Doors or windows" }) : null
        ] }) : null,
        c.length > 0 ? /* @__PURE__ */ t.jsx(g, { title: "Lights", aside: `${c.filter((s) => s.state === "on").length} of ${c.length} on`, children: c.map((s) => {
          var S;
          const n = s.state === "on", o = String(((S = s.attributes) == null ? void 0 : S.friendly_name) ?? s.entity_id);
          return /* @__PURE__ */ t.jsx(
            l,
            {
              icon: h,
              tone: n ? "warning" : "default",
              title: o.replace(new RegExp(`^${e.name}\\s+`, "i"), ""),
              subtitle: n ? "On" : "Off",
              trailing: /* @__PURE__ */ t.jsx(
                le,
                {
                  isSelected: n,
                  tone: "warning",
                  label: `${o} ${n ? "on" : "off"}`,
                  onChange: () => {
                    N(s.entity_id, n ? "off" : "on"), C("light", n ? "turn_off" : "turn_on", {}, s.entity_id);
                  }
                }
              )
            },
            s.entity_id
          );
        }) }) : null,
        a.floors.map((s) => /* @__PURE__ */ t.jsx(g, { title: s.name, children: s.areas.map((n) => {
          const o = p.includes(n.areaId);
          return /* @__PURE__ */ t.jsx(
            l,
            {
              icon: m(n),
              tone: n.areaId === e.areaId ? "active" : "default",
              title: n.name,
              subtitle: L(n),
              trailing: /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                n.areaId !== e.areaId ? /* @__PURE__ */ t.jsx(ee, { size: "sm", variant: "ghost", onPress: () => v(n.areaId), className: "h-8 rounded-full px-2.5 text-xs", children: "Show" }) : null,
                /* @__PURE__ */ t.jsx(
                  te,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    isSelected: o,
                    onChange: () => R(n.areaId),
                    "aria-label": `${n.name} favourite`,
                    className: ne("size-8 min-w-0 rounded-full", o && "text-[hsl(42_95%_45%)]"),
                    children: /* @__PURE__ */ t.jsx(se, { icon: d, size: 16 })
                  }
                )
              ] })
            },
            n.areaId
          );
        }) }, s.floorId ?? "none"))
      ] }) : /* @__PURE__ */ t.jsx(q, { icon: d, title: "No rooms yet", text: "Areas from Home Assistant show up here." })
    }
  );
}
export {
  de as default
};
