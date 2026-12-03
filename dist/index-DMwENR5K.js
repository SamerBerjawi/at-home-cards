import { o as Vt, d as H, m as tt, n as l, t as I, a as K, u as P, p as et, b as nt, c as st, e as ot, s as Bt, f as M, g as Zt, h as S, i as Ft, w as Jt, j as Mt } from "./kit-DyO1Ah-x.js";
const zt = [
  [/assistance_off/, "Assistance off"],
  [/adaptive_eco/, "Adaptive eco"],
  [/adaptive/, "Adaptive"],
  [/offroad/, "Off-road"],
  [/static/, "Static"]
], Gt = (e) => {
  var s;
  return e ? ((s = zt.find(([t]) => t.test(e))) == null ? void 0 : s[1]) ?? e.replace(/_/g, " ") : null;
}, x = (e, s) => e === null ? null : Math.round((s === "g" ? e / 1e3 : e) * 10) / 10;
function Qt(e, s) {
  var h, L, T, $, R, W, C, E, r, p, O, V, U, F, B, j, D, N;
  const t = (b, J) => Bt(s, e, b, J), n = t("sensor", "battery_state_of_charge"), o = t("sensor", "total_distance"), a = e.entries.map((b) => s.states[b.entity_id]).find((b) => (b == null ? void 0 : b.entity_id.startsWith("device_tracker.")) && b.state !== "unavailable") ?? null;
  if (!n && !o && !a)
    return e.entries.some((b) => b.translation_key === "battery_state_of_charge" || b.translation_key === "total_distance") ? Vt(e, s, { id: `cowboy:${e.id}`, kind: "bike", name: H(e, "Cowboy"), make: "Cowboy", model: ((h = e.info) == null ? void 0 : h.model) ?? null, integration: "cowboy", image: ((L = s.images) == null ? void 0 : L.bike) ?? null }) : null;
  const d = t("sensor", "remaining_range"), c = t("sensor", "total_co2_saved"), f = tt(t("sensor", "total_duration")), u = e.entries.map((b) => s.states[b.entity_id]).find((b) => b == null ? void 0 : b.entity_id.startsWith("update.")) ?? null, v = l((T = t("sensor", "last_trip_distance")) == null ? void 0 : T.state), m = I(($ = t("sensor", "last_trip_ended_at")) == null ? void 0 : $.state), y = t("sensor", "last_trip_co2_saved"), A = t("binary_sensor", "battery_inserted");
  return { vehicle: {
    id: `cowboy:${e.id}`,
    kind: "bike",
    powertrain: "ev",
    name: H(e, "Cowboy"),
    make: "Cowboy",
    model: ((R = e.info) == null ? void 0 : R.model) ?? null,
    image: ((W = s.images) == null ? void 0 : W.bike) ?? null,
    picture: ot(e, s),
    deviceId: ((C = e.info) == null ? void 0 : C.id) ?? null,
    integration: "cowboy",
    seen: I((E = t("sensor", "seen_at")) == null ? void 0 : E.state) ?? st(n, a),
    offline: !1,
    asleep: !1,
    level: l(n == null ? void 0 : n.state),
    range: l(d == null ? void 0 : d.state),
    unit: nt(d ?? o),
    odometer: l(o == null ? void 0 : o.state),
    charging: null,
    climate: null,
    security: { locked: null, alarm: null, open: [], stolen: K(t("binary_sensor", "stolen")), crashed: K(t("binary_sensor", "crashed")) },
    place: et(s, a, typeof ((r = a == null ? void 0 : a.attributes) == null ? void 0 : r.location_name) == "string" ? a.attributes.location_name : null, I((p = a == null ? void 0 : a.attributes) == null ? void 0 : p.location_received_at)),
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
        installed: (j = u.attributes) != null && j.installed_version ? String(u.attributes.installed_version) : null,
        latest: (D = u.attributes) != null && D.latest_version ? String(u.attributes.latest_version) : null,
        stage: (N = u.attributes) != null && N.in_progress ? "installing" : u.state === "on" ? "available" : "idle",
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
function te(e, s) {
  var n;
  const t = Array.isArray((n = e == null ? void 0 : e.attributes) == null ? void 0 : n.options) ? e.attributes.options.map(String) : [];
  return s ? t.find((o) => /heat/i.test(o) && /high|3/i.test(o)) ?? t.find((o) => /heat/i.test(o)) ?? t.find((o) => !/off/i.test(o)) ?? null : t.find((o) => /off/i.test(o)) ?? null;
}
function ee(e, s) {
  return e ? /in_?progress|^charging/i.test(s) ? "charging" : /complet|full/i.test(s) ? "complete" : /sched|wait|pend/i.test(s) ? "waiting" : "stopped" : "unplugged";
}
function Ut(e, s) {
  return e ? Object.entries(e.attributes ?? {}).filter(([t, n]) => {
    const o = n && typeof n == "object" ? n.doubleRange : void 0;
    return o ? Number(o.upperBound) > 0 : typeof n == "string" && !/friendly|icon|unit|attribution|device_class/i.test(t) && /open|ajar/i.test(n) && !/closed/i.test(n);
  }).map(([t]) => {
    const n = /hood|bonnet/i.test(t) ? "bonnet" : /tailgate|trunk|boot|liftgate|frunk/i.test(t) ? "boot" : s;
    return { what: n, where: n === s ? Jt(t) : "" };
  }) : [];
}
function ne(e) {
  if (!e) return [];
  const s = (t) => t && typeof t == "object" ? s(t.value) : t === !0 || typeof t == "string" && /^(on|true|active|warning)$/i.test(t.trim());
  return Object.entries(e.attributes ?? {}).filter(([t, n]) => !/friendly|icon|unit|attribution|device_class|state_class|updated|time/i.test(t) && s(n)).map(([t]) => Jt(t).replace(/ (indicator|warning|light)$/, "").replace(/^./, (n) => n.toUpperCase()));
}
function se(e) {
  if (!e) return null;
  const s = e.attributes ?? {}, t = (m) => l(s[m]), n = t("frontLeft"), o = t("frontRight"), a = t("rearLeft"), d = t("rearRight");
  if ([n, o, a, d].every((m) => m === null)) return null;
  const c = String(s.frontLeft ?? s.frontRight ?? "") + " " + P(e), f = /psi/i.test(c) ? "psi" : /kpa/i.test(c) ? "kPa" : "bar", u = l(s.frontLeft_placard_max ?? s.frontLeft_placard), v = u ? Math.round(u * 0.8 * 10) / 10 : f === "psi" ? 32 : f === "kPa" ? 220 : 2.2;
  return { unit: f, fl: n, fr: o, rl: a, rr: d, low: v };
}
function Nt(e, s) {
  var c, f, u, v;
  const t = (m) => {
    var A, g;
    const y = m ? (g = (A = s.states[m]) == null ? void 0 : A.attributes) == null ? void 0 : g.entity_picture : null;
    return typeof y == "string" && y.trim() ? y.trim() : null;
  }, n = t((c = M(e, "image", "vehicleimage")) == null ? void 0 : c.entity_id);
  if (n) return n;
  const o = Object.keys(s.states).filter((m) => /^image\.fordpass_.*vehicle_?image$/i.test(m)), a = ((v = (u = /([A-HJ-NPR-Z0-9]{17})/i.exec(((f = e.info) == null ? void 0 : f.name) ?? "")) == null ? void 0 : u[1]) == null ? void 0 : v.toLowerCase()) ?? null, d = a ? o.find((m) => m.toLowerCase().includes(a)) : void 0;
  return t(d ?? (o.length === 1 ? o[0] : void 0)) ?? ot(e, s);
}
function oe(e) {
  return /fail|error|abort|cancel/i.test(e) ? "failed" : /retriev|download/i.test(e) ? "downloading" : /queue|pending|schedul|wait|ready/i.test(e) ? "queued" : /deploy|install|activat|progress/i.test(e) ? "installing" : "idle";
}
const re = { low_lv_battery: "12 V battery low", short_safe_window: "not enough time to install" };
function ie(e) {
  var f, u;
  const s = e("sensor", "firmwareupgstatus"), t = e("sensor", "lastfirmwareupdate"), n = e("sensor", "otaschedule"), o = e("sensor", "otareadiness"), a = e("switch", "autosoftwareupdates");
  if (!s && !t && !n) return null;
  const d = String(((f = s == null ? void 0 : s.attributes) == null ? void 0 : f.rawState) ?? (s == null ? void 0 : s.state) ?? ""), c = /unsupported/i.test(d) ? "idle" : oe(d);
  return {
    installed: (u = t == null ? void 0 : t.attributes) != null && u.firmwareVersion ? String(t.attributes.firmwareVersion) : null,
    latest: null,
    stage: c,
    lastUpdate: I(t == null ? void 0 : t.state),
    nextWindow: I(n == null ? void 0 : n.state),
    blocked: c === "queued" || c === "failed" ? re[String((o == null ? void 0 : o.state) ?? "").toLowerCase()] ?? null : null,
    auto: a ? K(a) : null
  };
}
function ae(e, s) {
  var ut, dt, ft, pt, mt, gt, bt, ht, yt, _t, wt, vt, kt, St, At, $t, Ct, Ot, Kt, Et, Lt, Tt, Rt, jt, It, Wt, Dt;
  const t = (i, k) => Bt(s, e, i, k), n = (i, k) => {
    var q;
    return ((q = M(e, i, k)) == null ? void 0 : q.entity_id) ?? null;
  }, o = t("sensor", "soc"), a = t("sensor", "fuel"), d = t("sensor", "elveh"), c = t("sensor", "fuelrange"), f = t("device_tracker", "tracker"), u = t("sensor", "odometer");
  if (!o && !a && !u && !f)
    return !M(e, "sensor", "odometer") && !M(e, "sensor", "soc") && !M(e, "device_tracker", "tracker") ? null : Vt(e, s, { id: `fordpass:${e.id}`, kind: "car", name: H(e, ((ut = e.info) == null ? void 0 : ut.model) ?? "Ford"), make: "Ford", model: ((dt = e.info) == null ? void 0 : dt.model) ?? null, integration: "fordpass", image: ((ft = s.images) == null ? void 0 : ft.car) ?? null, picture: Nt(e, s) });
  const v = l(c == null ? void 0 : c.state), m = o ? v && v > 0 ? "phev" : "ev" : "ice", y = m === "ice" ? c : d, A = t("sensor", "elvehplug"), g = t("sensor", "elvehcharging"), h = t("select", "elvehtargetcharge"), L = !!A && /^(connected|plugged|true|on)/i.test(A.state) && !/dis|not|unplug/i.test(A.state), T = g ? Object.keys(g.attributes ?? {}).find((i) => /end.?time|estimat.*(end|finish)/i.test(i)) : void 0, $ = t("sensor", "energytransferlogentry"), R = $ ? Object.keys($.attributes ?? {}).find((i) => /energy.*(consumed|transferred|added)|^energy$/i.test(i)) : void 0, W = m !== "ice" && (A || g) ? {
    plugged: L,
    state: ee(L, (g == null ? void 0 : g.state) ?? ""),
    power: l((pt = t("sensor", "elvehchargingpower")) == null ? void 0 : pt.state),
    target: l(h == null ? void 0 : h.state),
    targets: Array.isArray((mt = h == null ? void 0 : h.attributes) == null ? void 0 : mt.options) ? h.attributes.options.map((i) => l(i)).filter((i) => i !== null).sort((i, k) => i - k) : [],
    readyAt: T ? I((gt = g == null ? void 0 : g.attributes) == null ? void 0 : gt[T]) : null,
    lastSessionKwh: R ? l((bt = $ == null ? void 0 : $.attributes) == null ? void 0 : bt[R]) : null
  } : null, C = t("switch", "ignition"), E = t("sensor", "remotestartstatus"), r = t("number", "rcctemperature"), p = t("select", "rcctemperature"), O = (r == null ? void 0 : r.state) ?? (p == null ? void 0 : p.state) ?? null, V = Pt.filter((i) => M(e, i.domain, i.key)).map((i) => ({ x: i, st: t(i.domain, i.key) })), U = C ? K(C) : /^active$/i.test(((ht = E == null ? void 0 : E.state) == null ? void 0 : ht.trim()) ?? ""), F = tt(t("sensor", "remotestartcountdown")), B = C || r || p ? {
    running: U,
    minutesLeft: U && F !== null && F > 0 ? F : null,
    remoteStart: !!C,
    cabin: l((yt = t("sensor", "cabintemperature")) == null ? void 0 : yt.state),
    outside: l((_t = t("sensor", "outsidetemp")) == null ? void 0 : _t.state),
    target: O === null ? null : /^hi/i.test(O) ? 30.5 : /^lo/i.test(O) ? 15.5 : l(O.replace("_", ".")),
    extras: V.map(({ x: i, st: k }) => ({ id: i.id, label: i.label, on: !!k && (i.domain === "switch" ? K(k) : xt(k)), ...k ? {} : { available: !1 } }))
  } : null, j = t("lock", "doorlock"), D = t("sensor", "alarm"), N = (D == null ? void 0 : D.state) ?? "", b = [...Ut(t("sensor", "doorstatus"), "door"), ...Ut(t("sensor", "windowposition"), "window")], J = t("sensor", "speed"), rt = Zt(J), Z = ((wt = t("sensor", "gearleverposition")) == null ? void 0 : wt.state) ?? null, it = ((vt = t("sensor", "ignitionstatus")) == null ? void 0 : vt.state) ?? "", z = n("sensor", "speed"), w = t("sensor", "lastenergyconsumed"), at = l((kt = w == null ? void 0 : w.attributes) == null ? void 0 : kt.tripDistanceTraveled), lt = I((St = w == null ? void 0 : w.attributes) == null ? void 0 : St.tripUpdateTime) ?? I(w == null ? void 0 : w.last_changed), G = t("sensor", "battery"), X = l((At = d == null ? void 0 : d.attributes) == null ? void 0 : At.maximumBatteryCapacity), Q = l(($t = t("sensor", "messages")) == null ? void 0 : $t.state) ?? 0, ct = ((Ct = t("sensor", "deepsleep")) == null ? void 0 : Ct.state) ?? "";
  return {
    vehicle: {
      id: `fordpass:${e.id}`,
      kind: "car",
      powertrain: m,
      name: H(e, ((Ot = e.info) == null ? void 0 : Ot.model) ?? "Ford"),
      make: "Ford",
      model: ((Kt = e.info) == null ? void 0 : Kt.model) ?? null,
      image: ((Et = s.images) == null ? void 0 : Et.car) ?? null,
      picture: Nt(e, s),
      deviceId: ((Lt = e.info) == null ? void 0 : Lt.id) ?? null,
      integration: "fordpass",
      seen: st(o, f, u, j),
      offline: !1,
      asleep: /deep|sleep|^on$|true/i.test(ct) && !/not|off|false|^no/i.test(ct),
      level: l((Tt = o ?? a) == null ? void 0 : Tt.state),
      range: l(y == null ? void 0 : y.state),
      unit: nt(y ?? u),
      odometer: l(u == null ? void 0 : u.state),
      charging: W,
      climate: B,
      security: {
        locked: j ? j.state === "locked" ? !0 : /unlock|open/.test(j.state) ? !1 : null : null,
        alarm: D ? /trigger|alarming|sounding/i.test(N) ? "triggered" : /^(armed|set)/i.test(N) ? "armed" : "disarmed" : null,
        open: b,
        stolen: !1,
        crashed: !1
      },
      place: et(s, f),
      motion: J || Z ? { moving: (rt ?? 0) > 3, speed: rt, on: /on|run|start/i.test(it) && !/off/i.test(it), gear: Z ? Z.charAt(0).toUpperCase() : null, speeds: z && ((Rt = s.speeds) == null ? void 0 : Rt[z]) || [] } : null,
      today: null,
      lastTrip: at !== null && lt !== null ? { title: null, distance: at, minutes: Math.round(l((jt = w == null ? void 0 : w.attributes) == null ? void 0 : jt.tripDuration) ?? 0), endedAt: lt, energyKwh: l(w == null ? void 0 : w.state), co2SavedKg: null, calories: null } : null,
      lifetime: null,
      mode: null,
      condition: {
        tyres: se(t("sensor", "tirepressure")),
        battery12v: l((It = G == null ? void 0 : G.attributes) == null ? void 0 : It.batteryVoltage),
        oil: l((Wt = t("sensor", "oil")) == null ? void 0 : Wt.state),
        batteryHealth: null,
        batteryKwh: X !== null && X >= 5 && X <= 250 ? X : null,
        batteryTemp: l((Dt = g == null ? void 0 : g.attributes) == null ? void 0 : Dt.batteryTemperature),
        warnings: [...ne(t("sensor", "indicators")), ...Q > 0 ? [Q === 1 ? "1 message from Ford" : `${Q} messages from Ford`] : []],
        software: ie(t),
        batteryInserted: null
      },
      actions: [
        ...j ? ["lock", "unlock"] : [],
        ...C ? ["climate"] : [],
        ...n("button", "evstart") || n("switch", "elvehcharge") ? ["charge-start"] : [],
        ...n("button", "evpause") || n("switch", "elvehcharge") ? ["charge-pause"] : [],
        ...h ? ["target"] : [],
        ...n("button", "hafshort") || n("button", "hafdefault") ? ["honk"] : [],
        ...n("button", "request_refresh") ? ["refresh"] : []
      ]
    },
    speedEntity: z,
    odometerEntity: (u == null ? void 0 : u.entity_id) ?? null,
    calls: (i) => {
      var k, q;
      switch (i.type) {
        case "lock":
          return S("lock", "lock", n("lock", "doorlock"), {}, { state: "locked" });
        case "unlock":
          return S("lock", "unlock", n("lock", "doorlock"), {}, { state: "unlocked" });
        case "climate":
          return S("switch", i.on ? "turn_on" : "turn_off", n("switch", "ignition"), {}, { state: i.on ? "on" : "off" });
        case "extra": {
          const _ = Pt.find((Xt) => Xt.id === i.id);
          if (!_) return [];
          if (_.domain === "switch") return S("switch", i.on ? "turn_on" : "turn_off", n("switch", _.key), {}, { state: i.on ? "on" : "off" });
          const Y = te(t("select", _.key), i.on);
          return Y ? S("select", "select_option", n("select", _.key), { option: Y }, { state: Y }) : [];
        }
        case "charge": {
          const _ = n("button", i.on ? "evstart" : "evpause");
          return _ ? S("button", "press", _) : S("switch", i.on ? "turn_on" : "turn_off", n("switch", "elvehcharge"), {}, { state: i.on ? "on" : "off" });
        }
        case "target": {
          const _ = Ft((k = h == null ? void 0 : h.attributes) == null ? void 0 : k.options, i.pct);
          return _ ? S("select", "select_option", n("select", "elvehtargetcharge"), { option: _ }, { state: _ }) : [];
        }
        case "temp": {
          if (r) return S("number", "set_value", n("number", "rcctemperature"), { value: i.value }, { state: String(i.value) });
          const _ = Ft((q = p == null ? void 0 : p.attributes) == null ? void 0 : q.options, i.value);
          return _ ? S("select", "select_option", n("select", "rcctemperature"), { option: _ }, { state: _ }) : [];
        }
        case "honk":
          return S("button", "press", n("button", "hafshort") ?? n("button", "hafdefault"));
        case "refresh":
          return S("button", "press", n("button", "request_refresh"));
      }
    }
  };
}
const le = { id: "fordpass", platform: "fordpass", build: ae }, qt = /* @__PURE__ */ new Set(["km", "mi"]);
function ce(e, s) {
  var g, h, L, T, $, R, W, C, E;
  const t = e.entries.map((r) => ({ e: r, st: s.states[r.entity_id] })).filter((r) => !!r.st && !["unavailable", "unknown"].includes(r.st.state)), n = (r) => `${r.e.translation_key ?? ""} ${r.e.entity_id}`.toLowerCase(), o = (r) => {
    var p;
    return ((p = t.find((O) => O.e.entity_id.startsWith("sensor.") && r(O))) == null ? void 0 : p.st) ?? null;
  }, a = o((r) => {
    var p;
    return ((p = r.st.attributes) == null ? void 0 : p.device_class) === "battery" && !/12v|12_v|aux|phone|key|remote/.test(n(r));
  }), d = o((r) => qt.has(P(r.st)) && /range/.test(n(r)));
  if (!a || !d) return null;
  const c = o((r) => qt.has(P(r.st)) && /odometer|mileage|total_distance/.test(n(r))), f = ((g = t.find((r) => r.e.entity_id.startsWith("lock."))) == null ? void 0 : g.st) ?? null, u = ((h = t.find((r) => r.e.entity_id.startsWith("device_tracker."))) == null ? void 0 : h.st) ?? null, v = ((L = t.find((r) => {
    var p;
    return r.e.entity_id.startsWith("binary_sensor.") && (((p = r.st.attributes) == null ? void 0 : p.device_class) === "plug" || /plug|cable/.test(n(r)));
  })) == null ? void 0 : L.st) ?? null, m = ((T = t.find((r) => {
    var p;
    return r.e.entity_id.startsWith("binary_sensor.") && (((p = r.st.attributes) == null ? void 0 : p.device_class) === "battery_charging" || /charging/.test(n(r)));
  })) == null ? void 0 : T.st) ?? null, y = (($ = e.info) == null ? void 0 : $.manufacturer) ?? null;
  return {
    vehicle: {
      id: `generic:${e.id}`,
      kind: "car",
      powertrain: "ev",
      name: H(e, [y, (R = e.info) == null ? void 0 : R.model].filter(Boolean).join(" ") || "Car"),
      make: y,
      model: ((W = e.info) == null ? void 0 : W.model) ?? null,
      image: null,
      picture: ot(e, s),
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
      place: et(s, u),
      motion: null,
      today: null,
      lastTrip: null,
      lifetime: null,
      mode: null,
      condition: { tyres: null, battery12v: null, oil: null, batteryHealth: null, batteryKwh: null, batteryTemp: null, warnings: [], software: null, batteryInserted: null },
      actions: f ? ["lock", "unlock"] : []
    },
    odometerEntity: (c == null ? void 0 : c.entity_id) ?? null,
    calls: (r) => r.type === "lock" || r.type === "unlock" ? S("lock", r.type, f == null ? void 0 : f.entity_id, {}, { state: r.type === "lock" ? "locked" : "unlocked" }) : []
  };
}
const ue = { id: "generic", platform: null, build: ce }, Ht = [le, Yt], de = ue;
function fe(e) {
  const s = [], t = /* @__PURE__ */ new Set();
  for (const o of Ht)
    for (const a of Mt(e, o.platform)) {
      const d = o.build(a, e);
      d && s.push(d), t.add(a.id);
    }
  const n = new Set(Ht.map((o) => o.platform));
  for (const o of Mt(e, null, t)) {
    if (o.entries.some((d) => n.has(d.platform ?? ""))) continue;
    const a = de.build(o, e);
    a && s.push(a);
  }
  return s.sort((o, a) => o.vehicle.kind === a.vehicle.kind ? o.vehicle.name.localeCompare(a.vehicle.name) : o.vehicle.kind === "car" ? -1 : 1);
}
function ge(e) {
  const s = fe(e);
  return { home: { now: e.now, vehicles: s.map((t) => t.vehicle) }, sources: s };
}
function be(e, s, t) {
  var n;
  return ((n = e.find((o) => o.vehicle.id === s)) == null ? void 0 : n.calls(t)) ?? [];
}
export {
  Ht as ADAPTERS,
  ge as buildMobilityHome,
  be as mobilityCalls,
  fe as vehicleSources
};
