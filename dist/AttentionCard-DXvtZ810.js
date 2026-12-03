import { c3 as u, j as t, A as m, B as p, H as h, a6 as f, a1 as x, r as i, bc as c, c4 as k } from "./cards-DgYK5OvA.js";
import { L as j, o as y, a as I } from "./ListCard-D448nDmE.js";
import { C as l } from "./index-capx8n1C.js";
import { W as L } from "./Wrench01Icon-Chw3F6Ai.js";
const b = [
  ["path", { d: "M8.5 15.9996C9.36651 15.1331 10.4207 14.642 11.5 14.5264", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5.5 12.5C8.67327 9.32673 12.6221 8.67087 16 10.5324", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M2 8.5C8.31579 3.16669 15.6842 3.16668 22 8.49989", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M21.0002 13.5L15.0002 19.5M21.0002 19.5L15.0002 13.5", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "3" }]
], d = {
  repair: { label: "Repair", icon: L },
  battery: { label: "Battery", icon: x },
  offline: { label: "Offline", icon: b },
  update: { label: "Update", icon: f }
}, C = 10 * 6e4;
function g() {
  const [s, o] = i.useState([]);
  return i.useEffect(() => {
    if (c.isDemo()) return;
    let n = !0;
    const e = () => c.sendRequest("repairs/list_issues", {}).then((a) => n && o(k((a == null ? void 0 : a.issues) ?? []))).catch(() => {
    });
    e();
    const r = window.setInterval(e, C);
    return () => {
      n = !1, window.clearInterval(r);
    };
  }, []), s;
}
function M({ model: s }) {
  const o = g(), n = u([...o, ...s.items]);
  return /* @__PURE__ */ t.jsx(
    j,
    {
      title: "Attention",
      icon: m,
      aside: n.length > 0 && /* @__PURE__ */ t.jsx("span", { className: "text-sm font-semibold tabular-nums text-muted", children: n.length }),
      empty: n.length === 0 && "Nothing needs you right now",
      children: n.map((e) => /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsxs(
        p,
        {
          variant: "ghost",
          fullWidth: !0,
          onPress: (r) => e.entityId ? y(r.target, e.entityId) : I("/config/repairs"),
          className: "h-auto min-h-11 justify-start gap-3 rounded-xl px-2 py-1.5 text-left font-normal",
          children: [
            /* @__PURE__ */ t.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
              /* @__PURE__ */ t.jsx("span", { className: "truncate text-sm font-medium", children: e.title }),
              /* @__PURE__ */ t.jsx("span", { className: "truncate text-xs text-muted", children: e.detail })
            ] }),
            /* @__PURE__ */ t.jsxs(l, { size: "sm", variant: "soft", color: e.tone, className: "shrink-0", children: [
              /* @__PURE__ */ t.jsx(h, { icon: d[e.kind].icon, size: 12 }),
              /* @__PURE__ */ t.jsx(l.Label, { children: d[e.kind].label })
            ] })
          ]
        }
      ) }, e.key))
    }
  );
}
export {
  M as default
};
