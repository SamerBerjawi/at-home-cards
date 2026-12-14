import { bh as t, bi as o, bj as r, bk as g, bl as n, bm as d, bn as i, bo as y, bp as W, bq as _, br as b, bs as w, bt as c, bu as m, bv as p, bw as l, bx as f, by as h, bz as u } from "./cards-BY3pfDa0.js";
import E from "./EnergyFlowCard-BgxcuTR8.js";
import I from "./EnergyNowCard-3EphLVy0.js";
import T from "./EnergyTodayCard-Bfmm0Wfu.js";
const { energyNowWidget: D, energyTodayWidget: G, energyFlowWidget: k } = t({ now: I, today: T, flow: E }), e = (a) => a, s = [
  e(r),
  e(g),
  e(n),
  e(d),
  e(i),
  e(y),
  e(W),
  e(_),
  e(D),
  e(G),
  e(k),
  e(b),
  e(w),
  e(c),
  e(m),
  e(p),
  e(l),
  e(f),
  e(h),
  e(u)
], N = new Map(s.map((a) => [a.id, a])), O = s.map(o), Y = {
  weather_hourly: "weather",
  doors: "openings",
  windows: "openings",
  leak: "safety",
  smoke: "safety",
  power_flow: "energy_now",
  power_flow_chart: "energy_now",
  energy_usage: "energy_today",
  energy_usage_chart: "energy_today",
  solar_production: "energy_today",
  solar_production_chart: "energy_today",
  energy_gauges: "energy_today"
};
export {
  Y as L,
  O as W,
  N as a,
  s as b
};
