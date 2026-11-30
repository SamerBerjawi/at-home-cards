import { b as pe, d as Ue, r as b, u as Ge, e as qe, d0 as Ve, j as a, a5 as he, a as C, c as N, az as Pe, q as De, cl as le, S as He, cq as Xe, F as Je, A as Ye, d1 as Qe, b8 as ce } from "./cards-uD8TN-5a.js";
import { u as Ze } from "./pageHeaderContext-D1F2P7uM.js";
import { u as et, f as tt, c as at, a as rt, t as nt } from "./useEnergyData-BiPXPoW5.js";
import { u as st } from "./useMinuteTick-BgP8ZpJm.js";
import { B as ye, H as Re, S as ge, r as be, C as d, a as Be, F as Fe, f as x, b as w, c as k, d as ot, e as lt, M as it, D as ct, g as Y, h as ut, i as dt, j as ft, k as Q, l as mt, m as F, n as ze, o as pt, p as gt, P as xt, q as ht, s as yt } from "./parts-DWH0rtpH.js";
import { P as ve } from "./Plug01Icon-COkwvIHg.js";
import { A as bt } from "./Analytics01Icon-DBkwonVG.js";
import { A as vt } from "./AreaChart-Dsl2jVmk.js";
import { S as wt } from "./SolarForecastBarChart-qgqCHvZm.js";
import { l as jt, m as $e } from "./monotone-gHqj2mPc.js";
import { d as Nt } from "./area-CAPEY1v3.js";
import { P as kt } from "./PowerSourcesAreaChart-CJm2y4ZK.js";
import { C as $t } from "./Clock01Icon-C3kZ5xpy.js";
import { S as B, L as St, A as J, R as Mt } from "./Refresh01Icon-C62dr1gI.js";
import { R as Ct } from "./RefreshIcon-CI2wbMT6.js";
const M = 36e5, m = (e) => Math.round(e * 100) / 100, Z = (e) => {
  const t = typeof e == "number" ? e : typeof e == "string" ? Number.parseFloat(e) : NaN;
  return Number.isFinite(t) ? t : null;
}, j = (e) => !e || e.state === "unavailable" || e.state === "unknown" ? null : Z(e.state), z = (e) => {
  var t;
  return String(((t = e == null ? void 0 : e.attributes) == null ? void 0 : t.unit_of_measurement) ?? "").toLowerCase();
};
function We(e) {
  const t = Object.keys(e).filter((r) => r.startsWith("sensor."));
  return t.find((r) => /co2_intensity|carbon_intensity|grid_carbon/.test(r) && j(e[r]) !== null) ?? t.find((r) => /gco2/.test(z(e[r]).replace(/\s|eq|\//g, "")) && j(e[r]) !== null) ?? null;
}
function It(e) {
  return Object.keys(e).find((t) => t.startsWith("sensor.") && /fossil_fuel_percentage|grid_fossil_fuel/.test(t) && j(e[t]) !== null) ?? null;
}
function _t(e, t) {
  const r = [...((t == null ? void 0 : t.gridImport) ?? []).map((o) => o.priceEntity), ...(t == null ? void 0 : t.allPriceEntityIds) ?? []].find((o) => !!o && !!e[o]);
  return r || (Object.keys(e).find((o) => {
    const n = e[o].attributes ?? {};
    return o.startsWith("sensor.") && (Array.isArray(n.raw_today) || Array.isArray(n.today) && n.today.length >= 24 || /nordpool|electricity_price|tibber_price/.test(o));
  }) ?? null);
}
function Ke(e) {
  var r;
  if (((r = e.attributes) == null ? void 0 : r.price_in_cents) === !0) return 0.01;
  const t = z(e);
  return /^(ct|c|cents?|öre|ore|p)\b|^(ct|c|p)\//.test(t) ? 0.01 : 1;
}
function Et(e, t) {
  const r = Array.from({ length: 24 }, () => []);
  if (!e) return r.map(() => null);
  const o = Ke(e), n = e.attributes ?? {}, s = (l, c) => {
    const u = Z(c), f = Math.floor((l - t) / M);
    u !== null && f >= 0 && f < 24 && r[f].push(u * o);
  }, i = Array.isArray(n.raw_today) ? n.raw_today : n.today;
  if (Array.isArray(i))
    if (i.every((l) => typeof l == "number" || typeof l == "string")) {
      const l = i.length % 24 === 0 && i.length > 0 ? i.length / 24 : 0;
      l && i.forEach((c, u) => s(t + Math.floor(u / l) * M, c));
    } else
      for (const l of i) {
        if (!l || typeof l != "object") continue;
        const c = Date.parse(String(l.start ?? l.startsAt ?? l.start_time ?? l.time ?? ""));
        Number.isFinite(c) && s(c, l.value ?? l.total ?? l.price);
      }
  return r.map((l) => l.length ? l.reduce((c, u) => c + u, 0) / l.length : null);
}
function At(e, t) {
  const r = t.filter((n) => n !== null).sort((n, s) => n - s);
  if (e === null || r.length < 6) return null;
  const o = (n) => r[Math.min(r.length - 1, Math.floor(n * r.length))];
  return e <= o(1 / 3) ? "low" : e >= o(2 / 3) ? "high" : "normal";
}
function Lt(e, t) {
  var c;
  if (!e) return null;
  const r = (u) => {
    var f;
    return Date.parse(String(((f = e.attributes) == null ? void 0 : f[u]) ?? ""));
  };
  let o = r("next_rising"), n = r("next_setting");
  if (!Number.isFinite(o) || !Number.isFinite(n)) return null;
  const s = e.state === "above_horizon", i = new Date(t);
  i.setHours(0, 0, 0, 0);
  const l = i.getTime() + 24 * M;
  return s && o >= l && (o -= 24 * M), !s && n >= l && (n -= 24 * M), { up: s, elevation: Z((c = e.attributes) == null ? void 0 : c.elevation) ?? 0, rising: o, setting: n };
}
function Tt(e) {
  const t = Object.keys(e).find((o) => o.startsWith("sensor.") && /energy_production_tomorrow$|forecast_tomorrow$/.test(o) && j(e[o]) !== null);
  if (!t) return null;
  const r = j(e[t]);
  return m(z(e[t]) === "wh" ? r / 1e3 : r);
}
function Ot(e, t, r, o) {
  const n = e.map((c) => ({ t: c.timestamp, v: Z(c.state) })).filter((c) => c.v !== null).sort((c, u) => c.t - u.t), s = Math.floor((r - t) / M);
  let i = null, l = 0;
  return Array.from({ length: 24 }, (c, u) => {
    if (u > s) return null;
    if (u === s && o !== null) return Math.round(o);
    const f = t + (u + 1) * M, v = [];
    for (; l < n.length && n[l].t < f; )
      n[l].t >= t + u * M && v.push(n[l].v), i = n[l].v, l++;
    const I = v.length ? v.reduce(($, S) => $ + S, 0) / v.length : i;
    return I === null ? null : Math.round(I);
  });
}
function Pt(e, t) {
  const r = Object.keys(e).find((o) => o.startsWith("sensor.") && /(rated|usable|battery)_capacity|capacity_battery/.test(o) && /k?wh/.test(z(e[o])) && (j(e[o]) ?? 0) > 0);
  if (r) {
    const o = j(e[r]);
    return m(z(e[r]) === "wh" ? o / 1e3 : o);
  }
  return Math.max(10, m(t.batteryCharge), m(t.batteryDischarge));
}
function Dt(e, t, r) {
  if (t === null) return e.map(() => null);
  const o = e.map(() => null);
  let n = t;
  for (let s = e.length - 1; s >= 0; s--)
    e[s].future || (o[s] = Math.round(Math.min(100, Math.max(0, n))), n -= (e[s].batteryIn - e[s].batteryOut) / r * 100);
  return o;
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
  return ((t = Ht.find(([, r]) => r.test(e))) == null ? void 0 : t[0]) ?? "other";
};
function Bt(e, t, r) {
  const o = t == null ? void 0 : t[e], s = (o != null && o.device_id ? Object.values(t ?? {}).filter((c) => c.device_id === o.device_id && c.entity_id !== e) : []).find((c) => {
    var u, f;
    return c.domain === "sensor" && (((u = c.attributes) == null ? void 0 : u.device_class) === "power" || /^k?w$/i.test(String(((f = c.attributes) == null ? void 0 : f.unit_of_measurement) ?? "")));
  });
  if (!s) return 0;
  const i = r[s.entity_id], l = j(i);
  return l === null ? 0 : Math.max(0, z(i) === "kw" ? l : l / 1e3);
}
function Se(e, t) {
  return {
    used: m(e.homeConsumption),
    solar: m(e.solar),
    gridIn: m(e.gridImport),
    gridOut: m(e.gridExport),
    batteryIn: m(e.batteryCharge),
    batteryOut: m(e.batteryDischarge),
    cost: m(t.gridImportCost - t.gridExportCompensation),
    exportCredit: m(t.gridExportCompensation),
    selfSufficiency: Math.round(Math.min(100, Math.max(0, e.selfSufficiencyPercentage)))
  };
}
const Ft = {
  week: (e) => new Date(e).toLocaleDateString([], { weekday: "short" }),
  month: (e) => String(new Date(e).getDate()),
  year: (e) => new Date(e).toLocaleDateString([], { month: "short" })
};
function ue(e, t, r) {
  if (!e) return [];
  const o = e.totals.gridImport > 0.01 ? e.financials.gridImportCost / e.totals.gridImport : 0;
  return e.buckets.filter((n) => n.startMs <= r).map((n) => ({ label: Ft[t](n.startMs), used: m(n.homeConsumption), solar: m(n.solar), gridIn: m(n.gridImport), gridOut: m(n.gridExport), cost: m(n.gridImport * o) }));
}
function Me(e, t, r, o) {
  if (!(e === "gas" ? t.hasGas : t.hasWater)) return null;
  const s = (l) => e === "gas" ? l.gasUsage : l.waterUsage, i = (e === "gas" ? t.totals.gasUnit : t.totals.waterUnit) || (e === "gas" ? "m³" : "L");
  return {
    kind: e,
    unit: i,
    today: m(e === "gas" ? t.totals.gasUsage : t.totals.waterUsage),
    cost: m(e === "gas" ? t.financials.gasCost : t.financials.waterCost),
    week: ((r == null ? void 0 : r.buckets) ?? []).filter((l) => l.startMs <= o).slice(-7).map((l) => m(s(l)))
  };
}
function zt(e) {
  const t = e["sensor.energy_information_lifetime_co2_emission_reduction"], r = j(e["sensor.energy_information_lifetime_equivalent_tree_planted"]), o = j(t);
  if ((o ?? 0) <= 0 && (r ?? 0) <= 0) return null;
  const n = o === null ? 0 : /^(t|ton|tons|tonnes?)$/.test(z(t).trim()) ? o * 1e3 : o;
  return { lifetimeKwh: Math.round(n / 0.4), co2AvoidedKg: Math.round(n), trees: r === null ? 0 : Math.round(r * 10) / 10 };
}
const Wt = 5 * 6e4;
function Kt(e, t, r) {
  const o = (e ?? []).filter((s) => s.startMs >= t && s.startMs < t + 864e5).sort((s, i) => s.startMs - i.startMs);
  if (o.length < 200) return null;
  const n = (s, i) => i || s === void 0 || !Number.isFinite(s) ? 0 : m(Math.max(0, s) * 12);
  return o.map((s) => {
    const i = s.startMs + Wt > r;
    return { at: s.startMs, solar: n(s.solar, i), home: n(s.homeConsumption, i), gridIn: n(s.gridImport, i), gridOut: n(s.gridExport, i), batteryIn: n(s.batteryCharge, i), batteryOut: n(s.batteryDischarge, i), future: i };
  });
}
function Ut(e) {
  var te, ae;
  const { now: t, day: r, periods: o, realtime: n, states: s } = e, i = new Date(t);
  i.setHours(0, 0, 0, 0);
  const l = i.getTime(), c = _t(s, e.ids), u = c ? s[c] : void 0, f = Et(u, l), v = Math.min(23, Math.max(0, Math.floor((t - l) / M))), I = ((ae = (te = e.ids) == null ? void 0 : te.gridImport.find((p) => Z(p.fixedPrice) !== null)) == null ? void 0 : ae.fixedPrice) ?? null, $ = f[v] ?? (u && j(u) !== null ? m(j(u) * Ke(u)) : I), S = We(s), P = S ? j(s[S]) : null, A = S ? Ot(e.co2History ?? [], l, t, P) : Array.from({ length: 24 }, () => null), D = It(s), H = r.hasSolar && r.buckets.some((p) => p.solarForecast !== null), G = (p) => r.buckets.find((y) => y.startMs >= p && y.startMs < p + M), q = Array.from({ length: 24 }, (p, y) => {
    const L = new Date(i.getFullYear(), i.getMonth(), i.getDate(), y).getTime(), g = G(L), re = L > t, O = (ke) => re || ke === void 0 ? 0 : m(ke);
    return {
      at: L,
      solar: O(g == null ? void 0 : g.solar),
      home: O(g == null ? void 0 : g.homeConsumption),
      gridIn: O(g == null ? void 0 : g.gridImport),
      gridOut: O(g == null ? void 0 : g.gridExport),
      batteryIn: O(g == null ? void 0 : g.batteryCharge),
      batteryOut: O(g == null ? void 0 : g.batteryDischarge),
      price: f[y],
      co2: A[y],
      forecast: H && (g == null ? void 0 : g.solarForecast) != null ? m(g.solarForecast) : H ? 0 : null,
      future: re
    };
  }), _ = r.hasBattery, V = _ && n.batterySoC !== null ? Math.round(Math.min(100, Math.max(0, n.batterySoC))) : null, W = _ ? Pt(s, r.totals) : 0, ee = _ ? Dt(q, V, W) : q.map(() => null), R = q.map((p, y) => ({ ...p, soc: ee[y] })), X = r.totals.solarForecastTotal, ie = Math.min(1, Math.max(0, (t - R[v].at) / M)), h = R.reduce((p, y, L) => p + (L > v ? y.forecast ?? 0 : L === v ? (y.forecast ?? 0) * (1 - ie) : 0), 0), T = Kt(r.powerBuckets, l, t), K = Se(r.totals, r.financials), E = (p) => o[p] ? Se(o[p].totals, o[p].financials) : K, U = r.devices.filter((p) => Number.isFinite(p.kwh) && p.kwh > 5e-3).map((p) => ({ id: p.statId, name: p.name, kind: Rt(p.name), power: m(Bt(p.statId, e.resolvedEntities, s)), today: m(p.kwh) }));
  return {
    now: t,
    currency: e.currency,
    live: {
      solar: r.hasSolar ? m(Math.max(0, n.solarPowerKW)) : null,
      home: m(Math.max(0, n.homeConsumptionKW)),
      grid: r.hasGrid ? m(n.gridPowerKW) : null,
      battery: _ ? m(-n.batteryPowerKW) : null,
      soc: V
    },
    battery: _ ? { capacity: W } : null,
    grid: {
      price: $ === null ? null : m($),
      priceLevel: At($, f),
      co2: P === null ? null : Math.round(P),
      fossil: D ? Math.round(j(s[D])) : null
    },
    sun: Lt(s["sun.sun"], t),
    forecast: r.hasSolar && (X !== null || H) ? { today: m(X ?? R.reduce((p, y) => p + (y.forecast ?? 0), 0)), remaining: m(h), tomorrow: Tt(s) } : null,
    today: R,
    ...T ? { power: T } : {},
    totals: { day: K, week: E("week"), month: E("month"), year: E("year") },
    history: { week: ue(o.week, "week", t), month: ue(o.month, "month", t), year: ue(o.year, "year", t) },
    devices: U,
    gas: Me("gas", r, o.week, t),
    water: Me("water", r, o.week, t),
    impact: zt(s)
  };
}
const Gt = [
  { id: "week", period: "7d" },
  { id: "month", period: "month" },
  { id: "year", period: "year" }
], Ce = 10 * 6e4;
function qt() {
  const e = et({ autoRefreshIntervalMs: 3e5 }), { states: t, resolvedEntities: r, areas: o, floors: n, isLiveMode: s, connectionStatus: i } = pe(
    Ue((h) => ({ states: h.states, resolvedEntities: h.resolvedEntities, areas: h.areas, floors: h.floors, isLiveMode: h.isLiveMode, connectionStatus: h.connectionStatus }))
  ), l = st(6e4), [c, u] = b.useState(0), [f, v] = b.useState({}), [I, $] = b.useState([]), S = e.loadState === "ready" && e.preferences !== null && e.resolvedEntityIds !== null, { preferences: P, resolvedEntityIds: A, currency: D } = e;
  b.useEffect(() => {
    if (!S || !P || !A || A.allStatisticIds.length === 0) return;
    let h = !1;
    const T = async () => {
      try {
        const E = await tt(void 0, A.allStatisticIds), U = /* @__PURE__ */ new Date(), te = await Promise.all(
          Gt.map(async ({ id: ae, period: p }) => {
            const y = at(p, U), L = new Date(y.start).getTime(), g = new Date(y.end).getTime(), re = await rt(void 0, A.allStatisticIds, p, U, void 0, void 0, !1, y.periodType), O = nt(P, re, E ?? {}, null, {
              currencySymbol: D,
              periodType: y.periodType,
              daysInPeriod: Math.max(1, Math.round((g - L) / 864e5)),
              states: pe.getState().states ?? {},
              startTimeMs: L,
              endTimeMs: g
            });
            return [ae, O];
          })
        );
        h || v(Object.fromEntries(te));
      } catch (E) {
        console.warn("[Energy] Could not load week, month and year statistics", E);
      }
    };
    T();
    const K = window.setInterval(() => void T(), Ce);
    return () => {
      h = !0, window.clearInterval(K);
    };
  }, [S, P, A, D, c]);
  const H = b.useMemo(() => We(t), [t]);
  b.useEffect(() => {
    if (!H) return;
    let h = !1;
    const T = () => {
      const E = /* @__PURE__ */ new Date();
      E.setHours(0, 0, 0, 0), Ve(H, E.toISOString()).then((U) => {
        h || $(U);
      }).catch(() => {
      });
    };
    T();
    const K = window.setInterval(T, Ce);
    return () => {
      h = !0, window.clearInterval(K);
    };
  }, [H, c]);
  const G = b.useMemo(() => Date.now(), [l, e.model, e.realtime]), q = b.useMemo(
    () => Ut({ now: G, currency: D, day: e.model, periods: f, realtime: e.realtime, states: t, resolvedEntities: r, ids: A, co2History: I }),
    [G, D, e.model, f, e.realtime, t, r, A, I]
  ), _ = Ge((h) => h.publish), V = b.useRef(""), W = b.useMemo(() => qe({ ...e, resolvedEntities: r, areas: o, floors: n }), [e, r, o, n]);
  b.useEffect(() => {
    const h = JSON.stringify(W);
    h !== V.current && (V.current = h, _({ model: W }));
  }, [W, _]), b.useEffect(() => {
    _({ load: e.loadState, setPeriod: e.setPeriod });
  }, [e.loadState, e.setPeriod, _]);
  const ee = !s || i === "connected", R = b.useRef(Date.now());
  ee && e.hasLoadedInitial && (R.current = G);
  const X = e.refresh, ie = b.useCallback(() => {
    X(), u((h) => h + 1);
  }, [X]);
  return {
    home: q,
    loading: !e.hasLoadedInitial && e.loadState !== "unconfigured" && e.loadState !== "error",
    notSetUp: e.loadState === "unconfigured",
    offline: (!ee || e.loadState === "error") && e.hasLoadedInitial,
    failed: e.loadState === "error" && !e.hasLoadedInitial,
    lastSeen: R.current,
    refresh: ie
  };
}
const Vt = (e) => ye.filter((t) => t.has(e) && t.id !== "grid");
function de({ className: e, children: t }) {
  return /* @__PURE__ */ a.jsx("div", { className: N("min-w-0 [&>section]:h-full", e), children: t });
}
function Xt({ home: e, width: t }) {
  const r = Vt(e), o = (i) => r.some((l) => l.id === i), n = t >= 1e3, s = n ? {
    solar: "col-span-4",
    battery: "col-span-4",
    devices: "col-span-4 row-span-2",
    // Without Gas & water, Impact takes its place beside Costs and History runs full width.
    costs: o("utilities") || o("impact") ? "col-span-4" : "col-span-8",
    utilities: "col-span-4",
    impact: "col-span-4",
    history: o("impact") && o("utilities") ? "col-span-8" : "col-span-12"
  } : { devices: "row-span-2", history: "col-span-2", impact: "col-span-2" };
  return /* @__PURE__ */ a.jsxs("div", { className: N("grid gap-4 [grid-auto-flow:dense]", n ? "grid-cols-12" : "grid-cols-2"), children: [
    r.filter((i) => i.id !== "impact").map(({ id: i, Block: l }) => /* @__PURE__ */ a.jsx(de, { className: s[i], children: /* @__PURE__ */ a.jsx(ge, { id: i, Block: l, home: e }) }, i)),
    /* @__PURE__ */ a.jsx(de, { className: s.history, children: /* @__PURE__ */ a.jsx(Re, { home: e, width: n ? t * 8 / 12 : t }) }),
    o("impact") ? ye.filter((i) => i.id === "impact").map(({ id: i, Block: l }) => /* @__PURE__ */ a.jsx(de, { className: s.impact, children: /* @__PURE__ */ a.jsx(ge, { id: i, Block: l, home: e }) }, i)) : null
  ] });
}
function Jt(e) {
  const t = e.totals.day, r = be(e).list[0];
  return [
    e.live.solar !== null ? { id: "solar", icon: Pe, color: d.solar, label: "Solar", value: x(t.solar), sub: e.forecast && e.forecast.remaining >= 0.1 ? `${x(e.forecast.remaining)} still to come` : "made today" } : null,
    e.battery && e.live.soc !== null ? { id: "battery", icon: De, color: d.battery, label: "Battery", value: `${e.live.soc}%`, sub: (e.live.battery ?? 0) > 0.03 ? "charging" : (e.live.battery ?? 0) < -0.03 ? "powering the home" : "idle" } : null,
    r ? { id: "devices", icon: ve, color: "var(--accent)", label: "Devices", value: r.name, sub: `${x(r.today)} today, the most` } : null,
    { id: "costs", icon: Be, color: "var(--foreground)", label: "Costs", value: w(t.cost, e.currency), sub: `${w(e.totals.month.cost, e.currency)} this month` },
    e.gas || e.water ? { id: "utilities", icon: Fe, color: e.gas ? d.gas : d.water, label: e.gas && e.water ? "Gas & water" : e.gas ? "Gas" : "Water", value: e.gas ? `${e.gas.today} m³` : `${e.water.today} m³`, sub: e.gas && e.water ? `water ${e.water.today} m³` : "today" } : null,
    e.impact ? { id: "impact", icon: le, color: d.clean, label: "Impact", value: `${(e.impact.co2AvoidedKg / 1e3).toFixed(1)} t`, sub: "CO₂ avoided, lifetime" } : null,
    { id: "history", icon: bt, color: "var(--muted)", label: "History", value: x(e.totals.month.used), sub: "used this month" }
  ].filter((n) => n !== null);
}
function Yt({ home: e, width: t }) {
  const r = Jt(e), [o, n] = b.useState(r[0].id), s = r.find((u) => u.id === o) ?? r[0], i = t < 640, l = t >= 1e3 ? r.length : Math.min(4, r.length), c = ye.find((u) => u.id === s.id);
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a.jsx(
      "div",
      {
        role: "group",
        "aria-label": "Energy sections",
        className: N(i ? "-mx-1 flex gap-2.5 overflow-x-auto px-1 py-1 [scrollbar-width:none]" : "grid gap-3"),
        style: i ? void 0 : { gridTemplateColumns: `repeat(${l}, minmax(0, 1fr))` },
        children: r.map((u) => {
          const f = u.id === s.id;
          return /* @__PURE__ */ a.jsxs(
            he,
            {
              "aria-pressed": f,
              variant: "ghost",
              onPress: () => n(u.id),
              className: N("pro-surface h-auto min-w-0 flex-col items-start gap-1.5 rounded-[22px] text-left data-[hovered=true]:bg-[var(--surface)]", i ? "w-[136px] shrink-0 p-3.5" : "w-full p-4"),
              style: f ? { boxShadow: "0 0 0 2px var(--accent)" } : void 0,
              children: [
                /* @__PURE__ */ a.jsxs("span", { className: "flex items-center gap-1.5 text-xs text-muted", children: [
                  /* @__PURE__ */ a.jsx(C, { icon: u.icon, size: 15, style: { color: u.color } }),
                  u.label
                ] }),
                /* @__PURE__ */ a.jsx("span", { className: "w-full truncate text-xl font-light tabular-nums tracking-tight", children: u.value }),
                /* @__PURE__ */ a.jsx("span", { className: "w-full truncate text-xs font-normal text-muted", children: u.sub })
              ]
            },
            u.id
          );
        })
      }
    ),
    /* @__PURE__ */ a.jsx("div", { "aria-label": s.label, "aria-live": "polite", children: s.id === "history" ? /* @__PURE__ */ a.jsx(Re, { home: e, width: t }) : c ? /* @__PURE__ */ a.jsx(ge, { id: c.id, Block: c.Block, home: e }) : null })
  ] });
}
const fe = (e) => new Date(e).toLocaleTimeString([], { hour: "2-digit" }), Ie = (e) => e < 1 ? `${Math.round(e * 60)} min` : `${e.toFixed(1)} h`;
function Qt({ home: e, height: t }) {
  const { list: r, untracked: o } = be(e), n = Math.max(6, Math.floor(t / 30)), s = [...r.slice(0, n - 1).map((l) => ({ id: l.id, name: l.name, icon: ct[l.kind], kwh: l.today, power: l.power })), { id: "rest", name: "Everything else", icon: ve, kwh: o, power: 0 }], i = Math.max(...s.map((l) => l.kwh), 0.1);
  return /* @__PURE__ */ a.jsx("ul", { className: "flex flex-col gap-2.5", children: s.map((l) => /* @__PURE__ */ a.jsxs("li", { className: "flex items-center gap-2.5", children: [
    /* @__PURE__ */ a.jsx(C, { icon: l.icon, size: 15, className: "shrink-0 text-muted" }),
    /* @__PURE__ */ a.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "flex items-baseline justify-between gap-2 text-sm", children: [
        /* @__PURE__ */ a.jsx("span", { className: "truncate", children: l.name }),
        /* @__PURE__ */ a.jsxs("span", { className: "shrink-0 tabular-nums text-muted", children: [
          l.power > 0.03 ? /* @__PURE__ */ a.jsx("span", { className: "mr-2 font-medium text-[var(--accent)]", children: k(l.power) }) : null,
          x(l.kwh)
        ] })
      ] }),
      /* @__PURE__ */ a.jsx("div", { "aria-hidden": !0, className: "mt-1 h-1.5 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", children: /* @__PURE__ */ a.jsx("div", { className: "h-full rounded-full", style: { width: `${l.kwh / i * 100}%`, background: l.id === "rest" ? "color-mix(in oklab, var(--foreground) 25%, transparent)" : "var(--accent)" } }) })
    ] })
  ] }, l.id)) });
}
function Zt(e, t) {
  const r = e.totals.day, o = e.currency;
  if (t === "solar" && e.live.solar !== null) {
    const n = e.forecast, s = Math.max(...e.today.filter((l) => !l.future).map((l) => l.solar), 0), i = n && n.today ? Math.round(r.solar / n.today * 100) : null;
    return {
      icon: Pe,
      color: d.solar,
      title: "Solar",
      note: `${k(e.live.solar)} now`,
      hero: { value: x(r.solar), label: "made today", color: d.solar },
      sentence: [i !== null ? `${x(r.solar)} so far, ${i}% of today’s forecast.` : `${x(r.solar)} so far.`, n && n.remaining >= 0.1 ? `About ${x(n.remaining)} more before sunset.` : n && n.tomorrow !== null ? `${x(n.tomorrow)} expected tomorrow.` : ""].join(" ").trim(),
      stats: [
        ...n ? [{ label: n.remaining >= 0.1 ? "Still expected" : "Forecast was", value: x(n.remaining >= 0.1 ? n.remaining : n.today) }, ...n.tomorrow !== null ? [{ label: "Tomorrow", value: x(n.tomorrow) }] : []] : [],
        { label: "Best hour", value: x(s) }
      ],
      chart: (l) => /* @__PURE__ */ a.jsx(wt, { data: e.today.filter((c, u) => u >= 5 && u <= 21).map((c) => ({ label: fe(c.at), solar: c.future ? 0 : c.solar, forecast: c.forecast })), height: l, ariaLabel: "Solar today against the forecast" })
    };
  }
  if (t === "battery" && e.battery && e.live.soc !== null) {
    const n = e.live.battery ?? 0, s = ot(e), i = n > 0.03 ? (100 - e.live.soc) / 100 * e.battery.capacity / n : null;
    return {
      icon: De,
      color: d.battery,
      title: "Battery",
      note: n > 0.03 ? `Charging ${k(n)}` : n < -0.03 ? `Giving ${k(n)}` : "Idle",
      hero: { value: `${e.live.soc}%`, label: `${x(e.live.soc / 100 * e.battery.capacity)} of ${x(e.battery.capacity)}`, color: d.battery },
      sentence: n > 0.03 ? `Charging at ${k(n)}, full in about ${Ie(i ?? 0)}.` : s !== null ? `Powering the home at ${k(n)}, about ${Ie(s)} left at this rate.` : `Idle at ${e.live.soc}%.`,
      stats: [
        { label: "Charged today", value: x(r.batteryIn) },
        { label: "Gave back", value: x(r.batteryOut) }
      ],
      chart: (l) => /* @__PURE__ */ a.jsx(vt, { data: e.today.filter((c) => !c.future && c.soc !== null).map((c) => ({ label: fe(c.at), value: c.soc ?? 0 })), height: l, accentColor: d.battery, formatValue: (c) => `${Math.round(c)}%`, ariaLabel: "Battery charge today" })
    };
  }
  if (t === "devices" && e.devices.length) {
    const { list: n, untracked: s } = be(e), i = n.filter((c) => c.power > 0.03), l = n[0];
    return {
      icon: ve,
      color: "var(--accent)",
      title: "Devices",
      note: i.length ? `${i.length} running now` : "Nothing big running",
      hero: { value: x(l.today), label: `${l.name}, the most today` },
      sentence: `${i.length ? `${i.length} running now, ${k(i.reduce((c, u) => c + u.power, 0))} together. ` : ""}${l.name} used the most today.`,
      stats: [
        { label: "Tracked", value: x(n.reduce((c, u) => c + u.today, 0)) },
        { label: "Everything else", value: x(s) }
      ],
      chart: (c) => /* @__PURE__ */ a.jsx(Qt, { home: e, height: c }),
      list: !0
    };
  }
  if (t === "costs") {
    const n = e.today.filter((s) => !s.future).map((s) => ({ label: fe(s.at), value: Math.max(0, s.gridIn * (s.price ?? 0.21) - s.gridOut * 0.08) }));
    return {
      icon: Be,
      color: "var(--foreground)",
      title: "Costs",
      note: "Today",
      hero: { value: w(r.cost, o), label: r.exportCredit ? `after ${w(r.exportCredit, o)} export credit` : "today" },
      sentence: `${w(r.cost, o)} today${r.exportCredit ? ` after ${w(r.exportCredit, o)} of export credit` : ""}. ${w(e.totals.month.cost, o)} so far this month.`,
      stats: [
        { label: "Grid", value: w(r.cost + r.exportCredit, o), color: d.grid },
        ...r.exportCredit ? [{ label: "Export credit", value: w(-r.exportCredit, o), color: d.export }] : [],
        { label: "This month", value: w(e.totals.month.cost, o) }
      ],
      chart: (s) => /* @__PURE__ */ a.jsx(lt, { data: n, height: s, accentColor: d.grid, formatValue: (i) => w(i, o), ariaLabel: "Cost by hour today" })
    };
  }
  if (t === "utilities" && (e.gas || e.water)) {
    const n = e.gas, s = e.water, i = n ?? s, l = i.week.reduce((u, f) => u + f, 0) / i.week.length, c = i.today / l;
    return {
      icon: Fe,
      color: n ? d.gas : d.water,
      title: n && s ? "Gas & water" : n ? "Gas" : "Water",
      note: "Today",
      hero: { value: `${i.today} ${i.unit}`, label: `${i.kind}, ${w(i.cost, o)}`, color: n ? d.gas : d.water },
      sentence: `${[n ? `${n.today} m³ of gas (${w(n.cost, o)})` : null, s ? `${s.today} m³ of water (${w(s.cost, o)})` : null].filter(Boolean).join(" and ")} today, ${c < 0.9 ? "less than" : c > 1.1 ? "more than" : "about"} a usual day this week.`,
      stats: [n && s ? { label: "Water", value: `${s.today} m³`, color: d.water } : null, { label: "Week", value: `${i.week.reduce((u, f) => u + f, 0).toFixed(1)} m³ ${i.kind}` }, { label: "Cost today", value: w(((n == null ? void 0 : n.cost) ?? 0) + ((s == null ? void 0 : s.cost) ?? 0), o) }].filter((u) => u !== null),
      chart: (u) => /* @__PURE__ */ a.jsx("div", { className: N("grid gap-4", n && s && "grid-cols-2"), children: [n, s].filter((f) => f !== null).map((f) => /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ a.jsx(it, { values: f.week, color: f.kind === "gas" ? d.gas : d.water, height: Math.max(32, u - 18) }),
        /* @__PURE__ */ a.jsxs("span", { className: "text-[11px] text-muted", children: [
          f.kind === "gas" ? "Gas" : "Water",
          ", last 7 days"
        ] })
      ] }, f.kind)) })
    };
  }
  if (t === "impact" && e.impact) {
    const n = e.impact;
    return {
      icon: le,
      color: d.clean,
      title: "Lifetime impact",
      hero: { value: `${(n.co2AvoidedKg / 1e3).toFixed(1)} t`, label: "CO₂ avoided", color: d.clean },
      sentence: `Since the panels went up they made ${x(n.lifetimeKwh)}, avoiding ${(n.co2AvoidedKg / 1e3).toFixed(1)} t of CO₂: like planting ${n.trees} trees.`,
      stats: [
        { label: "Made", value: x(n.lifetimeKwh), color: d.solar },
        { label: "Like planting", value: `${n.trees} trees` }
      ],
      chart: null
    };
  }
  return null;
}
function we({ s: e }) {
  return /* @__PURE__ */ a.jsxs("header", { className: "flex items-baseline gap-2", children: [
    /* @__PURE__ */ a.jsx(C, { icon: e.icon, size: 17, className: "shrink-0 translate-y-0.5", style: { color: e.color } }),
    /* @__PURE__ */ a.jsx("h3", { className: "text-lg font-light", children: e.title }),
    e.note ? /* @__PURE__ */ a.jsx("span", { className: "ml-auto truncate text-sm text-muted", children: e.note }) : null
  ] });
}
const je = ({ title: e, children: t }) => /* @__PURE__ */ a.jsx("section", { "aria-label": e, className: "@container pro-surface flex min-w-0 flex-col gap-4 rounded-[26px] p-5", children: t });
function ea({ s: e }) {
  return /* @__PURE__ */ a.jsxs(je, { title: e.title, children: [
    /* @__PURE__ */ a.jsx(we, { s: e }),
    /* @__PURE__ */ a.jsxs("div", { children: [
      /* @__PURE__ */ a.jsx("p", { className: "text-[34px] font-light leading-10 tracking-tight tabular-nums", style: { color: e.hero.color }, children: e.hero.value }),
      /* @__PURE__ */ a.jsx("p", { className: "truncate text-sm text-muted", children: e.hero.label })
    ] }),
    e.stats.length ? /* @__PURE__ */ a.jsx("div", { className: "grid gap-3", style: { gridTemplateColumns: `repeat(${e.stats.length}, minmax(0, 1fr))` }, children: e.stats.map((t) => /* @__PURE__ */ a.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ a.jsx("p", { className: "truncate text-xs text-muted", children: t.label }),
      /* @__PURE__ */ a.jsx("p", { className: "truncate text-[15px] tabular-nums", style: { color: t.color }, children: t.value })
    ] }, t.label)) }) : null,
    e.chart ? /* @__PURE__ */ a.jsx("div", { className: N(!e.list && "mt-auto"), children: e.chart(96) }) : null
  ] });
}
function ta({ s: e }) {
  const t = [{ label: e.hero.label, value: e.hero.value, color: e.hero.color }, ...e.stats];
  return /* @__PURE__ */ a.jsxs(je, { title: e.title, children: [
    /* @__PURE__ */ a.jsx(we, { s: e }),
    e.chart ? e.chart(160) : /* @__PURE__ */ a.jsx("p", { className: "text-[34px] font-light leading-10 tracking-tight tabular-nums", style: { color: e.hero.color }, children: e.hero.value }),
    /* @__PURE__ */ a.jsx("div", { className: "mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] pt-3", children: (e.chart ? t : e.stats).map((r) => /* @__PURE__ */ a.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ a.jsx("p", { className: "text-[15px] tabular-nums", style: { color: r.color }, children: r.value }),
      /* @__PURE__ */ a.jsx("p", { className: "max-w-40 truncate text-xs text-muted", children: r.label })
    ] }, r.label)) })
  ] });
}
function aa({ s: e }) {
  return /* @__PURE__ */ a.jsxs(je, { title: e.title, children: [
    /* @__PURE__ */ a.jsx(we, { s: e }),
    /* @__PURE__ */ a.jsx("p", { className: "text-[19px] font-light leading-7", children: e.sentence }),
    e.chart ? e.chart(84) : null,
    /* @__PURE__ */ a.jsx("dl", { className: "mt-auto flex flex-col", children: e.stats.map((t) => /* @__PURE__ */ a.jsxs("div", { className: "flex items-baseline justify-between gap-3 border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] py-2 text-sm", children: [
      /* @__PURE__ */ a.jsx("dt", { className: "text-muted", children: t.label }),
      /* @__PURE__ */ a.jsx("dd", { className: "tabular-nums", style: { color: t.color }, children: t.value })
    ] }, t.label)) })
  ] });
}
const ra = ["solar", "battery", "devices", "costs", "utilities", "impact"];
function Ne(e) {
  return Object.fromEntries(
    ra.map((t) => [
      t,
      function({ home: o }) {
        const n = Zt(o, t);
        return n ? /* @__PURE__ */ a.jsx(e, { s: n }) : null;
      }
    ])
  );
}
const na = Ne(ea), sa = Ne(ta);
Ne(aa);
const _e = (e) => e.today.filter((t) => !t.future);
function oa(e) {
  var i;
  const { live: t } = e, r = t.grid ?? 0, o = t.battery ?? 0, n = (l) => _e(e).map(l);
  return [
    t.solar !== null ? { id: "solar", label: "Solar", value: k(t.solar), doing: t.solar > 0.03 ? "making" : (i = e.sun) != null && i.up ? "barely making" : "sun down", color: d.solar, icon: Y.solar, curve: n((l) => l.solar) } : null,
    { id: "home", label: "Home", value: k(t.home), doing: "using", color: "var(--foreground)", icon: Y.home, curve: n((l) => l.home) },
    { id: "grid", label: "Grid", value: k(r), doing: r > 0.03 ? "buying" : r < -0.03 ? "selling" : "balanced", color: r < -0.03 ? d.export : d.grid, icon: Y.grid, curve: n((l) => l.gridIn - l.gridOut) },
    t.battery !== null ? { id: "battery", label: "Battery", value: t.soc !== null ? `${t.soc}%` : k(t.battery), doing: o > 0.03 ? `charging ${k(o)}` : o < -0.03 ? `giving ${k(o)}` : "idle", color: d.battery, icon: Y.battery, curve: _e(e).map((l) => l.soc ?? 0) } : null
  ].filter((l) => l !== null);
}
function la({ home: e, width: t, className: r }) {
  const o = ut(e), n = t < 500;
  return /* @__PURE__ */ a.jsxs("div", { className: N("min-w-0", r), children: [
    /* @__PURE__ */ a.jsxs("p", { className: "flex items-center gap-2 text-sm text-muted", children: [
      /* @__PURE__ */ a.jsx("span", { className: "size-2 rounded-full", style: { background: dt[o.source] } }),
      "Right now"
    ] }),
    /* @__PURE__ */ a.jsx("h2", { className: N("mt-0.5 font-light tracking-tight", n ? "text-[24px] leading-8" : "text-[34px] leading-10"), children: o.title }),
    /* @__PURE__ */ a.jsx("p", { className: N("text-muted", n ? "text-[13px]" : "text-sm"), children: o.detail })
  ] });
}
function ia({ home: e, width: t }) {
  const r = oa(e), o = t < 500, n = t < 720;
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "Right now", className: "flex flex-col gap-5 px-1", children: [
    /* @__PURE__ */ a.jsx(la, { home: e, width: t }),
    /* @__PURE__ */ a.jsx("div", { className: "grid gap-y-4", style: { gridTemplateColumns: `repeat(${n ? 2 : r.length}, minmax(0, 1fr))` }, children: r.map((s, i) => /* @__PURE__ */ a.jsxs("div", { className: N("flex min-w-0 flex-col gap-0.5", (n ? i % 2 : i) > 0 && "border-l border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] pl-4", n ? i % 2 === 0 && "pr-4" : "pr-4"), children: [
      /* @__PURE__ */ a.jsxs("span", { className: "inline-flex items-center gap-1.5 text-sm text-muted", children: [
        /* @__PURE__ */ a.jsx(C, { icon: s.icon, size: 15, style: { color: s.color } }),
        s.label
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "flex min-w-0 items-center gap-3", children: [
        /* @__PURE__ */ a.jsx("span", { className: N("shrink-0 font-light tabular-nums tracking-tight", o ? "text-[26px] leading-8" : "text-[32px] leading-10"), style: { color: s.id === "home" ? void 0 : s.color }, children: s.value }),
        /* @__PURE__ */ a.jsx("span", { className: N("min-w-0 flex-1", o ? "max-w-12" : "max-w-24"), children: /* @__PURE__ */ a.jsx(ca, { values: s.curve, color: s.id === "home" ? "var(--foreground)" : s.color, inline: !0 }) })
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "truncate text-xs text-muted", children: s.doing })
    ] }, s.id)) })
  ] });
}
function ca({ values: e, color: t, inline: r }) {
  if (e.length < 2) return null;
  const o = 100, n = 28, s = Math.min(0, ...e), i = Math.max(...e, s + 0.1), l = e.map((f, v) => [v / (e.length - 1) * o, n - (f - s) / (i - s) * n]), c = jt().curve($e)(l) ?? "", u = Nt().curve($e).y0(n)(l) ?? "";
  return /* @__PURE__ */ a.jsxs("svg", { viewBox: `0 0 ${o} ${n}`, preserveAspectRatio: "none", className: N("w-full overflow-visible", r ? "h-6" : "h-7"), "aria-hidden": !0, children: [
    r ? null : /* @__PURE__ */ a.jsx("path", { d: u, fill: t, opacity: 0.14 }),
    /* @__PURE__ */ a.jsx("path", { d: c, fill: "none", stroke: t, strokeWidth: r ? 1.8 : 1.6, vectorEffect: "non-scaling-stroke", strokeLinejoin: "round", strokeLinecap: "round" }),
    r ? null : /* @__PURE__ */ a.jsx("circle", { cx: l[l.length - 1][0], cy: l[l.length - 1][1], r: 2.4, fill: t })
  ] });
}
const se = 28, oe = 14, xe = 14, ua = 22, da = { price: "#e0533a", co2: "#8a6a52" }, Ee = "#e8b33c", fa = (e, t, r, o) => {
  const n = e === null || r === t ? 0.5 : (e - t) / (r - t);
  return n < 0.5 ? `color-mix(in oklch, ${Ee} ${Math.round(n * 200)}%, ${d.clean})` : `color-mix(in oklch, ${da[o]} ${Math.round((n - 0.5) * 200)}%, ${Ee})`;
};
function ma({ home: e }) {
  const t = [
    e.live.solar !== null ? { c: d.solar, t: "Solar" } : null,
    { c: d.grid, t: "Grid" },
    e.today.some((r) => r.gridOut > 0) ? { c: d.export, t: "Sent back" } : null,
    e.battery ? { c: d.battery, t: "Battery" } : null
  ].filter((r) => r !== null);
  return /* @__PURE__ */ a.jsxs("p", { className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted", children: [
    t.map((r) => /* @__PURE__ */ a.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ a.jsx("span", { className: "size-2 rounded-full", style: { background: r.c } }),
      r.t
    ] }, r.t)),
    /* @__PURE__ */ a.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ a.jsx("span", { className: "w-3 border-t border-dashed border-[var(--foreground)]" }),
      "Home"
    ] })
  ] });
}
const pa = (e, t) => {
  const r = e.today.map((o) => o[t]).filter((o) => o !== null);
  return r.length ? { lo: Math.min(...r), hi: Math.max(...r) } : null;
}, ga = (e) => Math.max(0, e.today.findIndex((t) => t.at <= e.now && t.at + 36e5 > e.now)), ne = (e) => `calc(${se}px + (100% - ${se + oe}px) * ${e})`;
function xa({ home: e, children: t }) {
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
    /* @__PURE__ */ a.jsx("h3", { className: "text-lg font-light", children: "Today" }),
    t ?? /* @__PURE__ */ a.jsx("p", { className: "text-sm text-muted", children: new Date(e.now).toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" }) })
  ] });
}
function ha({ home: e, width: t }) {
  return /* @__PURE__ */ a.jsx(xt, { home: e, period: "day", width: t, className: "border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] pt-4" });
}
function ya({ home: e, label: t }) {
  return /* @__PURE__ */ a.jsx("div", { "aria-hidden": !0, className: "pointer-events-none absolute bottom-0 w-px bg-[color-mix(in_oklab,var(--foreground)_45%,transparent)]", style: { left: ne(Q(e, e.now)), top: xe - 4 }, children: t ? /* @__PURE__ */ a.jsx("span", { className: "absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[var(--foreground)] px-1.5 text-[10px] font-medium leading-4 text-[var(--background)]", children: "Now" }) : null });
}
const ba = (e) => {
  var r;
  const t = ht(e);
  return (r = e.power) != null && r.length ? { width: `calc(100% * 24 / ${t})` } : { marginLeft: `calc(-100% / ${2 * t})`, width: `calc(100% * 24 / ${t})` };
};
function Ae({ home: e, kind: t, height: r = 10 }) {
  const o = pa(e, t);
  if (!o) return null;
  const n = ga(e);
  return /* @__PURE__ */ a.jsx("div", { className: "overflow-hidden rounded-full", style: { height: r }, children: /* @__PURE__ */ a.jsx("div", { className: "flex h-full gap-px", style: ba(e), children: e.today.map((s, i) => /* @__PURE__ */ a.jsx("span", { title: `${F(s.at)} · ${t === "price" ? ze(s.price ?? 0, e.currency) : `${s.co2} g/kWh`}`, className: "flex-1", style: { background: fa(s[t], o.lo, o.hi, t), opacity: i < n ? 0.4 : 1 } }, s.at)) }) });
}
function me({ icon: e, color: t, label: r, children: o }) {
  return /* @__PURE__ */ a.jsxs("div", { className: "relative", style: { paddingLeft: se, paddingRight: oe }, "aria-label": r, children: [
    /* @__PURE__ */ a.jsx(C, { icon: e, size: 13, className: "absolute left-1.5 top-1/2 -translate-y-1/2", style: { color: t } }),
    o
  ] });
}
function va({ home: e }) {
  if (!e.sun) return null;
  const t = Q(e, e.sun.rising - (e.sun.rising > e.sun.setting ? 864e5 : 0)), r = Q(e, e.sun.setting);
  return /* @__PURE__ */ a.jsx("div", { className: "relative h-2.5 rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", children: /* @__PURE__ */ a.jsx("span", { className: "absolute inset-y-0 rounded-full", style: { left: `${t * 100}%`, width: `${(r - t) * 100}%`, background: `linear-gradient(90deg, color-mix(in oklab, ${d.solar} 30%, transparent), ${d.solar} 50%, color-mix(in oklab, ${d.solar} 30%, transparent))` } }) });
}
function wa({ home: e }) {
  var n;
  const t = pt(e, 2), { cleanest: r } = gt(e), o = [
    e.forecast && e.forecast.remaining >= 0.1 ? { icon: He, color: d.solar, text: `${x(e.forecast.remaining)} more sun until ${F(((n = e.sun) == null ? void 0 : n.setting) ?? e.now)}` } : null,
    t ? { icon: $t, color: d.clean, text: `Cheapest ${t.from <= e.now ? "now" : `${F(t.from)}–${F(t.to)}`}, ${ze(t.price, e.currency)}` } : null,
    r && r.co2 !== null ? { icon: le, color: d.clean, text: `Cleanest ${r.at <= e.now ? "now" : `at ${F(r.at)}`}, ${r.co2} g` } : null
  ].filter((s) => s !== null);
  return o.length ? /* @__PURE__ */ a.jsx("p", { className: "flex flex-wrap gap-x-5 gap-y-1.5 text-sm", children: o.map((s) => /* @__PURE__ */ a.jsxs("span", { className: "inline-flex items-center gap-1.5 text-foreground", children: [
    /* @__PURE__ */ a.jsx(C, { icon: s.icon, size: 15, style: { color: s.color } }),
    s.text
  ] }, s.text)) }) : null;
}
function ja({ home: e, height: t }) {
  if (!e.sun) return null;
  const r = Q(e, e.sun.rising - (e.sun.rising > e.sun.setting ? 864e5 : 0)), o = Q(e, e.sun.setting), n = "color-mix(in oklab, var(--foreground) 5%, transparent)";
  return /* @__PURE__ */ a.jsxs("div", { "aria-hidden": !0, className: "pointer-events-none absolute inset-x-0 top-0", style: { top: xe, height: t - xe - ua }, children: [
    /* @__PURE__ */ a.jsx("span", { className: "absolute inset-y-0", style: { left: ne(0), width: `calc((100% - ${se + oe}px) * ${r})`, background: n } }),
    /* @__PURE__ */ a.jsx("span", { className: "absolute inset-y-0", style: { left: ne(o), right: oe, background: n } }),
    [
      { f: r, icon: Xe, t: e.sun.rising },
      { f: o, icon: mt, t: e.sun.setting }
    ].map((s) => /* @__PURE__ */ a.jsxs("span", { className: N("absolute -top-1 flex items-center gap-1 whitespace-nowrap text-[10px] text-muted", s.f > 0.85 ? "-translate-x-full" : s.f < 0.15 ? "" : "-translate-x-1/2"), style: { left: ne(s.f) }, children: [
      /* @__PURE__ */ a.jsx(C, { icon: s.icon, size: 13, style: { color: d.solar } }),
      F(s.t)
    ] }, String(s.t)))
  ] });
}
function Na({ home: e, width: t }) {
  const r = t >= 900 ? 280 : 200;
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "Today", className: "pro-surface flex flex-col gap-4 rounded-[26px] p-5", children: [
    /* @__PURE__ */ a.jsx(xa, { home: e }),
    /* @__PURE__ */ a.jsxs("div", { className: "relative flex flex-col gap-2 pb-1", children: [
      /* @__PURE__ */ a.jsx(ja, { home: e, height: r }),
      /* @__PURE__ */ a.jsx(kt, { data: ft(e), height: r, showLegend: !1, ariaLabel: "Today's power by source" }),
      e.sun ? /* @__PURE__ */ a.jsx(me, { icon: He, color: d.solar, label: "Sun", children: /* @__PURE__ */ a.jsx(va, { home: e }) }) : null,
      e.today.some((o) => o.price !== null) ? /* @__PURE__ */ a.jsx(me, { icon: Y.grid, color: d.grid, label: "Price", children: /* @__PURE__ */ a.jsx(Ae, { home: e, kind: "price" }) }) : null,
      e.today.some((o) => o.co2 !== null) ? /* @__PURE__ */ a.jsx(me, { icon: le, color: d.clean, label: "Grid carbon", children: /* @__PURE__ */ a.jsx(Ae, { home: e, kind: "co2" }) }) : null,
      /* @__PURE__ */ a.jsx(ya, { home: e, label: !0 })
    ] }),
    /* @__PURE__ */ a.jsx(ma, { home: e }),
    /* @__PURE__ */ a.jsx(wa, { home: e }),
    /* @__PURE__ */ a.jsx(ha, { home: e, width: t })
  ] });
}
function Le({ home: e, width: t, Now: r = ia, Today: o = Na, Cards: n = Xt, skin: s }) {
  const i = t < 640, l = s === void 0 ? i ? sa : na : s ?? {};
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ a.jsx(r, { home: e, width: t }),
    /* @__PURE__ */ a.jsx(o, { home: e, width: t }),
    /* @__PURE__ */ a.jsx(yt.Provider, { value: l, children: i ? /* @__PURE__ */ a.jsx(Yt, { home: e, width: t }) : /* @__PURE__ */ a.jsx(n, { home: e, width: t }) })
  ] });
}
function Te({ width: e }) {
  const t = e < 640, r = e >= 1e3;
  return /* @__PURE__ */ a.jsxs("div", { "aria-busy": "true", "aria-label": "Loading energy", className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-3 px-1", children: [
      /* @__PURE__ */ a.jsx(B, { className: "h-4 w-24 rounded-lg" }),
      /* @__PURE__ */ a.jsx(B, { className: "h-9 w-full max-w-md rounded-xl" }),
      /* @__PURE__ */ a.jsx("div", { className: "grid gap-4", style: { gridTemplateColumns: `repeat(${t ? 2 : 4}, minmax(0, 1fr))` }, children: Array.from({ length: 4 }, (o, n) => /* @__PURE__ */ a.jsx(B, { className: "h-16 rounded-2xl" }, n)) })
    ] }),
    /* @__PURE__ */ a.jsx(B, { className: "rounded-[26px]", style: { height: t ? 420 : 500 } }),
    t ? /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ a.jsx("div", { className: "flex gap-2.5 overflow-hidden", children: Array.from({ length: 3 }, (o, n) => /* @__PURE__ */ a.jsx(B, { className: "h-[92px] w-[136px] shrink-0 rounded-[22px]" }, n)) }),
      /* @__PURE__ */ a.jsx(B, { className: "h-72 rounded-[26px]" })
    ] }) : /* @__PURE__ */ a.jsx("div", { className: "grid gap-4", style: { gridTemplateColumns: `repeat(${r ? 3 : 2}, minmax(0, 1fr))` }, children: Array.from({ length: r ? 6 : 4 }, (o, n) => /* @__PURE__ */ a.jsx(B, { className: "h-64 rounded-[26px]" }, n)) })
  ] });
}
function ka({ haUrl: e }) {
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "Energy not set up", className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ a.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ a.jsx(C, { icon: Je, size: 30 }) }),
    /* @__PURE__ */ a.jsxs("div", { className: "max-w-md", children: [
      /* @__PURE__ */ a.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: "Energy isn’t set up yet" }),
      /* @__PURE__ */ a.jsx("p", { className: "mt-2 text-[15px] text-muted", children: "Add your grid meter in Home Assistant’s Energy dashboard, and solar, a battery, devices, gas or water if you have them. Live power, today’s timeline, costs and history then appear here." }),
      /* @__PURE__ */ a.jsx("p", { className: "mt-2 text-sm text-muted", children: "Prices (Nordpool, Tibber), grid carbon (Electricity Maps) and a solar forecast add more when they are installed." })
    ] }),
    e ? /* @__PURE__ */ a.jsxs(he, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(`${e.replace(/\/$/, "")}/config/energy`, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ a.jsx(C, { icon: St, size: 16 }),
      "Set up Energy in Home Assistant"
    ] }) : null
  ] });
}
function Oe({ lastSeen: e, onRetry: t, children: r }) {
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a.jsxs(J, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ a.jsx(J.Indicator, { children: /* @__PURE__ */ a.jsx(C, { icon: Ye, size: 18 }) }),
      /* @__PURE__ */ a.jsxs(J.Content, { children: [
        /* @__PURE__ */ a.jsx(J.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ a.jsxs(J.Description, { children: [
          "Showing the last known numbers from ",
          F(e),
          ". Live power is paused until it’s back."
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs(he, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: t, children: [
        /* @__PURE__ */ a.jsx(C, { icon: Mt, size: 15 }),
        "Retry"
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: r })
  ] });
}
function Ba() {
  const { home: e, loading: t, notSetUp: r, offline: o, failed: n, lastSeen: s, refresh: i } = qt(), l = Qe({ width: 375, height: 0 }), c = l.width, u = pe(($) => $.serverUrl), f = b.useRef(i);
  f.current = i;
  const v = b.useMemo(() => [{ id: "refresh", label: "Refresh statistics", icon: Ct, onAction: () => f.current() }], []);
  Ze({ menu: v });
  const I = () => {
    const $ = ce.getCurrentUrl(), S = ce.getCurrentToken();
    $ && S && ce.connect($, S, !0), i();
  };
  return /* @__PURE__ */ a.jsx("div", { ref: l.ref, className: "min-w-0", children: t ? /* @__PURE__ */ a.jsx(Te, { width: c }) : r ? /* @__PURE__ */ a.jsx(ka, { haUrl: u }) : n ? /* @__PURE__ */ a.jsx(Oe, { lastSeen: s, onRetry: I, children: /* @__PURE__ */ a.jsx(Te, { width: c }) }) : o ? /* @__PURE__ */ a.jsx(Oe, { lastSeen: s, onRetry: I, children: /* @__PURE__ */ a.jsx(Le, { home: e, width: c }) }) : /* @__PURE__ */ a.jsx(Le, { home: e, width: c }) });
}
export {
  Ba as default
};
