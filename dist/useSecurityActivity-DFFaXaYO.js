import { e as Y, g as q, s as K, r as k, aM as V, bJ as Z, bK as Q, bL as X, bw as F, bM as ee, bN as te } from "./cards-C9ynHw3g.js";
const le = [
  ["circle", { cx: "8.49219", cy: "6", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "2", cy: "2", r: "2", transform: "matrix(-1 0 0 1 17.4922 4)", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "3.99219", cy: "11", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["circle", { cx: "2", cy: "2", r: "2", transform: "matrix(-1 0 0 1 21.9922 9)", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7.31094 20C6.65469 20 6.10417 19.7604 5.65938 19.2813C5.21458 18.8021 4.99219 18.2361 4.99219 17.5833C4.99219 16.8611 5.25104 16.2292 5.76875 15.6875C6.28646 15.1458 6.80052 14.6111 7.31094 14.0833C7.73385 13.6528 8.09844 13.184 8.40469 12.6771C8.71094 12.1701 9.07552 11.6944 9.49844 11.25C9.81927 10.8889 10.1911 10.5903 10.6141 10.3542C11.037 10.1181 11.4964 10 11.9922 10C12.488 10 12.9474 10.1111 13.3703 10.3333C13.7932 10.5556 14.1651 10.8472 14.4859 11.2083C14.8943 11.6528 15.2552 12.1319 15.5688 12.6458C15.8823 13.1597 16.2505 13.6389 16.6734 14.0833C17.1839 14.6111 17.6979 15.1458 18.2156 15.6875C18.7333 16.2292 18.9922 16.8611 18.9922 17.5833C18.9922 18.2361 18.7698 18.8021 18.325 19.2813C17.8802 19.7604 17.3297 20 16.6734 20C15.8859 20 15.1057 19.9375 14.3328 19.8125C13.5599 19.6875 12.7797 19.625 11.9922 19.625C11.2047 19.625 10.4245 19.6875 9.65156 19.8125C8.87865 19.9375 8.09844 20 7.31094 20Z", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], A = (e) => !e.hidden && !e.disabled_by, se = (e) => e.state === "on" || e.state === "detected" || e.state === "wet", oe = (e) => e.state === "unlocked" || e.state === "open", ne = (e) => e.state === "jammed", re = (e) => e.state === "unavailable" || e.state === "unknown", ae = (e) => {
  var y;
  const s = (y = e.attributes) == null ? void 0 : y.device_class;
  return s === "garage" || s === "gate";
}, ie = (e) => e.state === "open" || e.state === "opening";
function E(e) {
  var s;
  return e.name || ((s = e.attributes) == null ? void 0 : s.friendly_name) || e.entity_id;
}
function de() {
  var D, p;
  const { config: e } = Y(), { domainGroups: s, selectedAlarmEntityId: y, isLoading: S, serverUrl: _ } = q(
    K((c) => ({
      domainGroups: c.domainGroups,
      selectedAlarmEntityId: c.selectedAlarmEntityId,
      isLoading: c.isLoading,
      serverUrl: c.serverUrl
    }))
  );
  return k.useMemo(() => {
    var j, G, H, R;
    const c = [...s.alarm_control_panel || []].filter((t) => !t.disabled_by).sort((t, m) => Number(t.hidden) - Number(m.hidden) || E(t).localeCompare(E(m))), f = (s.lock || []).filter(A), b = (s.cover || []).filter((t) => A(t) && ae(t)), h = (s.siren || []).filter(A), { visible: L, all: v } = V((j = e.cameras) == null ? void 0 : j.sources, s.camera || [], (G = e.preferences) == null ? void 0 : G.selectedCameras), I = [...s.person || []].filter(A), { doorSensors: C, windowSensors: n, motionSensors: r, leakSensors: o, smokeSensors: l } = Z((s.binary_sensor || []).filter(A)), i = C.filter((t) => t.state === "on"), B = n.filter((t) => t.state === "on"), d = b.filter(ie), g = f.filter(oe), u = f.filter(ne), w = [...o, ...l].filter(se), W = h.filter((t) => t.state === "on"), z = r.filter((t) => t.state === "on"), O = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map();
    for (const t of s.sensor || []) {
      if (t.disabled_by || !Q(t)) continue;
      const m = Number.parseFloat(t.state);
      if (!Number.isFinite(m) || m < 0 || m > 100) continue;
      const a = Math.round(m);
      t.device_id && O.set(t.device_id, a);
      const x = t.entity_id.replace(/^sensor\./, "").replace(/_(battery_level|battery_percentage|battery|bat)$/, "");
      x && N.set(x, a);
    }
    const T = {}, P = [], U = [], J = [
      [l, "smoke"],
      [o, "leak"],
      [h, "siren"],
      [f, "lock"],
      [b, "garage"],
      [C, "door"],
      [n, "window"],
      [r, "motion"]
    ];
    for (const [t, m] of J)
      for (const a of t) {
        re(a) && U.push({ entity: a, kind: m });
        const x = a.entity_id.replace(/^[^.]+\./, ""), M = typeof ((H = a.attributes) == null ? void 0 : H.battery_level) == "number" ? Math.round(a.attributes.battery_level) : typeof ((R = a.attributes) == null ? void 0 : R.battery) == "number" ? Math.round(a.attributes.battery) : a.device_id && O.has(a.device_id) ? O.get(a.device_id) : N.get(x);
        typeof M == "number" && Number.isFinite(M) && (T[a.entity_id] = M, M < X && P.push({ entity: a, kind: m, batteryPct: M }));
      }
    return {
      isLoading: S,
      serverUrl: _,
      alarms: c,
      activeAlarm: c.find((t) => t.entity_id === y) || c[0],
      locks: f,
      garages: b,
      sirens: h,
      cameras: L,
      allCameras: v,
      people: I,
      doorSensors: C,
      windowSensors: n,
      motionSensors: r,
      leakSensors: o,
      smokeSensors: l,
      openDoors: i,
      openWindows: B,
      openGarages: d,
      unlockedLocks: g,
      jammedLocks: u,
      activeHazards: w,
      activeSirens: W,
      activeMotion: z,
      deviceBatteryByEntityId: T,
      lowBatteryDevices: P,
      offlineDevices: U,
      attentionCount: i.length + B.length + d.length + g.length + u.length + w.length + W.length,
      total: c.length + f.length + b.length + h.length + v.length + C.length + n.length + r.length + o.length + l.length
    };
  }, [s, y, S, _, (D = e.cameras) == null ? void 0 : D.sources, (p = e.preferences) == null ? void 0 : p.selectedCameras]);
}
const $ = 1440 * 60 * 1e3;
function ue(e, s, y) {
  const [S, _] = k.useState(null), [D, p] = k.useState(!0), { kinds: c, names: f, areas: b, meta: h, tracked: L } = k.useMemo(() => {
    const n = {}, r = {}, o = {}, l = {}, i = (d, g) => d.forEach((u) => {
      var w;
      n[u.entity_id] = g, r[u.entity_id] = E(u), (w = u.area) != null && w.name && (o[u.entity_id] = u.area.name), g === "motion" && (l[u.entity_id] = te(u));
    });
    i(e.locks, "lock"), i(e.garages || [], "garage"), i(e.sirens || [], "siren"), i(e.doorSensors, "door"), i(e.windowSensors, "window"), i(e.motionSensors, "motion"), i(e.leakSensors, "leak"), i(e.smokeSensors, "smoke"), s.forEach((d) => {
      var g;
      r[d.entity_id] = E(d), (g = d.area) != null && g.name && (o[d.entity_id] = d.area.name);
    });
    const B = [...Object.keys(n), ...s.map((d) => d.entity_id)];
    return { kinds: n, names: r, areas: o, meta: l, tracked: B };
  }, [e, s]), v = k.useMemo(() => {
    const n = {};
    return y.forEach((r) => {
      var l;
      const o = (l = r.attributes) == null ? void 0 : l.user_id;
      o && (n[o] = E(r).split(" ")[0]);
    }), n;
  }, [y]), I = k.useMemo(() => [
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
    if (L.length === 0) {
      _([]), p(!1);
      return;
    }
    let n = !1;
    const r = setTimeout(async () => {
      const o = /* @__PURE__ */ new Date(), l = new Date(o.getTime() - $);
      try {
        const i = F.isDemo() ? null : await F.sendRequest("logbook/get_events", {
          start_time: l.toISOString(),
          end_time: o.toISOString(),
          entity_ids: L
        });
        n || _(Array.isArray(i) ? i : null);
      } catch {
        n || _(null);
      } finally {
        n || p(!1);
      }
    }, 400);
    return () => {
      n = !0, clearTimeout(r);
    };
  }, [I]), { events: k.useMemo(() => {
    const n = Date.now() - $, r = S ?? // Fallback: the last change of every tracked entity.
    [...s, ...e.locks, ...e.doorSensors, ...e.windowSensors, ...e.motionSensors, ...e.leakSensors, ...e.smokeSensors].filter((o) => o.last_changed).map((o) => ({ entity_id: o.entity_id, state: o.state, when: o.last_changed }));
    return ee(r, c, f, v, b, h).filter((o) => o.when >= n);
  }, [S, c, f, v, b, h, s, e]), loading: D };
}
export {
  le as P,
  de as a,
  ue as u
};
