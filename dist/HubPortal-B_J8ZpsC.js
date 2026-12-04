import { c5 as n, j as s, B as a, H as u, at as c, r as l, c6 as d, c7 as p, c8 as C } from "./cards-D4xllC4t.js";
const H = [
  ["path", { d: "M18.8516 16.3743L19.5 6H4.5L5.14839 16.3743C5.315 19.0401 5.39831 20.373 6.26426 21.1865C7.13021 22 8.46571 22 11.1367 22H12.8633C15.5343 22 16.8698 22 17.7357 21.1865C18.6017 20.373 18.685 19.0401 18.8516 16.3743Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 6H21M16 6L15.3778 4.34082C15.0007 3.33524 14.8122 2.83245 14.4402 2.50292C14.3213 2.39765 14.1904 2.3069 14.0501 2.2326C13.6109 2 13.074 2 12 2C10.926 2 10.3891 2 9.9499 2.2326C9.8096 2.3069 9.67865 2.39765 9.55982 2.50292C9.18783 2.83245 8.99928 3.33524 8.62219 4.34082L8 6M16 6H8M3 6H8", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9.5 11V17M14.5 11V17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
];
function h({ className: t, label: o = "Customize", view: r = "here" }) {
  const e = n((i) => i.openHub);
  return /* @__PURE__ */ s.jsxs(a, { size: "sm", variant: "tertiary", onPress: () => e(r), className: t, children: [
    /* @__PURE__ */ s.jsx(u, { icon: c, size: 16 }),
    o
  ] });
}
function x({ onArrange: t, label: o = "Arrange on page" }) {
  const r = n((e) => e.close);
  return /* @__PURE__ */ s.jsxs(
    a,
    {
      variant: "primary",
      onPress: () => {
        r(), t();
      },
      className: "gap-1.5 self-start rounded-full",
      children: [
        /* @__PURE__ */ s.jsx(u, { icon: c, size: 16 }),
        o
      ]
    }
  );
}
function j({ children: t }) {
  const o = l.useContext(d), r = n((e) => e.open && e.view === "here" && (o === null || e.host === o) ? e.slot : null);
  return r ? p.createPortal(/* @__PURE__ */ s.jsx(C.Provider, { value: !0, children: t }), r) : null;
}
export {
  x as A,
  h as C,
  H as D,
  j as H
};
