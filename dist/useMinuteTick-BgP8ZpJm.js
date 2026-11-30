import { r as i } from "./cards-uD8TN-5a.js";
function u(t = 3e4) {
  const [n, c] = i.useState(0);
  return i.useEffect(() => {
    const e = () => {
      (typeof document > "u" || document.visibilityState === "visible") && c((s) => s + 1);
    }, o = window.setInterval(e, t);
    return document.addEventListener("visibilitychange", e), () => {
      window.clearInterval(o), document.removeEventListener("visibilitychange", e);
    };
  }, [t]), n;
}
export {
  u
};
