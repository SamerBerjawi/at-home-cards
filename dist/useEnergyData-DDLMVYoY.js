import { bc as A, d as ce, y as Fe, r as L, fv as Pe } from "./cards-DgYK5OvA.js";
import { s as Ce, q as ke } from "./haStatisticsStorage-CThzr3V_.js";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
const Te = {
  energy_sources: [],
  device_consumption: [],
  device_consumption_water: []
};
function Ee(t) {
  var f, n, r;
  return t ? (((f = t.energy_sources) == null ? void 0 : f.length) ?? 0) > 0 || (((n = t.device_consumption) == null ? void 0 : n.length) ?? 0) > 0 || (((r = t.device_consumption_water) == null ? void 0 : r.length) ?? 0) > 0 : !1;
}
function Ie(t, f) {
  const n = [], r = [], s = [], w = [], c = [];
  let u, _ = 0;
  const m = [], o = [], a = [], h = [], S = [], x = [], F = [], y = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
  if (t != null && t.energy_sources && Array.isArray(t.energy_sources)) {
    for (const b of t.energy_sources)
      if (b.type === "solar") {
        const e = b;
        e.stat_energy_from && (n.push({
          statId: e.stat_energy_from,
          name: e.name,
          forecastConfigEntries: e.config_entry_solar_forecast
        }), y.add(e.stat_energy_from)), e.stat_rate && (S.push(e.stat_rate), y.add(e.stat_rate));
      } else if (b.type === "grid") {
        const e = b;
        if (typeof e.cost_adjustment_day == "number" && (_ += e.cost_adjustment_day), e.stat_rate && (x.push(e.stat_rate), y.add(e.stat_rate)), Array.isArray(e.flow_from) && e.flow_from.length > 0)
          for (const d of e.flow_from)
            d.stat_energy_from && (r.push({
              statId: d.stat_energy_from,
              statCost: d.stat_cost,
              priceEntity: d.entity_energy_price,
              fixedPrice: d.number_energy_price
            }), y.add(d.stat_energy_from), d.stat_cost && y.add(d.stat_cost), d.entity_energy_price && M.add(d.entity_energy_price)), d.stat_rate && (x.push(d.stat_rate), y.add(d.stat_rate));
        else e.stat_energy_from && (r.push({
          statId: e.stat_energy_from,
          statCost: e.stat_cost,
          priceEntity: e.entity_energy_price,
          fixedPrice: e.number_energy_price
        }), y.add(e.stat_energy_from), e.stat_cost && y.add(e.stat_cost), e.entity_energy_price && M.add(e.entity_energy_price));
        if (Array.isArray(e.flow_to) && e.flow_to.length > 0)
          for (const d of e.flow_to)
            d.stat_energy_to && (s.push({
              statId: d.stat_energy_to,
              statCompensation: d.stat_compensation,
              priceEntity: d.entity_energy_price,
              fixedPrice: d.number_energy_price
            }), y.add(d.stat_energy_to), d.stat_compensation && y.add(d.stat_compensation), d.entity_energy_price && M.add(d.entity_energy_price)), d.stat_rate && (x.push(d.stat_rate), y.add(d.stat_rate));
        else if (e.stat_energy_to) {
          s.push({
            statId: e.stat_energy_to,
            statCompensation: e.stat_compensation,
            priceEntity: e.entity_energy_price_export || e.entity_energy_price,
            fixedPrice: e.number_energy_price_export ?? e.number_energy_price
          }), y.add(e.stat_energy_to), e.stat_compensation && y.add(e.stat_compensation);
          const d = e.entity_energy_price_export || e.entity_energy_price;
          d && M.add(d);
        }
      } else if (b.type === "battery") {
        const e = b;
        e.stat_energy_to && (w.push({ statId: e.stat_energy_to, name: e.name }), y.add(e.stat_energy_to)), e.stat_energy_from && (c.push({ statId: e.stat_energy_from, name: e.name }), y.add(e.stat_energy_from)), e.stat_rate && (F.push(e.stat_rate), y.add(e.stat_rate)), e.stat_soc && (u = e.stat_soc);
      } else if (b.type === "gas") {
        const e = b;
        e.stat_energy_from && (m.push({
          statId: e.stat_energy_from,
          statCost: e.stat_cost,
          priceEntity: e.entity_energy_price,
          fixedPrice: e.number_energy_price,
          unitOfMeasurement: e.unit_of_measurement,
          name: e.name
        }), y.add(e.stat_energy_from), e.stat_cost && y.add(e.stat_cost), e.entity_energy_price && M.add(e.entity_energy_price));
      } else if (b.type === "water") {
        const e = b;
        e.stat_energy_from && (o.push({
          statId: e.stat_energy_from,
          statCost: e.stat_cost,
          priceEntity: e.entity_energy_price,
          fixedPrice: e.number_energy_price,
          unitOfMeasurement: e.unit_of_measurement,
          name: e.name
        }), y.add(e.stat_energy_from), e.stat_cost && y.add(e.stat_cost), e.entity_energy_price && M.add(e.entity_energy_price));
      }
  }
  if (f && (S.length === 0 && (f["sensor.inverter_input_power"] ? (S.push("sensor.inverter_input_power"), y.add("sensor.inverter_input_power")) : f["sensor.mppt_total_input_power"] ? (S.push("sensor.mppt_total_input_power"), y.add("sensor.mppt_total_input_power")) : f["sensor.solar_power"] ? (S.push("sensor.solar_power"), y.add("sensor.solar_power")) : f["sensor.pv_power"] ? (S.push("sensor.pv_power"), y.add("sensor.pv_power")) : f["sensor.inverter_active_power"] && w.length === 0 && c.length === 0 && (S.push("sensor.inverter_active_power"), y.add("sensor.inverter_active_power"))), x.length === 0 && (f["sensor.meter_active_power_inverted"] ? (x.push("sensor.meter_active_power_inverted"), y.add("sensor.meter_active_power_inverted")) : f["sensor.meter_active_power"] ? (x.push("sensor.meter_active_power"), y.add("sensor.meter_active_power")) : f["sensor.grid_power"] ? (x.push("sensor.grid_power"), y.add("sensor.grid_power")) : f["sensor.power_meter"] && (x.push("sensor.power_meter"), y.add("sensor.power_meter"))), F.length === 0 && (f["sensor.battery_charge_discharge_power_inverted"] ? (F.push("sensor.battery_charge_discharge_power_inverted"), y.add("sensor.battery_charge_discharge_power_inverted")) : f["sensor.battery_charge_discharge_power"] ? (F.push("sensor.battery_charge_discharge_power"), y.add("sensor.battery_charge_discharge_power")) : f["sensor.battery_power"] && (F.push("sensor.battery_power"), y.add("sensor.battery_power"))), !u && f["sensor.battery_state_of_capacity"] && (u = "sensor.battery_state_of_capacity")), t != null && t.device_consumption && Array.isArray(t.device_consumption))
    for (const b of t.device_consumption)
      b.stat_consumption && (a.push({
        statId: b.stat_consumption,
        name: b.name,
        includedInStat: b.included_in_stat
      }), y.add(b.stat_consumption));
  if (t != null && t.device_consumption_water && Array.isArray(t.device_consumption_water))
    for (const b of t.device_consumption_water)
      b.stat_consumption && (h.push({
        statId: b.stat_consumption,
        name: b.name
      }), y.add(b.stat_consumption));
  return {
    solarSources: n,
    gridImport: r,
    gridExport: s,
    batteryCharging: w,
    batteryDischarging: c,
    batterySoC: u,
    costAdjustmentDay: _,
    gasSources: m,
    waterSources: o,
    deviceConsumption: a,
    deviceConsumptionWater: h,
    allStatisticIds: Array.from(y),
    allPriceEntityIds: Array.from(M),
    powerStatisticIds: {
      solar: S,
      grid: x,
      battery: F
    }
  };
}
const Ne = {
  energy_sources: [
    {
      type: "solar",
      stat_energy_from: "sensor.solar_production_energy",
      name: "Rooftop Solar Array"
    },
    {
      type: "grid",
      flow_from: [
        {
          stat_energy_from: "sensor.grid_import_energy",
          number_energy_price: 0.28
        }
      ],
      flow_to: [
        {
          stat_energy_to: "sensor.grid_export_energy",
          number_energy_price: 0.09
        }
      ],
      cost_adjustment_day: 0.35,
      name: "Grid Connection"
    },
    {
      type: "battery",
      stat_energy_from: "sensor.battery_discharging_energy",
      stat_energy_to: "sensor.battery_charging_energy",
      stat_soc: "sensor.battery_state_of_charge",
      name: "Home Battery Storage"
    }
  ],
  device_consumption: [
    { stat_consumption: "sensor.heat_pump_energy", name: "Heat Pump / HVAC" },
    { stat_consumption: "sensor.ev_charger_energy", name: "EV Wallbox" },
    { stat_consumption: "sensor.kitchen_appliances_energy", name: "Kitchen & Cooking" },
    { stat_consumption: "sensor.water_heater_energy", name: "Hot Water Tank" },
    { stat_consumption: "sensor.living_room_electronics_energy", name: "Media & Entertainment" }
  ]
};
let se = null;
const Le = 600 * 1e3;
function We() {
  se = null;
}
async function Ae(t, f = !1) {
  if (!f && se && se.expiresAt > Date.now())
    return se.data;
  if (A && !A.isDemo()) {
    if (A.getStatus() === "connected")
      try {
        const n = await A.sendRequest("energy/get_prefs");
        if (n && typeof n == "object")
          return se = { data: n, expiresAt: Date.now() + Le }, n;
      } catch (n) {
        console.warn("[haEnergyPreferences] haWebSocketService energy/get_prefs error:", n);
      }
    return Te;
  }
  return Ne;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Timestamp collection and the canonical slot grid for a statistics period.
 */
function Ke(t) {
  const { allStatisticIds: f, stats: n, forecastData: r, startTimeMs: s, endTimeMs: w } = t, c = [];
  for (const _ of f) {
    const m = n[_];
    if (Array.isArray(m))
      for (const o of m) {
        const a = o.start, h = typeof a == "number" ? a > 1e11 ? a : a * 1e3 : new Date(a).getTime();
        if (!isNaN(h)) {
          if (typeof s == "number" && h < s || typeof w == "number" && h > w) continue;
          c.push(h);
        }
      }
  }
  const u = {};
  if (r) {
    if ("wh_hours" in r && typeof r.wh_hours == "object")
      Object.assign(u, r.wh_hours);
    else if (typeof r == "object") {
      for (const _ of Object.values(r))
        if (_ && typeof _ == "object" && "wh_hours" in _ && _.wh_hours)
          for (const [m, o] of Object.entries(_.wh_hours))
            u[m] = (u[m] || 0) + (Number(o) || 0);
    }
    for (const _ of Object.keys(u)) {
      const m = new Date(_).getTime();
      if (!isNaN(m)) {
        if (typeof s == "number" && m < s || typeof w == "number" && m > w) continue;
        c.push(m);
      }
    }
  }
  return { rawTimestamps: c, forecastWhHours: u };
}
function He(t) {
  const { rawTimestamps: f, periodType: n, daysInPeriod: r, startTimeMs: s, endTimeMs: w } = t, c = [];
  if (f.length > 0 || typeof s == "number" && typeof w == "number") {
    const u = f.length > 0 ? Math.min(...f) : s || 0, _ = f.length > 0 ? Math.max(...f) : w || 0;
    if (n === "5minute") {
      const o = new Date(u), a = new Date(o.getFullYear(), o.getMonth(), o.getDate(), 0, 0, 0, 0).getTime(), h = r === 1 && a <= u && u - a < 24 * 3600 * 1e3, S = h ? a : Math.floor(u / 3e5) * 3e5, x = h ? a + 24 * 3600 * 1e3 - 3e5 : Math.floor(_ / 3e5) * 3e5, F = Math.min(Math.floor(_ / 3e5) * 3e5, x);
      for (let y = S; y <= F; y += 3e5)
        c.push(y);
    } else if (n === "hour") {
      const o = new Date(u), a = new Date(o.getFullYear(), o.getMonth(), o.getDate(), 0, 0, 0, 0).getTime(), h = a + 23 * 36e5, S = a <= u && u - a < 24 * 3600 * 1e3 ? a : Math.floor(u / 36e5) * 36e5, x = a <= u && u - a < 24 * 3600 * 1e3 ? Math.max(h, Math.floor(_ / 36e5) * 36e5) : Math.floor(_ / 36e5) * 36e5;
      for (let F = S; F <= x; F += 36e5)
        c.push(F);
    } else if (n === "day")
      if (typeof s == "number" && typeof w == "number" && s < w) {
        const m = new Date(s);
        m.setHours(0, 0, 0, 0);
        const o = new Date(w);
        o.setHours(0, 0, 0, 0);
        const a = new Date(m);
        for (; a.getTime() <= o.getTime(); )
          c.push(a.getTime()), a.setDate(a.getDate() + 1);
      } else {
        const m = /* @__PURE__ */ new Map();
        for (const o of f) {
          const a = new Date(o), h = `${a.getFullYear()}-${a.getMonth() + 1}-${a.getDate()}`;
          if (!m.has(h)) {
            const S = new Date(a.getFullYear(), a.getMonth(), a.getDate(), 0, 0, 0, 0).getTime();
            m.set(h, S);
          }
        }
        c.push(...Array.from(m.values()).sort((o, a) => o - a));
      }
    else if (n === "month")
      if (typeof s == "number" && typeof w == "number" && s < w) {
        const m = new Date(s), o = new Date(w), a = new Date(m.getFullYear(), m.getMonth(), 1, 0, 0, 0, 0), h = new Date(o.getFullYear(), o.getMonth(), 1, 0, 0, 0, 0);
        for (; a.getTime() <= h.getTime(); )
          c.push(a.getTime()), a.setMonth(a.getMonth() + 1);
      } else {
        const m = /* @__PURE__ */ new Map();
        for (const o of f) {
          const a = new Date(o), h = `${a.getFullYear()}-${a.getMonth() + 1}`;
          if (!m.has(h)) {
            const S = new Date(a.getFullYear(), a.getMonth(), 1, 0, 0, 0, 0).getTime();
            m.set(h, S);
          }
        }
        c.push(...Array.from(m.values()).sort((o, a) => o - a));
      }
    if (typeof s == "number" || typeof w == "number") {
      const m = c.filter((o) => !(typeof s == "number" && o < s - 36e5 || typeof w == "number" && o > w + 36e5));
      c.length = 0, c.push(...m);
    }
  }
  return c;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Pre-bins each entity's statistics into canonical slots and gap-interpolates counters.
 */
function Oe(t) {
  var u, _, m, o, a;
  const { stats: f, states: n, metadata: r, periodType: s } = t, w = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  for (const [h, S] of Object.entries(f)) {
    if (!Array.isArray(S) || S.length === 0) continue;
    const x = /* @__PURE__ */ new Map();
    w.set(h, x);
    const F = /* @__PURE__ */ new Map();
    c.set(h, F);
    const y = (((_ = (u = n[h]) == null ? void 0 : u.attributes) == null ? void 0 : _.unit_of_measurement) || "").trim().toLowerCase(), M = (((m = r[h]) == null ? void 0 : m.unit_of_measurement) || "").trim().toLowerCase(), b = ((a = (o = n[h]) == null ? void 0 : o.attributes) == null ? void 0 : a.device_class) === "power" || h.includes("power") || h.includes("mppt") || h.includes("rate");
    let e = y;
    (!e || b && (e === "kwh" || e === "wh")) && (e = M && M !== "kwh" ? M : b ? "w" : "");
    for (const d of S)
      if (typeof d.mean == "number" && !isNaN(d.mean)) {
        let D = d.mean;
        e === "w" || e === "watt" || e === "watts" ? D = d.mean / 1e3 : e === "kw" ? D = d.mean : e === "mw" ? D = d.mean * 1e3 : (Math.abs(d.mean) > 25 || b) && (D = d.mean / 1e3);
        const C = d.start, W = typeof C == "number" ? C > 1e11 ? C : C * 1e3 : new Date(C).getTime();
        if (!isNaN(W)) {
          const E = s === "5minute" ? 3e5 : 36e5, g = Math.round(W / E) * E;
          F.set(g, D);
        }
      }
    if (s === "5minute" || s === "hour") {
      const d = s === "5minute" ? 3e5 : 36e5, D = S.map((g) => {
        const i = g.start, l = typeof i == "number" ? i > 1e11 ? i : i * 1e3 : new Date(i).getTime();
        let p = typeof g.change == "number" ? g.change : 0;
        return p < 0 && (p = 0), s === "5minute" && p > 5 && (p = 0), { time: l, change: p };
      }).filter((g) => !isNaN(g.time)).sort((g, i) => g.time - i.time), C = /* @__PURE__ */ new Map();
      for (const g of D) {
        const i = Math.round(g.time / d) * d;
        C.set(i, (C.get(i) || 0) + g.change);
      }
      const W = Array.from(C.keys()).sort((g, i) => g - i);
      let E = null;
      for (const g of W) {
        const i = C.get(g) || 0;
        if (E === null) {
          x.set(g, i), E = g;
          continue;
        }
        const l = Math.round((g - E) / d);
        if (l <= 1)
          x.set(g, i);
        else if (l <= 12) {
          const p = i / l;
          for (let v = E + d; v <= g; v += d)
            x.set(v, p);
        } else
          x.set(g, i);
        E = g;
      }
    } else if (s === "day")
      for (const d of S) {
        const D = d.start, C = typeof D == "number" ? D > 1e11 ? D : D * 1e3 : new Date(D).getTime();
        if (isNaN(C)) continue;
        const W = new Date(C), E = new Date(W.getFullYear(), W.getMonth(), W.getDate(), 0, 0, 0, 0).getTime(), g = typeof d.change == "number" && d.change > 0 ? d.change : 0;
        x.set(E, (x.get(E) || 0) + g);
      }
    else if (s === "month")
      for (const d of S) {
        const D = d.start, C = typeof D == "number" ? D > 1e11 ? D : D * 1e3 : new Date(D).getTime();
        if (isNaN(C)) continue;
        const W = new Date(C), E = new Date(W.getFullYear(), W.getMonth(), 1, 0, 0, 0, 0).getTime(), g = typeof d.change == "number" && d.change > 0 ? d.change : 0;
        x.set(E, (x.get(E) || 0) + g);
      }
  }
  return { entitySlotChanges: w, entitySlotPowerKW: c };
}
function Be(t, f, n) {
  return { getChangeAtTime: (w, c) => {
    const u = t.get(w);
    return u && u.get(c) || 0;
  }, getPowerAtTime: (w, c) => {
    const u = f.get(w);
    if (!u || u.size === 0) return null;
    if (u.has(c)) return u.get(c);
    if (n === "5minute") {
      if (u.has(c - 3e5)) return u.get(c - 3e5);
      if (u.has(c + 3e5)) return u.get(c + 3e5);
    }
    return null;
  } };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Small lookups shared by the energy transformers.
 */
function Ge(t) {
  return (n, r) => {
    if (typeof n == "number") return n;
    if (r && t[r]) {
      const s = parseFloat(t[r].state);
      if (!isNaN(s)) return s;
    }
    return 0;
  };
}
function Ye(t) {
  return (n) => {
    const r = new Date(n);
    return t === "month" ? r.toLocaleDateString(void 0, { month: "short" }) : t === "day" ? r.toLocaleDateString(void 0, { weekday: "short", day: "numeric" }) : r.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit", hour12: !1 });
  };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Energy unit conversion.
 */
function U(t) {
  if (!t) return 1;
  const f = t.trim().toLowerCase();
  return f === "wh" ? 1e-3 : f === "kwh" ? 1 : f === "mwh" ? 1e3 : f === "gwh" ? 1e6 : f === "j" ? 1 / 36e5 : f === "kj" ? 1 / 3600 : f === "mj" ? 1 / 3.6 : f === "gj" ? 1e3 / 3.6 : 1;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Builds the per-slot energy buckets (solar, grid, battery, gas, water, devices) and derives the flow paths.
 */
function je(t) {
  var S, x, F, y, M, b;
  const {
    sortedTimestamps: f,
    extracted: n,
    metadata: r,
    periodType: s,
    forecastWhHours: w,
    hasSolar: c,
    hasBattery: u,
    formatBucketLabel: _,
    getChangeAtTime: m,
    getPowerAtTime: o
  } = t, a = [];
  let h = null;
  Object.keys(w).length > 0 && (h = 0);
  for (const e of f) {
    const d = new Date(e), D = _(e);
    let C = 0, W = !1;
    if (s === "5minute" && n.powerStatisticIds.solar.length > 0) {
      let T = 0, P = !1;
      for (const B of n.powerStatisticIds.solar) {
        const Y = o(B, e);
        Y !== null && (T += Math.max(0, Y), P = !0);
      }
      P && (C = T / 12, W = !0);
    }
    if (!W)
      for (const T of n.solarSources) {
        const P = U((S = r[T.statId]) == null ? void 0 : S.unit_of_measurement);
        C += m(T.statId, e) * P;
      }
    let E = 0, g = 0, i = !1;
    if (s === "5minute" && n.powerStatisticIds.grid.length > 0) {
      let T = 0, P = 0, B = !1;
      for (const Y of n.powerStatisticIds.grid) {
        const G = o(Y, e);
        G !== null && (B = !0, Y === "sensor.meter_active_power" ? (P += Math.max(0, G), T += Math.max(0, -G)) : (T += Math.max(0, G), P += Math.max(0, -G)));
      }
      B && (E = T / 12, g = P / 12, i = !0);
    }
    if (!i) {
      for (const T of n.gridImport) {
        const P = U((x = r[T.statId]) == null ? void 0 : x.unit_of_measurement);
        E += m(T.statId, e) * P;
      }
      for (const T of n.gridExport) {
        const P = U((F = r[T.statId]) == null ? void 0 : F.unit_of_measurement);
        g += m(T.statId, e) * P;
      }
    }
    let l = 0, p = 0, v = !1;
    if (s === "5minute" && n.powerStatisticIds.battery.length > 0) {
      let T = 0, P = 0, B = !1;
      for (const Y of n.powerStatisticIds.battery) {
        const G = o(Y, e);
        G !== null && (B = !0, Y === "sensor.battery_charge_discharge_power" ? (T += Math.max(0, G), P += Math.max(0, -G)) : (P += Math.max(0, G), T += Math.max(0, -G)));
      }
      B && (l = T / 12, p = P / 12, v = !0);
    }
    if (!v) {
      for (const T of n.batteryCharging) {
        const P = U((y = r[T.statId]) == null ? void 0 : y.unit_of_measurement);
        l += m(T.statId, e) * P;
      }
      for (const T of n.batteryDischarging) {
        const P = U((M = r[T.statId]) == null ? void 0 : M.unit_of_measurement);
        p += m(T.statId, e) * P;
      }
    }
    let k = 0;
    for (const T of n.gasSources)
      k += m(T.statId, e);
    let O = 0;
    for (const T of n.waterSources)
      O += m(T.statId, e);
    const z = {};
    for (const T of n.deviceConsumption) {
      const P = U((b = r[T.statId]) == null ? void 0 : b.unit_of_measurement);
      z[T.statId] = m(T.statId, e) * P;
    }
    let j = null;
    d.toISOString();
    for (const [T, P] of Object.entries(w)) {
      const B = new Date(T).getTime();
      Math.abs(B - e) < 18e5 && (j = (j || 0) + P / 1e3);
    }
    j !== null && h !== null && (h += j);
    const R = Math.min(C, g), V = Math.min(Math.max(0, C - R), l), K = Math.max(0, C - R - V), $ = Math.max(0, l - V), J = Math.max(0, g - R), Q = Math.max(0, p - J), I = Math.max(0, E - $);
    let N = K + I + Q;
    !c && !u && (N = E), a.push({
      startMs: e,
      endMs: e + (s === "day" ? 864e5 : s === "5minute" ? 3e5 : 36e5),
      label: D,
      isoDate: d.toISOString(),
      solar: Number(C.toFixed(4)),
      gridImport: Number(E.toFixed(4)),
      gridExport: Number(g.toFixed(4)),
      batteryCharge: Number(l.toFixed(4)),
      batteryDischarge: Number(p.toFixed(4)),
      solarToHome: Number(K.toFixed(4)),
      solarToGrid: Number(R.toFixed(4)),
      solarToBattery: Number(V.toFixed(4)),
      gridToHome: Number(I.toFixed(4)),
      gridToBattery: Number($.toFixed(4)),
      batteryToHome: Number(Q.toFixed(4)),
      batteryToGrid: Number(J.toFixed(4)),
      homeConsumption: Number(N.toFixed(4)),
      gasUsage: Number(k.toFixed(3)),
      waterUsage: Number(O.toFixed(3)),
      deviceValues: z,
      solarForecast: j !== null ? Number(j.toFixed(3)) : null
    });
  }
  return { buckets: a, forecastSolarTotal: h };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Sums buckets into period totals and self-sufficiency / self-consumption percentages.
 */
function Re(t) {
  let f = 0, n = 0, r = 0, s = 0, w = 0, c = 0, u = 0, _ = 0, m = 0, o = 0, a = 0, h = 0, S = 0, x = 0, F = 0;
  for (const b of t)
    f += b.solar, n += b.gridImport, r += b.gridExport, s += b.batteryCharge, w += b.batteryDischarge, c += b.solarToHome, u += b.solarToGrid, _ += b.solarToBattery, m += b.gridToHome, o += b.gridToBattery, a += b.batteryToHome, h += b.batteryToGrid, S += b.homeConsumption, x += b.gasUsage, F += b.waterUsage;
  let y = 0;
  S > 0 && (y = Math.min(100, Math.max(
    0,
    (c + a) / S * 100
  )));
  let M = 0;
  return f > 0 && (M = Math.min(100, Math.max(
    0,
    (f - u) / f * 100
  ))), {
    totalSolar: f,
    totalGridImport: n,
    totalGridExport: r,
    totalBatteryCharge: s,
    totalBatteryDischarge: w,
    totalSolarToHome: c,
    totalSolarToGrid: u,
    totalSolarToBattery: _,
    totalGridToHome: m,
    totalGridToBattery: o,
    totalBatteryToHome: a,
    totalBatteryToGrid: h,
    totalHomeConsumption: S,
    totalGasUsage: x,
    totalWaterUsage: F,
    selfSufficiencyPercentage: y,
    selfConsumptionPercentage: M
  };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Per-device consumption breakdown and the untracked remainder.
 */
function $e(t) {
  const { extracted: f, buckets: n, totalHomeConsumption: r, states: s, metadata: w } = t, c = {};
  for (const h of f.deviceConsumption)
    c[h.statId] = 0;
  for (const h of n)
    for (const [S, x] of Object.entries(h.deviceValues))
      c[S] = (c[S] || 0) + x;
  const u = [
    "#38bdf8",
    "#818cf8",
    "#c084fc",
    "#f472b6",
    "#fb7185",
    "#fb923c",
    "#facc15",
    "#4ade80",
    "#2dd4bf",
    "#22d3ee"
  ], _ = f.deviceConsumption.map((h, S) => {
    var M, b, e;
    const x = c[h.statId] || 0, F = r > 0 ? Math.min(100, Math.max(0, x / r * 100)) : 0, y = h.name || ((b = (M = s[h.statId]) == null ? void 0 : M.attributes) == null ? void 0 : b.friendly_name) || ((e = w[h.statId]) == null ? void 0 : e.name) || h.statId.replace("sensor.", "").replace(/_/g, " ");
    return {
      statId: h.statId,
      name: y,
      kwh: Number(x.toFixed(2)),
      percentage: Number(F.toFixed(1)),
      color: u[S % u.length]
    };
  }).sort((h, S) => S.kwh - h.kwh), m = _.reduce((h, S) => h + S.kwh, 0), o = Math.max(0, r - m), a = r > 0 ? Math.max(0, Number((o / r * 100).toFixed(1))) : 0;
  return { devices: _, untrackedKwh: o, untrackedPercentage: a };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Grid/gas/water costs and the sources table.
 */
function Ue(t) {
  var F, y, M, b, e, d, D, C, W, E;
  const { extracted: f, buckets: n, states: r, metadata: s, gasUnit: w, waterUnit: c, currencySymbol: u, getChangeAtTime: _, getPriceForSource: m } = t, o = [];
  let a = 0, h = 0, S = 0, x = 0;
  for (const g of f.gridImport) {
    const i = U((F = s[g.statId]) == null ? void 0 : F.unit_of_measurement);
    let l = 0;
    for (const k of n)
      l += _(g.statId, k.startMs) * i;
    let p = null, v;
    if (g.statCost) {
      let k = 0;
      for (const O of n)
        k += _(g.statCost, O.startMs);
      p = k, v = "Tracked cost sensor";
    } else if (g.fixedPrice !== null && g.fixedPrice !== void 0)
      p = l * g.fixedPrice, v = `${g.fixedPrice.toFixed(2)} ${u}/kWh`;
    else if (g.priceEntity) {
      const k = m(void 0, g.priceEntity);
      p = l * k, v = `${k.toFixed(2)} ${u}/kWh`;
    }
    p !== null && (a += p), o.push({
      name: ((M = (y = r[g.statId]) == null ? void 0 : y.attributes) == null ? void 0 : M.friendly_name) || "Grid Import",
      type: "grid_import",
      energyVal: Number(l.toFixed(2)),
      unit: "kWh",
      costOrCompensation: p !== null ? Number(p.toFixed(2)) : null,
      rateDescription: v
    });
  }
  for (const g of f.gridExport) {
    const i = U((b = s[g.statId]) == null ? void 0 : b.unit_of_measurement);
    let l = 0;
    for (const k of n)
      l += _(g.statId, k.startMs) * i;
    let p = null, v;
    if (g.statCompensation) {
      let k = 0;
      for (const O of n)
        k += _(g.statCompensation, O.startMs);
      p = k, v = "Tracked compensation sensor";
    } else if (g.fixedPrice !== null && g.fixedPrice !== void 0)
      p = l * g.fixedPrice, v = `${g.fixedPrice.toFixed(2)} ${u}/kWh`;
    else if (g.priceEntity) {
      const k = m(void 0, g.priceEntity);
      p = l * k, v = `${k.toFixed(2)} ${u}/kWh`;
    }
    p !== null && (h += p), o.push({
      name: ((d = (e = r[g.statId]) == null ? void 0 : e.attributes) == null ? void 0 : d.friendly_name) || "Grid Export",
      type: "grid_export",
      energyVal: Number(l.toFixed(2)),
      unit: "kWh",
      costOrCompensation: p !== null ? Number(p.toFixed(2)) : null,
      rateDescription: v
    });
  }
  for (const g of f.gasSources) {
    let i = 0;
    for (const p of n)
      i += _(g.statId, p.startMs);
    let l = null;
    if (g.statCost) {
      let p = 0;
      for (const v of n) p += _(g.statCost, v.startMs);
      l = p;
    } else g.fixedPrice && (l = i * g.fixedPrice);
    l !== null && (S += l), o.push({
      name: g.name || ((C = (D = r[g.statId]) == null ? void 0 : D.attributes) == null ? void 0 : C.friendly_name) || "Gas Consumption",
      type: "gas",
      energyVal: Number(i.toFixed(2)),
      unit: w,
      costOrCompensation: l !== null ? Number(l.toFixed(2)) : null
    });
  }
  for (const g of f.waterSources) {
    let i = 0;
    for (const p of n)
      i += _(g.statId, p.startMs);
    let l = null;
    if (g.statCost) {
      let p = 0;
      for (const v of n) p += _(g.statCost, v.startMs);
      l = p;
    } else g.fixedPrice && (l = i * g.fixedPrice);
    l !== null && (x += l), o.push({
      name: g.name || ((E = (W = r[g.statId]) == null ? void 0 : W.attributes) == null ? void 0 : E.friendly_name) || "Water Consumption",
      type: "water",
      energyVal: Number(i.toFixed(2)),
      unit: c,
      costOrCompensation: l !== null ? Number(l.toFixed(2)) : null
    });
  }
  return { financialSources: o, gridImportCost: a, gridExportCompensation: h, gasCost: S, waterCost: x };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Transforms Home Assistant energy statistics into chart-ready buckets, totals, devices and
 * financials. Each stage lives in ./energy/*; this file composes them.
 */
function he(t, f, n = {}, r = null, s = {}) {
  var re, ie, we, be, Se, Me;
  const {
    currencySymbol: w = "€",
    periodType: c = "hour",
    daysInPeriod: u = 1,
    states: _ = {},
    startTimeMs: m,
    endTimeMs: o
  } = s, a = Ie(t, _), h = a.solarSources.length > 0, S = a.gridImport.length > 0 || a.gridExport.length > 0, x = a.batteryCharging.length > 0 || a.batteryDischarging.length > 0, F = a.gasSources.length > 0, y = a.waterSources.length > 0, M = a.deviceConsumption.length > 0, b = ((re = a.gasSources[0]) == null ? void 0 : re.unitOfMeasurement) || ((we = n[(ie = a.gasSources[0]) == null ? void 0 : ie.statId]) == null ? void 0 : we.unit_of_measurement) || "m³", e = ((be = a.waterSources[0]) == null ? void 0 : be.unitOfMeasurement) || ((Me = n[(Se = a.waterSources[0]) == null ? void 0 : Se.statId]) == null ? void 0 : Me.unit_of_measurement) || "L", { rawTimestamps: d, forecastWhHours: D } = Ke({
    allStatisticIds: a.allStatisticIds,
    stats: f,
    forecastData: r,
    startTimeMs: m,
    endTimeMs: o
  }), C = He({ rawTimestamps: d, periodType: c, daysInPeriod: u, startTimeMs: m, endTimeMs: o }), { entitySlotChanges: W, entitySlotPowerKW: E } = Oe({ stats: f, states: _, metadata: n, periodType: c }), { getChangeAtTime: g, getPowerAtTime: i } = Be(W, E, c), l = Ge(_), p = Ye(c), { buckets: v, forecastSolarTotal: k } = je({
    sortedTimestamps: C,
    extracted: a,
    metadata: n,
    periodType: c,
    forecastWhHours: D,
    hasSolar: h,
    hasBattery: x,
    formatBucketLabel: p,
    getChangeAtTime: g,
    getPowerAtTime: i
  }), {
    totalSolar: O,
    totalGridImport: z,
    totalGridExport: j,
    totalBatteryCharge: R,
    totalBatteryDischarge: V,
    totalSolarToHome: K,
    totalSolarToGrid: $,
    totalSolarToBattery: J,
    totalGridToHome: Q,
    totalGridToBattery: I,
    totalBatteryToHome: N,
    totalBatteryToGrid: T,
    totalHomeConsumption: P,
    totalGasUsage: B,
    totalWaterUsage: Y,
    selfSufficiencyPercentage: G,
    selfConsumptionPercentage: fe
  } = Re(v), { devices: pe, untrackedKwh: me, untrackedPercentage: ge } = $e({
    extracted: a,
    buckets: v,
    totalHomeConsumption: P,
    states: _,
    metadata: n
  }), { financialSources: ne, gridImportCost: X, gridExportCompensation: Z, gasCost: ee, waterCost: te } = Ue({
    extracted: a,
    buckets: v,
    states: _,
    metadata: n,
    gasUnit: b,
    waterUnit: e,
    currencySymbol: w,
    getChangeAtTime: g,
    getPriceForSource: l
  }), ae = Number((a.costAdjustmentDay * u).toFixed(2)), q = Number((X + ee + te + ae - Z).toFixed(2));
  return {
    totals: {
      solar: Number(O.toFixed(2)),
      gridImport: Number(z.toFixed(2)),
      gridExport: Number(j.toFixed(2)),
      batteryCharge: Number(R.toFixed(2)),
      batteryDischarge: Number(V.toFixed(2)),
      solarToHome: Number(K.toFixed(2)),
      solarToGrid: Number($.toFixed(2)),
      solarToBattery: Number(J.toFixed(2)),
      gridToHome: Number(Q.toFixed(2)),
      gridToBattery: Number(I.toFixed(2)),
      batteryToHome: Number(N.toFixed(2)),
      batteryToGrid: Number(T.toFixed(2)),
      homeConsumption: Number(P.toFixed(2)),
      selfSufficiencyPercentage: Number(G.toFixed(1)),
      selfConsumptionPercentage: Number(fe.toFixed(1)),
      gasUsage: Number(B.toFixed(2)),
      gasUnit: b,
      waterUsage: Number(Y.toFixed(2)),
      waterUnit: e,
      solarForecastTotal: k !== null ? Number(k.toFixed(2)) : null
    },
    financials: {
      gridImportCost: Number(X.toFixed(2)),
      gridExportCompensation: Number(Z.toFixed(2)),
      gasCost: Number(ee.toFixed(2)),
      waterCost: Number(te.toFixed(2)),
      standingCharge: ae,
      netCost: q,
      currency: w,
      sources: ne
    },
    buckets: v,
    devices: pe,
    untrackedKwh: Number(me.toFixed(2)),
    untrackedPercentage: ge,
    hasSolar: h,
    hasGrid: S,
    hasBattery: x,
    hasGas: F,
    hasWater: y,
    hasDevices: M
  };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
const oe = /* @__PURE__ */ new Map(), _e = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Map();
let ue = null;
const Ve = 60 * 1e3, xe = 600 * 1e3;
function de(t, f = /* @__PURE__ */ new Date(), n, r) {
  const s = new Date(f);
  if (t === "yesterday") {
    const u = new Date(s.getFullYear(), s.getMonth(), s.getDate() - 1, 0, 0, 0, 0), _ = new Date(s.getFullYear(), s.getMonth(), s.getDate() - 1, 23, 59, 59, 999), m = u.toLocaleDateString(void 0, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    return {
      start: u.toISOString(),
      end: _.toISOString(),
      periodType: "hour",
      displayLabel: m
    };
  }
  if (t === "7d") {
    const u = new Date(s.getFullYear(), s.getMonth(), s.getDate(), 23, 59, 59, 999), _ = new Date(u.getTime() - 144 * 3600 * 1e3);
    _.setHours(0, 0, 0, 0);
    const m = `${_.toLocaleDateString(void 0, { month: "short", day: "numeric" })} – ${u.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" })}`;
    return {
      start: _.toISOString(),
      end: u.toISOString(),
      periodType: "day",
      displayLabel: m
    };
  }
  if (t === "day" || t === "today") {
    const u = new Date(s.getFullYear(), s.getMonth(), s.getDate(), 0, 0, 0, 0), _ = new Date(s.getFullYear(), s.getMonth(), s.getDate(), 23, 59, 59, 999), o = (/* @__PURE__ */ new Date()).toDateString() === s.toDateString() ? `Today, ${s.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" })}` : s.toLocaleDateString(void 0, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    return {
      start: u.toISOString(),
      end: _.toISOString(),
      periodType: "hour",
      displayLabel: o
    };
  }
  if (t === "week") {
    const u = s.getDay(), _ = (u === 0 ? -6 : 1) - u, m = new Date(s.getFullYear(), s.getMonth(), s.getDate() + _, 0, 0, 0, 0), o = new Date(m.getFullYear(), m.getMonth(), m.getDate() + 6, 23, 59, 59, 999), a = `${m.toLocaleDateString(void 0, { month: "short", day: "numeric" })} – ${o.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" })}`;
    return {
      start: m.toISOString(),
      end: o.toISOString(),
      periodType: "day",
      displayLabel: a
    };
  }
  if (t === "month") {
    const u = new Date(s.getFullYear(), s.getMonth(), 1, 0, 0, 0, 0), _ = new Date(s.getFullYear(), s.getMonth() + 1, 0, 23, 59, 59, 999), m = s.toLocaleDateString(void 0, { month: "long", year: "numeric" });
    return {
      start: u.toISOString(),
      end: _.toISOString(),
      periodType: "day",
      displayLabel: m
    };
  }
  if (t === "year") {
    const u = new Date(s.getFullYear(), 0, 1, 0, 0, 0, 0), _ = new Date(s.getFullYear(), 11, 31, 23, 59, 59, 999), m = `${s.getFullYear()}`;
    return {
      start: u.toISOString(),
      end: _.toISOString(),
      periodType: "month",
      displayLabel: m
    };
  }
  if (t === "custom" && n && r) {
    const u = new Date(n);
    u.setHours(0, 0, 0, 0);
    const _ = new Date(r);
    _.setHours(23, 59, 59, 999);
    const m = (_.getTime() - u.getTime()) / (24 * 3600 * 1e3);
    let o = "day";
    m <= 3 ? o = "hour" : m > 35 && (o = "month");
    const a = `${u.toLocaleDateString(void 0, { month: "short", day: "numeric" })} – ${_.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" })}`;
    return {
      start: u.toISOString(),
      end: _.toISOString(),
      periodType: o,
      displayLabel: a
    };
  }
  const w = new Date(s.getFullYear(), s.getMonth(), s.getDate(), 0, 0, 0, 0), c = new Date(s.getFullYear(), s.getMonth(), s.getDate(), 23, 59, 59, 999);
  return {
    start: w.toISOString(),
    end: c.toISOString(),
    periodType: "hour",
    displayLabel: s.toLocaleDateString()
  };
}
function qe(t, f, n) {
  const r = new Date(f);
  return t === "day" || t === "today" || t === "yesterday" ? (r.setDate(r.getDate() + n), r) : t === "week" || t === "7d" ? (r.setDate(r.getDate() + n * 7), r) : t === "month" ? (r.setMonth(r.getMonth() + n), r) : (t === "year" && r.setFullYear(r.getFullYear() + n), r);
}
function ve(t, f) {
  const n = /* @__PURE__ */ new Date();
  if (t === "day" || t === "today")
    return f.toDateString() === n.toDateString() || f > n;
  if (t === "yesterday") {
    const r = /* @__PURE__ */ new Date();
    return r.setDate(r.getDate() - 1), f >= r;
  }
  if (t === "week" || t === "7d") {
    const r = de("week", n), s = de("week", f);
    return new Date(s.end).getTime() >= new Date(r.end).getTime();
  }
  return t === "month" ? f.getFullYear() === n.getFullYear() && f.getMonth() >= n.getMonth() : t === "year" ? f.getFullYear() >= n.getFullYear() : !1;
}
async function ze(t, f = []) {
  const n = Array.from(new Set(f.filter(Boolean)));
  if (n.length === 0) return {};
  const r = n.filter((c) => !oe.has(c));
  if (r.length === 0) {
    const c = {};
    for (const u of n) {
      const _ = oe.get(u);
      _ && (c[u] = _);
    }
    return c;
  }
  if (A && !A.isDemo() && A.getStatus() === "connected" && r.length > 0)
    try {
      const c = {
        type: "recorder/get_statistics_metadata",
        statistic_ids: r
      };
      let u = null;
      if (t && typeof t.sendMessagePromise == "function" || t && typeof t.sendRequest == "function" || (u = await A.sendRequest("recorder/get_statistics_metadata", c)), Array.isArray(u))
        for (const _ of u)
          _.statistic_id && oe.set(_.statistic_id, _);
      else if (u && typeof u == "object")
        for (const [_, m] of Object.entries(u))
          m && oe.set(_, m);
    } catch (c) {
      console.warn("[haEnergyStatistics] recorder/get_statistics_metadata error:", c);
    }
  const w = {};
  for (const c of n) {
    const u = oe.get(c);
    u ? w[c] = u : w[c] = {
      statistic_id: c,
      source: "recorder",
      unit_of_measurement: c.includes("gas") ? "m³" : c.includes("water") ? "L" : "kWh",
      has_sum: !0
    };
  }
  return w;
}
async function Je(t) {
  if (ue && ue.expiresAt > Date.now())
    return ue.data;
  if (A && !A.isDemo() && A.getStatus() === "connected")
    try {
      const n = { type: "energy/solar_forecast" };
      let r = null;
      if (t && typeof t.sendMessagePromise == "function" || (r = await A.sendRequest("energy/solar_forecast")), r && typeof r == "object") {
        const s = r;
        return ue = { data: s, expiresAt: Date.now() + 900 * 1e3 }, s;
      }
    } catch (n) {
      console.debug("[haEnergyStatistics] energy/solar_forecast unavailable:", n);
    }
  return null;
}
const Qe = ke, Xe = Ce;
async function De(t, f, n = "today", r = /* @__PURE__ */ new Date(), s, w, c = !1, u) {
  const _ = Array.from(new Set(f.filter(Boolean))).sort();
  if (_.length === 0)
    return {};
  const m = de(n, r, s, w), o = u || m.periodType, a = `${o}_${m.start}_${m.end}_${_.join(",")}`;
  if (!c) {
    const S = _e.get(a);
    if (S && S.expiresAt > Date.now())
      return S.data;
  }
  if (le.has(a))
    return le.get(a);
  if (A && !A.isDemo() && A.getStatus() === "connected") {
    const S = (async () => {
      const x = new Date(m.end).getTime() < Date.now() - 36e5;
      if (!c && x && typeof window < "u") {
        const y = await Qe(_, m.start, m.end, o);
        if (y && Object.keys(y).length > 0)
          return _e.set(a, { data: y, expiresAt: Date.now() + xe }), y;
      }
      const F = {
        type: "recorder/statistics_during_period",
        start_time: m.start,
        end_time: m.end,
        statistic_ids: _,
        period: o,
        types: ["change", "sum", "mean", "state", "max", "min"]
      };
      try {
        let y = null;
        if (t && typeof t.sendMessagePromise == "function" || t && typeof t.sendRequest == "function" || (y = await A.sendRequest("recorder/statistics_during_period", F)), y && typeof y == "object") {
          const M = x ? xe : Ve;
          return _e.set(a, { data: y, expiresAt: Date.now() + M }), typeof window < "u" && Xe(y, o), y;
        }
      } catch (y) {
        console.warn("[haEnergyStatistics] recorder/statistics_during_period error:", y);
      } finally {
        le.delete(a);
      }
      return {};
    })();
    return le.set(a, S), S;
  }
  return Ze(_, m.start, m.end, o);
}
function Ze(t, f, n, r) {
  const s = new Date(f).getTime(), w = new Date(n).getTime();
  let c = 3600 * 1e3;
  r === "5minute" && (c = 300 * 1e3), r === "day" && (c = 24 * 3600 * 1e3), r === "month" && (c = 720 * 3600 * 1e3);
  const u = Math.max(1, Math.min(744, Math.ceil((w - s) / c))), _ = {};
  for (const a of t)
    _[a] = [];
  const m = {};
  for (const a of t)
    m[a] = 500;
  const o = r === "5minute" ? 5 / 60 : 1;
  for (let a = 0; a < u; a++) {
    const h = s + a * c, S = Math.min(w, h + c), x = new Date(h), F = x.getHours(), y = x.getMinutes(), M = F + y / 60, b = x.getDate();
    for (const e of t) {
      let d = 0;
      if (e.includes("solar") || e.includes("pv") || e.includes("production") || e.includes("mppt"))
        if (r === "month") {
          const D = x.getMonth();
          d = 250 + Math.sin(D / 12 * Math.PI) * 450;
        } else if (r === "day")
          d = 14.5 + Math.sin(b * 0.4) * 6;
        else if (M >= 6 && M <= 19) {
          const D = Math.sin((M - 6) / 13 * Math.PI);
          d = Math.max(0, D * 3.5) * o;
        } else
          d = 0;
      else if (e.includes("export") || e.includes("flow_to"))
        if (r === "month")
          d = 100 + Math.sin(x.getMonth() / 12 * Math.PI) * 200;
        else if (r === "day")
          d = 4.2 + Math.sin(b * 0.3) * 2;
        else if (M >= 11 && M <= 15.5) {
          const D = Math.sin((M - 6) / 13 * Math.PI);
          d = Math.max(0, D * 1.2 - 0.4) * o;
        } else
          d = 0;
      else if (e.includes("import") || e.includes("flow_from"))
        if (r === "month")
          d = 180 + Math.cos(x.getMonth() / 12 * Math.PI) * 80;
        else if (r === "day")
          d = 6.5 + Math.cos(b * 0.5) * 1.5;
        else {
          let D = 0.08;
          (M < 7 || M > 18) && (D = 0.35 + (M >= 19 && M <= 22 ? 0.45 : 0.1)), d = D * o;
        }
      else e.includes("battery") && (e.includes("charge") || e.includes("in") || e.includes("to")) ? M >= 8.5 && M <= 15.5 && (r === "hour" || r === "5minute") ? d = (M >= 10 && M <= 14 ? 2 : 1.4) * o : r === "day" ? d = 4.5 : r === "month" ? d = 120 : d = 0 : e.includes("battery") && (e.includes("discharge") || e.includes("out") || e.includes("from")) ? M >= 17.5 && M <= 23 && (r === "hour" || r === "5minute") ? d = (M >= 19 && M <= 22 ? 1.2 : 0.6) * o : r === "day" ? d = 3.8 : r === "month" ? d = 105 : d = 0.01 * o : e.includes("heat_pump") || e.includes("hvac") ? d = (M >= 6 && M <= 9 ? 0.75 : 0.35) * o : e.includes("ev") || e.includes("wallbox") || e.includes("charger") ? d = (M >= 1 && M <= 4 ? 1.8 : 0) * o : e.includes("gas") && !e.includes("energy") ? d = r === "hour" || r === "5minute" ? 0.05 * o : r === "day" ? 0.8 : 22 : e.includes("water") && !e.includes("energy") ? d = r === "hour" || r === "5minute" ? 12 * o : r === "day" ? 140 : 4200 : d = (0.08 + Math.abs(Math.sin(a * 0.2)) * 0.05) * o;
      d = Number(d.toFixed(4)), m[e] += d, _[e].push({
        start: h,
        end: S,
        change: d,
        sum: Number(m[e].toFixed(4)),
        state: d
      });
    }
  }
  return _;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
function H(t) {
  var s;
  if (!t) return null;
  const f = t.state;
  if (!f || f === "unavailable" || f === "unknown") return null;
  const n = parseFloat(f);
  if (isNaN(n)) return null;
  const r = (((s = t.attributes) == null ? void 0 : s.unit_of_measurement) || "").trim().toLowerCase();
  return r === "w" ? n / 1e3 : r === "kw" ? n : r === "mw" ? n * 1e3 : Math.abs(n) > 100 ? n / 1e3 : n;
}
function et(t = {}, f) {
  var M, b, e, d, D, C, W, E, g;
  let n = 0, r = 0, s = 0, w = 0, c = 0, u = null, _ = null, m = null, o = !1, a = !1, h = !1;
  if (f != null && f.energy_sources && Array.isArray(f.energy_sources)) {
    for (const i of f.energy_sources)
      if (i.type === "solar" && i.stat_rate && t[i.stat_rate]) {
        const l = H(t[i.stat_rate]);
        n += l !== null && l > 0 ? l : 0, o = !0;
      } else if (i.type === "grid") {
        if (Array.isArray(i.flow_from)) {
          for (const l of i.flow_from)
            if (l.stat_rate && t[l.stat_rate]) {
              const p = H(t[l.stat_rate]);
              p !== null && p > 0 && (r += p), a = !0;
            }
        }
        if (Array.isArray(i.flow_to)) {
          for (const l of i.flow_to)
            if (l.stat_rate && t[l.stat_rate]) {
              const p = H(t[l.stat_rate]);
              p !== null && p > 0 && (s += p), a = !0;
            }
        }
        if (!a && i.stat_rate && t[i.stat_rate]) {
          const l = H(t[i.stat_rate]);
          l !== null && (l >= 0 ? r += l : s += Math.abs(l), a = !0);
        }
      } else if (i.type === "battery") {
        if (i.stat_soc && t[i.stat_soc]) {
          const l = parseFloat(t[i.stat_soc].state);
          isNaN(l) || (u = Math.round(l));
        }
        if (i.stat_rate && t[i.stat_rate]) {
          const l = H(t[i.stat_rate]);
          l !== null && (l >= 0 ? w += l : c += Math.abs(l), h = !0);
        }
      }
  }
  if (!h) {
    if (t["sensor.battery_charge_discharge_power_inverted"]) {
      const i = H(t["sensor.battery_charge_discharge_power_inverted"]);
      i !== null && (w = Math.max(0, i), c = Math.max(0, -i), h = !0);
    } else if (t["sensor.battery_charge_discharge_power"]) {
      const i = H(t["sensor.battery_charge_discharge_power"]);
      i !== null && (c = Math.max(0, i), w = Math.max(0, -i), h = !0);
    }
  }
  if (u === null && t["sensor.battery_state_of_capacity"]) {
    const i = parseFloat(t["sensor.battery_state_of_capacity"].state);
    !isNaN(i) && i >= 0 && i <= 100 && (u = Math.round(i));
  }
  if (!a) {
    if (t["sensor.meter_active_power_inverted"]) {
      const i = H(t["sensor.meter_active_power_inverted"]);
      i !== null && (r = Math.max(0, i), s = Math.max(0, -i), a = !0);
    } else if (t["sensor.meter_active_power"]) {
      const i = H(t["sensor.meter_active_power"]);
      i !== null && (s = Math.max(0, i), r = Math.max(0, -i), a = !0);
    }
  }
  let S = !1;
  if (!o) {
    if (t["sensor.inverter_input_power"]) {
      const i = H(t["sensor.inverter_input_power"]);
      n = i !== null && i > 0 ? i : 0, o = !0;
    } else if (t["sensor.mppt_total_input_power"]) {
      const i = H(t["sensor.mppt_total_input_power"]);
      n = i !== null && i > 0 ? i : 0, o = !0;
    } else if (t["sensor.solar_power"]) {
      const i = H(t["sensor.solar_power"]);
      n = i !== null && i > 0 ? i : 0, o = !0;
    } else if (t["sensor.pv_power"]) {
      const i = H(t["sensor.pv_power"]);
      n = i !== null && i > 0 ? i : 0, o = !0;
    } else if (t["sensor.inverter_active_power"]) {
      const i = H(t["sensor.inverter_active_power"]);
      i !== null && (n = Math.max(0, i - w), S = !0, o = !0);
    }
  }
  if (!o && t)
    for (const i of Object.keys(t)) {
      const l = t[i], p = i.toLowerCase(), v = (((M = l == null ? void 0 : l.attributes) == null ? void 0 : M.friendly_name) || i).toLowerCase();
      if (!(p.includes("battery") || v.includes("battery") || p.includes("grid") || v.includes("grid") || p.includes("meter") || v.includes("meter") || p.includes("charge") || v.includes("charge") || p.includes("load") || v.includes("load") || p.includes("consumption") || v.includes("consumption") || p.includes("cost") || v.includes("cost") || p.includes("forecast") || v.includes("forecast")) && (v.includes("solar") || v.includes("pv") || v.includes("photovoltaic") || p.includes("solar_power") || p.includes("pv_power") || p.includes("mppt")) && (((b = l == null ? void 0 : l.attributes) == null ? void 0 : b.device_class) === "power" || ["w", "kw"].includes((((e = l == null ? void 0 : l.attributes) == null ? void 0 : e.unit_of_measurement) || "").toLowerCase()))) {
        const k = H(l);
        if (k !== null && k > 0) {
          n = k, o = !0;
          break;
        }
      }
    }
  if (!a && t)
    for (const i of Object.keys(t)) {
      const l = t[i], p = i.toLowerCase(), v = (((d = l == null ? void 0 : l.attributes) == null ? void 0 : d.friendly_name) || i).toLowerCase();
      if (!(p.includes("battery") || v.includes("battery") || p.includes("solar") || v.includes("solar")) && (v.includes("grid") || v.includes("meter") || p.includes("grid_power")) && (((D = l == null ? void 0 : l.attributes) == null ? void 0 : D.device_class) === "power" || ["w", "kw"].includes((((C = l == null ? void 0 : l.attributes) == null ? void 0 : C.unit_of_measurement) || "").toLowerCase()))) {
        const k = H(l);
        if (k !== null) {
          k >= 0 ? r = k : s = Math.abs(k), a = !0;
          break;
        }
      }
    }
  if (u === null && t)
    for (const i of Object.keys(t)) {
      const l = t[i], p = (((W = l == null ? void 0 : l.attributes) == null ? void 0 : W.friendly_name) || i).toLowerCase();
      if ((p.includes("battery") || i.includes("battery")) && (p.includes("soc") || p.includes("charge") || ((E = l == null ? void 0 : l.attributes) == null ? void 0 : E.device_class) === "battery" || ((g = l == null ? void 0 : l.attributes) == null ? void 0 : g.unit_of_measurement) === "%")) {
        const v = parseFloat(l == null ? void 0 : l.state);
        if (!isNaN(v) && v >= 0 && v <= 100) {
          u = Math.round(v);
          break;
        }
      }
    }
  S && c > 0 && n > 0 && (n = Number((n + c).toFixed(2)));
  const x = r - s, F = w - c, y = Math.max(
    0,
    n + r + w - s - c
  );
  return {
    solarPowerKW: Number(n.toFixed(2)),
    gridPowerKW: Number(x.toFixed(2)),
    gridImportPowerKW: Number(r.toFixed(2)),
    gridExportPowerKW: Number(s.toFixed(2)),
    batteryPowerKW: Number(F.toFixed(2)),
    batteryDischargePowerKW: Number(w.toFixed(2)),
    batteryChargePowerKW: Number(c.toFixed(2)),
    batterySoC: u,
    homeConsumptionKW: Number(y.toFixed(2)),
    gasRate: _,
    waterRate: m
  };
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
const ye = he(
  Te,
  {},
  {},
  null,
  { currencySymbol: "€", periodType: "hour", daysInPeriod: 1, states: {} }
);
function ot(t = {}) {
  const {
    autoRefreshIntervalMs: f = 0,
    initialPeriod: n = "day"
  } = t, r = ce(Fe((I) => I.states)), s = ce((I) => I.isLiveMode), w = ce((I) => I.connectionStatus), [c, u] = L.useState(n), [_, m] = L.useState(() => /* @__PURE__ */ new Date()), [o, a] = L.useState(null), [h, S] = L.useState("loading"), [x, F] = L.useState(!1), [y, M] = L.useState(!1), b = L.useRef(!1), [e, d] = L.useState(null), [D, C] = L.useState(null), [W, E] = L.useState(null), [g, i] = L.useState(ye), [l, p] = L.useState("€"), [v, k] = L.useState(0), O = L.useRef({}), z = L.useCallback((I) => {
    u(I), m(/* @__PURE__ */ new Date());
  }, []), j = L.useCallback((I) => {
    if (c === "custom" && o) {
      const N = o.end.getTime() - o.start.getTime(), T = Math.max(24 * 3600 * 1e3, N + 1), P = new Date(o.start.getTime() + I * T), B = new Date(o.end.getTime() + I * T), Y = /* @__PURE__ */ new Date();
      if (I > 0 && P > Y) return;
      a({ start: P, end: B });
      return;
    }
    m((N) => qe(c, N, I));
  }, [c, o]), R = L.useMemo(() => {
    if (c === "custom" && o) {
      const I = /* @__PURE__ */ new Date();
      return I.setHours(23, 59, 59, 999), o.end.getTime() >= I.getTime();
    }
    return ve(c, _);
  }, [c, _, o]), V = L.useCallback((I, N) => {
    a({ start: I, end: N }), u("custom");
  }, []), K = L.useMemo(() => de(c, _, o == null ? void 0 : o.start, o == null ? void 0 : o.end), [c, _, o]), $ = L.useMemo(() => {
    const I = new Date(K.start).getTime(), N = new Date(K.end).getTime();
    return Math.max(1, Math.round((N - I) / (24 * 3600 * 1e3)));
  }, [K]);
  L.useEffect(() => {
    s && w === "connected" && A && !A.isDemo() && A.sendRequest("get_config").then((I) => {
      I != null && I.currency && p(I.currency);
    }).catch(() => {
    });
  }, [s, w]), L.useEffect(() => {
    if (s && w !== "connected") {
      b.current || S("loading");
      return;
    }
    let I = !1;
    return b.current || S("loading"), F(!0), d(null), (async () => {
      try {
        const N = await Ae();
        if (I) return;
        if (s && !Ee(N)) {
          C(N), E(null), i(ye), S("unconfigured");
          return;
        }
        const T = ce.getState().states || {}, P = Ie(N, T);
        if (C(N), E(P), P.allStatisticIds.length === 0) {
          i(ye), S(s ? "unconfigured" : "ready");
          return;
        }
        const B = K.periodType === "hour" || c === "day" || c === "today" || c === "yesterday", Y = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0), G = new Date(K.end).getTime() >= Y, fe = P.solarSources.length > 0 && G, me = P.allStatisticIds.filter((q) => !O.current[q]).length > 0, [ge, ne, X] = await Promise.all([
          De(
            void 0,
            P.allStatisticIds,
            c,
            _,
            o == null ? void 0 : o.start,
            o == null ? void 0 : o.end,
            !1,
            K.periodType
          ),
          me ? ze(void 0, P.allStatisticIds) : Promise.resolve(O.current),
          fe ? Je(void 0) : Promise.resolve(null)
        ]);
        if (I) return;
        ne && (O.current = { ...O.current, ...ne });
        const Z = O.current, ee = new Date(K.start).getTime(), te = new Date(K.end).getTime(), ae = he(
          N,
          ge,
          Z,
          X,
          {
            currencySymbol: l,
            periodType: K.periodType,
            daysInPeriod: $,
            states: T,
            startTimeMs: ee,
            endTimeMs: te
          }
        );
        i(ae), S("ready"), F(!1), M(!0), b.current = !0, B && De(
          void 0,
          P.allStatisticIds,
          c,
          _,
          o == null ? void 0 : o.start,
          o == null ? void 0 : o.end,
          !1,
          "5minute"
        ).then((q) => {
          if (I || !q || Object.keys(q).length === 0) return;
          const re = he(
            N,
            q,
            Z,
            X,
            {
              currencySymbol: l,
              periodType: "5minute",
              daysInPeriod: $,
              states: T,
              startTimeMs: ee,
              endTimeMs: te
            }
          );
          re.buckets.length > 0 && i((ie) => ({
            ...ie,
            powerBuckets: re.buckets
          }));
        }).catch(() => {
        });
      } catch (N) {
        if (I) return;
        console.warn("[useEnergyData] Failed to load energy dashboard:", N), F(!1), b.current || (d(Pe(N) || "Failed to load energy statistics"), S("error"));
      }
    })(), () => {
      I = !0;
    };
  }, [
    s,
    w,
    c,
    _,
    o,
    l,
    $,
    K.periodType,
    v
  ]), L.useEffect(() => {
    if (!f || f <= 0) return;
    const I = setInterval(() => {
      document.visibilityState === "visible" && ve(c, _) && k((N) => N + 1);
    }, f);
    return () => clearInterval(I);
  }, [f, c, _]), L.useEffect(() => {
    const I = () => {
      k((N) => N + 1);
    };
    if (typeof window < "u")
      return window.addEventListener("had_manual_refresh", I), () => window.removeEventListener("had_manual_refresh", I);
  }, []);
  const J = L.useCallback(async () => {
    We(), O.current = {}, k((I) => I + 1);
  }, []), Q = L.useMemo(() => et(r, D), [r, D]);
  return {
    period: c,
    setPeriod: z,
    targetDate: _,
    setTargetDate: m,
    shiftPeriod: j,
    isAtFutureLimit: R,
    dateLabel: K.displayLabel,
    customRange: o,
    setCustomRange: V,
    loadState: h,
    isLoading: !y && h === "loading",
    isFetchingStats: x,
    hasLoadedInitial: y,
    error: e,
    refresh: J,
    isLive: s && w === "connected",
    preferences: D,
    resolvedEntityIds: W,
    currency: l,
    model: g,
    realtime: Q,
    totals: g.totals,
    financials: g.financials,
    buckets: g.buckets,
    powerBuckets: g.powerBuckets || g.buckets,
    devices: g.devices,
    untrackedKwh: g.untrackedKwh,
    untrackedPercentage: g.untrackedPercentage,
    hasSolar: g.hasSolar,
    hasGrid: g.hasGrid,
    hasBattery: g.hasBattery,
    hasGas: g.hasGas,
    hasWater: g.hasWater,
    hasDevices: g.hasDevices
  };
}
export {
  De as a,
  de as c,
  ze as f,
  he as t,
  ot as u
};
