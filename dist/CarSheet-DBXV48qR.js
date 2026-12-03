import { a2 as C, a3 as w, a4 as v, j as t, N as S, O as I, a5 as d, Q as i, R as a, A as $, a6 as L, a0 as N, a7 as u, F as y, a8 as g, a9 as O, aa as c, ab as x, ac as h, X as T, H as D, _ as M, ad as P, ae as p, af as j, ag as W, ah as A, ai as H, aj as U } from "./cards-DgYK5OvA.js";
import { C as R } from "./Clock01Icon-C3kZ5xpy.js";
const n = (e) => /* @__PURE__ */ t.jsx("span", { className: "text-sm font-medium tabular-nums", children: e });
function E({ model: e, onClose: r }) {
  const o = C(e), { ref: k, isDark: b } = w(), f = e.modeLabel === "Cooling down" || e.outdoorTemp !== null && e.outdoorTemp > 24, l = v(e);
  return /* @__PURE__ */ t.jsx(
    S,
    {
      title: `${e.name} details`,
      onClose: r,
      hero: /* @__PURE__ */ t.jsx(
        M,
        {
          icon: U(e),
          eyebrow: e.name,
          background: e.hasCar ? H(e) : void 0,
          headline: e.hasCar ? e.modeLabel : "No car",
          sub: e.hasCar ? A(e) : void 0,
          aside: e.hasCar ? /* @__PURE__ */ t.jsxs("p", { className: "text-right text-4xl font-extralight leading-none tracking-tighter tabular-nums", children: [
            e.socPct ?? "–",
            "%",
            /* @__PURE__ */ t.jsx("span", { className: "mt-1 block text-xs font-normal tracking-normal text-white/85", children: l })
          ] }) : null,
          onClose: r,
          actions: e.hasCar ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
            e.controls.climateId ? /* @__PURE__ */ t.jsx(
              p,
              {
                icon: f ? W : h,
                label: e.climateOn ? "Stop climate" : "Start climate",
                ariaLabel: `${e.climateOn ? "Stop" : "Start"} ${e.name} climate`,
                isPending: o.busy === "climate",
                isDisabled: e.mode === "driving",
                onConfirm: () => void o.toggleClimate(),
                className: j
              }
            ) : null,
            e.controls.lockId ? /* @__PURE__ */ t.jsx(
              p,
              {
                icon: e.locked ? x : c,
                label: e.locked ? "Unlock" : "Lock",
                ariaLabel: `${e.locked ? "Unlock" : "Lock"} ${e.name}`,
                isPending: o.busy === "lock",
                isDisabled: e.mode === "driving",
                onConfirm: () => void o.setLocked(!e.locked),
                className: j
              }
            ) : null
          ] }) : null,
          children: e.hasCar ? /* @__PURE__ */ t.jsx("div", { className: "mt-2 max-w-xs", children: /* @__PURE__ */ t.jsx(P, { m: e, ink: "light" }) }) : null
        }
      ),
      children: e.hasCar ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
        e.alerts.length > 0 || e.ota.state !== "none" ? /* @__PURE__ */ t.jsxs(i, { title: "Needs attention", children: [
          e.alerts.map((s) => /* @__PURE__ */ t.jsx(a, { icon: $, tone: s.tone, title: s.text }, s.id)),
          e.ota.state !== "none" ? /* @__PURE__ */ t.jsx(a, { icon: L, tone: "active", title: e.ota.state === "installing" ? "Installing a software update" : "Software update ready", subtitle: e.ota.text ?? void 0 }) : null
        ] }) : null,
        /* @__PURE__ */ t.jsxs(i, { title: "Battery", children: [
          /* @__PURE__ */ t.jsx(a, { icon: N, title: "Charge", trailing: n(`${e.socPct ?? "–"}%${e.targetPct !== null ? ` of ${e.targetPct}%` : ""}`) }),
          l ? /* @__PURE__ */ t.jsx(a, { icon: u, title: "Range", trailing: n(l) }) : null,
          /* @__PURE__ */ t.jsx(
            a,
            {
              icon: y,
              title: e.pluggedIn ? "Plugged in" : "Not plugged in",
              subtitle: e.chargeKW ? `${e.chargeKW} kW${e.chargeMinutesLeft ? ` · full in ${g(e.chargeMinutesLeft)}` : ""}` : void 0
            }
          )
        ] }),
        e.location.lat !== null && e.location.lon !== null ? /* @__PURE__ */ t.jsx(
          i,
          {
            title: e.mode === "driving" ? "Where it is now" : e.location.isHome ? "At home" : `At ${e.location.place}`,
            aside: e.mode === "driving" ? void 0 : e.location.sinceText ?? void 0,
            plain: !0,
            children: /* @__PURE__ */ t.jsx("div", { ref: k, className: "relative h-48 overflow-hidden rounded-[18px]", children: /* @__PURE__ */ t.jsx(O, { m: e, dark: b, always: !0, className: "absolute inset-0" }) })
          }
        ) : null,
        /* @__PURE__ */ t.jsxs(i, { title: "Car", children: [
          /* @__PURE__ */ t.jsx(a, { icon: e.locked ? c : x, tone: e.locked ? "success" : "warning", title: "Doors", trailing: n(e.locked ? "Locked" : "Unlocked") }),
          /* @__PURE__ */ t.jsx(a, { icon: d, tone: e.windowsClosed ? "default" : "warning", title: "Windows", trailing: n(e.windowsClosed ? "Closed" : e.openWindows.length ? e.openWindows.join(", ") : "Open") }),
          e.cabinTemp !== null ? /* @__PURE__ */ t.jsx(
            a,
            {
              icon: h,
              tone: e.climateOn ? "active" : "default",
              title: e.climateOn ? "Climate on" : "Cabin",
              subtitle: e.climateOn && e.climateMinutesLeft ? `${g(e.climateMinutesLeft)} left` : void 0,
              trailing: n(`${Math.round(e.cabinTemp)}${e.tempUnit}`)
            }
          ) : null,
          e.mode === "driving" && e.speed !== null ? /* @__PURE__ */ t.jsx(a, { icon: u, title: "Speed", trailing: n(`${Math.round(e.speed)} ${e.speedUnit}`) }) : null,
          e.odometer !== null ? /* @__PURE__ */ t.jsx(a, { icon: T, title: "Odometer", trailing: n(`${Math.round(e.odometer).toLocaleString()} ${e.odometerUnit}`) }) : null,
          e.updatedAgoText ? /* @__PURE__ */ t.jsx(a, { icon: R, title: "Last update", trailing: /* @__PURE__ */ t.jsx("span", { className: "text-sm text-muted", children: e.updatedAgoText }) }) : null
        ] }),
        /* @__PURE__ */ t.jsxs("p", { className: "flex items-center justify-center gap-1.5 text-xs text-muted", children: [
          /* @__PURE__ */ t.jsx(D, { icon: c, size: 13 }),
          "Climate and the doors need a press and hold."
        ] })
      ] }) : /* @__PURE__ */ t.jsx(I, { icon: d, title: "No car yet", text: "Set up your car under Mobility in Settings to see it here." })
    }
  );
}
export {
  E as default
};
