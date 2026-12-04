import { d as Q, r as O, bc as V, y as rs } from "./cards-D4xllC4t.js";
import { bucketHistory as ms } from "./nas-CJXnM2sI.js";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
function k(e, r = 0) {
  if (typeof e == "number") return isNaN(e) ? r : e;
  if (typeof e == "string") {
    const g = e.replace(/[^0-9.-]/g, ""), d = parseFloat(g);
    return isNaN(d) ? r : d;
  }
  return r;
}
function J(e, r, g, d, h, u, f, y) {
  const s = [], m = e <= 1 ? 24 : e <= 6 ? 36 : e <= 24 ? 48 : 60, w = e * 3600 * 1e3 / (m - 1), i = Date.now();
  for (let o = m - 1; o >= 0; o--) {
    const n = new Date(i - o * w), p = (m - 1 - o) / m, l = Math.sin(p * Math.PI * 4), U = Math.cos(p * Math.PI * 6), c = Math.min(100, Math.max(2, Math.round((r + l * 18 + (Math.random() * 4 - 2)) * 10) / 10)), I = Math.min(100, Math.max(30, Math.round((g + l * 5 + (Math.random() * 2 - 1)) * 10) / 10)), M = Math.min(100, Math.max(10, Math.round((d + U * 6 + (Math.random() * 2 - 1)) * 10) / 10)), t = Math.min(100, Math.max(5, Math.round((h + p * 0.8) * 10) / 10)), a = Math.max(0.1, Math.round((u + l * 0.4 + (Math.random() * 0.2 - 0.1)) * 100) / 100), _ = Math.max(0.1, Math.round((f + l * 0.25 + (Math.random() * 0.1 - 0.05)) * 100) / 100), S = Math.max(0.1, Math.round((y + l * 0.15) * 100) / 100), T = Math.max(0.05, Math.round((Math.abs(l) * 4.5 + Math.random() * 1.5 + 0.2) * 100) / 100), N = Math.max(0.02, Math.round((Math.abs(U) * 2.2 + Math.random() * 0.8 + 0.1) * 100) / 100), H = Math.round(T * 1200 + Math.random() * 300), P = Math.round(N * 900 + Math.random() * 200);
    s.push({
      date: n,
      cpuUsage: c,
      cpuTemp: I,
      load1m: a,
      load5m: _,
      load15m: S,
      memoryUsage: M,
      diskUsage: t,
      networkInRate: T,
      networkOutRate: N,
      packetsInRate: H,
      packetsOutRate: P
    });
  }
  return s;
}
function as() {
  const e = Q((i) => i.rawStates), r = Q((i) => i.isLiveMode), [g, d] = O.useState("24h"), [h, u] = O.useState([]), [f, y] = O.useState(!1), s = O.useMemo(() => {
    const i = (D, b) => e[D] || (b ? e[b] : void 0), o = (D, b = "", z) => {
      const v = i(D, z);
      return v ? v.state ?? b : b;
    }, n = (D, b = "", z) => {
      var Z;
      const v = i(D, z);
      return ((Z = v == null ? void 0 : v.attributes) == null ? void 0 : Z.unit_of_measurement) || b;
    }, p = k(
      o("sensor.system_monitor_processor_use", "10.0", "sensor.processor_use")
    ), l = n("sensor.system_monitor_processor_use", "%", "sensor.processor_use"), U = k(
      o("sensor.system_monitor_processor_temperature", "74.0", "sensor.processor_temperature")
    ), c = n("sensor.system_monitor_processor_temperature", "°C", "sensor.processor_temperature"), I = k(
      o("sensor.system_monitor_load_1_min", "1.09", "sensor.system_monitor_load_1m")
    ), M = k(
      o("sensor.system_monitor_load_5_min", "1.21", "sensor.system_monitor_load_5m")
    ), t = k(
      o("sensor.system_monitor_load_15_min", "1.26", "sensor.system_monitor_load_15m")
    ), a = k(
      o("sensor.system_monitor_memory_usage", "73.4", "sensor.memory_usage")
    ), _ = k(
      o("sensor.system_monitor_memory_use", "2779.40", "sensor.memory_use")
    ), S = n("sensor.system_monitor_memory_use", "MiB", "sensor.memory_use"), T = k(
      o("sensor.system_monitor_memory_free", "1006.90", "sensor.memory_free")
    ), N = n("sensor.system_monitor_memory_free", "MiB", "sensor.memory_free"), H = Math.round((_ + T) * 10) / 10, P = S, q = k(
      o("sensor.system_monitor_disk_usage", "20.2", "sensor.system_monitor_disk_usage_")
    ), F = k(
      o("sensor.system_monitor_disk_use", "21.20", "sensor.system_monitor_disk_use_")
    ), L = n("sensor.system_monitor_disk_use", "GiB", "sensor.system_monitor_disk_use_"), E = k(
      o("sensor.system_monitor_disk_free", "83.70", "sensor.system_monitor_disk_free_")
    ), A = n("sensor.system_monitor_disk_free", "GiB", "sensor.system_monitor_disk_free_"), G = Math.round((F + E) * 10) / 10, Y = L, $ = o(
      "sensor.system_monitor_ipv4_address_end0",
      "192.168.68.71",
      "sensor.system_monitor_ipv4_address"
    ), K = k(
      o("sensor.system_monitor_network_in_end0", "13760.5", "sensor.system_monitor_network_in")
    ), W = n("sensor.system_monitor_network_in_end0", "MB/s", "sensor.system_monitor_network_in"), x = k(
      o("sensor.system_monitor_network_out_end0", "19500.8", "sensor.system_monitor_network_out")
    ), B = n("sensor.system_monitor_network_out_end0", "MB/s", "sensor.system_monitor_network_out"), X = k(
      o("sensor.system_monitor_packets_in_end0", "24800000", "sensor.system_monitor_packets_in")
    ), j = n("sensor.system_monitor_packets_in_end0", "packets/s", "sensor.system_monitor_packets_in"), ts = k(
      o("sensor.system_monitor_packets_out_end0", "28500000", "sensor.system_monitor_packets_out")
    ), os = n("sensor.system_monitor_packets_out_end0", "packets/s", "sensor.system_monitor_packets_out"), ns = o(
      "sensor.system_monitor_uptime",
      "1 week",
      "sensor.uptime"
    );
    return {
      cpuUsage: p,
      cpuUsageUnit: l,
      cpuTemp: U,
      cpuTempUnit: c,
      load1m: I,
      load5m: M,
      load15m: t,
      memoryUsagePercent: a,
      memoryUsed: _,
      memoryUsedUnit: S,
      memoryFree: T,
      memoryFreeUnit: N,
      memoryTotal: H,
      memoryTotalUnit: P,
      diskUsagePercent: q,
      diskUsed: F,
      diskUsedUnit: L,
      diskFree: E,
      diskFreeUnit: A,
      diskTotal: G,
      diskTotalUnit: Y,
      ipv4Address: $,
      networkInRate: K,
      networkInUnit: W,
      networkOutRate: x,
      networkOutUnit: B,
      packetsIn: X,
      packetsInUnit: j,
      packetsOut: ts,
      packetsOutUnit: os,
      uptime: ns
    };
  }, [e]), m = g === "1h" ? 1 : g === "6h" ? 6 : 24, w = O.useCallback(async () => {
    if (y(!0), !r) {
      const i = J(
        m,
        s.cpuUsage || 10,
        s.cpuTemp || 74,
        s.memoryUsagePercent || 73.4,
        s.diskUsagePercent || 20.2,
        s.load1m || 1.09,
        s.load5m || 1.21,
        s.load15m || 1.26
      );
      u(i), y(!1);
      return;
    }
    try {
      const i = /* @__PURE__ */ new Date(), o = new Date(i.getTime() - m * 3600 * 1e3).toISOString(), n = [
        "sensor.system_monitor_processor_use",
        "sensor.system_monitor_processor_temperature",
        "sensor.system_monitor_load_1_min",
        "sensor.system_monitor_load_1m",
        "sensor.system_monitor_load_5_min",
        "sensor.system_monitor_load_5m",
        "sensor.system_monitor_load_15_min",
        "sensor.system_monitor_load_15m",
        "sensor.system_monitor_memory_usage",
        "sensor.system_monitor_disk_usage",
        "sensor.system_monitor_disk_usage_",
        "sensor.system_monitor_network_in_end0",
        "sensor.system_monitor_network_out_end0",
        "sensor.system_monitor_packets_in_end0",
        "sensor.system_monitor_packets_out_end0"
      ], p = await V.sendRequest(
        "history/history_during_period",
        {
          start_time: o,
          entity_ids: n,
          minimal_response: !0,
          significant_changes_only: !1
        }
      ).catch(() => null);
      if (p && typeof p == "object" && Object.keys(p).length > 0) {
        const l = m === 1 ? 24 : m === 6 ? 36 : 48, U = m * 3600 * 1e3 / l, c = i.getTime() - m * 3600 * 1e3, I = [];
        for (let M = 0; M <= l; M++) {
          const t = new Date(c + M * U), a = t.getTime(), _ = (Y, $) => {
            for (const K of Y) {
              const W = p[K] || [];
              let x = NaN;
              for (const B of W)
                if (new Date(B.last_updated || B.last_changed).getTime() <= a) {
                  const j = k(B.state, NaN);
                  isNaN(j) || (x = j);
                } else
                  break;
              if (!isNaN(x)) return x;
            }
            return $;
          }, S = _(["sensor.system_monitor_processor_use"], s.cpuUsage), T = _(["sensor.system_monitor_processor_temperature"], s.cpuTemp), N = _(["sensor.system_monitor_load_1_min", "sensor.system_monitor_load_1m"], s.load1m), H = _(["sensor.system_monitor_load_5_min", "sensor.system_monitor_load_5m"], s.load5m), P = _(["sensor.system_monitor_load_15_min", "sensor.system_monitor_load_15m"], s.load15m), q = _(["sensor.system_monitor_memory_usage"], s.memoryUsagePercent), F = _(["sensor.system_monitor_disk_usage", "sensor.system_monitor_disk_usage_"], s.diskUsagePercent), L = _(["sensor.system_monitor_network_in_end0"], s.networkInRate), E = _(["sensor.system_monitor_network_out_end0"], s.networkOutRate), A = _(["sensor.system_monitor_packets_in_end0"], s.packetsIn), G = _(["sensor.system_monitor_packets_out_end0"], s.packetsOut);
          I.push({
            date: t,
            cpuUsage: S,
            cpuTemp: T,
            load1m: N,
            load5m: H,
            load15m: P,
            memoryUsage: q,
            diskUsage: F,
            networkInRate: L,
            networkOutRate: E,
            packetsInRate: A,
            packetsOutRate: G
          });
        }
        u(I);
      } else
        u(
          V.isDemo() ? J(
            m,
            s.cpuUsage || 10,
            s.cpuTemp || 74,
            s.memoryUsagePercent || 73.4,
            s.diskUsagePercent || 20.2,
            s.load1m || 1.09,
            s.load5m || 1.21,
            s.load15m || 1.26
          ) : []
        );
    } catch {
      u(
        V.isDemo() ? J(
          m,
          s.cpuUsage || 10,
          s.cpuTemp || 74,
          s.memoryUsagePercent || 73.4,
          s.diskUsagePercent || 20.2,
          s.load1m || 1.09,
          s.load5m || 1.21,
          s.load15m || 1.26
        ) : []
      );
    } finally {
      y(!1);
    }
  }, [
    m,
    r,
    s.cpuTemp,
    s.cpuUsage,
    s.diskUsagePercent,
    s.load15m,
    s.load1m,
    s.load5m,
    s.memoryUsagePercent,
    s.networkInRate,
    s.networkOutRate,
    s.packetsIn,
    s.packetsOut
  ]);
  return O.useEffect(() => {
    w();
  }, [w]), {
    metrics: s,
    historyData: h,
    timeRange: g,
    setTimeRange: d,
    isLoadingHistory: f,
    refreshHistory: w,
    isLiveMode: r
  };
}
const R = (...e) => e.flatMap((r) => [`sensor.system_monitor_${r}`, `sensor.${r}`]), es = {
  cpuUsage: R("processor_use"),
  cpuTemp: R("processor_temperature"),
  load1m: R("load_1_min", "load_1m"),
  load5m: R("load_5_min", "load_5m"),
  load15m: R("load_15_min", "load_15m"),
  memoryUsage: R("memory_usage"),
  diskUsage: R("disk_usage"),
  netIn: R("network_in_end0", "network_in"),
  netOut: R("network_out_end0", "network_out"),
  pktIn: R("packets_in_end0", "packets_in"),
  pktOut: R("packets_out_end0", "packets_out")
}, ss = { b: 1, kb: 1e3, kib: 1024, mb: 1e6, mib: 1024 ** 2, gb: 1e9, gib: 1024 ** 3, tb: 1e12, tib: 1024 ** 4 }, _s = (e) => e.includes("/");
function C(e, r, g) {
  return e.map((d, h) => {
    const u = e[h - 1];
    return !h || d == null || u == null || d < u ? null : (d - u) * g / ((r[h] - r[h - 1]) / 1e3);
  });
}
function is(e, r, g, d, h) {
  const u = ms(e, es, r, g, d, ["cpuUsage", "cpuTemp", "load1m", "load5m", "load15m", "memoryUsage", "diskUsage"]);
  if (!u.length) return { points: [], net: null };
  const f = u.map((t) => t.date.getTime()), y = (t) => u.map((a) => a.values[t]), s = h.net.toLowerCase(), m = !_s(s), w = ss[s] ?? ss.mib, i = m ? C(y("netIn"), f, w) : y("netIn"), o = m ? C(y("netOut"), f, w) : y("netOut"), n = Math.max(0, ...[...i, ...o].filter((t) => t != null)), p = m ? n >= 1e6 ? 1e6 : 1e3 : 1, l = C(y("pktIn"), f, 1), U = C(y("pktOut"), f, 1), c = (t) => t ?? NaN, I = u.map((t, a) => ({
    date: t.date,
    cpuUsage: c(t.values.cpuUsage),
    cpuTemp: c(t.values.cpuTemp),
    load1m: c(t.values.load1m),
    load5m: c(t.values.load5m),
    load15m: c(t.values.load15m),
    memoryUsage: c(t.values.memoryUsage),
    diskUsage: c(t.values.diskUsage),
    networkInRate: i[a] == null ? NaN : +(i[a] / p).toFixed(2),
    networkOutRate: o[a] == null ? NaN : +(o[a] / p).toFixed(2),
    packetsInRate: c(l[a] == null ? null : Math.round(l[a])),
    packetsOutRate: c(U[a] == null ? null : Math.round(U[a]))
  })), M = (t) => {
    var a;
    return ((a = [...I].reverse().find((_) => Number.isFinite(_[t]))) == null ? void 0 : a[t]) ?? null;
  };
  return { points: I, net: m ? { unit: p === 1e6 ? "MB/s" : "kB/s", inNow: M("networkInRate"), outNow: M("networkOutRate") } : null };
}
const cs = {
  cpu: ["sensor.system_monitor_processor_use", "sensor.processor_use"],
  temp: ["sensor.system_monitor_processor_temperature", "sensor.processor_temperature"],
  load: ["sensor.system_monitor_load_1_min", "sensor.system_monitor_load_1m"],
  memory: ["sensor.system_monitor_memory_usage", "sensor.memory_usage"],
  disk: ["sensor.system_monitor_disk_usage", "sensor.system_monitor_disk_usage_"],
  // The sizes behind the percentages; the classic hook fills missing ones with sample numbers.
  memoryUsed: ["sensor.system_monitor_memory_use", "sensor.memory_use"],
  memoryFree: ["sensor.system_monitor_memory_free", "sensor.memory_free"],
  diskUsed: ["sensor.system_monitor_disk_use", "sensor.system_monitor_disk_use_"],
  diskFree: ["sensor.system_monitor_disk_free", "sensor.system_monitor_disk_free_"],
  ip: ["sensor.system_monitor_ipv4_address_end0", "sensor.system_monitor_ipv4_address"],
  network: ["sensor.system_monitor_network_in_end0", "sensor.system_monitor_network_in"],
  packets: ["sensor.system_monitor_packets_in_end0", "sensor.system_monitor_packets_in"],
  uptime: ["sensor.system_monitor_uptime", "sensor.uptime"]
}, us = (e) => !!e && e.state !== "unavailable" && e.state !== "unknown" && e.state !== "";
function ds(e) {
  return Object.fromEntries(Object.entries(cs).map(([r, g]) => [r, g.some((d) => us(e[d]))]));
}
function ls() {
  const e = as(), { states: r, connection: g, loading: d, registry: h } = Q(
    rs((t) => ({ states: t.rawStates, connection: t.connectionStatus, loading: t.isLoading, registry: t.rawEntityRegistry }))
  ), u = O.useMemo(() => ds(r), [r]), f = Object.values(u).some(Boolean), y = g === "disconnected", s = !f && (d || !y && !(h != null && h.length)), m = e.timeRange === "1h" ? 1 : e.timeRange === "6h" ? 6 : 24, w = e.isLiveMode && f, i = e.metrics.networkInUnit, o = Object.values(es).flat().filter((t) => r[t]).join(","), [n, p] = O.useState({ points: [], net: null }), [l, U] = O.useState(!1), c = O.useCallback(async () => {
    if (!w || !o) return;
    U(!0);
    const t = Date.now(), a = t - m * 36e5, _ = await V.sendRequest("history/history_during_period", {
      start_time: new Date(a).toISOString(),
      entity_ids: o.split(","),
      minimal_response: !0,
      no_attributes: !0,
      significant_changes_only: !1
    }).catch((S) => (console.warn("[System] Host history failed", S), null));
    p(_ ? is(_, a, t, m * 12, { net: i }) : { points: [], net: null }), U(!1);
  }, [w, o, m, i]);
  O.useEffect(() => {
    c();
  }, [c]);
  const I = O.useMemo(
    () => w && n.net ? { ...e.metrics, networkInRate: n.net.inNow ?? 0, networkOutRate: n.net.outNow ?? 0, networkInUnit: n.net.unit, networkOutUnit: n.net.unit } : e.metrics,
    [w, n.net, e.metrics]
  ), M = w ? { historyData: n.points, isLoadingHistory: l, refreshHistory: c } : {};
  return { ...e, metrics: I, ...M, has: u, loading: s, notSetUp: !f && !s && !y, offline: y };
}
export {
  cs as HOST_SENSORS,
  ds as hostParts,
  ls as useSystemHost
};
