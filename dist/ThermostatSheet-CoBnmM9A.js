import { r as b, be as Q, j as c, a as T, b5 as J, v as tt, bf as et, C as nt, bg as it, D as st, S as ot, K as k, d as O, b as C, bh as y, N as rt, bi as D, e as lt, k as at, bj as ut, bk as ht, bl as ct } from "./cards-tW7PyNh6.js";
import { R as ft } from "./RulerIcon-BSQqa8_L.js";
const dt = [
  ["path", { d: "M16.5001 22C18.7092 22 20.5001 20.2091 20.5001 18C20.5001 16.9335 20.0827 15.9646 19.4024 15.2475C18.8957 14.7134 18.6424 14.4463 18.5712 14.2679C18.5001 14.0895 18.5001 13.8535 18.5001 13.3815V4C18.5001 2.89543 17.6046 2 16.5001 2C15.3955 2 14.5001 2.89543 14.5001 4V13.3815C14.5001 13.8535 14.5001 14.0895 14.4289 14.2679C14.3577 14.4463 14.1044 14.7134 13.5977 15.2475C12.9174 15.9646 12.5001 16.9335 12.5001 18C12.5001 20.2091 14.2909 22 16.5001 22Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10.3133 15.8303C8.67792 15.5416 7.36329 14.104 7.20333 12.2607C7.01373 10.076 8.51806 8.14861 10.5634 7.95588C10.883 7.92576 11.197 7.9398 11.5 7.99327M10.2201 4L10.323 5.18677M6.04201 7.57572L5.18359 6.81058M4.611 12.505L3.5 12.6097M6.86776 17.0868L6.15499 18", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
];
function x(t) {
  return function() {
    return t;
  };
}
const E = Math.PI, I = 2 * E, w = 1e-6, pt = I - w;
function B(t) {
  this._ += t[0];
  for (let e = 1, i = t.length; e < i; ++e)
    this._ += arguments[e] + t[e];
}
function mt(t) {
  let e = Math.floor(t);
  if (!(e >= 0)) throw new Error(`invalid digits: ${t}`);
  if (e > 15) return B;
  const i = 10 ** e;
  return function(s) {
    this._ += s[0];
    for (let a = 1, o = s.length; a < o; ++a)
      this._ += Math.round(arguments[a] * i) / i + s[a];
  };
}
class _t {
  constructor(e) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null, this._ = "", this._append = e == null ? B : mt(e);
  }
  moveTo(e, i) {
    this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +i}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(e, i) {
    this._append`L${this._x1 = +e},${this._y1 = +i}`;
  }
  quadraticCurveTo(e, i, s, a) {
    this._append`Q${+e},${+i},${this._x1 = +s},${this._y1 = +a}`;
  }
  bezierCurveTo(e, i, s, a, o, r) {
    this._append`C${+e},${+i},${+s},${+a},${this._x1 = +o},${this._y1 = +r}`;
  }
  arcTo(e, i, s, a, o) {
    if (e = +e, i = +i, s = +s, a = +a, o = +o, o < 0) throw new Error(`negative radius: ${o}`);
    let r = this._x1, u = this._y1, h = s - e, n = a - i, m = r - e, l = u - i, f = m * m + l * l;
    if (this._x1 === null)
      this._append`M${this._x1 = e},${this._y1 = i}`;
    else if (f > w) if (!(Math.abs(l * h - n * m) > w) || !o)
      this._append`L${this._x1 = e},${this._y1 = i}`;
    else {
      let _ = s - r, g = a - u, d = h * h + n * n, p = _ * _ + g * g, j = Math.sqrt(d), M = Math.sqrt(f), N = o * Math.tan((E - Math.acos((d + f - p) / (2 * j * M))) / 2), v = N / M, H = N / j;
      Math.abs(v - 1) > w && this._append`L${e + v * m},${i + v * l}`, this._append`A${o},${o},0,0,${+(l * _ > m * g)},${this._x1 = e + H * h},${this._y1 = i + H * n}`;
    }
  }
  arc(e, i, s, a, o, r) {
    if (e = +e, i = +i, s = +s, r = !!r, s < 0) throw new Error(`negative radius: ${s}`);
    let u = s * Math.cos(a), h = s * Math.sin(a), n = e + u, m = i + h, l = 1 ^ r, f = r ? a - o : o - a;
    this._x1 === null ? this._append`M${n},${m}` : (Math.abs(this._x1 - n) > w || Math.abs(this._y1 - m) > w) && this._append`L${n},${m}`, s && (f < 0 && (f = f % I + I), f > pt ? this._append`A${s},${s},0,1,${l},${e - u},${i - h}A${s},${s},0,1,${l},${this._x1 = n},${this._y1 = m}` : f > w && this._append`A${s},${s},0,${+(f >= E)},${l},${this._x1 = e + s * Math.cos(o)},${this._y1 = i + s * Math.sin(o)}`);
  }
  rect(e, i, s, a) {
    this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +i}h${s = +s}v${+a}h${-s}Z`;
  }
  toString() {
    return this._;
  }
}
function X(t) {
  let e = 3;
  return t.digits = function(i) {
    if (!arguments.length) return e;
    if (i == null)
      e = null;
    else {
      const s = Math.floor(i);
      if (!(s >= 0)) throw new RangeError(`invalid digits: ${i}`);
      e = s;
    }
    return t;
  }, () => new _t(e);
}
function Z(t) {
  return typeof t == "object" && "length" in t ? t : Array.from(t);
}
function K(t) {
  this._context = t;
}
K.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
        break;
      case 1:
        this._point = 2;
      // falls through
      default:
        this._context.lineTo(t, e);
        break;
    }
  }
};
function U(t) {
  return new K(t);
}
function V(t) {
  return t[0];
}
function Y(t) {
  return t[1];
}
function R(t, e) {
  var i = x(!0), s = null, a = U, o = null, r = X(u);
  t = typeof t == "function" ? t : t === void 0 ? V : x(t), e = typeof e == "function" ? e : e === void 0 ? Y : x(e);
  function u(h) {
    var n, m = (h = Z(h)).length, l, f = !1, _;
    for (s == null && (o = a(_ = r())), n = 0; n <= m; ++n)
      !(n < m && i(l = h[n], n, h)) === f && ((f = !f) ? o.lineStart() : o.lineEnd()), f && o.point(+t(l, n, h), +e(l, n, h));
    if (_) return o = null, _ + "" || null;
  }
  return u.x = function(h) {
    return arguments.length ? (t = typeof h == "function" ? h : x(+h), u) : t;
  }, u.y = function(h) {
    return arguments.length ? (e = typeof h == "function" ? h : x(+h), u) : e;
  }, u.defined = function(h) {
    return arguments.length ? (i = typeof h == "function" ? h : x(!!h), u) : i;
  }, u.curve = function(h) {
    return arguments.length ? (a = h, s != null && (o = a(s)), u) : a;
  }, u.context = function(h) {
    return arguments.length ? (h == null ? s = o = null : o = a(s = h), u) : s;
  }, u;
}
function xt(t, e, i) {
  var s = null, a = x(!0), o = null, r = U, u = null, h = X(n);
  t = typeof t == "function" ? t : t === void 0 ? V : x(+t), e = typeof e == "function" ? e : x(e === void 0 ? 0 : +e), i = typeof i == "function" ? i : i === void 0 ? Y : x(+i);
  function n(l) {
    var f, _, g, d = (l = Z(l)).length, p, j = !1, M, N = new Array(d), v = new Array(d);
    for (o == null && (u = r(M = h())), f = 0; f <= d; ++f) {
      if (!(f < d && a(p = l[f], f, l)) === j)
        if (j = !j)
          _ = f, u.areaStart(), u.lineStart();
        else {
          for (u.lineEnd(), u.lineStart(), g = f - 1; g >= _; --g)
            u.point(N[g], v[g]);
          u.lineEnd(), u.areaEnd();
        }
      j && (N[f] = +t(p, f, l), v[f] = +e(p, f, l), u.point(s ? +s(p, f, l) : N[f], i ? +i(p, f, l) : v[f]));
    }
    if (M) return u = null, M + "" || null;
  }
  function m() {
    return R().defined(a).curve(r).context(o);
  }
  return n.x = function(l) {
    return arguments.length ? (t = typeof l == "function" ? l : x(+l), s = null, n) : t;
  }, n.x0 = function(l) {
    return arguments.length ? (t = typeof l == "function" ? l : x(+l), n) : t;
  }, n.x1 = function(l) {
    return arguments.length ? (s = l == null ? null : typeof l == "function" ? l : x(+l), n) : s;
  }, n.y = function(l) {
    return arguments.length ? (e = typeof l == "function" ? l : x(+l), i = null, n) : e;
  }, n.y0 = function(l) {
    return arguments.length ? (e = typeof l == "function" ? l : x(+l), n) : e;
  }, n.y1 = function(l) {
    return arguments.length ? (i = l == null ? null : typeof l == "function" ? l : x(+l), n) : i;
  }, n.lineX0 = n.lineY0 = function() {
    return m().x(t).y(e);
  }, n.lineY1 = function() {
    return m().x(t).y(i);
  }, n.lineX1 = function() {
    return m().x(s).y(e);
  }, n.defined = function(l) {
    return arguments.length ? (a = typeof l == "function" ? l : x(!!l), n) : a;
  }, n.curve = function(l) {
    return arguments.length ? (r = l, o != null && (u = r(o)), n) : r;
  }, n.context = function(l) {
    return arguments.length ? (l == null ? o = u = null : u = r(o = l), n) : o;
  }, n;
}
function P(t) {
  return t < 0 ? -1 : 1;
}
function W(t, e, i) {
  var s = t._x1 - t._x0, a = e - t._x1, o = (t._y1 - t._y0) / (s || a < 0 && -0), r = (i - t._y1) / (a || s < 0 && -0), u = (o * a + r * s) / (s + a);
  return (P(o) + P(r)) * Math.min(Math.abs(o), Math.abs(r), 0.5 * Math.abs(u)) || 0;
}
function F(t, e) {
  var i = t._x1 - t._x0;
  return i ? (3 * (t._y1 - t._y0) / i - e) / 2 : e;
}
function L(t, e, i) {
  var s = t._x0, a = t._y0, o = t._x1, r = t._y1, u = (o - s) / 3;
  t._context.bezierCurveTo(s + u, a + u * e, o - u, r - u * i, o, r);
}
function A(t) {
  this._context = t;
}
A.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        L(this, this._t0, F(this, this._t0));
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    var i = NaN;
    if (t = +t, e = +e, !(t === this._x1 && e === this._y1)) {
      switch (this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, L(this, F(this, i = W(this, t, e)), i);
          break;
        default:
          L(this, this._t0, i = W(this, t, e));
          break;
      }
      this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = e, this._t0 = i;
    }
  }
};
Object.create(A.prototype).point = function(t, e) {
  A.prototype.point.call(this, e, t);
};
function q(t) {
  return new A(t);
}
function G(t, e) {
  this._context = t, this._t = e;
}
G.prototype = {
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
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
        break;
      case 1:
        this._point = 2;
      // falls through
      default: {
        if (this._t <= 0)
          this._context.lineTo(this._x, e), this._context.lineTo(t, e);
        else {
          var i = this._x * (1 - this._t) + t * this._t;
          this._context.lineTo(i, this._y), this._context.lineTo(i, e);
        }
        break;
      }
    }
    this._x = t, this._y = e;
  }
};
function gt(t) {
  return new G(t, 1);
}
function yt() {
  const t = b.useRef(null), [e, i] = b.useState(null), [s, a] = b.useState(0), o = b.useCallback((r) => {
    t.current = r, i(r);
  }, []);
  return b.useEffect(() => {
    if (!e) return;
    let r = 0;
    const u = () => {
      const n = Math.round(e.clientWidth || e.getBoundingClientRect().width);
      n > 0 && a(n);
    };
    u();
    const h = new ResizeObserver(() => {
      r && window.cancelAnimationFrame(r), r = window.requestAnimationFrame(u);
    });
    return h.observe(e), () => {
      h.disconnect(), r && window.cancelAnimationFrame(r);
    };
  }, [e]), { ref: o, nodeRef: t, width: s };
}
const z = (t) => typeof t == "number" && Number.isFinite(t) ? t : typeof t == "string" && t.trim() !== "" && Number.isFinite(Number(t)) ? Number(t) : null;
function bt(t, e) {
  let i = [];
  if (Array.isArray(t)) i = Array.isArray(t[0]) ? t[0] : t;
  else if (t && typeof t == "object") {
    const o = t[e];
    Array.isArray(o) && (i = o);
  }
  let s = {};
  const a = [];
  for (const o of i) {
    if (!o || typeof o != "object") continue;
    const r = o, u = r.a ?? r.attributes;
    u && typeof u == "object" && (s = u);
    const h = z(s.current_temperature), n = z(s.temperature);
    h === null && n === null || a.push({ t: Q(r), room: h, target: n });
  }
  return a.sort((o, r) => o.t - r.t);
}
function $t(t) {
  const e = t.flatMap((o) => [o.room, o.target]).filter((o) => o !== null);
  if (e.length === 0) return { lo: 15, hi: 25 };
  const i = Math.min(...e), s = Math.max(...e), a = Math.max(0.5, (s - i) * 0.15);
  return { lo: Math.floor((i - a) * 2) / 2, hi: Math.ceil((s + a) * 2) / 2 };
}
const S = 132, $ = { top: 8, bottom: 18, left: 30 };
function jt(t) {
  const [e, i] = b.useState(null), { entityId: s, current: a, target: o } = t;
  return b.useEffect(() => {
    let r = !0;
    i(null);
    const u = new Date(Date.now() - 24 * 36e5).toISOString();
    return J.sendRequest("history/history_during_period", { start_time: u, entity_ids: [s], minimal_response: !1, no_attributes: !1, significant_changes_only: !1 }).then((h) => r && i(bt(h, s))).catch(() => r && i([])), () => {
      r = !1;
    };
  }, [s]), e;
}
function vt({ t }) {
  const e = jt(t), i = t.action === "cooling" ? "hsl(198 85% 60%)" : "hsl(18 90% 58%)", { ref: s, width: a } = yt(), o = b.useMemo(() => {
    if (!e || e.length < 2 || a <= 0) return null;
    const r = Date.now(), u = e[e.length - 1].t < r ? [...e, { ...e[e.length - 1], t: r }] : e, h = r - 24 * 36e5, { lo: n, hi: m } = $t(u), l = a - $.left, f = (p) => $.left + (Math.max(p.t, h) - h) / (r - h) * l, _ = (p) => $.top + (1 - (p - n) / (m - n)) * (S - $.top - $.bottom), g = u.filter((p) => p.room !== null), d = u.filter((p) => p.target !== null);
    return {
      area: xt().x(f).y0(S - $.bottom).y1((p) => _(p.room)).curve(q)(g),
      line: R().x(f).y((p) => _(p.room)).curve(q)(g),
      target: R().x(f).y((p) => _(p.target)).curve(gt)(d),
      ticks: [m, (m + n) / 2, n].map((p) => ({ v: p, y: _(p) })),
      hours: [24, 18, 12, 6, 0].map((p) => ({ h: p, x: $.left + (24 - p) / 24 * l }))
    };
  }, [e, a]);
  return /* @__PURE__ */ c.jsx(T, { title: "Last 24 hours", aside: /* @__PURE__ */ c.jsx(wt, { ink: i }), plain: !0, children: /* @__PURE__ */ c.jsx("div", { ref: s, className: "pro-surface rounded-[18px] p-3", children: e === null ? /* @__PURE__ */ c.jsx("div", { className: "h-[132px] animate-pulse rounded-xl bg-default/40" }) : o ? /* @__PURE__ */ c.jsxs("svg", { width: a, height: S, role: "img", "aria-label": `${t.name}: room temperature and target over the last 24 hours`, className: "block overflow-visible", children: [
    /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsxs("linearGradient", { id: "climate-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: i, stopOpacity: "0.32" }),
      /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: i, stopOpacity: "0" })
    ] }) }),
    o.ticks.map((r) => /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("line", { x1: $.left, x2: a, y1: r.y, y2: r.y, stroke: "currentColor", className: "text-muted", strokeOpacity: 0.15 }),
      /* @__PURE__ */ c.jsx("text", { x: 0, y: r.y + 3, className: "fill-[var(--muted)] text-[10px] tabular-nums", children: `${Math.round(r.v * 10) / 10}°` })
    ] }, r.v)),
    o.hours.map((r) => /* @__PURE__ */ c.jsx("text", { x: r.x, y: S - 4, textAnchor: r.h === 24 ? "start" : r.h === 0 ? "end" : "middle", className: "fill-[var(--muted)] text-[10px]", children: r.h === 0 ? "Now" : `-${r.h}h` }, r.h)),
    o.area ? /* @__PURE__ */ c.jsx("path", { d: o.area, fill: "url(#climate-fill)" }) : null,
    o.target ? /* @__PURE__ */ c.jsx("path", { d: o.target, fill: "none", stroke: "currentColor", className: "text-foreground", strokeOpacity: 0.55, strokeWidth: 1.5, strokeDasharray: "4 4" }) : null,
    o.line ? /* @__PURE__ */ c.jsx("path", { d: o.line, fill: "none", stroke: i, strokeWidth: 2, strokeLinecap: "round" }) : null
  ] }) : /* @__PURE__ */ c.jsx("p", { className: "grid h-[132px] place-items-center text-xs text-muted", children: "No history recorded yet" }) }) });
}
function wt({ ink: t }) {
  return /* @__PURE__ */ c.jsxs("span", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ c.jsxs("span", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ c.jsx("span", { className: "h-0.5 w-3 rounded", style: { background: t } }),
      "Room"
    ] }),
    /* @__PURE__ */ c.jsxs("span", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ c.jsx("span", { className: "w-3 border-t-[1.5px] border-dashed border-current" }),
      "Target"
    ] })
  ] });
}
const Mt = { heat: "Heat", cool: "Cool", heat_cool: "Heat & cool", auto: "Auto", dry: "Dry", fan_only: "Fan", off: "Off" }, Nt = (t) => Mt[t] ?? t.replace(/_/g, " ").replace(/^./, (e) => e.toUpperCase());
function St({ model: t, itemId: e, onClose: i }) {
  var _, g;
  const { config: s } = tt(), a = et(), { call: o, setOptimistic: r } = nt(), [u, h] = b.useState(e ?? ((_ = t.primary) == null ? void 0 : _.entityId) ?? null), n = t.items.find((d) => d.entityId === u) ?? t.primary, m = (it(s.preferences) ?? ((g = t.primary) == null ? void 0 : g.entityId)) === (n == null ? void 0 : n.entityId), l = (d) => {
    n && (r(n.entityId, d), o("climate", "set_hvac_mode", { hvac_mode: d }, n.entityId));
  }, f = (d) => d.roomName || d.shortName;
  return /* @__PURE__ */ c.jsx(
    st,
    {
      title: "Thermostat details",
      onClose: i,
      hero: /* @__PURE__ */ c.jsx(
        lt,
        {
          icon: k,
          eyebrow: n ? `${f(n)} thermostat` : "Thermostat",
          background: ct(n),
          headline: n ? n.mode === "off" ? "Off" : `${D[n.action]} to ${y(n.target)}` : "No thermostats",
          sub: n ? [`Now ${y(n.current)}`, n.humidity !== null ? `${n.humidity}% humidity` : null].filter(Boolean).join(" · ") : void 0,
          aside: n && n.mode !== "off" ? /* @__PURE__ */ c.jsx(ht, { t: n, ink: "light", vertical: !0 }) : null,
          onClose: i,
          actions: n && t.items.length > 1 ? /* @__PURE__ */ c.jsx(at, { icon: ut, solid: !m, isDisabled: m, onPress: () => void a(n.entityId), children: m ? "Shown on the card" : "Show on the card" }) : null
        }
      ),
      toolbar: t.items.length > 1 && n ? /* @__PURE__ */ c.jsx(O, { label: "Thermostat", value: n.entityId, onChange: h, options: t.items.map((d) => ({ id: d.entityId, label: f(d) })) }) : null,
      children: n ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        n.modes.length > 1 ? /* @__PURE__ */ c.jsx(T, { title: "Mode", plain: !0, children: /* @__PURE__ */ c.jsx(O, { label: `${n.name} mode`, value: n.mode, onChange: l, options: n.modes.map((d) => ({ id: d, label: Nt(d) })) }) }) : null,
        /* @__PURE__ */ c.jsx(vt, { t: n }, n.entityId),
        /* @__PURE__ */ c.jsxs(T, { title: "Readings", children: [
          /* @__PURE__ */ c.jsx(C, { icon: dt, title: "Room temperature", trailing: /* @__PURE__ */ c.jsx("span", { className: "text-sm font-medium tabular-nums", children: y(n.current) }) }),
          n.targetLow !== null && n.targetHigh !== null ? /* @__PURE__ */ c.jsx(C, { icon: k, title: "Keep between", trailing: /* @__PURE__ */ c.jsx("span", { className: "text-sm font-medium tabular-nums", children: `${y(n.targetLow)} – ${y(n.targetHigh)}` }) }) : null,
          n.humidity !== null ? /* @__PURE__ */ c.jsx(C, { icon: rt, title: "Humidity", trailing: /* @__PURE__ */ c.jsxs("span", { className: "text-sm font-medium tabular-nums", children: [
            n.humidity,
            "%"
          ] }) }) : null,
          /* @__PURE__ */ c.jsx(C, { icon: ft, title: "Range", subtitle: `In steps of ${n.step}°`, trailing: /* @__PURE__ */ c.jsx("span", { className: "text-sm font-medium tabular-nums", children: `${y(n.min)} – ${y(n.max)}` }) })
        ] }),
        t.items.length > 1 ? /* @__PURE__ */ c.jsx(T, { title: "All thermostats", children: t.items.map((d) => /* @__PURE__ */ c.jsx(
          C,
          {
            icon: k,
            tone: d.action === "heating" ? "warning" : d.action === "cooling" ? "active" : "default",
            title: f(d),
            subtitle: d.mode === "off" ? "Off" : `${D[d.action]} · set to ${y(d.target)}`,
            trailing: /* @__PURE__ */ c.jsx("span", { className: "text-sm font-medium tabular-nums", children: y(d.current) })
          },
          d.entityId
        )) }) : null
      ] }) : /* @__PURE__ */ c.jsx(ot, { icon: k, title: "No thermostats yet", text: "Climate devices from Home Assistant show up here." })
    }
  );
}
export {
  St as default,
  Nt as modeLabel
};
