/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Centralized Apple Health & Vitals Registry
 * Strips device prefixes and maps Home Assistant companion app sensor entities
 * to structured health, activity, vitals, and body composition telemetry.
 */
const w = {
  // Activity & Movement
  healthSteps: "health_steps",
  // Fallback to 'steps'
  activeEnergy: "active_energy",
  restingEnergy: "resting_energy",
  distance: "walking_running_distance",
  // Fallback to 'distance'
  flightsClimbed: "flights_climbed",
  // Fallback to 'floors_ascended'
  exerciseTime: "exercise_time",
  activePace: "average_active_pace",
  vo2Max: "vo2_max",
  // Heart & Vitals
  heartRate: "heart_rate",
  restingHeartRate: "resting_heart_rate",
  walkingHeartRate: "walking_heart_rate_average",
  hrv: "heart_rate_variability",
  respiratoryRate: "respiratory_rate",
  bloodOxygen: "blood_oxygen",
  bpSystolic: "blood_pressure_systolic",
  bpDiastolic: "blood_pressure_diastolic",
  bloodGlucose: "blood_glucose",
  bodyTemperature: "body_temperature",
  basalBodyTemperature: "basal_body_temperature",
  // Body Composition & Nutrition
  weight: "weight",
  height: "height",
  bodyFat: "body_fat_percentage",
  leanBodyMass: "lean_body_mass",
  water: "water",
  // Sleep & Recovery
  sleepDuration: "sleep_duration",
  awake: "awake",
  coreSleep: "core_sleep",
  deepSleep: "deep_sleep",
  remSleep: "rem_sleep"
}, M = {
  healthSteps: ["steps", "step_count", "pedometer"],
  distance: ["distance", "walking_distance", "running_distance"],
  flightsClimbed: ["floors_ascended", "stairs_climbed", "floors"],
  activePace: ["active_pace", "walking_pace", "running_pace", "pace"],
  hrv: ["hrv", "heart_rate_variability_sdnn"],
  bloodOxygen: ["oxygen_saturation", "spo2", "blood_oxygen_saturation"],
  bodyFat: ["body_fat", "fat_percentage"],
  leanBodyMass: ["lean_mass"],
  water: ["water_intake", "hydration"],
  sleepDuration: ["sleep", "sleep_analysis", "total_sleep", "time_in_bed", "sleep_time"],
  awake: ["sleep_awake", "awake_time", "time_awake"],
  coreSleep: ["sleep_core", "core"],
  deepSleep: ["sleep_deep", "deep"],
  remSleep: ["sleep_rem", "rem"]
}, x = [
  "battery",
  "battery_level",
  "battery_state",
  "battery_power",
  "charger_type",
  "storage",
  "free_storage",
  "internal_storage",
  "wifi",
  "wifi_bssid",
  "wifi_ssid",
  "sim_1",
  "sim_2",
  "connection_type",
  "cellular_provider",
  "kiosk_mode",
  "app_version",
  "location",
  "geocoded_location",
  "display_name",
  "device_name",
  "proximity_sensor",
  "focus",
  "audio_output",
  "bssid",
  "ssid",
  "screen_brightness",
  "network_type"
];
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Apple Health Sensor Discovery Service
 * Automatically detects Apple Health sensors for any authenticated user
 * by stripping device-specific prefixes (e.g., `sensor.<device_id>_<suffix>`).
 * Strictly excludes generic device telemetry (battery, storage, Wi-Fi, location).
 */
function k(t) {
  return !t || t === "default" || t === "apple_health" ? "Apple Health" : t.replace(/_s_/g, "'s_").split("_").filter(Boolean).map((r) => {
    const n = r.toLowerCase();
    return n === "iphone" ? "iPhone" : n === "ipad" ? "iPad" : n === "watch" ? "Apple Watch" : n === "samer's" || n === "samer" || n === "samers" ? "Samer's" : n === "s" ? "" : r.charAt(0).toUpperCase() + r.slice(1);
  }).filter(Boolean).join(" ");
}
function E(t) {
  const e = /* @__PURE__ */ new Set(), r = [
    "_battery_level",
    "_battery_state",
    "_app_version",
    "_storage",
    "_free_storage",
    "_geocoded_location",
    "_connection_type",
    "_sim_1",
    "_sim_2",
    "_activity"
  ];
  for (const n of Object.keys(t))
    if (n.startsWith("device_tracker.")) {
      const o = n.slice(15).toLowerCase();
      o && !o.includes("router") && !o.includes("gateway") && e.add(o);
    } else if (n.startsWith("sensor.")) {
      const o = n.slice(7).toLowerCase();
      for (const i of r)
        if (o.endsWith(i)) {
          const a = o.slice(0, -i.length);
          a && e.add(a);
        }
    }
  return e;
}
function S(t) {
  const e = t.toLowerCase();
  for (const r of x)
    if (e.endsWith(`_${r}`) || e.endsWith(`.${r}`) || e.includes(`_${r}_`))
      return !0;
  return !1;
}
function D(t, e) {
  if (!t.startsWith("sensor.") || S(t)) return null;
  const r = t.slice(7), n = r.toLowerCase(), o = n.includes("health_") || n.includes("apple_health") || n.includes("sleep_") || n.includes("_sleep") || n.includes("_awake"), i = (a) => o || e && e.has(a) || a === "apple_health" || a === "default" || a.includes("iphone") || a.includes("watch") || a.includes("phone") || a.includes("ipad") || !e || e.size === 0;
  for (const [a, s] of Object.entries(w)) {
    const c = a, u = `_${s}`;
    if (r.endsWith(u)) {
      const l = r.slice(0, -u.length), d = (l || "default").toLowerCase();
      if (i(d))
        return { metricKey: c, devicePrefix: l || "default" };
    }
    if (r === s && (o || !e || e.size === 0))
      return { metricKey: c, devicePrefix: "default" };
  }
  for (const [a, s] of Object.entries(M)) {
    const c = a;
    if (s)
      for (const u of s) {
        const l = `_${u}`;
        if (r.endsWith(l)) {
          const d = r.slice(0, -l.length), v = (d || "default").toLowerCase();
          if (i(v))
            return { metricKey: c, devicePrefix: d || "default" };
        }
        if (r === u && o)
          return { metricKey: c, devicePrefix: "default" };
      }
  }
  return null;
}
function H(t) {
  const e = E(t), r = /* @__PURE__ */ new Map();
  for (const [n, o] of Object.entries(t)) {
    if (!o || typeof n != "string") continue;
    const i = D(n, e);
    if (!i) continue;
    const { metricKey: a, devicePrefix: s } = i, c = s.toLowerCase();
    if (!(e.has(c) || c.includes("iphone") || c.includes("watch") || c.includes("phone") || c === "apple_health" || c === "default") && e.size > 0)
      continue;
    r.has(s) || r.set(s, {
      deviceId: s,
      deviceName: k(s),
      sensorCount: 0,
      matchedMetrics: {}
    });
    const l = r.get(s);
    l.matchedMetrics[a] || (l.matchedMetrics[a] = n, l.sensorCount += 1);
  }
  return Array.from(r.values()).sort((n, o) => o.sensorCount - n.sensorCount);
}
function C(t, e) {
  const r = H(t);
  if (r.length === 0)
    return {
      devices: [],
      activeDevice: null,
      metricsMap: {},
      totalFound: 0
    };
  const n = e && r.find((a) => a.deviceId === e) || r[0], o = {};
  let i = 0;
  for (const [a, s] of Object.entries(n.matchedMetrics)) {
    const c = a;
    s && t[s] && (o[c] = t[s], i += 1);
  }
  return {
    devices: r,
    activeDevice: n,
    metricsMap: o,
    totalFound: i
  };
}
const F = { move: 500, exercise: 30, steps: 1e4 }, y = {
  steps: "healthSteps",
  activeEnergy: "activeEnergy",
  restingEnergy: "restingEnergy",
  exercise: "exerciseTime",
  distance: "distance",
  flights: "flightsClimbed",
  pace: "activePace",
  heartRate: "heartRate",
  restingHr: "restingHeartRate",
  walkingHr: "walkingHeartRate",
  hrv: "hrv",
  respRate: "respiratoryRate",
  vo2: "vo2Max",
  weight: "weight",
  height: "height",
  bodyFat: "bodyFat",
  leanMass: "leanBodyMass"
}, b = ["steps", "activeEnergy", "restingEnergy", "exercise", "distance", "flights"], R = [...b, "pace", "restingHr", "walkingHr", "hrv", "respRate", "vo2"], L = ["weight", "bodyFat", "leanMass"];
function $(t, e) {
  const { activeDevice: r } = C(t, e ?? void 0);
  if (!r) return null;
  const n = {};
  for (const i of Object.keys(y)) {
    const a = r.matchedMetrics[y[i]];
    a && t[a] && (n[i] = a);
  }
  if (!Object.keys(n).length) return null;
  const o = `sensor.${r.deviceId}_activity`;
  return { device: r.deviceId, name: r.deviceName, ids: n, activity: t[o] ? o : null };
}
function _(t, e, r) {
  const n = (r ?? "").toLowerCase();
  if (t === "distance") return n === "m" ? e / 1e3 : n === "mi" ? e * 1.609344 : e;
  if (t === "activeEnergy" || t === "restingEnergy") return n === "kj" ? e / 4.184 : e;
  if (t === "exercise") return n === "h" ? e * 60 : n === "s" ? e / 60 : e;
  if (t === "weight" || t === "leanMass") return n === "lb" || n === "lbs" ? e * 0.45359237 : n === "g" ? e / 1e3 : e;
  if (t === "height") return n === "m" ? e * 100 : n === "in" ? e * 2.54 : e;
  if (t === "bodyFat") return e > 0 && e <= 1 ? e * 100 : e;
  if (t === "pace") {
    if (e <= 0) return e;
    if (n === "m/s") return 1e3 / e / 60;
    if (n === "km/h") return 60 / e;
    if (n === "s/m") return e * 1e3 / 60;
    if (n === "s/km") return e / 60;
  }
  return e;
}
const m = (t) => {
  const e = Number(t);
  return t != null && t !== "" && Number.isFinite(e) ? e : null;
}, g = (t, e) => {
  var r, n;
  return e ? (n = (r = t[e]) == null ? void 0 : r.attributes) == null ? void 0 : n.unit_of_measurement : void 0;
}, h = (t) => {
  const e = new Date(t);
  return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}, f = (t) => new Date(t).setHours(0, 0, 0, 0), p = (t) => typeof t == "number" ? t < 1e12 ? t * 1e3 : t : new Date(t).getTime();
function O(t, e) {
  const r = b.includes(t) ? e.change ?? e.max ?? e.state : e.mean ?? e.state ?? e.max;
  return r != null && Number.isFinite(r) ? r : null;
}
const A = (t) => ({ date: t, steps: null, activeEnergy: null, restingEnergy: null, exercise: null, distance: null, flights: null, pace: null, restingHr: null, hrv: null, respRate: null, walkingHr: null, vo2: null, weight: null, bodyFat: null, leanMass: null });
function I(t, e, r, n, o = 365) {
  const i = f(n), a = /* @__PURE__ */ new Map();
  for (let s = o; s >= 1; s--) {
    const c = h(new Date(i).setDate(new Date(i).getDate() - s));
    a.set(c, A(c));
  }
  for (const s of R)
    for (const c of t.daily[s] ?? []) {
      const u = a.get(h(p(c.start))), l = O(s, c);
      u && l != null && (u[s] = _(s, l, g(e, r.ids[s])));
    }
  for (const s of L)
    for (const c of t.weighIns[s] ?? []) {
      const u = a.get(h(c.timestamp)), l = m(c.state);
      u && l != null && (u[s] = _(s, l, g(e, r.ids[s])));
    }
  return [...a.values()];
}
function T(t, e) {
  const r = new Date(e).getHours(), n = new Map(t.filter((i) => p(i.start) >= f(e)).map((i) => [new Date(p(i.start)).getHours(), i]));
  let o = 0;
  return Array.from({ length: 24 }, (i, a) => {
    if (a > r) return null;
    const s = n.get(a);
    if (!s) return t.length ? 0 : null;
    if (s.change != null) return Math.max(0, Math.round(s.change));
    const c = s.max ?? s.state ?? o, u = Math.max(0, c - o);
    return o = Math.max(o, c), Math.round(u);
  });
}
function W(t, e) {
  const r = f(e);
  return t.flatMap((n) => {
    const o = m(n.state);
    return o != null && o > 20 && o < 250 && n.timestamp >= r ? [{ at: n.timestamp, bpm: Math.round(o) }] : [];
  });
}
const j = ["stationary", "walking", "running", "cycling", "automotive", "unknown"];
function N(t, e) {
  const r = f(e), n = [];
  return t.forEach((o, i) => {
    var d;
    const a = o.state.toLowerCase(), s = j.includes(a) ? a : "unknown", c = Math.max(r, o.timestamp), u = Math.min(e, ((d = t[i + 1]) == null ? void 0 : d.timestamp) ?? e);
    if (u <= c) return;
    const l = n[n.length - 1];
    l && l.kind === s && l.to === c ? l.to = u : n.push({ from: c, to: u, kind: s });
  }), n;
}
function B(t, e, r, n, o = F) {
  const i = (s) => {
    var l;
    const c = e.ids[s], u = c ? m((l = t[c]) == null ? void 0 : l.state) : null;
    return u == null || !c ? null : _(s, u, g(t, c));
  }, a = (s) => {
    var l;
    const c = e.ids[s], u = c ? (l = t[c]) == null ? void 0 : l.last_changed : void 0;
    return u && new Date(u).getTime() >= f(n) ? i(s) : null;
  };
  return {
    now: n,
    goals: o,
    steps: i("steps"),
    activeEnergy: i("activeEnergy"),
    restingEnergy: i("restingEnergy"),
    exercise: i("exercise"),
    distance: i("distance"),
    flights: i("flights"),
    hourlySteps: e.ids.steps ? T(r.hourlySteps, n) : Array.from({ length: 24 }, () => null),
    heartRate: i("heartRate"),
    restingHr: i("restingHr"),
    walkingHr: i("walkingHr"),
    hrv: i("hrv"),
    respRate: i("respRate"),
    vo2: i("vo2"),
    weight: a("weight"),
    bodyFat: a("bodyFat"),
    leanMass: a("leanMass"),
    height: i("height"),
    pace: i("pace"),
    heartReadings: W(r.heart, n),
    motion: N(r.activity, n),
    days: I(r, t, e, n)
  };
}
export {
  b as CUMULATIVE,
  R as DAILY,
  F as DEFAULT_GOALS,
  L as WEIGH_INS,
  I as daysOf,
  $ as healthSensors,
  W as heartOf,
  T as hourlyOf,
  h as isoDay,
  f as midnight,
  N as motionOf,
  O as statValue,
  _ as toModel,
  B as todayOf
};
