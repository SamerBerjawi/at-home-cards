import { E as x, j as s, bZ as u, b_ as h, r as p, b$ as d, B as j, H as f, c0 as L } from "./cards-DgYK5OvA.js";
import { L as g } from "./ListCard-D448nDmE.js";
import { S as C } from "./index-D0UollLE.js";
import { S as t, L as m } from "./index-Bj5mnIDr.js";
const b = [
  ["path", { d: "M12.0033 19.4056L9.88486 13.3197L9.88485 13.3197C9.08816 11.031 8.68981 9.88664 9.28857 9.28834C9.88733 8.69005 11.0326 9.08809 13.3231 9.88417L19.401 11.9966C20.6716 12.4382 21.3069 12.659 21.4441 13.0867C21.4819 13.2045 21.4949 13.329 21.4824 13.4521C21.4369 13.8989 20.8612 14.2464 19.7097 14.9415C18.9714 15.3872 18.6023 15.61 18.5039 15.9462C18.476 16.0414 18.4641 16.1405 18.4686 16.2396C18.4845 16.5896 18.7902 16.8935 19.4018 17.5012L21.4116 19.4988L21.4117 19.4988C21.7125 19.7979 21.863 19.9474 21.932 20.1147C22.0223 20.3335 22.0227 20.5792 21.9329 20.7983C21.8644 20.9657 21.7143 21.1157 21.4142 21.4155L21.4142 21.4156C21.1148 21.7147 20.9652 21.8642 20.7979 21.9328C20.5791 22.0224 20.3337 22.0224 20.1149 21.9328C19.9476 21.8642 19.7979 21.7147 19.4986 21.4156L19.4986 21.4155L17.4812 19.3998L17.4812 19.3998C16.8797 18.7987 16.5789 18.4982 16.2338 18.4802C16.1293 18.4747 16.0247 18.4875 15.9246 18.5179C15.594 18.6185 15.3745 18.9825 14.9355 19.7106L14.9355 19.7106C14.2491 20.8492 13.9059 21.4185 13.4653 21.4686C13.3353 21.4833 13.2037 21.4696 13.0796 21.4284C12.6588 21.2887 12.4403 20.661 12.0033 19.4056Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10.8576 7.08329C11.0714 7.43808 11.5323 7.55239 11.8871 7.33861C12.2419 7.12483 12.3562 6.66392 12.1424 6.30913L10.8576 7.08329ZM6.30914 12.1424C6.66392 12.3562 7.12483 12.2419 7.33861 11.8871C7.55239 11.5323 7.43808 11.0714 7.08329 10.8576L6.30914 12.1424ZM5.75 8.5C5.75 6.98122 6.98123 5.75 8.5 5.75V4.25C6.15281 4.25 4.25 6.15279 4.25 8.5H5.75ZM8.5 5.75C9.49944 5.75 10.3752 6.28272 10.8576 7.08329L12.1424 6.30913C11.3999 5.07687 10.0469 4.25 8.5 4.25V5.75ZM7.08329 10.8576C6.28272 10.3752 5.75 9.49945 5.75 8.5H4.25C4.25 10.0469 5.07688 11.3999 6.30914 12.1424L7.08329 10.8576Z", fill: "currentColor", key: "1" }],
  ["path", { d: "M14.2515 8.13498C14.2778 8.54836 14.6342 8.86216 15.0476 8.83587C15.461 8.80958 15.7748 8.45316 15.7485 8.03979L14.2515 8.13498ZM8.04118 15.7485C8.45457 15.7747 8.81093 15.4608 8.83714 15.0475C8.86335 14.6341 8.54948 14.2777 8.1361 14.2515L8.04118 15.7485ZM2.75 8.50661C2.75 5.32733 5.32736 2.75 8.50664 2.75V1.25C4.49895 1.25 1.25 4.49889 1.25 8.50661H2.75ZM8.50664 2.75C11.561 2.75 14.0604 5.12926 14.2515 8.13498L15.7485 8.03979C15.5074 4.24925 12.3576 1.25 8.50664 1.25V2.75ZM8.1361 14.2515C5.12986 14.0609 2.75 11.5614 2.75 8.50661H1.25C1.25 12.358 4.25002 15.5081 8.04118 15.7485L8.1361 14.2515Z", fill: "currentColor", key: "2" }]
];
function k({ row: e, send: l }) {
  const [r, c] = p.useState(null), i = /* @__PURE__ */ s.jsx("span", { className: "min-w-0 flex-1 truncate text-sm", children: e.name });
  if (e.kind === "switch")
    return /* @__PURE__ */ s.jsx(C, { "aria-label": e.name, isSelected: e.on, isDisabled: e.disabled, onChange: (n) => l(e, n), className: "w-full", children: /* @__PURE__ */ s.jsxs(C.Content, { className: "flex min-h-11 w-full flex-row items-center gap-3 px-1", children: [
      i,
      /* @__PURE__ */ s.jsx(C.Control, { children: /* @__PURE__ */ s.jsx(C.Thumb, {}) })
    ] }) });
  if (e.kind === "slider")
    return /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-1 px-1 py-1.5", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-3", children: [
        i,
        /* @__PURE__ */ s.jsx("span", { className: "text-sm font-semibold tabular-nums", children: r ?? e.label })
      ] }),
      /* @__PURE__ */ s.jsx(
        d,
        {
          "aria-label": e.name,
          minValue: e.min,
          maxValue: e.max,
          step: e.step,
          value: r ?? e.value,
          isDisabled: e.disabled,
          onChange: (n) => c(Array.isArray(n) ? n[0] : n),
          onChangeEnd: (n) => {
            c(null), l(e, Array.isArray(n) ? n[0] : n);
          },
          children: /* @__PURE__ */ s.jsxs(d.Track, { children: [
            /* @__PURE__ */ s.jsx(d.Fill, {}),
            /* @__PURE__ */ s.jsx(d.Thumb, {})
          ] })
        }
      )
    ] });
  if (e.kind === "select")
    return /* @__PURE__ */ s.jsxs("div", { className: "flex min-h-11 items-center gap-3 px-1", children: [
      i,
      /* @__PURE__ */ s.jsxs(t, { "aria-label": e.name, selectedKey: e.value, isDisabled: e.disabled, onSelectionChange: (n) => n != null && l(e, String(n)), className: "w-fit max-w-[55%]", children: [
        /* @__PURE__ */ s.jsxs(t.Trigger, { className: "min-h-8 gap-1.5 px-2.5 py-1 text-xs", children: [
          /* @__PURE__ */ s.jsx(t.Value, { className: "truncate" }),
          /* @__PURE__ */ s.jsx(t.Indicator, {})
        ] }),
        /* @__PURE__ */ s.jsx(t.Popover, { className: "pro", children: /* @__PURE__ */ s.jsx(m, { children: e.options.map((n) => /* @__PURE__ */ s.jsx(m.Item, { id: n, textValue: n, children: n }, n)) }) })
      ] })
    ] });
  const a = e.domain === "script";
  return /* @__PURE__ */ s.jsxs("div", { className: "flex min-h-11 items-center gap-3 px-1", children: [
    i,
    /* @__PURE__ */ s.jsxs(j, { size: "sm", variant: "secondary", isDisabled: e.disabled || e.running, onPress: () => l(e), "aria-label": `${a ? "Run" : "Press"} ${e.name}`, children: [
      /* @__PURE__ */ s.jsx(f, { icon: a ? L : b, size: 14 }),
      e.running ? "Running" : a ? "Run" : "Press"
    ] })
  ] });
}
function M({ model: e }) {
  const { call: l, setOptimistic: r } = x(), c = (i, a) => {
    const { service: n, data: o } = h(i, a);
    i.kind !== "button" && r(i.id, i.kind === "switch" ? a ? "on" : "off" : String(a)), l(i.domain, n, o, i.id);
  };
  return /* @__PURE__ */ s.jsx(g, { title: "Controls", icon: u, empty: e.rows.length === 0 && "Choose helpers or scripts in the card settings", children: e.rows.map((i) => /* @__PURE__ */ s.jsx("li", { children: /* @__PURE__ */ s.jsx(k, { row: i, send: c }) }, i.id)) });
}
export {
  M as default
};
