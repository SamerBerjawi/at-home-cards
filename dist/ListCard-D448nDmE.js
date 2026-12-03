import { j as s, W as o, H as c } from "./cards-DgYK5OvA.js";
import { S as i } from "./index-CsV1kvv1.js";
function m({ title: e, icon: a, aside: l, empty: t, children: n }) {
  return /* @__PURE__ */ s.jsx(o, { label: e, className: "bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]", children: /* @__PURE__ */ s.jsxs("div", { className: "flex h-full min-h-0 flex-col gap-1 p-3", children: [
    /* @__PURE__ */ s.jsxs("header", { className: "flex min-w-0 items-center gap-2 px-1", children: [
      /* @__PURE__ */ s.jsx(c, { icon: a, size: 18, className: "shrink-0 text-muted" }),
      /* @__PURE__ */ s.jsx("h3", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: e }),
      l
    ] }),
    t ? /* @__PURE__ */ s.jsx("p", { className: "mt-auto px-1 text-sm text-muted", children: t }) : /* @__PURE__ */ s.jsx(i, { hideScrollBar: !0, className: "-mx-1 min-h-0 flex-1 overflow-y-auto px-1", children: /* @__PURE__ */ s.jsx("ul", { className: "flex flex-col", children: n }) })
  ] }) });
}
function d(e, a) {
  e == null || e.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: !0, composed: !0, detail: { entityId: a } }));
}
function u(e) {
  history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
export {
  m as L,
  u as a,
  d as o
};
