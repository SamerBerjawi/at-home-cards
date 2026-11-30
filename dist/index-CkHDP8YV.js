import { o as Vt, d as N, m as tt, n as l, t as W, a as K, u as P, p as et, b as nt, c as st, e as ot, s as Bt, f as M, g as Zt, h as S, i as Ft, w as Jt, j as Mt } from "./kit-DyO1Ah-x.js";
const zt = [
  [/assistance_off/, "Assistance off"],
  [/adaptive_eco/, "Adaptive eco"],
  [/adaptive/, "Adaptive"],
  [/offroad/, "Off-road"],
  [/static/, "Static"]
], Gt = (e) => {
  var n;
  return e ? ((n = zt.find(([t]) => t.test(e))) == null ? void 0 : n[1]) ?? e.replace(/_/g, " ") : null;
}, x = (e, n) => e === null ? null : Math.round((n === "g" ? e / 1e3 : e) * 10) / 10;
function Qt(e, n) {
  var b, L, T, $, I, j, C, E, i, p, O, V, U, F, B, R, D, q;
  const t = (h, J) => Bt(n, e, h, J), s = t("sensor", "battery_state_of_charge"), o = t("sensor", "total_distance"), a = e.entries.map((h) => n.states[h.entity_id]).find((h) => (h == null ? void 0 : h.entity_id.startsWith("device_tracker.")) && h.state !== "unavailable") ?? null;
  if (!s && !o && !a)
    return e.entries.some((h) => h.translation_key === "battery_state_of_charge" || h.translation_key === "total_distance") ? Vt(e, n, { id: `cowboy:${e.id}`, kind: "bike", name: N(e, "Cowboy"), make: "Cowboy", model: ((b = e.info) == null ? void 0 : b.model) ?? null, integration: "cowboy", image: ((L = n.images) == null ? void 0 : L.bike) ?? null }) : null;
  const d = t("sensor", "remaining_range"), c = t("sensor", "total_co2_saved"), f = tt(t("sensor", "total_duration")), u = e.entries.map((h) => n.states[h.entity_id]).find((h) => h == null ? void 0 : h.entity_id.startsWith("update.")) ?? null, v = l((T = t("sensor", "last_trip_distance")) == null ? void 0 : T.state), m = W(($ = t("sensor", "last_trip_ended_at")) == null ? void 0 : $.state), y = t("sensor", "last_trip_co2_saved"), A = t("binary_sensor", "battery_inserted");
  return { vehicle: {
    id: `cowboy:${e.id}`,
    kind: "bike",
    powertrain: "ev",
    name: N(e, "Cowboy"),
    make: "Cowboy",
    model: ((I = e.info) == null ? void 0 : I.model) ?? null,
    image: ((j = n.images) == null ? void 0 : j.bike) ?? null,
    picture: ot(e, n),
    deviceId: ((C = e.info) == null ? void 0 : C.id) ?? null,
    integration: "cowboy",
    seen: W((E = t("sensor", "seen_at")) == null ? void 0 : E.state) ?? st(s, a),
    offline: !1,
    asleep: !1,
    level: l(s == null ? void 0 : s.state),
    range: l(d == null ? void 0 : d.state),
    unit: nt(d ?? o),
    odometer: l(o == null ? void 0 : o.state),
    charging: null,
    climate: null,
    security: { locked: null, alarm: null, open: [], stolen: K(t("binary_sensor", "stolen")), crashed: K(t("binary_sensor", "crashed")) },
    place: et(n, a, typeof ((i = a == null ? void 0 : a.attributes) == null ? void 0 : i.location_name) == "string" ? a.attributes.location_name : null, W((p = a == null ? void 0 : a.attributes) == null ? void 0 : p.location_received_at)),
    motion: null,
    today: l((O = t("sensor", "today_distance")) == null ? void 0 : O.state),
    lastTrip: v !== null && m !== null ? {
      title: ((V = t("sensor", "last_trip_title")) == null ? void 0 : V.state) ?? null,
      distance: v,
      minutes: tt(t("sensor", "last_trip_duration")) ?? 0,
      endedAt: m,
      energyKwh: null,
      co2SavedKg: x(l(y == null ? void 0 : y.state), P(y)),
      calories: l((U = t("sensor", "last_trip_calories")) == null ? void 0 : U.state)
    } : null,
    lifetime: c || f !== null ? { co2SavedKg: x(l(c == null ? void 0 : c.state), P(c)) !== null ? Math.round(x(l(c == null ? void 0 : c.state), P(c))) : null, hours: f !== null ? Math.round(f / 60) : null } : null,
    mode: Gt(((F = t("sensor", "last_ride_mode")) == null ? void 0 : F.state) ?? null),
    condition: {
      tyres: null,
      battery12v: null,
      oil: null,
      batteryHealth: l((B = t("sensor", "battery_health")) == null ? void 0 : B.state),
      batteryKwh: null,
      batteryTemp: null,
      warnings: [],
      software: u ? {
        installed: (R = u.attributes) != null && R.installed_version ? String(u.attributes.installed_version) : null,
        latest: (D = u.attributes) != null && D.latest_version ? String(u.attributes.latest_version) : null,
        stage: (q = u.attributes) != null && q.in_progress ? "installing" : u.state === "on" ? "available" : "idle",
        lastUpdate: null,
        nextWindow: null,
        blocked: null,
        auto: null
      } : null,
      batteryInserted: A ? K(A) : null
    },
    actions: []
  }, odometerEntity: (o == null ? void 0 : o.entity_id) ?? null, calls: () => [] };
}
const Yt = { id: "cowboy", platform: "cowboy", build: Qt }, Pt = [
  { id: "windscreen", label: "Windscreen", domain: "switch", key: "rccdefrostfront" },
  { id: "rear", label: "Rear window", domain: "switch", key: "rccdefrostrear" },
  { id: "wheel", label: "Steering wheel", domain: "switch", key: "rccsteeringwheel" },
  { id: "seat-driver", label: "Driver seat", domain: "select", key: "rccseatfrontleft" },
  { id: "seat-passenger", label: "Passenger seat", domain: "select", key: "rccseatfrontright" },
  { id: "seat-rear-left", label: "Rear left seat", domain: "select", key: "rccseatrearleft" },
  { id: "seat-rear-right", label: "Rear right seat", domain: "select", key: "rccseatrearright" }
], xt = (e) => !!e && !/off/i.test(e.state);
function te(e, n) {
  var s;
  const t = Array.isArray((s = e == null ? void 0 : e.attributes) == null ? void 0 : s.options) ? e.attributes.options.map(String) : [];
  return n ? t.find((o) => /heat/i.test(o) && /high|3/i.test(o)) ?? t.find((o) => /heat/i.test(o)) ?? t.find((o) => !/off/i.test(o)) ?? null : t.find((o) => /off/i.test(o)) ?? null;
}
function ee(e, n) {
  return e ? /in_?progress|^charging/i.test(n) ? "charging" : /complet|full/i.test(n) ? "complete" : /sched|wait|pend/i.test(n) ? "waiting" : "stopped" : "unplugged";
}
function Ut(e, n) {
  return e ? Object.entries(e.attributes ?? {}).filter(([t, s]) => typeof s == "string" && !/friendly|icon|unit|attribution|device_class/i.test(t) && /open|ajar/i.test(s) && !/closed/i.test(s)).map(([t]) => {
    const s = /hood|bonnet/i.test(t) ? "bonnet" : /tailgate|trunk|boot|liftgate|frunk/i.test(t) ? "boot" : n;
    return { what: s, where: s === n ? Jt(t) : "" };
  }) : [];
}
function ne(e) {
  if (!e) return [];
  const n = (t) => t && typeof t == "object" ? n(t.value) : t === !0 || typeof t == "string" && /^(on|true|active|warning)$/i.test(t.trim());
  return Object.entries(e.attributes ?? {}).filter(([t, s]) => !/friendly|icon|unit|attribution|device_class|state_class|updated|time/i.test(t) && n(s)).map(([t]) => Jt(t).replace(/ (indicator|warning|light)$/, "").replace(/^./, (s) => s.toUpperCase()));
}
function se(e) {
  if (!e) return null;
  const n = e.attributes ?? {}, t = (m) => l(n[m]), s = t("frontLeft"), o = t("frontRight"), a = t("rearLeft"), d = t("rearRight");
  if ([s, o, a, d].every((m) => m === null)) return null;
  const c = String(n.frontLeft ?? n.frontRight ?? "") + " " + P(e), f = /psi/i.test(c) ? "psi" : /kpa/i.test(c) ? "kPa" : "bar", u = l(n.frontLeft_placard_max ?? n.frontLeft_placard), v = u ? Math.round(u * 0.8 * 10) / 10 : f === "psi" ? 32 : f === "kPa" ? 220 : 2.2;
  return { unit: f, fl: s, fr: o, rl: a, rr: d, low: v };
}
function qt(e, n) {
  var c, f, u, v;
  const t = (m) => {
    var A, g;
    const y = m ? (g = (A = n.states[m]) == null ? void 0 : A.attributes) == null ? void 0 : g.entity_picture : null;
    return typeof y == "string" && y.trim() ? y.trim() : null;
  }, s = t((c = M(e, "image", "vehicleimage")) == null ? void 0 : c.entity_id);
  if (s) return s;
  const o = Object.keys(n.states).filter((m) => /^image\.fordpass_.*vehicle_?image$/i.test(m)), a = ((v = (u = /([A-HJ-NPR-Z0-9]{17})/i.exec(((f = e.info) == null ? void 0 : f.name) ?? "")) == null ? void 0 : u[1]) == null ? void 0 : v.toLowerCase()) ?? null, d = a ? o.find((m) => m.toLowerCase().includes(a)) : void 0;
  return t(d ?? (o.length === 1 ? o[0] : void 0)) ?? ot(e, n);
}
function oe(e) {
  return /fail|error|abort|cancel/i.test(e) ? "failed" : /retriev|download/i.test(e) ? "downloading" : /queue|pending|schedul|wait|ready/i.test(e) ? "queued" : /deploy|install|activat|progress/i.test(e) ? "installing" : "idle";
}
const ie = { low_lv_battery: "12 V battery low", short_safe_window: "not enough time to install" };
function re(e) {
  var f, u;
  const n = e("sensor", "firmwareupgstatus"), t = e("sensor", "lastfirmwareupdate"), s = e("sensor", "otaschedule"), o = e("sensor", "otareadiness"), a = e("switch", "autosoftwareupdates");
  if (!n && !t && !s) return null;
  const d = String(((f = n == null ? void 0 : n.attributes) == null ? void 0 : f.rawState) ?? (n == null ? void 0 : n.state) ?? ""), c = /unsupported/i.test(d) ? "idle" : oe(d);
  return {
    installed: (u = t == null ? void 0 : t.attributes) != null && u.firmwareVersion ? String(t.attributes.firmwareVersion) : null,
    latest: null,
    stage: c,
    lastUpdate: W(t == null ? void 0 : t.state),
    nextWindow: W(s == null ? void 0 : s.state),
    blocked: c === "queued" || c === "failed" ? ie[String((o == null ? void 0 : o.state) ?? "").toLowerCase()] ?? null : null,
    auto: a ? K(a) : null
  };
}
function ae(e, n) {
  var ut, dt, ft, pt, mt, gt, ht, bt, yt, _t, wt, vt, kt, St, At, $t, Ct, Ot, Kt, Et, Lt, Tt, It, Rt, Wt, jt, Dt;
  const t = (r, k) => Bt(n, e, r, k), s = (r, k) => {
    var H;
    return ((H = M(e, r, k)) == null ? void 0 : H.entity_id) ?? null;
  }, o = t("sensor", "soc"), a = t("sensor", "fuel"), d = t("sensor", "elveh"), c = t("sensor", "fuelrange"), f = t("device_tracker", "tracker"), u = t("sensor", "odometer");
  if (!o && !a && !u && !f)
    return !M(e, "sensor", "odometer") && !M(e, "sensor", "soc") && !M(e, "device_tracker", "tracker") ? null : Vt(e, n, { id: `fordpass:${e.id}`, kind: "car", name: N(e, ((ut = e.info) == null ? void 0 : ut.model) ?? "Ford"), make: "Ford", model: ((dt = e.info) == null ? void 0 : dt.model) ?? null, integration: "fordpass", image: ((ft = n.images) == null ? void 0 : ft.car) ?? null, picture: qt(e, n) });
  const v = l(c == null ? void 0 : c.state), m = o ? v && v > 0 ? "phev" : "ev" : "ice", y = m === "ice" ? c : d, A = t("sensor", "elvehplug"), g = t("sensor", "elvehcharging"), b = t("select", "elvehtargetcharge"), L = !!A && /^(connected|plugged|true|on)/i.test(A.state) && !/dis|not|unplug/i.test(A.state), T = g ? Object.keys(g.attributes ?? {}).find((r) => /end.?time|estimat.*(end|finish)/i.test(r)) : void 0, $ = t("sensor", "energytransferlogentry"), I = $ ? Object.keys($.attributes ?? {}).find((r) => /energy.*(consumed|transferred|added)|^energy$/i.test(r)) : void 0, j = m !== "ice" && (A || g) ? {
    plugged: L,
    state: ee(L, (g == null ? void 0 : g.state) ?? ""),
    power: l((pt = t("sensor", "elvehchargingpower")) == null ? void 0 : pt.state),
    target: l(b == null ? void 0 : b.state),
    targets: Array.isArray((mt = b == null ? void 0 : b.attributes) == null ? void 0 : mt.options) ? b.attributes.options.map((r) => l(r)).filter((r) => r !== null).sort((r, k) => r - k) : [],
    readyAt: T ? W((gt = g == null ? void 0 : g.attributes) == null ? void 0 : gt[T]) : null,
    lastSessionKwh: I ? l((ht = $ == null ? void 0 : $.attributes) == null ? void 0 : ht[I]) : null
  } : null, C = t("switch", "ignition"), E = t("sensor", "remotestartstatus"), i = t("number", "rcctemperature"), p = t("select", "rcctemperature"), O = (i == null ? void 0 : i.state) ?? (p == null ? void 0 : p.state) ?? null, V = Pt.filter((r) => M(e, r.domain, r.key)).map((r) => ({ x: r, st: t(r.domain, r.key) })), U = C ? K(C) : /^active$/i.test(((bt = E == null ? void 0 : E.state) == null ? void 0 : bt.trim()) ?? ""), F = tt(t("sensor", "remotestartcountdown")), B = C || i || p ? {
    running: U,
    minutesLeft: U && F !== null && F > 0 ? F : null,
    remoteStart: !!C,
    cabin: l((yt = t("sensor", "cabintemperature")) == null ? void 0 : yt.state),
    outside: l((_t = t("sensor", "outsidetemp")) == null ? void 0 : _t.state),
    target: O === null ? null : /^hi/i.test(O) ? 30.5 : /^lo/i.test(O) ? 15.5 : l(O.replace("_", ".")),
    extras: V.map(({ x: r, st: k }) => ({ id: r.id, label: r.label, on: !!k && (r.domain === "switch" ? K(k) : xt(k)), ...k ? {} : { available: !1 } }))
  } : null, R = t("lock", "doorlock"), D = t("sensor", "alarm"), q = (D == null ? void 0 : D.state) ?? "", h = [...Ut(t("sensor", "doorstatus"), "door"), ...Ut(t("sensor", "windowposition"), "window")], J = t("sensor", "speed"), it = Zt(J), Z = ((wt = t("sensor", "gearleverposition")) == null ? void 0 : wt.state) ?? null, rt = ((vt = t("sensor", "ignitionstatus")) == null ? void 0 : vt.state) ?? "", z = s("sensor", "speed"), w = t("sensor", "lastenergyconsumed"), at = l((kt = w == null ? void 0 : w.attributes) == null ? void 0 : kt.tripDistanceTraveled), lt = W((St = w == null ? void 0 : w.attributes) == null ? void 0 : St.tripUpdateTime) ?? W(w == null ? void 0 : w.last_changed), G = t("sensor", "battery"), X = l((At = d == null ? void 0 : d.attributes) == null ? void 0 : At.maximumBatteryCapacity), Q = l(($t = t("sensor", "messages")) == null ? void 0 : $t.state) ?? 0, ct = ((Ct = t("sensor", "deepsleep")) == null ? void 0 : Ct.state) ?? "";
  return {
    vehicle: {
      id: `fordpass:${e.id}`,
      kind: "car",
      powertrain: m,
      name: N(e, ((Ot = e.info) == null ? void 0 : Ot.model) ?? "Ford"),
      make: "Ford",
      model: ((Kt = e.info) == null ? void 0 : Kt.model) ?? null,
      image: ((Et = n.images) == null ? void 0 : Et.car) ?? null,
      picture: qt(e, n),
      deviceId: ((Lt = e.info) == null ? void 0 : Lt.id) ?? null,
      integration: "fordpass",
      seen: st(o, f, u, R),
      offline: !1,
      asleep: /deep|sleep|^on$|true/i.test(ct) && !/not|off|false|^no/i.test(ct),
      level: l((Tt = o ?? a) == null ? void 0 : Tt.state),
      range: l(y == null ? void 0 : y.state),
      unit: nt(y ?? u),
      odometer: l(u == null ? void 0 : u.state),
      charging: j,
      climate: B,
      security: {
        locked: R ? R.state === "locked" ? !0 : /unlock|open/.test(R.state) ? !1 : null : null,
        alarm: D ? /trigger|alarming|sounding/i.test(q) ? "triggered" : /^(armed|set)/i.test(q) ? "armed" : "disarmed" : null,
        open: h,
        stolen: !1,
        crashed: !1
      },
      place: et(n, f),
      motion: J || Z ? { moving: (it ?? 0) > 3, speed: it, on: /on|run|start/i.test(rt) && !/off/i.test(rt), gear: Z ? Z.charAt(0).toUpperCase() : null, speeds: z && ((It = n.speeds) == null ? void 0 : It[z]) || [] } : null,
      today: null,
      lastTrip: at !== null && lt !== null ? { title: null, distance: at, minutes: Math.round(l((Rt = w == null ? void 0 : w.attributes) == null ? void 0 : Rt.tripDuration) ?? 0), endedAt: lt, energyKwh: l(w == null ? void 0 : w.state), co2SavedKg: null, calories: null } : null,
      lifetime: null,
      mode: null,
      condition: {
        tyres: se(t("sensor", "tirepressure")),
        battery12v: l((Wt = G == null ? void 0 : G.attributes) == null ? void 0 : Wt.batteryVoltage),
        oil: l((jt = t("sensor", "oil")) == null ? void 0 : jt.state),
        batteryHealth: null,
        batteryKwh: X !== null && X >= 5 && X <= 250 ? X : null,
        batteryTemp: l((Dt = g == null ? void 0 : g.attributes) == null ? void 0 : Dt.batteryTemperature),
        warnings: [...ne(t("sensor", "indicators")), ...Q > 0 ? [Q === 1 ? "1 message from Ford" : `${Q} messages from Ford`] : []],
        software: re(t),
        batteryInserted: null
      },
      actions: [
        ...R ? ["lock", "unlock"] : [],
        ...C ? ["climate"] : [],
        ...s("button", "evstart") || s("switch", "elvehcharge") ? ["charge-start"] : [],
        ...s("button", "evpause") || s("switch", "elvehcharge") ? ["charge-pause"] : [],
        ...b ? ["target"] : [],
        ...s("button", "hafshort") || s("button", "hafdefault") ? ["honk"] : [],
        ...s("button", "request_refresh") ? ["refresh"] : []
      ]
    },
    speedEntity: z,
    odometerEntity: (u == null ? void 0 : u.entity_id) ?? null,
    calls: (r) => {
      var k, H;
      switch (r.type) {
        case "lock":
          return S("lock", "lock", s("lock", "doorlock"), {}, { state: "locked" });
        case "unlock":
          return S("lock", "unlock", s("lock", "doorlock"), {}, { state: "unlocked" });
        case "climate":
          return S("switch", r.on ? "turn_on" : "turn_off", s("switch", "ignition"), {}, { state: r.on ? "on" : "off" });
        case "extra": {
          const _ = Pt.find((Xt) => Xt.id === r.id);
          if (!_) return [];
          if (_.domain === "switch") return S("switch", r.on ? "turn_on" : "turn_off", s("switch", _.key), {}, { state: r.on ? "on" : "off" });
          const Y = te(t("select", _.key), r.on);
          return Y ? S("select", "select_option", s("select", _.key), { option: Y }, { state: Y }) : [];
        }
        case "charge": {
          const _ = s("button", r.on ? "evstart" : "evpause");
          return _ ? S("button", "press", _) : S("switch", r.on ? "turn_on" : "turn_off", s("switch", "elvehcharge"), {}, { state: r.on ? "on" : "off" });
        }
        case "target": {
          const _ = Ft((k = b == null ? void 0 : b.attributes) == null ? void 0 : k.options, r.pct);
          return _ ? S("select", "select_option", s("select", "elvehtargetcharge"), { option: _ }, { state: _ }) : [];
        }
        case "temp": {
          if (i) return S("number", "set_value", s("number", "rcctemperature"), { value: r.value }, { state: String(r.value) });
          const _ = Ft((H = p == null ? void 0 : p.attributes) == null ? void 0 : H.options, r.value);
          return _ ? S("select", "select_option", s("select", "rcctemperature"), { option: _ }, { state: _ }) : [];
        }
        case "honk":
          return S("button", "press", s("button", "hafshort") ?? s("button", "hafdefault"));
        case "refresh":
          return S("button", "press", s("button", "request_refresh"));
      }
    }
  };
}
const le = { id: "fordpass", platform: "fordpass", build: ae }, Ht = /* @__PURE__ */ new Set(["km", "mi"]);
function ce(e, n) {
  var g, b, L, T, $, I, j, C, E;
  const t = e.entries.map((i) => ({ e: i, st: n.states[i.entity_id] })).filter((i) => !!i.st && !["unavailable", "unknown"].includes(i.st.state)), s = (i) => `${i.e.translation_key ?? ""} ${i.e.entity_id}`.toLowerCase(), o = (i) => {
    var p;
    return ((p = t.find((O) => O.e.entity_id.startsWith("sensor.") && i(O))) == null ? void 0 : p.st) ?? null;
  }, a = o((i) => {
    var p;
    return ((p = i.st.attributes) == null ? void 0 : p.device_class) === "battery" && !/12v|12_v|aux|phone|key|remote/.test(s(i));
  }), d = o((i) => Ht.has(P(i.st)) && /range/.test(s(i)));
  if (!a || !d) return null;
  const c = o((i) => Ht.has(P(i.st)) && /odometer|mileage|total_distance/.test(s(i))), f = ((g = t.find((i) => i.e.entity_id.startsWith("lock."))) == null ? void 0 : g.st) ?? null, u = ((b = t.find((i) => i.e.entity_id.startsWith("device_tracker."))) == null ? void 0 : b.st) ?? null, v = ((L = t.find((i) => {
    var p;
    return i.e.entity_id.startsWith("binary_sensor.") && (((p = i.st.attributes) == null ? void 0 : p.device_class) === "plug" || /plug|cable/.test(s(i)));
  })) == null ? void 0 : L.st) ?? null, m = ((T = t.find((i) => {
    var p;
    return i.e.entity_id.startsWith("binary_sensor.") && (((p = i.st.attributes) == null ? void 0 : p.device_class) === "battery_charging" || /charging/.test(s(i)));
  })) == null ? void 0 : T.st) ?? null, y = (($ = e.info) == null ? void 0 : $.manufacturer) ?? null;
  return {
    vehicle: {
      id: `generic:${e.id}`,
      kind: "car",
      powertrain: "ev",
      name: N(e, [y, (I = e.info) == null ? void 0 : I.model].filter(Boolean).join(" ") || "Car"),
      make: y,
      model: ((j = e.info) == null ? void 0 : j.model) ?? null,
      image: null,
      picture: ot(e, n),
      deviceId: ((C = e.info) == null ? void 0 : C.id) ?? null,
      integration: ((E = e.entries[0]) == null ? void 0 : E.platform) ?? "generic",
      seen: st(a, d, u),
      offline: !1,
      asleep: !1,
      level: l(a.state),
      range: l(d.state),
      unit: nt(d),
      odometer: l(c == null ? void 0 : c.state),
      charging: v || m ? { plugged: K(v) || K(m), state: K(m) ? "charging" : K(v) ? "stopped" : "unplugged", power: null, target: null, targets: [], readyAt: null, lastSessionKwh: null } : null,
      climate: null,
      security: { locked: f ? f.state === "locked" : null, alarm: null, open: [], stolen: !1, crashed: !1 },
      place: et(n, u),
      motion: null,
      today: null,
      lastTrip: null,
      lifetime: null,
      mode: null,
      condition: { tyres: null, battery12v: null, oil: null, batteryHealth: null, batteryKwh: null, batteryTemp: null, warnings: [], software: null, batteryInserted: null },
      actions: f ? ["lock", "unlock"] : []
    },
    odometerEntity: (c == null ? void 0 : c.entity_id) ?? null,
    calls: (i) => i.type === "lock" || i.type === "unlock" ? S("lock", i.type, f == null ? void 0 : f.entity_id, {}, { state: i.type === "lock" ? "locked" : "unlocked" }) : []
  };
}
const ue = { id: "generic", platform: null, build: ce }, Nt = [le, Yt], de = ue;
function fe(e) {
  const n = [], t = /* @__PURE__ */ new Set();
  for (const o of Nt)
    for (const a of Mt(e, o.platform)) {
      const d = o.build(a, e);
      d && n.push(d), t.add(a.id);
    }
  const s = new Set(Nt.map((o) => o.platform));
  for (const o of Mt(e, null, t)) {
    if (o.entries.some((d) => s.has(d.platform ?? ""))) continue;
    const a = de.build(o, e);
    a && n.push(a);
  }
  return n.sort((o, a) => o.vehicle.kind === a.vehicle.kind ? o.vehicle.name.localeCompare(a.vehicle.name) : o.vehicle.kind === "car" ? -1 : 1);
}
function ge(e) {
  const n = fe(e);
  return { home: { now: e.now, vehicles: n.map((t) => t.vehicle) }, sources: n };
}
function he(e, n, t) {
  var s;
  return ((s = e.find((o) => o.vehicle.id === n)) == null ? void 0 : s.calls(t)) ?? [];
}
export {
  Nt as ADAPTERS,
  ge as buildMobilityHome,
  he as mobilityCalls,
  fe as vehicleSources
};
