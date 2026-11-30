import { h as u, r as l, t as m } from "./cards-aXw9WrXM.js";
function p(c, o = {}) {
  const { call: a, setOptimistic: r } = u(), s = l.useRef({ onLocal: c, opts: o });
  return s.current = { onLocal: c, opts: o }, l.useCallback(
    (i, n) => {
      const e = m(i.model, n, i.targets, s.current.opts);
      e.local && s.current.onLocal(i.key, e.local);
      for (const t of e.calls)
        t.optimistic && r(t.entityId, t.optimistic.state, t.optimistic.attributes), a(t.domain, t.service, t.data, t.entityId);
    },
    [a, r]
  );
}
export {
  p as u
};
