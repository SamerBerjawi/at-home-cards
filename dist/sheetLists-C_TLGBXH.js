const u = 9;
function a(n, r, t = []) {
  const s = /* @__PURE__ */ new Map();
  for (const e of n) {
    const o = r(e) || "Other", i = s.get(o);
    i ? i.push(e) : s.set(o, [e]);
  }
  const c = [...s.entries()].map(([e, o]) => ({ key: e, items: o }));
  return [...c.filter((e) => !t.includes(e.key)), ...c.filter((e) => t.includes(e.key))];
}
const m = (n, ...r) => {
  const t = n.trim().toLowerCase();
  return !t || r.some((s) => s == null ? void 0 : s.toLowerCase().includes(t));
};
export {
  u as S,
  a as g,
  m
};
