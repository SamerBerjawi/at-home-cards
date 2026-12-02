import { r as a, b8 as I, j as u, a as j, c as w, bY as M } from "./cards-BGWdpmBS.js";
import { u as $, M as D, T as E, a as N, L as v } from "./TileLayer-TB5N-yaP.js";
const O = [
  ["path", { d: "M22 10V9.21749C22 7.27787 22 6.30807 21.4142 5.7055C20.8284 5.10294 19.8856 5.10294 18 5.10294H15.9214C15.004 5.10294 14.9964 5.10116 14.1715 4.68834L10.8399 3.02114C9.44884 2.32504 8.75332 1.97699 8.01238 2.00118C7.27143 2.02537 6.59877 2.41808 5.25345 3.20351L4.02558 3.92037C3.03739 4.49729 2.54329 4.78576 2.27164 5.26564C2 5.74553 2 6.32993 2 7.49873V15.7157C2 17.2514 2 18.0193 2.34226 18.4467C2.57001 18.731 2.88916 18.9222 3.242 18.9856C3.77226 19.0808 4.42148 18.7018 5.71987 17.9437C6.60156 17.429 7.45011 16.8944 8.50487 17.0394C9.38869 17.1608 10.21 17.7185 11 18.1138", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M8 2L8 17", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M15 5V9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M18.3083 21.6835C18.0915 21.8865 17.8017 22 17.5001 22C17.1985 22 16.9087 21.8865 16.6919 21.6835C14.7063 19.813 12.0455 17.7235 13.3431 14.6898C14.0447 13.0496 15.7289 12 17.5001 12C19.2713 12 20.9555 13.0496 21.6571 14.6898C22.9531 17.7196 20.2988 19.8194 18.3083 21.6835Z", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M17.625 16.5H17.5M17.75 16.5C17.75 16.6381 17.6381 16.75 17.5 16.75C17.3619 16.75 17.25 16.6381 17.25 16.5C17.25 16.3619 17.3619 16.25 17.5 16.25C17.6381 16.25 17.75 16.3619 17.75 16.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
];
function Z() {
  return $().map;
}
const z = {
  success: { bg: "#10b981", ring: "rgba(16, 185, 129, 0.32)" },
  accent: { bg: "#3b82f6", ring: "rgba(59, 130, 246, 0.32)" },
  default: { bg: "#64748b", ring: "rgba(100, 116, 139, 0.28)" }
};
function H() {
  const r = a.useContext(M), [c, s] = a.useState(() => {
    var t;
    return typeof document > "u" || document.documentElement.classList.contains("dark") ? !0 : typeof window < "u" && ((t = window.matchMedia) == null ? void 0 : t.call(window, "(prefers-color-scheme: dark)").matches);
  });
  return a.useEffect(() => {
    if (typeof document > "u") return;
    const t = () => {
      const d = document.documentElement.classList.contains("dark");
      s(d);
    };
    t();
    const n = new MutationObserver(t);
    return n.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }), () => n.disconnect();
  }, []), r ?? c;
}
function R(r) {
  return r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function W(r, c, s, t) {
  const n = z[c], d = t ? "#18181b" : "#ffffff", o = s ? 34 : 28, l = s ? 11 : 10, f = R(r);
  return v.divIcon({
    className: "pro-presence-pin",
    iconSize: [o, o],
    iconAnchor: [o / 2, o / 2],
    html: `
      <div style="
        position: relative;
        width: ${o}px;
        height: ${o}px;
        border-radius: 9999px;
        background: ${n.bg};
        border: 2px solid ${d};
        box-shadow: ${s ? `0 0 0 6px ${n.ring}, ` : ""}0 4px 10px rgba(0,0,0,0.32);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-size: ${l}px;
        font-weight: 700;
        font-family: ui-sans-serif, system-ui, sans-serif;
        letter-spacing: -0.02em;
        transition: transform 0.15s ease;
      ">${f}</div>
    `
  });
}
function S({
  center: r,
  zoom: c,
  containerEl: s,
  bounds: t
}) {
  const n = Z(), d = t && t.length > 1 ? JSON.stringify(t) : "";
  return a.useEffect(() => {
    if (t && t.length > 1) {
      n.fitBounds(v.latLngBounds(t), { padding: [36, 36], maxZoom: c, animate: !0 });
      return;
    }
    n.setView(r, c, { animate: !0 });
  }, [n, r[0], r[1], c, d]), a.useEffect(() => {
    if (!s) return;
    let o = 0;
    const l = () => {
      o && window.cancelAnimationFrame(o), o = window.requestAnimationFrame(() => {
        n.invalidateSize({ animate: !1 });
      });
    };
    l();
    const f = window.setTimeout(l, 240), m = new ResizeObserver(l);
    return m.observe(s), () => {
      o && window.cancelAnimationFrame(o), window.clearTimeout(f), m.disconnect();
    };
  }, [n, s]), null;
}
function A({
  members: r,
  activeMemberId: c,
  onSelectMember: s,
  variant: t,
  height: n = 176,
  zoom: d = 15,
  fitAll: o = !1,
  className: l
}) {
  const f = a.useRef(null), [m, y] = a.useState(t === "sheet"), x = H(), k = a.useMemo(() => I(x), [x]);
  a.useEffect(() => {
    if (m) return;
    const e = f.current;
    if (!e || typeof IntersectionObserver > "u") {
      y(!0);
      return;
    }
    const p = new IntersectionObserver(
      (b) => {
        b.some((L) => L.isIntersecting) && (y(!0), p.disconnect());
      },
      { rootMargin: "120px" }
    );
    return p.observe(e), () => p.disconnect();
  }, [m]);
  const g = a.useMemo(
    () => r.filter((e) => e.latitude !== void 0 && e.longitude !== void 0),
    [r]
  ), i = a.useMemo(
    () => g.find((e) => e.entityId === c) || g.find((e) => e.isHome) || g[0],
    [g, c]
  ), C = (i == null ? void 0 : i.latitude) !== void 0 && (i == null ? void 0 : i.longitude) !== void 0 ? [i.latitude, i.longitude] : null, h = t === "sheet";
  return C ? /* @__PURE__ */ u.jsx(
    "div",
    {
      ref: f,
      "aria-label": "OpenStreetMap household locations",
      className: w("relative w-full overflow-hidden rounded-2xl", k.containerBgClass, l),
      style: { height: n },
      children: m ? /* @__PURE__ */ u.jsxs(
        D,
        {
          center: C,
          zoom: d,
          zoomControl: !1,
          attributionControl: !1,
          dragging: h,
          scrollWheelZoom: h,
          doubleClickZoom: h,
          touchZoom: h,
          boxZoom: h,
          keyboard: h,
          className: "z-0 h-full w-full",
          style: { width: "100%", height: "100%" },
          children: [
            /* @__PURE__ */ u.jsx(
              E,
              {
                url: k.primaryTileUrl,
                maxZoom: 19,
                keepBuffer: 1,
                updateWhenIdle: !0,
                updateWhenZooming: !1,
                detectRetina: !0,
                className: k.tileClassName
              },
              x ? "osm-dark" : "osm-light"
            ),
            /* @__PURE__ */ u.jsx(
              S,
              {
                center: C,
                zoom: d,
                containerEl: f.current,
                bounds: o ? g.map((e) => [e.latitude, e.longitude]) : void 0
              }
            ),
            g.map((e) => {
              const p = e.entityId === (i == null ? void 0 : i.entityId);
              return /* @__PURE__ */ u.jsx(
                N,
                {
                  position: [e.latitude, e.longitude],
                  zIndexOffset: p ? 250 : 0,
                  icon: W(e.initials, e.statusTone, p, x),
                  eventHandlers: {
                    click: () => s == null ? void 0 : s(e.entityId)
                  }
                },
                `${e.entityId}-${e.statusTone}-${p ? "sel" : "idle"}-${x ? "d" : "l"}`
              );
            })
          ]
        }
      ) : null
    }
  ) : /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: w(
        "flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl bg-default/50 p-4 text-center",
        l
      ),
      style: { height: n },
      children: [
        /* @__PURE__ */ u.jsx(j, { icon: O, size: 22, className: "text-muted" }),
        /* @__PURE__ */ u.jsx("p", { className: "text-xs font-medium text-foreground", children: "Location coordinates unavailable" }),
        /* @__PURE__ */ u.jsx("p", { className: "text-[11px] text-muted", children: "Configure zones or device GPS tracking in Home Assistant." })
      ]
    }
  );
}
export {
  A as default
};
