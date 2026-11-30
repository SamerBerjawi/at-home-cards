const W = (t) => t == null || t === "" || t === "unknown" || t === "unavailable", y = (t) => {
  const s = typeof t == "number" ? t : parseFloat(String(t ?? ""));
  return Number.isFinite(s) ? s : null;
}, u = (t) => t == null ? "" : String(t), G = (t) => t.toLowerCase().replace(/[^0-9a-f]/g, ""), nn = /(tp_?link|archer|deco)/;
function tn(t) {
  const s = u(t.connection).toLowerCase();
  return s === "host" ? "main" : s === "guest" || s === "iot" || s === "wired" ? s : "unknown";
}
function en(t) {
  const s = u(t.band).toUpperCase().replace(/HZ$/, "").replace("2.4G", "2G");
  return { "2G": "2.4 GHz", "5G": "5 GHz", "6G": "6 GHz", MLO: "MLO" }[s] ?? null;
}
function rn(t, s = [], e = []) {
  var L, R, q, z, N, P;
  const p = Object.keys(t), f = p.find((n) => /^sensor\..+_(cpu_used|total_clients)$/.test(n) && nn.test(n));
  if (!f) return null;
  const i = f.replace(/^sensor\./, "").replace(/_(cpu_used|total_clients)$/, ""), r = (n) => {
    var o;
    return W((o = t[n]) == null ? void 0 : o.state) ? "" : String(t[n].state);
  }, a = (n) => r(`sensor.${i}_${n}`), l = (n) => y(a(n)), m = (n) => `switch.${i}_${n}`, g = (n, o, d) => t[d] ? { key: n, label: o, entityId: d, on: t[d].state === "on" } : null, b = new Map(s.map((n) => [n.entity_id, n])), $ = ((L = b.get(f)) == null ? void 0 : L.device_id) ?? "", c = e.find((n) => n.id === $), M = a("lan_ipv4_address"), k = u(c == null ? void 0 : c.configuration_url), v = /^https?:\/\//.test(k) ? k : M ? `http://${M}` : "", H = [];
  for (const [n, o] of [["Main", "wifi"], ["Guest", "guest_wifi"], ["IoT", "iot_wifi"], ["MLO", "wifi_mlo"]])
    for (const [d, h] of [["2.4 GHz", "2_4g"], ["5 GHz", "5g"], ["6 GHz", "6g"]]) {
      const I = g(`${o}_${h}`, `${n} ${d}`, m(`${o}_${h}`));
      I && H.push({ ...I, group: n, band: d });
    }
  const S = t[m("access_control")], j = S ? {
    key: "access_control",
    label: "Access Control",
    entityId: m("access_control"),
    on: S.state === "on",
    mode: u((R = S.attributes) == null ? void 0 : R.mode),
    blockedList: (Array.isArray((q = S.attributes) == null ? void 0 : q.blocked_devices) ? S.attributes.blocked_devices : []).map((n) => ({ name: u(n.name), mac: u(n.mac) }))
  } : null, Q = new Set(j == null ? void 0 : j.blockedList.map((n) => G(n.mac))), O = t[`sensor.${i}_dhcp_reservations`], x = O ? (Array.isArray((z = O.attributes) == null ? void 0 : z.reservations) ? O.attributes.reservations : []).map((n) => ({ mac: u(n.mac), ip: u(n.ip), name: u(n.hostname), enabled: n.enabled !== !1 })) : null, Z = new Map(x == null ? void 0 : x.map((n) => [G(n.mac), n.ip])), J = new Set(p.filter((n) => /^sensor\.(system_monitor_)?ipv4_address_/.test(n)).map(r).filter(Boolean)), V = s.some((n) => n.platform === "tplink_router"), X = (n) => {
    var d, h;
    const o = ((d = t[n]) == null ? void 0 : d.attributes) ?? {};
    return !n.startsWith("device_tracker.") || o.source_type !== "router" ? !1 : V ? ((h = b.get(n)) == null ? void 0 : h.platform) === "tplink_router" : "connection" in o || "packets_sent" in o || "is_main_router" in o;
  }, F = p.filter(X), T = F.filter((n) => {
    var o;
    return "is_main_router" in (((o = t[n]) == null ? void 0 : o.attributes) ?? {});
  }).map((n) => {
    const o = t[n].attributes ?? {};
    return {
      entityId: n,
      name: u(o.friendly_name) || n.slice(15),
      model: u(o.device_model),
      mac: u(o.mac),
      ip: u(o.ip),
      main: o.is_main_router === !0,
      role: u(o.role),
      connected: t[n].state === "home",
      parentMac: u(o.parent_mac),
      clients: y(o.client_num),
      bars: y(o.signal_level),
      connection: u(o.connection_type)
    };
  }).sort((n, o) => Number(o.main) - Number(n.main) || n.name.localeCompare(o.name)), Y = new Set(T.map((n) => n.entityId)), A = F.filter((n) => !Y.has(n)).map((n) => {
    var E;
    const o = t[n], d = o.attributes ?? {}, h = u(d.mac), I = u(d.ip), D = (E = b.get(n)) == null ? void 0 : E.created_at;
    return {
      entityId: n,
      name: u(d.friendly_name) || u(d.host_name) || n.slice(15).replace(/_/g, " "),
      ip: I,
      mac: h,
      net: tn(d),
      band: en(d),
      signal: y(d.signal),
      down: y(d.down_speed),
      up: y(d.up_speed),
      txRate: y(d.tx_rate),
      rxRate: y(d.rx_rate),
      onlineFor: y(d.online_time),
      traffic: y(d.traffic_usage),
      ap: u(d.ap_name),
      online: o.state === "home",
      since: o.last_changed ?? "",
      firstSeen: typeof D == "number" ? D * 1e3 : null,
      blocked: !!h && Q.has(G(h)),
      reservedIp: Z.get(G(h)) ?? "",
      isHost: !!I && J.has(I)
    };
  }).sort((n, o) => n.name.localeCompare(o.name)), U = A.filter((n) => n.online && (n.down != null || n.up != null)), C = (P = (N = t[f]) == null ? void 0 : N.attributes) == null ? void 0 : P.friendly_name;
  return {
    name: (c == null ? void 0 : c.name_by_user) || (c == null ? void 0 : c.name) || (typeof C == "string" ? C.replace(/\s*(CPU used|Total clients)$/i, "") : i.replace(/_/g, " ")),
    model: u(c == null ? void 0 : c.model),
    firmware: u(c == null ? void 0 : c.sw_version),
    adminUrl: v,
    deviceId: $,
    internet: a("internet_status"),
    wanIp: a("wan_ipv4_address"),
    wanIpv6: a("wan_ipv6_address"),
    lanIp: M,
    publicIp: r("sensor.public_ip") || r("sensor.external_ip") || r("sensor.myip") || r("sensor.my_ip") || r("sensor.current_public_ip"),
    connectionType: a("connection_type"),
    wanUptime: l("wan_uptime"),
    cpu: l("cpu_used"),
    memory: l("memory_used"),
    counts: { total: l("total_clients"), wifi: l("total_main_wifi_clients"), wired: l("total_wired_clients"), iot: l("total_iot_clients"), guest: l("total_guest_wifi_clients") },
    radios: H,
    dataFetching: g("fetching", "Router data fetching", m("router_data_fetching")),
    access: j,
    reservations: x,
    reboot: p.find((n) => n === `button.${i}_reboot`),
    clients: A,
    mesh: T,
    traffic: U.length ? { down: U.reduce((n, o) => n + (o.down ?? 0), 0), up: U.reduce((n, o) => n + (o.up ?? 0), 0) } : null
  };
}
function an(t, s, e) {
  const p = {};
  for (const [f, i] of Object.entries(t)) {
    const r = [];
    for (const a of i) {
      if (W(a.s)) continue;
      const l = Math.max(s, (a.lu ?? s / 1e3) * 1e3), m = a.s === "home", g = r[r.length - 1];
      g && g.on === m || (g && (g.to = l), r.push({ from: l, to: e, on: m }));
    }
    p[f] = r;
  }
  return p;
}
function ln(t, s, e) {
  const p = new Map(s.map((i) => [i.entityId, i])), f = [];
  for (const [i, r] of Object.entries(t)) {
    const a = p.get(i);
    a && r.forEach((l, m) => {
      (m || l.from > e) && f.push({ t: l.from, kind: l.on ? "online" : "offline", entityId: i, name: a.name });
    });
  }
  for (const i of s) i.firstSeen != null && i.firstSeen >= e && f.push({ t: i.firstSeen, kind: "joined", entityId: i.entityId, name: i.name });
  return f.sort((i, r) => r.t - i.t);
}
const B = (t) => typeof t == "string" ? t : "", on = (t) => t == null || t === "" || t === "unknown" || t === "unavailable", sn = (t) => {
  const s = parseFloat(t.replace(/[^0-9.-]/g, ""));
  return Number.isFinite(s) ? s : null;
};
function K(t) {
  const s = (r) => r.find((a) => {
    var l;
    return !on((l = t[a]) == null ? void 0 : l.state);
  }), e = (...r) => {
    const a = s(r);
    return a ? String(t[a].state) : "";
  };
  return { first: s, raw: e, n: (...r) => {
    const a = e(...r);
    return a ? sn(a) : null;
  }, unit: (...r) => {
    var m;
    const a = s(r), l = a ? (m = t[a].attributes) == null ? void 0 : m.unit_of_measurement : void 0;
    return typeof l == "string" ? l : "";
  }, on: (r) => {
    var a;
    return ((a = t[r]) == null ? void 0 : a.state) === "on";
  } };
}
const w = (t) => [`sensor.adguard_home_${t}`, `sensor.adguard_${t}`];
function cn(t) {
  var l, m, g, b, $;
  const s = Object.keys(t);
  if (!s.some((c) => /^(sensor|switch)\.adguard_/.test(c))) return null;
  const e = K(t), p = (c, M) => {
    const k = [`switch.adguard_home_${c}`, `switch.adguard_${c}`].find((v) => t[v]);
    return k ? { key: c, label: M, entityId: k, on: e.on(k) } : null;
  }, f = [p("filtering", "Filtering"), p("safe_browsing", "Safe browsing"), p("parental_control", "Parental control"), p("safe_search", "Safe search"), p("query_log", "Query log")].filter((c) => !!c), i = s.find((c) => /^update\.adguard/.test(c)), r = e.n(...w("dns_queries")), a = e.n(...w("dns_queries_blocked"));
  return {
    protection: p("protection", "Protection"),
    policies: f,
    total: r,
    blocked: a,
    ratio: e.n(...w("dns_queries_blocked_ratio")) ?? (r && a != null ? a / r * 100 : null),
    safeBrowsing: e.n(...w("safe_browsing_blocked")),
    parental: e.n(...w("parental_control_blocked")),
    safeSearches: e.n(...w("safe_searches_enforced")),
    rules: e.n(...w("rules_count")),
    speed: e.n(...w("average_processing_speed")),
    speedUnit: e.unit(...w("average_processing_speed")) || "ms",
    version: B((m = (l = t[i ?? ""]) == null ? void 0 : l.attributes) == null ? void 0 : m.installed_version),
    latest: ((g = t[i ?? ""]) == null ? void 0 : g.state) === "on" ? B(($ = (b = t[i ?? ""]) == null ? void 0 : b.attributes) == null ? void 0 : $.latest_version) : "",
    updateId: i,
    ids: { totalId: e.first(w("dns_queries")), blockedId: e.first(w("dns_queries_blocked")), safeBrowsingId: e.first(w("safe_browsing_blocked")), parentalId: e.first(w("parental_control_blocked")) }
  };
}
const _ = (...t) => t.flatMap((s) => [`sensor.ookla_speedtest_${s}`, `sensor.speedtest_${s}`]);
function dn(t) {
  const s = Object.keys(t);
  if (!s.some((b) => /^(sensor|button)\.(ookla_)?speedtest_/.test(b))) return null;
  const e = K(t), p = e.raw(..._("result_url")), f = e.n(..._("ping"), "sensor.speedtest_latency"), i = e.n(..._("download_ping", "ping_during_download")), r = e.n(..._("upload_ping", "ping_during_upload")), a = Date.parse(e.raw(..._("last_test"))), l = ["button.ookla_speedtest_start", "button.speedtest_start", "button.ookla_speedtest_run"].find((b) => t[b]), m = s.some((b) => b.startsWith("sensor.ookla_speedtest_")), g = e.first(_("download", "download_speed"));
  return {
    download: e.n(..._("download", "download_speed")),
    upload: e.n(..._("upload", "upload_speed")),
    unit: e.unit(..._("download", "download_speed")) || "Mbps",
    downloadPlan: e.n(..._("download_plan_compliance", "download_percent")),
    uploadPlan: e.n(..._("upload_plan_compliance", "upload_percent")),
    ping: f,
    pingMin: e.n(..._("ping_min", "ping_low")),
    pingMax: e.n(..._("ping_max", "ping_high")),
    pingDown: i,
    pingDownMax: e.n(..._("download_ping_max", "ping_high_during_download")),
    pingUp: r,
    pingUpMax: e.n(..._("upload_ping_max", "ping_high_during_upload")),
    jitter: e.n(..._("jitter")),
    jitterDown: e.n(..._("download_jitter", "jitter_during_download")),
    jitterUp: e.n(..._("upload_jitter", "jitter_during_upload")),
    grade: e.raw(..._("bufferbloat_grade")),
    // As the integration grades it: the worse loaded ping over idle (either one when only one is enabled).
    bloat: f != null && (i != null || r != null) ? Math.max(0, Math.max(i ?? -1 / 0, r ?? -1 / 0) - f) : null,
    isp: e.raw(..._("isp")),
    server: e.raw(..._("server")),
    lastTest: Number.isFinite(a) ? a : null,
    // Only a web link opens from the page.
    resultUrl: /^https:\/\//.test(p) ? p : "",
    run: l ? { kind: "button", entityId: l } : m ? { kind: "ookla" } : g ? { kind: "update", entityId: g } : null
  };
}
export {
  G as macKey,
  cn as readAdGuard,
  rn as readRouter,
  dn as readSpeedTest,
  ln as routerEvents,
  an as routerPresence
};
