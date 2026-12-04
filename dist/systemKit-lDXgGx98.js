import { j as e, H as c, C as p, A as u, c as o, x as f } from "./cards-D4xllC4t.js";
import { A as h, l as g } from "./GaugeChart-BOwF1cGS.js";
import { C as x } from "./index-BlFLw60Q.js";
import { S as i } from "./index-zWgSoB5b.js";
const v = { success: "var(--success)", warning: "var(--warning)", danger: "var(--danger)" }, y = (s, a, n) => s < a ? "success" : s < n ? "warning" : "danger";
function k({ id: s, title: a, summary: n, icon: t, aside: l, children: r }) {
  return /* @__PURE__ */ e.jsxs("section", { id: s, "aria-label": a, className: "flex scroll-mt-32 flex-col gap-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-x-2.5 gap-y-1 px-1", children: [
      /* @__PURE__ */ e.jsx(c, { icon: t, size: 19, className: "shrink-0 text-[var(--accent)]" }),
      /* @__PURE__ */ e.jsx("h2", { className: "shrink-0 whitespace-nowrap text-[19px] font-semibold", children: a }),
      n ? /* @__PURE__ */ e.jsx("span", { className: "min-w-0 truncate text-[15px] opacity-60", children: n }) : null,
      l ? /* @__PURE__ */ e.jsx("div", { className: "ml-auto flex items-center gap-2", children: l }) : null
    ] }),
    r
  ] });
}
function C({ title: s, icon: a, aside: n, className: t, children: l }) {
  return /* @__PURE__ */ e.jsxs("div", { className: o("pro-surface flex min-w-0 flex-col gap-3 rounded-[26px] p-4 sm:p-5", t), children: [
    s ? /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      a ? /* @__PURE__ */ e.jsx(c, { icon: a, size: 16, className: "shrink-0 opacity-70" }) : null,
      /* @__PURE__ */ e.jsx("span", { className: "text-[15px] font-semibold", children: s }),
      n ? /* @__PURE__ */ e.jsx("div", { className: "ml-auto flex flex-wrap items-center gap-2", children: n }) : null
    ] }) : null,
    l
  ] });
}
function z({ tone: s, children: a }) {
  return /* @__PURE__ */ e.jsxs(x, { size: "sm", variant: "soft", color: s, children: [
    /* @__PURE__ */ e.jsx(c, { icon: s === "success" ? p : u, size: 13 }),
    /* @__PURE__ */ e.jsx(x.Label, { children: a })
  ] });
}
function L({ icon: s, label: a, value: n, sub: t }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "pro-soft flex min-w-0 flex-col gap-1 rounded-[20px] px-4 py-3", children: [
    /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5 text-[12px] font-medium text-muted", children: [
      /* @__PURE__ */ e.jsx(c, { icon: s, size: 14, className: "shrink-0" }),
      /* @__PURE__ */ e.jsx("span", { className: "truncate", children: a })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: o("line-clamp-2 break-words font-semibold leading-tight tabular-nums", n.length > 10 ? "text-[16px]" : "text-[19px]"), title: n, children: n }),
    t ? /* @__PURE__ */ e.jsx("span", { className: "truncate text-[12px] text-muted", children: t }) : null
  ] });
}
function S({ items: s }) {
  return /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]", children: s.map((a) => /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5", children: [
    /* @__PURE__ */ e.jsx("span", { className: "size-2 rounded-full", style: { background: a.color } }),
    /* @__PURE__ */ e.jsx("span", { className: "text-muted", children: a.label }),
    a.value ? /* @__PURE__ */ e.jsx("span", { className: "font-mono font-semibold tabular-nums", children: a.value }) : null
  ] }, a.label)) });
}
function T({ loading: s, height: a = 168 }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col items-center justify-center gap-1.5 text-center text-[13px] text-muted", style: { height: a }, children: [
    /* @__PURE__ */ e.jsx(c, { icon: f, size: 20, className: "opacity-60" }),
    s ? "Loading history…" : "No history for this window. Home Assistant’s recorder hasn’t kept any yet."
  ] });
}
const A = (s) => s.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), H = (s) => /^(normal|healthy|good|pass(ed)?|online|ok|running|active|idle|connected|on)\b/i.test(s.trim()) ? "success" : /(fail|error|crit|offline|degrad|bad|disconnected)/i.test(s) ? "danger" : "warning";
function I({ icon: s, label: a, sub: n, on: t, onChange: l, disabled: r }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 items-center gap-3 py-2", children: [
    /* @__PURE__ */ e.jsx("span", { className: o("grid size-9 shrink-0 place-items-center rounded-full", t ? "bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-[var(--accent)]" : "pro-soft text-muted"), children: /* @__PURE__ */ e.jsx(c, { icon: s, size: 17 }) }),
    /* @__PURE__ */ e.jsxs("span", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsx("span", { className: "block truncate text-[15px] font-medium", children: a }),
      n ? /* @__PURE__ */ e.jsx("span", { className: "block truncate text-[12px] text-muted", children: n }) : null
    ] }),
    /* @__PURE__ */ e.jsx(i, { size: "sm", isSelected: t, isDisabled: r, onChange: l, "aria-label": a, children: /* @__PURE__ */ e.jsx(i.Content, { children: /* @__PURE__ */ e.jsx(i.Control, { children: /* @__PURE__ */ e.jsx(i.Thumb, {}) }) }) })
  ] });
}
function O({ value: s, label: a, icon: n, warn: t = 60, bad: l = 85, text: r, zones: m, range: d }) {
  return /* @__PURE__ */ e.jsx("div", { className: "@container w-full min-w-0", children: /* @__PURE__ */ e.jsx(h, { className: "w-full", value: s, centerText: r ?? `${s.toFixed(0)}%`, label: a, icon: n, zones: m ?? g(t, l), range: d }) });
}
export {
  C,
  L as F,
  S as L,
  T as N,
  z as S,
  v as T,
  O as U,
  y as a,
  k as b,
  I as c,
  A as t,
  H as w
};
