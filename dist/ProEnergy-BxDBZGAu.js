import { d as fe, y as He, r as w, s as Re, z as Be, dP as Fe, j as r, aR as ze, a0 as We, c as _, ba as pe, H as E, S as Ee, dQ as Ke, F as Ue, B as Te, A as Ge, u as Ve, bc as ie } from "./cards-DgYK5OvA.js";
import { u as qe } from "./pageHeaderContext-CxoQbK1U.js";
import { u as Xe, f as Je, c as Qe, a as Ye, t as Ze } from "./useEnergyData-DDLMVYoY.js";
import { u as et } from "./useMinuteTick-Dyw_iAdp.js";
import { C as d, f as x, a as N, b as tt, r as Le, c as rt, B as nt, d as j, F as at, M as st, D as ot, S as Q, e as lt, g as it, h as ct, i as Y, j as ut, k as F, l as Ae, m as dt, n as mt, P as ft, o as gt, p as pt, q as ht, H as xt, s as yt } from "./parts-ChaJB6de.js";
import { A as wt } from "./AreaChart-DmbAuEt9.js";
import { S as bt } from "./SolarForecastBarChart-vhwRS4EP.js";
import { P as Oe } from "./Plug01Icon-COkwvIHg.js";
import { l as vt } from "./line-Da0rCYHN.js";
import { m as be } from "./monotone-BhAif8yO.js";
import { d as jt } from "./area-DLQtCxoA.js";
import { P as Nt } from "./PowerSourcesAreaChart-BRPIET8A.js";
import { C as kt } from "./Clock01Icon-C3kZ5xpy.js";
import { B as ce } from "./Boxed-CDOk2Tj2.js";
import { C as St } from "./CustomPage-D0ZJzHMI.js";
import { S as B, L as $t, A as J, R as Mt } from "./Refresh01Icon-BzjzwwYl.js";
import { R as It } from "./RefreshIcon-CI2wbMT6.js";
const $ = 36e5, f = (e) => Math.round(e * 100) / 100, Z = (e) => {
  const t = typeof e == "number" ? e : typeof e == "string" ? Number.parseFloat(e) : NaN;
  return Number.isFinite(t) ? t : null;
}, v = (e) => !e || e.state === "unavailable" || e.state === "unknown" ? null : Z(e.state), z = (e) => {
  var t;
  return String(((t = e == null ? void 0 : e.attributes) == null ? void 0 : t.unit_of_measurement) ?? "").toLowerCase();
};
function Pe(e) {
  const t = Object.keys(e).filter((n) => n.startsWith("sensor."));
  return t.find((n) => /co2_intensity|carbon_intensity|grid_carbon/.test(n) && v(e[n]) !== null) ?? t.find((n) => /gco2/.test(z(e[n]).replace(/\s|eq|\//g, "")) && v(e[n]) !== null) ?? null;
}
function Ct(e) {
  return Object.keys(e).find((t) => t.startsWith("sensor.") && /fossil_fuel_percentage|grid_fossil_fuel/.test(t) && v(e[t]) !== null) ?? null;
}
function _t(e, t) {
  const n = [...((t == null ? void 0 : t.gridImport) ?? []).map((s) => s.priceEntity), ...(t == null ? void 0 : t.allPriceEntityIds) ?? []].find((s) => !!s && !!e[s]);
  return n || (Object.keys(e).find((s) => {
    const a = e[s].attributes ?? {};
    return s.startsWith("sensor.") && (Array.isArray(a.raw_today) || Array.isArray(a.today) && a.today.length >= 24 || /nordpool|electricity_price|tibber_price/.test(s));
  }) ?? null);
}
function De(e) {
  var n;
  if (((n = e.attributes) == null ? void 0 : n.price_in_cents) === !0) return 0.01;
  const t = z(e);
  return /^(ct|c|cents?|öre|ore|p)\b|^(ct|c|p)\//.test(t) ? 0.01 : 1;
}
function Et(e, t) {
  const n = Array.from({ length: 24 }, () => []);
  if (!e) return n.map(() => null);
  const s = De(e), a = e.attributes ?? {}, o = (l, c) => {
    const u = Z(c), m = Math.floor((l - t) / $);
    u !== null && m >= 0 && m < 24 && n[m].push(u * s);
  }, i = Array.isArray(a.raw_today) ? a.raw_today : a.today;
  if (Array.isArray(i))
    if (i.every((l) => typeof l == "number" || typeof l == "string")) {
      const l = i.length % 24 === 0 && i.length > 0 ? i.length / 24 : 0;
      l && i.forEach((c, u) => o(t + Math.floor(u / l) * $, c));
    } else
      for (const l of i) {
        if (!l || typeof l != "object") continue;
        const c = Date.parse(String(l.start ?? l.startsAt ?? l.start_time ?? l.time ?? ""));
        Number.isFinite(c) && o(c, l.value ?? l.total ?? l.price);
      }
  return n.map((l) => l.length ? l.reduce((c, u) => c + u, 0) / l.length : null);
}
function Tt(e, t) {
  const n = t.filter((a) => a !== null).sort((a, o) => a - o);
  if (e === null || n.length < 6) return null;
  const s = (a) => n[Math.min(n.length - 1, Math.floor(a * n.length))];
  return e <= s(1 / 3) ? "low" : e >= s(2 / 3) ? "high" : "normal";
}
function Lt(e, t) {
  var c;
  if (!e) return null;
  const n = (u) => {
    var m;
    return Date.parse(String(((m = e.attributes) == null ? void 0 : m[u]) ?? ""));
  };
  let s = n("next_rising"), a = n("next_setting");
  if (!Number.isFinite(s) || !Number.isFinite(a)) return null;
  const o = e.state === "above_horizon", i = new Date(t);
  i.setHours(0, 0, 0, 0);
  const l = i.getTime() + 24 * $;
  return o && s >= l && (s -= 24 * $), !o && a >= l && (a -= 24 * $), { up: o, elevation: Z((c = e.attributes) == null ? void 0 : c.elevation) ?? 0, rising: s, setting: a };
}
function At(e) {
  const t = Object.keys(e).find((s) => s.startsWith("sensor.") && /energy_production_tomorrow$|forecast_tomorrow$/.test(s) && v(e[s]) !== null);
  if (!t) return null;
  const n = v(e[t]);
  return f(z(e[t]) === "wh" ? n / 1e3 : n);
}
function Ot(e, t, n, s) {
  const a = e.map((c) => ({ t: c.timestamp, v: Z(c.state) })).filter((c) => c.v !== null).sort((c, u) => c.t - u.t), o = Math.floor((n - t) / $);
  let i = null, l = 0;
  return Array.from({ length: 24 }, (c, u) => {
    if (u > o) return null;
    if (u === o && s !== null) return Math.round(s);
    const m = t + (u + 1) * $, b = [];
    for (; l < a.length && a[l].t < m; )
      a[l].t >= t + u * $ && b.push(a[l].v), i = a[l].v, l++;
    const M = b.length ? b.reduce((k, S) => k + S, 0) / b.length : i;
    return M === null ? null : Math.round(M);
  });
}
function Pt(e, t) {
  const n = Object.keys(e).find((s) => s.startsWith("sensor.") && /(rated|usable|battery)_capacity|capacity_battery/.test(s) && /k?wh/.test(z(e[s])) && (v(e[s]) ?? 0) > 0);
  if (n) {
    const s = v(e[n]);
    return f(z(e[n]) === "wh" ? s / 1e3 : s);
  }
  return Math.max(10, f(t.batteryCharge), f(t.batteryDischarge));
}
function Dt(e, t, n) {
  if (t === null) return e.map(() => null);
  const s = e.map(() => null);
  let a = t;
  for (let o = e.length - 1; o >= 0; o--)
    e[o].future || (s[o] = Math.round(Math.min(100, Math.max(0, a))), a -= (e[o].batteryIn - e[o].batteryOut) / n * 100);
  return s;
}
const Ht = [
  ["ev", /\b(ev|car|tesla|wallbox|charger|zappi|easee|go-?e|vehicle|auto)\b/i],
  ["heat", /heat ?pump|heating|boiler|furnace|radiator|warmtepomp|wärmepumpe|air ?con|hvac|\bac\b/i],
  ["water", /water heater|hot water|geyser|immersion|cylinder/i],
  ["kitchen", /oven|fridge|freezer|dishwasher|kitchen|cooktop|hob|stove|microwave|kettle|coffee/i],
  ["laundry", /wash|dryer|laundry/i],
  ["media", /\btv\b|television|media|console|playstation|xbox|sonos|speaker|audio/i],
  ["office", /office|desk|computer|\bpc\b|monitor|server|nas|router|network|printer/i]
], Rt = (e) => {
  var t;
  return ((t = Ht.find(([, n]) => n.test(e))) == null ? void 0 : t[0]) ?? "other";
};
function Bt(e, t, n) {
  const s = t == null ? void 0 : t[e], o = (s != null && s.device_id ? Object.values(t ?? {}).filter((c) => c.device_id === s.device_id && c.entity_id !== e) : []).find((c) => {
    var u, m;
    return c.domain === "sensor" && (((u = c.attributes) == null ? void 0 : u.device_class) === "power" || /^k?w$/i.test(String(((m = c.attributes) == null ? void 0 : m.unit_of_measurement) ?? "")));
  });
  if (!o) return 0;
  const i = n[o.entity_id], l = v(i);
  return l === null ? 0 : Math.max(0, z(i) === "kw" ? l : l / 1e3);
}
function ve(e, t) {
  return {
    used: f(e.homeConsumption),
    solar: f(e.solar),
    gridIn: f(e.gridImport),
    gridOut: f(e.gridExport),
    batteryIn: f(e.batteryCharge),
    batteryOut: f(e.batteryDischarge),
    cost: f(t.gridImportCost - t.gridExportCompensation),
    exportCredit: f(t.gridExportCompensation),
    selfSufficiency: Math.round(Math.min(100, Math.max(0, e.selfSufficiencyPercentage)))
  };
}
const Ft = {
  week: (e) => new Date(e).toLocaleDateString([], { weekday: "short" }),
  month: (e) => String(new Date(e).getDate()),
  year: (e) => new Date(e).toLocaleDateString([], { month: "short" })
};
function ue(e, t, n) {
  if (!e) return [];
  const s = e.totals.gridImport > 0.01 ? e.financials.gridImportCost / e.totals.gridImport : 0;
  return e.buckets.filter((a) => a.startMs <= n).map((a) => ({ label: Ft[t](a.startMs), used: f(a.homeConsumption), solar: f(a.solar), gridIn: f(a.gridImport), gridOut: f(a.gridExport), cost: f(a.gridImport * s) }));
}
function je(e, t, n, s) {
  if (!(e === "gas" ? t.hasGas : t.hasWater)) return null;
  const o = (l) => e === "gas" ? l.gasUsage : l.waterUsage, i = (e === "gas" ? t.totals.gasUnit : t.totals.waterUnit) || (e === "gas" ? "m³" : "L");
  return {
    kind: e,
    unit: i,
    today: f(e === "gas" ? t.totals.gasUsage : t.totals.waterUsage),
    cost: f(e === "gas" ? t.financials.gasCost : t.financials.waterCost),
    week: ((n == null ? void 0 : n.buckets) ?? []).filter((l) => l.startMs <= s).slice(-7).map((l) => f(o(l)))
  };
}
function zt(e) {
  const t = e["sensor.energy_information_lifetime_co2_emission_reduction"], n = v(e["sensor.energy_information_lifetime_equivalent_tree_planted"]), s = v(t);
  if ((s ?? 0) <= 0 && (n ?? 0) <= 0) return null;
  const a = s === null ? 0 : /^(t|ton|tons|tonnes?)$/.test(z(t).trim()) ? s * 1e3 : s;
  return { lifetimeKwh: Math.round(a / 0.4), co2AvoidedKg: Math.round(a), trees: n === null ? 0 : Math.round(n * 10) / 10 };
}
const Wt = 5 * 6e4;
function Kt(e, t, n) {
  const s = (e ?? []).filter((o) => o.startMs >= t && o.startMs < t + 864e5).sort((o, i) => o.startMs - i.startMs);
  if (s.length < 200) return null;
  const a = (o, i) => i || o === void 0 || !Number.isFinite(o) ? 0 : f(Math.max(0, o) * 12);
  return s.map((o) => {
    const i = o.startMs + Wt > n;
    return { at: o.startMs, solar: a(o.solar, i), home: a(o.homeConsumption, i), gridIn: a(o.gridImport, i), gridOut: a(o.gridExport, i), batteryIn: a(o.batteryCharge, i), batteryOut: a(o.batteryDischarge, i), future: i };
  });
}
function Ut(e) {
  var te, re;
  const { now: t, day: n, periods: s, realtime: a, states: o } = e, i = new Date(t);
  i.setHours(0, 0, 0, 0);
  const l = i.getTime(), c = _t(o, e.ids), u = c ? o[c] : void 0, m = Et(u, l), b = Math.min(23, Math.max(0, Math.floor((t - l) / $))), M = ((re = (te = e.ids) == null ? void 0 : te.gridImport.find((g) => Z(g.fixedPrice) !== null)) == null ? void 0 : re.fixedPrice) ?? null, k = m[b] ?? (u && v(u) !== null ? f(v(u) * De(u)) : M), S = Pe(o), P = S ? v(o[S]) : null, T = S ? Ot(e.co2History ?? [], l, t, P) : Array.from({ length: 24 }, () => null), D = Ct(o), H = n.hasSolar && n.buckets.some((g) => g.solarForecast !== null), G = (g) => n.buckets.find((y) => y.startMs >= g && y.startMs < g + $), V = Array.from({ length: 24 }, (g, y) => {
    const L = new Date(i.getFullYear(), i.getMonth(), i.getDate(), y).getTime(), p = G(L), ne = L > t, O = (we) => ne || we === void 0 ? 0 : f(we);
    return {
      at: L,
      solar: O(p == null ? void 0 : p.solar),
      home: O(p == null ? void 0 : p.homeConsumption),
      gridIn: O(p == null ? void 0 : p.gridImport),
      gridOut: O(p == null ? void 0 : p.gridExport),
      batteryIn: O(p == null ? void 0 : p.batteryCharge),
      batteryOut: O(p == null ? void 0 : p.batteryDischarge),
      price: m[y],
      co2: T[y],
      forecast: H && (p == null ? void 0 : p.solarForecast) != null ? f(p.solarForecast) : H ? 0 : null,
      future: ne
    };
  }), I = n.hasBattery, q = I && a.batterySoC !== null ? Math.round(Math.min(100, Math.max(0, a.batterySoC))) : null, W = I ? Pt(o, n.totals) : 0, ee = I ? Dt(V, q, W) : V.map(() => null), R = V.map((g, y) => ({ ...g, soc: ee[y] })), X = n.totals.solarForecastTotal, le = Math.min(1, Math.max(0, (t - R[b].at) / $)), h = R.reduce((g, y, L) => g + (L > b ? y.forecast ?? 0 : L === b ? (y.forecast ?? 0) * (1 - le) : 0), 0), A = Kt(n.powerBuckets, l, t), K = ve(n.totals, n.financials), C = (g) => s[g] ? ve(s[g].totals, s[g].financials) : K, U = n.devices.filter((g) => Number.isFinite(g.kwh) && g.kwh > 5e-3).map((g) => ({ id: g.statId, name: g.name, kind: Rt(g.name), power: f(Bt(g.statId, e.resolvedEntities, o)), today: f(g.kwh) }));
  return {
    now: t,
    currency: e.currency,
    live: {
      solar: n.hasSolar ? f(Math.max(0, a.solarPowerKW)) : null,
      home: f(Math.max(0, a.homeConsumptionKW)),
      grid: n.hasGrid ? f(a.gridPowerKW) : null,
      battery: I ? f(-a.batteryPowerKW) : null,
      soc: q
    },
    battery: I ? { capacity: W } : null,
    grid: {
      price: k === null ? null : f(k),
      priceLevel: Tt(k, m),
      co2: P === null ? null : Math.round(P),
      fossil: D ? Math.round(v(o[D])) : null
    },
    sun: Lt(o["sun.sun"], t),
    forecast: n.hasSolar && (X !== null || H) ? { today: f(X ?? R.reduce((g, y) => g + (y.forecast ?? 0), 0)), remaining: f(h), tomorrow: At(o) } : null,
    today: R,
    ...A ? { power: A } : {},
    totals: { day: K, week: C("week"), month: C("month"), year: C("year") },
    history: { week: ue(s.week, "week", t), month: ue(s.month, "month", t), year: ue(s.year, "year", t) },
    devices: U,
    gas: je("gas", n, s.week, t),
    water: je("water", n, s.week, t),
    impact: zt(o)
  };
}
const Gt = [
  { id: "week", period: "7d" },
  { id: "month", period: "month" },
  { id: "year", period: "year" }
], Ne = 10 * 6e4;
function Vt() {
  const e = Xe({ autoRefreshIntervalMs: 3e5 }), { states: t, resolvedEntities: n, areas: s, floors: a, isLiveMode: o, connectionStatus: i } = fe(
    He((h) => ({ states: h.states, resolvedEntities: h.resolvedEntities, areas: h.areas, floors: h.floors, isLiveMode: h.isLiveMode, connectionStatus: h.connectionStatus }))
  ), l = et(6e4), [c, u] = w.useState(0), [m, b] = w.useState({}), [M, k] = w.useState([]), S = e.loadState === "ready" && e.preferences !== null && e.resolvedEntityIds !== null, { preferences: P, resolvedEntityIds: T, currency: D } = e;
  w.useEffect(() => {
    if (!S || !P || !T || T.allStatisticIds.length === 0) return;
    let h = !1;
    const A = async () => {
      try {
        const C = await Je(void 0, T.allStatisticIds), U = /* @__PURE__ */ new Date(), te = await Promise.all(
          Gt.map(async ({ id: re, period: g }) => {
            const y = Qe(g, U), L = new Date(y.start).getTime(), p = new Date(y.end).getTime(), ne = await Ye(void 0, T.allStatisticIds, g, U, void 0, void 0, !1, y.periodType), O = Ze(P, ne, C ?? {}, null, {
              currencySymbol: D,
              periodType: y.periodType,
              daysInPeriod: Math.max(1, Math.round((p - L) / 864e5)),
              states: fe.getState().states ?? {},
              startTimeMs: L,
              endTimeMs: p
            });
            return [re, O];
          })
        );
        h || b(Object.fromEntries(te));
      } catch (C) {
        console.warn("[Energy] Could not load week, month and year statistics", C);
      }
    };
    A();
    const K = window.setInterval(() => void A(), Ne);
    return () => {
      h = !0, window.clearInterval(K);
    };
  }, [S, P, T, D, c]);
  const H = w.useMemo(() => Pe(t), [t]);
  w.useEffect(() => {
    if (!H) return;
    let h = !1;
    const A = () => {
      const C = /* @__PURE__ */ new Date();
      C.setHours(0, 0, 0, 0), Fe(H, C.toISOString()).then((U) => {
        h || k(U);
      }).catch(() => {
      });
    };
    A();
    const K = window.setInterval(A, Ne);
    return () => {
      h = !0, window.clearInterval(K);
    };
  }, [H, c]);
  const G = w.useMemo(() => Date.now(), [l, e.model, e.realtime]), V = w.useMemo(
    () => Ut({ now: G, currency: D, day: e.model, periods: m, realtime: e.realtime, states: t, resolvedEntities: n, ids: T, co2History: M }),
    [G, D, e.model, m, e.realtime, t, n, T, M]
  ), I = Re((h) => h.publish), q = w.useRef(""), W = w.useMemo(() => Be({ ...e, resolvedEntities: n, areas: s, floors: a }), [e, n, s, a]);
  w.useEffect(() => {
    const h = JSON.stringify(W);
    h !== q.current && (q.current = h, I({ model: W }));
  }, [W, I]), w.useEffect(() => {
    I({ load: e.loadState, setPeriod: e.setPeriod });
  }, [e.loadState, e.setPeriod, I]);
  const ee = !o || i === "connected", R = w.useRef(Date.now());
  ee && e.hasLoadedInitial && (R.current = G);
  const X = e.refresh, le = w.useCallback(() => {
    X(), u((h) => h + 1);
  }, [X]);
  return {
    home: V,
    loading: !e.hasLoadedInitial && e.loadState !== "unconfigured" && e.loadState !== "error",
    notSetUp: e.loadState === "unconfigured",
    offline: (!ee || e.loadState === "error") && e.hasLoadedInitial,
    failed: e.loadState === "error" && !e.hasLoadedInitial,
    lastSeen: R.current,
    refresh: le
  };
}
const de = (e) => new Date(e).toLocaleTimeString([], { hour: "2-digit" }), ke = (e) => e < 1 ? `${Math.round(e * 60)} min` : `${e.toFixed(1)} h`;
function qt({ home: e, height: t }) {
  const { list: n, untracked: s } = Le(e), a = Math.max(6, Math.floor(t / 30)), o = [...n.slice(0, a - 1).map((l) => ({ id: l.id, name: l.name, icon: ot[l.kind], kwh: l.today, power: l.power })), { id: "rest", name: "Everything else", icon: Oe, kwh: s, power: 0 }], i = Math.max(...o.map((l) => l.kwh), 0.1);
  return /* @__PURE__ */ r.jsx("ul", { className: "flex flex-col gap-2.5", children: o.map((l) => /* @__PURE__ */ r.jsxs("li", { className: "flex items-center gap-2.5", children: [
    /* @__PURE__ */ r.jsx(E, { icon: l.icon, size: 15, className: "shrink-0 text-muted" }),
    /* @__PURE__ */ r.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-baseline justify-between gap-2 text-sm", children: [
        /* @__PURE__ */ r.jsx("span", { className: "truncate", children: l.name }),
        /* @__PURE__ */ r.jsxs("span", { className: "shrink-0 tabular-nums text-muted", children: [
          l.power > 0.03 ? /* @__PURE__ */ r.jsx("span", { className: "mr-2 font-medium text-[var(--accent)]", children: N(l.power) }) : null,
          x(l.kwh)
        ] })
      ] }),
      /* @__PURE__ */ r.jsx("div", { "aria-hidden": !0, className: "mt-1 h-1.5 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", children: /* @__PURE__ */ r.jsx("div", { className: "h-full rounded-full", style: { width: `${l.kwh / i * 100}%`, background: l.id === "rest" ? "color-mix(in oklab, var(--foreground) 25%, transparent)" : "var(--accent)" } }) })
    ] })
  ] }, l.id)) });
}
function Xt(e, t) {
  const n = e.totals.day, s = e.currency;
  if (t === "solar" && e.live.solar !== null) {
    const a = e.forecast, o = Math.max(...e.today.filter((l) => !l.future).map((l) => l.solar), 0), i = a && a.today ? Math.round(n.solar / a.today * 100) : null;
    return {
      icon: ze,
      color: d.solar,
      title: "Solar",
      note: `${N(e.live.solar)} now`,
      hero: { value: x(n.solar), label: "made today", color: d.solar },
      sentence: [i !== null ? `${x(n.solar)} so far, ${i}% of today’s forecast.` : `${x(n.solar)} so far.`, a && a.remaining >= 0.1 ? `About ${x(a.remaining)} more before sunset.` : a && a.tomorrow !== null ? `${x(a.tomorrow)} expected tomorrow.` : ""].join(" ").trim(),
      stats: [
        ...a ? [{ label: a.remaining >= 0.1 ? "Still expected" : "Forecast was", value: x(a.remaining >= 0.1 ? a.remaining : a.today) }, ...a.tomorrow !== null ? [{ label: "Tomorrow", value: x(a.tomorrow) }] : []] : [],
        { label: "Best hour", value: x(o) }
      ],
      chart: (l) => /* @__PURE__ */ r.jsx(bt, { data: e.today.filter((c, u) => u >= 5 && u <= 21).map((c) => ({ label: de(c.at), solar: c.future ? 0 : c.solar, forecast: c.forecast })), height: l, ariaLabel: "Solar today against the forecast" })
    };
  }
  if (t === "battery" && e.battery && e.live.soc !== null) {
    const a = e.live.battery ?? 0, o = tt(e), i = a > 0.03 ? (100 - e.live.soc) / 100 * e.battery.capacity / a : null;
    return {
      icon: We,
      color: d.battery,
      title: "Battery",
      note: a > 0.03 ? `Charging ${N(a)}` : a < -0.03 ? `Giving ${N(a)}` : "Idle",
      hero: { value: `${e.live.soc}%`, label: `${x(e.live.soc / 100 * e.battery.capacity)} of ${x(e.battery.capacity)}`, color: d.battery },
      sentence: a > 0.03 ? `Charging at ${N(a)}, full in about ${ke(i ?? 0)}.` : o !== null ? `Powering the home at ${N(a)}, about ${ke(o)} left at this rate.` : `Idle at ${e.live.soc}%.`,
      stats: [
        { label: "Charged today", value: x(n.batteryIn) },
        { label: "Gave back", value: x(n.batteryOut) }
      ],
      chart: (l) => /* @__PURE__ */ r.jsx(wt, { data: e.today.filter((c) => !c.future && c.soc !== null).map((c) => ({ label: de(c.at), value: c.soc ?? 0 })), height: l, accentColor: d.battery, formatValue: (c) => `${Math.round(c)}%`, ariaLabel: "Battery charge today" })
    };
  }
  if (t === "devices" && e.devices.length) {
    const { list: a, untracked: o } = Le(e), i = a.filter((c) => c.power > 0.03), l = a[0];
    return {
      icon: Oe,
      color: "var(--accent)",
      title: "Devices",
      note: i.length ? `${i.length} running now` : "Nothing big running",
      hero: { value: x(l.today), label: `${l.name}, the most today` },
      sentence: `${i.length ? `${i.length} running now, ${N(i.reduce((c, u) => c + u.power, 0))} together. ` : ""}${l.name} used the most today.`,
      stats: [
        { label: "Tracked", value: x(a.reduce((c, u) => c + u.today, 0)) },
        { label: "Everything else", value: x(o) }
      ],
      chart: (c) => /* @__PURE__ */ r.jsx(qt, { home: e, height: c }),
      list: !0
    };
  }
  if (t === "costs") {
    const a = e.today.filter((o) => !o.future).map((o) => ({ label: de(o.at), value: Math.max(0, o.gridIn * (o.price ?? 0.21) - o.gridOut * 0.08) }));
    return {
      icon: rt,
      color: "var(--foreground)",
      title: "Costs",
      note: "Today",
      hero: { value: j(n.cost, s), label: n.exportCredit ? `after ${j(n.exportCredit, s)} export credit` : "today" },
      sentence: `${j(n.cost, s)} today${n.exportCredit ? ` after ${j(n.exportCredit, s)} of export credit` : ""}. ${j(e.totals.month.cost, s)} so far this month.`,
      stats: [
        { label: "Grid", value: j(n.cost + n.exportCredit, s), color: d.grid },
        ...n.exportCredit ? [{ label: "Export credit", value: j(-n.exportCredit, s), color: d.export }] : [],
        { label: "This month", value: j(e.totals.month.cost, s) }
      ],
      chart: (o) => /* @__PURE__ */ r.jsx(nt, { data: a, height: o, accentColor: d.grid, formatValue: (i) => j(i, s), ariaLabel: "Cost by hour today" })
    };
  }
  if (t === "utilities" && (e.gas || e.water)) {
    const a = e.gas, o = e.water, i = a ?? o, l = i.week.reduce((u, m) => u + m, 0) / i.week.length, c = i.today / l;
    return {
      icon: at,
      color: a ? d.gas : d.water,
      title: a && o ? "Gas & water" : a ? "Gas" : "Water",
      note: "Today",
      hero: { value: `${i.today} ${i.unit}`, label: `${i.kind}, ${j(i.cost, s)}`, color: a ? d.gas : d.water },
      sentence: `${[a ? `${a.today} m³ of gas (${j(a.cost, s)})` : null, o ? `${o.today} m³ of water (${j(o.cost, s)})` : null].filter(Boolean).join(" and ")} today, ${c < 0.9 ? "less than" : c > 1.1 ? "more than" : "about"} a usual day this week.`,
      stats: [a && o ? { label: "Water", value: `${o.today} m³`, color: d.water } : null, { label: "Week", value: `${i.week.reduce((u, m) => u + m, 0).toFixed(1)} m³ ${i.kind}` }, { label: "Cost today", value: j(((a == null ? void 0 : a.cost) ?? 0) + ((o == null ? void 0 : o.cost) ?? 0), s) }].filter((u) => u !== null),
      chart: (u) => /* @__PURE__ */ r.jsx("div", { className: _("grid gap-4", a && o && "grid-cols-2"), children: [a, o].filter((m) => m !== null).map((m) => /* @__PURE__ */ r.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ r.jsx(st, { values: m.week, color: m.kind === "gas" ? d.gas : d.water, height: Math.max(32, u - 18) }),
        /* @__PURE__ */ r.jsxs("span", { className: "text-[11px] text-muted", children: [
          m.kind === "gas" ? "Gas" : "Water",
          ", last 7 days"
        ] })
      ] }, m.kind)) })
    };
  }
  if (t === "impact" && e.impact) {
    const a = e.impact;
    return {
      icon: pe,
      color: d.clean,
      title: "Lifetime impact",
      hero: { value: `${(a.co2AvoidedKg / 1e3).toFixed(1)} t`, label: "CO₂ avoided", color: d.clean },
      sentence: `Since the panels went up they made ${x(a.lifetimeKwh)}, avoiding ${(a.co2AvoidedKg / 1e3).toFixed(1)} t of CO₂: like planting ${a.trees} trees.`,
      stats: [
        { label: "Made", value: x(a.lifetimeKwh), color: d.solar },
        { label: "Like planting", value: `${a.trees} trees` }
      ],
      chart: null
    };
  }
  return null;
}
function he({ s: e }) {
  return /* @__PURE__ */ r.jsxs("header", { className: "flex items-baseline gap-2", children: [
    /* @__PURE__ */ r.jsx(E, { icon: e.icon, size: 17, className: "shrink-0 translate-y-0.5", style: { color: e.color } }),
    /* @__PURE__ */ r.jsx("h3", { className: "text-lg font-light", children: e.title }),
    e.note ? /* @__PURE__ */ r.jsx("span", { className: "ml-auto truncate text-sm text-muted", children: e.note }) : null
  ] });
}
const xe = ({ title: e, children: t }) => /* @__PURE__ */ r.jsx("section", { "aria-label": e, className: "@container pro-surface flex min-w-0 flex-col gap-4 rounded-[26px] p-5", children: t });
function Jt({ s: e }) {
  return /* @__PURE__ */ r.jsxs(xe, { title: e.title, children: [
    /* @__PURE__ */ r.jsx(he, { s: e }),
    /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("p", { className: "text-[34px] font-light leading-10 tracking-tight tabular-nums", style: { color: e.hero.color }, children: e.hero.value }),
      /* @__PURE__ */ r.jsx("p", { className: "truncate text-sm text-muted", children: e.hero.label })
    ] }),
    e.stats.length ? /* @__PURE__ */ r.jsx("div", { className: "grid gap-3", style: { gridTemplateColumns: `repeat(${e.stats.length}, minmax(0, 1fr))` }, children: e.stats.map((t) => /* @__PURE__ */ r.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ r.jsx("p", { className: "truncate text-xs text-muted", children: t.label }),
      /* @__PURE__ */ r.jsx("p", { className: "truncate text-[15px] tabular-nums", style: { color: t.color }, children: t.value })
    ] }, t.label)) }) : null,
    e.chart ? /* @__PURE__ */ r.jsx("div", { className: _(!e.list && "mt-auto"), children: e.chart(96) }) : null
  ] });
}
function Qt({ s: e }) {
  const t = [{ label: e.hero.label, value: e.hero.value, color: e.hero.color }, ...e.stats];
  return /* @__PURE__ */ r.jsxs(xe, { title: e.title, children: [
    /* @__PURE__ */ r.jsx(he, { s: e }),
    e.chart ? e.chart(160) : /* @__PURE__ */ r.jsx("p", { className: "text-[34px] font-light leading-10 tracking-tight tabular-nums", style: { color: e.hero.color }, children: e.hero.value }),
    /* @__PURE__ */ r.jsx("div", { className: "mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] pt-3", children: (e.chart ? t : e.stats).map((n) => /* @__PURE__ */ r.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ r.jsx("p", { className: "text-[15px] tabular-nums", style: { color: n.color }, children: n.value }),
      /* @__PURE__ */ r.jsx("p", { className: "max-w-40 truncate text-xs text-muted", children: n.label })
    ] }, n.label)) })
  ] });
}
function Yt({ s: e }) {
  return /* @__PURE__ */ r.jsxs(xe, { title: e.title, children: [
    /* @__PURE__ */ r.jsx(he, { s: e }),
    /* @__PURE__ */ r.jsx("p", { className: "text-[19px] font-light leading-7", children: e.sentence }),
    e.chart ? e.chart(84) : null,
    /* @__PURE__ */ r.jsx("dl", { className: "mt-auto flex flex-col", children: e.stats.map((t) => /* @__PURE__ */ r.jsxs("div", { className: "flex items-baseline justify-between gap-3 border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] py-2 text-sm", children: [
      /* @__PURE__ */ r.jsx("dt", { className: "text-muted", children: t.label }),
      /* @__PURE__ */ r.jsx("dd", { className: "tabular-nums", style: { color: t.color }, children: t.value })
    ] }, t.label)) })
  ] });
}
const Zt = ["solar", "battery", "devices", "costs", "utilities", "impact"];
function ye(e) {
  return Object.fromEntries(
    Zt.map((t) => [
      t,
      function({ home: s }) {
        const a = Xt(s, t);
        return a ? /* @__PURE__ */ r.jsx(e, { s: a }) : null;
      }
    ])
  );
}
const er = ye(Jt), tr = ye(Qt);
ye(Yt);
const Se = (e) => e.today.filter((t) => !t.future);
function rr(e) {
  var i;
  const { live: t } = e, n = t.grid ?? 0, s = t.battery ?? 0, a = (l) => Se(e).map(l);
  return [
    t.solar !== null ? { id: "solar", label: "Solar", value: N(t.solar), doing: t.solar > 0.03 ? "making" : (i = e.sun) != null && i.up ? "barely making" : "sun down", color: d.solar, icon: Q.solar, curve: a((l) => l.solar) } : null,
    { id: "home", label: "Home", value: N(t.home), doing: "using", color: "var(--foreground)", icon: Q.home, curve: a((l) => l.home) },
    { id: "grid", label: "Grid", value: N(n), doing: n > 0.03 ? "buying" : n < -0.03 ? "selling" : "balanced", color: n < -0.03 ? d.export : d.grid, icon: Q.grid, curve: a((l) => l.gridIn - l.gridOut) },
    t.battery !== null ? { id: "battery", label: "Battery", value: t.soc !== null ? `${t.soc}%` : N(t.battery), doing: s > 0.03 ? `charging ${N(s)}` : s < -0.03 ? `giving ${N(s)}` : "idle", color: d.battery, icon: Q.battery, curve: Se(e).map((l) => l.soc ?? 0) } : null
  ].filter((l) => l !== null);
}
function nr({ home: e, width: t, className: n }) {
  const s = lt(e), a = t < 500;
  return /* @__PURE__ */ r.jsxs("div", { className: _("min-w-0", n), children: [
    /* @__PURE__ */ r.jsxs("p", { className: "flex items-center gap-2 text-sm text-muted", children: [
      /* @__PURE__ */ r.jsx("span", { className: "size-2 rounded-full", style: { background: it[s.source] } }),
      "Right now"
    ] }),
    /* @__PURE__ */ r.jsx("h2", { className: _("mt-0.5 font-light tracking-tight", a ? "text-[24px] leading-8" : "text-[34px] leading-10"), children: s.title }),
    /* @__PURE__ */ r.jsx("p", { className: _("text-muted", a ? "text-[13px]" : "text-sm"), children: s.detail })
  ] });
}
function ar({ home: e, width: t }) {
  const n = rr(e), s = t < 500, a = t < 720;
  return /* @__PURE__ */ r.jsxs("section", { "aria-label": "Right now", className: "flex flex-col gap-5 px-1", children: [
    /* @__PURE__ */ r.jsx(nr, { home: e, width: t }),
    /* @__PURE__ */ r.jsx("div", { className: "grid gap-y-4", style: { gridTemplateColumns: `repeat(${a ? 2 : n.length}, minmax(0, 1fr))` }, children: n.map((o, i) => /* @__PURE__ */ r.jsxs("div", { className: _("flex min-w-0 flex-col gap-0.5", (a ? i % 2 : i) > 0 && "border-l border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] pl-4", a ? i % 2 === 0 && "pr-4" : "pr-4"), children: [
      /* @__PURE__ */ r.jsxs("span", { className: "inline-flex items-center gap-1.5 text-sm text-muted", children: [
        /* @__PURE__ */ r.jsx(E, { icon: o.icon, size: 15, style: { color: o.color } }),
        o.label
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "flex min-w-0 items-center gap-3", children: [
        /* @__PURE__ */ r.jsx("span", { className: _("shrink-0 font-light tabular-nums tracking-tight", s ? "text-[26px] leading-8" : "text-[32px] leading-10"), style: { color: o.id === "home" ? void 0 : o.color }, children: o.value }),
        /* @__PURE__ */ r.jsx("span", { className: _("min-w-0 flex-1", s ? "max-w-12" : "max-w-24"), children: /* @__PURE__ */ r.jsx(sr, { values: o.curve, color: o.id === "home" ? "var(--foreground)" : o.color, inline: !0 }) })
      ] }),
      /* @__PURE__ */ r.jsx("span", { className: "truncate text-xs text-muted", children: o.doing })
    ] }, o.id)) })
  ] });
}
function sr({ values: e, color: t, inline: n }) {
  if (e.length < 2) return null;
  const s = 100, a = 28, o = Math.min(0, ...e), i = Math.max(...e, o + 0.1), l = e.map((m, b) => [b / (e.length - 1) * s, a - (m - o) / (i - o) * a]), c = vt().curve(be)(l) ?? "", u = jt().curve(be).y0(a)(l) ?? "";
  return /* @__PURE__ */ r.jsxs("svg", { viewBox: `0 0 ${s} ${a}`, preserveAspectRatio: "none", className: _("w-full overflow-visible", n ? "h-6" : "h-7"), "aria-hidden": !0, children: [
    n ? null : /* @__PURE__ */ r.jsx("path", { d: u, fill: t, opacity: 0.14 }),
    /* @__PURE__ */ r.jsx("path", { d: c, fill: "none", stroke: t, strokeWidth: n ? 1.8 : 1.6, vectorEffect: "non-scaling-stroke", strokeLinejoin: "round", strokeLinecap: "round" }),
    n ? null : /* @__PURE__ */ r.jsx("circle", { cx: l[l.length - 1][0], cy: l[l.length - 1][1], r: 2.4, fill: t })
  ] });
}
const se = 28, oe = 14, ge = 14, or = 22, lr = { price: "#e0533a", co2: "#8a6a52" }, $e = "#e8b33c", ir = (e, t, n, s) => {
  const a = e === null || n === t ? 0.5 : (e - t) / (n - t);
  return a < 0.5 ? `color-mix(in oklch, ${$e} ${Math.round(a * 200)}%, ${d.clean})` : `color-mix(in oklch, ${lr[s]} ${Math.round((a - 0.5) * 200)}%, ${$e})`;
};
function cr({ home: e }) {
  const t = [
    e.live.solar !== null ? { c: d.solar, t: "Solar" } : null,
    { c: d.grid, t: "Grid" },
    e.today.some((n) => n.gridOut > 0) ? { c: d.export, t: "Sent back" } : null,
    e.battery ? { c: d.battery, t: "Battery" } : null
  ].filter((n) => n !== null);
  return /* @__PURE__ */ r.jsxs("p", { className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted", children: [
    t.map((n) => /* @__PURE__ */ r.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ r.jsx("span", { className: "size-2 rounded-full", style: { background: n.c } }),
      n.t
    ] }, n.t)),
    /* @__PURE__ */ r.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ r.jsx("span", { className: "w-3 border-t border-dashed border-[var(--foreground)]" }),
      "Home"
    ] })
  ] });
}
const ur = (e, t) => {
  const n = e.today.map((s) => s[t]).filter((s) => s !== null);
  return n.length ? { lo: Math.min(...n), hi: Math.max(...n) } : null;
}, dr = (e) => Math.max(0, e.today.findIndex((t) => t.at <= e.now && t.at + 36e5 > e.now)), ae = (e) => `calc(${se}px + (100% - ${se + oe}px) * ${e})`;
function mr({ home: e, children: t }) {
  return /* @__PURE__ */ r.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
    /* @__PURE__ */ r.jsx("h3", { className: "text-lg font-light", children: "Today" }),
    t ?? /* @__PURE__ */ r.jsx("p", { className: "text-sm text-muted", children: new Date(e.now).toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" }) })
  ] });
}
function fr({ home: e, width: t }) {
  return /* @__PURE__ */ r.jsx(ft, { home: e, period: "day", width: t, className: "border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] pt-4" });
}
function gr({ home: e, label: t }) {
  return /* @__PURE__ */ r.jsx("div", { "aria-hidden": !0, className: "pointer-events-none absolute bottom-0 w-px bg-[color-mix(in_oklab,var(--foreground)_45%,transparent)]", style: { left: ae(Y(e, e.now)), top: ge - 4 }, children: t ? /* @__PURE__ */ r.jsx("span", { className: "absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[var(--foreground)] px-1.5 text-[10px] font-medium leading-4 text-[var(--background)]", children: "Now" }) : null });
}
const pr = (e) => {
  var n;
  const t = gt(e);
  return (n = e.power) != null && n.length ? { width: `calc(100% * 24 / ${t})` } : { marginLeft: `calc(-100% / ${2 * t})`, width: `calc(100% * 24 / ${t})` };
};
function Me({ home: e, kind: t, height: n = 10 }) {
  const s = ur(e, t);
  if (!s) return null;
  const a = dr(e);
  return /* @__PURE__ */ r.jsx("div", { className: "overflow-hidden rounded-full", style: { height: n }, children: /* @__PURE__ */ r.jsx("div", { className: "flex h-full gap-px", style: pr(e), children: e.today.map((o, i) => /* @__PURE__ */ r.jsx("span", { title: `${F(o.at)} · ${t === "price" ? Ae(o.price ?? 0, e.currency) : `${o.co2} g/kWh`}`, className: "flex-1", style: { background: ir(o[t], s.lo, s.hi, t), opacity: i < a ? 0.4 : 1 } }, o.at)) }) });
}
function me({ icon: e, color: t, label: n, children: s }) {
  return /* @__PURE__ */ r.jsxs("div", { className: "relative", style: { paddingLeft: se, paddingRight: oe }, "aria-label": n, children: [
    /* @__PURE__ */ r.jsx(E, { icon: e, size: 13, className: "absolute left-1.5 top-1/2 -translate-y-1/2", style: { color: t } }),
    s
  ] });
}
function hr({ home: e }) {
  if (!e.sun) return null;
  const t = Y(e, e.sun.rising - (e.sun.rising > e.sun.setting ? 864e5 : 0)), n = Y(e, e.sun.setting);
  return /* @__PURE__ */ r.jsx("div", { className: "relative h-2.5 rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", children: /* @__PURE__ */ r.jsx("span", { className: "absolute inset-y-0 rounded-full", style: { left: `${t * 100}%`, width: `${(n - t) * 100}%`, background: `linear-gradient(90deg, color-mix(in oklab, ${d.solar} 30%, transparent), ${d.solar} 50%, color-mix(in oklab, ${d.solar} 30%, transparent))` } }) });
}
function xr({ home: e }) {
  var a;
  const t = dt(e, 2), { cleanest: n } = mt(e), s = [
    e.forecast && e.forecast.remaining >= 0.1 ? { icon: Ee, color: d.solar, text: `${x(e.forecast.remaining)} more sun until ${F(((a = e.sun) == null ? void 0 : a.setting) ?? e.now)}` } : null,
    t ? { icon: kt, color: d.clean, text: `Cheapest ${t.from <= e.now ? "now" : `${F(t.from)}–${F(t.to)}`}, ${Ae(t.price, e.currency)}` } : null,
    n && n.co2 !== null ? { icon: pe, color: d.clean, text: `Cleanest ${n.at <= e.now ? "now" : `at ${F(n.at)}`}, ${n.co2} g` } : null
  ].filter((o) => o !== null);
  return s.length ? /* @__PURE__ */ r.jsx("p", { className: "flex flex-wrap gap-x-5 gap-y-1.5 text-sm", children: s.map((o) => /* @__PURE__ */ r.jsxs("span", { className: "inline-flex items-center gap-1.5 text-foreground", children: [
    /* @__PURE__ */ r.jsx(E, { icon: o.icon, size: 15, style: { color: o.color } }),
    o.text
  ] }, o.text)) }) : null;
}
function yr({ home: e, height: t }) {
  if (!e.sun) return null;
  const n = Y(e, e.sun.rising - (e.sun.rising > e.sun.setting ? 864e5 : 0)), s = Y(e, e.sun.setting), a = "color-mix(in oklab, var(--foreground) 5%, transparent)";
  return /* @__PURE__ */ r.jsxs("div", { "aria-hidden": !0, className: "pointer-events-none absolute inset-x-0 top-0", style: { top: ge, height: t - ge - or }, children: [
    /* @__PURE__ */ r.jsx("span", { className: "absolute inset-y-0", style: { left: ae(0), width: `calc((100% - ${se + oe}px) * ${n})`, background: a } }),
    /* @__PURE__ */ r.jsx("span", { className: "absolute inset-y-0", style: { left: ae(s), right: oe, background: a } }),
    [
      { f: n, icon: Ke, t: e.sun.rising },
      { f: s, icon: ut, t: e.sun.setting }
    ].map((o) => /* @__PURE__ */ r.jsxs("span", { className: _("absolute -top-1 flex items-center gap-1 whitespace-nowrap text-[10px] text-muted", o.f > 0.85 ? "-translate-x-full" : o.f < 0.15 ? "" : "-translate-x-1/2"), style: { left: ae(o.f) }, children: [
      /* @__PURE__ */ r.jsx(E, { icon: o.icon, size: 13, style: { color: d.solar } }),
      F(o.t)
    ] }, String(o.t)))
  ] });
}
function wr({ home: e, width: t }) {
  const n = t >= 900 ? 280 : 200;
  return /* @__PURE__ */ r.jsxs("section", { "aria-label": "Today", className: "pro-surface flex flex-col gap-4 rounded-[26px] p-5", children: [
    /* @__PURE__ */ r.jsx(mr, { home: e }),
    /* @__PURE__ */ r.jsxs("div", { className: "relative flex flex-col gap-2 pb-1", children: [
      /* @__PURE__ */ r.jsx(yr, { home: e, height: n }),
      /* @__PURE__ */ r.jsx(Nt, { data: ct(e), height: n, showLegend: !1, ariaLabel: "Today's power by source" }),
      e.sun ? /* @__PURE__ */ r.jsx(me, { icon: Ee, color: d.solar, label: "Sun", children: /* @__PURE__ */ r.jsx(hr, { home: e }) }) : null,
      e.today.some((s) => s.price !== null) ? /* @__PURE__ */ r.jsx(me, { icon: Q.grid, color: d.grid, label: "Price", children: /* @__PURE__ */ r.jsx(Me, { home: e, kind: "price" }) }) : null,
      e.today.some((s) => s.co2 !== null) ? /* @__PURE__ */ r.jsx(me, { icon: pe, color: d.clean, label: "Grid carbon", children: /* @__PURE__ */ r.jsx(Me, { home: e, kind: "co2" }) }) : null,
      /* @__PURE__ */ r.jsx(gr, { home: e, label: !0 })
    ] }),
    /* @__PURE__ */ r.jsx(cr, { home: e }),
    /* @__PURE__ */ r.jsx(xr, { home: e }),
    /* @__PURE__ */ r.jsx(fr, { home: e, width: t })
  ] });
}
function Ie({ width: e }) {
  const t = e < 640, n = e >= 1e3;
  return /* @__PURE__ */ r.jsxs("div", { "aria-busy": "true", "aria-label": "Loading energy", className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "flex flex-col gap-3 px-1", children: [
      /* @__PURE__ */ r.jsx(B, { className: "h-4 w-24 rounded-lg" }),
      /* @__PURE__ */ r.jsx(B, { className: "h-9 w-full max-w-md rounded-xl" }),
      /* @__PURE__ */ r.jsx("div", { className: "grid gap-4", style: { gridTemplateColumns: `repeat(${t ? 2 : 4}, minmax(0, 1fr))` }, children: Array.from({ length: 4 }, (s, a) => /* @__PURE__ */ r.jsx(B, { className: "h-16 rounded-2xl" }, a)) })
    ] }),
    /* @__PURE__ */ r.jsx(B, { className: "rounded-[26px]", style: { height: t ? 420 : 500 } }),
    t ? /* @__PURE__ */ r.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ r.jsx("div", { className: "flex gap-2.5 overflow-hidden", children: Array.from({ length: 3 }, (s, a) => /* @__PURE__ */ r.jsx(B, { className: "h-[92px] w-[136px] shrink-0 rounded-[22px]" }, a)) }),
      /* @__PURE__ */ r.jsx(B, { className: "h-72 rounded-[26px]" })
    ] }) : /* @__PURE__ */ r.jsx("div", { className: "grid gap-4", style: { gridTemplateColumns: `repeat(${n ? 3 : 2}, minmax(0, 1fr))` }, children: Array.from({ length: n ? 6 : 4 }, (s, a) => /* @__PURE__ */ r.jsx(B, { className: "h-64 rounded-[26px]" }, a)) })
  ] });
}
function br({ haUrl: e }) {
  return /* @__PURE__ */ r.jsxs("section", { "aria-label": "Energy not set up", className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ r.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ r.jsx(E, { icon: Ue, size: 30 }) }),
    /* @__PURE__ */ r.jsxs("div", { className: "max-w-md", children: [
      /* @__PURE__ */ r.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: "Energy isn’t set up yet" }),
      /* @__PURE__ */ r.jsx("p", { className: "mt-2 text-[15px] text-muted", children: "Add your grid meter in Home Assistant’s Energy dashboard, and solar, a battery, devices, gas or water if you have them. Live power, today’s timeline, costs and history then appear here." }),
      /* @__PURE__ */ r.jsx("p", { className: "mt-2 text-sm text-muted", children: "Prices (Nordpool, Tibber), grid carbon (Electricity Maps) and a solar forecast add more when they are installed." })
    ] }),
    e ? /* @__PURE__ */ r.jsxs(Te, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(`${e.replace(/\/$/, "")}/config/energy`, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ r.jsx(E, { icon: $t, size: 16 }),
      "Set up Energy in Home Assistant"
    ] }) : null
  ] });
}
function Ce({ lastSeen: e, onRetry: t, children: n }) {
  return /* @__PURE__ */ r.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ r.jsxs(J, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ r.jsx(J.Indicator, { children: /* @__PURE__ */ r.jsx(E, { icon: Ge, size: 18 }) }),
      /* @__PURE__ */ r.jsxs(J.Content, { children: [
        /* @__PURE__ */ r.jsx(J.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ r.jsxs(J.Description, { children: [
          "Showing the last known numbers from ",
          F(e),
          ". Live power is paused until it’s back."
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs(Te, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: t, children: [
        /* @__PURE__ */ r.jsx(E, { icon: Mt, size: 15 }),
        "Retry"
      ] })
    ] }),
    /* @__PURE__ */ r.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: n })
  ] });
}
const vr = [
  { id: "now", title: "Right now", bare: !0 },
  { id: "today", title: "Today", bare: !0 },
  { id: "details", title: "Details", bare: !0 }
];
function _e({ home: e, width: t }) {
  const n = [
    { key: "now", section: "now", name: "Right now", sizes: ["w"], size: { phone: "w", wide: "w" }, full: !0, fit: !0, render: () => /* @__PURE__ */ r.jsx(ce, { children: (s) => /* @__PURE__ */ r.jsx(ar, { home: e, width: s }) }) },
    { key: "today", section: "today", name: "Today", sizes: ["w"], size: { phone: "w", wide: "w" }, full: !0, fit: !0, render: () => /* @__PURE__ */ r.jsx(ce, { children: (s) => /* @__PURE__ */ r.jsx(wr, { home: e, width: s }) }) },
    ...pt.filter((s) => s.has(e) && s.id !== "grid").map(({ id: s, title: a, Block: o }) => ({ key: s, section: "details", name: a, sizes: ["s", "w"], size: { phone: "w", wide: "w" }, fit: !0, render: () => /* @__PURE__ */ r.jsx("div", { className: "[&>section]:h-full", children: /* @__PURE__ */ r.jsx(ht, { id: s, Block: o, home: e }) }) })),
    { key: "history", section: "details", name: "History", sizes: ["w"], size: { phone: "w", wide: "w" }, full: !0, fit: !0, render: () => /* @__PURE__ */ r.jsx(ce, { children: (s) => /* @__PURE__ */ r.jsx(xt, { home: e, width: s }) }) }
  ];
  return /* @__PURE__ */ r.jsx(yt.Provider, { value: t < 640 ? tr : er, children: /* @__PURE__ */ r.jsx(St, { id: "energy", label: "Energy", sections: vr, cards: n }) });
}
function Rr() {
  const { home: e, loading: t, notSetUp: n, offline: s, failed: a, lastSeen: o, refresh: i } = Vt(), l = Ve({ width: 375, height: 0 }), c = l.width, u = fe((k) => k.serverUrl), m = w.useRef(i);
  m.current = i;
  const b = w.useMemo(() => [{ id: "refresh", label: "Refresh statistics", icon: It, onAction: () => m.current() }], []);
  qe({ menu: b });
  const M = () => {
    const k = ie.getCurrentUrl(), S = ie.getCurrentToken();
    k && S && ie.connect(k, S, !0), i();
  };
  return /* @__PURE__ */ r.jsx("div", { ref: l.ref, className: "min-w-0", children: t ? /* @__PURE__ */ r.jsx(Ie, { width: c }) : n ? /* @__PURE__ */ r.jsx(br, { haUrl: u }) : a ? /* @__PURE__ */ r.jsx(Ce, { lastSeen: o, onRetry: M, children: /* @__PURE__ */ r.jsx(Ie, { width: c }) }) : s ? /* @__PURE__ */ r.jsx(Ce, { lastSeen: o, onRetry: M, children: /* @__PURE__ */ r.jsx(_e, { home: e, width: c }) }) : /* @__PURE__ */ r.jsx(_e, { home: e, width: c }) });
}
export {
  Rr as default
};
