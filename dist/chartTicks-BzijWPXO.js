import { r as Ne } from "./cards-wmlc-Cvv.js";
const Ir = [
  ["path", { d: "M21 21H10C6.70017 21 5.05025 21 4.02513 19.9749C3 18.9497 3 17.2998 3 14V3", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5 20C5.43938 16.8438 7.67642 8.7643 10.4282 8.7643C12.3301 8.7643 12.8226 12.6353 14.6864 12.6353C17.8931 12.6353 17.4282 4 21 4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
];
function Or(e) {
  const t = Ne.useRef(null);
  return t.current === null && (t.current = e()), t.current;
}
function Wn(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function _n(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const W = (e, t, n) => n > t ? t : n < e ? e : n;
function ae(e, t) {
  return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
let ut = () => {
}, X = () => {
};
var Oe;
typeof process < "u" && ((Oe = process.env) == null ? void 0 : Oe.NODE_ENV) !== "production" && (ut = (e, t, n) => {
  !e && typeof console < "u" && console.warn(ae(t, n));
}, X = (e, t, n) => {
  if (!e)
    throw new Error(ae(t, n));
});
const _ = {}, Ke = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), Gn = (e) => typeof e == "object" && e !== null, Le = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function $e(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const J = /* @__NO_SIDE_EFFECTS__ */ (e) => e, qt = (...e) => e.reduce((t, n) => (s) => n(t(s))), We = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
  const s = t - e;
  return s ? (n - e) / s : 1;
};
class _e {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return Wn(this.subscriptions, t), () => _n(this.subscriptions, t);
  }
  notify(t, n, s) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1)
        this.subscriptions[0](t, n, s);
      else
        for (let r = 0; r < i; r++) {
          const a = this.subscriptions[r];
          a && a(t, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const B = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, E = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, Ge = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? e * (1e3 / t) : 0, je = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, jn = 1e-7, Un = 12;
function Yn(e, t, n, s, i) {
  let r, a, o = 0;
  do
    a = t + (n - t) / 2, r = je(a, s, i) - e, r > 0 ? n = a : t = a;
  while (Math.abs(r) > jn && ++o < Un);
  return a;
}
// @__NO_SIDE_EFFECTS__
function ct(e, t, n, s) {
  if (e === t && n === s)
    return J;
  const i = (r) => Yn(r, 0, 1, e, n);
  return (r) => r === 0 || r === 1 ? r : je(i(r), t, s);
}
const Ue = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, Ye = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), Xe = /* @__PURE__ */ ct(0.33, 1.53, 0.69, 0.99), Ht = /* @__PURE__ */ Ye(Xe), ze = /* @__PURE__ */ Ue(Ht), qe = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * Ht(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), Zt = (e) => 1 - Math.sin(Math.acos(e)), Xn = /* @__PURE__ */ Ye(Zt), He = /* @__PURE__ */ Ue(Zt), zn = /* @__PURE__ */ ct(0.42, 0, 1, 1), qn = /* @__PURE__ */ ct(0, 0, 0.58, 1), Ze = /* @__PURE__ */ ct(0.42, 0, 0.58, 1), Hn = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number", Je = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", oe = {
  linear: J,
  easeIn: zn,
  easeInOut: Ze,
  easeOut: qn,
  circIn: Zt,
  circInOut: He,
  circOut: Xn,
  backIn: Ht,
  backInOut: ze,
  backOut: Xe,
  anticipate: qe
}, Zn = (e) => typeof e == "string", le = (e) => {
  if (/* @__PURE__ */ Je(e)) {
    X(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [t, n, s, i] = e;
    return /* @__PURE__ */ ct(t, n, s, i);
  } else if (Zn(e))
    return X(oe[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), oe[e];
  return e;
}, dt = [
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
function Jn(e) {
  let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, i = !1;
  const r = /* @__PURE__ */ new WeakSet();
  let a = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function o(u) {
    r.has(u) && (c.schedule(u), e()), u(a);
  }
  const c = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (u, l = !1, f = !1) => {
      const y = f && s ? t : n;
      return l && r.add(u), y.add(u), u;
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
      if (a = u, s) {
        i = !0;
        return;
      }
      s = !0;
      const l = t;
      t = n, n = l, t.forEach(o), t.clear(), s = !1, i && (i = !1, c.process(u));
    }
  };
  return c;
}
const Qn = 40;
function Qe(e, t) {
  let n = !1, s = !0;
  const i = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, r = () => n = !0, a = dt.reduce((V, M) => (V[M] = Jn(r), V), {}), { setup: o, read: c, resolveKeyframes: u, preUpdate: l, update: f, preRender: d, render: y, postRender: T } = a, p = () => {
    const V = _.useManualTiming, M = V ? i.timestamp : performance.now();
    n = !1, V || (i.delta = s ? 1e3 / 60 : Math.max(Math.min(M - i.timestamp, Qn), 1)), i.timestamp = M, i.isProcessing = !0, o.process(i), c.process(i), u.process(i), l.process(i), f.process(i), d.process(i), y.process(i), T.process(i), i.isProcessing = !1, n && t && (s = !1, e(p));
  }, m = () => {
    n = !0, s = !0, i.isProcessing || e(p);
  };
  return { schedule: dt.reduce((V, M) => {
    const x = a[M];
    return V[M] = (A, k = !1, v = !1) => (n || m(), x.schedule(A, k, v)), V;
  }, {}), cancel: (V) => {
    for (let M = 0; M < dt.length; M++)
      a[dt[M]].cancel(V);
  }, state: i, steps: a };
}
const { schedule: O, cancel: Rt, state: gt, steps: Nr } = /* @__PURE__ */ Qe(typeof requestAnimationFrame < "u" ? requestAnimationFrame : J, !0);
let mt;
function ts() {
  mt = void 0;
}
const R = {
  now: () => (mt === void 0 && R.set(gt.isProcessing || _.useManualTiming ? gt.timestamp : performance.now()), mt),
  set: (e) => {
    mt = e, queueMicrotask(ts);
  }
}, tn = (e) => (t) => typeof t == "string" && t.startsWith(e), en = /* @__PURE__ */ tn("--"), es = /* @__PURE__ */ tn("var(--"), Jt = (e) => es(e) ? ns.test(e.split("/*")[0].trim()) : !1, ns = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function ue(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const Q = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => e
}, ot = {
  ...Q,
  transform: (e) => W(0, 1, e)
}, pt = {
  ...Q,
  default: 1
}, rt = (e) => Math.round(e * 1e5) / 1e5, Qt = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function ss(e) {
  return e == null;
}
const is = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, te = (e, t) => (n) => !!(typeof n == "string" && is.test(n) && n.startsWith(e) || t && !ss(n) && Object.prototype.hasOwnProperty.call(n, t)), nn = (e, t, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, r, a, o] = s.match(Qt);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(r),
    [n]: parseFloat(a),
    alpha: o !== void 0 ? parseFloat(o) : 1
  };
}, rs = (e) => W(0, 255, e), wt = {
  ...Q,
  transform: (e) => Math.round(rs(e))
}, j = {
  test: /* @__PURE__ */ te("rgb", "red"),
  parse: /* @__PURE__ */ nn("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: s = 1 }) => "rgba(" + wt.transform(e) + ", " + wt.transform(t) + ", " + wt.transform(n) + ", " + rt(ot.transform(s)) + ")"
};
function as(e) {
  let t = "", n = "", s = "", i = "";
  return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), s = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), s = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, s += s, i += i), {
    red: parseInt(t, 16),
    green: parseInt(n, 16),
    blue: parseInt(s, 16),
    alpha: i ? parseInt(i, 16) / 255 : 1
  };
}
const Pt = {
  test: /* @__PURE__ */ te("#"),
  parse: as,
  transform: j.transform
}, ft = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), N = /* @__PURE__ */ ft("deg"), H = /* @__PURE__ */ ft("%"), h = /* @__PURE__ */ ft("px"), os = /* @__PURE__ */ ft("vh"), ls = /* @__PURE__ */ ft("vw"), ce = {
  ...H,
  parse: (e) => H.parse(e) / 100,
  transform: (e) => H.transform(e * 100)
}, q = {
  test: /* @__PURE__ */ te("hsl", "hue"),
  parse: /* @__PURE__ */ nn("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(e) + ", " + H.transform(rt(t)) + ", " + H.transform(rt(n)) + ", " + rt(ot.transform(s)) + ")"
}, w = {
  test: (e) => j.test(e) || Pt.test(e) || q.test(e),
  parse: (e) => j.test(e) ? j.parse(e) : q.test(e) ? q.parse(e) : Pt.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? j.transform(e) : q.transform(e),
  getAnimatableNone: (e) => {
    const t = w.parse(e);
    return t.alpha = 0, w.transform(t);
  }
}, us = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function cs(e) {
  var t, n;
  return isNaN(e) && typeof e == "string" && (((t = e.match(Qt)) == null ? void 0 : t.length) || 0) + (((n = e.match(us)) == null ? void 0 : n.length) || 0) > 0;
}
const sn = "number", rn = "color", fs = "var", hs = "var(", fe = "${}", ds = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Z(e) {
  const t = e.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let r = 0;
  const o = t.replace(ds, (c) => (w.test(c) ? (s.color.push(r), i.push(rn), n.push(w.parse(c))) : c.startsWith(hs) ? (s.var.push(r), i.push(fs), n.push(c)) : (s.number.push(r), i.push(sn), n.push(parseFloat(c))), ++r, fe)).split(fe);
  return { values: n, split: o, indexes: s, types: i };
}
function ps(e) {
  return Z(e).values;
}
function an({ split: e, types: t }) {
  const n = e.length;
  return (s) => {
    let i = "";
    for (let r = 0; r < n; r++)
      if (i += e[r], s[r] !== void 0) {
        const a = t[r];
        a === sn ? i += rt(s[r]) : a === rn ? i += w.transform(s[r]) : i += s[r];
      }
    return i;
  };
}
function ms(e) {
  return an(Z(e));
}
const gs = (e) => typeof e == "number" ? 0 : w.test(e) ? w.getAnimatableNone(e) : e, ys = (e, t) => typeof e == "number" ? t != null && t.trim().endsWith("/") ? e : 0 : gs(e);
function bs(e) {
  const t = Z(e);
  return an(t)(t.values.map((s, i) => ys(s, t.split[i])));
}
const I = {
  test: cs,
  parse: ps,
  createTransformer: ms,
  getAnimatableNone: bs
};
function At(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Ts({ hue: e, saturation: t, lightness: n, alpha: s }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, r = 0, a = 0;
  if (!t)
    i = r = a = n;
  else {
    const o = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - o;
    i = At(c, o, e + 1 / 3), r = At(c, o, e), a = At(c, o, e - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(r * 255),
    blue: Math.round(a * 255),
    alpha: s
  };
}
function yt(e, t) {
  return (n) => n > 0 ? t : e;
}
const tt = (e, t, n) => e + (t - e) * n, Ct = (e, t, n) => {
  const s = e * e, i = n * (t * t - s) + s;
  return i < 0 ? 0 : Math.sqrt(i);
}, vs = [Pt, j, q], xs = (e) => vs.find((t) => t.test(e));
function he(e) {
  const t = xs(e);
  if (ut(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !t)
    return !1;
  let n = t.parse(e);
  return t === q && (n = Ts(n)), n;
}
const de = (e, t) => {
  const n = he(e), s = he(t);
  if (!n || !s)
    return yt(e, t);
  const i = { ...n };
  return (r) => (i.red = Ct(n.red, s.red, r), i.green = Ct(n.green, s.green, r), i.blue = Ct(n.blue, s.blue, r), i.alpha = tt(n.alpha, s.alpha, r), j.transform(i));
}, Bt = /* @__PURE__ */ new Set(["none", "hidden"]);
function Ms(e, t) {
  return Bt.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function Vs(e, t) {
  return (n) => tt(e, t, n);
}
function ee(e) {
  return typeof e == "number" ? Vs : typeof e == "string" ? Jt(e) ? yt : w.test(e) ? de : As : Array.isArray(e) ? on : typeof e == "object" ? w.test(e) ? de : Ss : yt;
}
function on(e, t) {
  const n = [...e], s = n.length, i = e.map((r, a) => ee(r)(r, t[a]));
  return (r) => {
    for (let a = 0; a < s; a++)
      n[a] = i[a](r);
    return n;
  };
}
function Ss(e, t) {
  const n = { ...e, ...t }, s = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (s[i] = ee(e[i])(e[i], t[i]));
  return (i) => {
    for (const r in s)
      n[r] = s[r](i);
    return n;
  };
}
function ws(e, t) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const r = t.types[i], a = e.indexes[r][s[r]], o = e.values[a] ?? 0;
    n[i] = o, s[r]++;
  }
  return n;
}
const As = (e, t) => {
  const n = I.createTransformer(t), s = Z(e), i = Z(t);
  return s.indexes.var.length === i.indexes.var.length && s.indexes.color.length === i.indexes.color.length && s.indexes.number.length >= i.indexes.number.length ? Bt.has(e) && !i.values.length || Bt.has(t) && !s.values.length ? Ms(e, t) : qt(on(ws(s, i), i.values), n) : (ut(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), yt(e, t));
};
function ln(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number" ? tt(e, t, n) : ee(e)(e, t);
}
const Cs = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: (n = !0) => O.update(t, n),
    stop: () => Rt(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => gt.isProcessing ? gt.timestamp : R.now()
  };
}, un = (e, t, n = 10) => {
  let s = "";
  const i = Math.max(Math.round(t / n), 2);
  for (let r = 0; r < i; r++)
    s += Math.round(e(r / (i - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, bt = 2e4;
function ne(e) {
  let t = 0;
  const n = 50;
  let s = e.next(t);
  for (; !s.done && t < bt; )
    t += n, s = e.next(t);
  return t >= bt ? 1 / 0 : t;
}
function Fs(e, t = 100, n) {
  const s = n({ ...e, keyframes: [0, t] }), i = Math.min(ne(s), bt);
  return {
    type: "keyframes",
    ease: (r) => s.next(i * r).value / t,
    duration: /* @__PURE__ */ E(i)
  };
}
const S = {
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
function Et(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const ks = 12;
function Ds(e, t, n) {
  let s = n;
  for (let i = 1; i < ks; i++)
    s = s - e(s) / t(s);
  return s;
}
const Ft = 1e-3;
function Rs({ duration: e = S.duration, bounce: t = S.bounce, velocity: n = S.velocity, mass: s = S.mass }) {
  let i, r;
  ut(e <= /* @__PURE__ */ B(S.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let a = 1 - t;
  a = W(S.minDamping, S.maxDamping, a), e = W(S.minDuration, S.maxDuration, /* @__PURE__ */ E(e)), a < 1 ? (i = (u) => {
    const l = u * a, f = l * e, d = l - n, y = Et(u, a), T = Math.exp(-f);
    return Ft - d / y * T;
  }, r = (u) => {
    const f = u * a * e, d = f * n + n, y = Math.pow(a, 2) * Math.pow(u, 2) * e, T = Math.exp(-f), p = Et(Math.pow(u, 2), a);
    return (-i(u) + Ft > 0 ? -1 : 1) * ((d - y) * T) / p;
  }) : (i = (u) => {
    const l = Math.exp(-u * e), f = (u - n) * e + 1;
    return -Ft + l * f;
  }, r = (u) => {
    const l = Math.exp(-u * e), f = (n - u) * (e * e);
    return l * f;
  });
  const o = 5 / e, c = Ds(i, r, o);
  if (e = /* @__PURE__ */ B(e), isNaN(c))
    return {
      stiffness: S.stiffness,
      damping: S.damping,
      duration: e
    };
  {
    const u = Math.pow(c, 2) * s;
    return {
      stiffness: u,
      damping: a * 2 * Math.sqrt(s * u),
      duration: e
    };
  }
}
const Ps = ["duration", "bounce"], Bs = ["stiffness", "damping", "mass"];
function pe(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function Es(e) {
  let t = {
    velocity: S.velocity,
    stiffness: S.stiffness,
    damping: S.damping,
    mass: S.mass,
    isResolvedFromDuration: !1,
    ...e
  };
  if (!pe(e, Bs) && pe(e, Ps))
    if (t.velocity = 0, e.visualDuration) {
      const n = e.visualDuration, s = 2 * Math.PI / (n * 1.2), i = s * s, r = 2 * W(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = {
        ...t,
        mass: S.mass,
        stiffness: i,
        damping: r
      };
    } else {
      const n = Rs({ ...e, velocity: 0 });
      t = {
        ...t,
        ...n,
        mass: S.mass
      }, t.isResolvedFromDuration = !0;
    }
  return t;
}
function Tt(e = S.visualDuration, t = S.bounce) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e;
  let { restSpeed: s, restDelta: i } = n;
  const r = n.keyframes[0], a = n.keyframes[n.keyframes.length - 1], o = { done: !1, value: r }, { stiffness: c, damping: u, mass: l, duration: f, velocity: d, isResolvedFromDuration: y } = Es({
    ...n,
    velocity: -/* @__PURE__ */ E(n.velocity || 0)
  }), T = d || 0, p = u / (2 * Math.sqrt(c * l)), m = a - r, b = /* @__PURE__ */ E(Math.sqrt(c / l)), F = Math.abs(m) < 5;
  s || (s = F ? S.restSpeed.granular : S.restSpeed.default), i || (i = F ? S.restDelta.granular : S.restDelta.default);
  let V, M, x, A, k, v;
  if (p < 1)
    x = Et(b, p), A = (T + p * b * m) / x, V = (g) => {
      const C = Math.exp(-p * b * g);
      return a - C * (A * Math.sin(x * g) + m * Math.cos(x * g));
    }, k = p * b * A + m * x, v = p * b * m - A * x, M = (g) => Math.exp(-p * b * g) * (k * Math.sin(x * g) + v * Math.cos(x * g));
  else if (p === 1) {
    V = (C) => a - Math.exp(-b * C) * (m + (T + b * m) * C);
    const g = T + b * m;
    M = (C) => Math.exp(-b * C) * (b * g * C - T);
  } else {
    const g = b * Math.sqrt(p * p - 1);
    V = (L) => {
      const z = Math.exp(-p * b * L), G = Math.min(g * L, 300);
      return a - z * ((T + p * b * m) * Math.sinh(G) + g * m * Math.cosh(G)) / g;
    };
    const C = (T + p * b * m) / g, K = p * b * C - m * g, ht = p * b * m - C * g;
    M = (L) => {
      const z = Math.exp(-p * b * L), G = Math.min(g * L, 300);
      return z * (K * Math.sinh(G) + ht * Math.cosh(G));
    };
  }
  const D = {
    calculatedDuration: y && f || null,
    velocity: (g) => /* @__PURE__ */ B(M(g)),
    next: (g) => {
      if (!y && p < 1) {
        const K = Math.exp(-p * b * g), ht = Math.sin(x * g), L = Math.cos(x * g), z = a - K * (A * ht + m * L), G = /* @__PURE__ */ B(K * (k * ht + v * L));
        return o.done = Math.abs(G) <= s && Math.abs(a - z) <= i, o.value = o.done ? a : z, o;
      }
      const C = V(g);
      if (y)
        o.done = g >= f;
      else {
        const K = /* @__PURE__ */ B(M(g));
        o.done = Math.abs(K) <= s && Math.abs(a - C) <= i;
      }
      return o.value = o.done ? a : C, o;
    },
    toString: () => {
      const g = Math.min(ne(D), bt), C = un((K) => D.next(g * K).value, g, 30);
      return g + "ms " + C;
    },
    toTransition: () => {
    }
  };
  return D;
}
Tt.applyToOptions = (e) => {
  const t = Fs(e, 100, Tt);
  return e.ease = t.ease, e.duration = /* @__PURE__ */ B(t.duration), e.type = "keyframes", e;
};
const Is = 5;
function cn(e, t, n) {
  const s = Math.max(t - Is, 0);
  return /* @__PURE__ */ Ge(n - e(s), t - s);
}
function It({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: r = 500, modifyTarget: a, min: o, max: c, restDelta: u = 0.5, restSpeed: l }) {
  const f = e[0], d = {
    done: !1,
    value: f
  }, y = (v) => o !== void 0 && v < o || c !== void 0 && v > c, T = (v) => o === void 0 ? c : c === void 0 || Math.abs(o - v) < Math.abs(c - v) ? o : c;
  let p = n * t;
  const m = f + p, b = a === void 0 ? m : a(m);
  b !== m && (p = b - f);
  const F = (v) => -p * Math.exp(-v / s), V = (v) => b + F(v), M = (v) => {
    const D = F(v), g = V(v);
    d.done = Math.abs(D) <= u, d.value = d.done ? b : g;
  };
  let x, A;
  const k = (v) => {
    y(d.value) && (x = v, A = Tt({
      keyframes: [d.value, T(d.value)],
      velocity: cn(V, v, d.value),
      // TODO: This should be passing * 1000
      damping: i,
      stiffness: r,
      restDelta: u,
      restSpeed: l
    }));
  };
  return k(0), {
    calculatedDuration: null,
    next: (v) => {
      let D = !1;
      return !A && x === void 0 && (D = !0, M(v), k(v)), x !== void 0 && v >= x ? A.next(v - x) : (!D && M(v), d);
    }
  };
}
function Os(e, t, n) {
  const s = [], i = n || _.mix || ln, r = e.length - 1;
  for (let a = 0; a < r; a++) {
    let o = i(e[a], e[a + 1]);
    if (t) {
      const c = Array.isArray(t) ? t[a] || J : t;
      o = qt(c, o);
    }
    s.push(o);
  }
  return s;
}
function Ns(e, t, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const r = e.length;
  if (X(r === t.length, "Both input and output ranges must be the same length", "range-length"), r === 1)
    return () => t[0];
  if (r === 2 && t[0] === t[1])
    return () => t[1];
  const a = e[0] === e[1];
  e[0] > e[r - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const o = Os(t, s, i), c = o.length, u = (l) => {
    if (a && l < e[0])
      return t[0];
    let f = 0;
    if (c > 1)
      for (; f < e.length - 2 && !(l < e[f + 1]); f++)
        ;
    const d = /* @__PURE__ */ We(e[f], e[f + 1], l);
    return o[f](d);
  };
  return n ? (l) => u(W(e[0], e[r - 1], l)) : u;
}
function Ks(e, t) {
  const n = e[e.length - 1];
  for (let s = 1; s <= t; s++) {
    const i = /* @__PURE__ */ We(0, t, s);
    e.push(tt(n, 1, i));
  }
}
function Ls(e) {
  const t = [0];
  return Ks(t, e.length - 1), t;
}
function $s(e, t) {
  return e.map((n) => n * t);
}
function Ws(e, t) {
  return e.map(() => t || Ze).splice(0, e.length - 1);
}
function at({ duration: e = 300, keyframes: t, times: n, ease: s = "easeInOut" }) {
  const i = /* @__PURE__ */ Hn(s) ? s.map(le) : le(s), r = {
    done: !1,
    value: t[0]
  }, a = $s(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === t.length ? n : Ls(t),
    e
  ), o = Ns(a, t, {
    ease: Array.isArray(i) ? i : Ws(t, i)
  });
  return {
    calculatedDuration: e,
    next: (c) => (r.value = o(c), r.done = c >= e, r)
  };
}
const _s = (e) => e !== null;
function St(e, { repeat: t, repeatType: n = "loop" }, s, i = 1) {
  const r = e.filter(_s), o = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : r.length - 1;
  return !o || s === void 0 ? r[o] : s;
}
const Gs = {
  decay: It,
  inertia: It,
  tween: at,
  keyframes: at,
  spring: Tt
};
function fn(e) {
  typeof e.type == "string" && (e.type = Gs[e.type]);
}
class se {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((t) => {
      this.resolve = t;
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
  then(t, n) {
    return this.finished.then(t, n);
  }
}
const js = (e) => e / 100;
class vt extends se {
  constructor(t) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var s, i;
      const { motionValue: n } = this.options;
      n && n.updatedAt !== R.now() && this.tick(R.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (i = (s = this.options).onStop) == null || i.call(s));
    }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: t } = this;
    fn(t);
    const { type: n = at, repeat: s = 0, repeatDelay: i = 0, repeatType: r, velocity: a = 0 } = t;
    let { keyframes: o } = t;
    const c = n || at;
    c !== at && typeof o[0] != "number" && (this.mixKeyframes = qt(js, ln(o[0], o[1])), o = [0, 100]);
    const u = c({ ...t, keyframes: o });
    r === "mirror" && (this.mirroredGenerator = c({
      ...t,
      keyframes: [...o].reverse(),
      velocity: -a
    })), u.calculatedDuration === null && (u.calculatedDuration = ne(u));
    const { calculatedDuration: l } = u;
    this.calculatedDuration = l, this.resolvedDuration = l + i, this.totalDuration = this.resolvedDuration * (s + 1) - i, this.generator = u;
  }
  updateTime(t) {
    const n = Math.round(t - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(t, n = !1) {
    const { generator: s, totalDuration: i, mixKeyframes: r, mirroredGenerator: a, resolvedDuration: o, calculatedDuration: c } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: u = 0, keyframes: l, repeat: f, repeatType: d, repeatDelay: y, type: T, onUpdate: p, finalKeyframe: m } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
    const b = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1), F = this.playbackSpeed >= 0 ? b < 0 : b > i;
    this.currentTime = Math.max(b, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
    let V = this.currentTime, M = s;
    if (f) {
      const v = Math.min(this.currentTime, i) / o;
      let D = Math.floor(v), g = v % 1;
      !g && v >= 1 && (g = 1), g === 1 && D--, D = Math.min(D, f + 1), !!(D % 2) && (d === "reverse" ? (g = 1 - g, y && (g -= y / o)) : d === "mirror" && (M = a)), V = W(0, 1, g) * o;
    }
    let x;
    F ? (this.delayState.value = l[0], x = this.delayState) : x = M.next(V), r && !F && (x.value = r(x.value));
    let { done: A } = x;
    !F && c !== null && (A = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
    const k = this.holdTime === null && (this.state === "finished" || this.state === "running" && A);
    return k && T !== It && (x.value = St(l, this.options, m, this.speed)), p && p(x.value), k && this.finish(), x;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(t, n) {
    return this.finished.then(t, n);
  }
  get duration() {
    return /* @__PURE__ */ E(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ E(t);
  }
  get time() {
    return /* @__PURE__ */ E(this.currentTime);
  }
  set time(t) {
    t = /* @__PURE__ */ B(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = t, this.tick(t));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const t = this.currentTime;
    if (t <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(t);
    const n = this.generator.next(t).value;
    return cn((s) => this.generator.next(s).value, t, n);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    n && this.driver && this.updateTime(R.now()), this.playbackSpeed = t, n && this.driver && (this.time = /* @__PURE__ */ E(this.currentTime));
  }
  play() {
    var i, r;
    if (this.isStopped)
      return;
    const { driver: t = Cs, startTime: n } = this.options;
    this.driver || (this.driver = t((a) => this.tick(a))), (r = (i = this.options).onPlay) == null || r.call(i);
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime || (this.startTime = n ?? s), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(R.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var t, n;
    this.notifyFinished(), this.teardown(), this.state = "finished", (n = (t = this.options).onComplete) == null || n.call(t);
  }
  cancel() {
    var t, n;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (n = (t = this.options).onCancel) == null || n.call(t);
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(t) {
    return this.startTime = 0, this.tick(t, !0);
  }
  attachTimeline(t) {
    var n;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (n = this.driver) == null || n.stop(), t.observe(this);
  }
}
function Us(e) {
  for (let t = 1; t < e.length; t++)
    e[t] ?? (e[t] = e[t - 1]);
}
const U = (e) => e * 180 / Math.PI, Ot = (e) => {
  const t = U(Math.atan2(e[1], e[0]));
  return Nt(t);
}, Ys = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
  rotate: Ot,
  rotateZ: Ot,
  skewX: (e) => U(Math.atan(e[1])),
  skewY: (e) => U(Math.atan(e[2])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, Nt = (e) => (e = e % 360, e < 0 && (e += 360), e), me = Ot, ge = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), ye = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), Xs = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: ge,
  scaleY: ye,
  scale: (e) => (ge(e) + ye(e)) / 2,
  rotateX: (e) => Nt(U(Math.atan2(e[6], e[5]))),
  rotateY: (e) => Nt(U(Math.atan2(-e[2], e[0]))),
  rotateZ: me,
  rotate: me,
  skewX: (e) => U(Math.atan(e[4])),
  skewY: (e) => U(Math.atan(e[1])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Kt(e) {
  return e.includes("scale") ? 1 : 0;
}
function Lt(e, t) {
  if (!e || e === "none")
    return Kt(t);
  const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, i;
  if (n)
    s = Xs, i = n;
  else {
    const o = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = Ys, i = o;
  }
  if (!i)
    return Kt(t);
  const r = s[t], a = i[1].split(",").map(qs);
  return typeof r == "function" ? r(a) : a[r];
}
const zs = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return Lt(n, t);
};
function qs(e) {
  return parseFloat(e.trim());
}
const et = [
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
], nt = /* @__PURE__ */ new Set([...et, "pathRotation"]), be = (e) => e === Q || e === h, Hs = /* @__PURE__ */ new Set(["x", "y", "z"]), Zs = et.filter((e) => !Hs.has(e));
function Js(e) {
  const t = [];
  return Zs.forEach((n) => {
    const s = e.getValue(n);
    s !== void 0 && (t.push([n, s.get()]), s.set(n.startsWith("scale") ? 1 : 0));
  }), t;
}
const $ = {
  // Dimensions
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0", boxSizing: s }) => {
    const i = e.max - e.min;
    return s === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
  },
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0", boxSizing: s }) => {
    const i = e.max - e.min;
    return s === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
  },
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  // Transform
  x: (e, { transform: t }) => Lt(t, "x"),
  y: (e, { transform: t }) => Lt(t, "y")
};
$.translateX = $.x;
$.translateY = $.y;
const Y = /* @__PURE__ */ new Set();
let $t = !1, Wt = !1, _t = !1;
function hn() {
  if (Wt) {
    const e = Array.from(Y).filter((s) => s.needsMeasurement), t = new Set(e.map((s) => s.element)), n = /* @__PURE__ */ new Map();
    t.forEach((s) => {
      const i = Js(s);
      i.length && (n.set(s, i), s.render());
    }), e.forEach((s) => s.measureInitialState()), t.forEach((s) => {
      s.render();
      const i = n.get(s);
      i && i.forEach(([r, a]) => {
        var o;
        (o = s.getValue(r)) == null || o.set(a);
      });
    }), e.forEach((s) => s.measureEndState()), e.forEach((s) => {
      s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
    });
  }
  Wt = !1, $t = !1, Y.forEach((e) => e.complete(_t)), Y.clear();
}
function dn() {
  Y.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Wt = !0);
  });
}
function Qs() {
  _t = !0, dn(), hn(), _t = !1;
}
class ie {
  constructor(t, n, s, i, r, a = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = s, this.motionValue = i, this.element = r, this.isAsync = a;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Y.add(this), $t || ($t = !0, O.read(dn), O.resolveKeyframes(hn))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: s, motionValue: i } = this;
    if (t[0] === null) {
      const r = i == null ? void 0 : i.get(), a = t[t.length - 1];
      if (r !== void 0)
        t[0] = r;
      else if (s && n) {
        const o = s.readValue(n, a);
        o != null && (t[0] = o);
      }
      t[0] === void 0 && (t[0] = a), i && r === void 0 && i.set(t[0]);
    }
    Us(t);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(t = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), Y.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Y.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const ti = (e) => e.startsWith("--");
function pn(e, t, n) {
  ti(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
const ei = {};
function mn(e, t) {
  const n = /* @__PURE__ */ $e(e);
  return () => ei[t] ?? n();
}
const ni = /* @__PURE__ */ mn(() => window.ScrollTimeline !== void 0, "scrollTimeline"), gn = /* @__PURE__ */ mn(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), it = ([e, t, n, s]) => `cubic-bezier(${e}, ${t}, ${n}, ${s})`, Te = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ it([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ it([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ it([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ it([0.33, 1.53, 0.69, 0.99])
};
function yn(e, t) {
  if (e)
    return typeof e == "function" ? gn() ? un(e, t) : "ease-out" : /* @__PURE__ */ Je(e) ? it(e) : Array.isArray(e) ? e.map((n) => yn(n, t) || Te.easeOut) : Te[e];
}
function si(e, t, n, { delay: s = 0, duration: i = 300, repeat: r = 0, repeatType: a = "loop", ease: o = "easeOut", times: c } = {}, u = void 0) {
  const l = {
    [t]: n
  };
  c && (l.offset = c);
  const f = yn(o, i);
  Array.isArray(f) && (l.easing = f);
  const d = {
    delay: s,
    duration: i,
    easing: Array.isArray(f) ? "linear" : f,
    fill: "both",
    iterations: r + 1,
    direction: a === "reverse" ? "alternate" : "normal"
  };
  return u && (d.pseudoElement = u), e.animate(l, d);
}
function bn(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function ii({ type: e, ...t }) {
  return bn(e) && gn() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class Tn extends se {
  constructor(t) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t)
      return;
    const { element: n, name: s, keyframes: i, pseudoElement: r, allowFlatten: a = !1, finalKeyframe: o, onComplete: c } = t;
    this.isPseudoElement = !!r, this.allowFlatten = a, this.options = t, X(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const u = ii(t);
    this.animation = si(n, s, i, u, r), u.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !r) {
        const l = St(i, this.options, o, this.speed);
        this.updateMotionValue && this.updateMotionValue(l), pn(n, s, l), this.animation.cancel();
      }
      c == null || c(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var t, n;
    (n = (t = this.animation).finish) == null || n.call(t);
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
    const { state: t } = this;
    t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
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
    const t = (n = this.options) == null ? void 0 : n.element;
    !this.isPseudoElement && (t != null && t.isConnected) && ((i = (s = this.animation).commitStyles) == null || i.call(s));
  }
  get duration() {
    var n, s;
    const t = ((s = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : s.call(n).duration) || 0;
    return /* @__PURE__ */ E(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ E(t);
  }
  get time() {
    return /* @__PURE__ */ E(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    const n = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ B(t), n && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    t < 0 && (this.finishedTime = null), this.animation.playbackRate = t;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(t) {
    this.manualStartTime = this.animation.startTime = t;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: t, rangeStart: n, rangeEnd: s, observe: i }) {
    var r;
    return this.allowFlatten && ((r = this.animation.effect) == null || r.updateTiming({ easing: "linear" })), this.animation.onfinish = null, t && ni() ? (this.animation.timeline = t, n && (this.animation.rangeStart = n), s && (this.animation.rangeEnd = s), J) : i(this);
  }
}
const vn = {
  anticipate: qe,
  backInOut: ze,
  circInOut: He
};
function ri(e) {
  return e in vn;
}
function ai(e) {
  typeof e.ease == "string" && ri(e.ease) && (e.ease = vn[e.ease]);
}
const kt = 10;
class oi extends Tn {
  constructor(t) {
    ai(t), fn(t), super(t), t.startTime !== void 0 && t.autoplay !== !1 && (this.startTime = t.startTime), this.options = t;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(t) {
    const { motionValue: n, onUpdate: s, onComplete: i, element: r, ...a } = this.options;
    if (!n)
      return;
    if (t !== void 0) {
      n.set(t);
      return;
    }
    const o = new vt({
      ...a,
      autoplay: !1
    }), c = Math.max(kt, R.now() - this.startTime), u = W(0, kt, c - kt), l = o.sample(c).value, { name: f } = this.options;
    r && f && pn(r, f, l), n.setWithVelocity(o.sample(Math.max(0, c - u)).value, l, u), o.stop();
  }
}
const ve = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(I.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function li(e) {
  const t = e[0];
  if (e.length === 1)
    return !0;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t)
      return !0;
}
function ui(e, t, n, s) {
  const i = e[0];
  if (i === null)
    return !1;
  if (t === "display" || t === "visibility")
    return !0;
  const r = e[e.length - 1], a = ve(i, t), o = ve(r, t);
  return ut(a === o, `You are trying to animate ${t} from "${i}" to "${r}". "${a ? r : i}" is not an animatable value.`, "value-not-animatable"), !a || !o ? !1 : li(e) || (n === "spring" || bn(n)) && s;
}
function Gt(e) {
  e.duration = 0, e.type = "keyframes";
}
const xn = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), ci = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function fi(e) {
  for (let t = 0; t < e.length; t++)
    if (typeof e[t] == "string" && ci.test(e[t]))
      return !0;
  return !1;
}
const hi = /* @__PURE__ */ new Set([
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
]), di = /* @__PURE__ */ $e(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function pi(e) {
  var f;
  const { motionValue: t, name: n, repeatDelay: s, repeatType: i, damping: r, type: a, keyframes: o } = e, c = (f = t == null ? void 0 : t.owner) == null ? void 0 : f.current;
  if (!(c instanceof HTMLElement) && !(c instanceof SVGElement))
    return !1;
  const { onUpdate: u, transformTemplate: l } = t.owner.getProps();
  return di() && n && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (xn.has(n) || hi.has(n) && fi(o)) && (n !== "transform" || !l) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !u && !s && i !== "mirror" && r !== 0 && a !== "inertia";
}
const mi = 40;
class gi extends se {
  constructor({ autoplay: t = !0, delay: n = 0, type: s = "keyframes", repeat: i = 0, repeatDelay: r = 0, repeatType: a = "loop", keyframes: o, name: c, motionValue: u, element: l, ...f }) {
    var T;
    super(), this.stop = () => {
      var p, m;
      this._animation && (this._animation.stop(), (p = this.stopTimeline) == null || p.call(this)), (m = this.keyframeResolver) == null || m.cancel();
    }, this.createdAt = R.now();
    const d = {
      autoplay: t,
      delay: n,
      type: s,
      repeat: i,
      repeatDelay: r,
      repeatType: a,
      name: c,
      motionValue: u,
      element: l,
      ...f
    }, y = (l == null ? void 0 : l.KeyframeResolver) || ie;
    this.keyframeResolver = new y(o, (p, m, b) => this.onKeyframesResolved(p, m, d, !b), c, u, l), (T = this.keyframeResolver) == null || T.scheduleResolve();
  }
  onKeyframesResolved(t, n, s, i) {
    var b, F;
    this.keyframeResolver = void 0;
    const { name: r, type: a, velocity: o, delay: c, isHandoff: u, onUpdate: l } = s;
    this.resolvedAt = R.now();
    let f = !0;
    ui(t, r, a, o) || (f = !1, (_.instantAnimations || !c) && (l == null || l(St(t, s, n))), t[0] = t[t.length - 1], Gt(s), s.repeat = 0);
    const y = {
      startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > mi ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: n,
      ...s,
      keyframes: t
    }, T = f && !u && pi(y), p = (F = (b = y.motionValue) == null ? void 0 : b.owner) == null ? void 0 : F.current;
    let m;
    if (T)
      try {
        m = new oi({
          ...y,
          element: p
        });
      } catch {
        m = new vt(y);
      }
    else
      m = new vt(y);
    m.finished.then(() => {
      this.notifyFinished();
    }).catch(J), this.pendingTimeline && (this.stopTimeline = m.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = m;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(t, n) {
    return this.finished.finally(t).then(() => {
    });
  }
  get animation() {
    var t;
    return this._animation || ((t = this.keyframeResolver) == null || t.resume(), Qs()), this._animation;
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
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop();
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
    var t;
    this._animation && this.animation.cancel(), (t = this.keyframeResolver) == null || t.cancel();
  }
}
const xe = 30, yi = (e) => !isNaN(parseFloat(e));
class bi {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(t, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      var r;
      const i = R.now();
      if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && ((r = this.events.change) == null || r.notify(this.current), this.dependents))
        for (const a of this.dependents)
          a.dirty();
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = R.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = yi(this.current));
  }
  setPrevFrameValue(t = this.current) {
    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt;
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
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new _e());
    const s = this.events[t].add(n);
    return t === "change" ? () => {
      s(), O.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : s;
  }
  clearListeners() {
    for (const t in this.events)
      this.events[t].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(t, n) {
    this.passiveEffect = t, this.stopPassiveEffect = n;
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
  set(t) {
    this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t);
  }
  setWithVelocity(t, n, s) {
    this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(t, n = !0) {
    this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    var t;
    (t = this.events.change) == null || t.notify(this.current);
  }
  addDependent(t) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(t);
  }
  removeDependent(t) {
    this.dependents && this.dependents.delete(t);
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
    const t = R.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > xe)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, xe);
    return /* @__PURE__ */ Ge(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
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
  start(t) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = !0, this.animation = t(n), this.events.animationStart && this.events.animationStart.notify();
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
    var t, n;
    (t = this.dependents) == null || t.clear(), (n = this.events.destroy) == null || n.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function lt(e, t) {
  return new bi(e, t);
}
function Mn(e, t) {
  if (e != null && e.inherit && t) {
    const { inherit: n, ...s } = e;
    return { ...t, ...s };
  }
  return e;
}
function Vn(e, t) {
  const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
  return n !== e ? Mn(n, e) : n;
}
const Ti = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, vi = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), xi = {
  type: "keyframes",
  duration: 0.8
}, Mi = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, Vi = (e, { keyframes: t }) => t.length > 2 ? xi : nt.has(e) ? e.startsWith("scale") ? vi(t[1]) : Ti : Mi, Si = /* @__PURE__ */ new Set([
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
function wi(e) {
  for (const t in e)
    if (!Si.has(t))
      return !0;
  return !1;
}
const Sn = (e, t, n, s = {}, i, r) => (a) => {
  const o = Vn(s, e) || {}, c = o.delay || s.delay || 0;
  let { elapsed: u = 0 } = s;
  u = u - /* @__PURE__ */ B(c);
  const l = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: t.getVelocity(),
    ...o,
    delay: -u,
    onUpdate: (d) => {
      t.set(d), o.onUpdate && o.onUpdate(d);
    },
    onComplete: () => {
      a(), o.onComplete && o.onComplete();
    },
    name: e,
    motionValue: t,
    element: r ? void 0 : i
  };
  wi(o) || Object.assign(l, Vi(e, l)), l.duration && (l.duration = /* @__PURE__ */ B(l.duration)), l.repeatDelay && (l.repeatDelay = /* @__PURE__ */ B(l.repeatDelay)), l.from !== void 0 && (l.keyframes[0] = l.from);
  let f = !1;
  if ((l.type === !1 || l.duration === 0 && !l.repeatDelay) && (Gt(l), l.delay === 0 && (f = !0)), (_.instantAnimations || _.skipAnimations || i != null && i.shouldSkipAnimations || o.skipAnimations) && (f = !0, Gt(l), l.delay = 0), l.allowFlatten = !o.type && !o.ease, f && !r && t.get() !== void 0) {
    const d = St(l.keyframes, o);
    if (d !== void 0) {
      O.update(() => {
        l.onUpdate(d), l.onComplete();
      });
      return;
    }
  }
  return o.isSync ? new vt(l) : new gi(l);
}, Ai = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function Ci(e) {
  const t = Ai.exec(e);
  if (!t)
    return [,];
  const [, n, s, i] = t;
  return [`--${n ?? s}`, i];
}
const Fi = 4;
function wn(e, t, n = 1) {
  X(n <= Fi, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [s, i] = Ci(e);
  if (!s)
    return;
  const r = window.getComputedStyle(t).getPropertyValue(s);
  if (r) {
    const a = r.trim();
    return Ke(a) ? parseFloat(a) : a;
  }
  return Jt(i) ? wn(i, t, n + 1) : i;
}
function Me(e) {
  const t = [{}, {}];
  return e == null || e.values.forEach((n, s) => {
    t[0][s] = n.get(), t[1][s] = n.getVelocity();
  }), t;
}
function An(e, t, n, s) {
  if (typeof t == "function") {
    const [i, r] = Me(s);
    t = t(n !== void 0 ? n : e.custom, i, r);
  }
  if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
    const [i, r] = Me(s);
    t = t(n !== void 0 ? n : e.custom, i, r);
  }
  return t;
}
function ki(e, t, n) {
  const s = e.getProps();
  return An(s, t, n !== void 0 ? n : s.custom, e);
}
const Cn = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...et
]), Di = (e) => Array.isArray(e);
function Ri(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, lt(n));
}
function Pi(e) {
  return Di(e) ? e[e.length - 1] || 0 : e;
}
function Bi(e, t) {
  const n = ki(e, t);
  let { transitionEnd: s = {}, transition: i = {}, ...r } = n || {};
  r = { ...r, ...s };
  for (const a in r) {
    const o = Pi(r[a]);
    Ri(e, a, o);
  }
}
const P = (e) => !!(e && e.getVelocity);
function Ei(e) {
  return !!(P(e) && e.add);
}
function Ii(e, t) {
  const n = e.getValue("willChange");
  if (Ei(n))
    return n.add(t);
  if (!n && _.WillChange) {
    const s = new _.WillChange("auto");
    e.addValue("willChange", s), s.add(t);
  }
}
function re(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
const Oi = "framerAppearId", Ni = "data-" + re(Oi);
function Ki(e) {
  return e.props[Ni];
}
function Li({ protectedKeys: e, needsAnimating: t }, n) {
  const s = e.hasOwnProperty(n) && t[n] !== !0;
  return t[n] = !1, s;
}
function Kr(e, t, { delay: n = 0, transitionOverride: s, type: i } = {}) {
  let { transition: r, transitionEnd: a, ...o } = t;
  const c = e.getDefaultTransition();
  r = r ? Mn(r, c) : c;
  const u = r == null ? void 0 : r.reduceMotion, l = r == null ? void 0 : r.skipAnimations;
  s && (r = s);
  const f = [], d = i && e.animationState && e.animationState.getState()[i], y = r == null ? void 0 : r.path;
  y && y.animateVisualElement(e, o, r, n, f);
  for (const T in o) {
    const p = e.getValue(T, e.latestValues[T] ?? null), m = o[T];
    if (m === void 0 || d && Li(d, T))
      continue;
    const b = {
      delay: n,
      ...Vn(r || {}, T)
    };
    l && (b.skipAnimations = !0);
    const F = p.get();
    if (F !== void 0 && !p.isAnimating() && !Array.isArray(m) && m === F && !b.velocity) {
      O.update(() => p.set(m));
      continue;
    }
    let V = !1;
    if (window.MotionHandoffAnimation) {
      const A = Ki(e);
      if (A) {
        const k = window.MotionHandoffAnimation(A, T, O);
        k !== null && (b.startTime = k, V = !0);
      }
    }
    Ii(e, T);
    const M = u ?? e.shouldReduceMotion;
    p.start(Sn(T, p, m, M && Cn.has(T) ? { type: !1 } : b, e, V));
    const x = p.animation;
    x && f.push(x);
  }
  if (a) {
    const T = () => O.update(() => {
      a && Bi(e, a);
    });
    f.length ? Promise.all(f).then(T) : T();
  }
  return f;
}
const $i = {
  test: (e) => e === "auto",
  parse: (e) => e
}, Fn = (e) => (t) => t.test(e), kn = [Q, h, H, N, ls, os, $i], Ve = (e) => kn.find(Fn(e));
function Wi(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Le(e) : !0;
}
const _i = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Gi(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [s] = n.match(Qt) || [];
  if (!s)
    return e;
  const i = n.replace(s, "");
  let r = _i.has(t) ? 1 : 0;
  return s !== n && (r *= 100), t + "(" + r + i + ")";
}
const ji = /\b([a-z-]*)\(.*?\)/gu, jt = {
  ...I,
  getAnimatableNone: (e) => {
    const t = e.match(ji);
    return t ? t.map(Gi).join(" ") : e;
  }
}, Ut = {
  ...I,
  getAnimatableNone: (e) => {
    const t = I.parse(e);
    return I.createTransformer(e)(t.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, Se = {
  ...Q,
  transform: Math.round
}, Ui = {
  rotate: N,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: N,
  rotateX: N,
  rotateY: N,
  rotateZ: N,
  scale: pt,
  scaleX: pt,
  scaleY: pt,
  scaleZ: pt,
  skew: N,
  skewX: N,
  skewY: N,
  distance: h,
  translateX: h,
  translateY: h,
  translateZ: h,
  x: h,
  y: h,
  z: h,
  perspective: h,
  transformPerspective: h,
  opacity: ot,
  originX: ce,
  originY: ce,
  originZ: h
}, xt = {
  // Border props
  borderWidth: h,
  borderTopWidth: h,
  borderRightWidth: h,
  borderBottomWidth: h,
  borderLeftWidth: h,
  borderRadius: h,
  borderTopLeftRadius: h,
  borderTopRightRadius: h,
  borderBottomRightRadius: h,
  borderBottomLeftRadius: h,
  // Positioning props
  width: h,
  maxWidth: h,
  height: h,
  maxHeight: h,
  top: h,
  right: h,
  bottom: h,
  left: h,
  inset: h,
  insetBlock: h,
  insetBlockStart: h,
  insetBlockEnd: h,
  insetInline: h,
  insetInlineStart: h,
  insetInlineEnd: h,
  // Spacing props
  padding: h,
  paddingTop: h,
  paddingRight: h,
  paddingBottom: h,
  paddingLeft: h,
  paddingBlock: h,
  paddingBlockStart: h,
  paddingBlockEnd: h,
  paddingInline: h,
  paddingInlineStart: h,
  paddingInlineEnd: h,
  margin: h,
  marginTop: h,
  marginRight: h,
  marginBottom: h,
  marginLeft: h,
  marginBlock: h,
  marginBlockStart: h,
  marginBlockEnd: h,
  marginInline: h,
  marginInlineStart: h,
  marginInlineEnd: h,
  // Typography
  fontSize: h,
  // Misc
  backgroundPositionX: h,
  backgroundPositionY: h,
  ...Ui,
  zIndex: Se,
  // SVG
  fillOpacity: ot,
  strokeOpacity: ot,
  numOctaves: Se
}, Yi = {
  ...xt,
  // Color props
  color: w,
  backgroundColor: w,
  outlineColor: w,
  fill: w,
  stroke: w,
  // Border props
  borderColor: w,
  borderTopColor: w,
  borderRightColor: w,
  borderBottomColor: w,
  borderLeftColor: w,
  filter: jt,
  WebkitFilter: jt,
  mask: Ut,
  WebkitMask: Ut
}, Dn = (e) => Yi[e], Xi = /* @__PURE__ */ new Set([jt, Ut]);
function Rn(e, t) {
  let n = Dn(e);
  return Xi.has(n) || (n = I), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
const zi = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function qi(e, t, n) {
  let s = 0, i;
  for (; s < e.length && !i; ) {
    const r = e[s];
    typeof r == "string" && !zi.has(r) && Z(r).values.length && (i = e[s]), s++;
  }
  if (i && n)
    for (const r of t)
      e[r] = Rn(n, i);
}
class Hi extends ie {
  constructor(t, n, s, i, r) {
    super(t, n, s, i, r, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: s } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let l = 0; l < t.length; l++) {
      let f = t[l];
      if (typeof f == "string" && (f = f.trim(), Jt(f))) {
        const d = wn(f, n.current);
        d !== void 0 && (t[l] = d), l === t.length - 1 && (this.finalKeyframe = f);
      }
    }
    if (this.resolveNoneKeyframes(), !Cn.has(s) || t.length !== 2)
      return;
    const [i, r] = t, a = Ve(i), o = Ve(r), c = ue(i), u = ue(r);
    if (c !== u && $[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (a !== o)
      if (be(a) && be(o))
        for (let l = 0; l < t.length; l++) {
          const f = t[l];
          typeof f == "string" && (t[l] = parseFloat(f));
        }
      else $[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, s = [];
    for (let i = 0; i < t.length; i++)
      (t[i] === null || Wi(t[i])) && s.push(i);
    s.length && qi(t, s, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: s } = this;
    if (!t || !t.current)
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = $[s](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
    const i = n[n.length - 1];
    i !== void 0 && t.getValue(s, i).jump(i, !1);
  }
  measureEndState() {
    var o;
    const { element: t, name: n, unresolvedKeyframes: s } = this;
    if (!t || !t.current)
      return;
    const i = t.getValue(n);
    i && i.jump(this.measuredOrigin, !1);
    const r = s.length - 1, a = s[r];
    s[r] = $[n](t.measureViewportBox(), window.getComputedStyle(t.current)), a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a), (o = this.removedTransforms) != null && o.length && this.removedTransforms.forEach(([c, u]) => {
      t.getValue(c).set(u);
    }), this.resolveNoneKeyframes();
  }
}
const Zi = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function Lr(e, t, n) {
  if (e == null)
    return [];
  if (e instanceof EventTarget)
    return [e];
  if (typeof e == "string") {
    let s = document;
    t && (s = t.current);
    const i = (n == null ? void 0 : n[e]) ?? s.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e).filter((s) => s != null);
}
const Yt = (e, t) => t && typeof e == "number" ? t.transform(e) : e, { schedule: Ji } = /* @__PURE__ */ Qe(queueMicrotask, !1);
function Qi(e) {
  return Gn(e) && "ownerSVGElement" in e;
}
function $r(e) {
  return Qi(e) && e.tagName === "svg";
}
const tr = [...kn, w, I], er = (e) => tr.find(Fn(e)), we = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Wr = () => ({
  x: we(),
  y: we()
}), Ae = () => ({ min: 0, max: 0 }), Pn = () => ({
  x: Ae(),
  y: Ae()
}), nr = /* @__PURE__ */ new WeakMap();
function sr(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function ir(e) {
  return typeof e == "string" || Array.isArray(e);
}
const rr = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], ar = ["initial", ...rr];
function Bn(e) {
  return sr(e.animate) || ar.some((t) => ir(e[t]));
}
function or(e) {
  return !!(Bn(e) || e.variants);
}
function lr(e, t, n) {
  for (const s in t) {
    const i = t[s], r = n[s];
    if (P(i))
      e.addValue(s, i);
    else if (P(r))
      e.addValue(s, lt(i, { owner: e }));
    else if (r !== i)
      if (e.hasValue(s)) {
        const a = e.getValue(s);
        a.liveStyle === !0 ? a.jump(i) : a.hasAnimated || a.set(i);
      } else {
        const a = e.getStaticValue(s);
        e.addValue(s, lt(a !== void 0 ? a : i, { owner: e }));
      }
  }
  for (const s in n)
    t[s] === void 0 && e.removeValue(s);
  return t;
}
const Xt = { current: null }, En = { current: !1 }, ur = typeof window < "u";
function cr() {
  if (En.current = !0, !!ur)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), t = () => Xt.current = e.matches;
      e.addEventListener("change", t), t();
    } else
      Xt.current = !1;
}
const Ce = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let Mt = {};
function _r(e) {
  Mt = e;
}
function Gr() {
  return Mt;
}
class fr {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(t, n, s) {
    return {};
  }
  constructor({ parent: t, props: n, presenceContext: s, reducedMotionConfig: i, skipAnimations: r, blockInitialAnimation: a, visualState: o }, c = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = ie, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const y = R.now();
      this.renderScheduledAt < y && (this.renderScheduledAt = y, O.render(this.render, !1, !0));
    };
    const { latestValues: u, renderState: l } = o;
    this.latestValues = u, this.baseTarget = { ...u }, this.initialValues = n.initial ? { ...u } : {}, this.renderState = l, this.parent = t, this.props = n, this.presenceContext = s, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.skipAnimationsConfig = r, this.options = c, this.blockInitialAnimation = !!a, this.isControllingVariants = Bn(n), this.isVariantNode = or(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
    const { willChange: f, ...d } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const y in d) {
      const T = d[y];
      u[y] !== void 0 && P(T) && T.set(u[y]);
    }
  }
  mount(t) {
    var n, s;
    if (this.hasBeenMounted)
      for (const i in this.initialValues)
        (n = this.values.get(i)) == null || n.jump(this.initialValues[i]), this.latestValues[i] = this.initialValues[i];
    this.current = t, nr.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((i, r) => this.bindToMotionValue(r, i)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (En.current || cr(), this.shouldReduceMotion = Xt.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (s = this.parent) == null || s.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var t;
    this.projection && this.projection.unmount(), Rt(this.notifyUpdate), Rt(this.render), this.valueSubscriptions.forEach((n) => n()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (t = this.parent) == null || t.removeChild(this);
    for (const n in this.events)
      this.events[n].clear();
    for (const n in this.features) {
      const s = this.features[n];
      s && (s.unmount(), s.isMounted = !1);
    }
    this.current = null;
  }
  addChild(t) {
    this.children.add(t), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(t);
  }
  removeChild(t) {
    this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t);
  }
  bindToMotionValue(t, n) {
    if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(), n.accelerate && xn.has(t) && this.current instanceof HTMLElement) {
      const { factory: a, keyframes: o, times: c, ease: u, duration: l } = n.accelerate, f = new Tn({
        element: this.current,
        name: t,
        keyframes: o,
        times: c,
        ease: u,
        duration: /* @__PURE__ */ B(l)
      }), d = a(f);
      this.valueSubscriptions.set(t, () => {
        d(), f.cancel();
      });
      return;
    }
    const s = nt.has(t);
    s && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (a) => {
      this.latestValues[t] = a, this.props.onUpdate && O.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let r;
    typeof window < "u" && window.MotionCheckAppearSync && (r = window.MotionCheckAppearSync(this, t, n)), this.valueSubscriptions.set(t, () => {
      i(), r && r();
    });
  }
  sortNodePosition(t) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in Mt) {
      const n = Mt[t];
      if (!n)
        continue;
      const { isEnabled: s, Feature: i } = n;
      if (!this.features[t] && i && s(this.props) && (this.features[t] = new i(this)), this.features[t]) {
        const r = this.features[t];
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Pn();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(t, n) {
    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let s = 0; s < Ce.length; s++) {
      const i = Ce[s];
      this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
      const r = "on" + i, a = t[r];
      a && (this.propEventSubscriptions[i] = this.on(i, a));
    }
    this.prevMotionValues = lr(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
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
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(t, n) {
    const s = this.values.get(t);
    n !== s && (s && this.removeValue(t), this.bindToMotionValue(t, n), this.values.set(t, n), this.latestValues[t] = n.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    n && (n(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t])
      return this.props.values[t];
    let s = this.values.get(t);
    return s === void 0 && n !== void 0 && (s = lt(n === null ? void 0 : n, { owner: this }), this.addValue(t, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(t, n) {
    let s = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
    return s != null && (typeof s == "string" && (Ke(s) || Le(s)) ? s = parseFloat(s) : !er(s) && I.test(n) && (s = Rn(t, n)), this.setBaseTarget(t, P(s) ? s.get() : s)), P(s) ? s.get() : s;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(t) {
    var r;
    const { initial: n } = this.props;
    let s;
    if (typeof n == "string" || typeof n == "object") {
      const a = An(this.props, n, (r = this.presenceContext) == null ? void 0 : r.custom);
      a && (s = a[t]);
    }
    if (n && s !== void 0)
      return s;
    const i = this.getBaseTargetFromProps(this.props, t);
    return i !== void 0 && !P(i) ? i : this.initialValues[t] !== void 0 && s === void 0 ? void 0 : this.baseTarget[t];
  }
  on(t, n) {
    return this.events[t] || (this.events[t] = new _e()), this.events[t].add(n);
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
  scheduleRenderMicrotask() {
    Ji.render(this.render);
  }
}
class In extends fr {
  constructor() {
    super(...arguments), this.KeyframeResolver = Hi;
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    const s = t.style;
    return s ? s[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: s }) {
    delete n[t], delete s[t];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    P(t) && (this.childSubscription = t.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
function hr({ top: e, left: t, right: n, bottom: s }) {
  return {
    x: { min: t, max: n },
    y: { min: e, max: s }
  };
}
function jr({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function dr(e, t) {
  if (!t)
    return e;
  const n = t({ x: e.left, y: e.top }), s = t({ x: e.right, y: e.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: s.y,
    right: s.x
  };
}
function Dt(e) {
  return e === void 0 || e === 1;
}
function pr({ scale: e, scaleX: t, scaleY: n }) {
  return !Dt(e) || !Dt(t) || !Dt(n);
}
function mr(e) {
  return pr(e) || gr(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function gr(e) {
  return Fe(e.x) || Fe(e.y);
}
function Fe(e) {
  return e && e !== "0%";
}
function ke(e, t, n) {
  const s = e - n, i = t * s;
  return n + i;
}
function De(e, t, n, s, i) {
  return i !== void 0 && (e = ke(e, i, s)), ke(e, n, s) + t;
}
function zt(e, t = 0, n = 1, s, i) {
  e.min = De(e.min, t, n, s, i), e.max = De(e.max, t, n, s, i);
}
function yr(e, { x: t, y: n }) {
  zt(e.x, t.translate, t.scale, t.originPoint), zt(e.y, n.translate, n.scale, n.originPoint);
}
const Re = 0.999999999999, Pe = 1.0000000000001;
function Ur(e, t, n, s = !1) {
  var o;
  const i = n.length;
  if (!i)
    return;
  t.x = t.y = 1;
  let r, a;
  for (let c = 0; c < i; c++) {
    r = n[c], a = r.projectionDelta;
    const { visualElement: u } = r.options;
    u && u.props.style && u.props.style.display === "contents" || (s && r.options.layoutScroll && r.scroll && r !== r.root && (Vt(e.x, -r.scroll.offset.x), Vt(e.y, -r.scroll.offset.y)), a && (t.x *= a.x.scale, t.y *= a.y.scale, yr(e, a)), s && mr(r.latestValues) && br(e, r.latestValues, (o = r.layout) == null ? void 0 : o.layoutBox));
  }
  t.x < Pe && t.x > Re && (t.x = 1), t.y < Pe && t.y > Re && (t.y = 1);
}
function Vt(e, t) {
  e.min += t, e.max += t;
}
function Be(e, t, n, s, i = 0.5) {
  const r = tt(e.min, e.max, i);
  zt(e, t, n, r, s);
}
function Ee(e, t) {
  return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e;
}
function br(e, t, n) {
  const s = n ?? e;
  Be(e.x, Ee(t.x, s.x), t.scaleX, t.scale, t.originX), Be(e.y, Ee(t.y, s.y), t.scaleY, t.scale, t.originY);
}
function On(e, t) {
  return hr(dr(e.getBoundingClientRect(), t));
}
function Yr(e, t, n) {
  const s = On(e, n), { scroll: i } = t;
  return i && (Vt(s.x, i.offset.x), Vt(s.y, i.offset.y)), s;
}
const Tr = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, vr = et.length;
function xr(e, t, n) {
  let s = "", i = !0;
  for (let a = 0; a < vr; a++) {
    const o = et[a], c = e[o];
    if (c === void 0)
      continue;
    let u = !0;
    if (typeof c == "number")
      u = c === (o.startsWith("scale") ? 1 : 0);
    else {
      const l = parseFloat(c);
      u = o.startsWith("scale") ? l === 1 : l === 0;
    }
    if (!u || n) {
      const l = Yt(c, xt[o]);
      if (!u) {
        i = !1;
        const f = Tr[o] || o;
        s += `${f}(${l}) `;
      }
      n && (t[o] = l);
    }
  }
  const r = e.pathRotation;
  return r && (i = !1, s += `rotate(${Yt(r, xt.pathRotation)}) `), s = s.trim(), n ? s = n(t, i ? "" : s) : i && (s = "none"), s;
}
function Nn(e, t, n) {
  const { style: s, vars: i, transformOrigin: r } = e;
  let a = !1, o = !1;
  for (const c in t) {
    const u = t[c];
    if (nt.has(c)) {
      a = !0;
      continue;
    } else if (en(c)) {
      i[c] = u;
      continue;
    } else {
      const l = Yt(u, xt[c]);
      c.startsWith("origin") ? (o = !0, r[c] = l) : s[c] = l;
    }
  }
  if (t.transform || (a || n ? s.transform = xr(t, e.transform, n) : s.transform && (s.transform = "none")), o) {
    const { originX: c = "50%", originY: u = "50%", originZ: l = 0 } = r;
    s.transformOrigin = `${c} ${u} ${l}`;
  }
}
function Kn(e, { style: t, vars: n }, s, i) {
  const r = e.style;
  let a;
  for (a in t)
    r[a] = t[a];
  i == null || i.applyProjectionStyles(r, s);
  for (a in n)
    r.setProperty(a, n[a]);
}
function Ie(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
const st = {
  correct: (e, t) => {
    if (!t.target)
      return e;
    if (typeof e == "string")
      if (h.test(e))
        e = parseFloat(e);
      else
        return e;
    const n = Ie(e, t.target.x), s = Ie(e, t.target.y);
    return `${n}% ${s}%`;
  }
}, Mr = {
  correct: (e, { treeScale: t, projectionDelta: n }) => {
    const s = e, i = I.parse(e);
    if (i.length > 5)
      return s;
    const r = I.createTransformer(e), a = typeof i[0] != "number" ? 1 : 0, o = n.x.scale * t.x, c = n.y.scale * t.y;
    i[0 + a] /= o, i[1 + a] /= c;
    const u = tt(o, c, 0.5);
    return typeof i[2 + a] == "number" && (i[2 + a] /= u), typeof i[3 + a] == "number" && (i[3 + a] /= u), r(i);
  }
}, Vr = {
  borderRadius: {
    ...st,
    applyTo: [...Zi]
  },
  borderTopLeftRadius: st,
  borderTopRightRadius: st,
  borderBottomLeftRadius: st,
  borderBottomRightRadius: st,
  boxShadow: Mr
};
function Sr(e, { layout: t, layoutId: n }) {
  return nt.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Vr[e] || e === "opacity");
}
function Ln(e, t, n) {
  var a;
  const s = e.style, i = t == null ? void 0 : t.style, r = {};
  if (!s)
    return r;
  for (const o in s)
    (P(s[o]) || i && P(i[o]) || Sr(o, e) || ((a = n == null ? void 0 : n.getValue(o)) == null ? void 0 : a.liveStyle) !== void 0) && (r[o] = s[o]);
  return r;
}
function wr(e) {
  return window.getComputedStyle(e);
}
class Xr extends In {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = Kn;
  }
  mount(t) {
    X(!!t.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(t);
  }
  readValueFromInstance(t, n) {
    var s;
    if (nt.has(n))
      return (s = this.projection) != null && s.isProjecting ? Kt(n) : zs(t, n);
    {
      const i = wr(t), r = (en(n) ? i.getPropertyValue(n) : i[n]) || 0;
      return typeof r == "string" ? r.trim() : r;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return On(t, n);
  }
  build(t, n, s) {
    Nn(t, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Ln(t, n, s);
  }
}
const Ar = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Cr = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Fr(e, t, n = 1, s = 0, i = !0) {
  e.pathLength = 1;
  const r = i ? Ar : Cr;
  e[r.offset] = `${-s}`, e[r.array] = `${t} ${n}`;
}
const kr = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function Dr(e, {
  attrX: t,
  attrY: n,
  attrScale: s,
  pathLength: i,
  pathSpacing: r = 1,
  pathOffset: a = 0,
  // This is object creation, which we try to avoid per-frame.
  ...o
}, c, u, l) {
  if (Nn(e, o, u), c) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: f, style: d } = e;
  f.transform && (d.transform = f.transform, delete f.transform), (d.transform || f.transformOrigin) && (d.transformOrigin = f.transformOrigin ?? "50% 50%", delete f.transformOrigin), d.transform && (d.transformBox = (l == null ? void 0 : l.transformBox) ?? "fill-box", delete f.transformBox);
  for (const y of kr)
    f[y] !== void 0 && (d[y] = f[y], delete f[y]);
  t !== void 0 && (f.x = t), n !== void 0 && (f.y = n), s !== void 0 && (f.scale = s), i !== void 0 && Fr(f, i, r, a, !1);
}
const $n = /* @__PURE__ */ new Set([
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
]), Rr = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function Pr(e, t, n, s) {
  Kn(e, t, void 0, s);
  for (const i in t.attrs)
    e.setAttribute($n.has(i) ? i : re(i), t.attrs[i]);
}
function Br(e, t, n) {
  const s = Ln(e, t, n);
  for (const i in e)
    if (P(e[i]) || P(t[i])) {
      const r = et.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
      s[r] = e[i];
    }
  return s;
}
class zr extends In {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Pn;
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (nt.has(n)) {
      const s = Dn(n);
      return s && s.default || 0;
    }
    return n = $n.has(n) ? n : re(n), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Br(t, n, s);
  }
  build(t, n, s) {
    Dr(t, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(t, n, s, i) {
    Pr(t, n, s, i);
  }
  mount(t) {
    this.isSVGTag = Rr(t.tagName), super.mount(t);
  }
}
function qr(e, t, n) {
  const s = P(e) ? e : lt(e);
  return s.start(Sn("", s, t, n)), s.animation;
}
const Hr = Ne.createContext({
  transformPagePoint: (e) => e,
  isStatic: !1,
  reducedMotion: "never"
});
function Zr(e, t, n = 6) {
  const i = Math.max(1e-6, t - e) / n, r = 10 ** Math.floor(Math.log10(i)), a = ([1, 2, 2.5, 5, 10].find((l) => l * r >= i) ?? 10) * r, o = Math.floor(e / a + 1e-9) * a, c = Math.ceil(t / a - 1e-9) * a, u = [];
  for (let l = o; l <= c + a / 2; l += a) u.push(Math.abs(l) < a / 1e3 ? 0 : Number(l.toFixed(6)));
  return u;
}
const Jr = (e, t) => e === 0 ? "0" : e.toFixed(t < 0.1 ? 2 : t < 1 ? 1 : 0);
export {
  W as $,
  cr as A,
  Xt as B,
  Ir as C,
  ki as D,
  Gn as E,
  ir as F,
  ar as G,
  Xr as H,
  sr as I,
  Di as J,
  rr as K,
  H as L,
  Hr as M,
  ke as N,
  Zi as O,
  h as P,
  Xn as Q,
  J as R,
  zr as S,
  Wn as T,
  R as U,
  fr as V,
  O as W,
  Rt as X,
  _e as Y,
  Vn as Z,
  gt as _,
  tt as a,
  Nr as a0,
  Ji as a1,
  mr as a2,
  Vt as a3,
  br as a4,
  pr as a5,
  yr as a6,
  gr as a7,
  Ur as a8,
  Wr as a9,
  Vr as aa,
  Ki as ab,
  Gr as ac,
  _r as ad,
  Bn as ae,
  Sr as af,
  Nn as ag,
  Dr as ah,
  Rr as ai,
  or as aj,
  An as ak,
  Ln as al,
  Br as am,
  Ni as an,
  qt as ao,
  E as ap,
  Yr as aq,
  jr as ar,
  hr as as,
  Ii as at,
  Sn as au,
  _n as b,
  Pn as c,
  P as d,
  Ls as e,
  Fs as f,
  Ks as g,
  Ye as h,
  Hn as i,
  bn as j,
  Qi as k,
  $r as l,
  lt as m,
  Zr as n,
  qr as o,
  We as p,
  Kr as q,
  Lr as r,
  B as s,
  Jr as t,
  Or as u,
  nr as v,
  ut as w,
  X as x,
  Tt as y,
  En as z
};
