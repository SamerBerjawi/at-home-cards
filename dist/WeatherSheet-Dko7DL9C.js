import { g as y, aE as k, bA as g, bB as p, bC as a, j as i, J as j, K as C, L as n, a as l, bD as d, c as v, bE as w, bF as N, N as f, aB as m, R as $, X as L, aC as S, bG as P } from "./cards-BmBoi7uw.js";
import { W as M } from "./WindPowerIcon-CSbtZDNv.js";
import { E as W } from "./EyeIcon-yIexdAeB.js";
const I = [
  ["circle", { cx: "12", cy: "13", r: "9", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 3.5V2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M10 2H14", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M14.7728 10.2571C15.5061 10.9837 14.3328 16.8933 13.1289 16.9974C12.1189 17.0848 11.8041 15.0928 11.5914 14.4614C11.3815 13.8383 11.1478 13.6139 10.5298 13.4095C8.95989 12.8901 8.17492 12.6304 8.0195 12.2192C7.60796 11.1304 13.8362 9.32902 14.7728 10.2571Z", stroke: "currentColor", strokeWidth: "1.5", key: "3" }]
], E = [
  ["path", { d: "M12 3.5V2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6.97182 12.2037C8.4559 13.0288 10.1718 13.5 12 13.5C13.8282 13.5 15.5441 13.0288 17.0282 12.2037M6.97182 12.2037C7.52791 7.29323 11.0608 3.5 12 3.5M6.97182 12.2037C5.89285 12.4691 3.38792 12.7 2 11.5C2.94545 6.93552 7.06333 3.5 12 3.5M12 3.5C12.9392 3.5 16.4721 7.29322 17.0282 12.2037M12 3.5C16.9367 3.5 21.0545 6.93552 22 11.5C20.6123 12.7 18.1073 12.4691 17.0282 12.2037", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 13.5V20.5C12 21.3284 11.3284 22 10.5 22C9.67157 22 9 21.3284 9 20.5V20", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
];
function F({ model: e, onClose: c }) {
  var h;
  const x = y((t) => t.setSelectedWeatherEntityId), o = !e.hasEntity && e.daily.length === 0, r = e.hourly.length >= 3, s = r ? e.hourly.slice(0, 12).map((t) => ({ key: t.datetime, label: t.timeLabel, pct: t.precipProb })) : e.daily.slice(0, 7).map((t) => ({ key: t.datetime, label: t.dayShort, pct: t.precipProb })), u = [
    { icon: k, label: "Humidity", value: `${Math.round(e.humidity)}%`, note: e.dewPoint !== void 0 ? `Dew point ${a(e.dewPoint)}` : void 0 },
    ...e.windSpeed !== void 0 ? [{ icon: M, label: "Wind", value: `${Math.round(e.windSpeed)} ${e.windSpeedUnit}`, note: e.windCardinal ? `From the ${e.windCardinal}` : void 0 }] : [],
    ...e.uvIndex !== void 0 ? [{ icon: g, label: "UV index", value: String(Math.round(e.uvIndex)), note: (h = e.uvBadge) == null ? void 0 : h.label }] : [],
    ...e.pressure !== void 0 ? [{ icon: I, label: "Pressure", value: `${Math.round(e.pressure)} ${e.pressureUnit}` }] : [],
    ...e.visibility !== void 0 ? [{ icon: W, label: "Visibility", value: `${Math.round(e.visibility)} ${e.visibilityUnit}` }] : [],
    ...e.cloudCoverage !== void 0 ? [{ icon: p, label: "Clouds", value: `${Math.round(e.cloudCoverage)}%` }] : []
  ];
  return /* @__PURE__ */ i.jsx(
    j,
    {
      title: "Weather details",
      onClose: c,
      hero: /* @__PURE__ */ i.jsx(
        L,
        {
          icon: S,
          eyebrow: e.stationName || "Weather",
          background: P(e.condition, e.isNight),
          headline: o ? "No weather yet" : `${a(e.currentTemp)} ${e.conditionLabel}`,
          sub: o ? void 0 : `Feels like ${a(e.apparentTemp)} · H ${a(e.high)} · L ${a(e.low)}`,
          aside: o ? null : /* @__PURE__ */ i.jsx(l, { icon: d(e.condition, e.isNight), size: 56, className: "text-white/90" }),
          onClose: c
        }
      ),
      toolbar: e.stations.length > 1 && e.entityId ? /* @__PURE__ */ i.jsx($, { label: "Weather station", value: e.entityId, onChange: (t) => x(t), options: e.stations.map((t) => ({ id: t.id, label: `${t.label} · ${t.tempText}` })) }) : null,
      children: o ? /* @__PURE__ */ i.jsx(C, { icon: p, title: "No weather station", text: "Add a weather integration in Home Assistant to see the forecast here." }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        e.hourly.length > 0 ? /* @__PURE__ */ i.jsx(n, { title: "Next hours", aside: e.hourlyPeakPrecipProb > 0 ? `Rain up to ${e.hourlyPeakPrecipProb}%` : void 0, plain: !0, children: /* @__PURE__ */ i.jsx("ol", { "aria-label": "Hourly forecast", className: "pro-surface -mx-0 flex gap-1 overflow-x-auto rounded-[18px] p-2 [scrollbar-width:thin]", children: e.hourly.slice(0, 24).map((t) => /* @__PURE__ */ i.jsxs("li", { className: "flex w-14 shrink-0 flex-col items-center gap-1.5 rounded-xl py-2 text-xs", children: [
          /* @__PURE__ */ i.jsx("span", { className: "text-muted", children: t.timeLabel }),
          /* @__PURE__ */ i.jsx(l, { icon: d(t.condition), size: 20, "aria-label": t.conditionLabel }),
          /* @__PURE__ */ i.jsx("span", { className: "font-semibold tabular-nums", children: a(t.temperature) }),
          /* @__PURE__ */ i.jsxs("span", { className: v("tabular-nums", t.precipProb >= 30 ? "text-[hsl(210_80%_45%)] dark:text-[hsl(205_90%_70%)]" : "text-transparent"), children: [
            t.precipProb,
            "%"
          ] })
        ] }, t.datetime)) }) }) : null,
        s.length > 0 ? /* @__PURE__ */ i.jsx(n, { title: "Chance of rain", aside: r ? "Next 12 hours" : "Next days", plain: !0, children: w(s) ? /* @__PURE__ */ i.jsx("div", { className: "pro-surface rounded-[18px] px-3 py-3", children: /* @__PURE__ */ i.jsx(N, { slots: s, height: 64 }) }) : /* @__PURE__ */ i.jsxs("p", { className: "pro-surface flex items-center justify-center gap-1.5 rounded-[18px] py-3 text-xs text-muted", children: [
          /* @__PURE__ */ i.jsx(l, { icon: E, size: 14 }),
          r ? "No rain expected in the next 12 hours" : "No rain expected in the next days"
        ] }) }) : null,
        e.daily.length > 0 ? /* @__PURE__ */ i.jsx(n, { title: "Next days", children: e.daily.map((t, b) => /* @__PURE__ */ i.jsx(
          f,
          {
            icon: d(t.condition),
            title: b === 0 ? "Today" : t.dayFull,
            subtitle: [t.conditionLabel, t.precipProb >= 20 ? `${t.precipProb}% rain` : null].filter(Boolean).join(" · "),
            trailing: /* @__PURE__ */ i.jsxs("span", { className: "flex items-center gap-2 text-xs tabular-nums", children: [
              /* @__PURE__ */ i.jsx("span", { className: "w-8 text-right text-muted", children: a(t.low) }),
              /* @__PURE__ */ i.jsx("span", { className: "relative h-1.5 w-16 rounded-full bg-default sm:w-24", children: /* @__PURE__ */ i.jsx(
                "span",
                {
                  className: "absolute inset-y-0 rounded-full bg-gradient-to-r from-[hsl(200_80%_60%)] to-[hsl(35_95%_55%)]",
                  style: { left: `${t.rangeStartPct}%`, width: `${Math.max(6, t.rangeWidthPct)}%` }
                }
              ) }),
              /* @__PURE__ */ i.jsx("span", { className: "w-8 font-semibold", children: a(t.high) })
            ] })
          },
          t.datetime
        )) }) : null,
        u.length > 0 ? /* @__PURE__ */ i.jsx(n, { title: "Now", plain: !0, children: /* @__PURE__ */ i.jsx("ul", { className: "grid grid-cols-2 gap-2 sm:grid-cols-3", children: u.map((t) => /* @__PURE__ */ i.jsx(m, { ...t }, t.label)) }) }) : null
      ] })
    }
  );
}
export {
  F as default
};
