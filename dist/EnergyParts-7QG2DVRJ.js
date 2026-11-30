import { u as t, j as s, a as o, F as r } from "./cards-Bp1C300k.js";
function u() {
  const e = t((a) => a.load);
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
