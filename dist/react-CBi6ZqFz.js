import { r as P, j as At } from "./cards-wmlc-Cvv.js";
import { D as X, q as Ie, E as Cn, r as Be, k as Oe, F as at, G as Fe, I as bt, J as Nt, K as Ue, a as T, L as lt, N as Gt, O as We, P as Vn, p as Dt, Q as Ln, R as Y, T as He, b as Ct, U as Ne, W as A, X as Z, d as ht, Y as Rn, l as Mn, Z as bn, _ as V, $ as Ge, a0 as mt, a1 as ze, c as E, a2 as H, a3 as N, a4 as pt, a5 as zt, a6 as kn, a7 as jn, a8 as In, a9 as z, m as Bn, o as On, aa as $t, ab as Fn, ac as Un, ad as $e, ae as Xe, af as Wn, ag as Hn, ah as Nn, ai as Gn, u as zn, aj as $n, ak as Xn, al as Yn, am as Kn, M as Ye, an as _n, S as qn, H as Zn, ao as Ke, s as Xt, ap as Jn, x as Qn, aq as ti, ar as ei, as as ni, at as Yt, au as ii } from "./chartTicks-BzijWPXO.js";
const _e = P.createContext({}), si = typeof window < "u", oi = si ? P.useLayoutEffect : P.useEffect, kt = /* @__PURE__ */ P.createContext(null);
function qe(t, e, i, n = 0, o = 1) {
  const l = Array.from(t).sort((c, u) => c.sortNodePosition(u)).indexOf(e), s = t.size, r = (s - 1) * n;
  return typeof i == "function" ? i(l, s) : o === 1 ? l * n : r - l * n;
}
function Vt(t, e, i = {}) {
  var a;
  const n = X(t, e, i.type === "exit" ? (a = t.presenceContext) == null ? void 0 : a.custom : void 0);
  let { transition: o = t.getDefaultTransition() || {} } = n || {};
  i.transitionOverride && (o = i.transitionOverride);
  const l = n ? () => Promise.all(Ie(t, n, i)) : () => Promise.resolve(), s = t.variantChildren && t.variantChildren.size ? (c = 0) => {
    const { delayChildren: u = 0, staggerChildren: h, staggerDirection: f } = o;
    return ri(t, e, c, u, h, f, i);
  } : () => Promise.resolve(), { when: r } = o;
  if (r) {
    const [c, u] = r === "beforeChildren" ? [l, s] : [s, l];
    return c().then(() => u());
  } else
    return Promise.all([l(), s(i.delay)]);
}
function ri(t, e, i = 0, n = 0, o = 0, l = 1, s) {
  const r = [];
  for (const a of t.variantChildren)
    a.notify("AnimationStart", e), r.push(Vt(a, e, {
      ...s,
      delay: i + (typeof n == "function" ? 0 : n) + qe(t.variantChildren, a, n, o, l)
    }).then(() => a.notify("AnimationComplete", e)));
  return Promise.all(r);
}
function ai(t, e, i = {}) {
  t.notify("AnimationStart", e);
  let n;
  if (Array.isArray(e)) {
    const o = e.map((l) => Vt(t, l, i));
    n = Promise.all(o);
  } else if (typeof e == "string")
    n = Vt(t, e, i);
  else {
    const o = typeof e == "function" ? X(t, e, i.custom) : e;
    n = Promise.all(Ie(t, o, i));
  }
  return n.then(() => {
    t.notify("AnimationComplete", e);
  });
}
function li(t) {
  return Cn(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
const b = {
  x: !1,
  y: !1
};
function Ze() {
  return b.x || b.y;
}
function ci(t) {
  return t === "x" || t === "y" ? b[t] ? null : (b[t] = !0, () => {
    b[t] = !1;
  }) : b.x || b.y ? null : (b.x = b.y = !0, () => {
    b.x = b.y = !1;
  });
}
function Je(t, e) {
  const i = Be(t), n = new AbortController(), o = {
    passive: !0,
    ...e,
    signal: n.signal
  };
  return [i, o, () => n.abort()];
}
function ui(t) {
  return !(t.pointerType === "touch" || Ze());
}
function hi(t, e, i = {}) {
  const [n, o, l] = Je(t, i);
  return n.forEach((s) => {
    let r = !1, a = !1, c;
    const u = () => {
      s.removeEventListener("pointerleave", d);
    }, h = (g) => {
      c && (c(g), c = void 0), u();
    }, f = (g) => {
      r = !1, window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), a && (a = !1, h(g));
    }, m = () => {
      r = !0, window.addEventListener("pointerup", f, o), window.addEventListener("pointercancel", f, o);
    }, d = (g) => {
      if (g.pointerType !== "touch") {
        if (r) {
          a = !0;
          return;
        }
        h(g);
      }
    }, v = (g) => {
      if (!ui(g))
        return;
      a = !1;
      const x = e(s, g);
      typeof x == "function" && (c = x, s.addEventListener("pointerleave", d, o));
    };
    s.addEventListener("pointerenter", v, o), s.addEventListener("pointerdown", m, o);
  }), l;
}
const Qe = (t, e) => e ? t === e ? !0 : Qe(t, e.parentElement) : !1, jt = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, fi = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function di(t) {
  return fi.has(t.tagName) || t.isContentEditable === !0;
}
const mi = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function pi(t) {
  return mi.has(t.tagName) || t.isContentEditable === !0;
}
const nt = /* @__PURE__ */ new WeakSet();
function Kt(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function yt(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 }));
}
const yi = (t, e) => {
  const i = t.currentTarget;
  if (!i)
    return;
  const n = Kt(() => {
    if (nt.has(i))
      return;
    yt(i, "down");
    const o = Kt(() => {
      yt(i, "up");
    }), l = () => yt(i, "cancel");
    i.addEventListener("keyup", o, e), i.addEventListener("blur", l, e);
  });
  i.addEventListener("keydown", n, e), i.addEventListener("blur", () => i.removeEventListener("keydown", n), e);
};
function _t(t) {
  return jt(t) && !Ze();
}
const qt = /* @__PURE__ */ new WeakSet();
function gi(t, e, i = {}) {
  const [n, o, l] = Je(t, i), s = (r) => {
    const a = r.currentTarget;
    if (!_t(r) || qt.has(r))
      return;
    nt.add(a), i.stopPropagation && qt.add(r);
    const c = e(a, r), u = { ...o, capture: !0 }, h = (d, v) => {
      window.removeEventListener("pointerup", f, u), window.removeEventListener("pointercancel", m, u), nt.has(a) && nt.delete(a), _t(d) && typeof c == "function" && c(d, { success: v });
    }, f = (d) => {
      h(d, a === window || a === document || i.useGlobalTarget || Qe(a, d.target));
    }, m = (d) => {
      h(d, !1);
    };
    window.addEventListener("pointerup", f, u), window.addEventListener("pointercancel", m, u);
  };
  return n.forEach((r) => {
    (i.useGlobalTarget ? window : r).addEventListener("pointerdown", s, o), li(r) && (r.addEventListener("focus", (c) => yi(c, o)), !di(r) && !r.hasAttribute("tabindex") && (r.tabIndex = 0));
  }), l;
}
const it = /* @__PURE__ */ new WeakMap();
let I;
const tn = (t, e, i) => (n, o) => o && o[0] ? o[0][t + "Size"] : Oe(n) && "getBBox" in n ? n.getBBox()[e] : n[i], vi = /* @__PURE__ */ tn("inline", "width", "offsetWidth"), Pi = /* @__PURE__ */ tn("block", "height", "offsetHeight");
function xi({ target: t, borderBoxSize: e }) {
  var i;
  (i = it.get(t)) == null || i.forEach((n) => {
    n(t, {
      get width() {
        return vi(t, e);
      },
      get height() {
        return Pi(t, e);
      }
    });
  });
}
function wi(t) {
  t.forEach(xi);
}
function Ti() {
  typeof ResizeObserver > "u" || (I = new ResizeObserver(wi));
}
function Si(t, e) {
  I || Ti();
  const i = Be(t);
  return i.forEach((n) => {
    let o = it.get(n);
    o || (o = /* @__PURE__ */ new Set(), it.set(n, o)), o.add(e), I == null || I.observe(n);
  }), () => {
    i.forEach((n) => {
      const o = it.get(n);
      o == null || o.delete(e), o != null && o.size || I == null || I.unobserve(n);
    });
  };
}
const st = /* @__PURE__ */ new Set();
let $;
function Ei() {
  $ = () => {
    const t = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    st.forEach((e) => e(t));
  }, window.addEventListener("resize", $);
}
function Ai(t) {
  return st.add(t), $ || Ei(), () => {
    st.delete(t), !st.size && typeof $ == "function" && (window.removeEventListener("resize", $), $ = void 0);
  };
}
function Zt(t, e) {
  return typeof t == "function" ? Ai(t) : Si(t, e);
}
class B {
  constructor(e) {
    this.isMounted = !1, this.node = e;
  }
  update() {
  }
}
const Di = Fe.length;
function en(t) {
  if (!t)
    return;
  if (!t.isControllingVariants) {
    const i = t.parent ? en(t.parent) || {} : {};
    return t.props.initial !== void 0 && (i.initial = t.props.initial), i;
  }
  const e = {};
  for (let i = 0; i < Di; i++) {
    const n = Fe[i], o = t.props[n];
    (at(o) || o === !1) && (e[n] = o);
  }
  return e;
}
function nn(t, e) {
  if (!Array.isArray(e))
    return !1;
  const i = e.length;
  if (i !== t.length)
    return !1;
  for (let n = 0; n < i; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
const Ci = [...Ue].reverse(), Vi = Ue.length;
function Li(t) {
  return (e) => Promise.all(e.map(({ animation: i, options: n }) => ai(t, i, n)));
}
function Ri(t) {
  let e = Li(t), i = Jt(), n = !0, o = !1;
  const l = (c) => (u, h) => {
    var m;
    const f = X(t, h, c === "exit" ? (m = t.presenceContext) == null ? void 0 : m.custom : void 0);
    if (f) {
      const { transition: d, transitionEnd: v, ...g } = f;
      u = { ...u, ...g, ...v };
    }
    return u;
  };
  function s(c) {
    e = c(t);
  }
  function r(c) {
    const { props: u } = t, h = en(t.parent) || {}, f = [], m = /* @__PURE__ */ new Set();
    let d = {}, v = 1 / 0;
    for (let x = 0; x < Vi; x++) {
      const p = Ci[x], y = i[p], w = u[p] !== void 0 ? u[p] : h[p], R = at(w), U = p === c ? y.isActive : null;
      U === !1 && (v = x);
      let C = w === h[p] && w !== u[p] && R;
      if (C && (n || o) && t.manuallyAnimateOnMount && (C = !1), y.protectedKeys = { ...d }, // If it isn't active and hasn't *just* been set as inactive
      !y.isActive && U === null || // If we didn't and don't have any defined prop for this animation type
      !w && !y.prevProp || // Or if the prop doesn't define an animation
      bt(w) || typeof w == "boolean")
        continue;
      if (p === "exit" && y.isActive && U !== !0) {
        y.prevResolvedValues && (d = {
          ...d,
          ...y.prevResolvedValues
        });
        continue;
      }
      const k = Mi(y.prevProp, w);
      let dt = k || // If we're making this variant active, we want to always make it active
      p === c && y.isActive && !C && R || // If we removed a higher-priority variant (i is in reverse order)
      x > v && R, Ot = !1;
      const Ft = Array.isArray(w) ? w : [w];
      let K = Ft.reduce(l(p), {});
      U === !1 && (K = {});
      const { prevResolvedValues: Ut = {} } = y, An = {
        ...Ut,
        ...K
      }, Wt = (S) => {
        dt = !0, m.has(S) && (Ot = !0, m.delete(S)), y.needsAnimating[S] = !0;
        const L = t.getValue(S);
        L && (L.liveStyle = !1);
      };
      for (const S in An) {
        const L = K[S], O = Ut[S];
        if (d.hasOwnProperty(S))
          continue;
        let W = !1;
        Nt(L) && Nt(O) ? W = !nn(L, O) || k : W = L !== O, W ? L != null ? Wt(S) : m.add(S) : L !== void 0 && m.has(S) ? Wt(S) : y.protectedKeys[S] = !0;
      }
      y.prevProp = w, y.prevResolvedValues = K, y.isActive && (d = { ...d, ...K }), (n || o) && t.blockInitialAnimation && (dt = !1);
      const Ht = C && k;
      dt && (!Ht || Ot) && f.push(...Ft.map((S) => {
        const L = { type: p };
        if (typeof S == "string" && (n || o) && !Ht && t.manuallyAnimateOnMount && t.parent) {
          const { parent: O } = t, W = X(O, S);
          if (O.enteringChildren && W) {
            const { delayChildren: Dn } = W.transition || {};
            L.delay = qe(O.enteringChildren, t, Dn);
          }
        }
        return {
          animation: S,
          options: L
        };
      }));
    }
    if (m.size) {
      const x = {};
      if (typeof u.initial != "boolean") {
        const p = X(t, Array.isArray(u.initial) ? u.initial[0] : u.initial);
        p && p.transition && (x.transition = p.transition);
      }
      m.forEach((p) => {
        const y = t.getBaseTarget(p), w = t.getValue(p);
        w && (w.liveStyle = !0), x[p] = y ?? null;
      }), f.push({ animation: x });
    }
    let g = !!f.length;
    return n && (u.initial === !1 || u.initial === u.animate) && !t.manuallyAnimateOnMount && (g = !1), n = !1, o = !1, g ? e(f) : Promise.resolve();
  }
  function a(c, u) {
    var f;
    if (i[c].isActive === u)
      return Promise.resolve();
    (f = t.variantChildren) == null || f.forEach((m) => {
      var d;
      return (d = m.animationState) == null ? void 0 : d.setActive(c, u);
    }), i[c].isActive = u;
    const h = r(c);
    for (const m in i)
      i[m].protectedKeys = {};
    return h;
  }
  return {
    animateChanges: r,
    setActive: a,
    setAnimateFunction: s,
    getState: () => i,
    reset: () => {
      i = Jt(), o = !0;
    }
  };
}
function Mi(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !nn(e, t) : !1;
}
function F(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Jt() {
  return {
    animate: F(!0),
    whileInView: F(),
    whileHover: F(),
    whileTap: F(),
    whileDrag: F(),
    whileFocus: F(),
    exit: F()
  };
}
function Lt(t, e) {
  t.min = e.min, t.max = e.max;
}
function M(t, e) {
  Lt(t.x, e.x), Lt(t.y, e.y);
}
function Qt(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
const sn = 1e-4, bi = 1 - sn, ki = 1 + sn, on = 0.01, ji = 0 - on, Ii = 0 + on;
function D(t) {
  return t.max - t.min;
}
function Bi(t, e, i) {
  return Math.abs(t - e) <= i;
}
function te(t, e, i, n = 0.5) {
  t.origin = n, t.originPoint = T(e.min, e.max, t.origin), t.scale = D(i) / D(e), t.translate = T(i.min, i.max, t.origin) - t.originPoint, (t.scale >= bi && t.scale <= ki || isNaN(t.scale)) && (t.scale = 1), (t.translate >= ji && t.translate <= Ii || isNaN(t.translate)) && (t.translate = 0);
}
function _(t, e, i, n) {
  te(t.x, e.x, i.x, n ? n.originX : void 0), te(t.y, e.y, i.y, n ? n.originY : void 0);
}
function ee(t, e, i, n = 0) {
  const o = n ? T(i.min, i.max, n) : i.min;
  t.min = o + e.min, t.max = t.min + D(e);
}
function Oi(t, e, i, n) {
  ee(t.x, e.x, i.x, n == null ? void 0 : n.x), ee(t.y, e.y, i.y, n == null ? void 0 : n.y);
}
function ne(t, e, i, n = 0) {
  const o = n ? T(i.min, i.max, n) : i.min;
  t.min = e.min - o, t.max = t.min + D(e);
}
function ct(t, e, i, n) {
  ne(t.x, e.x, i.x, n == null ? void 0 : n.x), ne(t.y, e.y, i.y, n == null ? void 0 : n.y);
}
function ie(t, e, i, n, o) {
  return t -= e, t = Gt(t, 1 / i, n), o !== void 0 && (t = Gt(t, 1 / o, n)), t;
}
function Fi(t, e = 0, i = 1, n = 0.5, o, l = t, s = t) {
  if (lt.test(e) && (e = parseFloat(e), e = T(s.min, s.max, e / 100) - s.min), typeof e != "number")
    return;
  let r = T(l.min, l.max, n);
  t === l && (r -= e), t.min = ie(t.min, e, i, r, o), t.max = ie(t.max, e, i, r, o);
}
function se(t, e, [i, n, o], l, s) {
  Fi(t, e[i], e[n], e[o], e.scale, l, s);
}
const Ui = ["x", "scaleX", "originX"], Wi = ["y", "scaleY", "originY"];
function oe(t, e, i, n) {
  se(t.x, e, Ui, i ? i.x : void 0, n ? n.x : void 0), se(t.y, e, Wi, i ? i.y : void 0, n ? n.y : void 0);
}
function re(t) {
  return t.translate === 0 && t.scale === 1;
}
function rn(t) {
  return re(t.x) && re(t.y);
}
function ae(t, e) {
  return t.min === e.min && t.max === e.max;
}
function Hi(t, e) {
  return ae(t.x, e.x) && ae(t.y, e.y);
}
function le(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function an(t, e) {
  return le(t.x, e.x) && le(t.y, e.y);
}
function ce(t) {
  return D(t.x) / D(t.y);
}
function ue(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
function j(t) {
  return [t("x"), t("y")];
}
function Ni(t, e, i) {
  let n = "";
  const o = t.x.translate / e.x, l = t.y.translate / e.y, s = (i == null ? void 0 : i.z) || 0;
  if ((o || l || s) && (n = `translate3d(${o}px, ${l}px, ${s}px) `), (e.x !== 1 || e.y !== 1) && (n += `scale(${1 / e.x}, ${1 / e.y}) `), i) {
    const { transformPerspective: c, rotate: u, pathRotation: h, rotateX: f, rotateY: m, skewX: d, skewY: v } = i;
    c && (n = `perspective(${c}px) ${n}`), u && (n += `rotate(${u}deg) `), h && (n += `rotate(${h}deg) `), f && (n += `rotateX(${f}deg) `), m && (n += `rotateY(${m}deg) `), d && (n += `skewX(${d}deg) `), v && (n += `skewY(${v}deg) `);
  }
  const r = t.x.scale * e.x, a = t.y.scale * e.y;
  return (r !== 1 || a !== 1) && (n += `scale(${r}, ${a})`), n || "none";
}
const Gi = We.length, he = (t) => typeof t == "string" ? parseFloat(t) : t, fe = (t) => typeof t == "number" || Vn.test(t);
function zi(t, e, i, n, o, l) {
  o ? (t.opacity = T(0, i.opacity ?? 1, $i(n)), t.opacityExit = T(e.opacity ?? 1, 0, Xi(n))) : l && (t.opacity = T(e.opacity ?? 1, i.opacity ?? 1, n));
  for (let s = 0; s < Gi; s++) {
    const r = We[s];
    let a = de(e, r), c = de(i, r);
    if (a === void 0 && c === void 0)
      continue;
    a || (a = 0), c || (c = 0), a === 0 || c === 0 || fe(a) === fe(c) ? (t[r] = Math.max(T(he(a), he(c), n), 0), (lt.test(c) || lt.test(a)) && (t[r] += "%")) : t[r] = c;
  }
  (e.rotate || i.rotate) && (t.rotate = T(e.rotate || 0, i.rotate || 0, n));
}
function de(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const $i = /* @__PURE__ */ ln(0, 0.5, Ln), Xi = /* @__PURE__ */ ln(0.5, 0.95, Y);
function ln(t, e, i) {
  return (n) => n < t ? 0 : n > e ? 1 : i(Dt(t, e, n));
}
function J(t, e, i, n = { passive: !0 }) {
  return t.addEventListener(e, i, n), () => t.removeEventListener(e, i, n);
}
const Yi = (t, e) => t.depth - e.depth;
class Ki {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(e) {
    He(this.children, e), this.isDirty = !0;
  }
  remove(e) {
    Ct(this.children, e), this.isDirty = !0;
  }
  forEach(e) {
    this.isDirty && this.children.sort(Yi), this.isDirty = !1, this.children.forEach(e);
  }
}
function _i(t, e) {
  const i = Ne.now(), n = ({ timestamp: o }) => {
    const l = o - i;
    l >= e && (Z(n), t(l - e));
  };
  return A.setup(n, !0), () => Z(n);
}
function ot(t) {
  return ht(t) ? t.get() : t;
}
class qi {
  constructor() {
    this.members = [];
  }
  add(e) {
    He(this.members, e);
    for (let i = this.members.length - 1; i >= 0; i--) {
      const n = this.members[i];
      if (n === e || n === this.lead || n === this.prevLead)
        continue;
      const o = n.instance;
      (!o || o.isConnected === !1) && !n.snapshot && (Ct(this.members, n), n.unmount());
    }
    e.scheduleRender();
  }
  remove(e) {
    if (Ct(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
      const i = this.members[this.members.length - 1];
      i && this.promote(i);
    }
  }
  relegate(e) {
    var i;
    for (let n = this.members.indexOf(e) - 1; n >= 0; n--) {
      const o = this.members[n];
      if (o.isPresent !== !1 && ((i = o.instance) == null ? void 0 : i.isConnected) !== !1)
        return this.promote(o), !0;
    }
    return !1;
  }
  promote(e, i) {
    var o;
    const n = this.lead;
    if (e !== n && (this.prevLead = n, this.lead = e, e.show(), n)) {
      n.updateSnapshot(), e.scheduleRender();
      const { layoutDependency: l } = n.options, { layoutDependency: s } = e.options;
      (l === void 0 || l !== s) && (e.resumeFrom = n, i && (n.preserveOpacity = !0), n.snapshot && (e.snapshot = n.snapshot, e.snapshot.latestValues = n.animationValues || n.latestValues), (o = e.root) != null && o.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && n.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      var i, n, o, l, s;
      (n = (i = e.options).onExitComplete) == null || n.call(i), (s = (o = e.resumingFrom) == null ? void 0 : (l = o.options).onExitComplete) == null || s.call(l);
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
const rt = {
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
}, gt = ["", "X", "Y", "Z"], Zi = 1e3;
let Ji = 0;
function vt(t, e, i, n) {
  const { latestValues: o } = e;
  o[t] && (i[t] = o[t], e.setStaticValue(t, 0), n && (n[t] = 0));
}
function cn(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const i = Fn(e);
  if (window.MotionHasOptimisedAnimation(i, "transform")) {
    const { layout: o, layoutId: l } = t.options;
    window.MotionCancelOptimisedAnimation(i, "transform", A, !(o || l));
  }
  const { parent: n } = t;
  n && !n.hasCheckedOptimisedAppear && cn(n);
}
function un({ attachResizeListener: t, defaultParent: e, measureScroll: i, checkIsScrollRoot: n, resetTransform: o }) {
  return class {
    constructor(s = {}, r = e == null ? void 0 : e()) {
      this.id = Ji++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(es), this.nodes.forEach(as), this.nodes.forEach(ls), this.nodes.forEach(ns);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = s, this.root = r ? r.root || r : this, this.path = r ? [...r.path, r] : [], this.parent = r, this.depth = r ? r.depth + 1 : 0;
      for (let a = 0; a < this.path.length; a++)
        this.path[a].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Ki());
    }
    addEventListener(s, r) {
      return this.eventHandlers.has(s) || this.eventHandlers.set(s, new Rn()), this.eventHandlers.get(s).add(r);
    }
    notifyListeners(s, ...r) {
      const a = this.eventHandlers.get(s);
      a && a.notify(...r);
    }
    hasListeners(s) {
      return this.eventHandlers.has(s);
    }
    /**
     * Lifecycles
     */
    mount(s) {
      if (this.instance)
        return;
      this.isSVG = Oe(s) && !Mn(s), this.instance = s;
      const { layoutId: r, layout: a, visualElement: c } = this.options;
      if (c && !c.current && c.mount(s), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (a || r) && (this.isLayoutDirty = !0), t) {
        let u, h = 0;
        const f = () => this.root.updateBlockedByResize = !1;
        A.read(() => {
          h = window.innerWidth;
        }), t(s, () => {
          const m = window.innerWidth;
          m !== h && (h = m, this.root.updateBlockedByResize = !0, u && u(), u = _i(f, 250), rt.hasAnimatedSinceResize && (rt.hasAnimatedSinceResize = !1, this.nodes.forEach(ye)));
        });
      }
      r && this.root.registerSharedNode(r, this), this.options.animate !== !1 && c && (r || a) && this.addEventListener("didUpdate", ({ delta: u, hasLayoutChanged: h, hasRelativeLayoutChanged: f, layout: m }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const d = this.options.transition || c.getDefaultTransition() || ds, { onLayoutAnimationStart: v, onLayoutAnimationComplete: g } = c.getProps(), x = !this.targetLayout || !an(this.targetLayout, m), p = !h && f;
        if (this.options.layoutRoot || this.resumeFrom || p || h && (x || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const y = {
            ...bn(d, "layout"),
            onPlay: v,
            onComplete: g
          };
          (c.shouldReduceMotion || this.options.layoutRoot) && (y.delay = 0, y.type = !1), this.startAnimation(y), this.setAnimationOrigin(u, p, y.path);
        } else
          h || ye(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = m;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const s = this.getStack();
      s && s.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Z(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(cs), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: s } = this.options;
      return s && s.getProps().transformTemplate;
    }
    willUpdate(s = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && cn(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let u = 0; u < this.path.length; u++) {
        const h = this.path[u];
        h.shouldResetTransform = !0, (typeof h.latestValues.x == "string" || typeof h.latestValues.y == "string") && (h.isLayoutDirty = !0), h.updateScroll("snapshot"), h.options.layoutRoot && h.willUpdate(!1);
      }
      const { layoutId: r, layout: a } = this.options;
      if (r === void 0 && !a)
        return;
      const c = this.getTransformTemplate();
      this.prevTransformTemplateValue = c ? c(this.latestValues, "") : void 0, this.updateSnapshot(), s && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const a = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), a && this.nodes.forEach(ss), this.nodes.forEach(me);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(pe);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(os), this.nodes.forEach(rs), this.nodes.forEach(Qi), this.nodes.forEach(ts)) : this.nodes.forEach(pe), this.clearAllSnapshots();
      const r = Ne.now();
      V.delta = Ge(0, 1e3 / 60, r - V.timestamp), V.timestamp = r, V.isProcessing = !0, mt.update.process(V), mt.preRender.process(V), mt.render.process(V), V.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, ze.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(is), this.sharedNodes.forEach(us);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, A.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      A.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !D(this.snapshot.measuredBox.x) && !D(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let a = 0; a < this.path.length; a++)
          this.path[a].updateScroll();
      const s = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = E()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: r } = this.options;
      r && r.notify("LayoutMeasure", this.layout.layoutBox, s ? s.layoutBox : void 0);
    }
    updateScroll(s = "measure") {
      let r = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === s && (r = !1), r && this.instance) {
        const a = n(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: s,
          isRoot: a,
          offset: i(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : a
        };
      }
    }
    resetTransform() {
      if (!o)
        return;
      const s = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, r = this.projectionDelta && !rn(this.projectionDelta), a = this.getTransformTemplate(), c = a ? a(this.latestValues, "") : void 0, u = c !== this.prevTransformTemplateValue;
      s && this.instance && (r || H(this.latestValues) || u) && (o(this.instance, c), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(s = !0) {
      const r = this.measurePageBox();
      let a = this.removeElementScroll(r);
      return s && (a = this.removeTransform(a)), ms(a), {
        animationId: this.root.animationId,
        measuredBox: r,
        layoutBox: a,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var c;
      const { visualElement: s } = this.options;
      if (!s)
        return E();
      const r = s.measureViewportBox();
      if (!(((c = this.scroll) == null ? void 0 : c.wasRoot) || this.path.some(ps))) {
        const { scroll: u } = this.root;
        u && (N(r.x, u.offset.x), N(r.y, u.offset.y));
      }
      return r;
    }
    removeElementScroll(s) {
      var a;
      const r = E();
      if (M(r, s), (a = this.scroll) != null && a.wasRoot)
        return r;
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c], { scroll: h, options: f } = u;
        u !== this.root && h && f.layoutScroll && (h.wasRoot && M(r, s), N(r.x, h.offset.x), N(r.y, h.offset.y));
      }
      return r;
    }
    applyTransform(s, r = !1, a) {
      var u, h;
      const c = a || E();
      M(c, s);
      for (let f = 0; f < this.path.length; f++) {
        const m = this.path[f];
        !r && m.options.layoutScroll && m.scroll && m !== m.root && (N(c.x, -m.scroll.offset.x), N(c.y, -m.scroll.offset.y)), H(m.latestValues) && pt(c, m.latestValues, (u = m.layout) == null ? void 0 : u.layoutBox);
      }
      return H(this.latestValues) && pt(c, this.latestValues, (h = this.layout) == null ? void 0 : h.layoutBox), c;
    }
    removeTransform(s) {
      var a;
      const r = E();
      M(r, s);
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c];
        if (!H(u.latestValues))
          continue;
        let h;
        u.instance && (zt(u.latestValues) && u.updateSnapshot(), h = E(), M(h, u.measurePageBox())), oe(r, u.latestValues, (a = u.snapshot) == null ? void 0 : a.layoutBox, h);
      }
      return H(this.latestValues) && oe(r, this.latestValues), r;
    }
    setTargetDelta(s) {
      this.targetDelta = s, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(s) {
      this.options = {
        ...this.options,
        ...s,
        crossfade: s.crossfade !== void 0 ? s.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== V.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(s = !1) {
      var m;
      const r = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = r.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = r.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = r.isSharedProjectionDirty);
      const a = !!this.resumingFrom || this !== r;
      if (!(s || a && this.isSharedProjectionDirty || this.isProjectionDirty || (m = this.parent) != null && m.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: u, layoutId: h } = this.options;
      if (!this.layout || !(u || h))
        return;
      this.resolvedRelativeTargetAt = V.timestamp;
      const f = this.getClosestProjectingParent();
      f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = E(), this.targetWithTransforms = E()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Oi(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : M(this.target, this.layout.layoutBox), kn(this.target, this.targetDelta)) : M(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || zt(this.parent.latestValues) || jn(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(s, r, a) {
      this.relativeParent = s, this.linkedParentVersion = s.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = E(), this.relativeTargetOrigin = E(), ct(this.relativeTargetOrigin, r, a, this.options.layoutAnchor || void 0), M(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var d;
      const s = this.getLead(), r = !!this.resumingFrom || this !== s;
      let a = !0;
      if ((this.isProjectionDirty || (d = this.parent) != null && d.isProjectionDirty) && (a = !1), r && (this.isSharedProjectionDirty || this.isTransformDirty) && (a = !1), this.resolvedRelativeTargetAt === V.timestamp && (a = !1), a)
        return;
      const { layout: c, layoutId: u } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(c || u))
        return;
      M(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x, f = this.treeScale.y;
      In(this.layoutCorrected, this.treeScale, this.path, r), s.layout && !s.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (s.target = s.layout.layoutBox, s.targetWithTransforms = E());
      const { target: m } = s;
      if (!m) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Qt(this.prevProjectionDelta.x, this.projectionDelta.x), Qt(this.prevProjectionDelta.y, this.projectionDelta.y)), _(this.projectionDelta, this.layoutCorrected, m, this.latestValues), (this.treeScale.x !== h || this.treeScale.y !== f || !ue(this.projectionDelta.x, this.prevProjectionDelta.x) || !ue(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", m));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(s = !0) {
      var r;
      if ((r = this.options.visualElement) == null || r.scheduleRender(), s) {
        const a = this.getStack();
        a && a.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = z(), this.projectionDelta = z(), this.projectionDeltaWithTransform = z();
    }
    setAnimationOrigin(s, r = !1, a) {
      const c = this.snapshot, u = c ? c.latestValues : {}, h = { ...this.latestValues }, f = z();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !r;
      const m = E(), d = c ? c.source : void 0, v = this.layout ? this.layout.source : void 0, g = d !== v, x = this.getStack(), p = !x || x.members.length <= 1, y = !!(g && !p && this.options.crossfade === !0 && !this.path.some(fs));
      this.animationProgress = 0;
      let w;
      const R = a == null ? void 0 : a.interpolateProjection(s);
      this.mixTargetDelta = (U) => {
        const C = U / 1e3, k = R == null ? void 0 : R(C);
        k ? (f.x.translate = k.x, f.x.scale = T(s.x.scale, 1, C), f.x.origin = s.x.origin, f.x.originPoint = s.x.originPoint, f.y.translate = k.y, f.y.scale = T(s.y.scale, 1, C), f.y.origin = s.y.origin, f.y.originPoint = s.y.originPoint) : (ge(f.x, s.x, C), ge(f.y, s.y, C)), this.setTargetDelta(f), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (ct(m, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), hs(this.relativeTarget, this.relativeTargetOrigin, m, C), w && Hi(this.relativeTarget, w) && (this.isProjectionDirty = !1), w || (w = E()), M(w, this.relativeTarget)), g && (this.animationValues = h, zi(h, u, this.latestValues, C, y, p)), k && k.rotate !== void 0 && (this.animationValues || (this.animationValues = h), this.animationValues.pathRotation = k.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = C;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(s) {
      var r, a, c;
      this.notifyListeners("animationStart"), (r = this.currentAnimation) == null || r.stop(), (c = (a = this.resumingFrom) == null ? void 0 : a.currentAnimation) == null || c.stop(), this.pendingAnimation && (Z(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = A.update(() => {
        rt.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Bn(0)), this.motionValue.jump(0, !1), this.currentAnimation = On(this.motionValue, [0, 1e3], {
          ...s,
          velocity: 0,
          isSync: !0,
          onUpdate: (u) => {
            this.mixTargetDelta(u), s.onUpdate && s.onUpdate(u);
          },
          onComplete: () => {
            s.onComplete && s.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const s = this.getStack();
      s && s.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Zi), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const s = this.getLead();
      let { targetWithTransforms: r, target: a, layout: c, latestValues: u } = s;
      if (!(!r || !a || !c)) {
        if (this !== s && this.layout && c && hn(this.options.animationType, this.layout.layoutBox, c.layoutBox)) {
          a = this.target || E();
          const h = D(this.layout.layoutBox.x);
          a.x.min = s.target.x.min, a.x.max = a.x.min + h;
          const f = D(this.layout.layoutBox.y);
          a.y.min = s.target.y.min, a.y.max = a.y.min + f;
        }
        M(r, a), pt(r, u), _(this.projectionDeltaWithTransform, this.layoutCorrected, r, u);
      }
    }
    registerSharedNode(s, r) {
      this.sharedNodes.has(s) || this.sharedNodes.set(s, new qi()), this.sharedNodes.get(s).add(r);
      const c = r.options.initialPromotionConfig;
      r.promote({
        transition: c ? c.transition : void 0,
        preserveFollowOpacity: c && c.shouldPreserveFollowOpacity ? c.shouldPreserveFollowOpacity(r) : void 0
      });
    }
    isLead() {
      const s = this.getStack();
      return s ? s.lead === this : !0;
    }
    getLead() {
      var r;
      const { layoutId: s } = this.options;
      return s ? ((r = this.getStack()) == null ? void 0 : r.lead) || this : this;
    }
    getPrevLead() {
      var r;
      const { layoutId: s } = this.options;
      return s ? (r = this.getStack()) == null ? void 0 : r.prevLead : void 0;
    }
    getStack() {
      const { layoutId: s } = this.options;
      if (s)
        return this.root.sharedNodes.get(s);
    }
    promote({ needsReset: s, transition: r, preserveFollowOpacity: a } = {}) {
      const c = this.getStack();
      c && c.promote(this, a), s && (this.projectionDelta = void 0, this.needsReset = !0), r && this.setOptions({ transition: r });
    }
    relegate() {
      const s = this.getStack();
      return s ? s.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: s } = this.options;
      if (!s)
        return;
      let r = !1;
      const { latestValues: a } = s;
      if ((a.z || a.rotate || a.rotateX || a.rotateY || a.rotateZ || a.skewX || a.skewY) && (r = !0), !r)
        return;
      const c = {};
      a.z && vt("z", s, c, this.animationValues);
      for (let u = 0; u < gt.length; u++)
        vt(`rotate${gt[u]}`, s, c, this.animationValues), vt(`skew${gt[u]}`, s, c, this.animationValues);
      s.render();
      for (const u in c)
        s.setStaticValue(u, c[u]), this.animationValues && (this.animationValues[u] = c[u]);
      s.scheduleRender();
    }
    applyProjectionStyles(s, r) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        s.visibility = "hidden";
        return;
      }
      const a = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, s.visibility = "", s.opacity = "", s.pointerEvents = ot(r == null ? void 0 : r.pointerEvents) || "", s.transform = a ? a(this.latestValues, "") : "none";
        return;
      }
      const c = this.getLead();
      if (!this.projectionDelta || !this.layout || !c.target) {
        this.options.layoutId && (s.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, s.pointerEvents = ot(r == null ? void 0 : r.pointerEvents) || ""), this.hasProjected && !H(this.latestValues) && (s.transform = a ? a({}, "") : "none", this.hasProjected = !1);
        return;
      }
      s.visibility = "";
      const u = c.animationValues || c.latestValues;
      this.applyTransformsToTarget();
      let h = Ni(this.projectionDeltaWithTransform, this.treeScale, u);
      a && (h = a(u, h)), s.transform = h;
      const { x: f, y: m } = this.projectionDelta;
      s.transformOrigin = `${f.origin * 100}% ${m.origin * 100}% 0`, c.animationValues ? s.opacity = c === this ? u.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : u.opacityExit : s.opacity = c === this ? u.opacity !== void 0 ? u.opacity : "" : u.opacityExit !== void 0 ? u.opacityExit : 0;
      for (const d in $t) {
        if (u[d] === void 0)
          continue;
        const { correct: v, applyTo: g, isCSSVariable: x } = $t[d], p = h === "none" ? u[d] : v(u[d], c);
        if (g) {
          const y = g.length;
          for (let w = 0; w < y; w++)
            s[g[w]] = p;
        } else
          x ? this.options.visualElement.renderState.vars[d] = p : s[d] = p;
      }
      this.options.layoutId && (s.pointerEvents = c === this ? ot(r == null ? void 0 : r.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((s) => {
        var r;
        return (r = s.currentAnimation) == null ? void 0 : r.stop();
      }), this.root.nodes.forEach(me), this.root.sharedNodes.clear();
    }
  };
}
function Qi(t) {
  t.updateLayout();
}
function ts(t) {
  var i;
  const e = ((i = t.resumeFrom) == null ? void 0 : i.snapshot) || t.snapshot;
  if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
    const { layoutBox: n, measuredBox: o } = t.layout, { animationType: l } = t.options, s = e.source !== t.layout.source;
    if (l === "size")
      j((h) => {
        const f = s ? e.measuredBox[h] : e.layoutBox[h], m = D(f);
        f.min = n[h].min, f.max = f.min + m;
      });
    else if (l === "x" || l === "y") {
      const h = l === "x" ? "y" : "x";
      Lt(s ? e.measuredBox[h] : e.layoutBox[h], n[h]);
    } else hn(l, e.layoutBox, n) && j((h) => {
      const f = s ? e.measuredBox[h] : e.layoutBox[h], m = D(n[h]);
      f.max = f.min + m, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[h].max = t.relativeTarget[h].min + m);
    });
    const r = z();
    _(r, n, e.layoutBox);
    const a = z();
    s ? _(a, t.applyTransform(o, !0), e.measuredBox) : _(a, n, e.layoutBox);
    const c = !rn(r);
    let u = !1;
    if (!t.resumeFrom) {
      const h = t.getClosestProjectingParent();
      if (h && !h.resumeFrom) {
        const { snapshot: f, layout: m } = h;
        if (f && m) {
          const d = t.options.layoutAnchor || void 0, v = E();
          ct(v, e.layoutBox, f.layoutBox, d);
          const g = E();
          ct(g, n, m.layoutBox, d), an(v, g) || (u = !0), h.options.layoutRoot && (t.relativeTarget = g, t.relativeTargetOrigin = v, t.relativeParent = h);
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: n,
      snapshot: e,
      delta: a,
      layoutDelta: r,
      hasLayoutChanged: c,
      hasRelativeLayoutChanged: u
    });
  } else if (t.isLead()) {
    const { onExitComplete: n } = t.options;
    n && n();
  }
  t.options.transition = void 0;
}
function es(t) {
  t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function ns(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function is(t) {
  t.clearSnapshot();
}
function me(t) {
  t.clearMeasurements();
}
function ss(t) {
  t.isLayoutDirty = !0, t.updateLayout();
}
function pe(t) {
  t.isLayoutDirty = !1;
}
function os(t) {
  t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0);
}
function rs(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function ye(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function as(t) {
  t.resolveTargetDelta();
}
function ls(t) {
  t.calcProjection();
}
function cs(t) {
  t.resetSkewAndRotation();
}
function us(t) {
  t.removeLeadSnapshot();
}
function ge(t, e, i) {
  t.translate = T(e.translate, 0, i), t.scale = T(e.scale, 1, i), t.origin = e.origin, t.originPoint = e.originPoint;
}
function ve(t, e, i, n) {
  t.min = T(e.min, i.min, n), t.max = T(e.max, i.max, n);
}
function hs(t, e, i, n) {
  ve(t.x, e.x, i.x, n), ve(t.y, e.y, i.y, n);
}
function fs(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const ds = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Pe = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), xe = Pe("applewebkit/") && !Pe("chrome/") ? Math.round : Y;
function we(t) {
  t.min = xe(t.min), t.max = xe(t.max);
}
function ms(t) {
  we(t.x), we(t.y);
}
function hn(t, e, i) {
  return t === "position" || t === "preserve-aspect" && !Bi(ce(e), ce(i), 0.2);
}
function ps(t) {
  var e;
  return t !== t.root && ((e = t.scroll) == null ? void 0 : e.wasRoot);
}
const ys = un({
  attachResizeListener: (t, e) => J(t, "resize", e),
  measureScroll: () => {
    var t, e;
    return {
      x: document.documentElement.scrollLeft || ((t = document.body) == null ? void 0 : t.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((e = document.body) == null ? void 0 : e.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), Pt = {
  current: void 0
}, fn = un({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!Pt.current) {
      const t = new ys({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), Pt.current = t;
    }
    return Pt.current;
  },
  resetTransform: (t, e) => {
    t.style.transform = e !== void 0 ? e : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
});
function gs(t = !0) {
  const e = P.useContext(kt);
  if (e === null)
    return [!0, null];
  const { isPresent: i, onExitComplete: n, register: o } = e, l = P.useId();
  P.useEffect(() => {
    if (t)
      return o(l);
  }, [t]);
  const s = P.useCallback(() => t && n && n(l), [l, n, t]);
  return !i && n ? [!1, s] : [!0];
}
const dn = P.createContext({ strict: !1 }), Te = {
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
let Se = !1;
function vs() {
  if (Se)
    return;
  const t = {};
  for (const e in Te)
    t[e] = {
      isEnabled: (i) => Te[e].some((n) => !!i[n])
    };
  $e(t), Se = !0;
}
function mn() {
  return vs(), Un();
}
function Ps(t) {
  const e = mn();
  for (const i in t)
    e[i] = {
      ...e[i],
      ...t[i]
    };
  $e(e);
}
const xs = /* @__PURE__ */ new Set([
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
function ut(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || xs.has(t);
}
let pn = (t) => !ut(t);
function ws(t) {
  typeof t == "function" && (pn = (e) => e.startsWith("on") ? !ut(e) : t(e));
}
try {
  ws(require("@emotion/is-prop-valid").default);
} catch {
}
function Ts(t, e, i) {
  const n = {};
  for (const o in t)
    o === "values" && typeof t.values == "object" || ht(t[o]) || (pn(o) || i === !0 && ut(o) || !e && !ut(o) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && o.startsWith("onDrag")) && (n[o] = t[o]);
  return n;
}
const ft = /* @__PURE__ */ P.createContext({});
function Ss(t, e) {
  if (Xe(t)) {
    const { initial: i, animate: n } = t;
    return {
      initial: i === !1 || at(i) ? i : void 0,
      animate: at(n) ? n : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
function Es(t) {
  const { initial: e, animate: i } = Ss(t, P.useContext(ft));
  return P.useMemo(() => ({ initial: e, animate: i }), [Ee(e), Ee(i)]);
}
function Ee(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const It = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function yn(t, e, i) {
  for (const n in e)
    !ht(e[n]) && !Wn(n, i) && (t[n] = e[n]);
}
function As({ transformTemplate: t }, e) {
  return P.useMemo(() => {
    const i = It();
    return Hn(i, e, t), Object.assign({}, i.vars, i.style);
  }, [e]);
}
function Ds(t, e) {
  const i = t.style || {}, n = {};
  return yn(n, i, t), Object.assign(n, As(t, e)), n;
}
function Cs(t, e) {
  const i = {}, n = Ds(t, e);
  return t.drag && t.dragListener !== !1 && (i.draggable = !1, n.userSelect = n.WebkitUserSelect = n.WebkitTouchCallout = "none", n.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (i.tabIndex = 0), i.style = n, i;
}
const gn = () => ({
  ...It(),
  attrs: {}
});
function Vs(t, e, i, n) {
  const o = P.useMemo(() => {
    const l = gn();
    return Nn(l, e, Gn(n), t.transformTemplate, t.style), {
      ...l.attrs,
      style: { ...l.style }
    };
  }, [e]);
  if (t.style) {
    const l = {};
    yn(l, t.style, t), o.style = { ...l, ...o.style };
  }
  return o;
}
const Ls = [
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
function Bt(t) {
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
      !!(Ls.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function Rs(t, e, i, { latestValues: n }, o, l = !1, s) {
  const a = (s ?? Bt(t) ? Vs : Cs)(e, n, o, t), c = Ts(e, typeof t == "string", l), u = t !== P.Fragment ? { ...c, ...a, ref: i } : {}, { children: h } = e, f = P.useMemo(() => ht(h) ? h.get() : h, [h]);
  return P.createElement(t, {
    ...u,
    children: f
  });
}
function Ms({ scrapeMotionValuesFromProps: t, createRenderState: e }, i, n, o) {
  return {
    latestValues: bs(i, n, o, t),
    renderState: e()
  };
}
function bs(t, e, i, n) {
  const o = {}, l = n(t, {});
  for (const f in l)
    o[f] = ot(l[f]);
  let { initial: s, animate: r } = t;
  const a = Xe(t), c = $n(t);
  e && c && !a && t.inherit !== !1 && (s === void 0 && (s = e.initial), r === void 0 && (r = e.animate));
  let u = i ? i.initial === !1 : !1;
  u = u || s === !1;
  const h = u ? r : s;
  if (h && typeof h != "boolean" && !bt(h)) {
    const f = Array.isArray(h) ? h : [h];
    for (let m = 0; m < f.length; m++) {
      const d = Xn(t, f[m]);
      if (d) {
        const { transitionEnd: v, transition: g, ...x } = d;
        for (const p in x) {
          let y = x[p];
          if (Array.isArray(y)) {
            const w = u ? y.length - 1 : 0;
            y = y[w];
          }
          y !== null && (o[p] = y);
        }
        for (const p in v)
          o[p] = v[p];
      }
    }
  }
  return o;
}
const vn = (t) => (e, i) => {
  const n = P.useContext(ft), o = P.useContext(kt), l = () => Ms(t, e, n, o);
  return i ? l() : zn(l);
}, ks = /* @__PURE__ */ vn({
  scrapeMotionValuesFromProps: Yn,
  createRenderState: It
}), js = /* @__PURE__ */ vn({
  scrapeMotionValuesFromProps: Kn,
  createRenderState: gn
}), Is = Symbol.for("motionComponentSymbol");
function Bs(t, e, i) {
  const n = P.useRef(i);
  P.useInsertionEffect(() => {
    n.current = i;
  });
  const o = P.useRef(null);
  return P.useCallback((l) => {
    var r;
    l && ((r = t.onMount) == null || r.call(t, l)), e && (l ? e.mount(l) : e.unmount());
    const s = n.current;
    if (typeof s == "function")
      if (l) {
        const a = s(l);
        typeof a == "function" && (o.current = a);
      } else o.current ? (o.current(), o.current = null) : s(l);
    else s && (s.current = l);
  }, [e]);
}
const Pn = P.createContext({});
function G(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function Os(t, e, i, n, o, l) {
  var y, w;
  const { visualElement: s } = P.useContext(ft), r = P.useContext(dn), a = P.useContext(kt), c = P.useContext(Ye), u = c.reducedMotion, h = c.skipAnimations, f = P.useRef(null), m = P.useRef(!1);
  n = n || r.renderer, !f.current && n && (f.current = n(t, {
    visualState: e,
    parent: s,
    props: i,
    presenceContext: a,
    blockInitialAnimation: a ? a.initial === !1 : !1,
    reducedMotionConfig: u,
    skipAnimations: h,
    isSVG: l
  }), m.current && f.current && (f.current.manuallyAnimateOnMount = !0));
  const d = f.current, v = P.useContext(Pn);
  d && !d.projection && o && (d.type === "html" || d.type === "svg") && Fs(f.current, i, o, v);
  const g = P.useRef(!1);
  P.useInsertionEffect(() => {
    d && g.current && d.update(i, a);
  });
  const x = i[_n], p = P.useRef(!!x && typeof window < "u" && !((y = window.MotionHandoffIsComplete) != null && y.call(window, x)) && ((w = window.MotionHasOptimisedAnimation) == null ? void 0 : w.call(window, x)));
  return oi(() => {
    m.current = !0, d && (g.current = !0, window.MotionIsMounted = !0, d.updateFeatures(), d.scheduleRenderMicrotask(), p.current && d.animationState && d.animationState.animateChanges());
  }), P.useEffect(() => {
    d && (!p.current && d.animationState && d.animationState.animateChanges(), p.current && (queueMicrotask(() => {
      var R;
      (R = window.MotionHandoffMarkAsComplete) == null || R.call(window, x);
    }), p.current = !1), d.enteringChildren = void 0);
  }), d;
}
function Fs(t, e, i, n) {
  const { layoutId: o, layout: l, drag: s, dragConstraints: r, layoutScroll: a, layoutRoot: c, layoutAnchor: u, layoutCrossfade: h } = e;
  t.projection = new i(t.latestValues, e["data-framer-portal-id"] ? void 0 : xn(t.parent)), t.projection.setOptions({
    layoutId: o,
    layout: l,
    alwaysMeasureLayout: !!s || r && G(r),
    visualElement: t,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof l == "string" ? l : "both",
    initialPromotionConfig: n,
    crossfade: h,
    layoutScroll: a,
    layoutRoot: c,
    layoutAnchor: u
  });
}
function xn(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : xn(t.parent);
}
function xt(t, { forwardMotionProps: e = !1, type: i } = {}, n, o) {
  n && Ps(n);
  const l = i ? i === "svg" : Bt(t), s = l ? js : ks;
  function r(c, u) {
    let h;
    const f = {
      ...P.useContext(Ye),
      ...c,
      layoutId: Us(c)
    }, { isStatic: m } = f, d = Es(c), v = s(c, m);
    if (!m && typeof window < "u") {
      Ws();
      const g = Hs(f);
      h = g.MeasureLayout, d.visualElement = Os(t, v, f, o, g.ProjectionNode, l);
    }
    return At.jsxs(ft.Provider, { value: d, children: [h && d.visualElement ? At.jsx(h, { visualElement: d.visualElement, ...f }) : null, Rs(t, c, Bs(v, d.visualElement, u), v, m, e, l)] });
  }
  r.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const a = P.forwardRef(r);
  return a[Is] = t, a;
}
function Us({ layoutId: t }) {
  const e = P.useContext(_e).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function Ws(t, e) {
  P.useContext(dn).strict;
}
function Hs(t) {
  const e = mn(), { drag: i, layout: n } = e;
  if (!i && !n)
    return {};
  const o = { ...i, ...n };
  return {
    MeasureLayout: i != null && i.isEnabled(t) || n != null && n.isEnabled(t) ? o.MeasureLayout : void 0,
    ProjectionNode: o.ProjectionNode
  };
}
function Ns(t, e) {
  if (typeof Proxy > "u")
    return xt;
  const i = /* @__PURE__ */ new Map(), n = (l, s) => xt(l, s, t, e), o = (l, s) => n(l, s);
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (l, s) => s === "create" ? n : (i.has(s) || i.set(s, xt(s, void 0, t, e)), i.get(s))
  });
}
const Gs = (t, e) => e.isSVG ?? Bt(t) ? new qn(e) : new Zn(e, {
  allowProjection: t !== P.Fragment
});
class zs extends B {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(e) {
    super(e), e.animationState || (e.animationState = Ri(e));
  }
  updateAnimationControlsSubscription() {
    const { animate: e } = this.node.getProps();
    bt(e) && (this.unmountControls = e.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: e } = this.node.getProps(), { animate: i } = this.node.prevProps || {};
    e !== i && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var e;
    this.node.animationState.reset(), (e = this.unmountControls) == null || e.call(this);
  }
}
let $s = 0;
class Xs extends B {
  constructor() {
    super(...arguments), this.id = $s++, this.isExitComplete = !1;
  }
  update() {
    var l;
    if (!this.node.presenceContext)
      return;
    const { isPresent: e, onExitComplete: i } = this.node.presenceContext, { isPresent: n } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || e === n)
      return;
    if (e && n === !1) {
      if (this.isExitComplete) {
        const { initial: s, custom: r } = this.node.getProps();
        if (typeof s == "string" || typeof s == "object" && s !== null && !Array.isArray(s)) {
          const a = X(this.node, s, r);
          if (a) {
            const { transition: c, transitionEnd: u, ...h } = a;
            for (const f in h)
              (l = this.node.getValue(f)) == null || l.jump(h[f]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const o = this.node.animationState.setActive("exit", !e);
    i && !e && o.then(() => {
      this.isExitComplete = !0, i(this.id);
    });
  }
  mount() {
    const { register: e, onExitComplete: i } = this.node.presenceContext || {};
    i && i(this.id), e && (this.unmount = e(this.id));
  }
  unmount() {
  }
}
const Ys = {
  animation: {
    Feature: zs
  },
  exit: {
    Feature: Xs
  }
};
function Q(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const Ks = (t) => (e) => jt(e) && t(e, Q(e));
function q(t, e, i, n) {
  return J(t, e, Ks(i), n);
}
const wn = ({ current: t }) => t ? t.ownerDocument.defaultView : null, Ae = (t, e) => Math.abs(t - e);
function _s(t, e) {
  const i = Ae(t.x, e.x), n = Ae(t.y, e.y);
  return Math.sqrt(i ** 2 + n ** 2);
}
const De = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Tn {
  constructor(e, i, { transformPagePoint: n, contextWindow: o = window, dragSnapToOrigin: l = !1, distanceThreshold: s = 3, element: r } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (d) => {
      this.handleScroll(d.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = tt(this.lastRawMoveEventInfo, this.transformPagePoint));
      const d = wt(this.lastMoveEventInfo, this.history), v = this.startEvent !== null, g = _s(d.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!v && !g)
        return;
      const { point: x } = d, { timestamp: p } = V;
      this.history.push({ ...x, timestamp: p });
      const { onStart: y, onMove: w } = this.handlers;
      v || (y && y(this.lastMoveEvent, d), this.startEvent = this.lastMoveEvent), w && w(this.lastMoveEvent, d);
    }, this.handlePointerMove = (d, v) => {
      this.lastMoveEvent = d, this.lastRawMoveEventInfo = v, this.lastMoveEventInfo = tt(v, this.transformPagePoint), A.update(this.updatePoint, !0);
    }, this.handlePointerUp = (d, v) => {
      this.end();
      const { onEnd: g, onSessionEnd: x, resumeAnimation: p } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && p && p(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const y = wt(d.type === "pointercancel" ? this.lastMoveEventInfo : tt(v, this.transformPagePoint), this.history);
      this.startEvent && g && g(d, y), x && x(d, y);
    }, !jt(e))
      return;
    this.dragSnapToOrigin = l, this.handlers = i, this.transformPagePoint = n, this.distanceThreshold = s, this.contextWindow = o || window;
    const a = Q(e), c = tt(a, this.transformPagePoint), { point: u } = c, { timestamp: h } = V;
    this.history = [{ ...u, timestamp: h }];
    const { onSessionStart: f } = i;
    f && f(e, wt(c, this.history));
    const m = { passive: !0, capture: !0 };
    this.removeListeners = Ke(q(this.contextWindow, "pointermove", this.handlePointerMove, m), q(this.contextWindow, "pointerup", this.handlePointerUp, m), q(this.contextWindow, "pointercancel", this.handlePointerUp, m)), r && this.startScrollTracking(r);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(e) {
    let i = e.parentElement;
    for (; i; ) {
      const n = getComputedStyle(i);
      (De.has(n.overflowX) || De.has(n.overflowY)) && this.scrollPositions.set(i, {
        x: i.scrollLeft,
        y: i.scrollTop
      }), i = i.parentElement;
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
    const i = this.scrollPositions.get(e);
    if (!i)
      return;
    const n = e === window, o = n ? { x: window.scrollX, y: window.scrollY } : {
      x: e.scrollLeft,
      y: e.scrollTop
    }, l = { x: o.x - i.x, y: o.y - i.y };
    l.x === 0 && l.y === 0 || (n ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += l.x, this.lastMoveEventInfo.point.y += l.y) : this.history.length > 0 && (this.history[0].x -= l.x, this.history[0].y -= l.y), this.scrollPositions.set(e, o), A.update(this.updatePoint, !0));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Z(this.updatePoint);
  }
}
function tt(t, e) {
  return e ? { point: e(t.point) } : t;
}
function Ce(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function wt({ point: t }, e) {
  return {
    point: t,
    delta: Ce(t, Sn(e)),
    offset: Ce(t, qs(e)),
    velocity: Zs(e, 0.1)
  };
}
function qs(t) {
  return t[0];
}
function Sn(t) {
  return t[t.length - 1];
}
function Zs(t, e) {
  if (t.length < 2)
    return { x: 0, y: 0 };
  let i = t.length - 1, n = null;
  const o = Sn(t);
  for (; i >= 0 && (n = t[i], !(o.timestamp - n.timestamp > Xt(e))); )
    i--;
  if (!n)
    return { x: 0, y: 0 };
  n === t[0] && t.length > 2 && o.timestamp - n.timestamp > Xt(e) * 2 && (n = t[1]);
  const l = Jn(o.timestamp - n.timestamp);
  if (l === 0)
    return { x: 0, y: 0 };
  const s = {
    x: (o.x - n.x) / l,
    y: (o.y - n.y) / l
  };
  return s.x === 1 / 0 && (s.x = 0), s.y === 1 / 0 && (s.y = 0), s;
}
function Js(t, { min: e, max: i }, n) {
  return e !== void 0 && t < e ? t = n ? T(e, t, n.min) : Math.max(t, e) : i !== void 0 && t > i && (t = n ? T(i, t, n.max) : Math.min(t, i)), t;
}
function Ve(t, e, i) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: i !== void 0 ? t.max + i - (t.max - t.min) : void 0
  };
}
function Qs(t, { top: e, left: i, bottom: n, right: o }) {
  return {
    x: Ve(t.x, i, o),
    y: Ve(t.y, e, n)
  };
}
function Le(t, e) {
  let i = e.min - t.min, n = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([i, n] = [n, i]), { min: i, max: n };
}
function to(t, e) {
  return {
    x: Le(t.x, e.x),
    y: Le(t.y, e.y)
  };
}
function eo(t, e) {
  let i = 0.5;
  const n = D(t), o = D(e);
  return o > n ? i = Dt(e.min, e.max - n, t.min) : n > o && (i = Dt(t.min, t.max - o, e.min)), Ge(0, 1, i);
}
function no(t, e) {
  const i = {};
  return e.min !== void 0 && (i.min = e.min - t.min), e.max !== void 0 && (i.max = e.max - t.min), i;
}
const Rt = 0.35;
function io(t = Rt) {
  return t === !1 ? t = 0 : t === !0 && (t = Rt), {
    x: Re(t, "left", "right"),
    y: Re(t, "top", "bottom")
  };
}
function Re(t, e, i) {
  return {
    min: Me(t, e),
    max: Me(t, i)
  };
}
function Me(t, e) {
  return typeof t == "number" ? t : t[e] || 0;
}
const so = /* @__PURE__ */ new WeakMap();
class oo {
  constructor(e) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = E(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
  }
  start(e, { snapToCursor: i = !1, distanceThreshold: n } = {}) {
    const { presenceContext: o } = this.visualElement;
    if (o && o.isPresent === !1)
      return;
    const l = (h) => {
      i && this.snapToCursor(Q(h).point), this.stopAnimation();
    }, s = (h, f) => {
      const { drag: m, dragPropagation: d, onDragStart: v } = this.getProps();
      if (m && !d && (this.openDragLock && this.openDragLock(), this.openDragLock = ci(m), !this.openDragLock))
        return;
      this.latestPointerEvent = h, this.latestPanInfo = f, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), j((x) => {
        let p = this.getAxisMotionValue(x).get() || 0;
        if (lt.test(p)) {
          const { projection: y } = this.visualElement;
          if (y && y.layout) {
            const w = y.layout.layoutBox[x];
            w && (p = D(w) * (parseFloat(p) / 100));
          }
        }
        this.originPoint[x] = p;
      }), v && A.update(() => v(h, f), !1, !0), Yt(this.visualElement, "transform");
      const { animationState: g } = this.visualElement;
      g && g.setActive("whileDrag", !0);
    }, r = (h, f) => {
      this.latestPointerEvent = h, this.latestPanInfo = f;
      const { dragPropagation: m, dragDirectionLock: d, onDirectionLock: v, onDrag: g } = this.getProps();
      if (!m && !this.openDragLock)
        return;
      const { offset: x } = f;
      if (d && this.currentDirection === null) {
        this.currentDirection = ao(x), this.currentDirection !== null && v && v(this.currentDirection);
        return;
      }
      this.updateAxis("x", f.point, x), this.updateAxis("y", f.point, x), this.visualElement.render(), g && A.update(() => g(h, f), !1, !0);
    }, a = (h, f) => {
      this.latestPointerEvent = h, this.latestPanInfo = f, this.stop(h, f), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, c = () => {
      const { dragSnapToOrigin: h } = this.getProps();
      (h || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new Tn(e, {
      onSessionStart: l,
      onStart: s,
      onMove: r,
      onSessionEnd: a,
      resumeAnimation: c
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: u,
      distanceThreshold: n,
      contextWindow: wn(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(e, i) {
    const n = e || this.latestPointerEvent, o = i || this.latestPanInfo, l = this.isDragging;
    if (this.cancel(), !l || !o || !n)
      return;
    const { velocity: s } = o;
    this.startAnimation(s);
    const { onDragEnd: r } = this.getProps();
    r && A.postRender(() => r(n, o));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: e, animationState: i } = this.visualElement;
    e && (e.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: n } = this.getProps();
    !n && this.openDragLock && (this.openDragLock(), this.openDragLock = null), i && i.setActive("whileDrag", !1);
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
  updateAxis(e, i, n) {
    const { drag: o } = this.getProps();
    if (!n || !et(e, o, this.currentDirection))
      return;
    const l = this.getAxisMotionValue(e);
    let s = this.originPoint[e] + n[e];
    this.constraints && this.constraints[e] && (s = Js(s, this.constraints[e], this.elastic[e])), l.set(s);
  }
  resolveConstraints() {
    var l;
    const { dragConstraints: e, dragElastic: i } = this.getProps(), n = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (l = this.visualElement.projection) == null ? void 0 : l.layout, o = this.constraints;
    e && G(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && n ? this.constraints = Qs(n.layoutBox, e) : this.constraints = !1, this.elastic = io(i), o !== this.constraints && !G(e) && n && this.constraints && !this.hasMutatedConstraints && j((s) => {
      this.constraints !== !1 && this.getAxisMotionValue(s) && (this.constraints[s] = no(n.layoutBox[s], this.constraints[s]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: e, onMeasureDragConstraints: i } = this.getProps();
    if (!e || !G(e))
      return !1;
    const n = e.current;
    Qn(n !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: o } = this.visualElement;
    if (!o || !o.layout)
      return !1;
    o.root && (o.root.scroll = void 0, o.root.updateScroll());
    const l = ti(n, o.root, this.visualElement.getTransformPagePoint());
    let s = to(o.layout.layoutBox, l);
    if (i) {
      const r = i(ei(s));
      this.hasMutatedConstraints = !!r, r && (s = ni(r));
    }
    return s;
  }
  startAnimation(e) {
    const { drag: i, dragMomentum: n, dragElastic: o, dragTransition: l, dragSnapToOrigin: s, onDragTransitionEnd: r } = this.getProps(), a = this.constraints || {}, c = j((u) => {
      if (!et(u, i, this.currentDirection))
        return;
      let h = a && a[u] || {};
      (s === !0 || s === u) && (h = { min: 0, max: 0 });
      const f = o ? 200 : 1e6, m = o ? 40 : 1e7, d = {
        type: "inertia",
        velocity: n ? e[u] : 0,
        bounceStiffness: f,
        bounceDamping: m,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...l,
        ...h
      };
      return this.startAxisValueAnimation(u, d);
    });
    return Promise.all(c).then(r);
  }
  startAxisValueAnimation(e, i) {
    const n = this.getAxisMotionValue(e);
    return Yt(this.visualElement, e), n.start(ii(e, n, 0, i, this.visualElement, !1));
  }
  stopAnimation() {
    j((e) => this.getAxisMotionValue(e).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(e) {
    const i = `_drag${e.toUpperCase()}`, o = this.visualElement.getProps()[i];
    return o || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
  }
  snapToCursor(e) {
    j((i) => {
      const { drag: n } = this.getProps();
      if (!et(i, n, this.currentDirection))
        return;
      const { projection: o } = this.visualElement, l = this.getAxisMotionValue(i);
      if (o && o.layout) {
        const { min: s, max: r } = o.layout.layoutBox[i], a = l.get() || 0;
        l.set(e[i] - T(s, r, 0.5) + a);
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
    const { drag: e, dragConstraints: i } = this.getProps(), { projection: n } = this.visualElement;
    if (!G(i) || !n || !this.constraints)
      return;
    this.stopAnimation();
    const o = { x: 0, y: 0 };
    j((s) => {
      const r = this.getAxisMotionValue(s);
      if (r && this.constraints !== !1) {
        const a = r.get();
        o[s] = eo({ min: a, max: a }, this.constraints[s]);
      }
    });
    const { transformTemplate: l } = this.visualElement.getProps();
    this.visualElement.current.style.transform = l ? l({}, "") : "none", n.root && n.root.updateScroll(), n.updateLayout(), this.constraints = !1, this.resolveConstraints(), j((s) => {
      if (!et(s, e, null))
        return;
      const r = this.getAxisMotionValue(s), { min: a, max: c } = this.constraints[s];
      r.set(T(a, c, o[s]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    so.set(this.visualElement, this);
    const e = this.visualElement.current, i = q(e, "pointerdown", (c) => {
      const { drag: u, dragListener: h = !0 } = this.getProps(), f = c.target, m = f !== e && pi(f);
      u && h && !m && this.start(c);
    });
    let n;
    const o = () => {
      const { dragConstraints: c } = this.getProps();
      G(c) && c.current && (this.constraints = this.resolveRefConstraints(), n || (n = ro(e, c.current, () => this.scalePositionWithinConstraints())));
    }, { projection: l } = this.visualElement, s = l.addEventListener("measure", o);
    l && !l.layout && (l.root && l.root.updateScroll(), l.updateLayout()), A.read(o);
    const r = J(window, "resize", () => this.scalePositionWithinConstraints()), a = l.addEventListener("didUpdate", (({ delta: c, hasLayoutChanged: u }) => {
      this.isDragging && u && (j((h) => {
        const f = this.getAxisMotionValue(h);
        f && (this.originPoint[h] += c[h].translate, f.set(f.get() + c[h].translate));
      }), this.visualElement.render());
    }));
    return () => {
      r(), i(), s(), a && a(), n && n();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(), { drag: i = !1, dragDirectionLock: n = !1, dragPropagation: o = !1, dragConstraints: l = !1, dragElastic: s = Rt, dragMomentum: r = !0 } = e;
    return {
      ...e,
      drag: i,
      dragDirectionLock: n,
      dragPropagation: o,
      dragConstraints: l,
      dragElastic: s,
      dragMomentum: r
    };
  }
}
function be(t) {
  let e = !0;
  return () => {
    if (e) {
      e = !1;
      return;
    }
    t();
  };
}
function ro(t, e, i) {
  const n = Zt(t, be(i)), o = Zt(e, be(i));
  return () => {
    n(), o();
  };
}
function et(t, e, i) {
  return (e === !0 || e === t) && (i === null || i === t);
}
function ao(t, e = 10) {
  let i = null;
  return Math.abs(t.y) > e ? i = "y" : Math.abs(t.x) > e && (i = "x"), i;
}
class lo extends B {
  constructor(e) {
    super(e), this.removeGroupControls = Y, this.removeListeners = Y, this.controls = new oo(e);
  }
  mount() {
    const { dragControls: e } = this.node.getProps();
    e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Y;
  }
  update() {
    const { dragControls: e } = this.node.getProps(), { dragControls: i } = this.node.prevProps || {};
    e !== i && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Tt = (t) => (e, i) => {
  t && A.update(() => t(e, i), !1, !0);
};
class co extends B {
  constructor() {
    super(...arguments), this.removePointerDownListener = Y;
  }
  onPointerDown(e) {
    this.session = new Tn(e, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: wn(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: e, onPanStart: i, onPan: n, onPanEnd: o } = this.node.getProps();
    return {
      onSessionStart: Tt(e),
      onStart: Tt(i),
      onMove: Tt(n),
      onEnd: (l, s) => {
        delete this.session, o && A.postRender(() => o(l, s));
      }
    };
  }
  mount() {
    this.removePointerDownListener = q(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let St = !1;
class uo extends P.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: e, layoutGroup: i, switchLayoutGroup: n, layoutId: o } = this.props, { projection: l } = e;
    l && (i.group && i.group.add(l), n && n.register && o && n.register(l), St && l.root.didUpdate(), l.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), l.setOptions({
      ...l.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), rt.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(e) {
    const { layoutDependency: i, visualElement: n, drag: o, isPresent: l } = this.props, { projection: s } = n;
    return s && (s.isPresent = l, e.layoutDependency !== i && s.setOptions({
      ...s.options,
      layoutDependency: i
    }), St = !0, o || e.layoutDependency !== i || i === void 0 || e.isPresent !== l ? s.willUpdate() : this.safeToRemove(), e.isPresent !== l && (l ? s.promote() : s.relegate() || A.postRender(() => {
      const r = s.getStack();
      (!r || !r.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: e, layoutAnchor: i } = this.props, { projection: n } = e;
    n && (n.options.layoutAnchor = i, n.root.didUpdate(), ze.postRender(() => {
      !n.currentAnimation && n.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: e, layoutGroup: i, switchLayoutGroup: n } = this.props, { projection: o } = e;
    St = !0, o && (o.scheduleCheckAfterUnmount(), i && i.group && i.group.remove(o), n && n.deregister && n.deregister(o));
  }
  safeToRemove() {
    const { safeToRemove: e } = this.props;
    e && e();
  }
  render() {
    return null;
  }
}
function En(t) {
  const [e, i] = gs(), n = P.useContext(_e);
  return At.jsx(uo, { ...t, layoutGroup: n, switchLayoutGroup: P.useContext(Pn), isPresent: e, safeToRemove: i });
}
const ho = {
  pan: {
    Feature: co
  },
  drag: {
    Feature: lo,
    ProjectionNode: fn,
    MeasureLayout: En
  }
};
function ke(t, e, i) {
  const { props: n } = t;
  t.animationState && n.whileHover && t.animationState.setActive("whileHover", i === "Start");
  const o = "onHover" + i, l = n[o];
  l && A.postRender(() => l(e, Q(e)));
}
class fo extends B {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = hi(e, (i, n) => (ke(this.node, n, "Start"), (o) => ke(this.node, o, "End"))));
  }
  unmount() {
  }
}
class mo extends B {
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
    this.unmount = Ke(J(this.node.current, "focus", () => this.onFocus()), J(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function je(t, e, i) {
  const { props: n } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && n.whileTap && t.animationState.setActive("whileTap", i === "Start");
  const o = "onTap" + (i === "End" ? "" : i), l = n[o];
  l && A.postRender(() => l(e, Q(e)));
}
class po extends B {
  mount() {
    const { current: e } = this.node;
    if (!e)
      return;
    const { globalTapTarget: i, propagate: n } = this.node.props;
    this.unmount = gi(e, (o, l) => (je(this.node, l, "Start"), (s, { success: r }) => je(this.node, s, r ? "End" : "Cancel")), {
      useGlobalTarget: i,
      stopPropagation: (n == null ? void 0 : n.tap) === !1
    });
  }
  unmount() {
  }
}
const Mt = /* @__PURE__ */ new WeakMap(), Et = /* @__PURE__ */ new WeakMap(), yo = (t) => {
  const e = Mt.get(t.target);
  e && e(t);
}, go = (t) => {
  t.forEach(yo);
};
function vo({ root: t, ...e }) {
  const i = t || document;
  Et.has(i) || Et.set(i, {});
  const n = Et.get(i), o = JSON.stringify(e);
  return n[o] || (n[o] = new IntersectionObserver(go, { root: t, ...e })), n[o];
}
function Po(t, e, i) {
  const n = vo(e);
  return Mt.set(t, i), n.observe(t), () => {
    Mt.delete(t), n.unobserve(t);
  };
}
const xo = {
  some: 0,
  all: 1
};
class wo extends B {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var a;
    (a = this.stopObserver) == null || a.call(this);
    const { viewport: e = {} } = this.node.getProps(), { root: i, margin: n, amount: o = "some", once: l } = e, s = {
      root: i ? i.current : void 0,
      rootMargin: n,
      threshold: typeof o == "number" ? o : xo[o]
    }, r = (c) => {
      const { isIntersecting: u } = c;
      if (this.isInView === u || (this.isInView = u, l && !u && this.hasEnteredView))
        return;
      u && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", u);
      const { onViewportEnter: h, onViewportLeave: f } = this.node.getProps(), m = u ? h : f;
      m && m(c);
    };
    this.stopObserver = Po(this.node.current, s, r);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: e, prevProps: i } = this.node;
    ["amount", "margin", "root"].some(To(e, i)) && this.startObserver();
  }
  unmount() {
    var e;
    (e = this.stopObserver) == null || e.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function To({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (i) => t[i] !== e[i];
}
const So = {
  inView: {
    Feature: wo
  },
  tap: {
    Feature: po
  },
  focus: {
    Feature: mo
  },
  hover: {
    Feature: fo
  }
}, Eo = {
  layout: {
    ProjectionNode: fn,
    MeasureLayout: En
  }
}, Ao = {
  ...Ys,
  ...So,
  ...ho,
  ...Eo
}, Do = /* @__PURE__ */ Ns(Ao, Gs), Mo = Do;
export {
  Mo as m
};
