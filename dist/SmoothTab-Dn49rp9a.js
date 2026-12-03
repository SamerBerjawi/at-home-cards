import { r as o, j as d, B as ft, c as M, H as ht, bf as Z } from "./cards-DgYK5OvA.js";
import { u as pt, M as mt, m as xt } from "./chartTicks-Dir_koij.js";
import { a as tt } from "./index-Bv7AY8hH.js";
import { S as gt } from "./index-CsV1kvv1.js";
function wt(s) {
  const c = pt(() => xt(s)), { isStatic: u } = o.useContext(mt);
  if (u) {
    const [, m] = o.useState(s);
    o.useEffect(() => c.on("change", m), []);
  }
  return c;
}
const et = 0.35, bt = 0.11, vt = 6, Mt = 100, nt = 0.35, yt = { type: "spring", stiffness: 420, damping: 38 }, Rt = [0.23, 1, 0.32, 1], st = (s, c, u) => s + (c - s) * u, _ = (s, c, u) => Math.min(Math.max(s, c), u);
function St(s, c) {
  const u = s.length - 1;
  if (u < 0) return null;
  const m = _(c, 0, u), g = Math.min(Math.floor(m), Math.max(u - 1, 0)), w = s[g], I = s[Math.min(g + 1, u)], N = m - g;
  let b = st(w.left, I.left, N), y = st(w.width, I.width, N);
  const R = c < 0 ? -c : c - u;
  if (R > 0) {
    const i = y * Math.min(R, 0.5) * 0.4;
    y -= i, c > u && (b += i);
  }
  return { left: b, width: y, top: w.top, height: w.height };
}
function Et(s, c) {
  return s < 0 ? s * et : s > c ? c + (s - c) * et : s;
}
function rt(s, c, u, m, g = !1) {
  const w = !u || c;
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    s.icon ? /* @__PURE__ */ d.jsx(ht, { icon: s.icon, size: 16, className: "shrink-0" }) : null,
    /* @__PURE__ */ d.jsx("span", { className: M("whitespace-nowrap", !w && "hidden md:inline"), children: s.title }),
    (g || c) && s.badge ? /* @__PURE__ */ d.jsx(
      Z,
      {
        size: "sm",
        variant: "soft",
        color: m ? "default" : s.badgeTone ?? "default",
        className: M(
          "static transform-none! min-h-4.5 min-w-0 rounded-full border-0 px-1.5 py-0 text-[10px] font-semibold tabular-nums",
          !g && "md:hidden",
          m && "bg-black/20 text-[var(--accent-foreground)]"
        ),
        children: /* @__PURE__ */ d.jsx(Z.Label, { children: s.badge })
      }
    ) : null
  ] });
}
function Pt({
  items: s,
  defaultTabId: c,
  value: u,
  onChange: m,
  className: g,
  activeColor: w = "pro-accent",
  activeTextColor: I = "text-[var(--accent-foreground)]",
  label: N = "Sections",
  mobileIconOnlyInactive: b = !1,
  badges: y = "selected-mobile"
}) {
  const R = y === "always", i = s.length, D = s.some((t) => t.content !== void 0), z = (t) => Math.max(s.findIndex((e) => e.id === t), 0), [ot, at] = o.useState(() => z(c)), f = u === void 0 ? _(ot, 0, Math.max(i - 1, 0)) : z(u), [Y] = o.useState(f), h = wt(f), O = o.useId(), F = o.useRef(null), U = o.useRef(null), V = o.useRef(null), S = o.useRef([]), W = o.useRef([]), q = o.useRef([]), X = o.useRef({ width: 0, height: 0 }), E = o.useRef(null), H = o.useRef(f), C = o.useRef(null), P = o.useRef(!1), K = o.useRef(!1), $ = o.useRef({ count: i, items: s, selected: f, onChange: m });
  $.current = { count: i, items: s, selected: f, onChange: m };
  const k = o.useCallback(
    (t) => {
      const e = V.current;
      e && (e.style.transform = `translate3d(${-t * 100 / Math.max(i, 1)}%, 0, 0)`), W.current.forEach((a, l) => {
        if (a) {
          const x = Math.min(Math.abs(t - l), 1);
          a.style.opacity = String(1 - x * (1 - nt));
        }
      });
      const n = U.current, r = St(q.current, t);
      if (n && r) {
        const a = Math.max(0, X.current.width - r.left - r.width), l = Math.max(0, X.current.height - r.top - r.height);
        n.style.clipPath = `inset(${r.top}px ${a}px ${l}px ${r.left}px round ${r.height / 2}px)`;
      }
    },
    [i]
  );
  o.useLayoutEffect(() => {
    var x;
    const t = F.current;
    if (!t) return;
    let e = !0, n = 0;
    const r = () => {
      if (!e) return;
      const p = t.getBoundingClientRect(), Q = p.width / (t.offsetWidth || 1), v = Math.abs(Q - 1) < 0.01 ? 1 : Q;
      X.current = { width: p.width / v, height: p.height / v }, q.current = S.current.slice(0, i).map((A) => {
        const j = A == null ? void 0 : A.getBoundingClientRect();
        return j ? {
          left: (j.left - p.left) / v,
          width: j.width / v,
          top: (j.top - p.top) / v,
          height: j.height / v
        } : { left: 0, width: 0, top: 0, height: 0 };
      }), k(h.get());
    }, a = () => {
      n && window.cancelAnimationFrame(n), n = window.requestAnimationFrame(r);
    };
    r();
    const l = new ResizeObserver(a);
    return l.observe(t), S.current.slice(0, i).forEach((p) => {
      p && l.observe(p);
    }), (x = document.fonts) == null || x.ready.then(r).catch(() => {
    }), () => {
      e = !1, n && window.cancelAnimationFrame(n), l.disconnect();
    };
  }, [i, f, s, k, h]), o.useEffect(() => {
    const t = h.on("change", k), e = window.matchMedia("(prefers-reduced-motion: reduce)"), n = () => {
      K.current = e.matches;
    };
    return n(), e.addEventListener("change", n), () => {
      var r;
      t(), e.removeEventListener("change", n), (r = E.current) == null || r.stop();
    };
  }, [k, h]);
  const T = o.useCallback(
    (t, e = {}) => {
      var n;
      if (H.current = t, (n = E.current) == null || n.stop(), E.current = null, e.instant) {
        h.jump(t);
        return;
      }
      E.current = K.current ? tt(h, t, { duration: 0.15, ease: Rt }) : tt(h, t, { ...yt, velocity: e.velocity ?? 0 });
    },
    [h]
  ), B = o.useCallback(
    (t, e) => {
      var x, p;
      const { count: n, items: r, selected: a } = $.current;
      if (n === 0) return;
      const l = _(t, 0, n - 1);
      T(l, e), l !== a && (at(l), (p = (x = $.current).onChange) == null || p.call(x, r[l].id));
    },
    [T]
  );
  o.useEffect(() => {
    f !== H.current && !C.current && T(f);
  }, [f, T]), o.useEffect(() => {
    const t = S.current[f];
    t == null || t.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }, [f]);
  const ct = (t, e) => {
    var a, l;
    if (i === 0) return;
    const r = {
      ArrowRight: (e + 1) % i,
      ArrowLeft: (e - 1 + i) % i,
      Home: 0,
      End: i - 1
    }[t.key];
    r !== void 0 && (t.preventDefault(), (l = (a = S.current[r]) == null ? void 0 : a.querySelector("button")) == null || l.focus(), B(r, { instant: t.repeat }));
  }, it = (t) => {
    !D || i < 2 || t.pointerType === "mouse" && t.button !== 0 || (C.current = {
      pointerId: t.pointerId,
      startX: t.clientX,
      startY: t.clientY,
      startProgress: h.get(),
      axis: null,
      width: t.currentTarget.clientWidth || 1,
      samples: [{ x: t.clientX, t: t.timeStamp }]
    });
  }, lt = (t, e) => {
    var a;
    const n = e.clientX - t.startX, r = e.clientY - t.startY;
    Math.max(Math.abs(n), Math.abs(r)) < vt || (t.axis = Math.abs(n) > Math.abs(r) ? "x" : "y", t.axis === "x" && ((a = E.current) == null || a.stop(), t.startProgress = h.get(), t.startX = e.clientX, t.samples = [{ x: e.clientX, t: e.timeStamp }], e.currentTarget.setPointerCapture(e.pointerId), e.currentTarget.dataset.dragging = ""));
  }, ut = (t) => {
    const e = C.current;
    if (!e || e.pointerId !== t.pointerId || (e.axis === null && lt(e, t), e.axis !== "x")) return;
    for (e.samples.push({ x: t.clientX, t: t.timeStamp }); e.samples.length > 2 && t.timeStamp - e.samples[0].t > Mt; )
      e.samples.shift();
    const n = e.startProgress - (t.clientX - e.startX) / e.width;
    h.set(Et(n, i - 1));
  }, L = (t, e) => {
    const n = C.current;
    if (!n || n.pointerId !== t.pointerId || (C.current = null, delete t.currentTarget.dataset.dragging, n.axis !== "x")) return;
    e || (P.current = !0, window.setTimeout(() => {
      P.current = !1;
    }, 0));
    const r = n.samples[0], a = (t.clientX - r.x) / Math.max(t.timeStamp - r.t, 1), l = h.get();
    let x = Math.round(l);
    !e && Math.abs(a) > bt && (x = a < 0 ? Math.floor(l) + 1 : Math.ceil(l) - 1), B(x, { velocity: -a * 1e3 / n.width });
  }, G = (t) => `${O}-tab-${t}`, dt = (t) => `${O}-panel-${t}`, J = "inline-flex h-9! min-h-9! w-auto! min-w-0! shrink-0 items-center justify-center gap-1.5! rounded-full! text-sm! leading-none font-medium! whitespace-nowrap [&_svg]:mx-0! [&_svg]:my-0! [&_svg]:size-4!";
  return /* @__PURE__ */ d.jsxs("div", { className: M("flex min-w-0 flex-col gap-3", g), children: [
    /* @__PURE__ */ d.jsx(gt, { orientation: "horizontal", hideScrollBar: !0, className: "w-full max-w-full overflow-x-auto p-0.5", children: /* @__PURE__ */ d.jsxs(
      "div",
      {
        ref: F,
        role: "group",
        "aria-label": N,
        className: "pro-surface relative inline-flex w-max items-center gap-0.5 rounded-full p-1",
        children: [
          s.map((t, e) => {
            const n = e === f, r = !b || n;
            return /* @__PURE__ */ d.jsx(
              "div",
              {
                ref: (a) => {
                  S.current[e] = a;
                },
                className: "inline-flex shrink-0",
                children: /* @__PURE__ */ d.jsx(
                  ft,
                  {
                    id: G(e),
                    variant: "ghost",
                    "aria-pressed": n,
                    "aria-label": t.ariaLabel ?? t.title,
                    excludeFromTabOrder: !n,
                    onPress: () => B(e),
                    onKeyDown: (a) => ct(a, e),
                    className: M(
                      J,
                      "text-muted transition-colors hover:text-foreground",
                      r ? "px-3!" : "px-2.5! md:px-3!"
                    ),
                    children: rt(t, n, b, !1, R)
                  }
                )
              },
              t.id
            );
          }),
          /* @__PURE__ */ d.jsx(
            "div",
            {
              ref: U,
              "aria-hidden": "true",
              className: M("pointer-events-none absolute inset-0 z-10 flex items-center gap-0.5 p-1", w),
              style: { clipPath: "inset(0 100% 0 0)" },
              children: s.map((t, e) => {
                const n = e === f, r = !b || n;
                return /* @__PURE__ */ d.jsx(
                  "span",
                  {
                    className: M(
                      J,
                      r ? "px-3!" : "px-2.5! md:px-3!",
                      I
                    ),
                    children: rt(t, n, b, !0, R)
                  },
                  t.id
                );
              })
            }
          )
        ]
      }
    ) }),
    D ? /* @__PURE__ */ d.jsx(
      "div",
      {
        className: "relative touch-pan-y select-none overflow-hidden rounded-2xl pro-surface data-dragging:cursor-grabbing",
        onClickCapture: (t) => {
          P.current && (P.current = !1, t.preventDefault(), t.stopPropagation());
        },
        onLostPointerCapture: (t) => L(t, !1),
        onPointerCancel: (t) => L(t, !0),
        onPointerDown: it,
        onPointerMove: ut,
        onPointerUp: (t) => L(t, !1),
        children: /* @__PURE__ */ d.jsx(
          "div",
          {
            ref: V,
            className: "flex will-change-transform",
            style: {
              width: `${i * 100}%`,
              transform: `translate3d(${-Y * 100 / i}%, 0, 0)`
            },
            children: s.map((t, e) => /* @__PURE__ */ d.jsx(
              "div",
              {
                id: dt(e),
                ref: (n) => {
                  W.current[e] = n;
                },
                role: "tabpanel",
                "aria-labelledby": G(e),
                inert: e !== f,
                tabIndex: e === f ? 0 : -1,
                className: "p-4 outline-none",
                style: {
                  width: `${100 / i}%`,
                  opacity: e === Y ? 1 : nt
                },
                children: t.content
              },
              t.id
            ))
          }
        )
      }
    ) : null
  ] });
}
export {
  Pt as S
};
