import { ab as H, ac as N, ad as D, r as w, ae as M, af as z, ag as B, ah as W, ai as q, j as t, h as U, i as G, aj as d, ak as J, al as u, am as K, an as $, ao as Q, ap as h, F as V, k as g, l, aq as X, ar as Y, as as Z, a5 as ee, a3 as te, a as ae, c as se, at as L, au as m, n as ne, p as oe, av as A, a1 as F, aw as ie, ax as re } from "./cards-uD8TN-5a.js";
import { T as le } from "./ControlParts-lduHRmwA.js";
function de({ model: n, itemId: P, onClose: f }) {
  var y;
  const O = H(), { updateConfig: p } = N(), { scope: i, effectiveFavorites: _ } = D(), x = _, [E, v] = w.useState(P ?? null), e = M(n, E) ?? n.favorites[0] ?? ((y = n.floors[0]) == null ? void 0 : y.areas[0]) ?? null, j = z((e == null ? void 0 : e.picture) ?? null), T = B(), { call: C, setOptimistic: R } = W(), I = q("light"), c = w.useMemo(() => e ? I.filter((a) => e.lightIds.includes(a.entity_id)) : [], [e, I]), k = (a) => {
    const s = re(x, a);
    if ((i.activeTarget === "personal" || !i.canEditShared) && i.userId) {
      p({
        userLayouts: { [i.userId]: { ...i.shareEnabled ? { useSharedLayout: !1 } : {}, favoriteAreas: s } }
      });
      return;
    }
    p((o) => ({ rooms: { favoriteAreas: s } }));
  }, b = e && !n.favorites.some((a) => a.areaId === e.areaId) ? [...n.favorites, e] : n.favorites, r = ((e == null ? void 0 : e.lightsOn) ?? 0) > 0;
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
          background: j ? `linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.6)), url("${j}") center / cover` : r ? A.amber : A.teal,
          headline: e ? e.name : "No rooms",
          sub: e ? L(e) : void 0,
          aside: e && e.temperature !== null ? /* @__PURE__ */ t.jsx("span", { className: "text-5xl font-extralight leading-none tracking-tighter tabular-nums", children: $(e.temperature) }) : null,
          onClose: f,
          actions: e ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
            e.totalLights > 0 ? /* @__PURE__ */ t.jsx(F, { icon: h, solid: !r, onPress: () => T.setLights(e, !r), children: r ? "Lights off" : "Lights on" }) : null,
            /* @__PURE__ */ t.jsx(F, { icon: ie, onPress: () => O(e.areaId), children: "Open room" })
          ] }) : null
        }
      ),
      toolbar: b.length > 1 && e ? /* @__PURE__ */ t.jsx(ne, { label: "Room", value: e.areaId, onChange: v, options: b.map((a) => ({ id: a.areaId, label: a.name, icon: m(a) })) }) : null,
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
        c.length > 0 ? /* @__PURE__ */ t.jsx(g, { title: "Lights", aside: `${c.filter((a) => a.state === "on").length} of ${c.length} on`, children: c.map((a) => {
          var S;
          const s = a.state === "on", o = String(((S = a.attributes) == null ? void 0 : S.friendly_name) ?? a.entity_id);
          return /* @__PURE__ */ t.jsx(
            l,
            {
              icon: h,
              tone: s ? "warning" : "default",
              title: o.replace(new RegExp(`^${e.name}\\s+`, "i"), ""),
              subtitle: s ? "On" : "Off",
              trailing: /* @__PURE__ */ t.jsx(
                le,
                {
                  isSelected: s,
                  tone: "warning",
                  label: `${o} ${s ? "on" : "off"}`,
                  onChange: () => {
                    R(a.entity_id, s ? "off" : "on"), C("light", s ? "turn_off" : "turn_on", {}, a.entity_id);
                  }
                }
              )
            },
            a.entity_id
          );
        }) }) : null,
        n.floors.map((a) => /* @__PURE__ */ t.jsx(g, { title: a.name, children: a.areas.map((s) => {
          const o = x.includes(s.areaId);
          return /* @__PURE__ */ t.jsx(
            l,
            {
              icon: m(s),
              tone: s.areaId === e.areaId ? "active" : "default",
              title: s.name,
              subtitle: L(s),
              trailing: /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                s.areaId !== e.areaId ? /* @__PURE__ */ t.jsx(ee, { size: "sm", variant: "ghost", onPress: () => v(s.areaId), className: "h-8 rounded-full px-2.5 text-xs", children: "Show" }) : null,
                /* @__PURE__ */ t.jsx(
                  te,
                  {
                    isIconOnly: !0,
                    size: "sm",
                    isSelected: o,
                    onChange: () => k(s.areaId),
                    "aria-label": `${s.name} favourite`,
                    className: se("size-8 min-w-0 rounded-full", o && "text-[hsl(42_95%_45%)]"),
                    children: /* @__PURE__ */ t.jsx(ae, { icon: d, size: 16 })
                  }
                )
              ] })
            },
            s.areaId
          );
        }) }, a.floorId ?? "none"))
      ] }) : /* @__PURE__ */ t.jsx(G, { icon: d, title: "No rooms yet", text: "Areas from Home Assistant show up here." })
    }
  );
}
export {
  de as default
};
