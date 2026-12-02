import { dL as be, dM as ye, dN as ve, dO as ke, dP as je, dQ as we, dR as Ne, dS as _e, dT as K, z as Se, g as B, r as w, y as Ce, dU as Ie, dV as Ae, H as Oe, cU as ne, bQ as ae, bv as T, br as Le, dW as se, dX as $, a8 as z, aU as te, d0 as O, c$ as Me, bR as Ee, a3 as V, a2 as Te, j as a, a as h, bq as P, c as k, d2 as W, dY as $e, l as j, cp as ze, a9 as re, Z as ie, dZ as Pe, cI as De, an as Re, aW as oe, bs as Be, cY as We, ac as He, cQ as Ve, cS as Fe, cR as Ue, bT as Ge, cX as le, M as I, cE as Ke, b as Xe, ds as Qe, bu as R, bp as Ze } from "./cards-BmBoi7uw.js";
import { u as qe } from "./useMinuteTick-C5LenBUW.js";
import { a as Ye, u as Je, P as en } from "./useSecurityActivity-Bxkt7rtb.js";
import { P as nn } from "./PackageIcon-BI2ehaJ5.js";
import { F as an } from "./FullScreenIcon-DXhf76Cw.js";
import { C as sn } from "./chosenTiles-Lc-ygIDE.js";
import { M as H } from "./Megaphone01Icon-BrGdZ0iP.js";
import { B as tn } from "./Boxed-4GVnhPhJ.js";
import { C as rn } from "./CustomPage-BYrUYCN6.js";
import { S as N, L as on, A, R as ln } from "./Refresh01Icon-BFdLzPKz.js";
const cn = [
  ["path", { d: "M4.5 4.5L18 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], F = [
  ["path", { d: "M22 22L2 2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17 10C17.6296 10.7667 18 11.7054 18 12.7195C18 13.1635 17.929 13.593 17.7963 14", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M20 8C21.2508 9.22951 22 10.7952 22 12.5C22 13.9164 21.4829 15.2367 20.5906 16.348", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M14 14C14 17.1452 14 19.5313 13.074 19.9227C12.1481 20.3141 11.0583 19.2021 8.8787 16.9781C7.7499 15.8264 7.106 15.5713 5.5 15.5713C4.3879 15.5713 3.02749 15.7187 2.33706 14.6643C2 14.1496 2 13.4331 2 12C2 10.5669 2 9.85038 2.33706 9.33566C3.02749 8.28131 4.3879 8.42869 5.5 8.42869C6.60725 8.42869 7.3569 8.43869 7.96 7.96M14 9.5C14 6.3548 14.026 4.46866 13.1 4.0773C12.3292 3.75147 11.5323 4.46765 10 6", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], dn = [
  { kind: "person", label: "Person", regex: /\b(person|human|face)\b|_person\b/i },
  { kind: "vehicle", label: "Vehicle", regex: /\b(vehicle|car|truck)\b|_vehicle\b|_car\b/i },
  { kind: "package", label: "Package", regex: /\b(package|parcel|delivery)\b|_package\b/i },
  { kind: "animal", label: "Animal", regex: /\b(animal|pet|dog|cat)\b|_animal\b|_pet\b/i }
], mn = /\b(pet|dog|cat)\b|_pet\b/i, un = /_(hd_stream|sd_stream|main_stream|sub_stream|live_view|fluent|clear|high|low|main|sub)$/;
function fn(e) {
  return e.entity_id.replace(/^camera\./, "").toLowerCase().replace(un, "");
}
function xn(e, s, n) {
  if (!!(e.device_id && s.device_id === e.device_id)) return !0;
  const t = s.entity_id.replace(/^binary_sensor\./, "").toLowerCase();
  return n.length >= 3 && t.startsWith(n);
}
function pn(e) {
  var r;
  const s = `${e.entity_id} ${e.name ?? ""} ${String(((r = e.attributes) == null ? void 0 : r.friendly_name) ?? "")}`, n = [];
  for (const t of dn)
    if (t.regex.test(s)) {
      const l = t.kind === "animal" && mn.test(s) ? "Pet" : t.label;
      n.push({ kind: t.kind, label: l });
    }
  return n;
}
function gn(e, s) {
  const n = fn(e), r = /* @__PURE__ */ new Map();
  for (const t of s)
    if (!(t.state !== "on" || t.disabled_by) && xn(e, t, n))
      for (const l of pn(t))
        r.has(l.kind) || r.set(l.kind, {
          kind: l.kind,
          label: l.label,
          entityId: t.entity_id
        });
  return [...r.values()];
}
function hn(e) {
  var v, o, c;
  const { alarm: s, hazards: n, openings: r, events: t, cameras: l, entityById: i } = e, f = s.state;
  if (f !== "triggered" && f !== "pending") return null;
  const x = s.attributes;
  let p = null, m = null;
  const y = x == null ? void 0 : x.open_sensors;
  if (Array.isArray(y) && y.length > 0) {
    const d = String(y[0]), u = i == null ? void 0 : i.get(d);
    p = (u == null ? void 0 : u.name) || ((v = u == null ? void 0 : u.attributes) == null ? void 0 : v.friendly_name) || d, m = (u == null ? void 0 : u.area_id) ?? null;
  } else if (n.length > 0) {
    const d = n[0];
    p = d.name || ((o = d.attributes) == null ? void 0 : o.friendly_name) || d.entity_id, m = d.area_id ?? null;
  } else if (r.length > 0) {
    const d = r[0];
    p = d.name || ((c = d.attributes) == null ? void 0 : c.friendly_name) || d.entity_id, m = d.area_id ?? null;
  } else {
    const d = t.find((u) => u.kind !== "alarm" && (u.tone === "danger" || u.tone === "warning"));
    if (d) {
      const u = i == null ? void 0 : i.get(d.entityId);
      p = d.text, m = (u == null ? void 0 : u.area_id) ?? null;
    } else typeof (x == null ? void 0 : x.changed_by) == "string" && x.changed_by && (p = x.changed_by);
  }
  const g = (m ? l.find((d) => d.area_id === m) : void 0) ?? l[0] ?? null;
  return !p && !g ? null : {
    summary: p ? f === "triggered" ? `Triggered by ${p}` : `Entry sensor: ${p}` : f === "triggered" ? "Alarm triggered" : "Entry delay active",
    areaId: m,
    cameraId: (g == null ? void 0 : g.entity_id) ?? null
  };
}
const L = [
  { id: "disarmed", label: "Off" },
  { id: "armed_home", label: "Home" },
  { id: "armed_night", label: "Night" },
  { id: "armed_away", label: "Away" }
], bn = 20, M = (e) => e.kind === "lock", yn = (e) => e.kind === "cover", E = (e) => e.kind === "siren";
function D(e) {
  const s = [];
  e.alarm.state === "triggered" && s.push({ id: "alarm", tone: "danger", text: e.alarm.siren ? "Siren is sounding" : "Alarm triggered", area: "", fix: e.alarm.siren ? { label: "Silence", action: { type: "silence" } } : null });
  for (const n of e.devices)
    n.kind === "safety" && n.available && n.isOn && s.push({ id: n.entityId, tone: "danger", text: n.deviceClass === "moisture" ? `Water detected · ${n.name}` : `Smoke detected · ${n.name}`, area: n.area, fix: null });
  if (e.alarm.state !== "triggered")
    for (const n of e.devices)
      E(n) && n.available && n.isOn && s.push({ id: n.entityId, tone: "danger", text: `${n.name} is sounding`, area: n.area, fix: { label: "Silence", action: { type: "device", id: n.entityId, action: { type: "toggle" } } } });
  for (const n of e.devices)
    M(n) && n.state === "jammed" && s.push({ id: n.entityId, tone: "danger", text: `${n.name} is jammed`, area: n.area, fix: null });
  for (const n of e.devices)
    M(n) && n.available && (n.state === "unlocked" || n.state === "open") && s.push({ id: n.entityId, tone: "warning", text: `${n.name} is unlocked`, area: n.area, fix: { label: "Lock", action: { type: "device", id: n.entityId, action: { type: "lock", cmd: "lock" } } } });
  for (const n of e.devices)
    yn(n) && n.available && n.isOn && s.push({ id: n.entityId, tone: "warning", text: `${n.name} is open`, area: n.area, fix: { label: "Close", action: { type: "device", id: n.entityId, action: { type: "cover", cmd: "close" } } } });
  for (const n of e.devices)
    n.kind === "opening" && n.available && n.isOn && s.push({ id: n.entityId, tone: "warning", text: `${n.name} is open`, area: n.area, fix: null });
  for (const n of [...e.devices, ...e.cameras])
    n.available || s.push({ id: `${n.entityId}:offline`, tone: "warning", text: `${n.name}${n.kind === "camera" ? " camera" : ""} is offline`, area: n.area, fix: null });
  for (const n of e.devices)
    n.available && "battery" in n && n.battery !== null && n.battery < bn && s.push({ id: `${n.entityId}:battery`, tone: "warning", text: `${n.name} battery at ${n.battery}%`, area: n.area, fix: null });
  return s;
}
const vn = {
  disarmed: "Alarm off",
  armed_home: "Armed home",
  armed_night: "Armed night",
  armed_away: "Armed away",
  arming: "Arming",
  pending: "Entry delay",
  triggered: "Alarm triggered"
};
function ce(e, s = D(e)) {
  const n = e.people.filter((f) => f.home).length, r = n === 0 ? "Nobody home" : n === e.people.length && n > 1 ? "Everyone home" : `${n} home`, l = [e.alarm.entityId !== null ? vn[e.alarm.state] : null, e.people.length ? r : null].filter(Boolean).join(" · "), i = s.filter((f) => f.tone === "danger");
  return e.alarm.state === "triggered" ? { tone: "danger", title: "Alarm triggered", detail: [e.alarm.cause, e.alarm.siren ? "Siren on" : null, e.people.length ? r : null].filter(Boolean).join(" · ") } : i.length ? { tone: "danger", title: i.length === 1 ? i[0].text : `${i.length} alerts`, detail: l } : s.length === 1 ? { tone: "warning", title: s[0].text, detail: l } : s.length ? { tone: "warning", title: `${s.length} things need you`, detail: l } : { tone: "calm", title: e.alarm.state === "disarmed" ? "All locked and closed" : "Home is secure", detail: l };
}
const de = (e) => e.devices.some((s) => M(s) && s.available && (s.state === "unlocked" || s.state === "open")), me = (e) => e !== "disarmed" && e !== "arming";
function kn(e, s) {
  return s === "armed_away" || s === "armed_night" || s === "disarmed" && me(e.alarm.state);
}
const jn = (e, s) => s === "disarmed" ? me(e.alarm.state) && e.alarm.codeToDisarm : e.alarm.codeToArm, wn = /\b(outdoor|outside|garden|yard|drive|driveway|porch|front|back|entrance|gate|street|patio|door ?bell)\b/i, X = (e) => {
  const s = typeof e == "string" ? Date.parse(e) : NaN;
  return Number.isFinite(s) ? s : null;
};
function Nn(e) {
  return e === "armed_home" || e === "armed_night" || e === "armed_away" || e === "triggered" || e === "pending" ? e : e === "armed_vacation" || e === "armed_custom_bypass" ? "armed_away" : e === "arming" || e === "disarming" ? "arming" : "disarmed";
}
const _n = {
  alarm: "alarm",
  siren: "alarm",
  lock: "lock",
  garage: "opening",
  door: "opening",
  window: "opening",
  motion: "motion",
  leak: "safety",
  smoke: "safety"
}, Sn = { default: "calm", success: "calm", warning: "warning", danger: "danger" };
function Cn(e) {
  return { id: e.id, at: e.when, kind: e.kind === "motion" && e.detection ? "camera" : _n[e.kind], text: e.text, tone: Sn[e.tone] };
}
function In(e) {
  var v;
  const { now: s, alarm: n, batteries: r } = e, t = () => ({ room: "", now: s, siblings: [], picture: e.picture }), l = (o) => {
    var c;
    return ((c = o.area) == null ? void 0 : c.name) ?? "";
  }, i = (o) => ({ ...o, battery: r[o.entityId] ?? o.battery }), f = e.sirens.map((o) => {
    const c = { kind: "siren", entityId: o.entity_id, name: Q(o), available: o.state !== "unavailable", isOn: o.state === "on", lastChanged: X(o.last_changed), battery: null };
    return { ...i(c), area: l(o) };
  }), x = e.garages.map((o) => ({ ...be(o, t()), deviceClass: "garage", area: l(o) })), p = [
    ...e.locks.map((o) => ({ ...i(ye(o, t())), area: l(o) })),
    ...x,
    ...[...e.doorSensors, ...e.windowSensors].map((o) => ({ ...i(ve(o, t())), area: l(o) })),
    ...[...e.smokeSensors, ...e.leakSensors].map((o) => ({ ...i(ke(o, t())), area: l(o) })),
    ...f,
    ...e.motionSensors.map((o) => ({ ...i(je(o, t())), area: l(o) }))
  ], m = e.cameras.map((o) => {
    var C;
    const c = we(o, t()), u = ((C = gn(o, e.binarySensors)[0]) == null ? void 0 : C.kind) ?? null;
    return { ...c, lastMotion: u ? s : c.lastMotion, area: l(o), outdoor: wn.test(`${o.entity_id} ${c.name} ${l(o)}`), detection: u };
  }), y = n ? L.map((o) => o.id).filter((o) => Ne(n).some((c) => c.id === o)) : [], g = n ? hn({
    alarm: n,
    hazards: [...e.smokeSensors, ...e.leakSensors].filter((o) => o.state === "on"),
    openings: [...e.doorSensors, ...e.windowSensors].filter((o) => o.state === "on"),
    events: e.events,
    cameras: e.cameras
  }) : null;
  return {
    alarm: {
      entityId: n && n.state !== "unavailable" ? n.entity_id : null,
      state: n ? Nn(n.state) : "disarmed",
      modes: y,
      changedBy: typeof ((v = n == null ? void 0 : n.attributes) == null ? void 0 : v.changed_by) == "string" && n.attributes.changed_by ? n.attributes.changed_by : null,
      changedAt: X(n == null ? void 0 : n.last_changed) ?? s,
      cause: (g == null ? void 0 : g.summary) ?? null,
      siren: f.some((o) => o.available && o.isOn),
      codeToDisarm: n ? K(n, "disarmed") : !1,
      codeToArm: n ? K(n, "armed_away") : !1,
      codeNumeric: n ? _e(n) : !0
    },
    people: e.people.map((o) => ({ name: Q(o), home: o.state === "home" })),
    cameras: m,
    devices: p,
    events: e.events.map(Cn)
  };
}
function Q(e) {
  var r;
  const s = e.name && e.name !== e.entity_id ? e.name : typeof ((r = e.attributes) == null ? void 0 : r.friendly_name) == "string" ? e.attributes.friendly_name : null;
  if (s) return s;
  const n = e.entity_id.split(".").pop().replace(/_/g, " ");
  return n.charAt(0).toUpperCase() + n.slice(1);
}
const An = { disarmed: "alarm_disarm", armed_home: "alarm_arm_home", armed_night: "alarm_arm_night", armed_away: "alarm_arm_away" };
function On(e, s) {
  switch (s.type) {
    case "arm": {
      const n = e.alarm.entityId;
      return !n || !e.alarm.modes.includes(s.mode) ? [] : [{ domain: "alarm_control_panel", service: An[s.mode], data: s.code ? { code: s.code } : {}, entityId: n }];
    }
    case "lockAll":
      return e.devices.filter((n) => M(n) && n.available && (n.state === "unlocked" || n.state === "open")).map((n) => ({ domain: "lock", service: "lock", data: {}, entityId: n.entityId, optimistic: { state: "locked" } }));
    case "silence":
      return e.devices.filter((n) => E(n) && n.available && n.isOn).map((n) => ({ domain: "siren", service: "turn_off", data: {}, entityId: n.entityId, optimistic: { state: "off" } }));
    case "device": {
      const n = e.devices.find((r) => r.entityId === s.id);
      return !n || !n.available ? [] : E(n) ? s.action.type === "toggle" ? [{ domain: "siren", service: n.isOn ? "turn_off" : "turn_on", data: {}, entityId: n.entityId, optimistic: { state: n.isOn ? "off" : "on" } }] : [] : Se(n, s.action).calls;
    }
  }
}
const Ln = [];
function Mn() {
  const e = Ye(), s = B((g) => g.domainGroups.binary_sensor ?? Ln), n = B((g) => g.connectionStatus), r = qe(), t = w.useMemo(
    () => ({ locks: e.locks, garages: e.garages, sirens: e.sirens, doorSensors: e.doorSensors, windowSensors: e.windowSensors, motionSensors: e.motionSensors, leakSensors: e.leakSensors, smokeSensors: e.smokeSensors }),
    [e.locks, e.garages, e.sirens, e.doorSensors, e.windowSensors, e.motionSensors, e.leakSensors, e.smokeSensors]
  ), l = Je(t, e.alarms, e.people), i = w.useMemo(
    () => In({
      now: Date.now(),
      alarm: e.activeAlarm,
      locks: e.locks,
      garages: e.garages,
      sirens: e.sirens,
      doorSensors: e.doorSensors,
      windowSensors: e.windowSensors,
      motionSensors: e.motionSensors,
      leakSensors: e.leakSensors,
      smokeSensors: e.smokeSensors,
      cameras: e.cameras,
      people: e.people,
      binarySensors: s,
      batteries: e.deviceBatteryByEntityId,
      events: l.events
    }),
    // `tick` refreshes the "2m ago" lines on an idle page.
    [e, t, s, l.events, r]
  ), f = w.useMemo(() => Object.fromEntries(e.cameras.map((g) => [g.entity_id, g])), [e.cameras]), { call: x, setOptimistic: p } = Ce(), m = w.useRef(i);
  m.current = i;
  const y = w.useCallback(
    (g) => {
      for (const v of On(m.current, g))
        v.optimistic && p(v.entityId, v.optimistic.state, v.optimistic.attributes), x(v.domain, v.service, v.data, v.entityId);
    },
    [x, p]
  );
  return { home: i, act: y, camerasById: f, isLoading: e.isLoading, isEmpty: e.total === 0, offline: n === "disconnected" };
}
const S = { calm: ne, warning: Me, danger: O }, En = (e) => e === "calm" ? Ee : V, Z = { disarmed: cn, armed_home: Oe, armed_night: Ae, armed_away: Ie }, Tn = {
  alarm: te,
  lock: z,
  opening: $,
  motion: se,
  camera: Le,
  safety: T,
  person: ae
}, $n = {
  alarm: "var(--accent)",
  lock: "hsl(168 62% 38%)",
  opening: "hsl(24 85% 54%)",
  motion: "hsl(205 85% 52%)",
  camera: "hsl(325 68% 56%)",
  safety: "hsl(4 82% 54%)",
  person: "hsl(145 52% 40%)"
}, zn = (e) => e.tone === "calm" ? $n[e.kind] : S[e.tone], ue = {
  person: { icon: ae, label: "Person" },
  vehicle: { icon: Te, label: "Car" },
  package: { icon: nn, label: "Package" },
  animal: { icon: en, label: "Animal" }
}, q = (e) => W(e), U = (e, s = 10) => !!e.lastMotion && Date.now() - e.lastMotion < s * 6e4;
function Pn({ c: e, className: s, fill: n, radius: r = "rounded-2xl" }) {
  return /* @__PURE__ */ a.jsxs("div", { className: k("relative isolate overflow-hidden bg-black", r, n ? "h-full w-full" : "aspect-video w-full", s), children: [
    e.available ? /* @__PURE__ */ a.jsx("div", { "aria-hidden": !0, className: "absolute inset-0", style: { background: e.picture ?? void 0 } }) : /* @__PURE__ */ a.jsx("div", { className: "grid h-full w-full place-items-center bg-[color-mix(in_oklab,var(--foreground)_8%,var(--surface))] text-muted", children: /* @__PURE__ */ a.jsx(h, { icon: P, size: 22 }) }),
    e.available && e.live ? /* @__PURE__ */ a.jsx("span", { "aria-label": "Live", className: "absolute right-2.5 top-2.5 size-2 rounded-full ring-2 ring-black/30", style: { background: U(e, 2) ? O : ne } }) : null
  ] });
}
function Dn(e) {
  return e.available ? e.detection ? `${ue[e.detection].label} · ${q(e.lastMotion).toLowerCase()}` : e.lastMotion ? `Motion ${q(e.lastMotion).toLowerCase()}` : "No motion" : "Offline";
}
const fe = (e) => new Date(e).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), xe = (e) => {
  var s;
  return ((s = L.find((n) => n.id === e)) == null ? void 0 : s.label) ?? e;
}, Rn = (e) => e === "disarmed" ? "Turn off" : `Arm ${xe(e)}`;
function Bn(e, s) {
  const [n, r] = w.useState(null), t = (i) => {
    jn(e, i) ? r(i) : s({ type: "arm", mode: i });
  }, l = /* @__PURE__ */ a.jsx(
    $e,
    {
      isOpen: n !== null,
      actionLabel: n === "disarmed" ? "turn the alarm off" : `arm ${n ? xe(n) : ""}`,
      numeric: e.alarm.codeNumeric,
      onCancel: () => r(null),
      onSubmit: (i) => {
        n && s({ type: "arm", mode: n, code: i }), r(null);
      }
    }
  );
  return { arm: t, sheet: l };
}
function Wn(e) {
  return `radial-gradient(120% 140% at 0% 0%, color-mix(in oklab, ${e} 30%, transparent), transparent 60%), radial-gradient(80% 120% at 100% 100%, color-mix(in oklab, var(--accent) 18%, transparent), transparent 70%), var(--surface)`;
}
function Hn({ v: e, size: s = 64 }) {
  const n = S[e.tone];
  return /* @__PURE__ */ a.jsx("span", { className: "grid shrink-0 place-items-center shadow-[0_10px_30px_-10px_currentColor]", style: { width: s, height: s, borderRadius: Math.round(s * 0.34), background: n, color: n }, children: /* @__PURE__ */ a.jsx(h, { icon: En(e.tone), size: Math.round(s * 0.47), className: "text-white" }) });
}
function Vn({ v: e, width: s, className: n }) {
  return /* @__PURE__ */ a.jsxs("div", { className: k("min-w-0", n), children: [
    /* @__PURE__ */ a.jsx("h2", { className: k("font-light tracking-tight", s < 500 ? "text-[22px] leading-7" : "text-[30px] leading-9"), children: e.title }),
    /* @__PURE__ */ a.jsx("p", { className: k("mt-0.5 text-muted", s < 500 ? "text-[13px]" : "text-sm"), children: e.detail })
  ] });
}
function Fn({ home: e, act: s }) {
  var r;
  const n = D(e);
  return n.length > 1 || (r = n[0]) != null && r.fix ? /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap gap-2", children: [
    n.map(
      (t) => t.id === "alarm" && t.fix ? /* @__PURE__ */ a.jsxs(j, { variant: "danger", className: "h-10 gap-1.5 rounded-full", onPress: () => t.fix && s(t.fix.action), children: [
        /* @__PURE__ */ a.jsx(h, { icon: F, size: 16 }),
        "Silence siren"
      ] }, t.id) : /* @__PURE__ */ a.jsxs("span", { className: "inline-flex min-h-10 items-center gap-2 rounded-full bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] py-1 pl-3.5 pr-1.5 text-sm", children: [
        /* @__PURE__ */ a.jsx("span", { "aria-hidden": !0, className: "size-2 rounded-full", style: { background: S[t.tone] } }),
        t.text,
        t.fix ? /* @__PURE__ */ a.jsx(j, { size: "sm", variant: "primary", className: "ml-1 h-8 rounded-full px-3", onPress: () => t.fix && s(t.fix.action), children: t.fix.label }) : /* @__PURE__ */ a.jsx("span", { className: "w-1.5" })
      ] }, t.id)
    ),
    n.filter((t) => {
      var l;
      return ((l = t.fix) == null ? void 0 : l.action.type) === "device";
    }).length > 1 && de(e) ? /* @__PURE__ */ a.jsxs(j, { variant: "secondary", className: "h-10 gap-1.5 rounded-full", onPress: () => s({ type: "lockAll" }), children: [
      /* @__PURE__ */ a.jsx(h, { icon: z, size: 16 }),
      "Lock all"
    ] }) : null
  ] }) : null;
}
function Un({ home: e, children: s, className: n }) {
  const r = ce(e);
  return /* @__PURE__ */ a.jsx("section", { "aria-label": "Security status", className: k("relative isolate overflow-hidden rounded-[28px] p-4 sm:p-6", n), style: { background: Wn(S[r.tone]) }, children: s });
}
const Gn = (e) => D(e).filter((s) => s.id !== "alarm"), Kn = (e) => e.filter((s) => {
  var n;
  return ((n = s.fix) == null ? void 0 : n.action.type) === "device";
});
function Y({ home: e, act: s }) {
  const n = D(e).find((t) => t.id === "alarm" && t.fix);
  if (!(n != null && n.fix)) return null;
  const r = n.fix;
  return /* @__PURE__ */ a.jsxs(j, { variant: "danger", className: "h-11 gap-1.5 rounded-full", onPress: () => s(r.action), children: [
    /* @__PURE__ */ a.jsx(h, { icon: F, size: 16 }),
    "Silence siren"
  ] });
}
function Xn({ home: e, act: s, list: n, className: r }) {
  return Kn(n).length < 2 || !de(e) ? null : /* @__PURE__ */ a.jsxs(j, { size: "sm", variant: "primary", className: k("h-9 gap-1.5 rounded-full", r), onPress: () => s({ type: "lockAll" }), children: [
    /* @__PURE__ */ a.jsx(h, { icon: z, size: 15 }),
    "Lock all"
  ] });
}
const Qn = (e) => e.text.endsWith("unlocked") || e.text.endsWith("jammed") ? re : e.text.endsWith(" open") ? $ : e.text.includes("offline") ? P : e.text.includes("battery") ? ie : e.tone === "danger" ? T : V;
function Zn(e) {
  const s = (n) => e.filter(n).length;
  return [
    { n: s((n) => n.tone === "danger"), word: "alert", icon: T },
    { n: s((n) => n.text.endsWith("unlocked")), word: "unlocked", icon: re },
    { n: s((n) => n.text.endsWith(" open")), word: "open", icon: $ },
    { n: s((n) => n.text.includes("offline")), word: "offline", icon: P },
    { n: s((n) => n.text.includes("battery")), word: "low battery", icon: ie }
  ].filter((n) => n.n > 0);
}
function qn({ home: e, act: s }) {
  const n = Gn(e), [r, t] = w.useState(!1);
  if (!n.length) return /* @__PURE__ */ a.jsx(Y, { home: e, act: s });
  const l = n.length === 1 ? n[0] : null;
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ a.jsx(Y, { home: e, act: s }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ a.jsxs(j, { variant: "ghost", "aria-expanded": r, onPress: () => t(!r), className: "-ml-2 h-9 min-w-0 shrink justify-start gap-2.5 overflow-hidden px-2 text-sm", children: [
        Zn(n).map((i) => /* @__PURE__ */ a.jsxs("span", { className: "inline-flex shrink-0 items-center gap-1", children: [
          /* @__PURE__ */ a.jsx(h, { icon: i.icon, size: 15, className: "text-muted" }),
          /* @__PURE__ */ a.jsx("span", { className: "font-semibold tabular-nums", children: i.n }),
          /* @__PURE__ */ a.jsx("span", { className: "text-muted", children: i.word })
        ] }, i.word)),
        /* @__PURE__ */ a.jsx(h, { icon: ze, size: 14, className: k("shrink-0 text-muted transition-transform", r && "rotate-180") })
      ] }),
      l != null && l.fix ? /* @__PURE__ */ a.jsx(j, { size: "sm", variant: "primary", className: "ml-auto h-9 shrink-0 rounded-full", onPress: () => l.fix && s(l.fix.action), children: l.fix.label }) : /* @__PURE__ */ a.jsx(Xn, { home: e, act: s, list: n, className: "ml-auto shrink-0" })
    ] }),
    r ? /* @__PURE__ */ a.jsx("ul", { "aria-label": "Needs you", className: "flex flex-col", children: n.map((i) => /* @__PURE__ */ a.jsxs("li", { className: "flex min-h-10 items-center gap-2.5", children: [
      /* @__PURE__ */ a.jsx(h, { icon: Qn(i), size: 15, style: { color: S[i.tone] } }),
      /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate text-sm", children: i.text }),
      i.fix ? /* @__PURE__ */ a.jsx(j, { size: "sm", variant: "ghost", className: "h-8 px-2 text-sm font-semibold text-[var(--accent)]", onPress: () => i.fix && s(i.fix.action), children: i.fix.label }) : null
    ] }, i.id)) }) : null
  ] });
}
const _ = 44;
function Yn({ home: e, width: s, act: n, Needs: r = qn }) {
  const t = ce(e), l = s >= 900, i = s < 500, { arm: f, sheet: x } = Bn(e, n), [p, m] = w.useState(null), y = (p == null ? void 0 : p.for) === e.alarm.state ? p.mode : null, g = L.some((b) => b.id === e.alarm.state) ? e.alarm.state : null, v = w.useRef(null), o = Pe({
    onConfirm: () => {
      y && f(y);
    },
    travel: () => {
      var b;
      return (((b = v.current) == null ? void 0 : b.clientWidth) ?? 0) - _ - 8;
    },
    dir: 1
  }), c = y === "disarmed" ? S.calm : "var(--accent)", d = y ? Rn(y).toLowerCase() : "", u = e.alarm.entityId !== null && e.alarm.modes.length > 1, C = y ?? g, he = (b) => {
    if (!b || b === g) return m(null);
    if (kn(e, b)) return m({ for: e.alarm.state, mode: b });
    m(null), f(b);
  };
  return /* @__PURE__ */ a.jsxs(Un, { home: e, children: [
    /* @__PURE__ */ a.jsxs("div", { className: k("grid", i ? "gap-4" : "gap-5", l && u && "grid-cols-[minmax(0,1fr)_400px] items-center gap-8"), children: [
      /* @__PURE__ */ a.jsxs("div", { className: k("flex items-center", i ? "gap-3" : "gap-4"), children: [
        /* @__PURE__ */ a.jsx(Hn, { v: t, size: i ? 44 : 52 }),
        /* @__PURE__ */ a.jsx(Vn, { v: t, width: s })
      ] }),
      u ? /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ a.jsx(
          De,
          {
            "aria-label": "Alarm mode",
            size: "sm",
            selectionMode: "single",
            className: "w-full",
            selectedKeys: C ? /* @__PURE__ */ new Set([C]) : /* @__PURE__ */ new Set(),
            onSelectionChange: (b) => he([...b][0]),
            children: L.filter((b) => e.alarm.modes.includes(b.id)).map((b) => /* @__PURE__ */ a.jsxs(Re, { id: b.id, "aria-label": b.id === g ? `${b.label} (now)` : b.label, className: "min-w-0 flex-1 gap-1.5 px-1", children: [
              /* @__PURE__ */ a.jsx(h, { icon: Z[b.id], size: 15, className: "shrink-0" }),
              /* @__PURE__ */ a.jsx("span", { className: "truncate", children: b.label })
            ] }, b.id))
          }
        ),
        y ? /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ a.jsxs("div", { ref: v, className: "relative h-[52px] min-w-0 flex-1 select-none rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", children: [
            /* @__PURE__ */ a.jsx("span", { "aria-hidden": !0, className: "absolute inset-y-0 left-0 rounded-full", style: { width: `calc(${o.progress} * (100% - ${_ + 8}px) + ${_ + 8}px)`, background: `color-mix(in oklab, ${c} 22%, transparent)` } }),
            /* @__PURE__ */ a.jsxs("span", { className: "pointer-events-none absolute inset-0 grid place-items-center pl-10 text-sm font-medium text-muted", style: { opacity: 1 - o.progress }, children: [
              "Slide to ",
              d
            ] }),
            /* @__PURE__ */ a.jsx(
              "span",
              {
                role: "slider",
                tabIndex: 0,
                "aria-label": `Slide to ${d}`,
                "aria-orientation": "horizontal",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": Math.round(o.progress * 100),
                ...o.moveProps,
                className: "absolute top-1 grid cursor-grab touch-none place-items-center rounded-full text-white shadow-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] active:cursor-grabbing",
                style: { width: _, height: _, left: `calc(${o.progress} * (100% - ${_ + 8}px) + 4px)`, background: c },
                children: /* @__PURE__ */ a.jsx(h, { icon: o.armed ? Z[y] : oe, size: 18 })
              }
            )
          ] }),
          /* @__PURE__ */ a.jsx(j, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Cancel", onPress: () => m(null), className: "size-10 shrink-0 rounded-full", children: /* @__PURE__ */ a.jsx(h, { icon: Be, size: 18 }) })
        ] }) : null
      ] }) : null
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: k("empty:hidden", i ? "mt-3" : "mt-4"), children: r ? /* @__PURE__ */ a.jsx(r, { home: e, act: n, width: s }) : /* @__PURE__ */ a.jsx(Fn, { home: e, act: n }) }),
    x
  ] });
}
function Jn({ e, size: s, onToggle: n }) {
  const r = e.isOn ? O : We, t = e.isOn ? /* @__PURE__ */ a.jsxs(j, { size: "sm", variant: "danger", className: "h-9 w-full gap-1.5 rounded-full", onPress: n, children: [
    /* @__PURE__ */ a.jsx(h, { icon: F, size: 15 }),
    "Silence"
  ] }) : /* @__PURE__ */ a.jsx(He, { icon: H, label: "Test", ariaLabel: `Test ${e.name}`, onConfirm: n, isDisabled: !e.available, className: "h-9 w-full rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", fillClassName: "bg-[color-mix(in_oklab,var(--danger)_30%,transparent)]" });
  return /* @__PURE__ */ a.jsx(
    Ve,
    {
      size: s,
      label: e.name,
      name: e.name,
      className: k(!e.available && "pro-surface opacity-60", e.available && "shadow-[0_1px_2px_rgba(0,0,0,0.06)]"),
      style: e.available ? { background: `linear-gradient(160deg, color-mix(in srgb, ${r} ${e.isOn ? 22 : 6}%, var(--surface)), var(--surface) 70%)` } : void 0,
      state: /* @__PURE__ */ a.jsx("span", { className: k("font-semibold", s === "s" ? "text-[22px]" : "text-[24px]", e.isOn && "animate-pulse"), style: { color: e.isOn ? O : void 0 }, children: e.available ? e.isOn ? "Sounding" : "Quiet" : "Offline" }),
      detail: /* @__PURE__ */ a.jsxs("span", { className: "flex flex-wrap items-center gap-x-2", children: [
        e.isOn ? `Since ${W(e.lastChanged).toLowerCase()}` : "Tested " + W(e.lastChanged).toLowerCase(),
        /* @__PURE__ */ a.jsx(Ue, { battery: e.battery })
      ] }),
      visual: (l) => s === "xs" || s === "w" ? null : /* @__PURE__ */ a.jsx(Fe, { icon: H, hue: r, px: s === "s" ? 34 : Math.round(l * 0.45), solid: e.isOn }),
      aside: s === "xs" || s === "w" ? t : void 0,
      strip: s === "s" || s === "t" || s === "l" ? t : void 0
    }
  );
}
function ea({ d: e, size: s, act: n }) {
  return E(e) ? /* @__PURE__ */ a.jsx(Jn, { e, size: s, onToggle: () => n({ type: "device", id: e.entityId, action: { type: "toggle" } }) }) : /* @__PURE__ */ a.jsx(sn, { e, size: s, act: (r) => n({ type: "device", id: e.entityId, action: r }) });
}
const J = (e) => e.kind === "opening" && e.isOn ? "w" : "s";
function ee({ home: e, limit: s = 7, bare: n, fill: r }) {
  const t = e.events.slice(0, s), l = t.length ? /* @__PURE__ */ a.jsx("ol", { className: "relative flex flex-col gap-4 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-[color-mix(in_oklab,var(--foreground)_10%,transparent)]", children: t.map((i) => {
    const f = zn(i);
    return /* @__PURE__ */ a.jsxs("li", { className: "relative flex items-start gap-3", children: [
      /* @__PURE__ */ a.jsx("span", { className: "z-10 grid size-8 shrink-0 place-items-center rounded-full", style: { color: f, background: `color-mix(in oklab, ${f} 16%, var(--surface))` }, children: /* @__PURE__ */ a.jsx(h, { icon: Tn[i.kind], size: 15 }) }),
      /* @__PURE__ */ a.jsxs("div", { className: "min-w-0 pt-1", children: [
        /* @__PURE__ */ a.jsx("p", { className: "text-sm leading-5", children: i.text }),
        /* @__PURE__ */ a.jsx("p", { className: "text-xs text-muted tabular-nums", children: fe(i.at) })
      ] })
    ] }, i.id);
  }) }) : /* @__PURE__ */ a.jsx("p", { className: "text-sm text-muted", children: "Nothing has happened yet today." });
  return n ? l : /* @__PURE__ */ a.jsxs("section", { "aria-label": "Today", className: k("pro-surface flex flex-col gap-1 rounded-[26px] p-5", r && "h-full min-h-0 pr-2"), children: [
    /* @__PURE__ */ a.jsx("h3", { className: "mb-2 text-lg font-light", children: "Today" }),
    r ? /* @__PURE__ */ a.jsx("div", { className: "-mr-1 min-h-0 flex-1 overflow-y-auto pr-3 [scrollbar-width:thin]", children: l }) : l
  ] });
}
const na = [
  { kind: "lock", title: "Locks", icon: z },
  { kind: "opening", title: "Doors & windows", icon: $ },
  { kind: "cover", title: "Garages & gates", icon: Ge },
  { kind: "safety", title: "Smoke & water", icon: T },
  { kind: "siren", title: "Sirens", icon: H },
  { kind: "motion", title: "Motion", icon: se }
];
function G({ c: e, radius: s, className: n }) {
  return /* @__PURE__ */ a.jsx(Pn, { c: e, radius: s, className: n });
}
function aa(e) {
  return [...e.cameras].sort((s, n) => Number(n.available) - Number(s.available) || (n.lastMotion ?? 0) - (s.lastMotion ?? 0));
}
function pe({ c: e, className: s }) {
  if (!e.available)
    return /* @__PURE__ */ a.jsxs("span", { className: k("inline-flex items-center gap-1.5 text-sm text-muted", s), children: [
      /* @__PURE__ */ a.jsx(h, { icon: P, size: 15 }),
      "Offline"
    ] });
  const n = e.detection ? ue[e.detection] : null;
  return /* @__PURE__ */ a.jsxs("span", { className: k("inline-flex min-w-0 items-center gap-1.5 text-sm text-muted", s), children: [
    n ? /* @__PURE__ */ a.jsx(h, { icon: n.icon, size: 15, style: { color: U(e) ? le : void 0 } }) : null,
    /* @__PURE__ */ a.jsx("span", { className: "truncate", children: Dn(e) })
  ] });
}
function sa({ onPress: e, name: s }) {
  return /* @__PURE__ */ a.jsx(j, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Full screen: ${s}`, onPress: e, className: "shrink-0", children: /* @__PURE__ */ a.jsx(h, { icon: an, size: 18 }) });
}
function ta({ list: e, index: s, onIndex: n, View: r = G }) {
  const t = s === null ? null : e[s], l = (i) => s !== null && n((s + i + e.length) % e.length);
  return /* @__PURE__ */ a.jsx(I.Backdrop, { isOpen: t !== null, onOpenChange: (i) => !i && n(null), children: /* @__PURE__ */ a.jsx(I.Container, { size: "full", children: /* @__PURE__ */ a.jsxs(I.Dialog, { "aria-label": t ? t.name : "Camera", className: "pro dark bg-black text-white", "data-page": "security", children: [
    /* @__PURE__ */ a.jsx(I.CloseTrigger, {}),
    t ? /* @__PURE__ */ a.jsxs(I.Body, { className: "flex h-full flex-col justify-center gap-4 p-4", children: [
      /* @__PURE__ */ a.jsx(r, { c: t, live: !0, radius: "rounded-xl", className: "max-h-[78vh]" }),
      /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ a.jsx(j, { isIconOnly: !0, variant: "ghost", "aria-label": "Previous camera", onPress: () => l(-1), children: /* @__PURE__ */ a.jsx(h, { icon: Ke, size: 20 }) }),
        /* @__PURE__ */ a.jsxs("div", { className: "min-w-0 flex-1 text-center", children: [
          /* @__PURE__ */ a.jsx("p", { className: "truncate text-base font-semibold", children: t.name }),
          /* @__PURE__ */ a.jsx(pe, { c: t, className: "justify-center" })
        ] }),
        /* @__PURE__ */ a.jsx(j, { isIconOnly: !0, variant: "ghost", "aria-label": "Next camera", onPress: () => l(1), children: /* @__PURE__ */ a.jsx(h, { icon: oe, size: 20 }) })
      ] })
    ] }) : null
  ] }) }) });
}
function ra({ home: e, width: s, View: n = G }) {
  const r = aa(e), [t, l] = w.useState(null), [i, f] = w.useState(null), x = r.find((m) => m.entityId === t) ?? r[0], p = s >= 600 ? 140 : 112;
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "Cameras", className: "flex min-w-0 flex-col gap-3", children: [
    /* @__PURE__ */ a.jsx(n, { c: x, live: i === null, radius: "rounded-[26px]" }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-3 px-1", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ a.jsx("p", { className: "truncate text-base font-semibold", children: x.name }),
        /* @__PURE__ */ a.jsx(pe, { c: x })
      ] }),
      /* @__PURE__ */ a.jsx(sa, { name: x.name, onPress: () => f(r.indexOf(x)) })
    ] }),
    /* @__PURE__ */ a.jsx("div", { role: "list", "aria-label": "Choose a camera", className: "-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]", children: r.map((m) => /* @__PURE__ */ a.jsx("div", { role: "listitem", className: "shrink-0", style: { width: p }, children: /* @__PURE__ */ a.jsxs(j, { variant: "ghost", "aria-label": `Show ${m.name}`, "aria-pressed": m === x, onPress: () => l(m.entityId), className: "h-auto w-full min-w-0 flex-col items-stretch gap-1 p-0 data-[hovered=true]:bg-transparent", children: [
      /* @__PURE__ */ a.jsx("span", { className: k("block rounded-2xl ring-2 ring-offset-2 ring-offset-[var(--background)]", m === x ? "ring-[var(--accent)]" : "ring-transparent"), children: /* @__PURE__ */ a.jsx(n, { c: m, live: !1, radius: "rounded-2xl" }) }),
      /* @__PURE__ */ a.jsxs("span", { className: "flex items-center gap-1 truncate px-0.5 text-left text-xs font-medium", children: [
        U(m) ? /* @__PURE__ */ a.jsx("span", { "aria-label": "Motion now", className: "size-1.5 shrink-0 rounded-full", style: { background: le } }) : null,
        m.name
      ] })
    ] }) }, m.entityId)) }),
    /* @__PURE__ */ a.jsx(ta, { list: r, index: i, onIndex: f, View: n })
  ] });
}
function ia({ width: e }) {
  const s = e < 600 ? 2 : e < 1e3 ? 4 : 6, n = e >= 900 ? 5 : 3;
  return /* @__PURE__ */ a.jsxs("div", { "aria-busy": "true", "aria-label": "Loading security", className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ a.jsx(N, { className: "h-44 rounded-[32px]" }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ a.jsx(N, { className: "aspect-video w-full rounded-[26px]" }),
      /* @__PURE__ */ a.jsx(N, { className: "h-5 w-40 rounded-lg" }),
      /* @__PURE__ */ a.jsx("div", { className: "flex gap-2", children: Array.from({ length: n }, (r, t) => /* @__PURE__ */ a.jsx(N, { className: "aspect-video flex-1 rounded-2xl" }, t)) })
    ] }),
    /* @__PURE__ */ a.jsx(N, { className: "h-10 w-full max-w-md rounded-full" }),
    /* @__PURE__ */ a.jsx("div", { className: "grid gap-3", style: { gridTemplateColumns: `repeat(${s}, minmax(0, 1fr))` }, children: Array.from({ length: s }, (r, t) => /* @__PURE__ */ a.jsx(N, { className: "h-[148px] rounded-[26px]" }, t)) })
  ] });
}
function oa({ haUrl: e }) {
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "No security devices", className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ a.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ a.jsx(h, { icon: te, size: 30 }) }),
    /* @__PURE__ */ a.jsxs("div", { className: "max-w-sm", children: [
      /* @__PURE__ */ a.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: "No security devices yet" }),
      /* @__PURE__ */ a.jsx("p", { className: "mt-2 text-[15px] text-muted", children: "Locks, door and window sensors, cameras, sirens and alarm panels you add in Home Assistant appear here." })
    ] }),
    e ? /* @__PURE__ */ a.jsxs(j, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(e, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ a.jsx(h, { icon: on, size: 16 }),
      "Open Home Assistant"
    ] }) : null
  ] });
}
function la({ lastSeen: e, onRetry: s, children: n }) {
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a.jsxs(A, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ a.jsx(A.Indicator, { children: /* @__PURE__ */ a.jsx(h, { icon: V, size: 18 }) }),
      /* @__PURE__ */ a.jsxs(A.Content, { children: [
        /* @__PURE__ */ a.jsx(A.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ a.jsxs(A.Description, { children: [
          "Showing the last known state from ",
          fe(e),
          ". Controls are paused until it’s back."
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs(j, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: s, children: [
        /* @__PURE__ */ a.jsx(h, { icon: ln, size: 15 }),
        "Retry"
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: n })
  ] });
}
const ge = w.createContext({}), ca = 25e3;
function da({ c: e, live: s, radius: n, className: r }) {
  const t = w.useContext(ge)[e.entityId];
  return t ? /* @__PURE__ */ a.jsx(Ze, { camera: t, live: s && e.available, refreshIntervalMs: s ? void 0 : ca, className: k("aspect-video w-full", n, r) }) : /* @__PURE__ */ a.jsx(G, { c: e, live: s, radius: n, className: r });
}
function ka() {
  const { home: e, act: s, camerasById: n, isLoading: r, isEmpty: t, offline: l } = Mn(), i = Xe({ width: 375, height: 0 }), f = i.width, x = B((c) => c.serverUrl), p = w.useRef(Date.now());
  w.useEffect(() => {
    l || (p.current = Date.now());
  });
  const m = () => {
    const c = R.getCurrentUrl(), d = R.getCurrentToken();
    c && d && R.connect(c, d, !0);
  }, y = (c, d) => c ? d(f) : /* @__PURE__ */ a.jsx(tn, { children: d }), g = [
    { id: "status", title: "Status", bare: !0 },
    { id: "cameras", title: "Cameras", bare: !0 },
    ...na.map((c) => ({ id: c.kind, title: c.title })),
    { id: "today", title: "Today", bare: !0 }
  ], v = [
    { key: "status", section: "status", name: "Status", sizes: ["l"], size: { phone: "l", wide: "l" }, full: !0, render: (c, d) => y(d, (u) => /* @__PURE__ */ a.jsx("div", { className: "h-full [&>section]:min-h-full", children: /* @__PURE__ */ a.jsx(Yn, { home: e, width: u, act: s }) })) },
    ...e.cameras.length ? [{ key: "cameras", section: "cameras", name: "Cameras", sizes: ["w", "l"], size: { phone: "l", wide: "l" }, full: !0, render: (c, d) => y(d, (u) => /* @__PURE__ */ a.jsx(ra, { home: e, width: u, View: da })) }] : [],
    ...e.devices.map((c) => ({
      key: c.entityId,
      section: c.kind,
      name: c.name,
      entityId: c.entityId,
      sizes: Qe,
      size: { phone: J(c), wide: J(c) },
      render: (d) => /* @__PURE__ */ a.jsx(ea, { d: c, size: d, act: s })
    })),
    { key: "today", section: "today", name: "Today", sizes: ["t", "l"], size: { phone: "l", wide: "l" }, render: (c, d) => d ? /* @__PURE__ */ a.jsx(ee, { home: e, limit: 20 }) : /* @__PURE__ */ a.jsx(ee, { home: e, limit: 100, fill: !0 }) }
  ], o = /* @__PURE__ */ a.jsx(rn, { id: "security", label: "Security", sections: g, cards: v });
  return /* @__PURE__ */ a.jsx(ge.Provider, { value: n, children: /* @__PURE__ */ a.jsx("div", { ref: i.ref, className: "min-w-0", children: r ? /* @__PURE__ */ a.jsx(ia, { width: f }) : t ? /* @__PURE__ */ a.jsx(oa, { haUrl: x }) : l ? /* @__PURE__ */ a.jsx(la, { lastSeen: p.current, onRetry: m, children: o }) : o }) });
}
export {
  ka as default
};
