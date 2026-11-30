import { bS as He, b$ as fe, j as n, c8 as Te, c9 as Ie, r as m, aa as re, c as X, a as O, cc as je, cw as $e, a8 as Fe, I as Re, dk as Z, bD as _e, bd as pe, bP as Xe } from "./cards-Bp1C300k.js";
import { i as Ge, V as Ue, c as Ke, u as qe, M as Ze, m as ze, r as Ye, a as Je, b as De, d as Pe, e as Qe, f as et, g as tt, h as nt, j as st, s as rt, w as at, p as it, k as ot, l as lt, S as ct, H as ut, v as ue, o as dt, q as ft, x as pt, y as ht, C as mt, n as xt, t as gt } from "./chartTicks-BgG06nxi.js";
import { S as yt } from "./index-BLRDgWix.js";
import { C as bt } from "./Clock01Icon-C3kZ5xpy.js";
import { S as he, A as se, R as jt, L as vt } from "./Refresh01Icon-Cw8EHig-.js";
import { A as Ct, l as wt } from "./GaugeChart-CHu-VYQg.js";
import { S as ce } from "./index-CtxZV8Cf.js";
import { u as Nt, e as kt } from "./useBklitChartBox-BcO9hzG2.js";
import { l as Mt, m as St } from "./monotone-gHqj2mPc.js";
const At = He({
  defaultVariants: {
    color: "default",
    variant: "secondary"
  },
  slots: {
    base: "chip",
    label: "chip__label"
  },
  variants: {
    color: {
      accent: {
        base: "chip--accent"
      },
      danger: {
        base: "chip--danger"
      },
      default: {
        base: "chip--default"
      },
      success: {
        base: "chip--success"
      },
      warning: {
        base: "chip--warning"
      }
    },
    size: {
      lg: {
        base: "chip--lg"
      },
      md: {
        base: "chip--md"
      },
      sm: {
        base: "chip--sm"
      }
    },
    variant: {
      primary: {
        base: "chip--primary"
      },
      secondary: {
        base: "chip--secondary"
      },
      soft: {
        base: "chip--soft"
      },
      tertiary: {
        base: "chip--tertiary"
      }
    }
  }
}), Ve = /* @__PURE__ */ m.createContext({}), xe = ({
  children: e,
  className: t,
  color: s,
  size: r,
  variant: o,
  ...p
}) => {
  const c = fe.useMemo(() => At({
    color: s,
    size: r,
    variant: o
  }), [s, r, o]), b = fe.useMemo(() => typeof e == "string" || typeof e == "number" ? /* @__PURE__ */ n.jsx(ye, {
    children: e
  }) : e, [e]), x = fe.useMemo(() => ({
    slots: c
  }), [c]);
  return /* @__PURE__ */ n.jsx(Ve, {
    value: x,
    children: /* @__PURE__ */ n.jsx(Te.span, {
      ...p,
      className: Ie(c.base, t),
      "data-slot": "chip",
      children: b
    })
  });
};
xe.displayName = "HeroUI.Chip";
const ye = ({
  children: e,
  className: t,
  ...s
}) => {
  const {
    slots: r
  } = m.use(Ve);
  return /* @__PURE__ */ n.jsx(Te.span, {
    className: Ie(r == null ? void 0 : r.label, t),
    "data-slot": "chip-label",
    ...s,
    children: e
  });
};
ye.displayName = "HeroUI.Chip.Label";
const ve = Object.assign(xe, {
  Root: xe,
  Label: ye
}), xn = [
  ["path", { d: "M12 21C7.75736 21 5.63604 21 4.31802 19.682C3 18.364 3 16.2426 3 12C3 7.75736 3 5.63604 4.31802 4.31802C5.63604 3 7.75736 3 12 3C16.2426 3 18.364 3 19.682 4.31802C21 5.63604 21 7.75736 21 12C21 16.2426 21 18.364 19.682 19.682C18.364 21 16.2426 21 12 21Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 14L9 12C9.40894 11.5911 9.61341 11.3866 9.83398 11.2773C10.2536 11.0693 10.7464 11.0693 11.166 11.2773C11.3866 11.3866 11.5911 11.5911 12 12L12 12C12.4089 12.4089 12.6134 12.6134 12.834 12.7227C13.2536 12.9307 13.7464 12.9307 14.166 12.7227C14.3866 12.6134 14.5911 12.4089 15 12L17 10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Lt = [
  ["path", { d: "M19 4H5C4.06812 4 3.60218 4 3.23463 4.15224C2.74458 4.35523 2.35523 4.74458 2.15224 5.23463C2 5.60218 2 6.06812 2 7C2 7.93188 2 8.39782 2.15224 8.76537C2.35523 9.25542 2.74458 9.64477 3.23463 9.84776C3.60218 10 4.06812 10 5 10H19C19.9319 10 20.3978 10 20.7654 9.84776C21.2554 9.64477 21.6448 9.25542 21.8478 8.76537C22 8.39782 22 7.93188 22 7C22 6.06812 22 5.60218 21.8478 5.23463C21.6448 4.74458 21.2554 4.35523 20.7654 4.15224C20.3978 4 19.9319 4 19 4Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19 14H5C4.06812 14 3.60218 14 3.23463 14.1522C2.74458 14.3552 2.35523 14.7446 2.15224 15.2346C2 15.6022 2 16.0681 2 17C2 17.9319 2 18.3978 2.15224 18.7654C2.35523 19.2554 2.74458 19.6448 3.23463 19.8478C3.60218 20 4.06812 20 5 20H19C19.9319 20 20.3978 20 20.7654 19.8478C21.2554 19.6448 21.6448 19.2554 21.8478 18.7654C22 18.3978 22 17.9319 22 17C22 16.0681 22 15.6022 21.8478 15.2346C21.6448 14.7446 21.2554 14.3552 20.7654 14.1522C20.3978 14 19.9319 14 19 14Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M6.125 7H6M6.25 7C6.25 7.13807 6.13807 7.25 6 7.25C5.86193 7.25 5.75 7.13807 5.75 7C5.75 6.86193 5.86193 6.75 6 6.75C6.13807 6.75 6.25 6.86193 6.25 7Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M10.125 7H10M10.25 7C10.25 7.13807 10.1381 7.25 10 7.25C9.86193 7.25 9.75 7.13807 9.75 7C9.75 6.86193 9.86193 6.75 10 6.75C10.1381 6.75 10.25 6.86193 10.25 7Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M6.125 17H6M6.25 17C6.25 17.1381 6.13807 17.25 6 17.25C5.86193 17.25 5.75 17.1381 5.75 17C5.75 16.8619 5.86193 16.75 6 16.75C6.13807 16.75 6.25 16.8619 6.25 17Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M10.125 17H10M10.25 17C10.25 17.1381 10.1381 17.25 10 17.25C9.86193 17.25 9.75 17.1381 9.75 17C9.75 16.8619 9.86193 16.75 10 16.75C10.1381 16.75 10.25 16.8619 10.25 17Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
], Et = (e, t, s) => {
  const r = t - e;
  return ((s - e) % r + r) % r + e;
};
// @__NO_SIDE_EFFECTS__
function Oe(e, t) {
  return Ge(e) ? e[Et(0, e.length, t)] : e;
}
class Tt {
  constructor(t) {
    this.stop = () => this.runAll("stop"), this.animations = t.filter(Boolean);
  }
  get finished() {
    return Promise.all(this.animations.map((t) => t.finished));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(t) {
    return this.animations[0][t];
  }
  setAll(t, s) {
    for (let r = 0; r < this.animations.length; r++)
      this.animations[r][t] = s;
  }
  attachTimeline(t) {
    const s = this.animations.map((r) => r.attachTimeline(t));
    return () => {
      s.forEach((r, o) => {
        r && r(), this.animations[o].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(t) {
    this.setAll("time", t);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(t) {
    this.setAll("speed", t);
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return Ce(this.animations, "duration");
  }
  get iterationDuration() {
    return Ce(this.animations, "iterationDuration");
  }
  runAll(t) {
    this.animations.forEach((s) => s[t]());
  }
  play() {
    this.runAll("play");
  }
  pause() {
    this.runAll("pause");
  }
  cancel() {
    this.runAll("cancel");
  }
  complete() {
    this.runAll("complete");
  }
}
function Ce(e, t) {
  let s = 0;
  for (let r = 0; r < e.length; r++) {
    const o = e[r][t];
    o !== null && o > s && (s = o);
  }
  return s;
}
class It extends Tt {
  then(t, s) {
    return this.finished.finally(t).then(() => {
    });
  }
}
function Rt(e, t) {
  return e in t;
}
class zt extends Ue {
  constructor() {
    super(...arguments), this.type = "object";
  }
  readValueFromInstance(t, s) {
    if (Rt(s, t)) {
      const r = t[s];
      if (typeof r == "string" || typeof r == "number")
        return r;
    }
  }
  getBaseTargetFromProps() {
  }
  removeValueFromRenderState(t, s) {
    delete s.output[t];
  }
  measureInstanceViewportBox() {
    return Ke();
  }
  build(t, s) {
    Object.assign(t.output, s);
  }
  renderInstance(t, { output: s }) {
    Object.assign(t, s);
  }
  sortInstanceNodePosition() {
    return 0;
  }
}
function Dt(e) {
  const t = qe(() => ze(e)), { isStatic: s } = m.useContext(Ze);
  if (s) {
    const [, r] = m.useState(e);
    m.useEffect(() => t.on("change", r), []);
  }
  return t;
}
function be(e) {
  return typeof e == "object" && !Array.isArray(e);
}
function We(e, t, s, r) {
  return e == null ? [] : typeof e == "string" && be(t) ? Ye(e, s, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((o) => o != null) : [e];
}
function Pt(e, t, s) {
  return e * (t + 1) + s * t;
}
function we(e, t, s, r) {
  return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? s : t.startsWith("<") ? Math.max(0, s + parseFloat(t.slice(1))) : r.get(t) ?? e;
}
function Vt(e, t, s) {
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    o.at > t && o.at < s && (De(e, o), r--);
  }
}
function Ot(e, t, s, r, o, p) {
  Vt(e, o, p);
  for (let c = 0; c < t.length; c++)
    e.push({
      value: t[c],
      at: Je(o, p, r[c]),
      easing: /* @__PURE__ */ Oe(s, c)
    });
}
function Wt(e, t, s = 0) {
  const r = t + 1 + t * s;
  for (let o = 0; o < e.length; o++)
    e[o] = e[o] / r;
}
function Bt(e, t) {
  return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
const Ht = "easeInOut", me = 20;
function $t(e, { defaultTransition: t = {}, ...s } = {}, r, o) {
  const p = t.duration || 0.3, c = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = {}, A = /* @__PURE__ */ new Map();
  let M = 0, l = 0, I = 0;
  for (let S = 0; S < e.length; S++) {
    const T = e[S];
    if (typeof T == "string") {
      A.set(T, l);
      continue;
    } else if (!Array.isArray(T)) {
      A.set(T.name, we(l, T.at, M, A));
      continue;
    }
    let [N, g, w = {}] = T;
    w.at !== void 0 && (l = we(l, w.at, M, A));
    let y = 0;
    const d = (j, V, L, R = 0, _ = 0) => {
      const v = Ft(j), { delay: W = 0, times: E = Qe(v), type: K = t.type || "keyframes", repeat: z, repeatType: C, repeatDelay: G = 0, ...B } = V;
      let { ease: D = t.ease || "easeOut", duration: P } = V;
      const Q = typeof W == "function" ? W(R, _) : W, ae = v.length, ie = st(K) ? K : o == null ? void 0 : o[K || "keyframes"];
      if (ae <= 2 && ie) {
        let U = 100;
        if (ae === 2 && Gt(v)) {
          const a = v[1] - v[0];
          U = Math.abs(a);
        }
        const q = {
          ...t,
          ...B
        };
        P !== void 0 && (q.duration = rt(P));
        const J = et(q, U, ie);
        D = J.ease, P = J.duration;
      }
      P ?? (P = p);
      const oe = l + Q;
      E.length === 1 && E[0] === 0 && (E[1] = 1);
      const le = E.length - v.length;
      if (le > 0 && tt(E, le), v.length === 1 && v.unshift(null), z && at(z < me, `Sequence segments can't repeat ${z} times — ignoring repeat option. Use a value below ${me} or apply repeat at the sequence level instead.`), z && z < me) {
        const U = P > 0 ? G / P : 0;
        P = Pt(P, z, G);
        const q = [...v], J = [...E];
        D = Array.isArray(D) ? [...D] : [D];
        const a = [...D], i = C === "reverse" || C === "mirror";
        let u = q, f = a;
        i && (u = [...q].reverse(), C === "reverse" && (f = [...a].reverse().map((h) => typeof h == "function" ? nt(h) : h)));
        for (let h = 0; h < z; h++) {
          const k = i && h % 2 === 0, H = k ? u : q, $ = k ? f : a, te = (h + 1) * (1 + U);
          U > 0 && (v.push(v[v.length - 1]), E.push(te), D.push("linear")), v.push(...H);
          for (let F = 0; F < H.length; F++)
            E.push(J[F] + te), D.push(F === 0 ? "linear" : /* @__PURE__ */ Oe($, F - 1));
        }
        Wt(E, z, U);
      }
      const ee = oe + P;
      Ot(L, v, D, E, oe, ee), y = Math.max(Q + P, y), I = Math.max(ee, I);
    };
    if (Pe(N)) {
      const j = Ne(N, b);
      d(g, w, ke("default", j));
    } else {
      const j = We(N, g, r, x), V = j.length;
      for (let L = 0; L < V; L++) {
        g = g, w = w;
        const R = j[L], _ = Ne(R, b);
        for (const v in g)
          d(g[v], _t(w, v), ke(v, _), L, V);
      }
    }
    M = l, l += y;
  }
  return b.forEach((S, T) => {
    for (const N in S) {
      const g = S[N];
      g.sort(Bt);
      const w = [], y = [], d = [];
      for (let R = 0; R < g.length; R++) {
        const { at: _, value: v, easing: W } = g[R];
        w.push(v), y.push(it(0, I, _)), d.push(W || "easeOut");
      }
      y[0] !== 0 && (y.unshift(0), w.unshift(w[0]), d.unshift(Ht)), y[y.length - 1] !== 1 && (y.push(1), w.push(null)), c.has(T) || c.set(T, {
        keyframes: {},
        transition: {}
      });
      const j = c.get(T);
      j.keyframes[N] = w;
      const { type: V, ...L } = t;
      j.transition[N] = {
        ...L,
        duration: I,
        ease: d,
        times: y,
        ...s
      };
    }
  }), c;
}
function Ne(e, t) {
  return !t.has(e) && t.set(e, {}), t.get(e);
}
function ke(e, t) {
  return t[e] || (t[e] = []), t[e];
}
function Ft(e) {
  return Array.isArray(e) ? e : [e];
}
function _t(e, t) {
  return e && e[t] ? {
    ...e,
    ...e[t]
  } : { ...e };
}
const Xt = (e) => typeof e == "number", Gt = (e) => e.every(Xt);
function Ut(e) {
  const t = {
    presenceContext: null,
    props: {},
    visualState: {
      renderState: {
        transform: {},
        transformOrigin: {},
        style: {},
        vars: {},
        attrs: {}
      },
      latestValues: {}
    }
  }, s = ot(e) && !lt(e) ? new ct(t) : new ut(t);
  s.mount(e), ue.set(e, s);
}
function Kt(e) {
  const t = {
    presenceContext: null,
    props: {},
    visualState: {
      renderState: {
        output: {}
      },
      latestValues: {}
    }
  }, s = new zt(t);
  s.mount(e), ue.set(e, s);
}
function qt(e, t) {
  return Pe(e) || typeof e == "number" || typeof e == "string" && !be(t);
}
function Be(e, t, s, r) {
  const o = [];
  if (qt(e, t))
    o.push(dt(e, be(t) && t.default || t, s && (s.default || s)));
  else {
    if (e == null)
      return o;
    const p = We(e, t, r), c = p.length;
    pt(!!c, "No valid elements provided.", "no-valid-elements");
    for (let b = 0; b < c; b++) {
      const x = p[b], A = x instanceof Element ? Ut : Kt;
      ue.has(x) || A(x);
      const M = ue.get(x), l = { ...s };
      "delay" in l && typeof l.delay == "function" && (l.delay = l.delay(b, c)), o.push(...ft(M, { ...t, transition: l }, {}));
    }
  }
  return o;
}
function Zt(e, t, s) {
  const r = [], o = e.map((c) => {
    if (Array.isArray(c) && typeof c[0] == "function") {
      const b = c[0], x = ze(0);
      return x.on("change", b), c.length === 1 ? [x, [0, 1]] : c.length === 2 ? [x, [0, 1], c[1]] : [x, c[1], c[2]];
    }
    return c;
  });
  return $t(o, t, s, { spring: ht }).forEach(({ keyframes: c, transition: b }, x) => {
    r.push(...Be(x, c, b));
  }), r;
}
function Yt(e) {
  return Array.isArray(e) && e.some(Array.isArray);
}
function Jt(e = {}) {
  const { scope: t, reduceMotion: s, skipAnimations: r } = e;
  function o(p, c, b) {
    let x = [], A;
    const M = {};
    if (s !== void 0 && (M.reduceMotion = s), r !== void 0 && (M.skipAnimations = r), Yt(p)) {
      const { onComplete: I, ...S } = c || {};
      typeof I == "function" && (A = I), x = Zt(p, { ...M, ...S }, t);
    } else {
      const { onComplete: I, ...S } = b || {};
      typeof I == "function" && (A = I), x = Be(p, c, { ...M, ...S }, t);
    }
    const l = new It(x);
    return A && l.finished.then(A), t && (t.animations.push(l), l.finished.then(() => {
      De(t.animations, l);
    })), l;
  }
  return o;
}
const Me = Jt(), Se = 0.35, Qt = 0.11, en = 6, tn = 100, Ae = 0.35, nn = { type: "spring", stiffness: 420, damping: 38 }, sn = [0.23, 1, 0.32, 1], Le = (e, t, s) => e + (t - e) * s, ge = (e, t, s) => Math.min(Math.max(e, t), s);
function rn(e, t) {
  const s = e.length - 1;
  if (s < 0) return null;
  const r = ge(t, 0, s), o = Math.min(Math.floor(r), Math.max(s - 1, 0)), p = e[o], c = e[Math.min(o + 1, s)], b = r - o;
  let x = Le(p.left, c.left, b), A = Le(p.width, c.width, b);
  const M = t < 0 ? -t : t - s;
  if (M > 0) {
    const l = A * Math.min(M, 0.5) * 0.4;
    A -= l, t > s && (x += l);
  }
  return { left: x, width: A, top: p.top, height: p.height };
}
function an(e, t) {
  return e < 0 ? e * Se : e > t ? t + (e - t) * Se : e;
}
function Ee(e, t, s, r, o = !1) {
  const p = !s || t;
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    e.icon ? /* @__PURE__ */ n.jsx(O, { icon: e.icon, size: 16, className: "shrink-0" }) : null,
    /* @__PURE__ */ n.jsx("span", { className: X("whitespace-nowrap", !p && "hidden md:inline"), children: e.title }),
    (o || t) && e.badge ? /* @__PURE__ */ n.jsx(
      je,
      {
        size: "sm",
        variant: "soft",
        color: r ? "default" : e.badgeTone ?? "default",
        className: X(
          "static transform-none! min-h-4.5 min-w-0 rounded-full border-0 px-1.5 py-0 text-[10px] font-semibold tabular-nums",
          !o && "md:hidden",
          r && "bg-black/20 text-[var(--accent-foreground)]"
        ),
        children: /* @__PURE__ */ n.jsx(je.Label, { children: e.badge })
      }
    ) : null
  ] });
}
function gn({
  items: e,
  defaultTabId: t,
  value: s,
  onChange: r,
  className: o,
  activeColor: p = "pro-accent",
  activeTextColor: c = "text-[var(--accent-foreground)]",
  label: b = "Sections",
  mobileIconOnlyInactive: x = !1,
  badges: A = "selected-mobile"
}) {
  const M = A === "always", l = e.length, I = e.some((a) => a.content !== void 0), S = (a) => Math.max(e.findIndex((i) => i.id === a), 0), [T, N] = m.useState(() => S(t)), g = s === void 0 ? ge(T, 0, Math.max(l - 1, 0)) : S(s), [w] = m.useState(g), y = Dt(g), d = m.useId(), j = m.useRef(null), V = m.useRef(null), L = m.useRef(null), R = m.useRef([]), _ = m.useRef([]), v = m.useRef([]), W = m.useRef({ width: 0, height: 0 }), E = m.useRef(null), K = m.useRef(g), z = m.useRef(null), C = m.useRef(!1), G = m.useRef(!1), B = m.useRef({ count: l, items: e, selected: g, onChange: r });
  B.current = { count: l, items: e, selected: g, onChange: r };
  const D = m.useCallback(
    (a) => {
      const i = L.current;
      i && (i.style.transform = `translate3d(${-a * 100 / Math.max(l, 1)}%, 0, 0)`), _.current.forEach((h, k) => {
        if (h) {
          const H = Math.min(Math.abs(a - k), 1);
          h.style.opacity = String(1 - H * (1 - Ae));
        }
      });
      const u = V.current, f = rn(v.current, a);
      if (u && f) {
        const h = Math.max(0, W.current.width - f.left - f.width), k = Math.max(0, W.current.height - f.top - f.height);
        u.style.clipPath = `inset(${f.top}px ${h}px ${k}px ${f.left}px round ${f.height / 2}px)`;
      }
    },
    [l]
  );
  m.useLayoutEffect(() => {
    var H;
    const a = j.current;
    if (!a) return;
    let i = !0, u = 0;
    const f = () => {
      if (!i) return;
      const $ = a.getBoundingClientRect(), te = $.width / (a.offsetWidth || 1), F = Math.abs(te - 1) < 0.01 ? 1 : te;
      W.current = { width: $.width / F, height: $.height / F }, v.current = R.current.slice(0, l).map((de) => {
        const ne = de == null ? void 0 : de.getBoundingClientRect();
        return ne ? {
          left: (ne.left - $.left) / F,
          width: ne.width / F,
          top: (ne.top - $.top) / F,
          height: ne.height / F
        } : { left: 0, width: 0, top: 0, height: 0 };
      }), D(y.get());
    }, h = () => {
      u && window.cancelAnimationFrame(u), u = window.requestAnimationFrame(f);
    };
    f();
    const k = new ResizeObserver(h);
    return k.observe(a), R.current.slice(0, l).forEach(($) => {
      $ && k.observe($);
    }), (H = document.fonts) == null || H.ready.then(f).catch(() => {
    }), () => {
      i = !1, u && window.cancelAnimationFrame(u), k.disconnect();
    };
  }, [l, g, e, D, y]), m.useEffect(() => {
    const a = y.on("change", D), i = window.matchMedia("(prefers-reduced-motion: reduce)"), u = () => {
      G.current = i.matches;
    };
    return u(), i.addEventListener("change", u), () => {
      var f;
      a(), i.removeEventListener("change", u), (f = E.current) == null || f.stop();
    };
  }, [D, y]);
  const P = m.useCallback(
    (a, i = {}) => {
      var u;
      if (K.current = a, (u = E.current) == null || u.stop(), E.current = null, i.instant) {
        y.jump(a);
        return;
      }
      E.current = G.current ? Me(y, a, { duration: 0.15, ease: sn }) : Me(y, a, { ...nn, velocity: i.velocity ?? 0 });
    },
    [y]
  ), Q = m.useCallback(
    (a, i) => {
      var H, $;
      const { count: u, items: f, selected: h } = B.current;
      if (u === 0) return;
      const k = ge(a, 0, u - 1);
      P(k, i), k !== h && (N(k), ($ = (H = B.current).onChange) == null || $.call(H, f[k].id));
    },
    [P]
  );
  m.useEffect(() => {
    g !== K.current && !z.current && P(g);
  }, [g, P]), m.useEffect(() => {
    const a = R.current[g];
    a == null || a.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }, [g]);
  const ae = (a, i) => {
    var h, k;
    if (l === 0) return;
    const f = {
      ArrowRight: (i + 1) % l,
      ArrowLeft: (i - 1 + l) % l,
      Home: 0,
      End: l - 1
    }[a.key];
    f !== void 0 && (a.preventDefault(), (k = (h = R.current[f]) == null ? void 0 : h.querySelector("button")) == null || k.focus(), Q(f, { instant: a.repeat }));
  }, ie = (a) => {
    !I || l < 2 || a.pointerType === "mouse" && a.button !== 0 || (z.current = {
      pointerId: a.pointerId,
      startX: a.clientX,
      startY: a.clientY,
      startProgress: y.get(),
      axis: null,
      width: a.currentTarget.clientWidth || 1,
      samples: [{ x: a.clientX, t: a.timeStamp }]
    });
  }, oe = (a, i) => {
    var h;
    const u = i.clientX - a.startX, f = i.clientY - a.startY;
    Math.max(Math.abs(u), Math.abs(f)) < en || (a.axis = Math.abs(u) > Math.abs(f) ? "x" : "y", a.axis === "x" && ((h = E.current) == null || h.stop(), a.startProgress = y.get(), a.startX = i.clientX, a.samples = [{ x: i.clientX, t: i.timeStamp }], i.currentTarget.setPointerCapture(i.pointerId), i.currentTarget.dataset.dragging = ""));
  }, le = (a) => {
    const i = z.current;
    if (!i || i.pointerId !== a.pointerId || (i.axis === null && oe(i, a), i.axis !== "x")) return;
    for (i.samples.push({ x: a.clientX, t: a.timeStamp }); i.samples.length > 2 && a.timeStamp - i.samples[0].t > tn; )
      i.samples.shift();
    const u = i.startProgress - (a.clientX - i.startX) / i.width;
    y.set(an(u, l - 1));
  }, ee = (a, i) => {
    const u = z.current;
    if (!u || u.pointerId !== a.pointerId || (z.current = null, delete a.currentTarget.dataset.dragging, u.axis !== "x")) return;
    i || (C.current = !0, window.setTimeout(() => {
      C.current = !1;
    }, 0));
    const f = u.samples[0], h = (a.clientX - f.x) / Math.max(a.timeStamp - f.t, 1), k = y.get();
    let H = Math.round(k);
    !i && Math.abs(h) > Qt && (H = h < 0 ? Math.floor(k) + 1 : Math.ceil(k) - 1), Q(H, { velocity: -h * 1e3 / u.width });
  }, U = (a) => `${d}-tab-${a}`, q = (a) => `${d}-panel-${a}`, J = "inline-flex h-9! min-h-9! w-auto! min-w-0! shrink-0 items-center justify-center gap-1.5! rounded-full! text-sm! leading-none font-medium! whitespace-nowrap [&_svg]:mx-0! [&_svg]:my-0! [&_svg]:size-4!";
  return /* @__PURE__ */ n.jsxs("div", { className: X("flex min-w-0 flex-col gap-3", o), children: [
    /* @__PURE__ */ n.jsx(yt, { orientation: "horizontal", hideScrollBar: !0, className: "w-full max-w-full overflow-x-auto p-0.5", children: /* @__PURE__ */ n.jsxs(
      "div",
      {
        ref: j,
        role: "group",
        "aria-label": b,
        className: "pro-surface relative inline-flex w-max items-center gap-0.5 rounded-full p-1",
        children: [
          e.map((a, i) => {
            const u = i === g, f = !x || u;
            return /* @__PURE__ */ n.jsx(
              "div",
              {
                ref: (h) => {
                  R.current[i] = h;
                },
                className: "inline-flex shrink-0",
                children: /* @__PURE__ */ n.jsx(
                  re,
                  {
                    id: U(i),
                    variant: "ghost",
                    "aria-pressed": u,
                    "aria-label": a.ariaLabel ?? a.title,
                    excludeFromTabOrder: !u,
                    onPress: () => Q(i),
                    onKeyDown: (h) => ae(h, i),
                    className: X(
                      J,
                      "text-muted transition-colors hover:text-foreground",
                      f ? "px-3!" : "px-2.5! md:px-3!"
                    ),
                    children: Ee(a, u, x, !1, M)
                  }
                )
              },
              a.id
            );
          }),
          /* @__PURE__ */ n.jsx(
            "div",
            {
              ref: V,
              "aria-hidden": "true",
              className: X("pointer-events-none absolute inset-0 z-10 flex items-center gap-0.5 p-1", p),
              style: { clipPath: "inset(0 100% 0 0)" },
              children: e.map((a, i) => {
                const u = i === g, f = !x || u;
                return /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: X(
                      J,
                      f ? "px-3!" : "px-2.5! md:px-3!",
                      c
                    ),
                    children: Ee(a, u, x, !0, M)
                  },
                  a.id
                );
              })
            }
          )
        ]
      }
    ) }),
    I ? /* @__PURE__ */ n.jsx(
      "div",
      {
        className: "relative touch-pan-y select-none overflow-hidden rounded-2xl pro-surface data-dragging:cursor-grabbing",
        onClickCapture: (a) => {
          C.current && (C.current = !1, a.preventDefault(), a.stopPropagation());
        },
        onLostPointerCapture: (a) => ee(a, !1),
        onPointerCancel: (a) => ee(a, !0),
        onPointerDown: ie,
        onPointerMove: le,
        onPointerUp: (a) => ee(a, !1),
        children: /* @__PURE__ */ n.jsx(
          "div",
          {
            ref: L,
            className: "flex will-change-transform",
            style: {
              width: `${l * 100}%`,
              transform: `translate3d(${-w * 100 / l}%, 0, 0)`
            },
            children: e.map((a, i) => /* @__PURE__ */ n.jsx(
              "div",
              {
                id: q(i),
                ref: (u) => {
                  _.current[i] = u;
                },
                role: "tabpanel",
                "aria-labelledby": U(i),
                inert: i !== g,
                tabIndex: i === g ? 0 : -1,
                className: "p-4 outline-none",
                style: {
                  width: `${100 / l}%`,
                  opacity: i === w ? 1 : Ae
                },
                children: a.content
              },
              a.id
            ))
          }
        )
      }
    ) : null
  ] });
}
function yn() {
  return /* @__PURE__ */ n.jsxs("div", { "aria-busy": "true", "aria-label": "Loading", className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ n.jsx(he, { className: "h-11 w-72 rounded-full" }),
    /* @__PURE__ */ n.jsx("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-4", children: [0, 1, 2, 3].map((e) => /* @__PURE__ */ n.jsx(he, { className: "h-[88px] rounded-[20px]" }, e)) }),
    /* @__PURE__ */ n.jsx(he, { className: "h-[260px] rounded-[26px]" })
  ] });
}
function bn({ haUrl: e, title: t, body: s, icon: r = Lt }) {
  return /* @__PURE__ */ n.jsxs("section", { "aria-label": t, className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ n.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ n.jsx(O, { icon: r, size: 30 }) }),
    /* @__PURE__ */ n.jsxs("div", { className: "max-w-md", children: [
      /* @__PURE__ */ n.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: t }),
      /* @__PURE__ */ n.jsx("p", { className: "mt-2 text-[15px] text-muted", children: s })
    ] }),
    e ? /* @__PURE__ */ n.jsxs(re, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(`${e.replace(/\/$/, "")}/config/integrations/dashboard`, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ n.jsx(O, { icon: vt, size: 16 }),
      "Add an integration in Home Assistant"
    ] }) : null
  ] });
}
function jn({ children: e }) {
  const t = () => {
    const s = pe.getCurrentUrl(), r = pe.getCurrentToken();
    s && r && pe.connect(s, r, !0);
  };
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ n.jsxs(se, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ n.jsx(se.Indicator, { children: /* @__PURE__ */ n.jsx(O, { icon: Re, size: 18 }) }),
      /* @__PURE__ */ n.jsxs(se.Content, { children: [
        /* @__PURE__ */ n.jsx(se.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ n.jsx(se.Description, { children: "Showing what was last reported. The controls are paused until it’s back." })
      ] }),
      /* @__PURE__ */ n.jsxs(re, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: t, children: [
        /* @__PURE__ */ n.jsx(O, { icon: jt, size: 15 }),
        "Retry"
      ] })
    ] }),
    e ? /* @__PURE__ */ n.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: e }) : null
  ] });
}
function vn({ options: e, value: t, onChange: s }) {
  return /* @__PURE__ */ n.jsx($e, { "aria-label": "History window", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([t]), onSelectionChange: (r) => s(String([...r][0])), children: e.map((r) => /* @__PURE__ */ n.jsxs(Fe, { id: r.id, className: "gap-1 px-3 text-[13px]", children: [
    /* @__PURE__ */ n.jsx(O, { icon: bt, size: 13 }),
    r.label
  ] }, r.id)) });
}
function Cn({ ask: e, onClose: t, onConfirm: s, page: r }) {
  return /* @__PURE__ */ n.jsx(Z.Backdrop, { isOpen: e !== null, onOpenChange: (o) => !o && t(), children: /* @__PURE__ */ n.jsx(Z.Container, { size: "sm", children: /* @__PURE__ */ n.jsxs(Z.Dialog, { className: "pro", "data-page": r, children: [
    /* @__PURE__ */ n.jsxs(Z.Header, { children: [
      /* @__PURE__ */ n.jsx(Z.Icon, { status: e != null && e.danger ? "danger" : "warning" }),
      /* @__PURE__ */ n.jsx(Z.Heading, { children: e == null ? void 0 : e.title })
    ] }),
    /* @__PURE__ */ n.jsx(Z.Body, { children: /* @__PURE__ */ n.jsx("p", { className: "text-sm", children: e == null ? void 0 : e.body }) }),
    /* @__PURE__ */ n.jsxs(Z.Footer, { className: "gap-2", children: [
      /* @__PURE__ */ n.jsxs(re, { size: "sm", variant: "tertiary", className: "gap-1.5", onPress: t, children: [
        /* @__PURE__ */ n.jsx(O, { icon: _e, size: 15 }),
        "Cancel"
      ] }),
      /* @__PURE__ */ n.jsxs(
        re,
        {
          size: "sm",
          variant: e != null && e.danger ? "danger" : "primary",
          className: "gap-1.5",
          onPress: () => {
            e && s(e), t();
          },
          children: [
            e ? /* @__PURE__ */ n.jsx(O, { icon: e.icon, size: 15 }) : null,
            e == null ? void 0 : e.label
          ]
        }
      )
    ] })
  ] }) }) });
}
const wn = { success: "var(--success)", warning: "var(--warning)", danger: "var(--danger)" }, Nn = (e, t, s) => e < t ? "success" : e < s ? "warning" : "danger";
function kn({ id: e, title: t, summary: s, icon: r, aside: o, children: p }) {
  return /* @__PURE__ */ n.jsxs("section", { id: e, "aria-label": t, className: "flex scroll-mt-32 flex-col gap-3", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-x-2.5 gap-y-1 px-1", children: [
      /* @__PURE__ */ n.jsx(O, { icon: r, size: 19, className: "shrink-0 text-[var(--accent)]" }),
      /* @__PURE__ */ n.jsx("h2", { className: "shrink-0 whitespace-nowrap text-[19px] font-semibold", children: t }),
      s ? /* @__PURE__ */ n.jsx("span", { className: "min-w-0 truncate text-[15px] opacity-60", children: s }) : null,
      o ? /* @__PURE__ */ n.jsx("div", { className: "ml-auto flex items-center gap-2", children: o }) : null
    ] }),
    p
  ] });
}
function Mn({ title: e, icon: t, aside: s, className: r, children: o }) {
  return /* @__PURE__ */ n.jsxs("div", { className: X("pro-surface flex min-w-0 flex-col gap-3 rounded-[26px] p-4 sm:p-5", r), children: [
    e ? /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      t ? /* @__PURE__ */ n.jsx(O, { icon: t, size: 16, className: "shrink-0 opacity-70" }) : null,
      /* @__PURE__ */ n.jsx("span", { className: "text-[15px] font-semibold", children: e }),
      s ? /* @__PURE__ */ n.jsx("div", { className: "ml-auto flex flex-wrap items-center gap-2", children: s }) : null
    ] }) : null,
    o
  ] });
}
function Sn({ tone: e, children: t }) {
  return /* @__PURE__ */ n.jsxs(ve, { size: "sm", variant: "soft", color: e, children: [
    /* @__PURE__ */ n.jsx(O, { icon: e === "success" ? Xe : Re, size: 13 }),
    /* @__PURE__ */ n.jsx(ve.Label, { children: t })
  ] });
}
function An({ icon: e, label: t, value: s, sub: r }) {
  return /* @__PURE__ */ n.jsxs("div", { className: "pro-soft flex min-w-0 flex-col gap-1 rounded-[20px] px-4 py-3", children: [
    /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-1.5 text-[12px] font-medium text-muted", children: [
      /* @__PURE__ */ n.jsx(O, { icon: e, size: 14, className: "shrink-0" }),
      /* @__PURE__ */ n.jsx("span", { className: "truncate", children: t })
    ] }),
    /* @__PURE__ */ n.jsx("span", { className: X("line-clamp-2 break-words font-semibold leading-tight tabular-nums", s.length > 10 ? "text-[16px]" : "text-[19px]"), title: s, children: s }),
    r ? /* @__PURE__ */ n.jsx("span", { className: "truncate text-[12px] text-muted", children: r }) : null
  ] });
}
function Ln({ items: e }) {
  return /* @__PURE__ */ n.jsx("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]", children: e.map((t) => /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-1.5", children: [
    /* @__PURE__ */ n.jsx("span", { className: "size-2 rounded-full", style: { background: t.color } }),
    /* @__PURE__ */ n.jsx("span", { className: "text-muted", children: t.label }),
    t.value ? /* @__PURE__ */ n.jsx("span", { className: "font-mono font-semibold tabular-nums", children: t.value }) : null
  ] }, t.label)) });
}
function En({ loading: e, height: t = 168 }) {
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col items-center justify-center gap-1.5 text-center text-[13px] text-muted", style: { height: t }, children: [
    /* @__PURE__ */ n.jsx(O, { icon: mt, size: 20, className: "opacity-60" }),
    e ? "Loading history…" : "No history for this window. Home Assistant’s recorder hasn’t kept any yet."
  ] });
}
const Tn = (e) => e.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), In = (e) => /^(normal|healthy|good|pass(ed)?|online|ok|running|active|idle|connected|on)\b/i.test(e.trim()) ? "success" : /(fail|error|crit|offline|degrad|bad|disconnected)/i.test(e) ? "danger" : "warning";
function Rn({ icon: e, label: t, sub: s, on: r, onChange: o, disabled: p }) {
  return /* @__PURE__ */ n.jsxs("div", { className: "flex min-w-0 items-center gap-3 py-2", children: [
    /* @__PURE__ */ n.jsx("span", { className: X("grid size-9 shrink-0 place-items-center rounded-full", r ? "bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-[var(--accent)]" : "pro-soft text-muted"), children: /* @__PURE__ */ n.jsx(O, { icon: e, size: 17 }) }),
    /* @__PURE__ */ n.jsxs("span", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ n.jsx("span", { className: "block truncate text-[15px] font-medium", children: t }),
      s ? /* @__PURE__ */ n.jsx("span", { className: "block truncate text-[12px] text-muted", children: s }) : null
    ] }),
    /* @__PURE__ */ n.jsx(ce, { size: "sm", isSelected: r, isDisabled: p, onChange: o, "aria-label": t, children: /* @__PURE__ */ n.jsx(ce.Content, { children: /* @__PURE__ */ n.jsx(ce.Control, { children: /* @__PURE__ */ n.jsx(ce.Thumb, {}) }) }) })
  ] });
}
function zn({ value: e, label: t, icon: s, warn: r = 60, bad: o = 85, text: p, zones: c, range: b }) {
  return /* @__PURE__ */ n.jsx("div", { className: "@container w-full min-w-0", children: /* @__PURE__ */ n.jsx(Ct, { className: "w-full", value: e, centerText: p ?? `${e.toFixed(0)}%`, label: t, icon: s, zones: c ?? wt(r, o), range: b }) });
}
const Y = { top: 26, right: 12, bottom: 22, left: 34 };
function Dn({
  data: e,
  series: t,
  height: s = 168,
  formatValue: r = (b) => b.toFixed(1),
  ariaLabel: o,
  className: p,
  fit: c = !1
}) {
  const { ref: b, nodeRef: x, width: A } = Nt(), [M, l] = m.useState(null), I = A || 320, S = Math.max(40, I - Y.left - Y.right), T = Math.max(40, s - Y.top - Y.bottom), N = m.useMemo(() => {
    const d = e.flatMap((C) => t.map((G) => C.values[G.key])).filter((C) => C != null && Number.isFinite(C));
    if (!d.length) return null;
    const j = Math.min(...d), V = Math.max(...d), L = xt(c && V > j ? Math.max(j >= 0 ? 0 : -1 / 0, j - (V - j) * 0.1) : Math.min(0, j), V, 3), R = L[0], _ = L[L.length - 1], v = L.length > 1 ? L[1] - L[0] : 1, W = (C) => e.length === 1 ? S / 2 : C / (e.length - 1) * S, E = (C) => T - (C - R) / Math.max(1e-9, _ - R) * T, K = t.map((C) => {
      const G = Mt().defined((B) => B != null && Number.isFinite(B)).x((B, D) => W(D)).y((B) => E(B)).curve(St);
      return { s: C, d: G(e.map((B) => B.values[C.key])) ?? "" };
    }), z = kt(e.length, Math.max(2, Math.min(5, Math.floor(S / 72)))).map((C) => ({ i: C, x: W(C), label: e[C].label }));
    return { ticks: L, step: v, x: W, y: E, paths: K, xTicks: z };
  }, [e, t, S, T, c]);
  if (!N) return null;
  const g = (d) => {
    const j = x.current;
    if (!j || e.length < 2) return;
    const V = d.clientX - j.getBoundingClientRect().left - Y.left;
    l(Math.round(Math.max(0, Math.min(1, V / S)) * (e.length - 1)));
  }, w = M != null ? e[M] : null, y = M != null ? N.x(M) : 0;
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      ref: b,
      role: "img",
      "aria-label": o,
      onPointerMove: g,
      onPointerDown: g,
      onPointerLeave: () => l(null),
      className: X("relative w-full select-none touch-pan-y", p),
      style: { height: s },
      children: [
        w ? /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "pro-surface pointer-events-none absolute top-0 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap shadow-sm",
            style: { left: `${Math.max(18, Math.min(82, (Y.left + y) / I * 100))}%` },
            children: [
              /* @__PURE__ */ n.jsx("span", { className: "text-muted", children: w.label }),
              t.map(
                (d) => w.values[d.key] != null ? /* @__PURE__ */ n.jsx("span", { className: "font-mono font-bold", style: { color: d.color }, children: r(w.values[d.key]) }, d.key) : null
              )
            ]
          }
        ) : null,
        /* @__PURE__ */ n.jsx("svg", { width: I, height: s, className: "block overflow-visible", children: /* @__PURE__ */ n.jsxs("g", { transform: `translate(${Y.left},${Y.top})`, children: [
          N.ticks.map((d) => /* @__PURE__ */ n.jsxs("g", { children: [
            /* @__PURE__ */ n.jsx("line", { x1: 0, x2: S, y1: N.y(d), y2: N.y(d), stroke: "var(--separator)", strokeOpacity: 0.55, strokeDasharray: d === N.ticks[0] ? void 0 : "3 4" }),
            /* @__PURE__ */ n.jsx("text", { x: -6, y: N.y(d), dy: "0.32em", textAnchor: "end", fill: "var(--muted)", className: "font-mono text-[10px]", children: gt(d, N.step) })
          ] }, d)),
          N.xTicks.map((d, j) => /* @__PURE__ */ n.jsx("text", { x: d.x, y: T + 16, textAnchor: j === 0 ? "start" : j === N.xTicks.length - 1 ? "end" : "middle", fill: "var(--muted)", className: "text-[10px]", children: d.label }, d.i)),
          N.paths.map(({ s: d, d: j }) => /* @__PURE__ */ n.jsx("path", { d: j, fill: "none", stroke: d.color, strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" }, d.key)),
          w ? /* @__PURE__ */ n.jsxs("g", { children: [
            /* @__PURE__ */ n.jsx("line", { x1: y, x2: y, y1: 0, y2: T, stroke: "var(--foreground)", strokeOpacity: 0.3, strokeDasharray: "3 3" }),
            t.map(
              (d) => w.values[d.key] != null ? /* @__PURE__ */ n.jsx("circle", { cx: y, cy: N.y(w.values[d.key]), r: 3.5, fill: d.color, stroke: "var(--surface)", strokeWidth: 1.5 }, d.key) : null
            )
          ] }) : null
        ] }) })
      ]
    }
  );
}
export {
  xn as A,
  Mn as C,
  An as F,
  Dn as L,
  En as N,
  yn as P,
  Sn as S,
  wn as T,
  zn as U,
  vn as W,
  Nn as a,
  ve as b,
  Lt as c,
  Ln as d,
  kn as e,
  Cn as f,
  jn as g,
  bn as h,
  gn as i,
  Me as j,
  Rn as k,
  Tn as t,
  In as w
};
