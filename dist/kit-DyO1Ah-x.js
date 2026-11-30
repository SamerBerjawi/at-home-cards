function v(n, t, e = /* @__PURE__ */ new Set()) {
  const a = /* @__PURE__ */ new Map();
  for (const i of n.registry) {
    if (i.disabled_by || t !== null && i.platform !== t) continue;
    const l = i.device_id ?? (i.config_entry_id ? `entry:${i.config_entry_id}` : null);
    if (!l || e.has(l)) continue;
    let o = a.get(l);
    o || (o = { id: l, info: n.devices.find((u) => u.id === i.device_id) ?? null, entries: [] }, a.set(l, o)), o.entries.push(i);
  }
  return [...a.values()];
}
const g = (n) => n.slice(0, n.indexOf("."));
function b(n, t, e) {
  const a = e.toLowerCase(), i = n.entries.filter((l) => g(l.entity_id) === t);
  return i.find((l) => {
    var o;
    return ((o = l.translation_key) == null ? void 0 : o.toLowerCase()) === a;
  }) ?? i.find((l) => (l.unique_id ?? "").toLowerCase().endsWith(`_${a}`)) ?? i.find((l) => l.entity_id.toLowerCase().endsWith(`_${a}`)) ?? null;
}
const w = /* @__PURE__ */ new Set(["unavailable", "unknown", "none", ""]);
function C(n, t, e, a) {
  const i = b(t, e, a), l = i ? n.states[i.entity_id] : void 0;
  return l && !w.has(String(l.state).toLowerCase()) ? l : null;
}
function f(n) {
  if (typeof n == "number") return Number.isFinite(n) ? n : null;
  if (typeof n != "string") return null;
  const t = n.replace(",", ".").match(/-?\d+(\.\d+)?/);
  return t ? Number(t[0]) : null;
}
function d(n) {
  if (typeof n != "string" && typeof n != "number") return null;
  const t = typeof n == "number" ? n : Date.parse(n);
  return Number.isFinite(t) ? t : null;
}
const m = (n) => {
  var t;
  return String(((t = n == null ? void 0 : n.attributes) == null ? void 0 : t.unit_of_measurement) ?? "").toLowerCase();
}, A = (n) => m(n) === "mi" ? "mi" : "km";
function O(n) {
  const t = f(n == null ? void 0 : n.state);
  if (t === null) return null;
  const e = m(n);
  return Math.round(e === "m/s" ? t * 3.6 : t);
}
function S(n) {
  const t = f(n == null ? void 0 : n.state);
  if (t === null) return null;
  const e = m(n);
  return Math.round(e === "s" ? t / 60 : e === "h" ? t * 60 : e === "d" ? t * 1440 : t);
}
const c = (n) => n * Math.PI / 180;
function M(n, t) {
  const e = Math.sin(c(t.lat - n.lat) / 2) ** 2 + Math.cos(c(n.lat)) * Math.cos(c(t.lat)) * Math.sin(c(t.lon - n.lon) / 2) ** 2;
  return 6371e3 * 2 * Math.atan2(Math.sqrt(e), Math.sqrt(1 - e));
}
function $(n, t, e = null, a = null) {
  var h, y, p, _;
  const i = f((h = t == null ? void 0 : t.attributes) == null ? void 0 : h.latitude), l = f((y = t == null ? void 0 : t.attributes) == null ? void 0 : y.longitude);
  if (!t || i === null || l === null) return null;
  const o = String(t.state), u = n.zones.find((s) => s.entity_id === "zone.home");
  let r = null;
  return o === "home" ? r = (u == null ? void 0 : u.name) ?? "Home" : o !== "not_home" && (r = ((p = n.zones.find((s) => s.name.toLowerCase() === o.toLowerCase() || s.entity_id === `zone.${o.toLowerCase()}`)) == null ? void 0 : p.name) ?? null), r || (r = ((_ = n.zones.find((s) => !s.passive && M({ lat: i, lon: l }, { lat: s.latitude, lon: s.longitude }) <= Math.max(s.radius || 100, 100))) == null ? void 0 : _.name) ?? null), { lat: i, lon: l, zone: r, address: e, at: a ?? d(t.last_updated) };
}
function L(n, t) {
  var a, i;
  const e = (l) => l.startsWith("image.") ? 0 : l.startsWith("device_tracker.") ? 1 : 2;
  for (const l of [...n.entries].sort((o, u) => e(o.entity_id) - e(u.entity_id))) {
    const o = (i = (a = t.states[l.entity_id]) == null ? void 0 : a.attributes) == null ? void 0 : i.entity_picture;
    if (typeof o == "string" && o.trim()) return o.trim();
  }
  return null;
}
function N(...n) {
  const t = n.map((e) => d(e == null ? void 0 : e.last_updated)).filter((e) => e !== null);
  return t.length ? Math.max(...t) : null;
}
function I(n, t) {
  var a, i;
  const e = ((a = n.info) == null ? void 0 : a.name_by_user) || ((i = n.info) == null ? void 0 : i.name) || "";
  return !e || /^vin\b|^[A-HJ-NPR-Z0-9]{17}$/i.test(e.trim()) ? t : e;
}
const W = (n) => (n == null ? void 0 : n.state) === "on", q = (n, t, e, a = {}, i) => e ? [{ domain: n, service: t, data: a, entityId: e, ...i ? { optimistic: i } : {} }] : [];
function z(n, t) {
  if (!Array.isArray(n)) return null;
  let e = null, a = 1 / 0;
  for (const i of n) {
    const l = f(String(i).replace("_", "."));
    l !== null && Math.abs(l - t) < a && (a = Math.abs(l - t), e = String(i));
  }
  return e;
}
const F = (n) => n.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").toLowerCase().trim();
function H(n, t, e) {
  var l;
  const a = n.entries.map((o) => t.states[o.entity_id]).filter((o) => !!o);
  if (!a.length) return null;
  const i = a.map((o) => d(o.last_changed)).filter((o) => o !== null);
  return {
    vehicle: {
      ...e,
      picture: e.picture ?? L(n, t),
      deviceId: ((l = n.info) == null ? void 0 : l.id) ?? null,
      powertrain: "ev",
      seen: i.length ? Math.max(...i) : null,
      asleep: !1,
      offline: !0,
      level: null,
      range: null,
      unit: "km",
      odometer: null,
      charging: null,
      climate: null,
      security: { locked: null, alarm: null, open: [], stolen: !1, crashed: !1 },
      place: null,
      motion: null,
      today: null,
      lastTrip: null,
      lifetime: null,
      mode: null,
      condition: { tyres: null, battery12v: null, oil: null, batteryHealth: null, batteryKwh: null, batteryTemp: null, warnings: [], software: null, batteryInserted: null },
      actions: []
    },
    calls: () => []
  };
}
export {
  W as a,
  A as b,
  N as c,
  I as d,
  L as e,
  b as f,
  O as g,
  q as h,
  z as i,
  v as j,
  S as m,
  f as n,
  H as o,
  $ as p,
  C as s,
  d as t,
  m as u,
  F as w
};
