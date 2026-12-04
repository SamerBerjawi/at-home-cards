import { r as S, j as o, c as et } from "./cards-D4xllC4t.js";
import { u as mt } from "./useBklitChartBox-yt68Xi6d.js";
function Mt({
  nodes: b,
  links: E,
  height: g = 220,
  compact: ot = !1,
  unit: z = "kWh",
  className: st,
  ariaLabel: at = "Energy flow Sankey diagram"
}) {
  const { ref: nt, width: A } = mt(), [u, H] = S.useState(null), [r, I] = S.useState(null), X = S.useId(), f = A > 0 ? A : 440, c = ot || f < 420, { positionedNodes: k, positionedLinks: $, maxCol: lt, colGapPx: ct, rightPadPx: it } = S.useMemo(() => {
    if (b.length === 0)
      return {
        positionedNodes: [],
        positionedLinks: [],
        maxCol: 0,
        colGapPx: 100,
        rightPadPx: 120
      };
    const t = /* @__PURE__ */ new Map();
    for (const e of b) {
      const a = t.get(e.column) || [];
      a.push(e), t.set(e.column, a);
    }
    const s = [...t.keys()].sort((e, a) => e - a), l = s[s.length - 1] ?? 0, h = c ? 8 : 10, v = c ? 6 : 8, G = c ? 5.6 : 6.2, j = Math.max(0, ...(t.get(l) || []).map((e) => e.label.length)), F = Math.round(Math.min(f / 3, Math.max(c ? 64 : 80, j * G + 14))), d = 14, J = Math.max(80, f - v - F - h), K = Math.max(60, g - d * 2), Q = Math.max(1, s.length - 1), ut = J / Q, ht = new Map(s.map((e, a) => [e, a]));
    let R = 0.5;
    for (const e of s) {
      const n = (t.get(e) || []).reduce((y, L) => y + Math.max(0.05, L.value), 0);
      n > R && (R = n);
    }
    const T = /* @__PURE__ */ new Map(), U = [], W = c ? 6 : 8;
    for (const e of s) {
      const a = ht.get(e) ?? 0, n = t.get(e) || [], y = s.length === 1 ? v : v + a / Q * J, w = Math.max(24, K - W * Math.max(0, n.length - 1)) / R, N = n.reduce((i, x) => i + Math.max(4, Math.max(0.05, x.value) * w), 0) + W * Math.max(0, n.length - 1);
      let p = d + Math.max(0, (K - N) / 2);
      for (const i of n) {
        const x = Math.max(4, Math.max(0.05, i.value) * w), m = {
          ...i,
          x: y,
          y: p,
          w: h,
          h: x
        };
        T.set(i.id, m), U.push(m), p += x + W;
      }
    }
    const O = /* @__PURE__ */ new Map(), Y = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map();
    for (const e of E)
      D.set(e.source, (D.get(e.source) || 0) + e.value), B.set(e.target, (B.get(e.target) || 0) + e.value);
    const V = [];
    for (const e of E) {
      const a = T.get(e.source), n = T.get(e.target);
      if (!a || !n || e.value <= 0) continue;
      const y = Math.max(0.01, D.get(e.source) || a.value), L = Math.max(0.01, B.get(e.target) || n.value), w = Math.max(2, e.value / y * a.h), N = Math.max(2, e.value / L * n.h), p = a.y + (O.get(e.source) || 0), i = n.y + (Y.get(e.target) || 0);
      O.set(e.source, (O.get(e.source) || 0) + w), Y.set(e.target, (Y.get(e.target) || 0) + N);
      const x = a.x + a.w, m = n.x, P = (x + m) / 2, _ = p + w, tt = i + N, pt = `M ${x.toFixed(1)},${p.toFixed(1)} C ${P.toFixed(1)},${p.toFixed(1)} ${P.toFixed(1)},${i.toFixed(1)} ${m.toFixed(1)},${i.toFixed(1)} L ${m.toFixed(1)},${tt.toFixed(1)} C ${P.toFixed(1)},${tt.toFixed(1)} ${P.toFixed(1)},${_.toFixed(1)} ${x.toFixed(1)},${_.toFixed(1)} Z`;
      V.push({
        ...e,
        pathD: pt,
        sourceLabel: a.label,
        targetLabel: n.label
      });
    }
    return {
      positionedNodes: U,
      positionedLinks: V,
      maxCol: l,
      colGapPx: ut,
      rightPadPx: F
    };
  }, [b, E, f, g, c]);
  if (b.length === 0) return null;
  const rt = Math.max(4, Math.floor((ct - 14) / (c ? 5.6 : 6.2))), dt = Math.max(10, Math.floor((it - 10) / (c ? 5.6 : 6.2))), xt = c ? 11 : 12, Z = /* @__PURE__ */ new Set(), q = /* @__PURE__ */ new Map();
  for (const t of [...k].sort((s, l) => s.column - l.column || s.y - l.y)) {
    const s = t.y + t.h / 2, l = q.get(t.column);
    (l === void 0 || s - l >= xt) && (Z.add(t.id), q.set(t.column, s));
  }
  const M = u ? $.find((t) => t.id === u) : null, C = r ? k.find((t) => t.id === r) : null;
  return /* @__PURE__ */ o.jsx("div", { className: et("min-w-0 w-full overflow-hidden", st), children: /* @__PURE__ */ o.jsxs(
    "div",
    {
      ref: nt,
      role: "img",
      "aria-label": at,
      onPointerLeave: () => {
        H(null), I(null);
      },
      className: "relative w-full select-none",
      style: { height: g },
      children: [
        M || C ? /* @__PURE__ */ o.jsx("div", { className: "pro-surface pointer-events-none absolute top-0 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap", children: M ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsxs("span", { className: "text-muted", children: [
            M.sourceLabel,
            " → ",
            M.targetLabel
          ] }),
          /* @__PURE__ */ o.jsxs("span", { className: "font-mono font-bold text-foreground", children: [
            M.value.toFixed(2),
            " ",
            z
          ] })
        ] }) : C ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx("span", { className: "text-muted", children: C.label }),
          /* @__PURE__ */ o.jsxs("span", { className: "font-mono font-bold text-foreground", children: [
            C.value.toFixed(2),
            " ",
            z
          ] })
        ] }) : null }) : null,
        /* @__PURE__ */ o.jsxs("svg", { width: "100%", height: g, viewBox: `0 0 ${f} ${g}`, className: "block max-w-full overflow-visible", children: [
          /* @__PURE__ */ o.jsx("defs", { children: $.map((t) => /* @__PURE__ */ o.jsxs("linearGradient", { id: `${X}-${t.id}`, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
            /* @__PURE__ */ o.jsx("stop", { offset: "0%", stopColor: t.sourceColor, stopOpacity: 0.6 }),
            /* @__PURE__ */ o.jsx("stop", { offset: "100%", stopColor: t.targetColor, stopOpacity: 0.5 })
          ] }, t.id)) }),
          $.map((t) => {
            const s = u === t.id || r !== null && (t.source === r || t.target === r), l = (u !== null || r !== null) && !s;
            return /* @__PURE__ */ o.jsx(
              "path",
              {
                d: t.pathD,
                fill: `url(#${X}-${t.id})`,
                fillOpacity: s ? 0.88 : l ? 0.16 : 0.44,
                className: "cursor-pointer transition-opacity duration-150",
                onPointerEnter: () => H(t.id),
                onPointerLeave: () => H(null),
                onClick: (h) => h.stopPropagation()
              },
              t.id
            );
          }),
          k.map((t) => {
            const s = r === t.id || u !== null && $.some(
              (d) => d.id === u && (d.source === t.id || d.target === t.id)
            ), l = (u !== null || r !== null) && !s, h = t.column === lt, v = t.x + t.w + 5, G = t.y + t.h / 2, j = h ? dt : rt, F = t.label.length > j ? `${t.label.slice(0, j - 1)}…` : t.label;
            return /* @__PURE__ */ o.jsxs(
              "g",
              {
                opacity: l ? 0.38 : 1,
                className: "cursor-pointer transition-opacity duration-150",
                onPointerEnter: () => I(t.id),
                onPointerLeave: () => I(null),
                onClick: (d) => d.stopPropagation(),
                children: [
                  /* @__PURE__ */ o.jsx(
                    "rect",
                    {
                      x: t.x,
                      y: t.y,
                      width: t.w,
                      height: t.h,
                      rx: 4,
                      fill: t.color
                    }
                  ),
                  Z.has(t.id) ? /* @__PURE__ */ o.jsx(
                    "text",
                    {
                      x: v,
                      y: G,
                      textAnchor: "start",
                      dominantBaseline: "central",
                      fill: "var(--foreground)",
                      className: et("font-medium", c ? "text-[10px]" : "text-[11px]"),
                      children: F
                    }
                  ) : null
                ]
              },
              t.id
            );
          })
        ] })
      ]
    }
  ) });
}
export {
  Mt as S
};
