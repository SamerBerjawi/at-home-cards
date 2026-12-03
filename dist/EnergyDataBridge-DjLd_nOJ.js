import { g as l, s as d, u as f, r, x as c } from "./cards-DTdrTi1P.js";
import { u as E } from "./useEnergyData-BJYO4G6s.js";
function m() {
  const s = E(), { resolvedEntities: a, areas: n, floors: u } = l(d((e) => ({ resolvedEntities: e.resolvedEntities, areas: e.areas, floors: e.floors }))), t = f((e) => e.publish), i = r.useRef(""), o = r.useMemo(() => c({ ...s, resolvedEntities: a, areas: n, floors: u }), [s, a, n, u]);
  return r.useEffect(() => {
    const e = JSON.stringify(o);
    e !== i.current && (i.current = e, t({ model: o }));
  }, [o, t]), r.useEffect(() => {
    t({ load: s.loadState, setPeriod: s.setPeriod });
  }, [s.loadState, s.setPeriod, t]), null;
}
export {
  m as EnergyDataBridge
};
