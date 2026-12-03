import { i as me, V as pe, c as he, r as de, a as ge, b as ae, d as re, e as ye, f as Ae, g as Se, h as ve, j as Ee, s as Ve, w as Me, p as be, k as De, l as Te, S as Oe, H as we, v as j, o as xe, q as Fe, x as Ge, m as Ie, y as Ke } from "./chartTicks-BzijWPXO.js";
const Ne = (t, e, n) => {
  const i = e - t;
  return ((n - t) % i + i) % i + t;
};
// @__NO_SIDE_EFFECTS__
function oe(t, e) {
  return me(t) ? t[Ne(0, t.length, e)] : t;
}
class Be {
  constructor(e) {
    this.stop = () => this.runAll("stop"), this.animations = e.filter(Boolean);
  }
  get finished() {
    return Promise.all(this.animations.map((e) => e.finished));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(e) {
    return this.animations[0][e];
  }
  setAll(e, n) {
    for (let i = 0; i < this.animations.length; i++)
      this.animations[i][e] = n;
  }
  attachTimeline(e) {
    const n = this.animations.map((i) => i.attachTimeline(e));
    return () => {
      n.forEach((i, s) => {
        i && i(), this.animations[s].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(e) {
    this.setAll("time", e);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(e) {
    this.setAll("speed", e);
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return te(this.animations, "duration");
  }
  get iterationDuration() {
    return te(this.animations, "iterationDuration");
  }
  runAll(e) {
    this.animations.forEach((n) => n[e]());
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
function te(t, e) {
  let n = 0;
  for (let i = 0; i < t.length; i++) {
    const s = t[i][e];
    s !== null && s > n && (n = s);
  }
  return n;
}
class Ce extends Be {
  then(e, n) {
    return this.finished.finally(e).then(() => {
    });
  }
}
function je(t, e) {
  return t in e;
}
class Le extends pe {
  constructor() {
    super(...arguments), this.type = "object";
  }
  readValueFromInstance(e, n) {
    if (je(n, e)) {
      const i = e[n];
      if (typeof i == "string" || typeof i == "number")
        return i;
    }
  }
  getBaseTargetFromProps() {
  }
  removeValueFromRenderState(e, n) {
    delete n.output[e];
  }
  measureInstanceViewportBox() {
    return he();
  }
  build(e, n) {
    Object.assign(e.output, n);
  }
  renderInstance(e, { output: n }) {
    Object.assign(e, n);
  }
  sortInstanceNodePosition() {
    return 0;
  }
}
function R(t) {
  return typeof t == "object" && !Array.isArray(t);
}
function le(t, e, n, i) {
  return t == null ? [] : typeof t == "string" && R(e) ? de(t, n, i) : t instanceof NodeList ? Array.from(t) : Array.isArray(t) ? t.filter((s) => s != null) : [t];
}
function qe(t, e, n) {
  return t * (e + 1) + n * e;
}
function ne(t, e, n, i) {
  return typeof e == "number" ? e : e.startsWith("-") || e.startsWith("+") ? Math.max(0, t + parseFloat(e)) : e === "<" ? n : e.startsWith("<") ? Math.max(0, n + parseFloat(e.slice(1))) : i.get(e) ?? t;
}
function Pe(t, e, n) {
  for (let i = 0; i < t.length; i++) {
    const s = t[i];
    s.at > e && s.at < n && (ae(t, s), i--);
  }
}
function Re(t, e, n, i, s, c) {
  Pe(t, s, c);
  for (let a = 0; a < e.length; a++)
    t.push({
      value: e[a],
      at: ge(s, c, i[a]),
      easing: /* @__PURE__ */ oe(n, a)
    });
}
function We(t, e, n = 0) {
  const i = e + 1 + e * n;
  for (let s = 0; s < t.length; s++)
    t[s] = t[s] / i;
}
function ke(t, e) {
  return t.at === e.at ? t.value === null ? 1 : e.value === null ? -1 : 0 : t.at - e.at;
}
const Ue = "easeInOut", P = 20;
function _e(t, { defaultTransition: e = {}, ...n } = {}, i, s) {
  const c = e.duration || 0.3, a = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), l = {}, m = /* @__PURE__ */ new Map();
  let d = 0, o = 0, g = 0;
  for (let y = 0; y < t.length; y++) {
    const A = t[y];
    if (typeof A == "string") {
      m.set(A, o);
      continue;
    } else if (!Array.isArray(A)) {
      m.set(A.name, ne(o, A.at, d, m));
      continue;
    }
    let [T, S, f = {}] = A;
    f.at !== void 0 && (o = ne(o, f.at, d, m));
    let p = 0;
    const w = (E, x, M, O = 0, I = 0) => {
      const r = ze(E), { delay: K = 0, times: v = ye(r), type: L = e.type || "keyframes", repeat: b, repeatType: q, repeatDelay: W = 0, ...ce } = x;
      let { ease: V = e.ease || "easeOut", duration: h } = x;
      const k = typeof K == "function" ? K(O, I) : K, U = r.length, _ = Ee(L) ? L : s == null ? void 0 : s[L || "keyframes"];
      if (U <= 2 && _) {
        let F = 100;
        if (U === 2 && Xe(r)) {
          const N = r[1] - r[0];
          F = Math.abs(N);
        }
        const G = {
          ...e,
          ...ce
        };
        h !== void 0 && (G.duration = Ve(h));
        const C = Ae(G, F, _);
        V = C.ease, h = C.duration;
      }
      h ?? (h = c);
      const z = o + k;
      v.length === 1 && v[0] === 0 && (v[1] = 1);
      const H = v.length - r.length;
      if (H > 0 && Se(v, H), r.length === 1 && r.unshift(null), b && Me(b < P, `Sequence segments can't repeat ${b} times — ignoring repeat option. Use a value below ${P} or apply repeat at the sequence level instead.`), b && b < P) {
        const F = h > 0 ? W / h : 0;
        h = qe(h, b, W);
        const G = [...r], C = [...v];
        V = Array.isArray(V) ? [...V] : [V];
        const N = [...V], X = q === "reverse" || q === "mirror";
        let J = G, Q = N;
        X && (J = [...G].reverse(), q === "reverse" && (Q = [...N].reverse().map((D) => typeof D == "function" ? ve(D) : D)));
        for (let D = 0; D < b; D++) {
          const Y = X && D % 2 === 0, Z = Y ? J : G, fe = Y ? Q : N, ee = (D + 1) * (1 + F);
          F > 0 && (r.push(r[r.length - 1]), v.push(ee), V.push("linear")), r.push(...Z);
          for (let B = 0; B < Z.length; B++)
            v.push(C[B] + ee), V.push(B === 0 ? "linear" : /* @__PURE__ */ oe(fe, B - 1));
        }
        We(v, b, F);
      }
      const $ = z + h;
      Re(M, r, V, v, z, $), p = Math.max(k + h, p), g = Math.max($, g);
    };
    if (re(T)) {
      const E = ie(T, u);
      w(S, f, se("default", E));
    } else {
      const E = le(T, S, i, l), x = E.length;
      for (let M = 0; M < x; M++) {
        S = S, f = f;
        const O = E[M], I = ie(O, u);
        for (const r in S)
          w(S[r], He(f, r), se(r, I), M, x);
      }
    }
    d = o, o += p;
  }
  return u.forEach((y, A) => {
    for (const T in y) {
      const S = y[T];
      S.sort(ke);
      const f = [], p = [], w = [];
      for (let O = 0; O < S.length; O++) {
        const { at: I, value: r, easing: K } = S[O];
        f.push(r), p.push(be(0, g, I)), w.push(K || "easeOut");
      }
      p[0] !== 0 && (p.unshift(0), f.unshift(f[0]), w.unshift(Ue)), p[p.length - 1] !== 1 && (p.push(1), f.push(null)), a.has(A) || a.set(A, {
        keyframes: {},
        transition: {}
      });
      const E = a.get(A);
      E.keyframes[T] = f;
      const { type: x, ...M } = e;
      E.transition[T] = {
        ...M,
        duration: g,
        ease: w,
        times: p,
        ...n
      };
    }
  }), a;
}
function ie(t, e) {
  return !e.has(t) && e.set(t, {}), e.get(t);
}
function se(t, e) {
  return e[t] || (e[t] = []), e[t];
}
function ze(t) {
  return Array.isArray(t) ? t : [t];
}
function He(t, e) {
  return t && t[e] ? {
    ...t,
    ...t[e]
  } : { ...t };
}
const $e = (t) => typeof t == "number", Xe = (t) => t.every($e);
function Je(t) {
  const e = {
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
  }, n = De(t) && !Te(t) ? new Oe(e) : new we(e);
  n.mount(t), j.set(t, n);
}
function Qe(t) {
  const e = {
    presenceContext: null,
    props: {},
    visualState: {
      renderState: {
        output: {}
      },
      latestValues: {}
    }
  }, n = new Le(e);
  n.mount(t), j.set(t, n);
}
function Ye(t, e) {
  return re(t) || typeof t == "number" || typeof t == "string" && !R(e);
}
function ue(t, e, n, i) {
  const s = [];
  if (Ye(t, e))
    s.push(xe(t, R(e) && e.default || e, n && (n.default || n)));
  else {
    if (t == null)
      return s;
    const c = le(t, e, i), a = c.length;
    Ge(!!a, "No valid elements provided.", "no-valid-elements");
    for (let u = 0; u < a; u++) {
      const l = c[u], m = l instanceof Element ? Je : Qe;
      j.has(l) || m(l);
      const d = j.get(l), o = { ...n };
      "delay" in o && typeof o.delay == "function" && (o.delay = o.delay(u, a)), s.push(...Fe(d, { ...e, transition: o }, {}));
    }
  }
  return s;
}
function Ze(t, e, n) {
  const i = [], s = t.map((a) => {
    if (Array.isArray(a) && typeof a[0] == "function") {
      const u = a[0], l = Ie(0);
      return l.on("change", u), a.length === 1 ? [l, [0, 1]] : a.length === 2 ? [l, [0, 1], a[1]] : [l, a[1], a[2]];
    }
    return a;
  });
  return _e(s, e, n, { spring: Ke }).forEach(({ keyframes: a, transition: u }, l) => {
    i.push(...ue(l, a, u));
  }), i;
}
function et(t) {
  return Array.isArray(t) && t.some(Array.isArray);
}
function tt(t = {}) {
  const { scope: e, reduceMotion: n, skipAnimations: i } = t;
  function s(c, a, u) {
    let l = [], m;
    const d = {};
    if (n !== void 0 && (d.reduceMotion = n), i !== void 0 && (d.skipAnimations = i), et(c)) {
      const { onComplete: g, ...y } = a || {};
      typeof g == "function" && (m = g), l = Ze(c, { ...d, ...y }, e);
    } else {
      const { onComplete: g, ...y } = u || {};
      typeof g == "function" && (m = g), l = ue(c, a, { ...d, ...y }, e);
    }
    const o = new Ce(l);
    return m && o.finished.then(m), e && (e.animations.push(o), o.finished.then(() => {
      ae(e.animations, o);
    })), o;
  }
  return s;
}
const it = tt();
export {
  it as a
};
