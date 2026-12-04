import { fw as be, fx as ve, fy as ke, fz as je, fA as we, fB as Ne, fC as _e, fD as Se, fE as X, G as Ce, d as W, r as N, E as Ie, fF as Oe, fG as Ae, p as Me, ea as se, cw as te, c9 as z, bU as Le, fH as re, fI as $, aa as P, aY as ie, ei as M, eh as Ee, cx as Te, A as V, a5 as ze, j as a, H as x, bT as D, c as w, ek as H, fJ as $e, B as j, cM as Pe, ab as oe, a1 as le, fK as De, cB as Re, ap as Be, a_ as ce, bV as We, ee as He, ae as Fe, e6 as Ve, e8 as Ge, e7 as Ue, cz as Ke, ed as de, bW as Xe, M as O, dg as qe, u as Ye, fi as Ze, bc as B, bS as Je } from "./cards-D4xllC4t.js";
import { u as Qe } from "./useMinuteTick-Bzd2r95E.js";
import { a as en, u as nn, P as an } from "./useSecurityActivity-Dwjb1NKS.js";
import { C as sn } from "./CameraPickerModal-Dq3Zm8YY.js";
import { P as tn } from "./PackageIcon-BI2ehaJ5.js";
import { F as q } from "./FilterIcon-B4zeuCFA.js";
import { C as rn } from "./chosenTiles-C9nrwgAI.js";
import { M as F } from "./Megaphone01Icon-BrGdZ0iP.js";
import { B as on } from "./Boxed-kHiMxgPJ.js";
import { C as ln } from "./CustomPage-CsKQcvEv.js";
import { S, L as cn, A, R as dn } from "./Refresh01Icon-C5SkETsL.js";
const mn = [
  ["path", { d: "M4.5 4.5L18 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], G = [
  ["path", { d: "M22 22L2 2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17 10C17.6296 10.7667 18 11.7054 18 12.7195C18 13.1635 17.929 13.593 17.7963 14", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M20 8C21.2508 9.22951 22 10.7952 22 12.5C22 13.9164 21.4829 15.2367 20.5906 16.348", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M14 14C14 17.1452 14 19.5313 13.074 19.9227C12.1481 20.3141 11.0583 19.2021 8.8787 16.9781C7.7499 15.8264 7.106 15.5713 5.5 15.5713C4.3879 15.5713 3.02749 15.7187 2.33706 14.6643C2 14.1496 2 13.4331 2 12C2 10.5669 2 9.85038 2.33706 9.33566C3.02749 8.28131 4.3879 8.42869 5.5 8.42869C6.60725 8.42869 7.3569 8.43869 7.96 7.96M14 9.5C14 6.3548 14.026 4.46866 13.1 4.0773C12.3292 3.75147 11.5323 4.46765 10 6", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], un = [
  { kind: "person", label: "Person", regex: /\b(person|human|face)\b|_person\b/i },
  { kind: "vehicle", label: "Vehicle", regex: /\b(vehicle|car|truck)\b|_vehicle\b|_car\b/i },
  { kind: "package", label: "Package", regex: /\b(package|parcel|delivery)\b|_package\b/i },
  { kind: "animal", label: "Animal", regex: /\b(animal|pet|dog|cat)\b|_animal\b|_pet\b/i }
], fn = /\b(pet|dog|cat)\b|_pet\b/i, xn = /_(hd_stream|sd_stream|main_stream|sub_stream|live_view|fluent|clear|high|low|main|sub)$/;
function pn(e) {
  return e.entity_id.replace(/^camera\./, "").toLowerCase().replace(xn, "");
}
function gn(e, s, n) {
  if (!!(e.device_id && s.device_id === e.device_id)) return !0;
  const t = s.entity_id.replace(/^binary_sensor\./, "").toLowerCase();
  return n.length >= 3 && t.startsWith(n);
}
function hn(e) {
  var r;
  const s = `${e.entity_id} ${e.name ?? ""} ${String(((r = e.attributes) == null ? void 0 : r.friendly_name) ?? "")}`, n = [];
  for (const t of un)
    if (t.regex.test(s)) {
      const l = t.kind === "animal" && fn.test(s) ? "Pet" : t.label;
      n.push({ kind: t.kind, label: l });
    }
  return n;
}
function yn(e, s) {
  const n = pn(e), r = /* @__PURE__ */ new Map();
  for (const t of s)
    if (!(t.state !== "on" || t.disabled_by) && gn(e, t, n))
      for (const l of hn(t))
        r.has(l.kind) || r.set(l.kind, {
          kind: l.kind,
          label: l.label,
          entityId: t.entity_id
        });
  return [...r.values()];
}
function bn(e) {
  var v, o, k;
  const { alarm: s, hazards: n, openings: r, events: t, cameras: l, entityById: i } = e, p = s.state;
  if (p !== "triggered" && p !== "pending") return null;
  const b = s.attributes;
  let c = null, y = null;
  const d = b == null ? void 0 : b.open_sensors;
  if (Array.isArray(d) && d.length > 0) {
    const h = String(d[0]), m = i == null ? void 0 : i.get(h);
    c = (m == null ? void 0 : m.name) || ((v = m == null ? void 0 : m.attributes) == null ? void 0 : v.friendly_name) || h, y = (m == null ? void 0 : m.area_id) ?? null;
  } else if (n.length > 0) {
    const h = n[0];
    c = h.name || ((o = h.attributes) == null ? void 0 : o.friendly_name) || h.entity_id, y = h.area_id ?? null;
  } else if (r.length > 0) {
    const h = r[0];
    c = h.name || ((k = h.attributes) == null ? void 0 : k.friendly_name) || h.entity_id, y = h.area_id ?? null;
  } else {
    const h = t.find((m) => m.kind !== "alarm" && (m.tone === "danger" || m.tone === "warning"));
    if (h) {
      const m = i == null ? void 0 : i.get(h.entityId);
      c = h.text, y = (m == null ? void 0 : m.area_id) ?? null;
    } else typeof (b == null ? void 0 : b.changed_by) == "string" && b.changed_by && (c = b.changed_by);
  }
  const g = (y ? l.find((h) => h.area_id === y) : void 0) ?? l[0] ?? null;
  return !c && !g ? null : {
    summary: c ? p === "triggered" ? `Triggered by ${c}` : `Entry sensor: ${c}` : p === "triggered" ? "Alarm triggered" : "Entry delay active",
    areaId: y,
    cameraId: (g == null ? void 0 : g.entity_id) ?? null
  };
}
const L = [
  { id: "disarmed", label: "Off" },
  { id: "armed_home", label: "Home" },
  { id: "armed_night", label: "Night" },
  { id: "armed_away", label: "Away" }
], vn = 20, E = (e) => e.kind === "lock", kn = (e) => e.kind === "cover", T = (e) => e.kind === "siren";
function R(e) {
  const s = [];
  e.alarm.state === "triggered" && s.push({ id: "alarm", tone: "danger", text: e.alarm.siren ? "Siren is sounding" : "Alarm triggered", area: "", fix: e.alarm.siren ? { label: "Silence", action: { type: "silence" } } : null });
  for (const n of e.devices)
    n.kind === "safety" && n.available && n.isOn && s.push({ id: n.entityId, tone: "danger", text: n.deviceClass === "moisture" ? `Water detected · ${n.name}` : `Smoke detected · ${n.name}`, area: n.area, fix: null });
  if (e.alarm.state !== "triggered")
    for (const n of e.devices)
      T(n) && n.available && n.isOn && s.push({ id: n.entityId, tone: "danger", text: `${n.name} is sounding`, area: n.area, fix: { label: "Silence", action: { type: "device", id: n.entityId, action: { type: "toggle" } } } });
  for (const n of e.devices)
    E(n) && n.state === "jammed" && s.push({ id: n.entityId, tone: "danger", text: `${n.name} is jammed`, area: n.area, fix: null });
  for (const n of e.devices)
    E(n) && n.available && (n.state === "unlocked" || n.state === "open") && s.push({ id: n.entityId, tone: "warning", text: `${n.name} is unlocked`, area: n.area, fix: { label: "Lock", action: { type: "device", id: n.entityId, action: { type: "lock", cmd: "lock" } } } });
  for (const n of e.devices)
    kn(n) && n.available && n.isOn && s.push({ id: n.entityId, tone: "warning", text: `${n.name} is open`, area: n.area, fix: { label: "Close", action: { type: "device", id: n.entityId, action: { type: "cover", cmd: "close" } } } });
  for (const n of e.devices)
    n.kind === "opening" && n.available && n.isOn && s.push({ id: n.entityId, tone: "warning", text: `${n.name} is open`, area: n.area, fix: null });
  for (const n of [...e.devices, ...e.cameras])
    n.available || s.push({ id: `${n.entityId}:offline`, tone: "warning", text: `${n.name}${n.kind === "camera" ? " camera" : ""} is offline`, area: n.area, fix: null });
  for (const n of e.devices)
    n.available && "battery" in n && n.battery !== null && n.battery < vn && s.push({ id: `${n.entityId}:battery`, tone: "warning", text: `${n.name} battery at ${n.battery}%`, area: n.area, fix: null });
  return s;
}
const jn = {
  disarmed: "Alarm off",
  armed_home: "Armed home",
  armed_night: "Armed night",
  armed_away: "Armed away",
  arming: "Arming",
  pending: "Entry delay",
  triggered: "Alarm triggered"
};
function me(e, s = R(e)) {
  const n = e.people.filter((p) => p.home).length, r = n === 0 ? "Nobody home" : n === e.people.length && n > 1 ? "Everyone home" : `${n} home`, l = [e.alarm.entityId !== null ? jn[e.alarm.state] : null, e.people.length ? r : null].filter(Boolean).join(" · "), i = s.filter((p) => p.tone === "danger");
  return e.alarm.state === "triggered" ? { tone: "danger", title: "Alarm triggered", detail: [e.alarm.cause, e.alarm.siren ? "Siren on" : null, e.people.length ? r : null].filter(Boolean).join(" · ") } : i.length ? { tone: "danger", title: i.length === 1 ? i[0].text : `${i.length} alerts`, detail: l } : s.length === 1 ? { tone: "warning", title: s[0].text, detail: l } : s.length ? { tone: "warning", title: `${s.length} things need you`, detail: l } : { tone: "calm", title: e.alarm.state === "disarmed" ? "All locked and closed" : "Home is secure", detail: l };
}
const ue = (e) => e.devices.some((s) => E(s) && s.available && (s.state === "unlocked" || s.state === "open")), fe = (e) => e !== "disarmed" && e !== "arming";
function wn(e, s) {
  return s === "armed_away" || s === "armed_night" || s === "disarmed" && fe(e.alarm.state);
}
const Nn = (e, s) => s === "disarmed" ? fe(e.alarm.state) && e.alarm.codeToDisarm : e.alarm.codeToArm, _n = /\b(outdoor|outside|garden|yard|drive|driveway|porch|front|back|entrance|gate|street|patio|door ?bell)\b/i, Y = (e) => {
  const s = typeof e == "string" ? Date.parse(e) : NaN;
  return Number.isFinite(s) ? s : null;
};
function Sn(e) {
  return e === "armed_home" || e === "armed_night" || e === "armed_away" || e === "triggered" || e === "pending" ? e : e === "armed_vacation" || e === "armed_custom_bypass" ? "armed_away" : e === "arming" || e === "disarming" ? "arming" : "disarmed";
}
const Cn = {
  alarm: "alarm",
  siren: "alarm",
  lock: "lock",
  garage: "opening",
  door: "opening",
  window: "opening",
  motion: "motion",
  leak: "safety",
  smoke: "safety"
}, In = { default: "calm", success: "calm", warning: "warning", danger: "danger" };
function On(e) {
  return { id: e.id, at: e.when, kind: e.kind === "motion" && e.detection ? "camera" : Cn[e.kind], text: e.text, tone: In[e.tone] };
}
function An(e) {
  var v;
  const { now: s, alarm: n, batteries: r } = e, t = () => ({ room: "", now: s, siblings: [], picture: e.picture }), l = (o) => {
    var k;
    return ((k = o.area) == null ? void 0 : k.name) ?? "";
  }, i = (o) => ({ ...o, battery: r[o.entityId] ?? o.battery }), p = e.sirens.map((o) => {
    const k = { kind: "siren", entityId: o.entity_id, name: Z(o), available: o.state !== "unavailable", isOn: o.state === "on", lastChanged: Y(o.last_changed), battery: null };
    return { ...i(k), area: l(o) };
  }), b = e.garages.map((o) => ({ ...be(o, t()), deviceClass: "garage", area: l(o) })), c = [
    ...e.locks.map((o) => ({ ...i(ve(o, t())), area: l(o) })),
    ...b,
    ...[...e.doorSensors, ...e.windowSensors].map((o) => ({ ...i(ke(o, t())), area: l(o) })),
    ...[...e.smokeSensors, ...e.leakSensors].map((o) => ({ ...i(je(o, t())), area: l(o) })),
    ...p,
    ...e.motionSensors.map((o) => ({ ...i(we(o, t())), area: l(o) }))
  ], y = e.cameras.map((o) => {
    var u;
    const k = Ne(o, t()), m = ((u = yn(o, e.binarySensors)[0]) == null ? void 0 : u.kind) ?? null;
    return { ...k, lastMotion: m ? s : k.lastMotion, area: l(o), outdoor: _n.test(`${o.entity_id} ${k.name} ${l(o)}`), detection: m };
  }), d = n ? L.map((o) => o.id).filter((o) => _e(n).some((k) => k.id === o)) : [], g = n ? bn({
    alarm: n,
    hazards: [...e.smokeSensors, ...e.leakSensors].filter((o) => o.state === "on"),
    openings: [...e.doorSensors, ...e.windowSensors].filter((o) => o.state === "on"),
    events: e.events,
    cameras: e.cameras
  }) : null;
  return {
    alarm: {
      entityId: n && n.state !== "unavailable" ? n.entity_id : null,
      state: n ? Sn(n.state) : "disarmed",
      modes: d,
      changedBy: typeof ((v = n == null ? void 0 : n.attributes) == null ? void 0 : v.changed_by) == "string" && n.attributes.changed_by ? n.attributes.changed_by : null,
      changedAt: Y(n == null ? void 0 : n.last_changed) ?? s,
      cause: (g == null ? void 0 : g.summary) ?? null,
      siren: p.some((o) => o.available && o.isOn),
      codeToDisarm: n ? X(n, "disarmed") : !1,
      codeToArm: n ? X(n, "armed_away") : !1,
      codeNumeric: n ? Se(n) : !0
    },
    people: e.people.map((o) => ({ name: Z(o), home: o.state === "home" })),
    cameras: y,
    devices: c,
    events: e.events.map(On)
  };
}
function Z(e) {
  var r;
  const s = e.name && e.name !== e.entity_id ? e.name : typeof ((r = e.attributes) == null ? void 0 : r.friendly_name) == "string" ? e.attributes.friendly_name : null;
  if (s) return s;
  const n = e.entity_id.split(".").pop().replace(/_/g, " ");
  return n.charAt(0).toUpperCase() + n.slice(1);
}
const Mn = { disarmed: "alarm_disarm", armed_home: "alarm_arm_home", armed_night: "alarm_arm_night", armed_away: "alarm_arm_away" };
function Ln(e, s) {
  switch (s.type) {
    case "arm": {
      const n = e.alarm.entityId;
      return !n || !e.alarm.modes.includes(s.mode) ? [] : [{ domain: "alarm_control_panel", service: Mn[s.mode], data: s.code ? { code: s.code } : {}, entityId: n }];
    }
    case "lockAll":
      return e.devices.filter((n) => E(n) && n.available && (n.state === "unlocked" || n.state === "open")).map((n) => ({ domain: "lock", service: "lock", data: {}, entityId: n.entityId, optimistic: { state: "locked" } }));
    case "silence":
      return e.devices.filter((n) => T(n) && n.available && n.isOn).map((n) => ({ domain: "siren", service: "turn_off", data: {}, entityId: n.entityId, optimistic: { state: "off" } }));
    case "device": {
      const n = e.devices.find((r) => r.entityId === s.id);
      return !n || !n.available ? [] : T(n) ? s.action.type === "toggle" ? [{ domain: "siren", service: n.isOn ? "turn_off" : "turn_on", data: {}, entityId: n.entityId, optimistic: { state: n.isOn ? "off" : "on" } }] : [] : Ce(n, s.action).calls;
    }
  }
}
const En = [];
function Tn() {
  const e = en(), s = W((g) => g.domainGroups.binary_sensor ?? En), n = W((g) => g.connectionStatus), r = Qe(), t = N.useMemo(
    () => ({ locks: e.locks, garages: e.garages, sirens: e.sirens, doorSensors: e.doorSensors, windowSensors: e.windowSensors, motionSensors: e.motionSensors, leakSensors: e.leakSensors, smokeSensors: e.smokeSensors }),
    [e.locks, e.garages, e.sirens, e.doorSensors, e.windowSensors, e.motionSensors, e.leakSensors, e.smokeSensors]
  ), l = nn(t, e.alarms, e.people), i = N.useMemo(
    () => An({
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
  ), p = N.useMemo(() => Object.fromEntries(e.cameras.map((g) => [g.entity_id, g])), [e.cameras]), { call: b, setOptimistic: c } = Ie(), y = N.useRef(i);
  y.current = i;
  const d = N.useCallback(
    (g) => {
      for (const v of Ln(y.current, g))
        v.optimistic && c(v.entityId, v.optimistic.state, v.optimistic.attributes), b(v.domain, v.service, v.data, v.entityId);
    },
    [b, c]
  );
  return { home: i, act: d, camerasById: p, allCameras: e.allCameras, isLoading: e.isLoading, isEmpty: e.total === 0, offline: n === "disconnected" };
}
const I = { calm: se, warning: Ee, danger: M }, zn = (e) => e === "calm" ? Te : V, J = { disarmed: mn, armed_home: Me, armed_night: Ae, armed_away: Oe }, $n = {
  alarm: ie,
  lock: P,
  opening: $,
  motion: re,
  camera: Le,
  safety: z,
  person: te
}, Pn = {
  alarm: "var(--accent)",
  lock: "hsl(168 62% 38%)",
  opening: "hsl(24 85% 54%)",
  motion: "hsl(205 85% 52%)",
  camera: "hsl(325 68% 56%)",
  safety: "hsl(4 82% 54%)",
  person: "hsl(145 52% 40%)"
}, Dn = (e) => e.tone === "calm" ? Pn[e.kind] : I[e.tone], xe = {
  person: { icon: te, label: "Person" },
  vehicle: { icon: ze, label: "Car" },
  package: { icon: tn, label: "Package" },
  animal: { icon: an, label: "Animal" }
}, Q = (e) => H(e), U = (e, s = 10) => !!e.lastMotion && Date.now() - e.lastMotion < s * 6e4;
function Rn({ c: e, className: s, fill: n, radius: r = "rounded-2xl" }) {
  return /* @__PURE__ */ a.jsxs("div", { className: w("relative isolate overflow-hidden bg-black", r, n ? "h-full w-full" : "aspect-video w-full", s), children: [
    e.available ? /* @__PURE__ */ a.jsx("div", { "aria-hidden": !0, className: "absolute inset-0", style: { background: e.picture ?? void 0 } }) : /* @__PURE__ */ a.jsx("div", { className: "grid h-full w-full place-items-center bg-[color-mix(in_oklab,var(--foreground)_8%,var(--surface))] text-muted", children: /* @__PURE__ */ a.jsx(x, { icon: D, size: 22 }) }),
    e.available && e.live ? /* @__PURE__ */ a.jsx("span", { "aria-label": "Live", className: "absolute right-2.5 top-2.5 size-2 rounded-full ring-2 ring-black/30", style: { background: U(e, 2) ? M : se } }) : null
  ] });
}
function Bn(e) {
  return e.available ? e.detection ? `${xe[e.detection].label} · ${Q(e.lastMotion).toLowerCase()}` : e.lastMotion ? `Motion ${Q(e.lastMotion).toLowerCase()}` : "No motion" : "Offline";
}
const pe = (e) => new Date(e).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), ge = (e) => {
  var s;
  return ((s = L.find((n) => n.id === e)) == null ? void 0 : s.label) ?? e;
}, Wn = (e) => e === "disarmed" ? "Turn off" : `Arm ${ge(e)}`;
function Hn(e, s) {
  const [n, r] = N.useState(null), t = (i) => {
    Nn(e, i) ? r(i) : s({ type: "arm", mode: i });
  }, l = /* @__PURE__ */ a.jsx(
    $e,
    {
      isOpen: n !== null,
      actionLabel: n === "disarmed" ? "turn the alarm off" : `arm ${n ? ge(n) : ""}`,
      numeric: e.alarm.codeNumeric,
      onCancel: () => r(null),
      onSubmit: (i) => {
        n && s({ type: "arm", mode: n, code: i }), r(null);
      }
    }
  );
  return { arm: t, sheet: l };
}
function Fn(e) {
  return `radial-gradient(120% 140% at 0% 0%, color-mix(in oklab, ${e} 30%, transparent), transparent 60%), radial-gradient(80% 120% at 100% 100%, color-mix(in oklab, var(--accent) 18%, transparent), transparent 70%), var(--surface)`;
}
function Vn({ v: e, size: s = 64 }) {
  const n = I[e.tone];
  return /* @__PURE__ */ a.jsx("span", { className: "grid shrink-0 place-items-center shadow-[0_10px_30px_-10px_currentColor]", style: { width: s, height: s, borderRadius: Math.round(s * 0.34), background: n, color: n }, children: /* @__PURE__ */ a.jsx(x, { icon: zn(e.tone), size: Math.round(s * 0.47), className: "text-white" }) });
}
function Gn({ v: e, width: s, className: n }) {
  return /* @__PURE__ */ a.jsxs("div", { className: w("min-w-0", n), children: [
    /* @__PURE__ */ a.jsx("h2", { className: w("font-light tracking-tight", s < 500 ? "text-[22px] leading-7" : "text-[30px] leading-9"), children: e.title }),
    /* @__PURE__ */ a.jsx("p", { className: w("mt-0.5 text-muted", s < 500 ? "text-[13px]" : "text-sm"), children: e.detail })
  ] });
}
function Un({ home: e, act: s }) {
  var r;
  const n = R(e);
  return n.length > 1 || (r = n[0]) != null && r.fix ? /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap gap-2", children: [
    n.map(
      (t) => t.id === "alarm" && t.fix ? /* @__PURE__ */ a.jsxs(j, { variant: "danger", className: "h-10 gap-1.5 rounded-full", onPress: () => t.fix && s(t.fix.action), children: [
        /* @__PURE__ */ a.jsx(x, { icon: G, size: 16 }),
        "Silence siren"
      ] }, t.id) : /* @__PURE__ */ a.jsxs("span", { className: "inline-flex min-h-10 items-center gap-2 rounded-full bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] py-1 pl-3.5 pr-1.5 text-sm", children: [
        /* @__PURE__ */ a.jsx("span", { "aria-hidden": !0, className: "size-2 rounded-full", style: { background: I[t.tone] } }),
        t.text,
        t.fix ? /* @__PURE__ */ a.jsx(j, { size: "sm", variant: "primary", className: "ml-1 h-8 rounded-full px-3", onPress: () => t.fix && s(t.fix.action), children: t.fix.label }) : /* @__PURE__ */ a.jsx("span", { className: "w-1.5" })
      ] }, t.id)
    ),
    n.filter((t) => {
      var l;
      return ((l = t.fix) == null ? void 0 : l.action.type) === "device";
    }).length > 1 && ue(e) ? /* @__PURE__ */ a.jsxs(j, { variant: "secondary", className: "h-10 gap-1.5 rounded-full", onPress: () => s({ type: "lockAll" }), children: [
      /* @__PURE__ */ a.jsx(x, { icon: P, size: 16 }),
      "Lock all"
    ] }) : null
  ] }) : null;
}
function Kn({ home: e, children: s, className: n }) {
  const r = me(e);
  return /* @__PURE__ */ a.jsx("section", { "aria-label": "Security status", className: w("relative isolate overflow-hidden rounded-[28px] p-4 sm:p-6", n), style: { background: Fn(I[r.tone]) }, children: s });
}
const Xn = (e) => R(e).filter((s) => s.id !== "alarm"), qn = (e) => e.filter((s) => {
  var n;
  return ((n = s.fix) == null ? void 0 : n.action.type) === "device";
});
function ee({ home: e, act: s }) {
  const n = R(e).find((t) => t.id === "alarm" && t.fix);
  if (!(n != null && n.fix)) return null;
  const r = n.fix;
  return /* @__PURE__ */ a.jsxs(j, { variant: "danger", className: "h-11 gap-1.5 rounded-full", onPress: () => s(r.action), children: [
    /* @__PURE__ */ a.jsx(x, { icon: G, size: 16 }),
    "Silence siren"
  ] });
}
function Yn({ home: e, act: s, list: n, className: r }) {
  return qn(n).length < 2 || !ue(e) ? null : /* @__PURE__ */ a.jsxs(j, { size: "sm", variant: "primary", className: w("h-9 gap-1.5 rounded-full", r), onPress: () => s({ type: "lockAll" }), children: [
    /* @__PURE__ */ a.jsx(x, { icon: P, size: 15 }),
    "Lock all"
  ] });
}
const Zn = (e) => e.text.endsWith("unlocked") || e.text.endsWith("jammed") ? oe : e.text.endsWith(" open") ? $ : e.text.includes("offline") ? D : e.text.includes("battery") ? le : e.tone === "danger" ? z : V;
function Jn(e) {
  const s = (n) => e.filter(n).length;
  return [
    { n: s((n) => n.tone === "danger"), word: "alert", icon: z },
    { n: s((n) => n.text.endsWith("unlocked")), word: "unlocked", icon: oe },
    { n: s((n) => n.text.endsWith(" open")), word: "open", icon: $ },
    { n: s((n) => n.text.includes("offline")), word: "offline", icon: D },
    { n: s((n) => n.text.includes("battery")), word: "low battery", icon: le }
  ].filter((n) => n.n > 0);
}
function Qn({ home: e, act: s }) {
  const n = Xn(e), [r, t] = N.useState(!1);
  if (!n.length) return /* @__PURE__ */ a.jsx(ee, { home: e, act: s });
  const l = n.length === 1 ? n[0] : null;
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ a.jsx(ee, { home: e, act: s }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ a.jsxs(j, { variant: "ghost", "aria-expanded": r, onPress: () => t(!r), className: "-ml-2 h-9 min-w-0 shrink justify-start gap-2.5 overflow-hidden px-2 text-sm", children: [
        Jn(n).map((i) => /* @__PURE__ */ a.jsxs("span", { className: "inline-flex shrink-0 items-center gap-1", children: [
          /* @__PURE__ */ a.jsx(x, { icon: i.icon, size: 15, className: "text-muted" }),
          /* @__PURE__ */ a.jsx("span", { className: "font-semibold tabular-nums", children: i.n }),
          /* @__PURE__ */ a.jsx("span", { className: "text-muted", children: i.word })
        ] }, i.word)),
        /* @__PURE__ */ a.jsx(x, { icon: Pe, size: 14, className: w("shrink-0 text-muted transition-transform", r && "rotate-180") })
      ] }),
      l != null && l.fix ? /* @__PURE__ */ a.jsx(j, { size: "sm", variant: "primary", className: "ml-auto h-9 shrink-0 rounded-full", onPress: () => l.fix && s(l.fix.action), children: l.fix.label }) : /* @__PURE__ */ a.jsx(Yn, { home: e, act: s, list: n, className: "ml-auto shrink-0" })
    ] }),
    r ? /* @__PURE__ */ a.jsx("ul", { "aria-label": "Needs you", className: "flex flex-col", children: n.map((i) => /* @__PURE__ */ a.jsxs("li", { className: "flex min-h-10 items-center gap-2.5", children: [
      /* @__PURE__ */ a.jsx(x, { icon: Zn(i), size: 15, style: { color: I[i.tone] } }),
      /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate text-sm", children: i.text }),
      i.fix ? /* @__PURE__ */ a.jsx(j, { size: "sm", variant: "ghost", className: "h-8 px-2 text-sm font-semibold text-[var(--accent)]", onPress: () => i.fix && s(i.fix.action), children: i.fix.label }) : null
    ] }, i.id)) }) : null
  ] });
}
const C = 44;
function ea({ home: e, width: s, act: n, Needs: r = Qn }) {
  const t = me(e), l = s >= 900, i = s < 500, { arm: p, sheet: b } = Hn(e, n), [c, y] = N.useState(null), d = (c == null ? void 0 : c.for) === e.alarm.state ? c.mode : null, g = L.some((f) => f.id === e.alarm.state) ? e.alarm.state : null, v = N.useRef(null), o = De({
    onConfirm: () => {
      d && p(d);
    },
    travel: () => {
      var f;
      return (((f = v.current) == null ? void 0 : f.clientWidth) ?? 0) - C - 8;
    },
    dir: 1
  }), k = d === "disarmed" ? I.calm : "var(--accent)", h = d ? Wn(d).toLowerCase() : "", m = e.alarm.entityId !== null && e.alarm.modes.length > 1, u = d ?? g, _ = (f) => {
    if (!f || f === g) return y(null);
    if (wn(e, f)) return y({ for: e.alarm.state, mode: f });
    y(null), p(f);
  };
  return /* @__PURE__ */ a.jsxs(Kn, { home: e, children: [
    /* @__PURE__ */ a.jsxs("div", { className: w("grid", i ? "gap-4" : "gap-5", l && m && "grid-cols-[minmax(0,1fr)_400px] items-center gap-8"), children: [
      /* @__PURE__ */ a.jsxs("div", { className: w("flex items-center", i ? "gap-3" : "gap-4"), children: [
        /* @__PURE__ */ a.jsx(Vn, { v: t, size: i ? 44 : 52 }),
        /* @__PURE__ */ a.jsx(Gn, { v: t, width: s })
      ] }),
      m ? /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ a.jsx(
          Re,
          {
            "aria-label": "Alarm mode",
            size: "sm",
            selectionMode: "single",
            className: "w-full",
            selectedKeys: u ? /* @__PURE__ */ new Set([u]) : /* @__PURE__ */ new Set(),
            onSelectionChange: (f) => _([...f][0]),
            children: L.filter((f) => e.alarm.modes.includes(f.id)).map((f) => /* @__PURE__ */ a.jsxs(Be, { id: f.id, "aria-label": f.id === g ? `${f.label} (now)` : f.label, className: "min-w-0 flex-1 gap-1.5 px-1", children: [
              /* @__PURE__ */ a.jsx(x, { icon: J[f.id], size: 15, className: "shrink-0" }),
              /* @__PURE__ */ a.jsx("span", { className: "truncate", children: f.label })
            ] }, f.id))
          }
        ),
        d ? /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ a.jsxs("div", { ref: v, className: "relative h-[52px] min-w-0 flex-1 select-none rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", children: [
            /* @__PURE__ */ a.jsx("span", { "aria-hidden": !0, className: "absolute inset-y-0 left-0 rounded-full", style: { width: `calc(${o.progress} * (100% - ${C + 8}px) + ${C + 8}px)`, background: `color-mix(in oklab, ${k} 22%, transparent)` } }),
            /* @__PURE__ */ a.jsxs("span", { className: "pointer-events-none absolute inset-0 grid place-items-center pl-10 text-sm font-medium text-muted", style: { opacity: 1 - o.progress }, children: [
              "Slide to ",
              h
            ] }),
            /* @__PURE__ */ a.jsx(
              "span",
              {
                role: "slider",
                tabIndex: 0,
                "aria-label": `Slide to ${h}`,
                "aria-orientation": "horizontal",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": Math.round(o.progress * 100),
                ...o.moveProps,
                className: "absolute top-1 grid cursor-grab touch-none place-items-center rounded-full text-white shadow-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] active:cursor-grabbing",
                style: { width: C, height: C, left: `calc(${o.progress} * (100% - ${C + 8}px) + 4px)`, background: k },
                children: /* @__PURE__ */ a.jsx(x, { icon: o.armed ? J[d] : ce, size: 18 })
              }
            )
          ] }),
          /* @__PURE__ */ a.jsx(j, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Cancel", onPress: () => y(null), className: "size-10 shrink-0 rounded-full", children: /* @__PURE__ */ a.jsx(x, { icon: We, size: 18 }) })
        ] }) : null
      ] }) : null
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: w("empty:hidden", i ? "mt-3" : "mt-4"), children: r ? /* @__PURE__ */ a.jsx(r, { home: e, act: n, width: s }) : /* @__PURE__ */ a.jsx(Un, { home: e, act: n }) }),
    b
  ] });
}
function na({ e, size: s, onToggle: n }) {
  const r = e.isOn ? M : He, t = e.isOn ? /* @__PURE__ */ a.jsxs(j, { size: "sm", variant: "danger", className: "h-9 w-full gap-1.5 rounded-full", onPress: n, children: [
    /* @__PURE__ */ a.jsx(x, { icon: G, size: 15 }),
    "Silence"
  ] }) : /* @__PURE__ */ a.jsx(Fe, { icon: F, label: "Test", ariaLabel: `Test ${e.name}`, onConfirm: n, isDisabled: !e.available, className: "h-9 w-full rounded-full bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)]", fillClassName: "bg-[color-mix(in_oklab,var(--danger)_30%,transparent)]" });
  return /* @__PURE__ */ a.jsx(
    Ve,
    {
      size: s,
      label: e.name,
      name: e.name,
      className: w(!e.available && "pro-surface opacity-60", e.available && "shadow-[0_1px_2px_rgba(0,0,0,0.06)]"),
      style: e.available ? { background: `linear-gradient(160deg, color-mix(in srgb, ${r} ${e.isOn ? 22 : 6}%, var(--surface)), var(--surface) 70%)` } : void 0,
      state: /* @__PURE__ */ a.jsx("span", { className: w("font-semibold", s === "s" ? "text-[22px]" : "text-[24px]", e.isOn && "animate-pulse"), style: { color: e.isOn ? M : void 0 }, children: e.available ? e.isOn ? "Sounding" : "Quiet" : "Offline" }),
      detail: /* @__PURE__ */ a.jsxs("span", { className: "flex flex-wrap items-center gap-x-2", children: [
        e.isOn ? `Since ${H(e.lastChanged).toLowerCase()}` : "Tested " + H(e.lastChanged).toLowerCase(),
        /* @__PURE__ */ a.jsx(Ue, { battery: e.battery })
      ] }),
      visual: (l) => s === "xs" || s === "w" ? null : /* @__PURE__ */ a.jsx(Ge, { icon: F, hue: r, px: s === "s" ? 34 : Math.round(l * 0.45), solid: e.isOn }),
      aside: s === "xs" || s === "w" ? t : void 0,
      strip: s === "s" || s === "t" || s === "l" ? t : void 0
    }
  );
}
function aa({ d: e, size: s, act: n }) {
  return T(e) ? /* @__PURE__ */ a.jsx(na, { e, size: s, onToggle: () => n({ type: "device", id: e.entityId, action: { type: "toggle" } }) }) : /* @__PURE__ */ a.jsx(rn, { e, size: s, act: (r) => n({ type: "device", id: e.entityId, action: r }) });
}
const ne = (e) => e.kind === "opening" && e.isOn ? "w" : "s";
function ae({ home: e, limit: s = 7, bare: n, fill: r }) {
  const t = e.events.slice(0, s), l = t.length ? /* @__PURE__ */ a.jsx("ol", { className: "relative flex flex-col gap-4 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-[color-mix(in_oklab,var(--foreground)_10%,transparent)]", children: t.map((i) => {
    const p = Dn(i);
    return /* @__PURE__ */ a.jsxs("li", { className: "relative flex items-start gap-3", children: [
      /* @__PURE__ */ a.jsx("span", { className: "z-10 grid size-8 shrink-0 place-items-center rounded-full", style: { color: p, background: `color-mix(in oklab, ${p} 16%, var(--surface))` }, children: /* @__PURE__ */ a.jsx(x, { icon: $n[i.kind], size: 15 }) }),
      /* @__PURE__ */ a.jsxs("div", { className: "min-w-0 pt-1", children: [
        /* @__PURE__ */ a.jsx("p", { className: "text-sm leading-5", children: i.text }),
        /* @__PURE__ */ a.jsx("p", { className: "text-xs text-muted tabular-nums", children: pe(i.at) })
      ] })
    ] }, i.id);
  }) }) : /* @__PURE__ */ a.jsx("p", { className: "text-sm text-muted", children: "Nothing has happened yet today." });
  return n ? l : /* @__PURE__ */ a.jsxs("section", { "aria-label": "Today", className: w("pro-surface flex flex-col gap-1 rounded-[26px] p-5", r && "h-full min-h-0 pr-2"), children: [
    /* @__PURE__ */ a.jsx("h3", { className: "mb-2 text-lg font-light", children: "Today" }),
    r ? /* @__PURE__ */ a.jsx("div", { className: "-mr-1 min-h-0 flex-1 overflow-y-auto pr-3 [scrollbar-width:thin]", children: l }) : l
  ] });
}
const sa = [
  { kind: "lock", title: "Locks", icon: P },
  { kind: "opening", title: "Doors & windows", icon: $ },
  { kind: "cover", title: "Garages & gates", icon: Ke },
  { kind: "safety", title: "Smoke & water", icon: z },
  { kind: "siren", title: "Sirens", icon: F },
  { kind: "motion", title: "Motion", icon: re }
];
function K({ c: e, radius: s, className: n }) {
  return /* @__PURE__ */ a.jsx(Rn, { c: e, radius: s, className: n });
}
function ta(e) {
  return [...e.cameras].sort((s, n) => Number(n.available) - Number(s.available) || (n.lastMotion ?? 0) - (s.lastMotion ?? 0));
}
function he({ c: e, className: s }) {
  if (!e.available)
    return /* @__PURE__ */ a.jsxs("span", { className: w("inline-flex items-center gap-1.5 text-sm text-muted", s), children: [
      /* @__PURE__ */ a.jsx(x, { icon: D, size: 15 }),
      "Offline"
    ] });
  const n = e.detection ? xe[e.detection] : null;
  return /* @__PURE__ */ a.jsxs("span", { className: w("inline-flex min-w-0 items-center gap-1.5 text-sm text-muted", s), children: [
    n ? /* @__PURE__ */ a.jsx(x, { icon: n.icon, size: 15, style: { color: U(e) ? de : void 0 } }) : null,
    /* @__PURE__ */ a.jsx("span", { className: "truncate", children: Bn(e) })
  ] });
}
function ra({ onPress: e, name: s }) {
  return /* @__PURE__ */ a.jsx(j, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Full screen: ${s}`, onPress: e, className: "shrink-0", children: /* @__PURE__ */ a.jsx(x, { icon: Xe, size: 18 }) });
}
function ia({ list: e, index: s, onIndex: n, View: r = K }) {
  const t = s === null ? null : e[s], l = (i) => s !== null && n((s + i + e.length) % e.length);
  return /* @__PURE__ */ a.jsx(O.Backdrop, { isOpen: t !== null, onOpenChange: (i) => !i && n(null), children: /* @__PURE__ */ a.jsx(O.Container, { size: "full", children: /* @__PURE__ */ a.jsxs(O.Dialog, { "aria-label": t ? t.name : "Camera", className: "pro dark bg-black text-white", "data-page": "security", children: [
    /* @__PURE__ */ a.jsx(O.CloseTrigger, {}),
    t ? /* @__PURE__ */ a.jsxs(O.Body, { className: "flex h-full flex-col justify-center gap-4 p-4", children: [
      /* @__PURE__ */ a.jsx(r, { c: t, live: !0, radius: "rounded-xl", className: "max-h-[78vh]" }),
      /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ a.jsx(j, { isIconOnly: !0, variant: "ghost", "aria-label": "Previous camera", onPress: () => l(-1), children: /* @__PURE__ */ a.jsx(x, { icon: qe, size: 20 }) }),
        /* @__PURE__ */ a.jsxs("div", { className: "min-w-0 flex-1 text-center", children: [
          /* @__PURE__ */ a.jsx("p", { className: "truncate text-base font-semibold", children: t.name }),
          /* @__PURE__ */ a.jsx(he, { c: t, className: "justify-center" })
        ] }),
        /* @__PURE__ */ a.jsx(j, { isIconOnly: !0, variant: "ghost", "aria-label": "Next camera", onPress: () => l(1), children: /* @__PURE__ */ a.jsx(x, { icon: ce, size: 20 }) })
      ] })
    ] }) : null
  ] }) }) });
}
function oa({ home: e, width: s, View: n = K, onChooseCameras: r }) {
  const t = ta(e), [l, i] = N.useState(null), [p, b] = N.useState(null);
  if (t.length === 0)
    return /* @__PURE__ */ a.jsxs("section", { "aria-label": "Cameras", className: "pro-surface flex min-w-0 items-center justify-between gap-3 rounded-[26px] p-5", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ a.jsx("p", { className: "text-base font-semibold", children: "No cameras selected" }),
        /* @__PURE__ */ a.jsx("p", { className: "text-xs text-muted", children: "Choose which camera streams appear on Overview and Security." })
      ] }),
      r ? /* @__PURE__ */ a.jsxs(j, { size: "sm", variant: "tertiary", onPress: r, className: "shrink-0 gap-1.5 rounded-full px-3 text-xs", children: [
        /* @__PURE__ */ a.jsx(x, { icon: q, size: 14 }),
        "Choose cameras"
      ] }) : null
    ] });
  const c = t.find((d) => d.entityId === l) ?? t[0], y = s >= 600 ? 140 : 112;
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "Cameras", className: "flex min-w-0 flex-col gap-3", children: [
    /* @__PURE__ */ a.jsx(n, { c, live: p === null, radius: "rounded-[26px]" }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-3 px-1", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ a.jsx("p", { className: "truncate text-base font-semibold", children: c.name }),
        /* @__PURE__ */ a.jsx(he, { c })
      ] }),
      r ? /* @__PURE__ */ a.jsx(j, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": "Choose cameras", onPress: r, className: "shrink-0", children: /* @__PURE__ */ a.jsx(x, { icon: q, size: 18 }) }) : null,
      /* @__PURE__ */ a.jsx(ra, { name: c.name, onPress: () => b(t.indexOf(c)) })
    ] }),
    /* @__PURE__ */ a.jsx("div", { role: "list", "aria-label": "Choose a camera", className: "-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]", children: t.map((d) => /* @__PURE__ */ a.jsx("div", { role: "listitem", className: "shrink-0", style: { width: y }, children: /* @__PURE__ */ a.jsxs(j, { variant: "ghost", "aria-label": `Show ${d.name}`, "aria-pressed": d === c, onPress: () => i(d.entityId), className: "h-auto w-full min-w-0 flex-col items-stretch gap-1 p-0 data-[hovered=true]:bg-transparent", children: [
      /* @__PURE__ */ a.jsx("span", { className: w("block rounded-2xl ring-2 ring-offset-2 ring-offset-[var(--background)]", d === c ? "ring-[var(--accent)]" : "ring-transparent"), children: /* @__PURE__ */ a.jsx(n, { c: d, live: !1, radius: "rounded-2xl" }) }),
      /* @__PURE__ */ a.jsxs("span", { className: "flex items-center gap-1 truncate px-0.5 text-left text-xs font-medium", children: [
        U(d) ? /* @__PURE__ */ a.jsx("span", { "aria-label": "Motion now", className: "size-1.5 shrink-0 rounded-full", style: { background: de } }) : null,
        d.name
      ] })
    ] }) }, d.entityId)) }),
    /* @__PURE__ */ a.jsx(ia, { list: t, index: p, onIndex: b, View: n })
  ] });
}
function la({ width: e }) {
  const s = e < 600 ? 2 : e < 1e3 ? 4 : 6, n = e >= 900 ? 5 : 3;
  return /* @__PURE__ */ a.jsxs("div", { "aria-busy": "true", "aria-label": "Loading security", className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ a.jsx(S, { className: "h-44 rounded-[32px]" }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ a.jsx(S, { className: "aspect-video w-full rounded-[26px]" }),
      /* @__PURE__ */ a.jsx(S, { className: "h-5 w-40 rounded-lg" }),
      /* @__PURE__ */ a.jsx("div", { className: "flex gap-2", children: Array.from({ length: n }, (r, t) => /* @__PURE__ */ a.jsx(S, { className: "aspect-video flex-1 rounded-2xl" }, t)) })
    ] }),
    /* @__PURE__ */ a.jsx(S, { className: "h-10 w-full max-w-md rounded-full" }),
    /* @__PURE__ */ a.jsx("div", { className: "grid gap-3", style: { gridTemplateColumns: `repeat(${s}, minmax(0, 1fr))` }, children: Array.from({ length: s }, (r, t) => /* @__PURE__ */ a.jsx(S, { className: "h-[148px] rounded-[26px]" }, t)) })
  ] });
}
function ca({ haUrl: e }) {
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "No security devices", className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ a.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ a.jsx(x, { icon: ie, size: 30 }) }),
    /* @__PURE__ */ a.jsxs("div", { className: "max-w-sm", children: [
      /* @__PURE__ */ a.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: "No security devices yet" }),
      /* @__PURE__ */ a.jsx("p", { className: "mt-2 text-[15px] text-muted", children: "Locks, door and window sensors, cameras, sirens and alarm panels you add in Home Assistant appear here." })
    ] }),
    e ? /* @__PURE__ */ a.jsxs(j, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(e, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ a.jsx(x, { icon: cn, size: 16 }),
      "Open Home Assistant"
    ] }) : null
  ] });
}
function da({ lastSeen: e, onRetry: s, children: n }) {
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a.jsxs(A, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ a.jsx(A.Indicator, { children: /* @__PURE__ */ a.jsx(x, { icon: V, size: 18 }) }),
      /* @__PURE__ */ a.jsxs(A.Content, { children: [
        /* @__PURE__ */ a.jsx(A.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ a.jsxs(A.Description, { children: [
          "Showing the last known state from ",
          pe(e),
          ". Controls are paused until it’s back."
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs(j, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: s, children: [
        /* @__PURE__ */ a.jsx(x, { icon: dn, size: 15 }),
        "Retry"
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: n })
  ] });
}
const ye = N.createContext({}), ma = 25e3;
function ua({ c: e, live: s, radius: n, className: r }) {
  const t = N.useContext(ye)[e.entityId];
  return t ? /* @__PURE__ */ a.jsx(Je, { camera: t, live: s && e.available, refreshIntervalMs: s ? void 0 : ma, className: w("aspect-video w-full", n, r) }) : /* @__PURE__ */ a.jsx(K, { c: e, live: s, radius: n, className: r });
}
function Na() {
  const { home: e, act: s, camerasById: n, allCameras: r, isLoading: t, isEmpty: l, offline: i } = Tn(), [p, b] = N.useState(!1), c = Ye({ width: 375, height: 0 }), y = c.width, d = W((u) => u.serverUrl), g = N.useRef(Date.now());
  N.useEffect(() => {
    i || (g.current = Date.now());
  });
  const v = () => {
    const u = B.getCurrentUrl(), _ = B.getCurrentToken();
    u && _ && B.connect(u, _, !0);
  }, o = (u, _) => u ? _(y) : /* @__PURE__ */ a.jsx(on, { children: _ }), k = [
    { id: "status", title: "Status", bare: !0 },
    { id: "cameras", title: "Cameras", bare: !0 },
    ...sa.map((u) => ({ id: u.kind, title: u.title })),
    { id: "today", title: "Today", bare: !0 }
  ], h = [
    { key: "status", section: "status", name: "Status", sizes: ["l"], size: { phone: "l", wide: "l" }, full: !0, render: (u, _) => o(_, (f) => /* @__PURE__ */ a.jsx("div", { className: "h-full [&>section]:min-h-full", children: /* @__PURE__ */ a.jsx(ea, { home: e, width: f, act: s }) })) },
    ...r.length ? [{ key: "cameras", section: "cameras", name: "Cameras", sizes: ["w", "l"], size: { phone: "l", wide: "l" }, full: !0, fit: !0, render: (u, _) => o(_, (f) => /* @__PURE__ */ a.jsx(oa, { home: e, width: f, View: ua, onChooseCameras: () => b(!0) })) }] : [],
    ...e.devices.map((u) => ({
      key: u.entityId,
      section: u.kind,
      name: u.name,
      entityId: u.entityId,
      sizes: Ze,
      size: { phone: ne(u), wide: ne(u) },
      render: (_) => /* @__PURE__ */ a.jsx(aa, { d: u, size: _, act: s })
    })),
    { key: "today", section: "today", name: "Today", sizes: ["t", "l"], size: { phone: "l", wide: "l" }, render: (u, _) => _ ? /* @__PURE__ */ a.jsx(ae, { home: e, limit: 20 }) : /* @__PURE__ */ a.jsx(ae, { home: e, limit: 100, fill: !0 }) }
  ], m = /* @__PURE__ */ a.jsx(ln, { id: "security", label: "Security", sections: k, cards: h });
  return /* @__PURE__ */ a.jsx(ye.Provider, { value: n, children: /* @__PURE__ */ a.jsxs("div", { ref: c.ref, className: "min-w-0", children: [
    t ? /* @__PURE__ */ a.jsx(la, { width: y }) : l ? /* @__PURE__ */ a.jsx(ca, { haUrl: d }) : i ? /* @__PURE__ */ a.jsx(da, { lastSeen: g.current, onRetry: v, children: m }) : m,
    /* @__PURE__ */ a.jsx(sn, { isOpen: p, onOpenChange: b })
  ] }) });
}
export {
  Na as default
};
