import { ah as $, b as q, d as z, r as k, bq as Y, br as J, bs as V, bt as Z, bd as G, bu as K, bv as Q } from "./cards-Bp1C300k.js";
const ae = [
  ["circle", { cx: "8.49219", cy: "6", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "2", cy: "2", r: "2", transform: "matrix(-1 0 0 1 17.4922 4)", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "3.99219", cy: "11", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["circle", { cx: "2", cy: "2", r: "2", transform: "matrix(-1 0 0 1 21.9922 9)", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7.31094 20C6.65469 20 6.10417 19.7604 5.65938 19.2813C5.21458 18.8021 4.99219 18.2361 4.99219 17.5833C4.99219 16.8611 5.25104 16.2292 5.76875 15.6875C6.28646 15.1458 6.80052 14.6111 7.31094 14.0833C7.73385 13.6528 8.09844 13.184 8.40469 12.6771C8.71094 12.1701 9.07552 11.6944 9.49844 11.25C9.81927 10.8889 10.1911 10.5903 10.6141 10.3542C11.037 10.1181 11.4964 10 11.9922 10C12.488 10 12.9474 10.1111 13.3703 10.3333C13.7932 10.5556 14.1651 10.8472 14.4859 11.2083C14.8943 11.6528 15.2552 12.1319 15.5688 12.6458C15.8823 13.1597 16.2505 13.6389 16.6734 14.0833C17.1839 14.6111 17.6979 15.1458 18.2156 15.6875C18.7333 16.2292 18.9922 16.8611 18.9922 17.5833C18.9922 18.2361 18.7698 18.8021 18.325 19.2813C17.8802 19.7604 17.3297 20 16.6734 20C15.8859 20 15.1057 19.9375 14.3328 19.8125C13.5599 19.6875 12.7797 19.625 11.9922 19.625C11.2047 19.625 10.4245 19.6875 9.65156 19.8125C8.87865 19.9375 8.09844 20 7.31094 20Z", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], A = (e) => !e.hidden && !e.disabled_by, X = (e) => e.state === "on" || e.state === "detected" || e.state === "wet", ee = (e) => e.state === "unlocked" || e.state === "open", te = (e) => e.state === "jammed", se = (e) => e.state === "unavailable" || e.state === "unknown", oe = (e) => {
  var m;
  const s = (m = e.attributes) == null ? void 0 : m.device_class;
  return s === "garage" || s === "gate";
}, ne = (e) => e.state === "open" || e.state === "opening";
function E(e) {
  var s;
  return e.name || ((s = e.attributes) == null ? void 0 : s.friendly_name) || e.entity_id;
}
function ie() {
  var D;
  const { config: e } = $(), { domainGroups: s, selectedAlarmEntityId: m, isLoading: v, serverUrl: S } = q(
    z((c) => ({
      domainGroups: c.domainGroups,
      selectedAlarmEntityId: c.selectedAlarmEntityId,
      isLoading: c.isLoading,
      serverUrl: c.serverUrl
    }))
  );
  return k.useMemo(() => {
    var R, U, j;
    const c = [...s.alarm_control_panel || []].filter((t) => !t.disabled_by).sort((t, y) => Number(t.hidden) - Number(y.hidden) || E(t).localeCompare(E(y))), f = (s.lock || []).filter(A), b = (s.cover || []).filter((t) => A(t) && oe(t)), h = (s.siren || []).filter(A), C = Y((R = e.cameras) == null ? void 0 : R.sources, s.camera || []), B = [...s.person || []].filter(A), { doorSensors: _, windowSensors: p, motionSensors: w, leakSensors: n, smokeSensors: r } = J((s.binary_sensor || []).filter(A)), o = _.filter((t) => t.state === "on"), u = p.filter((t) => t.state === "on"), i = b.filter(ne), L = f.filter(ee), l = f.filter(te), g = [...n, ...r].filter(X), d = h.filter((t) => t.state === "on"), x = w.filter((t) => t.state === "on"), O = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map();
    for (const t of s.sensor || []) {
      if (t.disabled_by || !V(t)) continue;
      const y = Number.parseFloat(t.state);
      if (!Number.isFinite(y) || y < 0 || y > 100) continue;
      const a = Math.round(y);
      t.device_id && O.set(t.device_id, a);
      const I = t.entity_id.replace(/^sensor\./, "").replace(/_(battery_level|battery_percentage|battery|bat)$/, "");
      I && W.set(I, a);
    }
    const N = {}, T = [], P = [], F = [
      [r, "smoke"],
      [n, "leak"],
      [h, "siren"],
      [f, "lock"],
      [b, "garage"],
      [_, "door"],
      [p, "window"],
      [w, "motion"]
    ];
    for (const [t, y] of F)
      for (const a of t) {
        se(a) && P.push({ entity: a, kind: y });
        const I = a.entity_id.replace(/^[^.]+\./, ""), M = typeof ((U = a.attributes) == null ? void 0 : U.battery_level) == "number" ? Math.round(a.attributes.battery_level) : typeof ((j = a.attributes) == null ? void 0 : j.battery) == "number" ? Math.round(a.attributes.battery) : a.device_id && O.has(a.device_id) ? O.get(a.device_id) : W.get(I);
        typeof M == "number" && Number.isFinite(M) && (N[a.entity_id] = M, M < Z && T.push({ entity: a, kind: y, batteryPct: M }));
      }
    return {
      isLoading: v,
      serverUrl: S,
      alarms: c,
      activeAlarm: c.find((t) => t.entity_id === m) || c[0],
      locks: f,
      garages: b,
      sirens: h,
      cameras: C,
      people: B,
      doorSensors: _,
      windowSensors: p,
      motionSensors: w,
      leakSensors: n,
      smokeSensors: r,
      openDoors: o,
      openWindows: u,
      openGarages: i,
      unlockedLocks: L,
      jammedLocks: l,
      activeHazards: g,
      activeSirens: d,
      activeMotion: x,
      deviceBatteryByEntityId: N,
      lowBatteryDevices: T,
      offlineDevices: P,
      attentionCount: o.length + u.length + i.length + L.length + l.length + g.length + d.length,
      total: c.length + f.length + b.length + h.length + C.length + _.length + p.length + w.length + n.length + r.length
    };
  }, [s, m, v, S, (D = e.cameras) == null ? void 0 : D.sources]);
}
const H = 1440 * 60 * 1e3;
function ce(e, s, m) {
  const [v, S] = k.useState(null), [D, c] = k.useState(!0), { kinds: f, names: b, areas: h, meta: C, tracked: B } = k.useMemo(() => {
    const n = {}, r = {}, o = {}, u = {}, i = (l, g) => l.forEach((d) => {
      var x;
      n[d.entity_id] = g, r[d.entity_id] = E(d), (x = d.area) != null && x.name && (o[d.entity_id] = d.area.name), g === "motion" && (u[d.entity_id] = Q(d));
    });
    i(e.locks, "lock"), i(e.garages || [], "garage"), i(e.sirens || [], "siren"), i(e.doorSensors, "door"), i(e.windowSensors, "window"), i(e.motionSensors, "motion"), i(e.leakSensors, "leak"), i(e.smokeSensors, "smoke"), s.forEach((l) => {
      var g;
      r[l.entity_id] = E(l), (g = l.area) != null && g.name && (o[l.entity_id] = l.area.name);
    });
    const L = [...Object.keys(n), ...s.map((l) => l.entity_id)];
    return { kinds: n, names: r, areas: o, meta: u, tracked: L };
  }, [e, s]), _ = k.useMemo(() => {
    const n = {};
    return m.forEach((r) => {
      var u;
      const o = (u = r.attributes) == null ? void 0 : u.user_id;
      o && (n[o] = E(r).split(" ")[0]);
    }), n;
  }, [m]), p = k.useMemo(() => [
    ...s,
    ...e.locks,
    ...e.garages || [],
    ...e.sirens || [],
    ...e.doorSensors,
    ...e.windowSensors,
    ...e.motionSensors,
    ...e.leakSensors,
    ...e.smokeSensors
  ].map((r) => `${r.entity_id}:${r.state}`).join("|"), [e, s]);
  return k.useEffect(() => {
    if (B.length === 0) {
      S([]), c(!1);
      return;
    }
    let n = !1;
    const r = setTimeout(async () => {
      const o = /* @__PURE__ */ new Date(), u = new Date(o.getTime() - H);
      try {
        const i = G.isDemo() ? null : await G.sendRequest("logbook/get_events", {
          start_time: u.toISOString(),
          end_time: o.toISOString(),
          entity_ids: B
        });
        n || S(Array.isArray(i) ? i : null);
      } catch {
        n || S(null);
      } finally {
        n || c(!1);
      }
    }, 400);
    return () => {
      n = !0, clearTimeout(r);
    };
  }, [p]), { events: k.useMemo(() => {
    const n = Date.now() - H, r = v ?? // Fallback: the last change of every tracked entity.
    [...s, ...e.locks, ...e.doorSensors, ...e.windowSensors, ...e.motionSensors, ...e.leakSensors, ...e.smokeSensors].filter((o) => o.last_changed).map((o) => ({ entity_id: o.entity_id, state: o.state, when: o.last_changed }));
    return K(r, f, b, _, h, C).filter((o) => o.when >= n);
  }, [v, f, b, _, h, C, s, e]), loading: D };
}
export {
  ae as P,
  ie as a,
  ce as u
};
