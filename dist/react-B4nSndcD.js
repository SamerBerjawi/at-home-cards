import { r as S, j as Me } from "./cards-aXw9WrXM.js";
const zs = S.createContext({});
function Eo(t) {
  const e = S.useRef(null);
  return e.current === null && (e.current = t()), e.current;
}
const Ro = typeof window < "u", Lo = Ro ? S.useLayoutEffect : S.useEffect, tn = /* @__PURE__ */ S.createContext(null);
function en(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function Jt(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
const Q = (t, e, n) => n > e ? e : n < t ? t : n;
function Cn(t, e) {
  return e ? `${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${e}` : t;
}
let Ft = () => {
}, it = () => {
};
var $s;
typeof process < "u" && (($s = process.env) == null ? void 0 : $s.NODE_ENV) !== "production" && (Ft = (t, e, n) => {
  !t && typeof console < "u" && console.warn(Cn(e, n));
}, it = (t, e, n) => {
  if (!t)
    throw new Error(Cn(e, n));
});
const ot = {}, Gs = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t), Hs = (t) => typeof t == "object" && t !== null, _s = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function Xs(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
const z = /* @__NO_SIDE_EFFECTS__ */ (t) => t, Ot = (...t) => t.reduce((e, n) => (s) => n(e(s))), Lt = /* @__NO_SIDE_EFFECTS__ */ (t, e, n) => {
  const s = e - t;
  return s ? (n - t) / s : 1;
};
class nn {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return en(this.subscriptions, e), () => Jt(this.subscriptions, e);
  }
  notify(e, n, s) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1)
        this.subscriptions[0](e, n, s);
      else
        for (let r = 0; r < i; r++) {
          const o = this.subscriptions[r];
          o && o(e, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const W = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, $ = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3, Ys = /* @__NO_SIDE_EFFECTS__ */ (t, e) => e ? t * (1e3 / e) : 0, qs = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t, ko = 1e-7, Bo = 12;
function Io(t, e, n, s, i) {
  let r, o, a = 0;
  do
    o = e + (n - e) / 2, r = qs(o, s, i) - t, r > 0 ? n = o : e = o;
  while (Math.abs(r) > ko && ++a < Bo);
  return o;
}
// @__NO_SIDE_EFFECTS__
function jt(t, e, n, s) {
  if (t === e && n === s)
    return z;
  const i = (r) => Io(r, 0, 1, t, n);
  return (r) => r === 0 || r === 1 ? r : qs(i(r), e, s);
}
const Zs = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2, Js = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => 1 - t(1 - e), Qs = /* @__PURE__ */ jt(0.33, 1.53, 0.69, 0.99), sn = /* @__PURE__ */ Js(Qs), ti = /* @__PURE__ */ Zs(sn), ei = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * sn(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), on = (t) => 1 - Math.sin(Math.acos(t)), ni = /* @__PURE__ */ Js(on), si = /* @__PURE__ */ Zs(on), Fo = /* @__PURE__ */ jt(0.42, 0, 1, 1), Oo = /* @__PURE__ */ jt(0, 0, 0.58, 1), ii = /* @__PURE__ */ jt(0.42, 0, 0.58, 1), jo = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] != "number", oi = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] == "number", Mn = {
  linear: z,
  easeIn: Fo,
  easeInOut: ii,
  easeOut: Oo,
  circIn: on,
  circInOut: si,
  circOut: ni,
  backIn: sn,
  backInOut: ti,
  backOut: Qs,
  anticipate: ei
}, No = (t) => typeof t == "string", Dn = (t) => {
  if (/* @__PURE__ */ oi(t)) {
    it(t.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [e, n, s, i] = t;
    return /* @__PURE__ */ jt(e, n, s, i);
  } else if (No(t))
    return it(Mn[t] !== void 0, `Invalid easing type '${t}'`, "invalid-easing-type"), Mn[t];
  return t;
}, Wt = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function Uo(t) {
  let e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, i = !1;
  const r = /* @__PURE__ */ new WeakSet();
  let o = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function a(u) {
    r.has(u) && (l.schedule(u), t()), u(o);
  }
  const l = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (u, c = !1, h = !1) => {
      const d = h && s ? e : n;
      return c && r.add(u), d.add(u), u;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (u) => {
      n.delete(u), r.delete(u);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (u) => {
      if (o = u, s) {
        i = !0;
        return;
      }
      s = !0;
      const c = e;
      e = n, n = c, e.forEach(a), e.clear(), s = !1, i && (i = !1, l.process(u));
    }
  };
  return l;
}
const Wo = 40;
function ri(t, e) {
  let n = !1, s = !0;
  const i = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, r = () => n = !0, o = Wt.reduce((v, w) => (v[w] = Uo(r), v), {}), { setup: a, read: l, resolveKeyframes: u, preUpdate: c, update: h, preRender: f, render: d, postRender: m } = o, p = () => {
    const v = ot.useManualTiming, w = v ? i.timestamp : performance.now();
    n = !1, v || (i.delta = s ? 1e3 / 60 : Math.max(Math.min(w - i.timestamp, Wo), 1)), i.timestamp = w, i.isProcessing = !0, a.process(i), l.process(i), u.process(i), c.process(i), h.process(i), f.process(i), d.process(i), m.process(i), i.isProcessing = !1, n && e && (s = !1, t(p));
  }, g = () => {
    n = !0, s = !0, i.isProcessing || t(p);
  };
  return { schedule: Wt.reduce((v, w) => {
    const b = o[w];
    return v[w] = (D, V = !1, A = !1) => (n || g(), b.schedule(D, V, A)), v;
  }, {}), cancel: (v) => {
    for (let w = 0; w < Wt.length; w++)
      o[Wt[w]].cancel(v);
  }, state: i, steps: o };
}
const { schedule: M, cancel: rt, state: F, steps: fe } = /* @__PURE__ */ ri(typeof requestAnimationFrame < "u" ? requestAnimationFrame : z, !0);
let Gt;
function Ko() {
  Gt = void 0;
}
const j = {
  now: () => (Gt === void 0 && j.set(F.isProcessing || ot.useManualTiming ? F.timestamp : performance.now()), Gt),
  set: (t) => {
    Gt = t, queueMicrotask(Ko);
  }
}, ai = (t) => (e) => typeof e == "string" && e.startsWith(t), li = /* @__PURE__ */ ai("--"), $o = /* @__PURE__ */ ai("var(--"), rn = (t) => $o(t) ? zo.test(t.split("/*")[0].trim()) : !1, zo = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function En(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const Pt = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, kt = {
  ...Pt,
  transform: (t) => Q(0, 1, t)
}, Kt = {
  ...Pt,
  default: 1
}, Mt = (t) => Math.round(t * 1e5) / 1e5, an = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Go(t) {
  return t == null;
}
const Ho = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, ln = (t, e) => (n) => !!(typeof n == "string" && Ho.test(n) && n.startsWith(t) || e && !Go(n) && Object.prototype.hasOwnProperty.call(n, e)), ui = (t, e, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, r, o, a] = s.match(an);
  return {
    [t]: parseFloat(i),
    [e]: parseFloat(r),
    [n]: parseFloat(o),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, _o = (t) => Q(0, 255, t), de = {
  ...Pt,
  transform: (t) => Math.round(_o(t))
}, ft = {
  test: /* @__PURE__ */ ln("rgb", "red"),
  parse: /* @__PURE__ */ ui("red", "green", "blue"),
  transform: ({ red: t, green: e, blue: n, alpha: s = 1 }) => "rgba(" + de.transform(t) + ", " + de.transform(e) + ", " + de.transform(n) + ", " + Mt(kt.transform(s)) + ")"
};
function Xo(t) {
  let e = "", n = "", s = "", i = "";
  return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), s = t.substring(5, 7), i = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), s = t.substring(3, 4), i = t.substring(4, 5), e += e, n += n, s += s, i += i), {
    red: parseInt(e, 16),
    green: parseInt(n, 16),
    blue: parseInt(s, 16),
    alpha: i ? parseInt(i, 16) / 255 : 1
  };
}
const De = {
  test: /* @__PURE__ */ ln("#"),
  parse: Xo,
  transform: ft.transform
}, Nt = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (e) => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
  parse: parseFloat,
  transform: (e) => `${e}${t}`
}), et = /* @__PURE__ */ Nt("deg"), J = /* @__PURE__ */ Nt("%"), T = /* @__PURE__ */ Nt("px"), Yo = /* @__PURE__ */ Nt("vh"), qo = /* @__PURE__ */ Nt("vw"), Rn = {
  ...J,
  parse: (t) => J.parse(t) / 100,
  transform: (t) => J.transform(t * 100)
}, vt = {
  test: /* @__PURE__ */ ln("hsl", "hue"),
  parse: /* @__PURE__ */ ui("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: e, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(t) + ", " + J.transform(Mt(e)) + ", " + J.transform(Mt(n)) + ", " + Mt(kt.transform(s)) + ")"
}, L = {
  test: (t) => ft.test(t) || De.test(t) || vt.test(t),
  parse: (t) => ft.test(t) ? ft.parse(t) : vt.test(t) ? vt.parse(t) : De.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? ft.transform(t) : vt.transform(t),
  getAnimatableNone: (t) => {
    const e = L.parse(t);
    return e.alpha = 0, L.transform(e);
  }
}, Zo = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Jo(t) {
  var e, n;
  return isNaN(t) && typeof t == "string" && (((e = t.match(an)) == null ? void 0 : e.length) || 0) + (((n = t.match(Zo)) == null ? void 0 : n.length) || 0) > 0;
}
const ci = "number", hi = "color", Qo = "var", tr = "var(", Ln = "${}", er = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function wt(t) {
  const e = t.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let r = 0;
  const a = e.replace(er, (l) => (L.test(l) ? (s.color.push(r), i.push(hi), n.push(L.parse(l))) : l.startsWith(tr) ? (s.var.push(r), i.push(Qo), n.push(l)) : (s.number.push(r), i.push(ci), n.push(parseFloat(l))), ++r, Ln)).split(Ln);
  return { values: n, split: a, indexes: s, types: i };
}
function nr(t) {
  return wt(t).values;
}
function fi({ split: t, types: e }) {
  const n = t.length;
  return (s) => {
    let i = "";
    for (let r = 0; r < n; r++)
      if (i += t[r], s[r] !== void 0) {
        const o = e[r];
        o === ci ? i += Mt(s[r]) : o === hi ? i += L.transform(s[r]) : i += s[r];
      }
    return i;
  };
}
function sr(t) {
  return fi(wt(t));
}
const ir = (t) => typeof t == "number" ? 0 : L.test(t) ? L.getAnimatableNone(t) : t, or = (t, e) => typeof t == "number" ? e != null && e.trim().endsWith("/") ? t : 0 : ir(t);
function rr(t) {
  const e = wt(t);
  return fi(e)(e.values.map((s, i) => or(s, e.split[i])));
}
const _ = {
  test: Jo,
  parse: nr,
  createTransformer: sr,
  getAnimatableNone: rr
};
function me(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function ar({ hue: t, saturation: e, lightness: n, alpha: s }) {
  t /= 360, e /= 100, n /= 100;
  let i = 0, r = 0, o = 0;
  if (!e)
    i = r = o = n;
  else {
    const a = n < 0.5 ? n * (1 + e) : n + e - n * e, l = 2 * n - a;
    i = me(l, a, t + 1 / 3), r = me(l, a, t), o = me(l, a, t - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(r * 255),
    blue: Math.round(o * 255),
    alpha: s
  };
}
function Qt(t, e) {
  return (n) => n > 0 ? e : t;
}
const C = (t, e, n) => t + (e - t) * n, pe = (t, e, n) => {
  const s = t * t, i = n * (e * e - s) + s;
  return i < 0 ? 0 : Math.sqrt(i);
}, lr = [De, ft, vt], ur = (t) => lr.find((e) => e.test(t));
function kn(t) {
  const e = ur(t);
  if (Ft(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !e)
    return !1;
  let n = e.parse(t);
  return e === vt && (n = ar(n)), n;
}
const Bn = (t, e) => {
  const n = kn(t), s = kn(e);
  if (!n || !s)
    return Qt(t, e);
  const i = { ...n };
  return (r) => (i.red = pe(n.red, s.red, r), i.green = pe(n.green, s.green, r), i.blue = pe(n.blue, s.blue, r), i.alpha = C(n.alpha, s.alpha, r), ft.transform(i));
}, Ee = /* @__PURE__ */ new Set(["none", "hidden"]);
function cr(t, e) {
  return Ee.has(t) ? (n) => n <= 0 ? t : e : (n) => n >= 1 ? e : t;
}
function hr(t, e) {
  return (n) => C(t, e, n);
}
function un(t) {
  return typeof t == "number" ? hr : typeof t == "string" ? rn(t) ? Qt : L.test(t) ? Bn : mr : Array.isArray(t) ? di : typeof t == "object" ? L.test(t) ? Bn : fr : Qt;
}
function di(t, e) {
  const n = [...t], s = n.length, i = t.map((r, o) => un(r)(r, e[o]));
  return (r) => {
    for (let o = 0; o < s; o++)
      n[o] = i[o](r);
    return n;
  };
}
function fr(t, e) {
  const n = { ...t, ...e }, s = {};
  for (const i in n)
    t[i] !== void 0 && e[i] !== void 0 && (s[i] = un(t[i])(t[i], e[i]));
  return (i) => {
    for (const r in s)
      n[r] = s[r](i);
    return n;
  };
}
function dr(t, e) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < e.values.length; i++) {
    const r = e.types[i], o = t.indexes[r][s[r]], a = t.values[o] ?? 0;
    n[i] = a, s[r]++;
  }
  return n;
}
const mr = (t, e) => {
  const n = _.createTransformer(e), s = wt(t), i = wt(e);
  return s.indexes.var.length === i.indexes.var.length && s.indexes.color.length === i.indexes.color.length && s.indexes.number.length >= i.indexes.number.length ? Ee.has(t) && !i.values.length || Ee.has(e) && !s.values.length ? cr(t, e) : Ot(di(dr(s, i), i.values), n) : (Ft(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Qt(t, e));
};
function mi(t, e, n) {
  return typeof t == "number" && typeof e == "number" && typeof n == "number" ? C(t, e, n) : un(t)(t, e);
}
const pr = (t) => {
  const e = ({ timestamp: n }) => t(n);
  return {
    start: (n = !0) => M.update(e, n),
    stop: () => rt(e),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => F.isProcessing ? F.timestamp : j.now()
  };
}, pi = (t, e, n = 10) => {
  let s = "";
  const i = Math.max(Math.round(e / n), 2);
  for (let r = 0; r < i; r++)
    s += Math.round(t(r / (i - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, te = 2e4;
function cn(t) {
  let e = 0;
  const n = 50;
  let s = t.next(e);
  for (; !s.done && e < te; )
    e += n, s = t.next(e);
  return e >= te ? 1 / 0 : e;
}
function gr(t, e = 100, n) {
  const s = n({ ...t, keyframes: [0, e] }), i = Math.min(cn(s), te);
  return {
    type: "keyframes",
    ease: (r) => s.next(i * r).value / e,
    duration: /* @__PURE__ */ $(i)
  };
}
const E = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
};
function Re(t, e) {
  return t * Math.sqrt(1 - e * e);
}
const yr = 12;
function vr(t, e, n) {
  let s = n;
  for (let i = 1; i < yr; i++)
    s = s - t(s) / e(s);
  return s;
}
const ge = 1e-3;
function xr({ duration: t = E.duration, bounce: e = E.bounce, velocity: n = E.velocity, mass: s = E.mass }) {
  let i, r;
  Ft(t <= /* @__PURE__ */ W(E.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let o = 1 - e;
  o = Q(E.minDamping, E.maxDamping, o), t = Q(E.minDuration, E.maxDuration, /* @__PURE__ */ $(t)), o < 1 ? (i = (u) => {
    const c = u * o, h = c * t, f = c - n, d = Re(u, o), m = Math.exp(-h);
    return ge - f / d * m;
  }, r = (u) => {
    const h = u * o * t, f = h * n + n, d = Math.pow(o, 2) * Math.pow(u, 2) * t, m = Math.exp(-h), p = Re(Math.pow(u, 2), o);
    return (-i(u) + ge > 0 ? -1 : 1) * ((f - d) * m) / p;
  }) : (i = (u) => {
    const c = Math.exp(-u * t), h = (u - n) * t + 1;
    return -ge + c * h;
  }, r = (u) => {
    const c = Math.exp(-u * t), h = (n - u) * (t * t);
    return c * h;
  });
  const a = 5 / t, l = vr(i, r, a);
  if (t = /* @__PURE__ */ W(t), isNaN(l))
    return {
      stiffness: E.stiffness,
      damping: E.damping,
      duration: t
    };
  {
    const u = Math.pow(l, 2) * s;
    return {
      stiffness: u,
      damping: o * 2 * Math.sqrt(s * u),
      duration: t
    };
  }
}
const Tr = ["duration", "bounce"], wr = ["stiffness", "damping", "mass"];
function In(t, e) {
  return e.some((n) => t[n] !== void 0);
}
function Sr(t) {
  let e = {
    velocity: E.velocity,
    stiffness: E.stiffness,
    damping: E.damping,
    mass: E.mass,
    isResolvedFromDuration: !1,
    ...t
  };
  if (!In(t, wr) && In(t, Tr))
    if (e.velocity = 0, t.visualDuration) {
      const n = t.visualDuration, s = 2 * Math.PI / (n * 1.2), i = s * s, r = 2 * Q(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(i);
      e = {
        ...e,
        mass: E.mass,
        stiffness: i,
        damping: r
      };
    } else {
      const n = xr({ ...t, velocity: 0 });
      e = {
        ...e,
        ...n,
        mass: E.mass
      }, e.isResolvedFromDuration = !0;
    }
  return e;
}
function ee(t = E.visualDuration, e = E.bounce) {
  const n = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: e
  } : t;
  let { restSpeed: s, restDelta: i } = n;
  const r = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], a = { done: !1, value: r }, { stiffness: l, damping: u, mass: c, duration: h, velocity: f, isResolvedFromDuration: d } = Sr({
    ...n,
    velocity: -/* @__PURE__ */ $(n.velocity || 0)
  }), m = f || 0, p = u / (2 * Math.sqrt(l * c)), g = o - r, y = /* @__PURE__ */ $(Math.sqrt(l / c)), x = Math.abs(g) < 5;
  s || (s = x ? E.restSpeed.granular : E.restSpeed.default), i || (i = x ? E.restDelta.granular : E.restDelta.default);
  let v, w, b, D, V, A;
  if (p < 1)
    b = Re(y, p), D = (m + p * y * g) / b, v = (P) => {
      const R = Math.exp(-p * y * P);
      return o - R * (D * Math.sin(b * P) + g * Math.cos(b * P));
    }, V = p * y * D + g * b, A = p * y * g - D * b, w = (P) => Math.exp(-p * y * P) * (V * Math.sin(b * P) + A * Math.cos(b * P));
  else if (p === 1) {
    v = (R) => o - Math.exp(-y * R) * (g + (m + y * g) * R);
    const P = m + y * g;
    w = (R) => Math.exp(-y * R) * (y * P * R - m);
  } else {
    const P = y * Math.sqrt(p * p - 1);
    v = (X) => {
      const tt = Math.exp(-p * y * X), Y = Math.min(P * X, 300);
      return o - tt * ((m + p * y * g) * Math.sinh(Y) + P * g * Math.cosh(Y)) / P;
    };
    const R = (m + p * y * g) / P, U = p * y * R - g * P, lt = p * y * g - R * P;
    w = (X) => {
      const tt = Math.exp(-p * y * X), Y = Math.min(P * X, 300);
      return tt * (U * Math.sinh(Y) + lt * Math.cosh(Y));
    };
  }
  const B = {
    calculatedDuration: d && h || null,
    velocity: (P) => /* @__PURE__ */ W(w(P)),
    next: (P) => {
      if (!d && p < 1) {
        const U = Math.exp(-p * y * P), lt = Math.sin(b * P), X = Math.cos(b * P), tt = o - U * (D * lt + g * X), Y = /* @__PURE__ */ W(U * (V * lt + A * X));
        return a.done = Math.abs(Y) <= s && Math.abs(o - tt) <= i, a.value = a.done ? o : tt, a;
      }
      const R = v(P);
      if (d)
        a.done = P >= h;
      else {
        const U = /* @__PURE__ */ W(w(P));
        a.done = Math.abs(U) <= s && Math.abs(o - R) <= i;
      }
      return a.value = a.done ? o : R, a;
    },
    toString: () => {
      const P = Math.min(cn(B), te), R = pi((U) => B.next(P * U).value, P, 30);
      return P + "ms " + R;
    },
    toTransition: () => {
    }
  };
  return B;
}
ee.applyToOptions = (t) => {
  const e = gr(t, 100, ee);
  return t.ease = e.ease, t.duration = /* @__PURE__ */ W(e.duration), t.type = "keyframes", t;
};
const Pr = 5;
function gi(t, e, n) {
  const s = Math.max(e - Pr, 0);
  return /* @__PURE__ */ Ys(n - t(s), e - s);
}
function Le({ keyframes: t, velocity: e = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: r = 500, modifyTarget: o, min: a, max: l, restDelta: u = 0.5, restSpeed: c }) {
  const h = t[0], f = {
    done: !1,
    value: h
  }, d = (A) => a !== void 0 && A < a || l !== void 0 && A > l, m = (A) => a === void 0 ? l : l === void 0 || Math.abs(a - A) < Math.abs(l - A) ? a : l;
  let p = n * e;
  const g = h + p, y = o === void 0 ? g : o(g);
  y !== g && (p = y - h);
  const x = (A) => -p * Math.exp(-A / s), v = (A) => y + x(A), w = (A) => {
    const B = x(A), P = v(A);
    f.done = Math.abs(B) <= u, f.value = f.done ? y : P;
  };
  let b, D;
  const V = (A) => {
    d(f.value) && (b = A, D = ee({
      keyframes: [f.value, m(f.value)],
      velocity: gi(v, A, f.value),
      // TODO: This should be passing * 1000
      damping: i,
      stiffness: r,
      restDelta: u,
      restSpeed: c
    }));
  };
  return V(0), {
    calculatedDuration: null,
    next: (A) => {
      let B = !1;
      return !D && b === void 0 && (B = !0, w(A), V(A)), b !== void 0 && A >= b ? D.next(A - b) : (!B && w(A), f);
    }
  };
}
function br(t, e, n) {
  const s = [], i = n || ot.mix || mi, r = t.length - 1;
  for (let o = 0; o < r; o++) {
    let a = i(t[o], t[o + 1]);
    if (e) {
      const l = Array.isArray(e) ? e[o] || z : e;
      a = Ot(l, a);
    }
    s.push(a);
  }
  return s;
}
function Ar(t, e, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const r = t.length;
  if (it(r === e.length, "Both input and output ranges must be the same length", "range-length"), r === 1)
    return () => e[0];
  if (r === 2 && e[0] === e[1])
    return () => e[1];
  const o = t[0] === t[1];
  t[0] > t[r - 1] && (t = [...t].reverse(), e = [...e].reverse());
  const a = br(e, s, i), l = a.length, u = (c) => {
    if (o && c < t[0])
      return e[0];
    let h = 0;
    if (l > 1)
      for (; h < t.length - 2 && !(c < t[h + 1]); h++)
        ;
    const f = /* @__PURE__ */ Lt(t[h], t[h + 1], c);
    return a[h](f);
  };
  return n ? (c) => u(Q(t[0], t[r - 1], c)) : u;
}
function Vr(t, e) {
  const n = t[t.length - 1];
  for (let s = 1; s <= e; s++) {
    const i = /* @__PURE__ */ Lt(0, e, s);
    t.push(C(n, 1, i));
  }
}
function Cr(t) {
  const e = [0];
  return Vr(e, t.length - 1), e;
}
function Mr(t, e) {
  return t.map((n) => n * e);
}
function Dr(t, e) {
  return t.map(() => e || ii).splice(0, t.length - 1);
}
function Dt({ duration: t = 300, keyframes: e, times: n, ease: s = "easeInOut" }) {
  const i = /* @__PURE__ */ jo(s) ? s.map(Dn) : Dn(s), r = {
    done: !1,
    value: e[0]
  }, o = Mr(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === e.length ? n : Cr(e),
    t
  ), a = Ar(o, e, {
    ease: Array.isArray(i) ? i : Dr(e, i)
  });
  return {
    calculatedDuration: t,
    next: (l) => (r.value = a(l), r.done = l >= t, r)
  };
}
const Er = (t) => t !== null;
function le(t, { repeat: e, repeatType: n = "loop" }, s, i = 1) {
  const r = t.filter(Er), a = i < 0 || e && n !== "loop" && e % 2 === 1 ? 0 : r.length - 1;
  return !a || s === void 0 ? r[a] : s;
}
const Rr = {
  decay: Le,
  inertia: Le,
  tween: Dt,
  keyframes: Dt,
  spring: ee
};
function yi(t) {
  typeof t.type == "string" && (t.type = Rr[t.type]);
}
class hn {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((e) => {
      this.resolve = e;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(e, n) {
    return this.finished.then(e, n);
  }
}
const Lr = (t) => t / 100;
class ne extends hn {
  constructor(e) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var s, i;
      const { motionValue: n } = this.options;
      n && n.updatedAt !== j.now() && this.tick(j.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (i = (s = this.options).onStop) == null || i.call(s));
    }, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: e } = this;
    yi(e);
    const { type: n = Dt, repeat: s = 0, repeatDelay: i = 0, repeatType: r, velocity: o = 0 } = e;
    let { keyframes: a } = e;
    const l = n || Dt;
    l !== Dt && typeof a[0] != "number" && (this.mixKeyframes = Ot(Lr, mi(a[0], a[1])), a = [0, 100]);
    const u = l({ ...e, keyframes: a });
    r === "mirror" && (this.mirroredGenerator = l({
      ...e,
      keyframes: [...a].reverse(),
      velocity: -o
    })), u.calculatedDuration === null && (u.calculatedDuration = cn(u));
    const { calculatedDuration: c } = u;
    this.calculatedDuration = c, this.resolvedDuration = c + i, this.totalDuration = this.resolvedDuration * (s + 1) - i, this.generator = u;
  }
  updateTime(e) {
    const n = Math.round(e - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(e, n = !1) {
    const { generator: s, totalDuration: i, mixKeyframes: r, mirroredGenerator: o, resolvedDuration: a, calculatedDuration: l } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: u = 0, keyframes: c, repeat: h, repeatType: f, repeatDelay: d, type: m, onUpdate: p, finalKeyframe: g } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - i / this.speed, this.startTime)), n ? this.currentTime = e : this.updateTime(e);
    const y = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1), x = this.playbackSpeed >= 0 ? y < 0 : y > i;
    this.currentTime = Math.max(y, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
    let v = this.currentTime, w = s;
    if (h) {
      const A = Math.min(this.currentTime, i) / a;
      let B = Math.floor(A), P = A % 1;
      !P && A >= 1 && (P = 1), P === 1 && B--, B = Math.min(B, h + 1), !!(B % 2) && (f === "reverse" ? (P = 1 - P, d && (P -= d / a)) : f === "mirror" && (w = o)), v = Q(0, 1, P) * a;
    }
    let b;
    x ? (this.delayState.value = c[0], b = this.delayState) : b = w.next(v), r && !x && (b.value = r(b.value));
    let { done: D } = b;
    !x && l !== null && (D = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
    const V = this.holdTime === null && (this.state === "finished" || this.state === "running" && D);
    return V && m !== Le && (b.value = le(c, this.options, g, this.speed)), p && p(b.value), V && this.finish(), b;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(e, n) {
    return this.finished.then(e, n);
  }
  get duration() {
    return /* @__PURE__ */ $(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ $(e);
  }
  get time() {
    return /* @__PURE__ */ $(this.currentTime);
  }
  set time(e) {
    e = /* @__PURE__ */ W(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const e = this.currentTime;
    if (e <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(e);
    const n = this.generator.next(e).value;
    return gi((s) => this.generator.next(s).value, e, n);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(e) {
    const n = this.playbackSpeed !== e;
    n && this.driver && this.updateTime(j.now()), this.playbackSpeed = e, n && this.driver && (this.time = /* @__PURE__ */ $(this.currentTime));
  }
  play() {
    var i, r;
    if (this.isStopped)
      return;
    const { driver: e = pr, startTime: n } = this.options;
    this.driver || (this.driver = e((o) => this.tick(o))), (r = (i = this.options).onPlay) == null || r.call(i);
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime || (this.startTime = n ?? s), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(j.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var e, n;
    this.notifyFinished(), this.teardown(), this.state = "finished", (n = (e = this.options).onComplete) == null || n.call(e);
  }
  cancel() {
    var e, n;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (n = (e = this.options).onCancel) == null || n.call(e);
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(e) {
    return this.startTime = 0, this.tick(e, !0);
  }
  attachTimeline(e) {
    var n;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (n = this.driver) == null || n.stop(), e.observe(this);
  }
}
function kr(t) {
  for (let e = 1; e < t.length; e++)
    t[e] ?? (t[e] = t[e - 1]);
}
const dt = (t) => t * 180 / Math.PI, ke = (t) => {
  const e = dt(Math.atan2(t[1], t[0]));
  return Be(e);
}, Br = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: ke,
  rotateZ: ke,
  skewX: (t) => dt(Math.atan(t[1])),
  skewY: (t) => dt(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, Be = (t) => (t = t % 360, t < 0 && (t += 360), t), Fn = ke, On = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), jn = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), Ir = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: On,
  scaleY: jn,
  scale: (t) => (On(t) + jn(t)) / 2,
  rotateX: (t) => Be(dt(Math.atan2(t[6], t[5]))),
  rotateY: (t) => Be(dt(Math.atan2(-t[2], t[0]))),
  rotateZ: Fn,
  rotate: Fn,
  skewX: (t) => dt(Math.atan(t[4])),
  skewY: (t) => dt(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function Ie(t) {
  return t.includes("scale") ? 1 : 0;
}
function Fe(t, e) {
  if (!t || t === "none")
    return Ie(e);
  const n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, i;
  if (n)
    s = Ir, i = n;
  else {
    const a = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = Br, i = a;
  }
  if (!i)
    return Ie(e);
  const r = s[e], o = i[1].split(",").map(Or);
  return typeof r == "function" ? r(o) : o[r];
}
const Fr = (t, e) => {
  const { transform: n = "none" } = getComputedStyle(t);
  return Fe(n, e);
};
function Or(t) {
  return parseFloat(t.trim());
}
const bt = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], At = /* @__PURE__ */ new Set([...bt, "pathRotation"]), Nn = (t) => t === Pt || t === T, jr = /* @__PURE__ */ new Set(["x", "y", "z"]), Nr = bt.filter((t) => !jr.has(t));
function Ur(t) {
  const e = [];
  return Nr.forEach((n) => {
    const s = t.getValue(n);
    s !== void 0 && (e.push([n, s.get()]), s.set(n.startsWith("scale") ? 1 : 0));
  }), e;
}
const st = {
  // Dimensions
  width: ({ x: t }, { paddingLeft: e = "0", paddingRight: n = "0", boxSizing: s }) => {
    const i = t.max - t.min;
    return s === "border-box" ? i : i - parseFloat(e) - parseFloat(n);
  },
  height: ({ y: t }, { paddingTop: e = "0", paddingBottom: n = "0", boxSizing: s }) => {
    const i = t.max - t.min;
    return s === "border-box" ? i : i - parseFloat(e) - parseFloat(n);
  },
  top: (t, { top: e }) => parseFloat(e),
  left: (t, { left: e }) => parseFloat(e),
  bottom: ({ y: t }, { top: e }) => parseFloat(e) + (t.max - t.min),
  right: ({ x: t }, { left: e }) => parseFloat(e) + (t.max - t.min),
  // Transform
  x: (t, { transform: e }) => Fe(e, "x"),
  y: (t, { transform: e }) => Fe(e, "y")
};
st.translateX = st.x;
st.translateY = st.y;
const mt = /* @__PURE__ */ new Set();
let Oe = !1, je = !1, Ne = !1;
function vi() {
  if (je) {
    const t = Array.from(mt).filter((s) => s.needsMeasurement), e = new Set(t.map((s) => s.element)), n = /* @__PURE__ */ new Map();
    e.forEach((s) => {
      const i = Ur(s);
      i.length && (n.set(s, i), s.render());
    }), t.forEach((s) => s.measureInitialState()), e.forEach((s) => {
      s.render();
      const i = n.get(s);
      i && i.forEach(([r, o]) => {
        var a;
        (a = s.getValue(r)) == null || a.set(o);
      });
    }), t.forEach((s) => s.measureEndState()), t.forEach((s) => {
      s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
    });
  }
  je = !1, Oe = !1, mt.forEach((t) => t.complete(Ne)), mt.clear();
}
function xi() {
  mt.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (je = !0);
  });
}
function Wr() {
  Ne = !0, xi(), vi(), Ne = !1;
}
class fn {
  constructor(e, n, s, i, r, o = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = n, this.name = s, this.motionValue = i, this.element = r, this.isAsync = o;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (mt.add(this), Oe || (Oe = !0, M.read(xi), M.resolveKeyframes(vi))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, name: n, element: s, motionValue: i } = this;
    if (e[0] === null) {
      const r = i == null ? void 0 : i.get(), o = e[e.length - 1];
      if (r !== void 0)
        e[0] = r;
      else if (s && n) {
        const a = s.readValue(n, o);
        a != null && (e[0] = a);
      }
      e[0] === void 0 && (e[0] = o), i && r === void 0 && i.set(e[0]);
    }
    kr(e);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(e = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), mt.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (mt.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const Kr = (t) => t.startsWith("--");
function Ti(t, e, n) {
  Kr(e) ? t.style.setProperty(e, n) : t.style[e] = n;
}
const $r = {};
function wi(t, e) {
  const n = /* @__PURE__ */ Xs(t);
  return () => $r[e] ?? n();
}
const zr = /* @__PURE__ */ wi(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Si = /* @__PURE__ */ wi(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Ct = ([t, e, n, s]) => `cubic-bezier(${t}, ${e}, ${n}, ${s})`, Un = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Ct([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Ct([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Ct([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Ct([0.33, 1.53, 0.69, 0.99])
};
function Pi(t, e) {
  if (t)
    return typeof t == "function" ? Si() ? pi(t, e) : "ease-out" : /* @__PURE__ */ oi(t) ? Ct(t) : Array.isArray(t) ? t.map((n) => Pi(n, e) || Un.easeOut) : Un[t];
}
function Gr(t, e, n, { delay: s = 0, duration: i = 300, repeat: r = 0, repeatType: o = "loop", ease: a = "easeOut", times: l } = {}, u = void 0) {
  const c = {
    [e]: n
  };
  l && (c.offset = l);
  const h = Pi(a, i);
  Array.isArray(h) && (c.easing = h);
  const f = {
    delay: s,
    duration: i,
    easing: Array.isArray(h) ? "linear" : h,
    fill: "both",
    iterations: r + 1,
    direction: o === "reverse" ? "alternate" : "normal"
  };
  return u && (f.pseudoElement = u), t.animate(c, f);
}
function bi(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function Hr({ type: t, ...e }) {
  return bi(t) && Si() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e);
}
class Ai extends hn {
  constructor(e) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e)
      return;
    const { element: n, name: s, keyframes: i, pseudoElement: r, allowFlatten: o = !1, finalKeyframe: a, onComplete: l } = e;
    this.isPseudoElement = !!r, this.allowFlatten = o, this.options = e, it(typeof e.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const u = Hr(e);
    this.animation = Gr(n, s, i, u, r), u.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !r) {
        const c = le(i, this.options, a, this.speed);
        this.updateMotionValue && this.updateMotionValue(c), Ti(n, s, c), this.animation.cancel();
      }
      l == null || l(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var e, n;
    (n = (e = this.animation).finish) == null || n.call(e);
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: e } = this;
    e === "idle" || e === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    var n, s, i;
    const e = (n = this.options) == null ? void 0 : n.element;
    !this.isPseudoElement && (e != null && e.isConnected) && ((i = (s = this.animation).commitStyles) == null || i.call(s));
  }
  get duration() {
    var n, s;
    const e = ((s = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : s.call(n).duration) || 0;
    return /* @__PURE__ */ $(Number(e));
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ $(e);
  }
  get time() {
    return /* @__PURE__ */ $(Number(this.animation.currentTime) || 0);
  }
  set time(e) {
    const n = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ W(e), n && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(e) {
    e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(e) {
    this.manualStartTime = this.animation.startTime = e;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: e, rangeStart: n, rangeEnd: s, observe: i }) {
    var r;
    return this.allowFlatten && ((r = this.animation.effect) == null || r.updateTiming({ easing: "linear" })), this.animation.onfinish = null, e && zr() ? (this.animation.timeline = e, n && (this.animation.rangeStart = n), s && (this.animation.rangeEnd = s), z) : i(this);
  }
}
const Vi = {
  anticipate: ei,
  backInOut: ti,
  circInOut: si
};
function _r(t) {
  return t in Vi;
}
function Xr(t) {
  typeof t.ease == "string" && _r(t.ease) && (t.ease = Vi[t.ease]);
}
const ye = 10;
class Yr extends Ai {
  constructor(e) {
    Xr(e), yi(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(e) {
    const { motionValue: n, onUpdate: s, onComplete: i, element: r, ...o } = this.options;
    if (!n)
      return;
    if (e !== void 0) {
      n.set(e);
      return;
    }
    const a = new ne({
      ...o,
      autoplay: !1
    }), l = Math.max(ye, j.now() - this.startTime), u = Q(0, ye, l - ye), c = a.sample(l).value, { name: h } = this.options;
    r && h && Ti(r, h, c), n.setWithVelocity(a.sample(Math.max(0, l - u)).value, c, u), a.stop();
  }
}
const Wn = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(_.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function qr(t) {
  const e = t[0];
  if (t.length === 1)
    return !0;
  for (let n = 0; n < t.length; n++)
    if (t[n] !== e)
      return !0;
}
function Zr(t, e, n, s) {
  const i = t[0];
  if (i === null)
    return !1;
  if (e === "display" || e === "visibility")
    return !0;
  const r = t[t.length - 1], o = Wn(i, e), a = Wn(r, e);
  return Ft(o === a, `You are trying to animate ${e} from "${i}" to "${r}". "${o ? r : i}" is not an animatable value.`, "value-not-animatable"), !o || !a ? !1 : qr(t) || (n === "spring" || bi(n)) && s;
}
function Ue(t) {
  t.duration = 0, t.type = "keyframes";
}
const Ci = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), Jr = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function Qr(t) {
  for (let e = 0; e < t.length; e++)
    if (typeof t[e] == "string" && Jr.test(t[e]))
      return !0;
  return !1;
}
const ta = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), ea = /* @__PURE__ */ Xs(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function na(t) {
  var h;
  const { motionValue: e, name: n, repeatDelay: s, repeatType: i, damping: r, type: o, keyframes: a } = t, l = (h = e == null ? void 0 : e.owner) == null ? void 0 : h.current;
  if (!(l instanceof HTMLElement) && !(l instanceof SVGElement))
    return !1;
  const { onUpdate: u, transformTemplate: c } = e.owner.getProps();
  return ea() && n && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Ci.has(n) || ta.has(n) && Qr(a)) && (n !== "transform" || !c) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !u && !s && i !== "mirror" && r !== 0 && o !== "inertia";
}
const sa = 40;
class ia extends hn {
  constructor({ autoplay: e = !0, delay: n = 0, type: s = "keyframes", repeat: i = 0, repeatDelay: r = 0, repeatType: o = "loop", keyframes: a, name: l, motionValue: u, element: c, ...h }) {
    var m;
    super(), this.stop = () => {
      var p, g;
      this._animation && (this._animation.stop(), (p = this.stopTimeline) == null || p.call(this)), (g = this.keyframeResolver) == null || g.cancel();
    }, this.createdAt = j.now();
    const f = {
      autoplay: e,
      delay: n,
      type: s,
      repeat: i,
      repeatDelay: r,
      repeatType: o,
      name: l,
      motionValue: u,
      element: c,
      ...h
    }, d = (c == null ? void 0 : c.KeyframeResolver) || fn;
    this.keyframeResolver = new d(a, (p, g, y) => this.onKeyframesResolved(p, g, f, !y), l, u, c), (m = this.keyframeResolver) == null || m.scheduleResolve();
  }
  onKeyframesResolved(e, n, s, i) {
    var y, x;
    this.keyframeResolver = void 0;
    const { name: r, type: o, velocity: a, delay: l, isHandoff: u, onUpdate: c } = s;
    this.resolvedAt = j.now();
    let h = !0;
    Zr(e, r, o, a) || (h = !1, (ot.instantAnimations || !l) && (c == null || c(le(e, s, n))), e[0] = e[e.length - 1], Ue(s), s.repeat = 0);
    const d = {
      startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > sa ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: n,
      ...s,
      keyframes: e
    }, m = h && !u && na(d), p = (x = (y = d.motionValue) == null ? void 0 : y.owner) == null ? void 0 : x.current;
    let g;
    if (m)
      try {
        g = new Yr({
          ...d,
          element: p
        });
      } catch {
        g = new ne(d);
      }
    else
      g = new ne(d);
    g.finished.then(() => {
      this.notifyFinished();
    }).catch(z), this.pendingTimeline && (this.stopTimeline = g.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = g;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(e, n) {
    return this.finished.finally(e).then(() => {
    });
  }
  get animation() {
    var e;
    return this._animation || ((e = this.keyframeResolver) == null || e.resume(), Wr()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(e) {
    this.animation.time = e;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(e) {
    this.animation.speed = e;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(e) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var e;
    this._animation && this.animation.cancel(), (e = this.keyframeResolver) == null || e.cancel();
  }
}
function Mi(t, e, n, s = 0, i = 1) {
  const r = Array.from(t).sort((u, c) => u.sortNodePosition(c)).indexOf(e), o = t.size, a = (o - 1) * s;
  return typeof n == "function" ? n(r, o) : i === 1 ? r * s : a - r * s;
}
const Kn = 30, oa = (t) => !isNaN(parseFloat(t));
class ra {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(e, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      var r;
      const i = j.now();
      if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && ((r = this.events.change) == null || r.notify(this.current), this.dependents))
        for (const o of this.dependents)
          o.dirty();
    }, this.hasAnimated = !1, this.setCurrent(e), this.owner = n.owner;
  }
  setCurrent(e) {
    this.current = e, this.updatedAt = j.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = oa(this.current));
  }
  setPrevFrameValue(e = this.current) {
    this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(e) {
    return this.on("change", e);
  }
  on(e, n) {
    this.events[e] || (this.events[e] = new nn());
    const s = this.events[e].add(n);
    return e === "change" ? () => {
      s(), M.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : s;
  }
  clearListeners() {
    for (const e in this.events)
      this.events[e].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(e, n) {
    this.passiveEffect = e, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(e) {
    this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
  }
  setWithVelocity(e, n, s) {
    this.set(n), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(e, n = !0) {
    this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    var e;
    (e = this.events.change) == null || e.notify(this.current);
  }
  addDependent(e) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(e);
  }
  removeDependent(e) {
    this.dependents && this.dependents.delete(e);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const e = j.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Kn)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Kn);
    return /* @__PURE__ */ Ys(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(e) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = !0, this.animation = e(n), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var e, n;
    (e = this.dependents) == null || e.clear(), (n = this.events.destroy) == null || n.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function St(t, e) {
  return new ra(t, e);
}
function Di(t, e) {
  if (t != null && t.inherit && e) {
    const { inherit: n, ...s } = t;
    return { ...e, ...s };
  }
  return t;
}
function dn(t, e) {
  const n = (t == null ? void 0 : t[e]) ?? (t == null ? void 0 : t.default) ?? t;
  return n !== t ? Di(n, t) : n;
}
const aa = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, la = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), ua = {
  type: "keyframes",
  duration: 0.8
}, ca = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, ha = (t, { keyframes: e }) => e.length > 2 ? ua : At.has(t) ? t.startsWith("scale") ? la(e[1]) : aa : ca, fa = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed"
]);
function da(t) {
  for (const e in t)
    if (!fa.has(e))
      return !0;
  return !1;
}
const mn = (t, e, n, s = {}, i, r) => (o) => {
  const a = dn(s, t) || {}, l = a.delay || s.delay || 0;
  let { elapsed: u = 0 } = s;
  u = u - /* @__PURE__ */ W(l);
  const c = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: e.getVelocity(),
    ...a,
    delay: -u,
    onUpdate: (f) => {
      e.set(f), a.onUpdate && a.onUpdate(f);
    },
    onComplete: () => {
      o(), a.onComplete && a.onComplete();
    },
    name: t,
    motionValue: e,
    element: r ? void 0 : i
  };
  da(a) || Object.assign(c, ha(t, c)), c.duration && (c.duration = /* @__PURE__ */ W(c.duration)), c.repeatDelay && (c.repeatDelay = /* @__PURE__ */ W(c.repeatDelay)), c.from !== void 0 && (c.keyframes[0] = c.from);
  let h = !1;
  if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (Ue(c), c.delay === 0 && (h = !0)), (ot.instantAnimations || ot.skipAnimations || i != null && i.shouldSkipAnimations || a.skipAnimations) && (h = !0, Ue(c), c.delay = 0), c.allowFlatten = !a.type && !a.ease, h && !r && e.get() !== void 0) {
    const f = le(c.keyframes, a);
    if (f !== void 0) {
      M.update(() => {
        c.onUpdate(f), c.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new ne(c) : new ia(c);
}, ma = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function pa(t) {
  const e = ma.exec(t);
  if (!e)
    return [,];
  const [, n, s, i] = e;
  return [`--${n ?? s}`, i];
}
const ga = 4;
function Ei(t, e, n = 1) {
  it(n <= ga, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [s, i] = pa(t);
  if (!s)
    return;
  const r = window.getComputedStyle(e).getPropertyValue(s);
  if (r) {
    const o = r.trim();
    return Gs(o) ? parseFloat(o) : o;
  }
  return rn(i) ? Ei(i, e, n + 1) : i;
}
function $n(t) {
  const e = [{}, {}];
  return t == null || t.values.forEach((n, s) => {
    e[0][s] = n.get(), e[1][s] = n.getVelocity();
  }), e;
}
function pn(t, e, n, s) {
  if (typeof e == "function") {
    const [i, r] = $n(s);
    e = e(n !== void 0 ? n : t.custom, i, r);
  }
  if (typeof e == "string" && (e = t.variants && t.variants[e]), typeof e == "function") {
    const [i, r] = $n(s);
    e = e(n !== void 0 ? n : t.custom, i, r);
  }
  return e;
}
function pt(t, e, n) {
  const s = t.getProps();
  return pn(s, e, n !== void 0 ? n : s.custom, t);
}
const Ri = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...bt
]), We = (t) => Array.isArray(t);
function ya(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, St(n));
}
function va(t) {
  return We(t) ? t[t.length - 1] || 0 : t;
}
function xa(t, e) {
  const n = pt(t, e);
  let { transitionEnd: s = {}, transition: i = {}, ...r } = n || {};
  r = { ...r, ...s };
  for (const o in r) {
    const a = va(r[o]);
    ya(t, o, a);
  }
}
const O = (t) => !!(t && t.getVelocity);
function Ta(t) {
  return !!(O(t) && t.add);
}
function Ke(t, e) {
  const n = t.getValue("willChange");
  if (Ta(n))
    return n.add(e);
  if (!n && ot.WillChange) {
    const s = new ot.WillChange("auto");
    t.addValue("willChange", s), s.add(e);
  }
}
function gn(t) {
  return t.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
const wa = "framerAppearId", Li = "data-" + gn(wa);
function ki(t) {
  return t.props[Li];
}
function Sa({ protectedKeys: t, needsAnimating: e }, n) {
  const s = t.hasOwnProperty(n) && e[n] !== !0;
  return e[n] = !1, s;
}
function Bi(t, e, { delay: n = 0, transitionOverride: s, type: i } = {}) {
  let { transition: r, transitionEnd: o, ...a } = e;
  const l = t.getDefaultTransition();
  r = r ? Di(r, l) : l;
  const u = r == null ? void 0 : r.reduceMotion, c = r == null ? void 0 : r.skipAnimations;
  s && (r = s);
  const h = [], f = i && t.animationState && t.animationState.getState()[i], d = r == null ? void 0 : r.path;
  d && d.animateVisualElement(t, a, r, n, h);
  for (const m in a) {
    const p = t.getValue(m, t.latestValues[m] ?? null), g = a[m];
    if (g === void 0 || f && Sa(f, m))
      continue;
    const y = {
      delay: n,
      ...dn(r || {}, m)
    };
    c && (y.skipAnimations = !0);
    const x = p.get();
    if (x !== void 0 && !p.isAnimating() && !Array.isArray(g) && g === x && !y.velocity) {
      M.update(() => p.set(g));
      continue;
    }
    let v = !1;
    if (window.MotionHandoffAnimation) {
      const D = ki(t);
      if (D) {
        const V = window.MotionHandoffAnimation(D, m, M);
        V !== null && (y.startTime = V, v = !0);
      }
    }
    Ke(t, m);
    const w = u ?? t.shouldReduceMotion;
    p.start(mn(m, p, g, w && Ri.has(m) ? { type: !1 } : y, t, v));
    const b = p.animation;
    b && h.push(b);
  }
  if (o) {
    const m = () => M.update(() => {
      o && xa(t, o);
    });
    h.length ? Promise.all(h).then(m) : m();
  }
  return h;
}
function $e(t, e, n = {}) {
  var l;
  const s = pt(t, e, n.type === "exit" ? (l = t.presenceContext) == null ? void 0 : l.custom : void 0);
  let { transition: i = t.getDefaultTransition() || {} } = s || {};
  n.transitionOverride && (i = n.transitionOverride);
  const r = s ? () => Promise.all(Bi(t, s, n)) : () => Promise.resolve(), o = t.variantChildren && t.variantChildren.size ? (u = 0) => {
    const { delayChildren: c = 0, staggerChildren: h, staggerDirection: f } = i;
    return Pa(t, e, u, c, h, f, n);
  } : () => Promise.resolve(), { when: a } = i;
  if (a) {
    const [u, c] = a === "beforeChildren" ? [r, o] : [o, r];
    return u().then(() => c());
  } else
    return Promise.all([r(), o(n.delay)]);
}
function Pa(t, e, n = 0, s = 0, i = 0, r = 1, o) {
  const a = [];
  for (const l of t.variantChildren)
    l.notify("AnimationStart", e), a.push($e(l, e, {
      ...o,
      delay: n + (typeof s == "function" ? 0 : s) + Mi(t.variantChildren, l, s, i, r)
    }).then(() => l.notify("AnimationComplete", e)));
  return Promise.all(a);
}
function ba(t, e, n = {}) {
  t.notify("AnimationStart", e);
  let s;
  if (Array.isArray(e)) {
    const i = e.map((r) => $e(t, r, n));
    s = Promise.all(i);
  } else if (typeof e == "string")
    s = $e(t, e, n);
  else {
    const i = typeof e == "function" ? pt(t, e, n.custom) : e;
    s = Promise.all(Bi(t, i, n));
  }
  return s.then(() => {
    t.notify("AnimationComplete", e);
  });
}
const Aa = {
  test: (t) => t === "auto",
  parse: (t) => t
}, Ii = (t) => (e) => e.test(t), Fi = [Pt, T, J, et, qo, Yo, Aa], zn = (t) => Fi.find(Ii(t));
function Va(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || _s(t) : !0;
}
const Ca = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Ma(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow")
    return t;
  const [s] = n.match(an) || [];
  if (!s)
    return t;
  const i = n.replace(s, "");
  let r = Ca.has(e) ? 1 : 0;
  return s !== n && (r *= 100), e + "(" + r + i + ")";
}
const Da = /\b([a-z-]*)\(.*?\)/gu, ze = {
  ..._,
  getAnimatableNone: (t) => {
    const e = t.match(Da);
    return e ? e.map(Ma).join(" ") : t;
  }
}, Ge = {
  ..._,
  getAnimatableNone: (t) => {
    const e = _.parse(t);
    return _.createTransformer(t)(e.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, Gn = {
  ...Pt,
  transform: Math.round
}, Ea = {
  rotate: et,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: et,
  rotateX: et,
  rotateY: et,
  rotateZ: et,
  scale: Kt,
  scaleX: Kt,
  scaleY: Kt,
  scaleZ: Kt,
  skew: et,
  skewX: et,
  skewY: et,
  distance: T,
  translateX: T,
  translateY: T,
  translateZ: T,
  x: T,
  y: T,
  z: T,
  perspective: T,
  transformPerspective: T,
  opacity: kt,
  originX: Rn,
  originY: Rn,
  originZ: T
}, se = {
  // Border props
  borderWidth: T,
  borderTopWidth: T,
  borderRightWidth: T,
  borderBottomWidth: T,
  borderLeftWidth: T,
  borderRadius: T,
  borderTopLeftRadius: T,
  borderTopRightRadius: T,
  borderBottomRightRadius: T,
  borderBottomLeftRadius: T,
  // Positioning props
  width: T,
  maxWidth: T,
  height: T,
  maxHeight: T,
  top: T,
  right: T,
  bottom: T,
  left: T,
  inset: T,
  insetBlock: T,
  insetBlockStart: T,
  insetBlockEnd: T,
  insetInline: T,
  insetInlineStart: T,
  insetInlineEnd: T,
  // Spacing props
  padding: T,
  paddingTop: T,
  paddingRight: T,
  paddingBottom: T,
  paddingLeft: T,
  paddingBlock: T,
  paddingBlockStart: T,
  paddingBlockEnd: T,
  paddingInline: T,
  paddingInlineStart: T,
  paddingInlineEnd: T,
  margin: T,
  marginTop: T,
  marginRight: T,
  marginBottom: T,
  marginLeft: T,
  marginBlock: T,
  marginBlockStart: T,
  marginBlockEnd: T,
  marginInline: T,
  marginInlineStart: T,
  marginInlineEnd: T,
  // Typography
  fontSize: T,
  // Misc
  backgroundPositionX: T,
  backgroundPositionY: T,
  ...Ea,
  zIndex: Gn,
  // SVG
  fillOpacity: kt,
  strokeOpacity: kt,
  numOctaves: Gn
}, Ra = {
  ...se,
  // Color props
  color: L,
  backgroundColor: L,
  outlineColor: L,
  fill: L,
  stroke: L,
  // Border props
  borderColor: L,
  borderTopColor: L,
  borderRightColor: L,
  borderBottomColor: L,
  borderLeftColor: L,
  filter: ze,
  WebkitFilter: ze,
  mask: Ge,
  WebkitMask: Ge
}, Oi = (t) => Ra[t], La = /* @__PURE__ */ new Set([ze, Ge]);
function ji(t, e) {
  let n = Oi(t);
  return La.has(n) || (n = _), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0;
}
const ka = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Ba(t, e, n) {
  let s = 0, i;
  for (; s < t.length && !i; ) {
    const r = t[s];
    typeof r == "string" && !ka.has(r) && wt(r).values.length && (i = t[s]), s++;
  }
  if (i && n)
    for (const r of e)
      t[r] = ji(n, i);
}
class Ia extends fn {
  constructor(e, n, s, i, r) {
    super(e, n, s, i, r, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, element: n, name: s } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let c = 0; c < e.length; c++) {
      let h = e[c];
      if (typeof h == "string" && (h = h.trim(), rn(h))) {
        const f = Ei(h, n.current);
        f !== void 0 && (e[c] = f), c === e.length - 1 && (this.finalKeyframe = h);
      }
    }
    if (this.resolveNoneKeyframes(), !Ri.has(s) || e.length !== 2)
      return;
    const [i, r] = e, o = zn(i), a = zn(r), l = En(i), u = En(r);
    if (l !== u && st[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (o !== a)
      if (Nn(o) && Nn(a))
        for (let c = 0; c < e.length; c++) {
          const h = e[c];
          typeof h == "string" && (e[c] = parseFloat(h));
        }
      else st[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this, s = [];
    for (let i = 0; i < e.length; i++)
      (e[i] === null || Va(e[i])) && s.push(i);
    s.length && Ba(e, s, n);
  }
  measureInitialState() {
    const { element: e, unresolvedKeyframes: n, name: s } = this;
    if (!e || !e.current)
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = st[s](e.measureViewportBox(), window.getComputedStyle(e.current)), n[0] = this.measuredOrigin;
    const i = n[n.length - 1];
    i !== void 0 && e.getValue(s, i).jump(i, !1);
  }
  measureEndState() {
    var a;
    const { element: e, name: n, unresolvedKeyframes: s } = this;
    if (!e || !e.current)
      return;
    const i = e.getValue(n);
    i && i.jump(this.measuredOrigin, !1);
    const r = s.length - 1, o = s[r];
    s[r] = st[n](e.measureViewportBox(), window.getComputedStyle(e.current)), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach(([l, u]) => {
      e.getValue(l).set(u);
    }), this.resolveNoneKeyframes();
  }
}
const yn = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function Ni(t, e, n) {
  if (t == null)
    return [];
  if (t instanceof EventTarget)
    return [t];
  if (typeof t == "string") {
    let s = document;
    e && (s = e.current);
    const i = (n == null ? void 0 : n[t]) ?? s.querySelectorAll(t);
    return i ? Array.from(i) : [];
  }
  return Array.from(t).filter((s) => s != null);
}
const He = (t, e) => e && typeof t == "number" ? e.transform(t) : t;
function Fa(t) {
  return Hs(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
const { schedule: vn } = /* @__PURE__ */ ri(queueMicrotask, !1), H = {
  x: !1,
  y: !1
};
function Ui() {
  return H.x || H.y;
}
function Oa(t) {
  return t === "x" || t === "y" ? H[t] ? null : (H[t] = !0, () => {
    H[t] = !1;
  }) : H.x || H.y ? null : (H.x = H.y = !0, () => {
    H.x = H.y = !1;
  });
}
function Wi(t, e) {
  const n = Ni(t), s = new AbortController(), i = {
    passive: !0,
    ...e,
    signal: s.signal
  };
  return [n, i, () => s.abort()];
}
function ja(t) {
  return !(t.pointerType === "touch" || Ui());
}
function Na(t, e, n = {}) {
  const [s, i, r] = Wi(t, n);
  return s.forEach((o) => {
    let a = !1, l = !1, u;
    const c = () => {
      o.removeEventListener("pointerleave", m);
    }, h = (g) => {
      u && (u(g), u = void 0), c();
    }, f = (g) => {
      a = !1, window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), l && (l = !1, h(g));
    }, d = () => {
      a = !0, window.addEventListener("pointerup", f, i), window.addEventListener("pointercancel", f, i);
    }, m = (g) => {
      if (g.pointerType !== "touch") {
        if (a) {
          l = !0;
          return;
        }
        h(g);
      }
    }, p = (g) => {
      if (!ja(g))
        return;
      l = !1;
      const y = e(o, g);
      typeof y == "function" && (u = y, o.addEventListener("pointerleave", m, i));
    };
    o.addEventListener("pointerenter", p, i), o.addEventListener("pointerdown", d, i);
  }), r;
}
const Ki = (t, e) => e ? t === e ? !0 : Ki(t, e.parentElement) : !1, xn = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, Ua = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Wa(t) {
  return Ua.has(t.tagName) || t.isContentEditable === !0;
}
const Ka = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function $a(t) {
  return Ka.has(t.tagName) || t.isContentEditable === !0;
}
const Ht = /* @__PURE__ */ new WeakSet();
function Hn(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function ve(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 }));
}
const za = (t, e) => {
  const n = t.currentTarget;
  if (!n)
    return;
  const s = Hn(() => {
    if (Ht.has(n))
      return;
    ve(n, "down");
    const i = Hn(() => {
      ve(n, "up");
    }), r = () => ve(n, "cancel");
    n.addEventListener("keyup", i, e), n.addEventListener("blur", r, e);
  });
  n.addEventListener("keydown", s, e), n.addEventListener("blur", () => n.removeEventListener("keydown", s), e);
};
function _n(t) {
  return xn(t) && !Ui();
}
const Xn = /* @__PURE__ */ new WeakSet();
function Ga(t, e, n = {}) {
  const [s, i, r] = Wi(t, n), o = (a) => {
    const l = a.currentTarget;
    if (!_n(a) || Xn.has(a))
      return;
    Ht.add(l), n.stopPropagation && Xn.add(a);
    const u = e(l, a), c = { ...i, capture: !0 }, h = (m, p) => {
      window.removeEventListener("pointerup", f, c), window.removeEventListener("pointercancel", d, c), Ht.has(l) && Ht.delete(l), _n(m) && typeof u == "function" && u(m, { success: p });
    }, f = (m) => {
      h(m, l === window || l === document || n.useGlobalTarget || Ki(l, m.target));
    }, d = (m) => {
      h(m, !1);
    };
    window.addEventListener("pointerup", f, c), window.addEventListener("pointercancel", d, c);
  };
  return s.forEach((a) => {
    (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, i), Fa(a) && (a.addEventListener("focus", (u) => za(u, i)), !Wa(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0));
  }), r;
}
function Tn(t) {
  return Hs(t) && "ownerSVGElement" in t;
}
const _t = /* @__PURE__ */ new WeakMap();
let nt;
const $i = (t, e, n) => (s, i) => i && i[0] ? i[0][t + "Size"] : Tn(s) && "getBBox" in s ? s.getBBox()[e] : s[n], Ha = /* @__PURE__ */ $i("inline", "width", "offsetWidth"), _a = /* @__PURE__ */ $i("block", "height", "offsetHeight");
function Xa({ target: t, borderBoxSize: e }) {
  var n;
  (n = _t.get(t)) == null || n.forEach((s) => {
    s(t, {
      get width() {
        return Ha(t, e);
      },
      get height() {
        return _a(t, e);
      }
    });
  });
}
function Ya(t) {
  t.forEach(Xa);
}
function qa() {
  typeof ResizeObserver > "u" || (nt = new ResizeObserver(Ya));
}
function Za(t, e) {
  nt || qa();
  const n = Ni(t);
  return n.forEach((s) => {
    let i = _t.get(s);
    i || (i = /* @__PURE__ */ new Set(), _t.set(s, i)), i.add(e), nt == null || nt.observe(s);
  }), () => {
    n.forEach((s) => {
      const i = _t.get(s);
      i == null || i.delete(e), i != null && i.size || nt == null || nt.unobserve(s);
    });
  };
}
const Xt = /* @__PURE__ */ new Set();
let xt;
function Ja() {
  xt = () => {
    const t = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Xt.forEach((e) => e(t));
  }, window.addEventListener("resize", xt);
}
function Qa(t) {
  return Xt.add(t), xt || Ja(), () => {
    Xt.delete(t), !Xt.size && typeof xt == "function" && (window.removeEventListener("resize", xt), xt = void 0);
  };
}
function Yn(t, e) {
  return typeof t == "function" ? Qa(t) : Za(t, e);
}
function tl(t) {
  return Tn(t) && t.tagName === "svg";
}
const el = [...Fi, L, _], nl = (t) => el.find(Ii(t)), qn = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Tt = () => ({
  x: qn(),
  y: qn()
}), Zn = () => ({ min: 0, max: 0 }), k = () => ({
  x: Zn(),
  y: Zn()
}), sl = /* @__PURE__ */ new WeakMap();
function ue(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function Bt(t) {
  return typeof t == "string" || Array.isArray(t);
}
const wn = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Sn = ["initial", ...wn];
function ce(t) {
  return ue(t.animate) || Sn.some((e) => Bt(t[e]));
}
function zi(t) {
  return !!(ce(t) || t.variants);
}
function il(t, e, n) {
  for (const s in e) {
    const i = e[s], r = n[s];
    if (O(i))
      t.addValue(s, i);
    else if (O(r))
      t.addValue(s, St(i, { owner: t }));
    else if (r !== i)
      if (t.hasValue(s)) {
        const o = t.getValue(s);
        o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i);
      } else {
        const o = t.getStaticValue(s);
        t.addValue(s, St(o !== void 0 ? o : i, { owner: t }));
      }
  }
  for (const s in n)
    e[s] === void 0 && t.removeValue(s);
  return e;
}
const _e = { current: null }, Gi = { current: !1 }, ol = typeof window < "u";
function rl() {
  if (Gi.current = !0, !!ol)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), e = () => _e.current = t.matches;
      t.addEventListener("change", e), e();
    } else
      _e.current = !1;
}
const Jn = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let ie = {};
function Hi(t) {
  ie = t;
}
function al() {
  return ie;
}
class ll {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(e, n, s) {
    return {};
  }
  constructor({ parent: e, props: n, presenceContext: s, reducedMotionConfig: i, skipAnimations: r, blockInitialAnimation: o, visualState: a }, l = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = fn, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const d = j.now();
      this.renderScheduledAt < d && (this.renderScheduledAt = d, M.render(this.render, !1, !0));
    };
    const { latestValues: u, renderState: c } = a;
    this.latestValues = u, this.baseTarget = { ...u }, this.initialValues = n.initial ? { ...u } : {}, this.renderState = c, this.parent = e, this.props = n, this.presenceContext = s, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = i, this.skipAnimationsConfig = r, this.options = l, this.blockInitialAnimation = !!o, this.isControllingVariants = ce(n), this.isVariantNode = zi(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
    const { willChange: h, ...f } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const d in f) {
      const m = f[d];
      u[d] !== void 0 && O(m) && m.set(u[d]);
    }
  }
  mount(e) {
    var n, s;
    if (this.hasBeenMounted)
      for (const i in this.initialValues)
        (n = this.values.get(i)) == null || n.jump(this.initialValues[i]), this.latestValues[i] = this.initialValues[i];
    this.current = e, sl.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((i, r) => this.bindToMotionValue(r, i)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Gi.current || rl(), this.shouldReduceMotion = _e.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (s = this.parent) == null || s.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var e;
    this.projection && this.projection.unmount(), rt(this.notifyUpdate), rt(this.render), this.valueSubscriptions.forEach((n) => n()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (e = this.parent) == null || e.removeChild(this);
    for (const n in this.events)
      this.events[n].clear();
    for (const n in this.features) {
      const s = this.features[n];
      s && (s.unmount(), s.isMounted = !1);
    }
    this.current = null;
  }
  addChild(e) {
    this.children.add(e), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(e);
  }
  removeChild(e) {
    this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e);
  }
  bindToMotionValue(e, n) {
    if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), n.accelerate && Ci.has(e) && this.current instanceof HTMLElement) {
      const { factory: o, keyframes: a, times: l, ease: u, duration: c } = n.accelerate, h = new Ai({
        element: this.current,
        name: e,
        keyframes: a,
        times: l,
        ease: u,
        duration: /* @__PURE__ */ W(c)
      }), f = o(h);
      this.valueSubscriptions.set(e, () => {
        f(), h.cancel();
      });
      return;
    }
    const s = At.has(e);
    s && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (o) => {
      this.latestValues[e] = o, this.props.onUpdate && M.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let r;
    typeof window < "u" && window.MotionCheckAppearSync && (r = window.MotionCheckAppearSync(this, e, n)), this.valueSubscriptions.set(e, () => {
      i(), r && r();
    });
  }
  sortNodePosition(e) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
  }
  updateFeatures() {
    let e = "animation";
    for (e in ie) {
      const n = ie[e];
      if (!n)
        continue;
      const { isEnabled: s, Feature: i } = n;
      if (!this.features[e] && i && s(this.props) && (this.features[e] = new i(this)), this.features[e]) {
        const r = this.features[e];
        r.isMounted ? r.update() : (r.mount(), r.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : k();
  }
  getStaticValue(e) {
    return this.latestValues[e];
  }
  setStaticValue(e, n) {
    this.latestValues[e] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(e, n) {
    (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let s = 0; s < Jn.length; s++) {
      const i = Jn[s];
      this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
      const r = "on" + i, o = e[r];
      o && (this.propEventSubscriptions[i] = this.on(i, o));
    }
    this.prevMotionValues = il(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(e) {
    return this.props.variants ? this.props.variants[e] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(e) {
    const n = this.getClosestVariantNode();
    if (n)
      return n.variantChildren && n.variantChildren.add(e), () => n.variantChildren.delete(e);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(e, n) {
    const s = this.values.get(e);
    n !== s && (s && this.removeValue(e), this.bindToMotionValue(e, n), this.values.set(e, n), this.latestValues[e] = n.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(e) {
    this.values.delete(e);
    const n = this.valueSubscriptions.get(e);
    n && (n(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(e) {
    return this.values.has(e);
  }
  getValue(e, n) {
    if (this.props.values && this.props.values[e])
      return this.props.values[e];
    let s = this.values.get(e);
    return s === void 0 && n !== void 0 && (s = St(n === null ? void 0 : n, { owner: this }), this.addValue(e, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(e, n) {
    let s = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
    return s != null && (typeof s == "string" && (Gs(s) || _s(s)) ? s = parseFloat(s) : !nl(s) && _.test(n) && (s = ji(e, n)), this.setBaseTarget(e, O(s) ? s.get() : s)), O(s) ? s.get() : s;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(e, n) {
    this.baseTarget[e] = n;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(e) {
    var r;
    const { initial: n } = this.props;
    let s;
    if (typeof n == "string" || typeof n == "object") {
      const o = pn(this.props, n, (r = this.presenceContext) == null ? void 0 : r.custom);
      o && (s = o[e]);
    }
    if (n && s !== void 0)
      return s;
    const i = this.getBaseTargetFromProps(this.props, e);
    return i !== void 0 && !O(i) ? i : this.initialValues[e] !== void 0 && s === void 0 ? void 0 : this.baseTarget[e];
  }
  on(e, n) {
    return this.events[e] || (this.events[e] = new nn()), this.events[e].add(n);
  }
  notify(e, ...n) {
    this.events[e] && this.events[e].notify(...n);
  }
  scheduleRenderMicrotask() {
    vn.render(this.render);
  }
}
class _i extends ll {
  constructor() {
    super(...arguments), this.KeyframeResolver = Ia;
  }
  sortInstanceNodePosition(e, n) {
    return e.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(e, n) {
    const s = e.style;
    return s ? s[n] : void 0;
  }
  removeValueFromRenderState(e, { vars: n, style: s }) {
    delete n[e], delete s[e];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: e } = this.props;
    O(e) && (this.childSubscription = e.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
class at {
  constructor(e) {
    this.isMounted = !1, this.node = e;
  }
  update() {
  }
}
function Xi({ top: t, left: e, right: n, bottom: s }) {
  return {
    x: { min: e, max: n },
    y: { min: t, max: s }
  };
}
function ul({ x: t, y: e }) {
  return { top: e.min, right: t.max, bottom: e.max, left: t.min };
}
function cl(t, e) {
  if (!e)
    return t;
  const n = e({ x: t.left, y: t.top }), s = e({ x: t.right, y: t.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: s.y,
    right: s.x
  };
}
function xe(t) {
  return t === void 0 || t === 1;
}
function Xe({ scale: t, scaleX: e, scaleY: n }) {
  return !xe(t) || !xe(e) || !xe(n);
}
function ht(t) {
  return Xe(t) || Yi(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY;
}
function Yi(t) {
  return Qn(t.x) || Qn(t.y);
}
function Qn(t) {
  return t && t !== "0%";
}
function oe(t, e, n) {
  const s = t - n, i = e * s;
  return n + i;
}
function ts(t, e, n, s, i) {
  return i !== void 0 && (t = oe(t, i, s)), oe(t, n, s) + e;
}
function Ye(t, e = 0, n = 1, s, i) {
  t.min = ts(t.min, e, n, s, i), t.max = ts(t.max, e, n, s, i);
}
function qi(t, { x: e, y: n }) {
  Ye(t.x, e.translate, e.scale, e.originPoint), Ye(t.y, n.translate, n.scale, n.originPoint);
}
const es = 0.999999999999, ns = 1.0000000000001;
function hl(t, e, n, s = !1) {
  var a;
  const i = n.length;
  if (!i)
    return;
  e.x = e.y = 1;
  let r, o;
  for (let l = 0; l < i; l++) {
    r = n[l], o = r.projectionDelta;
    const { visualElement: u } = r.options;
    u && u.props.style && u.props.style.display === "contents" || (s && r.options.layoutScroll && r.scroll && r !== r.root && (Z(t.x, -r.scroll.offset.x), Z(t.y, -r.scroll.offset.y)), o && (e.x *= o.x.scale, e.y *= o.y.scale, qi(t, o)), s && ht(r.latestValues) && Yt(t, r.latestValues, (a = r.layout) == null ? void 0 : a.layoutBox));
  }
  e.x < ns && e.x > es && (e.x = 1), e.y < ns && e.y > es && (e.y = 1);
}
function Z(t, e) {
  t.min += e, t.max += e;
}
function ss(t, e, n, s, i = 0.5) {
  const r = C(t.min, t.max, i);
  Ye(t, e, n, r, s);
}
function is(t, e) {
  return typeof t == "string" ? parseFloat(t) / 100 * (e.max - e.min) : t;
}
function Yt(t, e, n) {
  const s = n ?? t;
  ss(t.x, is(e.x, s.x), e.scaleX, e.scale, e.originX), ss(t.y, is(e.y, s.y), e.scaleY, e.scale, e.originY);
}
function Zi(t, e) {
  return Xi(cl(t.getBoundingClientRect(), e));
}
function fl(t, e, n) {
  const s = Zi(t, n), { scroll: i } = e;
  return i && (Z(s.x, i.offset.x), Z(s.y, i.offset.y)), s;
}
const dl = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, ml = bt.length;
function pl(t, e, n) {
  let s = "", i = !0;
  for (let o = 0; o < ml; o++) {
    const a = bt[o], l = t[a];
    if (l === void 0)
      continue;
    let u = !0;
    if (typeof l == "number")
      u = l === (a.startsWith("scale") ? 1 : 0);
    else {
      const c = parseFloat(l);
      u = a.startsWith("scale") ? c === 1 : c === 0;
    }
    if (!u || n) {
      const c = He(l, se[a]);
      if (!u) {
        i = !1;
        const h = dl[a] || a;
        s += `${h}(${c}) `;
      }
      n && (e[a] = c);
    }
  }
  const r = t.pathRotation;
  return r && (i = !1, s += `rotate(${He(r, se.pathRotation)}) `), s = s.trim(), n ? s = n(e, i ? "" : s) : i && (s = "none"), s;
}
function Pn(t, e, n) {
  const { style: s, vars: i, transformOrigin: r } = t;
  let o = !1, a = !1;
  for (const l in e) {
    const u = e[l];
    if (At.has(l)) {
      o = !0;
      continue;
    } else if (li(l)) {
      i[l] = u;
      continue;
    } else {
      const c = He(u, se[l]);
      l.startsWith("origin") ? (a = !0, r[l] = c) : s[l] = c;
    }
  }
  if (e.transform || (o || n ? s.transform = pl(e, t.transform, n) : s.transform && (s.transform = "none")), a) {
    const { originX: l = "50%", originY: u = "50%", originZ: c = 0 } = r;
    s.transformOrigin = `${l} ${u} ${c}`;
  }
}
function Ji(t, { style: e, vars: n }, s, i) {
  const r = t.style;
  let o;
  for (o in e)
    r[o] = e[o];
  i == null || i.applyProjectionStyles(r, s);
  for (o in n)
    r.setProperty(o, n[o]);
}
function os(t, e) {
  return e.max === e.min ? 0 : t / (e.max - e.min) * 100;
}
const Vt = {
  correct: (t, e) => {
    if (!e.target)
      return t;
    if (typeof t == "string")
      if (T.test(t))
        t = parseFloat(t);
      else
        return t;
    const n = os(t, e.target.x), s = os(t, e.target.y);
    return `${n}% ${s}%`;
  }
}, gl = {
  correct: (t, { treeScale: e, projectionDelta: n }) => {
    const s = t, i = _.parse(t);
    if (i.length > 5)
      return s;
    const r = _.createTransformer(t), o = typeof i[0] != "number" ? 1 : 0, a = n.x.scale * e.x, l = n.y.scale * e.y;
    i[0 + o] /= a, i[1 + o] /= l;
    const u = C(a, l, 0.5);
    return typeof i[2 + o] == "number" && (i[2 + o] /= u), typeof i[3 + o] == "number" && (i[3 + o] /= u), r(i);
  }
}, qe = {
  borderRadius: {
    ...Vt,
    applyTo: [...yn]
  },
  borderTopLeftRadius: Vt,
  borderTopRightRadius: Vt,
  borderBottomLeftRadius: Vt,
  borderBottomRightRadius: Vt,
  boxShadow: gl
};
function Qi(t, { layout: e, layoutId: n }) {
  return At.has(t) || t.startsWith("origin") || (e || n !== void 0) && (!!qe[t] || t === "opacity");
}
function bn(t, e, n) {
  var o;
  const s = t.style, i = e == null ? void 0 : e.style, r = {};
  if (!s)
    return r;
  for (const a in s)
    (O(s[a]) || i && O(i[a]) || Qi(a, t) || ((o = n == null ? void 0 : n.getValue(a)) == null ? void 0 : o.liveStyle) !== void 0) && (r[a] = s[a]);
  return r;
}
function yl(t) {
  return window.getComputedStyle(t);
}
class vl extends _i {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = Ji;
  }
  mount(e) {
    it(!!e.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(e);
  }
  readValueFromInstance(e, n) {
    var s;
    if (At.has(n))
      return (s = this.projection) != null && s.isProjecting ? Ie(n) : Fr(e, n);
    {
      const i = yl(e), r = (li(n) ? i.getPropertyValue(n) : i[n]) || 0;
      return typeof r == "string" ? r.trim() : r;
    }
  }
  measureInstanceViewportBox(e, { transformPagePoint: n }) {
    return Zi(e, n);
  }
  build(e, n, s) {
    Pn(e, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return bn(e, n, s);
  }
}
const xl = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Tl = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function wl(t, e, n = 1, s = 0, i = !0) {
  t.pathLength = 1;
  const r = i ? xl : Tl;
  t[r.offset] = `${-s}`, t[r.array] = `${e} ${n}`;
}
const Sl = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function to(t, {
  attrX: e,
  attrY: n,
  attrScale: s,
  pathLength: i,
  pathSpacing: r = 1,
  pathOffset: o = 0,
  // This is object creation, which we try to avoid per-frame.
  ...a
}, l, u, c) {
  if (Pn(t, a, u), l) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: h, style: f } = t;
  h.transform && (f.transform = h.transform, delete h.transform), (f.transform || h.transformOrigin) && (f.transformOrigin = h.transformOrigin ?? "50% 50%", delete h.transformOrigin), f.transform && (f.transformBox = (c == null ? void 0 : c.transformBox) ?? "fill-box", delete h.transformBox);
  for (const d of Sl)
    h[d] !== void 0 && (f[d] = h[d], delete h[d]);
  e !== void 0 && (h.x = e), n !== void 0 && (h.y = n), s !== void 0 && (h.scale = s), i !== void 0 && wl(h, i, r, o, !1);
}
const eo = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), no = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function Pl(t, e, n, s) {
  Ji(t, e, void 0, s);
  for (const i in e.attrs)
    t.setAttribute(eo.has(i) ? i : gn(i), e.attrs[i]);
}
function so(t, e, n) {
  const s = bn(t, e, n);
  for (const i in t)
    if (O(t[i]) || O(e[i])) {
      const r = bt.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
      s[r] = t[i];
    }
  return s;
}
class bl extends _i {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = k;
  }
  getBaseTargetFromProps(e, n) {
    return e[n];
  }
  readValueFromInstance(e, n) {
    if (At.has(n)) {
      const s = Oi(n);
      return s && s.default || 0;
    }
    return n = eo.has(n) ? n : gn(n), e.getAttribute(n);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return so(e, n, s);
  }
  build(e, n, s) {
    to(e, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(e, n, s, i) {
    Pl(e, n, s, i);
  }
  mount(e) {
    this.isSVGTag = no(e.tagName), super.mount(e);
  }
}
const Al = Sn.length;
function io(t) {
  if (!t)
    return;
  if (!t.isControllingVariants) {
    const n = t.parent ? io(t.parent) || {} : {};
    return t.props.initial !== void 0 && (n.initial = t.props.initial), n;
  }
  const e = {};
  for (let n = 0; n < Al; n++) {
    const s = Sn[n], i = t.props[s];
    (Bt(i) || i === !1) && (e[s] = i);
  }
  return e;
}
function oo(t, e) {
  if (!Array.isArray(e))
    return !1;
  const n = e.length;
  if (n !== t.length)
    return !1;
  for (let s = 0; s < n; s++)
    if (e[s] !== t[s])
      return !1;
  return !0;
}
const Vl = [...wn].reverse(), Cl = wn.length;
function Ml(t) {
  return (e) => Promise.all(e.map(({ animation: n, options: s }) => ba(t, n, s)));
}
function Dl(t) {
  let e = Ml(t), n = rs(), s = !0, i = !1;
  const r = (u) => (c, h) => {
    var d;
    const f = pt(t, h, u === "exit" ? (d = t.presenceContext) == null ? void 0 : d.custom : void 0);
    if (f) {
      const { transition: m, transitionEnd: p, ...g } = f;
      c = { ...c, ...g, ...p };
    }
    return c;
  };
  function o(u) {
    e = u(t);
  }
  function a(u) {
    const { props: c } = t, h = io(t.parent) || {}, f = [], d = /* @__PURE__ */ new Set();
    let m = {}, p = 1 / 0;
    for (let y = 0; y < Cl; y++) {
      const x = Vl[y], v = n[x], w = c[x] !== void 0 ? c[x] : h[x], b = Bt(w), D = x === u ? v.isActive : null;
      D === !1 && (p = y);
      let V = w === h[x] && w !== c[x] && b;
      if (V && (s || i) && t.manuallyAnimateOnMount && (V = !1), v.protectedKeys = { ...m }, // If it isn't active and hasn't *just* been set as inactive
      !v.isActive && D === null || // If we didn't and don't have any defined prop for this animation type
      !w && !v.prevProp || // Or if the prop doesn't define an animation
      ue(w) || typeof w == "boolean")
        continue;
      if (x === "exit" && v.isActive && D !== !0) {
        v.prevResolvedValues && (m = {
          ...m,
          ...v.prevResolvedValues
        });
        continue;
      }
      const A = El(v.prevProp, w);
      let B = A || // If we're making this variant active, we want to always make it active
      x === u && v.isActive && !V && b || // If we removed a higher-priority variant (i is in reverse order)
      y > p && b, P = !1;
      const R = Array.isArray(w) ? w : [w];
      let U = R.reduce(r(x), {});
      D === !1 && (U = {});
      const { prevResolvedValues: lt = {} } = v, X = {
        ...lt,
        ...U
      }, tt = (I) => {
        B = !0, d.has(I) && (P = !0, d.delete(I)), v.needsAnimating[I] = !0;
        const K = t.getValue(I);
        K && (K.liveStyle = !1);
      };
      for (const I in X) {
        const K = U[I], ut = lt[I];
        if (m.hasOwnProperty(I))
          continue;
        let gt = !1;
        We(K) && We(ut) ? gt = !oo(K, ut) || A : gt = K !== ut, gt ? K != null ? tt(I) : d.add(I) : K !== void 0 && d.has(I) ? tt(I) : v.protectedKeys[I] = !0;
      }
      v.prevProp = w, v.prevResolvedValues = U, v.isActive && (m = { ...m, ...U }), (s || i) && t.blockInitialAnimation && (B = !1);
      const Y = V && A;
      B && (!Y || P) && f.push(...R.map((I) => {
        const K = { type: x };
        if (typeof I == "string" && (s || i) && !Y && t.manuallyAnimateOnMount && t.parent) {
          const { parent: ut } = t, gt = pt(ut, I);
          if (ut.enteringChildren && gt) {
            const { delayChildren: Do } = gt.transition || {};
            K.delay = Mi(ut.enteringChildren, t, Do);
          }
        }
        return {
          animation: I,
          options: K
        };
      }));
    }
    if (d.size) {
      const y = {};
      if (typeof c.initial != "boolean") {
        const x = pt(t, Array.isArray(c.initial) ? c.initial[0] : c.initial);
        x && x.transition && (y.transition = x.transition);
      }
      d.forEach((x) => {
        const v = t.getBaseTarget(x), w = t.getValue(x);
        w && (w.liveStyle = !0), y[x] = v ?? null;
      }), f.push({ animation: y });
    }
    let g = !!f.length;
    return s && (c.initial === !1 || c.initial === c.animate) && !t.manuallyAnimateOnMount && (g = !1), s = !1, i = !1, g ? e(f) : Promise.resolve();
  }
  function l(u, c) {
    var f;
    if (n[u].isActive === c)
      return Promise.resolve();
    (f = t.variantChildren) == null || f.forEach((d) => {
      var m;
      return (m = d.animationState) == null ? void 0 : m.setActive(u, c);
    }), n[u].isActive = c;
    const h = a(u);
    for (const d in n)
      n[d].protectedKeys = {};
    return h;
  }
  return {
    animateChanges: a,
    setActive: l,
    setAnimateFunction: o,
    getState: () => n,
    reset: () => {
      n = rs(), i = !0;
    }
  };
}
function El(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !oo(e, t) : !1;
}
function ct(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function rs() {
  return {
    animate: ct(!0),
    whileInView: ct(),
    whileHover: ct(),
    whileTap: ct(),
    whileDrag: ct(),
    whileFocus: ct(),
    exit: ct()
  };
}
function Ze(t, e) {
  t.min = e.min, t.max = e.max;
}
function G(t, e) {
  Ze(t.x, e.x), Ze(t.y, e.y);
}
function as(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
const ro = 1e-4, Rl = 1 - ro, Ll = 1 + ro, ao = 0.01, kl = 0 - ao, Bl = 0 + ao;
function N(t) {
  return t.max - t.min;
}
function Il(t, e, n) {
  return Math.abs(t - e) <= n;
}
function ls(t, e, n, s = 0.5) {
  t.origin = s, t.originPoint = C(e.min, e.max, t.origin), t.scale = N(n) / N(e), t.translate = C(n.min, n.max, t.origin) - t.originPoint, (t.scale >= Rl && t.scale <= Ll || isNaN(t.scale)) && (t.scale = 1), (t.translate >= kl && t.translate <= Bl || isNaN(t.translate)) && (t.translate = 0);
}
function Et(t, e, n, s) {
  ls(t.x, e.x, n.x, s ? s.originX : void 0), ls(t.y, e.y, n.y, s ? s.originY : void 0);
}
function us(t, e, n, s = 0) {
  const i = s ? C(n.min, n.max, s) : n.min;
  t.min = i + e.min, t.max = t.min + N(e);
}
function Fl(t, e, n, s) {
  us(t.x, e.x, n.x, s == null ? void 0 : s.x), us(t.y, e.y, n.y, s == null ? void 0 : s.y);
}
function cs(t, e, n, s = 0) {
  const i = s ? C(n.min, n.max, s) : n.min;
  t.min = e.min - i, t.max = t.min + N(e);
}
function re(t, e, n, s) {
  cs(t.x, e.x, n.x, s == null ? void 0 : s.x), cs(t.y, e.y, n.y, s == null ? void 0 : s.y);
}
function hs(t, e, n, s, i) {
  return t -= e, t = oe(t, 1 / n, s), i !== void 0 && (t = oe(t, 1 / i, s)), t;
}
function Ol(t, e = 0, n = 1, s = 0.5, i, r = t, o = t) {
  if (J.test(e) && (e = parseFloat(e), e = C(o.min, o.max, e / 100) - o.min), typeof e != "number")
    return;
  let a = C(r.min, r.max, s);
  t === r && (a -= e), t.min = hs(t.min, e, n, a, i), t.max = hs(t.max, e, n, a, i);
}
function fs(t, e, [n, s, i], r, o) {
  Ol(t, e[n], e[s], e[i], e.scale, r, o);
}
const jl = ["x", "scaleX", "originX"], Nl = ["y", "scaleY", "originY"];
function ds(t, e, n, s) {
  fs(t.x, e, jl, n ? n.x : void 0, s ? s.x : void 0), fs(t.y, e, Nl, n ? n.y : void 0, s ? s.y : void 0);
}
function ms(t) {
  return t.translate === 0 && t.scale === 1;
}
function lo(t) {
  return ms(t.x) && ms(t.y);
}
function ps(t, e) {
  return t.min === e.min && t.max === e.max;
}
function Ul(t, e) {
  return ps(t.x, e.x) && ps(t.y, e.y);
}
function gs(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function uo(t, e) {
  return gs(t.x, e.x) && gs(t.y, e.y);
}
function ys(t) {
  return N(t.x) / N(t.y);
}
function vs(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
function q(t) {
  return [t("x"), t("y")];
}
function Wl(t, e, n) {
  let s = "";
  const i = t.x.translate / e.x, r = t.y.translate / e.y, o = (n == null ? void 0 : n.z) || 0;
  if ((i || r || o) && (s = `translate3d(${i}px, ${r}px, ${o}px) `), (e.x !== 1 || e.y !== 1) && (s += `scale(${1 / e.x}, ${1 / e.y}) `), n) {
    const { transformPerspective: u, rotate: c, pathRotation: h, rotateX: f, rotateY: d, skewX: m, skewY: p } = n;
    u && (s = `perspective(${u}px) ${s}`), c && (s += `rotate(${c}deg) `), h && (s += `rotate(${h}deg) `), f && (s += `rotateX(${f}deg) `), d && (s += `rotateY(${d}deg) `), m && (s += `skewX(${m}deg) `), p && (s += `skewY(${p}deg) `);
  }
  const a = t.x.scale * e.x, l = t.y.scale * e.y;
  return (a !== 1 || l !== 1) && (s += `scale(${a}, ${l})`), s || "none";
}
const Kl = yn.length, xs = (t) => typeof t == "string" ? parseFloat(t) : t, Ts = (t) => typeof t == "number" || T.test(t);
function $l(t, e, n, s, i, r) {
  i ? (t.opacity = C(0, n.opacity ?? 1, zl(s)), t.opacityExit = C(e.opacity ?? 1, 0, Gl(s))) : r && (t.opacity = C(e.opacity ?? 1, n.opacity ?? 1, s));
  for (let o = 0; o < Kl; o++) {
    const a = yn[o];
    let l = ws(e, a), u = ws(n, a);
    if (l === void 0 && u === void 0)
      continue;
    l || (l = 0), u || (u = 0), l === 0 || u === 0 || Ts(l) === Ts(u) ? (t[a] = Math.max(C(xs(l), xs(u), s), 0), (J.test(u) || J.test(l)) && (t[a] += "%")) : t[a] = u;
  }
  (e.rotate || n.rotate) && (t.rotate = C(e.rotate || 0, n.rotate || 0, s));
}
function ws(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const zl = /* @__PURE__ */ co(0, 0.5, ni), Gl = /* @__PURE__ */ co(0.5, 0.95, z);
function co(t, e, n) {
  return (s) => s < t ? 0 : s > e ? 1 : n(/* @__PURE__ */ Lt(t, e, s));
}
function Hl(t, e, n) {
  const s = O(t) ? t : St(t);
  return s.start(mn("", s, e, n)), s.animation;
}
function It(t, e, n, s = { passive: !0 }) {
  return t.addEventListener(e, n, s), () => t.removeEventListener(e, n, s);
}
const _l = (t, e) => t.depth - e.depth;
class Xl {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(e) {
    en(this.children, e), this.isDirty = !0;
  }
  remove(e) {
    Jt(this.children, e), this.isDirty = !0;
  }
  forEach(e) {
    this.isDirty && this.children.sort(_l), this.isDirty = !1, this.children.forEach(e);
  }
}
function Yl(t, e) {
  const n = j.now(), s = ({ timestamp: i }) => {
    const r = i - n;
    r >= e && (rt(s), t(r - e));
  };
  return M.setup(s, !0), () => rt(s);
}
function qt(t) {
  return O(t) ? t.get() : t;
}
class ql {
  constructor() {
    this.members = [];
  }
  add(e) {
    en(this.members, e);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s === e || s === this.lead || s === this.prevLead)
        continue;
      const i = s.instance;
      (!i || i.isConnected === !1) && !s.snapshot && (Jt(this.members, s), s.unmount());
    }
    e.scheduleRender();
  }
  remove(e) {
    if (Jt(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(e) {
    var n;
    for (let s = this.members.indexOf(e) - 1; s >= 0; s--) {
      const i = this.members[s];
      if (i.isPresent !== !1 && ((n = i.instance) == null ? void 0 : n.isConnected) !== !1)
        return this.promote(i), !0;
    }
    return !1;
  }
  promote(e, n) {
    var i;
    const s = this.lead;
    if (e !== s && (this.prevLead = s, this.lead = e, e.show(), s)) {
      s.updateSnapshot(), e.scheduleRender();
      const { layoutDependency: r } = s.options, { layoutDependency: o } = e.options;
      (r === void 0 || r !== o) && (e.resumeFrom = s, n && (s.preserveOpacity = !0), s.snapshot && (e.snapshot = s.snapshot, e.snapshot.latestValues = s.animationValues || s.latestValues), (i = e.root) != null && i.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      var n, s, i, r, o;
      (s = (n = e.options).onExitComplete) == null || s.call(n), (o = (i = e.resumingFrom) == null ? void 0 : (r = i.options).onExitComplete) == null || o.call(r);
    });
  }
  scheduleRender() {
    this.members.forEach((e) => e.instance && e.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var e;
    (e = this.lead) != null && e.snapshot && (this.lead.snapshot = void 0);
  }
}
const Zt = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, Te = ["", "X", "Y", "Z"], Zl = 1e3;
let Jl = 0;
function we(t, e, n, s) {
  const { latestValues: i } = e;
  i[t] && (n[t] = i[t], e.setStaticValue(t, 0), s && (s[t] = 0));
}
function ho(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const n = ki(e);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: r } = t.options;
    window.MotionCancelOptimisedAnimation(n, "transform", M, !(i || r));
  }
  const { parent: s } = t;
  s && !s.hasCheckedOptimisedAppear && ho(s);
}
function fo({ attachResizeListener: t, defaultParent: e, measureScroll: n, checkIsScrollRoot: s, resetTransform: i }) {
  return class {
    constructor(o = {}, a = e == null ? void 0 : e()) {
      this.id = Jl++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(eu), this.nodes.forEach(au), this.nodes.forEach(lu), this.nodes.forEach(nu);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = o, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Xl());
    }
    addEventListener(o, a) {
      return this.eventHandlers.has(o) || this.eventHandlers.set(o, new nn()), this.eventHandlers.get(o).add(a);
    }
    notifyListeners(o, ...a) {
      const l = this.eventHandlers.get(o);
      l && l.notify(...a);
    }
    hasListeners(o) {
      return this.eventHandlers.has(o);
    }
    /**
     * Lifecycles
     */
    mount(o) {
      if (this.instance)
        return;
      this.isSVG = Tn(o) && !tl(o), this.instance = o;
      const { layoutId: a, layout: l, visualElement: u } = this.options;
      if (u && !u.current && u.mount(o), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0), t) {
        let c, h = 0;
        const f = () => this.root.updateBlockedByResize = !1;
        M.read(() => {
          h = window.innerWidth;
        }), t(o, () => {
          const d = window.innerWidth;
          d !== h && (h = d, this.root.updateBlockedByResize = !0, c && c(), c = Yl(f, 250), Zt.hasAnimatedSinceResize && (Zt.hasAnimatedSinceResize = !1, this.nodes.forEach(bs)));
        });
      }
      a && this.root.registerSharedNode(a, this), this.options.animate !== !1 && u && (a || l) && this.addEventListener("didUpdate", ({ delta: c, hasLayoutChanged: h, hasRelativeLayoutChanged: f, layout: d }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const m = this.options.transition || u.getDefaultTransition() || du, { onLayoutAnimationStart: p, onLayoutAnimationComplete: g } = u.getProps(), y = !this.targetLayout || !uo(this.targetLayout, d), x = !h && f;
        if (this.options.layoutRoot || this.resumeFrom || x || h && (y || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const v = {
            ...dn(m, "layout"),
            onPlay: p,
            onComplete: g
          };
          (u.shouldReduceMotion || this.options.layoutRoot) && (v.delay = 0, v.type = !1), this.startAnimation(v), this.setAnimationOrigin(c, x, v.path);
        } else
          h || bs(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = d;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const o = this.getStack();
      o && o.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), rt(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(uu), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: o } = this.options;
      return o && o.getProps().transformTemplate;
    }
    willUpdate(o = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && ho(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let c = 0; c < this.path.length; c++) {
        const h = this.path[c];
        h.shouldResetTransform = !0, (typeof h.latestValues.x == "string" || typeof h.latestValues.y == "string") && (h.isLayoutDirty = !0), h.updateScroll("snapshot"), h.options.layoutRoot && h.willUpdate(!1);
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l)
        return;
      const u = this.getTransformTemplate();
      this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0, this.updateSnapshot(), o && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const l = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), l && this.nodes.forEach(iu), this.nodes.forEach(Ss);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Ps);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(ou), this.nodes.forEach(ru), this.nodes.forEach(Ql), this.nodes.forEach(tu)) : this.nodes.forEach(Ps), this.clearAllSnapshots();
      const a = j.now();
      F.delta = Q(0, 1e3 / 60, a - F.timestamp), F.timestamp = a, F.isProcessing = !0, fe.update.process(F), fe.preRender.process(F), fe.render.process(F), F.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, vn.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(su), this.sharedNodes.forEach(cu);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, M.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      M.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !N(this.snapshot.measuredBox.x) && !N(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++)
          this.path[l].updateScroll();
      const o = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = k()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: a } = this.options;
      a && a.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0);
    }
    updateScroll(o = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (a = !1), a && this.instance) {
        const l = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: o,
          isRoot: l,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l
        };
      }
    }
    resetTransform() {
      if (!i)
        return;
      const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, a = this.projectionDelta && !lo(this.projectionDelta), l = this.getTransformTemplate(), u = l ? l(this.latestValues, "") : void 0, c = u !== this.prevTransformTemplateValue;
      o && this.instance && (a || ht(this.latestValues) || c) && (i(this.instance, u), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(o = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return o && (l = this.removeTransform(l)), mu(l), {
        animationId: this.root.animationId,
        measuredBox: a,
        layoutBox: l,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var u;
      const { visualElement: o } = this.options;
      if (!o)
        return k();
      const a = o.measureViewportBox();
      if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(pu))) {
        const { scroll: c } = this.root;
        c && (Z(a.x, c.offset.x), Z(a.y, c.offset.y));
      }
      return a;
    }
    removeElementScroll(o) {
      var l;
      const a = k();
      if (G(a, o), (l = this.scroll) != null && l.wasRoot)
        return a;
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u], { scroll: h, options: f } = c;
        c !== this.root && h && f.layoutScroll && (h.wasRoot && G(a, o), Z(a.x, h.offset.x), Z(a.y, h.offset.y));
      }
      return a;
    }
    applyTransform(o, a = !1, l) {
      var c, h;
      const u = l || k();
      G(u, o);
      for (let f = 0; f < this.path.length; f++) {
        const d = this.path[f];
        !a && d.options.layoutScroll && d.scroll && d !== d.root && (Z(u.x, -d.scroll.offset.x), Z(u.y, -d.scroll.offset.y)), ht(d.latestValues) && Yt(u, d.latestValues, (c = d.layout) == null ? void 0 : c.layoutBox);
      }
      return ht(this.latestValues) && Yt(u, this.latestValues, (h = this.layout) == null ? void 0 : h.layoutBox), u;
    }
    removeTransform(o) {
      var l;
      const a = k();
      G(a, o);
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u];
        if (!ht(c.latestValues))
          continue;
        let h;
        c.instance && (Xe(c.latestValues) && c.updateSnapshot(), h = k(), G(h, c.measurePageBox())), ds(a, c.latestValues, (l = c.snapshot) == null ? void 0 : l.layoutBox, h);
      }
      return ht(this.latestValues) && ds(a, this.latestValues), a;
    }
    setTargetDelta(o) {
      this.targetDelta = o, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(o) {
      this.options = {
        ...this.options,
        ...o,
        crossfade: o.crossfade !== void 0 ? o.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== F.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(o = !1) {
      var d;
      const a = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
      const l = !!this.resumingFrom || this !== a;
      if (!(o || l && this.isSharedProjectionDirty || this.isProjectionDirty || (d = this.parent) != null && d.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: c, layoutId: h } = this.options;
      if (!this.layout || !(c || h))
        return;
      this.resolvedRelativeTargetAt = F.timestamp;
      const f = this.getClosestProjectingParent();
      f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = k(), this.targetWithTransforms = k()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Fl(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : G(this.target, this.layout.layoutBox), qi(this.target, this.targetDelta)) : G(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Xe(this.parent.latestValues) || Yi(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(o, a, l) {
      this.relativeParent = o, this.linkedParentVersion = o.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = k(), this.relativeTargetOrigin = k(), re(this.relativeTargetOrigin, a, l, this.options.layoutAnchor || void 0), G(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var m;
      const o = this.getLead(), a = !!this.resumingFrom || this !== o;
      let l = !0;
      if ((this.isProjectionDirty || (m = this.parent) != null && m.isProjectionDirty) && (l = !1), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1), this.resolvedRelativeTargetAt === F.timestamp && (l = !1), l)
        return;
      const { layout: u, layoutId: c } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(u || c))
        return;
      G(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x, f = this.treeScale.y;
      hl(this.layoutCorrected, this.treeScale, this.path, a), o.layout && !o.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (o.target = o.layout.layoutBox, o.targetWithTransforms = k());
      const { target: d } = o;
      if (!d) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (as(this.prevProjectionDelta.x, this.projectionDelta.x), as(this.prevProjectionDelta.y, this.projectionDelta.y)), Et(this.projectionDelta, this.layoutCorrected, d, this.latestValues), (this.treeScale.x !== h || this.treeScale.y !== f || !vs(this.projectionDelta.x, this.prevProjectionDelta.x) || !vs(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", d));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(o = !0) {
      var a;
      if ((a = this.options.visualElement) == null || a.scheduleRender(), o) {
        const l = this.getStack();
        l && l.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Tt(), this.projectionDelta = Tt(), this.projectionDeltaWithTransform = Tt();
    }
    setAnimationOrigin(o, a = !1, l) {
      const u = this.snapshot, c = u ? u.latestValues : {}, h = { ...this.latestValues }, f = Tt();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
      const d = k(), m = u ? u.source : void 0, p = this.layout ? this.layout.source : void 0, g = m !== p, y = this.getStack(), x = !y || y.members.length <= 1, v = !!(g && !x && this.options.crossfade === !0 && !this.path.some(fu));
      this.animationProgress = 0;
      let w;
      const b = l == null ? void 0 : l.interpolateProjection(o);
      this.mixTargetDelta = (D) => {
        const V = D / 1e3, A = b == null ? void 0 : b(V);
        A ? (f.x.translate = A.x, f.x.scale = C(o.x.scale, 1, V), f.x.origin = o.x.origin, f.x.originPoint = o.x.originPoint, f.y.translate = A.y, f.y.scale = C(o.y.scale, 1, V), f.y.origin = o.y.origin, f.y.originPoint = o.y.originPoint) : (As(f.x, o.x, V), As(f.y, o.y, V)), this.setTargetDelta(f), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (re(d, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), hu(this.relativeTarget, this.relativeTargetOrigin, d, V), w && Ul(this.relativeTarget, w) && (this.isProjectionDirty = !1), w || (w = k()), G(w, this.relativeTarget)), g && (this.animationValues = h, $l(h, c, this.latestValues, V, v, x)), A && A.rotate !== void 0 && (this.animationValues || (this.animationValues = h), this.animationValues.pathRotation = A.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = V;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(o) {
      var a, l, u;
      this.notifyListeners("animationStart"), (a = this.currentAnimation) == null || a.stop(), (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || u.stop(), this.pendingAnimation && (rt(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = M.update(() => {
        Zt.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = St(0)), this.motionValue.jump(0, !1), this.currentAnimation = Hl(this.motionValue, [0, 1e3], {
          ...o,
          velocity: 0,
          isSync: !0,
          onUpdate: (c) => {
            this.mixTargetDelta(c), o.onUpdate && o.onUpdate(c);
          },
          onComplete: () => {
            o.onComplete && o.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const o = this.getStack();
      o && o.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Zl), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const o = this.getLead();
      let { targetWithTransforms: a, target: l, layout: u, latestValues: c } = o;
      if (!(!a || !l || !u)) {
        if (this !== o && this.layout && u && mo(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
          l = this.target || k();
          const h = N(this.layout.layoutBox.x);
          l.x.min = o.target.x.min, l.x.max = l.x.min + h;
          const f = N(this.layout.layoutBox.y);
          l.y.min = o.target.y.min, l.y.max = l.y.min + f;
        }
        G(a, l), Yt(a, c), Et(this.projectionDeltaWithTransform, this.layoutCorrected, a, c);
      }
    }
    registerSharedNode(o, a) {
      this.sharedNodes.has(o) || this.sharedNodes.set(o, new ql()), this.sharedNodes.get(o).add(a);
      const u = a.options.initialPromotionConfig;
      a.promote({
        transition: u ? u.transition : void 0,
        preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
      });
    }
    isLead() {
      const o = this.getStack();
      return o ? o.lead === this : !0;
    }
    getLead() {
      var a;
      const { layoutId: o } = this.options;
      return o ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this;
    }
    getPrevLead() {
      var a;
      const { layoutId: o } = this.options;
      return o ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0;
    }
    getStack() {
      const { layoutId: o } = this.options;
      if (o)
        return this.root.sharedNodes.get(o);
    }
    promote({ needsReset: o, transition: a, preserveFollowOpacity: l } = {}) {
      const u = this.getStack();
      u && u.promote(this, l), o && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({ transition: a });
    }
    relegate() {
      const o = this.getStack();
      return o ? o.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: o } = this.options;
      if (!o)
        return;
      let a = !1;
      const { latestValues: l } = o;
      if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0), !a)
        return;
      const u = {};
      l.z && we("z", o, u, this.animationValues);
      for (let c = 0; c < Te.length; c++)
        we(`rotate${Te[c]}`, o, u, this.animationValues), we(`skew${Te[c]}`, o, u, this.animationValues);
      o.render();
      for (const c in u)
        o.setStaticValue(c, u[c]), this.animationValues && (this.animationValues[c] = u[c]);
      o.scheduleRender();
    }
    applyProjectionStyles(o, a) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        o.visibility = "hidden";
        return;
      }
      const l = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, o.visibility = "", o.opacity = "", o.pointerEvents = qt(a == null ? void 0 : a.pointerEvents) || "", o.transform = l ? l(this.latestValues, "") : "none";
        return;
      }
      const u = this.getLead();
      if (!this.projectionDelta || !this.layout || !u.target) {
        this.options.layoutId && (o.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, o.pointerEvents = qt(a == null ? void 0 : a.pointerEvents) || ""), this.hasProjected && !ht(this.latestValues) && (o.transform = l ? l({}, "") : "none", this.hasProjected = !1);
        return;
      }
      o.visibility = "";
      const c = u.animationValues || u.latestValues;
      this.applyTransformsToTarget();
      let h = Wl(this.projectionDeltaWithTransform, this.treeScale, c);
      l && (h = l(c, h)), o.transform = h;
      const { x: f, y: d } = this.projectionDelta;
      o.transformOrigin = `${f.origin * 100}% ${d.origin * 100}% 0`, u.animationValues ? o.opacity = u === this ? c.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : c.opacityExit : o.opacity = u === this ? c.opacity !== void 0 ? c.opacity : "" : c.opacityExit !== void 0 ? c.opacityExit : 0;
      for (const m in qe) {
        if (c[m] === void 0)
          continue;
        const { correct: p, applyTo: g, isCSSVariable: y } = qe[m], x = h === "none" ? c[m] : p(c[m], u);
        if (g) {
          const v = g.length;
          for (let w = 0; w < v; w++)
            o[g[w]] = x;
        } else
          y ? this.options.visualElement.renderState.vars[m] = x : o[m] = x;
      }
      this.options.layoutId && (o.pointerEvents = u === this ? qt(a == null ? void 0 : a.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((o) => {
        var a;
        return (a = o.currentAnimation) == null ? void 0 : a.stop();
      }), this.root.nodes.forEach(Ss), this.root.sharedNodes.clear();
    }
  };
}
function Ql(t) {
  t.updateLayout();
}
function tu(t) {
  var n;
  const e = ((n = t.resumeFrom) == null ? void 0 : n.snapshot) || t.snapshot;
  if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: i } = t.layout, { animationType: r } = t.options, o = e.source !== t.layout.source;
    if (r === "size")
      q((h) => {
        const f = o ? e.measuredBox[h] : e.layoutBox[h], d = N(f);
        f.min = s[h].min, f.max = f.min + d;
      });
    else if (r === "x" || r === "y") {
      const h = r === "x" ? "y" : "x";
      Ze(o ? e.measuredBox[h] : e.layoutBox[h], s[h]);
    } else mo(r, e.layoutBox, s) && q((h) => {
      const f = o ? e.measuredBox[h] : e.layoutBox[h], d = N(s[h]);
      f.max = f.min + d, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[h].max = t.relativeTarget[h].min + d);
    });
    const a = Tt();
    Et(a, s, e.layoutBox);
    const l = Tt();
    o ? Et(l, t.applyTransform(i, !0), e.measuredBox) : Et(l, s, e.layoutBox);
    const u = !lo(a);
    let c = !1;
    if (!t.resumeFrom) {
      const h = t.getClosestProjectingParent();
      if (h && !h.resumeFrom) {
        const { snapshot: f, layout: d } = h;
        if (f && d) {
          const m = t.options.layoutAnchor || void 0, p = k();
          re(p, e.layoutBox, f.layoutBox, m);
          const g = k();
          re(g, s, d.layoutBox, m), uo(p, g) || (c = !0), h.options.layoutRoot && (t.relativeTarget = g, t.relativeTargetOrigin = p, t.relativeParent = h);
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: s,
      snapshot: e,
      delta: l,
      layoutDelta: a,
      hasLayoutChanged: u,
      hasRelativeLayoutChanged: c
    });
  } else if (t.isLead()) {
    const { onExitComplete: s } = t.options;
    s && s();
  }
  t.options.transition = void 0;
}
function eu(t) {
  t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function nu(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function su(t) {
  t.clearSnapshot();
}
function Ss(t) {
  t.clearMeasurements();
}
function iu(t) {
  t.isLayoutDirty = !0, t.updateLayout();
}
function Ps(t) {
  t.isLayoutDirty = !1;
}
function ou(t) {
  t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0);
}
function ru(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function bs(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function au(t) {
  t.resolveTargetDelta();
}
function lu(t) {
  t.calcProjection();
}
function uu(t) {
  t.resetSkewAndRotation();
}
function cu(t) {
  t.removeLeadSnapshot();
}
function As(t, e, n) {
  t.translate = C(e.translate, 0, n), t.scale = C(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint;
}
function Vs(t, e, n, s) {
  t.min = C(e.min, n.min, s), t.max = C(e.max, n.max, s);
}
function hu(t, e, n, s) {
  Vs(t.x, e.x, n.x, s), Vs(t.y, e.y, n.y, s);
}
function fu(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const du = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Cs = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), Ms = Cs("applewebkit/") && !Cs("chrome/") ? Math.round : z;
function Ds(t) {
  t.min = Ms(t.min), t.max = Ms(t.max);
}
function mu(t) {
  Ds(t.x), Ds(t.y);
}
function mo(t, e, n) {
  return t === "position" || t === "preserve-aspect" && !Il(ys(e), ys(n), 0.2);
}
function pu(t) {
  var e;
  return t !== t.root && ((e = t.scroll) == null ? void 0 : e.wasRoot);
}
const gu = fo({
  attachResizeListener: (t, e) => It(t, "resize", e),
  measureScroll: () => {
    var t, e;
    return {
      x: document.documentElement.scrollLeft || ((t = document.body) == null ? void 0 : t.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((e = document.body) == null ? void 0 : e.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), Se = {
  current: void 0
}, po = fo({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!Se.current) {
      const t = new gu({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), Se.current = t;
    }
    return Se.current;
  },
  resetTransform: (t, e) => {
    t.style.transform = e !== void 0 ? e : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
}), go = S.createContext({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function yu(t = !0) {
  const e = S.useContext(tn);
  if (e === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: s, register: i } = e, r = S.useId();
  S.useEffect(() => {
    if (t)
      return i(r);
  }, [t]);
  const o = S.useCallback(() => t && s && s(r), [r, s, t]);
  return !n && s ? [!1, o] : [!0];
}
const yo = S.createContext({ strict: !1 }), Es = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let Rs = !1;
function vu() {
  if (Rs)
    return;
  const t = {};
  for (const e in Es)
    t[e] = {
      isEnabled: (n) => Es[e].some((s) => !!n[s])
    };
  Hi(t), Rs = !0;
}
function vo() {
  return vu(), al();
}
function xu(t) {
  const e = vo();
  for (const n in t)
    e[n] = {
      ...e[n],
      ...t[n]
    };
  Hi(e);
}
const Tu = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function ae(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || Tu.has(t);
}
let xo = (t) => !ae(t);
function wu(t) {
  typeof t == "function" && (xo = (e) => e.startsWith("on") ? !ae(e) : t(e));
}
try {
  wu(require("@emotion/is-prop-valid").default);
} catch {
}
function Su(t, e, n) {
  const s = {};
  for (const i in t)
    i === "values" && typeof t.values == "object" || O(t[i]) || (xo(i) || n === !0 && ae(i) || !e && !ae(i) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && i.startsWith("onDrag")) && (s[i] = t[i]);
  return s;
}
const he = /* @__PURE__ */ S.createContext({});
function Pu(t, e) {
  if (ce(t)) {
    const { initial: n, animate: s } = t;
    return {
      initial: n === !1 || Bt(n) ? n : void 0,
      animate: Bt(s) ? s : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
function bu(t) {
  const { initial: e, animate: n } = Pu(t, S.useContext(he));
  return S.useMemo(() => ({ initial: e, animate: n }), [Ls(e), Ls(n)]);
}
function Ls(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const An = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function To(t, e, n) {
  for (const s in e)
    !O(e[s]) && !Qi(s, n) && (t[s] = e[s]);
}
function Au({ transformTemplate: t }, e) {
  return S.useMemo(() => {
    const n = An();
    return Pn(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function Vu(t, e) {
  const n = t.style || {}, s = {};
  return To(s, n, t), Object.assign(s, Au(t, e)), s;
}
function Cu(t, e) {
  const n = {}, s = Vu(t, e);
  return t.drag && t.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
const wo = () => ({
  ...An(),
  attrs: {}
});
function Mu(t, e, n, s) {
  const i = S.useMemo(() => {
    const r = wo();
    return to(r, e, no(s), t.transformTemplate, t.style), {
      ...r.attrs,
      style: { ...r.style }
    };
  }, [e]);
  if (t.style) {
    const r = {};
    To(r, t.style, t), i.style = { ...r, ...i.style };
  }
  return i;
}
const Du = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function Vn(t) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof t != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    t.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(Du.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function Eu(t, e, n, { latestValues: s }, i, r = !1, o) {
  const l = (o ?? Vn(t) ? Mu : Cu)(e, s, i, t), u = Su(e, typeof t == "string", r), c = t !== S.Fragment ? { ...u, ...l, ref: n } : {}, { children: h } = e, f = S.useMemo(() => O(h) ? h.get() : h, [h]);
  return S.createElement(t, {
    ...c,
    children: f
  });
}
function Ru({ scrapeMotionValuesFromProps: t, createRenderState: e }, n, s, i) {
  return {
    latestValues: Lu(n, s, i, t),
    renderState: e()
  };
}
function Lu(t, e, n, s) {
  const i = {}, r = s(t, {});
  for (const f in r)
    i[f] = qt(r[f]);
  let { initial: o, animate: a } = t;
  const l = ce(t), u = zi(t);
  e && u && !l && t.inherit !== !1 && (o === void 0 && (o = e.initial), a === void 0 && (a = e.animate));
  let c = n ? n.initial === !1 : !1;
  c = c || o === !1;
  const h = c ? a : o;
  if (h && typeof h != "boolean" && !ue(h)) {
    const f = Array.isArray(h) ? h : [h];
    for (let d = 0; d < f.length; d++) {
      const m = pn(t, f[d]);
      if (m) {
        const { transitionEnd: p, transition: g, ...y } = m;
        for (const x in y) {
          let v = y[x];
          if (Array.isArray(v)) {
            const w = c ? v.length - 1 : 0;
            v = v[w];
          }
          v !== null && (i[x] = v);
        }
        for (const x in p)
          i[x] = p[x];
      }
    }
  }
  return i;
}
const So = (t) => (e, n) => {
  const s = S.useContext(he), i = S.useContext(tn), r = () => Ru(t, e, s, i);
  return n ? r() : Eo(r);
}, ku = /* @__PURE__ */ So({
  scrapeMotionValuesFromProps: bn,
  createRenderState: An
}), Bu = /* @__PURE__ */ So({
  scrapeMotionValuesFromProps: so,
  createRenderState: wo
}), Iu = Symbol.for("motionComponentSymbol");
function Fu(t, e, n) {
  const s = S.useRef(n);
  S.useInsertionEffect(() => {
    s.current = n;
  });
  const i = S.useRef(null);
  return S.useCallback((r) => {
    var a;
    r && ((a = t.onMount) == null || a.call(t, r)), e && (r ? e.mount(r) : e.unmount());
    const o = s.current;
    if (typeof o == "function")
      if (r) {
        const l = o(r);
        typeof l == "function" && (i.current = l);
      } else i.current ? (i.current(), i.current = null) : o(r);
    else o && (o.current = r);
  }, [e]);
}
const Po = S.createContext({});
function yt(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function Ou(t, e, n, s, i, r) {
  var v, w;
  const { visualElement: o } = S.useContext(he), a = S.useContext(yo), l = S.useContext(tn), u = S.useContext(go), c = u.reducedMotion, h = u.skipAnimations, f = S.useRef(null), d = S.useRef(!1);
  s = s || a.renderer, !f.current && s && (f.current = s(t, {
    visualState: e,
    parent: o,
    props: n,
    presenceContext: l,
    blockInitialAnimation: l ? l.initial === !1 : !1,
    reducedMotionConfig: c,
    skipAnimations: h,
    isSVG: r
  }), d.current && f.current && (f.current.manuallyAnimateOnMount = !0));
  const m = f.current, p = S.useContext(Po);
  m && !m.projection && i && (m.type === "html" || m.type === "svg") && ju(f.current, n, i, p);
  const g = S.useRef(!1);
  S.useInsertionEffect(() => {
    m && g.current && m.update(n, l);
  });
  const y = n[Li], x = S.useRef(!!y && typeof window < "u" && !((v = window.MotionHandoffIsComplete) != null && v.call(window, y)) && ((w = window.MotionHasOptimisedAnimation) == null ? void 0 : w.call(window, y)));
  return Lo(() => {
    d.current = !0, m && (g.current = !0, window.MotionIsMounted = !0, m.updateFeatures(), m.scheduleRenderMicrotask(), x.current && m.animationState && m.animationState.animateChanges());
  }), S.useEffect(() => {
    m && (!x.current && m.animationState && m.animationState.animateChanges(), x.current && (queueMicrotask(() => {
      var b;
      (b = window.MotionHandoffMarkAsComplete) == null || b.call(window, y);
    }), x.current = !1), m.enteringChildren = void 0);
  }), m;
}
function ju(t, e, n, s) {
  const { layoutId: i, layout: r, drag: o, dragConstraints: a, layoutScroll: l, layoutRoot: u, layoutAnchor: c, layoutCrossfade: h } = e;
  t.projection = new n(t.latestValues, e["data-framer-portal-id"] ? void 0 : bo(t.parent)), t.projection.setOptions({
    layoutId: i,
    layout: r,
    alwaysMeasureLayout: !!o || a && yt(a),
    visualElement: t,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof r == "string" ? r : "both",
    initialPromotionConfig: s,
    crossfade: h,
    layoutScroll: l,
    layoutRoot: u,
    layoutAnchor: c
  });
}
function bo(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : bo(t.parent);
}
function Pe(t, { forwardMotionProps: e = !1, type: n } = {}, s, i) {
  s && xu(s);
  const r = n ? n === "svg" : Vn(t), o = r ? Bu : ku;
  function a(u, c) {
    let h;
    const f = {
      ...S.useContext(go),
      ...u,
      layoutId: Nu(u)
    }, { isStatic: d } = f, m = bu(u), p = o(u, d);
    if (!d && typeof window < "u") {
      Uu();
      const g = Wu(f);
      h = g.MeasureLayout, m.visualElement = Ou(t, p, f, i, g.ProjectionNode, r);
    }
    return Me.jsxs(he.Provider, { value: m, children: [h && m.visualElement ? Me.jsx(h, { visualElement: m.visualElement, ...f }) : null, Eu(t, u, Fu(p, m.visualElement, c), p, d, e, r)] });
  }
  a.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const l = S.forwardRef(a);
  return l[Iu] = t, l;
}
function Nu({ layoutId: t }) {
  const e = S.useContext(zs).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function Uu(t, e) {
  S.useContext(yo).strict;
}
function Wu(t) {
  const e = vo(), { drag: n, layout: s } = e;
  if (!n && !s)
    return {};
  const i = { ...n, ...s };
  return {
    MeasureLayout: n != null && n.isEnabled(t) || s != null && s.isEnabled(t) ? i.MeasureLayout : void 0,
    ProjectionNode: i.ProjectionNode
  };
}
function Ku(t, e) {
  if (typeof Proxy > "u")
    return Pe;
  const n = /* @__PURE__ */ new Map(), s = (r, o) => Pe(r, o, t, e), i = (r, o) => s(r, o);
  return new Proxy(i, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (r, o) => o === "create" ? s : (n.has(o) || n.set(o, Pe(o, void 0, t, e)), n.get(o))
  });
}
const $u = (t, e) => e.isSVG ?? Vn(t) ? new bl(e) : new vl(e, {
  allowProjection: t !== S.Fragment
});
class zu extends at {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(e) {
    super(e), e.animationState || (e.animationState = Dl(e));
  }
  updateAnimationControlsSubscription() {
    const { animate: e } = this.node.getProps();
    ue(e) && (this.unmountControls = e.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: e } = this.node.getProps(), { animate: n } = this.node.prevProps || {};
    e !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var e;
    this.node.animationState.reset(), (e = this.unmountControls) == null || e.call(this);
  }
}
let Gu = 0;
class Hu extends at {
  constructor() {
    super(...arguments), this.id = Gu++, this.isExitComplete = !1;
  }
  update() {
    var r;
    if (!this.node.presenceContext)
      return;
    const { isPresent: e, onExitComplete: n } = this.node.presenceContext, { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || e === s)
      return;
    if (e && s === !1) {
      if (this.isExitComplete) {
        const { initial: o, custom: a } = this.node.getProps();
        if (typeof o == "string" || typeof o == "object" && o !== null && !Array.isArray(o)) {
          const l = pt(this.node, o, a);
          if (l) {
            const { transition: u, transitionEnd: c, ...h } = l;
            for (const f in h)
              (r = this.node.getValue(f)) == null || r.jump(h[f]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const i = this.node.animationState.setActive("exit", !e);
    n && !e && i.then(() => {
      this.isExitComplete = !0, n(this.id);
    });
  }
  mount() {
    const { register: e, onExitComplete: n } = this.node.presenceContext || {};
    n && n(this.id), e && (this.unmount = e(this.id));
  }
  unmount() {
  }
}
const _u = {
  animation: {
    Feature: zu
  },
  exit: {
    Feature: Hu
  }
};
function Ut(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const Xu = (t) => (e) => xn(e) && t(e, Ut(e));
function Rt(t, e, n, s) {
  return It(t, e, Xu(n), s);
}
const Ao = ({ current: t }) => t ? t.ownerDocument.defaultView : null, ks = (t, e) => Math.abs(t - e);
function Yu(t, e) {
  const n = ks(t.x, e.x), s = ks(t.y, e.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
const Bs = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Vo {
  constructor(e, n, { transformPagePoint: s, contextWindow: i = window, dragSnapToOrigin: r = !1, distanceThreshold: o = 3, element: a } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (m) => {
      this.handleScroll(m.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = $t(this.lastRawMoveEventInfo, this.transformPagePoint));
      const m = be(this.lastMoveEventInfo, this.history), p = this.startEvent !== null, g = Yu(m.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!p && !g)
        return;
      const { point: y } = m, { timestamp: x } = F;
      this.history.push({ ...y, timestamp: x });
      const { onStart: v, onMove: w } = this.handlers;
      p || (v && v(this.lastMoveEvent, m), this.startEvent = this.lastMoveEvent), w && w(this.lastMoveEvent, m);
    }, this.handlePointerMove = (m, p) => {
      this.lastMoveEvent = m, this.lastRawMoveEventInfo = p, this.lastMoveEventInfo = $t(p, this.transformPagePoint), M.update(this.updatePoint, !0);
    }, this.handlePointerUp = (m, p) => {
      this.end();
      const { onEnd: g, onSessionEnd: y, resumeAnimation: x } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && x && x(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const v = be(m.type === "pointercancel" ? this.lastMoveEventInfo : $t(p, this.transformPagePoint), this.history);
      this.startEvent && g && g(m, v), y && y(m, v);
    }, !xn(e))
      return;
    this.dragSnapToOrigin = r, this.handlers = n, this.transformPagePoint = s, this.distanceThreshold = o, this.contextWindow = i || window;
    const l = Ut(e), u = $t(l, this.transformPagePoint), { point: c } = u, { timestamp: h } = F;
    this.history = [{ ...c, timestamp: h }];
    const { onSessionStart: f } = n;
    f && f(e, be(u, this.history));
    const d = { passive: !0, capture: !0 };
    this.removeListeners = Ot(Rt(this.contextWindow, "pointermove", this.handlePointerMove, d), Rt(this.contextWindow, "pointerup", this.handlePointerUp, d), Rt(this.contextWindow, "pointercancel", this.handlePointerUp, d)), a && this.startScrollTracking(a);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(e) {
    let n = e.parentElement;
    for (; n; ) {
      const s = getComputedStyle(n);
      (Bs.has(s.overflowX) || Bs.has(s.overflowY)) && this.scrollPositions.set(n, {
        x: n.scrollLeft,
        y: n.scrollTop
      }), n = n.parentElement;
    }
    this.scrollPositions.set(window, {
      x: window.scrollX,
      y: window.scrollY
    }), window.addEventListener("scroll", this.onElementScroll, {
      capture: !0
    }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(e) {
    const n = this.scrollPositions.get(e);
    if (!n)
      return;
    const s = e === window, i = s ? { x: window.scrollX, y: window.scrollY } : {
      x: e.scrollLeft,
      y: e.scrollTop
    }, r = { x: i.x - n.x, y: i.y - n.y };
    r.x === 0 && r.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += r.x, this.lastMoveEventInfo.point.y += r.y) : this.history.length > 0 && (this.history[0].x -= r.x, this.history[0].y -= r.y), this.scrollPositions.set(e, i), M.update(this.updatePoint, !0));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), rt(this.updatePoint);
  }
}
function $t(t, e) {
  return e ? { point: e(t.point) } : t;
}
function Is(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function be({ point: t }, e) {
  return {
    point: t,
    delta: Is(t, Co(e)),
    offset: Is(t, qu(e)),
    velocity: Zu(e, 0.1)
  };
}
function qu(t) {
  return t[0];
}
function Co(t) {
  return t[t.length - 1];
}
function Zu(t, e) {
  if (t.length < 2)
    return { x: 0, y: 0 };
  let n = t.length - 1, s = null;
  const i = Co(t);
  for (; n >= 0 && (s = t[n], !(i.timestamp - s.timestamp > /* @__PURE__ */ W(e))); )
    n--;
  if (!s)
    return { x: 0, y: 0 };
  s === t[0] && t.length > 2 && i.timestamp - s.timestamp > /* @__PURE__ */ W(e) * 2 && (s = t[1]);
  const r = /* @__PURE__ */ $(i.timestamp - s.timestamp);
  if (r === 0)
    return { x: 0, y: 0 };
  const o = {
    x: (i.x - s.x) / r,
    y: (i.y - s.y) / r
  };
  return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o;
}
function Ju(t, { min: e, max: n }, s) {
  return e !== void 0 && t < e ? t = s ? C(e, t, s.min) : Math.max(t, e) : n !== void 0 && t > n && (t = s ? C(n, t, s.max) : Math.min(t, n)), t;
}
function Fs(t, e, n) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: n !== void 0 ? t.max + n - (t.max - t.min) : void 0
  };
}
function Qu(t, { top: e, left: n, bottom: s, right: i }) {
  return {
    x: Fs(t.x, n, i),
    y: Fs(t.y, e, s)
  };
}
function Os(t, e) {
  let n = e.min - t.min, s = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([n, s] = [s, n]), { min: n, max: s };
}
function tc(t, e) {
  return {
    x: Os(t.x, e.x),
    y: Os(t.y, e.y)
  };
}
function ec(t, e) {
  let n = 0.5;
  const s = N(t), i = N(e);
  return i > s ? n = /* @__PURE__ */ Lt(e.min, e.max - s, t.min) : s > i && (n = /* @__PURE__ */ Lt(t.min, t.max - i, e.min)), Q(0, 1, n);
}
function nc(t, e) {
  const n = {};
  return e.min !== void 0 && (n.min = e.min - t.min), e.max !== void 0 && (n.max = e.max - t.min), n;
}
const Je = 0.35;
function sc(t = Je) {
  return t === !1 ? t = 0 : t === !0 && (t = Je), {
    x: js(t, "left", "right"),
    y: js(t, "top", "bottom")
  };
}
function js(t, e, n) {
  return {
    min: Ns(t, e),
    max: Ns(t, n)
  };
}
function Ns(t, e) {
  return typeof t == "number" ? t : t[e] || 0;
}
const ic = /* @__PURE__ */ new WeakMap();
class oc {
  constructor(e) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = k(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
  }
  start(e, { snapToCursor: n = !1, distanceThreshold: s } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1)
      return;
    const r = (h) => {
      n && this.snapToCursor(Ut(h).point), this.stopAnimation();
    }, o = (h, f) => {
      const { drag: d, dragPropagation: m, onDragStart: p } = this.getProps();
      if (d && !m && (this.openDragLock && this.openDragLock(), this.openDragLock = Oa(d), !this.openDragLock))
        return;
      this.latestPointerEvent = h, this.latestPanInfo = f, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), q((y) => {
        let x = this.getAxisMotionValue(y).get() || 0;
        if (J.test(x)) {
          const { projection: v } = this.visualElement;
          if (v && v.layout) {
            const w = v.layout.layoutBox[y];
            w && (x = N(w) * (parseFloat(x) / 100));
          }
        }
        this.originPoint[y] = x;
      }), p && M.update(() => p(h, f), !1, !0), Ke(this.visualElement, "transform");
      const { animationState: g } = this.visualElement;
      g && g.setActive("whileDrag", !0);
    }, a = (h, f) => {
      this.latestPointerEvent = h, this.latestPanInfo = f;
      const { dragPropagation: d, dragDirectionLock: m, onDirectionLock: p, onDrag: g } = this.getProps();
      if (!d && !this.openDragLock)
        return;
      const { offset: y } = f;
      if (m && this.currentDirection === null) {
        this.currentDirection = ac(y), this.currentDirection !== null && p && p(this.currentDirection);
        return;
      }
      this.updateAxis("x", f.point, y), this.updateAxis("y", f.point, y), this.visualElement.render(), g && M.update(() => g(h, f), !1, !0);
    }, l = (h, f) => {
      this.latestPointerEvent = h, this.latestPanInfo = f, this.stop(h, f), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, u = () => {
      const { dragSnapToOrigin: h } = this.getProps();
      (h || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: c } = this.getProps();
    this.panSession = new Vo(e, {
      onSessionStart: r,
      onStart: o,
      onMove: a,
      onSessionEnd: l,
      resumeAnimation: u
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: c,
      distanceThreshold: s,
      contextWindow: Ao(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(e, n) {
    const s = e || this.latestPointerEvent, i = n || this.latestPanInfo, r = this.isDragging;
    if (this.cancel(), !r || !i || !s)
      return;
    const { velocity: o } = i;
    this.startAnimation(o);
    const { onDragEnd: a } = this.getProps();
    a && M.postRender(() => a(s, i));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: e, animationState: n } = this.visualElement;
    e && (e.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: s } = this.getProps();
    !s && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   * @internal
   */
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(e, n, s) {
    const { drag: i } = this.getProps();
    if (!s || !zt(e, i, this.currentDirection))
      return;
    const r = this.getAxisMotionValue(e);
    let o = this.originPoint[e] + s[e];
    this.constraints && this.constraints[e] && (o = Ju(o, this.constraints[e], this.elastic[e])), r.set(o);
  }
  resolveConstraints() {
    var r;
    const { dragConstraints: e, dragElastic: n } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (r = this.visualElement.projection) == null ? void 0 : r.layout, i = this.constraints;
    e && yt(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && s ? this.constraints = Qu(s.layoutBox, e) : this.constraints = !1, this.elastic = sc(n), i !== this.constraints && !yt(e) && s && this.constraints && !this.hasMutatedConstraints && q((o) => {
      this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = nc(s.layoutBox[o], this.constraints[o]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: e, onMeasureDragConstraints: n } = this.getProps();
    if (!e || !yt(e))
      return !1;
    const s = e.current;
    it(s !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: i } = this.visualElement;
    if (!i || !i.layout)
      return !1;
    i.root && (i.root.scroll = void 0, i.root.updateScroll());
    const r = fl(s, i.root, this.visualElement.getTransformPagePoint());
    let o = tc(i.layout.layoutBox, r);
    if (n) {
      const a = n(ul(o));
      this.hasMutatedConstraints = !!a, a && (o = Xi(a));
    }
    return o;
  }
  startAnimation(e) {
    const { drag: n, dragMomentum: s, dragElastic: i, dragTransition: r, dragSnapToOrigin: o, onDragTransitionEnd: a } = this.getProps(), l = this.constraints || {}, u = q((c) => {
      if (!zt(c, n, this.currentDirection))
        return;
      let h = l && l[c] || {};
      (o === !0 || o === c) && (h = { min: 0, max: 0 });
      const f = i ? 200 : 1e6, d = i ? 40 : 1e7, m = {
        type: "inertia",
        velocity: s ? e[c] : 0,
        bounceStiffness: f,
        bounceDamping: d,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...r,
        ...h
      };
      return this.startAxisValueAnimation(c, m);
    });
    return Promise.all(u).then(a);
  }
  startAxisValueAnimation(e, n) {
    const s = this.getAxisMotionValue(e);
    return Ke(this.visualElement, e), s.start(mn(e, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    q((e) => this.getAxisMotionValue(e).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(e) {
    const n = `_drag${e.toUpperCase()}`, i = this.visualElement.getProps()[n];
    return i || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
  }
  snapToCursor(e) {
    q((n) => {
      const { drag: s } = this.getProps();
      if (!zt(n, s, this.currentDirection))
        return;
      const { projection: i } = this.visualElement, r = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: o, max: a } = i.layout.layoutBox[n], l = r.get() || 0;
        r.set(e[n] - C(o, a, 0.5) + l);
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: e, dragConstraints: n } = this.getProps(), { projection: s } = this.visualElement;
    if (!yt(n) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    q((o) => {
      const a = this.getAxisMotionValue(o);
      if (a && this.constraints !== !1) {
        const l = a.get();
        i[o] = ec({ min: l, max: l }, this.constraints[o]);
      }
    });
    const { transformTemplate: r } = this.visualElement.getProps();
    this.visualElement.current.style.transform = r ? r({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), q((o) => {
      if (!zt(o, e, null))
        return;
      const a = this.getAxisMotionValue(o), { min: l, max: u } = this.constraints[o];
      a.set(C(l, u, i[o]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    ic.set(this.visualElement, this);
    const e = this.visualElement.current, n = Rt(e, "pointerdown", (u) => {
      const { drag: c, dragListener: h = !0 } = this.getProps(), f = u.target, d = f !== e && $a(f);
      c && h && !d && this.start(u);
    });
    let s;
    const i = () => {
      const { dragConstraints: u } = this.getProps();
      yt(u) && u.current && (this.constraints = this.resolveRefConstraints(), s || (s = rc(e, u.current, () => this.scalePositionWithinConstraints())));
    }, { projection: r } = this.visualElement, o = r.addEventListener("measure", i);
    r && !r.layout && (r.root && r.root.updateScroll(), r.updateLayout()), M.read(i);
    const a = It(window, "resize", () => this.scalePositionWithinConstraints()), l = r.addEventListener("didUpdate", (({ delta: u, hasLayoutChanged: c }) => {
      this.isDragging && c && (q((h) => {
        const f = this.getAxisMotionValue(h);
        f && (this.originPoint[h] += u[h].translate, f.set(f.get() + u[h].translate));
      }), this.visualElement.render());
    }));
    return () => {
      a(), n(), o(), l && l(), s && s();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: s = !1, dragPropagation: i = !1, dragConstraints: r = !1, dragElastic: o = Je, dragMomentum: a = !0 } = e;
    return {
      ...e,
      drag: n,
      dragDirectionLock: s,
      dragPropagation: i,
      dragConstraints: r,
      dragElastic: o,
      dragMomentum: a
    };
  }
}
function Us(t) {
  let e = !0;
  return () => {
    if (e) {
      e = !1;
      return;
    }
    t();
  };
}
function rc(t, e, n) {
  const s = Yn(t, Us(n)), i = Yn(e, Us(n));
  return () => {
    s(), i();
  };
}
function zt(t, e, n) {
  return (e === !0 || e === t) && (n === null || n === t);
}
function ac(t, e = 10) {
  let n = null;
  return Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x"), n;
}
class lc extends at {
  constructor(e) {
    super(e), this.removeGroupControls = z, this.removeListeners = z, this.controls = new oc(e);
  }
  mount() {
    const { dragControls: e } = this.node.getProps();
    e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || z;
  }
  update() {
    const { dragControls: e } = this.node.getProps(), { dragControls: n } = this.node.prevProps || {};
    e !== n && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Ae = (t) => (e, n) => {
  t && M.update(() => t(e, n), !1, !0);
};
class uc extends at {
  constructor() {
    super(...arguments), this.removePointerDownListener = z;
  }
  onPointerDown(e) {
    this.session = new Vo(e, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Ao(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: e, onPanStart: n, onPan: s, onPanEnd: i } = this.node.getProps();
    return {
      onSessionStart: Ae(e),
      onStart: Ae(n),
      onMove: Ae(s),
      onEnd: (r, o) => {
        delete this.session, i && M.postRender(() => i(r, o));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Rt(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Ve = !1;
class cc extends S.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s, layoutId: i } = this.props, { projection: r } = e;
    r && (n.group && n.group.add(r), s && s.register && i && s.register(r), Ve && r.root.didUpdate(), r.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), r.setOptions({
      ...r.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Zt.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(e) {
    const { layoutDependency: n, visualElement: s, drag: i, isPresent: r } = this.props, { projection: o } = s;
    return o && (o.isPresent = r, e.layoutDependency !== n && o.setOptions({
      ...o.options,
      layoutDependency: n
    }), Ve = !0, i || e.layoutDependency !== n || n === void 0 || e.isPresent !== r ? o.willUpdate() : this.safeToRemove(), e.isPresent !== r && (r ? o.promote() : o.relegate() || M.postRender(() => {
      const a = o.getStack();
      (!a || !a.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: e, layoutAnchor: n } = this.props, { projection: s } = e;
    s && (s.options.layoutAnchor = n, s.root.didUpdate(), vn.postRender(() => {
      !s.currentAnimation && s.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s } = this.props, { projection: i } = e;
    Ve = !0, i && (i.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(i), s && s.deregister && s.deregister(i));
  }
  safeToRemove() {
    const { safeToRemove: e } = this.props;
    e && e();
  }
  render() {
    return null;
  }
}
function Mo(t) {
  const [e, n] = yu(), s = S.useContext(zs);
  return Me.jsx(cc, { ...t, layoutGroup: s, switchLayoutGroup: S.useContext(Po), isPresent: e, safeToRemove: n });
}
const hc = {
  pan: {
    Feature: uc
  },
  drag: {
    Feature: lc,
    ProjectionNode: po,
    MeasureLayout: Mo
  }
};
function Ws(t, e, n) {
  const { props: s } = t;
  t.animationState && s.whileHover && t.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n, r = s[i];
  r && M.postRender(() => r(e, Ut(e)));
}
class fc extends at {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = Na(e, (n, s) => (Ws(this.node, s, "Start"), (i) => Ws(this.node, i, "End"))));
  }
  unmount() {
  }
}
class dc extends at {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let e = !1;
    try {
      e = this.node.current.matches(":focus-visible");
    } catch {
      e = !0;
    }
    !e || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = Ot(It(this.node.current, "focus", () => this.onFocus()), It(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Ks(t, e, n) {
  const { props: s } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && s.whileTap && t.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n), r = s[i];
  r && M.postRender(() => r(e, Ut(e)));
}
class mc extends at {
  mount() {
    const { current: e } = this.node;
    if (!e)
      return;
    const { globalTapTarget: n, propagate: s } = this.node.props;
    this.unmount = Ga(e, (i, r) => (Ks(this.node, r, "Start"), (o, { success: a }) => Ks(this.node, o, a ? "End" : "Cancel")), {
      useGlobalTarget: n,
      stopPropagation: (s == null ? void 0 : s.tap) === !1
    });
  }
  unmount() {
  }
}
const Qe = /* @__PURE__ */ new WeakMap(), Ce = /* @__PURE__ */ new WeakMap(), pc = (t) => {
  const e = Qe.get(t.target);
  e && e(t);
}, gc = (t) => {
  t.forEach(pc);
};
function yc({ root: t, ...e }) {
  const n = t || document;
  Ce.has(n) || Ce.set(n, {});
  const s = Ce.get(n), i = JSON.stringify(e);
  return s[i] || (s[i] = new IntersectionObserver(gc, { root: t, ...e })), s[i];
}
function vc(t, e, n) {
  const s = yc(e);
  return Qe.set(t, n), s.observe(t), () => {
    Qe.delete(t), s.unobserve(t);
  };
}
const xc = {
  some: 0,
  all: 1
};
class Tc extends at {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var l;
    (l = this.stopObserver) == null || l.call(this);
    const { viewport: e = {} } = this.node.getProps(), { root: n, margin: s, amount: i = "some", once: r } = e, o = {
      root: n ? n.current : void 0,
      rootMargin: s,
      threshold: typeof i == "number" ? i : xc[i]
    }, a = (u) => {
      const { isIntersecting: c } = u;
      if (this.isInView === c || (this.isInView = c, r && !c && this.hasEnteredView))
        return;
      c && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", c);
      const { onViewportEnter: h, onViewportLeave: f } = this.node.getProps(), d = c ? h : f;
      d && d(u);
    };
    this.stopObserver = vc(this.node.current, o, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: e, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(wc(e, n)) && this.startObserver();
  }
  unmount() {
    var e;
    (e = this.stopObserver) == null || e.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function wc({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (n) => t[n] !== e[n];
}
const Sc = {
  inView: {
    Feature: Tc
  },
  tap: {
    Feature: mc
  },
  focus: {
    Feature: dc
  },
  hover: {
    Feature: fc
  }
}, Pc = {
  layout: {
    ProjectionNode: po,
    MeasureLayout: Mo
  }
}, bc = {
  ..._u,
  ...Sc,
  ...hc,
  ...Pc
}, Ac = /* @__PURE__ */ Ku(bc, $u), Dc = Ac;
export {
  Eo as A,
  vl as H,
  go as M,
  bl as S,
  ll as V,
  C as a,
  Jt as b,
  k as c,
  O as d,
  Cr as e,
  gr as f,
  Vr as g,
  Js as h,
  jo as i,
  bi as j,
  Tn as k,
  tl as l,
  Dc as m,
  Hl as n,
  Bi as o,
  Lt as p,
  it as q,
  Ni as r,
  W as s,
  St as t,
  ee as u,
  sl as v,
  Ft as w,
  Gi as x,
  rl as y,
  _e as z
};
