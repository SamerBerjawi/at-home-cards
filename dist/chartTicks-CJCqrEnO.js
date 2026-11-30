const d = [
  ["path", { d: "M21 21H10C6.70017 21 5.05025 21 4.02513 19.9749C3 18.9497 3 17.2998 3 14V3", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5 20C5.43938 16.8438 7.67642 8.7643 10.4282 8.7643C12.3301 8.7643 12.8226 12.6353 14.6864 12.6353C17.8931 12.6353 17.4282 4 21 4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
];
function l(e, n, c = 6) {
  const r = Math.max(1e-6, n - e) / c, s = 10 ** Math.floor(Math.log10(r)), t = ([1, 2, 2.5, 5, 10].find((o) => o * s >= r) ?? 10) * s, i = Math.floor(e / t + 1e-9) * t, h = Math.ceil(n / t - 1e-9) * t, a = [];
  for (let o = i; o <= h + t / 2; o += t) a.push(Math.abs(o) < t / 1e3 ? 0 : Number(o.toFixed(6)));
  return a;
}
const u = (e, n) => e === 0 ? "0" : e.toFixed(n < 0.1 ? 2 : n < 1 ? 1 : 0);
export {
  d as C,
  l as n,
  u as t
};
