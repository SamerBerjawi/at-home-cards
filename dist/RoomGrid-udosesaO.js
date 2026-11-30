import { bN as Fn, r as c, j as b, d2 as Xn, bW as N, d3 as je, c as tt, ac as Yn, a as ie, d4 as $, a5 as Un, d5 as Je, d6 as bt, d7 as Hn, d8 as Kn, cm as _n, aG as qn, d9 as Gn } from "./cards-uD8TN-5a.js";
import { E as Zn } from "./EyeIcon-yIexdAeB.js";
import { P as Jn } from "./PinIcon-CihPhBp_.js";
const Qn = Fn({
  base: "label",
  defaultVariants: {
    isDisabled: !1,
    isInvalid: !1,
    isRequired: !1
  },
  variants: {
    isDisabled: {
      true: "label--disabled"
    },
    isInvalid: {
      true: "label--invalid"
    },
    isRequired: {
      true: "label--required"
    }
  }
}), Dt = ({
  children: e,
  className: t,
  isDisabled: n,
  isInvalid: r,
  isRequired: s,
  ...o
}) => {
  const i = c.useMemo(() => Qn({
    className: t,
    isDisabled: n,
    isInvalid: r,
    isRequired: s
  }), [t, n, r, s]);
  return /* @__PURE__ */ b.jsx(Xn, {
    className: i,
    "data-slot": "label",
    ...o,
    children: e
  });
};
Dt.displayName = "HeroUI.Label";
const he = Object.assign(Dt, {
  Root: Dt
}), er = [
  ["path", { d: "M16 6C16 6.55228 15.5523 7 15 7C14.4477 7 14 6.55228 14 6C14 5.44772 14.4477 5 15 5C15.5523 5 16 5.44772 16 6Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 6C10 6.55228 9.55228 7 9 7C8.44772 7 8 6.55228 8 6C8 5.44772 8.44772 5 9 5C9.55228 5 10 5.44772 10 6Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M16 18C16 18.5523 15.5523 19 15 19C14.4477 19 14 18.5523 14 18C14 17.4477 14.4477 17 15 17C15.5523 17 16 17.4477 16 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M16 12C16 12.5523 15.5523 13 15 13C14.4477 13 14 12.5523 14 12C14 11.4477 14.4477 11 15 11C15.5523 11 16 11.4477 16 12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M10 18C10 18.5523 9.55228 19 9 19C8.44772 19 8 18.5523 8 18C8 17.4477 8.44772 17 9 17C9.55228 17 10 17.4477 10 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M10 12C10 12.5523 9.55228 13 9 13C8.44772 13 8 12.5523 8 12C8 11.4477 8.44772 11 9 11C9.55228 11 10 11.4477 10 12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
], tr = [
  ["path", { d: "M6.00449 12.5V12M18.0045 12.5V12M12.0045 12.5V12M7.00449 12.5C7.00449 11.9477 6.55677 11.5 6.00449 11.5C5.4522 11.5 5.00449 11.9477 5.00449 12.5C5.00449 13.0523 5.4522 13.5 6.00449 13.5C6.55677 13.5 7.00449 13.0523 7.00449 12.5ZM19.0045 12.5C19.0045 11.9477 18.5568 11.5 18.0045 11.5C17.4522 11.5 17.0045 11.9477 17.0045 12.5C17.0045 13.0523 17.4522 13.5 18.0045 13.5C18.5568 13.5 19.0045 13.0523 19.0045 12.5ZM13.0045 12.5C13.0045 11.9477 12.5568 11.5 12.0045 11.5C11.4522 11.5 11.0045 11.9477 11.0045 12.5C11.0045 13.0523 11.4522 13.5 12.0045 13.5C12.5568 13.5 13.0045 13.0523 13.0045 12.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], nr = [
  ["path", { d: "M15.2141 5.98239L16.6158 4.58063C17.39 3.80646 18.6452 3.80646 19.4194 4.58063C20.1935 5.3548 20.1935 6.60998 19.4194 7.38415L18.0176 8.78591M15.2141 5.98239L6.98023 14.2163C5.93493 15.2616 5.41226 15.7842 5.05637 16.4211C4.70047 17.058 4.3424 18.5619 4 20C5.43809 19.6576 6.94199 19.2995 7.57889 18.9436C8.21579 18.5877 8.73844 18.0651 9.78375 17.0198L18.0176 8.78591M15.2141 5.98239L18.0176 8.78591", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M11 20H17", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], rr = [
  ["path", { d: "M7.5 8C6.95863 8.1281 6.49932 8.14239 5.99268 8.45891C5.07234 9.03388 4.85108 9.71674 5.08821 10.7612C5.94028 14.5139 9.48599 18.0596 13.2388 18.9117C14.2834 19.1489 14.9661 18.928 15.5416 18.0077C15.8411 17.5288 15.8716 17.0081 16 16.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 7.79915C12.1776 7.77794 12.3182 7.74034 12.4295 7.68235C13.3997 7.17686 13.9291 5.53361 14.4498 4.60009C14.9311 3.73715 15.1718 3.30567 15.7379 3.10227C16.3041 2.89888 16.6448 3.02205 17.3262 3.26839C18.9197 3.8445 20.1555 5.08032 20.7316 6.6738C20.9779 7.35521 21.1011 7.69591 20.8977 8.26204C20.6943 8.82817 20.2628 9.06884 19.3999 9.55018C18.4608 10.074 16.7954 10.6108 16.2905 11.5898C16.2345 11.6983 16.1978 11.8327 16.1769 12", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3 21L8 16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3 3L21 21", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
];
function or() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return c.useMemo(
    () => (r) => {
      t.forEach((s) => s(r));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  );
}
const lt = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Se(e) {
  const t = Object.prototype.toString.call(e);
  return t === "[object Window]" || // In Electron context the Window object serializes to [object global]
  t === "[object global]";
}
function Mt(e) {
  return "nodeType" in e;
}
function P(e) {
  var t, n;
  return e ? Se(e) ? e : Mt(e) && (t = (n = e.ownerDocument) == null ? void 0 : n.defaultView) != null ? t : window : window;
}
function kt(e) {
  const {
    Document: t
  } = P(e);
  return e instanceof t;
}
function Fe(e) {
  return Se(e) ? !1 : e instanceof P(e).HTMLElement;
}
function nn(e) {
  return e instanceof P(e).SVGElement;
}
function Re(e) {
  return e ? Se(e) ? e.document : Mt(e) ? kt(e) ? e : Fe(e) || nn(e) ? e.ownerDocument : document : document : document;
}
const q = lt ? c.useLayoutEffect : c.useEffect;
function ct(e) {
  const t = c.useRef(e);
  return q(() => {
    t.current = e;
  }), c.useCallback(function() {
    for (var n = arguments.length, r = new Array(n), s = 0; s < n; s++)
      r[s] = arguments[s];
    return t.current == null ? void 0 : t.current(...r);
  }, []);
}
function sr() {
  const e = c.useRef(null), t = c.useCallback((r, s) => {
    e.current = setInterval(r, s);
  }, []), n = c.useCallback(() => {
    e.current !== null && (clearInterval(e.current), e.current = null);
  }, []);
  return [t, n];
}
function $e(e, t) {
  t === void 0 && (t = [e]);
  const n = c.useRef(e);
  return q(() => {
    n.current !== e && (n.current = e);
  }, t), n;
}
function Xe(e, t) {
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
function nt(e) {
  const t = ct(e), n = c.useRef(null), r = c.useCallback(
    (s) => {
      s !== n.current && (t == null || t(s, n.current)), n.current = s;
    },
    //eslint-disable-next-line
    []
  );
  return [n, r];
}
function rt(e) {
  const t = c.useRef();
  return c.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
let mt = {};
function Ye(e, t) {
  return c.useMemo(() => {
    if (t)
      return t;
    const n = mt[e] == null ? 0 : mt[e] + 1;
    return mt[e] = n, e + "-" + n;
  }, [e, t]);
}
function rn(e) {
  return function(t) {
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), s = 1; s < n; s++)
      r[s - 1] = arguments[s];
    return r.reduce((o, i) => {
      const a = Object.entries(i);
      for (const [l, u] of a) {
        const f = o[l];
        f != null && (o[l] = f + e * u);
      }
      return o;
    }, {
      ...t
    });
  };
}
const De = /* @__PURE__ */ rn(1), Ve = /* @__PURE__ */ rn(-1);
function ir(e) {
  return "clientX" in e && "clientY" in e;
}
function ut(e) {
  if (!e)
    return !1;
  const {
    KeyboardEvent: t
  } = P(e.target);
  return t && e instanceof t;
}
function ar(e) {
  if (!e)
    return !1;
  const {
    TouchEvent: t
  } = P(e.target);
  return t && e instanceof t;
}
function ot(e) {
  if (ar(e)) {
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
  return ir(e) ? {
    x: e.clientX,
    y: e.clientY
  } : null;
}
const pe = /* @__PURE__ */ Object.freeze({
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
        return [pe.Translate.toString(e), pe.Scale.toString(e)].join(" ");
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
}), Ft = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function lr(e) {
  return e.matches(Ft) ? e : e.querySelector(Ft);
}
const cr = {
  display: "none"
};
function ur(e) {
  let {
    id: t,
    value: n
  } = e;
  return N.createElement("div", {
    id: t,
    style: cr
  }, n);
}
function dr(e) {
  let {
    id: t,
    announcement: n,
    ariaLiveType: r = "assertive"
  } = e;
  const s = {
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
  return N.createElement("div", {
    id: t,
    style: s,
    role: "status",
    "aria-live": r,
    "aria-atomic": !0
  }, n);
}
function fr() {
  const [e, t] = c.useState("");
  return {
    announce: c.useCallback((r) => {
      r != null && t(r);
    }, []),
    announcement: e
  };
}
const on = /* @__PURE__ */ c.createContext(null);
function hr(e) {
  const t = c.useContext(on);
  c.useEffect(() => {
    if (!t)
      throw new Error("useDndMonitor must be used within a children of <DndContext>");
    return t(e);
  }, [e, t]);
}
function gr() {
  const [e] = c.useState(() => /* @__PURE__ */ new Set()), t = c.useCallback((r) => (e.add(r), () => e.delete(r)), [e]);
  return [c.useCallback((r) => {
    let {
      type: s,
      event: o
    } = r;
    e.forEach((i) => {
      var a;
      return (a = i[s]) == null ? void 0 : a.call(i, o);
    });
  }, [e]), t];
}
const vr = {
  draggable: `
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `
}, pr = {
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
function br(e) {
  let {
    announcements: t = pr,
    container: n,
    hiddenTextDescribedById: r,
    screenReaderInstructions: s = vr
  } = e;
  const {
    announce: o,
    announcement: i
  } = fr(), a = Ye("DndLiveRegion"), [l, u] = c.useState(!1);
  if (c.useEffect(() => {
    u(!0);
  }, []), hr(c.useMemo(() => ({
    onDragStart(d) {
      let {
        active: h
      } = d;
      o(t.onDragStart({
        active: h
      }));
    },
    onDragMove(d) {
      let {
        active: h,
        over: g
      } = d;
      t.onDragMove && o(t.onDragMove({
        active: h,
        over: g
      }));
    },
    onDragOver(d) {
      let {
        active: h,
        over: g
      } = d;
      o(t.onDragOver({
        active: h,
        over: g
      }));
    },
    onDragEnd(d) {
      let {
        active: h,
        over: g
      } = d;
      o(t.onDragEnd({
        active: h,
        over: g
      }));
    },
    onDragCancel(d) {
      let {
        active: h,
        over: g
      } = d;
      o(t.onDragCancel({
        active: h,
        over: g
      }));
    }
  }), [o, t])), !l)
    return null;
  const f = N.createElement(N.Fragment, null, N.createElement(ur, {
    id: r,
    value: s.draggable
  }), N.createElement(dr, {
    id: a,
    announcement: i
  }));
  return n ? je.createPortal(f, n) : f;
}
var O;
(function(e) {
  e.DragStart = "dragStart", e.DragMove = "dragMove", e.DragEnd = "dragEnd", e.DragCancel = "dragCancel", e.DragOver = "dragOver", e.RegisterDroppable = "registerDroppable", e.SetDroppableDisabled = "setDroppableDisabled", e.UnregisterDroppable = "unregisterDroppable";
})(O || (O = {}));
function st() {
}
function yt(e, t) {
  return c.useMemo(
    () => ({
      sensor: e,
      options: t ?? {}
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t]
  );
}
function mr() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return c.useMemo(
    () => [...t].filter((r) => r != null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [...t]
  );
}
const G = /* @__PURE__ */ Object.freeze({
  x: 0,
  y: 0
});
function sn(e, t) {
  return Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
}
function yr(e, t) {
  const n = ot(e);
  if (!n)
    return "0 0";
  const r = {
    x: (n.x - t.left) / t.width * 100,
    y: (n.y - t.top) / t.height * 100
  };
  return r.x + "% " + r.y + "%";
}
function an(e, t) {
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
function xr(e, t) {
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
function Xt(e) {
  let {
    left: t,
    top: n,
    height: r,
    width: s
  } = e;
  return [{
    x: t,
    y: n
  }, {
    x: t + s,
    y: n
  }, {
    x: t,
    y: n + r
  }, {
    x: t + s,
    y: n + r
  }];
}
function ln(e, t) {
  if (!e || e.length === 0)
    return null;
  const [n] = e;
  return n[t];
}
function Yt(e, t, n) {
  return t === void 0 && (t = e.left), n === void 0 && (n = e.top), {
    x: t + e.width * 0.5,
    y: n + e.height * 0.5
  };
}
const wr = (e) => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: r
  } = e;
  const s = Yt(t, t.left, t.top), o = [];
  for (const i of r) {
    const {
      id: a
    } = i, l = n.get(a);
    if (l) {
      const u = sn(Yt(l), s);
      o.push({
        id: a,
        data: {
          droppableContainer: i,
          value: u
        }
      });
    }
  }
  return o.sort(an);
}, Cr = (e) => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: r
  } = e;
  const s = Xt(t), o = [];
  for (const i of r) {
    const {
      id: a
    } = i, l = n.get(a);
    if (l) {
      const u = Xt(l), f = s.reduce((h, g, y) => h + sn(u[y], g), 0), d = Number((f / 4).toFixed(4));
      o.push({
        id: a,
        data: {
          droppableContainer: i,
          value: d
        }
      });
    }
  }
  return o.sort(an);
};
function Dr(e, t) {
  const n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), s = Math.min(t.left + t.width, e.left + e.width), o = Math.min(t.top + t.height, e.top + e.height), i = s - r, a = o - n;
  if (r < s && n < o) {
    const l = t.width * t.height, u = e.width * e.height, f = i * a, d = f / (l + u - f);
    return Number(d.toFixed(4));
  }
  return 0;
}
const Sr = (e) => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: r
  } = e;
  const s = [];
  for (const o of r) {
    const {
      id: i
    } = o, a = n.get(i);
    if (a) {
      const l = Dr(a, t);
      l > 0 && s.push({
        id: i,
        data: {
          droppableContainer: o,
          value: l
        }
      });
    }
  }
  return s.sort(xr);
};
function Rr(e, t, n) {
  return {
    ...e,
    scaleX: t && n ? t.width / n.width : 1,
    scaleY: t && n ? t.height / n.height : 1
  };
}
function cn(e, t) {
  return e && t ? {
    x: e.left - t.left,
    y: e.top - t.top
  } : G;
}
function Er(e) {
  return function(n) {
    for (var r = arguments.length, s = new Array(r > 1 ? r - 1 : 0), o = 1; o < r; o++)
      s[o - 1] = arguments[o];
    return s.reduce((i, a) => ({
      ...i,
      top: i.top + e * a.y,
      bottom: i.bottom + e * a.y,
      left: i.left + e * a.x,
      right: i.right + e * a.x
    }), {
      ...n
    });
  };
}
const Mr = /* @__PURE__ */ Er(1);
function un(e) {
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
function kr(e, t, n) {
  const r = un(t);
  if (!r)
    return e;
  const {
    scaleX: s,
    scaleY: o,
    x: i,
    y: a
  } = r, l = e.left - i - (1 - s) * parseFloat(n), u = e.top - a - (1 - o) * parseFloat(n.slice(n.indexOf(" ") + 1)), f = s ? e.width / s : e.width, d = o ? e.height / o : e.height;
  return {
    width: f,
    height: d,
    top: u,
    right: l + f,
    bottom: u + d,
    left: l
  };
}
const Ir = {
  ignoreTransform: !1
};
function Ee(e, t) {
  t === void 0 && (t = Ir);
  let n = e.getBoundingClientRect();
  if (t.ignoreTransform) {
    const {
      transform: u,
      transformOrigin: f
    } = P(e).getComputedStyle(e);
    u && (n = kr(n, u, f));
  }
  const {
    top: r,
    left: s,
    width: o,
    height: i,
    bottom: a,
    right: l
  } = n;
  return {
    top: r,
    left: s,
    width: o,
    height: i,
    bottom: a,
    right: l
  };
}
function Ut(e) {
  return Ee(e, {
    ignoreTransform: !0
  });
}
function Ar(e) {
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
function Nr(e, t) {
  return t === void 0 && (t = P(e).getComputedStyle(e)), t.position === "fixed";
}
function Lr(e, t) {
  t === void 0 && (t = P(e).getComputedStyle(e));
  const n = /(auto|scroll|overlay)/;
  return ["overflow", "overflowX", "overflowY"].some((s) => {
    const o = t[s];
    return typeof o == "string" ? n.test(o) : !1;
  });
}
function dt(e, t) {
  const n = [];
  function r(s) {
    if (t != null && n.length >= t || !s)
      return n;
    if (kt(s) && s.scrollingElement != null && !n.includes(s.scrollingElement))
      return n.push(s.scrollingElement), n;
    if (!Fe(s) || nn(s) || n.includes(s))
      return n;
    const o = P(e).getComputedStyle(s);
    return s !== e && Lr(s, o) && n.push(s), Nr(s, o) ? n : r(s.parentNode);
  }
  return e ? r(e) : n;
}
function dn(e) {
  const [t] = dt(e, 1);
  return t ?? null;
}
function xt(e) {
  return !lt || !e ? null : Se(e) ? e : Mt(e) ? kt(e) || e === Re(e).scrollingElement ? window : Fe(e) ? e : null : null;
}
function fn(e) {
  return Se(e) ? e.scrollX : e.scrollLeft;
}
function hn(e) {
  return Se(e) ? e.scrollY : e.scrollTop;
}
function St(e) {
  return {
    x: fn(e),
    y: hn(e)
  };
}
var T;
(function(e) {
  e[e.Forward = 1] = "Forward", e[e.Backward = -1] = "Backward";
})(T || (T = {}));
function gn(e) {
  return !lt || !e ? !1 : e === document.scrollingElement;
}
function vn(e) {
  const t = {
    x: 0,
    y: 0
  }, n = gn(e) ? {
    height: window.innerHeight,
    width: window.innerWidth
  } : {
    height: e.clientHeight,
    width: e.clientWidth
  }, r = {
    x: e.scrollWidth - n.width,
    y: e.scrollHeight - n.height
  }, s = e.scrollTop <= t.y, o = e.scrollLeft <= t.x, i = e.scrollTop >= r.y, a = e.scrollLeft >= r.x;
  return {
    isTop: s,
    isLeft: o,
    isBottom: i,
    isRight: a,
    maxScroll: r,
    minScroll: t
  };
}
const Or = {
  x: 0.2,
  y: 0.2
};
function Tr(e, t, n, r, s) {
  let {
    top: o,
    left: i,
    right: a,
    bottom: l
  } = n;
  r === void 0 && (r = 10), s === void 0 && (s = Or);
  const {
    isTop: u,
    isBottom: f,
    isLeft: d,
    isRight: h
  } = vn(e), g = {
    x: 0,
    y: 0
  }, y = {
    x: 0,
    y: 0
  }, v = {
    height: t.height * s.y,
    width: t.width * s.x
  };
  return !u && o <= t.top + v.height ? (g.y = T.Backward, y.y = r * Math.abs((t.top + v.height - o) / v.height)) : !f && l >= t.bottom - v.height && (g.y = T.Forward, y.y = r * Math.abs((t.bottom - v.height - l) / v.height)), !h && a >= t.right - v.width ? (g.x = T.Forward, y.x = r * Math.abs((t.right - v.width - a) / v.width)) : !d && i <= t.left + v.width && (g.x = T.Backward, y.x = r * Math.abs((t.left + v.width - i) / v.width)), {
    direction: g,
    speed: y
  };
}
function jr(e) {
  if (e === document.scrollingElement) {
    const {
      innerWidth: o,
      innerHeight: i
    } = window;
    return {
      top: 0,
      left: 0,
      right: o,
      bottom: i,
      width: o,
      height: i
    };
  }
  const {
    top: t,
    left: n,
    right: r,
    bottom: s
  } = e.getBoundingClientRect();
  return {
    top: t,
    left: n,
    right: r,
    bottom: s,
    width: e.clientWidth,
    height: e.clientHeight
  };
}
function pn(e) {
  return e.reduce((t, n) => De(t, St(n)), G);
}
function zr(e) {
  return e.reduce((t, n) => t + fn(n), 0);
}
function Pr(e) {
  return e.reduce((t, n) => t + hn(n), 0);
}
function bn(e, t) {
  if (t === void 0 && (t = Ee), !e)
    return;
  const {
    top: n,
    left: r,
    bottom: s,
    right: o
  } = t(e);
  dn(e) && (s <= 0 || o <= 0 || n >= window.innerHeight || r >= window.innerWidth) && e.scrollIntoView({
    block: "center",
    inline: "center"
  });
}
const Br = [["x", ["left", "right"], zr], ["y", ["top", "bottom"], Pr]];
class It {
  constructor(t, n) {
    this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
    const r = dt(n), s = pn(r);
    this.rect = {
      ...t
    }, this.width = t.width, this.height = t.height;
    for (const [o, i, a] of Br)
      for (const l of i)
        Object.defineProperty(this, l, {
          get: () => {
            const u = a(r), f = s[o] - u;
            return this.rect[l] + f;
          },
          enumerable: !0
        });
    Object.defineProperty(this, "rect", {
      enumerable: !1
    });
  }
}
class ze {
  constructor(t) {
    this.target = void 0, this.listeners = [], this.removeAll = () => {
      this.listeners.forEach((n) => {
        var r;
        return (r = this.target) == null ? void 0 : r.removeEventListener(...n);
      });
    }, this.target = t;
  }
  add(t, n, r) {
    var s;
    (s = this.target) == null || s.addEventListener(t, n, r), this.listeners.push([t, n, r]);
  }
}
function $r(e) {
  const {
    EventTarget: t
  } = P(e);
  return e instanceof t ? e : Re(e);
}
function wt(e, t) {
  const n = Math.abs(e.x), r = Math.abs(e.y);
  return typeof t == "number" ? Math.sqrt(n ** 2 + r ** 2) > t : "x" in t && "y" in t ? n > t.x && r > t.y : "x" in t ? n > t.x : "y" in t ? r > t.y : !1;
}
var H;
(function(e) {
  e.Click = "click", e.DragStart = "dragstart", e.Keydown = "keydown", e.ContextMenu = "contextmenu", e.Resize = "resize", e.SelectionChange = "selectionchange", e.VisibilityChange = "visibilitychange";
})(H || (H = {}));
function Ht(e) {
  e.preventDefault();
}
function Vr(e) {
  e.stopPropagation();
}
var S;
(function(e) {
  e.Space = "Space", e.Down = "ArrowDown", e.Right = "ArrowRight", e.Left = "ArrowLeft", e.Up = "ArrowUp", e.Esc = "Escape", e.Enter = "Enter", e.Tab = "Tab";
})(S || (S = {}));
const mn = {
  start: [S.Space, S.Enter],
  cancel: [S.Esc],
  end: [S.Space, S.Enter, S.Tab]
}, Wr = (e, t) => {
  let {
    currentCoordinates: n
  } = t;
  switch (e.code) {
    case S.Right:
      return {
        ...n,
        x: n.x + 25
      };
    case S.Left:
      return {
        ...n,
        x: n.x - 25
      };
    case S.Down:
      return {
        ...n,
        y: n.y + 25
      };
    case S.Up:
      return {
        ...n,
        y: n.y - 25
      };
  }
};
class At {
  constructor(t) {
    this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = t;
    const {
      event: {
        target: n
      }
    } = t;
    this.props = t, this.listeners = new ze(Re(n)), this.windowListeners = new ze(P(n)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
  }
  attach() {
    this.handleStart(), this.windowListeners.add(H.Resize, this.handleCancel), this.windowListeners.add(H.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(H.Keydown, this.handleKeyDown));
  }
  handleStart() {
    const {
      activeNode: t,
      onStart: n
    } = this.props, r = t.node.current;
    r && bn(r), n(G);
  }
  handleKeyDown(t) {
    if (ut(t)) {
      const {
        active: n,
        context: r,
        options: s
      } = this.props, {
        keyboardCodes: o = mn,
        coordinateGetter: i = Wr,
        scrollBehavior: a = "smooth"
      } = s, {
        code: l
      } = t;
      if (o.end.includes(l)) {
        this.handleEnd(t);
        return;
      }
      if (o.cancel.includes(l)) {
        this.handleCancel(t);
        return;
      }
      const {
        collisionRect: u
      } = r.current, f = u ? {
        x: u.left,
        y: u.top
      } : G;
      this.referenceCoordinates || (this.referenceCoordinates = f);
      const d = i(t, {
        active: n,
        context: r.current,
        currentCoordinates: f
      });
      if (d) {
        const h = Ve(d, f), g = {
          x: 0,
          y: 0
        }, {
          scrollableAncestors: y
        } = r.current;
        for (const v of y) {
          const p = t.code, {
            isTop: x,
            isRight: w,
            isLeft: m,
            isBottom: R,
            maxScroll: E,
            minScroll: M
          } = vn(v), C = jr(v), D = {
            x: Math.min(p === S.Right ? C.right - C.width / 2 : C.right, Math.max(p === S.Right ? C.left : C.left + C.width / 2, d.x)),
            y: Math.min(p === S.Down ? C.bottom - C.height / 2 : C.bottom, Math.max(p === S.Down ? C.top : C.top + C.height / 2, d.y))
          }, A = p === S.Right && !w || p === S.Left && !m, L = p === S.Down && !R || p === S.Up && !x;
          if (A && D.x !== d.x) {
            const I = v.scrollLeft + h.x, K = p === S.Right && I <= E.x || p === S.Left && I >= M.x;
            if (K && !h.y) {
              v.scrollTo({
                left: I,
                behavior: a
              });
              return;
            }
            K ? g.x = v.scrollLeft - I : g.x = p === S.Right ? v.scrollLeft - E.x : v.scrollLeft - M.x, g.x && v.scrollBy({
              left: -g.x,
              behavior: a
            });
            break;
          } else if (L && D.y !== d.y) {
            const I = v.scrollTop + h.y, K = p === S.Down && I <= E.y || p === S.Up && I >= M.y;
            if (K && !h.x) {
              v.scrollTo({
                top: I,
                behavior: a
              });
              return;
            }
            K ? g.y = v.scrollTop - I : g.y = p === S.Down ? v.scrollTop - E.y : v.scrollTop - M.y, g.y && v.scrollBy({
              top: -g.y,
              behavior: a
            });
            break;
          }
        }
        this.handleMove(t, De(Ve(d, this.referenceCoordinates), g));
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
At.activators = [{
  eventName: "onKeyDown",
  handler: (e, t, n) => {
    let {
      keyboardCodes: r = mn,
      onActivation: s
    } = t, {
      active: o
    } = n;
    const {
      code: i
    } = e.nativeEvent;
    if (r.start.includes(i)) {
      const a = o.activatorNode.current;
      return a && e.target !== a ? !1 : (e.preventDefault(), s == null || s({
        event: e.nativeEvent
      }), !0);
    }
    return !1;
  }
}];
function Kt(e) {
  return !!(e && "distance" in e);
}
function _t(e) {
  return !!(e && "delay" in e);
}
class Nt {
  constructor(t, n, r) {
    var s;
    r === void 0 && (r = $r(t.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = t, this.events = n;
    const {
      event: o
    } = t, {
      target: i
    } = o;
    this.props = t, this.events = n, this.document = Re(i), this.documentListeners = new ze(this.document), this.listeners = new ze(r), this.windowListeners = new ze(P(i)), this.initialCoordinates = (s = ot(o)) != null ? s : G, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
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
    }), this.listeners.add(t.end.name, this.handleEnd), t.cancel && this.listeners.add(t.cancel.name, this.handleCancel), this.windowListeners.add(H.Resize, this.handleCancel), this.windowListeners.add(H.DragStart, Ht), this.windowListeners.add(H.VisibilityChange, this.handleCancel), this.windowListeners.add(H.ContextMenu, Ht), this.documentListeners.add(H.Keydown, this.handleKeydown), n) {
      if (r != null && r({
        event: this.props.event,
        activeNode: this.props.activeNode,
        options: this.props.options
      }))
        return this.handleStart();
      if (_t(n)) {
        this.timeoutId = setTimeout(this.handleStart, n.delay), this.handlePending(n);
        return;
      }
      if (Kt(n)) {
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
      onPending: s
    } = this.props;
    s(r, t, this.initialCoordinates, n);
  }
  handleStart() {
    const {
      initialCoordinates: t
    } = this, {
      onStart: n
    } = this.props;
    t && (this.activated = !0, this.documentListeners.add(H.Click, Vr, {
      capture: !0
    }), this.removeTextSelection(), this.documentListeners.add(H.SelectionChange, this.removeTextSelection), n(t));
  }
  handleMove(t) {
    var n;
    const {
      activated: r,
      initialCoordinates: s,
      props: o
    } = this, {
      onMove: i,
      options: {
        activationConstraint: a
      }
    } = o;
    if (!s)
      return;
    const l = (n = ot(t)) != null ? n : G, u = Ve(s, l);
    if (!r && a) {
      if (Kt(a)) {
        if (a.tolerance != null && wt(u, a.tolerance))
          return this.handleCancel();
        if (wt(u, a.distance))
          return this.handleStart();
      }
      if (_t(a) && wt(u, a.tolerance))
        return this.handleCancel();
      this.handlePending(a, u);
      return;
    }
    t.cancelable && t.preventDefault(), i(l);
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
    t.code === S.Esc && this.handleCancel();
  }
  removeTextSelection() {
    var t;
    (t = this.document.getSelection()) == null || t.removeAllRanges();
  }
}
const Fr = {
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
class Lt extends Nt {
  constructor(t) {
    const {
      event: n
    } = t, r = Re(n.target);
    super(t, Fr, r);
  }
}
Lt.activators = [{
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
const Xr = {
  move: {
    name: "mousemove"
  },
  end: {
    name: "mouseup"
  }
};
var Rt;
(function(e) {
  e[e.RightClick = 2] = "RightClick";
})(Rt || (Rt = {}));
class Yr extends Nt {
  constructor(t) {
    super(t, Xr, Re(t.event.target));
  }
}
Yr.activators = [{
  eventName: "onMouseDown",
  handler: (e, t) => {
    let {
      nativeEvent: n
    } = e, {
      onActivation: r
    } = t;
    return n.button === Rt.RightClick ? !1 : (r == null || r({
      event: n
    }), !0);
  }
}];
const Ct = {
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
class yn extends Nt {
  constructor(t) {
    super(t, Ct);
  }
  static setup() {
    return window.addEventListener(Ct.move.name, t, {
      capture: !1,
      passive: !1
    }), function() {
      window.removeEventListener(Ct.move.name, t);
    };
    function t() {
    }
  }
}
yn.activators = [{
  eventName: "onTouchStart",
  handler: (e, t) => {
    let {
      nativeEvent: n
    } = e, {
      onActivation: r
    } = t;
    const {
      touches: s
    } = n;
    return s.length > 1 ? !1 : (r == null || r({
      event: n
    }), !0);
  }
}];
var Pe;
(function(e) {
  e[e.Pointer = 0] = "Pointer", e[e.DraggableRect = 1] = "DraggableRect";
})(Pe || (Pe = {}));
var it;
(function(e) {
  e[e.TreeOrder = 0] = "TreeOrder", e[e.ReversedTreeOrder = 1] = "ReversedTreeOrder";
})(it || (it = {}));
function Ur(e) {
  let {
    acceleration: t,
    activator: n = Pe.Pointer,
    canScroll: r,
    draggingRect: s,
    enabled: o,
    interval: i = 5,
    order: a = it.TreeOrder,
    pointerCoordinates: l,
    scrollableAncestors: u,
    scrollableAncestorRects: f,
    delta: d,
    threshold: h
  } = e;
  const g = Kr({
    delta: d,
    disabled: !o
  }), [y, v] = sr(), p = c.useRef({
    x: 0,
    y: 0
  }), x = c.useRef({
    x: 0,
    y: 0
  }), w = c.useMemo(() => {
    switch (n) {
      case Pe.Pointer:
        return l ? {
          top: l.y,
          bottom: l.y,
          left: l.x,
          right: l.x
        } : null;
      case Pe.DraggableRect:
        return s;
    }
  }, [n, s, l]), m = c.useRef(null), R = c.useCallback(() => {
    const M = m.current;
    if (!M)
      return;
    const C = p.current.x * x.current.x, D = p.current.y * x.current.y;
    M.scrollBy(C, D);
  }, []), E = c.useMemo(() => a === it.TreeOrder ? [...u].reverse() : u, [a, u]);
  c.useEffect(
    () => {
      if (!o || !u.length || !w) {
        v();
        return;
      }
      for (const M of E) {
        if ((r == null ? void 0 : r(M)) === !1)
          continue;
        const C = u.indexOf(M), D = f[C];
        if (!D)
          continue;
        const {
          direction: A,
          speed: L
        } = Tr(M, D, w, t, h);
        for (const I of ["x", "y"])
          g[I][A[I]] || (L[I] = 0, A[I] = 0);
        if (L.x > 0 || L.y > 0) {
          v(), m.current = M, y(R, i), p.current = L, x.current = A;
          return;
        }
      }
      p.current = {
        x: 0,
        y: 0
      }, x.current = {
        x: 0,
        y: 0
      }, v();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      t,
      R,
      r,
      v,
      o,
      i,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(w),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(g),
      y,
      u,
      E,
      f,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(h)
    ]
  );
}
const Hr = {
  x: {
    [T.Backward]: !1,
    [T.Forward]: !1
  },
  y: {
    [T.Backward]: !1,
    [T.Forward]: !1
  }
};
function Kr(e) {
  let {
    delta: t,
    disabled: n
  } = e;
  const r = rt(t);
  return Xe((s) => {
    if (n || !r || !s)
      return Hr;
    const o = {
      x: Math.sign(t.x - r.x),
      y: Math.sign(t.y - r.y)
    };
    return {
      x: {
        [T.Backward]: s.x[T.Backward] || o.x === -1,
        [T.Forward]: s.x[T.Forward] || o.x === 1
      },
      y: {
        [T.Backward]: s.y[T.Backward] || o.y === -1,
        [T.Forward]: s.y[T.Forward] || o.y === 1
      }
    };
  }, [n, t, r]);
}
function _r(e, t) {
  const n = t != null ? e.get(t) : void 0, r = n ? n.node.current : null;
  return Xe((s) => {
    var o;
    return t == null ? null : (o = r ?? s) != null ? o : null;
  }, [r, t]);
}
function qr(e, t) {
  return c.useMemo(() => e.reduce((n, r) => {
    const {
      sensor: s
    } = r, o = s.activators.map((i) => ({
      eventName: i.eventName,
      handler: t(i.handler, r)
    }));
    return [...n, ...o];
  }, []), [e, t]);
}
var We;
(function(e) {
  e[e.Always = 0] = "Always", e[e.BeforeDragging = 1] = "BeforeDragging", e[e.WhileDragging = 2] = "WhileDragging";
})(We || (We = {}));
var Et;
(function(e) {
  e.Optimized = "optimized";
})(Et || (Et = {}));
const qt = /* @__PURE__ */ new Map();
function Gr(e, t) {
  let {
    dragging: n,
    dependencies: r,
    config: s
  } = t;
  const [o, i] = c.useState(null), {
    frequency: a,
    measure: l,
    strategy: u
  } = s, f = c.useRef(e), d = p(), h = $e(d), g = c.useCallback(function(x) {
    x === void 0 && (x = []), !h.current && i((w) => w === null ? x : w.concat(x.filter((m) => !w.includes(m))));
  }, [h]), y = c.useRef(null), v = Xe((x) => {
    if (d && !n)
      return qt;
    if (!x || x === qt || f.current !== e || o != null) {
      const w = /* @__PURE__ */ new Map();
      for (let m of e) {
        if (!m)
          continue;
        if (o && o.length > 0 && !o.includes(m.id) && m.rect.current) {
          w.set(m.id, m.rect.current);
          continue;
        }
        const R = m.node.current, E = R ? new It(l(R), R) : null;
        m.rect.current = E, E && w.set(m.id, E);
      }
      return w;
    }
    return x;
  }, [e, o, n, d, l]);
  return c.useEffect(() => {
    f.current = e;
  }, [e]), c.useEffect(
    () => {
      d || g();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, d]
  ), c.useEffect(
    () => {
      o && o.length > 0 && i(null);
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(o)]
  ), c.useEffect(
    () => {
      d || typeof a != "number" || y.current !== null || (y.current = setTimeout(() => {
        g(), y.current = null;
      }, a));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [a, d, g, ...r]
  ), {
    droppableRects: v,
    measureDroppableContainers: g,
    measuringScheduled: o != null
  };
  function p() {
    switch (u) {
      case We.Always:
        return !1;
      case We.BeforeDragging:
        return n;
      default:
        return !n;
    }
  }
}
function Ot(e, t) {
  return Xe((n) => e ? n || (typeof t == "function" ? t(e) : e) : null, [t, e]);
}
function Zr(e, t) {
  return Ot(e, t);
}
function Jr(e) {
  let {
    callback: t,
    disabled: n
  } = e;
  const r = ct(t), s = c.useMemo(() => {
    if (n || typeof window > "u" || typeof window.MutationObserver > "u")
      return;
    const {
      MutationObserver: o
    } = window;
    return new o(r);
  }, [r, n]);
  return c.useEffect(() => () => s == null ? void 0 : s.disconnect(), [s]), s;
}
function ft(e) {
  let {
    callback: t,
    disabled: n
  } = e;
  const r = ct(t), s = c.useMemo(
    () => {
      if (n || typeof window > "u" || typeof window.ResizeObserver > "u")
        return;
      const {
        ResizeObserver: o
      } = window;
      return new o(r);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n]
  );
  return c.useEffect(() => () => s == null ? void 0 : s.disconnect(), [s]), s;
}
function Qr(e) {
  return new It(Ee(e), e);
}
function Gt(e, t, n) {
  t === void 0 && (t = Qr);
  const [r, s] = c.useState(null);
  function o() {
    s((l) => {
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
  const i = Jr({
    callback(l) {
      if (e)
        for (const u of l) {
          const {
            type: f,
            target: d
          } = u;
          if (f === "childList" && d instanceof HTMLElement && d.contains(e)) {
            o();
            break;
          }
        }
    }
  }), a = ft({
    callback: o
  });
  return q(() => {
    o(), e ? (a == null || a.observe(e), i == null || i.observe(document.body, {
      childList: !0,
      subtree: !0
    })) : (a == null || a.disconnect(), i == null || i.disconnect());
  }, [e]), r;
}
function eo(e) {
  const t = Ot(e);
  return cn(e, t);
}
const Zt = [];
function to(e) {
  const t = c.useRef(e), n = Xe((r) => e ? r && r !== Zt && e && t.current && e.parentNode === t.current.parentNode ? r : dt(e) : Zt, [e]);
  return c.useEffect(() => {
    t.current = e;
  }, [e]), n;
}
function no(e) {
  const [t, n] = c.useState(null), r = c.useRef(e), s = c.useCallback((o) => {
    const i = xt(o.target);
    i && n((a) => a ? (a.set(i, St(i)), new Map(a)) : null);
  }, []);
  return c.useEffect(() => {
    const o = r.current;
    if (e !== o) {
      i(o);
      const a = e.map((l) => {
        const u = xt(l);
        return u ? (u.addEventListener("scroll", s, {
          passive: !0
        }), [u, St(u)]) : null;
      }).filter((l) => l != null);
      n(a.length ? new Map(a) : null), r.current = e;
    }
    return () => {
      i(e), i(o);
    };
    function i(a) {
      a.forEach((l) => {
        const u = xt(l);
        u == null || u.removeEventListener("scroll", s);
      });
    }
  }, [s, e]), c.useMemo(() => e.length ? t ? Array.from(t.values()).reduce((o, i) => De(o, i), G) : pn(e) : G, [e, t]);
}
function Jt(e, t) {
  t === void 0 && (t = []);
  const n = c.useRef(null);
  return c.useEffect(
    () => {
      n.current = null;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), c.useEffect(() => {
    const r = e !== G;
    r && !n.current && (n.current = e), !r && n.current && (n.current = null);
  }, [e]), n.current ? Ve(e, n.current) : G;
}
function ro(e) {
  c.useEffect(
    () => {
      if (!lt)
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
function oo(e, t) {
  return c.useMemo(() => e.reduce((n, r) => {
    let {
      eventName: s,
      handler: o
    } = r;
    return n[s] = (i) => {
      o(i, t);
    }, n;
  }, {}), [e, t]);
}
function xn(e) {
  return c.useMemo(() => e ? Ar(e) : null, [e]);
}
const Qt = [];
function so(e, t) {
  t === void 0 && (t = Ee);
  const [n] = e, r = xn(n ? P(n) : null), [s, o] = c.useState(Qt);
  function i() {
    o(() => e.length ? e.map((l) => gn(l) ? r : new It(t(l), l)) : Qt);
  }
  const a = ft({
    callback: i
  });
  return q(() => {
    a == null || a.disconnect(), i(), e.forEach((l) => a == null ? void 0 : a.observe(l));
  }, [e]), s;
}
function wn(e) {
  if (!e)
    return null;
  if (e.children.length > 1)
    return e;
  const t = e.children[0];
  return Fe(t) ? t : e;
}
function io(e) {
  let {
    measure: t
  } = e;
  const [n, r] = c.useState(null), s = c.useCallback((u) => {
    for (const {
      target: f
    } of u)
      if (Fe(f)) {
        r((d) => {
          const h = t(f);
          return d ? {
            ...d,
            width: h.width,
            height: h.height
          } : h;
        });
        break;
      }
  }, [t]), o = ft({
    callback: s
  }), i = c.useCallback((u) => {
    const f = wn(u);
    o == null || o.disconnect(), f && (o == null || o.observe(f)), r(f ? t(f) : null);
  }, [t, o]), [a, l] = nt(i);
  return c.useMemo(() => ({
    nodeRef: a,
    rect: n,
    setRef: l
  }), [n, a, l]);
}
const ao = [{
  sensor: Lt,
  options: {}
}, {
  sensor: At,
  options: {}
}], lo = {
  current: {}
}, et = {
  draggable: {
    measure: Ut
  },
  droppable: {
    measure: Ut,
    strategy: We.WhileDragging,
    frequency: Et.Optimized
  },
  dragOverlay: {
    measure: Ee
  }
};
class Be extends Map {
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
const co = {
  activatorEvent: null,
  active: null,
  activeNode: null,
  activeNodeRect: null,
  collisions: null,
  containerNodeRect: null,
  draggableNodes: /* @__PURE__ */ new Map(),
  droppableRects: /* @__PURE__ */ new Map(),
  droppableContainers: /* @__PURE__ */ new Be(),
  over: null,
  dragOverlay: {
    nodeRef: {
      current: null
    },
    rect: null,
    setRef: st
  },
  scrollableAncestors: [],
  scrollableAncestorRects: [],
  measuringConfiguration: et,
  measureDroppableContainers: st,
  windowRect: null,
  measuringScheduled: !1
}, Cn = {
  activatorEvent: null,
  activators: [],
  active: null,
  activeNodeRect: null,
  ariaDescribedById: {
    draggable: ""
  },
  dispatch: st,
  draggableNodes: /* @__PURE__ */ new Map(),
  over: null,
  measureDroppableContainers: st
}, Ue = /* @__PURE__ */ c.createContext(Cn), Dn = /* @__PURE__ */ c.createContext(co);
function uo() {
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
      containers: new Be()
    }
  };
}
function fo(e, t) {
  switch (t.type) {
    case O.DragStart:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          initialCoordinates: t.initialCoordinates,
          active: t.active
        }
      };
    case O.DragMove:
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
    case O.DragEnd:
    case O.DragCancel:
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
    case O.RegisterDroppable: {
      const {
        element: n
      } = t, {
        id: r
      } = n, s = new Be(e.droppable.containers);
      return s.set(r, n), {
        ...e,
        droppable: {
          ...e.droppable,
          containers: s
        }
      };
    }
    case O.SetDroppableDisabled: {
      const {
        id: n,
        key: r,
        disabled: s
      } = t, o = e.droppable.containers.get(n);
      if (!o || r !== o.key)
        return e;
      const i = new Be(e.droppable.containers);
      return i.set(n, {
        ...o,
        disabled: s
      }), {
        ...e,
        droppable: {
          ...e.droppable,
          containers: i
        }
      };
    }
    case O.UnregisterDroppable: {
      const {
        id: n,
        key: r
      } = t, s = e.droppable.containers.get(n);
      if (!s || r !== s.key)
        return e;
      const o = new Be(e.droppable.containers);
      return o.delete(n), {
        ...e,
        droppable: {
          ...e.droppable,
          containers: o
        }
      };
    }
    default:
      return e;
  }
}
function ho(e) {
  let {
    disabled: t
  } = e;
  const {
    active: n,
    activatorEvent: r,
    draggableNodes: s
  } = c.useContext(Ue), o = rt(r), i = rt(n == null ? void 0 : n.id);
  return c.useEffect(() => {
    if (!t && !r && o && i != null) {
      if (!ut(o) || document.activeElement === o.target)
        return;
      const a = s.get(i);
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
          const d = lr(f);
          if (d) {
            d.focus();
            break;
          }
        }
      });
    }
  }, [r, t, s, i, o]), null;
}
function Sn(e, t) {
  let {
    transform: n,
    ...r
  } = t;
  return e != null && e.length ? e.reduce((s, o) => o({
    transform: s,
    ...r
  }), n) : n;
}
function go(e) {
  return c.useMemo(
    () => ({
      draggable: {
        ...et.draggable,
        ...e == null ? void 0 : e.draggable
      },
      droppable: {
        ...et.droppable,
        ...e == null ? void 0 : e.droppable
      },
      dragOverlay: {
        ...et.dragOverlay,
        ...e == null ? void 0 : e.dragOverlay
      }
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e == null ? void 0 : e.draggable, e == null ? void 0 : e.droppable, e == null ? void 0 : e.dragOverlay]
  );
}
function vo(e) {
  let {
    activeNode: t,
    measure: n,
    initialRect: r,
    config: s = !0
  } = e;
  const o = c.useRef(!1), {
    x: i,
    y: a
  } = typeof s == "boolean" ? {
    x: s,
    y: s
  } : s;
  q(() => {
    if (!i && !a || !t) {
      o.current = !1;
      return;
    }
    if (o.current || !r)
      return;
    const u = t == null ? void 0 : t.node.current;
    if (!u || u.isConnected === !1)
      return;
    const f = n(u), d = cn(f, r);
    if (i || (d.x = 0), a || (d.y = 0), o.current = !0, Math.abs(d.x) > 0 || Math.abs(d.y) > 0) {
      const h = dn(u);
      h && h.scrollBy({
        top: d.y,
        left: d.x
      });
    }
  }, [t, i, a, r, n]);
}
const ht = /* @__PURE__ */ c.createContext({
  ...G,
  scaleX: 1,
  scaleY: 1
});
var ge;
(function(e) {
  e[e.Uninitialized = 0] = "Uninitialized", e[e.Initializing = 1] = "Initializing", e[e.Initialized = 2] = "Initialized";
})(ge || (ge = {}));
const po = /* @__PURE__ */ c.memo(function(t) {
  var n, r, s, o;
  let {
    id: i,
    accessibility: a,
    autoScroll: l = !0,
    children: u,
    sensors: f = ao,
    collisionDetection: d = Sr,
    measuring: h,
    modifiers: g,
    ...y
  } = t;
  const v = c.useReducer(fo, void 0, uo), [p, x] = v, [w, m] = gr(), [R, E] = c.useState(ge.Uninitialized), M = R === ge.Initialized, {
    draggable: {
      active: C,
      nodes: D,
      translate: A
    },
    droppable: {
      containers: L
    }
  } = p, I = C != null ? D.get(C) : null, K = c.useRef({
    initial: null,
    translated: null
  }), _ = c.useMemo(() => {
    var z;
    return C != null ? {
      id: C,
      // It's possible for the active node to unmount while dragging
      data: (z = I == null ? void 0 : I.data) != null ? z : lo,
      rect: K
    } : null;
  }, [C, I]), Z = c.useRef(null), [Me, He] = c.useState(null), [V, Ke] = c.useState(null), te = $e(y, Object.values(y)), ke = Ye("DndDescribedBy", i), _e = c.useMemo(() => L.getEnabled(), [L]), B = go(h), {
    droppableRects: ne,
    measureDroppableContainers: ve,
    measuringScheduled: Ie
  } = Gr(_e, {
    dragging: M,
    dependencies: [A.x, A.y],
    config: B.droppable
  }), Y = _r(D, C), qe = c.useMemo(() => V ? ot(V) : null, [V]), ae = Wn(), re = Zr(Y, B.draggable.measure);
  vo({
    activeNode: C != null ? D.get(C) : null,
    config: ae.layoutShiftCompensation,
    initialRect: re,
    measure: B.draggable.measure
  });
  const k = Gt(Y, B.draggable.measure, re), Ae = Gt(Y ? Y.parentElement : null), J = c.useRef({
    activatorEvent: null,
    active: null,
    activeNode: Y,
    collisionRect: null,
    collisions: null,
    droppableRects: ne,
    draggableNodes: D,
    draggingNode: null,
    draggingNodeRect: null,
    droppableContainers: L,
    over: null,
    scrollableAncestors: [],
    scrollAdjustedTranslate: null
  }), be = L.getNodeFor((n = J.current.over) == null ? void 0 : n.id), oe = io({
    measure: B.dragOverlay.measure
  }), me = (r = oe.nodeRef.current) != null ? r : Y, ye = M ? (s = oe.rect) != null ? s : k : null, Tt = !!(oe.nodeRef.current && oe.rect), jt = eo(Tt ? null : k), gt = xn(me ? P(me) : null), le = to(M ? be ?? Y : null), Ge = so(le), Ze = Sn(g, {
    transform: {
      x: A.x - jt.x,
      y: A.y - jt.y,
      scaleX: 1,
      scaleY: 1
    },
    activatorEvent: V,
    active: _,
    activeNodeRect: k,
    containerNodeRect: Ae,
    draggingNodeRect: ye,
    over: J.current.over,
    overlayNodeRect: oe.rect,
    scrollableAncestors: le,
    scrollableAncestorRects: Ge,
    windowRect: gt
  }), zt = qe ? De(qe, A) : null, Pt = no(le), Tn = Jt(Pt), jn = Jt(Pt, [k]), xe = De(Ze, Tn), we = ye ? Mr(ye, Ze) : null, Ne = _ && we ? d({
    active: _,
    collisionRect: we,
    droppableRects: ne,
    droppableContainers: _e,
    pointerCoordinates: zt
  }) : null, Bt = ln(Ne, "id"), [ce, $t] = c.useState(null), zn = Tt ? Ze : De(Ze, jn), Pn = Rr(zn, (o = ce == null ? void 0 : ce.rect) != null ? o : null, k), vt = c.useRef(null), Vt = c.useCallback(
    (z, W) => {
      let {
        sensor: F,
        options: ue
      } = W;
      if (Z.current == null)
        return;
      const U = D.get(Z.current);
      if (!U)
        return;
      const X = z.nativeEvent, Q = new F({
        active: Z.current,
        activeNode: U,
        event: X,
        options: ue,
        // Sensors need to be instantiated with refs for arguments that change over time
        // otherwise they are frozen in time with the stale arguments
        context: J,
        onAbort(j) {
          if (!D.get(j))
            return;
          const {
            onDragAbort: ee
          } = te.current, se = {
            id: j
          };
          ee == null || ee(se), w({
            type: "onDragAbort",
            event: se
          });
        },
        onPending(j, de, ee, se) {
          if (!D.get(j))
            return;
          const {
            onDragPending: Oe
          } = te.current, fe = {
            id: j,
            constraint: de,
            initialCoordinates: ee,
            offset: se
          };
          Oe == null || Oe(fe), w({
            type: "onDragPending",
            event: fe
          });
        },
        onStart(j) {
          const de = Z.current;
          if (de == null)
            return;
          const ee = D.get(de);
          if (!ee)
            return;
          const {
            onDragStart: se
          } = te.current, Le = {
            activatorEvent: X,
            active: {
              id: de,
              data: ee.data,
              rect: K
            }
          };
          je.unstable_batchedUpdates(() => {
            se == null || se(Le), E(ge.Initializing), x({
              type: O.DragStart,
              initialCoordinates: j,
              active: de
            }), w({
              type: "onDragStart",
              event: Le
            }), He(vt.current), Ke(X);
          });
        },
        onMove(j) {
          x({
            type: O.DragMove,
            coordinates: j
          });
        },
        onEnd: Ce(O.DragEnd),
        onCancel: Ce(O.DragCancel)
      });
      vt.current = Q;
      function Ce(j) {
        return async function() {
          const {
            active: ee,
            collisions: se,
            over: Le,
            scrollAdjustedTranslate: Oe
          } = J.current;
          let fe = null;
          if (ee && Oe) {
            const {
              cancelDrop: Te
            } = te.current;
            fe = {
              activatorEvent: X,
              active: ee,
              collisions: se,
              delta: Oe,
              over: Le
            }, j === O.DragEnd && typeof Te == "function" && await Promise.resolve(Te(fe)) && (j = O.DragCancel);
          }
          Z.current = null, je.unstable_batchedUpdates(() => {
            x({
              type: j
            }), E(ge.Uninitialized), $t(null), He(null), Ke(null), vt.current = null;
            const Te = j === O.DragEnd ? "onDragEnd" : "onDragCancel";
            if (fe) {
              const pt = te.current[Te];
              pt == null || pt(fe), w({
                type: Te,
                event: fe
              });
            }
          });
        };
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [D]
  ), Bn = c.useCallback((z, W) => (F, ue) => {
    const U = F.nativeEvent, X = D.get(ue);
    if (
      // Another sensor is already instantiating
      Z.current !== null || // No active draggable
      !X || // Event has already been captured
      U.dndKit || U.defaultPrevented
    )
      return;
    const Q = {
      active: X
    };
    z(F, W.options, Q) === !0 && (U.dndKit = {
      capturedBy: W.sensor
    }, Z.current = ue, Vt(F, W));
  }, [D, Vt]), Wt = qr(f, Bn);
  ro(f), q(() => {
    k && R === ge.Initializing && E(ge.Initialized);
  }, [k, R]), c.useEffect(
    () => {
      const {
        onDragMove: z
      } = te.current, {
        active: W,
        activatorEvent: F,
        collisions: ue,
        over: U
      } = J.current;
      if (!W || !F)
        return;
      const X = {
        active: W,
        activatorEvent: F,
        collisions: ue,
        delta: {
          x: xe.x,
          y: xe.y
        },
        over: U
      };
      je.unstable_batchedUpdates(() => {
        z == null || z(X), w({
          type: "onDragMove",
          event: X
        });
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [xe.x, xe.y]
  ), c.useEffect(
    () => {
      const {
        active: z,
        activatorEvent: W,
        collisions: F,
        droppableContainers: ue,
        scrollAdjustedTranslate: U
      } = J.current;
      if (!z || Z.current == null || !W || !U)
        return;
      const {
        onDragOver: X
      } = te.current, Q = ue.get(Bt), Ce = Q && Q.rect.current ? {
        id: Q.id,
        rect: Q.rect.current,
        data: Q.data,
        disabled: Q.disabled
      } : null, j = {
        active: z,
        activatorEvent: W,
        collisions: F,
        delta: {
          x: U.x,
          y: U.y
        },
        over: Ce
      };
      je.unstable_batchedUpdates(() => {
        $t(Ce), X == null || X(j), w({
          type: "onDragOver",
          event: j
        });
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [Bt]
  ), q(() => {
    J.current = {
      activatorEvent: V,
      active: _,
      activeNode: Y,
      collisionRect: we,
      collisions: Ne,
      droppableRects: ne,
      draggableNodes: D,
      draggingNode: me,
      draggingNodeRect: ye,
      droppableContainers: L,
      over: ce,
      scrollableAncestors: le,
      scrollAdjustedTranslate: xe
    }, K.current = {
      initial: ye,
      translated: we
    };
  }, [_, Y, Ne, we, D, me, ye, ne, L, ce, le, xe]), Ur({
    ...ae,
    delta: A,
    draggingRect: we,
    pointerCoordinates: zt,
    scrollableAncestors: le,
    scrollableAncestorRects: Ge
  });
  const $n = c.useMemo(() => ({
    active: _,
    activeNode: Y,
    activeNodeRect: k,
    activatorEvent: V,
    collisions: Ne,
    containerNodeRect: Ae,
    dragOverlay: oe,
    draggableNodes: D,
    droppableContainers: L,
    droppableRects: ne,
    over: ce,
    measureDroppableContainers: ve,
    scrollableAncestors: le,
    scrollableAncestorRects: Ge,
    measuringConfiguration: B,
    measuringScheduled: Ie,
    windowRect: gt
  }), [_, Y, k, V, Ne, Ae, oe, D, L, ne, ce, ve, le, Ge, B, Ie, gt]), Vn = c.useMemo(() => ({
    activatorEvent: V,
    activators: Wt,
    active: _,
    activeNodeRect: k,
    ariaDescribedById: {
      draggable: ke
    },
    dispatch: x,
    draggableNodes: D,
    over: ce,
    measureDroppableContainers: ve
  }), [V, Wt, _, k, x, ke, D, ce, ve]);
  return N.createElement(on.Provider, {
    value: m
  }, N.createElement(Ue.Provider, {
    value: Vn
  }, N.createElement(Dn.Provider, {
    value: $n
  }, N.createElement(ht.Provider, {
    value: Pn
  }, u)), N.createElement(ho, {
    disabled: (a == null ? void 0 : a.restoreFocus) === !1
  })), N.createElement(br, {
    ...a,
    hiddenTextDescribedById: ke
  }));
  function Wn() {
    const z = (Me == null ? void 0 : Me.autoScrollEnabled) === !1, W = typeof l == "object" ? l.enabled === !1 : l === !1, F = M && !z && !W;
    return typeof l == "object" ? {
      ...l,
      enabled: F
    } : {
      enabled: F
    };
  }
}), bo = /* @__PURE__ */ c.createContext(null), en = "button", mo = "Draggable";
function yo(e) {
  let {
    id: t,
    data: n,
    disabled: r = !1,
    attributes: s
  } = e;
  const o = Ye(mo), {
    activators: i,
    activatorEvent: a,
    active: l,
    activeNodeRect: u,
    ariaDescribedById: f,
    draggableNodes: d,
    over: h
  } = c.useContext(Ue), {
    role: g = en,
    roleDescription: y = "draggable",
    tabIndex: v = 0
  } = s ?? {}, p = (l == null ? void 0 : l.id) === t, x = c.useContext(p ? ht : bo), [w, m] = nt(), [R, E] = nt(), M = oo(i, t), C = $e(n);
  q(
    () => (d.set(t, {
      id: t,
      key: o,
      node: w,
      activatorNode: R,
      data: C
    }), () => {
      const A = d.get(t);
      A && A.key === o && d.delete(t);
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [d, t]
  );
  const D = c.useMemo(() => ({
    role: g,
    tabIndex: v,
    "aria-disabled": r,
    "aria-pressed": p && g === en ? !0 : void 0,
    "aria-roledescription": y,
    "aria-describedby": f.draggable
  }), [r, g, v, p, y, f.draggable]);
  return {
    active: l,
    activatorEvent: a,
    activeNodeRect: u,
    attributes: D,
    isDragging: p,
    listeners: r ? void 0 : M,
    node: w,
    over: h,
    setNodeRef: m,
    setActivatorNodeRef: E,
    transform: x
  };
}
function Rn() {
  return c.useContext(Dn);
}
const xo = "Droppable", wo = {
  timeout: 25
};
function Co(e) {
  let {
    data: t,
    disabled: n = !1,
    id: r,
    resizeObserverConfig: s
  } = e;
  const o = Ye(xo), {
    active: i,
    dispatch: a,
    over: l,
    measureDroppableContainers: u
  } = c.useContext(Ue), f = c.useRef({
    disabled: n
  }), d = c.useRef(!1), h = c.useRef(null), g = c.useRef(null), {
    disabled: y,
    updateMeasurementsFor: v,
    timeout: p
  } = {
    ...wo,
    ...s
  }, x = $e(v ?? r), w = c.useCallback(
    () => {
      if (!d.current) {
        d.current = !0;
        return;
      }
      g.current != null && clearTimeout(g.current), g.current = setTimeout(() => {
        u(Array.isArray(x.current) ? x.current : [x.current]), g.current = null;
      }, p);
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [p]
  ), m = ft({
    callback: w,
    disabled: y || !i
  }), R = c.useCallback((D, A) => {
    m && (A && (m.unobserve(A), d.current = !1), D && m.observe(D));
  }, [m]), [E, M] = nt(R), C = $e(t);
  return c.useEffect(() => {
    !m || !E.current || (m.disconnect(), d.current = !1, m.observe(E.current));
  }, [E, m]), c.useEffect(
    () => (a({
      type: O.RegisterDroppable,
      element: {
        id: r,
        key: o,
        disabled: n,
        node: E,
        rect: h,
        data: C
      }
    }), () => a({
      type: O.UnregisterDroppable,
      key: o,
      id: r
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r]
  ), c.useEffect(() => {
    n !== f.current.disabled && (a({
      type: O.SetDroppableDisabled,
      id: r,
      key: o,
      disabled: n
    }), f.current.disabled = n);
  }, [r, o, n, a]), {
    active: i,
    rect: h,
    isOver: (l == null ? void 0 : l.id) === r,
    node: E,
    over: l,
    setNodeRef: M
  };
}
function Do(e) {
  let {
    animation: t,
    children: n
  } = e;
  const [r, s] = c.useState(null), [o, i] = c.useState(null), a = rt(n);
  return !n && !r && a && s(a), q(() => {
    if (!o)
      return;
    const l = r == null ? void 0 : r.key, u = r == null ? void 0 : r.props.id;
    if (l == null || u == null) {
      s(null);
      return;
    }
    Promise.resolve(t(u, o)).then(() => {
      s(null);
    });
  }, [t, r, o]), N.createElement(N.Fragment, null, n, r ? c.cloneElement(r, {
    ref: i
  }) : null);
}
const So = {
  x: 0,
  y: 0,
  scaleX: 1,
  scaleY: 1
};
function Ro(e) {
  let {
    children: t
  } = e;
  return N.createElement(Ue.Provider, {
    value: Cn
  }, N.createElement(ht.Provider, {
    value: So
  }, t));
}
const Eo = {
  position: "fixed",
  touchAction: "none"
}, Mo = (e) => ut(e) ? "transform 250ms ease" : void 0, ko = /* @__PURE__ */ c.forwardRef((e, t) => {
  let {
    as: n,
    activatorEvent: r,
    adjustScale: s,
    children: o,
    className: i,
    rect: a,
    style: l,
    transform: u,
    transition: f = Mo
  } = e;
  if (!a)
    return null;
  const d = s ? u : {
    ...u,
    scaleX: 1,
    scaleY: 1
  }, h = {
    ...Eo,
    width: a.width,
    height: a.height,
    top: a.top,
    left: a.left,
    transform: pe.Transform.toString(d),
    transformOrigin: s && r ? yr(r, a) : void 0,
    transition: typeof f == "function" ? f(r) : f,
    ...l
  };
  return N.createElement(n, {
    className: i,
    style: h,
    ref: t
  }, o);
}), Io = (e) => (t) => {
  let {
    active: n,
    dragOverlay: r
  } = t;
  const s = {}, {
    styles: o,
    className: i
  } = e;
  if (o != null && o.active)
    for (const [a, l] of Object.entries(o.active))
      l !== void 0 && (s[a] = n.node.style.getPropertyValue(a), n.node.style.setProperty(a, l));
  if (o != null && o.dragOverlay)
    for (const [a, l] of Object.entries(o.dragOverlay))
      l !== void 0 && r.node.style.setProperty(a, l);
  return i != null && i.active && n.node.classList.add(i.active), i != null && i.dragOverlay && r.node.classList.add(i.dragOverlay), function() {
    for (const [l, u] of Object.entries(s))
      n.node.style.setProperty(l, u);
    i != null && i.active && n.node.classList.remove(i.active);
  };
}, Ao = (e) => {
  let {
    transform: {
      initial: t,
      final: n
    }
  } = e;
  return [{
    transform: pe.Transform.toString(t)
  }, {
    transform: pe.Transform.toString(n)
  }];
}, No = {
  duration: 250,
  easing: "ease",
  keyframes: Ao,
  sideEffects: /* @__PURE__ */ Io({
    styles: {
      active: {
        opacity: "0"
      }
    }
  })
};
function Lo(e) {
  let {
    config: t,
    draggableNodes: n,
    droppableContainers: r,
    measuringConfiguration: s
  } = e;
  return ct((o, i) => {
    if (t === null)
      return;
    const a = n.get(o);
    if (!a)
      return;
    const l = a.node.current;
    if (!l)
      return;
    const u = wn(i);
    if (!u)
      return;
    const {
      transform: f
    } = P(i).getComputedStyle(i), d = un(f);
    if (!d)
      return;
    const h = typeof t == "function" ? t : Oo(t);
    return bn(l, s.draggable.measure), h({
      active: {
        id: o,
        data: a.data,
        node: l,
        rect: s.draggable.measure(l)
      },
      draggableNodes: n,
      dragOverlay: {
        node: i,
        rect: s.dragOverlay.measure(u)
      },
      droppableContainers: r,
      measuringConfiguration: s,
      transform: d
    });
  });
}
function Oo(e) {
  const {
    duration: t,
    easing: n,
    sideEffects: r,
    keyframes: s
  } = {
    ...No,
    ...e
  };
  return (o) => {
    let {
      active: i,
      dragOverlay: a,
      transform: l,
      ...u
    } = o;
    if (!t)
      return;
    const f = {
      x: a.rect.left - i.rect.left,
      y: a.rect.top - i.rect.top
    }, d = {
      scaleX: l.scaleX !== 1 ? i.rect.width * l.scaleX / a.rect.width : 1,
      scaleY: l.scaleY !== 1 ? i.rect.height * l.scaleY / a.rect.height : 1
    }, h = {
      x: l.x - f.x,
      y: l.y - f.y,
      ...d
    }, g = s({
      ...u,
      active: i,
      dragOverlay: a,
      transform: {
        initial: l,
        final: h
      }
    }), [y] = g, v = g[g.length - 1];
    if (JSON.stringify(y) === JSON.stringify(v))
      return;
    const p = r == null ? void 0 : r({
      active: i,
      dragOverlay: a,
      ...u
    }), x = a.node.animate(g, {
      duration: t,
      easing: n,
      fill: "forwards"
    });
    return new Promise((w) => {
      x.onfinish = () => {
        p == null || p(), w();
      };
    });
  };
}
let tn = 0;
function To(e) {
  return c.useMemo(() => {
    if (e != null)
      return tn++, tn;
  }, [e]);
}
const jo = /* @__PURE__ */ N.memo((e) => {
  let {
    adjustScale: t = !1,
    children: n,
    dropAnimation: r,
    style: s,
    transition: o,
    modifiers: i,
    wrapperElement: a = "div",
    className: l,
    zIndex: u = 999
  } = e;
  const {
    activatorEvent: f,
    active: d,
    activeNodeRect: h,
    containerNodeRect: g,
    draggableNodes: y,
    droppableContainers: v,
    dragOverlay: p,
    over: x,
    measuringConfiguration: w,
    scrollableAncestors: m,
    scrollableAncestorRects: R,
    windowRect: E
  } = Rn(), M = c.useContext(ht), C = To(d == null ? void 0 : d.id), D = Sn(i, {
    activatorEvent: f,
    active: d,
    activeNodeRect: h,
    containerNodeRect: g,
    draggingNodeRect: p.rect,
    over: x,
    overlayNodeRect: p.rect,
    scrollableAncestors: m,
    scrollableAncestorRects: R,
    transform: M,
    windowRect: E
  }), A = Ot(h), L = Lo({
    config: r,
    draggableNodes: y,
    droppableContainers: v,
    measuringConfiguration: w
  }), I = A ? p.setRef : void 0;
  return N.createElement(Ro, null, N.createElement(Do, {
    animation: L
  }, d && C ? N.createElement(ko, {
    key: C,
    id: d.id,
    ref: I,
    as: a,
    activatorEvent: f,
    adjustScale: t,
    className: l,
    transition: o,
    rect: A,
    style: {
      zIndex: u,
      ...s
    },
    transform: D
  }, n) : null));
});
function En(e, t, n) {
  const r = e.slice();
  return r.splice(n < 0 ? r.length + n : n, 0, r.splice(t, 1)[0]), r;
}
function zo(e, t) {
  return e.reduce((n, r, s) => {
    const o = t.get(r);
    return o && (n[s] = o), n;
  }, Array(e.length));
}
function Qe(e) {
  return e !== null && e >= 0;
}
function Po(e, t) {
  if (e === t)
    return !0;
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
function Bo(e) {
  return typeof e == "boolean" ? {
    draggable: e,
    droppable: e
  } : e;
}
const Mn = (e) => {
  let {
    rects: t,
    activeIndex: n,
    overIndex: r,
    index: s
  } = e;
  const o = En(t, r, n), i = t[s], a = o[s];
  return !a || !i ? null : {
    x: a.left - i.left,
    y: a.top - i.top,
    scaleX: a.width / i.width,
    scaleY: a.height / i.height
  };
}, kn = "Sortable", In = /* @__PURE__ */ N.createContext({
  activeIndex: -1,
  containerId: kn,
  disableTransforms: !1,
  items: [],
  overIndex: -1,
  useDragOverlay: !1,
  sortedRects: [],
  strategy: Mn,
  disabled: {
    draggable: !1,
    droppable: !1
  }
});
function $o(e) {
  let {
    children: t,
    id: n,
    items: r,
    strategy: s = Mn,
    disabled: o = !1
  } = e;
  const {
    active: i,
    dragOverlay: a,
    droppableRects: l,
    over: u,
    measureDroppableContainers: f
  } = Rn(), d = Ye(kn, n), h = a.rect !== null, g = c.useMemo(() => r.map((M) => typeof M == "object" && "id" in M ? M.id : M), [r]), y = i != null, v = i ? g.indexOf(i.id) : -1, p = u ? g.indexOf(u.id) : -1, x = c.useRef(g), w = !Po(g, x.current), m = p !== -1 && v === -1 || w, R = Bo(o);
  q(() => {
    w && y && f(g);
  }, [w, g, y, f]), c.useEffect(() => {
    x.current = g;
  }, [g]);
  const E = c.useMemo(
    () => ({
      activeIndex: v,
      containerId: d,
      disabled: R,
      disableTransforms: m,
      items: g,
      overIndex: p,
      useDragOverlay: h,
      sortedRects: zo(g, l),
      strategy: s
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [v, d, R.draggable, R.droppable, m, g, p, l, h, s]
  );
  return N.createElement(In.Provider, {
    value: E
  }, t);
}
const Vo = (e) => {
  let {
    id: t,
    items: n,
    activeIndex: r,
    overIndex: s
  } = e;
  return En(n, r, s).indexOf(t);
}, Wo = (e) => {
  let {
    containerId: t,
    isSorting: n,
    wasDragging: r,
    index: s,
    items: o,
    newIndex: i,
    previousItems: a,
    previousContainerId: l,
    transition: u
  } = e;
  return !u || !r || a !== o && s === i ? !1 : n ? !0 : i !== s && t === l;
}, Fo = {
  duration: 200,
  easing: "ease"
}, An = "transform", Xo = /* @__PURE__ */ pe.Transition.toString({
  property: An,
  duration: 0,
  easing: "linear"
}), Yo = {
  roleDescription: "sortable"
};
function Uo(e) {
  let {
    disabled: t,
    index: n,
    node: r,
    rect: s
  } = e;
  const [o, i] = c.useState(null), a = c.useRef(n);
  return q(() => {
    if (!t && n !== a.current && r.current) {
      const l = s.current;
      if (l) {
        const u = Ee(r.current, {
          ignoreTransform: !0
        }), f = {
          x: l.left - u.left,
          y: l.top - u.top,
          scaleX: l.width / u.width,
          scaleY: l.height / u.height
        };
        (f.x || f.y) && i(f);
      }
    }
    n !== a.current && (a.current = n);
  }, [t, n, r, s]), c.useEffect(() => {
    o && i(null);
  }, [o]), o;
}
function Ho(e) {
  let {
    animateLayoutChanges: t = Wo,
    attributes: n,
    disabled: r,
    data: s,
    getNewIndex: o = Vo,
    id: i,
    strategy: a,
    resizeObserverConfig: l,
    transition: u = Fo
  } = e;
  const {
    items: f,
    containerId: d,
    activeIndex: h,
    disabled: g,
    disableTransforms: y,
    sortedRects: v,
    overIndex: p,
    useDragOverlay: x,
    strategy: w
  } = c.useContext(In), m = Ko(r, g), R = f.indexOf(i), E = c.useMemo(() => ({
    sortable: {
      containerId: d,
      index: R,
      items: f
    },
    ...s
  }), [d, s, R, f]), M = c.useMemo(() => f.slice(f.indexOf(i)), [f, i]), {
    rect: C,
    node: D,
    isOver: A,
    setNodeRef: L
  } = Co({
    id: i,
    data: E,
    disabled: m.droppable,
    resizeObserverConfig: {
      updateMeasurementsFor: M,
      ...l
    }
  }), {
    active: I,
    activatorEvent: K,
    activeNodeRect: _,
    attributes: Z,
    setNodeRef: Me,
    listeners: He,
    isDragging: V,
    over: Ke,
    setActivatorNodeRef: te,
    transform: ke
  } = yo({
    id: i,
    data: E,
    attributes: {
      ...Yo,
      ...n
    },
    disabled: m.draggable
  }), _e = or(L, Me), B = !!I, ne = B && !y && Qe(h) && Qe(p), ve = !x && V, Ie = ve && ne ? ke : null, qe = ne ? Ie ?? (a ?? w)({
    rects: v,
    activeNodeRect: _,
    activeIndex: h,
    overIndex: p,
    index: R
  }) : null, ae = Qe(h) && Qe(p) ? o({
    id: i,
    items: f,
    activeIndex: h,
    overIndex: p
  }) : R, re = I == null ? void 0 : I.id, k = c.useRef({
    activeId: re,
    items: f,
    newIndex: ae,
    containerId: d
  }), Ae = f !== k.current.items, J = t({
    active: I,
    containerId: d,
    isDragging: V,
    isSorting: B,
    id: i,
    index: R,
    items: f,
    newIndex: k.current.newIndex,
    previousItems: k.current.items,
    previousContainerId: k.current.containerId,
    transition: u,
    wasDragging: k.current.activeId != null
  }), be = Uo({
    disabled: !J,
    index: R,
    node: D,
    rect: C
  });
  return c.useEffect(() => {
    B && k.current.newIndex !== ae && (k.current.newIndex = ae), d !== k.current.containerId && (k.current.containerId = d), f !== k.current.items && (k.current.items = f);
  }, [B, ae, d, f]), c.useEffect(() => {
    if (re === k.current.activeId)
      return;
    if (re != null && k.current.activeId == null) {
      k.current.activeId = re;
      return;
    }
    const me = setTimeout(() => {
      k.current.activeId = re;
    }, 50);
    return () => clearTimeout(me);
  }, [re]), {
    active: I,
    activeIndex: h,
    attributes: Z,
    data: E,
    rect: C,
    index: R,
    newIndex: ae,
    items: f,
    isOver: A,
    isSorting: B,
    isDragging: V,
    listeners: He,
    node: D,
    overIndex: p,
    over: Ke,
    setNodeRef: _e,
    setActivatorNodeRef: te,
    setDroppableNodeRef: L,
    setDraggableNodeRef: Me,
    transform: be ?? qe,
    transition: oe()
  };
  function oe() {
    if (
      // Temporarily disable transitions for a single frame to set up derived transforms
      be || // Or to prevent items jumping to back to their "new" position when items change
      Ae && k.current.newIndex === R
    )
      return Xo;
    if (!(ve && !ut(K) || !u) && (B || J))
      return pe.Transition.toString({
        ...u,
        property: An
      });
  }
}
function Ko(e, t) {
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
function at(e) {
  if (!e)
    return !1;
  const t = e.data.current;
  return !!(t && "sortable" in t && typeof t.sortable == "object" && "containerId" in t.sortable && "items" in t.sortable && "index" in t.sortable);
}
const _o = [S.Down, S.Right, S.Up, S.Left], qo = (e, t) => {
  let {
    context: {
      active: n,
      collisionRect: r,
      droppableRects: s,
      droppableContainers: o,
      over: i,
      scrollableAncestors: a
    }
  } = t;
  if (_o.includes(e.code)) {
    if (e.preventDefault(), !n || !r)
      return;
    const l = [];
    o.getEnabled().forEach((d) => {
      if (!d || d != null && d.disabled)
        return;
      const h = s.get(d.id);
      if (h)
        switch (e.code) {
          case S.Down:
            r.top < h.top && l.push(d);
            break;
          case S.Up:
            r.top > h.top && l.push(d);
            break;
          case S.Left:
            r.left > h.left && l.push(d);
            break;
          case S.Right:
            r.left < h.left && l.push(d);
            break;
        }
    });
    const u = Cr({
      collisionRect: r,
      droppableRects: s,
      droppableContainers: l
    });
    let f = ln(u, "id");
    if (f === (i == null ? void 0 : i.id) && u.length > 1 && (f = u[1].id), f != null) {
      const d = o.get(n.id), h = o.get(f), g = h ? s.get(h.id) : null, y = h == null ? void 0 : h.node.current;
      if (y && g && d && h) {
        const p = dt(y).some((M, C) => a[C] !== M), x = Nn(d, h), w = Go(d, h), m = p || !x ? {
          x: 0,
          y: 0
        } : {
          x: w ? r.width - g.width : 0,
          y: w ? r.height - g.height : 0
        }, R = {
          x: g.left,
          y: g.top
        };
        return m.x && m.y ? R : Ve(R, m);
      }
    }
  }
};
function Nn(e, t) {
  return !at(e) || !at(t) ? !1 : e.data.current.sortable.containerId === t.data.current.sortable.containerId;
}
function Go(e, t) {
  return !at(e) || !at(t) || !Nn(e, t) ? !1 : e.data.current.sortable.index < t.data.current.sortable.index;
}
const Ln = { xs: "col-span-1 row-span-1", s: "col-span-1 row-span-2", w: "col-span-2 row-span-2", t: "col-span-1 row-span-4", l: "col-span-2 row-span-4" }, Zo = { xs: "1×½", s: "1×1", w: "2×1", t: "1×2", l: "2×2" }, On = "grid grid-flow-dense grid-cols-2 gap-3 @2xl:grid-cols-4 @5xl:grid-cols-6";
function os({ keys: e, sizeOf: t, renderTile: n, editing: r, className: s }) {
  return r ? /* @__PURE__ */ b.jsx(Jo, { keys: e, sizeOf: t, renderTile: n, editing: r, className: s }) : /* @__PURE__ */ b.jsx("ul", { className: tt(On, s), style: { gridAutoRows: "68px" }, children: e.map((o) => /* @__PURE__ */ b.jsx("li", { className: tt(Ln[t(o)], "min-h-0 min-w-0"), children: n(o, t(o)) }, o)) });
}
function Jo({ keys: e, sizeOf: t, renderTile: n, editing: r, className: s }) {
  const { setDragActive: o } = Yn(), [i, a] = c.useState(null), l = mr(
    yt(Lt, { activationConstraint: { distance: 4 } }),
    yt(yn, { activationConstraint: { delay: 220, tolerance: 8 } }),
    yt(At, { coordinateGetter: qo })
  );
  return c.useEffect(() => () => o == null ? void 0 : o(!1), [o]), /* @__PURE__ */ b.jsxs(
    po,
    {
      sensors: l,
      collisionDetection: wr,
      onDragStart: (u) => {
        a(String(u.active.id));
      },
      onDragOver: (u) => u.over && u.active.id !== u.over.id && r.onMoveOnto(String(u.active.id), String(u.over.id)),
      onDragEnd: () => {
        a(null);
      },
      onDragCancel: () => {
        a(null);
      },
      accessibility: { screenReaderInstructions: { draggable: "To move a tile, press Space, use the arrow keys, then press Space again to drop it. Escape cancels." } },
      children: [
        /* @__PURE__ */ b.jsx($o, { items: e, strategy: () => null, children: /* @__PURE__ */ b.jsx("ul", { className: tt(On, s), style: { gridAutoRows: "68px" }, children: e.map((u, f) => /* @__PURE__ */ b.jsx(Qo, { id: u, size: t(u), first: f === 0, last: f === e.length - 1, editing: r, dragging: i === u, children: n(u, t(u)) }, u)) }) }),
        /* @__PURE__ */ b.jsx(jo, { dropAnimation: { duration: 180, easing: "cubic-bezier(.2,.8,.2,1)" }, children: i ? /* @__PURE__ */ b.jsx("div", { className: "h-full w-full scale-[1.03] rounded-[26px] opacity-95 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]", children: n(i, t(i)) }) : null })
      ]
    }
  );
}
function Qo({ id: e, size: t, first: n, last: r, editing: s, dragging: o, children: i }) {
  var h;
  const { setNodeRef: a, attributes: l, listeners: u } = Ho({ id: e }), f = s.name(e), d = ((h = s.hasVisibilityRules) == null ? void 0 : h.call(s, e)) ?? !1;
  return /* @__PURE__ */ b.jsxs("li", { ref: a, className: tt(Ln[t], "relative min-h-0 min-w-0", o && "opacity-30"), children: [
    /* @__PURE__ */ b.jsx("div", { inert: !0, className: "h-full w-full opacity-90 saturate-[.85]", children: i }),
    /* @__PURE__ */ b.jsx("div", { className: "pointer-events-none absolute inset-0 rounded-[26px] ring-2 ring-inset ring-[color-mix(in_srgb,var(--accent)_55%,transparent)] [background:color-mix(in_srgb,var(--accent)_6%,transparent)]" }),
    d ? /* @__PURE__ */ b.jsx("span", { className: "pointer-events-none absolute bottom-2 left-2 z-10 rounded-full bg-[var(--surface)]/90 px-2 py-0.5 text-[10px] font-medium text-[var(--accent)] shadow-sm", children: "Rule" }) : null,
    /* @__PURE__ */ b.jsxs("div", { className: "absolute -inset-x-2 -top-2 z-10 flex items-center justify-between", children: [
      /* @__PURE__ */ b.jsx(
        "span",
        {
          ...l,
          ...u,
          "aria-label": `Move ${f}`,
          className: "grid size-8 cursor-grab touch-none place-items-center rounded-full bg-[var(--surface)] shadow-md ring-1 ring-black/10 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] active:cursor-grabbing dark:ring-white/10",
          children: /* @__PURE__ */ b.jsx(ie, { icon: er, size: 16 })
        }
      ),
      /* @__PURE__ */ b.jsx(es, { id: e, name: f, size: t, first: n, last: r, editing: s })
    ] })
  ] });
}
function es({ id: e, name: t, size: n, first: r, last: s, editing: o }) {
  var u, f;
  const i = ((u = o.pinned) == null ? void 0 : u.call(o, e)) ?? !1, a = ((f = o.hasVisibilityRules) == null ? void 0 : f.call(o, e)) ?? !1, l = (o.sections ?? []).filter((d) => d.id !== o.currentSection);
  return /* @__PURE__ */ b.jsxs($, { children: [
    /* @__PURE__ */ b.jsx(Un, { isIconOnly: !0, size: "sm", variant: "secondary", "aria-label": `Edit ${t}: ${Je[n]}`, className: "size-8 min-w-0 rounded-full bg-[var(--surface)] shadow-md ring-1 ring-black/10 dark:ring-white/10", children: /* @__PURE__ */ b.jsx(ie, { icon: tr, size: 17 }) }),
    /* @__PURE__ */ b.jsx($.Popover, { placement: "bottom end", className: "max-h-[65dvh] overflow-y-auto", children: /* @__PURE__ */ b.jsxs(
      $.Menu,
      {
        "aria-label": `Edit ${t}`,
        onAction: (d) => {
          var g, y, v, p;
          const h = String(d);
          h.startsWith("size:") ? o.onSize(e, h.slice(5)) : h.startsWith("move:") ? (g = o.onMoveToSection) == null || g.call(o, e, h.slice(5)) : h === "editTile" ? (y = o.onEditTile) == null || y.call(o, e) : h === "visibility" ? (v = o.onEditVisibility) == null || v.call(o, e) : h === "earlier" ? o.onMoveBy(e, -1) : h === "later" ? o.onMoveBy(e, 1) : h === "pin" ? (p = o.onPin) == null || p.call(o, e) : h === "hide" && o.onHide(e);
        },
        children: [
          /* @__PURE__ */ b.jsxs($.Section, { children: [
            /* @__PURE__ */ b.jsx(bt, { children: "Size" }),
            Hn.map((d) => /* @__PURE__ */ b.jsxs($.Item, { id: `size:${d}`, textValue: d === n ? `${Je[d]}, current size` : Je[d], children: [
              /* @__PURE__ */ b.jsx(ie, { icon: Kn, size: 16, className: d === n ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ b.jsx(he, { children: Je[d] }),
              /* @__PURE__ */ b.jsx("span", { className: "ml-auto pl-4 text-xs text-muted", children: Zo[d] })
            ] }, d))
          ] }),
          /* @__PURE__ */ b.jsxs($.Section, { children: [
            /* @__PURE__ */ b.jsx(bt, { children: "Arrange" }),
            /* @__PURE__ */ b.jsxs($.Item, { id: "earlier", textValue: "Move earlier", isDisabled: r, children: [
              /* @__PURE__ */ b.jsx(ie, { icon: _n, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ b.jsx(he, { children: "Move earlier" })
            ] }),
            /* @__PURE__ */ b.jsxs($.Item, { id: "later", textValue: "Move later", isDisabled: s, children: [
              /* @__PURE__ */ b.jsx(ie, { icon: qn, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ b.jsx(he, { children: "Move later" })
            ] }),
            o.onEditTile ? /* @__PURE__ */ b.jsxs($.Item, { id: "editTile", textValue: "Edit tile", children: [
              /* @__PURE__ */ b.jsx(ie, { icon: nr, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ b.jsx(he, { children: "Edit tile…" })
            ] }) : null,
            o.onEditVisibility ? /* @__PURE__ */ b.jsxs($.Item, { id: "visibility", textValue: "Visibility rules", children: [
              /* @__PURE__ */ b.jsx(ie, { icon: Zn, size: 16, className: a ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
              /* @__PURE__ */ b.jsx(he, { children: a ? "Visibility rules (active)…" : "Visibility rules…" })
            ] }) : null,
            o.onPin ? /* @__PURE__ */ b.jsxs($.Item, { id: "pin", textValue: i ? "Unpin" : "Pin to the top", children: [
              /* @__PURE__ */ b.jsx(ie, { icon: i ? rr : Jn, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ b.jsx(he, { children: i ? "Unpin" : "Pin to the top" })
            ] }) : null,
            /* @__PURE__ */ b.jsxs($.Item, { id: "hide", textValue: "Hide", children: [
              /* @__PURE__ */ b.jsx(ie, { icon: Gn, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ b.jsx(he, { children: "Hide" })
            ] })
          ] }),
          o.onMoveToSection && l.length > 0 ? /* @__PURE__ */ b.jsxs($.Section, { children: [
            /* @__PURE__ */ b.jsx(bt, { children: "Move to section" }),
            l.map((d) => /* @__PURE__ */ b.jsx($.Item, { id: `move:${d.id}`, textValue: `Move to ${d.title}`, children: /* @__PURE__ */ b.jsx(he, { children: d.title }) }, d.id))
          ] }) : null
        ]
      }
    ) })
  ] });
}
export {
  On as G,
  he as L,
  tr as M,
  nr as P,
  os as R,
  Ln as S
};
