import { cR as H, r as v, j as s, Q as w, bc as I, b as k, cS as D, E as O, cT as R, N as E, O as L, aE as b, Z as S, R as j, ac as P, cU as f, aG as W, cV as T, _ as F, an as B, C as U, cW as G, cX as X } from "./cards-D4xllC4t.js";
import { u as q } from "./useBklitChartBox-yt68Xi6d.js";
import { l as C } from "./line-Da0rCYHN.js";
import { m as A } from "./monotone-BhAif8yO.js";
import { d as K } from "./area-DLQtCxoA.js";
import { R as Q } from "./RulerIcon-BSQqa8_L.js";
function $(e, n) {
  this._context = e, this._t = n;
}
$.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN, this._point = 0;
  },
  lineEnd: function() {
    0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
  },
  point: function(e, n) {
    switch (e = +e, n = +n, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, n) : this._context.moveTo(e, n);
        break;
      case 1:
        this._point = 2;
      // falls through
      default: {
        if (this._t <= 0)
          this._context.lineTo(this._x, n), this._context.lineTo(e, n);
        else {
          var a = this._x * (1 - this._t) + e * this._t;
          this._context.lineTo(a, this._y), this._context.lineTo(a, n);
        }
        break;
      }
    }
    this._x = e, this._y = n;
  }
};
function V(e) {
  return new $(e, 1);
}
const M = (e) => typeof e == "number" && Number.isFinite(e) ? e : typeof e == "string" && e.trim() !== "" && Number.isFinite(Number(e)) ? Number(e) : null;
function Z(e, n) {
  let a = [];
  if (Array.isArray(e)) a = Array.isArray(e[0]) ? e[0] : e;
  else if (e && typeof e == "object") {
    const o = e[n];
    Array.isArray(o) && (a = o);
  }
  let h = {};
  const l = [];
  for (const o of a) {
    if (!o || typeof o != "object") continue;
    const i = o, m = i.a ?? i.attributes;
    m && typeof m == "object" && (h = m);
    const u = M(h.current_temperature), t = M(h.temperature);
    u === null && t === null || l.push({ t: H(i), room: u, target: t });
  }
  return l.sort((o, i) => o.t - i.t);
}
function z(e, n, a = Date.now(), h = 24) {
  const l = e ?? n ?? 21, o = n ?? l;
  return Array.from({ length: h * 2 + 1 }, (i, m) => {
    const u = a - (h * 2 - m) * 30 * 6e4, t = new Date(u).getHours() + new Date(u).getMinutes() / 60, d = Math.sin((t - 9) / 24 * Math.PI * 2) * 1.2 + Math.sin(m * 1.7) * 0.15, y = m === h * 2 ? l : Math.round((l + d) * 10) / 10;
    return { t: u, room: y, target: t >= 23 || t < 6 ? o - 2 : o };
  });
}
function J(e) {
  const n = e.flatMap((o) => [o.room, o.target]).filter((o) => o !== null);
  if (n.length === 0) return { lo: 15, hi: 25 };
  const a = Math.min(...n), h = Math.max(...n), l = Math.max(0.5, (h - a) * 0.15);
  return { lo: Math.floor((a - l) * 2) / 2, hi: Math.ceil((h + l) * 2) / 2 };
}
const N = 132, p = { top: 8, bottom: 18, left: 30 };
function Y(e) {
  const [n, a] = v.useState(null), { entityId: h, current: l, target: o } = e;
  return v.useEffect(() => {
    let i = !0;
    if (I.isDemo()) {
      a(z(l, o));
      return;
    }
    a(null);
    const m = new Date(Date.now() - 24 * 36e5).toISOString();
    return I.sendRequest("history/history_during_period", { start_time: m, entity_ids: [h], minimal_response: !1, no_attributes: !1, significant_changes_only: !1 }).then((u) => i && a(Z(u, h))).catch(() => i && a([])), () => {
      i = !1;
    };
  }, [h]), n;
}
function tt({ t: e }) {
  const n = Y(e), a = e.action === "cooling" ? "hsl(198 85% 60%)" : "hsl(18 90% 58%)", { ref: h, width: l } = q(), o = v.useMemo(() => {
    if (!n || n.length < 2 || l <= 0) return null;
    const i = Date.now(), m = n[n.length - 1].t < i ? [...n, { ...n[n.length - 1], t: i }] : n, u = i - 24 * 36e5, { lo: t, hi: d } = J(m), y = l - p.left, x = (c) => p.left + (Math.max(c.t, u) - u) / (i - u) * y, g = (c) => p.top + (1 - (c - t) / (d - t)) * (N - p.top - p.bottom), _ = m.filter((c) => c.room !== null), r = m.filter((c) => c.target !== null);
    return {
      area: K().x(x).y0(N - p.bottom).y1((c) => g(c.room)).curve(A)(_),
      line: C().x(x).y((c) => g(c.room)).curve(A)(_),
      target: C().x(x).y((c) => g(c.target)).curve(V)(r),
      ticks: [d, (d + t) / 2, t].map((c) => ({ v: c, y: g(c) })),
      hours: [24, 18, 12, 6, 0].map((c) => ({ h: c, x: p.left + (24 - c) / 24 * y }))
    };
  }, [n, l]);
  return /* @__PURE__ */ s.jsx(w, { title: "Last 24 hours", aside: /* @__PURE__ */ s.jsx(et, { ink: a }), plain: !0, children: /* @__PURE__ */ s.jsx("div", { ref: h, className: "pro-surface rounded-[18px] p-3", children: n === null ? /* @__PURE__ */ s.jsx("div", { className: "h-[132px] animate-pulse rounded-xl bg-default/40" }) : o ? /* @__PURE__ */ s.jsxs("svg", { width: l, height: N, role: "img", "aria-label": `${e.name}: room temperature and target over the last 24 hours`, className: "block overflow-visible", children: [
    /* @__PURE__ */ s.jsx("defs", { children: /* @__PURE__ */ s.jsxs("linearGradient", { id: "climate-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: a, stopOpacity: "0.32" }),
      /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: a, stopOpacity: "0" })
    ] }) }),
    o.ticks.map((i) => /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("line", { x1: p.left, x2: l, y1: i.y, y2: i.y, stroke: "currentColor", className: "text-muted", strokeOpacity: 0.15 }),
      /* @__PURE__ */ s.jsx("text", { x: 0, y: i.y + 3, className: "fill-[var(--muted)] text-[10px] tabular-nums", children: `${Math.round(i.v * 10) / 10}°` })
    ] }, i.v)),
    o.hours.map((i) => /* @__PURE__ */ s.jsx("text", { x: i.x, y: N - 4, textAnchor: i.h === 24 ? "start" : i.h === 0 ? "end" : "middle", className: "fill-[var(--muted)] text-[10px]", children: i.h === 0 ? "Now" : `-${i.h}h` }, i.h)),
    o.area ? /* @__PURE__ */ s.jsx("path", { d: o.area, fill: "url(#climate-fill)" }) : null,
    o.target ? /* @__PURE__ */ s.jsx("path", { d: o.target, fill: "none", stroke: "currentColor", className: "text-foreground", strokeOpacity: 0.55, strokeWidth: 1.5, strokeDasharray: "4 4" }) : null,
    o.line ? /* @__PURE__ */ s.jsx("path", { d: o.line, fill: "none", stroke: a, strokeWidth: 2, strokeLinecap: "round" }) : null
  ] }) : /* @__PURE__ */ s.jsx("p", { className: "grid h-[132px] place-items-center text-xs text-muted", children: "No history recorded yet" }) }) });
}
function et({ ink: e }) {
  return /* @__PURE__ */ s.jsxs("span", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ s.jsxs("span", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ s.jsx("span", { className: "h-0.5 w-3 rounded", style: { background: e } }),
      "Room"
    ] }),
    /* @__PURE__ */ s.jsxs("span", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ s.jsx("span", { className: "w-3 border-t-[1.5px] border-dashed border-current" }),
      "Target"
    ] })
  ] });
}
const st = { heat: "Heat", cool: "Cool", heat_cool: "Heat & cool", auto: "Auto", dry: "Dry", fan_only: "Fan", off: "Off" }, nt = (e) => st[e] ?? e.replace(/_/g, " ").replace(/^./, (n) => n.toUpperCase());
function ht({ model: e, itemId: n, onClose: a }) {
  var g, _;
  const { config: h } = k(), l = D(), { call: o, setOptimistic: i } = O(), [m, u] = v.useState(n ?? ((g = e.primary) == null ? void 0 : g.entityId) ?? null), t = e.items.find((r) => r.entityId === m) ?? e.primary, d = (R(h.preferences) ?? ((_ = e.primary) == null ? void 0 : _.entityId)) === (t == null ? void 0 : t.entityId), y = (r) => {
    t && (i(t.entityId, r), o("climate", "set_hvac_mode", { hvac_mode: r }, t.entityId));
  }, x = (r) => r.roomName || r.shortName;
  return /* @__PURE__ */ s.jsx(
    E,
    {
      title: "Thermostat details",
      onClose: a,
      hero: /* @__PURE__ */ s.jsx(
        F,
        {
          icon: b,
          eyebrow: t ? `${x(t)} thermostat` : "Thermostat",
          background: X(t),
          headline: t ? t.mode === "off" ? "Off" : `${T[t.action]} to ${f(t.target)}` : "No thermostats",
          sub: t ? [`Now ${f(t.current)}`, t.humidity !== null ? `${t.humidity}% humidity` : null].filter(Boolean).join(" · ") : void 0,
          aside: t && t.mode !== "off" ? /* @__PURE__ */ s.jsx(G, { t, ink: "light", vertical: !0 }) : null,
          onClose: a,
          actions: t && e.items.length > 1 ? /* @__PURE__ */ s.jsx(B, { icon: U, solid: !d, isDisabled: d, onPress: () => void l(t.entityId), children: d ? "Shown on the card" : "Show on the card" }) : null
        }
      ),
      toolbar: e.items.length > 1 && t ? /* @__PURE__ */ s.jsx(S, { label: "Thermostat", value: t.entityId, onChange: u, options: e.items.map((r) => ({ id: r.entityId, label: x(r) })) }) : null,
      children: t ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        t.modes.length > 1 ? /* @__PURE__ */ s.jsx(w, { title: "Mode", plain: !0, children: /* @__PURE__ */ s.jsx(S, { label: `${t.name} mode`, value: t.mode, onChange: y, options: t.modes.map((r) => ({ id: r, label: nt(r) })) }) }) : null,
        /* @__PURE__ */ s.jsx(tt, { t }, t.entityId),
        /* @__PURE__ */ s.jsxs(w, { title: "Readings", children: [
          /* @__PURE__ */ s.jsx(j, { icon: P, title: "Room temperature", trailing: /* @__PURE__ */ s.jsx("span", { className: "text-sm font-medium tabular-nums", children: f(t.current) }) }),
          t.targetLow !== null && t.targetHigh !== null ? /* @__PURE__ */ s.jsx(j, { icon: b, title: "Keep between", trailing: /* @__PURE__ */ s.jsx("span", { className: "text-sm font-medium tabular-nums", children: `${f(t.targetLow)} – ${f(t.targetHigh)}` }) }) : null,
          t.humidity !== null ? /* @__PURE__ */ s.jsx(j, { icon: W, title: "Humidity", trailing: /* @__PURE__ */ s.jsxs("span", { className: "text-sm font-medium tabular-nums", children: [
            t.humidity,
            "%"
          ] }) }) : null,
          /* @__PURE__ */ s.jsx(j, { icon: Q, title: "Range", subtitle: `In steps of ${t.step}°`, trailing: /* @__PURE__ */ s.jsx("span", { className: "text-sm font-medium tabular-nums", children: `${f(t.min)} – ${f(t.max)}` }) })
        ] }),
        e.items.length > 1 ? /* @__PURE__ */ s.jsx(w, { title: "All thermostats", children: e.items.map((r) => /* @__PURE__ */ s.jsx(
          j,
          {
            icon: b,
            tone: r.action === "heating" ? "warning" : r.action === "cooling" ? "active" : "default",
            title: x(r),
            subtitle: r.mode === "off" ? "Off" : `${T[r.action]} · set to ${f(r.target)}`,
            trailing: /* @__PURE__ */ s.jsx("span", { className: "text-sm font-medium tabular-nums", children: f(r.current) })
          },
          r.entityId
        )) }) : null
      ] }) : /* @__PURE__ */ s.jsx(L, { icon: b, title: "No thermostats yet", text: "Climate devices from Home Assistant show up here." })
    }
  );
}
export {
  ht as default,
  nt as modeLabel
};
