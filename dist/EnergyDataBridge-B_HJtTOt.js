import { d as l, e as d, u as f, r as s, g as c } from "./cards-aXw9WrXM.js";
import { u as E } from "./useEnergyData-KFQ49fPE.js";
function m() {
  const t = E(), { resolvedEntities: a, areas: n, floors: u } = l(d((e) => ({ resolvedEntities: e.resolvedEntities, areas: e.areas, floors: e.floors }))), r = f((e) => e.publish), i = s.useRef(""), o = s.useMemo(() => c({ ...t, resolvedEntities: a, areas: n, floors: u }), [t, a, n, u]);
  return s.useEffect(() => {
    const e = JSON.stringify(o);
    e !== i.current && (i.current = e, r({ model: o }));
  }, [o, r]), s.useEffect(() => {
    r({ load: t.loadState, setPeriod: t.setPeriod });
  }, [t.loadState, t.setPeriod, r]), null;
}
export {
  m as EnergyDataBridge
};
