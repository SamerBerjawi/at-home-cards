import { r as e, j as s, c as b, b4 as h } from "./cards-DTdrTi1P.js";
import { L as g, M as v, T as w, a as C } from "./TileLayer-DYyxGDYu.js";
function y({ lat: o, lon: a, dark: c, label: f, className: p }) {
  const t = e.useRef(null), [u, i] = e.useState(!1), r = h(c);
  e.useEffect(() => {
    const l = t.current;
    if (!l || typeof IntersectionObserver > "u") {
      i(!0);
      return;
    }
    const n = new IntersectionObserver((d) => d.some((x) => x.isIntersecting) && (i(!0), n.disconnect()), { rootMargin: "120px" });
    return n.observe(l), () => n.disconnect();
  }, []);
  const m = e.useMemo(
    () => g.divIcon({
      className: "",
      iconSize: [22, 22],
      iconAnchor: [11, 11],
      html: '<span style="display:block;width:22px;height:22px;border-radius:9999px;background:hsl(212 90% 52%);border:3px solid white;box-shadow:0 0 0 6px hsla(212,90%,52%,0.25),0 2px 6px rgba(0,0,0,.3)"></span>'
    }),
    []
  );
  return /* @__PURE__ */ s.jsx("div", { ref: t, role: "img", "aria-label": `Map: ${f}`, className: b("relative isolate overflow-hidden", r.containerBgClass, p), children: u ? /* @__PURE__ */ s.jsxs(
    v,
    {
      center: [o, a],
      zoom: 15,
      zoomControl: !1,
      attributionControl: !1,
      dragging: !1,
      scrollWheelZoom: !1,
      doubleClickZoom: !1,
      touchZoom: !1,
      boxZoom: !1,
      keyboard: !1,
      className: "pointer-events-none absolute inset-0 z-0 h-full w-full",
      children: [
        /* @__PURE__ */ s.jsx(w, { url: r.primaryTileUrl, className: r.tileClassName }),
        /* @__PURE__ */ s.jsx(C, { position: [o, a], icon: m, interactive: !1 })
      ]
    },
    `${o},${a}`
  ) : null });
}
export {
  y as default
};
