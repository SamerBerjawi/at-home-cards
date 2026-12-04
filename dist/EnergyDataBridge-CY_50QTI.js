import { d as l, y as d, s as f, r, z as c } from "./cards-D4xllC4t.js";
import { u as E } from "./useEnergyData-NYiWtpxw.js";
function m() {
  const s = E(), { resolvedEntities: a, areas: n, floors: i } = l(d((e) => ({ resolvedEntities: e.resolvedEntities, areas: e.areas, floors: e.floors }))), t = f((e) => e.publish), u = r.useRef(""), o = r.useMemo(() => c({ ...s, resolvedEntities: a, areas: n, floors: i }), [s, a, n, i]);
  return r.useEffect(() => {
    const e = JSON.stringify(o);
    e !== u.current && (u.current = e, t({ model: o }));
  }, [o, t]), r.useEffect(() => {
    t({ load: s.loadState, setPeriod: s.setPeriod });
  }, [s.loadState, s.setPeriod, t]), null;
}
export {
  m as EnergyDataBridge
};
