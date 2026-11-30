const C = "none";
function E(e) {
  const t = e == null ? void 0 : e.proCarPictures;
  return !t || typeof t != "object" ? {} : Object.fromEntries(Object.entries(t).filter((a) => typeof a[1] == "string" && a[1] !== ""));
}
function W(e, t, a) {
  const n = e ?? {}, s = n.proCarPictures && typeof n.proCarPictures == "object" ? n.proCarPictures : {};
  return { ...n, proCarPictures: { ...s, [t]: a } };
}
function O(e, t, a) {
  return t ? t === C ? { ...e, picture: null, uploadedPicture: null } : { ...e, uploadedPicture: a(t) } : e;
}
const R = (e) => e.startsWith("device.") ? e.slice(7) : e, M = 864e5, S = (e) => new Date(new Date(e).getFullYear(), new Date(e).getMonth() + 1, 0).getDate(), p = (e) => new Date(e).getDate() / S(e), j = (e, t = !1) => new Date(e).toLocaleDateString(void 0, { month: t ? "long" : "short" }), w = (e) => new Date(e).getFullYear() * 12 + new Date(e).getMonth();
function I(e, t) {
  const a = (u) => e.months.find((c) => w(c.start) === w(t) - u) ?? null, n = a(0), s = (n == null ? void 0 : n.distance) ?? 0, l = a(1), r = a(12), o = s / Math.max(p(t), 1 / 31), i = l && l.distance > 0 ? o / l.distance - 1 : null;
  return { sofar: s, heading: o, last: l, lastYear: r, vsLast: i, vsLastYear: r && r.distance > 0 ? o / r.distance - 1 : null };
}
function N(e, t) {
  var y;
  const a = new Date(t).getFullYear(), n = (f) => e.months.filter((g) => new Date(g.start).getFullYear() === f), s = (f) => f.reduce((g, T) => [...g, (g.at(-1) ?? 0) + T.distance], []), l = s(n(a)), r = n(a - 1), o = s(r), i = new Date(t).getMonth(), u = r.length ? (o[i - 1] ?? 0) + (((y = r[i]) == null ? void 0 : y.distance) ?? 0) * p(t) : null, c = l.at(-1) ?? 0, h = (t - new Date(a, 0, 1).getTime()) / M;
  return { ytd: c, lastToDate: u, vs: u ? c / u - 1 : null, perDay: c / Math.max(1, h), thisYear: l, lastYear: o, best: [...e.months].sort((f, g) => g.distance - f.distance)[0] ?? null };
}
function z(e, t, a) {
  const n = e.allowance;
  if (!n || t === null) return null;
  const s = new Date(n.since);
  s.setFullYear(s.getFullYear() + n.years);
  const l = n.perYear * n.years, r = Math.min(1, Math.max(0, (a - n.since) / (s.getTime() - n.since))), o = Math.max(0, t - n.odometerAtStart), i = l * r, u = r > 0.02 ? o / r : null, c = Math.max(0, Math.round((s.getTime() - a) / M));
  return { total: l, used: o, allowedNow: i, ahead: o - i, projected: u, over: u !== null ? u - l : null, elapsed: r, end: s.getTime(), daysLeft: c, perDayLeft: c > 0 ? Math.max(0, l - o) / c : 0 };
}
function U(e, t) {
  return !t || e.per100 === null ? null : { total: e.distance * e.per100 / 100 * t.perKwh, per100: e.per100 * t.perKwh };
}
function _(e) {
  const t = [];
  let a = null;
  for (const n of e) {
    const s = n.state ?? n.max ?? null, l = n.change ?? (s !== null && a !== null ? s - a : null);
    s !== null && (a = s), !(l === null || l < 0) && t.push({ start: typeof n.start == "number" ? n.start : Date.parse(n.start), distance: l, per100: null, outside: null, charges: null });
  }
  return t;
}
const q = (e) => e === null ? "" : `${e >= 0 ? "+" : "−"}${Math.abs(Math.round(e * 100))}%`, D = { lat: 50.8467, lon: 4.3525 }, Y = { lat: 50.8382, lon: 4.3995 }, d = (e, t = 0) => new Date(2026, 10, 26, e, t).getTime(), x = { charging: d(6, 20), ready: d(7, 45), driving: d(17, 30), attention: d(19, 5), fleet: d(7, 45), quiet: d(9, 30) };
function P(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), Array.from({ length: 96 }, (a, n) => {
    const r = ((e - (95 - n) * 15 * 6e4 - t.getTime()) / 36e5 % 24 + 24) % 24, o = (i, u) => r >= i && r < u ? 16 + 30 * Math.sin((r - i) / (u - i) * Math.PI) + n * 37 % 11 : 0;
    return Math.round(Math.max(o(7.9, 8.5), o(17.2, 17.8), o(12.4, 12.6) * 0.6));
  });
}
const b = (e) => ({ plugged: !1, state: "unplugged", power: null, target: 90, targets: [50, 60, 70, 80, 85, 90, 95, 100], readyAt: null, lastSessionKwh: 38.4, ...e }), m = (e) => ({
  running: !1,
  remoteStart: !0,
  minutesLeft: null,
  cabin: 6,
  outside: 3,
  target: 21,
  extras: [
    { id: "windscreen", label: "Windscreen", on: !1 },
    { id: "rear", label: "Rear window", on: !1 },
    { id: "wheel", label: "Steering wheel", on: !1 },
    { id: "seat-driver", label: "Driver seat", on: !1 },
    { id: "seat-passenger", label: "Passenger seat", on: !1 },
    // Fitted on some trims only: the switch exists but this car reports nothing (greyed).
    { id: "seat-rear-left", label: "Rear left seat", on: !1, available: !1 },
    { id: "seat-rear-right", label: "Rear right seat", on: !1, available: !1 }
  ],
  ...e
}), K = [3, 4, 7, 10, 14, 17, 19, 19, 15, 11, 7, 4], v = (e) => Math.round(e * 10) / 10;
function k(e, t, a) {
  const n = new Date(e);
  return Array.from({ length: 24 }, (s, l) => {
    const r = new Date(n.getFullYear(), n.getMonth() - 23 + l, 1).getTime(), o = new Date(r).getMonth(), i = l * 53 % 17 / 17 - 0.5, u = K[o] + Math.round(i * 2), c = Math.round(t * (1 + 0.25 * i) * (o === 7 ? 1.45 : o === 11 ? 0.8 : 1) * (new Date(r).getFullYear() === n.getFullYear() ? 1.08 : 1) * (l === 23 ? p(e) : 1)), h = a ? v(15.5 + (18 - u) * 0.42 + i) : null;
    return {
      start: r,
      distance: c,
      per100: h,
      outside: u,
      charges: h !== null ? { sessions: Math.max(1, Math.round(c / 85)), kwh: Math.round(c * h / 100 * 1.08), home: v(0.82 + i * 0.2), full: o === 6 || o === 7 ? 2 : i > 0.3 ? 1 : 0, from: 28 + Math.round(i * 12), to: 90 } : null
    };
  });
}
function F(e, t) {
  const a = k(e, 850, !0), n = new Date(2025, 0, 15).getTime(), s = a.filter((l) => l.start >= new Date(2025, 0, 1).getTime()).reduce((l, r) => l + r.distance, 0);
  return { months: a, allowance: { perYear: 1e4, years: 4, since: n, odometerAtStart: t - s }, price: { perKwh: 0.32, currency: "EUR" } };
}
function L(e, t) {
  return { ...{
    id: "ford",
    kind: "car",
    powertrain: "ev",
    name: "The Ford",
    make: "Ford",
    model: "Mustang Mach-E",
    image: null,
    integration: "fordpass",
    seen: t - 24e4,
    asleep: !1,
    offline: !1,
    level: 74,
    range: 318,
    unit: "km",
    odometer: 21436,
    charging: b({}),
    climate: m({}),
    security: { locked: !0, alarm: "armed", open: [], stolen: !1, crashed: !1 },
    place: { ...D, zone: "Home", address: "12 Linden Street", at: t - 24e4 },
    motion: { moving: !1, speed: 0, on: !1, gear: "P", speeds: P(t) },
    today: 0,
    lastTrip: { title: null, distance: 18.2, minutes: 31, endedAt: d(17, 48) - 864e5, energyKwh: 3.6, co2SavedKg: null, calories: null },
    lifetime: null,
    mode: null,
    condition: {
      tyres: { unit: "bar", fl: 2.8, fr: 2.8, rl: 2.9, rr: 2.9, low: 2.4 },
      battery12v: 12.6,
      oil: null,
      batteryHealth: 97,
      batteryKwh: 91,
      batteryTemp: 16,
      warnings: [],
      software: { installed: "2.3.1", latest: null, stage: "idle", lastUpdate: d(3, 10) - 7776e5, nextWindow: null, blocked: null, auto: !0 },
      batteryInserted: null
    },
    actions: ["lock", "unlock", "climate", "charge-start", "charge-pause", "target", "honk", "refresh"],
    history: F(t, 21436)
  }, level: 90, range: 386, charging: b({ plugged: !0, state: "complete", lastSessionKwh: 21.8 }), climate: m({ running: !0, minutesLeft: 8, cabin: 17, extras: m({}).extras.map((n) => ({ ...n, on: n.id === "windscreen" || n.id === "seat-driver" })) }) };
}
function A(e, t) {
  const a = e === "driving";
  return {
    id: "cowboy",
    kind: "bike",
    powertrain: "ev",
    name: "Cowboy",
    make: "Cowboy",
    model: "Cowboy 4",
    image: null,
    integration: "cowboy",
    seen: t - 2 * 6e4,
    asleep: !1,
    offline: !1,
    level: e === "ready" || e === "fleet" ? 100 : e === "attention" ? 38 : 64,
    range: e === "ready" || e === "fleet" ? 70 : e === "attention" ? 27 : 45,
    unit: "km",
    odometer: 3812,
    charging: null,
    climate: null,
    security: { locked: null, alarm: null, open: [], stolen: !1, crashed: !1 },
    place: a ? { ...Y, zone: "Work", address: "Station Square", at: t - 2 * 6e4 } : { ...D, zone: "Home", address: "12 Linden Street", at: t - 2 * 6e4 },
    motion: null,
    today: a ? 6.1 : 0,
    lastTrip: { title: a ? "Morning ride" : "Evening ride", distance: 6.1, minutes: 19, endedAt: a ? d(8, 52) : d(18, 24) - 864e5, energyKwh: null, co2SavedKg: 0.9, calories: 142 },
    lifetime: { co2SavedKg: 412, hours: 214 },
    mode: "Adaptive",
    history: { months: k(t, 140, !1), allowance: null, price: null },
    condition: { tyres: null, battery12v: null, oil: null, batteryHealth: 96, batteryKwh: null, batteryTemp: null, warnings: [], software: { installed: "1.18.4", latest: e === "attention" ? "1.19.0" : null, stage: e === "attention" ? "available" : "idle", lastUpdate: null, nextWindow: null, blocked: null, auto: null }, batteryInserted: e !== "attention" },
    actions: []
  };
}
function H(e) {
  return {
    id: "volvo",
    kind: "car",
    powertrain: "ev",
    name: "EX30",
    make: "Volvo",
    model: "EX30",
    image: null,
    integration: "volvo",
    seen: e - 52 * 6e4,
    asleep: !0,
    offline: !1,
    level: 48,
    range: 160,
    unit: "km",
    odometer: 8204,
    charging: { plugged: !1, state: "unplugged", power: null, target: 80, targets: [], readyAt: null, lastSessionKwh: null },
    climate: { running: !1, minutesLeft: null, cabin: null, outside: 3, target: null, extras: [] },
    security: { locked: !0, alarm: null, open: [], stolen: !1, crashed: !1 },
    place: { lat: 50.8471, lon: 4.3519, zone: "Home", address: null, at: e - 52 * 6e4 },
    motion: null,
    today: null,
    lastTrip: null,
    lifetime: null,
    mode: null,
    condition: { tyres: null, battery12v: null, oil: null, batteryHealth: null, batteryKwh: null, batteryTemp: null, warnings: ["Service due in 21 days"], software: null, batteryInserted: null },
    actions: ["lock", "unlock", "climate", "refresh"]
  };
}
function X(e) {
  const t = x[e], a = [L(e, t), H(t), A(e, t)];
  return { now: t, vehicles: a };
}
export {
  C as N,
  I as a,
  q as b,
  j as c,
  U as d,
  z as e,
  O as f,
  R as g,
  _ as m,
  E as r,
  X as s,
  W as w,
  N as y
};
