import { b7 as p, j as b, a as P, c as W, r as $ } from "./cards-BmBoi7uw.js";
const U = { bad: 0, warn: 1, info: 2, good: 3 }, j = (e, t) => `${Math.round(e).toLocaleString()} ${t}`, g = (e) => new Date(e).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
function G(e, t) {
  if (e === null) return "never";
  const n = Math.max(0, Math.round((t - e) / 6e4));
  if (n < 1) return "just now";
  if (n < 60) return `${n} min ago`;
  const a = Math.round(n / 60);
  return a < 24 ? `${a} h ago` : `${Math.round(a / 24)} d ago`;
}
function N(e, t) {
  const n = new Date(e);
  return new Date(t).toDateString() === n.toDateString() ? g(e) : `${n.toLocaleDateString(void 0, { weekday: "short" })} ${g(e)}`;
}
function B(e, t, n) {
  const a = t === "bike" ? "Firmware" : "Software";
  switch (e.stage) {
    case "installing":
      return { value: "Installing…", check: `Installing a ${a.toLowerCase()} update`, tone: "warn" };
    case "downloading":
      return { value: "Downloading update", check: `Downloading a ${a.toLowerCase()} update`, tone: "info" };
    case "failed":
      return { value: "Update failed", check: `${a} update failed`, tone: "warn" };
    case "queued":
      return e.blocked ? { value: `Waiting: ${e.blocked}`, check: `Update waiting: ${e.blocked}`, tone: "warn" } : e.nextWindow ? { value: `Installs ${N(e.nextWindow, n)}`, check: `Update installs ${N(e.nextWindow, n)}`, tone: "info" } : { value: "Ready to install", check: `${a} update ready to install`, tone: "info" };
    case "available":
      return { value: e.latest ? `${e.latest} ready` : "Update ready", check: e.latest ? `Update ${e.latest} available` : `${a} update available`, tone: "info" };
    default:
      return {
        value: e.installed ? `${e.installed}, up to date` : e.lastUpdate ? `Updated ${new Date(e.lastUpdate).toLocaleDateString(void 0, { day: "numeric", month: "short" })}` : "Up to date",
        check: null,
        tone: "good"
      };
  }
}
const H = 20;
function E(e) {
  return e ? [["fl", "front left"], ["fr", "front right"], ["rl", "rear left"], ["rr", "rear right"]].filter(([n]) => typeof e[n] == "number" && e[n] < e.low).map(([, n]) => n) : [];
}
function z(e, t) {
  var f, C, x, L, M, A, T;
  if (e.offline) return { tone: "warn", title: "Not reporting", detail: "", checks: [] };
  const n = [], a = e.security;
  a.stolen && n.push({ id: "stolen", label: "Reported stolen", tone: "bad" }), a.crashed && n.push({ id: "crashed", label: "Crash detected", tone: "bad" }), a.alarm === "triggered" && n.push({ id: "alarm", label: "Alarm going off", tone: "bad" }), a.locked === !1 && !((f = e.motion) != null && f.moving) ? n.push({ id: "lock", label: "Unlocked", tone: "warn" }) : a.locked === !0 && n.push({ id: "lock", label: "Locked", tone: "good" });
  for (const i of a.open) n.push({ id: `open-${i.what}-${i.where}`, label: `${i.where} ${i.what === "charge-port" ? "charge port" : i.what} open`.replace(/^./, (y) => y.toUpperCase()), tone: "warn" });
  const r = E(e.condition.tyres);
  r.length && n.push({ id: "tyres", label: `Tyre low (${r.join(", ")})`, tone: "warn" }), e.condition.warnings.length && n.push({ id: "warnings", label: e.condition.warnings[0], tone: "warn" }), e.condition.batteryInserted === !1 && n.push({ id: "battery-out", label: "Battery not in the bike", tone: "warn" }), e.level !== null && e.level < H && ((C = e.charging) == null ? void 0 : C.state) !== "charging" && n.push({ id: "level", label: `Low ${e.powertrain === "ice" ? "fuel" : "charge"}, ${e.level}%`, tone: "warn" });
  const o = e.charging;
  (o == null ? void 0 : o.state) === "charging" ? n.push({ id: "charge", label: o.readyAt ? `Charging, ${o.target ?? 100}% by ${g(o.readyAt)}` : "Charging", tone: "info" }) : o != null && o.plugged && n.push({ id: "charge", label: o.state === "complete" ? "Plugged in, charged" : o.state === "waiting" ? "Plugged in, waiting to charge" : "Plugged in, not charging", tone: o.state === "stopped" ? "warn" : "good" }), (x = e.climate) != null && x.running && n.push({ id: "climate", label: e.climate.remoteStart ? "Remote start on" : `Climate on${e.climate.target !== null ? `, ${e.climate.target}°` : ""}`, tone: "info" });
  const l = e.condition.software ? B(e.condition.software, e.kind, t) : null;
  l && l.check && n.push({ id: "software", label: l.check, tone: l.tone }), n.sort((i, y) => U[i.tone] - U[y.tone]);
  const d = (L = e.motion) != null && L.moving ? "on the move" : (M = e.place) != null && M.zone ? `at ${e.place.zone}` : (A = e.place) != null && A.address ? `near ${e.place.address}` : e.place ? "away" : "", u = [e.range !== null ? `${j(e.range, e.unit)} range` : e.level !== null ? `${e.level}%` : "", d].filter(Boolean).join(" · "), c = n[0];
  return (c == null ? void 0 : c.tone) === "bad" ? { tone: "bad", title: c.label, detail: u, checks: n } : (T = e.motion) != null && T.moving ? { tone: "info", title: e.motion.speed !== null ? `Driving, ${Math.round(e.motion.speed)} ${e.unit === "mi" ? "mph" : "km/h"}` : "On the move", detail: u, checks: n } : (c == null ? void 0 : c.tone) === "warn" ? { tone: "warn", title: n.filter((i) => i.tone === "warn").length > 1 ? `${n.filter((i) => i.tone === "warn").length} things to check` : c.label, detail: u, checks: n } : (o == null ? void 0 : o.state) === "charging" ? { tone: "info", title: o.readyAt ? `Charging, ready by ${g(o.readyAt)}` : "Charging", detail: u, checks: n } : { tone: "good", title: "Ready to go", detail: u, checks: n };
}
const q = (e, t) => e.actions.includes(t);
function K(e, t, n = 15) {
  const a = [], r = n * 6e4, o = t - (e.length - 1) * r;
  let l = 0;
  for (; l < e.length; ) {
    if (e[l] <= 5) {
      l++;
      continue;
    }
    let d = l;
    for (; d < e.length && e[d] > 5; ) d++;
    const h = e.slice(l, d), u = h.reduce((c, f) => c + f, 0) / h.length;
    a.push({ from: o + l * r, to: o + d * r, distance: Math.round(u * (h.length * n) / 60 * 10) / 10, top: Math.max(...h) }), l = d;
  }
  return a;
}
function X(e, t) {
  switch (t.type) {
    case "lock":
    case "unlock":
      return { ...e, security: { ...e.security, locked: t.type === "lock" } };
    case "climate":
      return e.climate ? { ...e, climate: { ...e.climate, running: t.on, minutesLeft: t.on ? 15 : null } } : e;
    case "extra":
      return e.climate ? { ...e, climate: { ...e.climate, extras: e.climate.extras.map((n) => n.id === t.id ? { ...n, on: t.on } : n) } } : e;
    case "charge":
      return e.charging ? { ...e, charging: { ...e.charging, state: t.on ? "charging" : "stopped", power: t.on ? 7.2 : null } } : e;
    case "temp":
      return e.climate ? { ...e, climate: { ...e.climate, target: t.value } } : e;
    case "target":
      return e.charging ? { ...e, charging: { ...e.charging, target: t.pct } } : e;
    default:
      return e;
  }
}
const s = { charge: p.power, low: "hsl(36 95% 52%)", heat: p.heat, cool: p.cool, idle: p.idle, info: "hsl(212 80% 58%)" }, Y = (e) => Math.max(0, Math.min(100, e ?? 0)), J = (e) => (e.level ?? 100) < 20 ? s.low : s.charge, Q = (e) => e.range !== null ? j(e.range, e.unit) : null;
function Z(e) {
  const t = e.charging;
  if (!t) return { word: "No charger", detail: "", tone: "idle" };
  const n = t.target !== null ? `${t.target}%` : null;
  switch (t.state) {
    case "charging":
      return { word: "Charging", detail: [t.power !== null ? `${t.power.toFixed(1)} kW` : null, n && t.readyAt ? `${n} by ${g(t.readyAt)}` : n ? `to ${n}` : null].filter(Boolean).join(" · "), tone: "on" };
    case "complete":
      return { word: "Charged", detail: n ? `To ${n}, still plugged in` : "Still plugged in", tone: "done" };
    case "stopped":
      return { word: "Paused", detail: n ? `Plugged in, stops at ${n}` : "Plugged in", tone: "warn" };
    case "waiting":
      return { word: "Waiting", detail: t.readyAt ? `Ready by ${g(t.readyAt)}` : "Plugged in, scheduled", tone: "idle" };
    default:
      return { word: t.plugged ? "Plugged in" : "Unplugged", detail: t.plugged ? "" : n ? `Charges to ${n}` : "", tone: "idle" };
  }
}
function v(e) {
  var a;
  const t = e.level ?? 0, n = ((a = e.charging) == null ? void 0 : a.state) === "charging";
  return e.level === null ? { word: "Unknown", advice: "Not reporting its charge", hue: s.idle } : t < 15 ? { word: "Very low", advice: n ? "Charging now" : "Plug in before you go", hue: "hsl(4 82% 56%)" } : t < 30 ? { word: "Low", advice: n ? "Charging now" : "Charge tonight", hue: s.low } : t < 60 ? { word: "Enough", advice: "For a day around town", hue: s.charge } : { word: "Plenty", advice: n ? "Topping up" : "Ready for a long day", hue: s.charge };
}
function ee({ icon: e, hue: t, px: n = 30, on: a = !0, className: r }) {
  return /* @__PURE__ */ b.jsx(
    "span",
    {
      className: W("grid shrink-0 place-items-center rounded-full", r),
      style: { width: n, height: n, background: a && t ? `color-mix(in srgb, ${t} 16%, transparent)` : "color-mix(in srgb, currentColor 8%, transparent)", color: a && t ? t : void 0 },
      children: /* @__PURE__ */ b.jsx(P, { icon: e, size: Math.round(n * 0.5) })
    }
  );
}
function te({ n: e, unit: t, className: n, style: a }) {
  return /* @__PURE__ */ b.jsxs("p", { className: W("font-semibold leading-none tracking-[-0.03em] tabular-nums", n), style: a, children: [
    e,
    t ? /* @__PURE__ */ b.jsx("span", { className: "ml-0.5 text-[0.5em] font-medium opacity-60", children: t }) : null
  ] });
}
const ne = (e, t = 14) => ({ background: `linear-gradient(150deg, color-mix(in srgb, ${e} ${t}%, var(--surface)), var(--surface) 75%)` }), I = 16, O = 28, ae = (e, t) => Math.min(O, Math.max(I, Math.round(((e ?? 21) + t) * 2) / 2)), k = (e) => e == null ? "—" : `${Number.isInteger(e) ? e : e.toFixed(1)}°`;
function oe(e) {
  const t = e.climate, n = t != null && t.remoteStart ? "Remote start" : "Climate";
  if (!t) return { word: "No climate", detail: "", on: !1, hue: s.idle, name: n };
  const a = t.minutesLeft != null ? `${t.minutesLeft} min left` : null;
  if (t.running) {
    const r = t.cabin != null && t.target != null && t.cabin > t.target + 1;
    return {
      word: t.cabin != null && t.target != null && t.cabin < t.target - 1 ? "Warming up" : r ? "Cooling down" : t.cabin != null && t.target != null ? "Comfortable" : "On",
      detail: [a, t.cabin != null ? `${k(t.cabin)} inside` : null].filter(Boolean).join(" · "),
      on: !0,
      hue: r ? s.cool : s.heat,
      name: n
    };
  }
  return { word: "Off", detail: t.cabin != null ? `${k(t.cabin)} inside` : t.outside != null ? `${k(t.outside)} outside` : "", on: !1, hue: s.heat, name: n };
}
const D = { door: "door", window: "window", boot: "Boot", bonnet: "Bonnet", "charge-port": "Charge port" }, R = (e) => e.where ? `${e.where[0].toUpperCase()}${e.where.slice(1)} ${D[e.what]}` : D[e.what].replace(/^./, (t) => t.toUpperCase());
function re(e) {
  const t = e.security;
  return t.alarm === "triggered" ? { word: "Alarm", detail: "The alarm is going off", tone: "alarm" } : t.stolen ? { word: "Reported stolen", detail: "Tracking is on", tone: "alarm" } : t.crashed ? { word: "Crash detected", detail: "Check on the rider", tone: "alarm" } : t.locked === !1 ? { word: "Unlocked", detail: t.open.length ? `${R(t.open[0])} open` : "Lock it before you go", tone: "watch" } : t.open.length ? { word: t.open.length === 1 ? `${R(t.open[0])} open` : `${t.open.length} open`, detail: t.locked ? "Locked" : "", tone: "watch" } : t.locked ? { word: "Locked", detail: t.alarm === "armed" ? "Alarm set · all closed" : "All closed", tone: "safe" } : { word: "Unknown", detail: "Not reporting its locks", tone: "idle" };
}
const le = "Not available on this car", V = /* @__PURE__ */ new Set(["climate", "temp", "extras", "doors", "openings", "tyres", "allowance"]), _ = /* @__PURE__ */ new Set(["charging", "limit", "efficiency", "sessions"]);
function ie(e, t) {
  return _.has(e) ? t.kind === "car" && (t.powertrain === "ev" || t.powertrain === "phev") : V.has(e) ? t.kind === "car" : !0;
}
function se() {
  const e = $.useRef(null), [t, n] = $.useState(!1);
  return $.useLayoutEffect(() => {
    var a;
    return n(!!((a = e.current) != null && a.closest(".dark")));
  }), [e, t];
}
const m = "hsl(152 55% 42%)", w = "hsl(36 95% 50%)", S = "hsl(4 82% 54%)";
function ce(e) {
  const t = e.condition, n = [];
  if (t.battery12v !== null) {
    const a = t.battery12v < 20, r = a ? t.battery12v < 12 : t.battery12v < 40, o = a ? t.battery12v < 11.6 : t.battery12v < 20;
    n.push({ id: "12v", name: "12 V battery", value: a ? `${t.battery12v.toFixed(1)} V` : `${t.battery12v}%`, note: o ? "Very low, may not start" : r ? "Low, drive or charge soon" : "Good", hue: o ? S : r ? w : m, share: a ? Math.max(0, Math.min(1, (t.battery12v - 11) / 2)) : t.battery12v / 100 });
  }
  return t.oil !== null && n.push({ id: "oil", name: "Oil life", value: `${t.oil}%`, note: t.oil < 5 ? "Change it now" : t.oil < 15 ? "Change it soon" : "Good", hue: t.oil < 5 ? S : t.oil < 15 ? w : m, share: t.oil / 100 }), t.batteryHealth !== null && n.push({ id: "health", name: "Battery health", value: `${t.batteryHealth}%`, note: t.batteryHealth < 80 ? "Worn, range is lower" : "Good", hue: t.batteryHealth < 80 ? w : m, share: t.batteryHealth / 100 }), t.batteryTemp !== null && n.push({ id: "temp", name: "Battery temperature", value: `${Math.round(t.batteryTemp)}°`, note: t.batteryTemp < 0 ? "Cold, charges slower" : t.batteryTemp > 40 ? "Hot" : "Good", hue: t.batteryTemp > 40 ? w : t.batteryTemp < 0 ? s.info : m, share: Math.max(0, Math.min(1, (t.batteryTemp + 10) / 55)) }), n;
}
export {
  te as B,
  ee as I,
  le as N,
  m as O,
  I as T,
  s as V,
  w as W,
  X as a,
  v as b,
  J as c,
  Z as d,
  g as e,
  oe as f,
  k as g,
  q as h,
  O as i,
  re as j,
  G as k,
  K as l,
  E as m,
  ce as n,
  R as o,
  Y as p,
  N as q,
  Q as r,
  ae as s,
  B as t,
  se as u,
  z as v,
  ne as w,
  ie as x
};
