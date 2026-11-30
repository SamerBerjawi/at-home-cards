import { r as o } from "./cards-aXw9WrXM.js";
function W(c, e) {
  const n = Math.min(Math.max(0, Math.floor(e)), c);
  if (n === 0) return [];
  if (n === 1) return [0];
  const s = c - 1;
  return Array.from({ length: n }, (d, u) => Math.round(u * s / (n - 1)));
}
function C() {
  const c = o.useRef(null), [e, n] = o.useState(null), [s, d] = o.useState(0), u = o.useCallback((t) => {
    c.current = t, n(t);
  }, []);
  return o.useEffect(() => {
    if (!e) return;
    let t = 0;
    const l = () => {
      const a = Math.round(e.clientWidth || e.getBoundingClientRect().width);
      a > 0 && d(a);
    };
    l();
    const i = new ResizeObserver(() => {
      t && window.cancelAnimationFrame(t), t = window.requestAnimationFrame(l);
    });
    return i.observe(e), () => {
      i.disconnect(), t && window.cancelAnimationFrame(t);
    };
  }, [e]), { ref: u, nodeRef: c, width: s };
}
function X(c) {
  const { itemCount: e, marginLeft: n, marginRight: s, defaultWidth: d = 260 } = c, { ref: u, nodeRef: t, width: l } = C(), i = o.useRef(!1), a = o.useRef(null), [b, h] = o.useState(null), m = l > 0 ? l : d, f = Math.max(40, m - n - s), M = o.useCallback(
    (r) => {
      const w = t.current;
      if (!w || e <= 0) return;
      const x = w.getBoundingClientRect(), R = Math.max(0, Math.min(f, r - x.left - n)), v = Math.min(
        e - 1,
        Math.max(0, Math.round(R / f * Math.max(1, e - 1)))
      );
      h(v);
    },
    [e, f, n, t]
  );
  return {
    containerRef: u,
    width: m,
    innerWidth: f,
    activeIndex: b,
    handlePointerDown: (r) => {
      a.current = r.clientX, i.current = !1, M(r.clientX);
    },
    handlePointerMove: (r) => {
      a.current !== null && Math.abs(r.clientX - a.current) > 5 && (i.current = !0), M(r.clientX);
    },
    handlePointerLeave: () => {
      a.current = null, h(null);
    },
    consumeClickIfScrubbed: (r) => {
      i.current && (r(), i.current = !1);
    }
  };
}
export {
  X as a,
  W as e,
  C as u
};
