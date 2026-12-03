import { r as c, cr as T, c7 as Ie, b as kn, d as Pn, j as O, cH as jn, B as Lt, T as zn, I as kt, Z as Bn } from "./cards-DgYK5OvA.js";
import { P as Fn } from "./Thumbs-B3fkJbG5.js";
import { S as Je } from "./index-D0UollLE.js";
function $n() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return c.useMemo(
    () => (r) => {
      t.forEach((o) => o(r));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  );
}
const ot = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function we(e) {
  const t = Object.prototype.toString.call(e);
  return t === "[object Window]" || // In Electron context the Window object serializes to [object global]
  t === "[object global]";
}
function xt(e) {
  return "nodeType" in e;
}
function z(e) {
  var t, n;
  return e ? we(e) ? e : xt(e) && (t = (n = e.ownerDocument) == null ? void 0 : n.defaultView) != null ? t : window : window;
}
function wt(e) {
  const {
    Document: t
  } = z(e);
  return e instanceof t;
}
function Fe(e) {
  return we(e) ? !1 : e instanceof z(e).HTMLElement;
}
function Jt(e) {
  return e instanceof z(e).SVGElement;
}
function Ce(e) {
  return e ? we(e) ? e.document : xt(e) ? wt(e) ? e : Fe(e) || Jt(e) ? e.ownerDocument : document : document : document;
}
const q = ot ? c.useLayoutEffect : c.useEffect;
function it(e) {
  const t = c.useRef(e);
  return q(() => {
    t.current = e;
  }), c.useCallback(function() {
    for (var n = arguments.length, r = new Array(n), o = 0; o < n; o++)
      r[o] = arguments[o];
    return t.current == null ? void 0 : t.current(...r);
  }, []);
}
function Xn() {
  const e = c.useRef(null), t = c.useCallback((r, o) => {
    e.current = setInterval(r, o);
  }, []), n = c.useCallback(() => {
    e.current !== null && (clearInterval(e.current), e.current = null);
  }, []);
  return [t, n];
}
function je(e, t) {
  t === void 0 && (t = [e]);
  const n = c.useRef(e);
  return q(() => {
    n.current !== e && (n.current = e);
  }, t), n;
}
function $e(e, t) {
  const n = c.useRef();
  return c.useMemo(
    () => {
      const r = e(n.current);
      return n.current = r, r;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [...t]
  );
}
function Qe(e) {
  const t = it(e), n = c.useRef(null), r = c.useCallback(
    (o) => {
      o !== n.current && (t == null || t(o, n.current)), n.current = o;
    },
    //eslint-disable-next-line
    []
  );
  return [n, r];
}
function Ze(e) {
  const t = c.useRef();
  return c.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
let ht = {};
function Xe(e, t) {
  return c.useMemo(() => {
    if (t)
      return t;
    const n = ht[e] == null ? 0 : ht[e] + 1;
    return ht[e] = n, e + "-" + n;
  }, [e, t]);
}
function Gt(e) {
  return function(t) {
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++)
      r[o - 1] = arguments[o];
    return r.reduce((i, s) => {
      const a = Object.entries(s);
      for (const [l, u] of a) {
        const f = i[l];
        f != null && (i[l] = f + e * u);
      }
      return i;
    }, {
      ...t
    });
  };
}
const xe = /* @__PURE__ */ Gt(1), ze = /* @__PURE__ */ Gt(-1);
function Yn(e) {
  return "clientX" in e && "clientY" in e;
}
function st(e) {
  if (!e)
    return !1;
  const {
    KeyboardEvent: t
  } = z(e.target);
  return t && e instanceof t;
}
function Kn(e) {
  if (!e)
    return !1;
  const {
    TouchEvent: t
  } = z(e.target);
  return t && e instanceof t;
}
function et(e) {
  if (Kn(e)) {
    if (e.touches && e.touches.length) {
      const {
        clientX: t,
        clientY: n
      } = e.touches[0];
      return {
        x: t,
        y: n
      };
    } else if (e.changedTouches && e.changedTouches.length) {
      const {
        clientX: t,
        clientY: n
      } = e.changedTouches[0];
      return {
        x: t,
        y: n
      };
    }
  }
  return Yn(e) ? {
    x: e.clientX,
    y: e.clientY
  } : null;
}
const he = /* @__PURE__ */ Object.freeze({
  Translate: {
    toString(e) {
      if (!e)
        return;
      const {
        x: t,
        y: n
      } = e;
      return "translate3d(" + (t ? Math.round(t) : 0) + "px, " + (n ? Math.round(n) : 0) + "px, 0)";
    }
  },
  Scale: {
    toString(e) {
      if (!e)
        return;
      const {
        scaleX: t,
        scaleY: n
      } = e;
      return "scaleX(" + t + ") scaleY(" + n + ")";
    }
  },
  Transform: {
    toString(e) {
      if (e)
        return [he.Translate.toString(e), he.Scale.toString(e)].join(" ");
    }
  },
  Transition: {
    toString(e) {
      let {
        property: t,
        duration: n,
        easing: r
      } = e;
      return t + " " + n + "ms " + r;
    }
  }
}), Pt = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function Un(e) {
  return e.matches(Pt) ? e : e.querySelector(Pt);
}
const Wn = {
  display: "none"
};
function Hn(e) {
  let {
    id: t,
    value: n
  } = e;
  return T.createElement("div", {
    id: t,
    style: Wn
  }, n);
}
function Vn(e) {
  let {
    id: t,
    announcement: n,
    ariaLiveType: r = "assertive"
  } = e;
  const o = {
    position: "fixed",
    top: 0,
    left: 0,
    width: 1,
    height: 1,
    margin: -1,
    border: 0,
    padding: 0,
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    clipPath: "inset(100%)",
    whiteSpace: "nowrap"
  };
  return T.createElement("div", {
    id: t,
    style: o,
    role: "status",
    "aria-live": r,
    "aria-atomic": !0
  }, n);
}
function qn() {
  const [e, t] = c.useState("");
  return {
    announce: c.useCallback((r) => {
      r != null && t(r);
    }, []),
    announcement: e
  };
}
const _t = /* @__PURE__ */ c.createContext(null);
function Jn(e) {
  const t = c.useContext(_t);
  c.useEffect(() => {
    if (!t)
      throw new Error("useDndMonitor must be used within a children of <DndContext>");
    return t(e);
  }, [e, t]);
}
function Gn() {
  const [e] = c.useState(() => /* @__PURE__ */ new Set()), t = c.useCallback((r) => (e.add(r), () => e.delete(r)), [e]);
  return [c.useCallback((r) => {
    let {
      type: o,
      event: i
    } = r;
    e.forEach((s) => {
      var a;
      return (a = s[o]) == null ? void 0 : a.call(s, i);
    });
  }, [e]), t];
}
const _n = {
  draggable: `
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `
}, Qn = {
  onDragStart(e) {
    let {
      active: t
    } = e;
    return "Picked up draggable item " + t.id + ".";
  },
  onDragOver(e) {
    let {
      active: t,
      over: n
    } = e;
    return n ? "Draggable item " + t.id + " was moved over droppable area " + n.id + "." : "Draggable item " + t.id + " is no longer over a droppable area.";
  },
  onDragEnd(e) {
    let {
      active: t,
      over: n
    } = e;
    return n ? "Draggable item " + t.id + " was dropped over droppable area " + n.id : "Draggable item " + t.id + " was dropped.";
  },
  onDragCancel(e) {
    let {
      active: t
    } = e;
    return "Dragging was cancelled. Draggable item " + t.id + " was dropped.";
  }
};
function Zn(e) {
  let {
    announcements: t = Qn,
    container: n,
    hiddenTextDescribedById: r,
    screenReaderInstructions: o = _n
  } = e;
  const {
    announce: i,
    announcement: s
  } = qn(), a = Xe("DndLiveRegion"), [l, u] = c.useState(!1);
  if (c.useEffect(() => {
    u(!0);
  }, []), Jn(c.useMemo(() => ({
    onDragStart(d) {
      let {
        active: g
      } = d;
      i(t.onDragStart({
        active: g
      }));
    },
    onDragMove(d) {
      let {
        active: g,
        over: h
      } = d;
      t.onDragMove && i(t.onDragMove({
        active: g,
        over: h
      }));
    },
    onDragOver(d) {
      let {
        active: g,
        over: h
      } = d;
      i(t.onDragOver({
        active: g,
        over: h
      }));
    },
    onDragEnd(d) {
      let {
        active: g,
        over: h
      } = d;
      i(t.onDragEnd({
        active: g,
        over: h
      }));
    },
    onDragCancel(d) {
      let {
        active: g,
        over: h
      } = d;
      i(t.onDragCancel({
        active: g,
        over: h
      }));
    }
  }), [i, t])), !l)
    return null;
  const f = T.createElement(T.Fragment, null, T.createElement(Hn, {
    id: r,
    value: o.draggable
  }), T.createElement(Vn, {
    id: a,
    announcement: s
  }));
  return n ? Ie.createPortal(f, n) : f;
}
var L;
(function(e) {
  e.DragStart = "dragStart", e.DragMove = "dragMove", e.DragEnd = "dragEnd", e.DragCancel = "dragCancel", e.DragOver = "dragOver", e.RegisterDroppable = "registerDroppable", e.SetDroppableDisabled = "setDroppableDisabled", e.UnregisterDroppable = "unregisterDroppable";
})(L || (L = {}));
function tt() {
}
function To(e, t) {
  return c.useMemo(
    () => ({
      sensor: e,
      options: t ?? {}
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t]
  );
}
function Io() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return c.useMemo(
    () => [...t].filter((r) => r != null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [...t]
  );
}
const J = /* @__PURE__ */ Object.freeze({
  x: 0,
  y: 0
});
function Qt(e, t) {
  return Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
}
function er(e, t) {
  const n = et(e);
  if (!n)
    return "0 0";
  const r = {
    x: (n.x - t.left) / t.width * 100,
    y: (n.y - t.top) / t.height * 100
  };
  return r.x + "% " + r.y + "%";
}
function Zt(e, t) {
  let {
    data: {
      value: n
    }
  } = e, {
    data: {
      value: r
    }
  } = t;
  return n - r;
}
function tr(e, t) {
  let {
    data: {
      value: n
    }
  } = e, {
    data: {
      value: r
    }
  } = t;
  return r - n;
}
function jt(e) {
  let {
    left: t,
    top: n,
    height: r,
    width: o
  } = e;
  return [{
    x: t,
    y: n
  }, {
    x: t + o,
    y: n
  }, {
    x: t,
    y: n + r
  }, {
    x: t + o,
    y: n + r
  }];
}
function en(e, t) {
  if (!e || e.length === 0)
    return null;
  const [n] = e;
  return n[t];
}
function zt(e, t, n) {
  return t === void 0 && (t = e.left), n === void 0 && (n = e.top), {
    x: t + e.width * 0.5,
    y: n + e.height * 0.5
  };
}
const Lo = (e) => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: r
  } = e;
  const o = zt(t, t.left, t.top), i = [];
  for (const s of r) {
    const {
      id: a
    } = s, l = n.get(a);
    if (l) {
      const u = Qt(zt(l), o);
      i.push({
        id: a,
        data: {
          droppableContainer: s,
          value: u
        }
      });
    }
  }
  return i.sort(Zt);
}, nr = (e) => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: r
  } = e;
  const o = jt(t), i = [];
  for (const s of r) {
    const {
      id: a
    } = s, l = n.get(a);
    if (l) {
      const u = jt(l), f = o.reduce((g, h, x) => g + Qt(u[x], h), 0), d = Number((f / 4).toFixed(4));
      i.push({
        id: a,
        data: {
          droppableContainer: s,
          value: d
        }
      });
    }
  }
  return i.sort(Zt);
};
function rr(e, t) {
  const n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), o = Math.min(t.left + t.width, e.left + e.width), i = Math.min(t.top + t.height, e.top + e.height), s = o - r, a = i - n;
  if (r < o && n < i) {
    const l = t.width * t.height, u = e.width * e.height, f = s * a, d = f / (l + u - f);
    return Number(d.toFixed(4));
  }
  return 0;
}
const or = (e) => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: r
  } = e;
  const o = [];
  for (const i of r) {
    const {
      id: s
    } = i, a = n.get(s);
    if (a) {
      const l = rr(a, t);
      l > 0 && o.push({
        id: s,
        data: {
          droppableContainer: i,
          value: l
        }
      });
    }
  }
  return o.sort(tr);
};
function ir(e, t, n) {
  return {
    ...e,
    scaleX: t && n ? t.width / n.width : 1,
    scaleY: t && n ? t.height / n.height : 1
  };
}
function tn(e, t) {
  return e && t ? {
    x: e.left - t.left,
    y: e.top - t.top
  } : J;
}
function sr(e) {
  return function(n) {
    for (var r = arguments.length, o = new Array(r > 1 ? r - 1 : 0), i = 1; i < r; i++)
      o[i - 1] = arguments[i];
    return o.reduce((s, a) => ({
      ...s,
      top: s.top + e * a.y,
      bottom: s.bottom + e * a.y,
      left: s.left + e * a.x,
      right: s.right + e * a.x
    }), {
      ...n
    });
  };
}
const ar = /* @__PURE__ */ sr(1);
function nn(e) {
  if (e.startsWith("matrix3d(")) {
    const t = e.slice(9, -1).split(/, /);
    return {
      x: +t[12],
      y: +t[13],
      scaleX: +t[0],
      scaleY: +t[5]
    };
  } else if (e.startsWith("matrix(")) {
    const t = e.slice(7, -1).split(/, /);
    return {
      x: +t[4],
      y: +t[5],
      scaleX: +t[0],
      scaleY: +t[3]
    };
  }
  return null;
}
function lr(e, t, n) {
  const r = nn(t);
  if (!r)
    return e;
  const {
    scaleX: o,
    scaleY: i,
    x: s,
    y: a
  } = r, l = e.left - s - (1 - o) * parseFloat(n), u = e.top - a - (1 - i) * parseFloat(n.slice(n.indexOf(" ") + 1)), f = o ? e.width / o : e.width, d = i ? e.height / i : e.height;
  return {
    width: f,
    height: d,
    top: u,
    right: l + f,
    bottom: u + d,
    left: l
  };
}
const cr = {
  ignoreTransform: !1
};
function De(e, t) {
  t === void 0 && (t = cr);
  let n = e.getBoundingClientRect();
  if (t.ignoreTransform) {
    const {
      transform: u,
      transformOrigin: f
    } = z(e).getComputedStyle(e);
    u && (n = lr(n, u, f));
  }
  const {
    top: r,
    left: o,
    width: i,
    height: s,
    bottom: a,
    right: l
  } = n;
  return {
    top: r,
    left: o,
    width: i,
    height: s,
    bottom: a,
    right: l
  };
}
function Bt(e) {
  return De(e, {
    ignoreTransform: !0
  });
}
function ur(e) {
  const t = e.innerWidth, n = e.innerHeight;
  return {
    top: 0,
    left: 0,
    right: t,
    bottom: n,
    width: t,
    height: n
  };
}
function dr(e, t) {
  return t === void 0 && (t = z(e).getComputedStyle(e)), t.position === "fixed";
}
function fr(e, t) {
  t === void 0 && (t = z(e).getComputedStyle(e));
  const n = /(auto|scroll|overlay)/;
  return ["overflow", "overflowX", "overflowY"].some((o) => {
    const i = t[o];
    return typeof i == "string" ? n.test(i) : !1;
  });
}
function at(e, t) {
  const n = [];
  function r(o) {
    if (t != null && n.length >= t || !o)
      return n;
    if (wt(o) && o.scrollingElement != null && !n.includes(o.scrollingElement))
      return n.push(o.scrollingElement), n;
    if (!Fe(o) || Jt(o) || n.includes(o))
      return n;
    const i = z(e).getComputedStyle(o);
    return o !== e && fr(o, i) && n.push(o), dr(o, i) ? n : r(o.parentNode);
  }
  return e ? r(e) : n;
}
function rn(e) {
  const [t] = at(e, 1);
  return t ?? null;
}
function gt(e) {
  return !ot || !e ? null : we(e) ? e : xt(e) ? wt(e) || e === Ce(e).scrollingElement ? window : Fe(e) ? e : null : null;
}
function on(e) {
  return we(e) ? e.scrollX : e.scrollLeft;
}
function sn(e) {
  return we(e) ? e.scrollY : e.scrollTop;
}
function bt(e) {
  return {
    x: on(e),
    y: sn(e)
  };
}
var k;
(function(e) {
  e[e.Forward = 1] = "Forward", e[e.Backward = -1] = "Backward";
})(k || (k = {}));
function an(e) {
  return !ot || !e ? !1 : e === document.scrollingElement;
}
function ln(e) {
  const t = {
    x: 0,
    y: 0
  }, n = an(e) ? {
    height: window.innerHeight,
    width: window.innerWidth
  } : {
    height: e.clientHeight,
    width: e.clientWidth
  }, r = {
    x: e.scrollWidth - n.width,
    y: e.scrollHeight - n.height
  }, o = e.scrollTop <= t.y, i = e.scrollLeft <= t.x, s = e.scrollTop >= r.y, a = e.scrollLeft >= r.x;
  return {
    isTop: o,
    isLeft: i,
    isBottom: s,
    isRight: a,
    maxScroll: r,
    minScroll: t
  };
}
const hr = {
  x: 0.2,
  y: 0.2
};
function gr(e, t, n, r, o) {
  let {
    top: i,
    left: s,
    right: a,
    bottom: l
  } = n;
  r === void 0 && (r = 10), o === void 0 && (o = hr);
  const {
    isTop: u,
    isBottom: f,
    isLeft: d,
    isRight: g
  } = ln(e), h = {
    x: 0,
    y: 0
  }, x = {
    x: 0,
    y: 0
  }, v = {
    height: t.height * o.y,
    width: t.width * o.x
  };
  return !u && i <= t.top + v.height ? (h.y = k.Backward, x.y = r * Math.abs((t.top + v.height - i) / v.height)) : !f && l >= t.bottom - v.height && (h.y = k.Forward, x.y = r * Math.abs((t.bottom - v.height - l) / v.height)), !g && a >= t.right - v.width ? (h.x = k.Forward, x.x = r * Math.abs((t.right - v.width - a) / v.width)) : !d && s <= t.left + v.width && (h.x = k.Backward, x.x = r * Math.abs((t.left + v.width - s) / v.width)), {
    direction: h,
    speed: x
  };
}
function vr(e) {
  if (e === document.scrollingElement) {
    const {
      innerWidth: i,
      innerHeight: s
    } = window;
    return {
      top: 0,
      left: 0,
      right: i,
      bottom: s,
      width: i,
      height: s
    };
  }
  const {
    top: t,
    left: n,
    right: r,
    bottom: o
  } = e.getBoundingClientRect();
  return {
    top: t,
    left: n,
    right: r,
    bottom: o,
    width: e.clientWidth,
    height: e.clientHeight
  };
}
function cn(e) {
  return e.reduce((t, n) => xe(t, bt(n)), J);
}
function pr(e) {
  return e.reduce((t, n) => t + on(n), 0);
}
function br(e) {
  return e.reduce((t, n) => t + sn(n), 0);
}
function un(e, t) {
  if (t === void 0 && (t = De), !e)
    return;
  const {
    top: n,
    left: r,
    bottom: o,
    right: i
  } = t(e);
  rn(e) && (o <= 0 || i <= 0 || n >= window.innerHeight || r >= window.innerWidth) && e.scrollIntoView({
    block: "center",
    inline: "center"
  });
}
const mr = [["x", ["left", "right"], pr], ["y", ["top", "bottom"], br]];
class Ct {
  constructor(t, n) {
    this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
    const r = at(n), o = cn(r);
    this.rect = {
      ...t
    }, this.width = t.width, this.height = t.height;
    for (const [i, s, a] of mr)
      for (const l of s)
        Object.defineProperty(this, l, {
          get: () => {
            const u = a(r), f = o[i] - u;
            return this.rect[l] + f;
          },
          enumerable: !0
        });
    Object.defineProperty(this, "rect", {
      enumerable: !1
    });
  }
}
class Le {
  constructor(t) {
    this.target = void 0, this.listeners = [], this.removeAll = () => {
      this.listeners.forEach((n) => {
        var r;
        return (r = this.target) == null ? void 0 : r.removeEventListener(...n);
      });
    }, this.target = t;
  }
  add(t, n, r) {
    var o;
    (o = this.target) == null || o.addEventListener(t, n, r), this.listeners.push([t, n, r]);
  }
}
function yr(e) {
  const {
    EventTarget: t
  } = z(e);
  return e instanceof t ? e : Ce(e);
}
function vt(e, t) {
  const n = Math.abs(e.x), r = Math.abs(e.y);
  return typeof t == "number" ? Math.sqrt(n ** 2 + r ** 2) > t : "x" in t && "y" in t ? n > t.x && r > t.y : "x" in t ? n > t.x : "y" in t ? r > t.y : !1;
}
var W;
(function(e) {
  e.Click = "click", e.DragStart = "dragstart", e.Keydown = "keydown", e.ContextMenu = "contextmenu", e.Resize = "resize", e.SelectionChange = "selectionchange", e.VisibilityChange = "visibilitychange";
})(W || (W = {}));
function Ft(e) {
  e.preventDefault();
}
function xr(e) {
  e.stopPropagation();
}
var D;
(function(e) {
  e.Space = "Space", e.Down = "ArrowDown", e.Right = "ArrowRight", e.Left = "ArrowLeft", e.Up = "ArrowUp", e.Esc = "Escape", e.Enter = "Enter", e.Tab = "Tab";
})(D || (D = {}));
const dn = {
  start: [D.Space, D.Enter],
  cancel: [D.Esc],
  end: [D.Space, D.Enter, D.Tab]
}, wr = (e, t) => {
  let {
    currentCoordinates: n
  } = t;
  switch (e.code) {
    case D.Right:
      return {
        ...n,
        x: n.x + 25
      };
    case D.Left:
      return {
        ...n,
        x: n.x - 25
      };
    case D.Down:
      return {
        ...n,
        y: n.y + 25
      };
    case D.Up:
      return {
        ...n,
        y: n.y - 25
      };
  }
};
class fn {
  constructor(t) {
    this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = t;
    const {
      event: {
        target: n
      }
    } = t;
    this.props = t, this.listeners = new Le(Ce(n)), this.windowListeners = new Le(z(n)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
  }
  attach() {
    this.handleStart(), this.windowListeners.add(W.Resize, this.handleCancel), this.windowListeners.add(W.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(W.Keydown, this.handleKeyDown));
  }
  handleStart() {
    const {
      activeNode: t,
      onStart: n
    } = this.props, r = t.node.current;
    r && un(r), n(J);
  }
  handleKeyDown(t) {
    if (st(t)) {
      const {
        active: n,
        context: r,
        options: o
      } = this.props, {
        keyboardCodes: i = dn,
        coordinateGetter: s = wr,
        scrollBehavior: a = "smooth"
      } = o, {
        code: l
      } = t;
      if (i.end.includes(l)) {
        this.handleEnd(t);
        return;
      }
      if (i.cancel.includes(l)) {
        this.handleCancel(t);
        return;
      }
      const {
        collisionRect: u
      } = r.current, f = u ? {
        x: u.left,
        y: u.top
      } : J;
      this.referenceCoordinates || (this.referenceCoordinates = f);
      const d = s(t, {
        active: n,
        context: r.current,
        currentCoordinates: f
      });
      if (d) {
        const g = ze(d, f), h = {
          x: 0,
          y: 0
        }, {
          scrollableAncestors: x
        } = r.current;
        for (const v of x) {
          const p = t.code, {
            isTop: m,
            isRight: b,
            isLeft: y,
            isBottom: S,
            maxScroll: R,
            minScroll: E
          } = ln(v), w = vr(v), C = {
            x: Math.min(p === D.Right ? w.right - w.width / 2 : w.right, Math.max(p === D.Right ? w.left : w.left + w.width / 2, d.x)),
            y: Math.min(p === D.Down ? w.bottom - w.height / 2 : w.bottom, Math.max(p === D.Down ? w.top : w.top + w.height / 2, d.y))
          }, M = p === D.Right && !b || p === D.Left && !y, I = p === D.Down && !S || p === D.Up && !m;
          if (M && C.x !== d.x) {
            const A = v.scrollLeft + g.x, H = p === D.Right && A <= R.x || p === D.Left && A >= E.x;
            if (H && !g.y) {
              v.scrollTo({
                left: A,
                behavior: a
              });
              return;
            }
            H ? h.x = v.scrollLeft - A : h.x = p === D.Right ? v.scrollLeft - R.x : v.scrollLeft - E.x, h.x && v.scrollBy({
              left: -h.x,
              behavior: a
            });
            break;
          } else if (I && C.y !== d.y) {
            const A = v.scrollTop + g.y, H = p === D.Down && A <= R.y || p === D.Up && A >= E.y;
            if (H && !g.x) {
              v.scrollTo({
                top: A,
                behavior: a
              });
              return;
            }
            H ? h.y = v.scrollTop - A : h.y = p === D.Down ? v.scrollTop - R.y : v.scrollTop - E.y, h.y && v.scrollBy({
              top: -h.y,
              behavior: a
            });
            break;
          }
        }
        this.handleMove(t, xe(ze(d, this.referenceCoordinates), h));
      }
    }
  }
  handleMove(t, n) {
    const {
      onMove: r
    } = this.props;
    t.preventDefault(), r(n);
  }
  handleEnd(t) {
    const {
      onEnd: n
    } = this.props;
    t.preventDefault(), this.detach(), n();
  }
  handleCancel(t) {
    const {
      onCancel: n
    } = this.props;
    t.preventDefault(), this.detach(), n();
  }
  detach() {
    this.listeners.removeAll(), this.windowListeners.removeAll();
  }
}
fn.activators = [{
  eventName: "onKeyDown",
  handler: (e, t, n) => {
    let {
      keyboardCodes: r = dn,
      onActivation: o
    } = t, {
      active: i
    } = n;
    const {
      code: s
    } = e.nativeEvent;
    if (r.start.includes(s)) {
      const a = i.activatorNode.current;
      return a && e.target !== a ? !1 : (e.preventDefault(), o == null || o({
        event: e.nativeEvent
      }), !0);
    }
    return !1;
  }
}];
function $t(e) {
  return !!(e && "distance" in e);
}
function Xt(e) {
  return !!(e && "delay" in e);
}
class Dt {
  constructor(t, n, r) {
    var o;
    r === void 0 && (r = yr(t.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = t, this.events = n;
    const {
      event: i
    } = t, {
      target: s
    } = i;
    this.props = t, this.events = n, this.document = Ce(s), this.documentListeners = new Le(this.document), this.listeners = new Le(r), this.windowListeners = new Le(z(s)), this.initialCoordinates = (o = et(i)) != null ? o : J, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
  }
  attach() {
    const {
      events: t,
      props: {
        options: {
          activationConstraint: n,
          bypassActivationConstraint: r
        }
      }
    } = this;
    if (this.listeners.add(t.move.name, this.handleMove, {
      passive: !1
    }), this.listeners.add(t.end.name, this.handleEnd), t.cancel && this.listeners.add(t.cancel.name, this.handleCancel), this.windowListeners.add(W.Resize, this.handleCancel), this.windowListeners.add(W.DragStart, Ft), this.windowListeners.add(W.VisibilityChange, this.handleCancel), this.windowListeners.add(W.ContextMenu, Ft), this.documentListeners.add(W.Keydown, this.handleKeydown), n) {
      if (r != null && r({
        event: this.props.event,
        activeNode: this.props.activeNode,
        options: this.props.options
      }))
        return this.handleStart();
      if (Xt(n)) {
        this.timeoutId = setTimeout(this.handleStart, n.delay), this.handlePending(n);
        return;
      }
      if ($t(n)) {
        this.handlePending(n);
        return;
      }
    }
    this.handleStart();
  }
  detach() {
    this.listeners.removeAll(), this.windowListeners.removeAll(), setTimeout(this.documentListeners.removeAll, 50), this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null);
  }
  handlePending(t, n) {
    const {
      active: r,
      onPending: o
    } = this.props;
    o(r, t, this.initialCoordinates, n);
  }
  handleStart() {
    const {
      initialCoordinates: t
    } = this, {
      onStart: n
    } = this.props;
    t && (this.activated = !0, this.documentListeners.add(W.Click, xr, {
      capture: !0
    }), this.removeTextSelection(), this.documentListeners.add(W.SelectionChange, this.removeTextSelection), n(t));
  }
  handleMove(t) {
    var n;
    const {
      activated: r,
      initialCoordinates: o,
      props: i
    } = this, {
      onMove: s,
      options: {
        activationConstraint: a
      }
    } = i;
    if (!o)
      return;
    const l = (n = et(t)) != null ? n : J, u = ze(o, l);
    if (!r && a) {
      if ($t(a)) {
        if (a.tolerance != null && vt(u, a.tolerance))
          return this.handleCancel();
        if (vt(u, a.distance))
          return this.handleStart();
      }
      if (Xt(a) && vt(u, a.tolerance))
        return this.handleCancel();
      this.handlePending(a, u);
      return;
    }
    t.cancelable && t.preventDefault(), s(l);
  }
  handleEnd() {
    const {
      onAbort: t,
      onEnd: n
    } = this.props;
    this.detach(), this.activated || t(this.props.active), n();
  }
  handleCancel() {
    const {
      onAbort: t,
      onCancel: n
    } = this.props;
    this.detach(), this.activated || t(this.props.active), n();
  }
  handleKeydown(t) {
    t.code === D.Esc && this.handleCancel();
  }
  removeTextSelection() {
    var t;
    (t = this.document.getSelection()) == null || t.removeAllRanges();
  }
}
const Cr = {
  cancel: {
    name: "pointercancel"
  },
  move: {
    name: "pointermove"
  },
  end: {
    name: "pointerup"
  }
};
class hn extends Dt {
  constructor(t) {
    const {
      event: n
    } = t, r = Ce(n.target);
    super(t, Cr, r);
  }
}
hn.activators = [{
  eventName: "onPointerDown",
  handler: (e, t) => {
    let {
      nativeEvent: n
    } = e, {
      onActivation: r
    } = t;
    return !n.isPrimary || n.button !== 0 ? !1 : (r == null || r({
      event: n
    }), !0);
  }
}];
const Dr = {
  move: {
    name: "mousemove"
  },
  end: {
    name: "mouseup"
  }
};
var mt;
(function(e) {
  e[e.RightClick = 2] = "RightClick";
})(mt || (mt = {}));
class Sr extends Dt {
  constructor(t) {
    super(t, Dr, Ce(t.event.target));
  }
}
Sr.activators = [{
  eventName: "onMouseDown",
  handler: (e, t) => {
    let {
      nativeEvent: n
    } = e, {
      onActivation: r
    } = t;
    return n.button === mt.RightClick ? !1 : (r == null || r({
      event: n
    }), !0);
  }
}];
const pt = {
  cancel: {
    name: "touchcancel"
  },
  move: {
    name: "touchmove"
  },
  end: {
    name: "touchend"
  }
};
class Rr extends Dt {
  constructor(t) {
    super(t, pt);
  }
  static setup() {
    return window.addEventListener(pt.move.name, t, {
      capture: !1,
      passive: !1
    }), function() {
      window.removeEventListener(pt.move.name, t);
    };
    function t() {
    }
  }
}
Rr.activators = [{
  eventName: "onTouchStart",
  handler: (e, t) => {
    let {
      nativeEvent: n
    } = e, {
      onActivation: r
    } = t;
    const {
      touches: o
    } = n;
    return o.length > 1 ? !1 : (r == null || r({
      event: n
    }), !0);
  }
}];
var ke;
(function(e) {
  e[e.Pointer = 0] = "Pointer", e[e.DraggableRect = 1] = "DraggableRect";
})(ke || (ke = {}));
var nt;
(function(e) {
  e[e.TreeOrder = 0] = "TreeOrder", e[e.ReversedTreeOrder = 1] = "ReversedTreeOrder";
})(nt || (nt = {}));
function Er(e) {
  let {
    acceleration: t,
    activator: n = ke.Pointer,
    canScroll: r,
    draggingRect: o,
    enabled: i,
    interval: s = 5,
    order: a = nt.TreeOrder,
    pointerCoordinates: l,
    scrollableAncestors: u,
    scrollableAncestorRects: f,
    delta: d,
    threshold: g
  } = e;
  const h = Ar({
    delta: d,
    disabled: !i
  }), [x, v] = Xn(), p = c.useRef({
    x: 0,
    y: 0
  }), m = c.useRef({
    x: 0,
    y: 0
  }), b = c.useMemo(() => {
    switch (n) {
      case ke.Pointer:
        return l ? {
          top: l.y,
          bottom: l.y,
          left: l.x,
          right: l.x
        } : null;
      case ke.DraggableRect:
        return o;
    }
  }, [n, o, l]), y = c.useRef(null), S = c.useCallback(() => {
    const E = y.current;
    if (!E)
      return;
    const w = p.current.x * m.current.x, C = p.current.y * m.current.y;
    E.scrollBy(w, C);
  }, []), R = c.useMemo(() => a === nt.TreeOrder ? [...u].reverse() : u, [a, u]);
  c.useEffect(
    () => {
      if (!i || !u.length || !b) {
        v();
        return;
      }
      for (const E of R) {
        if ((r == null ? void 0 : r(E)) === !1)
          continue;
        const w = u.indexOf(E), C = f[w];
        if (!C)
          continue;
        const {
          direction: M,
          speed: I
        } = gr(E, C, b, t, g);
        for (const A of ["x", "y"])
          h[A][M[A]] || (I[A] = 0, M[A] = 0);
        if (I.x > 0 || I.y > 0) {
          v(), y.current = E, x(S, s), p.current = I, m.current = M;
          return;
        }
      }
      p.current = {
        x: 0,
        y: 0
      }, m.current = {
        x: 0,
        y: 0
      }, v();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      t,
      S,
      r,
      v,
      i,
      s,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(b),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(h),
      x,
      u,
      R,
      f,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(g)
    ]
  );
}
const Nr = {
  x: {
    [k.Backward]: !1,
    [k.Forward]: !1
  },
  y: {
    [k.Backward]: !1,
    [k.Forward]: !1
  }
};
function Ar(e) {
  let {
    delta: t,
    disabled: n
  } = e;
  const r = Ze(t);
  return $e((o) => {
    if (n || !r || !o)
      return Nr;
    const i = {
      x: Math.sign(t.x - r.x),
      y: Math.sign(t.y - r.y)
    };
    return {
      x: {
        [k.Backward]: o.x[k.Backward] || i.x === -1,
        [k.Forward]: o.x[k.Forward] || i.x === 1
      },
      y: {
        [k.Backward]: o.y[k.Backward] || i.y === -1,
        [k.Forward]: o.y[k.Forward] || i.y === 1
      }
    };
  }, [n, t, r]);
}
function Or(e, t) {
  const n = t != null ? e.get(t) : void 0, r = n ? n.node.current : null;
  return $e((o) => {
    var i;
    return t == null ? null : (i = r ?? o) != null ? i : null;
  }, [r, t]);
}
function Mr(e, t) {
  return c.useMemo(() => e.reduce((n, r) => {
    const {
      sensor: o
    } = r, i = o.activators.map((s) => ({
      eventName: s.eventName,
      handler: t(s.handler, r)
    }));
    return [...n, ...i];
  }, []), [e, t]);
}
var Be;
(function(e) {
  e[e.Always = 0] = "Always", e[e.BeforeDragging = 1] = "BeforeDragging", e[e.WhileDragging = 2] = "WhileDragging";
})(Be || (Be = {}));
var yt;
(function(e) {
  e.Optimized = "optimized";
})(yt || (yt = {}));
const Yt = /* @__PURE__ */ new Map();
function Tr(e, t) {
  let {
    dragging: n,
    dependencies: r,
    config: o
  } = t;
  const [i, s] = c.useState(null), {
    frequency: a,
    measure: l,
    strategy: u
  } = o, f = c.useRef(e), d = p(), g = je(d), h = c.useCallback(function(m) {
    m === void 0 && (m = []), !g.current && s((b) => b === null ? m : b.concat(m.filter((y) => !b.includes(y))));
  }, [g]), x = c.useRef(null), v = $e((m) => {
    if (d && !n)
      return Yt;
    if (!m || m === Yt || f.current !== e || i != null) {
      const b = /* @__PURE__ */ new Map();
      for (let y of e) {
        if (!y)
          continue;
        if (i && i.length > 0 && !i.includes(y.id) && y.rect.current) {
          b.set(y.id, y.rect.current);
          continue;
        }
        const S = y.node.current, R = S ? new Ct(l(S), S) : null;
        y.rect.current = R, R && b.set(y.id, R);
      }
      return b;
    }
    return m;
  }, [e, i, n, d, l]);
  return c.useEffect(() => {
    f.current = e;
  }, [e]), c.useEffect(
    () => {
      d || h();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, d]
  ), c.useEffect(
    () => {
      i && i.length > 0 && s(null);
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(i)]
  ), c.useEffect(
    () => {
      d || typeof a != "number" || x.current !== null || (x.current = setTimeout(() => {
        h(), x.current = null;
      }, a));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [a, d, h, ...r]
  ), {
    droppableRects: v,
    measureDroppableContainers: h,
    measuringScheduled: i != null
  };
  function p() {
    switch (u) {
      case Be.Always:
        return !1;
      case Be.BeforeDragging:
        return n;
      default:
        return !n;
    }
  }
}
function St(e, t) {
  return $e((n) => e ? n || (typeof t == "function" ? t(e) : e) : null, [t, e]);
}
function Ir(e, t) {
  return St(e, t);
}
function Lr(e) {
  let {
    callback: t,
    disabled: n
  } = e;
  const r = it(t), o = c.useMemo(() => {
    if (n || typeof window > "u" || typeof window.MutationObserver > "u")
      return;
    const {
      MutationObserver: i
    } = window;
    return new i(r);
  }, [r, n]);
  return c.useEffect(() => () => o == null ? void 0 : o.disconnect(), [o]), o;
}
function lt(e) {
  let {
    callback: t,
    disabled: n
  } = e;
  const r = it(t), o = c.useMemo(
    () => {
      if (n || typeof window > "u" || typeof window.ResizeObserver > "u")
        return;
      const {
        ResizeObserver: i
      } = window;
      return new i(r);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n]
  );
  return c.useEffect(() => () => o == null ? void 0 : o.disconnect(), [o]), o;
}
function kr(e) {
  return new Ct(De(e), e);
}
function Kt(e, t, n) {
  t === void 0 && (t = kr);
  const [r, o] = c.useState(null);
  function i() {
    o((l) => {
      if (!e)
        return null;
      if (e.isConnected === !1) {
        var u;
        return (u = l ?? n) != null ? u : null;
      }
      const f = t(e);
      return JSON.stringify(l) === JSON.stringify(f) ? l : f;
    });
  }
  const s = Lr({
    callback(l) {
      if (e)
        for (const u of l) {
          const {
            type: f,
            target: d
          } = u;
          if (f === "childList" && d instanceof HTMLElement && d.contains(e)) {
            i();
            break;
          }
        }
    }
  }), a = lt({
    callback: i
  });
  return q(() => {
    i(), e ? (a == null || a.observe(e), s == null || s.observe(document.body, {
      childList: !0,
      subtree: !0
    })) : (a == null || a.disconnect(), s == null || s.disconnect());
  }, [e]), r;
}
function Pr(e) {
  const t = St(e);
  return tn(e, t);
}
const Ut = [];
function jr(e) {
  const t = c.useRef(e), n = $e((r) => e ? r && r !== Ut && e && t.current && e.parentNode === t.current.parentNode ? r : at(e) : Ut, [e]);
  return c.useEffect(() => {
    t.current = e;
  }, [e]), n;
}
function zr(e) {
  const [t, n] = c.useState(null), r = c.useRef(e), o = c.useCallback((i) => {
    const s = gt(i.target);
    s && n((a) => a ? (a.set(s, bt(s)), new Map(a)) : null);
  }, []);
  return c.useEffect(() => {
    const i = r.current;
    if (e !== i) {
      s(i);
      const a = e.map((l) => {
        const u = gt(l);
        return u ? (u.addEventListener("scroll", o, {
          passive: !0
        }), [u, bt(u)]) : null;
      }).filter((l) => l != null);
      n(a.length ? new Map(a) : null), r.current = e;
    }
    return () => {
      s(e), s(i);
    };
    function s(a) {
      a.forEach((l) => {
        const u = gt(l);
        u == null || u.removeEventListener("scroll", o);
      });
    }
  }, [o, e]), c.useMemo(() => e.length ? t ? Array.from(t.values()).reduce((i, s) => xe(i, s), J) : cn(e) : J, [e, t]);
}
function Wt(e, t) {
  t === void 0 && (t = []);
  const n = c.useRef(null);
  return c.useEffect(
    () => {
      n.current = null;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), c.useEffect(() => {
    const r = e !== J;
    r && !n.current && (n.current = e), !r && n.current && (n.current = null);
  }, [e]), n.current ? ze(e, n.current) : J;
}
function Br(e) {
  c.useEffect(
    () => {
      if (!ot)
        return;
      const t = e.map((n) => {
        let {
          sensor: r
        } = n;
        return r.setup == null ? void 0 : r.setup();
      });
      return () => {
        for (const n of t)
          n == null || n();
      };
    },
    // TO-DO: Sensors length could theoretically change which would not be a valid dependency
    // eslint-disable-next-line react-hooks/exhaustive-deps
    e.map((t) => {
      let {
        sensor: n
      } = t;
      return n;
    })
  );
}
function Fr(e, t) {
  return c.useMemo(() => e.reduce((n, r) => {
    let {
      eventName: o,
      handler: i
    } = r;
    return n[o] = (s) => {
      i(s, t);
    }, n;
  }, {}), [e, t]);
}
function gn(e) {
  return c.useMemo(() => e ? ur(e) : null, [e]);
}
const Ht = [];
function $r(e, t) {
  t === void 0 && (t = De);
  const [n] = e, r = gn(n ? z(n) : null), [o, i] = c.useState(Ht);
  function s() {
    i(() => e.length ? e.map((l) => an(l) ? r : new Ct(t(l), l)) : Ht);
  }
  const a = lt({
    callback: s
  });
  return q(() => {
    a == null || a.disconnect(), s(), e.forEach((l) => a == null ? void 0 : a.observe(l));
  }, [e]), o;
}
function vn(e) {
  if (!e)
    return null;
  if (e.children.length > 1)
    return e;
  const t = e.children[0];
  return Fe(t) ? t : e;
}
function Xr(e) {
  let {
    measure: t
  } = e;
  const [n, r] = c.useState(null), o = c.useCallback((u) => {
    for (const {
      target: f
    } of u)
      if (Fe(f)) {
        r((d) => {
          const g = t(f);
          return d ? {
            ...d,
            width: g.width,
            height: g.height
          } : g;
        });
        break;
      }
  }, [t]), i = lt({
    callback: o
  }), s = c.useCallback((u) => {
    const f = vn(u);
    i == null || i.disconnect(), f && (i == null || i.observe(f)), r(f ? t(f) : null);
  }, [t, i]), [a, l] = Qe(s);
  return c.useMemo(() => ({
    nodeRef: a,
    rect: n,
    setRef: l
  }), [n, a, l]);
}
const Yr = [{
  sensor: hn,
  options: {}
}, {
  sensor: fn,
  options: {}
}], Kr = {
  current: {}
}, _e = {
  draggable: {
    measure: Bt
  },
  droppable: {
    measure: Bt,
    strategy: Be.WhileDragging,
    frequency: yt.Optimized
  },
  dragOverlay: {
    measure: De
  }
};
class Pe extends Map {
  get(t) {
    var n;
    return t != null && (n = super.get(t)) != null ? n : void 0;
  }
  toArray() {
    return Array.from(this.values());
  }
  getEnabled() {
    return this.toArray().filter((t) => {
      let {
        disabled: n
      } = t;
      return !n;
    });
  }
  getNodeFor(t) {
    var n, r;
    return (n = (r = this.get(t)) == null ? void 0 : r.node.current) != null ? n : void 0;
  }
}
const Ur = {
  activatorEvent: null,
  active: null,
  activeNode: null,
  activeNodeRect: null,
  collisions: null,
  containerNodeRect: null,
  draggableNodes: /* @__PURE__ */ new Map(),
  droppableRects: /* @__PURE__ */ new Map(),
  droppableContainers: /* @__PURE__ */ new Pe(),
  over: null,
  dragOverlay: {
    nodeRef: {
      current: null
    },
    rect: null,
    setRef: tt
  },
  scrollableAncestors: [],
  scrollableAncestorRects: [],
  measuringConfiguration: _e,
  measureDroppableContainers: tt,
  windowRect: null,
  measuringScheduled: !1
}, pn = {
  activatorEvent: null,
  activators: [],
  active: null,
  activeNodeRect: null,
  ariaDescribedById: {
    draggable: ""
  },
  dispatch: tt,
  draggableNodes: /* @__PURE__ */ new Map(),
  over: null,
  measureDroppableContainers: tt
}, Ye = /* @__PURE__ */ c.createContext(pn), bn = /* @__PURE__ */ c.createContext(Ur);
function Wr() {
  return {
    draggable: {
      active: null,
      initialCoordinates: {
        x: 0,
        y: 0
      },
      nodes: /* @__PURE__ */ new Map(),
      translate: {
        x: 0,
        y: 0
      }
    },
    droppable: {
      containers: new Pe()
    }
  };
}
function Hr(e, t) {
  switch (t.type) {
    case L.DragStart:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          initialCoordinates: t.initialCoordinates,
          active: t.active
        }
      };
    case L.DragMove:
      return e.draggable.active == null ? e : {
        ...e,
        draggable: {
          ...e.draggable,
          translate: {
            x: t.coordinates.x - e.draggable.initialCoordinates.x,
            y: t.coordinates.y - e.draggable.initialCoordinates.y
          }
        }
      };
    case L.DragEnd:
    case L.DragCancel:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          active: null,
          initialCoordinates: {
            x: 0,
            y: 0
          },
          translate: {
            x: 0,
            y: 0
          }
        }
      };
    case L.RegisterDroppable: {
      const {
        element: n
      } = t, {
        id: r
      } = n, o = new Pe(e.droppable.containers);
      return o.set(r, n), {
        ...e,
        droppable: {
          ...e.droppable,
          containers: o
        }
      };
    }
    case L.SetDroppableDisabled: {
      const {
        id: n,
        key: r,
        disabled: o
      } = t, i = e.droppable.containers.get(n);
      if (!i || r !== i.key)
        return e;
      const s = new Pe(e.droppable.containers);
      return s.set(n, {
        ...i,
        disabled: o
      }), {
        ...e,
        droppable: {
          ...e.droppable,
          containers: s
        }
      };
    }
    case L.UnregisterDroppable: {
      const {
        id: n,
        key: r
      } = t, o = e.droppable.containers.get(n);
      if (!o || r !== o.key)
        return e;
      const i = new Pe(e.droppable.containers);
      return i.delete(n), {
        ...e,
        droppable: {
          ...e.droppable,
          containers: i
        }
      };
    }
    default:
      return e;
  }
}
function Vr(e) {
  let {
    disabled: t
  } = e;
  const {
    active: n,
    activatorEvent: r,
    draggableNodes: o
  } = c.useContext(Ye), i = Ze(r), s = Ze(n == null ? void 0 : n.id);
  return c.useEffect(() => {
    if (!t && !r && i && s != null) {
      if (!st(i) || document.activeElement === i.target)
        return;
      const a = o.get(s);
      if (!a)
        return;
      const {
        activatorNode: l,
        node: u
      } = a;
      if (!l.current && !u.current)
        return;
      requestAnimationFrame(() => {
        for (const f of [l.current, u.current]) {
          if (!f)
            continue;
          const d = Un(f);
          if (d) {
            d.focus();
            break;
          }
        }
      });
    }
  }, [r, t, o, s, i]), null;
}
function mn(e, t) {
  let {
    transform: n,
    ...r
  } = t;
  return e != null && e.length ? e.reduce((o, i) => i({
    transform: o,
    ...r
  }), n) : n;
}
function qr(e) {
  return c.useMemo(
    () => ({
      draggable: {
        ..._e.draggable,
        ...e == null ? void 0 : e.draggable
      },
      droppable: {
        ..._e.droppable,
        ...e == null ? void 0 : e.droppable
      },
      dragOverlay: {
        ..._e.dragOverlay,
        ...e == null ? void 0 : e.dragOverlay
      }
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e == null ? void 0 : e.draggable, e == null ? void 0 : e.droppable, e == null ? void 0 : e.dragOverlay]
  );
}
function Jr(e) {
  let {
    activeNode: t,
    measure: n,
    initialRect: r,
    config: o = !0
  } = e;
  const i = c.useRef(!1), {
    x: s,
    y: a
  } = typeof o == "boolean" ? {
    x: o,
    y: o
  } : o;
  q(() => {
    if (!s && !a || !t) {
      i.current = !1;
      return;
    }
    if (i.current || !r)
      return;
    const u = t == null ? void 0 : t.node.current;
    if (!u || u.isConnected === !1)
      return;
    const f = n(u), d = tn(f, r);
    if (s || (d.x = 0), a || (d.y = 0), i.current = !0, Math.abs(d.x) > 0 || Math.abs(d.y) > 0) {
      const g = rn(u);
      g && g.scrollBy({
        top: d.y,
        left: d.x
      });
    }
  }, [t, s, a, r, n]);
}
const ct = /* @__PURE__ */ c.createContext({
  ...J,
  scaleX: 1,
  scaleY: 1
});
var de;
(function(e) {
  e[e.Uninitialized = 0] = "Uninitialized", e[e.Initializing = 1] = "Initializing", e[e.Initialized = 2] = "Initialized";
})(de || (de = {}));
const ko = /* @__PURE__ */ c.memo(function(t) {
  var n, r, o, i;
  let {
    id: s,
    accessibility: a,
    autoScroll: l = !0,
    children: u,
    sensors: f = Yr,
    collisionDetection: d = or,
    measuring: g,
    modifiers: h,
    ...x
  } = t;
  const v = c.useReducer(Hr, void 0, Wr), [p, m] = v, [b, y] = Gn(), [S, R] = c.useState(de.Uninitialized), E = S === de.Initialized, {
    draggable: {
      active: w,
      nodes: C,
      translate: M
    },
    droppable: {
      containers: I
    }
  } = p, A = w != null ? C.get(w) : null, H = c.useRef({
    initial: null,
    translated: null
  }), V = c.useMemo(() => {
    var j;
    return w != null ? {
      id: w,
      // It's possible for the active node to unmount while dragging
      data: (j = A == null ? void 0 : A.data) != null ? j : Kr,
      rect: H
    } : null;
  }, [w, A]), G = c.useRef(null), [Se, Ke] = c.useState(null), [F, Ue] = c.useState(null), ee = je(x, Object.values(x)), Re = Xe("DndDescribedBy", s), We = c.useMemo(() => I.getEnabled(), [I]), B = qr(g), {
    droppableRects: te,
    measureDroppableContainers: fe,
    measuringScheduled: Ee
  } = Tr(We, {
    dragging: E,
    dependencies: [M.x, M.y],
    config: B.droppable
  }), K = Or(C, w), He = c.useMemo(() => F ? et(F) : null, [F]), ie = Ln(), ne = Ir(K, B.draggable.measure);
  Jr({
    activeNode: w != null ? C.get(w) : null,
    config: ie.layoutShiftCompensation,
    initialRect: ne,
    measure: B.draggable.measure
  });
  const N = Kt(K, B.draggable.measure, ne), Ne = Kt(K ? K.parentElement : null), _ = c.useRef({
    activatorEvent: null,
    active: null,
    activeNode: K,
    collisionRect: null,
    collisions: null,
    droppableRects: te,
    draggableNodes: C,
    draggingNode: null,
    draggingNodeRect: null,
    droppableContainers: I,
    over: null,
    scrollableAncestors: [],
    scrollAdjustedTranslate: null
  }), ge = I.getNodeFor((n = _.current.over) == null ? void 0 : n.id), re = Xr({
    measure: B.dragOverlay.measure
  }), ve = (r = re.nodeRef.current) != null ? r : K, pe = E ? (o = re.rect) != null ? o : N : null, Rt = !!(re.nodeRef.current && re.rect), Et = Pr(Rt ? null : N), ut = gn(ve ? z(ve) : null), se = jr(E ? ge ?? K : null), Ve = $r(se), qe = mn(h, {
    transform: {
      x: M.x - Et.x,
      y: M.y - Et.y,
      scaleX: 1,
      scaleY: 1
    },
    activatorEvent: F,
    active: V,
    activeNodeRect: N,
    containerNodeRect: Ne,
    draggingNodeRect: pe,
    over: _.current.over,
    overlayNodeRect: re.rect,
    scrollableAncestors: se,
    scrollableAncestorRects: Ve,
    windowRect: ut
  }), Nt = He ? xe(He, M) : null, At = zr(se), En = Wt(At), Nn = Wt(At, [N]), be = xe(qe, En), me = pe ? ar(pe, qe) : null, Ae = V && me ? d({
    active: V,
    collisionRect: me,
    droppableRects: te,
    droppableContainers: We,
    pointerCoordinates: Nt
  }) : null, Ot = en(Ae, "id"), [ae, Mt] = c.useState(null), An = Rt ? qe : xe(qe, Nn), On = ir(An, (i = ae == null ? void 0 : ae.rect) != null ? i : null, N), dt = c.useRef(null), Tt = c.useCallback(
    (j, $) => {
      let {
        sensor: X,
        options: le
      } = $;
      if (G.current == null)
        return;
      const U = C.get(G.current);
      if (!U)
        return;
      const Y = j.nativeEvent, Q = new X({
        active: G.current,
        activeNode: U,
        event: Y,
        options: le,
        // Sensors need to be instantiated with refs for arguments that change over time
        // otherwise they are frozen in time with the stale arguments
        context: _,
        onAbort(P) {
          if (!C.get(P))
            return;
          const {
            onDragAbort: Z
          } = ee.current, oe = {
            id: P
          };
          Z == null || Z(oe), b({
            type: "onDragAbort",
            event: oe
          });
        },
        onPending(P, ce, Z, oe) {
          if (!C.get(P))
            return;
          const {
            onDragPending: Me
          } = ee.current, ue = {
            id: P,
            constraint: ce,
            initialCoordinates: Z,
            offset: oe
          };
          Me == null || Me(ue), b({
            type: "onDragPending",
            event: ue
          });
        },
        onStart(P) {
          const ce = G.current;
          if (ce == null)
            return;
          const Z = C.get(ce);
          if (!Z)
            return;
          const {
            onDragStart: oe
          } = ee.current, Oe = {
            activatorEvent: Y,
            active: {
              id: ce,
              data: Z.data,
              rect: H
            }
          };
          Ie.unstable_batchedUpdates(() => {
            oe == null || oe(Oe), R(de.Initializing), m({
              type: L.DragStart,
              initialCoordinates: P,
              active: ce
            }), b({
              type: "onDragStart",
              event: Oe
            }), Ke(dt.current), Ue(Y);
          });
        },
        onMove(P) {
          m({
            type: L.DragMove,
            coordinates: P
          });
        },
        onEnd: ye(L.DragEnd),
        onCancel: ye(L.DragCancel)
      });
      dt.current = Q;
      function ye(P) {
        return async function() {
          const {
            active: Z,
            collisions: oe,
            over: Oe,
            scrollAdjustedTranslate: Me
          } = _.current;
          let ue = null;
          if (Z && Me) {
            const {
              cancelDrop: Te
            } = ee.current;
            ue = {
              activatorEvent: Y,
              active: Z,
              collisions: oe,
              delta: Me,
              over: Oe
            }, P === L.DragEnd && typeof Te == "function" && await Promise.resolve(Te(ue)) && (P = L.DragCancel);
          }
          G.current = null, Ie.unstable_batchedUpdates(() => {
            m({
              type: P
            }), R(de.Uninitialized), Mt(null), Ke(null), Ue(null), dt.current = null;
            const Te = P === L.DragEnd ? "onDragEnd" : "onDragCancel";
            if (ue) {
              const ft = ee.current[Te];
              ft == null || ft(ue), b({
                type: Te,
                event: ue
              });
            }
          });
        };
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [C]
  ), Mn = c.useCallback((j, $) => (X, le) => {
    const U = X.nativeEvent, Y = C.get(le);
    if (
      // Another sensor is already instantiating
      G.current !== null || // No active draggable
      !Y || // Event has already been captured
      U.dndKit || U.defaultPrevented
    )
      return;
    const Q = {
      active: Y
    };
    j(X, $.options, Q) === !0 && (U.dndKit = {
      capturedBy: $.sensor
    }, G.current = le, Tt(X, $));
  }, [C, Tt]), It = Mr(f, Mn);
  Br(f), q(() => {
    N && S === de.Initializing && R(de.Initialized);
  }, [N, S]), c.useEffect(
    () => {
      const {
        onDragMove: j
      } = ee.current, {
        active: $,
        activatorEvent: X,
        collisions: le,
        over: U
      } = _.current;
      if (!$ || !X)
        return;
      const Y = {
        active: $,
        activatorEvent: X,
        collisions: le,
        delta: {
          x: be.x,
          y: be.y
        },
        over: U
      };
      Ie.unstable_batchedUpdates(() => {
        j == null || j(Y), b({
          type: "onDragMove",
          event: Y
        });
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [be.x, be.y]
  ), c.useEffect(
    () => {
      const {
        active: j,
        activatorEvent: $,
        collisions: X,
        droppableContainers: le,
        scrollAdjustedTranslate: U
      } = _.current;
      if (!j || G.current == null || !$ || !U)
        return;
      const {
        onDragOver: Y
      } = ee.current, Q = le.get(Ot), ye = Q && Q.rect.current ? {
        id: Q.id,
        rect: Q.rect.current,
        data: Q.data,
        disabled: Q.disabled
      } : null, P = {
        active: j,
        activatorEvent: $,
        collisions: X,
        delta: {
          x: U.x,
          y: U.y
        },
        over: ye
      };
      Ie.unstable_batchedUpdates(() => {
        Mt(ye), Y == null || Y(P), b({
          type: "onDragOver",
          event: P
        });
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [Ot]
  ), q(() => {
    _.current = {
      activatorEvent: F,
      active: V,
      activeNode: K,
      collisionRect: me,
      collisions: Ae,
      droppableRects: te,
      draggableNodes: C,
      draggingNode: ve,
      draggingNodeRect: pe,
      droppableContainers: I,
      over: ae,
      scrollableAncestors: se,
      scrollAdjustedTranslate: be
    }, H.current = {
      initial: pe,
      translated: me
    };
  }, [V, K, Ae, me, C, ve, pe, te, I, ae, se, be]), Er({
    ...ie,
    delta: M,
    draggingRect: me,
    pointerCoordinates: Nt,
    scrollableAncestors: se,
    scrollableAncestorRects: Ve
  });
  const Tn = c.useMemo(() => ({
    active: V,
    activeNode: K,
    activeNodeRect: N,
    activatorEvent: F,
    collisions: Ae,
    containerNodeRect: Ne,
    dragOverlay: re,
    draggableNodes: C,
    droppableContainers: I,
    droppableRects: te,
    over: ae,
    measureDroppableContainers: fe,
    scrollableAncestors: se,
    scrollableAncestorRects: Ve,
    measuringConfiguration: B,
    measuringScheduled: Ee,
    windowRect: ut
  }), [V, K, N, F, Ae, Ne, re, C, I, te, ae, fe, se, Ve, B, Ee, ut]), In = c.useMemo(() => ({
    activatorEvent: F,
    activators: It,
    active: V,
    activeNodeRect: N,
    ariaDescribedById: {
      draggable: Re
    },
    dispatch: m,
    draggableNodes: C,
    over: ae,
    measureDroppableContainers: fe
  }), [F, It, V, N, m, Re, C, ae, fe]);
  return T.createElement(_t.Provider, {
    value: y
  }, T.createElement(Ye.Provider, {
    value: In
  }, T.createElement(bn.Provider, {
    value: Tn
  }, T.createElement(ct.Provider, {
    value: On
  }, u)), T.createElement(Vr, {
    disabled: (a == null ? void 0 : a.restoreFocus) === !1
  })), T.createElement(Zn, {
    ...a,
    hiddenTextDescribedById: Re
  }));
  function Ln() {
    const j = (Se == null ? void 0 : Se.autoScrollEnabled) === !1, $ = typeof l == "object" ? l.enabled === !1 : l === !1, X = E && !j && !$;
    return typeof l == "object" ? {
      ...l,
      enabled: X
    } : {
      enabled: X
    };
  }
}), Gr = /* @__PURE__ */ c.createContext(null), Vt = "button", _r = "Draggable";
function Qr(e) {
  let {
    id: t,
    data: n,
    disabled: r = !1,
    attributes: o
  } = e;
  const i = Xe(_r), {
    activators: s,
    activatorEvent: a,
    active: l,
    activeNodeRect: u,
    ariaDescribedById: f,
    draggableNodes: d,
    over: g
  } = c.useContext(Ye), {
    role: h = Vt,
    roleDescription: x = "draggable",
    tabIndex: v = 0
  } = o ?? {}, p = (l == null ? void 0 : l.id) === t, m = c.useContext(p ? ct : Gr), [b, y] = Qe(), [S, R] = Qe(), E = Fr(s, t), w = je(n);
  q(
    () => (d.set(t, {
      id: t,
      key: i,
      node: b,
      activatorNode: S,
      data: w
    }), () => {
      const M = d.get(t);
      M && M.key === i && d.delete(t);
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [d, t]
  );
  const C = c.useMemo(() => ({
    role: h,
    tabIndex: v,
    "aria-disabled": r,
    "aria-pressed": p && h === Vt ? !0 : void 0,
    "aria-roledescription": x,
    "aria-describedby": f.draggable
  }), [r, h, v, p, x, f.draggable]);
  return {
    active: l,
    activatorEvent: a,
    activeNodeRect: u,
    attributes: C,
    isDragging: p,
    listeners: r ? void 0 : E,
    node: b,
    over: g,
    setNodeRef: y,
    setActivatorNodeRef: R,
    transform: m
  };
}
function yn() {
  return c.useContext(bn);
}
const Zr = "Droppable", eo = {
  timeout: 25
};
function to(e) {
  let {
    data: t,
    disabled: n = !1,
    id: r,
    resizeObserverConfig: o
  } = e;
  const i = Xe(Zr), {
    active: s,
    dispatch: a,
    over: l,
    measureDroppableContainers: u
  } = c.useContext(Ye), f = c.useRef({
    disabled: n
  }), d = c.useRef(!1), g = c.useRef(null), h = c.useRef(null), {
    disabled: x,
    updateMeasurementsFor: v,
    timeout: p
  } = {
    ...eo,
    ...o
  }, m = je(v ?? r), b = c.useCallback(
    () => {
      if (!d.current) {
        d.current = !0;
        return;
      }
      h.current != null && clearTimeout(h.current), h.current = setTimeout(() => {
        u(Array.isArray(m.current) ? m.current : [m.current]), h.current = null;
      }, p);
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [p]
  ), y = lt({
    callback: b,
    disabled: x || !s
  }), S = c.useCallback((C, M) => {
    y && (M && (y.unobserve(M), d.current = !1), C && y.observe(C));
  }, [y]), [R, E] = Qe(S), w = je(t);
  return c.useEffect(() => {
    !y || !R.current || (y.disconnect(), d.current = !1, y.observe(R.current));
  }, [R, y]), c.useEffect(
    () => (a({
      type: L.RegisterDroppable,
      element: {
        id: r,
        key: i,
        disabled: n,
        node: R,
        rect: g,
        data: w
      }
    }), () => a({
      type: L.UnregisterDroppable,
      key: i,
      id: r
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r]
  ), c.useEffect(() => {
    n !== f.current.disabled && (a({
      type: L.SetDroppableDisabled,
      id: r,
      key: i,
      disabled: n
    }), f.current.disabled = n);
  }, [r, i, n, a]), {
    active: s,
    rect: g,
    isOver: (l == null ? void 0 : l.id) === r,
    node: R,
    over: l,
    setNodeRef: E
  };
}
function no(e) {
  let {
    animation: t,
    children: n
  } = e;
  const [r, o] = c.useState(null), [i, s] = c.useState(null), a = Ze(n);
  return !n && !r && a && o(a), q(() => {
    if (!i)
      return;
    const l = r == null ? void 0 : r.key, u = r == null ? void 0 : r.props.id;
    if (l == null || u == null) {
      o(null);
      return;
    }
    Promise.resolve(t(u, i)).then(() => {
      o(null);
    });
  }, [t, r, i]), T.createElement(T.Fragment, null, n, r ? c.cloneElement(r, {
    ref: s
  }) : null);
}
const ro = {
  x: 0,
  y: 0,
  scaleX: 1,
  scaleY: 1
};
function oo(e) {
  let {
    children: t
  } = e;
  return T.createElement(Ye.Provider, {
    value: pn
  }, T.createElement(ct.Provider, {
    value: ro
  }, t));
}
const io = {
  position: "fixed",
  touchAction: "none"
}, so = (e) => st(e) ? "transform 250ms ease" : void 0, ao = /* @__PURE__ */ c.forwardRef((e, t) => {
  let {
    as: n,
    activatorEvent: r,
    adjustScale: o,
    children: i,
    className: s,
    rect: a,
    style: l,
    transform: u,
    transition: f = so
  } = e;
  if (!a)
    return null;
  const d = o ? u : {
    ...u,
    scaleX: 1,
    scaleY: 1
  }, g = {
    ...io,
    width: a.width,
    height: a.height,
    top: a.top,
    left: a.left,
    transform: he.Transform.toString(d),
    transformOrigin: o && r ? er(r, a) : void 0,
    transition: typeof f == "function" ? f(r) : f,
    ...l
  };
  return T.createElement(n, {
    className: s,
    style: g,
    ref: t
  }, i);
}), lo = (e) => (t) => {
  let {
    active: n,
    dragOverlay: r
  } = t;
  const o = {}, {
    styles: i,
    className: s
  } = e;
  if (i != null && i.active)
    for (const [a, l] of Object.entries(i.active))
      l !== void 0 && (o[a] = n.node.style.getPropertyValue(a), n.node.style.setProperty(a, l));
  if (i != null && i.dragOverlay)
    for (const [a, l] of Object.entries(i.dragOverlay))
      l !== void 0 && r.node.style.setProperty(a, l);
  return s != null && s.active && n.node.classList.add(s.active), s != null && s.dragOverlay && r.node.classList.add(s.dragOverlay), function() {
    for (const [l, u] of Object.entries(o))
      n.node.style.setProperty(l, u);
    s != null && s.active && n.node.classList.remove(s.active);
  };
}, co = (e) => {
  let {
    transform: {
      initial: t,
      final: n
    }
  } = e;
  return [{
    transform: he.Transform.toString(t)
  }, {
    transform: he.Transform.toString(n)
  }];
}, uo = {
  duration: 250,
  easing: "ease",
  keyframes: co,
  sideEffects: /* @__PURE__ */ lo({
    styles: {
      active: {
        opacity: "0"
      }
    }
  })
};
function fo(e) {
  let {
    config: t,
    draggableNodes: n,
    droppableContainers: r,
    measuringConfiguration: o
  } = e;
  return it((i, s) => {
    if (t === null)
      return;
    const a = n.get(i);
    if (!a)
      return;
    const l = a.node.current;
    if (!l)
      return;
    const u = vn(s);
    if (!u)
      return;
    const {
      transform: f
    } = z(s).getComputedStyle(s), d = nn(f);
    if (!d)
      return;
    const g = typeof t == "function" ? t : ho(t);
    return un(l, o.draggable.measure), g({
      active: {
        id: i,
        data: a.data,
        node: l,
        rect: o.draggable.measure(l)
      },
      draggableNodes: n,
      dragOverlay: {
        node: s,
        rect: o.dragOverlay.measure(u)
      },
      droppableContainers: r,
      measuringConfiguration: o,
      transform: d
    });
  });
}
function ho(e) {
  const {
    duration: t,
    easing: n,
    sideEffects: r,
    keyframes: o
  } = {
    ...uo,
    ...e
  };
  return (i) => {
    let {
      active: s,
      dragOverlay: a,
      transform: l,
      ...u
    } = i;
    if (!t)
      return;
    const f = {
      x: a.rect.left - s.rect.left,
      y: a.rect.top - s.rect.top
    }, d = {
      scaleX: l.scaleX !== 1 ? s.rect.width * l.scaleX / a.rect.width : 1,
      scaleY: l.scaleY !== 1 ? s.rect.height * l.scaleY / a.rect.height : 1
    }, g = {
      x: l.x - f.x,
      y: l.y - f.y,
      ...d
    }, h = o({
      ...u,
      active: s,
      dragOverlay: a,
      transform: {
        initial: l,
        final: g
      }
    }), [x] = h, v = h[h.length - 1];
    if (JSON.stringify(x) === JSON.stringify(v))
      return;
    const p = r == null ? void 0 : r({
      active: s,
      dragOverlay: a,
      ...u
    }), m = a.node.animate(h, {
      duration: t,
      easing: n,
      fill: "forwards"
    });
    return new Promise((b) => {
      m.onfinish = () => {
        p == null || p(), b();
      };
    });
  };
}
let qt = 0;
function go(e) {
  return c.useMemo(() => {
    if (e != null)
      return qt++, qt;
  }, [e]);
}
const Po = /* @__PURE__ */ T.memo((e) => {
  let {
    adjustScale: t = !1,
    children: n,
    dropAnimation: r,
    style: o,
    transition: i,
    modifiers: s,
    wrapperElement: a = "div",
    className: l,
    zIndex: u = 999
  } = e;
  const {
    activatorEvent: f,
    active: d,
    activeNodeRect: g,
    containerNodeRect: h,
    draggableNodes: x,
    droppableContainers: v,
    dragOverlay: p,
    over: m,
    measuringConfiguration: b,
    scrollableAncestors: y,
    scrollableAncestorRects: S,
    windowRect: R
  } = yn(), E = c.useContext(ct), w = go(d == null ? void 0 : d.id), C = mn(s, {
    activatorEvent: f,
    active: d,
    activeNodeRect: g,
    containerNodeRect: h,
    draggingNodeRect: p.rect,
    over: m,
    overlayNodeRect: p.rect,
    scrollableAncestors: y,
    scrollableAncestorRects: S,
    transform: E,
    windowRect: R
  }), M = St(g), I = fo({
    config: r,
    draggableNodes: x,
    droppableContainers: v,
    measuringConfiguration: b
  }), A = M ? p.setRef : void 0;
  return T.createElement(oo, null, T.createElement(no, {
    animation: I
  }, d && w ? T.createElement(ao, {
    key: w,
    id: d.id,
    ref: A,
    as: a,
    activatorEvent: f,
    adjustScale: t,
    className: l,
    transition: i,
    rect: M,
    style: {
      zIndex: u,
      ...o
    },
    transform: C
  }, n) : null));
});
function xn(e, t, n) {
  const r = e.slice();
  return r.splice(n < 0 ? r.length + n : n, 0, r.splice(t, 1)[0]), r;
}
function vo(e, t) {
  return e.reduce((n, r, o) => {
    const i = t.get(r);
    return i && (n[o] = i), n;
  }, Array(e.length));
}
function Ge(e) {
  return e !== null && e >= 0;
}
function po(e, t) {
  if (e === t)
    return !0;
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
function bo(e) {
  return typeof e == "boolean" ? {
    draggable: e,
    droppable: e
  } : e;
}
const wn = (e) => {
  let {
    rects: t,
    activeIndex: n,
    overIndex: r,
    index: o
  } = e;
  const i = xn(t, r, n), s = t[o], a = i[o];
  return !a || !s ? null : {
    x: a.left - s.left,
    y: a.top - s.top,
    scaleX: a.width / s.width,
    scaleY: a.height / s.height
  };
}, Cn = "Sortable", Dn = /* @__PURE__ */ T.createContext({
  activeIndex: -1,
  containerId: Cn,
  disableTransforms: !1,
  items: [],
  overIndex: -1,
  useDragOverlay: !1,
  sortedRects: [],
  strategy: wn,
  disabled: {
    draggable: !1,
    droppable: !1
  }
});
function jo(e) {
  let {
    children: t,
    id: n,
    items: r,
    strategy: o = wn,
    disabled: i = !1
  } = e;
  const {
    active: s,
    dragOverlay: a,
    droppableRects: l,
    over: u,
    measureDroppableContainers: f
  } = yn(), d = Xe(Cn, n), g = a.rect !== null, h = c.useMemo(() => r.map((E) => typeof E == "object" && "id" in E ? E.id : E), [r]), x = s != null, v = s ? h.indexOf(s.id) : -1, p = u ? h.indexOf(u.id) : -1, m = c.useRef(h), b = !po(h, m.current), y = p !== -1 && v === -1 || b, S = bo(i);
  q(() => {
    b && x && f(h);
  }, [b, h, x, f]), c.useEffect(() => {
    m.current = h;
  }, [h]);
  const R = c.useMemo(
    () => ({
      activeIndex: v,
      containerId: d,
      disabled: S,
      disableTransforms: y,
      items: h,
      overIndex: p,
      useDragOverlay: g,
      sortedRects: vo(h, l),
      strategy: o
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [v, d, S.draggable, S.droppable, y, h, p, l, g, o]
  );
  return T.createElement(Dn.Provider, {
    value: R
  }, t);
}
const mo = (e) => {
  let {
    id: t,
    items: n,
    activeIndex: r,
    overIndex: o
  } = e;
  return xn(n, r, o).indexOf(t);
}, yo = (e) => {
  let {
    containerId: t,
    isSorting: n,
    wasDragging: r,
    index: o,
    items: i,
    newIndex: s,
    previousItems: a,
    previousContainerId: l,
    transition: u
  } = e;
  return !u || !r || a !== i && o === s ? !1 : n ? !0 : s !== o && t === l;
}, xo = {
  duration: 200,
  easing: "ease"
}, Sn = "transform", wo = /* @__PURE__ */ he.Transition.toString({
  property: Sn,
  duration: 0,
  easing: "linear"
}), Co = {
  roleDescription: "sortable"
};
function Do(e) {
  let {
    disabled: t,
    index: n,
    node: r,
    rect: o
  } = e;
  const [i, s] = c.useState(null), a = c.useRef(n);
  return q(() => {
    if (!t && n !== a.current && r.current) {
      const l = o.current;
      if (l) {
        const u = De(r.current, {
          ignoreTransform: !0
        }), f = {
          x: l.left - u.left,
          y: l.top - u.top,
          scaleX: l.width / u.width,
          scaleY: l.height / u.height
        };
        (f.x || f.y) && s(f);
      }
    }
    n !== a.current && (a.current = n);
  }, [t, n, r, o]), c.useEffect(() => {
    i && s(null);
  }, [i]), i;
}
function zo(e) {
  let {
    animateLayoutChanges: t = yo,
    attributes: n,
    disabled: r,
    data: o,
    getNewIndex: i = mo,
    id: s,
    strategy: a,
    resizeObserverConfig: l,
    transition: u = xo
  } = e;
  const {
    items: f,
    containerId: d,
    activeIndex: g,
    disabled: h,
    disableTransforms: x,
    sortedRects: v,
    overIndex: p,
    useDragOverlay: m,
    strategy: b
  } = c.useContext(Dn), y = So(r, h), S = f.indexOf(s), R = c.useMemo(() => ({
    sortable: {
      containerId: d,
      index: S,
      items: f
    },
    ...o
  }), [d, o, S, f]), E = c.useMemo(() => f.slice(f.indexOf(s)), [f, s]), {
    rect: w,
    node: C,
    isOver: M,
    setNodeRef: I
  } = to({
    id: s,
    data: R,
    disabled: y.droppable,
    resizeObserverConfig: {
      updateMeasurementsFor: E,
      ...l
    }
  }), {
    active: A,
    activatorEvent: H,
    activeNodeRect: V,
    attributes: G,
    setNodeRef: Se,
    listeners: Ke,
    isDragging: F,
    over: Ue,
    setActivatorNodeRef: ee,
    transform: Re
  } = Qr({
    id: s,
    data: R,
    attributes: {
      ...Co,
      ...n
    },
    disabled: y.draggable
  }), We = $n(I, Se), B = !!A, te = B && !x && Ge(g) && Ge(p), fe = !m && F, Ee = fe && te ? Re : null, He = te ? Ee ?? (a ?? b)({
    rects: v,
    activeNodeRect: V,
    activeIndex: g,
    overIndex: p,
    index: S
  }) : null, ie = Ge(g) && Ge(p) ? i({
    id: s,
    items: f,
    activeIndex: g,
    overIndex: p
  }) : S, ne = A == null ? void 0 : A.id, N = c.useRef({
    activeId: ne,
    items: f,
    newIndex: ie,
    containerId: d
  }), Ne = f !== N.current.items, _ = t({
    active: A,
    containerId: d,
    isDragging: F,
    isSorting: B,
    id: s,
    index: S,
    items: f,
    newIndex: N.current.newIndex,
    previousItems: N.current.items,
    previousContainerId: N.current.containerId,
    transition: u,
    wasDragging: N.current.activeId != null
  }), ge = Do({
    disabled: !_,
    index: S,
    node: C,
    rect: w
  });
  return c.useEffect(() => {
    B && N.current.newIndex !== ie && (N.current.newIndex = ie), d !== N.current.containerId && (N.current.containerId = d), f !== N.current.items && (N.current.items = f);
  }, [B, ie, d, f]), c.useEffect(() => {
    if (ne === N.current.activeId)
      return;
    if (ne != null && N.current.activeId == null) {
      N.current.activeId = ne;
      return;
    }
    const ve = setTimeout(() => {
      N.current.activeId = ne;
    }, 50);
    return () => clearTimeout(ve);
  }, [ne]), {
    active: A,
    activeIndex: g,
    attributes: G,
    data: R,
    rect: w,
    index: S,
    newIndex: ie,
    items: f,
    isOver: M,
    isSorting: B,
    isDragging: F,
    listeners: Ke,
    node: C,
    overIndex: p,
    over: Ue,
    setNodeRef: We,
    setActivatorNodeRef: ee,
    setDroppableNodeRef: I,
    setDraggableNodeRef: Se,
    transform: ge ?? He,
    transition: re()
  };
  function re() {
    if (
      // Temporarily disable transitions for a single frame to set up derived transforms
      ge || // Or to prevent items jumping to back to their "new" position when items change
      Ne && N.current.newIndex === S
    )
      return wo;
    if (!(fe && !st(H) || !u) && (B || _))
      return he.Transition.toString({
        ...u,
        property: Sn
      });
  }
}
function So(e, t) {
  var n, r;
  return typeof e == "boolean" ? {
    draggable: e,
    // Backwards compatibility
    droppable: !1
  } : {
    draggable: (n = e == null ? void 0 : e.draggable) != null ? n : t.draggable,
    droppable: (r = e == null ? void 0 : e.droppable) != null ? r : t.droppable
  };
}
function rt(e) {
  if (!e)
    return !1;
  const t = e.data.current;
  return !!(t && "sortable" in t && typeof t.sortable == "object" && "containerId" in t.sortable && "items" in t.sortable && "index" in t.sortable);
}
const Ro = [D.Down, D.Right, D.Up, D.Left], Bo = (e, t) => {
  let {
    context: {
      active: n,
      collisionRect: r,
      droppableRects: o,
      droppableContainers: i,
      over: s,
      scrollableAncestors: a
    }
  } = t;
  if (Ro.includes(e.code)) {
    if (e.preventDefault(), !n || !r)
      return;
    const l = [];
    i.getEnabled().forEach((d) => {
      if (!d || d != null && d.disabled)
        return;
      const g = o.get(d.id);
      if (g)
        switch (e.code) {
          case D.Down:
            r.top < g.top && l.push(d);
            break;
          case D.Up:
            r.top > g.top && l.push(d);
            break;
          case D.Left:
            r.left > g.left && l.push(d);
            break;
          case D.Right:
            r.left < g.left && l.push(d);
            break;
        }
    });
    const u = nr({
      collisionRect: r,
      droppableRects: o,
      droppableContainers: l
    });
    let f = en(u, "id");
    if (f === (s == null ? void 0 : s.id) && u.length > 1 && (f = u[1].id), f != null) {
      const d = i.get(n.id), g = i.get(f), h = g ? o.get(g.id) : null, x = g == null ? void 0 : g.node.current;
      if (x && h && d && g) {
        const p = at(x).some((E, w) => a[w] !== E), m = Rn(d, g), b = Eo(d, g), y = p || !m ? {
          x: 0,
          y: 0
        } : {
          x: b ? r.width - h.width : 0,
          y: b ? r.height - h.height : 0
        }, S = {
          x: h.left,
          y: h.top
        };
        return y.x && y.y ? S : ze(S, y);
      }
    }
  }
};
function Rn(e, t) {
  return !rt(e) || !rt(t) ? !1 : e.data.current.sortable.containerId === t.data.current.sortable.containerId;
}
function Eo(e, t) {
  return !rt(e) || !rt(t) || !Rn(e, t) ? !1 : e.data.current.sortable.index < t.data.current.sortable.index;
}
const No = [
  { id: "auto", label: "Auto" },
  { id: "light", label: "Light" },
  { id: "plug", label: "Plug" },
  { id: "switch", label: "Switch" },
  { id: "helper", label: "Helper" }
];
function Fo({ entityId: e, isOpen: t, onOpenChange: n }) {
  var p, m;
  const { config: r, updateConfig: o } = kn(), i = Pn((b) => e ? b.resolvedEntities[e] ?? null : null), s = e ? (m = (p = r.entities) == null ? void 0 : p.customizations) == null ? void 0 : m[e] : void 0, [a, l] = c.useState("");
  if (c.useEffect(() => {
    t && l((s == null ? void 0 : s.customName) || (s == null ? void 0 : s.name) || "");
  }, [t, e, s == null ? void 0 : s.customName, s == null ? void 0 : s.name]), !e) return null;
  const u = (b) => {
    o({
      entities: {
        customizations: {
          [e]: b
        }
      }
    });
  }, f = (i == null ? void 0 : i.name) || e, d = (i == null ? void 0 : i.domain) ?? e.split(".")[0], g = d === "switch" || d === "input_boolean", h = (s == null ? void 0 : s.displayRole) ?? "auto", x = !!(s != null && s.confirmAction), v = () => {
    const b = a.trim();
    u(!b || b === f ? { customName: null, name: null } : { customName: b, name: b });
  };
  return /* @__PURE__ */ O.jsx(
    jn,
    {
      isOpen: t,
      onOpenChange: n,
      title: `Edit ${(s == null ? void 0 : s.customName) || f}`,
      subtitle: e,
      icon: Fn,
      page: "rooms",
      size: "md",
      children: /* @__PURE__ */ O.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ O.jsxs("section", { "aria-label": "Tile name", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ O.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display name" }),
            s != null && s.customName || s != null && s.name ? /* @__PURE__ */ O.jsx(
              Lt,
              {
                size: "sm",
                variant: "ghost",
                onPress: () => {
                  l(""), u({ customName: null, name: null });
                },
                className: "h-6 px-2 text-xs",
                children: "Reset"
              }
            ) : null
          ] }),
          /* @__PURE__ */ O.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ O.jsx(zn, { "aria-label": "Tile display name", value: a, onChange: l, className: "min-w-0 flex-1", children: /* @__PURE__ */ O.jsx(kt, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ O.jsx(
              kt.Input,
              {
                placeholder: f,
                onKeyDown: (b) => {
                  b.key === "Enter" && v();
                }
              }
            ) }) }),
            /* @__PURE__ */ O.jsx(Lt, { size: "sm", variant: "secondary", onPress: v, className: "h-10 px-3 text-xs", children: "Apply" })
          ] })
        ] }),
        g ? /* @__PURE__ */ O.jsxs("section", { "aria-label": "Display role", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ O.jsxs("div", { children: [
            /* @__PURE__ */ O.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Display as" }),
            /* @__PURE__ */ O.jsx("p", { className: "text-xs text-muted", children: "Treat a smart plug switching a lamp as a Light so it joins the Lights section and room light counts." })
          ] }),
          /* @__PURE__ */ O.jsx(
            Bn,
            {
              label: "Display role",
              value: h,
              onChange: (b) => u({ displayRole: b === "auto" ? null : b }),
              options: No
            }
          )
        ] }) : null,
        /* @__PURE__ */ O.jsxs("section", { "aria-label": "Tap safety", className: "flex items-center justify-between gap-3 rounded-2xl bg-default/40 p-3", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ O.jsx("span", { className: "text-sm font-medium", children: "Require confirmation" }),
            /* @__PURE__ */ O.jsx("span", { className: "text-xs text-muted", children: "Prompt before toggling, unlocking, or activating on tap" })
          ] }),
          /* @__PURE__ */ O.jsx(
            Je,
            {
              size: "sm",
              isSelected: x,
              onChange: () => u({ confirmAction: x ? null : !0 }),
              "aria-label": "Require confirmation before action",
              children: /* @__PURE__ */ O.jsx(Je.Content, { children: /* @__PURE__ */ O.jsx(Je.Control, { children: /* @__PURE__ */ O.jsx(Je.Thumb, {}) }) })
            }
          )
        ] })
      ] })
    }
  );
}
export {
  ko as D,
  fn as K,
  hn as P,
  jo as S,
  Fo as T,
  To as a,
  Rr as b,
  Lo as c,
  Po as d,
  zo as e,
  xn as f,
  wn as r,
  Bo as s,
  Io as u
};
