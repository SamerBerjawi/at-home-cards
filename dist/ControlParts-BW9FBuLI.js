import { j as n, c as e } from "./cards-Bp1C300k.js";
import { S as r } from "./index-CtxZV8Cf.js";
function l({ isSelected: a, onChange: s, label: t, tone: c = "accent" }) {
  return /* @__PURE__ */ n.jsx(r, { size: "sm", isSelected: a, onChange: s, "aria-label": t, className: e(c === "warning" && "[--accent:var(--warning)]"), children: /* @__PURE__ */ n.jsx(r.Content, { children: /* @__PURE__ */ n.jsx(r.Control, { children: /* @__PURE__ */ n.jsx(r.Thumb, {}) }) }) });
}
export {
  l as T
};
