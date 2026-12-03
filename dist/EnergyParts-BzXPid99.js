import { s as a, j as s, H as o, F as r } from "./cards-DgYK5OvA.js";
function u() {
  const e = a((t) => t.load);
  if (e === "ready") return null;
  const n = e === "loading" ? "Loading energy…" : e === "unconfigured" ? "Set up the Energy dashboard in Home Assistant" : "Energy data unavailable";
  return /* @__PURE__ */ s.jsxs("p", { className: "flex h-full items-end gap-2 text-sm text-muted", children: [
    /* @__PURE__ */ s.jsx(o, { icon: r, size: 16, className: "shrink-0" }),
    n
  ] });
}
export {
  u
};
