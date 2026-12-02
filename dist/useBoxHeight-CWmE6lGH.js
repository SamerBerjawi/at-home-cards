import { r as t } from "./cards-C9ynHw3g.js";
function h(n) {
  const [s, o] = t.useState(null), [c, i] = t.useState(n), u = t.useCallback((e) => o(e), []);
  return t.useEffect(() => {
    if (!s || typeof ResizeObserver > "u") return;
    const e = new ResizeObserver(([f]) => {
      const r = Math.floor(f.contentRect.height);
      r > 0 && i(r);
    });
    return e.observe(s), () => e.disconnect();
  }, [s]), { ref: u, height: c };
}
export {
  h as u
};
