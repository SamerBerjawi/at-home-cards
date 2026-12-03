import { E as f, r, G as m, J as d, d as p } from "./cards-DgYK5OvA.js";
function g(c, i = {}) {
  const { call: o, setOptimistic: l } = f(), a = r.useRef({ onLocal: c, opts: i });
  return a.current = { onLocal: c, opts: i }, r.useCallback(
    async (e, n) => {
      const s = m(e.model, n, e.targets, a.current.opts), u = (t) => p.getState().states[t];
      if (!(s.calls.length && !await d(s.calls[0].domain, s.calls[0].service, [s.calls[0].entityId].flat(), u))) {
        s.local && a.current.onLocal(e.key, s.local);
        for (const t of s.calls)
          t.optimistic && l(t.entityId, t.optimistic.state, t.optimistic.attributes), o(t.domain, t.service, t.data, t.entityId);
      }
    },
    [o, l]
  );
}
export {
  g as u
};
