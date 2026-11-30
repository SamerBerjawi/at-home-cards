import { aU as c, aV as h, aW as l, aX as p, aY as u } from "./cards-uD8TN-5a.js";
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
    const r = c(), e = p(), a = (r == null ? void 0 : r.server_url) || (e == null ? void 0 : e.httpUrl) || (e == null ? void 0 : e.serverUrl);
    a && (t["X-HA-URL"] = a);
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
async function S(t, s, r, e = "hour") {
  var n;
  if (typeof window > "u") return null;
  const a = Array.from(new Set(t.filter(Boolean)));
  if (a.length === 0) return {};
  try {
    const d = new URLSearchParams({
      statistic_ids: a.join(","),
      start: String(s),
      end: String(r),
      period_type: e
    }), o = await u(`/api/statistics/history?${d.toString()}`, { headers: await f() }, 15e3);
    if (!o.ok) return null;
    const i = await o.json();
    if (i && i.success && i.data && ((n = i.coverage) != null && n.hasFullCoverage))
      return i.data;
  } catch {
  }
  return null;
}
async function g(t, s = "hour", r) {
  if (typeof window > "u" || !t || typeof t != "object" || Object.keys(t).length === 0) return;
  const e = JSON.stringify({ statistics: t, periodType: s, metadata: r });
  for (let a = 1; a <= 2; a++)
    try {
      const n = await u("/api/statistics/sync", {
        method: "POST",
        headers: await f(),
        body: e
      }, 3e4);
      if (n.ok || (console.warn(`[haStatisticsStorage] Statistics sync attempt ${a} failed with HTTP ${n.status}`), n.status >= 400 && n.status < 500)) return;
    } catch (n) {
      console.warn(`[haStatisticsStorage] Statistics sync attempt ${a} failed:`, n);
    }
}
export {
  f as g,
  S as q,
  g as s
};
