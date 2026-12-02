import { r as t } from "./cards-C9ynHw3g.js";
const s = t.createContext(() => {
}), a = t.createContext(null);
function r() {
  return t.useContext(a);
}
function u({ menu: o, hideHeader: n }) {
  const e = t.useContext(s);
  t.useEffect(() => {
    e({ menu: o, hideHeader: n });
  }, [e, o, n]), t.useEffect(() => () => e({}), [e]);
}
export {
  r as a,
  u
};
