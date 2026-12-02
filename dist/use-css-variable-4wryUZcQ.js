import { $ as f, r as c } from "./cards-C9ynHw3g.js";
const u = /* @__PURE__ */ new Map();
function i(t, e, n = !0) {
  const r = f();
  return c.useMemo(() => {
    if (e !== void 0) return e;
    if (!r) {
      if (n && u.has(t))
        return u.get(t);
      try {
        const s = document.documentElement, o = getComputedStyle(s).getPropertyValue(t).trim() || void 0;
        return n && u.set(t, o), o;
      } catch {
        return;
      }
    }
  }, [t, e, r, n]);
}
export {
  i as u
};
