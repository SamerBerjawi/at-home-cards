import { j as h, c as v } from "./cards-D4xllC4t.js";
import { l as M } from "./line-Da0rCYHN.js";
const E = Math.abs, S = Math.atan2, C = Math.cos, R = Math.max, P = Math.min, $ = Math.sin, g = Math.sqrt, y = 1e-12, f = Math.PI, m = f / 2, q = 2 * f;
function z(i) {
  return i > 1 ? 0 : i < -1 ? f : Math.acos(i);
}
function L(i) {
  return i >= 1 ? m : i <= -1 ? -m : Math.asin(i);
}
function d(i, s, _) {
  i._context.bezierCurveTo(
    i._x1 + i._k * (i._x2 - i._x0),
    i._y1 + i._k * (i._y2 - i._y0),
    i._x2 + i._k * (i._x1 - s),
    i._y2 + i._k * (i._y1 - _),
    i._x2,
    i._y2
  );
}
function p(i, s) {
  this._context = i, this._k = (1 - s) / 6;
}
p.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        d(this, this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(i, s) {
    switch (i = +i, s = +s, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(i, s) : this._context.moveTo(i, s);
        break;
      case 1:
        this._point = 2, this._x1 = i, this._y1 = s;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        d(this, i, s);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = i, this._y0 = this._y1, this._y1 = this._y2, this._y2 = s;
  }
};
(function i(s) {
  function _(n) {
    return new p(n, s);
  }
  return _.tension = function(n) {
    return i(+n);
  }, _;
})(0);
function w(i, s, _) {
  var n = i._x1, e = i._y1, o = i._x2, a = i._y2;
  if (i._l01_a > y) {
    var l = 2 * i._l01_2a + 3 * i._l01_a * i._l12_a + i._l12_2a, c = 3 * i._l01_a * (i._l01_a + i._l12_a);
    n = (n * l - i._x0 * i._l12_2a + i._x2 * i._l01_2a) / c, e = (e * l - i._y0 * i._l12_2a + i._y2 * i._l01_2a) / c;
  }
  if (i._l23_a > y) {
    var r = 2 * i._l23_2a + 3 * i._l23_a * i._l12_a + i._l12_2a, u = 3 * i._l23_a * (i._l23_a + i._l12_a);
    o = (o * r + i._x1 * i._l23_2a - s * i._l12_2a) / u, a = (a * r + i._y1 * i._l23_2a - _ * i._l12_2a) / u;
  }
  i._context.bezierCurveTo(n, e, o, a, i._x2, i._y2);
}
function k(i, s) {
  this._context = i, this._alpha = s;
}
k.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        this.point(this._x2, this._y2);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(i, s) {
    if (i = +i, s = +s, this._point) {
      var _ = this._x2 - i, n = this._y2 - s;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(_ * _ + n * n, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(i, s) : this._context.moveTo(i, s);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        w(this, i, s);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = i, this._y0 = this._y1, this._y1 = this._y2, this._y2 = s;
  }
};
const N = (function i(s) {
  function _(n) {
    return s ? new k(n, s) : new p(n, 0);
  }
  return _.alpha = function(n) {
    return i(+n);
  }, _;
})(0.5);
function W({ values: i, color: s, height: _ = 36, className: n }) {
  const e = i.map((t, b) => [b, t]).filter((t) => t[1] != null);
  if (e.length < 2) return /* @__PURE__ */ h.jsx("div", { style: { height: _ }, className: n });
  const o = Math.min(...e.map((t) => t[1])), a = Math.max(...e.map((t) => t[1])), l = 100, c = (t) => a === o ? _ / 2 : 4 + (1 - (t - o) / (a - o)) * (_ - 8), r = (t) => t / (i.length - 1) * l, u = M((t) => r(t[0]), (t) => c(t[1])).curve(N.alpha(0.5))(e) ?? "", x = e[e.length - 1];
  return /* @__PURE__ */ h.jsxs("div", { className: v("relative w-full", n), style: { height: _ }, children: [
    /* @__PURE__ */ h.jsx("svg", { "aria-hidden": !0, viewBox: `0 0 ${l} ${_}`, preserveAspectRatio: "none", className: "absolute inset-0 h-full w-full overflow-visible", children: /* @__PURE__ */ h.jsx("path", { d: u, fill: "none", stroke: s, strokeWidth: 1.8, strokeLinejoin: "round", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" }) }),
    /* @__PURE__ */ h.jsx("span", { "aria-hidden": !0, className: "absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full", style: { left: `${r(x[0])}%`, top: c(x[1]), background: s } })
  ] });
}
export {
  W as S,
  E as a,
  g as b,
  C as c,
  S as d,
  y as e,
  L as f,
  z as g,
  m as h,
  R as i,
  N as j,
  P as m,
  f as p,
  $ as s,
  q as t
};
