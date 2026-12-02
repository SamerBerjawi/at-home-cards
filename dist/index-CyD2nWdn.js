import { c2 as x, r, c3 as z, j as B } from "./cards-C9ynHw3g.js";
const E = x({
  defaultVariants: {
    hideScrollBar: !1,
    orientation: "vertical",
    variant: "fade"
  },
  slots: {
    base: "scroll-shadow"
  },
  variants: {
    hideScrollBar: {
      false: {},
      true: {
        base: "scroll-shadow--hide-scrollbar"
      }
    },
    orientation: {
      horizontal: {
        base: "scroll-shadow--horizontal"
      },
      vertical: {
        base: "scroll-shadow--vertical"
      }
    },
    variant: {
      fade: {
        base: "scroll-shadow--fade"
      }
    }
  }
}), L = globalThis != null && globalThis.document ? r.useLayoutEffect : r.useEffect, O = (R) => {
  const {
    containerRef: i,
    isEnabled: m,
    offset: f,
    onVisibilityChange: h,
    orientation: p,
    visibility: c
  } = R, b = r.useRef(h);
  r.useEffect(() => {
    b.current = h;
  }, [h]);
  const S = r.useRef(null), n = r.useRef(null), d = r.useCallback(() => {
    const e = i.current;
    if (!e) return;
    const u = p === "vertical", o = u ? e.scrollTop : Math.abs(e.scrollLeft), g = u ? e.scrollHeight : e.scrollWidth, v = u ? e.clientHeight : e.clientWidth, s = o > f, a = o + v + f < g - 1, l = S.current;
    l && l.hasScrollBefore === s && l.hasScrollAfter === a || (S.current = {
      hasScrollBefore: s,
      hasScrollAfter: a
    }, n.current !== null && cancelAnimationFrame(n.current), n.current = requestAnimationFrame(() => {
      n.current = null;
      const t = b.current;
      u ? s && a ? (e.dataset.topBottomScroll = "true", delete e.dataset.topScroll, delete e.dataset.bottomScroll, t == null || t("both")) : (e.dataset.topScroll = String(s), e.dataset.bottomScroll = String(a), delete e.dataset.topBottomScroll, t && t(s ? "top" : a ? "bottom" : "none")) : s && a ? (e.dataset.leftRightScroll = "true", delete e.dataset.leftScroll, delete e.dataset.rightScroll, t == null || t("both")) : (e.dataset.leftScroll = String(s), e.dataset.rightScroll = String(a), delete e.dataset.leftRightScroll, t && t(s ? "left" : a ? "right" : "none"));
    }));
  }, [i, p, f]);
  r.useEffect(() => {
    const e = i.current;
    if (!e || !m || c !== "auto") return;
    d(), e.addEventListener("scroll", d, {
      passive: !0
    });
    const u = new ResizeObserver(d);
    u.observe(e);
    const o = new MutationObserver(d);
    return o.observe(e, {
      attributeFilter: ["class", "style"],
      attributes: !0,
      characterData: !0,
      childList: !0,
      subtree: !0
    }), () => {
      e.removeEventListener("scroll", d), u.disconnect(), o.disconnect(), n.current !== null && (cancelAnimationFrame(n.current), n.current = null), S.current = null;
    };
  }, [i, c, m, d]);
}, w = ({
  children: R,
  className: i,
  hideScrollBar: m = !1,
  isEnabled: f = !0,
  offset: h = 0,
  onVisibilityChange: p,
  orientation: c = "vertical",
  ref: b,
  size: S = 40,
  style: n,
  variant: d = "fade",
  visibility: e = "auto",
  ...u
}) => {
  const o = r.useRef(null);
  O({
    containerRef: o,
    isEnabled: f,
    offset: h,
    onVisibilityChange: p,
    orientation: c,
    visibility: e
  }), L(() => {
    const l = o.current;
    !l || e === "auto" && f || (delete l.dataset.topScroll, delete l.dataset.bottomScroll, delete l.dataset.topBottomScroll, delete l.dataset.leftScroll, delete l.dataset.rightScroll, delete l.dataset.leftRightScroll, e !== "auto" && (e === "both" ? l.dataset[c === "vertical" ? "topBottomScroll" : "leftRightScroll"] = "true" : e !== "none" && (l.dataset[`${e}Scroll`] = "true")));
  }, [e, c, f]);
  const g = r.useMemo(() => E({
    hideScrollBar: m,
    orientation: c,
    variant: d
  }), [c, m, d]), v = r.useMemo(() => g.base({
    className: i
  }), [i, g]), s = {
    "--scroll-shadow-size": `${S}px`,
    "--scroll-shadow-offset": `${h}px`,
    ...n
  }, a = r.useMemo(() => z(o, b), [o, b]);
  return /* @__PURE__ */ B.jsx("div", {
    ref: a,
    className: v,
    "data-orientation": c,
    "data-scroll-shadow-mode": f && e === "auto" ? "auto" : "manual",
    "data-scroll-shadow-size": S,
    "data-slot": "scroll-shadow",
    style: s,
    ...u,
    children: R
  });
};
w.displayName = "HeroUI.ScrollShadow";
const A = Object.assign(w, {
  Root: w
});
export {
  A as S
};
