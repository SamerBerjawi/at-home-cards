import { s as b } from "./BandDial-D2sXen7P.js";
function z(n, _) {
  const e = _.find((s) => {
    var r;
    return (r = n == null ? void 0 : n[s]) == null ? void 0 : r.length;
  });
  return !n || !e ? null : b(n[e].map((s) => {
    const r = parseFloat(String(s.s ?? s.state ?? ""));
    return Number.isFinite(r) ? r : null;
  }));
}
const v = (n) => n == null || n === "" || n === "unknown" || n === "unavailable", h = (n) => {
  const _ = parseFloat(n.replace(/[^0-9.-]/g, ""));
  return Number.isFinite(_) ? _ : null;
}, k = {
  netDown: ["sensor.ugreen_nas_overall_lan_download_raw", "sensor.ugreen_nas_overall_lan_download"],
  netUp: ["sensor.ugreen_nas_overall_lan_upload_raw", "sensor.ugreen_nas_overall_lan_upload"],
  diskRead: ["sensor.ugreen_nas_overall_disk_read_rate_raw", "sensor.ugreen_nas_overall_disk_read_rate"],
  diskWrite: ["sensor.ugreen_nas_overall_disk_write_rate_raw", "sensor.ugreen_nas_overall_disk_write_rate"],
  volRead: ["sensor.ugreen_nas_overall_volume_read_rate_raw", "sensor.ugreen_nas_overall_volume_read_rate"],
  volWrite: ["sensor.ugreen_nas_overall_volume_write_rate_raw", "sensor.ugreen_nas_overall_volume_write_rate"]
}, $ = (n, _) => n != null && _ != null && n + _ > 0 ? n / (n + _) * 100 : null, x = (n) => {
  const _ = /DXP\s?(\d)/i.exec(n);
  return _ ? Number(_[1]) : null;
};
function F(n) {
  const _ = Object.keys(n);
  if (!_.some((o) => o.startsWith("sensor.ugreen_nas_"))) return null;
  const e = (...o) => {
    var l;
    for (const a of o) if (!v((l = n[a]) == null ? void 0 : l.state)) return String(n[a].state);
    return "";
  }, s = (...o) => {
    var l;
    for (const a of o) {
      const m = n[a];
      if (v(m == null ? void 0 : m.state)) continue;
      const g = (l = m.attributes) == null ? void 0 : l.unit_of_measurement;
      return typeof g == "string" && g && !String(m.state).endsWith(g) ? `${m.state} ${g}` : String(m.state);
    }
    return "";
  }, r = (...o) => {
    const l = e(...o);
    return l ? h(l) : null;
  }, u = (o) => {
    var m;
    const l = n[o];
    if (!l || v(l.state)) return null;
    const a = Array.isArray((m = l.attributes) == null ? void 0 : m.options) ? l.attributes.options.map(String) : [];
    return { entityId: o, value: String(l.state), options: a };
  }, d = (o) => _.find((l) => l.startsWith("button.") && (l.includes("ugreen") || l.includes("dxp")) && l.includes(o)), t = "sensor.ugreen_nas_pool_1", i = "sensor.ugreen_nas_pool_1_volume_1", f = r(`${t}_used_size`), c = r(`${t}_free_size`), p = [];
  for (let o = 1; o <= 8; o++) {
    const l = [`sensor.dxp_pool_1_disk_${o}`, `sensor.ugreen_nas_pool_1_disk_${o}`];
    if (!_.some((m) => l.some((g) => m.startsWith(`${g}_`)))) continue;
    const a = (m) => l.map((g) => `${g}_${m}`);
    p.push({
      bay: o,
      brand: e(...a("brand")),
      model: e(...a("model")),
      status: e(...a("status")),
      size: s(...a("size")),
      type: e(...a("type")),
      serial: e(...a("serial")),
      sleep: e(...a("sleep_state")),
      smart: e(...a("smart_last_result")),
      smartLast: e(...a("smart_last_date")),
      smartNext: e(...a("smart_next_date")),
      hours: s(...a("power_on_hours")),
      temperature: r(...a("temperature")),
      utilization: r(...a("utilization")),
      read: s(...a("read_rate")),
      write: s(...a("write_rate")),
      usedFor: e(...a("used_for")),
      slot: e(...a("slot")),
      iface: e(...a("interface_type")),
      powerOnCount: s(...a("power_on_count")).replace(/\s*times$/i, ""),
      readIops: s(...a("read_iops")),
      writeIops: s(...a("write_iops"))
    });
  }
  return {
    name: e("sensor.ugreen_nas_nas_name"),
    model: e("sensor.ugreen_nas_nas_model", "sensor.ugreen_nas_model"),
    os: e("sensor.ugreen_nas_nas_ugos_version", "sensor.ugreen_nas_ugos_version"),
    serial: e("sensor.ugreen_nas_nas_serial"),
    owner: e("sensor.ugreen_nas_nas_owner"),
    type: e("sensor.ugreen_nas_nas_type"),
    bays: x(e("sensor.ugreen_nas_nas_model", "sensor.ugreen_nas_model")),
    status: e("sensor.ugreen_nas_server_status", "sensor.ugreen_nas_system_status_code"),
    message: e("sensor.ugreen_nas_system_message"),
    tempMessage: e("sensor.ugreen_nas_temperature_message"),
    runtime: s("sensor.ugreen_nas_total_runtime", "sensor.ugreen_nas_uptime"),
    lastBoot: e("sensor.ugreen_nas_last_boot"),
    cpu: r("sensor.ugreen_nas_cpu_usage"),
    temp: r("sensor.ugreen_nas_cpu_temperature"),
    ram: r("sensor.ugreen_nas_ram_usage", "sensor.ugreen_nas_memory_usage"),
    cpuModel: e("sensor.ugreen_nas_cpu_model"),
    cores: e("sensor.ugreen_nas_cpu_cores"),
    threads: e("sensor.ugreen_nas_cpu_threads"),
    speed: s("sensor.ugreen_nas_cpu_speed"),
    // The state can already carry its unit ("16.0 GB DDR5" + unit GB): drop the repeated one.
    ramTotal: s("sensor.ugreen_nas_ram_total_size", "sensor.ugreen_nas_memory_total").replace(/(\bGB\b.*)\s+GB$/i, "$1"),
    ramUsed: s("sensor.ugreen_nas_ram_usage_used_gb", "sensor.ugreen_nas_memory_used"),
    ramFree: s("sensor.ugreen_nas_ram_usage_free_ram"),
    ramCache: s("sensor.ugreen_nas_ram_usage_cache"),
    ramUsable: s("sensor.ugreen_nas_ram_usage_usable_ram"),
    net: { down: s("sensor.ugreen_nas_overall_lan_download"), up: s("sensor.ugreen_nas_overall_lan_upload") },
    disk: { read: s("sensor.ugreen_nas_overall_disk_read_rate"), write: s("sensor.ugreen_nas_overall_disk_write_rate") },
    volumeRate: { read: s("sensor.ugreen_nas_overall_volume_read_rate"), write: s("sensor.ugreen_nas_overall_volume_write_rate") },
    fans: { overall: e("sensor.ugreen_nas_fan_status_overall", "sensor.ugreen_nas_fan_speed"), cpu: s("sensor.ugreen_nas_cpu_fan"), device: s("sensor.ugreen_nas_device_fan") },
    fanMode: u("select.dxp_ugreen_nas_fan_mode") ?? u("select.ugreen_nas_fan_mode"),
    powerMode: u("select.dxp_ugreen_nas_power_mode") ?? u("select.ugreen_nas_power_mode"),
    pool: _.some((o) => o.startsWith(`${t}_`) && !o.startsWith(`${t}_disk_`) && !o.startsWith(`${t}_volume_`)) ? {
      name: e(`${t}_name`, `${t}_label`),
      label: e(`${t}_label`),
      available: s(`${t}_available_size`).replace(/\s*available$/i, ""),
      level: e(`${t}_level`),
      status: e(`${t}_status`),
      disks: e(`${t}_disk_count`),
      used: s(`${t}_used_size`),
      free: s(`${t}_free_size`),
      total: s(`${t}_total_size`),
      usedPct: $(f, c)
    } : null,
    volume: _.some((o) => o.startsWith(`${i}_`)) ? {
      name: e(`${i}_name`, `${i}_label`),
      label: e(`${i}_label`),
      hasCache: e(`${i}_has_cache`),
      poolName: e(`${i}_pool_name`),
      filesystem: e(`${i}_filesystem`),
      health: e(`${i}_health`),
      status: e(`${i}_status`),
      used: s(`${i}_used_size`),
      available: s(`${i}_available_size`).replace(/\s*available$/i, ""),
      total: s(`${i}_total_size`),
      usedPct: $(r(`${i}_used_size`), r(`${i}_available_size`)),
      utilization: r("sensor.dxp_pool_1_volume_1_utilization"),
      readIops: s("sensor.dxp_pool_1_volume_1_read_iops"),
      writeIops: s("sensor.dxp_pool_1_volume_1_write_iops")
    } : null,
    disks: p,
    buttons: { reboot: d("reboot"), shutdown: d("shutdown"), wake: d("wake"), adopt: d("adopt") }
  };
}
function I(n, _, e) {
  let s = null, r = _, u = 0, d = 0;
  for (const t of n) {
    if (t.t <= _) {
      t.v != null && (s = t.v);
      continue;
    }
    if (t.t > e) break;
    s != null && (u += s * (t.t - r), d += t.t - r), s = t.v, r = t.t;
  }
  return s != null && (u += s * (e - r), d += e - r), d ? u / d : s;
}
function y(n, _, e, s, r, u = []) {
  const d = Object.keys(_), t = Object.fromEntries(
    d.map((i) => {
      const f = _[i].find((p) => {
        var o;
        return (o = n[p]) == null ? void 0 : o.length;
      }), c = (f ? n[f] : []).map((p) => ({ t: p.lu != null ? p.lu * 1e3 : new Date(p.last_updated ?? p.last_changed ?? 0).getTime(), v: h(String(p.s ?? p.state ?? "")) }));
      return [i, c];
    })
  );
  return d.some((i) => t[i].length) ? Array.from({ length: r + 1 }, (i, f) => {
    const c = e + (s - e) * f / r, p = {};
    for (const o of d) {
      if (f && u.includes(o)) {
        p[o] = I(t[o], c - (s - e) / r, c);
        continue;
      }
      let l = null;
      for (const a of t[o]) {
        if (a.t > c) break;
        a.v != null && (l = a.v);
      }
      p[o] = l;
    }
    return { date: new Date(c), values: p };
  }) : [];
}
function W(n) {
  const _ = {
    rIops: ["sensor.dxp_pool_1_volume_1_read_iops", "sensor.ugreen_nas_pool_1_volume_1_read_iops"],
    wIops: ["sensor.dxp_pool_1_volume_1_write_iops", "sensor.ugreen_nas_pool_1_volume_1_write_iops"]
  };
  for (const e of n)
    for (const [s, r] of [["r", "read_rate"], ["w", "write_rate"]])
      _[`${s}${e}`] = ["dxp", "ugreen_nas"].flatMap((u) => [`sensor.${u}_pool_1_disk_${e}_${r}_raw`, `sensor.${u}_pool_1_disk_${e}_${r}`]);
  return _;
}
const w = (n, _) => [`sensor.dxp_pool_1_disk_${n}_${_}`, `sensor.ugreen_nas_pool_1_disk_${n}_${_}`];
function N(n) {
  const _ = {
    cpu: ["sensor.ugreen_nas_cpu_usage"],
    temp: ["sensor.ugreen_nas_cpu_temperature"],
    ram: ["sensor.ugreen_nas_ram_usage", "sensor.ugreen_nas_memory_usage"],
    volBusy: ["sensor.dxp_pool_1_volume_1_utilization"],
    poolUsed: ["sensor.ugreen_nas_pool_1_used_size"],
    poolFree: ["sensor.ugreen_nas_pool_1_free_size"],
    volUsed: ["sensor.ugreen_nas_pool_1_volume_1_used_size"],
    volFree: ["sensor.ugreen_nas_pool_1_volume_1_available_size"]
  };
  for (const e of n)
    _[`t${e}`] = w(e, "temperature"), _[`u${e}`] = w(e, "utilization");
  return _;
}
function O(n, _, e, s) {
  const r = {};
  for (const u of Object.keys(_)) /^(pool|vol)(Used|Free)$/.test(u) || (r[u] = z(n, _[u]));
  for (const u of ["pool", "vol"]) {
    const d = y(n, { u: _[`${u}Used`], f: _[`${u}Free`] }, e, s, 48);
    r[`${u}Pct`] = b(d.map((t) => $(t.values.u, t.values.f)));
  }
  return r;
}
const U = (n, _, e, s) => y(n, k, _, e, s);
export {
  k as NAS_RATE_IDS,
  x as baysOf,
  y as bucketHistory,
  N as nasGaugeIds,
  O as nasGaugeSpans,
  U as nasHistoryPoints,
  W as nasStorageIds,
  F as readNas
};
