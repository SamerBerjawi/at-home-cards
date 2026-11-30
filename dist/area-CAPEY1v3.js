import { w as b, c as i, a as x, x as z, y as X, b as Y, l as j } from "./monotone-gHqj2mPc.js";
function L(r, f, l) {
  var c = null, p = i(!0), o = null, a = x, u = null, S = b(e);
  r = typeof r == "function" ? r : r === void 0 ? z : i(+r), f = typeof f == "function" ? f : f === void 0 ? i(0) : i(+f), l = typeof l == "function" ? l : l === void 0 ? X : i(+l);
  function e(n) {
    var t, E, g, d = (n = Y(n)).length, s, h = !1, v, w = new Array(d), A = new Array(d);
    for (o == null && (u = a(v = S())), t = 0; t <= d; ++t) {
      if (!(t < d && p(s = n[t], t, n)) === h)
        if (h = !h)
          E = t, u.areaStart(), u.lineStart();
        else {
          for (u.lineEnd(), u.lineStart(), g = t - 1; g >= E; --g)
            u.point(w[g], A[g]);
          u.lineEnd(), u.areaEnd();
        }
      h && (w[t] = +r(s, t, n), A[t] = +f(s, t, n), u.point(c ? +c(s, t, n) : w[t], l ? +l(s, t, n) : A[t]));
    }
    if (v) return u = null, v + "" || null;
  }
  function m() {
    return j().defined(p).curve(a).context(o);
  }
  return e.x = function(n) {
    return arguments.length ? (r = typeof n == "function" ? n : i(+n), c = null, e) : r;
  }, e.x0 = function(n) {
    return arguments.length ? (r = typeof n == "function" ? n : i(+n), e) : r;
  }, e.x1 = function(n) {
    return arguments.length ? (c = n == null ? null : typeof n == "function" ? n : i(+n), e) : c;
  }, e.y = function(n) {
    return arguments.length ? (f = typeof n == "function" ? n : i(+n), l = null, e) : f;
  }, e.y0 = function(n) {
    return arguments.length ? (f = typeof n == "function" ? n : i(+n), e) : f;
  }, e.y1 = function(n) {
    return arguments.length ? (l = n == null ? null : typeof n == "function" ? n : i(+n), e) : l;
  }, e.lineX0 = e.lineY0 = function() {
    return m().x(r).y(f);
  }, e.lineY1 = function() {
    return m().x(r).y(l);
  }, e.lineX1 = function() {
    return m().x(c).y(f);
  }, e.defined = function(n) {
    return arguments.length ? (p = typeof n == "function" ? n : i(!!n), e) : p;
  }, e.curve = function(n) {
    return arguments.length ? (a = n, o != null && (u = a(o)), e) : a;
  }, e.context = function(n) {
    return arguments.length ? (n == null ? o = u = null : u = a(o = n), e) : o;
  }, e;
}
export {
  L as d
};
