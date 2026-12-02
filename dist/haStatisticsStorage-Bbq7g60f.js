import { ba as c, bb as h, bc as l, bd as p, be as u } from "./cards-BGWdpmBS.js";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Unified Pluggable Configuration & Asset Storage Driver Service
 * Automatically switches between Remote (HA WebSocket + NAS REST) and LocalStorage (Browser Demo / Dev)
 */
function y() {
  const t = {
    "Content-Type": "application/json",
    Accept: "application/json"
  };
  if (typeof window < "u") {
    const s = l();
    s && (t.Authorization = `Bearer ${s}`);
    const a = c(), e = p(), n = (a == null ? void 0 : a.server_url) || (e == null ? void 0 : e.httpUrl) || (e == null ? void 0 : e.serverUrl);
    n && (t["X-HA-URL"] = n);
  }
  return t;
}
async function f() {
  if (typeof window < "u") {
    const t = c();
    if (t && t.refresh_token && t.expires_at && Date.now() > t.expires_at - 6e4)
      try {
        await h(t);
      } catch {
      }
  }
  return y();
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Universal Home Assistant Statistics Storage Client
 * Coordinates querying and backing up ANY Home Assistant entity statistics
 * (Energy, Climate, System Health, AdGuard, SpeedTest, Battery, Sensors)
 * to the local NAS SQLite embedded database for sub-10ms queries and disaster recovery.
 */
async function S(t, s, a, e = "hour") {
  var r;
  if (typeof window > "u") return null;
  const n = Array.from(new Set(t.filter(Boolean)));
  if (n.length === 0) return {};
  try {
    const d = new URLSearchParams({
      statistic_ids: n.join(","),
      start: String(s),
      end: String(a),
      period_type: e
    }), o = await u(`/api/statistics/history?${d.toString()}`, { headers: await f() }, 15e3);
    if (!o.ok) return null;
    const i = await o.json();
    if (i && i.success && i.data && ((r = i.coverage) != null && r.hasFullCoverage))
      return i.data;
  } catch {
  }
  return null;
}
async function g(t, s = "hour", a) {
  if (typeof window > "u" || !t || typeof t != "object" || Object.keys(t).length === 0) return;
  const e = JSON.stringify({ statistics: t, periodType: s, metadata: a });
  for (let n = 1; n <= 2; n++)
    try {
      const r = await u("/api/statistics/sync", {
        method: "POST",
        headers: await f(),
        body: e
      }, 3e4);
      if (r.ok || (console.warn(`[haStatisticsStorage] Statistics sync attempt ${n} failed with HTTP ${r.status}`), r.status >= 400 && r.status < 500)) return;
    } catch (r) {
      console.warn(`[haStatisticsStorage] Statistics sync attempt ${n} failed:`, r);
    }
}
export {
  f as g,
  S as q,
  g as s
};
